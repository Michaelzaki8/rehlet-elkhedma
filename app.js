/* رحلة الخدمة — التطبيق الرئيسي (بيشتغل مع js/main.js اللي بيربطه بـ Firebase) */
var CFG=window.CFG,LAND=window.LAND||'',IMG=window.STATUE||'statue.jpg';
var $=function(i){return document.getElementById(i)},NS='http://www.w3.org/2000/svg';

function E(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function NQ(n){return n==1?'نقطة واحدة':n==2?'نقطتان':n>=3&&n<=10?n+' نقاط':n+' نقطة'}

var CR=CFG.criteria.slice(),ICO=['📖','📞','⛪','⏰'],NK='jr1';
var POS=[[919,370],[822,416],[776,291],[590,222],[548,150],[468,152],[402,214],[508,305],[432,335],[640,312],[172,383],[103,125]];
var VOFF={6:[0,22],7:[0,-8],8:[14,42]};
var ST=CFG.stations.map(function(s,i){var o={n:s.n,t:s.t,x:POS[i][0],y:POS[i][1],d:{n:s.n,t:s.t}};if(i==2)o.s=1;if(i==5)o.s=1.25;if(i==8)o.s=1.6;if(i==11)o.g=1;o.R=o.g?44:24*(o.s||1);if(VOFF[i])o.v=VOFF[i];return o});
var CRD=CFG.criteria.slice();
var S={sv:CFG.servants.map(function(s,i){var o={};for(var k in s)o[k]=s[k];o.order=i;return o}),weeks:[],rec:{},bon:[],adj:[],admin:false,sel:null,wk:null,ready:0,rot:false,mob:false,dock:false,tab:0,mode:0,crit:0,pick:null,bp:null,pts:3},BS={},AVS={},segs=[],sts=[],prevR=null,db=null,store=null,Q={},TT={};
try{S.mob=matchMedia('(max-width: 860px)').matches;S.rot=S.mob}catch(e){}
var SAFE=false;try{SAFE=/SamsungBrowser/i.test(navigator.userAgent);if(/[?&]safe=1/.test(location.search))SAFE=true;if(/[?&]safe=0/.test(location.search))SAFE=false}catch(e){}
function cv(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
function baseURI(){var svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='-600 -650 2300 1700' width='2300' height='1700'><rect x='-600' y='-650' width='2300' height='1700' fill='"+cv('--sea')+"'/><path d='"+LAND+"' fill='none' stroke='"+cv('--halo')+"' stroke-opacity='.4' stroke-width='11' stroke-linejoin='round'/><path d='"+LAND+"' fill='"+cv('--land')+"' fill-rule='evenodd' stroke='"+cv('--coast')+"' stroke-width='1.3'/></svg>";return 'data:image/svg+xml,'+encodeURIComponent(svg)}
function avURI(g,i,bow,col,mv){var svg=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -68 60 74' width='60' height='74'><style>.lg{transform-box:fill-box;transform-origin:50% 0;animation:walk .6s ease-in-out infinite alternate;animation-play-state:${mv?'running':'paused'}}.lg.bk{animation-direction:alternate-reverse}@keyframes walk{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}.eye{transform-box:fill-box;transform-origin:center;animation:blink 4s infinite}@keyframes blink{94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}.mk{animation:mkf 1.6s infinite}@keyframes mkf{50%{opacity:.2}}</style><g style='color:${col}'>${GM(g,i,bow)}</g></svg>`;return 'data:image/svg+xml,'+encodeURIComponent(svg)}
var CAM={vb:null,manual:false,raf:0,ptr:{},moved:0,tgt:null};
function pt(x,y){return S.rot?[y,(1000-x)*1.35]:[x,y]}
function sp(s){var p=pt(s.x,s.y);return S.rot&&s.v?[p[0]+s.v[0],p[1]+s.v[1]]:p}

function GM(g,i,bow){var f=g=='f',j=i%4,sk=['#f6d0a8','#eab98f','#dca57a','#f2c39c'][j],O="stroke='#2a2438' stroke-width='2' stroke-linejoin='round'",bh='',fh='',hc;
 if(!f){hc=['#5a3520','#e0a93a','#2b1d14','#d6403a'][j];fh=[`<path d='M-16-41Q-18-56 0-55Q18-56 16-41Q9-47 0-46Q-9-47-16-41Z' fill='${hc}'/>`,`<path d='M-16-41Q-19-50-10-53L-8-59L-2-54L3-60L6-54L12-57L12-52Q19-48 16-41Q9-47 0-46Q-9-47-16-41Z' fill='${hc}'/>`,`<g fill='${hc}'><circle cx='-11' cy='-48' r='7'/><circle cx='-4' cy='-53' r='7'/><circle cx='4' cy='-53' r='7'/><circle cx='11' cy='-48' r='7'/><circle cy='-49' r='7'/></g>`,`<path d='M-17-42Q-18-60 0-60Q18-60 17-42Q0-47-17-42Z' fill='${hc}'/><path d='M-17-43Q0-49 17-43L20-40Q0-46-20-40Z' fill='#a82b27'/>`][j]}
 else{hc=['#5a3520','#2b1d14','#c8641e','#7a4a2a'][j];var cap=`<path d='M-16-41Q-18-56 0-55Q18-56 16-41Q10-44 6-47Q-4-42-16-41Z' fill='${hc}'/>`;bh=[`<circle cx='-20' cy='-37' r='6' fill='${hc}'/><circle cx='20' cy='-37' r='6' fill='${hc}'/>`,`<rect x='-19' y='-54' width='38' height='34' rx='14' fill='${hc}'/>`,`<circle cy='-59' r='7' fill='${hc}'/>`,`<rect x='-19' y='-53' width='38' height='26' rx='12' fill='${hc}'/>`][j];fh=cap+[`<path d='M0-55l-7-5v10zM0-55l7-5v10z' fill='${bow||'#ff6fa0'}'/>`,'',`<rect x='-3' y='-56' width='6' height='3' fill='#ffd84a'/>`,`<path d='M-16-44Q0-50 16-44v4Q0-46-16-40z' fill='#4fb3d9'/><circle cx='11' cy='-47' r='3.5' fill='#ffd84a'/>`][j]}
 var lc=f?sk:'#4a5a8a';
 return `<ellipse rx='13' ry='3' fill='#0003'/><g ${O}>${bh}<g class='lg'><rect x='-8' y='-11' width='7' height='9' rx='3' fill='${lc}'/><rect x='-9' y='-4' width='9' height='5' rx='2.5' fill='#3a2f2f'/></g><g class='lg bk'><rect x='1' y='-11' width='7' height='9' rx='3' fill='${lc}'/><rect x='0' y='-4' width='9' height='5' rx='2.5' fill='#3a2f2f'/></g>${f?`<path d='M-8-23h16l5 17q0 2-2 2h-22q-2 0-2-2z' fill='currentColor'/>`:`<rect x='-9' y='-23' width='18' height='15' rx='6' fill='currentColor'/>`}<g class='lg bk'><rect x='-14.5' y='-22' width='5.5' height='12' rx='2.7' fill='currentColor'/><circle cx='-11.7' cy='-9.5' r='3' fill='${sk}'/></g><g class='lg'><rect x='9' y='-22' width='5.5' height='12' rx='2.7' fill='currentColor'/><circle cx='11.7' cy='-9.5' r='3' fill='${sk}'/></g><circle cx='-16.5' cy='-38' r='3.6' fill='${sk}'/><circle cx='16.5' cy='-38' r='3.6' fill='${sk}'/><rect x='-16' y='-53' width='32' height='29' rx='13' fill='${sk}'/>${fh}</g><g class='eye' fill='#2a2438'><ellipse cx='-6' cy='-37' rx='1.9' ry='2.5'/><ellipse cx='6' cy='-37' rx='1.9' ry='2.5'/></g>${f?`<ellipse cx='-10.5' cy='-31.5' rx='2.6' ry='1.5' fill='#ffb4aa' opacity='.3'/><ellipse cx='10.5' cy='-31.5' rx='2.6' ry='1.5' fill='#ffb4aa' opacity='.3'/>`:''}<path d='M-3-31q3 3 6 0' fill='none' stroke='#2a2438' stroke-width='1.6' stroke-linecap='round'/><path class='mk' d='M-23-48q-3 4-1 8M23-48q3 4 1 8' fill='none' stroke='#2a2438' stroke-width='1.5' stroke-linecap='round'/>`}

function AV(g,n,i,b,bow,col){var r=S.rot,sc=r?1:.8,art=SAFE?`<image href='${avURI(g,i,bow,col,false)}' x='${-30*sc}' y='${-68*sc}' width='${60*sc}' height='${74*sc}'/>`:`<g transform='scale(${sc})'>${GM(g,i,bow)}</g>`;return `<g class='b'>${art}</g><text class='nl' y='${r?17:13}' font-size='${r?15:11}'>${esc(n)}</text>${b?`<text class='bdg' y='${r?33:25}' font-size='${r?14:10}'>⚡ ${b}</text>`:''}`}


var GEO=[['إيطاليا',15.2,40.6],['اليونان',19.2,39.3],['تركيا',34.5,39.6],['سوريا',36.9,34.4],['ليبيا',18,32.3]];
function buildMap(){
 var svg=$('map'),rot=S.rot,fs=rot?[21,15]:[15,11];
 while(svg.firstChild)svg.removeChild(svg.firstChild);
 AVS={};segs=[];sts=[];
 svg.setAttribute('viewBox',rot?'0 0 580 1350':'0 0 1000 580');svg.setAttribute('class',rot?'vert':'land');
 E('rect',{x:-3000,y:-3000,width:8000,height:8000,class:'sea'},svg);
 var g=E('g',{},svg);if(rot)g.setAttribute('transform','matrix(0 -1.35 1 0 0 1350)');
 if(SAFE){E('image',{href:baseURI(),x:-600,y:-650,width:2300,height:1700},g)}else{E('path',{d:LAND,class:'halo'},g);E('path',{d:LAND,class:'land'},g)}
 var sq=pt(420,480);E('text',{x:sq[0],y:sq[1],class:'geo sea-t','font-size':rot?26:22},svg).textContent='البحر المتوسط';
 GEO.forEach(function(q){var p=pt((q[1]-9.5)*34.48,(44.65-q[2])*43.76);E('text',{x:p[0],y:p[1],class:'geo','font-size':rot?18:15},svg).textContent=q[0]});
 var cp=pt(70,520),c=E('g',{class:'cmp',transform:'translate('+cp[0]+','+cp[1]+')'},svg);
 E('circle',{r:34},c);E('path',{d:'M0-48L7 0 0 48-7 0ZM-48 0L0-7 48 0 0 7Z'},c);
 var sg=E('g',{fill:'none','stroke-width':4,'stroke-linecap':'round','stroke-dasharray':'3 10'},svg);
 ST.forEach(function(s,i){if(!i)return;var a=sp(ST[i-1]),b=sp(s),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,o=i%2?35:-35;segs.push(E('path',{d:'M'+a[0]+' '+a[1]+'Q'+(mx+o)+' '+(my-o)+' '+b[0]+' '+b[1],class:'rt'},sg))});
 ST.forEach(function(s,i){
  var p=sp(s),gg=E('g',{class:'st',transform:'translate('+p[0]+','+p[1]+')'},svg);
  E('circle',{class:'glow',r:s.R+10},gg);E('circle',{class:'base',r:s.R},gg);
  E('text',{class:'num hide',y:7},gg).textContent=s.g?'🏆':'🔒';
  if(s.s||s.g){var md=E('g',{class:'med'},gg);
   if(s.s){E('circle',{r:s.R+4,fill:'#c8962e'},md);E('image',{href:IMG,x:-s.R,y:-s.R,width:s.R*2,height:s.R*2,'clip-path':'circle('+s.R+'px)'},md)}
   else{E('circle',{r:s.R,fill:'#c8962e'},md);E('text',{class:'num',y:14,style:'font-size:42px'},md).textContent='🏆'}}
  s.le=E('text',{class:'lab','text-anchor':'middle',y:-s.R-fs[1]-6,'font-size':fs[0]},gg);s.le.textContent=s.n;
  s.se=E('text',{class:'sub','text-anchor':'middle',y:-s.R-4,'font-size':fs[1]},gg);s.se.textContent=NQ(s.t);
  sts.push(gg)});
 var dp=rot?[515,48]:[540,518],pl=E('g',{class:'pill',transform:'translate('+dp[0]+','+dp[1]+')'},svg);
 E('rect',{x:-70,y:-15,width:140,height:30,rx:15},pl);E('text',{y:6,'text-anchor':'middle','font-size':15},pl).textContent='🚩 نقطة البداية';
 E('g',{id:'avs'},svg)}
function focusSt(i){setTimeout(function(){try{sts[i].scrollIntoView({block:'center',inline:'nearest',behavior:'smooth'})}catch(e){}},350)}

function reached(p){return ST.filter(function(s){return p>=s.t}).length}
function fmt(d){return new Date(d+'T12:00:00').toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'long',year:'numeric'})}
function msg(m){$('msg').textContent=m||''}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t.tm);t.tm=setTimeout(function(){t.classList.remove('show')},2800)}
function confetti(){for(var i=0;i<46;i++){var d=document.createElement('i');d.style.cssText='position:fixed;top:30%;left:50%;width:9px;height:14px;background:hsl('+Math.random()*360+',85%,55%);z-index:30;border-radius:2px';document.body.appendChild(d);var a=d.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+(Math.random()*700-350)+'px,'+(Math.random()*500+100)+'px) rotate('+Math.random()*720+'deg)',opacity:0}],{duration:1600+Math.random()*800,easing:'cubic-bezier(.2,.8,.4,1)'});a.onfinish=function(){this.effect.target.remove()}}}
function totals(){var t={};S.sv.forEach(function(v){t[v.id]=0});BS={};for(var k in S.rec){var r=S.rec[k];if(t[r.sid]!==undefined)t[r.sid]+=(r.c||[]).filter(Boolean).length}S.bon.forEach(function(b){if(t[b.sid]!==undefined){t[b.sid]+=b.pts;BS[b.sid]=(BS[b.sid]||0)+b.pts}});var aj={};S.adj.forEach(function(a){aj[a.sid]=(aj[a.sid]||0)+a.pts});for(var k2 in aj)if(t[k2]!==undefined)t[k2]=Math.max(0,t[k2]+aj[k2]);return t}

