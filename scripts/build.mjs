import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname, join, resolve, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const project = fileURLToPath(new URL('../',import.meta.url));
export const contentType = path => ({
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml',
  '.png':'image/png', '.webp':'image/webp', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.gif':'image/gif',
  '.ico':'image/x-icon', '.mp3':'audio/mpeg', '.ogg':'audio/ogg','.wav':'audio/wav', '.woff2':'font/woff2',
  '.txt':'text/plain; charset=utf-8', '.webmanifest':'application/manifest+json',
})[extname(path).toLowerCase()] || 'application/octet-stream';

export async function build() {
  const publicDir=join(project,'public'), output=join(project,'dist');
  const assets=Object.create(null);
  async function walk(dir){
    const entries=await readdir(dir,{withFileTypes:true});
    for(const entry of entries.sort((a,b)=>a.name.localeCompare(b.name,'en'))){
      const path=join(dir,entry.name);
      if(entry.name.startsWith('.'))continue;
      if(entry.isDirectory())await walk(path);
      else if(entry.isFile()){
        const key='/'+relative(publicDir,path).split(sep).map(encodeURIComponent).join('/');
        assets[key]=[contentType(path),(await readFile(path)).toString('base64')];
      }
    }
  }
  await walk(publicDir);
  if(!assets['/index.html'])throw new Error('Missing public/index.html');
  const original=await readFile(join(project,'worker.js'),'utf8');
  const marker='const embeddedFiles = null;';
  if(!original.includes(marker))throw new Error('Missing asset marker');
  const worker=original.replace(marker,()=> 'const embeddedFiles = '+JSON.stringify(assets)+';');
  const hosting=JSON.parse(await readFile(join(project,'.openai/hosting.json'),'utf8'));
  if(!hosting.project_id || hosting.static || hosting.d1?.binding!=='DB'){
    throw new Error('Expected server-backed .openai/hosting.json with project_id and d1.binding = DB');
  }
  await mkdir(join(output,'server'),{recursive:true});
  await mkdir(join(output,'.openai'),{recursive:true});
  await writeFile(join(output,'server/index.js'),worker);
  await cp(join(project,'.openai/hosting.json'),join(output,'.openai/hosting.json'));
  await cp(join(project,'drizzle'),join(output,'drizzle'),{recursive:true});
  console.log('Built Worker with '+Object.keys(assets).length+' static files and the D1 migration.');
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href)await build();
