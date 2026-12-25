/*!
Knowledge Island Home | Code only
MIT License

Copyright (c) 2026 cyr

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

# 知识小岛美术素材使用条款

作者为 cyr。以下条款适用于 cyr 有权许可的知识小岛插画及 Logo，包括伙伴肖像、封面、嵌入 styles.css 的相应图像，以及项目截图中呈现的这些素材。

仅允许随知识小岛（Knowledge Island Home）插件使用和分发这些素材，包括随插件源码及配套文档一同提供。未经另行授权，不得单独使用、提取后另行分发或用于其他产品。代码的 MIT 许可不涵盖上述素材。第三方素材遵循各自的授权条款。

# Knowledge Island Home artwork terms

These terms cover the illustrations and logo that cyr is authorized to license, including companion portraits, cover art, corresponding images embedded in styles.css, and those assets as shown in project screenshots.

You may use and distribute this artwork only with the Knowledge Island Home plugin, including its source distribution and accompanying documentation. Separate use, redistribution of extracted assets, and use in other products require separate permission. The MIT license for the code excludes this artwork. Third-party materials remain subject to their own terms.

Third-party notice for any retained portions of animal-island-ui
MIT License

Copyright (c) 2026 guokaigdg

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const {Plugin,ItemView,Modal,Notice,PluginSettingTab,Setting,TFolder,TFile,setIcon}=require('obsidian')
const TYPE='knowledge-island-public-home'
const pets=['rabbit','fox','owl','dog','cat','bear','penguin','hamster','squirrel','panda','deer','otter'],colors=['mint','blue','peach','lilac']
const petNames=['兔子','狐狸','猫头鹰','小狗','猫咪','小熊','企鹅','仓鼠','松鼠','熊猫','小鹿','水獭']
function layoutPreview(p,host,initial,title,cards,modules,select){
 const t=p.t,choices=[t('目录优先','Folders'),t('伙伴优先','Animals'),t('笔记优先','Notes')]
 const descriptions=[t('目录排在前面，伙伴在卡片右侧。','Folders come first, with portraits on the right.'),t('伙伴在目录上方探出头，登岛后点头像就能换伙伴。','Larger portraits sit above the folder names.'),t('最近活动排在目录前，方便接着读写。','Recent activity appears above your folders.')]
 const tabs=el('div','kg-tabs'),note=el('div','kg-caption'),frame=el('div','kg-viewport'),page=el('div','kg-page')
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label',t('首页布局','Home layout'))
 note.setAttribute('aria-live','polite')
 frame.setAttribute('aria-hidden','true');page.inert=true
 frame.append(page);host.append(tabs,note,frame)
 const v=p.app.vault,base=indexVault(v,p.s),items=cards||base.list
 const sample=!items.length
 const list=sample?[t('读书笔记','Books'),t('旅行计划','Travel'),t('灵感手帐','Ideas'),t('课程资料','Courses')].map(path=>({path})):items
 const d={...base,list:list.map(x=>({...x,count:x.count??base.counts.get(x.path)??0}))}
 const resize=()=>{const scale=frame.clientWidth/1140;if(!scale)return
  page.style.transform='scale('+scale+')'
  frame.style.height=Math.ceil(page.scrollHeight*scale)+'px'
 }
 const render=i=>{
  Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  note.textContent=descriptions[i]+(sample?t('（示例目录）',' (Sample folders)'):'')
  const s={...p.s,...modules,layout:i,recent:i===2||modules.recent,island:title.trim(),partners:cards?[]:p.s.partners}
  const preview={app:p.app,t,s}
  Home.prototype.render.call({app:p.app,p:preview,contentEl:page,mode:0,getDisplayText:()=>s.island||t('知识小岛','Knowledge Island')},d)
  resize();frame.scrollTop=0
 }
 choices.forEach((label,i)=>tabs.append(button(label,()=>{select(i);render(i)})))
 render(initial)
 const observer=new ResizeObserver(resize);observer.observe(frame);observer.observe(page)
 return ()=>observer.disconnect()
}
function chooseLayout(p,done=()=>{}){
 let value=p.s.layout,stop
 const modal=new Panel(p,p.t('预览首页布局','Preview home layout'),(c,close)=>{
  modal.modalEl.classList.add('ki-guide-shell','kg-wide')
  c.classList.add('kih','ki-frame','ki-guide')
  stop=layoutPreview(p,c,value,p.s.island||'',null,p.s,i=>value=i)
  const foot=el('div','kg-foot')
  foot.append(button(p.t('取消','Cancel'),close,'kg-back'),button(p.t('应用布局','Apply layout'),async()=>{
   const state={...p.s,layout:value,recent:value===2||p.s.recent}
   await p.saveData(state);p.s=state;p.refresh();close()
  },'ki-primary'));c.append(foot)
 })
 modal.onClose=()=>{stop?.();modal.contentEl.empty();done()}
 modal.open()
}
function picker(p,selected,change){
 const grid=el('div','ki-picker')
 pets.forEach((id,i)=>{
  const b=button('',()=>{
   for(const x of grid.children)x.setAttribute('aria-pressed',String(x===b))
   return change(id)
  })
  b.dataset.pet=id
  b.setAttribute('aria-pressed',String(id===selected))
  b.append(pet(id),el('small','',p.t(petNames[i],id)))
  grid.append(b)
 })
 return grid
}
const defaults={cottage:true,season:"auto",light:"auto",diary:true,diaryFolder:null,layout:1,partners:[],auto:true,language:'auto',name:'',limit:6,manual:false,cards:[],pins:[],exclude:[],inbox:'',recent:true,favorites:true,quick:true}
function el(tag,cls='',text){
 const n=document.createElement(tag); n.className=cls
 if(text!==undefined)n.textContent=text
 return n
}
function button(label,action,cls=''){
 const b=el('button',cls,label);b.type='button'
 b.onclick=()=>Promise.resolve().then(action).catch(e=>new Notice(e.message))
 return b
}
// Coordinates follow the original transparent portraits. Only the facial features move.
const expressions={
 rabbit:[186,260,[[88,145,27,22,'#ffddbb'],[156,133,15,21,'#ffe0bd']],[[70,179],[176,157]],'blink'],
 fox:[225,260,[[94,141,26,13,'#f89d43']],[[81,162],[189,147]],'peek'],
 owl:[225,260,[[104,115,26,27,'#f5e6d4'],[181,108,21,25,'#f6e6d3']],[[70,149],[209,137]],'double'],
 dog:[260,251,[[114,93,23,21,'#ffbf70']],[[93,134],[218,112]],'wink'],
 cat:[202,260,[[91,133,32,14,'#ddccdb'],[168,119,20,14,'#dfcbd9']],[[74,161],[188,147]],'sleep'],
 bear:[224,260,[[98,117,27,14,'#ce8851'],[184,109,20,13,'#dd965b']],[[76,150],[204,136]],'peek'],
 penguin:[218,260,[[90,115,29,29,'#f9e6d5'],[182,108,21,27,'#fae7d8']],[[67,157],[204,140]],'double'],
 hamster:[227,260,[[86,111,27,23,'#ffcf82'],[175,105,20,23,'#ffda91']],[[68,149],[199,135]],'wink'],
 squirrel:[257,260,[[141,109,31,24,'#fff0d9'],[223,97,20,21,'#fff0d9']],[[125,149],[245,127]],'blink'],
 panda:[215,260,[[91,132,25,14,'#564c4e'],[180,122,21,12,'#5e5152']],[[68,171],[202,154]],'drowsy'],
 deer:[222,260,[[104,158,28,17,'#ffe1c1'],[184,141,21,22,'#ffe1c1']],[[101,181],[197,160]],'shy'],
 otter:[243,260,[[99,98,24,19,'#bc7b60'],[190,80,21,20,'#bf8064']],[[63,145],[213,131]],'laugh']
}
const ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x))
const beat=(t,a,b,c,d)=>ease((t-a)/(b-a))*ease((d-t)/(d-c))
function performer(node,id){
 const [w,h]=expressions[id]
 const c=document.createElement('canvas');c.width=2*w;c.height=2*h
 c.className='ki-emote';c.setAttribute('aria-hidden','true');node.append(c)
 const g=c.getContext('2d');g.scale(2,2);g.lineCap='round';g.lineJoin='round'
 const brush=(x,y,x2,y2,...colors)=>{
  const z=g.createLinearGradient(x,y,x2,y2);colors.forEach((col,i)=>z.addColorStop(i/(colors.length-1),col));return z
 }
 const fill=(d,col)=>{g.fillStyle=col;g.fill(new Path2D(d))}
 const stroke=(d,col,r)=>{g.strokeStyle=col;g.lineWidth=r;g.stroke(new Path2D(d))}
 function oval(x,y,a,b,color,ang=0){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,a,b,ang,0,Math.PI*2);g.fill()
 }
 function fade(x,y,a,b,color,core=.7,rotation=0){
  g.save();g.translate(x,y);g.rotate(rotation);g.scale(a,b)
  const f=g.createRadialGradient(0,0,0,0,0,1)
  f.addColorStop(0,color);f.addColorStop(core,color);f.addColorStop(1,color+'00')
  oval(0,0,1,1,f);g.restore()
 }
 function blush(x,y,n){
  g.save();g.globalAlpha=.55*n;fade(x,y,19,12,'#ff8270',.2)
  g.globalAlpha=.75*n;for(let k=-1;k<=1;k++)stroke('M'+(x+k*5-1)+' '+(y+3)+'l3 -6','#e57966',1.6)
  g.restore()
 }
 function iris(x,y,rx,ry,green=false){
  oval(x,y,rx,ry,brush(x,y-ry,x,y+ry,'#261b18',green?'#56753b':'#3d2118',green?'#afc65e':'#85543a'))
  oval(x,y-ry*.23,rx*.72,ry*.71,'#2d1c19')
  oval(x-3,y-3.4,2.8,2.8,'#fffaf1')
  oval(x+3,y+4.5,1,1,'#ffffedb0')
 }
 function fox(t){
  const close=beat(t,.19,.31,.57,.74),brow=beat(t,.02,.15,.71,.89),smile=beat(t,.14,.33,.58,.93)
  // The original closed eyelid is the endpoint of the wink.
  g.save()
  g.globalAlpha=1-ease((close-.83)/.17)
  fade(93,141,30,11,'#fb9d46',.8)
  fade(94,124,28,7,'#fa9d47',.82,.36)
  const lid=1-close
  g.save();g.translate(94,141);g.rotate(.095);g.scale(1,Math.max(.015,lid))
  const rim='M-21 -12 Q-3 -11 21 -5 Q22 17 4 17 Q-18 18 -21 -12Z'
  g.save();g.clip(new Path2D(rim))
  fill(rim,brush(0,-12,0,17,'#c8956a','#fff9e8','#ffe7ce'))
  iris(5,1,12,15)
  g.restore();g.restore()
  const y=129+14*close
  stroke('M73 '+y+' Q92 '+(129+close*1)+' 115 '+(138+6*close),brush(0,129,0,144,'#7c4320','#45261c'),5)
  g.restore()
  fade(94,124,28,6,'#fc9e49',.72,.37)
  g.save();g.translate(0,-7*brow)
  stroke('M80 118 Q88 115 115 130','#be6024',2.6)
  g.restore()
  blush(75,163,smile);blush(188,153,smile*.62)
  g.save();g.globalAlpha=smile
  stroke('M125 161 Q136 175 156 162','#894024',2.4)
  g.restore()
  return [3*brow-8*smile,3*smile]
 }
 function dog(t){
  const eager=beat(t,0,.16,.22,.41),mouth=beat(t,.155,.32,.76,.92)
  const tongue=beat(t,.235,.41,.7,.865),pant= Math.sin((t-.4)*Math.PI*12)*beat(t,.36,.44,.67,.79)
  g.save()
  // Fur-coloured muzzle with a separate jaw, inside lip and rounded tongue.
  g.beginPath();g.moveTo(118,112);g.quadraticCurveTo(142,102,155,110);g.quadraticCurveTo(167,116,181,106);g.lineTo(205,111);g.lineTo(201,162);g.quadraticCurveTo(169,175,132,174);g.closePath();g.clip()
  fade(166,140,42,37,'#ffe6c9',.79,-.14)
  fade(168,153,32,22,'#ffe4c4',.76)
  fill('M141 149 Q163 146 188 142 L183 163 Q178 169 158 168Z',brush(0,147,0,169,'#ffe4c400','#ffe2c0','#ffdfbb','#e9c39d'))
  fade(167,156,29,14,'#ffe0bb',.25)
  g.restore()
  g.save();g.translate(165,119);g.rotate(-.11)
  const edge='M-30 -1 Q-26 9 -11 6 Q-3 4 0 0 Q7 8 18 5 Q27 3 30 -4'
  g.save();g.scale(1,Math.max(.01,mouth))
  const cavity='M-27 0 Q-12 8 0 2 Q11 9 24 3 C23 13 18 33 1 34 C-15 34 -20 13 -27 0Z'
  fill(cavity,brush(0,-1,0,30,'#542519','#a14434','#e9796d'))
  g.restore()
  stroke(edge,'#733920',2.25)
  if(tongue>0){
   g.save();g.translate(1,8);g.rotate(.085*pant);g.scale(.72+.28*tongue,tongue*(1+.105*pant))
   const d='M-17 5 C-19 -1 -9 -4 0 -3 Q17 -4 19 8 C24 25 21 39 7 41 C-11 44 -12 22 -17 5Z'
   g.shadowBlur=6;g.shadowColor='#7833216b';g.shadowOffsetY=3
   fill(d,brush(0,-3,0,41,'#b5483e','#ee7568','#ff9588','#e97467'))
   g.shadowColor='transparent';g.clip(new Path2D(d));fade(12,21,9,19,'#ffab92',0,-.19)
   stroke('M-1 1 Q4 10 4 22',brush(0,0,0,22,'#c45649','#d35e5566'),2)
   g.restore()
  }
  g.restore()
  blush(91,134,mouth*.6)
  return [10*eager-3*mouth+1.9*pant,4*mouth+1.8*pant]
 }
 function cat(t,side){
  const glance=beat(t,.02,.17,.35,.5),turn=beat(t,.3,.51,.72,.94),blink=beat(t,.34,.42,.54,.64)
  const smug=beat(t,.29,.54,.76,.99)
  function eye(x,y,r,ang){
   g.save();g.translate(x,y);g.rotate(ang);g.scale(r,r)
   fade(-1,-3,40,18,'#d5c1d0',.85)
   fade(-1,-5,36,13,'#d6c2d1',.93)
   fade(1,6,32,13,'#f4e4df',.77)
   const k=1-blink,top= -9-5*glance+3*turn
   const rim='M-25 '+top+' Q-5 '+(top+2)+' 24 '+top+' Q23 13 2 13 Q-17 14 -25 '+top
   g.save();g.scale(1,Math.max(.01,k));g.clip(new Path2D(rim))
   fill(rim,brush(0,-10,0,13,'#a27d66','#eee1d0','#fff2e2'))
   iris(11*(1-glance-turn)+side*(glance*8-turn*9),-3,11,14,true)
   g.restore()
   const y0=top*k+4*blink
   stroke('M-29 '+(y0-4)+' Q-26 '+(y0+3)+' -18 '+(y0+2)+' Q0 '+(y0+4+7*blink)+' 25 '+y0,brush(0,y0-2,0,y0+5,'#3b2221','#573335','#2a1618'),5.2)
   g.restore()
  }
  eye(92,131,1,-.09);eye(168,118,.72,-.23)
  blush(75,161,smug*.9);blush(188,146,smug*.65)
  g.save();g.globalAlpha=smug
  fade(145,149,19,9,'#fbe4d7',.8)
  stroke('M130 148 Q137 154 145 144 Q155 151 160 141','#703934',2.15)
  g.restore()
  return [side*(-3*glance+8*turn),8*turn]
 }
 function other(t,side){
  const a=beat(t,.03,.25,.64,.98),b=beat(t,.26,.46,.65,.88)
  const hop=(s,e)=>{const u=clamp((t-s)/(e-s));return 4*u*(1-u)}
  const wave=Math.sin(t*4*Math.PI)*a
  function lids(k,curve){
   if(!k)return
   for(const [x,y,rx,ry,col] of expressions[id][2]){
    g.save();g.translate(x,y);g.rotate(-.1)
    g.globalAlpha=ease(k/.55)
    const r=id==='owl'?1.07:1.22
    const gap=ry*Math.max(0,1-k*1.25)
    g.beginPath();g.rect(-rx*1.5,-ry*1.5,rx*3,ry*1.5-gap);g.rect(-rx*1.5,gap,rx*3,ry*1.5-gap);g.clip()
    fade(0,0,rx*r,ry*r,col,.85)
    g.globalAlpha=ease((k-.68)/.2)
    stroke('M'+(-rx*.79)+' 0 Q0 '+(rx*curve)+' '+(rx*.79)+' 0','#553125',4.7)
    g.restore()
   }
  }
  function wake(k){
   if(!k)return
   for(const [x,y,rx,ry,col] of expressions[id][2]){
    g.save();g.translate(x,y);g.rotate(-.11);g.globalAlpha=ease(k/.55)
    fade(0,0,rx*1.24,ry*1.25,col,.83)
    g.scale(1,Math.max(.01,k));iris(0,0,rx*.6,id==='bear'?14:10);g.restore()
   }
  }
  function cheeks(k){for(const [x,y] of expressions[id][3])blush(x,y,k)}
  switch(id){
   case 'rabbit':{
    const wonder=beat(t,.05,.21,.39,.55)
    oval(139,168,4+2*wonder,6+3*wonder,brush(138,162,139,176,'#733025','#ee9072'),.18)
    lids(beat(t,.48,.57,.7,.82),-.6);cheeks(b)
    return [-side*6*wonder+3*b,10*hop(.37,.68)+4*hop(.69,.89)]
   }
   case 'owl':{
    lids(beat(t,.12,.18,.21,.27)+beat(t,.45,.5,.56,.63),.4)
    const glint=beat(t,.63,.77,.8,.93)
    g.globalAlpha=glint*.85
    for(const [x,y] of [[102,112],[183,104]]){g.save();g.beginPath();g.arc(x,y,26,0,2*Math.PI);g.clip();g.translate(x+((t-.63)*210-30),y);stroke('M-12 24L9 -24','#fffdf2',4);g.restore()}
    g.globalAlpha=1
    return [side*(10*a-15*b),3*b]
   }
   case 'bear':
    wake(beat(t,.07,.27,.48,.65));cheeks(b)
    g.globalAlpha=b;stroke('M136 140Q151 156 167 137','#713c27',3);g.globalAlpha=1
    return [4*a-5*b,6*a-11*b]
   case 'penguin':{
    const joy=beat(t,.08,.23,.72,.94)
    g.globalAlpha=joy;oval(144,150,16,11,'#f18978');g.globalAlpha=1
    lids(beat(t,.35,.44,.64,.74),-.69)
    return [10*wave,6*Math.abs(wave)]
   }
   case 'hamster':{
    const nibble=(.5+.5*Math.sin(13*Math.PI*t))*a
    for(const [x,y] of expressions[id][3]){g.globalAlpha=.68*a;fade(x,y,21+nibble*5,18+nibble*3,'#ffb499',.52)}
    g.globalAlpha=a
    fade(141,146,15,10,'#ffedd1',.8)
    oval(141,145,7,2+4*nibble,'#803929')
    for(const x of [136,145])oval(x,141+nibble*2,4.6,7,'#fffaf0')
    g.globalAlpha=1
    return [side*4*a,3*nibble]
   }
   case 'squirrel':
    cheeks(a);lids(beat(t,.47,.55,.67,.78),-.55)
    return [-6*side*a+10*side*b,15*hop(.19,.5)+6*hop(.53,.76)]
   case 'panda':{
    wake(beat(t,.24,.38,.44,.56)+beat(t,.6,.71,.76,.91)*.75)
    oval(145,159,8+2*a,12+4*a,brush(145,145,145,173,'#663023','#e87665'))
    return [8*a-5*b,-5*a+11*b]
   }
   case 'deer':
    cheeks(a);lids(beat(t,.32,.46,.62,.79),.45)
    return [-side*8*b,-6*b+2*a]
   case 'otter':{
    const laugh=a*(.5+.5*Math.sin(8*Math.PI*t))
    cheeks(a);g.globalAlpha=a;oval(151,156-laugh*3,14+2*laugh,8+3*laugh,'#ff9584');g.globalAlpha=1
    return [5*wave,8*laugh]
   }
  }
 }
 const render=(t,side=1)=>{
  g.clearRect(0,0,w,h)
  const [angle,rise]=id==='fox'?fox(t):id==='dog'?dog(t):id==="cat"?cat(t,side):other(t,side)
  node.style.translate=rise?'0px '+(-rise/h*100)+'%':'';node.style.rotate=angle?angle+'deg':''
 }
 render(0)
 let af=0,started=0
 const duration={fox:1410,dog:2130,cat:2310,owl:1980,hamster:1740,panda:2180,otter:1520}[id]||1600
 function play(side=1,force=false){
  if(!node.isConnected||node.closest('[inert]')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  if(af&&!force)return
  cancelAnimationFrame(af)
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
  started=performance.now()
  function tick(now){
   if(!node.isConnected){af=0;render(0);return}
   const t=clamp((now-started)/duration)
   render(reduce?(t<.68?.52:0):t,side)
   af=t<1?requestAnimationFrame(tick):0
  }
  af=requestAnimationFrame(tick)
 }
 return {play,render}
}
const clamp=x=>Math.min(1,Math.max(0,x))

function expression(node,id){
 if(!expressions[id])return node
 let actor
 const getActor=()=>actor||(actor=performer(node,id))
 if(['fox','dog','cat'].includes(id))getActor()
 let side=1
 node.addEventListener('pointerenter',e=>{
  const r=node.getBoundingClientRect();side=e.clientX<r.left+r.width/2?-1:1
  if(e.pointerType!=='touch')getActor().play(side)
 })
 node.addEventListener('pointerdown',()=>getActor().play(side))
 node.kiReact=()=>getActor().play(side)
 return node
}
function pet(id,cls='ki-portrait'){return expression(el('span',cls+' pet-'+id),id)}
function blocked(path,excluded){
 return path.split('/').some(s=>s.startsWith('.'))||excluded.some(x=>x&&(path===x||path.startsWith(x+'/')))
}
// Cache metadata only, keyed by vault. An exclusion change always starts a fresh index.
const vaultIndexes=new WeakMap()
function invalidateIndex(v){vaultIndexes.delete(v)}
function indexVault(v,s){
 const key=JSON.stringify(s.exclude)
 let base=vaultIndexes.get(v)
 if(!base||base.key!==key){
  const roots=new Map(),files=[],counts=new Map(),byPath=new Map()
  for(const f of v.getRoot().children)if(f instanceof TFolder&&!blocked(f.path,s.exclude))roots.set(f.path,{path:f.path,count:0,time:0})
  for(const f of v.getMarkdownFiles()){
   if(blocked(f.path,s.exclude))continue
   files.push(f);byPath.set(f.path,f)
   const root=roots.get(f.path.slice(0,f.path.indexOf('/')))
   if(root&&f.path.includes('/')){root.count++;root.time=Math.max(root.time,f.stat.mtime)}
   for(let n=f.path.indexOf('/');n>=0;n=f.path.indexOf('/',n+1)){
    const folder=f.path.slice(0,n);counts.set(folder,(counts.get(folder)||0)+1)
   }
  }
  const all=[...roots.values()].sort((a,b)=>b.time-a.time||a.path.localeCompare(b.path))
  base={key,files,counts,byPath,all,cache:{}};vaultIndexes.set(v,base)
 }
 const custom=s.cards.filter(c=>!blocked(c.path,s.exclude)&&v.getAbstractFileByPath(c.path))
 const list=custom.slice(0,s.limit),seen=new Set(custom.map(c=>c.path))
 if(!s.manual&&list.length<s.limit)for(const folder of base.all){
  if(!seen.has(folder.path))list.push(folder)
  if(list.length===s.limit)break
 }
 return {...base,list}
}
function newest(d,key){
 if(d.cache[key])return d.cache[key]
 const best=[]
 for(const f of d.files){
  if(best.length===7&&best[6].stat[key]>=f.stat[key])continue
  let i=best.length
  while(i&&best[i-1].stat[key]<f.stat[key])i--
  best.splice(i,0,f);if(best.length>7)best.pop()
 }
 return d.cache[key]=best
}
function kbFiles(d,path){
 const cache=d.cache.folders||(d.cache.folders=new Map())
 if(cache.has(path))return cache.get(path)
 const files=d.files.filter(f=>f.path===path||f.path.startsWith(path+'/')).sort((a,b)=>b.stat.mtime-a.stat.mtime||a.path.localeCompare(b.path))
 if(cache.size>=12)cache.delete(cache.keys().next().value)
 cache.set(path,files)
 return files
}
function restoreSettings(saved){
 const s={...defaults,welcomed:!!saved,...saved}
 const path=x=>typeof x==='string'&&x.length>0
 for(const k of ['exclude','pins','postRead'])s[k]=[...new Set((Array.isArray(s[k])?s[k]:[]).filter(path))]
 for(const k of ['partners','cards'])s[k]=(Array.isArray(s[k])?s[k]:[]).filter(x=>path(x?.path)).map(x=>({...x}))
 s.partners=s.partners.filter(x=>pets.includes(x.id))
 for(const c of s.cards){if(!pets.includes(c.pet))delete c.pet;if(!colors.includes(c.color))delete c.color}
 if(![0,1,2].includes(s.layout))s.layout=1
 if(!Number.isInteger(s.limit)||s.limit<1||s.limit>12)s.limit=6
 for(const key of ['name','inbox','island'])if(typeof s[key]!=='string')s[key]=''
 if(!['en','zh','auto'].includes(s.language))s.language='auto'
 if(typeof s.diaryFolder!=='string')s.diaryFolder=null
 s.post={...postalDefaults,...saved?.post}
 if(s.post.scope!=null)s.post.scope=Array.isArray(s.post.scope)?s.post.scope.filter(path):[]
 return s
}
class Panel extends Modal{
 constructor(p,title,draw){super(p.app);this.draw=draw;this.title=title}
 onOpen(){this.contentEl.empty();this.contentEl.addClass('kih-dialog');this.contentEl.append(el('h2','',this.title));this.draw(this.contentEl,()=>this.close())}
 onClose(){this.contentEl.empty()}
}
const postalDefaults={enabled:true,age:30,scope:null,excerpt:false}
function localDay(){
 const n=new Date()
 return Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/86400000
}
function letters(p,d,day=localDay(),cfg=p.s.post){
 const options=cfg||postalDefaults
 const stamp=JSON.stringify([day,options.age,options.scope,new Date().getTimezoneOffset()])
 if(d.cache.mail?.stamp===stamp)return d.cache.mail.pool
 const pool=d.files.filter(f=>day-Math.floor((f.stat.mtime-new Date(f.stat.mtime).getTimezoneOffset()*60000)/86400000)>=options.age&&
 (!options.scope||options.scope.some(x=>x==='/'?!f.path.includes('/'):f.path.startsWith(x+'/')))).sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0)
 d.cache.mail={stamp,pool};return pool
}
function delivery(p,d,day,chosen){
 const pool=letters(p,d,day),s=p.s
 if(!pool.length)return {pool}
 const path=chosen||(s.postDay===day?s.postChoice:null)
 const f=pool.find(x=>x.path===path)||pool[day%pool.length]
 const matches=x=>f.path===x.path||f.path.startsWith(x.path+'/')
 const cards=[...d.list,...s.cards,...d.all].filter(matches).sort((a,b)=>b.path.length-a.path.length)
 const card=cards[0],binding=s.partners.filter(matches).sort((a,b)=>b.path.length-a.path.length)[0]
 const id=binding&&(!card||binding.path.length>=card.path.length)?binding.id:card?.pet||pets[Math.max(0,d.list.includes(card)?d.list.indexOf(card):d.all.indexOf(card))%pets.length]
 const who=Math.max(0,pets.indexOf(id))
 const age=day-Math.floor((f.stat.mtime-new Date(f.stat.mtime).getTimezoneOffset()*60000)/86400000)
 return {pool,f,id:pets[who],who,age,day,seen:s.postDay===day&&s.postRead?.includes(f.path),next:pool[(pool.indexOf(f)+1)%pool.length]?.path}
}
const voices=['我夹在书里的四叶草，今天从这一页掉了出来。','整理邮袋时，我发现这页还有个小折角。记得当时为什么折起来吗？','昨晚翻书，我在这一页多停了一会儿。也想请你看看。','我一路跑过小桥，把这页叼回来啦！边角有点皱，你别介意。','窗台上只有这页晒到了太阳。我替你看了一会儿，还不错。','先泡杯热茶，慢慢读吧。今天的邮局可以晚一点关门。','刚才差点在码头滑一跤，还好把信护在了怀里！','我把它和最喜欢的葵花籽藏在了一起。今天分你一半。','去树洞找松果，结果翻出了这篇笔记。原来你也会藏东西呀！','午觉醒来，我又读了一遍。要不要也给自己留五分钟？','沿着林间小路，我把这封信轻轻放在了你的桌上。','我把这页顶在头上游过小河，一滴水都没沾到！']
const englishVoices=['A pressed clover fell from this page today.','I found a folded corner in my mailbag. Remember why you marked it?','I lingered over this page last night.','I ran over the bridge with this page in my teeth!','This page found the sunniest spot on the windowsill.','Make some tea. The post office can stay open late.','I nearly slipped at the dock, but your letter is safe!','I kept this beside my best sunflower seeds.','I went looking for acorns and found your note.','I read this again after my nap. Take five minutes?','I brought this along the forest path for you.','I swam across the river without getting a drop on this letter!']
function postPane(p,d,preview=false){
 const t=p.t,section=el('section','km-section'),h=el('div','ki-heading')
 h.append(el('h2','',t('小岛来信','Island mail')),button(t('回顾设置','Settings'),()=>postOptions(p),'ki-all km-settings'))
 const body=el('div','km-box');section.append(h,body)
 const day=localDay(),mail=delivery(p,d,day)
 if(!mail.f){
  body.append(el('h3','',t('信箱暂时空着','No letters yet')),el('p','',t('没有符合条件的旧笔记。试试缩短间隔，或选择更多目录。','Try a shorter interval or more folders.')),button(t('调整回顾范围','Adjust filters'),()=>postOptions(p),'ki-primary'));return section
 }
 postBody(p,body,mail,false,preview)
 return section
}
function postBody(p,body,m,full,preview=false,redraw=null){
 const {f,id,who,age,day,next,pool}=m,s=p.s,t=p.t,future=day>localDay()
 const sender=t(['小兔','小狐狸','猫头鹰','小狗','小猫','小熊','小企鹅','仓鼠','松鼠','熊猫','小鹿','水獭'][who],id[0].toUpperCase()+id.slice(1))
 const date=new Date(day*86400000).toLocaleDateString(t('zh-CN','en-US'),{timeZone:'UTC',month:'short',day:'numeric'})
 const head=el('div','km-sender'),info=el('div')
 info.append(el('small','',date+' · '+(future?t('明日预览','Tomorrow'):full||m.seen?t('已读','Read'):t('未读','New'))),el('h3','',t(sender+'的来信','From '+sender)))
 head.append(pet(id,'km-stamp'),info);body.append(head)
 if(full)body.append(el('p','',t((s.name||'岛主')+'，见字好呀！','Hello, '+(s.name||'neighbor')+'!')),el('p','',t(voices[who],englishVoices[who])))
 const slip=button('',()=>full?open():showPost(p,day,f.path),'km-slip')
 slip.append(el('small','',(f.parent?.path==='/'?t('库的根目录','Vault root'):f.parent?.name||'')+' · '+t(age+' 天前编辑',age+' days ago')),el('strong','',f.basename+'　›'))
 body.append(slip)
 if(s.post?.excerpt&&!preview&&f.stat.size<1024*1024){
  p.app.vault.cachedRead(f).then(raw=>{
   if(!slip.isConnected||!p.s.post.excerpt||blocked(f.path,p.s.exclude))return
   const line=raw.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/,'').replace(/```[\s\S]*?```/g,'').replace(/!\[.*?\]\(.*?\)/g,'').replace(/[#*_`>]/g,'').replace(/\s+/g,' ').trim()
   if(line)slip.append(el('span','',line.slice(0,70)+(line.length>70?'…':'')))
  }).catch(()=>{})
 }
 const actions=el('div','km-actions')
 const open=()=>{if(!valid())return;redraw(null);return p.go(f.path)}
 function valid(){if(p.app.vault.getAbstractFileByPath(f.path)!==f||blocked(f.path,p.s.exclude)){new Notice(t('笔记已移动或隐藏，请重新打开来信。','Reopen mail to refresh.'));return false}return true}
 if(full){
  const questions=['现在再读，你会给这篇笔记添上哪一句话？','从那天到现在，有什么想法悄悄变了？','这篇笔记让你想起了哪段经历？']
  body.append(el('p','',t(questions[(day+who)%3],'What would you add to this note today?')))
  const pin=button('',async()=>{if(!valid())return
   p.s.pins=p.s.pins.includes(f.path)?p.s.pins.filter(x=>x!==f.path):[...p.s.pins,f.path];await p.save();sync()
  },'km-pin')
  function sync(){const yes=p.s.pins.includes(f.path);pin.textContent=yes?t('★ 取消收藏','★ Unpin'):t('☆ 加入收藏','☆ Pin');pin.setAttribute('aria-pressed',String(yes))}
  sync();actions.append(button(t('打开笔记 →','Open note →'),open,'ki-primary km-open'),pin)
 }else actions.append(button(m.seen?t('再读一遍','Read again'):t('拆开来信 →','Read letter →'),()=>showPost(p,day,f.path),'ki-primary km-read'))
 if(pool.length>1)actions.append(button(t('换一封 ↻','Another ↻'),async()=>{
  if(full)return redraw(next)
  await recordPost(p,day,next,false)
 },'km-next'))
 body.append(actions)
 if(!full)body.append(button(t('预览明天的来信 →','Preview tomorrow →'),()=>showPost(p,localDay()+1),'km-future'))
}
async function recordPost(p,day,path,read){
 if(day!==localDay())return
 const s=p.s
 if(s.postDay!==day){s.postDay=day;s.postRead=[]}
 s.postChoice=path
 if(read&&!s.postRead.includes(path))s.postRead.push(path)
 await p.save()
}
function showPost(p,day,path){
 const modal=new Panel(p,'',(c,close)=>{
  modal.modalEl.classList.add('km-shell')
  c.classList.add('kih','ki-frame')
  const draw=async chosen=>{
   if(chosen===null){close();return}
   const m=delivery(p,indexVault(p.app.vault,p.s),day,chosen)
   const body=el('div','km-box km-full');c.replaceChildren(body)
   if(!m.f){body.append(el('p','',p.t('没有符合条件的笔记。','No eligible notes.')));return}
   postBody(p,body,m,true,false,draw);c.scrollTop=0
   await recordPost(p,day,m.f.path,true)
  }
  draw(path).catch(e=>new Notice(e.message))
 })
 modal.open()
}
function postOptions(p,done=()=>{}){
 const t=p.t,v=p.app.vault,cfg={...p.s.post},dirs=v.getAllLoadedFiles().filter(f=>f instanceof TFolder&&f.path!=='/'&&!blocked(f.path,p.s.exclude)).map(f=>f.path).sort()
 const picked=new Set(cfg.scope||[]);let custom=!!cfg.scope
 const modal=new Panel(p,t('来信回顾设置','Mail settings'),(c,close)=>{
  const list=el('div','km-dirs'),count=el('p'),q=el('input','ki-input')
  const save=button(t('保存设置','Save'),async()=>{
   if(custom&&!picked.size)return
   p.s.post={...cfg,scope:custom?[...picked]:null};await p.save();close();done()
  },'ki-primary km-save')
  const data=indexVault(v,p.s)
  const update=()=>{
   cfg.scope=custom?[...picked]:null
   const n=letters(p,data,localDay(),cfg).length
   save.disabled=custom&&!picked.size
   count.textContent=save.disabled?t('请至少选择一个目录。','Choose a folder.'):t('当前有 '+n+' 篇笔记符合条件。',n+' eligible notes.')
   list.hidden=q.hidden=!custom
  }
  new Setting(c).setName(t('距上次编辑至少','Minimum time since edit')).addDropdown(x=>{for(const n of [7,30,90,180,365])x.addOption(String(n),t(n+' 天',n+' days'));x.setValue(String(cfg.age)).onChange(v=>{cfg.age=Number(v);update()})})
  new Setting(c).setName(t('显示笔记摘要','Show excerpts')).setDesc(t('仅在本机读取正文，最多显示 70 个字符。','Read locally, up to 70 characters.')).addToggle(x=>x.setValue(cfg.excerpt).onChange(v=>cfg.excerpt=v))
  new Setting(c).setName(t('只从指定目录寄信','Limit to selected folders')).setDesc(t('包含子目录，始终跳过已隐藏的目录。','Includes subfolders. Hidden folders are always skipped.')).addToggle(x=>x.setValue(custom).onChange(v=>{custom=v;update()}))
  q.placeholder=t('搜索文件夹','Search folders');q.setAttribute('aria-label',q.placeholder)
  function rows(){
   list.replaceChildren()
   for(const x of ['/',...dirs].filter(x=>x.toLowerCase().includes(q.value.toLowerCase()))){
    const lab=el('label'),check=el('input');check.type='checkbox';check.checked=picked.has(x)
    check.onchange=()=>{if(check.checked)picked.add(x);else picked.delete(x);update()}
    lab.append(check,el('span','',x==='/'?t('仅根目录中的笔记','Root-level notes only'):x));list.append(lab)
   }
  }
  q.oninput=rows;rows();c.append(q,list,count,save);update()
 })
 modal.open()
}

function diaryConfig(p){
 // Daily Notes settings are not part of the public API. If an enabled
 // integration is unreadable, never silently write to a different folder.
 const unavailable={unavailable:true,folder:'',format:'',template:''}
 let o=null
 try{
  const api=p.app.internalPlugins
  if(typeof api?.getPluginById!=='function')return unavailable
  const core=api?.getPluginById('daily-notes')
  if(core?.enabled){
   o=core.instance?.options
   if(!o||typeof o!=='object'||Array.isArray(o))return unavailable
   for(const k of ['folder','format','template'])if(o[k]!=null&&typeof o[k]!=='string')return unavailable
  }
 }catch{return unavailable}
 const folder=p.s.diaryFolder??(o?o.folder||'':p.t('日记','Journal'))
 return {folder:folder==='/'?'':folder.replace(/\/+$/,''),format:o?.format||'YYYY-MM-DD',template:o?.template||''}
}
function diaryPath(p,date){
 const {folder,format,unavailable}=diaryConfig(p)
 if(unavailable)return null
 const path=(folder?folder+'/':'')+date.format(format)+'.md'
 if(path.split('/').some(a=>!a||a.startsWith('.')||a.endsWith(' ')||/[\\:*?"<>|]/.test(a))||blocked(path,p.s.exclude))return null
 return path
}
function journalLength(raw){
 const text=raw.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/,'').replace(/^#{1,6}\s+\d{4}-\d\d-\d\d\s*$/gm,'').replace(/^[-*] \d{2}:\d{2}\s/gm,'').replace(/!\[.*?\]\(.*?\)/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')
 return (text.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[\p{Script=Latin}\p{N}]+|[\p{L}]/gu)||[]).length
}
async function journalSeed(p,date){
 const v=p.app.vault,{template}=diaryConfig(p)
 const f=template&&v.getAbstractFileByPath(template.replace(/\.md$/i,'')+'.md')
 if(f instanceof TFile&&!blocked(f.path,p.s.exclude)){
  const raw=await v.read(f)
  return raw.replace(/{{(date|time)(?::([^}]+))?}}/gi,(_,k,fmt)=>date.format(fmt||(k.toLowerCase()==='date'?'YYYY-MM-DD':'HH:mm'))).replace(/{{title}}/gi,()=>diaryPath(p,date).split('/').pop().slice(0,-3))
 }
 return '# '+date.format('YYYY-MM-DD')+'\n'
}
function writeJournal(p,text='',date=window.moment()){
 const v=p.app.vault,t=p.t,path=diaryPath(p,date)
 const write=async()=>{
  if(!path||path!==diaryPath(p,date))throw Error(t('请检查日记目录和隐藏设置。','Check the journal folder and exclusions.'))
  const append=raw=>raw+(raw&&!raw.endsWith('\n')?'\n':'')+'\n- '+date.format('HH:mm')+' '+text.trim().replace(/\r?\n/g,'\n  ')+'\n'
  let f=v.getAbstractFileByPath(path)
  if(!f){
   const seed=await journalSeed(p,date)
   const parts=path.split('/');parts.pop();let part=''
   for(const dir of parts){
    part=part?part+'/'+dir:dir
    if(!v.getAbstractFileByPath(part))await v.createFolder(part)
    if(!(v.getAbstractFileByPath(part) instanceof TFolder))throw Error(t('日记路径被文件占用。','A file blocks the journal folder.'))
   }
   f=v.getAbstractFileByPath(path)
   if(!f)return v.create(path,text?append(seed):seed)
  }
  if(!(f instanceof TFile))throw Error(t('无法打开日记。','Journal unavailable.'))
  if(text)await v.process(f,append)
  return f
 }
 const task=(p.diaryQueue||Promise.resolve()).then(write)
 p.diaryQueue=task.catch(()=>{})
 return task
}
async function openJournal(p,date=window.moment()){
 const f=await writeJournal(p,'',date),w=p.app.workspace
 const existing=w.getLeavesOfType('markdown').find(l=>l.view.file===f)
 if(existing){await w.revealLeaf(existing);if(w.activeLeaf!==existing)w.setActiveLeaf(existing);return}
 return w.getLeaf('tab').openFile(f)
}
function jot(p){
 const t=p.t
 const panel=new Panel(p,t('随手记','Quick entry'),(c,close)=>{
  const text=el('textarea','ki-input kj-input'),hint=el('p','kj-hint'),status=el('small','kj-error')
  text.rows=5;text.placeholder=t('此刻有什么想记下来的？','What’s on your mind?')
  text.setAttribute('aria-label',text.placeholder)
  let day=window.moment(),dest=diaryPath(p,day),busy=false
  const update=()=>{
   hint.textContent=dest?t('带时间追加到 ','Append with time to ')+dest:t('请先在小岛设置中选择可见的日记目录。','Choose a visible journal folder first.')
   save.disabled=busy||!dest||!text.value.trim()
  }
  const save=button(t('记入日记','Save entry'),async()=>{
   if(busy||!text.value.trim())return
   const now=window.moment()
   if(dest!==diaryPath(p,now)){
    dest=diaryPath(p,now);update();status.textContent=t('保存位置已变化，请确认后再保存。','Destination changed. Confirm to save.');return
   }
   busy=true;update();text.readOnly=true
   try{
    await writeJournal(p,text.value,now);p.jotDraft='';text.value='';close();p.refresh()
    new Notice(t('已记入今天的日记','Saved to today’s journal'))
   }catch(e){status.textContent=e.message;busy=false;text.readOnly=false;update()}
  },'ki-primary kj-save')
  text.value=p.jotDraft||''
  text.oninput=()=>{p.jotDraft=text.value;update()}
  text.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'&&!e.isComposing){e.preventDefault();save.click()}}
  const foot=el('div','kj-bottom');foot.append(button(t('取消','Cancel'),close),save)
  c.append(hint,text,status,foot);update();text.focus()
 })
 panel.open()
}
function journalStrip(p,preview){
 const t=p.t,v=p.app.vault,now=window.moment()
 const strip=el('section','kj-strip'),today=diaryPath(p,now),f=today&&v.getAbstractFileByPath(today)
 const date=el('div','kj-date'),copy=el('div','kj-copy'),count=el('small','kj-count'),week=el('div','kj-week'),actions=el('div','kj-actions')
 date.append(el('small','',now.format(t('M月','MMM'))),el('b','',now.format('DD')))
 const title=el('strong','',t('小岛日记','Island journal'))
 copy.append(title,count)
 let days=0
 const used=new Set()
 for(let i=6;i>=0;i--){
  const day=now.clone().subtract(i,'days'),path=diaryPath(p,day)
  const file=path&&v.getAbstractFileByPath(path),exists=file instanceof TFile
  if(exists&&!used.has(path)){days++;used.add(path)}
  const chip=exists?button('',()=>p.go(path),'kj-chip filled'):el('span','kj-chip')
  chip.title=day.format('YYYY-MM-DD')+' · '+(exists?t('打开日记','Open journal'):t('未记录','No journal'))
  chip.setAttribute('aria-label',chip.title)
  const icon=el('span','kj-dot')
  if(exists)setIcon(icon,'leaf')
  chip.append(el('small','',i===0?t('今','Today'):t('日一二三四五六'[day.day()],day.format('ddd'))),icon)
  if(!i)chip.classList.add('today')
  week.append(chip)
 }
 const prefix=t('近 7 天记录 '+days+' 天',days+' of 7 days')+' · '
 count.textContent=!today?t('请检查日记目录','Check journal folder'):prefix+(f?t('已记录','Saved'):t('今天还没写','No entry today'))
 if(f instanceof TFile&&!preview)v.cachedRead(f).then(raw=>{
  const n=journalLength(raw)
  count.textContent=prefix+t('今日 '+n+' 字',n+' words today')
  count.title=t('汉字按字、英文按单词统计，略过日期标题和随手记时间。','Counts Han characters and words, excluding date heading and entry times.')
 }).catch(()=>{})
 const open=button(t('今日日记','Today’s note'),()=>openJournal(p),'ki-secondary kj-open')
 open.title=today||t('日记目录不可用','Journal unavailable');open.disabled=!today
 const add=button(t('＋ 随手记','＋ Quick entry'),()=>jot(p),'ki-primary kj-jot')
 actions.append(open,add);strip.append(date,copy,week,actions)
 return strip
}

const seasons=['spring','summer','autumn','winter']
function sceneAt(s,now=new Date()){
 const season=seasons.includes(s.season)||s.season==='classic'?s.season:seasons[Math.floor((now.getMonth()+10)%12/3)]
 const light=season==='classic'?'day':['day','night'].includes(s.light)?s.light:now.getHours()>=6&&now.getHours()<18?'day':'night'
 return {season,light,key:season==='classic'?'classic':light+seasons.indexOf(season)}
}
function seasonTitle(t,x){
 const labels=t(['春日樱花','盛夏花田','秋日枫林','冬日初雪'],['Spring blossom','Summer meadow','Autumn maples','Winter snow'])
 return x.season==='classic'?t('原版封面','Original cover'):labels[seasons.indexOf(x.season)]+' · '+(x.light==='night'?t('夜晚','Night'):t('白天','Day'))
}
function applySeason(hero,s,t,now=new Date()){
 const x=sceneAt(s,now),hour=now.getHours()
 hero.dataset.scene=x.key
 hero.dataset.light=x.light
 const tag=hero.querySelector('.ki-eyebrow')
 if(tag)tag.textContent=seasonTitle(t,x)
 const greeting=hero.querySelector('h1')
 if(greeting&&s.name){
  const hello=hour>=6&&hour<11?t('早上好，','Good morning, '):hour>=11&&hour<14?t('中午好，','Hello, '):hour>=14&&hour<18?t('下午好，','Good afternoon, '):t('晚上好，','Good evening, ')
  greeting.textContent=hello+s.name
 }
}
function buildWeather(c,s,t,apply,cancel){
 const draft={season:s.season||'auto',light:s.light||'auto'}
 const cover=el('div','kw-cover'),label=el('div','kw-label'),seasonRow=el('div','kw-list'),lightRow=el('div','kw-list'),bottom=el('div','kw-bottom')
 label.setAttribute('aria-live','polite')
 cover.setAttribute('role','img')
 function update(){
  const x=sceneAt(draft)
  cover.dataset.scene=x.key
  label.textContent=seasonTitle(t,x);cover.setAttribute('aria-label',label.textContent)
  for(const [k,row] of [['season',seasonRow],['light',lightRow]]){
   for(const b of row.children){
    b.setAttribute('aria-pressed',String(b.dataset.value===draft[k]))
    b.disabled=k==='light'&&draft.season==='classic'
   }
  }
 }
 function choices(row,k,ids,names){
  ids.forEach((id,i)=>{
   const b=button(names[i],()=>{draft[k]=id;update()},'kw-option')
   b.dataset.value=id;row.append(b)
  })
 }
 choices(seasonRow,'season',['auto',...seasons,'classic'],t(['自动','春','夏','秋','冬','原版'],['Auto','Spring','Summer','Autumn','Winter','Original']))
 choices(lightRow,'light',['auto','day','night'],t(['自动','白天','夜晚'],['Auto','Day','Night']))
 const reset=button(t('恢复自动','Reset to auto'),()=>{draft.season='auto';draft.light='auto';update()},'kw-reset')
 bottom.append(reset)
 if(cancel)bottom.append(button(t('取消','Cancel'),cancel,'kw-cancel'))
 if(apply)bottom.append(button(t('应用封面','Apply cover'),()=>apply({...draft}),'kw-apply'))
 c.append(cover,label,el('h3','',t('季节','Season')),seasonRow,el('h3','',t('昼夜','Lighting')),lightRow,
 el('p','kw-info',t('自动模式按本地时间切换。3、6、9、12 月起分别为春、夏、秋、冬。每天 6 点进入白天，18 点进入夜晚。原版封面保持白天。','Local time. Seasons start in March, June, September and December. Day runs from 06:00 to 18:00. The original cover stays in daylight.')),bottom)
 update()
}
function weatherPanel(p,done){
 const t=p.t
 const modal=new Panel(p,t('四季小岛','Island seasons'),(c,close)=>{
  modal.modalEl.classList.add('kw-shell')
  c.classList.add('kw-editor')
  buildWeather(c,p.s,t,async draft=>{
   const state={...p.s,...draft}
   await p.saveData(state);p.s=state;p.refresh();close();done()
  },close)
 })
 modal.open()
}

const kbNames=['小兔','小狐狸','猫头鹰','小狗','猫咪','小熊','小企鹅','仓鼠','松鼠','熊猫','小鹿','水獭']
const kbHello=[
 '今天路边开了朵小花。我把它画在书签上，夹在下一页了。',
 '嘘，靠近一点。我带来了一封没有署名的信，笔迹倒是很像你。',
 '我刚把书架理好。要从最近那一页开始，还是翻翻很久以前的想法？',
 '听到脚步声我就跑过来了！今天也带我去笔记里逛一圈吧。',
 '我只是路过你的书桌。旁边的位置刚好空着，坐吧。',
 '茶还热着，先歇一会儿。我们今天慢慢读一小段就好。',
 '我从码头一路滑了过来。要不要选一篇笔记，陪我一起读？',
 '饼干分你一半。今天有什么小事，值得偷偷藏进日记？',
 '树洞里除了橡果，还藏了好多旧点子。来找一颗能发芽的吧。',
 '刚醒，正好遇见你。陪我读两行，看看能不能醒盹儿。',
 '我在林间找了个安静的角落。你愿意把今天的故事讲给我听吗？',
 '我在河边捡到一块漂亮的石头！你的笔记里也有这样的宝贝吗？'
]
const kbReply=[
 '那我把书签送给你。今天最想记住哪句话？','嘿嘿，被你认出来了。今天的暗号是「再看一眼」。',
 '我有一道小问题。如果只留一个关键词，你会挑哪个？','尾巴都快摇成风车啦！这次你带路，我跟着。',
 '……好吧，是有一点点想你。就一点点。','给你倒上茶了。读到喜欢的地方，我们就停一停。',
 '站稳了！下一站，去找上次没写完的那句话。','咔嚓，饼干刚好吃完。接下来换你分享一件小事。',
 '我给今天留了个树洞。新点子再小也装得下。','哈欠打完了。这次我保证睁着眼睛听。',
 '你一来，林子里好像亮了一点。谢谢你来陪我。','嘿，给你看我最喜欢的那块！今天有没有让你笑出声的事？'
]
const kbEnglish=['I tucked a flower bookmark into the next page.','Psst, the handwriting on this letter looks like yours.','The shelves are ready. New notes or old ideas?','I heard you coming! Take me on a reading walk?','I just happened to be near your desk. Sit down.','Tea is ready. One paragraph is enough for today.','I slid all the way from the pier to read with you.','Half a cookie for you. What should we remember today?','There are old ideas among my acorns. Which might grow?','Just woke up. Shall we read a few lines?','I found a quiet place to hear your story.','I found a pebble by the river. Any treasures in your notes?']
function kbCards(p){
 const d=indexVault(p.app.vault,p.s)
 return d.list.map((c,i)=>{
  const source=p.app.vault.getAbstractFileByPath(c.path)
  const id=p.s.partners.find(e=>e.path===c.path)?.id||c.pet||pets[i%pets.length]
  return {path:c.path,label:c.label||source?.basename||source?.name||c.path,id,get files(){return kbFiles(d,c.path)}}
 })
}
function kbPanel(p,path){
 const modal=new Panel(p,'',(c,close)=>{
  modal.modalEl.classList.add('kb-shell')
  c.classList.add('kb-room','kih','ki-frame')
  c.replaceChildren()
  buildRoom(p,c,path,close)
 })
 modal.open()
}
function buildRoom(p,c,path,close){
 const t=p.t
 let offset=0,busy=false,turn=0
 const draw=(reply=false,award=false)=>{
  const cards=kbCards(p),card=cards.find(x=>x.path===path)||cards[0]
  c.replaceChildren()
  const heading=el('div','kb-heading')
  heading.append(el('h2','',t('伙伴小屋','Companion cottage')),el('small','',t('选择一位伙伴，听听它今天想说什么。','Choose a companion for a visit.')))
  c.append(heading)
  if(!card){
   c.append(el('p','kb-empty',t('还没有伙伴入住。先给首页添加一个笔记或目录吧。','Add a note or folder to your home first.')),button(t('添加入口','Add a card'),()=>{close();p.edit()},'kb-primary'))
   return
  }
  path=card.path
  const id=card.id,i=pets.indexOf(id),name=t(kbNames[i],id[0].toUpperCase()+id.slice(1))
  const tabs=el('div','kb-tabs')
  let active
  for(const x of cards){
   const b=button('',()=>{path=x.path;offset=0;turn=0;draw();c.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})},'kb-tab')
   b.append(pet(x.id),el('span','',x.label));b.title=x.path;b.setAttribute('aria-label',x.path+' · '+t(kbNames[pets.indexOf(x.id)],x.id))
   b.setAttribute('aria-pressed',String(x===card))
   if(x===card)active=b
   tabs.append(b)
  }
  c.append(tabs);tabs.scrollLeft=Math.max(0,active.offsetLeft-(tabs.clientWidth-active.offsetWidth)/2)
  const story=el('div','kb-story'),face=pet(id),actor=button('',()=>face.kiReact?.(),'kb-actor')
  actor.setAttribute('aria-label',t('看看'+name+'的表情','Play expression'));actor.append(face)
  const bubble=el('div','kb-speech'),words=el('p','',reply?t(kbReply[i],['Keep my bookmark. Which sentence will you remember?','Our secret code is one more look.','Which single keyword would you keep?','My tail is spinning! Lead the way.','Fine, I missed you. A little.','Tea is poured. Let’s read.','Next stop, an unfinished sentence!','Your turn to share a little story.','I saved a hollow for your ideas.','I promise I’m awake now.','Thank you for keeping me company.','What made you laugh today?'][i]):t(kbHello[i],kbEnglish[i]))
  if(reply&&turn>1){
   const prompts=t(['今天有什么事，让你想多停留一会儿？','如果只留下一句话，你想把什么告诉明天的自己？','最近哪一件小事，比想象中更顺利？','现在把窗户打开，你最先听见什么？'],['What made you pause today?','What would you tell tomorrow’s self?','What went better than expected lately?','What can you hear outside?'])
   const pick=card.files[offset%card.files.length]
   const cue=pick?t('翻到《'+pick.basename.slice(0,36)+'》了。还记得当初为什么想记下它吗？','I found “'+pick.basename.slice(0,36)+'”. What first caught your attention?'):t('这里还没有笔记。要给这个角落留一句开场白吗？','What would you like to write here first?')
   words.textContent=turn%6===2?cue:turn%6===1?t(kbReply[i],kbEnglish[i]):prompts[(turn-3+i+localDay())%4]
  }
  bubble.setAttribute('aria-live','polite')
  bubble.append(el('b','',name+' · '+card.label),words);story.append(actor,bubble);c.append(story)
  const entry=p.s.friendDays?.[id]||{days:0,last:null},days=entry.days,seen=entry.last===localDay()
  const levels=[0,1,3,7,14,30],titles=t(['初次见面','新朋友','散步搭子','读书伙伴','知心好友','小岛挚友'],['First meeting','New friends','Walking buddies','Reading pals','Close friends','Island besties'])
  const idx=levels.filter(n=>days>=n).length-1,next=levels[idx+1]
  const score=el('div','kb-score'),progress=el('div','kb-progress'),bar=el('div','kb-fill')
  bar.style.width=(next?100*(days-levels[idx])/(next-levels[idx]):100)+'%'
  progress.append(bar);progress.title=t('累计相伴 1、3、7、14、30 天解锁新称号。','New titles at 1, 3, 7, 14 and 30 days.')
  const line=el('div','kb-line'),badge=el('strong','kb-badge',titles[idx])
  const icon=el('span');setIcon(icon,'heart');badge.prepend(icon)
  line.append(badge,el('span','',t('相伴 '+days+' 天',days+(days===1?' day together':' days together'))))
  score.append(line,progress,el('small','',award?t('今天的见面已记下，明天再来吧！','Visit saved. See you tomorrow!'):next?t('再见面 '+(next-days)+' 天，就能成为「'+titles[idx+1]+'」。',(next-days)+(next-days===1?' more day to ':' more days to ')+titles[idx+1]+'.'):t('一起走过了四周，往后也常来坐坐吧。','Come back whenever you like.')))
  c.append(score)
  const f=card.files[offset%card.files.length]
  async function interact(open){
   if(busy)return
   busy=true
   try{
    const current=kbCards(p).find(x=>x.path===path&&x.id===id)
    if(!current||(open&&!current.files.includes(f))){offset=0;draw();return}
    const today=localDay(),previous=p.s.friendDays?.[id]
    const fresh=previous?.last!==today
    if(fresh){
     const updated={...p.s.friendDays,[id]:{days:(previous?.days||0)+1,last:today}}
     await p.saveData({...p.s,friendDays:updated});p.s.friendDays=updated
    }
    if(open){await p.go(f.path);close();return}
    turn++;draw(true,fresh);c.querySelector('.kb-greet')?.focus({preventScroll:true})
   }finally{busy=false}
  }
  const note=el('div','kb-note')
  if(f){
   const link=button('',()=>interact(true),'kb-read')
   link.title=f.path
   link.append(el('small','',t('一起读 · '+(offset===0?'最近修改':'第 '+(offset%card.files.length+1)+' 篇'),'Read together · '+(offset===0?'Last edited':'Note '+(offset%card.files.length+1)))),el('strong','',f.basename+'　›'))
   note.append(link)
   if(card.files.length>1)note.append(button(t('换一篇 ↻','Next ↻'),()=>{offset=(offset+1)%card.files.length;draw(reply);c.querySelector('.kb-next')?.focus({preventScroll:true})},'kb-next'))
  }else note.append(el('small','',t('这里还没有笔记。今天先和'+name+'打个招呼吧。','No notes yet. Say hello for now.')))
  c.append(note)
  const bottom=el('div','kb-bottom')
  bottom.append(button(reply?t('再聊一句','Chat again'):seen?t('再打个招呼','Say hello again'):t('打个招呼','Say hello'),()=>interact(false),'kb-primary kb-greet'),button(t('写随手记','Quick entry'),()=>{close();jot(p)},'kb-write'))
  c.append(bottom,el('small','kb-tip',t('打招呼或一起读，每位伙伴每天记一次。中断不清零。','Greeting or reading counts once per companion per day. No streak required.')))
  if(reply)c.ownerDocument.defaultView.requestAnimationFrame(()=>face.kiReact?.())
 }
 draw()
}

class Home extends ItemView{
 constructor(l,p){super(l);this.p=p;this.mode=0}
 getDisplayText(){return this.p.s.island||this.p.t('知识小岛','Knowledge Island')}
 getViewType(){return TYPE}
 getIcon(){return 'leaf'}
 async onOpen(){this.render()}
 async onClose(){this.contentEl.replaceChildren();this.contentEl.classList.remove('kih')}
 render(data){
  const p=this.p,s=p.s,t=p.t,v=p.app.vault,d=data||indexVault(v,s),root=this.contentEl
  root.classList.add('kih');root.dataset.layout=s.layout
  const main=el('div','ki-main'),top=el('div','ki-top'),brand=el('div','ki-brand'),name=el('div')
  name.append(el('strong','',this.getDisplayText()),el('small','',v.getName()))
  brand.append(pet('rabbit','ki-logo'),name)
  top.append(brand,button(t('搜索笔记','Search'),()=>p.pick(false),'ki-search'),button(t('自定义','Customize'),()=>p.configure(),'ki-search'))
  if(s.cottage)brand.after(button(t('伙伴小屋','Companions'),()=>kbPanel(p),'ki-search kb-entrance'))
  const hero=el('section','ki-hero'),copy=el('div','ki-hero-copy'),actions=el('div','ki-actions')
  actions.append(button(t('＋ 新建笔记','＋ New note'),()=>p.capture(''),'ki-primary'),button(t('快速收集','Quick capture'),()=>p.capture(s.inbox),'ki-secondary'))
  copy.append(el('small','ki-eyebrow','KNOWLEDGE ISLAND'),el('h1','',s.name?t('你好，','Hello, ')+s.name:s.island?t('欢迎回到','Welcome to ')+s.island:t('欢迎回到知识小岛','Welcome home')),el('p','',t('从上次停下的地方继续。','Pick up where you left off.')),actions)
  hero.append(el('div','ki-hero-art'),copy,el('span','ki-date',new Date().toLocaleDateString(t('zh-CN','en-US'),{weekday:'short',month:'short',day:'numeric'})))
  applySeason(hero,s,t)
  main.append(top,hero);if(s.diary)main.append(journalStrip(p,!!data))
  function section(title,sub='',cls='ki-section'){
   const a=el('section',cls),h=el('div','ki-heading')
   h.append(el('h2','',title),el('p','',sub));a.append(h);return a
  }
  const grid=el('div','ki-work-grid'),area=section(t('我的岛屿','My islands'),s.manual?t('自选入口','Custom shortcuts'):t('置顶优先，其余按最近修改排序','Pinned first, then recently edited'),'')
  area.firstChild.append(button(t('全部目录 →','Folders →'),()=>p.pick(true),'ki-all'))
  const cards=el('div','ki-project-grid')
  d.list.forEach((c,i)=>{
   const f=v.getAbstractFileByPath(c.path)||{name:c.path},folder=f instanceof TFolder||!!data&&!f.extension
   const n=folder?(c.count??d.counts.get(c.path)??0):0
   const b=button('',()=>p.go(c.path),'ki-project '+(c.color||colors[i%4]))
   const id=s.partners.find(e=>e.path===c.path)?.id||c.pet||pets[i%pets.length]
   const swap=button('',()=>new Panel(p,t('选择伙伴 · ','Partner · ')+(c.label||f.basename||f.name),(content,close)=>{
    const frame=el('div','kih ki-frame')
    if(s.cottage)frame.append(button(t('去小屋找'+kbNames[pets.indexOf(id)]+'聊聊 →','Visit companion →'),()=>{close();kbPanel(p,c.path)},'kb-meet'))
    frame.append(picker(p,id,async value=>{
     const original=s.cards.find(x=>x.path===c.path);if(original)original.pet=value
     s.partners=[...s.partners.filter(e=>e.path!==c.path),{path:c.path,id:value}]
     await p.save();close()
    }))
    content.append(frame)
    const chosen=frame.querySelector('[aria-pressed=true] .ki-portrait')
    chosen?.ownerDocument.defaultView.requestAnimationFrame(()=>chosen.kiReact?.())
   }).open(),'ki-swap')
   swap.title=t('更换伙伴','Change partner')
   swap.setAttribute('aria-label',swap.title+' · '+c.path)
   const face=pet(id)
   swap.append(face)
   swap.addEventListener('focus',()=>{if(swap.matches(':focus-visible'))face.kiReact?.()})
   const wrap=el('div','ki-wrap')
   b.append(el('strong','',c.label||f.basename||f.name),el('span','ki-desc',c.desc||(folder?t('浏览目录','Browse folder'):t('打开笔记','Open note'))),el('small','ki-tag',folder?n+t(' 篇笔记',n===1?' note':' notes'):t('笔记','Note')),el('span','ki-arrow','↗'))
   wrap.append(b,swap);cards.append(wrap)
  })
  if(!d.list.length)cards.append(button(t('＋ 选择文件夹或笔记','＋ Choose a folder or note'),()=>p.edit(),'ki-project mint'))
  area.append(cards);grid.append(area)
  const side=el('div','km-side')
  if(s.post?.enabled)side.append(postPane(p,d,!!data))
  if(s.quick){
   const aside=section(t('快捷操作','Quick actions'),t('常用入口','Shortcuts'),''),box=el('div','ki-ai')
   box.append(pet('dog','ki-ai-portrait'),el('small','ki-eyebrow','ISLAND POST'),el('h3','',t('小岛邮局','Island post')),el('p','',(blocked(s.inbox,s.exclude)?'':s.inbox)||t('收集位置 · 根目录','Capture in vault root')))
   for(const [label,action] of [[t('＋  收集灵感','＋  Capture'),()=>p.capture(s.inbox)],[t('☆  添加收藏','☆  Pin a note'),()=>p.pin()],[t('↝  随机读一篇','↝  Random note'),()=>d.files.length?p.go(d.files[Math.floor(Math.random()*d.files.length)].path):new Notice(t('还没有笔记','No notes yet'))]])box.append(button(label,action,'ki-row'))
   aside.append(box);side.append(aside)
  }
  if(side.childElementCount)grid.append(side);else grid.classList.add('solo')
  main.append(grid)
  if(s.favorites){
   const fav=section(t('我的收藏','Favorites')),bar=el('div','ki-filters')
   for(const path of s.pins){
    const f=v.getAbstractFileByPath(path)
    if(!f||blocked(path,s.exclude))continue
    const b=button('☆ '+(f.basename||f.name),()=>p.go(path));b.title=path;bar.append(b)
   }
   bar.append(button(t('＋ 添加','＋ Add'),()=>p.pin()));fav.append(bar);main.append(fav)
  }
  if(s.recent){
   const a=section(t('最近活动','Activity')),tabs=el('div','ki-filters'),list=el('div','ki-recent')
   const update=()=>{
    list.replaceChildren()
    const byPath=d.byPath
    const key=this.mode===2?'ctime':'mtime'
    const files=this.mode?newest(d,key):this.app.workspace.getLastOpenFiles().map(x=>byPath.get(x)).filter(Boolean)
    for(const f of files.slice(0,7)){
     const b=button('',()=>p.go(f.path),'ki-recent-row')
     b.append(el('span','',f.basename),el('small','',f.parent?.name||''))
     if(this.mode)b.append(el('time','',new Date(f.stat[key]).toLocaleDateString()))
     list.append(b)
    }
    if(!files.length)list.append(el('p','',t('这里还没有记录','Nothing here yet')))
    Array.from(tabs.children).forEach((b,i)=>b.classList.toggle('selected',this.mode===i))
   }
   ;[t('最近访问','Opened'),t('最近修改','Modified'),t('最近新建','Created')].forEach((x,i)=>tabs.append(button(x,()=>{this.mode=i;update()})))
   a.append(tabs,list);main.append(a);update()
  }
  if(s.layout===2&&s.recent){
   if(s.post?.enabled){const left=el('div','km-left');left.append(main.lastChild,area);grid.prepend(left)}
   else main.insertBefore(main.lastChild,grid)
  }
  root.replaceChildren(main)
 }
}
class Options extends PluginSettingTab{
 constructor(p){super(p.app,p);this.p=p}
 display(){this.containerEl.empty();this.p.options(this.containerEl)}
}
function welcome(p,done=()=>{}){
 if(p.guide)return
 const t=p.t,v=p.app.vault,s=p.s,d=indexVault(v,s)
 let title=s.island||'',layout=s.layout,step=0,active=0,busy=false
 const initialPaths=new Set(d.list.map(x=>x.path))
 const known=new Map(s.cards.map(c=>[c.path,c]))
 const selected=d.list.map((c,i)=>({...known.get(c.path),path:c.path,pet:s.partners.find(x=>x.path===c.path)?.id||c.pet||pets[i%12],color:c.color||colors[i%4]}))
 const names=[t('给小岛取个名字','Name your island'),t('打开首页，先看到什么？','What comes first?'),t('哪些目录要放上首页？','Choose your shortcuts'),t('给每个入口选个伙伴','Meet your neighbors'),t('准备登岛','Ready to land')]
 const modules={quick:s.quick,recent:s.recent,favorites:s.favorites}
 let stopPreview
 const modal=new Panel(p,'',(c,close)=>{
  c.classList.add('kih','ki-frame','ki-guide')
  modal.modalEl?.classList.add('ki-guide-shell')
  const finish=async skip=>{
   if(busy)return
   busy=true
   try{
    const state={...p.s,welcomed:true}
    if(!skip){
     if(selected.some(x=>!v.getAbstractFileByPath(x.path)||blocked(x.path,state.exclude)))throw Error(t('有入口已移动，请重新打开向导。','An item moved. Reopen setup.'))
     const paths=new Set(selected.map(x=>x.path))
     Object.assign(state,modules,{island:title.trim(),layout,manual:!!selected.length,limit:Math.max(s.limit,selected.length),cards:[...selected,...state.cards.filter(x=>!paths.has(x.path)&&!initialPaths.has(x.path))],partners:[...state.partners.filter(x=>!paths.has(x.path)),...selected.map(({path,pet:id})=>({path,id}))]})
    }
    await p.saveData(state);p.s=state;p.refresh();close()
   }finally{busy=false}
  }
  const draw=()=>{
   stopPreview?.();stopPreview=null;modal.modalEl?.classList.toggle("kg-wide",step===1)
   c.replaceChildren()
   const head=el('div','kg-head'),words=el('div'),body=el('div','kg-body'),foot=el('div','kg-foot')
   words.append(el('small','',t('小狐狸的登岛指南','ISLAND GUIDE')+'   ·   '+(step+1)+' / 5'),el('h2','',names[step]))
   head.append(pet('fox'),words)
   const bar=el('div','kg-bar')
   for(let i=0;i<5;i++)bar.append(el('i',i<=step?'on':''))
   c.append(head,bar,body,foot)
   const hint=x=>body.append(el('p','kg-hint',x))
   const opt=(name,yes,fn,cls='kg-opt')=>{const b=button(name,fn,cls);b.setAttribute('aria-pressed',String(yes));return b}
   const next=button(step===4?t('登岛','Enter'):t('下一步 →','Next →'),()=>{if(step===4)return finish(false);if(step===1&&layout===2)modules.recent=true;step+=step===2&&!selected.length?2:1;draw()},'ki-primary')
   foot.append(button(step?t('上一步','Back'):s.welcomed?t('取消','Cancel'):t('跳过','Skip'),()=>{if(!step)return s.welcomed?close():finish(true);step-=step===4&&!selected.length?2:1;draw()},'kg-back'),next)
   if(step===0){
    const scene=el('div','ki-hero-art kg-scene'),input=el('input','ki-input')
    body.append(scene)
    hint(t('我是小狐狸，陪你布置首页。岛名只在插件里显示，不会更改库名。','Let’s set up your home. Your vault name stays the same.'))
    input.placeholder=t('知识小岛','Knowledge Island');input.maxLength=24;input.value=title;input.setAttribute('aria-label',t('岛名','Island name'))
    input.oninput=()=>title=input.value
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)next.click()}
    body.append(input);input.focus()
   }else if(step===1){
    stopPreview=layoutPreview(p,body,layout,title,selected,modules,i=>{layout=i})
   }else if(step===2){
    hint(t('最多选 12 个，按点击顺序排列。留空时自动显示最近更新的目录。','Pick up to 12 in order, or leave empty for automatic folders.'))
    const q=el('input','ki-input'),list=el('div','kg-list'),count=el('small')
    q.placeholder=t('搜索目录，包括子目录','Search folders and subfolders');q.setAttribute('aria-label',q.placeholder)
    const all=v.getAllLoadedFiles().filter(f=>f instanceof TFolder&&f.path!=='/'&&!blocked(f.path,s.exclude)).map(f=>f.path)
    const paths=[...new Set([...selected.map(x=>x.path),...d.all.map(x=>x.path),...all])]
    let shown=100
    function rows(){
     const y=list.scrollTop;list.replaceChildren();count.textContent=selected.length+' / 12'
     const term=q.value.trim().toLowerCase()
     const filtered=term?paths.filter(x=>x.toLowerCase().includes(term)):paths
     for(const path of filtered.slice(0,shown)){
      const i=selected.findIndex(x=>x.path===path)
      const b=opt('',i>=0,()=>{
       if(i>=0){known.set(path,selected[i]);selected.splice(i,1)}
       else if(selected.length<12)selected.push({path,color:colors[selected.length%4],pet:s.partners.find(x=>x.path===path)?.id||pets[selected.length%12],...known.get(path)})
       rows();[...list.children].find(x=>x.dataset.path===path)?.focus({preventScroll:true})
      });b.dataset.path=path;b.disabled=i<0&&selected.length>=12;b.append(el('b','',i<0?'＋':String(i+1)),el('span','',path));list.append(b)
     }
     if(filtered.length>shown)list.append(button(t('加载更多','Load more'),()=>{const prev=shown;shown+=100;rows();list.children[prev]?.focus()},'kg-back'))
     if(!list.childElementCount)list.append(el('p','',t('暂无匹配目录，可直接继续。','No matches. You can continue.')))
     list.scrollTop=y
    }
    q.oninput=()=>{shown=100;rows()};body.append(q,count,list);rows()
   }else if(step===3){
    active=Math.min(active,selected.length-1)
    const x=selected[active],sel=el('select','ki-input')
    selected.forEach((a,i)=>sel.append(new Option((i+1)+' · '+(a.label||a.path),i,false,i===active)))
    sel.setAttribute('aria-label',t('当前入口','Selected shortcut'));sel.onchange=()=>{active=+sel.value;draw();body.querySelector('select').focus()}
    const row=el('div','kg-row');row.append(sel)
    for(const k of [-1,1]){
     const b=button(k<0?'↑':'↓',()=>{selected.splice(active,1);active+=k;selected.splice(active,0,x);draw()},'kg-move')
     b.disabled=!selected[active+k];b.setAttribute('aria-label',k<0?t('前移','Earlier'):t('后移','Later'));row.append(b)
    }
    body.append(row,picker(p,x.pet,id=>{x.pet=id}))
    const palette=el('div','kg-row')
    colors.forEach((col,i)=>palette.append(opt(t(['嫩绿','浅蓝','杏色','淡紫'][i],col),x.color===col,()=>{x.color=col;draw()},'kg-color '+col)))
    body.append(palette)
   }else{
    body.append(el('h3','',title.trim()||t('知识小岛','Knowledge Island')))
    hint([t('目录优先','Folders'),t('伙伴优先','Animals'),t('笔记优先','Notes')][layout]+' · '+(selected.length?t('自选入口','Custom shortcuts'):t('自动排列','Automatic')))
    const grid=el('div','kg-grid');body.append(grid)
    selected.forEach(x=>{const item=el('div','kg-item '+x.color);item.append(pet(x.pet),el('span','',x.label||x.path));grid.append(item)})
    const row=el('div','kg-row')
    for(const [k,n] of [['quick',t('快捷操作','Shortcuts')],['favorites',t('收藏','Favorites')],['recent',t('最近活动','Activity')]]){
     const b=opt(n,modules[k],()=>{modules[k]=!modules[k];b.setAttribute('aria-pressed',String(modules[k]))},'kg-toggle')
     row.append(b)
    }
    body.append(row);hint(t('点按上方按钮显示或隐藏模块。登岛后，可从「自定义」重新布置。','Toggle sections above. Run setup again under Customize.'))
   }
   if(step){words.lastChild.tabIndex=-1;words.lastChild.focus()}
   c.scrollTop=0
  }
  draw()
 })
 p.guide=modal
 modal.onClose=()=>{stopPreview?.();p.guide=null;modal.contentEl.empty();done()}
 modal.open()
}

class Island extends Plugin{
 async onload(){
  const saved=await this.loadData();this.s=restoreSettings(saved);this.register(()=>this.guide?.close())
  this.t=(cn,en)=>(this.s.language==='auto'?navigator.language:this.s.language).startsWith('zh')?cn:en
  invalidateIndex(this.app.vault);this.register(()=>invalidateIndex(this.app.vault))
  let lastDay=localDay(),lastHour=new Date().getHours()
  this.registerInterval(window.setInterval(()=>{if(lastDay!==localDay()||lastHour!==new Date().getHours()){lastDay=localDay();lastHour=new Date().getHours();this.refresh()}},30000))
  this.registerView(TYPE,l=>new Home(l,this))
  this.addCommand({id:'show',name:this.t('打开知识小岛','Open home'),callback:()=>this.show()})
  this.addCommand({id:'cottage',name:this.t('打开伙伴小屋','Visit companions'),callback:()=>kbPanel(this)})
  this.addCommand({id:'scenery',name:this.t('四季小岛 · 更换封面','Change island cover'),callback:()=>weatherPanel(this,()=>{})})
  this.addCommand({id:'today',name:this.t('打开今日日记','Open today’s journal'),callback:()=>openJournal(this).catch(e=>new Notice(e.message))})
  this.addCommand({id:'jot',name:this.t('随手记','Quick journal entry'),callback:()=>jot(this)})
  this.addRibbonIcon('leaf',this.t('知识小岛','Knowledge Island'),()=>this.show())
  this.addSettingTab(new Options(this))
  this.registerEvent(this.app.workspace.on('file-menu',(menu,f)=>{
   if(f.path==='/'||blocked(f.path,this.s.exclude))return
   menu.addItem(i=>i.setTitle(this.t('收藏到知识小岛','Pin to Knowledge Island')).setIcon('star').onClick(()=>this.pin(f)))
  }))
  let timer
  const refresh=()=>{clearTimeout(timer);timer=setTimeout(()=>this.refresh(),350)}
  this.register(()=>clearTimeout(timer))
  for(const ev of ['create','modify','delete'])this.registerEvent(this.app.vault.on(ev,()=>{invalidateIndex(this.app.vault);refresh()}))
  this.registerEvent(this.app.workspace.on('file-open',refresh))
  this.registerEvent(this.app.vault.on('rename',(f,old)=>{
   invalidateIndex(this.app.vault)
   const move=x=>x===old||x.startsWith(old+'/')?f.path+x.slice(old.length):x
   const s=this.s
   if(s.diaryFolder)s.diaryFolder=move(s.diaryFolder)
   s.postChoice=s.postChoice?move(s.postChoice):undefined;s.postRead=s.postRead?.map(move);if(s.post.scope)s.post.scope=s.post.scope.map(move)
   s.partners=s.partners.map(e=>({...e,path:move(e.path)}));s.pins=s.pins.map(move);s.cards=s.cards.map(c=>({...c,path:move(c.path)}));s.inbox=move(s.inbox);s.exclude=s.exclude.map(move)
   this.save()
  }))
  this.app.workspace.onLayoutReady(()=>{invalidateIndex(this.app.vault);if(this.s.auto)this.show().catch(e=>new Notice(e.message))})
 }
 refresh(){for(const l of this.app.workspace.getLeavesOfType(TYPE))if(l.view instanceof Home)l.view.render()}
 saveData(data){
  const snapshot=JSON.parse(JSON.stringify(data))
  const task=(this.pendingSave||Promise.resolve()).then(()=>super.saveData(snapshot))
  this.pendingSave=task.catch(()=>{})
  return task
 }
 async save(){await this.saveData(this.s);this.refresh()}
 async show(){
  const w=this.app.workspace
  let l=w.getLeavesOfType(TYPE)[0]
  if(!l){l=w.getLeaf('tab');await l.setViewState({type:TYPE,active:true})}
  await w.revealLeaf(l);if(w.activeLeaf!==l)w.setActiveLeaf(l);this.refresh();if(!this.s.welcomed)welcome(this)
 }
 go(path){
  const f=this.app.vault.getAbstractFileByPath(path)
  if(!f||blocked(path,this.s.exclude))return new Notice(this.t('入口不可用','Unavailable'))
  if(f instanceof TFolder)return this.pick(false,null,path)
  return this.app.workspace.getLeaf('tab').openFile(f)
 }
 pick(folders,callback,scope='',both=false){
  const t=this.t
  new Panel(this,scope||t('选择入口','Choose item'),(c,close)=>{
   const q=el('input','ki-input'),list=el('div','ki-search-list');q.type='search';q.placeholder=t('按名称或路径搜索','Search names and paths');q.setAttribute('aria-label',q.placeholder);c.append(q,list)
   const v=this.app.vault,idx=indexVault(v,this.s)
   if(!idx.cache.search)idx.cache.search=v.getAllLoadedFiles().filter(f=>f.path&&f.path!=='/'&&!blocked(f.path,this.s.exclude)&&(f instanceof TFolder||f.extension==='md')).sort((a,b)=>a.path.localeCompare(b.path)).map(f=>({f,lower:f.path.toLowerCase()}))
   const rows=idx.cache.search,status=el('small','ki-match-count')
   status.setAttribute('aria-live','polite');c.insertBefore(status,list)
   const draw=()=>{
    const term=q.value.trim().toLowerCase()
    list.replaceChildren();list.scrollTop=0
    let i=0,n=0
    const more=button('',()=>page(true),'ki-more')
    function page(focus){
     more.remove();const initial=n
     let first
     while(i<rows.length){
      const {f,lower}=rows[i++]
      if(!lower.includes(term)||(scope&&!f.path.startsWith(scope+'/'))||(!both&&(f instanceof TFolder)!==folders))continue
      if(n-initial===80){i--;break}
      const b=button((f instanceof TFolder?'▸ ':'')+f.path,()=>{
       if(v.getAbstractFileByPath(f.path)!==f||blocked(f.path,this.s.exclude)){close();return new Notice(t('入口已变化，请重新搜索。','Item changed. Search again.'))}
       close();return callback?callback(f):this.go(f.path)
      },'ki-result')
      if(!first)first=b
      list.append(b);n++
     }
     const pending=i<rows.length
     status.textContent=n?t((pending?'已显示 ':'共 ')+n+' 项',n+(pending?' shown':' results')):''
     if(pending){more.textContent=t('加载更多','Load more');list.append(more)}
     if(!n)list.append(el('p','',t('没有匹配的内容','No matches')))
     if(focus&&first)first.focus()
    }
    page(false)
   }
   q.oninput=draw;draw();q.focus()
  }).open()
 }
 pin(f){
  if(!f)return this.pick(false,x=>this.pin(x),'',true)
  this.s.pins=[...new Set([...this.s.pins,f.path])];return this.save()
 }
 capture(dir){
  const v=this.app.vault,t=this.t
  new Panel(this,t('创建笔记','Create note'),(c,close)=>{
   const name=el('input','ki-input'),body=el('textarea','ki-input')
   name.placeholder=t('标题','Title');body.placeholder=t('正文','Content');body.rows=7
   for(const input of [name,body])input.setAttribute('aria-label',input.placeholder)
   const save=button(t('创建并打开','Create and open'),async()=>{
    if(save.disabled)return
    const n=name.value.trim().replace(/\.md$/i,'')
    if(!n||/[\\/:*?"<>|#\[\]]/.test(n)||n.startsWith('.')||n.endsWith('.'))return new Notice(t('请填写有效的笔记标题','Enter a valid note title'))
    if(dir&&(!(v.getAbstractFileByPath(dir) instanceof TFolder)||blocked(dir,this.s.exclude)))return new Notice(t('请重新选择收集位置','Choose a new capture folder'))
    const base=(dir?dir+'/':'')+n
    let path=base+'.md',i=2
    while(v.getAbstractFileByPath(path))path=base+' '+(i++)+'.md'
    save.disabled=true
    let f
    try{f=await v.create(path,body.value)}catch(e){save.disabled=false;throw e}
    close();await this.app.workspace.getLeaf('tab').openFile(f)
   },'ki-primary')
   c.append(el('p','',dir||t('根目录','Vault root')),name,body,save);name.focus()
  }).open()
 }
 edit(index=-1,done=()=>{}){
  const t=this.t,s=this.s
  const start=f=>{
   const card={path:f?.path,pet:pets[s.cards.length%4],color:colors[s.cards.length%4],...s.cards[index]}
   card.pet=s.partners.find(e=>e.path===card.path)?.id||card.pet
   new Panel(this,t('编辑岛屿','Edit island'),(c,close)=>{
    c.append(el('p','',card.path))
    for(const [k,label] of [['label',t('显示名称','Label')],['desc',t('简短说明','Description')]])new Setting(c).setName(label).addText(x=>x.setValue(card[k]||'').onChange(v=>card[k]=v))
    const frame=el('div','kih ki-frame');frame.append(picker(this,card.pet,id=>{card.pet=id}));c.append(frame)
    for(const [k,label,keys,labels] of [['color',t('配色','Color'),colors,['嫩绿','浅蓝','杏色','淡紫']]])new Setting(c).setName(label).addDropdown(x=>{keys.forEach((v,i)=>x.addOption(v,t(labels[i],v)));x.setValue(card[k]).onChange(v=>card[k]=v)})
    c.append(button(t('保存','Save'),async()=>{
     const i=s.cards.findIndex(x=>x.path===card.path)
     s.partners=s.partners.filter(e=>e.path!==card.path)
     if(i>=0)s.cards[i]=card;else s.cards.push(card)
     await this.save();close();done()
    },'ki-primary'))
   }).open()
  }
  if(index<0)this.pick(false,start,'',true);else start()
 }
 configure(){
  const panel=new Panel(this,this.t('装修小岛','Customize'),(c,close)=>{
   panel.modalEl.classList.add('ks-modal')
   c.replaceChildren();this.options(c,close)
  })
  panel.open()
 }
 options(c,close=()=>{}){
  const shell=el('div','ks-settings');c.append(shell)
  const opened=new Set()
  const draw=()=>{
   const s=this.s,t=this.t,scroll=c.scrollTop
   const focus=shell.contains(document.activeElement)?document.activeElement?.closest('[data-ks]')?.dataset.ks:null
   shell.replaceChildren()
   const change=async(k,v)=>{this.s[k]=v;await this.save();draw()}
   const hero=el('div','ks-hero'),copy=el('div','ks-copy'),actions=el('div','ks-actions')
   const avatar=el('div','ks-mascot pet-fox')
   copy.append(el('h2','',s.island||t('知识小岛','Knowledge Island')),el('div','ks-sub',t('当前布局 · ','Layout · ')+[t('目录优先','Folders'),t('伙伴优先','Animals'),t('笔记优先','Notes')][s.layout]))
   const redraw=()=>{if(shell.isConnected)draw()}
   actions.append(button(t('预览与更换布局','Change layout'),()=>{close();chooseLayout(this,redraw)},'ks-action'),button(t('登岛向导','Guided setup'),()=>{close();welcome(this,redraw)},'ks-guide'))
   hero.append(avatar,copy,actions);shell.append(hero)
   function group(key,icon,label,desc){
    const box=el('details','ks-box'),head=el('summary'),mark=el('span','ks-icon'),text=el('div','ks-copy'),body=el('div','ks-body')
    setIcon(mark,icon);text.append(el('strong','',label),el('div','ks-sub',desc))
    head.append(mark,text,el('span','ks-chevron'));box.append(head,body);shell.append(box)
    box.open=opened.has(key)
    box.ontoggle=()=>{if(box.isConnected){if(box.open)opened.add(key);else opened.delete(key)}}
    return body
   }
   const row=(g,key,label,desc='')=>{
    const r=new Setting(g).setName(label);if(desc)r.setDesc(desc)
    r.settingEl.dataset.ks=key;return r
   }
   const toggle=(g,key,label,help)=>row(g,key,label,help).addToggle(x=>x.setValue(s[key]).onChange(v=>change(key,v)))
   const choice=(g,k,label,opts,help)=>row(g,k,label,help).addDropdown(x=>{for(const [v,l] of opts)x.addOption(String(v),l);x.setValue(String(s[k])).onChange(v=>change(k,k==='limit'?Number(v):v))})
   const blocks=[['diary',t('小岛日记','Island journal'),t('显示今日日记、随手记和近 7 天的记录。','Show today’s note, quick entry and weekly activity.')],['quick',t('快捷操作','Shortcuts'),t('在小岛邮局收集灵感、添加收藏或随机读一篇笔记。','Capture ideas, pin items or open a random note.')],['favorites',t('我的收藏','Favorites'),t('在首页显示收藏的笔记和文件夹。隐藏后仍保留收藏。','Hiding this section keeps your saved items.')],['recent',t('最近活动','Recent activity'),t('查看最近打开、修改或创建的笔记。','See recently opened, edited or created notes.')]]
   const display=group('display','layout-dashboard',t('首页显示','Home sections'),blocks.filter(([k])=>s[k]).map(x=>x[1]).concat(s.post.enabled?[t('小岛来信','Mail')]:[]).join(' · ')||t('仅显示岛屿入口','Only island cards'))
   row(display,'seasons',t('四季小岛','Island seasons'),seasonTitle(t,sceneAt(s))).addButton(x=>x.setButtonText(t('预览与更换封面','Change cover')).onClick(()=>{close();weatherPanel(this,redraw)}))
   for(const [key,label,help] of blocks)toggle(display,key,label,help)
   row(display,'mail',t('小岛来信','Island mail'),t('每天由伙伴寄来一篇旧笔记。','Rediscover a note each day.')).addToggle(x=>x.setValue(s.post.enabled).onChange(v=>change('post',{...s.post,enabled:v})))
   row(display,'mailOptions',t('回顾范围','Mail filters'),t('至少 '+s.post.age+' 天未编辑 · '+(s.post.scope?'指定目录':'全部可见目录'),s.post.age+' days since edit')).addButton(b=>b.setButtonText(t('回顾设置','Settings')).onClick(()=>postOptions(this,draw)))
   const cards=group('cards','folders',t('目录与伙伴','Folders & partners'),(s.manual?t('仅自选','Custom only'):t('自动补齐','Automatic'))+' · '+t('已选 '+s.cards.length+' 个，最多显示 '+s.limit+' 个',s.cards.length+' selected, up to '+s.limit+' visible'))
   toggle(cards,'cottage',t('显示伙伴小屋','Show companion cottage'),t('在首页或更换伙伴时进入小屋。陪伴记录按动物保存在本库。','Visit from home or the picker. Days are saved per animal in this vault.'))
   toggle(cards,'manual',t('只显示我选的入口','Only show my choices'),t('关闭后，用最近更新的根目录补齐空位。','Turn off to fill remaining spaces with recently updated folders.'))
   choice(cards,'limit',t('首页最多显示','Home card limit'),Array.from({length:12},(_,i)=>[i+1,t((i+1)+' 个',String(i+1))]),s.cards.length>s.limit?t('部分入口超过显示上限，可提高上限或调整顺序。','Raise the limit or reorder to show more cards.'):'')
   function collection(g,k,label,desc,add,remove){
    const a=s[k]
    row(g,k,label,desc).addButton(b=>b.setButtonText(add).onClick(()=>{
     if(k==='cards')return plugin.edit(-1,draw)
     plugin.pick(k==='exclude',f=>change(k,[...new Set([...a,f.path])]),'',k==='pins')
    }))
    a.forEach((x,i)=>{
     const r=row(g,k+i,x.label||x.path||x,x.label?x.path:'')
     if(k==='cards')r.addButton(b=>b.setButtonText(t('编辑','Edit')).onClick(()=>plugin.edit(i,draw)))
     if(k!=='exclude')for(const delta of [-1,1]){
      const n=i+delta
      if(n<0||n>=a.length)continue
      r.addButton(b=>b.setButtonText(delta<0?t('上移','Up'):t('下移','Down')).onClick(()=>{const next=a.slice();[next[n],next[i]]=[next[i],next[n]];return change(k,next)}))
     }
     r.addButton(b=>b.setButtonText(remove).onClick(()=>change(k,a.filter((_,j)=>i!==j))))
    })
   }
   const plugin=this
   collection(cards,'cards',t('自选入口','Selected items'),t('选择文件夹或笔记。点「编辑」可换伙伴、改名称和配色。移除入口会保留原文件。','Edit a card to change its partner, label or color. Removing it keeps the file.'),t('添加入口','Add card'),t('移除','Remove'))
   const pins=group('pins','star',t('我的收藏','Favorites'),t('已收藏 '+s.pins.length+' 项，管理常用笔记和文件夹',s.pins.length+' saved notes and folders'))
   collection(pins,'pins',t('收藏顺序','Favorite items'),s.favorites?t('顺序与首页一致。取消收藏会保留原文件。','Shown in this order. Unpinning keeps the file.'):t('首页已隐藏收藏，可在「首页显示」中开启。','Enable Favorites under Home sections.'),t('添加收藏','Add favorite'),t('取消收藏','Unpin'))
   const root=t('库的根目录','Vault root')
   const file=group('files','folder-cog',t('日记、收集与隐藏','Journal, capture & visibility'),t('快速收集存到','Capture in ')+(s.inbox||root)+' · '+t('已隐藏 '+s.exclude.length+' 个目录',s.exclude.length+' hidden folders'))
   const diary=diaryConfig(this)
   const journal=row(file,'journal',t('日记保存位置','Journal folder'),diary.unavailable?t('暂时无法读取日记设置，请检查核心插件「日记」后重试。','Check the Daily notes core plugin and try again.'):(s.diaryFolder==null?t('自动','Auto'):t('自选','Custom'))+' · '+(diary.folder||root)+' · '+diary.format)
   journal.addButton(b=>b.setButtonText(t('选择文件夹','Choose folder')).onClick(()=>this.pick(true,f=>change('diaryFolder',f.path))))
   if(s.diaryFolder!=null)journal.addButton(b=>b.setButtonText(t('恢复自动','Reset')).onClick(()=>change('diaryFolder',null)))
   const dest=row(file,'inbox',t('快速收集的保存位置','Capture folder'),s.inbox||root).addButton(b=>b.setButtonText(t('选择文件夹','Choose folder')).onClick(()=>this.pick(true,f=>change('inbox',f.path))))
   if(s.inbox)dest.addButton(b=>b.setButtonText(t('恢复根目录','Use vault root')).onClick(()=>change('inbox','')))
   collection(file,'exclude',t('首页隐藏的目录','Hidden folders'),t('小岛的目录、搜索和最近活动会跳过这些目录及子目录。库里的文件仍可访问。','Excluded from island cards, search and activity. Files remain accessible in your vault.'),t('隐藏目录','Hide folder'),t('恢复显示','Show again'))
   const basics=group('general','settings-2',t('小岛与偏好','Island preferences'),t('岛名、昵称、语言和启动设置','Island name, nickname, language and startup'))
   for(const [key,label,desc] of [['island',t('岛名','Island name'),t('只改变首页名称，库名不变。','Your vault name stays the same.')],['name',t('你的昵称','Nickname'),t('用于首页问候语。留空时显示岛名。','Used for greetings. Leave blank for the island name.')]]){
    row(basics,key,label,desc).addText(x=>{x.inputEl.maxLength=24;x.setValue(s[key]||'').onChange(v=>{this.s[key]=v;if(key==='island')copy.firstChild.textContent=v.trim()||t('知识小岛','Knowledge Island');return this.save()})})
   }
   choice(basics,'language','语言 / Language',[['auto',t('跟随系统','System')],['zh','中文'],['en','English']])
   toggle(basics,'auto',t('打开库时进入小岛','Open home at startup'),t('关闭后，仍可通过侧栏的叶子图标打开。','The leaf icon in the sidebar always opens home.'))
   if(focus)shell.querySelector('[data-ks="'+focus+'"] :is(select,input,button,[tabindex])')?.focus({preventScroll:true})
   c.scrollTop=scroll
  }
  draw()
 }
}
module.exports=Island
module.exports.default=Island
