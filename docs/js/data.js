/**
 * キャラクターシート 全105項目定義 & ランダム生成データ
 * ジャンル: all（すべて）, fantasy（ファンタジー）, modern（現代・日常）, scifi（SF・サイバーパンク）
 */

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randFloat(min, max, decimals = 1) {
  const val = Math.random() * (max - min) + min;
  return Number(val.toFixed(decimals));
}

function rollDice(count, sides) {
  let sum = 0;
  for (let i = 0; i < count; i++) {
    sum += randInt(1, sides);
  }
  return sum;
}

function byGenre(genre, map) {
  if (genre !== 'all' && map[genre]) {
    return pick(map[genre]);
  }
  const merged = [
    ...(map.fantasy || []),
    ...(map.modern || []),
    ...(map.scifi || []),
    ...(map.common || [])
  ];
  return pick(merged);
}

/**
 * 身長・体型ベースで矛盾のないリアルな身体サイズ一式を算出するコンテキスト生成器
 */
export function createBodyContext(existingValues = {}) {
  const parsedHeight = parseFloat(String(existingValues.height || '').replace(/[^0-9.]/g, ''));
  const height = Number.isFinite(parsedHeight) && parsedHeight >= 120 && parsedHeight <= 230
    ? parsedHeight
    : randInt(150, 188);

  const bmi = randFloat(17.5, 24.5, 1);
  const parsedWeight = parseFloat(String(existingValues.weight || '').replace(/[^0-9.]/g, ''));
  const weight = Number.isFinite(parsedWeight) && parsedWeight >= 30 && parsedWeight <= 150
    ? parsedWeight
    : Number(((height / 100) ** 2 * bmi).toFixed(1));

  const actualBmi = Number((weight / ((height / 100) ** 2)).toFixed(1));
  const bodyFat = randFloat(11.0, 26.5, 1);

  const scale = height / 168;
  const underBust = Number((randFloat(66, 82, 1) * Math.pow(scale, 0.45)).toFixed(1));
  const cupDiff = randFloat(6.0, 22.0, 1);
  const topBust = Number((underBust + cupDiff).toFixed(1));

  const cupTable = [
    { min: 0, label: 'AAカップ' },
    { min: 9.0, label: 'Aカップ' },
    { min: 11.5, label: 'Bカップ' },
    { min: 14.0, label: 'Cカップ' },
    { min: 16.5, label: 'Dカップ' },
    { min: 19.0, label: 'Eカップ' },
    { min: 21.5, label: 'Fカップ' }
  ];
  let cupLabel = 'AAカップ';
  for (const row of cupTable) {
    if (cupDiff >= row.min) cupLabel = row.label;
  }

  const waist = Number((randFloat(56, 76, 1) * Math.pow(scale, 0.5)).toFixed(1));
  const hip = Number((waist + randFloat(18, 28, 1)).toFixed(1));

  const headCirc = Number((randFloat(54.0, 58.5, 1) * Math.pow(scale, 0.3)).toFixed(1));
  const neckCirc = Number((randFloat(30.5, 38.0, 1) * Math.pow(scale, 0.4)).toFixed(1));
  const shoulder = Number((height * randFloat(0.225, 0.255, 3)).toFixed(1));
  const inseam = Number((height * randFloat(0.445, 0.485, 3)).toFixed(1));
  const reach = Number((height + randFloat(-3.0, 5.0, 1)).toFixed(1));
  const armLength = Number((height * randFloat(0.32, 0.355, 3)).toFixed(1));
  const upperArm = Number((randFloat(22.0, 31.0, 1) * Math.pow(scale, 0.4)).toFixed(1));
  const forearm = Number((upperArm * randFloat(0.80, 0.88, 2)).toFixed(1));
  const wrist = Number((randFloat(13.5, 17.5, 1) * Math.pow(scale, 0.35)).toFixed(1));

  const palmLength = Number((height * randFloat(0.102, 0.112, 3)).toFixed(1));
  const palmWidth = Number((palmLength * randFloat(0.44, 0.49, 2)).toFixed(1));

  const middleFinger = Number((palmLength * randFloat(0.41, 0.45, 2)).toFixed(1));
  const indexFinger = Number((middleFinger * randFloat(0.89, 0.94, 2)).toFixed(1));
  const ringFinger = Number((middleFinger * randFloat(0.91, 0.96, 2)).toFixed(1));
  const pinkyFinger = Number((middleFinger * randFloat(0.72, 0.78, 2)).toFixed(1));
  const thumbFinger = Number((middleFinger * randFloat(0.74, 0.82, 2)).toFixed(1));

  const thigh = Number((randFloat(45.0, 57.0, 1) * Math.pow(scale, 0.4)).toFixed(1));
  const calf = Number((thigh * randFloat(0.64, 0.72, 2)).toFixed(1));

  const footSize = Number((Math.round((height * randFloat(0.140, 0.152, 3)) * 2) / 2).toFixed(1));
  const footWidth = Number((footSize * randFloat(0.38, 0.42, 2)).toFixed(1));
  const headRatio = randFloat(6.5, 8.2, 1);

  return {
    height: `${height}cm`,
    weight: `${weight}kg`,
    threeSizes: `B${Math.round(topBust)} / W${Math.round(waist)} / H${Math.round(hip)}`,
    headCirc: `${headCirc}cm`,
    neckCirc: `${neckCirc}cm`,
    shoulder: `${shoulder}cm`,
    topBust: `${topBust}cm`,
    underBust: `${underBust}cm`,
    bustCup: cupLabel,
    waist: `${waist}cm`,
    hip: `${hip}cm`,
    inseam: `${inseam}cm`,
    reach: `${reach}cm`,
    armLength: `${armLength}cm`,
    upperArm: `${upperArm}cm`,
    forearm: `${forearm}cm`,
    wrist: `${wrist}cm`,
    palmSize: `縦${palmLength}cm × 横${palmWidth}cm`,
    fingerThumb: `${thumbFinger}cm`,
    fingerIndex: `${indexFinger}cm`,
    fingerMiddle: `${middleFinger}cm`,
    fingerRing: `${ringFinger}cm`,
    fingerPinky: `${pinkyFinger}cm`,
    thigh: `${thigh}cm`,
    calf: `${calf}cm`,
    footSize: `${footSize}cm`,
    footWidth: `${footWidth}cm（${pick(['D', 'E', '2E', '3E'])}）`,
    headRatio: `${headRatio}頭身`,
    bmi: `${actualBmi}`,
    bodyFat: `${bodyFat}%`
  };
}

