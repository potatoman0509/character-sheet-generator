/**
 * キャラクターシート 全104項目定義 & 50パターンランダム生成データ
 */

import { PROFILE_POOLS } from './pools_profile.js';
import { OUTFIT_POOLS } from './pools_outfit.js';
import { MIND_SKILL_POOLS } from './pools_mind_skill.js';

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function makeRange(start, step, count, format) {
  return Array.from({ length: count }, (_, i) => format(Number((start + step * i).toFixed(2)), i));
}

const AGE_POOL = makeRange(15, 1, 50, (v) => `${v}歳`);

const BIRTHDAY_POOL = [
  '1月5日', '1月14日', '1月22日', '1月30日', '2月4日',
  '2月11日', '2月18日', '2月26日', '3月3日', '3月12日',
  '3月21日', '3月29日', '4月2日', '4月10日', '4月19日',
  '4月27日', '5月5日', '5月13日', '5月22日', '5月30日',
  '6月6日', '6月15日', '6月23日', '6月29日', '7月4日',
  '7月12日', '7月20日', '7月28日', '8月3日', '8月11日',
  '8月19日', '8月27日', '9月5日', '9月14日', '9月22日',
  '9月29日', '10月4日', '10月12日', '10月20日', '10月28日',
  '11月3日', '11月11日', '11月19日', '11月27日', '12月2日',
  '12月9日', '12月16日', '12月24日', '12月28日', '12月31日'
];

const STAT_POOL = makeRange(31, 1, 50, (v) => `${v}`);

const BUST_CUP_POOL = [
  'AA60', 'AA65', 'AA70', 'AA75', 'AA80',
  'A60', 'A65', 'A70', 'A75', 'A80',
  'B60', 'B65', 'B70', 'B75', 'B80',
  'C60', 'C65', 'C70', 'C75', 'C80',
  'D60', 'D65', 'D70', 'D75', 'D80',
  'E60', 'E65', 'E70', 'E75', 'E80',
  'F60', 'F65', 'F70', 'F75', 'F80',
  'G60', 'G65', 'G70', 'G75', 'G80',
  'H65', 'H70', 'H75', 'H80', 'I65',
  'I70', 'I75', 'J70', 'J75', '該当なし'
];

const BODY_POOLS = {
  height: makeRange(145, 1, 50, (v) => `${v}cm`),
  weight: makeRange(40.0, 1.0, 50, (v) => `${v.toFixed(1)}kg`),
  headCirc: makeRange(52.0, 0.2, 50, (v) => `${v.toFixed(1)}cm`),
  neckCirc: makeRange(29.0, 0.25, 50, (v) => `${v.toFixed(1)}cm`),
  shoulder: makeRange(35.0, 0.35, 50, (v) => `${v.toFixed(1)}cm`),
  topBust: makeRange(72.0, 0.7, 50, (v) => `${v.toFixed(1)}cm`),
  underBust: makeRange(62.0, 0.5, 50, (v) => `${v.toFixed(1)}cm`),
  bustCup: BUST_CUP_POOL,
  waist: makeRange(53.0, 0.6, 50, (v) => `${v.toFixed(1)}cm`),
  hip: makeRange(78.0, 0.6, 50, (v) => `${v.toFixed(1)}cm`),
  inseam: makeRange(65.0, 0.5, 50, (v) => `${v.toFixed(1)}cm`),
  reach: makeRange(144.0, 1.1, 50, (v) => `${v.toFixed(1)}cm`),
  armLength: makeRange(48.0, 0.4, 50, (v) => `${v.toFixed(1)}cm`),
  upperArm: makeRange(20.0, 0.3, 50, (v) => `${v.toFixed(1)}cm`),
  forearm: makeRange(17.5, 0.25, 50, (v) => `${v.toFixed(1)}cm`),
  wrist: makeRange(13.0, 0.12, 50, (v) => `${v.toFixed(1)}cm`),
  palmSize: makeRange(15.5, 0.1, 50, (v) => `縦${v.toFixed(1)}cm × 横${(v * 0.46).toFixed(1)}cm`),
  fingerThumb: makeRange(5.0, 0.05, 50, (v) => `${v.toFixed(2)}cm`),
  fingerIndex: makeRange(6.0, 0.05, 50, (v) => `${v.toFixed(2)}cm`),
  fingerMiddle: makeRange(6.6, 0.05, 50, (v) => `${v.toFixed(2)}cm`),
  fingerRing: makeRange(6.1, 0.05, 50, (v) => `${v.toFixed(2)}cm`),
  fingerPinky: makeRange(4.8, 0.05, 50, (v) => `${v.toFixed(2)}cm`),
  thigh: makeRange(42.0, 0.4, 50, (v) => `${v.toFixed(1)}cm`),
  calf: makeRange(29.0, 0.25, 50, (v) => `${v.toFixed(1)}cm`),
  footSize: makeRange(21.0, 0.2, 50, (v) => `${v.toFixed(1)}cm`),
  footWidth: makeRange(8.2, 0.06, 50, (v) => `${v.toFixed(2)}cm`),
  headRatio: makeRange(6.0, 0.06, 50, (v) => `${v.toFixed(2)}頭身`),
  bmi: makeRange(16.5, 0.2, 50, (v) => `${v.toFixed(1)}`),
  bodyFat: makeRange(9.0, 0.4, 50, (v) => `${v.toFixed(1)}%`)
};

