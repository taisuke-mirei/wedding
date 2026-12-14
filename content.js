// =====================================================================
// サイトに表示する内容（プロフィール・思い出の写真・メニュー）
// 写真は assets/ フォルダに置き、src に "assets/ファイル名.jpg" と書きます。
// src が空 "" の間は、仮の枠が表示されます。
// =====================================================================

// ---- 共通メッセージ（URL に id がない・名簿にない id のとき、Message 欄に表示） ----
const COMMON_MESSAGE = "本日は私たちの結婚式にお越しいただき、誠にありがとうございます。";

// ---- プロフィール写真（左：新郎 ／ 右：新婦） ----
const PROFILE = [
  { role: "Groom", en: "Taisuke", jp: "泰典", src: "assets/profile-groom.jpg" },
  { role: "Bride", en: "Mirei",   jp: "美怜", src: "assets/profile-bride.jpg" }
];

// ---- 一問一答（groom = 左列・新郎 ／ bride = 右列・新婦） ----
const QA = [
  { q: "生年月日",         groom: "1993年5月12日",             bride: "1995年9月3日" },
  { q: "出身地",           groom: "愛知県",                    bride: "神奈川県" },
  { q: "血液型",           groom: "O型",                       bride: "A型" },
  { q: "趣味",             groom: "旅行、ドライブ",             bride: "カフェ巡り、映画鑑賞" },
  { q: "好きな食べ物",     groom: "焼き肉",                    bride: "いちご" },
  { q: "休日の過ごし方",   groom: "コーヒーを淹れてのんびり",   bride: "本屋さんで本を探す" },
  { q: "相手の第一印象",   groom: "笑顔が素敵で話しやすい人",   bride: "落ち着いていて頼りになる人" },
  { q: "相手の好きなところ", groom: "よく笑うところ",           bride: "いつも優しいところ" },
  { q: "ふたりの将来の夢", groom: "犬と一緒に暮らしたい",       bride: "世界のいろんな街を旅したい" },
  { q: "ゲストへのひとこと", groom: "楽しい時間を過ごしてください", bride: "今日はありがとうございます" }
];

// ---- 思い出の写真 10枚（枠 1〜10 の順） ----
const MEMORY_PHOTOS = [
  "assets/memory-01.jpg",
  "assets/memory-02.jpg",
  "assets/memory-03.jpg",
  "assets/memory-04.jpg",
  "assets/memory-05.jpg",
  "assets/memory-06.jpg",
  "assets/memory-07.jpg",
  "assets/memory-08.jpg",
  "assets/memory-09.jpg",
  "assets/memory-10.jpg"
];

// ---- コースメニュー（会場のメニューカードより） ----
// en = 英語の小見出し、ja = 日本語の料理名
//   全角スペースで区切った単位の途中では改行しない。「\n」を入れた位置では必ず改行する
const MENU = [
  { en: "Scallop Blanc Manger, Salmon, Salmon Roe, Basil Jelly, Citrus Dressing",
    ja: "帆立貝のブランマンジェ\nサーモン　イクラ　バジルゼリー　シトラスドレッシング" },
  { en: "Clam Royal, Crab, \u201cSHISO\u201d Oil",
    ja: "蛤のロワイヤル　ズワイガニ　紫蘇オイル" },
  { en: "Homard, Bok Choy, Chinese Ravioli, American Sauce Foam",
    ja: "オマール海老　青梗菜　中華風ラビオリ　アメリケーヌソースフォーム" },
  { en: "\u201cYUZU\u201d Sherbet",
    ja: "柚子　シャーベット" },
  { en: "Japanese Beef Fillet, Cucumber Pickles, Radish, Bolognese Red Wine Sauce",
    ja: "国産牛フィレ肉　胡瓜のピクルス　大根　ボロネーゼ　赤ワインソース" },
  { en: "Strawberry Mousse, Lychee, Rose Jelly, Rose Sherbet",
    ja: "ストロベリームース　ライチ　ローズゼリー　ローズシャーベット" },
  { en: "Maison \u201cKAYSER\u201d Bread, \u201cCALPIS\u201d Butter",
    ja: "メゾンカイザーブレッド　カルピスバター" }
];

// ---- ドリンク（銘柄ではなく一般的な名称で表示） ----
// 「|」は、幅が足りないときに改行してよい位置（画面には表示されない）。それ以外の位置では改行しない
const DRINK_ALCOHOL = ["スパークリング|ワイン", "白ワイン", "赤ワイン", "ビール", "ウイスキー", "麦焼酎", "芋焼酎", "日本酒", "カクテル"];
const DRINK_SOFT    = ["ウーロン茶", "オレンジジュース", "アップルジュース", "コーラ", "グレープフルーツ|ジュース", "ジンジャーエール", "ノンアルコール|ビール", "ノンアルコール|スパークリング|ワイン"];
// ドリンク一覧の下に表示する補足
const DRINK_NOTE = "上記を組み合わせて\n一覧にないドリンクもお作りできます\n（例：ウーロンハイ、カシスオレンジ など）\nお気軽にスタッフへお声がけください";