var AVW=function(v){return Math.max(40,Math.round(v.name.length*(S.rot?8.4:6.8)+14))};
function stRect(s){var w=Math.max(s.R*2+8,(s.n||'').length*(S.rot?10:8)+16),p=sp(s);return[p[0]-w/2,p[1]-s.R-(S.rot?46:36),p[0]+w/2,p[1]+s.R+4]}
function hit(a,b){var x=Math.min(a[2],b[2])-Math.max(a[0],b[0]),y=Math.min(a[3],b[3])-Math.max(a[1],b[1]);return x>0&&y>0?x*y:0}
function layoutGroup(r,list,placed){
 var n=list.length,rot=S.rot,sx=rot?100:90,sy=rot?94:80,out=[];
 if(r==0){for(var i=0;i<n;i++){out.push(rot?[515,114+i*sy]:[950-(i%4)*sx,i<4?478:554])}return out}
 var s=ST[r-1],p=sp(s),best=null;
 var shape={
  below:function(i,per){var row=Math.floor(i/per),idx=i%per,cnt=Math.min(per,n-row*per);return[p[0]+(idx-(cnt-1)/2)*sx,p[1]+s.R+(rot?66:56)+row*sy]},
  above:function(i,per){var row=Math.floor(i/per),idx=i%per,cnt=Math.min(per,n-row*per);return[p[0]+(idx-(cnt-1)/2)*sx,p[1]-s.R-(rot?100:84)-row*sy]},
  right:function(i,per){var col=Math.floor(i/per),idx=i%per,cnt=Math.min(per,n-col*per);return[p[0]+s.R+sx*.62+col*sx,p[1]+(idx-(cnt-1)/2)*sy+10]},
  left:function(i,per){var col=Math.floor(i/per),idx=i%per,cnt=Math.min(per,n-col*per);return[p[0]-s.R-sx*.62-col*sx,p[1]+(idx-(cnt-1)/2)*sy+10]}
 };
 var shapes=[['below',4],['below',3],['below',2],['right',3],['right',2],['left',3],['left',2],['above',4],['above',3],['above',2]].filter(function(x){return x[1]<=(rot?3:4)});
 shapes.forEach(function(sh,ci){
  var pts=[],sc=ci*2;
  for(var i=0;i<n;i++){var q=shape[sh[0]](i,sh[1]),w=AVW(list[i]),rc=[q[0]-w/2-3,q[1]-(rot?58:50),q[0]+w/2+3,q[1]+(rot?30:26)];
   ST.forEach(function(o,j){if(j!=r-1)sc+=hit(rc,stRect(o))});
   placed.forEach(function(pr){sc+=hit(rc,pr)*2});
   var W=rot?580:1000,H=rot?1350:580;if(rc[0]<4)sc+=(4-rc[0])*90;if(rc[2]>W-4)sc+=(rc[2]-W+4)*90;if(rc[1]<4)sc+=(4-rc[1])*90;if(rc[3]>H-2)sc+=(rc[3]-H+2)*90;
   pts.push(q)}
  if(!best||sc<best.sc)best={sc:sc,pts:pts}});
 return best.pts}