BODY_POOLS.threeSizes = Array.from({ length: 50 }, (_, i) => {
  const b = 74 + Math.floor(i / 2) + (i % 2) * 2;
  const w = 54 + Math.floor(i / 2) + (i % 3);
  const h = 79 + Math.floor(i / 2) + ((i + 1) % 3);
  return `B${b} / W${w} / H${h}`;
});

function clampIndex(idx) {
  return Math.max(0, Math.min(49, Math.round(idx)));
}

/**
 * 一括生成時に身長・体重ベースの自然なインデックス付近から50パターンを選ぶコンテキスト
 */
export function createBodyContext(existingValues = {}) {
  const parsedHeight = parseFloat(String(existingValues.height || '').replace(/[^0-9.]/g, ''));
  const baseIdx =
    Number.isFinite(parsedHeight) && parsedHeight >= 145 && parsedHeight <= 194
      ? clampIndex(parsedHeight - 145)
      : Math.floor(Math.random() * 50);

  const jitter = (spread = 6) => clampIndex(baseIdx + Math.floor(Math.random() * (spread * 2 + 1)) - spread);

  const height = BODY_POOLS.height[baseIdx];
  const weightIdx = jitter(5);
  const weight = BODY_POOLS.weight[weightIdx];
  const topBustIdx = jitter(8);
  const underBustIdx = jitter(6);
  const waistIdx = jitter(6);
  const hipIdx = jitter(6);

  const bNum = Math.round(parseFloat(BODY_POOLS.topBust[topBustIdx]));
  const wNum = Math.round(parseFloat(BODY_POOLS.waist[waistIdx]));
  const hNum = Math.round(parseFloat(BODY_POOLS.hip[hipIdx]));

  return {
    height,
    weight,
    threeSizes: `B${bNum} / W${wNum} / H${hNum}`,
    headCirc: BODY_POOLS.headCirc[jitter(5)],
    neckCirc: BODY_POOLS.neckCirc[jitter(5)],
    shoulder: BODY_POOLS.shoulder[jitter(4)],
    topBust: BODY_POOLS.topBust[topBustIdx],
    underBust: BODY_POOLS.underBust[underBustIdx],
    bustCup: pick(BODY_POOLS.bustCup),
    waist: BODY_POOLS.waist[waistIdx],
    hip: BODY_POOLS.hip[hipIdx],
    inseam: BODY_POOLS.inseam[jitter(4)],
    reach: BODY_POOLS.reach[jitter(3)],
    armLength: BODY_POOLS.armLength[jitter(4)],
    upperArm: BODY_POOLS.upperArm[jitter(6)],
    forearm: BODY_POOLS.forearm[jitter(6)],
    wrist: BODY_POOLS.wrist[jitter(5)],
    palmSize: BODY_POOLS.palmSize[jitter(4)],
    fingerThumb: BODY_POOLS.fingerThumb[jitter(4)],
    fingerIndex: BODY_POOLS.fingerIndex[jitter(4)],
    fingerMiddle: BODY_POOLS.fingerMiddle[jitter(4)],
    fingerRing: BODY_POOLS.fingerRing[jitter(4)],
    fingerPinky: BODY_POOLS.fingerPinky[jitter(4)],
    thigh: BODY_POOLS.thigh[jitter(6)],
    calf: BODY_POOLS.calf[jitter(6)],
    footSize: BODY_POOLS.footSize[jitter(4)],
    footWidth: BODY_POOLS.footWidth[jitter(5)],
    headRatio: BODY_POOLS.headRatio[jitter(8)],
    bmi: BODY_POOLS.bmi[jitter(8)],
    bodyFat: BODY_POOLS.bodyFat[jitter(10)]
  };
}

