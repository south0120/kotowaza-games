import { isRtl } from './intl/direction.js';
import { gamesFor } from './intl/index.js';
import { ui, initialLanguage, languageTags } from './intl/ui.js';
const main = document.querySelector('#main');
const languageSelect = document.querySelector('#language');
const topics = ['all', 'jp', 'world'];
const featured = ['germany', 'eye', 'brazil'];
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
const icon = name => `<i aria-hidden="true" data-ico="${name}" style="--icon:url('ui/${name}.png')"></i>`;
const flag = g => g.flag === 'jp' ? '<span class="flag jp" aria-hidden="true"></span>' : `<span class="flag world" aria-hidden="true">${icon('globe')}</span>`;
const link = (path, text, glyph, cls = 'btn') => `<a class="${cls}" href="#${path}">${icon(glyph)} ${esc(text)}</a>`;
const memory = new Map();
function get(key, fallback = '') {
  try { return localStorage.getItem('ktw.'+key) ?? memory.get(key) ?? fallback; }
  catch { return memory.get(key) ?? fallback; }
}
function set(key, value) {
  memory.set(key, value);
  try { localStorage.setItem('ktw.'+key, value); } catch {}
}

let lang = initialLanguage(new URL(location.href).searchParams.get('lang'), get('lang'), navigator.languages || [navigator.language]);
let words, games, byId, number, decimal;
let shelfFilter = 'all', bookFilter = 'all', rankGame = 'eye', period = 'all', featureIndex = 0;
let records = {}, gameStop = null, routeVersion = 0, latest = null, audio;
let sound = get('sound') === 'yes', userId = get('player'), nick = get('nick');
try { records = JSON.parse(get('records', '{}')) ?? {}; } catch {}
if (!userId) { userId = crypto.randomUUID(); set('player', userId); }