function syncAv(t){var seen={},grp={},placed=[];
 S.sv.forEach(function(v){seen[v.id]=1;var g=AVS[v.id];
  if(!g){g=AVS[v.id]=E('g',{class:'av'},$('avs'));g.onclick=function(e){e.stopPropagation();if(CAM.moved>6){CAM.moved=0;return}S.sel=v.id;render();if(S.admin)showPop(v.id,e)}}
  g.style.color=v.color;
  var key=v.name+v.g+(v.model||0)+(v.bow||'')+(BS[v.id]||0)+S.rot;if(g._k!=key){g._k=key;g.innerHTML=AV(v.g,v.name,v.model||0,BS[v.id],v.bow,v.color)}
  var r=stg(v,t);(grp[r]=grp[r]||[]).push(v)});
 Object.keys(grp).map(Number).sort(function(a,b){return b-a}).forEach(function(r){
  var list=grp[r],pts=layoutGroup(r,list,placed);
  list.forEach(function(v,i){var g=AVS[v.id],x=pts[i][0],y=pts[i][1],w=AVW(v);placed.push([x-w/2-4,y-(S.rot?58:50),x+w/2+4,y+(S.rot?30:26)]);
   if(g._x!==undefined&&(g._x!=x||g._y!=y)){g.classList.add('mv');if(SAFE){var im=g.querySelector('image');if(im)im.setAttribute('href',avURI(v.g,v.model||0,v.bow,v.color,true))}clearTimeout(g._tm);g._tm=setTimeout(function(){g.classList.remove('mv');if(SAFE){var im2=g.querySelector('image');if(im2)im2.setAttribute('href',avURI(v.g,v.model||0,v.bow,v.color,false))}},1500)}
   g._x=x;g._y=y;g.style.transform='translate('+x+'px,'+y+'px)';g.classList.toggle('dim',!!S.sel&&S.sel!=v.id)})});
 for(var id in AVS)if(!seen[id]){AVS[id].remove();delete AVS[id]}}
