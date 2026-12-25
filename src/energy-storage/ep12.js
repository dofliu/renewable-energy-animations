// KITS: land
/* 儲能系列 第 12 集：壓縮空氣儲能與液態空氣儲能 */
const SUB12='rgba(227,236,238,.85)';
/* 共用物件 */
function hall12(x,y,w,h,col){box(x,y-h,w,h,col||'#dfe5e8','rgba(0,0,0,.3)',2);box(x-6,y-h-12,w+12,12,'#8fa0aa');for(let i=0;i<Math.floor(w/46);i++)box(x+14+i*46,y-h+18,26,18,'#1c3444');}
function pylon12(x,y){ctx.strokeStyle='#5c6770';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-28,y);ctx.lineTo(x-6,y-210);ctx.lineTo(x+6,y-210);ctx.lineTo(x+28,y);ctx.moveTo(x-40,y-175);ctx.lineTo(x+40,y-175);ctx.moveTo(x-34,y-138);ctx.lineTo(x+34,y-138);for(let k=0;k<4;k++){ctx.moveTo(x-28+k*5,y-k*46);ctx.lineTo(x+23-k*5,y-(k+1)*46);}ctx.stroke();}
/* 壓縮機（漸窄）與膨脹渦輪（漸寬），中心 (x,y) */
function comp12(x,y,w,h,on){poly([x-w/2,y-h/2,x+w/2,y-h*.22,x+w/2,y+h*.22,x-w/2,y+h/2],'#58b8d0',on?'#f2c230':'rgba(0,0,0,.4)',on?3:1.5);blades12(x,y,w,h,1,on);}
function turb12(x,y,w,h,on){poly([x-w/2,y-h*.22,x+w/2,y-h/2,x+w/2,y+h/2,x-w/2,y+h*.22],'#7dffc4',on?'#f2c230':'rgba(0,0,0,.4)',on?3:1.5);blades12(x,y,w,h,-1,on);}
function blades12(x,y,w,h,d,on){for(let i=1;i<5;i++){const f=i/5,xx=x-w/2+w*f,hh=h*(d>0?lerp(.5,.22,f):lerp(.22,.5,f))-4,s=on?Math.sin(TT*7+i)*3:0;ln([xx-s,y-hh,xx+s,y+hh],'rgba(10,35,48,.55)',2.5);}}
/* 沿折線流動的點 */
function flow12(P,col,n,sp,r){const L=[0];for(let i=2;i<P.length;i+=2)L.push(L[L.length-1]+Math.hypot(P[i]-P[i-2],P[i+1]-P[i-1]));const tot=L[L.length-1];
  for(let k=0;k<n;k++){const d=((TT*sp+k/n)%1+1)%1*tot;let i=1;while(i<L.length-1&&L[i]<d)i++;const f=(d-L[i-1])/(L[i]-L[i-1]||1);circ(lerp(P[i*2-2],P[i*2],f),lerp(P[i*2-1],P[i*2+1],f),r||5,col);}}
