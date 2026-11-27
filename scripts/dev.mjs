import { DatabaseSync } from 'node:sqlite';
import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { mkdirSync, readFileSync } from 'node:fs';
import { readFile, realpath } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import worker from '../worker.js';
import { contentType, project } from './build.mjs';

export function localDatabase(file) {
  if(file!==':memory:')mkdirSync(dirname(file),{recursive:true});
  const db=new DatabaseSync(file);
  db.exec('PRAGMA busy_timeout=3000');
  db.exec('CREATE TABLE IF NOT EXISTS local_migrations (tag TEXT PRIMARY KEY)');
  const journal=JSON.parse(readFileSync(join(project,'drizzle/meta/_journal.json'),'utf8'));
  for(const {tag} of journal.entries){
    if(db.prepare('SELECT tag FROM local_migrations WHERE tag=?').get(tag))continue;
    db.exec('BEGIN');
    try{
      db.exec(readFileSync(join(project,'drizzle',tag+'.sql'),'utf8'));
      db.prepare('INSERT INTO local_migrations(tag) VALUES(?)').run(tag);
      db.exec('COMMIT');
    }catch(error){db.exec('ROLLBACK');throw error;}
  }
  const execute=(stmt,values)=>{
    if(stmt.columns().length)return {success:true,results:stmt.all(...values)};
    stmt.run(...values);return {success:true,results:[]};
  };
  return {
    prepare(sql){
      const stmt=db.prepare(sql);
      return {bind(...values){return {all:()=>execute(stmt,values)};}};
    },
    batch(statements){
      db.exec('BEGIN IMMEDIATE');
      try{
        const results=statements.map(s=>s.all());
        db.exec('COMMIT');return results;
      }catch(error){db.exec('ROLLBACK');throw error;}
    },
    close(){db.close();},
  };
}

const publicDir=join(project,'public');
async function localAsset(request,pathname){
  if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405,headers:{allow:'GET, HEAD'}});
  try{
    let path=decodeURIComponent(pathname);
    if(path==='/')path='/index.html';
    if(path.split('/').some(segment=>segment.startsWith('.')))return new Response('Not found',{status:404});
    const file=await realpath(resolve(publicDir,'.'+path));
    if(!file.startsWith(publicDir+sep))return new Response('Not found',{status:404});
    const bytes=await readFile(file);
    return new Response(request.method==='HEAD'?null:bytes,{headers:{'content-type':contentType(file),'cache-control':'no-cache','x-content-type-options':'nosniff'}});
  }catch{return new Response('Not found',{status:404});}
}

if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const arg=(name,fallback)=>{const i=process.argv.indexOf(name);return i>=0?process.argv[i+1]:fallback;};
  const host=arg('--host',arg('--hostname','127.0.0.1'));
  const port=Number(arg('--port',process.env.PORT || 4173));
  const db=localDatabase(join(project,'.sites-runtime/leaderboard.sqlite'));
  const server=createServer(async (incoming,outgoing)=>{
    try{
      const url='http://127.0.0.1'+incoming.url;
      const hasBody=incoming.method!=='GET'&&incoming.method!=='HEAD';
      const req=new Request(url,{method:incoming.method,headers:incoming.headers,...(hasBody?{body:Readable.toWeb(incoming),duplex:'half'}:{})});
      const pathname=new URL(url).pathname;
      const res=pathname.startsWith('/api/')?await worker.fetch(req,{DB:db}):await localAsset(req,pathname);
      outgoing.writeHead(res.status,Object.fromEntries(res.headers));
      outgoing.end(Buffer.from(await res.arrayBuffer()));
    }catch{
      if(!outgoing.headersSent)outgoing.writeHead(500,{'content-type':'text/plain; charset=utf-8'});
      outgoing.end('リクエストを処理できませんでした。');
    }
  });
  server.listen(port,host,()=>console.log('Kotowaza Games on '+host+':'+port));
  const shutdown=()=>server.close(()=>{db.close();process.exit(0);});
  process.on('SIGTERM',shutdown);process.on('SIGINT',shutdown);
}
