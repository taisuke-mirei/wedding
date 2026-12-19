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
// 回答の「|」は、幅が足りないときに改行してよい位置（画面には表示されない）。それ以外の位置ではなるべく改行しない
const QA = [
  { q: "生年月日",
    groom: "2000/12/23",
    bride: "1999/12/24" },
  { q: "好きなゆるキャラ",
    groom: "はまりん",
    bride: "うなりくん" },
  { q: "こどもの頃好きだったお菓子",
    groom: "パズドラの|ウエハース",
    bride: "ヤンヤン|つけボー" },
  { q: "2人の将来の夢",
    groom: "宇宙旅行",
    bride: "おばあちゃんに|なっても|手を繋いで|散歩する" },
  { q: "一緒に暮らして驚いたこと",
    groom: "入眠の早さ",
    bride: "毎食|乾杯の|挨拶が|ある" },
  { q: "相手の好きな料理",
    groom: "鶏肉と|夏野菜の|白ワイン|マスタード|ソース|ジャガイモの|ピューレ添え",
    bride: "ロール|キャベツ" },
  { q: "結婚式後に行きたいところ",
    groom: "酒場",
    bride: "五島列島" },
  { q: "家での役割",
    groom: "外務大臣|（対外交渉）",
    bride: "おしゃべり|担当" },
  { q: "結婚式のテーマ",
    groom: "空の旅",
    bride: "デジタル化|推進|（泰典頼り）" },
  { q: "みんなへ一言",
    groom: "今日は|たくさん|飲んじゃい|ましょう",
    bride: "今日は|お忙しい中|お越し|いただき|ありがとう|ございます♡|ご飯に|お酒に|たくさん|食べて|いってね！|これからも|末永く|よろしく|です〜！" }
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

// おしながきの下に表示する注意書き（\n で改行）
const MENU_NOTE = "※アレルギーをお持ちの方は\n一部メニューが異なります";

// ---- ドリンク（銘柄ではなく一般的な名称で表示） ----
// 「|」は、幅が足りないときに改行してよい位置（画面には表示されない）。それ以外の位置では改行しない
const DRINK_ALCOHOL = ["スパークリング|ワイン", "白ワイン", "赤ワイン", "ビール", "ウイスキー", "麦焼酎", "芋焼酎", "日本酒", "カクテル"];
const DRINK_SOFT    = ["ウーロン茶", "オレンジジュース", "アップルジュース", "コーラ", "グレープフルーツ|ジュース", "ジンジャーエール", "ノンアルコール|ビール", "ノンアルコール|スパークリング|ワイン"];
// ドリンク一覧の下に表示する補足
const DRINK_NOTE = "上記を組み合わせて\n一覧にないドリンクもお作りできます\n（例：ウーロンハイ、カシスオレンジ など）\nお気軽にスタッフへお声がけください";
