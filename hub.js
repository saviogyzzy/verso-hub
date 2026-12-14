'use strict'
const seeds=['Faroeste','Trono','O Que Eu Fiz no BoomBap','Slow Flows','Racks','Favorito','Filhote do Filhote'].map((title,i)=>({title,artist:i===6?'Carrossel':'Lino MC'}))
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,''),songKey=s=>norm(s.artist)+'|'+norm(s.title)
let remote=[],found=[],request=0
function catalog(){
 let h=$('songs'),q=norm($('search').value),all=new Map(),home=!['#catalogo','#comunidade'].includes(location.hash)
 for(let s of [...remote,...seeds,...found])if(!all.has(songKey(s)))all.set(songKey(s),s)
 h.replaceChildren();$('more').hidden=!home
 let rows=[...all.values()].filter(s=>!q||found.includes(s)||norm(s.artist+s.title).includes(q)||norm(s.title+s.artist).includes(q))
 rows.slice(0,home?5:100).forEach((s,i)=>{
 let b=button('',()=>choose(s));b.className='song'
 let icon=document.createElement('i'),title=document.createElement('span'),artist=document.createElement('em'),action=document.createElement('b')
 icon.style.background=bg[i%4];icon.textContent=s.title[0];title.textContent=s.title;artist.textContent=s.artist;title.append(artist);action.textContent=s.song_key?'Ver letra ↗':'Adicionar letra ＋'
 b.append(icon,title,action);h.append(b)
 })
 if(!h.children.length)h.textContent='Tente buscar na Apple Music ou preencha título e artista em Letras com IA.'
}
function clearSong(){request++;$('songTitle').value=$('singer').value=$('matched').textContent=''}
function editInfo(s){clearSong();$('songTitle').value=s.name;$('singer').value=s.artist||'';applyLook(s.look&&presets[s.look.style]?s.look:presets[0])}
function info(){return {title:$('songTitle').value.trim(),artist:$('singer').value.trim()}}
async function choose(s){
 if(worker)throw Error('Aguarde a geração atual.')
 if($('lrc').value&&!confirm('Abrir outra música e substituir o que está no editor?'))return
 audio.pause();audio.removeAttribute('src');audio.load();currentSong=null;editing=-1;$('lrc').value='';$('songTitle').value=s.title;$('singer').value=s.artist;$('now').textContent=s.title;$('artist').textContent=s.artist;$('status').textContent='Selecione sua gravação para ouvir e sincronizar.';location.hash='criar';preview();await lookup()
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
on('lookup',lookup);on('more',()=>location.hash='catalogo')
$('search').oninput=()=>{found=[];location.hash='catalogo';catalog();drawFeed();$('comunidade').hidden=false;$('hint').textContent='Pressione Enter para procurar no catálogo da Apple Music.'}
$('search').onkeydown=e=>{if(e.key==='Enter')$('net').click()}
on('net',async()=>{
 let q=$('search').value.trim();if(!q){$('search').focus();return notify('Digite uma música ou artista na busca.')}
 $('hint').textContent='Consultando a Apple Music…';$('net').disabled=true
 try{
 let response=await fetch('https://itunes.apple.com/search?country=BR&entity=song&limit=35&term='+encodeURIComponent(q),{signal:AbortSignal.timeout(12000)})
 if(!response.ok)throw Error()
 let j=await response.json();if(q!==$('search').value.trim())return
 found=j.results.filter(s=>s.trackName&&s.artistName).map(s=>({title:s.trackName.slice(0,120),artist:s.artistName.slice(0,120)}))
 $('hint').textContent=found.length?'Resultados da Apple Music • use seu próprio áudio.':'Nenhum resultado da Apple Music.';location.hash='catalogo';catalog()
 }catch{$('hint').textContent='Busca externa indisponível. Tente novamente ou digite título e artista no editor.'}finally{$('net').disabled=false}
})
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
 if(!db)return dialog('Contas em preparação','A confirmação por e-mail ainda precisa ser ativada. Você pode criar um estilo, salvar packs e ouvir com amigos sem conta.')
 let field=(type,placeholder,autocomplete)=>Object.assign(document.createElement('input'),{type,placeholder,autocomplete,required:true})
 let name=field('text','Nome de usuário','username'),email=field('email','Seu e-mail','email'),password=field('password','Senha • mínimo de 8 caracteres','current-password'),code=field('text','Código do e-mail','one-time-code'),out=document.createElement('output')
 function action(label,fn){let b=button(label,async()=>{b.disabled=true;out.textContent='Aguarde…';try{let r=await fn();if(r?.error)throw r.error;out.textContent='';if(r?.data?.session)$('modal').close()}catch(e){out.textContent=e.message}finally{b.disabled=false}});return b}
 function verify(){dialog('Confira seu e-mail','Digite o código enviado ao endereço informado.',[email,code,action('Confirmar',()=>db.auth.verifyOtp({email:email.value.trim(),token:code.value.trim(),type:'email'})),action('Reenviar código',async()=>{let r=await db.auth.resend({type:'signup',email:email.value.trim()});if(!r.error)$('message').textContent='Reenvio solicitado.';return r}),out])}
 function view(create){
 password.autocomplete=create?'new-password':'current-password'
 dialog(create?'Criar conta':'Entrar no Verso',create?'Use de 3 a 28 letras, números ou _ no nome de usuário.':'Use seu e-mail e senha.',[...(create?[name]:[]),email,password,action(create?'Enviar código':'Entrar',async()=>{
 if(!email.checkValidity()||password.value.length<8)throw Error('Verifique o e-mail e a senha.')
 let creds={email:email.value.trim(),password:password.value}
 if(!create)return db.auth.signInWithPassword(creds)
 let username=name.value.trim();if(!/^[a-zA-Z0-9_]{3,28}$/.test(username))throw Error('Confira o nome de usuário.')
 let r=await db.auth.signUp({...creds,options:{data:{username}}});if(!r.error&&!r.data.session){password.value='';verify()}return r
 }),button(create?'Já tenho conta':'Criar conta',()=>view(!create)),button('Já tenho um código',verify),...(cfg.google?[button('Google',()=>{$('modal').close();login()})]:[]),out])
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
 ctx??=new AudioContext();ctx.resume()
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
