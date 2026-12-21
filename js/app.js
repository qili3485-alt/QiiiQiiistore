const items=[
['Experience','ACC Curator Cam','Cider · 配饰运营','12 weeks of trends','2024.06 – 09 ｜ 我给配饰、鞋包等商品取英文名、写风格标签，完成了 600+ SKC 的上架。做了 12 周趋势分析后，我会把同一风格的单品放在一起看。比如一枚发夹，放进返校季和 Coquette 两个专题里，会讲出完全不同的故事。'],
['Experience','Style Switch','SHEIN · 时尚店铺运营','8 style switches','2026.02 – 06 ｜ 我跟进八类风格店铺，为不同店铺更新商品图和横幅，通过 A/B 测试判断下一期主视觉。与五家摄影机构合作，从调样、拍摄到修图上传，累计对接 6000+ SKC。'],
['Projects','Meow Coach','猫咪私教 · 产品设计','A little stretch','想运动却不知道从哪开始？我和团队把健身教练变成了猫咪。我搭建了训练数据库，规划了按目标制定训练和抽卡拉伸两条路径，还设计了打卡成就和运动反馈。'],
['Projects','Peanut Pocket PC','花生 AI · 跨境选品','One good idea','国家级大学生创新创业训练项目 ｜ 我负责研究跨境卖家选品中的供需错配问题。对比多个平台的选品、物流和 AI 工具后，团队围绕 Amazon 多品类销售数据设计了选品建议服务。'],
['Projects','Field Notes','乡旅调研 · 队长','One story','为什么看完一部剧会想去一个村庄？我们访谈了 10 多人次，整理约 3 万字记录，清洗 600 多份问卷，用结构方程模型研究景观、社会形象和治愈感如何影响出游意愿。项目获得全国大学生市场调研与分析大赛国家级三等奖。'],
['Education','Degree Disc Set','经济学 × 数字经济','4 years of curiosity','DISC 01 ｜ 华南农业大学 · 经济学 2022–2026，GPA 4.40/5.00，专业排名 3/70。\nDISC 02 ｜ 暨南大学 · 数字经济 2026–2028（预计），推免入学。'],
['Skills','Skill Mixtape','数据分析与创意工具','4 tracks','01 数据 · Excel 数据透视表、VLOOKUP、Stata、Python、SQL\n02 创作 · Figma、剪映、XMind\n03 AI 辅助设计 · ChatGPT、Claude Code\n04 语言 · CET-6'],
['Life','Little Film Studio','校园微电影 · 导演与编剧','4 minutes of cinema','从剧本到拍摄现场，我给自己安排了两个身份。作为编剧，我把校园故事写进四分钟的短片。作为导演，我招募剧组和演员，统筹拍摄流程。'],
['Life','Social Club','小红书与 B 站 · 原创内容','One tiny heart','这里收着我的生活、学习、穿搭和 AI 创作。我独立运营小红书和 B 站账号，粉丝数为 3.8k，累计获赞超过 3.3 万。']]
let bag=JSON.parse(localStorage.bag||'[]'),category='All',timer
count.textContent=bag.length
function modal(title,html){pop.classList.toggle("drawer",title.startsWith("SHOPPING BAG"));titlebar.textContent=title;content.innerHTML=html;pop.showModal();pop.scrollTop=0}