function curVB(){var a=($('map').getAttribute('viewBox')||'0 0 1000 580').split(/[ ,]+/).map(Number);return{x:a[0],y:a[1],w:a[2],h:a[3]}}
function setVB(v){CAM.vb=v;$('map').setAttribute('viewBox',v.x.toFixed(1)+' '+v.y.toFixed(1)+' '+v.w.toFixed(1)+' '+v.h.toFixed(1))}
function tweenVB(to,ms){cancelAnimationFrame(CAM.raf);var f=CAM.vb||curVB(),t0=performance.now();(function step(t){var k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);setVB({x:f.x+(to.x-f.x)*e,y:f.y+(to.y-f.y)*e,w:f.w+(to.w-f.w)*e,h:f.h+(to.h-f.h)*e});if(k<1)CAM.raf=requestAnimationFrame(step)})(t0)}
function resetVB(){cancelAnimationFrame(CAM.raf);CAM.vb=null;CAM.tgt=null;$('map').setAttribute('viewBox',S.rot?'0 0 580 1350':'0 0 1000 580')}
function fitBox(b){var r=$('map').getBoundingClientRect();if(r.width<20||r.height<20)return null;var asp=r.width/r.height,w=b.w,h=b.h;if(w/h<asp)w=h*asp;else h=w/asp;return{x:b.x+b.w/2-w/2,y:b.y+b.h/2-h/2,w:w,h:h}}
function autoFit(force){
 if(!S.dock)return;var rects=[];
 S.sv.forEach(function(v){var g=AVS[v.id];if(g&&g._x!==undefined){var w=AVW(v);rects.push([g._x-w/2-10,g._y-66,g._x+w/2+10,g._y+34])}});
 var occ={};S.sv.forEach(function(v){var r=stg(v,TT);if(r>0)occ[r]=1});Object.keys(occ).forEach(function(r){var s=ST[r-1],q=stRect(s);rects.push([q[0]-8,q[1]-8,q[2]+8,q[3]+8])});
 var full=S.rot?{x:0,y:0,w:580,h:1350}:{x:0,y:0,w:1000,h:580},bb;
 if(!rects.length)bb=full;else{bb={x:1e9,y:1e9,w:0,h:0};var x2=-1e9,y2=-1e9;rects.forEach(function(q){bb.x=Math.min(bb.x,q[0]);bb.y=Math.min(bb.y,q[1]);x2=Math.max(x2,q[2]);y2=Math.max(y2,q[3])});bb.w=x2-bb.x;bb.h=y2-bb.y;
  var mw=S.rot?330:520,mh=S.rot?420:300;if(bb.w<mw){bb.x-=(mw-bb.w)/2;bb.w=mw}if(bb.h<mh){bb.y-=(mh-bb.h)/2;bb.h=mh}
  if(bb.w*bb.h>full.w*full.h*.8)bb=full}
 var pad=.06;bb={x:bb.x-bb.w*pad,y:bb.y-bb.h*pad,w:bb.w*(1+2*pad),h:bb.h*(1+2*pad)};
 var to=fitBox(bb);if(!to)return;
 if(!force&&CAM.tgt&&Math.abs(CAM.tgt.x-to.x)+Math.abs(CAM.tgt.y-to.y)+Math.abs(CAM.tgt.w-to.w)<6)return;
 CAM.tgt=to;tweenVB(to,550)}
function zoomAt(cx,cy,f){var r=$('map').getBoundingClientRect(),v=CAM.vb||curVB();if(r.width<20)return;var u=v.x+(cx-r.left)/r.width*v.w,w2=Math.max(220,Math.min(2600,v.w*f)),h2=w2*v.h/v.w,k=w2/v.w;cancelAnimationFrame(CAM.raf);CAM.manual=true;setVB({x:u-(cx-r.left)/r.width*w2,y:v.y+(cy-r.top)/r.height*v.h-(cy-r.top)/r.height*h2,w:w2,h:h2})}
(function(){var m=$('map'),pts={},last=null;
 function dk(){return document.body.classList.contains('dk')}
 m.addEventListener('pointerdown',function(e){if(!dk())return;pts[e.pointerId]={x:e.clientX,y:e.clientY};CAM.moved=0;last=null});
 m.addEventListener('pointermove',function(e){if(!dk()||!pts[e.pointerId])return;var p=pts[e.pointerId],ids=Object.keys(pts),r=m.getBoundingClientRect(),v=CAM.vb||curVB();
  if(ids.length==1){var dx=e.clientX-p.x,dy=e.clientY-p.y;CAM.moved+=Math.abs(dx)+Math.abs(dy);if(CAM.moved>6){cancelAnimationFrame(CAM.raf);CAM.manual=true;setVB({x:v.x-dx*v.w/r.width,y:v.y-dy*v.h/r.height,w:v.w,h:v.h})}}
  else if(ids.length==2){var o=pts[ids.find(function(i){return i!=e.pointerId})],d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(e.clientX-o.x,e.clientY-o.y);CAM.moved=99;if(d0>10&&d1>10)zoomAt((e.clientX+o.x)/2,(e.clientY+o.y)/2,d0/d1)}
  pts[e.pointerId]={x:e.clientX,y:e.clientY}});
 var up=function(e){delete pts[e.pointerId]};m.addEventListener('pointerup',up);m.addEventListener('pointercancel',up);m.addEventListener('pointerleave',up);
 m.addEventListener('wheel',function(e){if(!dk())return;e.preventDefault();zoomAt(e.clientX,e.clientY,e.deltaY>0?1.18:1/1.18)},{passive:false});
 var c=$('cam');if(c)c.onclick=function(e){var b=e.target.closest('[data-z]');if(!b)return;var r=m.getBoundingClientRect(),z=b.dataset.z;if(z=='fit'){CAM.manual=false;autoFit(true)}else zoomAt(r.left+r.width/2,r.top+r.height/2,z=='in'?1/1.35:1.35)}})();