const NAME_PARTS = {
  fantasy: {
    first: [
      'アレン', 'セレス', 'レオン', 'リリア', 'カイン', 'フィオナ', 'アルト', 'ミレイユ',
      'シオン', 'エルザ', 'ノア', 'ヴィオラ', 'ルーク', 'イリス', 'ゼクス', 'クララ',
      'ハルカ', 'レン', 'アスカ', 'ソラ', 'レイナ', 'ユウリ'
    ],
    last: [
      '・フォン・エルデ', '・クロイツ', '・シルバーベル', '・アークライト', '・ヴァイス',
      '・ノワール', '・ステラ', '・グレン', '・ロゼッタ', '・ファルコン',
      '・ブライト', '・ウィンター', '・ルミナ', '・フェザー'
    ]
  },
  modern: {
    last: [
      '神崎', '白石', '黒木', '橘', '蒼井', '月島', '霧生', '佐伯',
      '天野', '九条', '朝倉', '藤堂', '水瀬', '星野', '雨宮', '葉山'
    ],
    first: [
      '奏', '蓮', '葵', '湊', '結衣', '悠真', '凛', '律',
      '陽菜', '樹', '紬', '朔', '琴音', '柊', '詩織', '健人'
    ]
  },
  scifi: {
    first: [
      'カイ', 'ノヴァ', 'ゼロ', 'エコー', 'ライラ', 'ヴェガ', 'ネオ', 'アイリス',
      'シド', 'ルナ', 'アキラ', 'ミア', 'ジン', 'クロエ', 'パルス', 'リコ'
    ],
    last: [
      '-07', '-X9', '・クロノス', '・サイバー', '・アストラ', '・ネクサス',
      '・オルビット', '・ヴァルキリー', '・セクター4', '・ヴェクター'
    ]
  }
};

function generateName(genre) {
  const g = genre === 'all' ? pick(['fantasy', 'modern', 'scifi']) : genre;
  const parts = NAME_PARTS[g];
  if (g === 'modern') {
    return `${pick(parts.last)} ${pick(parts.first)}`;
  }
  return `${pick(parts.first)}${pick(parts.last)}`;
}

function generateAge(genre) {
  const g = genre === 'all' ? pick(['fantasy', 'modern', 'scifi']) : genre;
  if (g === 'fantasy' && Math.random() < 0.25) {
    return `${randInt(120, 480)}歳`;
  }
  if (g === 'scifi' && Math.random() < 0.2) {
    return `稼働 ${randInt(2, 15)}年`;
  }
  return `${randInt(14, 48)}歳`;
}

function generateBirthday() {
  const month = randInt(1, 12);
  const maxDay = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  const day = randInt(1, maxDay);
  return `${month}月${day}日`;
}

export const GENRE_OPTIONS = [
  { value: 'all', label: 'すべてのジャンル（ミックス）' },
  { value: 'fantasy', label: 'ファンタジー・異世界' },
  { value: 'modern', label: '現代・日常・ミステリー' },
  { value: 'scifi', label: 'SF・サイバーパンク' }
];

