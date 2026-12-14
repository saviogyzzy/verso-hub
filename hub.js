'use strict'
const seeds=['Faroeste','Trono','O Que Eu Fiz no BoomBap','Slow Flows','Racks','Favorito','Filhote do Filhote'].map((title,i)=>({title,artist:i===6?'Carrossel':'Lino MC'}))
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,''),songKey=s=>norm(s.artist)+'|'+norm(s.title)
let remote=[],found=[],request=0,collection=[],genre='',limit=40
function filters(){
 let el=$('filters');el.replaceChildren()
 for(let g of ['',...new Set(collection.map(x=>x.genre))]){
  let b=button(g||'Tudo',()=>{genre=g;limit=40;found=[];$('networkMore').hidden=true;$('search').value='';location.hash='catalogo';filters();catalog()})
  if(genre===g)b.className='primary'
  el.append(b)
 }
}
fetch('brasil.json').then(r=>r.json()).then(rows=>{collection=rows;filters();catalog()}).catch(()=>notify('Use a busca online para encontrar mais músicas.'))

function catalog(){
 let h=$('songs'),q=norm($('search').value),all=new Map(),home=!['#catalogo','#comunidade'].includes(location.hash)
 let known=new Map(remote.map(s=>[songKey(s),s]))
 for(let s of [...found,...(genre?[]:remote),...collection,...(genre?[]:seeds)])if((!genre||s.genre===genre)&&!all.has(songKey(s)))all.set(songKey(s),s)
 h.replaceChildren();$('filters').hidden=home
 let rows=[...all.values()].filter(s=>!q||found.includes(s)||norm(s.artist+s.title).includes(q)||norm(s.title+s.artist).includes(q)||$('search').value.split(/\s+/).every(x=>norm(s.artist+' '+s.title).includes(norm(x))))
 $('more').hidden=!home&&rows.length<=limit
 $('more').textContent=home?'Explorar '+all.size+' músicas':'Mostrar mais • '+Math.min(limit,rows.length)+' de '+rows.length
 if(!q)$('hint').textContent=home?'Seleção brasileira • escolha uma música para adicionar ou abrir uma letra.':rows.length+' faixas • pesquise por título ou artista. Pressione Enter para buscar além da seleção.'
 rows.slice(0,home?6:limit).forEach((s,i)=>{
 let b=button('',()=>choose(s));b.className='song'
 let icon=document.createElement('i'),title=document.createElement('span'),artist=document.createElement('em'),action=document.createElement('b')
 icon.style.background=bg[i%4];icon.textContent=s.title[0];title.textContent=s.title;artist.textContent=s.artist;title.append(artist);action.textContent=known.has(songKey(s))?'Ver letra ↗':'Adicionar letra ＋'
 if(s.art&&/^https:\/\/[^/]+\.mzstatic\.com\//.test(s.art)){let img=new Image();img.loading='lazy';img.alt='';img.referrerPolicy='no-referrer';img.onerror=()=>{icon.textContent=s.title[0]};icon.replaceChildren(img);img.src=s.art}
 b.append(icon,title,action)
 let wrap=document.createElement('div');wrap.className='songRow';let sp=button('Spotify ↗',()=>findSpotify(s.artist+' '+s.title));sp.title='Buscar no Spotify';wrap.append(b,sp)
 if(s.url&&s.url.startsWith('https://music.apple.com/')){let link=document.createElement('a');link.href=s.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Apple Music ↗';wrap.append(link)}
 h.append(wrap)
 })
 if(!h.children.length)h.textContent='Tente buscar na Apple Music ou preencha título e artista em Letras com IA.'
}
function clearSong(){request++;$('songTitle').value=$('singer').value=$('matched').textContent=''}
function editInfo(s){clearSong();$('songTitle').value=s.name;$('singer').value=s.artist||'';applyLook(s.look&&presets[s.look.style]?s.look:presets[0])}
function info(){return {title:$('songTitle').value.trim(),artist:$('singer').value.trim()}}
async function choose(s){
 if(worker)throw Error('Aguarde a geração atual.')
 if($('lrc').value&&!confirm('Abrir outra música e substituir o que está no editor?'))return
 onFileSwitch(null);audio.pause();audio.removeAttribute('src');audio.load();currentSong=null;editing=-1;$('lrc').value='';$('songTitle').value=s.title;$('singer').value=s.artist;$('now').textContent=s.title;$('artist').textContent=s.artist;$('status').textContent='Selecione sua gravação para ouvir e sincronizar.';location.hash='criar';preview();await lookup()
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
$('search').oninput=()=>{found=[];$('networkMore').hidden=true;genre='';limit=40;filters();location.hash='catalogo';catalog();drawFeed();$('comunidade').hidden=false;$('hint').textContent='Pressione Enter para procurar no catálogo da Apple Music.'}
$('search').onkeydown=e=>{if(e.key==='Enter')$('net').click()}
let apiOffset=0,apiTerm=''
on('net',()=>onlineResults(false));on('networkMore',()=>onlineResults(true))
async function onlineResults(append){
 let q=$('search').value.trim();genre='';limit=40;filters();if(!q){$('search').focus();return notify('Digite uma música ou artista na busca.')}
 if(!append||apiTerm!==q){apiOffset=0;found=[];apiTerm=q}
 $('hint').textContent='Consultando a Apple Music…';$('net').disabled=$('networkMore').disabled=true
 try{
 let response=await fetch('https://itunes.apple.com/search?country=BR&entity=song&limit=100&offset='+apiOffset+'&term='+encodeURIComponent(q),{signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error()
 let j=await response.json();if(q!==$('search').value.trim())return
 let before=found.length,unique=new Map(found.map(s=>[songKey(s),s]))
 for(let x of j.results)if(x.trackName&&x.artistName){let s={title:x.trackName.slice(0,120),artist:x.artistName.slice(0,120),art:x.artworkUrl100,url:x.trackViewUrl};unique.set(songKey(s),s)}
 found=[...unique.values()];apiOffset+=j.results.length;limit=Math.max(40,found.length)
 $('networkMore').hidden=j.results.length<100||before===found.length
 $('hint').textContent=found.length?found.length+' resultados online • Apple Music. Para editar, use seu próprio áudio.':'Nenhum resultado da Apple Music. Tente a busca no Spotify.';location.hash='catalogo';catalog()
 }catch{$('hint').textContent='Busca externa indisponível. Tente novamente ou abra a pesquisa do Spotify.'}finally{$('net').disabled=$('networkMore').disabled=false}
}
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