function render(){
 var t=TT=totals();if(S.ready>=5&&!S.rpDone){S.rpDone=1;startReplay(t)}var od=S.sv.slice().sort(function(a,b){return t[b.id]-t[a.id]||a.order-b.order}),lead=Math.max.apply(null,[0].concat(S.sv.map(function(v){return stg(v,t)})));
 sts.forEach(function(g,i){g.classList.toggle('on',lead>i)});
 segs.forEach(function(s,i){s.classList.toggle('on',i<lead-1)});
 syncAv(t);if(S.dock&&!CAM.manual)autoFit();
 if(S.ready>=5){if(prevR&&!S.rp)saveSeen(t);if(prevR)S.sv.forEach(function(v){var a=prevR[v.id],b=reached(t[v.id]);if(a!==undefined&&b>a){confetti();toast('🎉 '+v.name+(v.g=='f'?' وصلت ':' وصل ')+ST[b-1].n)}});prevR={};S.sv.forEach(function(v){prevR[v.id]=reached(t[v.id])});if(S.rot&&!S.sc){S.sc=1;focusSt(Math.max(0,lead-1))}}
 $('lb').innerHTML=od.map(function(v,n){var p=t[v.id],r=reached(p),nx=ST[r],pr=r?ST[r-1].t:0,w=nx?Math.round((p-pr)/(nx.t-pr)*100):100;return `<div class='row${S.sel==v.id?' sel':''}' data-id='${esc(v.id)}' style='--c:${v.color}'><div class='rk'>${['🥇','🥈','🥉'][n]||n+1}</div><div><div class='nm'>${esc(v.name)}</div>${BS[v.id]?`<div class='bd'>⚡ بونص ${BS[v.id]}</div>`:''}<div class='bar'><i style='width:${w}%'></i></div></div><div class='pt'>${p}</div></div>`}).join('');
 var h='';S.sv.forEach(function(v){var es=S.bon.filter(function(b){return b.sid==v.id});if(es.length)h+=`<div class='bg'><b>${esc(v.name)}</b> <span class='pt'>⚡ ${BS[v.id]}</span>${es.map(function(b){return `<div class='be'><span>+${b.pts} — ${esc(b.reason||'بدون سبب')}</span>${S.admin?`<button class='x' data-del='${esc(b.id)}'>✕</button>`:''}</div>`}).join('')}</div>`});
 $('bl').innerHTML=h||`<div class='be'>لسه مفيش بونص</div>`;
 if(S.admin)renderAdmin();var pp=$('pop');if(pp.style.display=='block'){var pv=S.sv.filter(function(u){return u.id==pp.dataset.id})[0];if(pv)$('pn').textContent=pv.name+' — '+NQ(t[pv.id]||0)}}
function openSheet(o){S.dock=o;$('dock').hidden=!o;document.body.classList.toggle('dk',o);CAM.manual=false;if($('cam'))$('cam').hidden=!o;if(S.mob&&S.rot==o){S.rot=!o;buildMap();render()}if(o)setTimeout(function(){autoFit(true)},80);else resetVB()}
function chips(sel,act){return '<div class="chs">'+S.sv.map(function(v){return '<button class="cs'+(sel==v.id?' on':'')+'" data-a="'+act+'" data-s="'+esc(v.id)+'" style="--c:'+v.color+'"><span>'+esc(v.name)+'</span></button>'}).join('')+'</div>'}
function checkNews(t,force){startReplay(t,force)}

