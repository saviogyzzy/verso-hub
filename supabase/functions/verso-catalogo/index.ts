const site = 'https://saviogyzzy.github.io';
const cache = new Map<string, {time:number; body:string}>();
Deno.serve(async req => {
 const headers = {'Access-Control-Allow-Origin':site,'Access-Control-Allow-Headers':'apikey, content-type','Access-Control-Allow-Methods':'GET, OPTIONS','Content-Type':'application/json','Cache-Control':'private, max-age=300'};
 const reply = (body:string, status=200) => new Response(body,{status,headers});
 if (req.method==='OPTIONS') return reply('{}');
 if (req.method!=='GET'||req.headers.get('origin')!==site) return reply('{}',403);
 const params=new URL(req.url).searchParams;
 const q=(params.get('q')||'').trim().replace(/\s+/g,' ');
 const offset=Number(params.get('offset')||0);
 if (!q||q.length>140||!Number.isInteger(offset)||offset<0||offset>500||offset%25!==0) return reply('{}',400);
 const key=JSON.stringify([q.toLowerCase(),offset]), saved=cache.get(key);
 if(saved && Date.now()-saved.time<300000)return reply(saved.body);
 try {
  const url=new URL('https://api.deezer.com/search');
  url.searchParams.set('q',q);url.searchParams.set('limit','25');url.searchParams.set('index',String(offset));
  const res=await fetch(url,{signal:AbortSignal.timeout(7500),redirect:'error'});
  if(!res.ok)throw Error();
  const result=await res.json();
  if(!Array.isArray(result.data))throw Error();
  const songs=[];
  for(const x of result.data.slice(0,25)){
   if(!Number.isSafeInteger(x.id)||!x.title||!x.artist?.name)continue;
   const art=String(x.album?.cover_medium||'');
   songs.push({title:String(x.title).slice(0,120),artist:String(x.artist.name).slice(0,120),album:String(x.album?.title||'').slice(0,120),duration:Number(x.duration)||0,art:/^https:\/\/[a-z0-9.-]+\.dzcdn\.net\/images\/cover\//i.test(art)?art:'',url:'https://www.deezer.com/track/'+x.id});
  }
  const body=JSON.stringify({songs,more:offset+25<Number(result.total)&&offset<500});
  if(cache.size>=100)cache.delete(cache.keys().next().value!);
  cache.set(key,{time:Date.now(),body});return reply(body);
 }catch{return reply('{"error":"catalog_unavailable"}',502)}
});
