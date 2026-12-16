'use strict'
const playQueue=[]
let currentItem=null,loopMode=0
function onFileSwitch(f){if(!currentItem||currentItem.audio!==f){currentItem=null;drawQueue()}}
function drawQueue(){
 let h=$('qList');h.replaceChildren();$('queueLink').title='Fila • '+playQueue.length
 if(!playQueue.length){h.textContent='Sua fila está vazia. Adicione áudios ou um pack.';return}
 playQueue.forEach((s,i)=>{
 let btns=[button(currentItem===s&&!audio.paused?'Pausar':'▶',()=>currentItem===s?(audio.paused?audio.play():audio.pause()):playItem(s))]
 btns.push(...trackActions(s))
 function move(d){[playQueue[i],playQueue[i+d]]=[playQueue[i+d],playQueue[i]];drawQueue()}
 if(i>0)btns.push(button('↑',()=>move(-1)))
 if(i<playQueue.length-1)btns.push(button('↓',()=>move(1)))
 btns.push(button('×',()=>{playQueue.splice(i,1);if(currentItem===s){audio.pause();currentItem=null}drawQueue()}))
 row(h,(s===currentItem?'Agora • ':String(i+1).padStart(2,'0')+'   ')+s.name,btns)
 if(s===currentItem)h.lastElementChild.classList.add('playing')
 })
}
function enqueue(tracks){
 if(!tracks.length)throw Error('Escolha pelo menos uma faixa.')
 if(playQueue.length+tracks.length>100)throw Error('A fila comporta 100 músicas.')
 playQueue.push(...tracks.map(s=>({...s})));drawQueue();notify(tracks.length+' adicionada(s) à fila.')
}
function playItem(s,auto=false){
 if(!s)return
 if(worker){notify('Aguarde a transcrição antes de trocar.');return}
 if($('lrc').value&&$('lrc').value!==currentItem?.lrc){
  if(auto){notify('Avanço pausado para preservar a letra em edição.');return}
  if(!confirm('Substituir a letra aberta pela faixa da fila?'))return
 }
 currentItem=s;editing=-1;currentSong=s.audio;$('lrc').value=s.lrc||'';setAudio(s.audio,s.artist||'Fila do Verso');editInfo(s);$('now').textContent=s.name;if(coverURL(s.art)){let im=new Image();im.alt='';im.referrerPolicy='no-referrer';im.src=s.art;$('thumb').replaceChildren(im)}preview();drawQueue()
 audio.play().catch(()=>notify('Não consegui tocar essa faixa. Confira o formato do áudio.'))
}
function stepQueue(d,auto=false){
 if(!playQueue.length){if(!auto)demo(selected+d);return}
 let i=playQueue.indexOf(currentItem)
 if(auto&&loopMode===1){audio.currentTime=0;audio.play().catch(()=>notify('Toque em reproduzir.'));return}
 if(auto&&i===playQueue.length-1&&loopMode!==2)return
 playItem(playQueue[i<0?(d>0?0:playQueue.length-1):(i+d+playQueue.length)%playQueue.length],auto)
}
for(let id of ['qPick','quickAudio'])input(id,files=>{let n=playQueue.length;enqueue(files.map(audio=>({name:base(audio.name),audio,lrc:''})));if(id==='quickAudio'||outputTrack().paused){location.hash='fila';playItem(playQueue[n])}})
on('qPack',()=>enqueue(items))
on('qCurrent',()=>{if(!currentSong)throw Error('Abra um áudio primeiro.');enqueue([{audio:currentSong,name:info().title||base(currentSong.name),artist:info().artist,lrc:$('lrc').value,look:getLook()}])})
on('qLoop',()=>{loopMode=(loopMode+1)%3;if(loopMode===2)$('qAuto').checked=true;syncLoop();$('qLoop').textContent=['Repetição desligada','Repetir música','Repetir fila'][loopMode]})
on('qShuffle',()=>{let start=playQueue.indexOf(currentItem)+1;for(let i=playQueue.length-1;i>start;i--){let j=start+Math.floor(Math.random()*(i-start+1));[playQueue[j],playQueue[i]]=[playQueue[i],playQueue[j]]}drawQueue()})
on('qClean',()=>{if(!confirm('Esvaziar a fila desta sessão?'))return;playQueue.length=0;currentItem=null;drawQueue()})
on('prev',()=>stepQueue(-1));on('next',()=>stepQueue(1))
let playerAction=$('play').onclick
on('play',()=>{if(playQueue.length&&!currentItem&&(!audio.src||location.hash==='#fila'))return playItem(playQueue[0]);return playerAction()})
audio.addEventListener('ended',()=>{if(currentItem&&$('qAuto').checked)stepQueue(1,true)})
audio.addEventListener('play',drawQueue);audio.addEventListener('pause',drawQueue);drawQueue()
on('cast',()=>{location.hash='amigos';if(!party)startRoom(true)})
const md=navigator.mediaDevices
async function outputs(){
 let h=$('outputs'),msg=$('deviceInfo')
 if(!audio.setSinkId||!md?.enumerateDevices){h.disabled=$('devicePick').disabled=true;msg.textContent='Escolha a saída de áudio nas configurações do dispositivo.';return}
 let devices=(await md.enumerateDevices()).filter(d=>d.kind==='audiooutput'&&d.deviceId&&d.deviceId!=='default')
 h.replaceChildren(new Option('Saída padrão do sistema',''),...devices.map((d,i)=>new Option(d.label||'Dispositivo '+(i+1),d.deviceId)))
 h.value=audio.sinkId||'';$('devicePick').textContent=md.selectAudioOutput?'Conectar saída':'Atualizar saídas'
 msg.textContent=devices.length?'Selecione uma saída para ouvir o player do Hub.':'Se a saída não aparecer, conecte o fone ou a caixa nas configurações do sistema.'
}
async function setDevice(id){
 try{
 if(mediaSource&&ctx){if(!ctx.setSinkId)throw Error();await ctx.setSinkId(id)}
 await audio.setSinkId(id);await radio.setSinkId(id)
 $('deviceInfo').textContent='Saída do player atualizada.'
 }catch{$('deviceInfo').textContent='Não foi possível mudar a saída. Use as configurações de som do sistema.';$('outputs').value=audio.sinkId||''}
}
$('outputs').onchange=()=>setDevice($('outputs').value)
on('devicePick',async()=>{if(!md.selectAudioOutput)return outputs();let d=await md.selectAudioOutput();await outputs();$('outputs').value=d.deviceId;await setDevice(d.deviceId)})
function checkOutput(){if(location.hash==='#dispositivos')outputs().catch(()=>{$('deviceInfo').textContent='Use a saída de som do sistema.'})}
addEventListener('hashchange',checkOutput);md?.addEventListener?.('devicechange',checkOutput);checkOutput()
let avatarData=null,profileVersion=0,loadedUser=null
function paintAvatar(data){
 avatarData=data
 let area=$('avatar'),login=$('login')
 area.textContent='♪';login.querySelector('img')?.remove()
 if(data&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(data)){
 let im=new Image();im.alt='';im.src=data;area.replaceChildren(im);login.prepend(im.cloneNode())
 }
}
async function loadProfile(s){
 let id=s?.user?.id,version=++profileVersion
 if(!id||id!==session?.user?.id){$('profileBox').hidden=true;loadedUser=null;paintAvatar(null);return}
 $('profileBox').hidden=false;$('profileSave').disabled=true;$('profileMsg').textContent='Carregando perfil…'
 let r=await db.from('verso_profiles').select('display_name,avatar').eq('owner',id).maybeSingle()
 if(version!==profileVersion||session?.user?.id!==id)return
 let username=s.user.user_metadata?.username
 let name=r.data?.display_name||(typeof username==='string'?username.slice(0,28):'Minha conta')
 $('profileTitle').textContent=$('profileName').value=$('login').textContent=name
 paintAvatar(r.data?.avatar||null)
 loadedUser=r.error?null:id;$('profileSave').disabled=!!r.error
 $('profileMsg').textContent=r.error?'Não foi possível abrir o perfil. Confira a conexão.':'Sua foto e seu nome ficam visíveis apenas para você nesta conta.'
}
input('photoFile',async([file])=>{
 if(!/^(image\/jpeg|image\/webp|image\/png)$/.test(file.type)||file.size>10*1024*1024)throw Error('Escolha JPG, PNG ou WebP de até 10 MB.')
 let v=profileVersion,b=await createImageBitmap(file),c=document.createElement('canvas');c.width=c.height=200
 let side=Math.min(b.width,b.height);c.getContext('2d').drawImage(b,(b.width-side)/2,(b.height-side)/2,side,side,0,0,200,200);b.close()
 if(v!==profileVersion)return
 let data=c.toDataURL('image/jpeg',.84);if(data.length>65536)data=c.toDataURL('image/jpeg',.6)
 if(data.length>65536)throw Error('Escolha uma imagem menor.')
 paintAvatar(data);$('profileMsg').textContent='Confira o corte e salve o perfil.'
})
on('removePhoto',()=>{paintAvatar(null);$('profileMsg').textContent='Salve para confirmar a remoção.'})
on('profileSave',async()=>{
 let id=session?.user?.id,name=$('profileName').value.trim()
 if(!id||id!==loadedUser||!name)throw Error('Entre e preencha o nome.')
 $('profileSave').disabled=true
 try{
 let r=await db.from('verso_profiles').upsert({owner:id,display_name:name,avatar:avatarData},{onConflict:'owner'})
 if(r.error)throw Error('Não foi possível salvar. Confira sua sessão e o segundo fator.')
 if(id===session?.user?.id){$('profileTitle').textContent=$('login').textContent=name;paintAvatar(avatarData);$('profileMsg').textContent='Perfil salvo na conta.'}
 }finally{$('profileSave').disabled=false}
})
if(session)loadProfile(session)
const glyphs={
 inicio:'M3 10L12 3L21 10V21H15V14H9V21H3Z',
 catalogo:'M9 17V5L21 3V15M9 9L21 7M9 17A3.5 3 0 1 1 2 17A3.5 3 0 1 1 9 17M21 15A3.5 3 0 1 1 14 15A3.5 3 0 1 1 21 15',
 fila:'M3 5H21M3 11H14M3 17H11M16 13L22 17L16 21Z',
 dispositivos:'M11 17H3V4H21V7M7 21H11M15 10H22V22H15Z M18 19H19',

 amigos:'M15 20V18Q15 14 9 14Q3 14 3 18V20M12 7A3 3 0 1 1 6 7A3 3 0 1 1 12 7M16 4Q21 7 16 10M18 14Q22 15 22 20',
 comunidade:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M3 12H21M12 3C7 8 7 16 12 21C17 16 17 8 12 3',
 criar:'M10 3L12.3 10L19 12L12.3 14L10 21L7.7 14L1 12L7.7 10ZM19 2V8M16 5H22',
 packs:'M3 5H17V21H3ZM7 2H21V18M13 13A3 3 0 1 1 7 13A3 3 0 1 1 13 13',
 ajustes:'M3 6H7M11 6H21M3 17H13M17 17H21M11 6A2 2 0 1 1 7 6A2 2 0 1 1 11 6M17 17A2 2 0 1 1 13 17A2 2 0 1 1 17 17'
}
for(let [key,path] of Object.entries(glyphs)){
 for(let host of document.querySelectorAll('nav a[href="#'+key+'"] b,footer [data-to="'+key+'"]')){
 host.innerHTML='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'
 }
}