(function(){var d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');['p0','p1','p2','p3'].forEach(function(id){var e=$(id);Object.defineProperty(e,'innerHTML',{set:function(v){if(this._h===v)return;this._h=v;d.set.call(this,v)},get:function(){return d.get.call(this)}})})})();
function crec(sid){return(S.rec[S.wk+'_'+sid]||{}).c||[0,0,0,0]}
function when(t){return new Date(t).toLocaleString('ar-EG-u-nu-latn',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}
function go(i){S.tab=Math.max(0,Math.min(3,i));$('pages').style.transform='translateX('+S.tab*100+'%)';$('ind').style.transform='translateX('+(-S.tab*100)+'%)';for(var k=0;k<4;k++){$('p'+k).classList.toggle('act',k==S.tab);$('tabs').children[k+1].classList.toggle('act',k==S.tab)}}
function setTick(sid,j,val){if(!S.wk||!db)return;var k=S.wk+'_'+sid,wk=S.wk,c=crec(sid).slice();c[j]=val===undefined?(c[j]?0:1):val;S.rec[k]={id:k,week:wk,sid:sid,c:c};render();var pe=document.querySelector('#p0 [data-a=tick][data-s="'+sid+'"][data-j="'+j+'"]');if(pe)pe.classList.add('pop');wr(k,function(){return db.doc('records/'+k).set({week:wk,sid:sid,c:c})})}
function addWeek(d){if(!d||!db)return;S.wk=d;if(S.weeks.indexOf(d)<0)S.weeks.push(d);render();wr('w'+d,function(){return db.doc('weeks/'+d).set({date:d})})}
function lsOK(){try{localStorage.setItem('jr_t','1');localStorage.removeItem('jr_t');return true}catch(e){return false}}
function saveSeen(t){if(!lsOK())return;var st={};S.sv.forEach(function(v){st[v.id]=reached(t[v.id]||0)});try{localStorage.setItem(NK,JSON.stringify({st:st,ts:Date.now()}))}catch(e){}}
$('nok').onclick=function(){$('news').hidden=true};

function settingsHTML(){return `<h3>أسماء المعايير</h3><div class='cfr'>${CR.map(function(c,j){return `<input data-cr='${j}' value='${esc(c)}' maxlength='24'>`}).join('')}</div><h3>المحطات والنقط المطلوبة</h3>${ST.map(function(s,i){return `<div class='sr'><span>${i+1}</span><input data-sn='${i}' value='${esc(s.n)}' maxlength='20'><input data-sp='${i}' type='number' min='1' max='999' value='${s.t}'></div>`}).join('')}<div class='ar2'><button class='big1' data-a='savecfg'>حفظ الإعدادات</button><button class='sec' data-a='resetcfg'>رجوع للأصلي</button></div><button class='sec' data-a='logout' style='margin-top:14px;width:100%'>تسجيل خروج الأدمن</button>`}
function renderAdmin(){
 $('fab').hidden=false;
 var ws=S.weeks.slice().sort();if(!S.wk||ws.indexOf(S.wk)<0)S.wk=ws.length?ws[ws.length-1]:null;
 if(!S.sv.some(function(u){return u.id==S.pick}))S.pick=S.sv.length?S.sv[0].id:null;
 if(!S.sv.some(function(u){return u.id==S.bp}))S.bp=S.sv.length?S.sv[0].id:null;
 var bv=$('br')?$('br').value:'';
 var om=S.nav?S.nav.mode:S.mode,oc=S.nav?S.nav.crit:S.crit;var i=ws.indexOf(S.wk);
 var nx=ws.length?new Date(ws[ws.length-1]+'T12:00:00'):new Date((CFG.startDate||'2026-12-04')+'T12:00:00');if(ws.length)nx.setDate(nx.getDate()+7);var nd=nx.toISOString().slice(0,10);
 var h=`<div class='r1'><div class='wn'><button class='ic' data-a='wk' data-d='-1'${i<=0?' disabled':''}><svg viewBox='0 0 24 24' width='20' height='20'><path d='M9 5l7 7-7 7' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/></svg></button><b>${S.wk?fmt(S.wk):'مفيش أسابيع'}</b><button class='ic' data-a='wk' data-d='1'${i<0||i>=ws.length-1?' disabled':''}><svg viewBox='0 0 24 24' width='20' height='20'><path d='M15 5l-7 7 7 7' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/></svg></button></div><div class='r1b'><label class='ib dt'>📅<input type='date' id='nw'></label><button class='ib' data-a='addw' data-d='${nd}'>＋ أسبوع</button></div></div>`;
 if(S.wk){
  h+=`<div class='r2'><div class='seg' data-i='${om}'><button data-a='mode' data-m='0' class='${om?'':'on'}'>بالمعيار</button><button data-a='mode' data-m='1' class='${om?'on':''}'>بالخادم</button></div></div>`;
  if(!S.mode){
   h+=`<div class='crs'>${CR.map(function(c,j){return `<button data-a='crit' data-j='${j}' class='${oc==j?'on':''}'><em>${ICO[j]}</em>${esc(c)}</button>`}).join('')}</div><div class='tg'><button class='t all' data-a='all'>✓ الكل</button>${S.sv.map(function(v){var on=crec(v.id)[S.crit];return `<button class='t${on?' on':''}' data-a='tick' data-s='${esc(v.id)}' data-j='${S.crit}' style='--c:${v.color}'><span class='tn'>${esc(v.name)}</span><i class='ck'>${on?'✓':''}</i></button>`}).join('')}</div>`}
  else{
   var pv=S.sv.filter(function(u){return u.id==S.pick})[0],c=pv?crec(pv.id):[0,0,0,0];
   h+=chips(S.pick,'pick')+(pv?`<div class='big'>${CR.map(function(cn,j){return `<button class='b4${c[j]?' on':''}' data-a='tick' data-s='${esc(pv.id)}' data-j='${j}'><span>${ICO[j]}</span>${esc(cn)}</button>`}).join('')}</div>`:'')}
 }else h+=`<div class='em'>ابدأ بإضافة أول أسبوع بزرار «＋ أسبوع»</div>`;
 $('p0').innerHTML=h;
 if(S.nav){S.nav=null;$('p0').querySelectorAll('.tg,.big').forEach(function(e){e.classList.add('fx')});setTimeout(function(){var sg=$('p0').querySelector('.seg');if(sg){sg.dataset.i=S.mode;sg.querySelectorAll('button').forEach(function(b,k){b.classList.toggle('on',k==S.mode)})}$('p0').querySelectorAll('.crs button').forEach(function(b,k){b.classList.toggle('on',k==S.crit)})},30)}
 $('p1').innerHTML=`${chips(S.bp,'bpick')}<div class='pc'>${[1,2,3,4,5].map(function(k){return `<button data-a='pts' data-n='${k}' class='${S.pts==k?'on':''}'>+${k}</button>`}).join('')}</div><input id='br' placeholder='سبب البونص' maxlength='200'><button class='big1' data-a='bonus'>⚡ إضافة بونص</button>`;
 $('p2').innerHTML=settingsHTML();
 var ev=[],nm={};S.sv.forEach(function(v){nm[v.id]=v.name});
 S.bon.forEach(function(b){if(nm[b.sid])ev.push({t:b.at,k:'b',id:b.id,sid:b.sid,x:'⚡ بونص +'+b.pts+(b.reason?' — '+b.reason:'')})});
 S.adj.forEach(function(a){if(nm[a.sid])ev.push({t:a.at,k:'a',id:a.id,sid:a.sid,x:(a.pts>0?'✅ +':'↩️ −')+Math.abs(a.pts)})});
 ev.sort(function(a,b){return b.t-a.t});
 $('p3').innerHTML=(ev.slice(0,20).map(function(e){return `<div class='hr'><b>${esc(nm[e.sid])}</b><span>${esc(e.x)}<small>${when(e.t)}</small></span><button class='x' data-a='undo' data-k='${e.k}' data-id='${esc(e.id)}'>تراجع</button></div>`}).join('')||`<div class='em'>لسه مفيش تعديلات</div>`)+`<button class='sec' data-a='news' style='margin-top:10px;width:100%'>↻ جرّب شاشة «الجديد» على جهازك</button>`;
 if($('br'))$('br').value=bv;
}
function saveCfg(){
 var q=function(s){return $('p2').querySelector(s)},nm=[],pts=[],cr=[];
 for(var i=0;i<ST.length;i++){nm.push(q('[data-sn="'+i+'"]').value.trim());pts.push(Math.round(+q('[data-sp="'+i+'"]').value))}
 for(var j=0;j<4;j++)cr.push(q('[data-cr="'+j+'"]').value.trim());
 for(i=0;i<nm.length;i++){if(!nm[i]){toast('⚠️ اسم المحطة '+(i+1)+' فاضي');return}if(!(pts[i]>=1)){toast('⚠️ نقط المحطة '+(i+1)+' لازم تكون رقم');return}if(i&&pts[i]<=pts[i-1]){toast('⚠️ نقط المحطة '+(i+1)+' لازم تكون أكبر من اللي قبلها');return}}
 for(j=0;j<4;j++)if(!cr[j]){toast('⚠️ اسم المعيار '+(j+1)+' فاضي');return}
 wr('cfg',function(){return db.doc('settings/main').set({stations:nm.map(function(n,i){return{n:n,t:pts[i]}}),criteria:cr})});toast('✅ اتحفظت الإعدادات')}
function applySettings(snap){
 var d=snap&&snap.exists?snap.data():null;
 ST.forEach(function(s,i){var x=d&&d.stations&&d.stations[i];s.n=x&&x.n?String(x.n):s.d.n;s.t=x&&+x.t>0?+x.t:s.d.t;if(s.le){s.le.textContent=s.n;s.se.textContent=NQ(s.t)}});
 CR=(d&&d.criteria&&d.criteria.length==4?d.criteria:CRD).slice()}
$('dock').onclick=function(e){e.stopPropagation();var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;
 if(a=='wk'){var ws=S.weeks.slice().sort(),i=ws.indexOf(S.wk)+(+b.dataset.d);if(ws[i]){S.nav={mode:S.mode,crit:S.crit};S.wk=ws[i];render()}}
 else if(a=='mode'){S.nav={mode:S.mode,crit:S.crit};S.mode=+b.dataset.m;renderAdmin()}
 else if(a=='crit'){S.nav={mode:S.mode,crit:S.crit};S.crit=+b.dataset.j;renderAdmin()}
 else if(a=='pick'){S.nav={mode:S.mode,crit:S.crit};S.pick=b.dataset.s;renderAdmin()}
 else if(a=='bpick'){S.bp=b.dataset.s;b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)})}
 else if(a=='pts'){S.pts=+b.dataset.n;b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)})}
 else if(a=='tick')setTick(b.dataset.s,+b.dataset.j)
 else if(a=='all')S.sv.forEach(function(v){setTick(v.id,S.crit,1)})
 else if(a=='addw')addWeek(b.dataset.d)
 else if(a=='bonus'){addBonus(S.bp,S.pts,$('br').value);$('br').value=''}
 else if(a=='news')checkNews(TT,true)
 else if(a=='savecfg')saveCfg()
 else if(a=='resetcfg')arm(b,function(){wr('cfg',function(){return db.doc('settings/main').delete()});toast('↩️ رجعت الإعدادات الأصلية')})
 else if(a=='logout'){if(store)store.signOut()}
 else if(a=='undo')arm(b,function(){wr('u'+b.dataset.id,function(){return db.doc((b.dataset.k=='b'?'bonus/':'adj/')+b.dataset.id).delete()})})};
