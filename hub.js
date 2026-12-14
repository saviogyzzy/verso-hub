'use strict'
const seeds=[{"title":"Faroeste","artist":"LinoMC","album":"Faroeste","duration":158,"art":"https://cdn-images.dzcdn.net/images/cover/eb8c5a2d6591892d6d5ab2b51328d350/250x250-000000-80-0-0.jpg","url":"https://www.deezer.com/track/3090515041"},{"title":"Trono","artist":"LinoMC","album":"Trono","duration":148,"art":"https://cdn-images.dzcdn.net/images/cover/2224758c5ea5f8298e2ab4338394ceb9/250x250-000000-80-0-0.jpg","url":"https://www.deezer.com/track/2994413811"},{"title":"O Que Eu Fiz no Boombap","artist":"LinoMC","album":"O Que Eu Fiz no Boombap","duration":213,"art":"https://cdn-images.dzcdn.net/images/cover/727f863999771158502c022cee12eae4/250x250-000000-80-0-0.jpg","url":"https://www.deezer.com/track/3349988461"},{"title":"Slow Flows","artist":"LinoMC","album":"Slow Flows","duration":117,"art":"https://cdn-images.dzcdn.net/images/cover/cff58c47b69d8700ccf5f82cd24ff268/250x250-000000-80-0-0.jpg","url":"https://www.deezer.com/track/3554232061"},{"title":"Racks","artist":"LinoMC","album":"Racks","duration":171,"art":"https://cdn-images.dzcdn.net/images/cover/4168208a38801bc14a20da361d6caee5/250x250-000000-80-0-0.jpg","url":"https://www.deezer.com/track/2512483691"},{"title":"Favorito","artist":"LinoMC","album":"Favorito","duration":199,"art":"https://cdn-images.dzcdn.net/images/cover/c4cde7493631b8d14643767c5245242f/250x250-000000-80-0-0.jpg","url":"https://www.deezer.com/track/2581373282"},{"title":"Filhote do Filhote","artist":"Turma do Carrossel","album":"Especial Fim De Ano 2012 - Astros Carrossel","duration":219,"art":"https://cdn-images.dzcdn.net/images/cover/fe69480a9e63644c5c6fd8e279bb238b/250x250-000000-80-0-0.jpg","url":"https://www.deezer.com/track/67413912"}]
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,''),songKey=s=>norm(s.artist)+'|'+norm(s.title)
const directSongs=[{"title": "BRASIL", "artist": "BigDam", "duration": 153, "art": "https://val014.open-audio-validator.com/content/01KA5CZ209T9MN9M33CJ22K9AS/150x150.jpg", "url": "https://audius.co/bigdamok/brasil", "aud": "Zk41r3q"}, {"title": "bem-brasil-beat", "artist": "BohdanImiela", "duration": 72, "art": "https://audius-figment-1-validator-19.figment.io/content/QmSSrNS3tsGz1hsbptKV3EkdrkSA5Vp2D1VWDDhPy6sNtQ/150x150.jpg", "url": "https://audius.co/bohdanimiela/bem-brasil-beat", "aud": "dadN4"}, {"title": "brasil hybrid", "artist": "Jeffreymmviii", "duration": 192, "art": "https://v.monophonic.digital/content/01K6NTVWCCKD5S89T7BRMYNS4C/150x150.jpg", "url": "https://audius.co/jeffreymmviii/brasil-hybrid", "aud": "QNVWo94"}, {"title": "Brasil", "artist": "DJ BDF", "duration": 179, "art": "https://audius-05.staked.cloud/content/QmPxTKR3NXBVkYSJYLWHmRfQB15X4Q7KfmdF8tNnMfQmtq/150x150.jpg", "url": "https://audius.co/DJ_BDF/brasil-187296", "aud": "WakZZ"}, {"title": "Bra Sill", "artist": "Lies & Sets", "duration": 178, "art": "https://v.monophonic.digital/content/QmYjLecVZRofJSAVrKPCA2GxPjofc8PoiRmPaTQp6YrXzc/150x150.jpg", "url": "https://audius.co/lieset/bra-sill", "aud": "RabNw"}, {"title": "Brasil Uma Paisagem Sonora", "artist": "Sl\u00e1gerHull\u00e1m", "duration": 210, "art": "https://audius-content-13.figment.io/content/baeaaaiqsea6dkvpeo7zcetydoibec3p2xkw6pmtxygovuubkhq546haow2axy/150x150.jpg", "url": "https://audius.co/SlagerHullam/brasil-uma-paisagem-sonora", "aud": "54womQX"}]
const videos={'linomc|trono':'Z2PGircJiBk','linomc|favorito':'lokAhyI_aI8','linomc|slowflows':'akTLl0cp5JA','linomc|oqueeufiznoboombap':'POd_YT2rMAE','linomc|jogodeazar':'Ftsg45IxQto','linomc|racks':'U4PNmN1yKyQ','turmadocarrossel|filhotedofilhote':'mjZEDiDhYQQ'}
on('direct',()=>{cancelDiscovery();genre='Tocar direto';found=[];limit=40;$('search').value='';location.hash='catalogo';filters();catalog()})
let remote=[],found=[],request=0,collection=[],genre='',limit=40
function filters(){
 let el=$('filters');el.replaceChildren()
 for(let g of ['','Tocar direto','Com letra','Recentes',...new Set(collection.map(x=>x.genre))]){
  let b=button(g||'Tudo',()=>{cancelDiscovery();genre=g;limit=40;found=[];$('networkMore').hidden=true;$('search').value='';location.hash='catalogo';filters();catalog()})
  if(genre===g)b.className='primary'
  el.append(b)
 }
}
fetch('brasil.json').then(r=>r.json()).then(rows=>{collection=rows;filters();catalog()}).catch(()=>notify('Use a busca online para encontrar mais músicas.'))

