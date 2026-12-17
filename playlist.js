'use strict'
function trackActions(s){
 return [button('Ver letra',()=>readSong(s)),button('+ Playlist',()=>addList([s]))]
}
function inspectPack(title,tracks){
 const box=document.createElement('div')
 for(const s of tracks)row(box,s.name,trackActions(s))
 dialog(title,tracks.length+' faixa(s)',[button('Adicionar tudo à playlist',()=>addList(tracks)),box])
}
const listDb=(method,...args)=>new Promise((resolve,reject)=>{
 const req=indexedDB.open('verso-playlists',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('lists',{keyPath:'name'})
 req.onerror=()=>reject(req.error)
 req.onsuccess=()=>{
  const d=req.result,t=d.transaction('lists',method.startsWith('get')?'readonly':'readwrite')
  const op=t.objectStore('lists')[method](...args)
  t.oncomplete=()=>{d.close();resolve(op.result)}
  t.onabort=()=>{d.close();reject(t.error)}
 }
})
let chosenList=''
async function addList(tracks){
 if(!tracks.length)throw Error('Adicione músicas primeiro.')
 const names=await listDb('getAllKeys'),pick=document.createElement('select'),name=document.createElement('input'),msg=document.createElement('output')
 pick.setAttribute('aria-label','Playlist de destino')
 pick.add(new Option('＋ Nova playlist',''))
 for(const n of names)pick.add(new Option(n,n))
 name.placeholder='Nome da playlist';name.maxLength=60;name.id='listTitle'
 pick.onchange=()=>{name.hidden=!!pick.value}
 const save=button('Adicionar',async()=>{
  const key=pick.value||name.value.trim()
  if(!key){name.focus();msg.textContent='Digite um nome.';return}
  save.disabled=true
  try{
   const p=await listDb('get',key)||{name:key,items:[]}
   const before=p.items.length
   for(const s of tracks){
    const old=p.items.find(x=>x.audio.size===s.audio.size&&x.name===s.name)
    if(!old)p.items.push(s)
    else if(!old.lrc&&s.lrc)Object.assign(old,s)
   }
   if(p.items.length>100)throw Error('Máximo de 100 músicas por playlist.')
   await listDb('put',p);chosenList=key;$('modal').close()
   notify((p.items.length===before?'Sem novas faixas':(p.items.length-before)+' adicionada(s)')+' • '+key)
   if(location.hash==='#playlists')await showLists()
   else location.hash='playlists'
  }catch(e){msg.textContent=e.message}finally{save.disabled=false}
 })
 dialog('Adicionar à playlist',tracks.length+' faixa(s) • O pack original será mantido.',[pick,name,save,msg])
}
async function showLists(){
 const menu=$('listMenu'),body=$('listBody'),names=await listDb('getAllKeys')
 if(!names.includes(chosenList))chosenList=names[0]
 menu.replaceChildren();body.replaceChildren()
 if(!chosenList){body.textContent='Use + Playlist em uma faixa ou adicione um pack inteiro para começar.';return}
 for(const n of names){
  const b=button(n,()=>{chosenList=n;return showLists()})
  b.setAttribute('aria-pressed',String(chosenList===n));menu.append(b)
 }
 const p=await listDb('get',chosenList)
 if(!p||p.name!==chosenList)return
 const tracks=p.items
 function start(i){
  if(worker)throw Error('Aguarde a transcrição.')
  const next=tracks.map(x=>({...x}))
  playItem(next[i])
  if(currentItem!==next[i])return
  playQueue.splice(0,playQueue.length,...next);drawQueue()
 }
 const bar=document.createElement('div');bar.className='row';body.append(bar)
 bar.append(button('▶ Tocar playlist',()=>start(0)),button('+ Fila',()=>enqueue(tracks)),button('↓ ZIP',async()=>download(await make(tracks),'Verso-playlist.zip')),button('Excluir playlist',async()=>{
  if(confirm('Excluir apenas a playlist '+p.name+'?')){await listDb('delete',p.name);await showLists()}
 }))
 if(canSendPC)bar.append(button('Enviar ao PC',()=>sendPC(tracks)))
 tracks.forEach((s,i)=>row(body,s.name,[button('▶',()=>start(i)),...trackActions(s),button('Remover',async()=>{
  if(!confirm('Remover '+s.name+' desta playlist?'))return
  const left=tracks.filter((_,j)=>i!==j)
  if(left.length)await listDb('put',{name:p.name,items:left})
  else await listDb('delete',p.name)
  await showLists()
 })]))
}
const canSendPC=winHub&&/studio=(262|270|300)/.test(location.search)
async function sendPC(tracks){download(await make(tracks),'VersoParaPC-'+Date.now()+'.zip')}
$('toPC').hidden=!canSendPC
on('toPC',()=>sendPC(items))
on('allToList',()=>addList(items))
on('saveQueue',()=>addList(playQueue))
on('saveSong',()=>{
 if(streaming||!currentSong)throw Error('Abra um áudio local primeiro.')
 return addList([{...currentItem,audio:currentSong,name:info().title||base(currentSong.name),artist:info().artist,lrc:$('lrc').value,look:getLook()}])
})
let reading=null,returnHash='#inicio',followLine=true,readKey=null,lastLine=-2,marks=[],cells=[]
function readSong(s=null){
 if($('modal').open)$('modal').close()
 if(location.hash!=='#letra')returnHash=location.hash||'#inicio'
 reading=s&&(!streaming&&currentSong===s.audio&&s.lrc===$('lrc').value)?null:s
 readKey=null;followLine=true;location.hash='letra';syncReader()
}
function syncReader(){
 if(location.hash!=='#letra'||$('letra').hidden)return
 const live=!reading,online=live&&streaming,media=online?radio:audio,box=$('verses')
 const key=reading||(online?publicLines:currentSong||'empty')
 const text=reading?reading.lrc:online?'':$('lrc').value
 if(key!==readKey||box.raw!==text){
  readKey=key;box.raw=text;lastLine=-2;followLine=true
  marks=online?publicLines:parse(text||'')
  $('readName').textContent=reading?.name||(online?publicSong.title:currentSong?$('now').textContent:'Escolha uma faixa')
  const tools=$('readTools');tools.replaceChildren();box.replaceChildren();box.scrollTop=0
  if(reading){
   const s=reading
   tools.append(button('▶ Ouvir e acompanhar',()=>{playItem(s);if(currentItem===s)readSong()}),button('+ Playlist',()=>addList([s])))
  }
  if(!marks.length)box.textContent='Esta faixa ainda não tem letra sincronizada.'
  cells=marks.map(([at,l])=>{
   const line=button(l.replace(/^[!~#]/,'').replaceAll('|','\n'),()=>{
    if(reading){const s=reading;playItem(s);if(currentItem!==s)return;readSong()}
    followLine=true;lastLine=-2;media.currentTime=at+.01;syncReader();return media.play()
   })
   line.hidden=!l;line.title=clock(at);box.append(line);return line
  })
 }
 $('follow').hidden=!live||!marks.length||followLine
 const i=live?marks.findLastIndex(([at])=>at<=media.currentTime):-1
 if(i===lastLine)return
 cells[lastLine]?.removeAttribute('aria-current');lastLine=i
 const line=cells[i]
 if(line&&!line.hidden){
  line.setAttribute('aria-current','true')
  if(followLine)box.scrollTo({top:line.offsetTop-box.clientHeight*.38,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }else if(i===-1&&followLine)box.scrollTop=0
}
on('readNow',()=>readSong())
on('readBack',()=>location.hash=returnHash)
on('follow',()=>{followLine=true;lastLine=-2;syncReader()})
for(const ev of ['wheel','touchmove','keydown','pointerdown'])$('verses').addEventListener(ev,()=>{followLine=false;syncReader()},{passive:true})
function listRoute(){
 if(location.hash==='#playlists')showLists().catch(e=>$('listBody').textContent=e.message)
 if(location.hash==='#letra')syncReader()
 else{reading=null;readKey=null;cells=[];marks=[];$('verses').replaceChildren();$('readTools').replaceChildren()}
}
window.addEventListener('hashchange',listRoute);listRoute()
setInterval(syncReader,80)
