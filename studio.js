'use strict'
const clipStore=new WeakMap(),draftIds=new WeakMap()
let shelfMode='',linesKey='',clipGrid=[],activeFx=[],frameId
function clipData(){return clipStore.get(currentSong)||{}}
function clipFile(){
 const meta=clipData()
 return meta.effects||meta.looks||meta.times?new File([JSON.stringify(meta)],'letra.lrc.json',{type:'application/json'}):undefined
}
function restoreClips(s){
 if(!s.audio||!s.meta||s.meta.size>2097152||clipStore.has(s.audio))return
 s.meta.text().then(t=>{const m=JSON.parse(t);if(m&&typeof m==='object'&&!clipStore.has(s.audio)){clipStore.set(s.audio,m);if(s.audio===currentSong)preview()}}).catch(()=>notify('Efeitos do pack indisponíveis.'))
}
function rebuildClips(){
 let value=$('lrc').value
 if(value===linesKey)return
 linesKey=value;clipGrid=parse(value);activeFx=[];let count=0
 for(const [,v] of clipGrid)activeFx.push(v?count++:-1)
 const labels=clipGrid.filter(x=>x[1]).map(([t,v])=>clock(t)+'  '+v.slice(0,32))
 for(const id of ['clipFirst','clipLast'])$(id).replaceChildren(...labels.map((v,i)=>new Option(v,i)))
}
function paintClip(el,u,moving){
 if(el.id!=='caption')return
 const canvas=$('orlaStage')
 if(!canvas.hidden&&(!moving||!currentSong||!clipData().effects)){canvas.hidden=true;el.hidden=false}
 if(!moving)return
 if(!currentSong||!clipData().effects||el.id!=='caption')return
 rebuildClips()
 const index=clipGrid.findLastIndex(x=>x[0]<=audio.currentTime),fx=clipData().effects[activeFx[index]]
 if(['drive','ink','sunset','cash','siren'].includes(fx)){
  canvas.hidden=false;el.hidden=true
  const c=canvas.getContext('2d')
  c.clearRect(0,0,1280,720)
  orla(c,fx,el.textContent,u,audio.currentTime,index,true)
  return
 }
 if(!canvas.hidden){canvas.hidden=true;el.hidden=false}
 if(fx==="swing")el.style.translate=(Math.sin(u*2*Math.PI)*42)+'px '+(8*(1-Math.cos(u*4*Math.PI)))+'px'
 if(fx==='release'){el.style.translate='0 '+(-48*u*u)+'px';el.style.scale=1+.2*u}
 if(fx==='pulse')el.style.scale=1+.08*Math.sin(u*5*Math.PI)
 if(fx==='float')el.style.translate='0 '+(16*Math.cos(Math.PI*u))+'px'
 if(fx==='big')el.style.scale=1+.28*Math.exp(-u*8)
}
function advanceClip(){
 if(audio.paused)return
 if(location.hash==='#criar'&&clipData().effects)preview()
 frameId=requestAnimationFrame(advanceClip)
}
audio.addEventListener('play',()=>{cancelAnimationFrame(frameId);advanceClip()})
$('clipFirst').closest('details').addEventListener('toggle',rebuildClips)
$('clipFirst').onchange=()=>{$('clipLast').selectedIndex=$('clipFirst').selectedIndex}
on('clipSet',async()=>{
 rebuildClips()
 let a=$('clipFirst').selectedIndex,b=$('clipLast').selectedIndex
 if(!currentSong||a<0||b<a)throw Error('Abra uma faixa com letra LRC e escolha o intervalo.')
 const m=clipData(),effects=Array.isArray(m.effects)?m.effects.slice():[]
 for(let i=a;i<=b;i++)effects[i]=$('clipEffect').value
 clipStore.set(currentSong,{...m,effects})
 if(editing>=0&&items[editing]?.audio===currentSong)items[editing].meta=clipFile()
 audio.currentTime=clipGrid[activeFx.indexOf(a)][0]+.01
 preview();saveDraft();await audio.play()
})
function draftStore(action,value){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('verso-creation',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('projects',{keyPath:'id'})
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('projects',action==='getAll'?'readonly':'readwrite'),table=tx.objectStore('projects')
   const q=action==='getAll'?table.getAll():table[action](value)
   tx.oncomplete=()=>{db.close();resolve(q.result)}
   tx.onabort=()=>{db.close();reject(tx.error)}
  }
 })
}
async function saveDraft(){
 const file=currentSong
 if(!file){$('studioMsg').textContent='Escolha o áudio antes de salvar.';return}
 if(!draftIds.has(file))draftIds.set(file,crypto.randomUUID())
 const p={id:draftIds.get(file),time:Date.now(),name:info().title||base(file.name),artist:info().artist,audio:file,lrc:$('lrc').value,look:getLook(),meta:clipFile()}
 try{
  await draftStore('put',p)
  $('studioMsg').textContent='Salvo neste navegador • '+p.name
  if(shelfMode==='lyrics')await showDrafts()
 }catch{$('studioMsg').textContent='Não foi possível salvar neste navegador. Exporte um pack ZIP.'}
}
function shelf(mode){
 shelfMode=mode
 const h=$('studioShelf');h.hidden=!mode;h.replaceChildren()
 return h
}
async function showDrafts(){
 const h=shelf('lyrics'),tracks=await draftStore('getAll')
 if(shelfMode!=='lyrics')return
 h.replaceChildren()
 if(!tracks.length)h.textContent='Os projetos serão salvos aqui quando você importar o áudio.'
 for(const s of tracks.sort((a,b)=>b.time-a.time)){
  row(h,s.name+' • '+(s.lrc?'Com letra':'Áudio salvo'),[button('Abrir',()=>{
   if(worker)throw Error('Aguarde a geração ou cancele a tarefa.')
   if(currentSong&&$('lrc').value&&!confirm('Substituir a letra aberta?'))return
   currentSong=s.audio;draftIds.set(currentSong,s.id);editing=-1;setAudio(currentSong,'Minhas letras');$('lrc').value=s.lrc;editInfo(s);preview();shelf('');$('status').textContent=s.name
  }),...trackActions(s),button('Excluir',async()=>{if(confirm('Excluir este projeto do navegador?')){await draftStore('delete',s.id);await showDrafts()}})])
 }
}
function refreshStyles(){
 if(shelfMode!=='styles')return
 const h=shelf('styles'),saved=JSON.parse(localStorage.versoLooks||'[]')
 if(!saved.length)h.textContent='Salve ou importe um estilo para vê-lo aqui.'
 for(const v of saved)row(h,v.name,[button('Aplicar',()=>{applyLook(v);preview()}),button('Exportar',()=>download(new Blob([JSON.stringify(v)]),'Verso.esverso'))])
}
on('studioLyrics',()=>shelfMode==='lyrics'?shelf(''):showDrafts())
on('studioStyles',()=>{shelf(shelfMode==='styles'?'':'styles');refreshStyles()})
on('studioSave',saveDraft)
let pendingSave
$('lrc').addEventListener('input',()=>{const f=currentSong;clearTimeout(pendingSave);pendingSave=setTimeout(()=>{if(f&&currentSong===f)saveDraft()},500)})

on('tourOrla',()=>{
 const demo=document.createElement('canvas');demo.width=1280;demo.height=720;demo.style.width='100%'
 const ctx=demo.getContext('2d'),start=performance.now()
 const scenes=[['drive','Pé na estrada'],['ink','Tinta fresca'],['sunset','Fim de tarde'],['cash','Chuva de notas'],['siren','Alta velocidade']]
 dialog('Orla Neon','Escolha uma dessas cenas em Animar trecho.',[demo,button('Escolher trecho',()=>{$('modal').close();const d=$('clipFirst').closest('details');d.open=true;d.scrollIntoView({block:'center'})})])
 function loop(now){
  if(!$('modal').open||!demo.isConnected)return
  const t=(now-start)/2100,i=Math.floor(t)%scenes.length
  orla(ctx,...scenes[i],t%1,t*2,i,true)
  requestAnimationFrame(loop)
 }
 requestAnimationFrame(loop)
})