export const GENRE_OPTIONS = [
  { value: 'all', label: 'すべてのジャンル' },
  { value: 'fantasy', label: 'ファンタジー・異世界' },
  { value: 'modern', label: '現代・日常・ミステリー' },
  { value: 'scifi', label: 'SF・サイバーパンク' }
];

export const CHARACTER_CATEGORIES = [
  {
    id: 'basic',
    title: '1. 基本プロフィール',
    fields: [
      { id: 'name', label: '名前', type: 'text', placeholder: '例：神崎 湊', pool: PROFILE_POOLS.name, generate: () => pick(PROFILE_POOLS.name) },
      { id: 'alias', label: '通り名', type: 'text', placeholder: '例：銀翼の孤狼', pool: PROFILE_POOLS.alias, generate: () => pick(PROFILE_POOLS.alias) },
      { id: 'age', label: '年齢', type: 'text', placeholder: '例：24歳', pool: AGE_POOL, generate: () => pick(AGE_POOL) },
      { id: 'apparent_age', label: '見た目年齢', type: 'text', placeholder: '例：20代前半', pool: PROFILE_POOLS.apparent_age, generate: () => pick(PROFILE_POOLS.apparent_age) },
      { id: 'gender', label: '性別', type: 'text', placeholder: '例：女性', pool: PROFILE_POOLS.gender, generate: () => pick(PROFILE_POOLS.gender) },
      { id: 'race', label: '種族', type: 'text', placeholder: '例：人間', pool: PROFILE_POOLS.race, generate: () => pick(PROFILE_POOLS.race) },
      { id: 'origin', label: '出自', type: 'text', placeholder: '例：旧家の分家出身', pool: PROFILE_POOLS.origin, generate: () => pick(PROFILE_POOLS.origin) },
      { id: 'hometown', label: '出身地', type: 'text', placeholder: '例：霧深い北の港町', pool: PROFILE_POOLS.hometown, generate: () => pick(PROFILE_POOLS.hometown) },
      { id: 'current_base', label: '現在の拠点', type: 'text', placeholder: '例：都心の古い雑居ビル一室', pool: PROFILE_POOLS.current_base, generate: () => pick(PROFILE_POOLS.current_base) },
      { id: 'birthday', label: '誕生日', type: 'text', placeholder: '例：10月12日', pool: BIRTHDAY_POOL, generate: () => pick(BIRTHDAY_POOL) },
      { id: 'zodiac', label: '星座', type: 'text', placeholder: '例：天秤座', pool: PROFILE_POOLS.zodiac, generate: () => pick(PROFILE_POOLS.zodiac) },
      { id: 'blood_type', label: '血液型', type: 'text', placeholder: '例：O型', pool: PROFILE_POOLS.blood_type, generate: () => pick(PROFILE_POOLS.blood_type) },
      { id: 'constitution', label: '体質', type: 'text', placeholder: '例：夜行性', pool: PROFILE_POOLS.constitution, generate: () => pick(PROFILE_POOLS.constitution) },
      { id: 'height', label: '身長', type: 'text', placeholder: '例：168cm', pool: BODY_POOLS.height, generate: (_g, ctx) => (ctx ? ctx.height : pick(BODY_POOLS.height)) },
      { id: 'weight', label: '体重', type: 'text', placeholder: '例：55.0kg', pool: BODY_POOLS.weight, generate: (_g, ctx) => (ctx ? ctx.weight : pick(BODY_POOLS.weight)) },
      { id: 'three_sizes', label: 'スリーサイズ', type: 'text', placeholder: '例：B86 / W60 / H88', pool: BODY_POOLS.threeSizes, generate: (_g, ctx) => (ctx ? ctx.threeSizes : pick(BODY_POOLS.threeSizes)) },
      { id: 'dominant_hand', label: '利き手', type: 'text', placeholder: '例：右利き', pool: PROFILE_POOLS.dominant_hand, generate: () => pick(PROFILE_POOLS.dominant_hand) }
    ]
  },
  {
    id: 'body_size',
    title: '2. 身体サイズ',
    fields: [
      { id: 'head_circumference', label: '頭囲', type: 'text', placeholder: '例：56.0cm', pool: BODY_POOLS.headCirc, generate: (_g, ctx) => (ctx ? ctx.headCirc : pick(BODY_POOLS.headCirc)) },
      { id: 'neck_circumference', label: '首周り', type: 'text', placeholder: '例：33.5cm', pool: BODY_POOLS.neckCirc, generate: (_g, ctx) => (ctx ? ctx.neckCirc : pick(BODY_POOLS.neckCirc)) },
      { id: 'shoulder_width', label: '肩幅', type: 'text', placeholder: '例：41.0cm', pool: BODY_POOLS.shoulder, generate: (_g, ctx) => (ctx ? ctx.shoulder : pick(BODY_POOLS.shoulder)) },
      { id: 'top_bust', label: 'トップバスト', type: 'text', placeholder: '例：86.0cm', pool: BODY_POOLS.topBust, generate: (_g, ctx) => (ctx ? ctx.topBust : pick(BODY_POOLS.topBust)) },
      { id: 'under_bust', label: 'アンダーバスト', type: 'text', placeholder: '例：70.0cm', pool: BODY_POOLS.underBust, generate: (_g, ctx) => (ctx ? ctx.underBust : pick(BODY_POOLS.underBust)) },
      { id: 'bust_cup', label: 'バストカップ', type: 'text', placeholder: '例：C70', pool: BODY_POOLS.bustCup, generate: (_g, ctx) => (ctx ? ctx.bustCup : pick(BODY_POOLS.bustCup)) },
      { id: 'waist', label: 'ウエスト', type: 'text', placeholder: '例：60.5cm', pool: BODY_POOLS.waist, generate: (_g, ctx) => (ctx ? ctx.waist : pick(BODY_POOLS.waist)) },
      { id: 'hip', label: 'ヒップ', type: 'text', placeholder: '例：88.0cm', pool: BODY_POOLS.hip, generate: (_g, ctx) => (ctx ? ctx.hip : pick(BODY_POOLS.hip)) },
      { id: 'inseam', label: '股下', type: 'text', placeholder: '例：78.5cm', pool: BODY_POOLS.inseam, generate: (_g, ctx) => (ctx ? ctx.inseam : pick(BODY_POOLS.inseam)) },
      { id: 'reach', label: 'リーチ', type: 'text', placeholder: '例：170.0cm', pool: BODY_POOLS.reach, generate: (_g, ctx) => (ctx ? ctx.reach : pick(BODY_POOLS.reach)) },
      { id: 'arm_length', label: '腕長', type: 'text', placeholder: '例：56.5cm', pool: BODY_POOLS.armLength, generate: (_g, ctx) => (ctx ? ctx.armLength : pick(BODY_POOLS.armLength)) },
      { id: 'upper_arm', label: '上腕囲', type: 'text', placeholder: '例：25.5cm', pool: BODY_POOLS.upperArm, generate: (_g, ctx) => (ctx ? ctx.upperArm : pick(BODY_POOLS.upperArm)) },
      { id: 'forearm', label: '前腕囲', type: 'text', placeholder: '例：21.5cm', pool: BODY_POOLS.forearm, generate: (_g, ctx) => (ctx ? ctx.forearm : pick(BODY_POOLS.forearm)) },
      { id: 'wrist', label: '手首周り', type: 'text', placeholder: '例：15.0cm', pool: BODY_POOLS.wrist, generate: (_g, ctx) => (ctx ? ctx.wrist : pick(BODY_POOLS.wrist)) },
      { id: 'palm_size', label: '手のひらサイズ', type: 'text', placeholder: '例：縦17.5cm × 横8.0cm', pool: BODY_POOLS.palmSize, generate: (_g, ctx) => (ctx ? ctx.palmSize : pick(BODY_POOLS.palmSize)) },
      { id: 'finger_thumb', label: '親指の長さ', type: 'text', placeholder: '例：6.00cm', pool: BODY_POOLS.fingerThumb, generate: (_g, ctx) => (ctx ? ctx.fingerThumb : pick(BODY_POOLS.fingerThumb)) },
      { id: 'finger_index', label: '人差し指の長さ', type: 'text', placeholder: '例：7.00cm', pool: BODY_POOLS.fingerIndex, generate: (_g, ctx) => (ctx ? ctx.fingerIndex : pick(BODY_POOLS.fingerIndex)) },
      { id: 'finger_middle', label: '中指の長さ', type: 'text', placeholder: '例：7.60cm', pool: BODY_POOLS.fingerMiddle, generate: (_g, ctx) => (ctx ? ctx.fingerMiddle : pick(BODY_POOLS.fingerMiddle)) },
      { id: 'finger_ring', label: '薬指の長さ', type: 'text', placeholder: '例：7.10cm', pool: BODY_POOLS.fingerRing, generate: (_g, ctx) => (ctx ? ctx.fingerRing : pick(BODY_POOLS.fingerRing)) },
      { id: 'finger_pinky', label: '小指の長さ', type: 'text', placeholder: '例：5.70cm', pool: BODY_POOLS.fingerPinky, generate: (_g, ctx) => (ctx ? ctx.fingerPinky : pick(BODY_POOLS.fingerPinky)) },
      { id: 'thigh', label: '太ももの太さ', type: 'text', placeholder: '例：49.5cm', pool: BODY_POOLS.thigh, generate: (_g, ctx) => (ctx ? ctx.thigh : pick(BODY_POOLS.thigh)) },
      { id: 'calf', label: 'ふくらはぎの太さ', type: 'text', placeholder: '例：33.5cm', pool: BODY_POOLS.calf, generate: (_g, ctx) => (ctx ? ctx.calf : pick(BODY_POOLS.calf)) },
      { id: 'foot_size', label: '足のサイズ', type: 'text', placeholder: '例：24.5cm', pool: BODY_POOLS.footSize, generate: (_g, ctx) => (ctx ? ctx.footSize : pick(BODY_POOLS.footSize)) },
      { id: 'foot_width', label: '足幅', type: 'text', placeholder: '例：9.60cm', pool: BODY_POOLS.footWidth, generate: (_g, ctx) => (ctx ? ctx.footWidth : pick(BODY_POOLS.footWidth)) },
      { id: 'head_ratio', label: '頭身比', type: 'text', placeholder: '例：7.20頭身', pool: BODY_POOLS.headRatio, generate: (_g, ctx) => (ctx ? ctx.headRatio : pick(BODY_POOLS.headRatio)) },
      { id: 'bmi', label: 'BMI', type: 'text', placeholder: '例：19.8', pool: BODY_POOLS.bmi, generate: (_g, ctx) => (ctx ? ctx.bmi : pick(BODY_POOLS.bmi)) },
      { id: 'body_fat', label: '体脂肪率', type: 'text', placeholder: '例：18.5%', pool: BODY_POOLS.bodyFat, generate: (_g, ctx) => (ctx ? ctx.bodyFat : pick(BODY_POOLS.bodyFat)) }
    ]
  },
  {
    id: 'appearance',
    title: '3. 容姿の特徴',
    fields: [
      { id: 'build', label: '体格', type: 'text', placeholder: '例：引き締まったアスリート体型', pool: PROFILE_POOLS.build, generate: () => pick(PROFILE_POOLS.build) },
      { id: 'skin_color', label: '肌の色', type: 'text', placeholder: '例：透き通るような色白', pool: PROFILE_POOLS.skin_color, generate: () => pick(PROFILE_POOLS.skin_color) },
      { id: 'skin_texture', label: '肌質', type: 'text', placeholder: '例：きめ細かくしっとりした陶器肌', pool: PROFILE_POOLS.skin_texture, generate: () => pick(PROFILE_POOLS.skin_texture) },
      { id: 'face_shape', label: '輪郭', type: 'text', placeholder: '例：整った卵型', pool: PROFILE_POOLS.face_shape, generate: () => pick(PROFILE_POOLS.face_shape) },
      { id: 'eye_shape', label: '目の形', type: 'text', placeholder: '例：鋭い切れ長', pool: PROFILE_POOLS.eye_shape, generate: () => pick(PROFILE_POOLS.eye_shape) },
      { id: 'eye_color', label: '目の色', type: 'text', placeholder: '例：琥珀色', pool: PROFILE_POOLS.eye_color, generate: () => pick(PROFILE_POOLS.eye_color) },
      { id: 'eyebrows', label: '眉の形', type: 'text', placeholder: '例：凛々しい直線眉', pool: PROFILE_POOLS.eyebrows, generate: () => pick(PROFILE_POOLS.eyebrows) },
      { id: 'nose', label: '鼻', type: 'text', placeholder: '例：すっと通った高い鼻筋', pool: PROFILE_POOLS.nose, generate: () => pick(PROFILE_POOLS.nose) },
      { id: 'mouth', label: '口元', type: 'text', placeholder: '例：口角が自然に上がった微笑み口', pool: PROFILE_POOLS.mouth, generate: () => pick(PROFILE_POOLS.mouth) },
      { id: 'hair_style', label: '髪型', type: 'text', placeholder: '例：無造作ショート', pool: PROFILE_POOLS.hair_style, generate: () => pick(PROFILE_POOLS.hair_style) },
      { id: 'hair_color', label: '髪色', type: 'text', placeholder: '例：銀髪', pool: PROFILE_POOLS.hair_color, generate: () => pick(PROFILE_POOLS.hair_color) },
      { id: 'ears', label: '耳', type: 'text', placeholder: '例：小さく丸い耳', pool: PROFILE_POOLS.ears, generate: () => pick(PROFILE_POOLS.ears) },
      { id: 'unique_body_trait', label: '身体の固有特徴', type: 'text', placeholder: '例：左目の下に泣きぼくろ', pool: PROFILE_POOLS.unique_body_trait, generate: () => pick(PROFILE_POOLS.unique_body_trait) },
      { id: 'scars', label: '傷跡', type: 'text', placeholder: '例：右頬にうっすら細い古傷', pool: PROFILE_POOLS.scars, generate: () => pick(PROFILE_POOLS.scars) },
      { id: 'tattoo', label: 'タトゥー', type: 'text', placeholder: '例：左手首内側に小さな幾何学模様', pool: PROFILE_POOLS.tattoo, generate: () => pick(PROFILE_POOLS.tattoo) },
      { id: 'scent', label: '匂い', type: 'text', placeholder: '例：清潔な石鹸と柔軟剤の香り', pool: PROFILE_POOLS.scent, generate: () => pick(PROFILE_POOLS.scent) },
      { id: 'voice', label: '声質', type: 'text', placeholder: '例：落ち着いた低音', pool: PROFILE_POOLS.voice, generate: () => pick(PROFILE_POOLS.voice) },
      { id: 'speech_style', label: '話し方', type: 'text', placeholder: '例：丁寧語ベース', pool: PROFILE_POOLS.speech_style, generate: () => pick(PROFILE_POOLS.speech_style) },
      { id: 'first_impression', label: '第一印象', type: 'text', placeholder: '例：クールで近寄りがたいが話すと気さく', pool: PROFILE_POOLS.first_impression, generate: () => pick(PROFILE_POOLS.first_impression) }
    ]
  },
  {
    id: 'outfit',
    title: '4. 衣装デザイン',
    fields: [
      { id: 'innerwear', label: 'インナー', type: 'text', placeholder: '例：黒のタートルネックリブニット', pool: OUTFIT_POOLS.innerwear, generate: () => pick(OUTFIT_POOLS.innerwear) },
      { id: 'tops', label: 'トップス', type: 'text', placeholder: '例：少し着崩した白のボタンダウンシャツ', pool: OUTFIT_POOLS.tops, generate: () => pick(OUTFIT_POOLS.tops) },
      { id: 'outerwear', label: 'アウター', type: 'text', placeholder: '例：黒のロングチェスターコート', pool: OUTFIT_POOLS.outerwear, generate: () => pick(OUTFIT_POOLS.outerwear) },
      { id: 'bottoms', label: 'ボトムス', type: 'text', placeholder: '例：黒のワイドスラックス', pool: OUTFIT_POOLS.bottoms, generate: () => pick(OUTFIT_POOLS.bottoms) },
      { id: 'legwear', label: 'レッグウェア', type: 'text', placeholder: '例：黒の厚手リブソックス', pool: OUTFIT_POOLS.legwear, generate: () => pick(OUTFIT_POOLS.legwear) },
      { id: 'shoes', label: '靴', type: 'text', placeholder: '例：履き慣れた黒のサイドゴアブーツ', pool: OUTFIT_POOLS.shoes, generate: () => pick(OUTFIT_POOLS.shoes) },
      { id: 'nails', label: 'ネイル', type: 'text', placeholder: '例：短く清潔に整えた自爪', pool: OUTFIT_POOLS.nails, generate: () => pick(OUTFIT_POOLS.nails) },
      { id: 'hat', label: '帽子', type: 'text', placeholder: '例：黒のウールベレー帽', pool: OUTFIT_POOLS.hat, generate: () => pick(OUTFIT_POOLS.hat) },
      { id: 'accessories', label: '装飾品', type: 'text', placeholder: '例：片耳だけの銀の羽根ピアス', pool: OUTFIT_POOLS.accessories, generate: () => pick(OUTFIT_POOLS.accessories) },
      { id: 'belt', label: 'ベルト', type: 'text', placeholder: '例：シンプルな黒のレザーベルト', pool: OUTFIT_POOLS.belt, generate: () => pick(OUTFIT_POOLS.belt) },
      { id: 'belongings', label: '愛用している持ち物', type: 'text', placeholder: '例：師匠から譲り受けた懐中時計', pool: OUTFIT_POOLS.belongings, generate: () => pick(OUTFIT_POOLS.belongings) }
    ]
  },
  {
    id: 'personality',
    title: '5. 性格',
    fields: [
      { id: 'strength', label: '長所', type: 'text', placeholder: '例：冷静沈着で危機的状況でも取り乱さない', pool: MIND_SKILL_POOLS.strength, generate: () => pick(MIND_SKILL_POOLS.strength) },
      { id: 'weakness', label: '欠点', type: 'text', placeholder: '例：何でも一人で抱え込み他人を頼るのが下手', pool: MIND_SKILL_POOLS.weakness, generate: () => pick(MIND_SKILL_POOLS.weakness) },
      { id: 'complex', label: 'コンプレックス', type: 'text', placeholder: '例：素直にありがとうやごめんと言うのが照れくさい', pool: MIND_SKILL_POOLS.complex, generate: () => pick(MIND_SKILL_POOLS.complex) },
      { id: 'first_person', label: '一人称', type: 'text', placeholder: '例：私', pool: MIND_SKILL_POOLS.first_person, generate: () => pick(MIND_SKILL_POOLS.first_person) },
      { id: 'second_person', label: '二人称', type: 'text', placeholder: '例：あなた', pool: MIND_SKILL_POOLS.second_person, generate: () => pick(MIND_SKILL_POOLS.second_person) },
      { id: 'catchphrase', label: '口癖', type: 'text', placeholder: '例：「まあ、なるようになるさ」', pool: MIND_SKILL_POOLS.catchphrase, generate: () => pick(MIND_SKILL_POOLS.catchphrase) },
      { id: 'signature_line', label: '決め台詞', type: 'text', placeholder: '例：「確率はゼロじゃない。なら試す価値はある」', pool: MIND_SKILL_POOLS.signature_line, generate: () => pick(MIND_SKILL_POOLS.signature_line) },
      { id: 'values', label: '価値観', type: 'text', placeholder: '例：自分の目で確かめた事実だけを信じる', pool: MIND_SKILL_POOLS.values, generate: () => pick(MIND_SKILL_POOLS.values) },
      { id: 'likes', label: '好きなもの', type: 'text', placeholder: '例：深煎りのブラックコーヒー', pool: MIND_SKILL_POOLS.likes, generate: () => pick(MIND_SKILL_POOLS.likes) },
      { id: 'hobby', label: '趣味', type: 'text', placeholder: '例：古書店巡りと絶版本の収集', pool: MIND_SKILL_POOLS.hobby, generate: () => pick(MIND_SKILL_POOLS.hobby) },
      { id: 'dislikes', label: '嫌いなもの', type: 'text', placeholder: '例：意味のない形式主義と理不尽な命令', pool: MIND_SKILL_POOLS.dislikes, generate: () => pick(MIND_SKILL_POOLS.dislikes) },
      { id: 'fears', label: '苦手なもの', type: 'text', placeholder: '例：早起きと冬の冷たい布団から出ること', pool: MIND_SKILL_POOLS.fears, generate: () => pick(MIND_SKILL_POOLS.fears) },
      { id: 'stress_relief', label: 'ストレス解消法', type: 'text', placeholder: '例：目的を決めずにひたすら長距離を歩く', pool: MIND_SKILL_POOLS.stress_relief, generate: () => pick(MIND_SKILL_POOLS.stress_relief) },
      { id: 'holiday', label: '休日の過ごし方', type: 'text', placeholder: '例：昼まで眠ってから近所の喫茶店でのんびり', pool: MIND_SKILL_POOLS.holiday, generate: () => pick(MIND_SKILL_POOLS.holiday) }
    ]
  },
  {
    id: 'abilities',
    title: '6. 能力と職業',
    fields: [
      { id: 'occupation', label: '職業', type: 'text', placeholder: '例：古文書修復師', pool: MIND_SKILL_POOLS.occupation, generate: () => pick(MIND_SKILL_POOLS.occupation) },
      { id: 'affiliation', label: '所属組織', type: 'text', placeholder: '例：王立学術院・特務調査班', pool: MIND_SKILL_POOLS.affiliation, generate: () => pick(MIND_SKILL_POOLS.affiliation) },
      { id: 'specialty_field', label: '得意分野', type: 'text', placeholder: '例：観察眼を活かした推理と状況分析', pool: MIND_SKILL_POOLS.specialty_field, generate: () => pick(MIND_SKILL_POOLS.specialty_field) },
      { id: 'special_skill', label: '特技', type: 'text', placeholder: '例：素早い応急処置と止血術', pool: MIND_SKILL_POOLS.special_skill, generate: () => pick(MIND_SKILL_POOLS.special_skill) },
      { id: 'combat_style', label: '戦闘スタイル', type: 'text', placeholder: '例：事前調査と罠で戦う前に勝敗を決める知略型', pool: MIND_SKILL_POOLS.combat_style, generate: () => pick(MIND_SKILL_POOLS.combat_style) },
      { id: 'weapon', label: '使用武器', type: 'text', placeholder: '例：刻印入りの細身の片手剣', pool: MIND_SKILL_POOLS.weapon, generate: () => pick(MIND_SKILL_POOLS.weapon) },
      { id: 'tool', label: '愛用ツール', type: 'text', placeholder: '例：愛用の万能マルチツール', pool: MIND_SKILL_POOLS.tool, generate: () => pick(MIND_SKILL_POOLS.tool) },
      { id: 'poor_at', label: '不得意なこと', type: 'text', placeholder: '例：細かい事務手続きと書類作成', pool: MIND_SKILL_POOLS.poor_at, generate: () => pick(MIND_SKILL_POOLS.poor_at) },
      { id: 'battle_weakness', label: '弱点', type: 'text', placeholder: '例：正面からの純粋な力比べ', pool: MIND_SKILL_POOLS.battle_weakness, generate: () => pick(MIND_SKILL_POOLS.battle_weakness) },
      { id: 'stat_str', label: '筋力', type: 'text', placeholder: '例：55', pool: STAT_POOL, generate: () => pick(STAT_POOL) },
      { id: 'stat_dex', label: '敏捷', type: 'text', placeholder: '例：64', pool: STAT_POOL, generate: () => pick(STAT_POOL) },
      { id: 'stat_int', label: '知力', type: 'text', placeholder: '例：72', pool: STAT_POOL, generate: () => pick(STAT_POOL) },
      { id: 'stat_pow', label: '精神', type: 'text', placeholder: '例：60', pool: STAT_POOL, generate: () => pick(STAT_POOL) },
      { id: 'stat_cha', label: '魅力', type: 'text', placeholder: '例：58', pool: STAT_POOL, generate: () => pick(STAT_POOL) },
      { id: 'stat_luk', label: '幸運', type: 'text', placeholder: '例：66', pool: STAT_POOL, generate: () => pick(STAT_POOL) },
      { id: 'unique_skill', label: '特殊能力', type: 'textarea', wide: true, placeholder: '例：【星図の記憶】一度見た地形や構造を完璧に再現する', pool: MIND_SKILL_POOLS.unique_skill, generate: () => pick(MIND_SKILL_POOLS.unique_skill) }
    ]
  }
];
