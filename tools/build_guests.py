#!/usr/bin/env python3
"""ゲスト名簿（Excel）を暗号化して guests.enc.js を作る。

使い方:
    python3 tools/build_guests.py 名簿.xlsx guests.enc.js

名簿の1行目は見出しで、次の列を使う（列の順番は自由）:
    id       : URL の ?id= に使う16文字のID（必須・重複不可）
    name     : 搭乗券の Passenger 欄に出す名前（例: TANAKA/TARO）
    group    : 搭乗券の Group 欄（卓）。空欄なら「–」
    seat     : 搭乗券の Seat 欄（席）。空欄なら「–」
    remarks  : 個別メッセージ。空欄なら共通メッセージを表示
その他の列（フリガナなど）は読み飛ばす。

暗号化の方式（index.html の復号処理と対になっている）:
    探す鍵   = SHA-256("lookup:" + id) の16進表記の先頭32文字
    暗号の鍵 = PBKDF2-HMAC-SHA256(id, ランダムな salt 16バイト, 100000回) → 32バイト
    暗号化   = AES-256-GCM（ランダムな iv 12バイト）
平文の長さから内容を推測されにくくするため、中身は 512 バイト単位に空白で埋めてから暗号化する。
"""
import base64
import hashlib
import json
import os
import re
import sys

import openpyxl
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ITERATIONS = 100_000
ID_PATTERN = re.compile(r"[2-9a-hjkmnp-z]{16}")   # 0/1/i/l/o を除いた英小文字と数字
PAD = 512


def cell_text(v):
    """セルの値を表示用の文字列にする（Excel の 1.0 は「1」に直す）。"""
    if v is None:
        return ""
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return str(v).replace("\r\n", "\n").replace("\r", "\n").strip()


def b64(b):
    return base64.b64encode(b).decode("ascii")


def encrypt(guest_id, payload):
    salt, iv = os.urandom(16), os.urandom(12)
    key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITERATIONS).derive(guest_id.encode())
    plain = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode()
    plain += b" " * (-len(plain) % PAD)
    return [b64(salt), b64(iv), b64(AESGCM(key).encrypt(iv, plain, None))]


def main(src, dst):
    ws = openpyxl.load_workbook(src, data_only=True).worksheets[0]
    rows = list(ws.iter_rows(values_only=True))
    head = [cell_text(h).lower() for h in rows[0]]
    for col in ("id", "name"):
        if col not in head:
            sys.exit(f"見出しに「{col}」の列がありません: {head}")
    idx = {h: i for i, h in enumerate(head)}
    get = lambda r, c: cell_text(r[idx[c]]) if c in idx and idx[c] < len(r) else ""

    records, seen, stats = {}, set(), {"guests": 0, "with_message": 0, "with_seat": 0, "unassigned": 0}
    for n, r in enumerate(rows[1:], start=2):
        if not any(cell_text(c) for c in r):
            continue                                  # 空行は無視
        gid = get(r, "id").lower()
        if not ID_PATTERN.fullmatch(gid):
            sys.exit(f"{n}行目: id「{gid}」が16文字の正しい形式ではありません")
        if gid in seen:
            sys.exit(f"{n}行目: id「{gid}」が重複しています")
        seen.add(gid)
        if not get(r, "name"):
            # 予備のQRコード用に id だけ先に発行した行。名前が入るまでは暗号化データに入れず、
            # そのURLを開くと共通メッセージが出る（名前を入れて作り直せば、同じQRコードのまま個別表示になる）
            print(f"{n}行目: name が空のため未割り当てとして扱います（共通メッセージを表示）")
            stats["unassigned"] += 1
            continue
        payload = {"n": get(r, "name"), "g": get(r, "group"), "s": get(r, "seat"), "m": get(r, "remarks")}
        lookup = hashlib.sha256(("lookup:" + gid).encode()).hexdigest()[:32]
        records[lookup] = encrypt(gid, payload)
        stats["guests"] += 1
        stats["with_message"] += bool(payload["m"])
        stats["with_seat"] += bool(payload["g"] or payload["s"])

    js = ("// 自動生成ファイル（tools/build_guests.py）。手で編集しないでください。\n"
          "// 中身はゲストごとに暗号化されていて、本人の URL の id がないと読めません。\n"
          "const GUESTS_ENC = " + json.dumps({"iterations": ITERATIONS, "records": records}, indent=1) + ";\n")
    with open(dst, "w", encoding="utf-8") as f:
        f.write(js)
    print(f"ゲスト {stats['guests']}人 / メッセージ入力済み {stats['with_message']}人 / 卓・席入力済み {stats['with_seat']}人 / 未割り当て {stats['unassigned']}件 → {dst}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
