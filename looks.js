'use strict'
function exprValues(){return {sad:$('mSad').checked,shout:$('mShout').checked,orbit:$('mOrbit').checked,from:$('mFrom').value,to:$('mTo').value,icons:$('mIcons').value}}
function applyExpr(v){
 for(let k of ['sad','shout','orbit'])$('m'+k[0].toUpperCase()+k.slice(1)).checked=!!v[k]
 $('mFrom').value=validColor(v.from,'#9beaff');$('mTo').value=validColor(v.to,'#7765ff');$('mIcons').value=String(v.icons||'❄ 🧊 ✨').slice(0,60)
}
function cryLine(line,u){
 if(!/^[aáeéiíoóuú](?:[aáeéiíoóuú]{2,}h*|[aáeéiíoóuú]*h+)[!.…]*$/i.test(line.trim()))return null
 let v=line.trim()[0]
 return v.repeat(1+Math.floor(Math.min(1,u*1.25)*13))+(v===v.toUpperCase()?'H':'h').repeat(1+Math.floor(4*u))
}
function hueStep(a,b,u){return 'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u)).join(',')+')'}
function motionFrame(el,str,p,hit){
 let x=exprValues(),u=Math.min(1,Math.max(0,p||0)),moving=!$('reduce').checked
 let cry=moving&&x.shout&&cryLine(str,u),msg=cry||str
 if(el.textContent!==msg)el.textContent=msg
 let punch=hit||/engoli|maldito treco/i.test(str),calm=moving&&x.sad&&!cry&&!punch
 el.style.scale=cry?(.68+.4*u):calm?.96+.04*u:moving&&punch?1+.18*Math.exp(-12*u):1
 el.style.translate=calm?'0 '+(u*18-8)+'px':'0px'
 el.style.filter=calm?'opacity('+Math.min(1,.16+u*4,.16+(1-u)*4)+')':''
 if(cry)el.style.color=hueStep(x.from,x.to,u)
 if(moving&&typeof paintClip==='function')paintClip(el,u)
 let stage=el.parentElement,icons=moving&&x.orbit?x.icons.trim().split(/\s+/).filter(Boolean).slice(0,5):[],key=JSON.stringify(icons)
 if(stage.dataset.orbits!==key){
  stage.dataset.orbits=key;stage.querySelectorAll('.orbiter').forEach(e=>e.remove())
  icons.forEach((item,i)=>{let e=document.createElement('span');e.className='orbiter';e.setAttribute('aria-hidden','true');e.textContent=item.slice(0,12);stage.append(e)})
 }
 stage.querySelectorAll('.orbiter').forEach((item,i)=>{
  let a=2*Math.PI*(i/icons.length+u*.65)
  item.style.left=(50+42*Math.cos(a))+'%';item.style.top=(50+37*Math.sin(a))+'%'
 })
}