function pick(){detail(Math.floor(Math.random()*items.length))}
function unzip(){
 const f=slide.value/100,w=innerWidth,h=gate.clientHeight,x=38+(w-76)*f,y=h/2
 const gap=y*1.08*f,paths=teeth.querySelectorAll('path')
 for(let i=0;i<2;i++){
 const s=i?1:-1,edge=i?h:0
 const line='M0 '+(y+s*gap)+' Q'+(x*.55)+' '+(y+s*gap)+' '+x+' '+y+' H'+w
 gate.querySelectorAll('.cloth')[i].style.clipPath='path("'+line+' L'+w+' '+edge+' H0 Z")'
 paths[i].setAttribute('d',line);paths[i+2].setAttribute('d',line)
 for(let j of [i,i+2])paths[j].setAttribute('transform','translate(0 '+s*6+')')
 }
 pull.style.left=x+'px';pull.firstChild.style.left=30+Math.min(w-236-x,Math.max(-x+12,-108))+'px'
 hint.style.opacity=1-f*4
 if(f>=.97)finish()
}
function finish(){
 if(slide.style.visibility==='hidden')return;
 sessionStorage.entered='yes'
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 if(reduced){gate.close();return}
 gate.querySelectorAll('.cloth').forEach((el,i)=>el.animate([{transform:'none'},{transform:'translateY('+(i?105:-105)+'%)'}],{duration:430,fill:'forwards'}))
 gate.querySelectorAll('#teeth,#hint,#pull,#slide,#skip').forEach(el=>el.style.visibility='hidden')
 timer=setTimeout(()=>{gate.close();gate.getAnimations({subtree:true}).forEach(a=>a.cancel())},420)
}
function intro(){
 home();gate.querySelectorAll('[style]').forEach(el=>el.removeAttribute('style'));slide.value=0;gate.showModal();unzip();slide.oninput=unzip
}
window.addEventListener('resize',()=>{if(gate.open)unzip()})
const labels=['Education','Experience','Projects','Skills','Film','Social']
function jump(i){document.getElementById('group'+i).scrollIntoView({block:'start'})}
function shop(){
 clearTimeout(timer)
 // Interactive bounds in the shop photo, as percentages of the original frame.
 const deskItems=[
  [24,42,19,27.5,'蓝天光盘'],[43,48,20,21.5,'红色 CCD'],[66,41,18,28.5,'黄色游戏机'],
  [20,70,24,28,'CD 随身听'],[45,71,22,27,'银色 DV'],[69,69.5,15,28.5,'翻盖手机']
 ]
 const spots=labels.map((v,i)=>{
  const [x,y,w,h,device]=deskItems[i]
  return `<button type="button" class="deskItem" onclick="jump(${i})" aria-label="${v} · ${device}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${v}</span></button>`
 }).join('')
 app.innerHTML=`<section class="hero"><div class="deskScene" role="group" aria-label="Kianna 的店铺收藏"><img src="assets/images/counter.webp" width="1536" height="1024" fetchpriority="high" alt="中古数码店里，六件数码收藏陈列在蓝白格纹柜台上">${spots}</div>
 </section>
 ${sellerSpread()}
 <h2 class="collection" id="group0">01　Education Archive</h2>
 <div class="degrees"><button onclick="detail(5)"><img src="assets/images/5.webp" alt=""><small>DISC 01 / 2022 – 2026</small><b>华南农业大学 · 经济学</b>本科　GPA 4.40 / 5.00　排名 3 / 70</button><button onclick="detail(5)"><img src="assets/images/5.webp" alt=""><small>DISC 02 / 2026 – 2028 预计</small><b>暨南大学 · 数字经济</b>硕士在读　推免入学</button></div><div class="row" style="margin-top:8px">${money(5)}${add(5)}</div>`
 ;[[0,1],[2,3,4],[6],[7],[8]].forEach((group,n)=>{
 const id=n+1
 const cards=group.map(i=>{
 let [type,name,sub,price]=items[i]
 return `<article class="card"><small>NO. 00${[2,3,4,5,6,1,7,8,9][i]}　/　${type}</small><button class="item" onclick="detail(${i})"><img loading="lazy" src="assets/images/${i}.webp" alt=""><b>${name}</b>${sub}</button><div class="row">${money(i)}${add(i)}</div></article>`
 }).join('')
 app.insertAdjacentHTML('beforeend',`<section class="group size${group.length}" id="group${id}"><h2 class="collection">0${id+1}　${['Experience','Project Garage','Skills','Film','Social'][n]}</h2><div class="grid">${cards}</div></section>`)
 })
 app.insertAdjacentHTML('beforeend','<button class="post" onclick="travel()">✈　Travel Map　 /　 打开旅行软木板</button><button class="post boothLink" onclick="go(&quot;booth&quot;)">♡　Photo Booth　 /　 拍大头贴</button><button class="post lablink" onclick="go(&quot;lab&quot;)">✧　AI Tool Dock　 /　 预告</button>')
}
function add(i){return '<button class="add'+i+'" onclick="toggle('+i+')">'+(bag.includes(i)?'✓ In bag':'＋ Add to bag')+'</button>'}
function toggle(i){bag=bag.includes(i)?bag.filter(x=>x!==i):[...bag,i];localStorage.bag=JSON.stringify(bag);count.textContent=bag.length;floating.animate([{transform:"translateY(0)"},{transform:"translateY(-10px)"},{transform:"translateY(0)"}],300);document.querySelectorAll('.add'+i).forEach(b=>b.outerHTML=add(i))}
const facts=[
['Cider 配饰运营实习','商品开发部 · ACC 线','ACC 运营实习生','2024.06 – 2024.09','600+ SKC 上架 · 13+ 主题企划','给配饰、首饰、鞋包等商品写英文名称、风格标签和搭配建议，完成主站 600+ SKC 上架。|围绕 Coquette、Corpcore、Mob Wife、Back to School 等风格策划 13+ 个主题合集，协同邮件与推送推广。|参与导航、商品详情页和筛选模块优化，连续 12 周跟踪新品和畅销款，为秋冬企划整理品类、颜色与风格趋势。','同一枚发夹放进返校季和 Coquette 专题，会让人想到两套完全不同的穿搭。我喜欢从这样的小细节开始选品。',[1,6,8]],
['SHEIN 时尚店铺实习','品类二部 · 时尚店铺','时尚店铺实习生','2026.02 – 2026.06','8 类风格店铺 · 5 家摄影机构','跟进八类店铺的调样、商品图和横幅更新，通过 A/B 测试对比视觉方案，确定下一期主推方向。|对接五家摄影机构，跟进排期、样衣、拍摄、修图与上传，累计对接 6000+ SKC。|用 VLOOKUP 和数据透视表清洗鞋包珠宝数据，追踪七日回访、上新和成交表现，撰写 20+ 份周报与月报。','从一张图的构思到它出现在店铺里，我最想弄清楚的是，哪种搭配既符合店铺风格，又能让人愿意再来逛。',[0,3,6]],
['猫咪私教 App','产品设计 · 电子宠物机','核心成员','运动与陪伴','训练数据库 · 交互设计','为刚开始健身的人规划系统训练和碎片化运动两条路径。|搭建训练数据库，按器械、训练目标与时间组织内容。|设计拉伸盲盒、训练反馈、打卡日历和成就卡。','把教练换成猫咪之后，我想让打开应用的第一步轻松一点。',[3,6,8]],
['花生 AI 跨境选品','大学生创新创业训练项目','核心成员','国家级项目','行业研究 · 竞品分析','研究跨境卖家在供需判断和选品中遇到的问题。|对比 Amazon、速卖通、SHEIN 及同类选品平台，拆解选品、托管、物流、仓储和 AI 工具。|团队围绕 Amazon 多品类销售数据设计智能选品建议服务。','我想知道，卖家从看到一串销量数字到决定进货，中间还缺哪些信息。',[1,2,4]],
['乡村旅游市场调研','市场调研与分析大赛','队长','国家级三等奖','10+ 人次访谈 · 600+ 份问卷','从影视作品带动的旅行意愿出发，设计访谈提纲，整理约 3 万字访谈记录。|清洗问卷数据，用 AISAS 和结构方程模型分析景观与社会形象如何影响治愈感和旅行意愿。','看完一部剧，为什么会想去故事里的村庄？这次调研从这个问题开始。',[3,6,7]],
['教育经历 · Degree Disc Set','经济学 × 数字经济','本科 / 硕士在读','2022 – 2028 预计','两张学业光盘','华南农业大学 · 经济学本科，2022.09 – 2026.06。GPA 4.40/5.00，专业排名 3/70。|暨南大学 · 数字经济硕士，推免入学，2026.09 – 2028.06（预计）。','我的两张学业光盘里，一张收着经济学基础，另一张还在记录数字经济的学习日常。',[0,1,4]],
['技能与工具','Skill Mixtape','数据与创意','四条音轨','分析 · 设计 · AI · 英语','Excel 数据透视表、VLOOKUP、Stata、Python、SQL。|Figma、剪映、XMind 和 Microsoft Office。|ChatGPT、Claude Code 辅助构思与开发。|英语 CET-6。','想看这些工具怎么用在具体工作里？可以接着逛 SHEIN 的数据复盘和猫咪私教项目。',[1,2,4]],
['校园微电影','Little Film Studio','导演 / 编剧','片长 4 分钟','剧本 · 演员招募 · 现场统筹','创作校园短片剧本，招募演员和剧组。|以导演身份协调拍摄流程，完成四分钟校园微电影。','四分钟的片长里，藏着从写剧本到把一群人聚在拍摄现场的过程。',[8,4,6]],
['社交媒体创作','小红书 × B 站','独立创作者','生活与穿搭','3.8k 粉丝 · 3.3 万+ 获赞（简历记录）','独立运营小红书和 B 站账号。|围绕生活、学习、穿搭和 AI 创作组织原创内容。','我的相册里常常同时出现穿搭、玩偶和街头招牌。点开 Seller 就能看见其中几张。',[7,0,2]]
]
facts.forEach(([name,sub],i)=>{items[i][1]=name;items[i][2]=sub})
const profile=()=>`<div class="bio"><img src="assets/images/kianna.webp" alt="Kianna 的 Q 版头像"><div><b>李琦 Kianna</b><p class="quote">“把喜欢的事物，慢慢收进小店。”</p><p>广州 · 暨南大学<br>数字经济 硕士在读<br>经济学本科</p><small>♡ CCD / K-pop / AI</small></div></div>`
const money=i=>`<span class="price"><em>¥</em> ${items[i][3]}</span>`
function go(page){
 if(pop.open)pop.close()
 history.replaceState({y:scrollY},'',location.href)
 if(location.hash!=='#'+page)history.pushState({},'','#'+page)
 render()
}
function home(){go('shop')}
function travel(){go('travel')}
function seller(){go('seller')}
function detail(i){go('item-'+i)}
function socialRow(key,label){
 return `<button type="button" class="socialRow" data-network="${key}" aria-controls="socialPeek" aria-expanded="false"><b><i aria-hidden="true">${key==='ig'?'◎':'书'}</i>${label}</b><span>主页预览</span></button>`
}
function socialCard(key){
 const ig=key==='ig'
 const grid=ig?['post0','post1','grad3','post2','post3','grad2']:['post0','post2']
 return `<div class="peekTop"><b>${ig?'Instagram':'小红书'}　/　主页预览</b><button type="button" aria-label="关闭预览">×</button></div>
 <div class="peekBio"><img src="assets/images/kianna.webp" alt=""><div><strong>QiiiQiii</strong><br>${ig?'好好吃饭 🍚':'一步一步，慢慢来！'}</div></div>
 <div class="peekGrid">${grid.map((img,j)=>`<div><img src="assets/images/${img}.webp" alt="${ig?['横滨','玩偶收藏','毕业季','草莓小屋','今日穿搭','毕业典礼'][j]:['横滨','草莓小屋']}">${ig?'':'<b>'+['横滨夜游日记','粉色小店探店记'][j]+'</b>'}</div>`).join('')}</div>`
}
function mountSocial(){
 const peek=document.createElement('div')
 peek.id='socialPeek';peek.hidden=true
 app.append(peek)
 let active=null,timeout
 function close(){
  clearTimeout(timeout)
  active?.setAttribute('aria-expanded','false')
  active=null;peek.hidden=true
 }
 function leave(){clearTimeout(timeout);timeout=setTimeout(close,180)}
 function open(b){
  clearTimeout(timeout)
  if(active===b)return
  close();active=b
  b.setAttribute('aria-expanded','true')
  peek.className='peek '+b.dataset.network
  peek.innerHTML=socialCard(b.dataset.network)
  peek.hidden=false
  const r=b.getBoundingClientRect(),w=peek.offsetWidth,h=peek.offsetHeight
  const left=r.right+w+16<=innerWidth?r.right+6:r.left>w+16?r.left-w-6:(innerWidth-w)/2
  const top=innerWidth<720?(r.top>h+16?r.top-h-6:r.bottom+6):r.top+(r.height-h)/2
  peek.style.left=left+'px'
  peek.style.top=Math.max(8,Math.min(top,innerHeight-h-8))+'px'
  peek.querySelector('button').onclick=close
 }
 for(const b of app.querySelectorAll('.socialRow')){
  b.onpointerenter=e=>{if(e.pointerType==='mouse')open(b)}
  b.onpointerleave=e=>{if(e.pointerType==='mouse')leave()}
  b.onclick=()=>active===b?close():open(b)
  b.onfocus=()=>{if(b.matches(':focus-visible')&&matchMedia('(hover:hover)').matches)open(b)}
 }
 peek.onpointerenter=()=>clearTimeout(timeout)
 peek.onpointerleave=e=>{if(e.pointerType==='mouse')leave()}
 const ctrl=new AbortController(),opts={capture:true,signal:ctrl.signal}
 const outside=e=>{if(active&&!peek.contains(e.target)&&!active.contains(e.target))close()}
 document.addEventListener('pointerdown',outside,opts)
 document.addEventListener('focusin',outside,opts)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()},opts)
 window.addEventListener('resize',close,opts)
 window.addEventListener('scroll',e=>{if(!peek.contains(e.target))close()},opts)
 return ()=>{close();ctrl.abort()}
}
let clearSocial
function render(y=0){
 disposeBooth()
 clearSocial?.();clearSocial=null
 if(pop.open)pop.close()
 if(gate.open)gate.close()
 const page=location.hash.slice(1)
 if(page==='seller')sellerPage()
 else if(page==='booth')photoBooth(app)
 else if(page==='travel')boardPage()
 else if(page==='lab')lab()
 else if(/^item-[0-8]$/.test(page))product(+page.slice(-1))
 else shop()
 document.title=(app.querySelector('h1')?.textContent||'Kianna')+' · QiiiQiii’s Store'
 scrollTo(0,y)
}
history.scrollRestoration='manual'
window.onpopstate=e=>render(e.state?.y||0)
const photos=['横滨中华街的灯刚亮起来。','把喜欢的东西都放进同一张照片里。','草莓灯、粉格子，还有挂满小伙伴的包。','今天的配色是草莓牛奶。']
function sellerPage(){
 app.innerHTML=`<div class="row crumb"><h1>Kianna’s Space</h1><button onclick="home()">回到商店</button></div>
 <div class="switch"><button onclick="switchSide(false)">About me</button><button onclick="switchSide(true)">Posts (5)</button></div>
 <div class="space" id="space"><section tabindex="0" aria-label="店主介绍" class="side">
 <article><h3>About me　♡</h3>${profile()}<p>Hi，我是 QiiiQiii。白天研究商品、店铺和数字经济，出门喜欢拍街边的小店，也喜欢把零散想法做成小工具。</p></article>
 <article class="contact"><h3>Contact Me　/　联系店主</h3><a href="mailto:2799854043@qq.com"><b>✉ Email</b>2799854043@qq.com</a>${socialRow('ig','Instagram')}${socialRow('red','小红书')}</article>
 <article><h3>My tags　/　个性签</h3><p class="tags">${['Curious','Creative','Vivid','Detail lover','Visual thinker','Gadget collector'].map(t=>'<span># '+t+'</span>').join('')}</p></article>
 <article><h3>On repeat　/　喜欢的组合</h3>${['NCT WISH','NewJeans','KiiiKiii'].map((t,i)=>`<div class="artist"><i>♫</i> 0${i+1}　${t}</div>`).join('')}</article>
 <article><h3>Guestbook　/　留言簿</h3><p>想聊穿搭、项目或最近在听的歌？<br><a href="mailto:2799854043@qq.com">写封信给 Kianna</a></p></article></section>
 <section class="feed" tabindex="0" aria-label="照片帖子"><h3>Posts　/　我的相册　05</h3>
 ${puriPost()}${photos.map((caption,i)=>`<article id="post${i}"><div class="posthead"><img src="assets/images/kianna.webp" alt=""><b>Kianna<br><small>@QiiiQiii</small></b><small>第 ${i+1} 楼</small></div><a href="assets/images/post${i}.webp" target="_blank" rel="noopener"><img class="diary" src="assets/images/post${i}.webp" alt="${caption}"></a><p>${caption}</p><div class="reply"><button onclick="likePost(this,${i})">${localStorage['heart'+i]?'♥ 已喜欢':'♡ 喜欢'}</button><a href="mailto:2799854043@qq.com?subject=Kianna%20Post%200${i+1}">回帖给店主</a></div></article>`).join('')}</section></div>`
 wirePost()
 clearSocial=mountSocial()
}
function switchSide(right){space.classList.toggle('showFeed',right)}
function likePost(b,i){const k='heart'+i;if(localStorage[k])delete localStorage[k];else localStorage[k]=1;b.textContent=localStorage[k]?'♥ 已喜欢':'♡ 喜欢'}
const toolList=[]
function lab(){
 app.innerHTML=`<div class="row crumb"><h1>AI Tool Dock</h1><button onclick="home()">回到商店</button></div><section class="lab"><img src="assets/images/3.webp" alt="迷你电脑"><div>${toolList.length?toolList.map(t=>`<a href="${t.url}">${t.name}</a>`).join(''):'<small>COMING SOON</small><h2>工具准备中</h2><p>第一款小工具还没上架。先看看我参与的 AI 项目吧。</p><button onclick="detail(3)">花生 AI</button> <button onclick="detail(2)">猫咪私教</button>'}</div></section>`
}
function gallery(i){
 const [name]=facts[i]
 const slides=[['商品封面',i+'.webp']]
 if(i===5) ['毕业花束','毕业典礼','树荫下的学士帽','我的毕业大头贴'].forEach((label,j)=>slides.push([label,'grad'+(j+1)+'.webp']))
 else if(i===8) photos.forEach((label,j)=>slides.push([label,'post'+j+'.webp']))
 if(slides.length===1)return '<div class="album coverOnly"><img src="'+i+'.webp" alt="'+name+'的数码商品封面"></div>'
 const frame=(s,j,mini)=>'<img draggable="false" src="'+s[1]+'" alt="'+(mini?'':j?s[0]:name+'的数码商品封面')+'">'
 return '<section class="album" aria-label="商品图册"><div class="reel" tabindex="0">'+slides.map((s,j)=>'<div class="slide">'+frame(s,j,false)+'</div>').join('')+'</div><div class="turn"><button aria-label="上一张">上一张</button><span aria-live="polite"></span><button aria-label="下一张">下一张</button></div><div class="thumbs">'+slides.map((s,j)=>'<button aria-label="第'+(j+1)+'张 '+s[0]+'">'+frame(s,j,true)+'</button>').join('')+'</div></section>'
}
function mountGallery(){
 const reel=app.querySelector('.reel'), thumbs=[...app.querySelectorAll('.thumbs button')], count=thumbs.length
 if(!reel)return
 let n=0
 function show(k){
  n=(k+count)%count
  reel.style.setProperty('--offset',-100*n+'%')
  thumbs.forEach((b,j)=>{b.setAttribute('aria-pressed',n===j);reel.children[j].setAttribute('aria-hidden',n!==j)})
  app.querySelector('.turn span').textContent=(n+1)+' / '+count
 }
 thumbs.forEach((b,j)=>b.onclick=()=>show(j))
 app.querySelectorAll('.turn button').forEach((b,j)=>b.onclick=()=>show(n+(j?1:-1)))
 reel.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(n+(e.key==='ArrowRight'?1:-1))}}
 reel.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  reel.setPointerCapture(e.pointerId)
  const x=e.clientX
  reel.classList.add('swiping')
  reel.onpointermove=a=>reel.style.setProperty('--dx',(a.clientX-x)+'px')
  reel.onlostpointercapture=a=>{
   reel.onpointermove=null;reel.classList.remove('swiping');reel.style.removeProperty('--dx')
   let dx=a.clientX-x
   show(n+(a.type==='pointerup'&&Math.abs(dx)>32?Math.sign(-dx):0))
  }
  reel.onpointerup=a=>{reel.onlostpointercapture(a);reel.onlostpointercapture=null}
 }
 show(0)
}
function product(i){
 const [name,sub,role,period,highlight,work,note,related]=facts[i]
 const opts=i===0?['Coquette','Corpcore','Mob Wife','Back to School']:['西部度假','浪漫','精致浪漫','华丽','休闲','潮酷','中东华丽','日韩']
 app.innerHTML=`<div class="crumb"><button onclick="home()">Shop</button> / ${items[i][0]} / NO. 00${[2,3,4,5,6,1,7,8,9][i]}</div>
 <article class="sheet"><div class="lead">${gallery(i)}<div><small>QiiiQiii's Store　/　${items[i][0]}</small><h1>${name}</h1><p>${sub}</p>${money(i)}<p class="fine">趣味标价 · 收藏免费</p><div class="spec"><div>ROLE<b>${role}</b></div><div>${[0,1,5].includes(i)?'PERIOD':'EDITION'}<b>${period}</b></div></div><div class="buy">${add(i)}<button onclick="bagView()">查看购物袋</button></div></div></div>
 <details open><summary>ITEM DESCRIPTION　/　${i<2?'实习经历':'内容详情'}</summary><ul>${work.split('|').map(t=>'<li>'+t+'</li>').join('')}</ul>
 ${i<2?'<div class="row styles"><button onclick="cycle(-1)">上一组</button><b id="channel"></b><button onclick="cycle(1)">下一组</button></div>':''}</details>
 <details open><summary>SPECIFICATIONS　/　商品规格</summary><div class="spec">${[[i<2?'TEAM':'COLLECTION',sub],['ROLE',role],['HIGHLIGHTS',highlight],['SELLER','李琦 Kianna']].map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')}</div></details>
 <details open><summary>SELLER’S NOTE　/　店主附言</summary><p>${note}</p></details></article>
 <h2 class="collection">Related Searches · 相关推荐</h2>
 <section class="related">${related.map(j=>`<button onclick="detail(${j})"><img src="assets/images/${j}.webp" alt=""><b>${facts[j][0]}</b>${money(j)}</button>`).join('')}</section>`
 mountGallery()
 if(i<2){let n=0;window.cycle=d=>{n=(n+d+opts.length)%opts.length;channel.textContent=(n+1)+' / '+opts[n]};cycle(0)}
}
function bagView(){modal('SHOPPING BAG / '+bag.length,'<h2>My Bag ♡</h2>'+bag.map(i=>'<div class=row><button onclick="detail('+i+')">'+items[i][1]+'</button>'+money(i)+'<button onclick="toggle('+i+');bagView()">移除</button></div>').join('')+(bag.length?'<p>合计 ¥0.00 · 用好奇心结账</p><button class=pink onclick="receipt()">Check out · 生成小票</button>':'<p>购物袋空空的，去挑一件喜欢的物件吧。</p>')+'<button onclick="pop.close();home()">继续逛店</button>')}
function receipt(){let c=document.createElement('canvas');c.width=660;c.height=440+bag.length*92;let g=c.getContext('2d');g.fillStyle='#fff9f1';g.fillRect(0,0,660,c.height);g.fillStyle='#ea3985';g.font='italic bold 52px Georgia';g.fillText('QiiiQiii’s Store',130,88);g.fillStyle='#303954';g.font='24px monospace';g.fillText('RECEIPT   /   '+new Date().toLocaleDateString(),50,152);bag.forEach((i,n)=>{g.fillText('0'+(n+1)+'  '+items[i][1],50,230+92*n,550);g.fillText('    ¥ '+items[i][3],50,265+92*n)});g.fillText('TOTAL                        ¥0.00',50,c.height-140);g.fillText('PAID WITH CURIOSITY  ♡',50,c.height-70);let url=c.toDataURL();modal('THANK YOU!','<img style="max-height:55vh" src="'+url+'" alt="收藏小票"><a download="assets/images/QiiiQiii-receipt.png" href="'+url+'">保存 PNG 小票</a><button onclick="bagView()">返回购物袋</button>')}
let pins=JSON.parse(localStorage.pins||'[{"x":0.12,"y":0.15,"r":-7,"t":"Japan ♡\\n想去的地方"},{"x":0.58,"y":0.42,"r":6,"t":"Seoul ☆\\n下一张明信片"}]'),selected=-1
function save(){try{localStorage.pins=JSON.stringify(pins)}catch{alert('浏览器空间不足，请删除部分照片后再保存。')}}
function boardPage(){scrollTo(0,0);clearTimeout(timer);app.innerHTML='<h2>Travel Map</h2><p>照片和便签仅保存在本机浏览器。拖动图钉卡片调整位置，点选后可旋转或删除。</p><div class=tools><button onclick="upload.click()">＋ 照片</button><input hidden type=file accept="image/*" id=upload><button onclick="note()">＋ 便签</button><button onclick="pin({t:&quot;⭐&quot;})">＋ 星星贴纸</button><button id=rotate>旋转</button><button id=removePin>删除</button></div><div class=feltFrame><div class=board id=board></div></div>'
upload.onchange=async()=>{if(!upload.files[0])return;try{let im=await createImageBitmap(upload.files[0]),c=document.createElement('canvas'),k=Math.min(1,900/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);pin({img:c.toDataURL('image/jpeg',.8)})}catch{alert('请换一张 JPG 或 PNG 图片')}};rotate.onclick=()=>{if(pins[selected]){pins[selected].r+=10;draw();save()}};removePin.onclick=()=>{if(pins[selected]){pins.splice(selected,1);selected=-1;draw();save()}};draw()}
function pin(o){selected=pins.push({...o,x:.32,y:.25,r:-4})-1;draw();save()}
function note(){modal('TRAVEL NOTE','<textarea rows=4 maxlength=70 placeholder="写下旅行故事…" id=memo></textarea><button onclick="if(memo.value.trim()){pin({t:memo.value});pop.close()}">钉上便签</button>')}
function draw(){board.replaceChildren();rotate.disabled=removePin.disabled=selected<0;pins.forEach((p,i)=>{let el=document.createElement('button');board.append(el);el.className='pin'+(i===selected?' selected':'');if(p.img){let im=new Image;im.src=p.img;el.append(im);el.style.background='white';im.onload=place}else el.textContent=p.t
function place(){el.style.left=p.x*(board.clientWidth-el.offsetWidth)+'px';el.style.top=p.y*(board.clientHeight-el.offsetHeight)+'px';el.style.transform='rotate('+p.r+'deg)'}place()
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);selected=i;rotate.disabled=removePin.disabled=false;board.querySelectorAll('button').forEach(b=>b.classList.remove('selected'));el.classList.add('selected');el.style.zIndex=Date.now()%10000000;let x=e.clientX-el.offsetLeft,y=e.clientY-el.offsetTop;let clamp=v=>Math.max(0,Math.min(1,v));el.onpointermove=a=>{p.x=clamp((a.clientX-x)/(board.clientWidth-el.offsetWidth));p.y=clamp((a.clientY-y)/(board.clientHeight-el.offsetHeight));place()};el.onlostpointercapture=()=>{el.onpointermove=null;save()}}})}
window.onresize=()=>{if(document.querySelector('#board'))draw()}
gate.oncancel=()=>sessionStorage.entered="yes";sessionStorage.entered||location.hash?render():intro()
