// KITS: land
/* 生質能系列 第 10 集：生質能的碳足跡與生命週期評估 */
/* 數字來源性質：IPCC AR5 生命週期排放中位數（燃煤 820、燃氣複循環 490、專燒生質 230 g CO2e/kWh）；
   歐盟 RED II 減碳門檻（2021 起 70%、2026 起 80%）與發電化石基準 183 g CO2e/MJ；
   歐盟 2015/1513 指令 ILUC 估計值（穀物 12、糖類 13、油料 55 g CO2e/MJ）、運輸燃料化石基準 94；
   Manomet 2010 麻州研究：碳債回收期由約 10 年到數十年；2025 年台電電力排碳係數 0.467 kg CO2e/度。
   供應鏈各段排放（25/30/45/10 g）、碳債曲線形狀為典型範例。 */
const YEL='#f2c230',WAR='#e8572a',DRY='#7dffc4',BLU='#58b8d0',PUR='#b37cff',SUB='rgba(227,236,238,.85)',WC='#c9a46b';
const STG=[['收集',25,'#8a949a'],['運輸',30,BLU],['乾燥與造粒',45,'#ff9d7a'],['發電與灰渣',10,PUR]];
function puff(x,y,seed,a,col,rise){
  if(a<=.01)return;const R=rng(seed);
  for(let k=0;k<6;k++){const f=(TT*.35+k/6+R()*.05)%1;
    alphaDo(a*(1-f)*.8,()=>circ(x+Math.sin(TT*1.3+k)*8*f+R()*6,y-f*(rise||110),7+f*18,col||'rgba(120,128,132,1)'));}
}
function tree(x,y,h,col){
  if(h<4)return;ln([x,y,x,y-h*.45],'#6b4b2a',Math.max(2,h*.07));
  poly([x-h*.28,y-h*.3,x,y-h,x+h*.28,y-h*.3],col||'#3f7a4a','rgba(0,0,0,.15)',1);
  poly([x-h*.22,y-h*.55,x,y-h*1.08,x+h*.22,y-h*.55],col||'#4b8a55');
}
function stump(x,y){box(x-6,y-10,12,10,'#7a5a35');ln([x-6,y-10,x+6,y-10],'#c9a46b',2);}
function chipPile(x,y,w,h){poly([x,y,x+w*.5,y-h,x+w,y],WC,'rgba(0,0,0,.2)',1);}
function boundaryBox(x,y,w,h,a,col){
  if(a<=.01)return;alphaDo(a,()=>{ctx.save();ctx.setLineDash([14,10]);ctx.strokeStyle=col||YEL;ctx.lineWidth=3;ctx.strokeRect(x,y,w,h);ctx.setLineDash([]);ctx.restore();});
}
function stepBox(x,y,w,h,title,sub,a,hot){
  alphaDo(a,()=>{card(x,y,w,h,{bg:hot?'rgba(242,194,48,.14)':'rgba(255,255,255,.05)',st:hot?'rgba(242,194,48,.7)':'rgba(255,255,255,.18)'});
    wt(x+22,y+40,title,22,hot?YEL:'#fff',800);wt(x+22,y+74,sub,17,SUB,500);});
}
function bracket(x,y0,y1,col,a){alphaDo(a,()=>{ln([x-12,y0,x,y0,x,y1,x-12,y1],col,3);});}
/* 碳債曲線（相對燃煤的累積多排量，示意） */
const debtRes=t=>.2*(1-Math.exp(-t/3))-.02*t;
const debtWhole=t=>.9*(1-Math.exp(-t/8))-.02*t;