function pipe12(P,col,lw){ctx.lineJoin='round';ln(P,'rgba(0,0,0,.35)',(lw||9)+3);ln(P,col||'#8fa0aa',lw||9);}
/* 儲槽，f 為液位 */
function tank12(x,y,w,h,f,col,st){rrp(x,y,w,h,12);ctx.fillStyle='#16222b';ctx.fill();ctx.save();rrp(x+5,y+5,w-10,h-10,8);ctx.clip();box(x,y+5+(h-10)*(1-f),w,h,col);ctx.restore();rrp(x,y,w,h,12);ctx.strokeStyle=st||'#c9d1d6';ctx.lineWidth=3;ctx.stroke();}
/* 洞穴輪廓與固定亂數氣體粒子 */
const DOT12=(()=>{const r=rng(12),a=[];for(let i=0;i<150;i++)a.push([r()*2-1,r()*2-1,r()*6.28]);return a;})();
function cavern12(cx,cy,rx,ry,p){
  const path=()=>{ctx.beginPath();for(let i=0;i<=48;i++){const a=i/48*TAU,k=1+.05*Math.sin(a*5+1)+.035*Math.sin(a*9),x=cx+Math.cos(a)*rx*k,y=cy+Math.sin(a)*ry*k;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();};
  path();ctx.fillStyle='#12303f';ctx.fill();ctx.save();path();ctx.clip();
  const n=Math.round(DOT12.length*p);for(let i=0;i<n;i++){const d=DOT12[i];circ(cx+d[0]*rx+Math.sin(TT*1.6+d[2])*5,cy+d[1]*ry+Math.cos(TT*1.3+d[2])*5,3.4,'#8fdcf0');}
  ctx.restore();path();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;ctx.stroke();}
const SALT12=[{d:0,c:'#7a9a55',n:'表土'},{d:14,c:'#a4876a',n:'沉積層'},{d:70,c:'#c4b9c4',n:'鹽層'}];
/* 充氣－待機－放氣：回傳 0（46 bar）到 1（66 bar） */
const fill12=u=>u<.42?ease(seg(u,.08,.42)):u<.56?1:1-ease(seg(u,.56,.92));
/* 單段絕熱壓縮溫度（°C），p 為壓力比，進氣 20 °C */
const T12=(p,t0)=>((t0===undefined?20:t0)+273)*Math.pow(p,.2857)-273;

/* 天空：雲只放在標題卡右側，避免干擾標題 */
function sky12(h){landSky(h,{sun:{x:760,y:90},clouds:false});[[640,120,.8],[880,70,.7],[1010,170,.55]].forEach(c=>lcloud(c[0]+Math.sin(TT*.05)*20,c[1],c[2]));}
const EP={no:12,slug:'energy-storage',seriesName:'儲能系列',t:'壓縮空氣儲能與液態空氣儲能',en:'Compressed-air and liquid-air storage',
lede:'空氣也能當作儲能介質。用電多餘時，把空氣壓進地下洞穴，或冷卻成液體存進低溫槽；需要電時，再讓它膨脹推動渦輪。這一集看壓縮產生的熱為什麼是效率關鍵、洞穴怎麼選，以及液態空氣如何擺脫地質限制。',
facts:[['290','MW','德國 Huntorf 電廠的發電功率，1978 年起運轉，是最早的商業壓縮空氣儲能電廠'],['31 萬','m³','Huntorf 兩座鹽穴的合計容積（14.1 萬＋16.9 萬）'],['約 710','°C','空氣從 1 bar 一次壓到 70 bar 的理論溫度（無散熱，估算值）'],['−196','°C','空氣液化的約略溫度，常壓下就能以液體儲存'],['約 1/700','','空氣液化後的體積，與常溫常壓氣體相比（估算值）'],['72','%','中國玉門 300 MW 人工硬岩洞電廠的來回效率，為開發商公布值，尚待長期運轉驗證']],
note:'說明：本集為教育用途示意動畫，設備、管線與洞穴比例經過簡化，深度未按比例。Huntorf 290 MW、1978 年起運轉、鹽穴深度約 650–800 m 引自 OSTI 收錄文獻，兩洞穴容積 14.1 萬與 16.9 萬 m³、壓縮用電約 60 MW、46 與 66 bar 的計算條件引自 arXiv 1709.08272；動畫中的壓力變化為典型範例。McIntosh 110 MW、26 小時引自維基百科。效率為文獻或廠商數值：補燃式 42–54%（天然氣也計入輸入能量）、絕熱式 60–72%（含廠商公布值）、液態空氣 50–60% 為 Highview Power 估計，另有獨立評估認為僅 20–50%；抽蓄 70–80% 與鋰電池 85–90% 為常見範圍。玉門電廠資料引自 pv magazine 2026 年 11 月報導。英國 Carrington 50 MW／300 MWh 電廠截至 2026 年 11 月的報導尚未確認全廠商轉。壓縮溫度、壓縮功與體積比以理想氣體與液態空氣密度約 870 kg/m³ 估算，屬典型範例。台灣部分，查詢所及未見大型壓縮空氣或液態空氣儲能案場，成功大學團隊曾以西北部砂岩層做結合碳封存的數值模擬。',
base:()=>{sky12(GY+14);drawGround();},
shots:[
{t:'把空氣存進地下',en:'Storing air underground',dur:14,side:true,
 base:()=>{sky12(414);box(VX0,440,VX1-VX0,VY1-440,'#c4b9c4');ctx.save();ctx.translate(0,-200);drawGround({layers:SALT12});ctx.restore();box(VX0,700,VX1-VX0,VY1-700,'#c4b9c4');},
 d:'壓縮空氣儲能（CAES）用多餘的電推動壓縮機，把空氣壓進地下洞穴；需要電時，再把高壓空氣放出來推動渦輪發電。德國 Huntorf 電廠從 1978 年運轉至今，在地下約 650 到 800 公尺的鹽層裡挖出兩座洞穴，合計約 31 萬立方公尺。它以約 60 MW 的電力慢慢充氣，發電時可輸出 290 MW。洞穴容積固定，所以存了多少能量，看的是壓力：畫面中的壓力在 46 到 66 bar 之間升降。',
 s:[[0,'離峰時，多餘的電推動壓縮機'],[.15,'空氣被壓進地下數百公尺的鹽穴'],[.42,'關上閥門，高壓空氣就是存起來的能量'],[.57,'需要用電時，放出空氣推動渦輪發電'],[.84,'洞穴壓力回到下限，等待下一次充氣']],
 draw(u){
  const p=fill12(u),ch=u>.08&&u<.42,dis=u>.56&&u<.92,g=402;
  hall12(330,g,250,110);comp12(455,g-42,110,60,ch);hall12(800,g,270,110);turb12(925,g-42,110,60,dis);
  pylon12(1190,g);ln([1070,g-80,1152,g-175],'rgba(40,48,54,.8)',2);ln([1230,g-175,VX1,g-190],'rgba(40,48,54,.8)',2);ln([330,g-80,VX0,g-150],'rgba(40,48,54,.8)',2);
  pipe12([510,g-42,690,g-42,690,535]);pipe12([870,g-42,690,g-42]);
  cavern12(690,630,165,105,lerp(.45,1,p));
  if(ch){flow12([510,g-42,690,g-42,690,545],'#7dffc4',9,.35);flow12([VX0,g-150,330,g-80],'#f2c230',6,.3);}
  if(dis){flow12([690,545,690,g-42,870,g-42],'#f2c230',9,.4);flow12([1070,g-80,1152,g-175],'#f2c230',4,.6);}
  box(676,g-14,28,14,u>.42&&u<.56?'#e8572a':'#2d8f5a','rgba(0,0,0,.4)',1.5);
  ln([1010,g+4,1010,625],'rgba(20,30,38,.65)',2);poly([1010,630,1003,615,1017,615],'rgba(20,30,38,.65)');
 },
 fx(u){
  lab(455,360,'壓縮機',{dx:-150,dy:-90,st:'n',a:band(u,.04,.42)});
  lab(925,360,'膨脹渦輪與發電機',{dx:60,dy:-100,st:'s',a:band(u,.56,.92)});
  lab(545,640,'鹽穴',{dx:-120,dy:0,st:'l',a:band(u,.15,.95)});
  lab(690,395,'閥門關閉',{dx:0,dy:-110,st:'w',a:band(u,.42,.56)});
  lab(1010,560,'深度約 650–800 m',{dx:60,dy:0,st:'n',a:band(u,.2,.95)});},
 hud(u){hudPanel(300,170,'洞穴狀態',seg(u,.03,.08),w=>{const p=fill12(u);
  hrow(46,'洞穴壓力',trf('{n} bar',{n:Math.round(lerp(46,66,p))}),w,'#f2c230');hbar(16,58,w-32,lerp(46,66,p)/80,'#f2c230');
  const ch=u>.08&&u<.42,dis=u>.56&&u<.92;hrow(96,ch?'壓縮用電':'發電輸出',trf('{n} MW',{n:ch?60:dis?290:0}),w,'#7dffc4');hbar(16,108,w-32,(ch?60:dis?290:0)/290,'#7dffc4');
  htext(16,150,ch?'充氣中':dis?'放氣發電中':'待機',14,'rgba(227,236,238,.75)',600);});}},

{t:'壓縮會生熱',en:'Compression makes heat',dur:14,
 d:'打氣筒用久了會發燙，壓縮空氣也一樣。若把 20 °C 的空氣一次壓到 70 倍壓力而不散熱，理論溫度會超過 700 °C，壓縮每公斤空氣約需 700 kJ。實務上會分成好幾段，每壓一段就用冷卻器降溫，空氣體積縮小，下一段就更省力。以三段計算，壓縮功降到約 440 kJ。如果能一邊壓一邊把熱完全帶走，也就是等溫壓縮，只要約 360 kJ，這是理論下限。重點在於：被帶走的熱也是能量，丟掉了，效率就跟著損失。',
 s:[[0,'一次壓到 70 bar，溫度會衝破 700 °C'],[.3,'分段壓縮、段間冷卻，溫度像鋸齒一樣被拉回'],[.55,'段數越多越接近等溫，壓縮功越小'],[.8,'帶走的熱也是能量，丟掉就變成損失']],
 draw(u){
  diagBG();
  const c=chartBox(60,150,860,650,{title:'壓縮時的空氣溫度',x0:0,x1:3,y0:0,y1:800,xt:[],yt:[0,200,400,600,800],yl:'溫度（°C）',pl:84,pt:84,pb:84,gx:3,gy:4});
  wt(c.px+c.pw,c.py+c.ph+60,'壓力（bar，對數刻度）',16,'rgba(227,236,238,.7)',500,'right');
  const X=p=>c.X(Math.log(p)/Math.log(70)*2.8);
  [1,4,17,70].forEach(p=>wt(X(p),c.py+c.ph+24,String(p),17,SUB12,600,'center',COND));
  const line=(f,k,col,lw)=>{ctx.beginPath();for(let i=0;i<=200*k;i++){const e=i/200,p=Math.pow(70,e),x=X(p),y=c.Y(f(e,p));i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.strokeStyle=col;ctx.lineWidth=lw||4;ctx.lineJoin='round';ctx.stroke();};
  const a=seg(u,.04,.26),b=seg(u,.3,.5),d=seg(u,.55,.68);
  line((e,p)=>T12(p),a,'#ff9d7a');circ(X(Math.pow(70,a)),c.Y(T12(Math.pow(70,a))),8,'#ff9d7a','#13232e',2);
  const saw=(e)=>{const s=Math.min(2.9999,e*3),f=s%1;return T12(Math.pow(70,f/3));};
  if(b>0)line(saw,b,'#f2c230');if(d>0)line(()=>20,d,'#7dffc4');
  alphaDo(seg(u,.2,.27),()=>wt(X(70)-24,c.Y(712)-8,'約 710 °C',24,'#ff9d7a',700,'right'));
  alphaDo(seg(u,.42,.5),()=>wt(X(70)+10,c.Y(205),'每段升到約 165 °C 就冷卻',18,'#f2c230',700,'right'));
  card(960,150,580,490,{bg:'rgba(7,27,39,.78)'});wt(990,196,'壓縮每公斤空氣所需的功',21,'#f2c230',700);
  [['一次壓縮，不散熱',700,'#ff9d7a',.18],['三段壓縮，段間冷卻',440,'#f2c230',.44],['等溫壓縮（理論下限）',360,'#7dffc4',.62]].forEach((r,i)=>alphaDo(seg(u,r[3],r[3]+.06),()=>{const y=250+i*132,k=ease(seg(u,r[3],r[3]+.12));
   wt(990,y,r[0],20,r[2],700);box(990,y+18,400*k*r[1]/700,34,r[2]);wt(1000+400*k*r[1]/700,y+44,trf('{n} kJ',{n:Math.round(r[1]*k/10)*10}),24,'#fff',700,'left',COND);}));
  alphaDo(seg(u,.8,.87),()=>{card(960,660,580,140,{bg:'rgba(232,87,42,.16)',st:'#e8572a'});wt(990,715,'壓縮熱也是能量',24,'#fff',700);wt(990,760,'丟掉是損失，存起來就能提高效率',18,SUB12,600);});
 }},

{t:'熱怎麼處理，決定三種技術',en:'Three ways to handle the heat',dur:13,
 d:'高壓空氣膨脹時會急速降溫，若不補熱，渦輪會結冰、出力也不足。依熱的來源可分三類。補燃式把壓縮熱散掉，發電時燒天然氣加熱，Huntorf 與美國 McIntosh 都屬此類，McIntosh 另加裝回熱器，用排氣預熱空氣，效率約 54%。絕熱式把壓縮熱存在儲熱槽，發電時再拿回來用，不需燃料。等溫式則在壓縮與膨脹時持續換熱，例如噴水霧或使用液體活塞，讓溫度幾乎不變，目前仍以研究與示範為主。',
 s:[[0,'空氣膨脹會急速降溫，必須把熱補回來'],[.15,'補燃式：熱散掉，發電時燒天然氣加熱'],[.42,'絕熱式：把壓縮熱存起來，發電時再用'],[.68,'等溫式：邊壓邊散熱，溫度幾乎不變']],
 draw(u){
  diagBG();
  const C=[['補燃式','#ff9d7a','效率約 42–54%','需要天然氣，會排碳','Huntorf、McIntosh'],['絕熱式','#7dffc4','效率約 60–72%','不需燃料','中國多座電廠已運轉'],['等溫式','#58b8d0','理論上可達約 80%','不需燃料','研究與示範階段']],T=[.1,.38,.65];
  C.forEach((q,i)=>alphaDo(.18+.82*seg(u,T[i],T[i]+.07),()=>{
   const x=60+i*500,on=u>T[i]&&(i===2||u<T[i+1]);card(x,160,480,640,{bg:'rgba(7,27,39,.78)',st:on?q[1]:undefined,lw:on?3:1.4});
   wt(x+240,212,q[0],28,q[1],700,'center');
   const y=350;comp12(x+85,y,90,80,on);turb12(x+395,y,90,80,on);
   const mid=x+240;pipe12([x+130,y,x+350,y],'#8fa0aa',8);
   wt(x+102,y+72,'壓縮',18,'#fff',700,'center');wt(x+378,y+72,'膨脹',18,'#fff',700,'center');
   rrp(mid-46,y-28,92,56,26);ctx.fillStyle='#12303f';ctx.fill();ctx.strokeStyle='#c9d1d6';ctx.lineWidth=2;ctx.stroke();wt(mid,y+7,'儲氣',18,'#fff',700,'center');
   if(on)flow12([x+130,y,mid-46,y],'#8fdcf0',3,.6);if(on)flow12([mid+46,y,x+350,y],'#8fdcf0',3,.6);
   if(i===0){const k=on?(TT*.7)%1:.4;for(let j=0;j<3;j++){const f=(k+j/3)%1;alphaDo(1-f,()=>arrow(x+60+j*25,y-50-f*20,x+60+j*25,y-75-f*20,'#e8572a',3));}
    wt(x+85,y-105,'熱散掉',18,'#ff9d7a',700,'center');
    const fl=on?Math.sin(TT*9)*4:0;poly([x+322,y+36,x+334,y+4-fl,x+346,y+36],'#e8572a');poly([x+328,y+36,x+334,y+18-fl,x+340,y+36],'#f2c230');ln([x+334,y+36,x+334,y+100],'#ff9d7a',4);wt(x+334,y+122,'天然氣',18,'#ff9d7a',700,'center');}
   if(i===1){tank12(mid-60,y+90,120,70,.75,'#e8572a');wt(mid,y+133,'儲熱槽',18,'#fff',700,'center');
    ln([x+40,y+30,x+40,y+125,mid-60,y+125],'#e8572a',4);ln([mid+60,y+125,x+440,y+125,x+440,y+42],'#e8572a',4);
    if(on){flow12([x+40,y+30,x+40,y+125,mid-60,y+125],'#ffcf8a',5,.4);flow12([mid+60,y+125,x+440,y+125,x+440,y+42],'#ffcf8a',5,.4);}}
   if(i===2){for(let j=0;j<14;j++){const f=on?((TT*.8+j*.37)%1):.5;circ(x+48+(j%7)*12,y-88+f*42,2.6,'#8fdcf0');circ(x+358+(j%7)*12,y-88+f*42,2.6,'#8fdcf0');}
    wt(x+85,y-100,'噴水霧',18,'#8fdcf0',700,'center');wt(x+395,y-100,'噴水霧',18,'#8fdcf0',700,'center');wt(mid,y+125,'溫度幾乎不變',18,'#8fdcf0',700,'center');}
   ln([x+30,560,x+450,560],'rgba(255,255,255,.18)',1.5);
   wt(x+240,615,q[2],24,'#fff',700,'center');wt(x+240,675,q[3],20,i?'#7dffc4':'#ff9d7a',700,'center');wt(x+240,735,q[4],18,SUB12,600,'center');
  }));
 }},

{t:'把壓縮熱存起來再用',en:'Banking the heat of compression',dur:14,
 d:'絕熱式電廠比補燃式多了一套儲熱迴路。充電時，空氣每經過一段壓縮，就在熱交換器把熱交給水、導熱油或熔鹽，存進熱槽，冷卻後的空氣再送進洞穴。發電時方向相反：冷空氣先吸回這些熱，變熱後膨脹作功更多，介質降溫後回到冷槽。洞穴存壓力、熱槽存熱，兩者缺一不可。中國玉門 300 MW 電廠以熔鹽與加壓熱水儲熱，可連續放電 6 小時，開發商公布來回效率 72%，實際表現仍待長期運轉資料驗證。',
 s:[[0,'充電：壓縮後的熱空氣先經過熱交換器'],[.2,'熱存進熱槽，冷空氣存進洞穴'],[.5,'發電：高壓空氣先把熱拿回來'],[.75,'熱空氣膨脹作功更多，全程不燒燃料']],
 draw(u){
  diagBG();
  const ch=u<.46,k=ch?ease(seg(u,.06,.42)):1-ease(seg(u,.52,.92)),act=(u>.05&&u<.44)||(u>.51&&u<.94);
  tag(800,185,ch?'充電：存壓力，也存熱':'發電：壓力與熱一起放出',{size:24,align:'center',bg:ch?'#7dffc4':'#f2c230'});
  /* 空氣管路 */
  pipe12([120,340,1480,340],'#5c6f7a',10);
  pipe12([800,340,800,640],'#5c6f7a',10);
  alphaDo(ch?1:.35,()=>{comp12(270,340,150,130,ch&&act);wt(270,440,'壓縮機',20,'#fff',700,'center');});
  alphaDo(ch?.35:1,()=>{turb12(1330,340,150,130,!ch&&act);wt(1330,440,'膨脹渦輪',20,'#fff',700,'center');});
  const hx=x=>{box(x-45,280,90,120,'#c8b48a','rgba(0,0,0,.4)',2);ctx.strokeStyle='#8a3b1c';ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<=24;i++){const yy=290+i*4.2,xx=x+Math.sin(i*1.05)*26;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();};
  alphaDo(ch?1:.35,()=>{hx(560);wt(560,262,'熱交換器',18,'#fff',700,'center');});
  alphaDo(ch?.35:1,()=>{hx(1040);wt(1040,262,'熱交換器',18,'#fff',700,'center');});
  cavern12(800,700,150,85,lerp(.3,1,k));tag(800,700,'儲氣洞穴',{size:19,align:'center',bg:'rgba(7,27,39,.85)',fg:'#fff'});
  if(act&&ch){flow12([120,340,195,340],'#8fdcf0',3,.6);flow12([345,340,515,340],'#ff8a60',5,.5,6);flow12([605,340,800,340,800,615],'#8fdcf0',9,.35,6);}
  if(act&&!ch){flow12([800,615,800,340,995,340],'#8fdcf0',9,.35,6);flow12([1085,340,1255,340],'#ff8a60',5,.5,6);flow12([1405,340,1480,340],'#8fdcf0',3,.6);}
  /* 儲熱 */
  tank12(330,560,190,200,lerp(.12,.9,k),'#e8572a');tank12(1080,560,190,200,lerp(.9,.12,k),'#2f7fa8');
  wt(425,668,'熱槽',24,'#fff',700,'center');wt(1175,668,'冷槽',24,'#fff',700,'center');
  const hot=ch?[560,400,560,500,425,500,425,560]:[425,560,425,500,1040,500,1040,400],cold=ch?[1175,560,1175,530,585,530,585,400]:[1065,400,1065,530,1175,530,1175,560];
  ln(hot,'#e8572a',5);ln(cold,'#58b8d0',5);
  if(act){flow12(hot,'#ffcf8a',ch?5:9,.35);flow12(cold,'#d5f3fb',ch?9:5,.35);}
  wt(425,795,trf('儲熱量 {n}%',{n:Math.round(k*100)}),20,'#ff9d7a',700,'center');
  alphaDo(seg(u,.24,.3),()=>{wt(60,600,'儲熱介質',20,'#f2c230',700);['加壓熱水','導熱油','熔鹽'].forEach((s,i)=>wt(60,640+i*36,s,19,'#fff',600));});
  alphaDo(seg(u,.75,.82),()=>{wt(1310,600,'全程不燒燃料',20,'#7dffc4',700);wt(1310,642,'玉門電廠公布值',18,'#fff',600);wt(1310,696,'72%',44,'#f2c230',700,'left',COND);wt(1310,732,'待長期運轉驗證',17,SUB12,600);});
 }},

{t:'空氣要存在哪裡',en:'Where to keep the air',dur:13,
 d:'壓縮空氣需要又大又密封的空間。最成熟的是鹽穴：注水把厚鹽層溶出空腔，鹽岩緻密又會緩慢變形，能自行密合裂縫，成本也低，但只有具備厚鹽層的地方才做得到。沒有鹽層時，可在堅硬岩盤中開挖人工洞室並加上密封襯砌，玉門電廠就在地下約 110 公尺挖了約 20 萬立方公尺；地面鋼製容器則位置自由，但成本高、適合較小規模。查詢所及，台灣尚無這類大型案場，成大團隊曾以西北部砂岩層做數值模擬。',
 s:[[0,'鹽穴：注水溶出空腔，密封好、成本低'],[.32,'硬岩人工洞：開挖後加襯砌，選址較自由'],[.6,'地面鋼製容器：不靠地質，但成本較高'],[.8,'台灣尚無大型案場，學界曾模擬砂岩儲層']],
 draw(u){
  diagBG();
  const N=[['鹽穴','深度約 650–800 m（Huntorf）','靠鹽岩本身密封','需要厚鹽層'],['硬岩人工洞','深度約 110 m（玉門）','靠襯砌密封','開挖成本較高'],['地面鋼製容器','不需地下空間','靠鋼殼密封','適合較小規模']],T=[.02,.3,.58];
  N.forEach((q,i)=>alphaDo(.15+.85*seg(u,T[i],T[i]+.07),()=>{
   const x=60+i*500,g=seg(u,T[i]+.03,T[i]+.24);card(x,150,480,540,{bg:'rgba(7,27,39,.78)'});
   ctx.save();rrp(x+10,210,460,300,6);ctx.clip();box(x+10,210,460,80,'#8dbcd6');
   box(x+10,280,460,240,i===0?'#a4876a':i===1?'#6d6862':'#a4876a');box(x+10,276,460,10,'#7a9a55');
   if(i===0){box(x+10,350,460,170,'#d3c9d4');const r=ease(g);box(x+235,276,10,90+20*(1-r),'#5c6f7a');if(r>.02)cavern12(x+240,432,20+75*r,12+50*r,1);if(r<1)flow12([x+240,280,x+240,400],'#58b8d0',5,.8,4);}
   if(i===1){box(x+232,276,16,130,'#3b4a55');const w=400*ease(g);rrp(x+240-w/2,400,w,64,30);ctx.fillStyle='#12303f';ctx.fill();ctx.strokeStyle='#e1b36a';ctx.lineWidth=7;ctx.stroke();ctx.save();rrp(x+240-w/2+4,404,Math.max(1,w-8),56,26);ctx.clip();DOT12.slice(0,60).forEach(d=>circ(x+240+d[0]*195,432+d[1]*26+Math.sin(TT*1.5+d[2])*3,3,'#8fdcf0'));ctx.restore();
    for(let j=0;j<12;j++)ln([x+20+j*40,310+(j%3)*20,x+45+j*40,322+(j%3)*20],'rgba(0,0,0,.25)',2);}
   if(i===2)for(let j=0;j<3;j++)alphaDo(seg(g,j*.25,j*.25+.3),()=>{const xx=x+50+j*135;box(xx+15,262,10,18,'#5c6770');box(xx+85,262,10,18,'#5c6770');rrp(xx,220,112,46,22);ctx.fillStyle='#dfe5e8';ctx.fill();ctx.strokeStyle='#5c6770';ctx.lineWidth=2;ctx.stroke();});
   ctx.restore();
   wt(x+24,192,q[0],25,'#f2c230',700);wt(x+24,560,q[1],20,'#fff',700);wt(x+24,606,q[2],19,'#7dffc4',600);wt(x+24,652,q[3],19,'#ff9d7a',600);}));
  alphaDo(seg(u,.8,.87),()=>{card(60,710,1480,90,{bg:'rgba(242,194,48,.12)',st:'#f2c230'});wt(90,765,'台灣',24,'#f2c230',700);wt(180,764,'尚無大型案場；成大團隊曾模擬西北部砂岩層結合碳封存的做法',20,'#fff',600);});
 }},

{t:'把空氣變成液體',en:'Turning air into liquid',dur:14,side:true,
 d:'液態空氣儲能（LAES）不需要洞穴。充電時，空氣先壓縮、去除水分與二氧化碳，再冷卻到約 −196 °C 變成液體，存進常壓的隔熱槽，和工業用液態氮、液態氧的儲槽相似。發電時用泵把液體加壓，再加熱氣化，體積急遽膨脹推動渦輪。氣化時放出的冷可以存起來，下次液化時再用，這是提高效率的關鍵。英國 Carrington 正在興建 50 MW、300 MWh 的電廠，可放電 6 小時；到 2026 年 11 月，報導尚未確認全廠商轉。',
 s:[[0,'充電：吸入空氣，壓縮並去除水分與二氧化碳'],[.2,'冷卻到約 −196 °C，空氣變成液體存進隔熱槽'],[.52,'發電：液體加壓、加熱氣化，體積急遽膨脹'],[.76,'氣化時的冷存進儲冷槽，下次液化再用']],
 draw(u){
  const g=GY+4,ch=u<.48,act=(u>.05&&u<.46)||(u>.53&&u<.95),k=ch?ease(seg(u,.1,.45)):1-ease(seg(u,.55,.93));
  const yc=g-50;
  pylon12(1500,g);
  hall12(90,g,210,130);comp12(195,yc,100,64,ch&&act);
  box(400,g-250,90,250,'#dfe5e8','rgba(0,0,0,.3)',2);for(let i=0;i<5;i++)ln([400,g-210+i*42,490,g-210+i*42],'rgba(0,0,0,.18)',2);
  pipe12([245,yc,400,yc]);pipe12([490,yc,610,yc]);pipe12([800,yc,940,yc]);pipe12([1020,yc,1140,yc]);
  /* 隔熱槽剖面 */
  box(600,g-270,210,270,'#c9d1d6','rgba(0,0,0,.4)',2);ctx.beginPath();ctx.ellipse(705,g-270,105,34,0,Math.PI,TAU);ctx.fillStyle='#aeb8be';ctx.fill();
  box(622,g-250,166,232,'#16222b');const f=lerp(.12,.92,k);box(622,g-18-232*f,166,232*f,'#58b8d0');ln([622,g-18-232*f+Math.sin(TT*2)*1.5,788,g-18-232*f-Math.sin(TT*2)*1.5],'#d5f3fb',3);
  /* 氣化器 */
  box(940,g-130,80,130,'#c8b48a','rgba(0,0,0,.35)',2);for(let i=0;i<5;i++)ln([952,g-112+i*22,1008,g-112+i*22],'#8a3b1c',4);
  hall12(1140,g,220,130);turb12(1250,yc,110,64,!ch&&act);ln([1360,g-90,1462,g-175],'rgba(40,48,54,.8)',2);
  /* 儲冷槽（地下畫成剖面） */
  box(560,g+50,290,90,'#24414f','rgba(255,255,255,.6)',3);ctx.save();ctx.beginPath();ctx.rect(560,g+50,290,90);ctx.clip();const cq=ch?1-ease(seg(u,.1,.45)):ease(seg(u,.55,.93));DOT12.forEach((d,i)=>circ(705+d[0]*145,g+95+d[1]*45,8,i/150<cq?'#8fdcf0':'#8a8f92'));ctx.restore();tag(705,g+95,'儲冷槽',{size:19,align:'center',bg:'rgba(7,27,39,.88)',fg:'#fff'});
  const cIn=[980,g,980,g+95,850,g+95],cOut=[560,g+95,445,g+95,445,g];
  alphaDo(ch?.45:1,()=>pipe12(cIn,'#58b8d0',7));alphaDo(ch?1:.45,()=>pipe12(cOut,'#58b8d0',7));
  if(act&&ch){flow12([90,yc,145,yc],'#fff',3,.8,4);flow12([245,yc,400,yc],'#ff8a60',5,.5);flow12([490,yc,610,yc],'#d5f3fb',4,.5);flow12(cOut,'#d5f3fb',6,.35);}
  if(act&&!ch){flow12([800,yc,940,yc],'#d5f3fb',4,.5);flow12([1020,yc,1140,yc],'#f2c230',6,.9,7);flow12([1360,g-90,1462,g-175],'#f2c230',4,.6);flow12(cIn,'#d5f3fb',6,.35);}
 },
 fx(u){const g=GY+4;
  lab(195,g-130,'壓縮與淨化',{dx:0,dy:-60,st:'n',a:band(u,.03,.46)});
  lab(445,g-250,'冷箱（液化）',{dx:0,dy:-50,st:'n',a:band(u,.12,.48)});
  lab(705,g-303,'隔熱槽 約 −196 °C',{dx:0,dy:-45,st:'s',a:band(u,.2,.98)});
  lab(980,g-130,'氣化器',{dx:0,dy:-70,st:'n',a:band(u,.52,.98)});
  lab(1250,g-142,'渦輪發電機',{dx:0,dy:-60,st:'n',a:band(u,.55,.98)});},
 hud(u){hudPanel(300,130,'液態空氣電廠',seg(u,.03,.08),w=>{const ch=u<.48,k=ch?ease(seg(u,.1,.45)):1-ease(seg(u,.55,.93)),n=Math.round(k*300/10)*10;
  hrow(46,'儲存能量',trf('{n} MWh',{n}),w,'#f2c230');hbar(16,58,w-32,k,'#f2c230');
  htext(16,104,u<.46?'充電中：液化空氣':u<.53?'待機':u<.95?'發電中：氣化膨脹':'待機',14,'rgba(227,236,238,.75)',600);});}},

{t:'體積與效率怎麼比',en:'Comparing volume and efficiency',dur:13,
 d:'同樣一公噸空氣，常溫常壓下約占 830 立方公尺；壓到 70 bar 約剩 12 立方公尺；變成液體只要約 1.2 立方公尺，所以液態空氣不必依賴地質。代價是液化很耗能，來回效率通常低於絕熱式壓縮空氣，若有外部廢熱或廢冷可用則能改善。這兩種技術的效率都不如鋰電池，適合的位置是 6 小時以上的長時儲能：加大洞穴或儲槽就能延長時間，壽命長，並由旋轉機組提供慣量。日常調頻與短時移轉，仍以電池較合適。',
 s:[[0,'一公噸空氣：常壓時約 830 立方公尺'],[.18,'壓到 70 bar 剩約 12，液化後只剩約 1.2'],[.42,'比較來回效率：電池最高，液態空氣較低'],[.76,'優勢在長時間、長壽命與旋轉慣量']],
 draw(u){
  diagBG();
  card(60,150,620,650,{bg:'rgba(7,27,39,.78)'});wt(90,196,'一公噸空氣的體積',21,'#f2c230',700);
  /* 邊長依立方根縮放：9.4 m、2.3 m、1.06 m */
  const V=[['常溫常壓','830',9.4,'#58b8d0',.03],['70 bar 壓縮','12',2.29,'#f2c230',.18],['液態','1.2',1.06,'#7dffc4',.28]],S=27,by=640,Xs=[90,400,560];
  const cube=(x,y,a,col)=>{const o=a*.28;poly([x,y-a,x+o,y-a-o,x+a+o,y-a-o,x+a,y-a],col);alphaDo(.6,()=>poly([x+a,y,x+a,y-a,x+a+o,y-a-o,x+a+o,y-o],col));alphaDo(.8,()=>box(x,y-a,a,a,col));ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1.5;ctx.strokeRect(x,y-a,a,a);};
  V.forEach((v,i)=>alphaDo(seg(u,v[4],v[4]+.07),()=>{const cx=[232,466,592][i];cube(i?cx-v[2]*S/2:90,by,v[2]*S,v[3]);
   wt(cx,by+42,v[0],18,v[3],700,'center');wt(cx,by+88,trf('{n} m³',{n:v[1]}),30,'#fff',700,'center',COND);}));
  wt(90,778,'立方體邊長依實際比例繪製',16,'rgba(227,236,238,.65)',500);
  card(720,150,820,430,{bg:'rgba(7,27,39,.78)'});wt(750,196,'來回效率（常見或公布範圍）',21,'#f2c230',700);
  const x0=990,w=500,E=[['鋰電池',85,90,'#58b8d0'],['抽蓄水力',70,80,'#58b8d0'],['絕熱式壓縮空氣',60,72,'#7dffc4'],['液態空氣（廠商估計）',50,60,'#f2c230'],['補燃式壓縮空氣',42,54,'#ff9d7a']];
  [0,25,50,75,100].forEach(v=>{ln([x0+w*v/100,222,x0+w*v/100,535],'rgba(255,255,255,.12)',1);wt(x0+w*v/100,560,trf('{n}%',{n:v}),16,SUB12,600,'center',COND);});
  E.forEach((e,i)=>alphaDo(seg(u,.4+i*.05,.46+i*.05),()=>{const y=236+i*61,k=ease(seg(u,.4+i*.05,.52+i*.05));wt(750,y+27,e[0],19,'#fff',600);alphaDo(.35,()=>box(x0,y+4,w*e[1]/100*k,32,e[3]));box(x0+w*e[1]/100*k,y+4,w*(e[2]-e[1])/100*k,32,e[3]);
   wt(x0+w*e[2]/100*k-0+(e[2]>84?-w*(e[2]-e[1])/100-10:10),y+28,e[1]+'–'+e[2],20,'#fff',700,e[2]>84?'right':'left',COND);}));
  [['長時間','6 小時以上'],['長壽命','機械設備'],['旋轉慣量','同步發電機']].forEach((q,i)=>alphaDo(seg(u,.74+i*.05,.8+i*.05),()=>{const x=720+i*277;card(x,600,266,200,{bg:'rgba(125,255,196,.1)',st:'#7dffc4'});wt(x+133,690,q[0],26,'#7dffc4',700,'center');wt(x+133,740,q[1],19,'#fff',600,'center');}));
 }}
]};