function outputTrack(){return streaming?radio:audio}
function clock(n){return Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n)%60).padStart(2,'0'):'0:00'}
function playbackTick(){
 let a=outputTrack(),p=a.duration?100*a.currentTime/a.duration:0
 $('position').value=p*10;$('position').style.setProperty('--pos',p+'%')
 $('time').textContent=clock(a.currentTime);$('total').textContent=clock(a.duration|| (streaming?publicSong.duration:0))
 $('play').textContent=a.paused?'▶':'Ⅱ';$('queuePlay').textContent=a.paused?'▶ Tocar':'Ⅱ Pausar';$('play').title=a.paused?'Tocar':'Pausar'
}
function repaint(){
 let t=$('thumb');t.textContent='♫'
 if(streaming){
  $('now').textContent=publicSong.title;$('artist').textContent=publicSong.artist
  if(coverURL(publicSong.art)){let im=new Image();im.alt='';im.referrerPolicy='no-referrer';im.onerror=()=>{if(im.isConnected)t.textContent='♫'};im.src=publicSong.art;t.replaceChildren(im)}
 }
 $('mp3').hidden=!(streaming?publicSong.dl:currentSong&&/\.mp3$/i.test(currentSong.name))
 playbackTick()
}
function drawStation(){
 let h=$('station');h.replaceChildren();h.hidden=!streaming
 if(!streaming)return
 let title=document.createElement('h3');title.textContent='Fila online';h.append(title)
 station.forEach((s,i)=>{
  let live=s.aud===publicSong.aud
  row(h,(live?'Agora • ':i+1+'  ')+s.title+' — '+s.artist,[button(live&&!radio.paused?'Pausar':'▶',()=>live?$('play').click():openPublic(s,null,true))])
  if(live)h.lastElementChild.classList.add('playing')
 })
}
function jump(d,automatic=false){
 if(!streaming)return playQueue.length?stepQueue(d):notify('Adicione mais músicas à fila.')
 let i=station.findIndex(s=>s.aud===publicSong.aud)
 if(automatic&&loopMode===1){radio.currentTime=0;radio.play().catch(()=>notify('Aperte Play.'));return}
 if(automatic&&i===station.length-1&&loopMode!==2)return
 return openPublic(station[(i+d+station.length)%station.length],null,true)
}
on('prev',()=>jump(-1));on('next',()=>jump(1))
on('play',()=>{
 if(!streaming&&playQueue.length&&!currentItem&&(!audio.src||location.hash==='#fila'))return playItem(playQueue[0])
 let a=outputTrack()
 if(!a.src)return openPublic(directSongs[0],directSongs)
 return a.paused?a.play():a.pause()
})
on('thumb',()=>location.hash=streaming?'ouvir':'fila')
radio.onended=()=>{if(streaming&&$('qAuto').checked)jump(1,true)}
radio.onerror=()=>{if(streaming){$('availability').textContent='Áudio indisponível. Tente novamente.';notify('A faixa não carregou. Tente outra música.')}}
for(let a of [radio,audio])for(let event of ['play','pause','loadedmetadata','timeupdate','durationchange','ended','emptied']){
 a.addEventListener(event,()=>{if(outputTrack()===a){playbackTick();if(event==='play'||event==='pause')drawStation()}})
}
$('position').oninput=()=>{let a=outputTrack();if(Number.isFinite(a.duration))a.currentTime=a.duration*$('position').value/1000;playbackTick()}
function volume(){
 let v=Number($('vol').value)
 radio.volume=audio.volume=v/100;$('vol').style.setProperty('--pos',v+'%');$('mute').textContent=v?'◖))':'×'
 localStorage.setItem('versoVol',v)
}
$('vol').value=localStorage.getItem('versoVol')??85;$('vol').oninput=volume;volume()
let beforeMute=85
on('mute',()=>{let v=$('vol');if(+v.value){beforeMute=v.value;v.value=0}else v.value=beforeMute;volume()})
let saving=false
async function saveMP3(s){
 if(!s){if(currentSong&&/\.mp3$/i.test(currentSong.name))download(currentSong,currentSong.name);return}
 if(!official(s)||!s.dl||saving)return
 saving=true;notify('Preparando o MP3…')
 try{
  const r=await fetch('https://api.audius.co/v1/tracks/'+s.aud+'/download?app_name=VersoHub',{signal:AbortSignal.timeout(100000)})
  if(!r.ok||+r.headers.get('content-length')>150*1024*1024)throw Error()
  const file=await r.blob(),b=new Uint8Array(await file.slice(0,4).arrayBuffer())
  if(!(b[0]===73&&b[1]===68&&b[2]===51||b[0]===255&&(b[1]&230)===226))throw Error()
  download(file,(s.artist+' - '+s.title).replace(/[\\/:*?"<>|]/g,'_').slice(0,145)+'.mp3')
  notify('MP3 enviado para os downloads.')
 }catch{notify('O arquivo original não está disponível em MP3.')}finally{saving=false}
}
on('mp3',()=>saveMP3(streaming?publicSong:null))
const localShuffle=$('qShuffle').onclick,localClear=$('qClean').onclick
on('qShuffle',()=>{
 if(!streaming)return localShuffle()
 let start=station.findIndex(s=>s.aud===publicSong.aud)+1
 for(let i=station.length-1;i>start;i--){let j=start+Math.floor(Math.random()*(i-start+1));[station[i],station[j]]=[station[j],station[i]]}
 drawStation()
})
on('qClean',()=>{if(!streaming)return localClear();station=[publicSong];drawStation()})
repaint()
