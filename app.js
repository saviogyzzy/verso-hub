'use strict'
const $=id=>document.getElementById(id),cfg=window.versoConfig,db=cfg.url&&cfg.key?supabase.createClient(cfg.url,cfg.key):null
let session,ctx,notice,selected=0,items=[],feed=[],audio=$('listen'),source,worker,currentSong,editing=-1
const panels=['inicio','ouvir','fila','dispositivos','catalogo','amigos','demos','comunidade','criar','packs','playlists','letra','ajustes'],titles=['Aurora','Vértice','Cartas','Pulso'],genres=['Pop solar','Trap / Rap','Romântica','Eletrônica'],bg=['linear-gradient(115deg,#7d34eb,#fd6593)','linear-gradient(115deg,#922511,#fa7434)','linear-gradient(115deg,#125270,#4da5dc)','linear-gradient(115deg,#30421b,#8fba22)']
function notify(t){clearTimeout(notice);$('toast').textContent=t;$('toast').hidden=false;notice=setTimeout(()=>$('toast').hidden=true,4600)}
function on(id,fn){$(id).onclick=async()=>{try{await fn()}catch(e){notify(e.message)}}}
function button(t,fn){let b=document.createElement('button');b.textContent=t;b.onclick=async()=>{try{await fn()}catch(e){notify(e.message)}};return b}
function dialog(title,text,actions=[]){$('title').textContent=title;$('message').textContent=text;$('commands').replaceChildren(...actions);$('modal').showModal()}
function page(){let p=location.hash.slice(1);if(p==='conta')p='ajustes';if(!panels.includes(p))p='inicio';for(let k of panels)$(k).hidden=k!==p&&!(p==='inicio'&&['catalogo','demos','comunidade'].includes(k)||p==='catalogo'&&k==='comunidade'&&$('search').value);document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+p));if(typeof catalog==='function')catalog();window.scrollTo(0,0)}
window.onhashchange=page;page()
document.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>location.hash=b.dataset.to)
$('reduce').checked=localStorage.reduce==='1'||(localStorage.reduce==null&&matchMedia('(prefers-reduced-motion: reduce)').matches)
$('sound').checked=localStorage.sound!=='0'
function prefs(){document.body.classList.toggle('reduce',$('reduce').checked);localStorage.reduce=+$('reduce').checked;localStorage.sound=+$('sound').checked}
prefs();$('reduce').onchange=$('sound').onchange=prefs
document.addEventListener('click',e=>{if(!$('sound').checked||!e.target.closest('button,a,.filebtn'))return;try{ctx??=new AudioContext();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=610;g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.065);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.07)}catch{}})
for(let n=0;n<30;n++){const i=document.createElement('i');i.style.height=15+85*Math.abs(Math.cos(n*.77)*Math.sin(n*.21))+'%';document.querySelector('.waves').append(i)}
function soundDemo(i){
 const rate=22050,len=rate*12,buf=new ArrayBuffer(44+len*2),v=new DataView(buf)
 for(let [p,t] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])for(let j=0;j<t.length;j++)v.setUint8(p+j,t.charCodeAt(j))
 for(let [p,val] of [[4,buf.byteLength-8],[16,16],[24,rate],[28,rate*2],[40,len*2]])v.setUint32(p,val,true)
 for(let [p,val] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(p,val,true)
 const seq=[[0,4,7,12,9,7,4,7],[0,3,7,10,3,7,5,-2],[0,7,12,16,9,4,7,4],[0,12,7,3,10,7,12,15]][i]
 for(let j=0;j<len;j++){let t=j/rate,k=t*[3,4,2,5][i],u=k%1,f=220*2**(seq[Math.floor(k)%8]/12),a=Math.sin(6.283*f*t)*Math.exp(-4*u)*Math.min(u*30,1),b=Math.sin(6.283*110*t)*.22*Math.sin(Math.PI*u);v.setInt16(44+2*j,6000*(a+b)*Math.min(1,(12-t)*3),true)}
 return new File([buf],titles[i]+'.wav',{type:'audio/wav'})
}
function setAudio(file,by){closeRadio();if(typeof onFileSwitch==='function')onFileSwitch(file);audio.pause();if(source)URL.revokeObjectURL(source);source=URL.createObjectURL(file);audio.src=source;$('now').textContent=file.name.replace(/\.[^.]+$/,'');$('artist').textContent=by;repaint()}
function demo(i,play=true){if($('lrc').value&&!confirm('Trocar o áudio da prévia? A letra em edição será limpa.'))return;clearSong();currentSong=null;editing=-1;$('lrc').value='';selected=(i+4)%4;setAudio(soundDemo(selected),genres[selected]+' • Verso');document.querySelectorAll('.card').forEach((el,j)=>el.classList.toggle('active',selected===j));if(play)audio.play().catch(()=>{})}
titles.forEach((t,i)=>{let c=button('',()=>demo(i));c.className='card';c.innerHTML='<div class="art">'+t+'</div><strong>'+genres[i]+'</strong><span>▶ &nbsp; Prévia de 12 s</span>';c.style.setProperty('--bg',bg[i]);$('styles').append(c)})
on('play',()=>{if(!audio.src)return location.hash='catalogo';return audio.paused?audio.play():audio.pause()});on('prev',()=>demo(selected-1));on('next',()=>demo(selected+1))
function parse(t){
 const cues=[]
 for(const line of t.split(/\r?\n/)){
  const head=line.match(/^\s*((?:\[\d+:\d+(?:[.,]\d+)?\]\s*)+)(.*)$/)
  if(!head)continue
  for(const m of head[1].matchAll(/\[(\d+):(\d+(?:[.,]\d+)?)\]/g))
   cues.push([+m[1]*60+Number(m[2].replace(',','.')),head[2].trim()])
 }
 return cues.sort((a,b)=>a[0]-b[0])
}
function stamp(t){let n=Math.round(Math.max(0,t)*100);return '['+String(Math.floor(n/6000)).padStart(2,'0')+':'+(n%6000/100).toFixed(2).padStart(5,'0')+']'}
audio.ontimeupdate=()=>preview();$('lrc').oninput=()=>preview()
function mark(d){let box=$('lrc'),a=box.selectionStart,i=box.value.lastIndexOf('\n',a-1)+1,j=box.value.indexOf('\n',i);if(j<0)j=box.value.length;let l=box.value.slice(i,j);box.setRangeText(stamp(d==null?audio.currentTime:(parse(l)[0]?.[0]??audio.currentTime)+d)+l.replace(/^\s*\[[^\]]+\]/,''),i,j,'end');let k=box.selectionEnd+(d==null?1:0);box.focus();box.setSelectionRange(k,k);preview()}
on('mark',()=>mark());on('back',()=>mark(-.1));on('forward',()=>mark(.1))
function download(file,name){let link=document.createElement('a');link.href=URL.createObjectURL(file);link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
function input(id,fn){$(id).onchange=async e=>{let files=Array.from(e.target.files);e.target.value='';try{if(files.length)await fn(files)}catch(err){notify(err.message)}}}
input('audiofile',([f])=>{if(worker)throw Error('Cancele a geração atual.');if(currentSong&&$('lrc').value&&!confirm('Trocar de música e limpar o editor? Confira se o projeto foi salvo.'))return;editing=-1;if(currentSong){clearSong();$('lrc').value=''};if(!$('songTitle').value)$('songTitle').value=base(f.name);currentSong=f;setAudio(f,'Seu áudio');$('status').textContent=f.name;saveDraft()})
input('loadlrc',async([f])=>{$('lrc').value=await f.text();preview();saveDraft()})
on('save',()=>download(new Blob([$('lrc').value]),(currentSong?.name.replace(/\.[^.]+$/,'')||'Verso')+'.lrc'))
let voiceTimer;function stop(){clearTimeout(voiceTimer);worker?.terminate();worker=null;$('generate').disabled=false;$('abort').hidden=true}
on('abort',()=>{stop();$('status').textContent='Geração cancelada.'})
on('generate',async()=>{
 if(!currentSong)throw Error('Escolha uma música primeiro.')
 if(location.protocol==='file:')throw Error('Use o site publicado ou localhost para carregar a IA.')
 if($('lrc').value&&!confirm('Substituir a letra atual ao concluir?'))return
 const song=currentSong
 $('status').textContent='Preparando áudio…'
 try{
 const c=new AudioContext({sampleRate:16000});let a;try{a=await c.decodeAudioData(await song.arrayBuffer())}finally{await c.close()}
 if(a.duration>900.05)throw Error('O limite é 15 minutos.')
 if(currentSong!==song)return
 let data=new Float32Array(a.length);for(let ch=0;ch<a.numberOfChannels;ch++){let s=a.getChannelData(ch);for(let i=0;i<data.length;i++)data[i]+=s[i]/a.numberOfChannels}
 worker=new Worker('worker.js?v=270',{type:'module'});$('generate').disabled=true;$('abort').hidden=false
 const watchdog=()=>{clearTimeout(voiceTimer);voiceTimer=setTimeout(()=>{stop();$('status').textContent='Sem resposta por 5 minutos. Tente novamente com o modelo leve.'},300000)};watchdog()
 worker.onmessage=e=>{let r=e.data;if(r.status){watchdog();$('status').textContent=r.status;return}stop();if(r.error){$('status').textContent=r.error;return}
 if(currentSong!==song)return
 let lines=[],group=[];function flush(){if(group.length){lines.push(stamp(group[0].timestamp[0])+group.map(w=>w.text.trim()).join(' '));group=[]}}
 for(let word of r.words){if(word.timestamp[0]==null)continue;let prev=group.at(-1);if(prev&&(group.length>=4||word.timestamp[0]-prev.timestamp[1]>.45))flush();group.push(word);if(/[.!?]$/.test(word.text))flush()}flush()
 if(lines.length){clipStore.delete(song);$('lrc').value=lines.join('\n');preview();saveDraft();offerPublication()}$('status').textContent=lines.length?'Letra pronta. Ouça e ajuste os tempos antes de publicar.':'Não detectei voz. Tente outra gravação.'}
 worker.onerror=()=>{stop();$('status').textContent='Falha ao iniciar a IA. Confira a conexão e tente o modelo leve.'}
 worker.postMessage({data,language:$('language').value,model:$('model').value},[data.buffer])
 }catch(e){stop();$('status').textContent=e.message}
})
const enc=new TextEncoder(),dec=new TextDecoder(),base=n=>n.replace(/\.[^.]+$/,'')
function row(host,title,buttons){const r=document.createElement('div'),t=document.createElement('strong');t.textContent=title;r.className='track';r.append(t,...buttons);host.append(r)}
function render(){let h=$('tracks');h.textContent=items.length?items.length+' faixa(s)':'Seu pack está vazio.';items.forEach((s,i)=>row(h,s.name,[...trackActions(s),button('▶',()=>{if(worker)throw Error('Aguarde a IA.');currentSong=s.audio;editing=i;$('lrc').value=s.lrc;editInfo(s);setAudio(s.audio,'Meu pack');return audio.play()}),button('Editar',()=>{if(worker)throw Error('Aguarde a IA.');editing=i;currentSong=s.audio;setAudio(currentSong,'Seu pack');$('lrc').value=s.lrc;editInfo(s);location.hash='criar'}),button('↑',()=>{if(i>0){[items[i-1],items[i]]=[items[i],items[i-1]];editing=-1;render()}}),button('Remover',()=>{items.splice(i,1);editing=-1;render()})]))}
render()
on('add',()=>{if(!currentSong)throw Error('Escolha um áudio.');if(editing<0&&items.length>=100)throw Error('Máximo de 100 faixas.');let s={meta:clipFile(),cover:items[editing]?.cover,audio:currentSong,name:$('songTitle').value.trim()||base(currentSong.name),artist:$('singer').value.trim(),lrc:$('lrc').value,look:getLook()};if(editing>=0)items[editing]=s;else items.push(s);editing=-1;render();location.hash='packs'})
async function readPairs(files){
 const added=[],map=new Map(files.map(f=>[f.name.toLowerCase(),f]))
 for(const f of files){if(!/\.(mp3|wav|m4a)$/i.test(f.name))continue
 let key=base(f.name),find=s=>map.get(key.toLowerCase()+s),lrc=await find('.lrc')?.text()
 if(!lrc||!parse(lrc).some(x=>x[1]))lrc=''
 let look=find('.esverso')?JSON.parse(await find('.esverso').text()):null
 added.push({name:key.replace(/^\d+ - /,''),audio:f,lrc,look,meta:find('.lrc.json'),cover:find('.jpg')||find('.png')||find('.jpeg'),prefs:find('.verso')})
 }
 if(!added.length)throw Error('Escolha arquivos MP3, WAV ou M4A.')
 return added
}
async function append(files){
 const added=await readPairs(files)
 if(added.length+items.length>100)throw Error('Limite de 100 faixas.')
 items.push(...added);render();notify(added.length+' faixa(s) adicionada(s).')
}
input('pairs',append)
async function unzipSongs(f,publicPack=false){
 if(f.size>120*1048576)throw Error('No site, use um ZIP de até 120 MB.')
 let count=0,size=0
 const data=fflate.unzipSync(new Uint8Array(await f.arrayBuffer()),{filter:e=>{
 if(++count>750||(size+=e.originalSize)>200*1048576||e.name.includes('..')||/[\\/:]/.test(e.name))throw Error('Estrutura do ZIP não aceita. Use os arquivos na raiz.')
 if(publicPack){
  if(/\.lrc$/i.test(e.name)&&e.originalSize>150000)throw Error('Letra muito grande para o player.')
  return /\.(mp3|wav|m4a|lrc)$/i.test(e.name)
 }
 return /\.(mp3|wav|m4a|lrc|esverso|lrc\.json|verso|jpg|jpeg|png)$/i.test(e.name)
 }})
 return Object.entries(data).map(([n,v])=>new File([v],n))
}
input('loadpack',async([f])=>{
 await append(await unzipSongs(f));$('packname').value=base(f.name)
})
async function make(tracks=items){
 if(!tracks.length||tracks.length>100)throw Error('Use de 1 a 100 músicas.')
 let files={},sum=0
 for(let [i,s] of tracks.entries()){
 let k=String(i+1).padStart(2,'0')+' - '+s.name.slice(0,64).replace(/[^\p{L}\p{N} _()-]/gu,'_')
 if((sum+=s.audio.size)>110*1048576)throw Error('Divida o pack em partes menores.')
 files[k+'.'+s.audio.name.split('.').pop().toLowerCase()]=new Uint8Array(await s.audio.arrayBuffer());if(s.lrc?.trim())files[k+'.lrc']=enc.encode(s.lrc)
 if(s.look)files[k+'.esverso']=enc.encode(JSON.stringify(s.look))
 for(let f of [s.meta,s.cover,s.prefs])if(f)files[k+(f===s.meta?'.lrc.json':'.'+f.name.split('.').pop())]=new Uint8Array(await f.arrayBuffer())
 }
 return new Blob([fflate.zipSync(files,{level:0})],{type:'application/zip'})
}
const packName=()=>$('packname').value.trim()||'Verso Pack'
on('download',async()=>download(await make(),packName()+'.zip'))
on('how',()=>dialog('Verso para Windows 11','Extraia o ZIP completo e abra Instalar_Verso.exe com Arquivos.zip ao lado. A edição compacta inclui player, Modo jogo, editor e geração de letras pelo Hub. Use seus arquivos ou importe um pack. Não inclui músicas comerciais, IA offline, conversão nem exportação de MP4.',[button('Baixar para Windows',()=>$('winDL').click())]))
$('online').textContent=db?'Comunidade online. O nome de exibição não comprova identidade.':'Modo local. O cadastro e a publicação dependem da configuração do servidor.'
function login(){if(items.length&&db)return dialog('Guarde o seu pack','O login recarrega esta página. Baixe o ZIP antes de continuar.',[button('Baixar e entrar',async()=>{download(await make(),packName()+'.zip');$('modal').close();await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}})})]);if(!db)return dialog('Modo local','O login e os envios ainda não estão configurados. Você já pode criar letras, montar um pack e baixar o ZIP.');return db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}}).then(({error})=>{if(error)throw error})}
on('login',()=>session?location.hash='ajustes':login());on('logout',async()=>{await db.auth.signOut();location.hash='inicio'})
function auth(s){session=s;$('login').textContent=s?(typeof s.user.user_metadata?.username==='string'?s.user.user_metadata.username.slice(0,28):'Minha conta'):localStorage.versoNickname||'Entrar';$('logout').hidden=!s;drawFeed()}
function drawFeed(){
 let h=$('feed'),q=$('search').value.toLowerCase().trim();h.replaceChildren()
 let rows=feed.filter(r=>(r.title+' '+r.artist).toLowerCase().includes(q))
 if(!rows.length){h.textContent=q?'Nenhum pack encontrado.':db?'Ainda não há packs publicados.':'A comunidade está em modo local. Monte um pack e baixe o ZIP para compartilhar.';h.append(document.createElement('br'),button('Montar pack',()=>location.hash='packs'));return}
 for(let r of rows){
 let buttons=[button('↓ ZIP',async()=>{const {data,error}=await db.storage.from('verso-packs').download(r.object_name);if(error)throw error;download(data,r.title+'.zip')})]
 const listenPack=button('▶ Ouvir pack',async()=>{
  if(worker)throw Error('Aguarde a transcrição.')
  listenPack.disabled=true;listenPack.textContent='Carregando…'
  try{
   const {data,error}=await db.storage.from('verso-packs').download(r.object_name)
   if(error||!data||data.size>52428800)throw Error('Não foi possível carregar este pack.')
   const songs=await readPairs(await unzipSongs(data,true))
   for(const song of songs)song.artist=r.artist
   const idx=playQueue.length;enqueue(songs)
   location.hash='fila';playItem(playQueue[idx])
  }finally{listenPack.disabled=false;listenPack.textContent='▶ Ouvir pack'}
 })
 buttons.unshift(listenPack,button('Ver faixas',async()=>{
 const {data,error}=await db.storage.from('verso-packs').download(r.object_name)
 if(error||!data||data.size>52428800)throw Error('Não foi possível abrir este pack.')
 const songs=await readPairs(await unzipSongs(data,true))
 for(const s of songs)s.artist=r.artist
 inspectPack(r.title,songs)
 }))
 if(session?.user.id===r.owner)buttons.push(button('Excluir',async()=>{if(!confirm('Excluir este pack público?'))return;let x=await db.from('packs').delete().eq('id',r.id);if(x.error)throw x.error;const y=await db.storage.from('verso-packs').remove([r.object_name]);await refresh();if(y.error)throw y.error}))
 row(h,r.title+' • '+r.artist+' • '+r.tracks+' faixa(s)',buttons)
 }
}
async function refresh(){if(db){const {data,error}=await db.from('packs').select('id,title,artist,tracks,object_name,owner').order('created_at',{ascending:false}).limit(100);if(error)throw error;feed=data}drawFeed()}
$('search').oninput=()=>{if($('search').value)location.hash='comunidade';drawFeed()};on('refresh',refresh)
function publish(){
 if(!items.length){location.hash='packs';return notify('Adicione faixas antes de publicar.')}
 if(!session)return account()
 let artist=document.createElement('input');artist.placeholder='Nome público do artista';artist.maxLength=48
 let submit=button('Publicar pack',async()=>{
 if(!artist.value.trim())return notify('Informe o artista.')
 submit.disabled=true
 try{
 let zip=await make();if(zip.size>50*1024*1024)throw Error('Publicação limitada a 50 MB.')
 let owner=session.user.id,id=crypto.randomUUID(),object_name=owner+'/'+id+'.zip'
 const storage=db.storage.from('verso-packs')
 let a=await storage.upload(object_name,zip,{contentType:'application/zip'});if(a.error)throw a.error
 let b=await db.from('packs').insert({owner,id,object_name,artist:artist.value.trim(),title:packName(),tracks:items.length});if(b.error){await storage.remove([object_name]);throw b.error}
 $('modal').close();await refresh();location.hash='comunidade'
 }catch(e){$('message').textContent=e.message}finally{submit.disabled=false}
 })
 dialog('Publicar '+packName(),'O áudio, as letras, as capas e os estilos ficarão públicos. Publique apenas arquivos que você pode compartilhar. Ao publicar, você confirma ter essa autorização.',[artist,submit])
}
on('publish',publish);on('share',publish)
addEventListener("DOMContentLoaded",()=>{if(db)db.auth.onAuthStateChange((_,s)=>{auth(s);setTimeout(()=>{securityState(s);if(typeof loadProfile==='function')loadProfile(s)},0)});refresh().catch(e=>notify(e.message))},{once:true})
