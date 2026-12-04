// KITS: land
/* 地熱系列 第 10 集：地熱尾水的梯級利用 */
const HOT='#ff8a60',COOL='#58b8d0',PWR='#f2c230',STEEL='#8d989f',GRN='#7dffc4',WARN='#e8572a',ORG='#b37cff';
function bullets(x,y,col,arr,gap,size){arr.forEach((t,j)=>{circ(x,y+j*(gap||56)-6,7,col);wt(x+24,y+j*(gap||56),t,size||19,'#fff',500);});}
function vapor(x,y,a,s){if(a<=0)return;for(let i=0;i<6;i++){const p=(TT*.4+i/6)%1;alphaDo(a*(1-p)*.8,()=>circ(x+10*Math.sin(p*5+i)*s,y-p*120*s,(8+p*24)*s,'rgba(255,255,255,.6)'));}}
function tCol(T){const k=clamp((T-25)/(90-25),0,1);const a=[88,184,208],b=[255,138,96];return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')})`;}
function pw(P,x){if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++){if(x<=P[i][0]){const k=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return lerp(P[i-1][1],P[i][1],k);}}return P[P.length-1][1];}
/* 熱利用鏈的溫度分布（示例） */
const LOOP=[[470,80],[560,80],[700,65],[780,65],[980,45],[1060,45],[1200,40],[1270,40],[1440,28]];
const SIL=[[20,110],[50,170],[100,370],[150,560],[200,760]];

function plant(x,g){box(x,g-120,160,120,'#55646c','rgba(255,255,255,.25)',1.5);box(x+14,g-96,40,30,'rgba(255,255,255,.12)');box(x+70,g-96,40,30,'rgba(255,255,255,.12)');
 poly([x+120,g-120,x+156,g-120,x+150,g-190,x+126,g-190],'#6f7d84','rgba(255,255,255,.3)',1.5);vapor(x+138,g-196,.8,.8);
 ln([x+20,g,x+20,g-150],STEEL,6);circ(x+20,g-150,8,STEEL);}
function hut(x,g){box(x,g-80,96,80,'#3f5560','rgba(255,255,255,.3)',1.5);poly([x-6,g-80,x+102,g-80,x+48,g-108],'#2e4049');for(let i=0;i<5;i++)box(x+14+i*14,g-64,8,48,i%2?COOL:HOT);}
function dryHouse(x,g){box(x,g-110,140,110,'#6b5a4c','rgba(255,255,255,.25)',1.5);poly([x-8,g-110,x+148,g-110,x+70,g-150],'#5a4a3e');
 for(let r=0;r<3;r++){ln([x+16,g-86+r*28,x+124,g-86+r*28],'rgba(255,255,255,.4)',2);for(let i=0;i<6;i++)box(x+20+i*17,g-98+r*28,12,10,r%2?'#d98a3a':'#c95f3f');}}
function greenhouse(x,g){ctx.save();ctx.beginPath();ctx.moveTo(x,g);ctx.lineTo(x,g-70);ctx.quadraticCurveTo(x+100,g-160,x+200,g-70);ctx.lineTo(x+200,g);ctx.closePath();ctx.fillStyle='rgba(180,230,240,.28)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;ctx.stroke();ctx.restore();
 for(let i=1;i<5;i++)ln([x+i*40,g,x+i*40,g-70-Math.sin(i/5*Math.PI)*58],'rgba(255,255,255,.3)',1.2);
 for(let i=0;i<9;i++){const px=x+16+i*21;ln([px,g,px,g-24-6*Math.sin(TT+i)],'#3e8a4a',3);circ(px,g-28-6*Math.sin(TT+i),7,i%3?'#5cbf68':'#e0563a');}}
