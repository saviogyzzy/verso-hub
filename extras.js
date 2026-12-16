'use strict'
function syncLoop(){
 const b=$('barLoop');b.textContent=['↻','↻¹','↻'][loopMode]
 b.title=['Repetição desligada','Repetir música','Repetir fila'][loopMode]
 b.setAttribute('aria-label',b.title);b.classList.toggle('enabled',!!loopMode)
 $('qLoop').textContent=b.title
}
for(const [a,b] of [['barLoop','qLoop'],['queuePrev','prev'],['queuePlay','play'],['queueNext','next']])on(a,()=>$(b).click())
syncLoop()
function saveAlias(n){
 const value=n.trim().slice(0,28)
 if(!value)throw Error('Informe seu apelido.')
 localStorage.versoNickname=value;$('alias').value=value
 if(!session)$('login').textContent=value
 notify('Perfil salvo neste dispositivo.')
}
function localProfileDialog(){
 let input=Object.assign(document.createElement('input'),{maxLength:28,value:localStorage.versoNickname||'',placeholder:'Seu apelido'})
 dialog('Perfil sem e-mail','Seu apelido fica neste dispositivo. Para publicar, entre em uma conta online.',[input,button('Criar perfil',()=>{saveAlias(input.value);$('modal').close();location.hash='criar'})])
 input.focus()
}
$('alias').value=localStorage.versoNickname||''
on('localSave',()=>saveAlias($('alias').value))
on('localLeave',()=>{localStorage.removeItem('versoNickname');$('alias').value='';if(!session)$('login').textContent='Entrar';notify('Apelido removido. Seus packs foram mantidos.')})
on('onlineAccount',()=>session?notify('Sua conta já está conectada.'):account())
let fxTest=0
function animateCaption(){
 if(!$('criar').hidden&&(!audio.paused||fxTest)){
  if(fxTest&&performance.now()<fxTest){
   const p=1-(fxTest-performance.now())/2200,el=$('caption')
   el.getAnimations().forEach(a=>a.cancel());el.style.color=$('mFrom').value
   motionFrame(el,$('mShout').checked?'AH':'No ritmo da noite',p,false)
  }else{if(fxTest){fxTest=0;signature=''}preview()}
 }
 if(fxTest&&$('criar').hidden)fxTest=0
 if(fxTest||!audio.paused&&!$('criar').hidden)fxFrame=requestAnimationFrame(animateCaption)
 else fxFrame=0
}
let fxFrame=0
function runFx(){if(!fxFrame)fxFrame=requestAnimationFrame(animateCaption)}
audio.addEventListener('play',runFx);addEventListener('hashchange',runFx)
on('mDemo',()=>{fxTest=performance.now()+2200;runFx()})
$('express').oninput=()=>{signature='';preview()}
let lastSend=0
const fromGuest=new WeakMap()
function cleanChat(d){
 if(!d||d.type!=='chat'||typeof d.body!=='string'||typeof d.author!=='string')return
 const body=d.body.slice(0,240).trim()
 if(!body)return
 return {type:'chat',author:d.author.slice(0,28).replace(/[\r\n]/g,' ')||'Visitante',body,fx:d.fx===true,start:validColor(d.start,'#54e494'),end:validColor(d.end,'#81caff')}
}
function chatShow(d,demo=false){
 const row=document.createElement('div'),name=document.createElement('small'),value=document.createElement('span')
 name.textContent=d.author;value.textContent=d.body;row.append(name,value)
 let h=$('messages');h.append(row);if(h.childElementCount>60)h.firstChild.remove()
 h.scrollTop=h.scrollHeight
 if(d.fx&&(demo||$('chatFx').checked)&&!$('reduce').checked&&cryLine(d.body,0)){
  let begin=performance.now()
  function frame(now){
   if(!value.isConnected)return
   const p=Math.max(0,Math.min(1,(now-begin)/1600))
   value.textContent=cryLine(d.body,p);value.style.color=hueStep(d.start,d.end,p);value.style.fontSize=(16+9*p)+'px'
   if(p<1)requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
}
function relayChat(msg){for(const c of guests)if(c.open)c.send(msg)}
function receiveChat(c,data,fan){
 const d=cleanChat(data);if(!d)return
 if(fan){
  let now=Date.now();if(now-(fromGuest.get(c)||0)<600)return
  fromGuest.set(c,now);relayChat(d)
 }
 chatShow(d)
}
function chatMessage(body){
 return cleanChat({type:'chat',author:session?.user?.user_metadata?.username||localStorage.versoNickname||'Visitante',body,fx:$('chatFx').checked,start:$('chatA').value,end:$('chatB').value})
}
on('chatDemo',()=>chatShow({...chatMessage('AH'),author:'Teste local',fx:true},true))
$('messageForm').onsubmit=e=>{
 e.preventDefault()
 const msg=chatMessage($('chatText').value);if(!msg)return
 if(!party?.open||(!hosting&&!chatPeer?.open))return notify('Crie uma sala ou entre com um convite.')
 if(Date.now()-lastSend<700)return notify('Espere um instante.')
 lastSend=Date.now()
 if(hosting){relayChat(msg);chatShow(msg)}else chatPeer.send(msg)
 $('chatText').value=''
}
for(let id of ['chatFx','chatA','chatB']){
 let el=$(id),attr=el.type==='checkbox'?'checked':'value'
 if(localStorage[id])el[attr]=attr==='checked'?localStorage[id]==='true':localStorage[id]
 el.addEventListener('change',()=>localStorage[id]=String(el[attr]))
}