const EP={no:10,slug:'bioenergy',seriesName:'生質能系列',t:'生質能的碳足跡與生命週期評估',en:'Carbon footprint and life cycle assessment of bioenergy',
lede:'燒木頭也會從煙囪排出二氧化碳，生質能為什麼還能算低碳？答案要用生命週期評估（LCA）來算：從收集、運輸、乾燥造粒到發電與灰渣，每一段都記帳，再加上碳債的時間與土地利用的連鎖效應。',
facts:[['約 230','g CO2e/度','專燒生質發電生命週期排放中位數，範圍 130–420（IPCC AR5）'],
['約 820','g CO2e/度','燃煤發電生命週期排放中位數（IPCC AR5）'],
['80','%','歐盟 RED II 對 2026 年起新設生質發電的減碳門檻'],
['55','g CO2e/MJ','油料作物的間接土地利用變化估計值（歐盟 2015/1513 指令）'],
['約 10 至數十','年','碳債回收期：殘材短、整株伐木長（Manomet 2010 研究）'],
['0.467','kg CO2e/度','2025 年台電電力排碳係數（能源署公布）']],
note:'說明：本集為教育用途示意動畫，場景與廠房為簡化示意，並非特定案場。發電方式的生命週期排放中位數引自 IPCC 第五次評估報告（AR5）；減碳門檻與發電化石基準 183 g CO2e/MJ 引自歐盟再生能源指令 RED II（2018/2001）；間接土地利用變化估計值與運輸燃料化石基準 94 g CO2e/MJ 引自歐盟 2015/1513 指令及 RED II 附件；碳債回收期引自 Manomet 中心 2010 年麻州生質能研究的摘要，結果依原料與假設差異很大，且有爭議。台電電力排碳係數 0.467 kg CO2e/度為能源署公布之 2025 年數值。供應鏈各段排放（收集 25、運輸 30 或長途海運 80、乾燥與造粒 45、發電與灰渣 10 g CO2e/度）、煙囪生物性 CO2 約 1,200 g/度與碳債曲線形狀皆為典型範例。LCA 方法架構依 ISO 14040／14044。',
shots:[
{t:'生命週期評估：從搖籃到墳墓',en:'Life cycle assessment: from cradle to grave',dur:13,
 d:'評估一種能源是否低碳，不能只看煙囪。生命週期評估（LCA）依 ISO 14040 與 14044 分成四個階段：先界定目標與範疇，決定「功能單位」（例如每發 1 度電）與系統邊界；再盤查每一段的能源、物料與排放；接著把各種溫室氣體換算成二氧化碳當量；最後闡釋結果，檢查敏感度與不確定性。邊界畫到出廠為止叫「搖籃到大門」，連使用與廢棄處置都算進去叫「搖籃到墳墓」。邊界不同，結果就不能直接比較。',
 s:[[0,'只看煙囪，看不出一種能源是否低碳'],[.28,'LCA 分成四個階段，第一步先界定範疇'],[.55,'系統邊界決定哪些排放要算進來'],[.8,'功能單位統一成每發 1 度電，才能比較']],
 draw(u){
  diagBG();
  card(60,160,700,640,{bg:'rgba(7,27,39,.75)'});wt(84,200,'ISO 14040／14044 的四個階段',20,YEL,700);
  const P=[['目標與範疇界定','功能單位、系統邊界'],['盤查分析（LCI）','各階段的能源、物料與排放'],['衝擊評估（LCIA）','換算成 CO2 當量（GWP）'],['結果闡釋','敏感度、不確定性與結論']];
  const act=Math.min(3,Math.floor(seg(u,.2,.75)*4));
  P.forEach(([n,s],i)=>{const y=232+i*138;stepBox(90,y,540,104,n,s,seg(u,.06+i*.1,.16+i*.1),i===act&&u>.2);
    if(i<3)alphaDo(seg(u,.12+i*.1,.2+i*.1),()=>arrow(360,y+108,360,y+132,'rgba(255,255,255,.6)',3));});
  alphaDo(seg(u,.5,.62),()=>{ln([640,700,700,700,700,284,646,284],DRY,3);arrow(660,284,640,284,DRY,3);wt(712,500,'反覆',17,DRY,700);});
  card(800,160,740,640,{bg:'rgba(7,27,39,.75)'});wt(824,200,'系統邊界：每度電的完整旅程',20,YEL,700);
  const N=['種植或收集','運輸','前處理（乾燥、造粒）','發電','灰渣處置'];
  N.forEach((n,i)=>{const y=246+i*92,a=seg(u,.3+i*.06,.38+i*.06);
    alphaDo(a,()=>{card(840,y,340,66,{bg:i===3?'rgba(242,194,48,.12)':'rgba(255,255,255,.05)',st:i===3?'rgba(242,194,48,.6)':'rgba(255,255,255,.2)'});wt(862,y+42,n,19,'#fff',700);
      if(i<4)arrow(1010,y+68,1010,y+90,'rgba(255,255,255,.55)',2.5);});});
  bracket(1205,246,496,BLU,seg(u,.58,.66));alphaDo(seg(u,.58,.66),()=>wt(1220,378,'搖籃到大門',18,BLU,700));
  bracket(1385,246,680,DRY,seg(u,.66,.74));alphaDo(seg(u,.66,.74),()=>wt(1400,470,'搖籃到墳墓',18,DRY,700));
  boundaryBox(826,232,368,462,seg(u,.62,.72));
  alphaDo(seg(u,.8,.9),()=>tag(1170,752,'功能單位：每發 1 度電（kWh）',{bg:YEL,fg:'#13232e',size:21,align:'center'}));
 }},

{t:'系統邊界裡的每一段排放',en:'Emissions at every stage inside the boundary',dur:14,side:true,
 base:()=>{landSky(GY,{sun:{x:300,y:120}});drawGround();},
 d:'以國內林地殘材做成顆粒、送進電廠發電為例。收集時，集材機與削片機燒柴油；卡車把殘材載到造粒廠，再把顆粒載到電廠；造粒廠的乾燥機需要熱源，壓粒機與輸送設備需要用電；電廠運轉還有輔助用電，灰渣要運走處置。這些「供應鏈排放」加起來，示例約每度電 110 克二氧化碳當量。煙囪排出的二氧化碳來自植物本身，LCA 另外處理，稱為生物性碳。',
 s:[[0,'林地殘材由集材與削片機具收集'],[.27,'卡車把殘材載往造粒廠'],[.47,'乾燥與造粒需要熱源與電力'],[.68,'電廠煙囪排出的是生物性 CO2'],[.86,'把每一段框進系統邊界，逐項記帳']],
 draw(u){
  /* A：林地殘材 */
  [[60,170],[110,150],[250,160],[300,140]].forEach(([x,h],i)=>tree(x,groundY(x),h,i%2?'#3f7a4a':'#4b8a55'));
  [150,190,215].forEach(x=>stump(x,groundY(x)));
  chipPile(160,groundY(200),110,40);
  box(40,GY-34,70,26,'#e9b21f');box(88,GY-52,22,20,'#f4f6f7');circ(54,GY-4,9,'#222');circ(96,GY-4,9,'#222');
  puff(102,GY-56,3,band(u,.03,.28),'rgba(120,128,132,1)',90);
  /* 卡車 1 */
  const t1=ease(seg(u,.25,.45));const x1=lerp(230,560,t1);
  truck(x1,GY,false,'#e8572a',()=>{poly([4,-34,45,-56,86,-34],WC);});
  puff(x1-6,GY-20,5,band(u,.25,.46)*(t1<1?1:0),'rgba(120,128,132,1)',60);
  /* B：造粒廠 */
  box(700,GY-150,240,150,'#5b6b74','rgba(255,255,255,.3)',3);poly([700,GY-150,820,GY-190,940,GY-150],'#46545c','rgba(255,255,255,.3)',3);
  box(720,GY-110,130,52,'#3b4a52','rgba(255,255,255,.3)',2);
  for(let k=0;k<5;k++){const xx=722+((k*26+TT*30)%128);ln([xx,GY-106,xx+10,GY-62],'rgba(255,255,255,.22)',3);}
  alphaDo(.2+.5*band(u,.45,.68),()=>box(726,GY-82,118,20,WAR));
  box(890,GY-240,22,90,'#7d8a92');puff(901,GY-244,9,band(u,.45,.68),'rgba(120,128,132,1)',100);
  box(864,GY-60,52,60,'#2e3a41');wt(820,GY-14,'造粒廠',16,'#fff',700,'center');
  /* 卡車 2 */
  const t2=ease(seg(u,.52,.66));const x2=lerp(960,1040,t2);
  alphaDo(seg(u,.5,.54),()=>truck(x2,GY,false,'#1f7f99',()=>{for(let k=0;k<6;k++)box(6+k*13,-46,10,12,'#a9783f');}));
  puff(x2-6,GY-20,7,band(u,.52,.67)*(t2<1?1:0),'rgba(120,128,132,1)',60);
  /* C：電廠 */
  box(1180,GY-200,190,200,'#56656e','rgba(255,255,255,.3)',3);box(1200,GY-170,60,90,'#3b4a52');
  for(let k=0;k<3;k++)box(1280,GY-170+k*40,70,24,'#2e3a41');
  box(1398,GY-260,34,260,'#8b979e','rgba(255,255,255,.3)',2);box(1398,GY-250,34,10,WAR);
  puff(1415,GY-264,11,.35+.65*band(u,.66,1),'rgba(125,255,196,1)',120);
  box(1470,GY-40,70,40,'#3b4a52');poly([1474,GY-40,1505,GY-62,1536,GY-40],'#9aa1a5');
  /* 邊界 */
  boundaryBox(26,GY-300,1548,330,seg(u,.85,.93));
  alphaDo(seg(u,.86,.94),()=>tag(560,GY-300,'系統邊界：從收集到灰渣',{bg:YEL,fg:'#13232e',size:20,align:'center'}));
  lab(90,GY-50,'收集機具柴油',{dx:10,dy:-180,st:'n',a:band(u,.03,.28)});
  lab(x1+60,GY-56,'卡車運輸',{dx:0,dy:-150,st:'n',a:band(u,.27,.48)});
  lab(820,GY-190,'乾燥熱源與造粒用電',{dx:-40,dy:-130,st:'w',a:band(u,.46,.7)});
  lab(1404,GY-200,'煙囪：生物性 CO2',{dx:-170,dy:-30,st:'g',a:band(u,.67,.92)});
  lab(1505,GY-50,'灰渣處置',{dx:-10,dy:-130,st:'n',minor:true,a:band(u,.72,.95)});
 },
 hud(u){hudPanel(300,206,'每度電排放（示例）',seg(u,.03,.08),w=>{
  const st=[.05,.27,.47,.7];let tot=0;
  STG.forEach(([n,v,col],i)=>{const on=u>st[i];if(on)tot+=v;hrow(56+i*30,n,on?trf('{v} g',{v}):'—',w,col);});
  hbar(14,170,w-28,tot/110,YEL);hrow(196,'合計',trf('{v} g CO2e',{v:tot}),w,YEL);});}},

{t:'把帳加起來：每度電的碳足跡',en:'Adding it up: the carbon footprint per kWh',dur:14,
 d:'把供應鏈排放加總後，就能和其他發電方式比較。示例中國內殘材顆粒約每度電 110 克；若顆粒從遠洋進口，運輸排放可能增加到約 80 克，合計約 160 克。IPCC 第五次評估報告整理的專燒生質中位數約 230 克，範圍 130–420 克，差異主要來自原料、運距與發電效率；燃氣複循環約 490 克，燃煤約 820 克。煙囪的生物性二氧化碳每度電約 1,200 克（示例），LCA 慣例視為植物生長時吸收的碳而計為零，但前提是這些碳真的會被再生長吸回。',
 s:[[0,'四段供應鏈排放疊起來，就是每度電的碳足跡'],[.3,'長途海運會讓運輸這一段明顯變大'],[.55,'和燃氣、燃煤相比，生質能仍低得多'],[.8,'但煙囪的生物性 CO2 計為零，是有前提的']],
 draw(u){
  diagBG();
  card(60,160,940,640,{bg:'rgba(7,27,39,.75)'});wt(84,200,'生命週期排放（g CO2e/度）',20,YEL,700);
  STG.forEach(([n,v,col],i)=>{const x=84+i*225;box(x,224,18,18,col);wt(x+26,240,n,16,SUB,600);});
  const S=860/900,X0=84;
  const rows=[['國內殘材顆粒（示例）',[25,30,45,10],.1],['進口顆粒、長途海運（示例）',[25,80,45,10],.28],['專燒生質（IPCC 中位數）',[230],.46],['燃氣複循環',[490],.58],['燃煤',[820],.68]];
  rows.forEach(([n,vs,s],i)=>{const y=290+i*96,a=seg(u,s,s+.12);
   alphaDo(seg(u,s,s+.04),()=>wt(X0,y,n,18,'#fff',700));
   let x=X0,tot=0;vs.forEach((v,j)=>{const w=v*S*a;const col=vs.length>1?STG[j][2]:(i===2?DRY:i===3?'#ff9d7a':'#8a949a');box(x,y+14,w,36,col);x+=w;tot+=v;});
   if(i===2)alphaDo(seg(u,s+.1,s+.16),()=>{ln([X0+130*S,y+32,X0+420*S,y+32],'#fff',2);ln([X0+130*S,y+20,X0+130*S,y+44],'#fff',2);ln([X0+420*S,y+20,X0+420*S,y+44],'#fff',2);wt(X0+420*S+10,y+40,'130–420',16,SUB,600,'left',COND);});
   alphaDo(seg(u,s+.08,s+.12),()=>wt(i===2?X0+230*S-10:x+10,y+42,String(Math.round(tot*a)),24,i===2?'#13232e':'#fff',800,i===2?'right':'left',COND));
   if(i===1)alphaDo(band(u,.36,.56),()=>{const xs=X0+25*S;ctx.save();ctx.setLineDash([6,5]);ctx.strokeStyle=YEL;ctx.lineWidth=3;ctx.strokeRect(xs-3,y+10,80*S+6,44);ctx.setLineDash([]);ctx.restore();});
  });
  card(1040,160,500,640,{bg:'rgba(7,27,39,.75)'});wt(1064,200,'煙囪的生物性 CO2',20,YEL,700);
  const a2=seg(u,.72,.8);
  alphaDo(a2,()=>{wt(1064,290,'約 1,200 g',44,DRY,800,'left',COND);wt(1064,330,'每度電（示例）',17,SUB,500);
   for(let k=0;k<6;k++){const f=(TT*.3+k/6)%1;alphaDo(1-f,()=>circ(1420+Math.sin(TT+k)*10,360-f*120,10+f*18,'rgba(125,255,196,.5)'));}
   box(1404,360,32,120,'#8b979e');});
  alphaDo(seg(u,.8,.88),()=>{card(1064,510,452,110,{bg:'rgba(125,255,196,.1)',st:'rgba(125,255,196,.45)'});wt(1086,552,'LCA 慣例：計為 0',22,DRY,800);wt(1086,592,'視為植物生長時吸收的碳',18,'#fff',600);});
  alphaDo(seg(u,.88,.96),()=>{card(1064,640,452,130,{bg:'rgba(232,87,42,.12)',st:'rgba(232,87,42,.5)'});wt(1086,684,'前提：碳要被再生長吸回',21,WAR,800);wt(1086,724,'吸回要花多久？',18,'#fff',600);});
 }},

{t:'碳債：吸回來要多久',en:'Carbon debt: how long until it is paid back',dur:14,
 d:'砍下樹木發電時，碳在一瞬間排進大氣，林地重新長回去卻要幾十年，這段期間大氣中多出來的二氧化碳稱為「碳債」。用累積排放和燃煤比較，曲線先往上、再隨森林再生長慢慢往下，回到零的時間就是回收期。Manomet 中心 2010 年的麻州研究指出，用樹梢與加工剩料取代燃煤，約十年可回本；若砍伐整株林木，回收期可達數十年。因此原料是本來就會腐爛的殘材，還是為了發電而砍的樹，結論差很多。',
 s:[[0,'砍伐的瞬間，碳一次排進大氣'],[.3,'森林再生長，慢慢把碳吸回來'],[.55,'殘材原本就會腐爛，約十年回本'],[.8,'整株伐木的碳債，可能要數十年才還清']],
 draw(u){
  diagBG();
  card(60,160,700,640,{bg:'rgba(7,27,39,.75)'});wt(84,200,'同一片林地的時間軸（示意）',20,YEL,700);
  const Y=60*seg(u,.18,.9);
  wt(84,262,trf('第 {n} 年',{n:Math.round(Y)}),34,'#fff',800);
  ctx.save();rrp(84,290,652,380,8);ctx.clip();
  const g=ctx.createLinearGradient(0,290,0,640);g.addColorStop(0,'#3d6f8f');g.addColorStop(1,'#9cc6df');ctx.fillStyle=g;ctx.fillRect(84,290,652,380);
  box(84,620,652,50,'#7a9a55');box(84,640,652,30,'#a4876a');
  const cut=seg(u,.1,.16),grow=1-Math.exp(-Y/18);
  for(let k=0;k<8;k++){const x=130+k*80,H=150+((k*37)%40);
   if(cut<1)alphaDo(1-cut,()=>tree(x,620,H));
   if(cut>0){stump(x,620);tree(x,620,H*grow*cut,'#5a9a60');}}
  for(let k=0;k<7;k++){const f=(TT*.3+k/7)%1;alphaDo(band(u,.1,.3)*(1-f),()=>circ(200+k*70+Math.sin(TT+k)*10,560-f*230,12+f*20,'rgba(232,87,42,.55)'));}
  ctx.restore();
  lab(410,420,'砍伐時一次排放',{dx:0,dy:-60,st:'w',a:band(u,.1,.32)});
  lab(450,560,'再生長逐年吸回',{dx:0,dy:-110,st:'g',a:band(u,.36,.7)});
  wt(84,712,'林地碳庫恢復',18,SUB,600);box(84,730,560,20,'rgba(255,255,255,.12)');box(84,730,560*grow*cut,20,DRY);
  wt(656,748,trf('{p}%',{p:Math.round(grow*cut*100)}),20,DRY,800,'left',COND);
  const c=chartBox(800,160,740,640,{title:'比燃煤多排的累積 CO2（示意）',x0:0,x1:60,y0:-1,y1:1,xt:[0,10,20,30,40,50,60],pt:190,pl:40,pb:56,gx:6,gy:4,xl:'年'});
  alphaDo(seg(u,.2,.3),()=>{box(824,236,26,6,DRY);wt(860,244,'殘材取代燃煤',17,'#fff',600);box(824,272,26,6,WAR);wt(860,280,'整株伐木取代燃煤',17,'#fff',600);});
  ln([c.X(0),c.Y(0),c.X(60),c.Y(0)],'rgba(255,255,255,.6)',2);
  wt(c.X(25),c.Y(0)+24,'與燃煤持平',15,SUB,600,'left');
  const curve=(fn,col,a0,a1)=>{const f=seg(u,a0,a1);if(f<=0)return;const P=[];for(let t=0;t<=60*f;t+=.5)P.push(c.X(t),c.Y(clamp(fn(t),-1,1)));ln(P,col,4);};
  curve(debtRes,DRY,.3,.9);curve(debtWhole,WAR,.3,.9);
  alphaDo(seg(u,.55,.62),()=>{circ(c.X(9.6),c.Y(0),8,DRY);wt(c.X(9.6)+10,c.Y(0)-22,'約 10 年',20,DRY,800,'left');});
  alphaDo(seg(u,.85,.92),()=>{circ(c.X(45),c.Y(0),8,WAR);wt(c.X(45),c.Y(0)-28,'約 45 年',20,WAR,800,'center');});
  alphaDo(seg(u,.45,.55),()=>wt(c.X(14),c.Y(.47)-22,'碳債',20,WAR,800,'center'));
 }},

{t:'間接土地利用變化',en:'Indirect land-use change',dur:14,side:true,
 base:()=>{landSky(GY,{sun:{x:1100,y:110}});drawGround();},
 d:'能源作物的碳帳還有一筆看不見的排放。當原本種糧食的農地改種能源作物，糧食需求並沒有消失，市場會把生產移到別的地方，可能促使森林或草原被開墾成新農地，土壤與植被裡的碳隨之釋出，這就是間接土地利用變化（ILUC）。歐盟 2015/1513 指令估計的平均值為：穀物與澱粉類每百萬焦耳約 12 克二氧化碳當量、糖類約 13 克、油料作物約 55 克，相較運輸燃料的化石基準約 94 克，油料作物的減碳效果可能被吃掉一大半。',
 s:[[0,'原本種糧食的農地，改種能源作物'],[.28,'糧食需求不變，生產被擠到別的地方'],[.5,'另一個地區的森林被開墾成農地'],[.76,'土壤與植被的碳釋出，算進生質燃料的帳']],
 draw(u){
  const sw=seg(u,.2,.32);
  /* 左：農地 */
  for(let k=0;k<26;k++){const x=90+k*24,y=groundY(x),h=lerp(38,64,sw)+((k*7)%9);
   const col=sw<.5?'#d9b44a':'#5aa05a';ln([x,y,x,y-h],col,3);
   if(sw>.5){circ(x,y-h,5,'#f2d230');}else{ln([x,y-h,x+5,y-h-10],'#c9a43a',3);}}
  alphaDo(1-sw,()=>wt(400,GY-110,'糧食作物',20,'#13232e',800,'center'));
  alphaDo(sw,()=>wt(400,GY-130,'能源作物',20,'#13232e',800,'center'));
  /* 分界 */
  ctx.save();ctx.setLineDash([10,8]);ln([780,GY-170,780,GY+20],'rgba(19,35,46,.5)',2);ctx.setLineDash([]);ctx.restore();
  alphaDo(seg(u,.3,.4),()=>tag(780,GY-30,'另一個地區',{bg:'rgba(19,35,46,.75)',fg:'#fff',size:17,align:'center'}));
  /* 需求移轉箭頭 */
  alphaDo(band(u,.3,.62),()=>{const f=ease(seg(u,.3,.48));ctx.save();ctx.setLineDash([12,8]);
   ctx.strokeStyle=YEL;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(480,GY-180);ctx.quadraticCurveTo(800,GY-330,480+620*f,GY-180);ctx.stroke();ctx.setLineDash([]);ctx.restore();
   if(f>.95)arrow(1080,GY-200,1100,GY-180,YEL,5);
   tag(800,GY-232,'糧食需求不變',{bg:YEL,fg:'#13232e',size:19,align:'center'});});
  /* 右：森林 → 農地 */
  const clr=seg(u,.5,.74);
  for(let k=0;k<10;k++){const x=880+k*66,y=groundY(x),h=150+((k*41)%50);
   const ck=clamp(clr*10-k*.85);
   if(ck<1)alphaDo(1-ck,()=>tree(x,y,h));
   if(ck>0){stump(x,y);for(let j=0;j<2;j++){const xx=x-20+j*30;alphaDo(ck,()=>ln([xx,y,xx,y-30],'#d9b44a',3));}}
   puff(x,y-40,20+k,band(u,.52+k*.02,.88)*(ck>0?1:0),'rgba(232,87,42,1)',150);}
  lab(1000,GY-60,'開墾釋出土壤與植被碳',{dx:-40,dy:-200,st:'w',a:band(u,.56,.9)});
  /* ILUC 數值卡 */
  alphaDo(seg(u,.74,.82),()=>{card(60,642,1480,170,{bg:'rgba(7,27,39,.88)'});
   wt(84,680,'間接土地利用變化估計值（歐盟 2015/1513，g CO2e/MJ）',19,YEL,700);
   [['穀物與澱粉類',12,DRY],['糖類',13,DRY],['油料作物',55,WAR],['運輸燃料化石基準',94,'#8a949a']].forEach(([n,v,col],i)=>{
    const x=84+i*365,a=seg(u,.78+i*.04,.86+i*.04);
    wt(x,722,n,17,'#fff',700);box(x,736,300*v/94*a,30,col);
    alphaDo(a,()=>wt(x+300*v/94*a+8,762,String(v),22,'#fff',800,'left',COND));});});
 }},

{t:'怎麼算才可信：減碳門檻與條件',en:'Making the numbers credible: thresholds and conditions',dur:13,
 d:'政策上常用「減碳率」判斷生質能是否合格：以化石基準減去生質能的生命週期排放，再除以化石基準。歐盟 RED II 的發電化石基準為每百萬焦耳 183 克二氧化碳當量，2021 年起新設電廠須減碳 70%，2026 年起提高到 80%。示例中國內殘材顆粒約 110 克／度，換算約 31 克／MJ，減碳約 83%；長途海運顆粒約 160 克／度，減碳約 76%，未達 80%。台灣 2025 年電力排碳係數為每度 0.467 公斤，可作為比較參考。',
 s:[[0,'減碳率以化石基準為分母來計算'],[.3,'國內殘材顆粒減碳約 83%，達到 80% 門檻'],[.55,'長途海運顆粒約 76%，未達門檻'],[.8,'殘材優先、運距短、第三方驗證，帳才可信']],
 draw(u){
  diagBG();
  card(60,160,700,640,{bg:'rgba(7,27,39,.75)'});wt(84,200,'減碳率怎麼算',20,YEL,700);
  alphaDo(seg(u,.03,.12),()=>{card(84,226,652,108,{bg:'rgba(242,194,48,.1)',st:'rgba(242,194,48,.5)'});
   wt(410,268,'減碳率 =（化石基準 − 生質排放）',21,'#fff',800,'center');wt(410,310,'÷ 化石基準',21,'#fff',800,'center');});
  alphaDo(seg(u,.1,.18),()=>{wt(84,370,'化石基準（發電）：183 g CO2e/MJ',18,SUB,600);wt(84,398,'1 度電 = 3.6 MJ',18,SUB,600);});
  const G=(y,name,gk,gm,pct,s,col)=>{const a=seg(u,s,s+.14);
   alphaDo(seg(u,s,s+.04),()=>{wt(84,y,name,19,'#fff',700);wt(84,y+28,trf('{g} g/度 ≈ {m} g/MJ',{g:gk,m:gm}),17,SUB,500,'left',COND);});
   box(84,y+44,560,30,'rgba(255,255,255,.1)');box(84,y+44,560*pct/100*a,30,col);
   alphaDo(seg(u,s+.12,s+.16),()=>wt(654,y+68,trf('{p}%',{p:Math.round(pct*a)}),24,col,800,'left',COND));};
  G(450,'國內殘材顆粒（示例）',110,30.6,83,.24,DRY);
  G(590,'進口顆粒、長途海運（示例）',160,44.4,76,.48,'#ff9d7a');
  alphaDo(seg(u,.2,.26),()=>{[[70,WAR,'70%'],[80,YEL,'80%']].forEach(([p,col,t])=>{const x=84+560*p/100;ctx.save();ctx.setLineDash([6,5]);ln([x,486,x,680],col,2.5);ctx.setLineDash([]);ctx.restore();wt(x,708,t,18,col,800,'center',COND);});
   wt(84,756,'門檻：2021 年起 70%，2026 年起 80%（RED II）',17,SUB,600);});
  card(800,160,740,640,{bg:'rgba(7,27,39,.75)'});wt(824,200,'讓生質能真正減碳的條件',20,YEL,700);
  const C=[['殘材與廢棄物優先','不為了發電而砍樹'],['就近收集、縮短運距','運輸排放隨距離增加'],['汽電共生、提高效率','同樣燃料換更多有用能源'],['第三方驗證與追溯','例如 SBP、ISCC 等制度'],['公開系統邊界與假設','結果才能互相比較']];
  C.forEach(([n,s],i)=>{const y=234+i*100,a=seg(u,.6+i*.05,.68+i*.05);
   alphaDo(a,()=>{card(824,y,692,84,{bg:'rgba(125,255,196,.07)',st:'rgba(125,255,196,.35)'});circ(856,y+42,14,DRY);ln([849,y+42,855,y+49,865,y+35],'#13232e',3);
    wt(886,y+36,n,20,'#fff',800);wt(886,y+66,s,17,SUB,500);});});
  alphaDo(seg(u,.88,.95),()=>wt(824,775,'參考：台灣 2025 年電力排碳係數 0.467 kg CO2e/度',16,SUB,600));
 }}
]};