export const CHARACTER_CATEGORIES = [
  {
    id: 'basic',
    title: '1. 基本プロフィール',
    fields: [
      {
        id: 'name',
        label: '名前',
        type: 'text',
        placeholder: '例：神崎 湊 / アレン・アークライト',
        generate: (g) => generateName(g)
      },
      {
        id: 'alias',
        label: '通り名',
        type: 'text',
        placeholder: '例：銀翼の孤狼 / 夜の便利屋 / GHOST',
        generate: (g) => byGenre(g, {
          fantasy: ['銀翼の孤狼', '星詠みの旅人', '蒼炎の継承者', '霧の渡り鳥', '静寂の剣士', '古書庫の番人', '暁の案内人', '翡翠の薬師'],
          modern: ['歩く辞書', '夜の便利屋', '教授', 'Kuro_09', 'ハル', '路地裏の相談役', '静かなる目撃者'],
          scifi: ['GHOST', 'MIRAGE', 'SOLARIS', 'ORION', 'ネットダイバー', 'VECTOR-0', 'NOCTURNE']
        })
      },
      {
        id: 'age',
        label: '年齢',
        type: 'text',
        placeholder: '例：24歳',
        generate: (g) => generateAge(g)
      },
      {
        id: 'apparent_age',
        label: '見た目年齢',
        type: 'text',
        placeholder: '例：20代前半',
        generate: () => pick(['10代半ば', '10代後半', '20代前半', '20代後半', '30代前半', '30代後半', '40代前後', '年齢不詳'])
      },
      {
        id: 'gender',
        label: '性別',
        type: 'text',
        placeholder: '例：女性 / 男性 / ノンバイナリー / 不詳',
        generate: () => pick(['女性', '男性', '中性的（不詳）', 'ノンバイナリー', '無性（人工知性/精霊）', '女性（男装傾向）', '男性（女装傾向）'])
      },
      {
        id: 'race',
        label: '種族',
        type: 'text',
        placeholder: '例：人間 / エルフ / サイボーグ',
        generate: (g) => byGenre(g, {
          fantasy: ['人間', 'ハイエルフ', 'ハーフエルフ', '獣人（狼族）', '竜人（ドラゴニュート）', '魔族の末裔', 'ドワーフ', '吸血鬼のハーフ'],
          modern: ['人間（日本人）', '人間（日英ハーフ）', '人間（日仏ハーフ）', '人間（多国籍ルーツ）'],
          scifi: ['純粋地球人', '全身義体サイボーグ', '自律型アンドロイド', '遺伝子調整体', '電脳人格（AIボディ）', '火星コロニー系人類']
        })
      },
      {
        id: 'origin',
        label: '出自',
        type: 'text',
        placeholder: '例：旧家の末裔 / 孤児院育ち',
        generate: (g) => byGenre(g, {
          fantasy: ['没落貴族の末裔', '辺境の一般家庭', '王宮に仕える職人の家系', '孤児院育ち', '流浪の旅一座出身', '隠れ里の守護者一族'],
          modern: ['旧家の分家出身', '地方の老舗旅館の子ども', '共働きの一般家庭', '帰国子女', '転勤族の家庭', '親戚を転々として育つ'],
          scifi: ['軌道ステーション育ち', '企業直轄の育成施設出身', '下層スラムの叩き上げ', '月面研究者の家庭', '民間輸送船クルーの子ども']
        })
      },
      {
        id: 'hometown',
        label: '出身地',
        type: 'text',
        placeholder: '例：霧深い北の港町',
        generate: (g) => byGenre(g, {
          fantasy: ['王都の旧市街', '霧深い北の港町', '天空の学術都市', '辺境の雪国', '砂漠のオアシス都市', '森奥の隠れ里', '古代遺跡の麓の村'],
          modern: ['海沿いの坂道が多い地方都市', '京都の古民家街', '雪深い北国の温泉町', '下町の商店街', '港町の住宅街', '山あいの静かな町'],
          scifi: ['ネオ東京・下層第9区', '軌道エレベーター中継都市', '月面ドーム都市・ルナシティ', '海上メガフロート', '木星圏採掘プラント']
        })
      },
      {
        id: 'current_base',
        label: '現在の拠点',
        type: 'text',
        placeholder: '例：都心の雑居ビル一室 / 各地を転々',
        generate: (g) => byGenre(g, {
          fantasy: ['王都の路地裏にある古書店の2階', '冒険者ギルドの常宿', '定住せず馬車で各地を巡る', '辺境の観測塔', '港町の小さな工房'],
          modern: ['都心の古い雑居ビルの一室', '大学近くのワンルーム', '海が見えるシェアハウス', '古書店兼自宅', 'カフェの常連席が実質オフィス'],
          scifi: ['第7セクターの隠れ家ラボ', '小型輸送船の船内居住区', '軌道ステーションの居住ポッド', '廃データセンター跡の拠点']
        })
      },
      {
        id: 'birthday',
        label: '誕生日',
        type: 'text',
        placeholder: '例：10月14日',
        generate: () => generateBirthday()
      },
      {
        id: 'zodiac',
        label: '星座',
        type: 'text',
        placeholder: '例：天秤座',
        generate: () => pick(['牡羊座', '牡牛座', '双子座', '蟹座', '獅子座', '乙女座', '天秤座', '蠍座', '射手座', '山羊座', '水瓶座', '魚座'])
      },
      {
        id: 'blood_type',
        label: '血液型',
        type: 'text',
        placeholder: '例：O型',
        generate: () => pick(['A型', 'B型', 'O型', 'AB型', '特殊型（Rh-）', '不明'])
      },
      {
        id: 'constitution',
        label: '体質',
        type: 'text',
        placeholder: '例：夜行性 / 極度の寒がり',
        generate: () => pick(['夜行性', '極度の寒がり', '暑さに強い', 'カフェインが効きすぎやすい', '傷の治りが早い', '低血圧で朝が弱い', '風邪を引きにくい頑丈体質', '嗅覚が非常に鋭い'])
      },
      {
        id: 'height',
        label: '身長',
        type: 'text',
        placeholder: '例：168cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).height
      },
      {
        id: 'weight',
        label: '体重',
        type: 'text',
        placeholder: '例：54.5kg',
        generate: (_g, ctx) => (ctx || createBodyContext()).weight
      },
      {
        id: 'three_sizes',
        label: 'スリーサイズ（B/W/H）',
        type: 'text',
        placeholder: '例：B86 / W60 / H88',
        generate: (_g, ctx) => (ctx || createBodyContext()).threeSizes
      },
      {
        id: 'dominant_hand',
        label: '利き手',
        type: 'text',
        placeholder: '例：右利き / 左利き / 両利き',
        generate: () => pick(['右利き', '右利き', '右利き', '左利き', '両利き', 'クロスドミナンス（書くのは右、道具は左）'])
      }
    ]
  },
  {
    id: 'body_size',
    title: '2. 身体サイズ',
    fields: [
      {
        id: 'head_circumference',
        label: '頭囲',
        type: 'text',
        placeholder: '例：56.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).headCirc
      },
      {
        id: 'neck_circumference',
        label: '首周り',
        type: 'text',
        placeholder: '例：33.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).neckCirc
      },
      {
        id: 'shoulder_width',
        label: '肩幅',
        type: 'text',
        placeholder: '例：41.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).shoulder
      },
      {
        id: 'top_bust',
        label: 'トップバスト',
        type: 'text',
        placeholder: '例：86.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).topBust
      },
      {
        id: 'under_bust',
        label: 'アンダーバスト',
        type: 'text',
        placeholder: '例：70.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).underBust
      },
      {
        id: 'bust_cup',
        label: 'バストカップ',
        type: 'text',
        placeholder: '例：Cカップ',
        generate: (_g, ctx) => (ctx || createBodyContext()).bustCup
      },
      {
        id: 'waist',
        label: 'ウエスト',
        type: 'text',
        placeholder: '例：60.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).waist
      },
      {
        id: 'hip',
        label: 'ヒップ',
        type: 'text',
        placeholder: '例：88.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).hip
      },
      {
        id: 'inseam',
        label: '股下',
        type: 'text',
        placeholder: '例：78.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).inseam
      },
      {
        id: 'reach',
        label: 'リーチ',
        type: 'text',
        placeholder: '例：170.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).reach
      },
      {
        id: 'arm_length',
        label: '腕長',
        type: 'text',
        placeholder: '例：56.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).armLength
      },
      {
        id: 'upper_arm',
        label: '上腕囲',
        type: 'text',
        placeholder: '例：25.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).upperArm
      },
      {
        id: 'forearm',
        label: '前腕囲',
        type: 'text',
        placeholder: '例：21.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).forearm
      },
      {
        id: 'wrist',
        label: '手首周り',
        type: 'text',
        placeholder: '例：15.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).wrist
      },
      {
        id: 'palm_size',
        label: '手のひらサイズ',
        type: 'text',
        placeholder: '例：縦17.5cm × 横8.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).palmSize
      },
      {
        id: 'finger_thumb',
        label: '親指の長さ',
        type: 'text',
        placeholder: '例：6.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).fingerThumb
      },
      {
        id: 'finger_index',
        label: '人差し指の長さ',
        type: 'text',
        placeholder: '例：7.0cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).fingerIndex
      },
      {
        id: 'finger_middle',
        label: '中指の長さ',
        type: 'text',
        placeholder: '例：7.6cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).fingerMiddle
      },
      {
        id: 'finger_ring',
        label: '薬指の長さ',
        type: 'text',
        placeholder: '例：7.1cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).fingerRing
      },
      {
        id: 'finger_pinky',
        label: '小指の長さ',
        type: 'text',
        placeholder: '例：5.7cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).fingerPinky
      },
      {
        id: 'thigh',
        label: '太ももの太さ',
        type: 'text',
        placeholder: '例：49.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).thigh
      },
      {
        id: 'calf',
        label: 'ふくらはぎの太さ',
        type: 'text',
        placeholder: '例：33.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).calf
      },
      {
        id: 'foot_size',
        label: '足のサイズ',
        type: 'text',
        placeholder: '例：24.5cm',
        generate: (_g, ctx) => (ctx || createBodyContext()).footSize
      },
      {
        id: 'foot_width',
        label: '足幅',
        type: 'text',
        placeholder: '例：9.6cm（E）',
        generate: (_g, ctx) => (ctx || createBodyContext()).footWidth
      },
      {
        id: 'head_ratio',
        label: '頭身比',
        type: 'text',
        placeholder: '例：7.2頭身',
        generate: (_g, ctx) => (ctx || createBodyContext()).headRatio
      },
      {
        id: 'bmi',
        label: 'BMI',
        type: 'text',
        placeholder: '例：19.8',
        generate: (_g, ctx) => (ctx || createBodyContext()).bmi
      },
      {
        id: 'body_fat',
        label: '体脂肪率',
        type: 'text',
        placeholder: '例：18.5%',
        generate: (_g, ctx) => (ctx || createBodyContext()).bodyFat
      }
    ]
  },
  {
    id: 'appearance',
    title: '3. 容姿の特徴',
    fields: [
      {
        id: 'build',
        label: '体格',
        type: 'text',
        placeholder: '例：引き締まったアスリート体型',
        generate: () => pick(['細身で華奢', '標準的', '引き締まったアスリート体型', '小柄だが筋肉質', 'スラッとした長身モデル体型', 'がっしりした大柄', '柔らかく丸みのある体型'])
      },
      {
        id: 'skin_color',
        label: '肌の色',
        type: 'text',
        placeholder: '例：透き通るような色白',
        generate: () => pick(['透き通るような色白', '健康的な標準肌', '日焼けした小麦肌', 'やや青白いインドア肌', '褐色の引き締まった肌'])
      },
      {
        id: 'skin_texture',
        label: '肌質',
        type: 'text',
        placeholder: '例：きめ細かくしっとり / さらっとしたマット肌',
        generate: () => pick(['きめ細かくしっとりした陶器肌', 'さらっとしたマット肌', 'つややかで健康的なハリ肌', '乾燥しやすく少し繊細な肌質', '日焼け跡がうっすら残る引き締まった肌'])
      },
      {
        id: 'face_shape',
        label: '輪郭',
        type: 'text',
        placeholder: '例：卵型 / シャープな逆三角形',
        generate: () => pick(['整った卵型', 'シャープな逆三角形', '顎のラインがすっきりした面長', '柔らかみのある丸顔', '凛々しいベース型', 'ほっそりした小顔'])
      },
      {
        id: 'eye_shape',
        label: '目の形',
        type: 'text',
        placeholder: '例：鋭い切れ長 / 優しげな垂れ目',
        generate: () => pick(['鋭い切れ長', '優しげな垂れ目', '少し眠たげなジト目', '意志の強い大きなアーモンド型', 'ミステリアスな三白眼', 'まつ毛が長い繊細な二重', '涼しげな奥二重'])
      },
      {
        id: 'eye_color',
        label: '目の色',
        type: 'text',
        placeholder: '例：琥珀色 / 深い蒼',
        generate: () => pick(['琥珀色', '深い蒼', 'エメラルドグリーン', '真紅', '落ち着いた灰青', '金色', '黒曜石のような黒', 'オッドアイ（青と金）', '薄紫', 'ダークブラウン'])
      },
      {
        id: 'eyebrows',
        label: '眉の形',
        type: 'text',
        placeholder: '例：凛々しい直線眉 / 優しいアーチ眉',
        generate: () => pick(['凛々しい直線眉', '優しく柔らかなアーチ眉', '細めで整えられた上がり眉', 'やや太めで意志の強そうな眉', '少し下がり気味の穏やかな困り眉', 'すっきりした並行眉'])
      },
      {
        id: 'nose',
        label: '鼻',
        type: 'text',
        placeholder: '例：すっと通った高い鼻筋',
        generate: () => pick(['すっと通った高い鼻筋', '小ぶりで可愛らしい丸みのある鼻', '横顔が映える直線的な鼻梁', '控えめでバランスの良い標準的な鼻', '少しツンと上向きの鼻先'])
      },
      {
        id: 'mouth',
        label: '口元',
        type: 'text',
        placeholder: '例：口角が自然に上がった微笑み口',
        generate: () => pick(['薄めで引き締まった唇', '口角が自然に上がった微笑み口', 'ふっくらと血色の良い唇', 'への字に結びがちな真面目な口元', '笑うと八重歯がちらっと見える口元', '小さく上品なアヒル口気味'])
      },
      {
        id: 'hair_style',
        label: '髪型',
        type: 'text',
        placeholder: '例：無造作ショート',
        generate: () => pick(['無造作ショート', '肩までのウルフカット', '腰まであるストレートロング', '片側サイドテール', '低めのポニーテール', 'ボブカット（片目隠れ）', '緩いウェーブのミディアム', 'きっちりまとめたシニヨン', 'オールバック気味のショート'])
      },
      {
        id: 'hair_color',
        label: '髪色',
        type: 'text',
        placeholder: '例：銀髪 / 深い紺色',
        generate: () => pick(['黒髪', '銀髪', 'プラチナブロンド', '深い紺色', '栗毛', '赤褐色', 'アッシュグレー', '白髪（インナーカラー青）', '翡翠色', 'ダークブラウン'])
      },
      {
        id: 'ears',
        label: '耳',
        type: 'text',
        placeholder: '例：小さく丸い耳 / 尖った耳',
        generate: (g) => byGenre(g, {
          fantasy: ['小さく丸い人間の耳', '長く尖ったエルフ耳', '少し尖り気味のハーフエルフ耳', '頭頂部の獣耳（狼）', '耳たぶが薄くすっきりした形'],
          modern: ['小さく丸い耳', '耳たぶがやや厚めの福耳気味', '少し立ち気味の耳', '髪に隠れがちな小ぶりな耳', '左耳にピアス穴が3つ並んでいる'],
          scifi: ['すっきりした標準的な耳', '耳裏に神経接続ポートが埋め込まれている', '小型通信インプラント内蔵の耳', '少し尖った遺伝子調整耳']
        })
      },
      {
        id: 'unique_body_trait',
        label: '身体の固有特徴',
        type: 'text',
        placeholder: '例：左目の下に泣きぼくろ / 姿勢が非常に良い',
        generate: () => pick([
          '左目の下に泣きぼくろがある',
          '頬にうっすらと小さなそばかす',
          'うなじに三日月型の小さなアザ',
          '姿勢が非常に良く立ち姿が美しい',
          '指が非常に長く節がすっきりしている',
          '歩くときの足音がほとんどしない',
          '鎖骨のラインがくっきりしている'
        ])
      },
      {
        id: 'scars',
        label: '傷跡',
        type: 'text',
        placeholder: '例：右頬に細い古傷 / なし',
        generate: () => pick([
          'なし',
          '右頬にうっすらとした細い古傷',
          '左手の甲に刃物のかすり傷跡',
          '右肩甲骨のあたりに古い火傷の痕',
          '指先に細かい作業傷やタコが多い',
          '左眉尻に小さな切り傷の跡'
        ])
      },
      {
        id: 'tattoo',
        label: 'タトゥー',
        type: 'text',
        placeholder: '例：左手首内側に小さな星図 / なし',
        generate: () => pick([
          'なし',
          'なし',
          '左手首の内側に小さな幾何学模様',
          'うなじに控えめな英字（または古語）の刻印',
          '右鎖骨の下に羽根モチーフのワンポイント',
          '左肩に所属組織（または過去）を示す紋章',
          '足首に細いライン状のタトゥー'
        ])
      },
      {
        id: 'scent',
        label: '匂い',
        type: 'text',
        placeholder: '例：石鹸と白檀の香り / コーヒーと古紙',
        generate: () => pick([
          '清潔な石鹸とほんのり甘い柔軟剤の香り',
          '深煎りコーヒーと古い紙の匂い',
          '雨上がりの森とシダーウッドの香り',
          '爽やかな柑橘系（ベルガモット）のコロン',
          'わずかな金属・機械油とオゾンの匂い',
          '落ち着いた白檀（サンダルウッド）とハーブの香り',
          'ほぼ無臭（気配を消すため香料を避けている）'
        ])
      },
      {
        id: 'voice',
        label: '声質',
        type: 'text',
        placeholder: '例：落ち着いた低音',
        generate: () => pick(['落ち着いた低音', '透明感のある中性的な声', 'ハキハキした明るい声', '少しハスキーで気だるげな声', '柔らかく穏やかな声', '凛として通る声'])
      },
      {
        id: 'speech_style',
        label: '話し方',
        type: 'text',
        placeholder: '例：丁寧語ベース',
        generate: () => pick([
          '丁寧語（です・ます）ベース',
          'ぶっきらぼうだが根は優しい口調',
          '芝居がかった少し古風な言い回し',
          'テンポの速い軽快なトーク',
          '結論から簡潔に話すスタイル',
          '語尾がわずかに伸びるマイペース口調'
        ])
      },
      {
        id: 'first_impression',
        label: '第一印象',
        type: 'text',
        placeholder: '例：クールで近寄りがたいが話すと気さく',
        generate: () => pick([
          'クールで近寄りがたいが、話すと気さく',
          '人当たりが良く誰とでもすぐ打ち解ける',
          'ミステリアスで本心が読めない雰囲気',
          '頼りがいのある兄貴・姉御肌',
          '飄々としていて掴みどころがない',
          '物静かで知的な研究者タイプ',
          '少し危なっかしいが放っておけない雰囲気'
        ])
      }
    ]
  },
  {
    id: 'outfit',
    title: '4. 衣装デザイン',
    fields: [
      {
        id: 'innerwear',
        label: 'インナー',
        type: 'text',
        placeholder: '例：黒のハイネックリブニット',
        generate: (g) => byGenre(g, {
          fantasy: ['生成りのリネンシャツ', '動きやすい黒のフィットチュニック', 'レース襟付きの白ブラウス', '吸汗性の高い薄手アンダーシャツ'],
          modern: ['黒のタートルネックリブニット', 'シンプルな白のクルーネックTシャツ', 'グレーのサーマルカットソー', 'ストライプのオックスフォードシャツ'],
          scifi: ['高機能コンプレッションスーツ（黒）', '温度調節機能付きシームレスインナー', '発光ライン入りハイネックボディスーツ', '軽量メッシュのタクティカルインナー']
        })
      },
      {
        id: 'tops',
        label: 'トップス',
        type: 'text',
        placeholder: '例：オーバーサイズの白シャツ / 革ベスト',
        generate: (g) => byGenre(g, {
          fantasy: ['金刺繍入りの紺色ベスト', '使い込まれたブラウンの革ベスト', '袖口が広がった魔導士風チュニック', '胸当て付きの軽装ジャケット'],
          modern: ['少し着崩した白のボタンダウンシャツ', 'オーバーサイズのチャコールパーカー', 'レトロなチェック柄カーディガン', 'ミニマルな黒のプルオーバーニット'],
          scifi: ['多ポケット仕様のテックプルオーバー', '非対称ジップのサイバーシャツ', '耐衝撃パッド入りショートジャケット', '白ベースのラボ用ハーフジップトップス']
        })
      },
      {
        id: 'outerwear',
        label: 'アウター',
        type: 'text',
        placeholder: '例：機能的な黒のロングコート',
        generate: (g) => byGenre(g, {
          fantasy: ['フード付きの深緑ロングマント', '旅慣れた革のハーフコート', '白と金で仕立てた礼服風ケープ', '肩掛けの短マント'],
          modern: ['オーバーサイズのベージュトレンチコート', '黒のロングチェスターコート', '機能性重視のミリタリージャケット', 'デニムジャケット（またはアウターなし）'],
          scifi: ['発光パイピング入りのロングテックコート', '耐環境仕様のクロップドブルゾン', '光学迷彩対応の軽量シェルパーカー', 'ホログラムタグ付きラボコート']
        })
      },
      {
        id: 'bottoms',
        label: 'ボトムス',
        type: 'text',
        placeholder: '例：黒のスリムカーゴパンツ / プリーツスカート',
        generate: (g) => byGenre(g, {
          fantasy: ['動きやすい乗馬用スリムパンツ', 'スリット入りのロングスカート', '革当て付きの旅人用トラウザー', 'プリーツ入りキュロットスカート'],
          modern: ['黒のワイドスラックス', '色落ちしたスリムデニム', '機能的なポケット付きカーゴパンツ', 'ミモレ丈のプリーツスカート', 'チノパンツ'],
          scifi: ['ジョガータイプのテックカーゴパンツ', '耐摩耗素材のスキニーパンツ', 'サイドライン入りのワイドパンツ', 'タクティカルラップスカート＋ショートパンツ']
        })
      },
      {
        id: 'legwear',
        label: 'レッグウェア',
        type: 'text',
        placeholder: '例：黒のハイソックス / 60デニールタイツ',
        generate: () => pick([
          '黒の厚手リブソックス',
          '透け感のある黒タイツ（40デニール）',
          'ニーハイソックス（ダークネイビー）',
          'コンプレッション仕様のスポーツタイツ',
          'アンクル丈のシンプルな白ソックス',
          'ガーター風ストラップ付きロングソックス',
          'なし（素足が見える丈）'
        ])
      },
      {
        id: 'shoes',
        label: '靴',
        type: 'text',
        placeholder: '例：編み上げの黒レザーブーツ',
        generate: (g) => byGenre(g, {
          fantasy: ['膝下までの編み上げ革ブーツ', '軽快なスエードのショートブーツ', '金具付きの頑丈な旅用ブーツ', 'ヒール低めの革短靴'],
          modern: ['履き慣れた黒のサイドゴアブーツ', 'ボリュームソールのモノトーンスニーカー', 'クラシックなローファー', 'レースアップのレザー短靴'],
          scifi: ['磁気吸着ソール対応のタクティカルブーツ', '超軽量ニットスニーカー（発光ソール）', '強化フレーム入りのハイカットブーツ', '静音ソール仕様のスリッポンシューズ']
        })
      },
      {
        id: 'nails',
        label: 'ネイル',
        type: 'text',
        placeholder: '例：短く清潔に整えた自爪 / マットブラック',
        generate: () => pick([
          '短く清潔に整えた自爪（クリアのみ）',
          'マットブラックの単色ネイル',
          '肌馴染みの良いピンクベージュのワンカラー',
          '深みのあるボルドーのショートネイル',
          '爪先に細いシルバーラインを入れたフレンチ',
          '実用性重視で深爪気味に短くカット'
        ])
      },
      {
        id: 'hat',
        label: '帽子',
        type: 'text',
        placeholder: '例：なし / ベレー帽 / キャスケット',
        generate: () => pick([
          'なし',
          'なし',
          '黒のウールベレー帽',
          'つばの広いフェルトハット',
          '深めにかぶるシンプルなキャップ',
          'レトロなキャスケット',
          'フードをそのまま帽子代わりに使うことが多い'
        ])
      },
      {
        id: 'accessories',
        label: '装飾品',
        type: 'text',
        placeholder: '例：片耳だけの銀の羽根ピアス / 丸眼鏡',
        generate: (g) => byGenre(g, {
          fantasy: ['ひび割れた青い魔石のペンダント', '片耳だけの銀の羽根ピアス', '古い紋章入りの指輪', '革紐のチョーカー', '真鍮のブローチ'],
          modern: ['細フレームの丸眼鏡', '銀のリングネックレス', '左耳に並んだ3つのピアス', '年季の入ったレザーブレスレット', 'シンプルなアナログ腕時計'],
          scifi: ['旧世代型の光学バイザー', '認識票（ドッグタグ）型メモリチップ', '義手と同色のスマートウォッチ', '発光コード入りのチョーカー']
        })
      },
      {
        id: 'belt',
        label: 'ベルト',
        type: 'text',
        placeholder: '例：ポーチ付きの太め革ベルト',
        generate: (g) => byGenre(g, {
          fantasy: ['小瓶やポーチを下げた二重革ベルト', '真鍮バックルの太めレザーベルト', '剣吊り兼用のクロスベルト', '腰に巻いた装飾サッシュベルト'],
          modern: ['シンプルな黒のレザーベルト（銀バックル）', 'ガチャベルト（長めに垂らすスタイル）', '細身のブラウン革ベルト', 'なし（ウエストゴム・ベルトループ不使用）'],
          scifi: ['コブラバックル式のタクティカルベルト', '磁気アタッチメント付きユーティリティベルト', '発光ライン入りのテックウェビングベルト']
        })
      },
      {
        id: 'belongings',
        label: '愛用している持ち物',
        type: 'text',
        placeholder: '例：止まったままの懐中時計',
        generate: (g) => byGenre(g, {
          fantasy: ['古びた革表紙の観測手帳', '師匠から譲り受けた懐中時計', '薬草が詰まった腰ポーチ', '折りたたみ式の真鍮望遠鏡'],
          modern: ['首にかけているフィルムカメラ', '年季の入った万年筆と手帳', 'ノイズキャンセリングヘッドホン', '少し欠けたお守りキーホルダー'],
          scifi: ['カスタマイズされた小型ホロ端末', '暗号化済みデータストレージ', '携帯型メンテナンスキット', 'レトロな紙のメモ帳']
        })
      }
    ]
  },
  {
    id: 'personality',
    title: '5. 性格',
    fields: [
      {
        id: 'strength',
        label: '長所',
        type: 'text',
        placeholder: '例：冷静沈着で観察眼が鋭い',
        generate: () => pick([
          '冷静沈着で危機的状況でも取り乱さない',
          '抜群の行動力とポジティブさで周囲を引っ張る',
          '他人の小さな変化に気づく繊細な優しさ',
          '一度決めた約束は絶対に守る誠実さ',
          '常識にとらわれない柔軟な発想力',
          '知的好奇心が旺盛で調べることを惜しまない',
          '面倒見が良く、困っている人を見捨てられない'
        ])
      },
      {
        id: 'weakness',
        label: '欠点',
        type: 'text',
        placeholder: '例：一人で抱え込みすぎる',
        generate: () => pick([
          '何でも一人で抱え込み、他人を頼るのが下手',
          '興味のないことへの集中力が極端に低い',
          'お人好しすぎて損な役回りを引き受けがち',
          '負けず嫌いで挑発に乗ってしまうことがある',
          '極度の方向音痴で地図を見ても迷う',
          '完璧主義ゆえに自分の失敗を許せない'
        ])
      },
      {
        id: 'complex',
        label: 'コンプレックス',
        type: 'text',
        placeholder: '例：素直に甘えることができない',
        generate: () => pick([
          '素直に「ありがとう」「ごめん」と言うのが照れくさい',
          '感情を顔に出すのが下手で冷たい人だと誤解されがち',
          '体力や筋力に自信がなく、ここ一番で踏ん張れない',
          '優秀な周囲と比べて自分を凡人だと思い込んでいる',
          '過去の失敗を引きずって慎重になりすぎるところ',
          '目つきが悪く初対面で怖がられやすいこと'
        ])
      },
      {
        id: 'first_person',
        label: '一人称',
        type: 'text',
        placeholder: '例：私 / 俺 / 僕',
        generate: () => pick(['私（わたし）', '俺', '僕', 'あたし', '自分', 'ワタシ', 'わたくし', 'ウチ'])
      },
      {
        id: 'second_person',
        label: '二人称',
        type: 'text',
        placeholder: '例：あなた / 君 / 〇〇さん',
        generate: () => pick(['あなた・〇〇さん', 'お前・呼び捨て', '君・〇〇くん／さん', 'あんた・〇〇', '〇〇さん・そちら', 'キミ・呼び捨て', '貴方様・〇〇殿'])
      },
      {
        id: 'catchphrase',
        label: '口癖',
        type: 'text',
        placeholder: '例：「まあ、なんとかなるでしょ」',
        generate: () => pick([
          '「なるほど、面白いね」',
          '「まあ、なるようになるさ」',
          '「やれやれ、またか」',
          '「ちょっと待って、メモさせて」',
          '「合理的に考えよう」',
          '「とりあえず温かいものでも飲もう」',
          '「別に、大したことじゃない」'
        ])
      },
      {
        id: 'signature_line',
        label: '決め台詞',
        type: 'text',
        placeholder: '例：「確率はゼロじゃない。なら試す価値はある」',
        generate: () => pick([
          '「確率はゼロじゃない。なら試す価値はある」',
          '「約束は約束だ。最後まで付き合うよ」',
          '「面倒だけど……放っておけないな」',
          '「答えはもう出ている。あとは実行するだけだ」',
          '「ここからは俺のやり方でいかせてもらう」',
          '「大丈夫、まだ手は残っている」'
        ])
      },
      {
        id: 'values',
        label: '価値観',
        type: 'text',
        placeholder: '例：自分の目で見たものだけを信じる',
        generate: () => pick([
          '自分の目で確かめた事実だけを信じる',
          '大切な仲間を守るためならルールも破る',
          'どんな相手にも対等な敬意を払う',
          '後悔しない方、面白いと感じる方を選ぶ',
          '弱きを助け、理不尽には黙っていられない',
          '最小の労力で最大の成果を出すのが美学'
        ])
      },
      {
        id: 'likes',
        label: '好きなもの',
        type: 'text',
        placeholder: '例：深煎りコーヒー / 猫',
        generate: () => pick([
          '深煎りのブラックコーヒー',
          '雨の日の静かな窓辺',
          '辛いスパイス料理',
          '気まぐれな野良猫',
          '古い紙とインクの匂い',
          '夜更けの甘いココア',
          'よく手入れされた道具'
        ])
      },
      {
        id: 'hobby',
        label: '趣味',
        type: 'text',
        placeholder: '例：古書店巡り / 星空観測',
        generate: () => pick([
          '古書店巡りと絶版本の収集',
          '路地裏の隠れ家カフェ開拓',
          '星空観測と天体図鑑を眺めること',
          '機械や道具の分解・メンテナンス',
          'ボードゲームやパズルを解くこと',
          'フィルムカメラでの街歩き撮影',
          'オリジナルの料理レシピ研究'
        ])
      },
      {
        id: 'dislikes',
        label: '嫌いなもの',
        type: 'text',
        placeholder: '例：理不尽な命令 / 裏切り',
        generate: () => pick([
          '意味のない形式主義と理不尽な命令',
          '裏切りと平気で嘘をつく人間',
          '人混みと騒がしすぎる場所',
          'セロリと極端に甘いお菓子',
          '計画が直前でひっくり返ること',
          '約束の時間にルーズな態度'
        ])
      },
      {
        id: 'fears',
        label: '苦手なもの',
        type: 'text',
        placeholder: '例：早起き / ホラー映画',
        generate: () => pick([
          '早起きと冬の冷たい布団から出ること',
          'ホラー映画や怪談話（実は超怖がり）',
          '初対面の大人数が集まるパーティー',
          '高い場所や揺れる乗り物',
          '泣いている子どもをあやすこと',
          '細かすぎる事務書類の記入'
        ])
      },
      {
        id: 'stress_relief',
        label: 'ストレス解消法',
        type: 'text',
        placeholder: '例：深夜の散歩 / 運動',
        generate: () => pick([
          '目的を決めずにひたすら長距離を歩く',
          '無心になって道具や靴を磨き上げる',
          'ジムや訓練場で汗を流し切る',
          'お気に入りの音楽を大音量で聴く',
          'ノートに思いついたことを殴り書きする',
          '熱いシャワーを浴びて早く寝る'
        ])
      },
      {
        id: 'holiday',
        label: '休日の過ごし方',
        type: 'text',
        placeholder: '例：昼まで眠ってからカフェへ',
        generate: () => pick([
          '昼まで眠ってから近所の喫茶店でのんびりする',
          '凝ったスパイスカレーを一から仕込む',
          '誰にも邪魔されない場所で読書に没頭する',
          '日帰りで知らない駅や街をぶらつく',
          '溜まった家事とメンテナンスを一気に片付ける',
          '友人や相棒とボードゲーム大会を開く'
        ])
      }
    ]
  },
  {
    id: 'abilities',
    title: '6. 能力と職業',
    fields: [
      {
        id: 'occupation',
        label: '職業',
        type: 'text',
        placeholder: '例：古文書修復師 / 魔法剣士 / ハッカー',
        generate: (g) => byGenre(g, {
          fantasy: ['魔導書司書', '蒼穹の魔法剣士', '流浪の錬金術師', '王宮付き薬師', '遺跡調査官', '星詠みの占星術師', 'ギルドの調停人'],
          modern: ['フリーランスの調査探偵', '大学の民俗学助教', '深夜営業の古書店主', '救急救命医', 'フリーカメラマン', '警視庁の分析官', 'インディーゲーム開発者'],
          scifi: ['フリーランスのネットランナー', '恒星間輸送船の操舵士', 'サイバネティクス技師', '軌道警備隊の偵察兵', 'AI倫理監査官', 'データサルベージャー']
        })
      },
      {
        id: 'affiliation',
        label: '所属組織',
        type: 'text',
        placeholder: '例：王立図書館特別調査室 / 無所属',
        generate: (g) => byGenre(g, {
          fantasy: ['王立学術院・特務調査班', '冒険者ギルド「暁の灯」', '無所属（フリーランス）', '大陸商業連盟の護衛部門', '古遺物保全協会'],
          modern: ['個人事務所（ワンオペ）', '民俗学研究会・OBネットワーク', '独立系コンサルティング事務所', '地元のボランティア自警団', '無所属（フリーランス）'],
          scifi: ['軌道保安庁・特殊解析課', '地下ハッカー集団「NOCTURNE」', 'メガコーポ「アストラ社」元社員', '独立傭兵ギルド', 'コロニー自治評議会']
        })
      },
      {
        id: 'specialty_field',
        label: '得意分野',
        type: 'text',
        placeholder: '例：情報収集 / 暗号解読',
        generate: () => pick([
          '観察眼を活かした推理と状況分析',
          '相手の懐に入り込む交渉と情報収集',
          '古語・暗号・専門文書の解読',
          '地形を活かした隠密行動と撤退戦',
          '機械・道具の設計と現場修理',
          '負傷者のトリアージと医療知識'
        ])
      },
      {
        id: 'special_skill',
        label: '特技',
        type: 'text',
        placeholder: '例：応急処置 / 鍵開け / 料理',
        generate: () => pick([
          'どんな環境でも即席で道具を直す工作技術',
          '素早い応急処置と止血術',
          '一度歩いた道を完璧に覚える空間記憶',
          '誰とでも一瞬で距離を縮める料理の腕',
          '相手の足音だけで人数と距離を当てる聴覚',
          '短時間で要点をまとめる速記術'
        ])
      },
      {
        id: 'combat_style',
        label: '戦闘スタイル',
        type: 'text',
        placeholder: '例：中距離からの支援と罠の連携',
        generate: () => pick([
          '事前調査と罠で戦う前に勝敗を決める知略型',
          '機動力と手数で翻弄するスピード特化型',
          '味方のカバーと支援を最優先するサポート型',
          '一撃必殺のタイミングを待つカウンター型',
          '可能な限り対話と交渉で無血解決を狙う非暴力派',
          '状況に応じて近接・遠距離を切り替える万能型'
        ])
      },
      {
        id: 'weapon',
        label: '使用武器',
        type: 'text',
        placeholder: '例：細身のレイピア / スタンパルスガン',
        generate: (g) => byGenre(g, {
          fantasy: ['刻印入りの細身の片手剣', '折りたたみ式の魔導杖', '仕込み短剣と投げナイフ', '連発式の小型クロスボウ', '魔導書（グリモワール）'],
          modern: ['護身用のタクティカルライト', '特殊警棒', '競技用アーチェリー', '武器は持たず護身術のみ'],
          scifi: ['折りたたみ式高周波ブレード', '非殺傷スタンパルスガン', '武装ドローン×2機', '電磁ワイヤランチャー']
        })
      },
      {
        id: 'tool',
        label: '愛用ツール',
        type: 'text',
        placeholder: '例：万能マルチツール / 解析端末',
        generate: (g) => byGenre(g, {
          fantasy: ['錬金ポーションベルト', '魔力探知コンパス', '携帯用調合キット', '解錠ピックセット'],
          modern: ['高精度の小型ボイスレコーダー', '愛用の万能マルチツール', 'カスタム済みノートPC', '一眼レフカメラ'],
          scifi: ['神経直結型ハッキングデッキ', '光学迷彩クローク', '生体スキャナー端末', 'ナノリペアキット']
        })
      },
      {
        id: 'poor_at',
        label: '不得意なこと',
        type: 'text',
        placeholder: '例：大勢の前でのスピーチ',
        generate: () => pick([
          '事前の準備ができない突発的なアドリブ対応',
          '細かい事務手続きと書類作成',
          '大勢の前でのスピーチや社交界の場',
          '機械・デジタル機器の複雑な操作',
          '感情論だけで押し切られる議論',
          '絵を描くこと（壊滅的な画力）'
        ])
      },
      {
        id: 'battle_weakness',
        label: '弱点',
        type: 'text',
        placeholder: '例：正面からの力比べ / 長期戦',
        generate: () => pick([
          '正面からの純粋な力比べ',
          '体力を消耗する長期戦・持久戦',
          '氷結・極寒環境での行動低下',
          '視界を奪われる暗闇・煙幕戦',
          '味方を人質に取られる状況に極端に弱い',
          '至近距離での奇襲への反応が遅れがち'
        ])
      },
      {
        id: 'stat_str',
        label: '筋力 (STR)',
        type: 'text',
        placeholder: '例：12（3d6）',
        generate: () => `${rollDice(3, 6)}`
      },
      {
        id: 'stat_dex',
        label: '敏捷 (DEX)',
        type: 'text',
        placeholder: '例：14（3d6）',
        generate: () => `${rollDice(3, 6)}`
      },
      {
        id: 'stat_int',
        label: '知力 (INT)',
        type: 'text',
        placeholder: '例：16（3d6）',
        generate: () => `${rollDice(3, 6)}`
      },
      {
        id: 'stat_pow',
        label: '精神 (POW)',
        type: 'text',
        placeholder: '例：13（3d6）',
        generate: () => `${rollDice(3, 6)}`
      },
      {
        id: 'stat_cha',
        label: '魅力 (CHA)',
        type: 'text',
        placeholder: '例：11（3d6）',
        generate: () => `${rollDice(3, 6)}`
      },
      {
        id: 'stat_luk',
        label: '幸運 (LUK)',
        type: 'text',
        placeholder: '例：15（3d6）',
        generate: () => `${rollDice(3, 6)}`
      },
      {
        id: 'unique_skill',
        label: '特殊能力',
        type: 'textarea',
        wide: true,
        placeholder: '例：【残響視】物体に触れると直近24時間の強い記憶の断片を読み取れる',
        generate: (g) => byGenre(g, {
          fantasy: [
            '【星図の記憶】一度見た地形や魔法陣を完璧に再現し、空間把握能力を極限まで高める。',
            '【静寂の結界】半径5メートル以内の音を完全に遮断し、詠唱妨害や隠密に活用できる。',
            '【古語の残響】遺物や古文書に触れることで、持ち主の強い感情の断片を感じ取る。',
            '【蒼炎の付与】武器や道具に短時間だけ青い魔力炎を纏わせ、防御障壁を貫通する。'
          ],
          modern: [
            '【瞬間映像記憶】一度視界に入った書類や現場の配置を写真のように正確に思い出せる。',
            '【微表情リーディング】相手のわずかな視線や声色の揺らぎから嘘や動揺を察知する。',
            '【奇跡の悪運】致命的なトラブルに巻き込まれやすいが、土壇場で必ず活路を引き当てる。',
            '【即興ハック】身の回りにある日用品を組み合わせて予想外の打開策を作り出す。'
          ],
          scifi: [
            '【オーバークロック思考】0.5秒間だけ主観時間を約5倍に引き伸ばし、精密操作や回避を行う（使用後は強い疲労）。',
            '【ゴースト・プロトコル】監視カメラや生体センサーのログから自分の存在をリアルタイムに抹消する。',
            '【シンクロ・ドローン制御】脳波インターフェースで複数台の小型ドローンを自分の手足のように操る。',
            '【ノイズ解析】破損したデータや暗号通信から欠損部分を予測復元する特化型アルゴリズムを内蔵。'
          ]
        })
      }
    ]
  }
];