function catalog(){
 let h=$('songs'),q=norm($('search').value),all=new Map(),home=!['#catalogo','#comunidade'].includes(location.hash)
 let known=new Map(remote.map(s=>[songKey(s),s]))
 let recent=recentSongs()
 let pool=genre==='Recentes'?recent:genre==='Com letra'?remote:[...found,...recent,...directSongs,...seeds,...collection,...remote]
 let rich=new Map()
 for(let s of [...found,...recent,...directSongs,...seeds,...collection])if(s.art&&(!rich.has(songKey(s))||s.aud))rich.set(songKey(s),s)
 for(let s of pool){
  let key=songKey(s)
  if(genre==='Tocar direto'?!official(s)?.direct:genre&&genre!=='Com letra'&&genre!=='Recentes'&&s.genre!==genre)continue
  if(!all.has(key))all.set(key,{...s,...rich.get(key)})
 }
 h.replaceChildren();$('filters').hidden=home
 let raw=$('search').value.trim(),onlineKeys=new Set(found.map(songKey))
 let rows=[...all.values()].filter(s=>!q||onlineKeys.has(songKey(s))||matchSong(s,raw))
 if(q)rows.sort((a,b)=>rankSong(b,raw)-rankSong(a,raw))
 $('more').hidden=!home&&rows.length<=limit
 $('more').textContent=home?'Explorar '+all.size+' músicas':'Mostrar mais • '+Math.min(limit,rows.length)+' de '+rows.length
 if(!q)$('hint').textContent=home?'Escolha uma faixa para ouvir.':rows.length+' faixas • '+($('autoFind').checked?'Busca automática no Audius, na Deezer e Apple Music.':'Use Buscar agora para pesquisar online.')
 rows.slice(0,home?6:limit).forEach((s,i)=>{
 let b=button('',()=>openPublic(s));b.className='song'
 let icon=document.createElement('i'),title=document.createElement('span'),artist=document.createElement('em'),action=document.createElement('b')
 icon.style.background=bg[i%4];icon.textContent=s.title[0];title.textContent=s.title;artist.textContent=s.artist+(s.duration?' • '+Math.floor(s.duration/60)+':'+String(s.duration%60).padStart(2,'0'):'');title.append(artist);action.textContent=known.has(songKey(s))?'Com letra':''
 if(coverURL(s.art)){let img=new Image();img.loading='lazy';img.alt='';img.referrerPolicy='no-referrer';img.onerror=()=>{icon.textContent=s.title[0]};icon.replaceChildren(img);img.src=s.art}
 b.append(icon,title,action)
 let wrap=document.createElement('div');wrap.className='songRow'
 let play=button('▶ Ouvir',()=>openPublic(s));play.className='hear';play.setAttribute('aria-label','Ouvir '+s.title)
 b.title='Ouvir '+s.title
 wrap.append(b,play)
 let ref=official(s)
 let tag=document.createElement('small');tag.textContent=ref?.direct?'Direto • Audius':videos[songKey(s)]?'Vídeo':ref?'Prévia • '+ref.provider:'Ver fontes';wrap.append(tag)
 play.textContent=ref?.direct?'▶ Tocar':videos[songKey(s)]?'▶ Vídeo':ref?'▶ Prévia':'Fontes'
 h.append(wrap)
 })
 if(!h.children.length)h.textContent=genre==='Recentes'?'As músicas que você abrir aparecerão aqui.':genre==='Com letra'?'Ainda não há letras publicadas.':searching?'Buscando músicas…':'Nenhuma faixa encontrada. Tente o título e o nome do artista.'
}
function clearSong(){editorSong=null;$('goListen').hidden=true;request++;$('songTitle').value=$('singer').value=$('matched').textContent=''}
function editInfo(s){clearSong();$('songTitle').value=s.name;$('singer').value=s.artist||'';applyLook(s.look&&presets[s.look.style]?s.look:presets[0])}
function info(){return {title:$('songTitle').value.trim(),artist:$('singer').value.trim()}}
async function choose(s){
 if(worker)throw Error('Aguarde a geração atual.')
 if($('lrc').value&&!confirm('Abrir outra música e substituir o que está no editor?'))return
 editorSong=s;$('goListen').hidden=false;rememberSong(s);onFileSwitch(null);audio.pause();audio.removeAttribute('src');audio.load();currentSong=null;editing=-1;$('lrc').value='';$('songTitle').value=s.title;$('singer').value=s.artist;$('now').textContent=s.title;$('artist').textContent=s.artist;$('status').textContent='Para gerar outra letra com IA, selecione uma gravação.';location.hash='criar';preview();await lookup()
}
async function fetchSongs(){
 if(!db)return
 let r=await db.from('lyrics').select('song_key,title,artist').order('created_at',{ascending:false}).limit(500)
 if(r.error)throw r.error;remote=r.data;catalog()
}
async function lookup(){
 let key=songKey(info()),n=++request,old=$('lrc').value,msg=$('matched')
 if(!db){msg.textContent='Biblioteca compartilhada aguardando conexão. Você pode abrir um LRC ou gerar a letra.';return}
 if(key.startsWith('|')||key.endsWith('|'))throw Error('Preencha título e artista.')
 msg.textContent='Buscando letra…'
 let r=await db.from('lyrics').select('owner,lrc,look').eq('song_key',key).maybeSingle()
 if(n!==request||key!==songKey(info()))return
 if(r.error)throw r.error
 if(!r.data){msg.textContent='Nenhuma letra publicada ainda.';return}
 if($('lrc').value!==old||old&&!confirm('Usar a letra pública no lugar da atual?'))return
 $('lrc').value=r.data.lrc;msg.textContent='Letra da comunidade carregada. Confira se a versão do áudio é a mesma.'
 if(r.data.owner===session?.user.id)msg.append(button('Remover publicação',async()=>{if(!confirm('Remover sua letra pública?'))return;let x=await db.from('lyrics').delete().eq('song_key',key);if(x.error)throw x.error;msg.textContent='Publicação removida.';await fetchSongs()}))
 if(presets[r.data.look?.style])applyLook(r.data.look);preview()
}
on('lookup',lookup);on('more',()=>{if(location.hash!=='#catalogo')location.hash='catalogo';else{limit+=40;catalog()}})
let searchTimer,searchController,searching=false,cursor={},searchId=0,publicSong,publicVersion=0,publicLines=[],times=false
const cache=new Map()
function coverURL(link){
 try{let u=new URL(link);return u.protocol==='https:'&&!u.username&&!u.password&&(/^\/content\/[a-zA-Z0-9]+\/150x150\.jpg$/.test(u.pathname)||/\.mzstatic\.com$/.test(u.hostname)||/\.dzcdn\.net$/.test(u.hostname))}catch{return false}
}
function official(s){
 if(!s?.url)return
 try{
  let u=new URL(s.url)
  if(u.protocol!=='https:'||u.username||u.password||u.port)return
  if(u.hostname==='audius.co'&&/^[a-zA-Z0-9_-]{3,24}$/.test(s.aud||''))return {provider:'Audius',direct:true}
  if(u.hostname==='www.deezer.com'&&/^\/track\/\d+$/.test(u.pathname))return {provider:'Deezer',embed:'https://widget.deezer.com/widget/dark'+u.pathname,height:158}
  if(u.hostname==='music.apple.com'&&/^\/[a-z]{2}\/(album|song)\//.test(u.pathname)){
   u.hostname='embed.music.apple.com'
   return {provider:'Apple Music',embed:u.href,height:180}
  }
 }catch{}
}
function recentKey(){return 'versoRecent:'+(session?.user?.id||'guest')}
function recentSongs(){
 try{return JSON.parse(localStorage.getItem(recentKey())||'[]').filter(s=>typeof s?.artist==='string'&&typeof s.title==='string'&&official(s)).slice(0,40)}catch{return []}
}
function rememberSong(s){
 if(!official(s))return
 try{localStorage.setItem(recentKey(),JSON.stringify([s,...recentSongs().filter(x=>songKey(x)!==songKey(s))].slice(0,40)))}catch{}
}
on('forgetSongs',()=>{localStorage.removeItem(recentKey());catalog();notify('Recentes deste dispositivo apagadas.')})
function words(q){return q.toLowerCase().split(/[^\p{L}\p{N}]+/u).map(norm).filter(Boolean)}
function matchSong(s,q){
 let combined=norm(s.title+' '+s.artist)
 return words(q).every(w=>combined.includes(w))||norm(s.artist+s.title).includes(norm(q))
}
function rankSong(s,q){
 let n=norm(q),t=norm(s.title),a=norm(s.artist)
 return (n===a+t||n===t+a?180:n===t?150:n===a?110:t.startsWith(n)?85:t.includes(n)?65:matchSong(s,q)?55:0)+(official(s)?2:0)
}
function cancelDiscovery(){
 clearTimeout(searchTimer);searchController?.abort();searchId++;searching=false;cursor={};$('networkMore').hidden=true
}
async function getCatalog(provider,q,offset,signal){
 const apple=provider!=='dz',market=provider==='us'?'US':'BR',key=JSON.stringify([provider,q.toLowerCase(),offset])
 const hit=cache.get(key)
 if(hit&&Date.now()-hit.time<300000)return hit.page
 if(provider==='au'){
  const r=await fetch('https://api.audius.co/v1/tracks/search?app_name=VersoHub&limit=25&offset='+offset+'&query='+encodeURIComponent(q),{signal})
  if(!r.ok)throw Error('Audius indisponível')
  const {data}=await r.json()
  const songs=data.filter(x=>x.is_available&&x.is_streamable&&!x.is_stream_gated&&!x.is_unlisted&&!x.is_delete&&x.title&&x.user?.name).map(x=>({title:x.title,artist:x.user.name,art:x.artwork?.['150x150'],aud:x.id,url:'https://audius.co'+x.permalink,duration:x.duration})).filter(x=>official(x)&&matchSong(x,q))
  return {songs,next:data.length===25?offset+25:null}
 }
 const endpoint=apple?'https://itunes.apple.com/search?country='+market+'&entity=song&limit=100&offset='+offset+'&term='+encodeURIComponent(q):cfg.url+'/functions/v1/verso-catalogo?q='+encodeURIComponent(q)+'&offset='+offset
 const res=await fetch(endpoint,{signal,headers:apple?{}:{apikey:cfg.key},referrerPolicy:'strict-origin'})
 if(!res.ok)throw Error('Fonte indisponível')
 const j=await res.json()
 const songs=apple?j.results.filter(x=>x.trackName&&x.artistName).map(x=>({title:x.trackName.slice(0,120),artist:x.artistName.slice(0,120),album:x.collectionName||'',duration:Math.round(x.trackTimeMillis/1000)||0,art:x.artworkUrl100,url:x.trackViewUrl})):j.songs
 const page={songs:songs.filter(s=>typeof s.title==='string'&&typeof s.artist==='string'&&official(s)),next:apple?(j.results.length===100?offset+100:null):(j.more?offset+25:null)}
 if(cache.size>=50)cache.delete(cache.keys().next().value)
 cache.set(key,{time:Date.now(),page})
 return page
}
function requestSearch(){
 cancelDiscovery();found=[];genre='';limit=40;filters();location.hash='catalogo'
 let q=$('search').value.trim()
 searching=!!q&&$('autoFind').checked
 catalog();drawFeed();$('comunidade').hidden=!q
 if(!q)return
 $('hint').textContent=searching?'Procurando no Verso, no Audius, na Deezer e na Apple Music…':'Mostrando resultados locais. Use Buscar agora para consultar online.'
 if(searching)searchTimer=setTimeout(()=>onlineResults(false),650)
}
$('autoFind').checked=localStorage.getItem('versoAutoSearch')!=='off'
$('autoFind').onchange=()=>{localStorage.setItem('versoAutoSearch',$('autoFind').checked?'on':'off');cancelDiscovery()}
$('search').oninput=requestSearch
$('search').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('net').click()}
on('net',()=>onlineResults(false));on('networkMore',()=>onlineResults(true))
async function onlineResults(append){
 const q=$('search').value.trim()
 if(!q){$('search').focus();return notify('Digite uma música ou artista.')}
 const previous=cursor;cancelDiscovery();searching=true
 const id=searchId,controller=searchController=new AbortController(),timeout=setTimeout(()=>controller.abort(),13500)
 const valid=()=>id===searchId&&q===$('search').value.trim()
 if(!append)found=[]
 let fail=0,success=0,added=0,all=new Map(found.map(s=>[songKey(s),s]))
 $('hint').textContent='Procurando no Audius, na Deezer e na Apple Music…'
 const lookupPage=async(source,term,offset)=>{
  try{
   const page=await getCatalog(source,term,offset,controller.signal)
   if(!valid())return
   success++
   let count=0
   for(let song of page.songs){
    let key=songKey(song),old=all.get(key)
    if(!old){all.set(key,song);count++;added++}
    else if(song.aud||(!old.art&&song.art&&!old.aud))all.set(key,song)
   }
   if(page.next!==null&&count>0)cursor[source]={term,offset:page.next}
   found=[...all.values()];catalog()
  }catch{fail++}
 }
 try{
  if(append)await Promise.all(Object.entries(previous).map(([src,p])=>lookupPage(src,p.term,p.offset)))
  else{
   const term=q.replace(/\s+[-–—|]\s+/g,' ').replace(/\s+/g,' ').trim()
   await Promise.all([lookupPage('au',term,0),lookupPage('dz',term,0),lookupPage('br',term,0)])
   if(valid()&&!controller.signal.aborted&&!found.some(s=>matchSong(s,term))){
    const retry=term.replace(/\s*(?:\(|\[)?(?:vídeo oficial|clipe oficial|official video|official music video|lyrics|letra|áudio oficial|official audio)(?:\)|\])?$/i,'').trim()||term
    await Promise.all([lookupPage('us',retry,0),...(retry!==term?[lookupPage('dz',retry,0)]:[])])
   }
  }
 }finally{
  clearTimeout(timeout)
  if(valid()){
   searching=false;catalog()
   $('networkMore').hidden=!Object.keys(cursor).length
   $('hint').textContent=!success?'Sem conexão com os catálogos. Mostrando resultados locais.':found.length?found.length+(found.length===1?' faixa online • ':' faixas online • ')+(fail?'uma fonte não respondeu. ':'')+'Use Ouvir para abrir sem MP3.':'Nenhum resultado online. Tente o nome do artista junto com o título.'
   if(append&&added){limit=Math.max(limit,found.length);catalog()}
  }
 }
}
function renderLyrics(){
 $('lyricsPanel').hidden=!publicLines.length
 $('showTime').hidden=!publicLines.length
 $('showTime').textContent=times?'Ocultar tempos':'Mostrar tempos'
 $('publicText').textContent=publicLines.length?publicLines.map(([t,l])=>(times?stamp(t)+' ':'')+l.replace(/^[!~#]/,'')).join('\n'):'Ainda sem letra publicada para esta versão. Você pode ouvir a música sem enviar um arquivo.'
}
function loadOfficial(s){
 const ref=official(s),area=$('publicPlayer')
 area.replaceChildren()
 $('recordLabel').textContent=ref?ref.provider+' • Player oficial':'Biblioteca do Verso'
 $('recordTitle').textContent=s.title
 $('recordArtist').textContent=[s.artist,s.album!==s.title?s.album:null,s.duration?Math.floor(s.duration/60)+':'+String(s.duration%60).padStart(2,'0'):null].filter(Boolean).join('  •  ')
 $('publicArt').textContent=s.title[0]
 if(coverURL(s.art)){
  let img=new Image();img.alt='Capa de '+s.title;img.referrerPolicy='no-referrer'
  img.onerror=()=>{if(img.isConnected)$('publicArt').textContent=s.title[0]}
  img.src=s.art;$('publicArt').replaceChildren(img)
 }

 const id=videos[songKey(s)],buttons=$('sources')
 buttons.replaceChildren();$('videoLink').value=''
 function chooseSource(vid){
  closeRadio();area.replaceChildren()
  if(vid)return video(vid)
  if(!ref){$('availability').textContent='Buscando uma fonte para esta gravação…';return}
  if(ref.direct){
   $('dock').hidden=false;$('radioName').textContent=s.title+' • '+s.artist
   $('availability').textContent='Carregando áudio do Audius…'
   radio.src='https://api.audius.co/v1/tracks/'+s.aud+'/stream?app_name=VersoHub'
   radio.play().catch(e=>{if(e.name==='NotAllowedError')$('availability').textContent='Aperte Play na barra abaixo.'})
   return
  }
  frame(ref.embed,ref.provider,ref.height)
  $('availability').textContent='Use o play do '+ref.provider+' acima. A duração da prévia depende da conta e da região.'
 }
 if(id)buttons.append(button('▶ Vídeo',()=>chooseSource(id)))
 if(ref)buttons.append(button(ref.direct?'▶ Tocar de novo':'Prévia • '+ref.provider,()=>chooseSource()))
 chooseSource(id)
}
const radio=$('radio')
function closeRadio(){
 $('dock').hidden=true
 if(radio.hasAttribute('src')){radio.pause();radio.removeAttribute('src');radio.load()}
}
on('closeRadio',()=>{closeRadio();if(location.hash==='#ouvir')location.hash='catalogo'})
on('radioName',()=>location.hash='ouvir')
radio.onplaying=()=>{$('availability').textContent='Tocando no Verso • Audius'}
radio.onerror=()=>{if(radio.hasAttribute('src'))$('availability').textContent='O Audius não respondeu. Tente tocar novamente ou use um link de vídeo.'}
function frame(url,name,height){
 const el=document.createElement('iframe')
 el.title=name+' • '+publicSong.title;el.src=url;el.allow='encrypted-media; fullscreen; autoplay; picture-in-picture';el.referrerPolicy='strict-origin';el.height=height
 $('publicPlayer').replaceChildren(el)
}
function video(id){
 closeRadio()
 frame('https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&autoplay=1&rel=0','YouTube',360)
 $('availability').textContent='YouTube • Se necessário, aperte Play no vídeo. Alguns vídeos bloqueiam a reprodução incorporada.'
}
on('useVideo',()=>{
 let u=new URL($('videoLink').value),id=u.hostname==='youtu.be'?u.pathname.slice(1):['youtube.com','www.youtube.com','music.youtube.com','m.youtube.com'].includes(u.hostname)?u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed)\/(.+)$/)?.[1]:''
 if(!/^[\w-]{11}$/.test(id||''))throw Error('Informe o link de um vídeo do YouTube.')
 publicVersion++;video(id)
})
async function openPublic(s){
 let id=++publicVersion
 publicSong=s;times=false;audio.pause();location.hash='ouvir';window.scrollTo(0,0);rememberSong(s);loadOfficial(s)
 $('lyricsPanel').hidden=true;publicLines=[];$('showTime').hidden=true;$('publicText').textContent='Procurando a letra publicada…'
 if(!official(s)&&!videos[songKey(s)]){
  let term=(s.title+' '+s.artist).slice(0,140)
  Promise.allSettled(['au','dz','br'].map(p=>getCatalog(p,term,0,AbortSignal.timeout(10000)))).then(pages=>{
   if(id!==publicVersion)return
   let x=pages.flatMap(r=>r.value?.songs||[]).find(t=>songKey(t)===songKey(s))
   if(x){publicSong=x;rememberSong(x);loadOfficial(x)}
   else $('availability').textContent='Nenhum player confirmado para esta versão. Você pode usar um link de vídeo.'
  })
 }
 if(!db){renderLyrics();return}
 try{
  const r=await db.from('lyrics').select('lrc').eq('song_key',songKey(s)).maybeSingle()
  if(id!==publicVersion)return
  if(r.error)throw r.error
  publicLines=parse(r.data?.lrc||'');renderLyrics()
 }catch{if(id===publicVersion)$('publicText').textContent='A biblioteca de letras não respondeu. O player continua disponível.'}
}
on('returnSongs',()=>location.hash='catalogo')
on('showTime',()=>{times=!times;renderLyrics()})

on('toEditor',()=>choose(publicSong))
on('goListen',()=>openPublic(editorSong))
let editorSong=null
function stopPublic(){publicVersion++;$('publicPlayer').replaceChildren()}
addEventListener('hashchange',()=>{if(location.hash!=='#ouvir'&&$('dock').hidden)stopPublic();else if(location.hash==='#ouvir'&&!publicSong)location.hash='catalogo'})
audio.addEventListener('play',()=>{closeRadio();if(location.hash==='#ouvir'){stopPublic();$('availability').textContent='O player local iniciou. ';$('availability').append(button('Voltar à música pública',()=>openPublic(publicSong)))}})

function offerPublication(){if(session&&info().artist&&info().title)$('status').append(button('Compartilhar com todos',()=>post()))}
async function post(){
 if(!session)return account()
 let s=info(),song_key=songKey(s),lrc=$('lrc').value
 if(song_key.startsWith('|')||song_key.endsWith('|')||!parse(lrc).some(x=>x[1]))throw Error('Preencha título, artista e letra sincronizada.')
 if(!confirm('Publicar a letra e o estilo de '+s.title+' para todos? O áudio fica no dispositivo. Confirme que tem permissão para compartilhar a letra.'))return
 let r=await db.from('lyrics').insert({...s,song_key,lrc,look:getLook()})
 if(r.error)throw Error(r.error.code==='23505'?'Já existe uma letra para essa música. Use Buscar letra compartilhada.':r.error.message)
 notify('Letra publicada para todos.');await fetchSongs()
}
on('postLyric',post)
function account(){
 if(!db)return dialog('Contas em preparação','Servidor indisponível. Você pode criar um estilo, salvar packs e ouvir com amigos sem conta.')
 let field=(type,placeholder,autocomplete)=>Object.assign(document.createElement('input'),{type,placeholder,autocomplete,required:true})
 let name=field('text','Nome de usuário','username'),email=field('email','Seu e-mail','email'),password=field('password','Senha','current-password'),out=document.createElement('output')
 function action(label,fn){let b=button(label,async()=>{b.disabled=true;out.textContent='Aguarde…';try{let r=await fn();if(r?.error)throw r.error;out.textContent='';if(r?.data?.session&&$('commands').contains(b))$('modal').close()}catch(e){out.textContent=authError(e)}finally{b.disabled=false}});return b}
 function view(create){
 password.placeholder=create?'Senha • mínimo de 12 caracteres':'Senha';password.autocomplete=create?'new-password':'current-password'
 dialog(create?'Criar conta':'Entrar no Verso',create?'Nome de exibição de 3 a 28 letras, números ou _. Use uma senha exclusiva de pelo menos 12 caracteres.':'Use seu e-mail e senha.',[...(create?[name]:[]),email,password,action(create?'Cadastrar':'Entrar',async()=>{
 if(create&&password.value.length<12){out.textContent='Use pelo menos 12 caracteres.';throw {code:'weak_password'}};if(!email.checkValidity()||password.value.length<(create?12:1))throw Error('Verifique o e-mail e a senha.')
 let creds={email:email.value.trim(),password:password.value}
 if(!create){
 let result=await db.auth.signInWithPassword(creds)
 if(result.error?.code==='email_not_confirmed'&&$('commands').contains(password)){
  password.value='';emailCode(creds.email,false);return
 }
 return result
}
 let username=name.value.trim();if(!/^[a-zA-Z0-9_]{3,28}$/.test(username))throw Error('Confira o nome de usuário.')
 let r=await db.auth.signUp({...creds,options:{data:{username}}});if(r.data?.session)notify('Conta criada. Você já pode publicar.');if(!r.error&&!r.data.session&&$('commands').contains(password)){password.value='';emailCode(creds.email);return};return r
 }),button(create?'Já tenho conta':'Criar conta',()=>view(!create)),...(cfg.google?[button('Google',()=>{$('modal').close();login()})]:[]),out])
 }
 view(false)
}
on('login',()=>session?location.hash='ajustes':account())
function local(method,...args){
 return new Promise((resolve,reject)=>{
 let open=indexedDB.open('verso-library',1)
 open.onupgradeneeded=()=>open.result.createObjectStore('packs',{keyPath:'name'})
 open.onerror=()=>reject(open.error)
 open.onsuccess=()=>{let d=open.result,t=d.transaction('packs',method==='getAll'||method==='get'?'readonly':'readwrite'),r=t.objectStore('packs')[method](...args)
 t.oncomplete=()=>{d.close();resolve(r.result)};t.onabort=()=>{d.close();reject(t.error)}}
 })
}
async function saved(){
 let packs=await local('getAll'),h=$('saved');h.textContent=packs.length?'':'Nenhum pack salvo neste navegador.'
 for(let p of packs)row(h,p.name+' • '+p.items.length+' faixas • '+(p.items.reduce((a,s)=>a+s.audio.size,0)/1048576).toFixed(1)+' MB',[button('Abrir',()=>{if(items.length&&!confirm('Substituir a montagem atual?'))return;items=p.items.slice();editing=-1;$('packname').value=p.name;render()}),button('Combinar',()=>{let merged=[...items];for(let s of p.items)if(!merged.some(x=>x.name===s.name&&x.audio.size===s.audio.size))merged.push(s);if(merged.length>100)throw Error('Máximo de 100 faixas.');items=merged;render()}),button('Excluir',async()=>{if(confirm('Excluir a coleção salva '+p.name+'?')){await local('delete',p.name);await saved()}})])
}
on('keep',async()=>{if(!items.length)throw Error('Adicione faixas primeiro.');let name=packName();if(await local('get',name)&&!confirm('Atualizar o pack '+name+'?'))return;await local('put',{name,items});await saved();notify('Pack salvo neste dispositivo.')})
on('newpack',()=>{if(items.length&&!confirm('Limpar a montagem? Guarde o pack antes para não perder alterações.'))return;items=[];editing=-1;$('packname').value='';render()})
saved().catch(()=>{$('saved').textContent='Armazenamento local indisponível. Use o ZIP.'})
catalog();fetchSongs().catch(e=>notify(e.message))
let party,mediaSource,bus,tick,guest,guests=new Set(),invited=new URLSearchParams(location.search).get('sala')
if(!/^[a-f0-9-]{36}$/.test(invited))invited=null
function stateRoom(t){$('room').textContent=t}
function resetRoom(message='Sala encerrada.'){
 let old=party;party=null;clearInterval(tick);guests.clear();old?.destroy();guest?.pause();guest=null;$('stream').replaceChildren();$('live').textContent='♪'
 $('invite').hidden=$('copy').hidden=$('leave').hidden=true;$('host').hidden=false;$('join').hidden=!invited;stateRoom(message)
}
function startRoom(host){
 if(host&&!audio.src)throw Error('Escolha uma música ou prévia no início antes de criar a sala.')
 if(host&&!(window.RTCPeerConnection&&window.Peer))throw Error('Use um navegador compatível com WebRTC.')
 if(host&& !confirm('Transmitir o áudio e as letras do player para quem tiver o link até sair da sala?'))return
 if(host){
 ctx??=new AudioContext();ctx.resume();if(audio.sinkId&&ctx.setSinkId)ctx.setSinkId(audio.sinkId).catch(()=>notify('Confira a saída de som do sistema.'))
 if(!mediaSource){mediaSource=ctx.createMediaElementSource(audio);bus=ctx.createMediaStreamDestination();mediaSource.connect(bus);mediaSource.connect(ctx.destination)}
 audio.play().catch(()=>notify('Use o botão de reprodução.'))
 }else audio.pause()
 let id=crypto.randomUUID(),p=party=new Peer(id,{secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}})
 $('host').hidden=$('join').hidden=true;$('leave').hidden=false;stateRoom('Conectando…')
 let fail=()=>{if(party===p)resetRoom('Não foi possível conectar. Confira a rede e o convite.')}
 let timer=setTimeout(fail,24000);p.on('error',e=>{if(!host||!p.open)fail();else stateRoom('Um participante não conseguiu se conectar.')})
 p.on('open',()=>{
 if(host){
 clearTimeout(timer);$('invite').value=location.origin+location.pathname+'?sala='+id+'#amigos';$('invite').hidden=$('copy').hidden=false
 tick=setInterval(()=>{let line=$('caption').textContent.slice(0,400);$('live').textContent=line;stateRoom('Transmitindo • '+guests.size+' ouvindo • '+$('now').textContent);for(let c of guests)if(c.open)c.send({line,title:$('now').textContent})},250)
 }else{
 let c=p.connect(invited,{reliable:true});c.on('close',()=>{if(party===p)resetRoom()});c.on('error',fail)
 c.on('data',d=>{if(typeof d?.line==='string'&&typeof d.title==='string'){$('live').textContent=d.line.slice(0,400);stateRoom('Ao vivo • '+d.title.slice(0,120))}})
 }
 })
 p.on('connection',c=>{
 if(!host||guests.size>=6)return c.close()
 c.on('open',()=>{if(guests.size>=6)return c.close();guests.add(c);let call=p.call(c.peer,bus.stream);c.on('close',()=>{guests.delete(c);call?.close()})})
 })
 p.on('call',call=>{
 if(host||call.peer!==invited)return call.close()
 call.on('stream',stream=>{clearTimeout(timer);guest=new Audio();guest.controls=true;guest.srcObject=stream;$('stream').replaceChildren(guest);guest.play().catch(()=>notify('Aperte play na sala para ouvir.'))});call.answer()
 })
}
$('join').hidden=!invited;on('host',()=>startRoom(true));on('join',()=>startRoom(false));on('leave',()=>resetRoom());on('copy',async()=>{await navigator.clipboard.writeText($('invite').value);notify('Convite copiado.')})
addEventListener('pagehide',()=>{if(party)resetRoom()})