function tone(freq = 420, duration = .07) {
  if (!sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    const oscillator = audio.createOscillator(), gain = audio.createGain();
    oscillator.type = 'square';
    oscillator.frequency.value = Math.max(60, Math.min(2800, Number(freq) || 420));
    gain.gain.setValueAtTime(.025, audio.currentTime);
    const d = Math.max(.02, Math.min(.5, Number(duration) || .07));
    gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + d);
    oscillator.connect(gain); gain.connect(audio.destination);
    oscillator.start(); oscillator.stop(audio.currentTime + d);
  } catch {}
}
function soundButton() {
  const b = document.querySelector('#audio-toggle');
  b.innerHTML = icon(sound ? 'sound' : 'mute');
  b.setAttribute('aria-label', sound ? words.disableSound : words.enableSound);
  b.setAttribute('aria-pressed', String(sound));
  b.title = sound ? words.soundOn : words.soundOff;
}
function localizeShell() {
  words = ui[lang];
  games = gamesFor(lang);
  byId = Object.fromEntries(games.map(g => [g.id, g]));
  document.documentElement.lang = languageTags[lang];
  document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
  const numberLocale = lang === 'ur' ? 'ur-u-nu-arabext' : languageTags[lang];
  number = new Intl.NumberFormat(numberLocale);
  decimal = new Intl.NumberFormat(numberLocale, {minimumFractionDigits:2, maximumFractionDigits:2});
  languageSelect.value = lang;
  document.querySelector('#language-label').textContent = words.language;
  document.querySelector('.brand').setAttribute('aria-label', words.brandHome);
  document.querySelector('.brand > span:last-child').textContent = words.brand;
  document.querySelector('nav').setAttribute('aria-label', words.menu);
  document.querySelectorAll('nav a').forEach(a => { a.querySelector('span').textContent = words[a.dataset.page]; });
  document.querySelector('.footer-brand').textContent = words.brand;
  document.querySelector('footer > span').textContent = words.tagline;
  document.querySelector('meta[name="description"]').content = words.description;
  soundButton();
}
document.querySelector('#brand-icon').innerHTML = '<img src="favicon.png" alt="" width="42" height="34">';
document.querySelectorAll('header i[data-ico]').forEach(i => i.style.setProperty('--icon', `url("ui/${i.dataset.ico}.png")`));
document.querySelector('#audio-toggle').onclick = () => {
  sound = !sound; set('sound', sound ? 'yes' : 'no'); soundButton(); tone(550);
};
// Keep the native menu's arrow and space keys out of the active game.
for (const type of ['keydown', 'keyup']) {
  languageSelect.addEventListener(type, event => event.stopPropagation());
}
languageSelect.addEventListener('change', () => {
  const next = languageSelect.value;
  if (!Object.hasOwn(ui,next) || next === lang) return;
  if (gameStop && current()[0] === 'play' && !window.confirm(words.restart)) {
    languageSelect.value = lang;
    return;
  }
  const input = main.querySelector('#nick');
  if (input && latest) latest.draft = input.value;
  lang = next;
  set('lang', lang);
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(history.state, '', url);
  localizeShell(); render(false);
});
function current() { return location.hash.slice(1).split('/'); }
function go(path) { if (location.hash === '#'+path) render(); else location.hash = path; }
function bestText(g, score) {
  return g.id === 'stone' ? words.error(decimal.format(score / 100)) : words.points(number.format(score));
}
function card(g, book = false) {
  const seen = Boolean(records[g.id]);
  const tag = book ? (seen ? words.collected : words.unplayed) : g.time;
  return `<a class="game-card" href="#${book?'entry':'info'}/${g.id}" style="--accent:${g.accent}">
    <div class="thumb"><img src="art/${g.id}.png" alt="" loading="lazy"><span class="badge">${flag(g)}${esc(g.country)}</span></div>
    <div class="card-body"><h3>${esc(g.title)}</h3><div class="meta"><span>${esc(g.genre)}</span><span>${icon(book?(seen?'check':'book'):'clock')}${esc(tag)}</span></div>
    <span class="play-chip">${icon(book?'book':'play')}</span></div></a>`;
}
function filters(value) {
  return `<div class="filters" aria-label="${esc(words.filter)}">${topics.map(topic =>
    `<button class="filter ${topic===value?'on':''}" data-filter="${topic}" aria-pressed="${topic===value}">${esc(words[topic])}</button>`
  ).join('')}</div>`;
}
function hero() {
  const g = byId[featured[featureIndex]];
  return `<img class="heropic" src="art/${g.id==='eye'?'hero':g.id}.png" alt="">
    <div class="hero-copy"><span class="pick">${icon('star')}${words.featured}</span><h1>${esc(g.title)}</h1>
    <p>${esc(g.hero)}</p><div class="actions">${link('play/'+g.id,words.play,'play','btn primary')}${link('info/'+g.id,words.how,'help')}</div></div>
    <div class="slides" aria-label="${words.carousel}">${featured.map((id,i) =>
      `<button data-slide="${i}" aria-pressed="${i===featureIndex}" aria-label="${esc(words.show(byId[id].title))}"><b></b></button>`).join('')}</div>`;
}
function gridView(isBook) {
  const f = isBook ? bookFilter : shelfFilter;
  const list = games.filter(g => f==='all' || (f==='jp') === (g.flag==='jp'));
  const count = isBook ? words.cardCount(Object.keys(records).filter(id => byId[id]).length, games.length) : words.gameCount(list.length);
  const section = `<div class="section-head"><h2 class="section-title">${icon(isBook?'book':'pad')}${isBook?words.book:words.gameList}<small class="count">${count}</small></h2>${filters(f)}</div>
    <div class="card-grid">${list.map(g => card(g,isBook)).join('')}</div>`;
  main.innerHTML = isBook ? `<div class="page-head"><p>${words.bookIntro}</p></div>${section}` :
    `<section class="hero" aria-label="${words.featured}">${hero()}</section><section class="shelf">${section}</section>`;
}
function entry(g) {
  const other = byId[g.related];
  main.innerHTML = `<article class="info-card panel">${link('book',words.backToBook,'back','backbtn')}<h1>${esc(g.title)}</h1>
    <div class="statline">${flag(g)}${esc(g.country)}<span class="book-state">${records[g.id]?words.collected:words.unplayed}</span></div>
    <img class="book-cover" src="art/${g.id}.png" alt=""><h2 class="subheading">${words.original}</h2>
    <p class="entry-origin" dir="auto" lang="${g.originalLang}">${esc(g.orig)}</p><p dir="auto">${esc(g.reading)}</p>
    <h2 class="subheading">${words.meaning}</h2><p>${esc(g.meaning)}</p><h2 class="subheading">${words.example}</h2><p>${esc(g.example)}</p>
    <a class="minor-link" href="${esc(g.source)}" target="_blank" rel="noopener noreferrer">${words.source}</a>
    ${other?`<h2 class="subheading">${words.related}</h2><p dir="auto" lang="${other.originalLang}">${esc(other.orig)}</p><div class="actions">${link('info/'+other.id,words.playNamed(other.title),'pad','btn minty')}</div>`:''}
    <div class="actions">${link('play/'+g.id,words.playThis,'play','btn primary')}</div></article>`;
}
function instructions(g) {
  main.innerHTML = `<article class="info-card panel">${link('home',words.home,'back','backbtn')}<img class="book-cover" src="art/${g.id}.png" alt="">
    <div class="statline">${flag(g)}${esc(g.country)} / ${esc(g.genre)} / ${esc(g.time)}</div><h1>${esc(g.title)}</h1>
    <h2 class="subheading">${words.how}</h2><p>${esc(g.how)}</p><h2 class="subheading">${words.scoring}</h2><p>${esc(g.score)}</p>
    <p class="notice"><strong>${words.keyboard}</strong>　${esc(g.key)}</p><div class="actions">
    ${link('play/'+g.id,words.play,'play','btn primary')}${link('entry/'+g.id,words.readCard,'book')}</div></article>`;
}
function finish(g, {score, detail, details}) {
  score = Math.max(0, Math.round(Number(score)));
  if (!Number.isFinite(score)) return;
  const prev = records[g.id];
  const improved = !prev || (g.id==='stone'?score<prev.best:score>prev.best);
  records[g.id] = {best:improved?score:prev.best, plays:(prev?.plays||0)+1};
  set('records', JSON.stringify(records));
  latest = {id:g.id, score, details:details ?? {[lang]:String(detail || '')}, improved, sent:false, draft:nick, message:''};
  go('result/'+g.id);
}
async function play(g,version) {
  main.innerHTML = `<section class="game-view"><div class="game-bar"><h1>${esc(g.title)}</h1>${link('home',words.home,'back','backbtn')}</div>
    <div class="game-stage" id="stage" dir="ltr" aria-label="${esc(words.stage(g.title))}"><p class="notice">${words.loading}</p></div>
    <div class="controls-note"><b>${words.controls}</b>　${esc(g.how)}</div></section>`;
  const stage = document.querySelector('#stage');
  try {
    const mod = await import('./games/'+g.id+'.js');
    if (version !== routeVersion) return;
    stage.replaceChildren();
    let ended = false;
    gameStop = mod.mount(stage, {lang, tone, end:outcome => {
      if (!ended && version === routeVersion) { ended = true; finish(g, outcome); }
    }});
  } catch (e) {
    if (version === routeVersion) stage.innerHTML = `<div class="panel"><p>${words.loadFailure}</p><button class="btn" data-reload>${words.retryLoad}</button></div>`;
    console.error(e);
  }
}
function result(g) {
  const r = latest;
  if (!r || r.id !== g.id) { instructions(g); return; }
  main.innerHTML = `<article class="result panel">${link('home',words.home,'back','backbtn')}<h1>${esc(g.title)}</h1>
    <div class="statline">${icon('trophy')}${words.result}${r.improved?' · '+words.newBest:''}</div>
    <strong class="score-big">${esc(bestText(g,r.score))}</strong><p>${esc(r.details[lang])}</p>
    <p class="statline">${words.best}　${esc(bestText(g,records[g.id].best))}</p><div class="actions">
    ${link('play/'+g.id,words.again,'play','btn primary')}${link('entry/'+g.id,words.flip,'book')}</div>
    <form id="submit-score"><label for="nick">${words.nicknameLabel}</label><input id="nick" dir="auto" autocomplete="off" placeholder="${words.nickname}" required value="${esc(r.draft)}">
    <button class="btn minty" type="submit" ${r.sent||r.sending?'disabled':''}>${icon('trophy')}${r.sent?words.submitted:words.submit}</button></form>
    <p class="score-status" role="status">${r.message?words[r.message]:''}</p>${link('rank/'+g.id,words.rankOfGame,'trophy','plain-link below')}</article>`;
}
async function sendScore(e) {
  e.preventDefault();
  const r = latest, form = e.target, input = form.querySelector('input'), name = input.value.trim();
  if (!r || r.sent || r.sending) return;
  if (!name || [...name].length>12 || /[\p{Cc}\p{Zl}\p{Zp}\u202a-\u202e\u2066-\u2069]/u.test(name)) {
    main.querySelector('.score-status').textContent = words.invalidName;
    input.focus();
    return;
  }
  r.draft = name; r.sending = true;
  form.querySelector('button').disabled = true;
  try {
    const res = await fetch('/api/scores', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({game:r.id,score:r.score,name,player:userId})});
    if (!res.ok) throw Error('score submission failed');
    r.sent = true; nick = name; set('nick',name); r.message = 'saved';
  } catch { r.message = 'saveError'; }
  r.sending = false;
  const [page,id] = current();
  if (latest === r && page === 'result' && id === r.id) result(byId[id]);
}
async function rankings(version) {
  const g = byId[rankGame] || games[0];
  main.innerHTML = `<section class="rank-wrap"><div class="page-head"><h1 class="section-title">${icon('trophy')}${words.rank}</h1><p>${words.rankIntro}</p></div>
    <div class="rank-controls"><label for="rankgame" class="sr">${words.selectGame}</label><select id="rankgame">${games.map(it =>
      `<option value="${it.id}" ${it===g?'selected':''}>${esc(it.title)}</option>`).join('')}</select>
    <div class="filters">${['all','today'].map(p =>
      `<button class="filter ${p===period?'on':''}" data-period="${p}" aria-pressed="${p===period}">${p==='all'?words.allTime:words.today}</button>`).join('')}</div></div>
    <div class="panel"><h2 class="subheading" style="margin-top:0">${esc(g.title)}</h2><div id="rankdata" aria-live="polite"><p class="notice">${words.loading}</p></div>
    <div class="actions">${link('play/'+g.id,words.challenge,'play','btn primary')}</div></div></section>`;
  const target = main.querySelector('#rankdata');
  try {
    const res = await fetch('/api/scores?game='+g.id+'&period='+period,{cache:'no-store'});
    if (!res.ok) throw Error('leaderboard unavailable');
    const {scores} = await res.json();
    if (version !== routeVersion) return;
    target.innerHTML = scores.length ? `<ol class="rank-list">${scores.map((r,i) =>
      `<li><b>${esc(words.place(r.rank||i+1))}</b><bdi>${esc(r.name)}</bdi><strong>${esc(bestText(g,r.score))}</strong></li>`).join('')}</ol>` :
      `<p class="notice">${words.noScores}</p>`;
  } catch {
    if (version === routeVersion) target.innerHTML = `<p class="notice">${words.rankError}</p><button class="btn" data-reload>${words.retryLoad}</button>`;
  }
}
function render(scroll = true) {
  const version = ++routeVersion;
  try { gameStop?.(); } finally { gameStop = null; }
  const [page,id] = current(), g = byId[id];
  document.body.classList.toggle('playing', page==='play' && Boolean(g));
  const tab = ['entry','book'].includes(page)?'book':page==='rank'?'rank':'home';
  document.querySelectorAll('nav a').forEach(a => {
    const active = a.dataset.page === tab;
    a.classList.toggle('active',active);
    if (active) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  if (page==='play' && g) play(g,version);
  else if (page==='info' && g) instructions(g);
  else if (page==='entry' && g) entry(g);
  else if (page==='result' && g) result(g);
  else if (page==='book') gridView(true);
  else if (page==='rank') { if (g) rankGame = g.id; rankings(version); }
  else gridView(false);
  document.title = (g?g.title+' | ':'') + words.brand;
  if (scroll) window.scrollTo(0,0);
}
main.addEventListener('click', event => {
  const el = event.target.closest('button');
  if (!el) return;
  if (el.dataset.slide !== undefined) {
    featureIndex = Number(el.dataset.slide);
    main.querySelector('.hero').innerHTML = hero();
    main.querySelector(`[data-slide="${featureIndex}"]`).focus({preventScroll:true}); tone(420);
  } else if (el.dataset.filter) {
    const filter = el.dataset.filter, book = current()[0] === 'book';
    if (book) bookFilter = filter; else shelfFilter = filter;
    gridView(book); main.querySelector(`[data-filter="${filter}"]`).focus({preventScroll:true}); tone(400);
  } else if (el.dataset.period) { period = el.dataset.period; render(false); }
  else if (el.hasAttribute('data-reload')) render(false);
});
main.addEventListener('change', e => { if(e.target.id==='rankgame') { rankGame=e.target.value; go('rank/'+rankGame); }});
main.addEventListener('submit', e => { if(e.target.id==='submit-score') sendScore(e); });
window.addEventListener('hashchange', () => render());
window.addEventListener('pagehide', () => { gameStop?.(); gameStop=null; });
window.addEventListener('pageshow', e => { if (e.persisted) render(false); });
localizeShell();
render();
