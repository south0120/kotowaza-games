import { ui as fr } from './fr.js';
import { ui as bn } from './bn.js';
import { ui as pt } from './pt.js';
import { ui as id } from './id.js';
import { ui as ur } from './ur.js';
import { ui as ru } from './ru.js';
import { ui as de } from './de.js';
import { ui as hi } from './hi.js';
import { ui as es } from './es.js';
import { ui as ar } from './ar.js';

// Total speakers (Ethnologue 2026), including second-language speakers.
export const languageTags = {
  en: 'en', zh: 'zh-Hans', hi: 'hi', es: 'es', ar: 'ar', fr: 'fr', bn: 'bn',
  pt: 'pt', id: 'id', ur: 'ur', ru: 'ru', de: 'de', ja: 'ja',
};

export function initialLanguage(requested, saved, preferred) {
  for (const language of [requested, saved, ...preferred]) {
    const base = String(language ?? '').toLowerCase().split('-')[0];
    if (Object.hasOwn(languageTags, base)) return base;
  }
  return 'ja';
}

export const ui = {
  ja: {
    brand: 'ことわざゲームズ', brandHome: 'ことわざゲームズ ホーム', menu: 'メインメニュー',
    home: 'ゲーム一覧', book: 'ことわざ図鑑', rank: 'ランキング', language: '表示言語',
    tagline: '日本と世界のことわざを、手のひらで。',
    description: '日本と世界のことわざを遊ぶ、ポケットサイズのゲームセンター。スコアを競って、ことわざの絵札を集めよう。',
    soundOn: '効果音 オン', soundOff: '効果音 オフ', enableSound: '効果音をオンにする', disableSound: '効果音をオフにする',
    all: 'すべて', jp: '日本のことわざ', world: '世界のことわざ', filter: '表示するゲーム',
    featured: 'ピックアップ', carousel: 'ピックアップの切り替え', show: name => name + 'を表示',
    play: 'プレイする', how: '遊び方', gameList: 'ゲームをえらぶ', cardCount: (n,total) => n+' / '+total+' 枚', gameCount: n => n+' 本',
    bookIntro: '遊んだことわざの絵札を集めよう。札を開くと、原文と意味が読めるよ。',
    collected: '収集済み', unplayed: '未プレイ', backToBook: '図鑑へ', original: 'ことわざの原文',
    meaning: '本来の意味', example: 'こんなときに', source: '出典を読む', related: '似たことわざでもう一つ',
    playNamed: name => name + 'で遊ぶ', playThis: 'このゲームを遊ぶ', readCard: '図鑑で読む', scoring: 'スコア', keyboard: 'キーボード',
    stage: name => name+'のゲーム画面', loading: '読み込み中…', controls: '操作', loadFailure: 'ゲームを読み込めませんでした。', retryLoad: '再読み込み',
    result: '今回の記録', newBest: '自己ベスト更新！', best: '自己ベスト', again: 'もう一回', flip: '絵札をめくる',
    nicknameLabel: 'ランキング名', nickname: 'ニックネーム', submitted: '登録済み', submit: '記録を登録', rankOfGame: 'このゲームの順位を見る',
    saved: '記録を登録しました。', saveError: '通信できませんでした。もう一度登録できます。', invalidName: '名前は1〜12文字で入力してください。',
    rankIntro: 'ゲームごとのベストスコアで、みんなと腕くらべ。', selectGame: 'ゲームを選択', allTime: '通算', today: '今日', challenge: '記録に挑戦',
    noScores: 'まだ記録がありません。最初のスコアを残そう！', rankError: 'ランキングに接続できませんでした。',
    points: n => n+' 点', error: n => '誤差 '+n+' 秒', place: n => n+'位',
    restart: '言語を変更すると、今のゲームは最初からになります。変更しますか？',
  },
  en: {
    brand: 'Proverb Arcade', brandHome: 'Proverb Arcade home', menu: 'Main menu',
    home: 'Games', book: 'Proverb book', rank: 'Rankings', language: 'Display language',
    tagline: 'Proverbs from Japan and around the world, in your pocket.',
    description: 'Play bite-sized games inspired by proverbs from around the world. Compare scores and collect illustrated proverb cards.',
    soundOn: 'Sound on', soundOff: 'Sound off', enableSound: 'Turn sound on', disableSound: 'Turn sound off',
    all: 'All', jp: 'Japan', world: 'Around the world', filter: 'Filter games',
    featured: 'Featured', carousel: 'Featured games', show: name => 'Show '+name,
    play: 'Play', how: 'How to play', gameList: 'Choose a game', cardCount: (n,total) => n+' / '+total+' cards', gameCount: n => n+(n===1?' game':' games'),
    bookIntro: 'Finish a game to collect its card. Open any card to read the proverb in its original language and learn what it means.',
    collected: 'Collected', unplayed: 'Not played', backToBook: 'Proverb book', original: 'Original proverb',
    meaning: 'What it means', example: 'When to use it', source: 'Read the source', related: 'A related proverb',
    playNamed: name => 'Play '+name, playThis: 'Play this game', readCard: 'Read the proverb', scoring: 'Scoring', keyboard: 'Keyboard',
    stage: name => name+' play area', loading: 'Loading…', controls: 'Controls', loadFailure: 'The game could not load.', retryLoad: 'Try again',
    result: 'Your score', newBest: 'New personal best!', best: 'Personal best', again: 'Play again', flip: 'Reveal the card',
    nicknameLabel: 'Name on the leaderboard', nickname: 'Nickname', submitted: 'Score saved', submit: 'Submit score', rankOfGame: 'View this leaderboard',
    saved: 'Your score was saved.', saveError: 'Your score could not be saved. Try again.', invalidName: 'Enter a name with 1–12 characters.',
    rankIntro: 'See how your personal best compares in each game.', selectGame: 'Select a game', allTime: 'All time', today: 'Today', challenge: 'Play for a score',
    noScores: 'No scores yet. Be the first to post one!', rankError: 'The leaderboard could not load.',
    points: n => n+' pts', error: n => n+' s off', place: n => '#'+n,
    restart: 'Changing the language will restart this game. Continue?',
  },
  zh: {
    brand: '谚语游戏厅', brandHome: '谚语游戏厅首页', menu: '主菜单',
    home: '游戏列表', book: '谚语图鉴', rank: '排行榜', language: '显示语言',
    tagline: '把日本和世界各地的谚语装进口袋。',
    description: '把世界各地的谚语玩成小游戏，挑战高分，收集谚语图鉴卡。',
    soundOn: '音效已开启', soundOff: '音效已关闭', enableSound: '开启音效', disableSound: '关闭音效',
    all: '全部', jp: '日本谚语', world: '世界谚语', filter: '筛选游戏',
    featured: '精选游戏', carousel: '切换精选游戏', show: name => '显示《'+name+'》',
    play: '开始游戏', how: '玩法', gameList: '选择游戏', cardCount: (n,total) => n+' / '+total+' 张', gameCount: n => n+' 款',
    bookIntro: '玩完游戏就能收集图鉴卡。打开任意卡片，都可以读到谚语的原文、含义和例句。',
    collected: '已收集', unplayed: '还没玩过', backToBook: '返回图鉴', original: '谚语原文',
    meaning: '本来含义', example: '使用场景', source: '查看出处', related: '意思相近的谚语',
    playNamed: name => '玩《'+name+'》', playThis: '玩这个游戏', readCard: '查看图鉴', scoring: '计分规则', keyboard: '键盘操作',
    stage: name => '《'+name+'》游戏区域', loading: '加载中…', controls: '操作', loadFailure: '游戏加载失败。', retryLoad: '重新加载',
    result: '本局成绩', newBest: '刷新个人纪录！', best: '个人最佳', again: '再玩一次', flip: '翻开图鉴卡',
    nicknameLabel: '排行榜昵称', nickname: '昵称', submitted: '已提交', submit: '提交成绩', rankOfGame: '查看本游戏排名',
    saved: '成绩已保存。', saveError: '成绩保存失败，请重试。', invalidName: '请输入 1 至 12 个字符的昵称。',
    rankIntro: '用每个游戏的个人最佳成绩，和大家一较高下。', selectGame: '选择游戏', allTime: '总榜', today: '今日', challenge: '挑战纪录',
    noScores: '还没有成绩，来留下第一个纪录吧！', rankError: '排行榜加载失败。',
    points: n => n+' 分', error: n => '相差 '+n+' 秒', place: n => '第'+n+'名',
    restart: '切换语言将重新开始当前游戏。要继续吗？',
  },
  hi, es, ar, fr, bn, pt, id, ur, ru, de,
};
