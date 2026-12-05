# Taisuke & Mirei Wedding — 当日用Webサイト

結婚式のペーパーアイテム（プロフィールブック・メッセージカード）の代わりになる、スマホ向けの1ページサイトです。ビルド不要で、このフォルダをそのまま GitHub Pages で公開しています。

## ファイル構成

| ファイル | 役割 | 触る場面 |
|---|---|---|
| `index.html` | 画面の構造・デザイン（CSS）・動き・名簿の復号処理 | デザインを変えるとき |
| `content.js` | 共通メッセージ、プロフィール、一問一答、写真の指定、メニュー、ドリンク | 内容を入れるとき |
| `guests.enc.js` | 暗号化済みのゲスト名簿（**自動生成・手で編集しない**） | 名簿を更新したとき |
| `tools/build_guests.py` | 名簿（Excel）を暗号化して `guests.enc.js` を作るプログラム | 名簿を更新したとき |
| `assets/` | 画像（背景の空港平面図、写真） | 写真を追加するとき |

## ゲスト別の表示（Gate 05 Message）

`https://taisuke-mirei.github.io/wedding/?id=<16文字のID>` で開くと、その人の名前・卓・席・個別メッセージを表示します。

- 名簿は**ゲストごとに、その人の ID を鍵にして暗号化**しています。リポジトリにあるのは暗号文だけで、本人の ID がないと読めません。
- ID がない・名簿にない場合は、共通メッセージ（`content.js` の `COMMON_MESSAGE`）を表示します。
- メッセージが空欄の人にも共通メッセージを表示します。

### 名簿の更新手順

元データは Google Drive の「メッセージ管理.xlsx」です（**平文の名簿はリポジトリに入れない**。`.gitignore` で Excel/CSV を除外済み）。

```
python3 tools/build_guests.py メッセージ管理.xlsx guests.enc.js
```

名簿の列：`id`（必須・変更禁止）、`name`、`group`、`seat`、`remarks`（列の順番は自由、その他の列は無視）。

## 写真の入れ方

1. 画像を `assets/` に置く（長辺 1600px 程度・1枚 200KB 前後・撮影情報 Exif は削除）
2. `content.js` の `src` や `MEMORY_PHOTOS` に `"assets/ファイル名.jpg"` と書く

写真は URL を知っていれば誰でも見られる前提で公開しています。

## デザインの変え方

色とフォントは `index.html` 冒頭の `:root { … }` にまとめてあります。各セクションは `<!-- ===== Gate 0X … ===== -->` のコメントで区切っています。

## 手元での確認

```
python3 -m http.server 8000
```

`http://localhost:8000/?id=<ID>` を開きます（暗号の復号は https か localhost でのみ動きます）。

## 公開前のチェック

- iPhone Safari、Android Chrome、LINE 内ブラウザで表示を確認する
- 式の後に公開を停止する
