let disposeBooth=()=>{}
function puriPost(){
return `<article id="post4"><div class="posthead"><img src="assets/images/kianna.webp" alt=""><b>Kianna<br><small>@QiiiQiii</small></b><small>第 5 楼</small></div>
<div class="roll">${[1,2].map(i=>`<a href="assets/images/puri${i}.webp" target="_blank" rel="noopener"><img src="assets/images/puri${i}.webp" alt="Purikura ${i}"></a>`).join('')}</div>
<div class="pager"><button aria-label="上一张">‹</button><span>1 / 2</span><button aria-label="下一张">›</button></div>
<p>Purikura ♡ 把今天装进口袋。</p><div class="reply"><button onclick="likePost(this,4)">${localStorage.heart4?'♥ 已喜欢':'♡ 喜欢'}</button><a href="mailto:2799854043@qq.com?subject=Kianna%20Post%2005">回帖给店主</a></div></article>`
}
function wirePost(){
 const roll=document.querySelector('.roll'), pager=roll.nextElementSibling
 pager.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{roll.scrollLeft=i*roll.clientWidth;pager.querySelector('span').textContent=(i+1)+' / 2'})
 roll.onscroll=()=>pager.querySelector('span').textContent=(roll.scrollLeft>roll.clientWidth/2?2:1)+' / 2'
}
function stamp(sheet,[x,y,w,h]){
 const el=document.createElement('canvas');el.width=w;el.height=h
 const ctx=el.getContext('2d');ctx.drawImage(sheet,x,y,w,h,0,0,w,h)
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data,q=[]
 for(let i=0;i<w*h;i++)if(i<w||i>=w*(h-1)||i%w===0||i%w===w-1)q.push(i)
 while(q.length){
 const i=q.pop(),k=i*4
 if(!d[k+3]||Math.min(d[k],d[k+1],d[k+2])<235)continue
 d[k+3]=0;q.push(i-1,i+1,i-w,i+w)
 }
 ctx.putImageData(pixels,0,0);return el
}
function photoBooth(root){
root.innerHTML=`<section class="puri" lang="en">
<div class="pbHead"><span>QiiiQiii’s Store　 /　 PURIKURA</span><button onclick="travel()">Travel Map ↗</button></div>
<div class="machine"><div class="lightbar">✦　♡　 <em>Photo Booth</em>　♡　✦</div>
<div class="screen"><canvas width="960" height="960" aria-label="Photo editor"></canvas><video hidden muted playsinline></video>
<div class="pbWelcome"><strong>Say cheese!</strong><small>Take a photo or choose one from your album.</small><div><button data-id="cam">Camera</button> <button data-id="album">Upload</button></div></div></div>
<input type="file" hidden accept="image/*">
<div class="pbRow" data-id="controls" hidden><button data-id="back">Back</button><button data-id="snap">Take photo</button><button data-id="save">Save PNG ↓</button></div>
<div class="pbMsg" role="status">Your photos stay on this device.</div>
<div class="pbRow tabs"><button data-id="draw">✎ Pen</button><button data-id="stick">♡ Stickers</button><button data-id="undo">↶ Undo</button><button data-id="redo">↷ Redo</button></div>
<div class="pens"><div class="inks"></div><div class="pbRow"><button data-id="glow">Outline</button> Size <input type="range" min="4" max="52" value="13" aria-label="Pen size"></div></div>
<div class="stamps" hidden></div>
<div class="pbRow" data-id="adjust" hidden><button data-id="less">−</button> Sticker size <button data-id="more">+</button><button data-id="turn">Rotate</button><button data-id="del">Remove</button></div>
</div></section>`
const $=s=>root.querySelector(s),b=id=>$('[data-id="'+id+'"]'),c=$('.screen canvas'),v=$('video'),ctx=c.getContext('2d'),file=$('input[type=file]'),msg=t=>$('.pbMsg').textContent=t
let stream,serial=0,base,objects=[],history=[],future=[],selected,drag,pen=true,color,outline=true
function stop(){serial++;stream?.getTracks().forEach(t=>t.stop());stream=null;v.srcObject=null;v.hidden=true}
disposeBooth=()=>{stop();window.removeEventListener('pagehide',stop);disposeBooth=()=>{}}
window.addEventListener('pagehide',stop)
function refresh(){
 $('.pbWelcome').hidden=!!(stream||base);b('controls').hidden=!stream&&!base;b('snap').hidden=!stream;b('save').hidden=!base
 b('undo').disabled=!history.length;b('redo').disabled=!future.length
 b('draw').classList.toggle('active',pen);b('stick').classList.toggle('active',!pen)
 $('.pens').hidden=!pen;$('.stamps').hidden=pen;b('adjust').hidden=!selected||pen;b('glow').classList.toggle('active',outline)
 c.style.touchAction=base?'none':'auto'
}
function reset(){stop();base=null;objects=[];history=[];future=[];selected=drag=null;paint();refresh();msg('Your photos stay on this device.')}
b('back').onclick=()=>{if(!base||confirm('Start over and discard this photo?'))reset()}
b('cam').onclick=async()=>{
 const ticket=++serial
 try{
 msg('Waiting for camera access…')
 const src=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false})
 if(serial!==ticket){src.getTracks().forEach(t=>t.stop());return}
 stream=src;v.srcObject=src;v.hidden=false;refresh();await v.play();if(stream)msg('Ready when you are!')
 }catch{if(ticket===serial){reset();msg('Camera unavailable. Allow camera access or use Upload.')}}
}
function loadPhoto(im,w,h,mirror){
 if(!w||!h)return
 reset();base=document.createElement('canvas');base.width=base.height=960
 const g=base.getContext('2d'),s=Math.min(w,h)
 if(mirror){g.translate(960,0);g.scale(-1,1)}
 g.drawImage(im,(w-s)/2,(h-s)/2,s,s,0,0,960,960)
 paint();refresh();hint()
}
b('snap').onclick=()=>loadPhoto(v,v.videoWidth,v.videoHeight,true)
b('album').onclick=()=>{serial++;file.click()}
file.onchange=async()=>{
 if(!file.files.length)return
 const ticket=++serial,im=new Image();im.src=URL.createObjectURL(file.files[0]);file.value=''
 try{await im.decode();if(ticket===serial)loadPhoto(im,im.width,im.height,false)}catch{msg('Try a JPG, PNG or WebP photo.')}finally{URL.revokeObjectURL(im.src)}
}
function paint(){
 ctx.clearRect(0,0,960,960);if(!base)return
 ctx.drawImage(base,0,0)
 for(const o of objects){
 if(o.img){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.angle);const h=o.w*o.img.height/o.img.width;ctx.drawImage(o.img,-o.w/2,-h/2,o.w,h);ctx.restore()}
 else{
 ctx.lineCap=ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...o.points[0]);for(const p of o.points)ctx.lineTo(...p)
 if(o.outline){ctx.strokeStyle='white';ctx.lineWidth=o.size+9;ctx.stroke()}
 ctx.strokeStyle=o.color;ctx.lineWidth=o.size;ctx.stroke()
 }
 }
}
function snapshot(){return objects.map(o=>({...o}))}
function remember(){history.push(snapshot());if(history.length>60)history.shift();future=[]}
function restore(from,to){if(!from.length)return;to.push(snapshot());objects=from.pop();selected=drag=null;paint();refresh()}
b('undo').onclick=()=>restore(history,future)
b('redo').onclick=()=>restore(future,history)
function hint(){msg(!base?'Take or upload a photo to start.':pen?'Draw directly on your photo.':'Pick a sticker, then drag it into place.')}
function mode(value){pen=value;refresh();if(!stream)hint()}
b('draw').onclick=()=>mode(true);b('stick').onclick=()=>mode(false);b('glow').onclick=()=>{outline=!outline;refresh()}
for(const [name,hex] of Object.entries({Pink:'#ff238e',Blush:'#ffadc9',Peach:'#ff9058',Lemon:'#ffe557',Mint:'#53eabd',Sky:'#54ccff',Lilac:'#ba95ff',White:'#fff',Black:'#2b2037'})){
 const ink=document.createElement('button');ink.title=name;ink.setAttribute('aria-label',name);ink.style.background=hex
 ink.onclick=()=>{color=hex;$('.inks .chosen')?.classList.remove('chosen');ink.className='chosen'}
 $('.inks').append(ink);if(!color)ink.click()
}
const sets=[[[131,94,118,101],[16,416,100,94],[154,201,86,107],[96,548,130,93],[230,545,128,96],[100,450,102,97],[15,3,133,85],[190,649,160,89],[160,3,89,88],[220,282,96,79],[19,656,160,76],[95,308,126,54]],[[214,191,152,49],[386,475,116,108],[242,500,137,76],[368,174,120,124],[211,242,153,55],[20,446,134,51],[338,374,160,97],[408,300,91,68],[411,94,57,74],[408,25,65,44]]]
sets.forEach((rects,i)=>{
 const sheet=new Image();sheet.onload=()=>rects.forEach((rect,j)=>{
 const img=stamp(sheet,rect),btn=document.createElement('button');btn.setAttribute('aria-label','Sticker '+(i+1)+'-'+(j+1));btn.append(img);$('.stamps').append(btn)
 btn.onclick=()=>{if(!base)return hint();remember();selected={img,x:480,y:480,w:255,angle:0};objects.push(selected);paint();refresh()}
 });sheet.src='assets/images/deco'+(i+1)+'.webp'
})
for(const key of ['more','less','turn','del'])b(key).onclick=()=>{
 if(!selected)return;remember()
 if(key==='del'){objects=objects.filter(o=>o!==selected);selected=null}
 else if(key==='turn')selected.angle+=Math.PI/12
 else selected.w=Math.max(65,Math.min(760,selected.w+(key==='more'?35:-35)))
 paint();refresh()
}
function point(e){const r=c.getBoundingClientRect();return [(e.clientX-r.left)*960/r.width,(e.clientY-r.top)*960/r.height]}
c.onpointerdown=e=>{
 if(!base||!e.isPrimary)return
 const [x,y]=point(e)
 if(pen){remember();drag={points:[[x,y],[x+.01,y]],size:+$('input[type=range]').value,color,outline};objects.push(drag)}
 else{
 selected=objects.slice().reverse().find(o=>{if(!o.img)return false;const dx=x-o.x,dy=y-o.y,a=Math.cos(o.angle),s=Math.sin(o.angle);return Math.abs(a*dx+s*dy)<o.w/2&&Math.abs(a*dy-s*dx)<o.w*o.img.height/o.img.width/2})
 refresh();if(!selected)return
 remember();drag={dx:x-selected.x,dy:y-selected.y}
 }
 c.setPointerCapture(e.pointerId);paint();refresh()
}
c.onpointermove=e=>{
 if(!drag||!e.isPrimary)return
 const [x,y]=point(e),bound=n=>Math.max(0,Math.min(960,n))
 if(drag.points)drag.points.push([x,y]);else if(selected){selected.x=bound(x-drag.dx);selected.y=bound(y-drag.dy)}
 paint()
}
c.onlostpointercapture=c.onpointercancel=c.onpointerup=e=>{if(e.isPrimary)drag=null}
b('save').onclick=()=>{const link=document.createElement('a');link.download='assets/images/QiiiQiii-Purikura.png';link.href=c.toDataURL();link.click()}
refresh()
}
