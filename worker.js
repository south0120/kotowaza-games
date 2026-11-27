// The build embeds the public directory here. The dev server reads those files live.
const embeddedFiles = null;

// Each plot in Fruit permits at most 19 harvests before the 60-second deadline.
const scoreCeilings = {
  eye: 500, dog: 100000, fruit: 13300, stone: 2147483647, cooks: 2400, beans: 3000, boat: 3200,
  brush: 500, tails: 1280, rabbits: 1500, detour: 900, nest: 1000, frog: 1500, shrimp: 1660,
  korea: 2200, india: 900, germany: 900, italy: 480, brazil: 2700, usa: 1350,
};
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const textHeaders = { 'content-type': 'text/plain; charset=utf-8' };
const response = (body, status=200, headers={}) => Response.json(body, {
  status, headers:{'cache-control':'no-store','x-content-type-options':'nosniff', ...headers},
});
const tokyoDay = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0,10);

function leaders(db, game, period) {
  const direction = game === 'stone' ? 'ASC' : 'DESC';
  return db.prepare(
    'SELECT rank() OVER (ORDER BY score ' + direction + ') AS rank, name, score ' +
    'FROM best_scores WHERE game=? AND period=? ' +
    'ORDER BY score ' + direction + ', name, player LIMIT 50'
  ).bind(game,period);
}

function saveBest(db, game, period, player, name, score) {
  const improves = game === 'stone' ? '<' : '>';
  return db.prepare(
    'INSERT INTO best_scores (game,period,player,name,score) VALUES (?,?,?,?,?) ' +
    'ON CONFLICT(game,period,player) DO UPDATE SET name=excluded.name, score=excluded.score ' +
    'WHERE excluded.score ' + improves + ' best_scores.score'
  ).bind(game,period,player,name,score);
}

async function parseScore(request) {
  if (!request.body) return null;
  const reader=request.body.getReader();
  const chunks=[];let length=0;
  try {
    while (true) {
      const item=await reader.read();
      if (item.done) break;
      length+=item.value.byteLength;
      if (length>2048) {await reader.cancel();return null;}
      chunks.push(item.value);
    }
    const bytes=new Uint8Array(length);let offset=0;
    for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

async function scores(request, env, url) {
  const period=url.searchParams.get('period') || 'all';
  if(period!=='all' && period!=='today') return response({error:'集計期間を確認してください。'},400);
  const day=tokyoDay(), bucket=period==='all'?'all':day;
  const db=env.DB;
  if(!db) return response({error:'ランキングの保存先に接続できません。'},503);
  let results;
  if(request.method==='GET') {
    const game=url.searchParams.get('game');
    if(!Object.hasOwn(scoreCeilings, game))return response({error:'種目を確認してください。'},400);
    ({results}=await leaders(db,game,bucket).all());
  }else if(request.method==='POST'){
    if(request.headers.get('sec-fetch-site')==='cross-site')return response({error:'ゲーム画面から登録してください。'},403);
    if(request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json') {
      return response({error:'JSON形式で送信してください。'},415);
    }
    const data=await parseScore(request);
    if(!data || typeof data!=='object'||Array.isArray(data))return response({error:'記録の形式を確認してください。'},400);
    const {game,score,player}=data;
    if(typeof game !== 'string' || !Object.hasOwn(scoreCeilings, game)) return response({error:'種目を確認してください。'},400);
    const name=typeof data.name==='string'?data.name.trim().normalize('NFC'):'';
    if(!name || [...name].length>12 || /[\p{Cc}\p{Zl}\p{Zp}\u202a-\u202e\u2066-\u2069]/u.test(name)){
      return response({error:'名前は1〜12文字で入力してください。'},400);
    }
    if(typeof player!=='string'||!uuid.test(player))return response({error:'プレイヤーIDを確認してください。'},400);
    const ceiling=scoreCeilings[game];
    if(!Number.isSafeInteger(score)||score<0||score>ceiling)return response({error:'スコアを確認してください。'},400);
    const records=await db.batch([
      saveBest(db,game,'all',player.toLowerCase(),name,score),
      saveBest(db,game,day,player.toLowerCase(),name,score),
      leaders(db,game,bucket),
    ]);
    results=records[2].results;
  }else{
    return response({error:'この操作には対応していません。'},405,{allow:'GET, POST'});
  }
  return response({scores:results,period,day});
}

export function serveAsset(request,pathname,files=embeddedFiles) {
  if(request.method!=='GET'&&request.method!=='HEAD'){
    return new Response('Method not allowed',{status:405,headers:{...textHeaders,allow:'GET, HEAD'}});
  }
  const key=pathname==='/'?'/index.html':pathname;
  const item=files && Object.hasOwn(files,key)?files[key]:null;
  if (!item) return new Response('Not found',{status:404,headers:textHeaders});
  const [mime, encoded]=item;
  const headers={'content-type':mime,'x-content-type-options':'nosniff','cache-control':'no-cache'};
  if(request.method==='HEAD')return new Response(null,{headers});
  return new Response(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)),{headers});
}

export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    if(url.pathname==='/api/scores'){
      try{return await scores(request,env,url);}
      catch(error){console.error('Leaderboard storage error',error?.name);return response({error:'ランキングに接続できませんでした。時間をおいてお試しください。'},503);}
    }
    return serveAsset(request,url.pathname);
  }
};