function spa(x,g){box(x,g-14,150,18,'#7a8a90');box(x+8,g-10,134,12,COOL);vapor(x+40,g-14,.6,.6);vapor(x+110,g-14,.6,.6);
 [x+50,x+95].forEach((px,i)=>{circ(px,g-22,8,'#e8c9a8');box(px-9,g-14,18,6,'#e8c9a8');});}
function pond(x,g){box(x,g-6,170,40,'rgba(88,184,208,.7)','rgba(255,255,255,.4)',1.5);
 for(let i=0;i<5;i++){const fx=x+20+((TT*18+i*37)%130),fy=g+6+(i%3)*8;ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(fx,fy,9,4,0,0,Math.PI*2);ctx.fill();poly([fx-9,fy,fx-15,fy-4,fx-15,fy+4],'rgba(255,255,255,.75)');}
 ln([x+80,g-6,x+80,g-40],STEEL,3);circ(x+80,g-44,6,STEEL);}
function wellHead(x,g){box(x-14,g-36,28,36,'#44535c','rgba(255,255,255,.35)',1.5);ln([x-20,g-36,x+20,g-36],STEEL,4);ln([x,g,x,g+260],'rgba(27,33,38,.9)',8);}

const EP={no:10,slug:'geothermal',seriesName:'地熱系列',t:'地熱尾水的梯級利用',en:'Cascading use of geothermal tail water',
lede:'地熱電廠發完電，排出的尾水往往還有 80 至 90°C。這一集算一算尾水裡還留著多少熱，看熱水如何依溫度由高到低，依序供應乾燥、溫室、溫泉與養殖，以及熱交換器、結垢與回注溫度之間的取捨。',
facts:[['180','°C','宜蘭清水地熱電廠官方說明的地熱井汲取熱水溫度'],
['4.2','MW','清水地熱雙循環機組的裝置容量（2021 年商轉）'],
['約 90','°C','雙循環機組發電後尾水溫度的典型範例（示例）'],
['約 10','%','中低溫雙循環機組熱轉電效率的典型量級（示例）'],
['約 3.8','MW熱','30 kg/s 尾水從 90°C 降到 60°C 可回收的熱（示例計算）'],
['95','°C','土耳其 Germencik 電廠為防輝銻礦結垢訂定的回注溫度（個案研究）']],
note:'說明：本集為教育用途示意動畫。清水地熱 180°C 熱水與 4.2 MW 雙循環機組引自官方新聞說明與中央社報導；Germencik 95°C 回注溫度引自該電廠的個案研究，只適用於該案水質。尾水溫度、流量 30 kg/s、熱轉電效率、熱利用鏈各段溫度、各種用途的溫度範圍（參考 Lindal 圖的概念）與二氧化矽溶解度曲線皆為典型範例或示意，非特定案場資料；實際的梯級利用設計需依當地水質、需求與主管機關規定評估。',
base:()=>landBase(),
shots:[
{t:'發完電，尾水還有 90°C',en:'After generation, the water is still 90°C',dur:13,
 d:'地熱井抽上來的熱水，進入雙循環機組把熱交給工作流體發電，出口的尾水溫度通常仍有 80 至 90°C（典型範例）。用熱量公式 Q = m × c × ΔT 估算：每秒 30 公斤熱水從 170°C 降到 90°C，放出約 10 MW 的熱，但中低溫機組只能把約一成轉成電，發電約 1 MW。若尾水再從 90°C 降到 60°C，還能取出約 3.8 MW 的熱，比發出的電還多。這就是梯級利用要回收的部分。',
 s:[[0,'熱水進雙循環機組，出口仍有約 90°C'],[.3,'Q 等於流量乘比熱乘溫差'],[.58,'發電段放出約 10 MW 熱，只發約 1 MW 電'],[.82,'尾水再降 30°C，還能取出約 3.8 MW 熱']],
 draw(u){
  diagBG();
  card(60,150,700,650,{bg:'rgba(7,27,39,.75)'});wt(84,196,'地熱水的溫度變化（示例）',20,PWR,700);
  const Y=T=>740-(T-20)*3.1,cx=150;
  const kd=ease(seg(u,.02,.5)),Tn=lerp(170,60,kd);
  box(cx-18,Y(170),36,Y(20)-Y(170),'rgba(255,255,255,.06)','rgba(255,255,255,.3)',1.4);
  const gr=ctx.createLinearGradient(0,Y(170),0,Y(20));gr.addColorStop(0,HOT);gr.addColorStop(1,COOL);ctx.fillStyle=gr;ctx.fillRect(cx-12,Y(Tn),24,Y(20)-Y(Tn));
  [[170,'170°C'],[90,'90°C'],[60,'60°C'],[20,'20°C']].forEach(a=>{ln([cx+18,Y(a[0]),cx+34,Y(a[0])],'rgba(255,255,255,.5)',1.4);wt(cx-30,Y(a[0])+6,a[1],18,'#fff',700,'right',COND);});
  const S=[[170,90,'發電段','雙循環機組',PWR,.05],[90,60,'直接利用段','尾水仍可再用',GRN,.35],[60,20,'回注段','送回地下維持壓力',COOL,.6]];
  S.forEach(r=>{const k=seg(u,r[5],r[5]+.15);alphaDo(.12+.88*k,()=>{const y0=Y(r[0])+4,h=Y(r[1])-Y(r[0])-8;box(220,y0,510,h,'rgba(255,255,255,.05)');box(220,y0,8,h,r[4]);wt(246,y0+h/2-4,r[2],24,r[4],800);wt(246,y0+h/2+28,r[3],18,'#fff',500);});});
  card(800,150,740,650,{bg:'rgba(7,27,39,.75)'});wt(824,196,'Q = m × c × ΔT',22,PWR,700,'left',COND);
  alphaDo(.15+.85*seg(u,.25,.38),()=>{wt(840,250,'流量 m',19,'rgba(227,236,238,.85)',600);wt(1510,250,'30 kg/s（示例）',20,'#fff',700,'right');
   wt(840,294,'比熱 c',19,'rgba(227,236,238,.85)',600);wt(1510,294,'約 4.18 kJ/kg·K',20,'#fff',700,'right');});
  const k1=ease(seg(u,.45,.65));
  alphaDo(.15+.85*seg(u,.42,.5),()=>{box(824,330,692,170,'rgba(242,194,48,.08)','rgba(242,194,48,.4)',1.2);wt(848,372,'發電段  ΔT = 80 K',20,PWR,700);
   wt(848,420,trf('放出熱量 約 {n} MW熱',{n:(10.0*k1).toFixed(1)}),22,'#fff',700);wt(848,466,trf('發電 約 {n} MW（效率約 10%）',{n:(1.0*k1).toFixed(1)}),20,HOT,700);});
  const k2=ease(seg(u,.72,.88));
  alphaDo(.15+.85*seg(u,.7,.76),()=>{box(824,520,692,130,'rgba(125,255,196,.08)','rgba(125,255,196,.4)',1.2);wt(848,562,'尾水段  ΔT = 30 K（90→60°C）',20,GRN,700);
   wt(848,610,trf('還能取出 約 {n} MW熱',{n:(3.8*k2).toFixed(1)}),22,'#fff',700);});
  alphaDo(seg(u,.86,.97),()=>wt(848,710,'尾水可回收的熱，比發出的電還多',20,GRN,700));
 }},

{t:'依溫度排隊：梯級利用的原則',en:'Lining up uses by temperature',dur:13,
 d:'不同用途需要的溫度不同。發電需要最高溫；農產品乾燥與烘製約需 60 至 100°C；溫室加溫約 40 至 80°C；溫泉浴池約 35 至 45°C；水產養殖只要 20 至 35°C（皆為典型範圍，參考 Lindal 圖的概念）。梯級利用就是讓熱水由高溫用到低溫，前一段的出口溫度剛好是下一段的入口，像階梯一樣往下流，同一份熱被用了好幾次，最後再回注地下。',
 s:[[0,'每種用途需要的溫度範圍不同'],[.3,'發電最高，乾燥與溫室居中'],[.55,'溫泉與養殖只需要較低的溫度'],[.8,'熱水沿著階梯，由高溫用到低溫']],
 draw(u){
  diagBG();
  card(60,150,960,650,{bg:'rgba(7,27,39,.75)'});wt(84,196,'各種用途的溫度範圍（典型範圍）',20,PWR,700);
  const X=T=>330+T*3.2;
  ln([X(0),730,X(200),730],'rgba(255,255,255,.5)',1.4);
  [0,40,80,120,160,200].forEach(v=>{ln([X(v),724,X(v),736],'rgba(255,255,255,.5)',1.2);wt(X(v),762,trf('{n}°C',{n:v}),16,'rgba(227,236,238,.75)',600,'center',COND);});
  const R=[['發電（雙循環）',100,180,PWR],['乾燥與烘製',60,100,HOT],['溫室加溫',40,80,GRN],['溫泉浴池',35,45,COOL],['水產養殖',20,35,ORG]];
  R.forEach((r,i)=>{const y=246+i*92,k=ease(seg(u,.04+i*.1,.2+i*.1));
   alphaDo(.2+.8*seg(u,.04+i*.1,.12+i*.1),()=>wt(84,y+30,r[0],19,r[3],700));
   const x0=X(r[1]),x1=X(r[2]);box(x0,y+6,(x1-x0)*k,36,r[3]);
   alphaDo(k,()=>wt(x1+12,y+32,trf('{a}–{b}°C',{a:r[1],b:r[2]}),19,r[3],800,'left',COND));});
  const P=[[170,246],[100,338],[70,430],[45,522],[30,614],[30,690]];
  const kd=seg(u,.62,.95);
  alphaDo(seg(u,.6,.66),()=>{const pts=P.map(p=>({x:X(p[0]),y:p[1]+24}));ctx.setLineDash([]);pathLine(partial(pts,kd),'#fff',2.5,[8,6]);
   const n=Math.min(P.length-1,Math.floor(kd*(P.length-1)));const f=kd*(P.length-1)-n;const a=P[n],b=P[Math.min(n+1,P.length-1)];
   circ(X(lerp(a[0],b[0],f)),lerp(a[1],b[1],f)+24,11,'#fff',tCol(lerp(a[0],b[0],f)),4);});
  card(1060,150,480,650,{bg:'rgba(7,27,39,.75)'});wt(1084,196,'梯級利用的原則',20,GRN,700);
  alphaDo(.15+.85*seg(u,.5,.7),()=>bullets(1100,266,GRN,['高溫先用，低溫後用','前段出口就是後段入口','用熱的時間與量要配合','用完仍要回注地下'],80,19));
  alphaDo(seg(u,.82,.96),()=>{box(1084,620,432,150,'rgba(242,194,48,.08)','rgba(242,194,48,.45)',1.3);wt(1106,668,'同一份熱',20,PWR,700);wt(1106,712,'被用了好幾次',20,'#fff',600);});
 }},

{t:'一條熱利用鏈',en:'A heat-use chain on site',dur:15,side:true,
 d:'這是一條示意的熱利用鏈。電廠的尾水先進熱交換站，把熱交給另一個乾淨的熱水迴路，地熱水本身降溫後送進回注井。乾淨熱水約 80°C，先到乾燥場烘製農產品，出口約 65°C 再進溫室加溫，降到約 45°C 後供溫泉池使用，最後約 40°C 的水進入養殖池維持水溫，出口約 28°C。每一段的溫度都是典型範例，實際配置要看附近有哪些全年穩定的用熱需求。',
 s:[[0,'尾水進熱交換站，地熱水本身回注地下'],[.25,'約 80°C 的乾淨熱水先到乾燥場'],[.5,'降到 65°C 進溫室，再供溫泉池'],[.78,'最後約 40°C 的水，維持養殖池水溫']],
 draw(u){
  const g=GY;
  plant(60,g);hut(380,g);dryHouse(560,g);greenhouse(780,g);spa(1060,g);pond(1270,g);wellHead(1525,g);
  /* 地熱水迴路：電廠→熱交換站→地下管→回注井 */
  ln([240,g-20,384,g-20],HOT,7);
  ctx.setLineDash([12,8]);ln([428,g,428,g+40,1525,g+40],'rgba(255,170,130,.75)',4);ctx.setLineDash([]);
  /* 乾淨熱水迴路 */
  ln([476,g-30,1440,g-30],'rgba(255,255,255,.25)',8);
  for(let x=476;x<1440;x+=12){ln([x,g-30,Math.min(x+12,1440),g-30],tCol(pw(LOOP,x)),5);}
  const kb=seg(u,0,.18);if(kb>0&&kb<1){const bx=lerp(240,384,kb);circ(bx,g-20,9,'#fff',HOT,3);}
  const kr=seg(u,.08,.4);if(kr>0&&kr<1){const rx=lerp(428,1525,kr);circ(rx,g+40,8,'#fff','rgba(255,170,130,1)',3);}
  const kp=seg(u,.2,.95);const px=lerp(476,1440,kp);if(kp>0&&kp<1)circ(px,g-30,11,'#fff',tCol(pw(LOOP,px)),4);
  alphaDo(kp>0&&kp<1?1:0,()=>wt(px,g-52,trf('{n}°C',{n:Math.round(pw(LOOP,px))}),20,'#fff',800,'center',COND));
  lab(140,g-120,'雙循環電廠',{dx:-10,dy:-90,st:'s',a:band(u,0,.24)});
  lab(428,g-100,'熱交換站',{dx:20,dy:-110,st:'n',a:band(u,.02,.3)});
  lab(1525,g-36,'回注井',{dx:-30,dy:-120,st:'l',a:band(u,.12,.4)});
  lab(630,g-150,'乾燥場',{dx:0,dy:-80,st:'w',a:band(u,.26,.5)});
  lab(880,g-120,'溫室',{dx:0,dy:-110,st:'g',a:band(u,.46,.68)});
  lab(1135,g-30,'溫泉池',{dx:0,dy:-130,st:'n',a:band(u,.6,.82)});
  lab(1355,g-44,'養殖池',{dx:-20,dy:-110,st:'g',a:band(u,.78,1)});
 },
 hud(u){hudPanel(300,214,'熱利用鏈溫度（示例）',seg(u,.05,.15),w=>{
  const kp=seg(u,.2,.95),px=lerp(476,1440,kp);
  const R=[['熱交換站（地熱水）','90→60°C',HOT,u<.25],['乾燥場','80→65°C',HOT,px>=476&&px<780],['溫室','65→45°C',GRN,px>=780&&px<1060],['溫泉池','45→40°C',COOL,px>=1060&&px<1270],['養殖池','40→28°C',COOL,px>=1270]];
  R.forEach((r,i)=>{if(r[3])box(6,56+i*34-22,w-12,30,'rgba(242,194,48,.16)');hrow(56+i*34,r[0],r[1],w,r[2]);});});}},

{t:'熱交換器：把地熱水關在迴路裡',en:'Heat exchangers keep the brine in its loop',dur:13,
 d:'地熱水含有二氧化矽、鹽類與硫化氫，直接送進溫室、魚池或浴池，會腐蝕設備、污染環境。因此常用板式熱交換器把兩個迴路隔開：地熱水在一側由上往下流，從 90°C 降到 60°C；乾淨的水在另一側逆向流動，從 28°C 加熱到約 80°C。兩邊只隔著一片金屬板交換熱量，不會混合。地熱水那一側的板片會慢慢結垢，降低傳熱效果，需要定期拆開清洗。',
 s:[[0,'地熱水含矽、鹽類與硫化氫，不宜直接使用'],[.3,'板式熱交換器把兩個迴路隔開'],[.55,'兩側逆向流動，只交換熱、不混合'],[.8,'地熱水一側會結垢，要定期拆洗']],
 draw(u){
  diagBG();
  card(60,150,900,650,{bg:'rgba(7,27,39,.75)'});wt(84,196,'板式熱交換器（逆流示意）',20,PWR,700);
  const L=330,R=690,T=270,B=690,n=12,cw=(R-L)/n;
  box(L-14,T-14,R-L+28,B-T+28,'#2c3a42','rgba(255,255,255,.4)',2);
  for(let i=0;i<n;i++){const x=L+i*cw,br=i%2===0;
   const gr=ctx.createLinearGradient(0,T,0,B);
   if(br){gr.addColorStop(0,'rgba(255,138,96,.75)');gr.addColorStop(1,'rgba(255,190,140,.45)');}else{gr.addColorStop(0,'rgba(255,170,120,.6)');gr.addColorStop(1,'rgba(88,184,208,.7)');}
   ctx.fillStyle=gr;ctx.fillRect(x+2,T,cw-4,B-T);
   for(let j=0;j<3;j++){const p=(TT*.35+j/3+i*.07)%1;const y=br?lerp(T,B,p):lerp(B,T,p);circ(x+cw/2,y,4,'rgba(255,255,255,.8)');}
   ln([x,T,x,B],'rgba(220,230,235,.8)',2);
   const ks=seg(u,.72,.95);if(br&&ks>0){const r=rng(i*31+5);for(let j=0;j<10;j++){const yy=lerp(T+40,B,r());alphaDo(ks,()=>circ(x+3+r()*4,yy,2.5+r()*2,'#d9d4c4'));}}}
  ln([R,T,R,B],'rgba(220,230,235,.8)',2);
  alphaDo(seg(u,.2,.35),()=>{arrow(140,T+20,L-18,T+20,HOT,4);tag(200,T-14,'地熱水 90°C',{bg:HOT,fg:'#13232e',size:16,align:'center'});
   arrow(L-18,B-20,140,B-20,'rgba(255,180,140,1)',4);tag(200,B+26,'60°C 回注',{bg:'rgba(255,180,140,1)',fg:'#13232e',size:16,align:'center'});});
  alphaDo(seg(u,.35,.5),()=>{arrow(900,B-20,R+18,B-20,COOL,4);tag(820,B+26,'乾淨水 28°C',{bg:COOL,fg:'#0e2a3b',size:16,align:'center'});
   arrow(R+18,T+20,900,T+20,HOT,4);tag(820,T-14,'80°C 送出',{bg:HOT,fg:'#13232e',size:16,align:'center'});});
  alphaDo(seg(u,.78,.9),()=>tag(510,750,'板片結垢',{bg:'#d9d4c4',fg:'#13232e',size:16,align:'center'}));
  card(1000,150,540,650,{bg:'rgba(7,27,39,.75)'});wt(1024,196,'為什麼要隔開兩個迴路',20,GRN,700);
  alphaDo(.15+.85*seg(u,.04,.25),()=>bullets(1040,266,WARN,['地熱水含矽、鹽類與硫化氫','直接使用會腐蝕與污染'],62,19));
  alphaDo(.15+.85*seg(u,.5,.7),()=>bullets(1040,440,GRN,['只換熱、不換水','地熱水留在封閉迴路回注','乾淨水送往各個用熱點'],62,19));
  alphaDo(seg(u,.8,.95),()=>{box(1024,650,492,120,'rgba(232,87,42,.1)','rgba(232,87,42,.5)',1.4);wt(1046,696,'結垢會降低傳熱效果',19,WARN,700);wt(1046,736,'板片需要定期拆開清洗',18,'#fff',500);});
 }},

{t:'結垢：尾水不能無限冷卻',en:'Scaling sets a floor on cooling',dur:14,
 d:'地熱水在深部高溫時溶解了大量二氧化矽。溫度愈低，二氧化矽能溶解的量愈少，當水中含量超過溶解度，就會在管線、熱交換器和回注井裡析出成垢，嚴重時堵住回注井。所以尾水降溫有下限，要依水質計算飽和點。常見對策是加酸調降 pH、加抑垢劑、縮短停留時間並定期清洗。各案場的下限不同，例如土耳其 Germencik 電廠為防止輝銻礦結垢，把回注溫度訂在 95°C。',
 s:[[0,'溫度愈低，能溶解的二氧化矽愈少'],[.3,'含量超過溶解度，就會析出成垢'],[.58,'降溫有下限，要依水質計算飽和點'],[.8,'加酸、抑垢劑與清洗，可以放寬限制']],
 draw(u){
  diagBG();
  const c=chartBox(60,150,920,650,{title:'二氧化矽溶解度與尾水溫度（示意）',x0:20,x1:200,y0:0,y1:800,xt:[20,60,100,140,180],yt:[0,200,400,600,800],xl:'溫度（°C）',yl:'二氧化矽（mg/kg）',pl:80,pt:70,pb:60});
  const Tx=77.5,C=280;
  alphaDo(seg(u,.4,.55),()=>{ctx.fillStyle='rgba(232,87,42,.14)';ctx.fillRect(c.X(20),c.py,c.X(Tx)-c.X(20),c.ph);ctx.fillStyle='rgba(125,255,196,.08)';ctx.fillRect(c.X(Tx),c.py,c.X(200)-c.X(Tx),c.ph);
   wt(c.X(48),c.Y(720),'過飽和',20,WARN,800,'center');wt(c.X(48),c.Y(660),'易結垢',18,WARN,600,'center');
   wt(c.X(150),c.Y(160),'未飽和',20,GRN,800,'center');wt(c.X(150),c.Y(100),'不易結垢',18,GRN,600,'center');});
  const kc=seg(u,.02,.3);const pts=[];for(let T=20;T<=200;T+=5)pts.push({x:c.X(T),y:c.Y(pw(SIL,T))});pathLine(partial(pts,kc),COOL,4);
  alphaDo(seg(u,.2,.3),()=>wt(c.X(176),c.Y(pw(SIL,176))-34,'溶解度',18,COOL,700,'center'));
  alphaDo(seg(u,.25,.38),()=>{ctx.setLineDash([10,7]);ln([c.X(20),c.Y(C),c.X(200),c.Y(C)],PWR,3);ctx.setLineDash([]);wt(c.X(196),c.Y(C)-14,'地熱水含量',18,PWR,700,'right');});
  const km=ease(seg(u,.3,.75)),Tm=lerp(170,50,km),sup=Tm<Tx;
  alphaDo(seg(u,.3,.36),()=>{circ(c.X(Tm),c.Y(C),12,sup?WARN:GRN,'#fff',3);wt(c.X(Tm),c.Y(C)+44,trf('{n}°C',{n:Math.round(Tm)}),20,'#fff',800,'center',COND);});
  alphaDo(seg(u,.55,.65),()=>{ln([c.X(Tx),c.py,c.X(Tx),c.py+c.ph],'rgba(255,255,255,.6)',2);tag(c.X(Tx),c.py+24,'飽和點',{bg:'#fff',fg:'#13232e',size:16,align:'center'});});
  card(1020,150,520,650,{bg:'rgba(7,27,39,.75)'});wt(1044,196,'對策',20,GRN,700);
  alphaDo(.15+.85*seg(u,.6,.8),()=>bullets(1060,266,GRN,['依水質設定回注溫度下限','加酸調降 pH，提高溶解度','加抑垢劑、縮短停留時間','定期清洗管線與換熱器'],66,19));
  alphaDo(seg(u,.82,.96),()=>{box(1044,560,472,210,'rgba(242,194,48,.08)','rgba(242,194,48,.45)',1.3);wt(1066,606,'個案：土耳其 Germencik',19,PWR,700);wt(1066,648,'為防輝銻礦結垢，',18,'#fff',500);wt(1066,686,'回注溫度訂為 95°C',22,'#fff',700);wt(1066,730,'下限依各案場水質而定',17,'rgba(227,236,238,.8)',500);});
 }},

{t:'算一筆帳：電與熱一起用',en:'The balance: power and heat together',dur:13,
 d:'把前面的示例放在一起：同一股每秒 30 公斤的地熱水，只發電時得到約 1 MW 的電；若尾水再經梯級利用，還能提供約 3.8 MW 的熱，供乾燥、溫室、溫泉與養殖使用。電與熱的品質不同，不能直接相加比高下，但熱利用能替代燃油鍋爐或電熱，讓地方產業分享地熱的好處。實際能不能做，取決於附近是否有全年穩定的用熱需求、距離電廠多遠、水質結垢風險，以及回注量與溫度能否維持儲集層壓力。',
 s:[[0,'同一股地熱水，只發電約得 1 MW 電'],[.3,'加上梯級利用，再提供約 3.8 MW 熱'],[.58,'熱能替代燃油鍋爐，讓地方分享效益'],[.82,'需求、距離、水質與回注，都要一起評估']],
 draw(u){
  diagBG();
  card(60,150,820,650,{bg:'rgba(7,27,39,.75)'});wt(84,196,'有用輸出（示例）',20,PWR,700);
  const base=730,sc=100;ln([110,base,840,base],'rgba(255,255,255,.5)',1.4);
  const k1=ease(seg(u,.05,.25)),k2=ease(seg(u,.3,.55));
  box(200,base-1.0*sc*k1,180,1.0*sc*k1,PWR);
  alphaDo(k1,()=>{wt(290,base-1.0*sc*k1-16,'1.0 MW 電',22,'#fff',800,'center',COND);wt(290,base+36,'只發電',19,'#fff',700,'center');});
  box(540,base-1.0*sc*k1,180,1.0*sc*k1,PWR);
  box(540,base-1.0*sc-3.8*sc*k2,180,3.8*sc*k2,GRN);
  alphaDo(k1,()=>wt(630,base+36,'發電＋梯級利用',19,'#fff',700,'center'));
  alphaDo(k2,()=>{wt(630,base-1.0*sc-3.8*sc*k2-16,'+3.8 MW 熱',22,'#fff',800,'center',COND);wt(630,base-1.0*sc-190*k2,'直接利用',18,'#13232e',800,'center');});
  alphaDo(seg(u,.55,.7),()=>{box(84,236,360,90,'rgba(232,87,42,.1)','rgba(232,87,42,.5)',1.4);wt(104,274,'電與熱品質不同',18,WARN,700);wt(104,308,'不能直接相加比高下',17,'#fff',500);});
  card(920,150,620,650,{bg:'rgba(7,27,39,.75)'});wt(944,196,'規劃時要一起評估',20,GRN,700);
  alphaDo(.15+.85*seg(u,.6,.8),()=>bullets(960,266,GRN,['附近有沒有全年穩定的用熱需求','用熱地點離電廠多遠','尾水水質與結垢風險','回注量與溫度能否維持壓力'],72,19));
  alphaDo(seg(u,.84,.97),()=>{box(944,600,572,170,'rgba(242,194,48,.08)','rgba(242,194,48,.45)',1.3);wt(966,648,'熱用完，水回到地下',20,PWR,700);wt(966,692,'地熱才能長久使用',20,'#fff',600);});
 }}
]};