$('dock').onchange=function(e){var t=e.target;if(t.id=='nw'){addWeek(t.value);t.value=''}};

$('fab').onclick=function(e){e.stopPropagation();openSheet(true)};
$('shx').onclick=function(){openSheet(false)};
document.addEventListener('keydown',function(e){if(e.key=='Escape')openSheet(false)});
$('tabs').onclick=function(e){var b=e.target.closest('[data-tab]');if(b)go(+b.dataset.tab)};
var tx=0,ty=0;
$('vp').addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
$('vp').addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)go(S.tab+(dx>0?1:-1))},{passive:true});
go(0);
function wr(key,fn){Q[key]=(Q[key]||Promise.resolve()).then(fn).catch(function(e){toast('تعذّر الحفظ'+(e&&e.code?' ('+e.code+')':''))})}
function arm(b,fn){if(b._a){fn();return}b._a=1;var o=b.textContent;b.textContent='تأكيد؟';setTimeout(function(){b._a=0;b.textContent=o},3000)}
function addBonus(sid,pts,reason){var v=S.sv.filter(function(u){return u.id==sid})[0];if(!v||!db)return;pts=Math.max(1,Math.min(10,Math.round(pts)||1));toast('⚡ '+v.name+(v.g=='f'?' حصلت':' حصل')+' على بونص +'+pts);wr('b'+Date.now(),function(){return db.collection('bonus').add({sid:sid,pts:pts,reason:String(reason||'').slice(0,200),at:Date.now()})})}
function showPop(id,e){var v=S.sv.filter(function(u){return u.id==id})[0],p=$('pop');if(!v)return;$('pn').textContent=v.name+' — '+NQ(TT[id]||0);p.dataset.id=id;p.style.display='block';p.style.left=Math.min(Math.max(e.clientX-p.offsetWidth/2,8),innerWidth-p.offsetWidth-8)+'px';p.style.top=Math.max(e.clientY-p.offsetHeight-16,8)+'px'}
function addAdj(sid,p){var v=S.sv.filter(function(u){return u.id==sid})[0];if(!v||!db)return;toast((p>0?'✅ ':'↩️ ')+v.name+' '+(p>0?'+':'−')+Math.abs(p));wr('j'+Date.now(),function(){return db.collection('adj').add({sid:sid,pts:p,at:Date.now()})})}
$('pq').onclick=function(e){var b=e.target.closest('[data-q]');if(b)addAdj($('pop').dataset.id,+b.dataset.q)};
$('pop').onclick=function(e){e.stopPropagation()};
$('pbb').onclick=function(){addBonus($('pop').dataset.id,+$('pbp').value,$('pbr').value);$('pbr').value='';$('pop').style.display='none'};
document.addEventListener('click',function(){$('pop').style.display='none';if(S.sel){S.sel=null;render()}});
$('lb').onclick=function(e){var r=e.target.closest('.row');if(r){e.stopPropagation();S.sel=S.sel==r.dataset.id?null:r.dataset.id;render()}};
$('bl').onclick=function(e){var b=e.target.closest('[data-del]');if(b)arm(b,function(){wr('d'+b.dataset.del,function(){return db.doc('bonus/'+b.dataset.del).delete()})})};
function stg(v,t){return S.rp&&S.rp[v.id]!==undefined?S.rp[v.id]:reached(t[v.id]||0)}
function buildNews(t,old){var L=[];
 S.sv.forEach(function(v){var b=reached(t[v.id]||0),a=old&&old.st&&old.st[v.id]!==undefined?old.st[v.id]:0;if(b>a)L.push(['🎉',v.name+(v.g=='f'?' وصلت ':' وصل ')+ST[b-1].n])});
 var since=old?old.ts:Date.now()-7*864e5;
 S.bon.forEach(function(b){if(b.at>since){var v=S.sv.filter(function(u){return u.id==b.sid})[0];if(v)L.push(['⚡',v.name+(v.g=='f'?' حصلت':' حصل')+' على بونص +'+b.pts+(b.reason?' — '+b.reason:'')])}});
 return L}