let pendingFactor=null,checkingSession=0,lastPrompt='',loginShown=false
function authError(e){
 if(e?.status===429)return 'Muitas tentativas. Aguarde cinco minutos e tente novamente.'
 if(e?.code==='weak_password')return 'Escolha uma senha mais forte, com ao menos 12 caracteres.'
 if(e?.code==='email_not_confirmed')return 'Confira o e-mail e confirme o cadastro.'
 if(e?.code==='invalid_credentials'||e?.code==='user_already_exists')return 'Confira os dados ou tente entrar com uma conta existente.'
 return 'Não foi possível concluir. Confira os dados e a conexão.'
}
function accountRoute(){
 if(location.hash!=='#conta'){loginShown=false;return}
 if(!loginShown&&!session&&!$('modal').open){loginShown=true;account()}
}
addEventListener('hashchange',accountRoute)
async function securityState(s){
 const check=++checkingSession
 $('security').hidden=!s
 if(!s){pendingFactor=null;lastPrompt='';accountRoute();return}
 if(!db)return
 $('securityInfo').textContent='Verificando segurança…'
 $('factor').hidden=$('checkFactor').hidden=$('changePassword').hidden=true
 try{
 let {data,error}=await db.auth.mfa.getAuthenticatorAssuranceLevel()
 if(check!==checkingSession||session!==s)return
 if(error)throw error
 let enabled=data.nextLevel==='aal2',required=enabled&&data.currentLevel!=='aal2'
 $('securityInfo').textContent=required?'Conclua a verificação para publicar ou alterar dados.':enabled?'Verificação em duas etapas ativa.':'Adicione um aplicativo autenticador para proteger sua conta.'
 $('factor').hidden=enabled;$('changePassword').hidden=required;$('checkFactor').hidden=!required
 if(required){
  let r=await db.auth.mfa.listFactors();if(check!==checkingSession)return
  pendingFactor=r.data?.totp?.[0]?.id
  if(!pendingFactor)throw Error()
  if(lastPrompt!==s.user.id){lastPrompt=s.user.id;factorPrompt(pendingFactor)}
 }
 }catch{if(check===checkingSession)$('securityInfo').textContent='Falha ao verificar a segurança. Atualize a página.'}
}
function factorPrompt(id,qr){
 let code=Object.assign(document.createElement('input'),{placeholder:'Código de 6 dígitos',inputMode:'numeric',maxLength:6,autocomplete:'one-time-code'}),out=document.createElement('output'),fields=[]
 if(qr){let img=new Image();img.alt='QR do autenticador';img.src=qr;fields.push(img)}
 let confirmCode=button('Confirmar código',async()=>{
  if(!/^\d{6}$/.test(code.value)){out.textContent='Digite os seis números.';return}
  confirmCode.disabled=true
  try{
   let r=await db.auth.mfa.challengeAndVerify({factorId:id,code:code.value})
   if(r.error)throw r.error
   $('modal').close();notify('Verificação concluída.');await securityState(session)
  }catch(e){out.textContent=e.status===429?authError(e):'Código inválido ou expirado. Tente o código atual.'}
  finally{confirmCode.disabled=false;code.value=''}
 })
 dialog(qr?'Ativar verificação em duas etapas':'Verificação em duas etapas',qr?'Escaneie no seu autenticador. Guarde uma cópia segura do acesso ao autenticador. Sem ele você pode perder o acesso.':'Abra seu autenticador e digite o código atual do Verso.',[...fields,code,confirmCode,out])
 code.focus()
}
on('checkFactor',()=>factorPrompt(pendingFactor))
on('factor',async()=>{
 $('factor').disabled=true
 try{
  let r=await db.auth.mfa.listFactors();if(r.error)throw r.error
  for(let f of r.data.all)if(f.factor_type==='totp'&&f.status==='unverified')await db.auth.mfa.unenroll({factorId:f.id})
  let x=await db.auth.mfa.enroll({factorType:'totp',friendlyName:'Verso Hub',issuer:'Verso'})
  if(x.error)throw x.error
  factorPrompt(x.data.id,x.data.totp.qr_code)
 }finally{$('factor').disabled=false}
})
on('changePassword',()=>{
 let field=Object.assign(document.createElement('input'),{type:'password',placeholder:'Nova senha • mínimo 12 caracteres',autocomplete:'new-password'}),out=document.createElement('output')
 let current=Object.assign(document.createElement('input'),{type:'password',placeholder:'Senha atual',autocomplete:'current-password'})
 let apply=button('Salvar senha',async()=>{
  if(!current.value||field.value.length<12){out.textContent='Informe a senha atual e uma nova com ao menos 12 caracteres.';return}
  apply.disabled=true
  try{let r=await db.auth.updateUser({password:field.value,current_password:current.value});if(r.error)throw r.error;await db.auth.signOut({scope:'others'});$('modal').close();notify('Senha atualizada.')}catch(e){out.textContent=authError(e)}finally{apply.disabled=false}
 })
 dialog('Trocar senha','Escolha uma senha exclusiva para o Verso.',[current,field,apply,out])
})
$('modal').addEventListener('close',()=>{if(!$('modal').open)$('commands').replaceChildren()})
function emailCode(email,justSent=true){
 const token=Object.assign(document.createElement('input'),{inputMode:'numeric',maxLength:8,autocomplete:'one-time-code',placeholder:'Código de 8 dígitos'}),out=document.createElement('output')
 token.setAttribute('aria-label',token.placeholder)
 out.setAttribute('aria-live','polite')
 const remainingKey='versoNextResend'
 let until=Number(sessionStorage.getItem(remainingKey))||0,busy=false
 function controls(){
  if(!$('commands').contains(token))return
  const seconds=Math.max(0,Math.ceil((until-Date.now())/1000))
  resend.disabled=busy||seconds>0
  resend.textContent=seconds?'Reenviar em '+seconds+' s':'Reenviar código'
  verify.disabled=busy
 }
 function cooldown(seconds){
  until=Date.now()+1000*seconds
  sessionStorage.setItem(remainingKey,String(until))
  controls()
 }
 const verify=button('Confirmar',async()=>{
  if(busy)return
  if(!/^\d{8}$/.test(token.value)){out.textContent='Digite os 8 números do e-mail.';token.focus();return}
  busy=true;controls();out.textContent='Conferindo…'
  try{
   const r=await db.auth.verifyOtp({email,token:token.value,type:'email'})
   if(r.error)throw r.error
   if(!r.data?.session)throw Error()
   if($('commands').contains(token))$('modal').close()
   sessionStorage.removeItem(remainingKey);notify('E-mail confirmado. Você já entrou no Verso.')
  }catch(e){
   out.textContent=e.status===429?authError(e):'Código inválido ou expirado. Confira o e-mail mais recente ou solicite outro código.'
   token.value='';token.focus()
  }finally{busy=false;controls()}
 })
 const resend=button('Reenviar código',async()=>{
  if(busy||Date.now()<until)return
  busy=true;controls();out.textContent='Solicitando novo código…'
  try{
   const r=await db.auth.resend({email,type:'signup'})
   if(r.error)throw r.error
   cooldown(60);token.value='';token.focus();out.textContent='Confira o e-mail mais recente e a pasta de spam.'
  }catch(e){if(e.status===429)cooldown(300);out.textContent=authError(e)}
  finally{busy=false;controls()}
 })
 token.onkeydown=e=>{if(e.key==='Enter')verify.click()}
 dialog('Confirme seu e-mail','Use o código enviado para '+email+'. Ele vale por 10 minutos. Se fechar esta janela, entre com e-mail e senha para voltar aqui.',[token,verify,resend,button('Voltar ao login',account),out])
 if(justSent)cooldown(60)
 controls();token.focus()
 const timer=setInterval(()=>{if(!$('commands').contains(token)||!$('modal').open)clearInterval(timer);else controls()},500)
}
