// Đọc DWG/DXF bằng LibreDWG (WASM) và vẽ thành ảnh nền.
import { Dwg_File_Type, LibreDwg } from './libredwg-web.js';
const ACI=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215,0];
const VN={"t":{"¢":"Â","£":"Ê","¤":"Ô","µ":"à","¸":"á","©":"â","·":"ã","Ì":"è","Ð":"é","ª":"ê","×":"ì","Ý":"í","ß":"ò","ã":"ó","«":"ô","â":"õ","ï":"ù","ó":"ú","¡":"Ă","§":"Đ","¥":"Ơ","¦":"Ư","¨":"ă","®":"đ","Ü":"ĩ","ò":"ũ","¬":"ơ","­":"ư","¹":"ạ","¶":"ả","Ê":"ấ","Ç":"ầ","È":"ẩ","É":"ẫ","Ë":"ậ","¾":"ắ","»":"ằ","¼":"ẳ","½":"ẵ","Æ":"ặ","Ñ":"ẹ","Î":"ẻ","Ï":"ẽ","Õ":"ế","Ò":"ề","Ó":"ể","Ô":"ễ","Ö":"ệ","Ø":"ỉ","Þ":"ị","ä":"ọ","á":"ỏ","è":"ố","å":"ồ","æ":"ổ","ç":"ỗ","é":"ộ","í":"ớ","ê":"ờ","ë":"ở","ì":"ỡ","î":"ợ","ô":"ụ","ñ":"ủ","ø":"ứ","õ":"ừ","ö":"ử","÷":"ữ","ù":"ự","ú":"ỳ","þ":"ỵ","û":"ỷ","ü":"ỹ"},"v":{"AØ":"À","AÙ":"Á","AÂ":"Â","AÕ":"Ã","EØ":"È","EÙ":"É","EÂ":"Ê","OØ":"Ò","OÙ":"Ó","OÂ":"Ô","OÕ":"Õ","UØ":"Ù","UÙ":"Ú","YÙ":"Ý","aø":"à","aù":"á","aâ":"â","aõ":"ã","eø":"è","eù":"é","eâ":"ê","oø":"ò","où":"ó","oâ":"ô","oõ":"õ","uø":"ù","uù":"ú","yù":"ý","AÊ":"Ă","Ñ":"Đ","Ó":"Ĩ","UÕ":"Ũ","Ô":"Ơ","Ö":"Ư","aê":"ă","ñ":"đ","ó":"ĩ","uõ":"ũ","ô":"ơ","ö":"ư","AÏ":"Ạ","AÛ":"Ả","AÁ":"Ấ","AÀ":"Ầ","AÅ":"Ẩ","AÃ":"Ẫ","AÄ":"Ậ","AÉ":"Ắ","AÈ":"Ằ","AÚ":"Ẳ","AÜ":"Ẵ","AË":"Ặ","EÏ":"Ẹ","EÛ":"Ẻ","EÕ":"Ẽ","EÁ":"Ế","EÀ":"Ề","EÅ":"Ể","EÃ":"Ễ","EÄ":"Ệ","Æ":"Ỉ","Ò":"Ị","OÏ":"Ọ","OÛ":"Ỏ","OÁ":"Ố","OÀ":"Ồ","OÅ":"Ổ","OÃ":"Ỗ","OÄ":"Ộ","ÔÙ":"Ớ","ÔØ":"Ờ","ÔÛ":"Ở","ÔÕ":"Ỡ","ÔÏ":"Ợ","UÏ":"Ụ","UÛ":"Ủ","ÖÙ":"Ứ","ÖØ":"Ừ","ÖÛ":"Ử","ÖÕ":"Ữ","ÖÏ":"Ự","YØ":"Ỳ","Î":"Ỵ","Ë":"Ỷ","Ì":"Ỹ","aï":"ạ","aû":"ả","aá":"ấ","aà":"ầ","aå":"ẩ","aã":"ẫ","aä":"ậ","aé":"ắ","aè":"ằ","aú":"ẳ","aü":"ẵ","aë":"ặ","eï":"ẹ","eû":"ẻ","eõ":"ẽ","eá":"ế","eà":"ề","eå":"ể","eã":"ễ","eä":"ệ","æ":"ỉ","ò":"ị","oï":"ọ","oû":"ỏ","oá":"ố","oà":"ồ","oå":"ổ","oã":"ỗ","oä":"ộ","ôù":"ớ","ôø":"ờ","ôû":"ở","ôõ":"ỡ","ôï":"ợ","uï":"ụ","uû":"ủ","öù":"ứ","öø":"ừ","öû":"ử","öõ":"ữ","öï":"ự","yø":"ỳ","î":"ỵ","ë":"ỷ","ì":"ỹ"}};
let libP=null;
const getLib=()=>libP||(libP=LibreDwg.create());
const VNI_KEYS=Object.keys(VN.v).sort((a,b)=>b.length-a.length);
function decodeVN(s,enc){
 if(!s)return s;
 if(enc==='tcvn3'){let o='';for(const ch of s)o+=VN.t[ch]??ch;return o}
 if(enc==='vni'){let o='';for(let i=0;i<s.length;){let hit=false;for(const k of VNI_KEYS){if(s.startsWith(k,i)){o+=VN.v[k];i+=k.length;hit=true;break}}if(!hit){o+=s[i];i++}}return o}
 return s;
}
function fontEnc(font){
 const f=String(font||'').toLowerCase().replace(/^.*[\\/]/,'').replace(/\.(ttf|shx|otf)$/,'');
 if(/^\.?vn/.test(f)&&!/^vni/.test(f))return{enc:'tcvn3',up:/h$/.test(f)};
 if(/^vni/.test(f))return{enc:'vni',up:false};
 return null;
}
const MIR=[-1,0,0,1,0,0];
const mul=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];
const ap=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
const TR=(x,y)=>[1,0,0,1,x,y],RO=a=>[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0],SC=(x,y)=>[x,0,0,y,0,0];
const segN=sw=>Math.max(8,Math.min(160,Math.ceil(Math.abs(sw)/(2*Math.PI)*96)));
function arcPts(cx,cy,r,a0,sw,out){const n=segN(sw);for(let i=0;i<=n;i++){const a=a0+sw*i/n;out.push(cx+r*Math.cos(a),cy+r*Math.sin(a))}return out}
function bulgePts(vs,closed){
 const out=[];const n=vs.length;if(!n)return out;
 const lim=closed?n:n-1;out.push(vs[0].x,vs[0].y);
 for(let i=0;i<lim;i++){
  const a=vs[i],b=vs[(i+1)%n],bu=+a.bulge||0;
  if(Math.abs(bu)>1e-9){const th=4*Math.atan(bu),dx=b.x-a.x,dy=b.y-a.y,c=Math.hypot(dx,dy);
   if(c>0){const d=(c/2)/Math.tan(th/2),cx=(a.x+b.x)/2-dy/c*d,cy=(a.y+b.y)/2+dx/c*d,r=Math.hypot(a.x-cx,a.y-cy),a0=Math.atan2(a.y-cy,a.x-cx);
    const tmp=[];arcPts(cx,cy,r,a0,th,tmp);for(let j=2;j<tmp.length;j++)out.push(tmp[j]);continue}}
  out.push(b.x,b.y);
 }
 return out;
}
function nurbs(deg,cp,knots,n){
 const out=[];const m=cp.length;if(m<2)return out;
 if(!knots||knots.length!==m+deg+1){knots=[];for(let i=0;i<=m+deg;i++)knots.push(i<=deg?0:i>=m?m-deg:i-deg)}
 const lo=knots[deg],hi=knots[m];
 for(let i=0;i<=n;i++){
  let t=lo+(hi-lo)*i/n;if(i===n)t=hi-1e-9*(hi-lo||1);
  let s=deg;while(s<m-1&&t>=knots[s+1])s++;
  const d=[];for(let j=0;j<=deg;j++){const p=cp[s-deg+j]||cp[m-1],w=p.weight??p.w??1;d.push([p.x*w,p.y*w,w])}
  for(let r=1;r<=deg;r++)for(let j=deg;j>=r;j--){const k=s-deg+j,den=knots[k+deg-r+1]-knots[k],al=den?(t-knots[k])/den:0;for(let q=0;q<3;q++)d[j][q]=(1-al)*d[j-1][q]+al*d[j][q]}
  const w=d[deg][2]||1;out.push(d[deg][0]/w,d[deg][1]/w);
 }
 return out;
}
function catmull(ps){const out=[];for(let i=0;i<ps.length-1;i++){const p0=ps[i-1]||ps[i],p1=ps[i],p2=ps[i+1],p3=ps[i+2]||p2;for(let k=0;k<8;k++){const t=k/8,t2=t*t,t3=t2*t;out.push(.5*((2*p1.x)+(-p0.x+p2.x)*t+(2*p0.x-5*p1.x+4*p2.x-p3.x)*t2+(-p0.x+3*p1.x-3*p2.x+p3.x)*t3),.5*((2*p1.y)+(-p0.y+p2.y)*t+(2*p0.y-5*p1.y+4*p2.y-p3.y)*t2+(-p0.y+3*p1.y-3*p2.y+p3.y)*t3))}}const l=ps[ps.length-1];out.push(l.x,l.y);return out}
function splinePts(e){
 const cp=e.controlPoints||[];
 if(cp.length>=2)return nurbs(e.degree||3,cp,e.knots,Math.min(400,cp.length*12));
 const fp=e.fitPoints||e.fitDatum||[];if(fp.length>=2)return catmull(fp);
 return[];
}
function ellipsePts(cx,cy,mx,my,ratio,t0,t1){
 let sw=t1-t0;if(sw<=0)sw+=2*Math.PI;const n=segN(sw),out=[],nx=-my*ratio,ny=mx*ratio;
 for(let i=0;i<=n;i++){const t=t0+sw*i/n,c=Math.cos(t),s=Math.sin(t);out.push(cx+mx*c+nx*s,cy+my*c+ny*s)}return out;
}
function hatchRings(e){
 const rings=[];
 for(const bp of e.boundaryPaths||[]){
  if(bp.vertices){const r=bulgePts(bp.vertices,true);if(r.length>=6)rings.push(r);continue}
  const r=[];
  for(const ed of bp.edges||[]){
   const add=a=>{for(let i=0;i<a.length;i+=2){const n=r.length;if(n>=2&&Math.abs(r[n-2]-a[i])<1e-9&&Math.abs(r[n-1]-a[i+1])<1e-9)continue;r.push(a[i],a[i+1])}};
   if(ed.type===1)add([ed.start.x,ed.start.y,ed.end.x,ed.end.y]);
   else if(ed.type===2){let a0=ed.startAngle,a1=ed.endAngle;const ccw=ed.isCCW!==false;if(!ccw){a0=-a0;a1=-a1}let sw=a1-a0;if(ccw){if(sw<=0)sw+=2*Math.PI}else{if(sw>=0)sw-=2*Math.PI}add(arcPts(ed.center.x,ed.center.y,ed.radius,a0,sw,[]))}
   else if(ed.type===3){const mx=ed.end.x,my=ed.end.y,L=Math.hypot(mx,my)||1,ratio=ed.lengthOfMinorAxis>1?ed.lengthOfMinorAxis/L:ed.lengthOfMinorAxis;let a0=ed.startAngle,a1=ed.endAngle;const ccw=ed.isCCW!==false;if(!ccw){a0=-a0;a1=-a1}let sw=a1-a0;if(ccw){if(sw<=0)sw+=2*Math.PI}else{if(sw>=0)sw-=2*Math.PI}
    const n=segN(sw),nx=-my*ratio,ny=mx*ratio,pp=[];for(let i=0;i<=n;i++){const t=a0+sw*i/n;pp.push(ed.center.x+mx*Math.cos(t)+nx*Math.sin(t),ed.center.y+my*Math.cos(t)+ny*Math.sin(t))}add(pp)}
   else if(ed.type===4)add(splinePts(ed));
  }
  if(r.length>=6)rings.push(r);
 }
 return rings;
}
function stripMtext(s){
 return String(s||'').replace(/\\P/g,'\n').replace(/\\~/g,' ').replace(/\\S([^;]*);/g,(m,a)=>a.replace(/[#^]/,'/')).replace(/\\[ACcFfHhQqTtWwp][^;\\]*;/g,'').replace(/\\[LlOoKkNn]/g,'').replace(/[{}]/g,'').replace(/\\\\/g,'\\');
}
const sym=s=>String(s||'').replace(/%%[cC]/g,'Ø').replace(/%%[dD]/g,'°').replace(/%%[pP]/g,'±').replace(/%%[uUoOkK]/g,'').replace(/%%%/g,'%');

export async function readCad(file){
 const buf=new Uint8Array(await file.arrayBuffer());
 const lib=await getLib();
 const isDxf=/\.dxf$/i.test(file.name);
 const raw=lib.dwg_read_data(buf,isDxf?Dwg_File_Type.DXF:Dwg_File_Type.DWG);
 if(!raw)throw new Error('Không đọc được file '+(isDxf?'DXF':'DWG'));
 let db;try{db=lib.convert(raw)}finally{try{lib.dwg_free(raw)}catch(e){}}
 return build(db);
}
function build(db){
 const T=db.tables||{};
 const layers=new Map();
 for(const l of T.LAYER?.entries||[]){const ci=Math.abs(l.colorIndex??7);layers.set(l.name,{name:l.name,rgb:ci>=1&&ci<=255?ACI[ci]:(l.color??0),on:!(l.off||l.frozen||(l.colorIndex??0)<0),n:0})}
 const styles=new Map();for(const s of T.STYLE?.entries||[])styles.set(s.name,fontEnc(s.font||s.extendedFont||s.name)||fontEnc(s.name));
 const blocks=new Map();let msHandle=null;
 for(const b of T.BLOCK_RECORD?.entries||[]){blocks.set(b.name,b);if(/^\*model_space$/i.test(b.name))msHandle=b.handle}
 const prims=[],used=new Map();
 const lay=n=>{let l=layers.get(n);if(!l){l={name:n,rgb:0,on:true,n:0};layers.set(n,l)}return l};
 const colorOf=(e,L,inh)=>{
  const ci=e.colorIndex;
  if(ci==null||ci>256){if(e.color!=null&&e.color>=0)return e.color&0xffffff}
  if(ci===0)return inh??lay(L).rgb;
  if(ci>=1&&ci<=255)return ACI[ci];
  return lay(L).rgb;
 };
 let enc0=null;
 const txt=(e,m,L,c,s,x,y,h,rot,al)=>{
  if(!s)return;let st=styles.get(e.styleName)||null;
  const [X,Y]=ap(m,x,y),sc=Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2]))||1,r=(Math.abs(rot)>7?rot*Math.PI/180:rot)+Math.atan2(m[1],m[0]);
  const q={k:'t',l:L,c,s,x:X,y:Y,h:h*sc,r,al,enc:st?.enc||null,up:!!st?.up};prims.push(q);lay(L).n++;
  if(st?.enc)enc0=st.enc;return q;
 };
 const ent=(e,m,inhL,inhC,depth)=>{
  if(!e||e.isVisible===false)return;
  const L=(e.layer==='0'&&inhL)?inhL:(e.layer||'0');
  const c=colorOf(e,L,inhC);
  const mm=e.extrusionDirection&&e.extrusionDirection.z<0?mul(m,MIR):m;
  const S=(pts,closed)=>{if(pts.length<4)return;const p=new Array(pts.length);for(let i=0;i<pts.length;i+=2){const q=ap(mm,pts[i],pts[i+1]);p[i]=q[0];p[i+1]=q[1]}const q={k:'s',l:L,c,p,cl:!!closed};prims.push(q);lay(L).n++;return q};
  // giữ đỉnh + bulge (cung tròn) để lấy tim tuyến; chỉ khi phép biến đổi là đồng dạng
  const V=(q,vs)=>{if(!q)return;const a=mm[0],b=mm[1],c2=mm[2],d=mm[3],s2=a*a+b*b;if(!s2||Math.abs(c2*c2+d*d-s2)>1e-6*s2||Math.abs(a*c2+b*d)>1e-6*s2)return;
   const sg=a*d-b*c2<0?-1:1,v=[];for(const t of vs){const r=ap(mm,t.x,t.y);v.push(r[0],r[1],(+t.bulge||0)*sg)}q.v=v};
  const Fi=(rings,solid)=>{if(!rings.length)return;prims.push({k:'f',l:L,c,solid,rings:rings.map(r=>{const p=new Array(r.length);for(let i=0;i<r.length;i+=2){const q=ap(mm,r[i],r[i+1]);p[i]=q[0];p[i+1]=q[1]}return p})});lay(L).n++};
  try{
  switch(e.type){
   case 'LINE':V(S([e.startPoint.x,e.startPoint.y,e.endPoint.x,e.endPoint.y]),[e.startPoint,e.endPoint]);break;
   case 'LWPOLYLINE':{const cl=!!(e.flag&1),vs=e.vertices||[];V(S(bulgePts(vs,cl),cl),vs);break}
   case 'POLYLINE2D':case 'POLYLINE3D':{const vs=(e.vertices||[]).filter(v=>!(v.flag&16));const cl=!!(e.flag&1);V(S(bulgePts(vs,cl),cl),e.type==='POLYLINE2D'?vs:vs.map(v=>({x:v.x,y:v.y})));break}
   case 'CIRCLE':S(arcPts(e.center.x,e.center.y,e.radius,0,2*Math.PI,[]),true);break;
   case 'ARC':{let sw=e.endAngle-e.startAngle;if(sw<=0)sw+=2*Math.PI;const q=S(arcPts(e.center.x,e.center.y,e.radius,e.startAngle,sw,[]));
    if(sw<1.9*Math.PI){const C=e.center,R=e.radius,a1=e.startAngle+sw;V(q,[{x:C.x+R*Math.cos(e.startAngle),y:C.y+R*Math.sin(e.startAngle),bulge:Math.tan(sw/4)},{x:C.x+R*Math.cos(a1),y:C.y+R*Math.sin(a1)}])}break}
   case 'ELLIPSE':S(ellipsePts(e.center.x,e.center.y,e.majorAxisEndPoint.x,e.majorAxisEndPoint.y,e.axisRatio,e.startAngle??0,e.endAngle??2*Math.PI));break;
   case 'SPLINE':S(splinePts(e),!!(e.flag&1));break;
   case 'SOLID':case 'TRACE':{const a=e.corner1,b=e.corner2,c3=e.corner3,d=e.corner4||c3;Fi([[a.x,a.y,b.x,b.y,d.x,d.y,c3.x,c3.y]],1);break}
   case '3DFACE':{const a=e.corner1,b=e.corner2,c3=e.corner3,d=e.corner4||c3;S([a.x,a.y,b.x,b.y,c3.x,c3.y,d.x,d.y],true);break}
   case 'HATCH':Fi(hatchRings(e),e.solidFill===1?1:0);break;
   case 'MLINE':S((e.vertices||[]).flatMap(v=>[v.vertex.x,v.vertex.y]),!!(e.flags&2));break;
   case 'LEADER':S((e.vertices||[]).flatMap(v=>[v.x,v.y]));break;
   case 'TEXT':{const al=(e.halign||e.valign)&&e.endPoint&&(e.endPoint.x||e.endPoint.y)?e.endPoint:e.startPoint;txt(e,mm,L,c,sym(e.text),al.x,al.y,e.textHeight,e.rotation||0,{h:[0,1,2,1,1,1][e.halign||0]??0,v:e.halign===4?2:(e.valign||0)});break}
   case 'MTEXT':{const p=e.insertionPoint,raw=e.text||'';const rot=e.direction&&(e.direction.x||e.direction.y)?Math.atan2(e.direction.y,e.direction.x):(e.rotation||0);
    const a=(e.attachmentPoint||1)-1;const q=txt(e,mm,L,c,sym(stripMtext(raw)),p.x,p.y,e.textHeight,rot,{h:a%3,v:[3,2,1][Math.floor(a/3)],ml:1});
    if(q){if(/\\f\.?vni/i.test(raw)){q.enc='vni';enc0='vni'}else if(/\\f\.vn/i.test(raw)){q.enc='tcvn3';q.up=/\\f\.vn\w*h[|;]/i.test(raw);enc0='tcvn3'}}
    break}
   case 'INSERT':case 'DIMENSION':{
    const blk=blocks.get(e.name);
    if(blk&&depth<10){
     let M=mm;
     if(e.type==='INSERT'){
      const bp=blk.basePoint||{x:0,y:0},ip=e.insertionPoint,rot=Math.abs(e.rotation||0)>7?e.rotation*Math.PI/180:(e.rotation||0);
      const nc=Math.max(1,e.columnCount||1),nr=Math.max(1,e.rowCount||1);
      for(let ri=0;ri<nr;ri++)for(let cc=0;cc<nc;cc++){
       M=mul(mm,mul(TR(ip.x,ip.y),mul(RO(rot),mul(TR(cc*(e.columnSpacing||0),ri*(e.rowSpacing||0)),mul(SC(e.xScale||1,e.yScale||1),TR(-bp.x,-bp.y))))));
       for(const ch of blk.entities||[])ent(ch,M,L,c,depth+1);
      }
     }else for(const ch of blk.entities||[])ent(ch,M,L,c,depth+1);
    }
    for(const a of e.attribs||[]){if(a.isVisible===false||(a.flags&1))continue;const t=a.text||{};const al=(t.halign||t.valign)&&t.endPoint&&(t.endPoint.x||t.endPoint.y)?t.endPoint:t.startPoint;if(al)txt({styleName:t.styleName},m,a.layer==='0'?L:a.layer,colorOf(a,a.layer||L,c),sym(t.text),al.x,al.y,t.textHeight,t.rotation||0,{h:[0,1,2,1,1,1][t.halign||0]??0,v:t.halign===4?2:(t.valign||0)})}
    break}
  }
  }catch(err){}
 };
 const I=[1,0,0,1,0,0];
 for(const e of db.entities||[]){if(e.isInPaperSpace)continue;if(msHandle&&e.ownerBlockRecordSoftId&&e.ownerBlockRecordSoftId!==msHandle&&e.ownerBlockRecordSoftId!=='0')continue;ent(e,I,null,null,0)}
 // extents (robust): bỏ các đối tượng lạc xa phần chính
 const bbs=[];
 for(const q of prims){let x0=1e300,y0=1e300,x1=-1e300,y1=-1e300;if(q.k==='t'){x0=x1=q.x;y0=y1=q.y}else{for(const a of q.p?[q.p]:q.rings)for(let j=0;j<a.length;j+=2){const X=a[j],Y=a[j+1];if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}}if(isFinite(x0)&&isFinite(y0)&&isFinite(x1)&&isFinite(y1))bbs.push([x0,y0,x1,y1])}
 const full=boxOf(bbs),box=robust(bbs)||full;
 const lay2=[...layers.values()].filter(l=>l.n>0).sort((a,b)=>a.name.localeCompare(b.name));
 const ins=db.header?.INSUNITS;
 return{prims,layers:lay2,box,full,insunits:ins,enc:enc0,count:prims.length};
}
function boxOf(bbs){if(!bbs.length)return{x:0,y:0,w:1,h:1};let x0=1e300,y0=1e300,x1=-1e300,y1=-1e300;for(const b of bbs){if(b[0]<x0)x0=b[0];if(b[1]<y0)y0=b[1];if(b[2]>x1)x1=b[2];if(b[3]>y1)y1=b[3]}return{x:x0,y:y0,w:Math.max(x1-x0,1e-6),h:Math.max(y1-y0,1e-6)}}
function robust(bbs){
 if(bbs.length<5)return null;
 const cx=Float64Array.from(bbs,b=>(b[0]+b[2])/2).sort(),cy=Float64Array.from(bbs,b=>(b[1]+b[3])/2).sort(),n=cx.length,q=v=>Math.floor(v*(n-1));
 const lo=.05,hi=.95;let x0=cx[q(lo)],x1=cx[q(hi)],y0=cy[q(lo)],y1=cy[q(hi)];const w=Math.max(x1-x0,y1-y0,1e-6);
 x0-=w*.6;x1+=w*.6;y0-=w*.6;y1+=w*.6;
 const keep=bbs.filter(b=>b[0]>=x0&&b[2]<=x1&&b[1]>=y0&&b[3]<=y1);
 if(keep.length<n*.5)return null;
 const r=boxOf(keep),m=Math.max(r.w,r.h)*.02;return{x:r.x-m,y:r.y-m,w:r.w+2*m,h:r.h+2*m};
}
const hex=n=>'#'+(n&0xffffff).toString(16).padStart(6,'0');
function colorFor(rgb,mode,kind){
 if(mode==='mono')return kind==='f'?'#9e9e9e':'#000000';
 if(mode==='gray'){const r=rgb>>16&255,g=rgb>>8&255,b=rgb&255,l=Math.round(.3*r+.59*g+.11*b);const v=kind==='f'?Math.round(150+l*.35):Math.min(170,Math.round(60+l*.4));return `rgb(${v},${v},${v})`}
 const r=rgb>>16&255,g=rgb>>8&255,b=rgb&255;if(r>225&&g>225&&b>225)return '#000000';return hex(rgb);
}
// box: optional sub-box in drawing units; size: long side px
export function rasterize(model,o,canvas){
 const b=o.box||model.box,size=o.size||4000,k=size/Math.max(b.w,b.h),W=Math.max(1,Math.round(b.w*k)),H=Math.max(1,Math.round(b.h*k));
 const c=canvas||document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,W,H);
 const X=v=>(v-b.x)*k,Y=v=>(b.y+b.h-v)*k,hid=o.hidden||new Set(),mode=o.mode||'cad';
 x.lineJoin='round';x.lineCap='round';
 const vis=p=>!hid.has(p.l);
 if(o.fills!==false){
  for(const p of model.prims){if(p.k!=='f'||!vis(p))continue;x.beginPath();for(const r of p.rings){x.moveTo(X(r[0]),Y(r[1]));for(let i=2;i<r.length;i+=2)x.lineTo(X(r[i]),Y(r[i+1]));x.closePath()}
   x.globalAlpha=(p.solid?1:.35)*(o.fillA??1);x.fillStyle=colorFor(p.c,mode,'f');x.fill('evenodd')}
  x.globalAlpha=1;
 }
 const groups=new Map();
 for(const p of model.prims){if(p.k!=='s'||!vis(p))continue;const col=colorFor(p.c,mode,'s');let g=groups.get(col);if(!g)groups.set(col,g=[]);g.push(p)}
 x.lineWidth=o.lw||1;
 for(const [col,arr] of groups){x.strokeStyle=col;x.beginPath();let n=0;
  for(const p of arr){const a=p.p;x.moveTo(X(a[0]),Y(a[1]));for(let i=2;i<a.length;i+=2)x.lineTo(X(a[i]),Y(a[i+1]));if(p.cl)x.closePath();if(++n>4000){x.stroke();x.beginPath();n=0}}
  x.stroke()}
 if(o.text!==false){
  for(const p of model.prims){if(p.k!=='t'||!vis(p))continue;const fs=p.h*k/.716;if(fs<2.5)continue;
   let enc=o.enc==='auto'?p.enc:o.enc==='none'?null:o.enc;let s=decodeVN(p.s,enc);if(p.up&&enc)s=s.toUpperCase();
   const lines=s.split('\n');x.save();x.translate(X(p.x),Y(p.y));x.rotate(-p.r);x.font=`${fs.toFixed(1)}px Arial, Helvetica, sans-serif`;x.fillStyle=colorFor(p.c,mode,'t');
   x.textAlign=['left','center','right'][p.al.h]||'left';
   const lh=p.h*k*1.667,capH=p.h*k;
   let y0=0;const n=lines.length;
   if(p.al.ml){if(p.al.v===3)y0=capH;else if(p.al.v===2)y0=capH/2-(n-1)*lh/2;else y0=-(n-1)*lh}
   else{y0=p.al.v===3?capH:p.al.v===2?capH/2:0}
   lines.forEach((t,i)=>x.fillText(t,0,y0+i*lh));
   x.restore()}
 }
 return{canvas:c,k,W,H,box:b};
}
export const UNIT_M={1:.0254,2:.3048,4:.001,5:.01,6:1,7:1000};
