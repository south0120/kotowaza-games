import { isRtl } from './direction.js';
import { fill, rounds } from './rounds.js';
import {hi} from './play-b-hi.js';
import {es} from './play-b-es.js';
import {ar} from './play-b-ar.js';

// Each row is Japanese, English, then Simplified Chinese. Numeric slots are supplied by the game.
const copy = {
  brush: {
    model: ['お手本「{0}」', 'Model: {0}', '范字「{0}」'],
    clock: ['{0}/5　{1}秒', '{0}/5 · {1}s', '{0}/5　{1}秒'],
    prompt: ['足りない一画を指で書こう', 'Draw the missing stroke', '用手指补上缺少的一笔'],
    good: ['会心の一画！　{0}点', 'Great stroke! {0} pts', '写得漂亮！{0}分'],
    near: ['おしい！　{0}点', 'Close! {0} pts', '就差一点！{0}分'],
    missed: ['お手本は朱色　{0}点', 'Model stroke in red · {0} pts', '红色是示范笔画　{0}分'],
    help: ['書道の清書。お手本を見て足りない一画をなぞる。矢印で筆先移動、スペースで筆を置く・離す。', 'Look at the model character and draw its missing stroke. Arrow keys move the brush. Press Space to start or finish a stroke.', '对照范字，补上缺少的一笔。方向键移动笔尖，空格键落笔或收笔。'],
    result: ['五文字を清書。会心の一画は {0}文字！', 'Five characters finished. Great strokes: {0}/5.', '完成了五个字，其中写得漂亮的有{0}个！']
  },
  tails: {
    fox: ['キツネ', 'Fox', '狐狸'], tanuki: ['タヌキ', 'Raccoon dog', '貉'],
    rabbit: ['ウサギ', 'Rabbit', '兔子'], pig: ['ブタ', 'Pig', '猪'],
    cat: ['ネコ', 'Cat', '猫'], chipmunk: ['シマリス', 'Chipmunk', '花栗鼠'],
    points: ['{0}点', '{0} pts', '{0}分'],
    prompt: ['このしっぽ、だれの？', 'Whose tail is this?', '这是谁的尾巴？'],
    correct: ['正解！　{0}', 'Correct! {0}', '答对了！{0}'],
    reveal: ['正体は…　{0}', 'It was… {0}', '原来是……{0}'],
    help: ['草むらから出ているしっぽを見て、動物を三択で当てる。数字キー1から3でも回答。', 'Look at the tail sticking out of the bushes. Pick one of the three animals, or press 1, 2, or 3.', '看草丛里露出的尾巴，从三种动物中选出答案。也可按数字键1至3。'],
    result: ['見つけた動物 {0} / {1}匹。', 'Animals identified: {0}/{1}.', '认出的动物：{0}/{1}只。']
  },
  rabbits: {
    short: ['柵が足りない！', 'Out of fence!', '篱笆不够长！'],
    open: ['囲いが開いている！', 'Close the loop!', '围栏没有合拢！'],
    double: ['二兎いっしょ！ ＋300', 'Both rabbits! +300', '两只一起抓到！＋300'],
    single: ['一兎つかまえた！ ＋100', 'One rabbit! +100', '抓到一只！＋100'],
    escape: ['すり抜けられた！', 'They slipped away!', '兔子溜走了！'],
    points: ['{0}点', '{0} pts', '{0}分'],
    hud: ['柵 {0}本　{1}秒', 'Fences: {0} · {1}s', '篱笆 {0}段　{1}秒'],
    prompt: ['ウサギを囲って、始点につながる線が出たら離そう', 'Draw a loop. Release when the ends link.', '围住兔子，两端出现连线时松手'],
    help: ['ウサギをぐるっと囲って始点の近くに戻ろう。両端をつなぐ線が出たら、指を離すと柵が閉じるよ。柵は5本。矢印キーでカーソルを動かし、スペースキーで描き始め・確定。', 'Draw a loop around the rabbits and return near the start. When a line links the two ends, lift your finger to close the fence. You have five fences. Use the arrow keys to move the cursor and Space to start or finish a fence.', '绕着兔子画一圈，回到起点附近。两端之间出现连线时松手，篱笆就会合拢。共有五段篱笆。用方向键移动光标，按空格键开始画或确认。'],
    result: ['柵を {0}回張り、二兎同時に {1}回つかまえた！', 'Fences drawn: {0}. Double catches: {1}.', '共围了{0}次篱笆，其中{1}次同时抓到了两只兔子！']
  },
  detour: {
    sweetShop: ['和菓子屋へ', 'To the sweet shop', '去和果子店'],
    diner: ['駅前食堂へ', 'To the station diner', '去车站前的餐馆'],
    postOffice: ['山の郵便局へ', 'To the hilltop post office', '去山上的邮局'],
    gate: ['＋{0}分', '+{0}m', '＋{0}分'], start: ['発', 'S', '起'],
    job: ['配達 {0}/3', 'Delivery {0}/3', '配送 {0}/3'], minutes: ['{0} 分', '{0} min', '{0} 分'],
    fastest: ['最短でお届け！　＋{0}点', 'Fastest route! +{0} pts', '最短路线！＋{0}分'],
    delivered: ['お届け完了！　＋{0}点', 'Delivered! +{0} pts', '送到了！＋{0}分'],
    prompt: ['出発地点から赤い旗まで道をなぞろう', 'Trace a road from the start to the red flag', '沿道路从起点划到红旗处'],
    compare: ['あなた {0}分 ／ 最短 {1}分', 'Your route: {0} min · Best: {1} min', '你的路线 {0}分钟 ／ 最短 {1}分钟'],
    wait: ['道ひと区間 1分 ／ 踏切の待ち時間 ＋{0}分', '1 min per block · Rail crossing +{0} min', '每段路1分钟 ／ 铁路道口等待{0}分钟'],
    help: ['配達経路。道をなぞるか、隣の交差点をタップし、踏切の待ち時間を含む最短経路で旗を目指す。矢印で移動、戻ることもできます。', 'Trace roads or tap adjacent junctions. Reach the flag as quickly as possible, including railway crossing delays. Use arrow keys to move or retrace a step.', '沿道路划动或轻点相邻路口，计算铁路道口的等待时间，以最快路线抵达红旗。方向键可移动或原路返回。'],
    result: ['三件の配達のうち、最短ルートは {0}件。', 'Fastest routes: {0} of 3 deliveries.', '三次配送中，有{0}次走了最短路线。']
  },
  nest: {
    help: ['巣を作る。ドラッグで枝を渡す。矢印で位置、Q・Eで角度、スペースで枝を置く', 'Drag to lay branches across the gap. Arrow keys position a branch, Q and E rotate it, and Space places it.', '拖动树枝搭鸟巢。方向键调整位置，Q和E旋转树枝，空格键放下。'],
    undo: ['ひとつ戻す', 'Undo', '撤销一步'], drop: ['たまごを落とす ↓', 'Drop eggs ↓', '放下鸟蛋 ↓'],
    build: ['枝を渡そう　{0} / {1}', 'Lay branches · {0}/{1}', '架树枝　{0}/{1}'],
    watch: ['たまごを見守ろう', 'Watch the eggs', '看看鸟蛋能否留住'],
    hint: ['ここに枝を渡す', 'Lay branches here', '在这里架树枝'],
    time: ['残り {0} 秒', '{0}s left', '剩余 {0} 秒'],
    result: ['3秒守れたたまご {0}／5個', 'Eggs protected for 3 seconds: {0}/5.', '稳稳接住了3秒的鸟蛋：{0}/5枚。']
  },
  frog: {
    '気球': ['気球', 'Balloon', '热气球'], '飛行機': ['飛行機', 'Airplane', '飞机'], '傘': ['傘', 'Umbrella', '雨伞'],
    'たこ': ['たこ', 'Kite', '风筝'], '土星': ['土星', 'Saturn', '土星'], '飛行船': ['飛行船', 'Airship', '飞艇'],
    help: ['井戸の丸窓を横切るものを見て、下の答えを選ぶ', 'Watch what passes over the well opening, then choose an answer below.', '观察井口上方掠过的东西，再从下方选择答案。'],
    round: ['第 {0} / 5 問', 'Round {0}/5', '第 {0}/5 题'], points: ['{0} 点', '{0} pts', '{0} 分'],
    prompt: ['井戸の上を通ったのは？', 'What passed over the well?', '刚才从井口上方飞过的是什么？'],
    correct: ['正解！ {0}  +{1}', 'Correct! {0} +{1}', '答对了！{0} ＋{1}'],
    reveal: ['正体は「{0}」！', 'It was… {0}!', '原来是{0}！'],
    time: ['残り {0} 秒', '{0}s left', '剩余 {0} 秒'],
    result: ['正解 {0}/5 問', 'Correct answers: {0}/5.', '答对了{0}/5题。']
  },
  shrimp: {
    help: ['上から流れてくる真珠は川で受け取り、渦は岸につかまって避ける', 'Stay in the river to catch pearls. Hold onto the bank to avoid whirlpools.', '留在河中收集漂来的珍珠，抓住岸边的岩石躲开漩涡。'],
    holdHelp: ['長押しで岩につかまる。スペースにも対応', 'Hold to grab the rock. You can also hold the Space key.', '长按抓住岩石，也可按住空格键。'],
    prompt: ['川に流れたまま真珠を拾おう', 'Drift along and collect pearls', '顺流而下，收集珍珠'],
    latched: ['岩につかまった · 離すと川へ', 'Release to drift again', '已抓住岩石 · 松手回到河中'],
    grab: ['長押しで岩につかまる', 'Hold to grab the rock', '长按抓住岩石'],
    catch: ['真珠をつかまえた！', 'Pearl caught!', '抓到珍珠！'], dodge: ['渦をやりすごした！', 'Whirlpool dodged!', '躲开漩涡！'],
    combo: ['（連続）', ' (streak)', '（连击）'],
    miss: ['真珠が流れていった…', 'A pearl drifted past…', '珍珠漂走了……'], swirl: ['ぐるぐる…！', 'Caught in the whirlpool!', '卷进漩涡了！'],
    points: ['{0} 点', '{0} pts', '{0} 分'], pearls: ['真珠 {0}/9', 'Pearls {0}/9', '珍珠 {0}/9'],
    time: ['残り {0} 秒', '{0}s left', '剩余 {0} 秒'], holding: ['岩につかまり中', 'Holding on', '正抓着岩石'], drifting: ['川の真ん中を漂い中', 'Drifting midstream', '正在河中央漂流'],
    result: ['真珠 {0}/9 個 ・ 渦を回避 {1}/7 回', 'Pearls: {0}/9. Whirlpools avoided: {1}/7.', '珍珠 {0}/9颗，躲过漩涡 {1}/7次。']
  }
};

const columns = {ja: 0, en: 1, zh: 2};
const dictionaries = {hi, es, ar, ...rounds};
const locales = [...Object.keys(columns), ...Object.keys(dictionaries)];

export function playText(game, lang = 'ja') {
  const active = locales.includes(lang) ? lang : 'ja';
  function format(locale, key, values) {
    const pattern = Object.hasOwn(columns, locale)
      ? copy[game][key][columns[locale]]
      : dictionaries[locale][game][key];
    return fill(pattern, values, locale);
  }
  const t = (key, ...values) => format(active, key, values);
  t.direction = isRtl(active) ? 'rtl' : 'ltr';
  t.result = (key, ...values) => {
    const details = Object.fromEntries(locales.map(locale => [locale, format(locale, key, values)]));
    return {detail: details[active], details};
  };
  return t;
}