'use strict'
const fonts=['Do estilo','Impact','Georgia','Arial Black','Segoe Script','Bahnschrift','Times New Roman','Consolas','Segoe Print','Verdana','Comic Sans MS','Calibri','Trebuchet MS','Tahoma','Courier New','Segoe UI Black','Arial Narrow','Palatino Linotype','Book Antiqua','Lucida Handwriting','Franklin Gothic Heavy','Gabriola','Cambria','Corbel']
const presets=['Edit Carrossel','Trap/Rap Echo','Romântica','Pop Clash','Rock Indigo','Minimal','Rock VHS','Eletrônica Pulse','Karaokê Lime','Neon RGB','Recortes Zine','Caligrafia Gold','Vinil Session','Flash Dueto'].map((name,i)=>({version:1,name,style:i,font:0,accentFont:0,scale:1,hexColor:'#ffffff',endColor:'#'+['ffb7cd','ff733c','ffa2d2','36f58d','9481ff','bcccdc','ef3434','28eaff','cdff45','ff44bb','ffda35','ffb831','edb696','45c6ff'][i],switchAt:.5,entrance:i%5+1,italic:[0,2,11].includes(i),bold:i!==5,echo:i===1,plates:i===10,rotation:i===10?-5:0,alpha:1,shadow:true,fade:.07}))
let looks=[...presets,...JSON.parse(localStorage.versoLooks||'[]')],active,signature='',lastDraw
fonts.forEach((n,i)=>$('font').add(new Option(n,i)))
function listLooks(){ $('look').replaceChildren(...looks.map((x,i)=>new Option(x.name,i))) }
function num(v,a,b,d){return Number.isFinite(v)?Math.min(b,Math.max(a,v)):d}
function validColor(v,d){return /^#[a-f0-9]{6}$/i.test(v)?v:d}
function applyLook(l){
 if(!Number.isInteger(l?.style)||!presets[l.style])throw Error('Estilo incompatível.')
 active={...presets[l.style],...l};if(l.expression)applyExpr(l.expression)
 $('look').value=looks.indexOf(l)
 if($('look').selectedIndex<0){looks.push(l);listLooks();$('look').value=looks.length-1}
 $('first').value=validColor(l.hexColor,'#ffffff');$('second').value=validColor(l.endColor,l.endColor===''?$('first').value:presets[l.style].endColor)
 $('change').value=100*num(l.switchAt,.05,.95,.5);$('font').value=fonts[l.font]?l.font:0;$('scale').value=num(l.scale,.5,1.5,1)
 signature='';preview()
}
function getLook(){return {...active,expression:exprValues(),version:1,font:+$('font').value,scale:+$('scale').value,hexColor:$('first').value,endColor:$('second').value,switchAt:$('change').value/100}}
function storeLook(l){
 applyLook(l)
 let saved=[l,...JSON.parse(localStorage.versoLooks||'[]').filter(x=>x.name!==l.name)].slice(0,50)
 localStorage.versoLooks=JSON.stringify(saved);looks=[...presets,...saved];listLooks();applyLook(l);if(typeof refreshStyles==='function')refreshStyles()
}
function preview(){
 if(!active)return
 let l=getLook(),i=l.style,a=parse($('lrc').value),t=audio.currentTime,k=a.findLastIndex(v=>v[0]<=t),p=k<0?0:(t-a[k][0])/Math.max(.01,(a[k+1]?.[0]??(audio.duration||a[k][0]+3))-a[k][0])
 let el=$('caption'),str=a.length?k<0?'♪':a[k][1].replace(/^[!~#]/,''):l.name,ft=l.font||[2,1,4,3,20,12,14,5,15,3,1,19,18,3][i]
 $('pct').textContent=$('change').value+'%'
 let color=p>=l.switchAt?l.endColor:l.hexColor
 el.style.color=color
 let key=JSON.stringify([k,str,l])
 if(signature===key){motionFrame(el,str,p,!!a.length&&k>=0&&a[k][1].startsWith('!'));return}
 signature=key;el.textContent=str
 Object.assign(el.style,{fontFamily:'"'+fonts[ft]+'",'+([4,19,8].includes(ft)?'cursive':[2,18].includes(ft)?'serif':[14,7].includes(ft)?'monospace':'sans-serif'),fontSize:32*l.scale+'px',fontStyle:l.italic?'italic':'normal',fontWeight:l.bold?'900':'500',textTransform:[1,3,4,6,7,10].includes(i)?'uppercase':'none',background:l.plates?'#3b2446':'transparent',padding:'5px',textShadow:l.echo?'3px 4px #cf3427,6px 8px #a4202444':i===9?'0 0 14px '+l.endColor:l.shadow?'0 3px 6px #000':'none',transform:'rotate('+num(l.rotation,-18,18,0)+'deg)',opacity:num(l.alpha,.1,1,1),position:'relative',left:num(l.posX,-300,300,0)/13+'%',top:num(l.posY,-240,240,0)/4+'px'})
 el.getAnimations().forEach(x=>x.cancel())
 motionFrame(el,str,p,!!a.length&&k>=0&&a[k][1].startsWith('!'));if(!$('reduce').checked&&!l.expression.sad&&!l.expression.shout){
 el.animate([{translate:['0 8px','0 0','0 -14px','0 20px','-12px 0','30px 0'][l.entrance]||'0 0',scale:l.entrance===1?'.6':'1',opacity:0},{scale:'1',translate:'0 0',opacity:num(l.alpha,.1,1,1)}],{duration:180,easing:'ease-out'})
 if(!a.length)el.animate([{color:l.hexColor},{color:l.endColor,offset:l.switchAt},{color:l.endColor}],{duration:2100,iterations:Infinity,easing:'steps(1)'})
 }
}
listLooks();applyLook(looks[0]);$('look').onchange=()=>applyLook(looks[$('look').value])
for(let id of ['first','second','font','change','scale'])$(id).oninput=preview
on('saveStyle',()=>{let name=prompt('Nome do estilo',active.name)?.trim();if(name)storeLook({...getLook(),name:name.slice(0,55)})})
on('writeStyle',()=>download(new Blob([JSON.stringify(getLook())]),'Verso.esverso'))
input('readstyle',async([file])=>{if(file.size>65536)throw Error('Arquivo grande demais.');storeLook(JSON.parse(await file.text()))})
const sum=a=>a.reduce((x,y)=>x+y,0),avg=a=>sum(a)/a.length,sd=a=>{let m=avg(a);return Math.sqrt(avg(a.map(v=>(v-m)**2)))},quant=(a,q=.5)=>{a.sort((x,y)=>x-y);let z=(a.length-1)*q,n=Math.floor(z);return a[n]+(z-n)*((a[n+1]??a[n])-a[n])}
function features(rows){
 let h=rows.length,w=rows[0].length,cols=Array.from({length:w},(_,j)=>rows.map(r=>r[j])),flips=r=>r.reduce((n,x,i)=>n+Number(i>0&&x!==r[i-1]),0),a=sum(rows.map(sum))
 if(w<10||h<7||a<36)return
 let f=[a/w/h,sum(cols.map(flips))*h/w/(h-1),sum(rows.map(flips))/(w-1)]
 for(let d of [rows,cols])for(let [vals,qs] of [[d.map(avg),[.1,.3,.5,.7,.9]],[d.map(flips),[.15,.5,.85]]])for(let q of qs)f.push(quant(vals,q))
 let j=0
 for(let i=0;i<7;i++){let n=Math.floor(h/7)+(i<h%7),s=rows.slice(j,j+n);j+=n;f.push(sum(s.map(sum))/w/n,sum(s.map(flips))*h/n/(w-1))}
 for(let dx=-2;dx<=2;dx++){let m=0;rows.forEach((r,y)=>r.forEach((v,x)=>{if(v)m+=rows[(y+h-2)%h][(x-dx+w)%w]}));f.push(m/a)}
 return f
}
function detect(data,w,h){
 let lum=Uint8Array.from({length:w*h},(_,k)=>(data[k*4]+2*data[k*4+1]+data[k*4+2])/4),bg=quant([...lum.slice(0,w*3),...lum.slice(-w*3)])
 for(let threshold of [95,155,55]){
 let mask=lum.map(v=>Math.abs(v-bg)>threshold),count=sum(mask);if(count<36||count>w*h*.35)continue
 let rows=Array.from({length:h},(_,i)=>mask.subarray(w*i,w*(i+1))),bands=[]
 rows.forEach((r,i)=>{let n=sum(r);if(n<Math.max(2,Math.floor(w/90)))return;if(!bands.length||i-bands.at(-1).at(-1)>Math.max(3,Math.floor(h/50)))bands.push([]);bands.at(-1).push(i)})
 let weight=b=>sum(b.map(i=>sum(rows[i])))
 for(let b of bands.sort((a,b)=>weight(b)-weight(a))){
 let y=b[0],z=b.at(-1)+1;if(z-y<7||z-y>h*.65)continue
 let left=Math.min(...b.map(i=>rows[i].indexOf(1))),right=Math.max(...b.map(i=>rows[i].lastIndexOf(1)))+1
 let f=features(rows.slice(y,z).map(r=>r.slice(left,right)));if(!f||f[0]>.85)continue
 let pixels=[];for(let i of b)for(let j=left;j<right;j++)if(rows[i][j])pixels.push(4*(i*w+j))
 return {f,size:(z-y)/h,x:((left+right)/2/w-.5)*1280,y:((y+z)/2/h-.5)*720,col:[0,1,2].map(c=>quant(pixels.map(p=>data[p+c])))}
 }
 }
}
function mediaWait(v,event){return new Promise((ok,no)=>{let id=setTimeout(()=>done(false),12000);function done(b){clearTimeout(id);v.onerror=v['on'+event]=null;b?ok():no(Error('Falha ao ler vídeo. Tente MP4 H.264 ou WebM.'))}v.onerror=()=>done(false);v['on'+event]=()=>done(true)})}
input('reference',async([file])=>{
 let v=document.createElement('video'),url=URL.createObjectURL(file),out=$('analysis');v.muted=true;v.playsInline=true;$('reference').disabled=true
 try{
 out.textContent='Carregando modelo de tipografia…'
 let forest=await (await fetch('typography.json')).json(),votes=[0,0,0,0],samples=[]
 let ready=mediaWait(v,'loadeddata');v.src=url;await ready
 let c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),r=384/Math.max(v.videoWidth,v.videoHeight),w=c.width=Math.round(v.videoWidth*r),h=c.height=Math.round(v.videoHeight*r)
 for(let i=0;i<24;i++){
 out.textContent='Lendo quadro '+(i+1)+' de 24…'
 let done=mediaWait(v,'seeked');v.currentTime=(i+.5)*v.duration/24;await done;g.drawImage(v,0,0,w,h)
 let s=detect(g.getImageData(0,0,w,h).data,w,h);if(!s)continue
 samples.push(s)
 for(let tree of forest){let n=tree[0];while(n[0]>=0)n=tree[s.f[n[0]]<=n[1]?n[2]:n[3]];votes[n[1]]++}
 }
 if(!samples.length)throw Error('Não identifiquei texto. Tente uma cena com mais contraste.')
 let idx=votes.indexOf(Math.max(...votes)),font=[1,2,5,8][idx],sizes=samples.map(s=>s.size),xs=samples.map(s=>s.x),ys=samples.map(s=>s.y),colors=samples.map(s=>s.col),median=a=>[0,1,2].map(i=>quant(a.map(c=>c[i]))),col=median(colors),hex=a=>'#'+a.map(x=>Math.round(x).toString(16).padStart(2,'0')).join(''),other=colors.filter(c=>sum(c.map((x,i)=>(x-col[i])**2))>10000)
 let l={...presets[[1,2,3,11][idx]],font,accentFont:font,name:'IA • '+base(file.name).slice(0,36),scale:num(quant(sizes)*7,.55,1.45,1),posX:Math.round(num(quant(xs),-300,300,0)),posY:Math.round(num(quant(ys),-240,240,0)),entrance:sd(sizes)>.28*avg(sizes)?1:sd(xs)>75?5:sd(ys)>40?3:2,hexColor:hex(col),endColor:hex(other.length>=2?median(other):col)}
 storeLook(l);out.textContent='Estilo salvo e selecionado • '+samples.length+' quadros com texto. A fonte e o movimento são aproximados.'
 }catch(e){out.textContent=e.message}finally{URL.revokeObjectURL(url);$('reference').disabled=false}
})