function showNews(L){if(!L.length)return;$('nl').innerHTML=L.map(function(x){return `<div class='nw'><span>${x[0]}</span><span>${esc(x[1])}</span></div>`}).join('');$('news').hidden=false}
function startReplay(t,force){
 if(!lsOK()&&!force)return;
 var old=null;if(!force)try{old=JSON.parse(localStorage.getItem(NK)||'null')}catch(e){}
 var rp={},tg={},mx=0;
 S.sv.forEach(function(v){var b=reached(t[v.id]||0),a=old&&old.st&&old.st[v.id]!==undefined?Math.min(old.st[v.id],b):0;tg[v.id]=b;rp[v.id]=a;mx=Math.max(mx,b-a)});
 var L=buildNews(t,old);
 if(!mx){showNews(L);saveSeen(t);return}
 clearInterval(S.rpt);S.rp=rp;
 var fin=function(){clearInterval(S.rpt);S.rpf=null;S.rp=null;render();setTimeout(function(){showNews(L);saveSeen(TT)},500)};
 S.rpf=function(){clearTimeout(S.rps);fin()};
 var iv=Math.max(650,Math.min(1300,6000/mx));
 S.rps=setTimeout(function(){
  render();
  S.rpt=setInterval(function(){if(!S.rp)return;var any=false;
   S.sv.forEach(function(v){if(S.rp&&S.rp[v.id]<tg[v.id]){S.rp[v.id]++;any=true;if(S.rot)focusSt(S.rp[v.id]-1);if(S.rp[v.id]==tg[v.id]){confetti();toast('🎉 '+v.name+(v.g=='f'?' وصلت ':' وصل ')+ST[tg[v.id]-1].n)}}});
   if(any)render();if(S.sv.every(function(v){return S.rp[v.id]>=tg[v.id]})){clearInterval(S.rpt);setTimeout(function(){if(S.rpf)fin()},1000)}},iv)},900);
 render()}
function checkNews(t,force){startReplay(t,force)}
document.addEventListener('click',function(){if(S.rpf)S.rpf()});

function sub(name,fn){var tm=setTimeout(function(){msg('تعذّر الوصول للبيانات حاليًا — قد تكون غير محدّثة')},10000);db.collection(name).onSnapshot(function(q){clearTimeout(tm);msg('');fn(q.docs.map(function(d){var o=Object.assign({},d.data());o.id=d.id;return o}));if(!sub[name]){sub[name]=1;S.ready++}render()},function(e){clearTimeout(tm);msg('تعذّر تحميل البيانات ('+(e&&e.code||'')+')')})}
function subDoc(path,fn){db.doc(path).onSnapshot(function(s){fn(s);if(!sub[path]){sub[path]=1;S.ready++}render()},function(e){msg('تعذّر تحميل الإعدادات ('+(e&&e.code||'')+')')})}
function setAdmin(u){var ok=!!(u&&u.email&&CFG.adminEmail&&u.email.toLowerCase()==CFG.adminEmail.toLowerCase());S.admin=ok;$('login').textContent=ok?'أدمن ✓ (تسجيل خروج)':'دخول الأدمن';$('fab').hidden=!ok;if(u&&!ok)toast('⚠️ الحساب ده مش مسموح له بالتعديل');if(!ok)openSheet(false);render()}
window.startApp=function(st,opt){
 store=st;db=st;
 if(opt&&opt.demo)$('demo').hidden=false;
 $('login').onclick=function(){if(S.admin){st.signOut()}else{st.signIn().catch(function(e){toast('تعذّر تسجيل الدخول'+(e&&e.code?' ('+e.code+')':''))})}};
 st.onAuth(setAdmin);
 sub('weeks',function(a){S.weeks=a.map(function(w){return w.date||w.id})});
 sub('records',function(a){S.rec={};a.forEach(function(r){S.rec[r.id]=r})});
 sub('bonus',function(a){S.bon=a.sort(function(x,y){return x.at-y.at})});
 sub('adj',function(a){S.adj=a});
 subDoc('settings/main',applySettings)};
try{matchMedia('(max-width: 860px)').addEventListener('change',function(e){S.mob=e.matches;S.rot=S.mob&&!S.dock;buildMap();render();if(S.dock)autoFit(true)})}catch(e){}
function applyTheme(t){var r=document.documentElement;if(t=='dark'||t=='light')r.setAttribute('data-theme',t);else r.removeAttribute('data-theme');if(SAFE&&AVS&&sts.length){setTimeout(function(){buildMap();render()},0)}var b=$('theme');if(b)b.textContent=t=='dark'?'🌙 داكن':t=='light'?'☀️ فاتح':'🌓 تلقائي'}
var TH='auto';try{TH=localStorage.getItem('jr_theme')||'auto'}catch(e){}
applyTheme(TH);
$('theme').onclick=function(){TH=TH=='auto'?'dark':TH=='dark'?'light':'auto';try{localStorage.setItem('jr_theme',TH)}catch(e){}applyTheme(TH)};
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){if(SAFE){buildMap();render()}})}catch(e){}
buildMap();
render();
