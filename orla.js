'use strict'
function orla(c,fx,phrase,u,time=0,seed=1,film=false){
 const pink='#ff447f',cream='#fff4d6',mint='#74ffef',night='#170f30',gold='#ffbb64',pi=Math.PI
 const sat=x=>Math.max(0,Math.min(1,x)),rnd=i=>{let r=Math.sin(i*12.65+seed*16.7)*43758;return r-Math.floor(r)}
 const box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)}
 const circ=(x,y,r,k)=>{c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=k;c.fill()}
 const poly=(k,...pts)=>{c.beginPath();for(let j=0;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);c.closePath();c.fillStyle=k;c.fill()}
 const grad=(y,h,...colors)=>{let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((x,i)=>g.addColorStop(i/(colors.length-1),x));return g}
 function star(x,y,r,color){poly(color,x-r,y,x-2,y-2,x,y-r*1.6,x+2,y-2,x+r,y,x+2,y+2,x,y+r*1.6,x-2,y+2)}
 function palm(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);poly(night,-7,0,5,0,39,322,8,322)
  for(let j=0;j<11;j++){
   c.save();c.rotate(j*.56+.05*Math.sin(time*2+j));c.scale(1,.65)
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(72,-64,157,16)
   for(let i=16;i>=0;i--){let q=i/16;c.lineTo(q*154,17-26*Math.sin(q*pi));c.lineTo(q*154-12,7-33*Math.sin(q*pi))}
   c.fillStyle=night;c.fill();c.restore()
  }c.restore()
 }
 function sun(x,y,r){
  let g=grad(y-r,2*r,'#fff59e','#ff9554',pink)
  c.save();c.beginPath();c.arc(x,y,r,0,pi*2);c.clip()
  box(x-r,y-r,2*r,r,g)
  for(let j=0;j<10;j++)box(x-r,y+j*r/10,2*r,(1-j*.085)*r/10,g)
  c.restore()
 }
 function car(x,y){
  c.save();c.translate(x,y+Math.sin(time*24)*2)
  for(let j=0;j<11;j++)box(-222-rnd(j)*320,5+j*7,120+260*rnd(j),j%3+1,j%2?pink:mint)
  poly('#09091c',-210,40,-201,9,-114,-3,-56,-48,46,-49,121,-3,193,16,218,47,209,75,-200,76)
  poly(grad(-40,110,'#ffcb85',pink,'#9a175c'),-210,39,-202,8,-114,-3,-59,-46,46,-46,117,-3,193,14,215,39,211,62,-204,62)
  poly('#181632',-95,-4,-48,-39,-9,-39,-15,-4,-95,-4)
  poly('#221638',-4,-39,42,-39,103,-4,-7,-4)
  poly('#864771',12,-38,35,-38,75,-5,55,-5)
  poly('#ffae92',-198,11,116,-3,193,15,-165,21)
  box(-220,-7,65,7,night);box(-193,0,6,14,night);box(-203,26,37,12,'#ffeb9b')
  box(-66,22,20,5,night);box(-71,43,135,5,night);box(-73,53,150,5,mint)
  poly(cream,165,16,193,18,210,33,176,32)
  poly('#ffecac55',202,19,455,-20,440,62,205,30)
  for(let h of [-131,133]){
   circ(h,61,43,night);circ(h,61,30,mint);circ(h,61,26,'#302245')
   c.save();c.translate(h,61);c.rotate(29*time)
   for(let j=0;j<6;j++){c.rotate(pi/3);box(-2,0,4,25,cream)}c.restore();circ(h,61,8,pink)
  }star(206,26,16,cream);c.restore()
 }
 function skyline(){
  const dusk=(Math.sin(time*.24)+1)*.5
  box(0,0,1280,720,grad(0,680,'#160e30',dusk>.56?'#57236b':'#223371','#ff586e','#ffc265'))
  sun(640+150*Math.sin(time*.13),358,225)
  for(let i=0;i<56;i++)star((47*i+time*5)%1280,18+(i*123)%298,1.7+1.2*Math.sin(time*3+i),'#fff4deaa')
  for(let l=0;l<2;l++)for(let i=0;i<34;i++){
   const x=1480-((i*53+time*(l+1)*17)%1802),y=466-(i*151%109)+60*l
   box(x,y,52,540-y,l?'#201333':'#4a2458');if(i%3===0)box(x+28,y-29,3,29,night)
   for(let k=0;k<6;k++)if((k+i)%3)box(x+9+k%2*19,y+10+Math.floor(k/2)*13,10,4,l?'#ffae77':'#ec7795')
  }
  box(0,530,1280,190,grad(530,190,'#381646','#0a0920'))
  for(let j=0;j<10;j++){let q=((time*.6+j/10)%1)**2;box(0,532+q*192,1280,1+q,'#ff477d55')}
  for(let i=-10;i<=10;i++)poly('#a34eac66',640+i*53,530,642+i*53,530,644+i*165,720,640+i*165,720)
  palm(86+Math.sin(time)*10,159,1.3);palm(1208,135,-1.15*Math.sign(1)*-1);palm(1150,337,.72)
  box(0,0,1280,720,grad(0,720,'#100b2466','#10092305','#0d0a26aa'))
 }
 c.save()
 if(film)skyline()
 if(!phrase){if(film)car(640+400*Math.sin(time*1.45),457);c.restore();return}
 if(fx==='sunset'&&!film){sun(640,343-65*u,196);palm(157,163,1);palm(1107,196,.93)}
 if(fx==='siren'){
  for(let j=0;j<2;j++){
   let x=j?1110:170,y=396+Math.sin(u*pi*3+j*pi)*72
   let g=c.createRadialGradient(x,y,0,x,y,290);g.addColorStop(0,j?'#35b8ffcf':'#ff2157cf');g.addColorStop(1,'#14103500');box(x-290,y-290,580,580,g)
   box(x-163,y,326,3,j?mint:pink);star(x,y,30,cream)
  }
 }
 if(fx==='cash')for(let i=0;i<22;i++){
  c.save();c.translate(20+1230*rnd(i)+36*Math.sin(8*u+i),-65+850*((rnd(i+80)+u*.94)%1));c.rotate(i+3*u)
  c.scale(1,.25+.75*Math.abs(Math.cos(i+6*u)));box(-50,-24,100,48,mint);box(-45,-19,90,38,'#176457');box(-41,-15,82,30,'#6af3b2');circ(0,0,14,'#167361')
  c.font='bold 22px Georgia';c.fillStyle=cream;c.fillText('$',-6,7);c.restore()
 }
 const script=fx==='float',txt=script?phrase:phrase.toUpperCase()
 c.save();c.translate(640,fx==='drive'?402:360)
 c.rotate(script?-.08:fx==='ink'?-.035:fx==='siren'?.018*Math.sin(18*u):0)
 c.font=script?'italic bold 158px Georgia,"DejaVu Serif",serif':'900 168px "Bebas Neue",Impact,"Arial Black","DejaVu Sans",sans-serif'
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 let w=c.measureText(txt).width,z=Math.min(1,1090/w),p=1-Math.pow(1-sat(u*5),3)
 let mag=fx==='pulse'?1+.07*Math.sin(4*pi*u):fx==='float'?.93+.07*u:.94+.06*p
 c.scale(z*mag,mag*(z<.6?.78:1))
 let words=fx==='type'?txt.slice(0,Math.ceil(txt.length*sat(u*1.65))):txt
 function type(fill){c.fillStyle=fill;c.fillText(words,0,0)}
 c.lineWidth=20;c.strokeStyle=night;c.strokeText(words,0,9);c.lineWidth=10;c.strokeStyle=night;c.strokeText(words,0,0)
 c.save();c.translate(0,6);type(fx==='sunset'?pink:'#a1255b');c.restore()
 type(fx==='sunset'?grad(-67,124,'#fff8c8','#ffad78','#ff62b2'):cream)
 if(fx==='ink'){
  c.save();c.beginPath()
  for(let j=0;j<13;j++){let a=sat(u*2.15-j*.095);c.moveTo(w,0);let x=w*(j/12-.5),y=-60+65*rnd(j);c.moveTo(x+w*.17*a,y);c.arc(x,y,w*.17*a,0,pi*2)}
  c.clip();type(grad(-60,150,pink,'#ff3285','#aa2aff'));c.restore()
  for(let j=0;j<22;j++){
   let x=w*(rnd(j+10)-.5),a=sat((u-.12-(x/w+.5)*.46)*2.5),h=(22+94*rnd(j+65))*a
   if(!a)continue
   let r=3+6*rnd(j);box(x-r,54,2*r,h,'#c532d2');circ(x,54+h,r*1.14,'#c532d2')
   circ(x+14,52+h+30*a,3*a,pink)
  }
 }
 if(fx==='sunset'||script)for(let i=0;i<4;i++)star(w*(rnd(i)-.5),-65+130*(i%2),8+12*Math.abs(Math.sin(6*u+i)),cream)
 c.restore()
 if(fx==='drive')car(-470+2180*u,263)
 c.restore()
}
