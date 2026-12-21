
const icons={"plus":"<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />","at-sign":"<circle cx=\"12\" cy=\"12\" r=\"4\" />\n  <path d=\"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8\" />","slash":"<path d=\"M22 2 2 22\" />","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" />\n  <path d=\"M3 5V19A9 3 0 0 0 21 19V5\" />\n  <path d=\"M3 12A9 3 0 0 0 21 12\" />","chevron-down":"<path d=\"m6 9 6 6 6-6\" />","mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\" />\n  <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" />\n  <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />","arrow-up":"<path d=\"m5 12 7-7 7 7\" />\n  <path d=\"M12 19V5\" />","square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />","chart-no-axes-combined":"<path d=\"M12 16v5\" />\n  <path d=\"M16 14v7\" />\n  <path d=\"M20 10v11\" />\n  <path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\" />\n  <path d=\"M4 18v3\" />\n  <path d=\"M8 14v7\" />","panels-top-left":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M9 21V9\" />","sliders-horizontal":"<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\" />\n  <line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\" />\n  <line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\" />\n  <line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\" />\n  <line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\" />\n  <line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\" />\n  <line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\" />\n  <line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\" />\n  <line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\" />","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />","square-pen":"<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\" />\n  <path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\" />","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\" />","folder":"<path d=\"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z\" />","file-spreadsheet":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" />\n  <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" />\n  <path d=\"M8 13h2\" />\n  <path d=\"M14 13h2\" />\n  <path d=\"M8 17h2\" />\n  <path d=\"M14 17h2\" />","bot":"<path d=\"M12 8V4H8\" />\n  <rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" />\n  <path d=\"M2 14h2\" />\n  <path d=\"M20 14h2\" />\n  <path d=\"M15 13v2\" />\n  <path d=\"M9 13v2\" />","chart-line":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" />\n  <path d=\"m19 9-5 5-4-4-3 3\" />","trending-up":"<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\" />\n  <polyline points=\"16 7 22 7 22 13\" />","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" />\n  <path d=\"M18 17V9\" />\n  <path d=\"M13 17V5\" />\n  <path d=\"M8 17v-3\" />","columns-2":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M12 3v18\" />","workflow":"<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M7 11v4a2 2 0 0 0 2 2h4\" />\n  <rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\" />","plug":"<path d=\"M12 22v-5\" />\n  <path d=\"M9 8V2\" />\n  <path d=\"M15 8V2\" />\n  <path d=\"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z\" />","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />\n  <polyline points=\"7 10 12 15 17 10\" />\n  <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />","x":"<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","file-up":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" />\n  <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" />\n  <path d=\"M12 12v6\" />\n  <path d=\"m15 15-3-3-3 3\" />","file-text":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" />\n  <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" />\n  <path d=\"M10 9H8\" />\n  <path d=\"M16 13H8\" />\n  <path d=\"M16 17H8\" />","arrow-right":"<path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />","corner-down-left":"<polyline points=\"9 10 4 15 9 20\" />\n  <path d=\"M20 4v7a4 4 0 0 1-4 4H4\" />","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m9 12 2 2 4-4\" />","cable":"<path d=\"M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1\" />\n  <path d=\"M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9\" />\n  <path d=\"M21 21v-2h-4\" />\n  <path d=\"M3 5h4V3\" />\n  <path d=\"M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3\" />","archive":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" />\n  <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" />\n  <path d=\"M10 12h4\" />","message-circle":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\" />","speak":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\" /><path d=\"M8 11v3m4-6v8m4-6v3\"/>","message-square-plus":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\" />\n  <path d=\"M12 7v6\" />\n  <path d=\"M9 10h6\" />","message-circle-plus":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\" />\n  <path d=\"M8 12h8\" />\n  <path d=\"M12 8v8\" />","messages-square":"<path d=\"M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z\" />\n  <path d=\"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1\" />","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />\n  <path d=\"M12 7v5l4 2\" />","chevrons-up-down":"<path d=\"m7 15 5 5 5-5\" />\n  <path d=\"m7 9 5-5 5 5\" />","chevron-up":"<path d=\"m18 15-6-6-6 6\" />","chart-pie":"<path d=\"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z\" />\n  <path d=\"M21.21 15.89A10 10 0 1 1 8 2.83\" />","calendar-days":"<path d=\"M8 2v4\" />\n  <path d=\"M16 2v4\" />\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" />\n  <path d=\"M3 10h18\" />\n  <path d=\"M8 14h.01\" />\n  <path d=\"M12 14h.01\" />\n  <path d=\"M16 14h.01\" />\n  <path d=\"M8 18h.01\" />\n  <path d=\"M12 18h.01\" />\n  <path d=\"M16 18h.01\" />","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" />\n  <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","chart-column-increasing":"<path d=\"M13 17V9\" />\n  <path d=\"M18 17V5\" />\n  <path d=\"M3 3v16a2 2 0 0 0 2 2h16\" />\n  <path d=\"M8 17v-3\" />","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" />\n  <path d=\"M20 3v4\" />\n  <path d=\"M22 5h-4\" />\n  <path d=\"M4 17v2\" />\n  <path d=\"M5 18H3\" />","zap":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />","blocks":"<rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" />\n  <path d=\"M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3\" />","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" />\n  <rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" />\n  <rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" />\n  <rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\" />\n  <path d=\"M20 21a8 8 0 0 0-16 0\" />","plug-zap":"<path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\" />\n  <path d=\"m2 22 3-3\" />\n  <path d=\"M7.5 13.5 10 11\" />\n  <path d=\"M10.5 16.5 13 14\" />\n  <path d=\"m18 3-4 4h6l-4 4\" />","network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" />\n  <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" />\n  <path d=\"M12 12V8\" />","book-open":"<path d=\"M12 7v14\" />\n  <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />","chart-column-big":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" />\n  <rect x=\"15\" y=\"5\" width=\"4\" height=\"12\" rx=\"1\" />\n  <rect x=\"7\" y=\"8\" width=\"4\" height=\"9\" rx=\"1\" />","search":"<circle cx=\"10.8\" cy=\"10.8\" r=\"7.5\"/><path d=\"m16.4 16.4 4.7 4.7\"/>"};
icons.trays='<rect x="3" y="10.5" width="18" height="10.75" rx="1.85"/><path d="M5 10.5V8.2a1.6 1.6 0 0 1 1.6-1.6h10.8A1.6 1.6 0 0 1 19 8.2v2.3M7 6.6V4.4A1.65 1.65 0 0 1 8.65 2.75h6.7A1.65 1.65 0 0 1 17 4.4v2.2"/>';
icons.directory='<circle cx="6.65" cy="6.65" r="3.85"/><circle cx="17.35" cy="6.65" r="3.85"/><circle cx="6.65" cy="17.35" r="3.85"/><circle cx="17.35" cy="17.35" r="3.85"/>';
icons.web='<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5C6.5 7 6.5 17 12 21.5M12 2.5C17.5 7 17.5 17 12 21.5"/>';
icons.press='<path d="M5 20.5h14A2.5 2.5 0 0 0 21.5 18V7.5h-4M7.5 20.5H5A2.5 2.5 0 0 1 2.5 18V4a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v14c0 1.4 1 2.5 2 2.5M6 7.5h8M6 12h8M6 16h4"/>';
icons.info='<circle cx="12" cy="12" r="9.5"/><path d="M10.8 11.2H12v5.3M12 7.4h.01" stroke-width="2.1"/>';
function icon(name,size=19,color='currentColor',stroke=1.8){return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="'+color+'" stroke-width="'+stroke+'" stroke-linecap="round" stroke-linejoin="round">'+(icons[name]||'')+'</svg>'}
const sc=2.4;
const petals=[
 {name:'Bleu',hex:'#0255F3',u:64.72,v:93.62,ang:0,R:88.1},
 {name:'Jaune',hex:'#FFC568',u:118.8,v:62.4,ang:120,R:64.6},
 {name:'Rose',hex:'#F45077',u:118.8,v:124.84,ang:-120,R:64.6}
];
const num=(n)=>Number(n.toFixed(4));
for(const [i,p] of petals.entries()){
 const t=p.ang*Math.PI/180, c=Math.cos(t),s=Math.sin(t);
 p.cx=num(sc*(p.u-100.5));p.cy=num(sc*(p.v-96.45));
 const raw=i===0?[['M',24.2,0],['C',24.2,-13.365,13.365,-24.2,0,-24.2],['C',-12.6,-24.2,-22.95,-14.53,-24.08,-2.14],['C',-27.42,33.08,-8.25,67.78,24.2,83.8],['Z']]:
 [['M',24.2,0],['C',24.2,-13.365,13.365,-24.2,0,-24.2],['C',-13.365,-24.2,-24.2,-13.365,-24.2,0],['C',-24.2,29.24,-3.39,53.56,24.2,59.1],['Z']];
 p.data=raw.map(([cmd,...ar])=>[cmd,...ar.map((_,j)=>{const a=ar[j-j%2],b=ar[j-j%2+1];return num(sc*(j%2 ? s*a+c*b : c*a-s*b))})]);
 p.path=(offset=0)=>p.data.map(([cmd,...ar])=>[cmd,...ar.map(u=>num(u+offset))].join(" ")).join(" ");
 p.dim=2*Math.ceil(sc*p.R);p.core=23.85/p.R;
}const bezier={orbit:[.32,.16,.68,.84],
 soft:[.42,0,.58,1], lift:[.2,.72,.24,1], glide:[.32,0,.2,1], spring:[.33,0,.15,1], snap:[.5,0,.16,1], down:[.54,0,.8,.42], up:[.22,.58,.42,1],linear:[0,0,1,1]
};function score(){
 const full=6,root={
  SCALE_X:[[0,1],[.28,.962],[.94,1.016,'lift'],[1.32,1],[1.82,1],[4.98,1],[5.16,.94],[5.54,1.058,'glide'],[5.93,1],[6,1]],
  SCALE_Y:[[0,1],[.28,.938],[.94,1.016,'lift'],[1.32,1],[1.82,1],[4.98,1],[5.16,.94],[5.54,1.058,'glide'],[5.93,1],[6,1]],
  ROTATION:[[0,0],[.28,3.8],[.99,-8.5,'glide'],[1.45,-4.5],[1.93,0,'glide'],[5.03,0],[5.32,-7],[5.63,2.4,'lift'],[6,0]],
  TRANSLATION_Y:[[0,0],[.28,8],[.85,-10,'glide'],[1.35,-3],[1.88,0],[5,0],[5.16,6],[5.58,-7,'glide'],[6,0]]
 };
 const parts=petals.map((q,i)=>{
  const {cx,cy,core}=q, rowX=(i-1)*113, rowY=0,X=rowX-cx,Y=rowY-cy,
   dx=[-24,12,16][i],dy=[2,-22,19][i],open=[.84,.77,.94][i],collapse=[1.29,1.385,1.32][i],returnT=[5.18,5.25,5.212][i],quick=[-.02,.055,-.05][i];
  const sx=[[0,1],[.28,1],[open,.971,'glide'],[1.22,.992],[collapse+.16,.908],[1.808+quick,.71,'glide']];
  const sy=[[0,1],[.28,1],[open,.971,'glide'],[1.22,.992],[collapse+.16,.933],[1.808+quick,.71,'glide']];
  const x=[[0,0],[.26,0],[open,dx,'glide'],[1.24,dx*.64],[collapse+.10,dx*.83],[1.82+quick,X+(i-1)*4,'glide'],[1.98+quick,X],[4.98,X],[5.15,X-(i-1)*6],[returnT+.22,dx*1.04,'glide'],[returnT+.495,0,'soft'],[6,0]];
  const y=[[0,0],[.26,0],[open,dy,'glide'],[1.24,dy*.64],[collapse+.145,dy*.85],[1.895+quick,Y,'glide']];
  const rot=[[0,0],[.28,0],[open,-13,'glide'],[1.24,-7],[collapse+.15,-15],[1.85+quick,0,'glide'],[5.12,0],[returnT+.135,-14],[returnT+.495,0,'soft'],[6,0]];
  for(let k=0;k<2;k++){
   const h= (k===0?39:31), start=1.955+i*.128+k*.672;
   y.push([start,Y],[start+.215,Y-h,'up'],[start+.443,Y+3,'down'],[start+.527,Y]);
   sx.push([start,.71],[start+.215,.681,'up'],[start+.443,.737,'down'],[start+.527,.71]);
   sy.push([start,.71],[start+.215,.769,'up'],[start+.443,.666,'down'],[start+.527,.71]);
  }
  y.push([4.99,Y],[5.15,Y],[returnT+.238,dy*.97,'glide'],[returnT+.495,0,'soft'],[6,0]);
  const voice=[[3.515,.71,.71,.71],[3.72,1.27,.91,.64],[3.92,.76,1.94,1.12],[4.13,1.04,1.20,1.61],[4.33,1.62,.79,.92],[4.51,.85,1.69,1.19],[4.73,.92,1.14,1.48],[4.97,.71,.71,.71]];
  for (let j=0;j<voice.length;j++) {
    const t=voice[j][0]+i*.019, amp=voice[j][i+1];
    sx.push([t, .71-.128*Math.min(1,Math.max(0,(amp-.71)/.75))]);sy.push([t,amp])
  }
  for(const s of [sx,sy]) s.push([5.15,.627],[returnT+.22,.86,'glide'],[returnT+.45,1,'glide'],[6,1]);
  const tilt=[14,-102,-42][i];
  const m=[[0,1],[collapse,1],[collapse+.374,core,'snap'],[returnT+.104,core],[returnT+.436,1,'spring'],[6,1]];
  const mx=[[0,1],[collapse-.047,1],[collapse+.137,21.95/q.R,'glide'],[collapse+.374,core],[returnT+.104,core],[returnT+.21,21.95/q.R],[returnT+.472,1],[6,1]];
  const mr=[[0,tilt],[6,tilt]];
  return {group:{TRANSLATION_X:x,TRANSLATION_Y:y,ROTATION:rot,SCALE_X:sx,SCALE_Y:sy},mask:{SCALE_X:mx,SCALE_Y:m,ROTATION:mr}}
 });
 return {full,root,parts}
}function ease(f,u){const [x1,y1,x2,y2]=bezier[f||'soft'];let a=0,b=1;function B(v,p,q){let w=1-v;return 3*p*w*w*v+3*q*v*v*w+v*v*v}for(let j=0;j<20;j++){const v=(a+b)/2;if(B(v,x1,x2)<u)a=v;else b=v}return B((a+b)/2,y1,y2)}
function valueAt(arr,t){
 if(t<=arr[0][0])return arr[0][1];for(let j=1;j<arr.length;j++){let [b,y,f]=arr[j]; if(t<=b){let [a,x]=arr[j-1];return x+(y-x)*ease(f,(t-a)/(b-a))}}return arr[arr.length-1][1];
}
function sample(obj,t){
 let v=Object.fromEntries(Object.entries(obj).map(([field,rows])=>[field,valueAt(rows,t)]));
 return [v.TRANSLATION_X??0,v.TRANSLATION_Y??0,v.ROTATION??0,v.SCALE_X??1,v.SCALE_Y??1];
}function states(){
 const listen={name:"Écoute",file:"Ecoute",full:2.8,parts:[],root:{ROTATION:[[0,0],[.65,4.2],[1.38,1.1],[2.12,-2],[2.8,0]],TRANSLATION_Y:[[0,0],[.7,-9],[1.44,6],[2.16,-5],[2.8,0]]}};
 const think={name:"Réflexion",file:"Reflexion",full:2.4,parts:[],root:{}};
 const talk={name:"Réponse",file:"Reponse",full:2.4,parts:[],root:{}};
 const pose=score();
 const voices=[[1.03,1.92,1.3],[1.41,.99,.73],[.84,1.25,1.71],[.63,1.83,.91],[1.06,1.32,.68],[1.62,.76,1.25],[.86,.99,1.64],[.66,.86,.88],[1.38,1.48,.65],[.82,1.08,1.32],[.68,.74,.9],[1.03,1.92,1.3]];
 for(let i=0;i<3;i++){
  const q=petals[i],f=sample(pose.root,.94),g=sample(pose.parts[i].group,.94),rad=-f[2]*Math.PI/180;
  const x=(q.cx+g[0])*f[3],y=(q.cy+g[1])*f[4];
  const cx=x*Math.cos(rad)-y*Math.sin(rad)+f[0],cy=x*Math.sin(rad)+y*Math.cos(rad)+f[1];
  const delay=i*.083;
  const dist=[[0,0],[.53+delay,.09],[1.25+delay,-.142],[2.02+delay,.066],[2.8,0]];
  const angle=[[0,0],[.53+delay,-4],[1.25+delay,10],[2.02+delay,-3.5],[2.8,0]];
  const scale=[[0,1],[.53+delay,1.02],[1.25+delay,.961],[2.02+delay,1.018],[2.8,1]];
  listen.parts.push({cx,cy,angle:g[2]+f[2],sx:g[3]*f[3],sy:g[4]*f[4],group:{TRANSLATION_X:dist.map(([t,v])=>[t,v*cx]),TRANSLATION_Y:dist.map(([t,v])=>[t,v*cy]),ROTATION:angle,SCALE_X:scale,SCALE_Y:scale}});
  const bounce=[[0,0]],sx=[[0,1]],sy=[[0,1]];
  for(let k=0;k<3;k++){
   let t=.04+i*.124+.787*k;
   bounce.push([t,0],[t+.204,-[38,30,38][k],'up'],[t+.414,3,'down'],[t+.512,0]);
   sx.push([t,1],[t+.204,.958,'up'],[t+.414,1.05,'down'],[t+.512,1]);
   sy.push([t,1],[t+.204,1.084,'up'],[t+.414,.922,'down'],[t+.512,1]);
  }
  bounce.push([2.4,0]);sx.push([2.4,1]);sy.push([2.4,1]);
  think.parts.push({cx:(i-1)*113,cy:0,sx:.71,sy:.71,group:{TRANSLATION_Y:bounce,SCALE_X:sx,SCALE_Y:sy}});
  const width=a=>.71-.128*Math.min(1,Math.max(0,(a-.71)/.75));
  const ax=voices.map((beat,j)=>[j*2.4/11,width(beat[i])/width(voices[0][i])]);
  const ay=voices.map((beat,j)=>[j*2.4/11,beat[i]/voices[0][i]]);
  talk.parts.push({cx:(i-1)*113,cy:0,sx:width(voices[0][i]),sy:voices[0][i],group:{SCALE_X:ax,SCALE_Y:ay}});
 }
 return [listen,think,talk];
}
function tiltData(p,q){
 const t=-p.angle*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
 return q.data.map(([cmd,...ar])=>[cmd,...ar.map((_,j)=>{const a=ar[j-j%2]*p.sx,b=ar[j-j%2+1]*p.sy;return num(j%2?s*a+c*b:c*a-s*b)})])
}
function actions(){
 const base=(n,f,d,root)=>({name:n,file:f,full:d,parts:[],root});
 const init=base("Arrivée","Arrivee",2,{ROTATION:[[0,34],[.94,-4.5,'glide'],[1.42,0],[2,0]],TRANSLATION_Y:[[0,30],[.83,-8,'glide'],[1.26,0],[2,0]]});
 const tap=base("Saisie","Saisie",2.4,{ROTATION:[[0,0],[.37,-3],[.99,1],[1.44,-3],[2.1,0],[2.4,0]]});
 const search=base("Recherche","Recherche",3.4,{ROTATION:[[0,0],[.85,-90,'orbit'],[1.7,-180,'orbit'],[2.55,-270,'orbit'],[3.4,-360,'orbit']]});
 for(let i=0;i<3;i++){
  const q=petals[i],start=i*.092,x=q.cx,y=q.cy;
  const scale=[[start,.04],[start+.59,1.043,'glide'],[start+.99,1],[2,1]];
  const fromCenter=v=>[[start,-.78*v],[start+.535,v*.185,'glide'],[start+1.01,0],[2,0]];
  init.parts.push({cx:x,cy:y,angle:0,sx:1,sy:1,group:{
   TRANSLATION_X:fromCenter(x),TRANSLATION_Y:fromCenter(y),SCALE_X:scale,SCALE_Y:scale,
   ROTATION:[[start,19],[start+.58,-6,'glide'],[start+1,0],[2,0]],OPACITY:[[start,0],[start+.18,1,'lift'],[2,1]]}});
  const dd=[[0,0]],rr=[[0,0]],ss=[[0,1]];
  for(let n=0;n<3;n++){
    const t=.025+.71*n+.15*i;
    dd.push([t,0],[t+.128,1,'lift'],[t+.304,.075],[t+.432,0]);
    rr.push([t,0],[t+.128,-9,'lift'],[t+.304,1.5],[t+.432,0]);
    ss.push([t,1],[t+.128,1.06,'lift'],[t+.304,.984],[t+.432,1]);
  }
  dd.push([2.4,0]);rr.push([2.4,0]);ss.push([2.4,1]);
  const fx=[-19,10,19][i],fy=[-10,-24,8][i];
  tap.parts.push({cx:x,cy:y,angle:0,sx:1,sy:1,group:{
    TRANSLATION_X:dd.map(([t,v,a])=>[t,v*fx,a]),TRANSLATION_Y:dd.map(([t,v,a])=>[t,v*fy,a]),ROTATION:rr,SCALE_X:ss,SCALE_Y:ss}});
  const theta=q.ang*Math.PI/180,rx=-110*Math.cos(theta),ry=-110*Math.sin(theta);
  const ring=[[0,0],[.43,.107],[.85,0],[1.28,.107],[1.7,0],[2.13,.107],[2.55,0],[2.98,.107],[3.4,0]];
  const to=v=>ring.map(([t,k])=>[t,k*v]);
  const amplitude=ring.map(([t,k])=>[t,1-.28*k]);
  search.parts.push({cx:rx,cy:ry,angle:6,sx:.98,sy:.98,short:i===0,group:{TRANSLATION_X:to(rx),TRANSLATION_Y:to(ry),ROTATION:ring.map(([t,k])=>[t,-97*k]),SCALE_X:amplitude,SCALE_Y:amplitude}});
 }
 return [init,tap,search]
}
function petalData(part,q){
 if(!part.short)return tiltData(part,q);
 return tiltData(part,{data:petals[1].data.map(([op,...ar])=>[op,...ar.map((_,j)=>{const a=ar[j-j%2],b=ar[j-j%2+1];return num(j%2?-Math.sin(2*Math.PI/3)*a-.5*b:-.5*a+Math.sin(2*Math.PI/3)*b)})])});
}
function repeatTracks(tracks,duration){
 return Object.fromEntries(Object.entries(tracks).map(([field,seq])=>[field,[...seq,...seq.slice(1).map(([t,v,e])=>[t+duration,v+(field==='ROTATION'&&seq[seq.length-1][1]===-360?-360:0),e])]]))
}
function statusTracks(i){
 let a=i*1.7,b=a+1.7;
 if(i===0)return {TRANSLATION_Y:[[0,0],[1.24,0],[1.7,-36,'glide'],[6.22,-36],[6.26,36,'linear'],[6.34,36],[6.8,0,'glide']],OPACITY:[[0,1],[1.24,1],[1.53,0],[6.37,0],[6.8,1]]};
 return {TRANSLATION_Y:[[0,36],[a-.46,36],[a,0,'glide'],[b-.46,0],[b,-36,'glide']],OPACITY:[[0,0],[a-.43,0],[a,1],[b-.46,1],[b-.17,0]]}
}
const $=q=>document.querySelector(q);
const notice=$('#notice'), entry=$('#query'), send=$('#send'),mic=$('#micro'),nav=[...document.querySelectorAll('nav button')],note=$('#note');
const [intro,typing,search]=actions(),[listen,think,talk]=states(),cycle=score();
const clips={intro,typing,search,listen:talk,think,talk:listen}, originals=petals.map(q=>q.data.flatMap(t=>t.slice(1))),shortBlue=petalData({angle:0,sx:1,sy:1,short:true},petals[0]).flatMap(t=>t.slice(1));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const now=()=>performance.now()/1000;
const ns='http://www.w3.org/2000/svg';
function svgNode(parent,type,props){const el=document.createElementNS(ns,type);for(const [k,v] of Object.entries(props))el.setAttribute(k,v);parent.append(el);return el}
const layers=petals.map((q,i)=>{
 const group=svgNode($('#trio'),'g',{}),clip=svgNode($('#defs'),'clipPath',{id:'window'+i,clipPathUnits:'userSpaceOnUse'});
 const circle=svgNode(clip,'circle',{r:num(sc*q.R),cx:0,cy:0});
 const path=svgNode(group,'path',{d:q.path(),fill:q.hex,'clip-path':'url(#window'+i+')'});
 return {group,circle,path};
});
function transform(el,[x,y,a,sx,sy]){
 el.setAttribute('transform','translate('+num(x)+' '+num(y)+') rotate('+num(-a)+') scale('+num(sx)+' '+num(sy)+')')
}
function draw(f){
 transform($('#trio'),f.root);
 f.parts.forEach((v,i)=>{
   const {group,circle,path}=layers[i];
   transform(group,v);
   group.setAttribute('opacity',num(v[5]));
   circle.setAttribute('r',num(v[6]*sc*petals[i].R));
   if(!i){const a=originals[0].map((p,j)=>num(p+(shortBlue[j]-p)*v[7]));
    path.setAttribute('d','M'+a.slice(0,2).join(' ')+' C'+a.slice(2).join(' ')+' Z')}
 });
}
const starters=$('#starters'),welcomeText=notice.textContent;
let mode='intro',started=now(),previous=null,active=null,text=welcomeText,turn=0,lastKeys=[-10,-10,-10],timer=0,liveTyping=false,run=false,phase='intro';
const productName='Mon acolyte';
function say(message){
 if(text===message)return;
 text=message;
 const line=document.createElement('span');
 line.textContent=message;
 notice.replaceChildren(line)
}
function switchState(name,label='',instant=false){
 gestures.syncIdentity();
 if(name===mode&&name==='search'){if(label)say(label);return}
 previous=instant?null:active;mode=name;started=now();
 document.body.classList.toggle('working',!!label);
 if(instant){
  text=label||(starters.hidden?'Que souhaitez-vous explorer ?':welcomeText);const line=document.createElement('span');line.textContent=text;notice.replaceChildren(line)
 }else say(label||(starters.hidden?'Que souhaitez-vous explorer ?':welcomeText));
}
function press(){
 if(run)return;
 const already=liveTyping;clearTimeout(timer);liveTyping=true;lastKeys[turn++%3]=now();
 if(!already)switchState('typing',hasResult()?periodTitle():'');
 timer=setTimeout(()=>{liveTyping=false;switchState('idle',hasResult()?periodTitle():'')},540)
}
function pose(t){
 const personal=gestures.agentPose();if(personal)return personal;
 let name=mode,s=clips[name];
 if(name==='idle'||(name==='intro'&&t>=intro.full))s=null;
 const quiet=reduced.matches;
 let u=s?(t%s.full):0;
 if(quiet)u=name==='intro'?1.9:0;
 const root=s?sample(s.root,u):[0,quiet?0:-2.8*(1-Math.cos(t*Math.PI*.72)),0,1,1];
 if(liveTyping)root[2]=0;
 const parts=petals.map((q,i)=>{
  if(!s)return [q.cx,q.cy,0,1,1,1,1,0];
  const p=s.parts[i];
  const at=liveTyping?Math.min(.44,Math.max(0,now()-lastKeys[i]))+.025+i*.15:u;
  const [x,y,a,sx,sy]=sample(p.group,quiet?u:at);
  const alpha=p.group.OPACITY?valueAt(p.group.OPACITY,u):1;
  return [p.cx+x,p.cy+y,(p.angle||0)+a,p.sx*sx,p.sy*sy,alpha,(name==='think'||name==='listen')?q.core:1,p.short?1:0]
 });
 return {root,parts}
}
function frame(){
 if(!notice.isConnected)return;
 const dt=now()-started;
 if(mode==='intro'&&dt>=intro.full){switchState('idle');return requestAnimationFrame(frame)}
 const target=pose(dt);
 const d=liveTyping ? .105 : .38;
 if(previous&&dt<d&&!reduced.matches){
  const k=ease(liveTyping?'lift':'glide',dt/d);
  function blend(a,b){return b.map((v,j)=>a[j]+(j===2?((v-a[j]+900)%360)-180:v-a[j])*k)}
  active={root:blend(previous.root,target.root),parts:target.parts.map((a,i)=>blend(previous.parts[i],a))}
 }else{active=target;previous=null}
 draw(active);requestAnimationFrame(frame);
}


const sources=[
 {id:'sales',title:'Ventes',icon:'chart-line',tool:'ventes_mensuelles',doc:'Ventes par segment'},
 {id:'budget',title:'Budget',icon:'file-spreadsheet',tool:'budget_mensuel',doc:'CSV · objectifs et dépenses'},
 {id:'marche',title:'Pigment',icon:'trending-up',tool:'marche_pigment',doc:'Publications citées'}
];
// Une connexion est propre à l’essai. Les services prévus ne sont jamais proposés comme sources.
const dossiers=[
 {id:'transport',label:'Analyse de marge',desc:'Budget et réalisé',missing:true,sources:['sales','budget'],icon:'archive',periods:[{id:'',label:'…'}]},
 {id:'commercial',label:'Ventes et prévisions',desc:'Ventes et objectifs',missing:true,sources:['sales','budget'],icon:'chart-line',periods:[{id:'',label:'…'}],years:[]},
 {id:'market',label:'Pigment',desc:'Données publiques : site, presse, recrutements, registre, comptes des concurrents',sources:['marche'],icon:'book-open',periods:[{id:'publications',label:'Publications'}]}
];
// Dossiers et périodes lus dans les sources par Nexus (outil MCP « periodes »).
const periodIdx={};
function currentPeriod(d=dossiers[project]){return d.periods[periodIdx[d.id]||0]||d.periods[0]}
function latestYear(){const y=dossiers[1].years;return y&&y.length?y[y.length-1]:new Date().getFullYear()}
const Y=()=>latestYear(),F=()=>latestYear()+1;
const withYears=t=>t.replace(/\{Y\}/g,Y()).replace(/\{F\}/g,F());
function applyCatalogue(list){
 if(!Array.isArray(list))return;
 for(const d of dossiers){
  const s=list.find(x=>x.id===d.id);d.missing=!s;
  if(!s)continue;
  Object.assign(d,{label:s.label,desc:s.desc,periods:s.periods.length?s.periods:d.periods,years:s.years||d.years});
  if((periodIdx[d.id]||0)>=d.periods.length)periodIdx[d.id]=0
 }
 if(dossiers[project].missing){const j=dossiers.findIndex(d=>!d.missing);if(j>=0)project=j}
 updateCount()
}
function selectPeriod(j){
 closeMenu();const d=dossiers[project];if((periodIdx[d.id]||0)===j)return;
 periodIdx[d.id]=j;updateCount();
 hint.textContent='Période choisie · '+currentPeriod().label+'.';
 if(d.id==='transport'&&(current?.context?.kind==='transport'||current?.welcome)){
  current.report={...current.report,scope:d.label+' · '+currentPeriod().label};current.request=null;retryResult()
 }
}
const panel=$('#connections'),connectButton=$('#connect-button');
const agents=[
 {tag:'Data',label:'Data',palette:['#155CEC','#60D8EF','#299DFF'],mission:'Vérifie les sources, la période et la devise.',limit:'Lecture seule'},
 {tag:'Finance',label:'Finance',palette:['#00876E','#8DDC78','#0AC4A0'],mission:'Explique les écarts à partir des chiffres vérifiés.',limit:'Aucune écriture'},
 {tag:'Planning',label:'Planning',palette:['#663BE4','#D39AFB','#9570FF'],mission:'Teste une hypothèse et mesure son impact.',limit:'Simulation uniquement'}
];
const available=new Set(),outages=new Set();
let revision=-1,checking=false,lastFailure='',trialTimer,actuals='SQLite',resources={};
const extraSources=[['salesforce','Salesforce','Clients publiés par Pigment'],['slack','Slack','Annonces de la newsroom'],['drive','Google Drive','Fiche publique de Pigment'],['notion','Notion','Bibliothèque publique de Pigment']];
const readouts=new Map();
// Sources publiques du dossier Pigment, toutes lues par le serveur MCP « marché » en lecture seule.
const publicSources=[['file-text','PostgreSQL','Site, nouveautés produit et presse'],['user-round','Lever','Offres d’emploi publiées par Pigment'],
 ['archive','Registre des entreprises','Fiche officielle de Pigment SAS'],['chart-column','SEC EDGAR','Comptes de Workday, Anaplan et Oracle']];
function publicRows(){
 if(dossiers[project]?.id!=='market')return '';
 const etat=outages.has('marche')?'Indisponible':available.has('marche')?'Connecté':'À vérifier';
 return publicSources.map(([ic,label,desc])=>'<div class="extra-row">'+icon(ic,21)+'<b>'+label+'</b><span>'+esc(desc)+'</span><small>'+etat+'</small></div>').join('')
}
const brandImage=key=>'<img alt="" width="21" height="21" src="/accueil/connexions/'+key+'.svg">';
function extraRows(){
 return extraSources.map(([key,label,desc])=>{
  const status=!resources[key]?'Non configuré':readouts.get(key)?.status||'Configuré';
  return '<div class="extra-row">'+brandImage(key)+'<b>'+label+'</b><span>'+esc(desc)+'</span>'+
   '<small data-state="'+key+'">'+status+'</small></div>'
 }).join('')
}
// Une clé configurée ne suffit pas à confirmer un accès. Aucun titre privé dans l’historique.
async function checkResource(key){
 const last=readouts.get(key);
 if(!resources[key]||last&&(last.pending||Date.now()-last.time<60000))return;
 const show=status=>{
  readouts.set(key,{status,time:Date.now(),pending:status==='Lecture…'});
  const line=panel.querySelector('[data-state="'+key+'"]');
  if(line)line.textContent=status
 };
 show('Lecture…');
 try{
  const info=await workspace('resource',{service:key});
  show(info.title?'Connecté':'À vérifier')
 }catch{show('Indisponible')}
 renderCloudLogos()
}
const channel=typeof BroadcastChannel==='function'?new BroadcastChannel('nexus-trial'):null;
const readLabel={lire_realise:'Ventes et dépenses',lire_budget:'Budget',budget_mensuel:'Budget mensuel',ventes_mensuelles:'Ventes mensuelles',marche_pigment:'Pigment',chercher_pigment:'Pages publiques',sections_pigment:'Pages publiques',offres_emploi:'Offres d’emploi',registre_pigment:'Registre des entreprises',comptes_concurrents:'Comptes SEC'};
function clearSession(){
 if(!notice.isConnected)return;
 gestures.invalidate();
 if(spoken)finishVoice();
 clearTimeout(timer);clearTimeout(trialTimer);pendingRequest?.abort();stopRate();readouts.clear();channel?.close();
 memory=[];current=null;workspaces.clear();files=[];logs=[];
 document.body.replaceChildren();location.replace('/')
}
function scopeSources(){return dossiers[project].sources}
function sourceTitle(id){return id==='sales'?'Ventes et dépenses':id==='budget'?'Budget':'Pigment'}
function sourceCopy(id){
 if(id==='marche')return 'SQLite · publications référencées';
 if(id==='sales')return actuals+(project===0?' · réalisé et transport':' · ventes par segment');
 return project===0?'CSV · objectifs par poste':'CSV · objectifs et dépenses'
}
function rememberCalls(calls=[]){
 for(const call of calls){
  if(call.ok)available.add(call.source);
  else if(call.source!=='marche'||call.tool==='marche_pigment')available.delete(call.source);
  logs.unshift({...call,project})
 }
 logs.length=Math.min(20,logs.length);
 updateCount()
}
async function readStream(response,onRead){
 const reader=response.body.pipeThrough(new TextDecoderStream()).getReader();
 let pending='';
 try{
  while(true){
   const {done,value}=await reader.read();
   if(done)break;
   const lines=(pending+value).split('\n');pending=lines.pop();
   for(const line of lines){
    if(!line)continue;
    const event=JSON.parse(line);
    if(event.type==='answer')return event;
    if(event.type==='reading'||event.type==='read')onRead({...event.call,pending:event.type==='reading'})
   }
  }
 }finally{reader.releaseLock()}
 throw Error('La lecture des sources a été interrompue.')
}
async function workspace(action,payload,signal,onRead){
 const file=payload instanceof FormData;
 let res;
 try{
  res=await fetch('/pigment/workspace/'+action,{
   method:'POST',credentials:'same-origin',signal,
   headers:file?{}:{'Content-Type':'application/json',Accept:onRead?'application/x-ndjson':'application/json'},
   body:file?payload:JSON.stringify(payload)
  })
 }catch(e){
  if(signal?.aborted)throw e;
  window.dispatchEvent(new Event('pigment:network-error'));
  throw Error('Connexion à Mon acolyte interrompue.')
 }
 let status=res.status,data;
 if(onRead&&res.headers.get('Content-Type')?.startsWith('application/x-ndjson')){
  try{({status,data}=await readStream(res,onRead))}
  catch(e){if(!signal?.aborted)window.dispatchEvent(new Event('pigment:network-error'));throw e}
 }else data=await res.json().catch(()=>null);
 if(status===401){clearSession();throw Error('Essai terminé.')}
 if(status>=400||!data){
  const fallback=status===413?'Le fichier est trop volumineux. Essayez un fichier plus léger.':'Mon acolyte est momentanément indisponible.';
  const err=Error(typeof data?.detail==='string'?serviceMessage(data.detail):fallback);
  err.missing=data?.missing||[];err.calls=data?.calls||[];err.status=status;
  throw err
 }
 return data
}
function updateCount(){
 starters.hidden=dossiers[project].id!=='market';
 const scope=scopeSources(),live=scope.filter(id=>!outages.has(id)&&available.has(id)).length;
 const incident=scope.some(id=>outages.has(id));
 $('#project-name').textContent=dossiers[project].label;
 $('.project').setAttribute('aria-label','Dossier · '+dossiers[project].label);
 const per=$('#scope-period'),d=dossiers[project];per.textContent=currentPeriod().label;
 per.disabled=d.periods.length<2;per.setAttribute('aria-label','Période · '+currentPeriod().label);
 const count=$('#count');count.hidden=!incident;count.textContent=live+'/'+scope.length;
 connectButton.classList.toggle('issue',incident);
 renderCloudLogos();
 if(!panel.hidden)renderConnections()
}
function renderCloudLogos(){
 if(!connectButton.isConnected)return;
 const cloudNames={salesforce:'Salesforce',drive:'Google Drive',slack:'Slack',notion:'Notion',postgres:'PostgreSQL'};
 const keys=Object.keys(cloudNames).filter(k=>k==='postgres'?actuals==='PostgreSQL'&&!outages.has('sales')&&scopeSources().includes('sales'):resources[k]&&readouts.get(k)?.status!=='Indisponible');
 $('#cloud-logos').innerHTML=keys.map(k=>'<span class="cloud-logo">'+brandImage(k)+'</span>').join('');
 const base=keys.length?'Services configurés · '+keys.map(k=>cloudNames[k]).join(', '):'Aucun service cloud configuré';
 connectButton.title=(connectButton.classList.contains('issue')?'Panne simulée · ':'')+base
}
function renderConnections(){
 const box=panel.querySelector('.connections-body');
 const expanded=box.querySelector('.connection-tests')?.open;
 const focus=document.activeElement?.dataset?.toggleSource;
 const rows=scopeSources().map(id=>{
  const off=outages.has(id);
  const mark=id==='sales'&&actuals==='PostgreSQL'?brandImage('postgres'):icon(id==='sales'?'database':id==='budget'?'file-spreadsheet':'book-open',21);
  const label=id==='sales'?actuals:id==='budget'?'CSV':'SQLite';
  return '<div class="extra-row">'+mark+'<b>'+label+'</b><span>'+esc(sourceTitle(id)+(off?' · panne simulée':''))+'</span>'+
   '<small>'+(off?'Indisponible':available.has(id)?'Connecté':'À vérifier')+'</small></div>'
 }).join('');
 const calls=logs.filter(l=>l.project===project).slice(0,6).map(c=>
  '<div class="call-item"><span>'+esc(readLabel[c.tool]||c.tool)+'</span><span>'+(!c.ok?'Indisponible':c.rows+' lignes')+'</span><span>'+
  (!c.ok?'—':Number(c.ms).toLocaleString('fr-FR',{maximumFractionDigits:1})+' ms')+'</span></div>').join('');
 const actions=scopeSources().map(id=>'<div class="trial-action"><span>'+sourceTitle(id)+'</span>'+
  '<button type="button" class="sm" data-toggle-source="'+id+'" '+(checking?'disabled':'')+' aria-label="'+
  (outages.has(id)?'Rétablir':'Simuler une panne')+' · '+sourceTitle(id)+'">'+(outages.has(id)?'Rétablir':'Simuler une panne')+'</button></div>').join('');
 box.innerHTML=(lastFailure?'<p role="alert" class="conn-warning">'+esc(lastFailure)+'</p>':'')+
  '<div class="roadmap services"><div class="conn-group">Sources du dossier</div>'+rows+publicRows()+
  '<div class="conn-group">Services complémentaires</div>'+extraRows()+'</div>';
 if(focus)box.querySelector('[data-toggle-source="'+focus+'"]')?.focus({preventScroll:true})
}
function openConnections(){
 if(spoken)finishVoice();
 if(run)cancelWork();closeMenu();hideThreads();
 panel.hidden=false;connectButton.setAttribute('aria-expanded','true');
 renderConnections();panel.querySelector('.panel-close').focus({preventScroll:true});
 if(scopeSources().some(id=>!available.has(id)))verifySources();
 for(const [key] of extraSources)checkResource(key)
}
function closeConnections(restoreFocus=false){
 panel.hidden=true;connectButton.setAttribute('aria-expanded','false');
 if(restoreFocus)connectButton.focus({preventScroll:true})
}
function itemMissing(item){
 return (item?.ids||[]).filter(id=>outages.has(id))
}
function removeUnavailable(){
 for(const space of workspaces.values()){
  for(const thread of space.threads.values())maskTurns(thread.memory)
 }
 maskTurns(memory);
 function maskTurns(turns){
  for(const item of turns){
   if(!itemMissing(item).length)continue;
   item.unavailable=true;item.answerLabel='';item.exportRows=null;
   item.snapshot?.querySelector('.past-result')?.replaceChildren('Résultats retirés après la coupure de la source.');
  }
 }
}
async function applyAvailability(data,refresh=true){
 if(data.revision<=revision)return;
 const before=revision;
 gestures.invalidate();revision=data.revision;
 outages.clear();
 for(const id of data.paused){outages.add(id);available.delete(id)}
 selected.clear();for(const id of scopeSources())if(!outages.has(id))selected.add(id);
 if(before>=0){
  if(run)cancelWork();stopRate();
  removeUnavailable();
 }
 updateCount();
 if(!refresh||!current||before<0)return;
 if(current.unavailable){
  if(itemMissing(current).length){display();alignTurn(false)}
  else await retryResult()
 }else if(project===0&&current.context.kind==='transport'){await retryResult()}
}
async function checkTrial(){
 const state=await workspace('status',{});
 applyCatalogue(state.dossiers);
 actuals=state.actuals==='PostgreSQL'?'PostgreSQL':'SQLite';
 resources=state.resources||{};
 renderCloudLogos();
 clearTimeout(trialTimer);
 trialTimer=setTimeout(clearSession,Math.max(1,state.expires-Date.now()));
 await applyAvailability(state)
}
connectButton.addEventListener('click',()=>panel.hidden?openConnections():closeConnections(true));
panel.querySelector('.panel-close').addEventListener('click',()=>closeConnections(true));
panel.addEventListener('click',async e=>{
 const toggle=e.target.closest('[data-toggle-source]');
 if(!toggle||checking)return;
 const source=toggle.dataset.toggleSource;
 checking=true;lastFailure='';renderConnections();
 try{
  const data=await workspace('availability',{source,paused:!outages.has(source)});
  channel?.postMessage('availability');
  await applyAvailability(data);
  if(!outages.has(source)&&!available.has(source)&&!current?.unavailable)await verifySources();
 }catch(err){lastFailure=err.message}
 finally{checking=false;renderConnections();panel.querySelector('[data-toggle-source="'+source+'"]')?.focus({preventScroll:true})}
});
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!e.target.closest('#connections,#connect-button'))closeConnections()});
document.addEventListener('keydown',e=>{
 if(panel.hidden)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeConnections(true)}
 if(e.key==='Tab'){
  const nodes=[...panel.querySelectorAll('button:not(:disabled),summary')].filter(n=>n.getClientRects().length);
  if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus()}
  else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus()}
 }
},true);
channel?.addEventListener('message',()=>checkTrial().catch(()=>{}));
window.addEventListener('pigment:reconnected',()=>checkTrial().catch(()=>{}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkTrial().catch(()=>{})});
$('.signout').addEventListener('submit',async e=>{
 e.preventDefault();
 try{
  const data=new FormData();data.set('action','logout');
  const res=await fetch('/pigment',{method:'POST',body:data,credentials:'same-origin',headers:{accept:'application/json'}});
  if(!res.ok)throw Error();
  channel?.postMessage('logout');clearSession()
 }catch{hint.textContent='Impossible de terminer l’essai. Réessayez.'}
});


const commands=[
 ['analyse','Analyser mes performances','performance','Analyse mes performances commerciales.'],
 ['clients','Prévoir les revenus par client','trending-up','Prévois les revenus de Pigment par client en {F}.'],
 ['forecast','Prévoir mes revenus','trending-up','Prévois mes revenus pour {F}.'],
 ['simulate','Simuler un scénario','sliders-horizontal','Et si nous recrutions 15 personnes supplémentaires en janvier ?'],
 ['dashboard','Créer un tableau de bord','tiles','Créez un tableau de bord des performances commerciales de {Y}.'],
 ['compare','Comparer les sources','comparison','Comparez les ventes aux objectifs du budget.'],
 ['marge','Expliquer l’écart de marge','performance','Pourquoi la marge réalisée est-elle inférieure au budget ?'],
 ['transport','Réduire les frais de transport','sliders-horizontal','Et si on baissait les frais de transport de 15 % ?'],
 ['detail','Comparer les postes du budget','comparison','Montre un tableau des écarts de marge par poste.'],
 ['slack','Prévisualiser la synthèse Slack','bolt',''],
 ['marche','Explorer les clients de Pigment','book-open','Qui sont les clients de Pigment ?'],
 ['concurrence','Comparer les concurrents','comparison','Qui sont les concurrents de Pigment ?'],

 ['agent','Sélectionner un agent','pigment',''],['connect','Gérer les connexions MCP','database',''],['export','Exporter en CSV','download','']
];
const selected=new Set(dossiers[2].sources);
const compose=$('#compose'),hint=$('#hint'),result=$('#result'),popup=$('#menu'),trail=$('#trail'),chooser=$('#files');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const hasResult=()=>result.childElementCount>0;
let files=[],menu='',idx=0,items=[],prefix='',spoken=null;
let job=0,planState={head:0,salary:50000,charges:35,cut:0,pess:false,month:1,marketing:0},current=null,logs=[],memory=[],period=12;
const projectList=dossiers.map(d=>d.label);
let project=2;const workspaces=new Map(),historyButton=$('#history'),threadPanel=$('#threads');
function book(){
 if(!workspaces.has(project))workspaces.set(project,{active:1,next:2,threads:new Map()});
 return workspaces.get(project)
}
function projectHint(){
 if(project===0)return 'Essayez « Et avec 15 % de baisse ? »';
 if(hasResult())return 'Posez une question de suivi…';
 return project===1?'Analysez les ventes ou tapez / pour plus':'Interrogez les publications sur Pigment…'
}
function shelve(){
 const {active,threads}=book();
 const saved=threads.get(active);threads.delete(active);
 const draft=entry.value;
 if(!current&&!draft.trim()&&!files.length)return;
 const title=(saved?.current&&saved.title)||memory[0]?.q||draft.trim()||files[0]?.name||'Conversation '+active;
 threads.set(active,{memory,current,period,planState,files,selected:[...selected],draft,title,quote:gestures.quote})
}
const mobileLayout=matchMedia('(max-width:700px), (max-width:950px) and (max-height:520px)');
const historyDrawer=$('#history-drawer'),mobileHistory=$('#mobile-history');
const historyMedia=matchMedia('(min-width: 1130px) and (min-height: 490px)');
const recentNav=$('#recents'),recentList=$('#recent-list'),recentView=$('.recent-viewport'),searchBar=$('#find-row'),searchToggle=$('.find-toggle'),findThread=$('#find-thread');
let recentThreads=[];

function hideThreads(){
 threadPanel.hidden=true;historyButton.setAttribute('aria-expanded','false');
 if(historyDrawer.open){gestures.hidePeek();historyDrawer.close()}
}
function shadeList(){
 recentView.classList.toggle('above',recentList.scrollTop>1);
 recentView.classList.toggle('below',recentList.scrollTop+recentList.clientHeight<recentList.scrollHeight-1)
}
function renderThreads(){
 const terms=clean(findThread.value).split(/\s+/).filter(Boolean);
 recentList.replaceChildren();
 for(const n of recentThreads){
  if(terms.length&&!terms.every(t=>n.index.includes(t)))continue;
  const row=document.createElement('button');row.type='button';row.dataset.thread=n.id;row.setAttribute('aria-label',n.title);
  if(n.id===book().active)row.setAttribute('aria-current','page');
  const label=document.createElement('span');label.className='clip';label.textContent=n.title;
  row.append(label);
  if(!run||n.id!==book().active)row.insertAdjacentHTML('beforeend',gestures.threadIcon(n.id));
  recentList.append(row)
 }
 $('.empty-search').textContent=recentThreads.length?'Aucune discussion trouvée':'Votre première discussion apparaîtra ici.';
 $('.empty-search').hidden=!!recentList.childElementCount;
 recentList.scrollTop=0;shadeList()
}
function searchHistory(open,focus=true){
 searchBar.hidden=!open;$('.recent-head').hidden=open;
 searchToggle.setAttribute('aria-expanded',String(open));recentNav.classList.toggle('filtering',open);
 findThread.value='';renderThreads();
 if(focus)(open?findThread:searchToggle).focus({preventScroll:true})
}
function refreshHistory(pending='',keepInput=false){
 const mobile=mobileLayout.matches;
 const keep=keepInput&&(historyMedia.matches||historyDrawer.open)&&!searchBar.hidden&&document.activeElement===findThread;
 if(!mobile||!historyDrawer.open)hideThreads();
 const {active,threads}=book();
 const list=[...threads].filter(([id])=>id!==active).reverse();
 const shown=historyMedia.matches;
 historyButton.hidden=shown||mobile||!list.length;
 const holder=shown?$('#history-slot'):mobile?$('#mobile-recents'):threadPanel;if(recentNav.parentNode!==holder)holder.append(recentNav);
 const started=memory[0]?.q||pending;
 if((shown||mobile)&&started)list.unshift([active,{title:(threads.get(active)?.current&&threads.get(active).title)||started,memory,draft:''}]);
 recentThreads=list.map(([id,n])=>({id,title:n.title,index:clean([n.title,n.draft,...n.memory.flatMap(m=>[m.q,m.answerLabel])].join(' '))}));
 recentNav.hidden=!mobile&&!list.length;if(keep)renderThreads();else searchHistory(false,false);
}
function resumeRecent(b){
 if(!b)return;
 if(+b.dataset.thread===book().active){hideThreads();searchHistory(false,false);entry.focus({preventScroll:true});return}
 changeThread(+b.dataset.thread)
}
searchToggle.addEventListener('click',()=>{closeMenu();searchHistory(true)});
$('#find-row button').addEventListener('click',()=>searchHistory(false));
findThread.addEventListener('input',renderThreads);
recentList.addEventListener('click',e=>resumeRecent(e.target.closest('[data-thread]')));
recentList.addEventListener('scroll',shadeList,{passive:true});
if(window.ResizeObserver)new ResizeObserver(shadeList).observe(recentList);
historyMedia.addEventListener?.('change',()=>refreshHistory(queued?outgoing.textContent:''));
recentNav.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if(e.key==='Escape'){
  e.preventDefault();e.stopPropagation();
  if(!searchBar.hidden)searchHistory(false);
  else if(historyDrawer.open){hideThreads();conversationOptions.focus({preventScroll:true})}
  else if(!threadPanel.hidden){hideThreads();historyButton.focus()}
  else entry.focus({preventScroll:true});
  return
 }
 const choices=[...recentList.querySelectorAll('button')],i=choices.indexOf(document.activeElement);
 if(e.key==='Enter'&&e.target===findThread){e.preventDefault();e.stopPropagation();resumeRecent(choices[0]);return}
 if(!['ArrowDown','ArrowUp'].includes(e.key)||!choices.length)return;
 e.preventDefault();e.stopPropagation();
 if(i===0&&e.key==='ArrowUp'&&!searchBar.hidden){findThread.focus();return}
 choices[i<0?(e.key==='ArrowDown'?0:choices.length-1):(i+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length].focus()
});
let edgeFrame=0,direction=0;
function edgeScroll(){
 edgeFrame=0;
 if(!direction||reduced.matches)return;
 const from=recentList.scrollTop;recentList.scrollTop+=direction;
 if(recentList.scrollTop!==from)edgeFrame=requestAnimationFrame(edgeScroll)
}
recentList.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!historyMedia.matches)return;
 const b=recentList.getBoundingClientRect();
 direction=e.clientY>b.bottom-16?1:e.clientY<b.top+16?-1:0;
 if(direction&&!edgeFrame&&!reduced.matches)edgeFrame=requestAnimationFrame(edgeScroll)
});
for(const event of ['pointerleave','pointerdown','wheel'])recentList.addEventListener(event,()=>direction=0,{passive:true});
recentNav.addEventListener('pointerleave',()=>{if(historyMedia.matches&&!recentNav.matches(':focus-within')&&searchBar.hidden)recentList.scrollTop=0});
recentNav.addEventListener('focusout',e=>{if(!recentNav.contains(e.relatedTarget)&&!recentNav.matches(':hover')&&searchBar.hidden)recentList.scrollTop=0});
function restore(prior){
 resetConversation();gestures.setQuote(prior?.quote);
 memory=prior?.memory||[];current=prior?.current||null;period=prior?.period??12;
 planState=prior?.planState||{head:0,salary:50000,charges:35,cut:0,pess:false,month:1,marketing:0};files=prior?.files||[];
 selected.clear();for(const id of scopeSources())if(!outages.has(id))selected.add(id);
 updateCount();renderFiles();entry.value=prior?.draft||'';$('#project-name').textContent=projectList[project];$('.project').setAttribute('aria-label',projectList[project]);
 result.innerHTML='';trail.innerHTML='';document.body.classList.remove('showResult');
 if(current)display();entry.placeholder=projectHint();fit();sendColor();refreshHistory();restoreTrail();
 if(current?.unavailable&&!itemMissing(current).length)retryResult()
}
function pauseThread(){
 gestures.invalidate();closeMenu();closeConnections();hideThreads();stopRate();cancelWork();if(spoken)finishVoice();shelve()
}
function selectProject(next){
 closeMenu();if(next===project)return;
 pauseThread();project=next;lastFailure='';restore(book().threads.get(book().active));
 if(!current)openWorkspace();
 switchState('idle',hasResult()?periodTitle():'');
}
let moving=null;
function changeThread(id){
 const ledger=book(),back=id!==undefined,prior=back?ledger.threads.get(id):undefined;
 if((back&&!prior)||moving)return;
 const earlier=back&&id<ledger.active;
 pauseThread();
 const update=()=>{
  ledger.active=back?id:ledger.next++;
  restore(prior);
  if(!mobileLayout.matches)window.scrollTo?.({top:0,behavior:'instant'});
  if(!back||!mobileLayout.matches)entry.focus({preventScroll:true});
  if(!back){switchState('intro','',true);draw(pose(0))}
  else{switchState('talk','Conversation reprise',true);draw(pose(0));timer=setTimeout(()=>switchState('idle',hasResult()?periodTitle():''),1050)}
 };
 if(reduced.matches){update();return}
 const root=document.documentElement;
 if(typeof document.startViewTransition==='function'){
  root.classList.add('changing');root.classList.toggle('returning',earlier);
  const transition=document.startViewTransition(update);moving=transition;
  transition.finished.finally(()=>{root.classList.remove('changing','returning');moving=null});
 }else{
  update();
  $('main').animate([{opacity:0,transform:'translateX('+(earlier?-24:24)+'px) scale(.989)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,.85,.25,1)'})
 }
}
$('#reset').addEventListener('click',()=>changeThread());
$('#mobile-new').addEventListener('click',()=>changeThread());
historyButton.addEventListener('click',()=>{
 if(!threadPanel.hidden){hideThreads();return}
 closeMenu();threadPanel.hidden=false;historyButton.setAttribute('aria-expanded','true');
 searchHistory(false,false);(recentList.querySelector('button')||searchToggle).focus({preventScroll:true})
});
document.addEventListener('pointerdown',e=>{if(!historyDrawer.open&&!e.target.closest('.sessions,#threads'))hideThreads()});
document.addEventListener('focusin',e=>{if(!historyDrawer.open&&!e.target.closest('.sessions,#threads'))hideThreads()});
function sendColor(){gestures.syncIdentity();send.setAttribute('aria-disabled',String(!run&&!entry.value.trim()&&!files.length))}
entry.addEventListener('input',sendColor);

for(const [selector,name] of [['.project','archive'],['#connect-button','cloud'],['.panel-close','x']]){
 $(selector).insertAdjacentHTML('afterbegin',icon(name,16))
}
$('[data-menu="tools"]').innerHTML=icon('trays',18,'currentColor',1.8);
$('[data-menu="agent"]').innerHTML=icon('directory',18,'currentColor',1.8);
$('.project').insertAdjacentHTML('beforeend',icon('chevron-down',13));
$('#add').addEventListener('click',()=>{if(spoken)finishVoice();closeMenu();chooser.click()});
function closeMenu(){
 stopBoardPreviews();
 menu='';entry.setAttribute('aria-expanded','false');popup.hidden=true;popup.innerHTML='';prefix='';idx=0;
 entry.removeAttribute('aria-activedescendant');
 document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false'))
}
function fit(){
 entry.style.height='';if(entry.scrollHeight>entry.clientHeight+1)entry.style.height=Math.min(160,entry.scrollHeight+3)+'px'
}
function textInput(s){entry.value=s;sendColor();entry.focus();entry.setSelectionRange(s.length,s.length);fit()}
const optionsByProject=[['marge','transport','detail','slack'],['analyse','compare','dashboard','simulate','forecast'],['marche','concurrence','clients']];
const shortcuts=['connect','agent','export'];
function availableTools(){return commands.filter(([key])=>optionsByProject[project].includes(key))}
// La même silhouette que le logo animé, sans animation dans les listes.
function agentMark(palette){
 const parts=petals.map((p,i)=>'<path fill="'+(palette?.[i]||p.hex)+'" transform="translate('+p.cx+' '+p.cy+')" d="'+p.path()+'"/>');
 return '<svg aria-hidden="true" width="20" height="20" viewBox="-181 -151 356 356">'+parts.join('')+'</svg>'
}
icons.performance='<path stroke="#4E88FF" d="M4 20v-3m4 3v-6m4 6v-4m4 4v-7m4 7V9"/><path d="m2 14 7-7 4 4 9-9"/>';
icons.tiles='<g fill="#FFDA93"><rect x="3" y="3" width="7" height="10" rx="1.3"/><rect x="14" y="3" width="7" height="5" rx="1.3"/><rect x="3" y="17" width="7" height="4" rx="1.3"/><rect x="14" y="12" width="7" height="9" rx="1.3"/></g>';
icons.comparison='<path fill="#EDEBFF" stroke="none" d="M4 4h8v16H4z"/>'+icons['columns-2'];
icons.bolt='<path fill="#FFCF74" d="m14 2-11 12h8l-1 8 11-12h-8z"/>';
icons.dossier='<path fill="currentColor" fill-opacity=".12" d="M2.5 6a2 2 0 0 1 2-2H9l2.5 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2Z"/><path d="M3 10h18"/>';
const folderTones={transport:'#286CF6',commercial:'#08B799',market:'#8775F8'};
const toolTones={
 performance:'#1562FF','trending-up':'#0CC3AB','sliders-horizontal':'#FF567F',
 tiles:'#FBA329',comparison:'#8276FF',bolt:'#FF8843','book-open':'#419FFF',
 database:'#419FFF',download:'#0CBDAB'
};
function menuIcon(item,kind){
 if(item.palette||item.pic==='pigment')return agentMark(item.palette);
 if(kind==='projects')return icon('dossier',20,folderTones[item.folder],2.1);
 if(kind==='tools'||kind==='command')return icon(item.pic,20,toolTones[item.pic],2.35);
 return icon(item.pic,17)
}
function showMenu(kind,partial=''){
 if(run)cancelWork();
 closeConnections();closeMenu();menu=kind;prefix=partial;
 const options={projects:'Dossiers',periods:'Période',tools:'Outils du dossier',command:'Commandes rapides',mention:'Mentions du dossier',agent:'Agents'};
 const word=clean(partial.slice(1));items=[];
 if(kind==='projects')items=dossiers.map((d,j)=>({key:String(j),label:d.label,desc:d.desc+' · '+currentPeriod(d).label,folder:d.id,chosen:j===project,missing:d.missing})).filter(v=>!v.missing);
 if(kind==='periods')items=dossiers[project].periods.map((p,j)=>({key:String(j),label:p.label,desc:dossiers[project].label,pic:'calendar-days',chosen:j===(periodIdx[dossiers[project].id]||0)}));
 if(kind==='tools')items=availableTools().map(([key,label,pic])=>({key,label,pic,desc:'/'+key}));
 if(kind==='command')items=commands.filter(([k])=>optionsByProject[project].includes(k)||shortcuts.includes(k)).filter(([k])=>k.startsWith(word)).map(([key,desc,pic])=>({key,label:'/'+key,desc,pic}));
 if(kind==='agent'||kind==='mention'){
  const activeTag=kind==='agent'?entry.value.match(/^@(\w+)\b/)?.[1].toLowerCase():'';
  items=agents.map(v=>({key:v.tag,label:(kind==='mention'?'@':'')+v.label,desc:v.mission,limit:kind==='agent'?v.limit:'',palette:v.palette,chosen:activeTag===v.tag.toLowerCase()}));
  if(kind==='mention')items=[...sources.filter(s=>selected.has(s.id)).map(s=>({key:s.id==='marche'?'Pigment':s.title,label:'@'+(s.id==='marche'?'Pigment':s.title),desc:sourceCopy(s.id),pic:s.icon})),...items];
  items=items.filter(v=>clean(v.key).includes(word))
 }
 idx=Math.max(0,items.findIndex(v=>v.chosen));popup.dataset.name=kind;popup.hidden=false;
 const gallery=kind==='tools'&&dossiers[project].id==='market';
 popup.classList.toggle('board-gallery',gallery);
 let str='<strong>'+(gallery?'Tableaux de bord de Pigment':options[kind])+'</strong>';
 items.forEach((v,i)=>{
  if(gallery){str+=boardChoice(v,i);return}
  str+='<button type="button" id="choice'+i+'" data-i="'+i+'" role="option" aria-selected="'+(i===idx)+'"'+(v.chosen?' aria-current="true"':'')+'>'+menuIcon(v,kind)+'<b>'+esc(v.label)+'</b><em>'+esc(v.desc)+'</em>'+(v.limit?'<small>'+esc(v.limit)+'</small>':'')+(v.chosen?icon('check',16):'')+'</button>'
 });
 if(!items.length)str+='<p>Aucun résultat dans ce dossier</p>';
 popup.innerHTML=str;entry.setAttribute('aria-expanded','true');
 if(gallery)loadBoardPreviews(items);
 document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.menu===kind)));
 if(items.length)highlight(idx)
}
function afterTrigger(s){
 const pos=entry.selectionStart,head=entry.value.slice(0,pos-prefix.length);
 return head+(head&&!/\s$/.test(head)?' ':'')+s+entry.value.slice(entry.selectionEnd)
}
function choose(i){
 const item=items[i];if(!item)return;
 const key=item.key;
 if(menu==='projects'){selectProject(+key);return}
 if(menu==='periods'){selectPeriod(+key);return}
 if(menu==='mention'||menu==='agent'){
   const updated=menu==='agent'?'@'+key+' '+entry.value.replace(/^@(data|finance|planning|claude)\s*/i,''):afterTrigger('@'+key+' ');
   closeMenu();textInput(updated);press();return
 }
 const launch=menu==='tools'&&dossiers[project].id==='market'&&!entry.value.trim()&&!files.length;
 const raw=afterTrigger('').trim();closeMenu();
 if(shortcuts.includes(key)||key==='slack'){textInput(raw);utility(key);return}
 const cmd=commands.find(a=>a[0]===key);
 textInput(withYears(raw?raw+' '+cmd[3]:cmd[3]));
 if(launch){entry.blur();execute(item.preview);return}
 press()
}
function utility(key){
 if(key==='export')return exportData();
 if(key==='connect')return openConnections();
 if(key==='slack')return slackPreview();
 showMenu('agent')
}

function highlight(i,scroll=true){
 if(!items.length)return;
 idx=(i+items.length)%items.length;
 popup.querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-selected',String(idx===j)));
 const el=$('#choice'+idx);entry.setAttribute('aria-activedescendant',el.id);
 if(scroll)el.scrollIntoView?.({block:'nearest'})
}
popup.addEventListener('pointermove',e=>{
 const option=e.target.closest('button[data-i]');
 if(option&&e.pointerType==='mouse'&&Number(option.dataset.i)!==idx)highlight(Number(option.dataset.i),false)
});
popup.addEventListener('mousedown',e=>e.preventDefault());
popup.addEventListener('click',e=>{const el=e.target.closest('button[data-i]');if(el)choose(Number(el.dataset.i))});
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',()=>{
 if(spoken)finishVoice();
 if(menu===b.dataset.menu){closeMenu();return}
 if(b.dataset.menu==='tools'&&dossiers[project].id==='market')entry.blur();
 else if(!['projects','periods'].includes(b.dataset.menu))entry.focus();
 showMenu(b.dataset.menu);
}));
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,[data-menu],#query'))closeMenu()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&queuedSend){queuedSend=false;hint.textContent='';return}
 if(e.key==='Escape'){if(menu)closeMenu();else if(spoken){const draft=spoken.draft;finishVoice();textInput(draft)}else if(run)cancelWork();return}
 if(!menu||e.isComposing||e.keyCode===229||e.defaultPrevented)return;
 if(popup.classList.contains('board-gallery')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();highlight(idx+(e.key==='ArrowRight'?1:-1));return
 }
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();highlight(idx+(e.key==='ArrowDown'?1:-1))}
 if(e.key==='Enter'&&e.target.matches('[data-menu]')&&!e.shiftKey){
  e.preventDefault();if(!e.repeat&&items.length)choose(idx)
 }
});
let queuedSend=false,shiftLine=false;
entry.addEventListener('input',()=>{
 if(spoken)finishVoice();
 queuedSend=false;hint.textContent='';fit();press();
 if(run)return;
 const m=entry.value.slice(0,entry.selectionStart).match(/(?:^|\s)([@/][\w-]*)$/);
 if(m)showMenu(m[1].startsWith('/')?'command':'mention',m[1]);else closeMenu()
});
function sendEntry(){
 if(run){
  if(entry.value.trim()||files.length){
   queuedSend=true;hint.textContent='Envoi après la réponse · Échap pour annuler'
  }
  return
 }
 if(menu){
  const choice=items[idx],draft=entry.value.trim();
  const complete=choice&&((menu==='command'&&clean(draft)===choice.label)||
    (menu==='mention'&&draft!==prefix&&clean(prefix)===clean(choice.label)));
  if(choice&&!complete){choose(idx);return}
  closeMenu()
 }
 if(entry.value.trim()||files.length)execute()
}
entry.addEventListener('keydown',e=>{
 if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return;
 shiftLine=e.shiftKey;
 if(shiftLine){closeMenu();return}
 e.preventDefault();
 if(!e.repeat)sendEntry()
});
entry.addEventListener('keyup',e=>{if(e.key==='Enter'||e.key==='Shift')shiftLine=false});
entry.addEventListener('blur',()=>{shiftLine=false});
// Certains claviers mobiles envoient uniquement beforeinput.
entry.addEventListener('beforeinput',e=>{
 if(e.isComposing||shiftLine||!e.cancelable||!['insertLineBreak','insertParagraph'].includes(e.inputType))return;
 e.preventDefault();sendEntry()
});
compose.addEventListener('submit',e=>{
 e.preventDefault();
 if(run&&e.submitter===send)cancelWork();else sendEntry()
});


const fileMarks={
 excel:'<path d="m8.8 9.5 6.4 8.6m0-8.6-6.4 8.6" stroke-width="2.3"/>',
 word:'<path d="m6.8 9.8 2.4 8 2.8-6.4 2.8 6.4 2.4-8" stroke-width="1.85"/>',
 pdf:'<path stroke-width="1.35" d="M7.1 18.7c-1.6-1.6 6.9-5.8 9.4-4.3 2.7 1.8-2.6 2.7-5-3.1-1.7-4.9 2.6-5.2.7.3-1.3 3.8-3.7 8.7-5.1 7.1Z"/>',
 other:'<path d="M8 9h3m-3 4h8m-8 4h8" stroke-width="1.6"/>'
};
function attachmentChip(file,index,download=false){
 const name=esc(file.name);
 const format=/\.(xlsx?|csv)$/i.test(file.name)?'excel':/\.docx?$/i.test(file.name)?'word':/\.pdf$/i.test(file.name)?'pdf':'other';
 const mark='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M6 1h8l6.5 6.5v13A2.5 2.5 0 0 1 18 23H6a2.5 2.5 0 0 1-2.5-2.5v-17A2.5 2.5 0 0 1 6 1Z"/>'+
  '<path fill="white" opacity=".55" d="M14 1v5a1.5 1.5 0 0 0 1.5 1.5h5Z"/><g fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round">'+fileMarks[format]+'</g></svg>';
 const action=(download?'Télécharger ':'Retirer ')+name;
 return '<button type="button" class="chip" data-format="'+format+'" data-n="'+index+'" '+(download?'data-do="save-file" ':'')+'title="'+action+'" aria-label="'+action+'">'+
  mark+'<span class="clip">'+name+'</span>'+icon(download?'download':'x',14)+'</button>'
}
const acceptedFormats=new Set(chooser.accept.split(','));
function renderFiles(){
 sendColor();
 $('#chips').innerHTML=files.map((f,i)=>attachmentChip(f,i)).join('');
}
chooser.addEventListener('change',()=>{
 const countBefore=files.length;
 let rejected=false;for(const f of chooser.files){
 if(!acceptedFormats.has(f.name.slice(f.name.lastIndexOf('.')).toLowerCase())||files.length>=3||files.reduce((n,x)=>n+x.size,0)+f.size>10000000){rejected=true;continue}
 if(!files.some(s=>s.name===f.name&&s.size===f.size))files.push(f)
 }
 chooser.value='';renderFiles();gestures.foldFiles(countBefore);entry.focus({preventScroll:true});hint.textContent=rejected?'Trois fichiers maximum, 10 Mo au total (Excel, CSV, DOCX, PDF ou TXT).':'Fichiers prêts pour l’analyse.'
});
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b){files.splice(+b.dataset.n,1);renderFiles();if(!files.length)hint.textContent=''}});
const voiceState=$('#voice-state'),voiceBars=[...mic.querySelectorAll('rect')];
function setVoiceState(label,status='',pending=false){
 mic.setAttribute('aria-pressed',String(!!spoken));
 mic.setAttribute('aria-busy',String(pending));
 mic.setAttribute('aria-label',label);mic.title=label;voiceState.textContent=status
}
let frenchModel,voiceId=0;
function loadFrenchModel(){
 if(frenchModel)return frenchModel;
 const worker=new Worker('/dictee/vosk-0.0.8.js');
 frenchModel=new Promise((resolve,reject)=>{
  const timeout=setTimeout(failed,35000);
  function failed(){
   clearTimeout(timeout);worker.terminate();frenchModel=null;reject(new Error('Modèle de dictée indisponible.'));
   if(spoken?.worker===worker)finishVoice('La dictée a été interrompue.')
  }
  worker.onerror=failed;
  worker.onmessage=({data})=>{
   if(!data)return;
   if(data.event==='error'){failed();return}
   if(data.event==='load'){
    if(!data.result){failed();return}
    clearTimeout(timeout);resolve(worker);return
   }
   const s=spoken;
   if(!s||s.id!==data.recognizerId)return;
   if(data.event==='result'){
    if(data.result.text)s.final.push(data.result.text);
    writeDictation(s,s.final.join(' '));
    if(s.stopping)finishVoice(s.final.length?'':'Aucune voix reconnue. Vous pouvez réessayer.')
   }else if(data.event==='partialresult'){
    writeDictation(s,[...s.final,data.result.partial].join(' ').trim())
   }
  };
  worker.postMessage({action:'set',key:'logLevel',value:-1});
  worker.postMessage({action:'load',modelUrl:location.origin+'/dictee/fr-0.22.tar.gz'})
 });
 return frenchModel
}
function releaseMic(s){
 clearInterval(s.meter);
 if(s.pcm){s.pcm.port.onmessage=null;s.pcm.disconnect();s.pcm=null}
 s.stream?.getTracks().forEach(t=>t.stop());
 s.context?.close().catch(()=>{});s.context=null
}
function finishVoice(message=''){
 const s=spoken;if(!s)return;
 spoken=null;releaseMic(s);clearTimeout(s.timeout);
 s.worker?.postMessage({action:'remove',recognizerId:s.id});
 voiceBars.forEach(bar=>bar.style.removeProperty('transform'));
 entry.placeholder=s.placeholder;
 setVoiceState('Dicter une instruction');
 switchState('idle',hasResult()?periodTitle():'');
 hint.textContent=message
}
function stopDictation(){
 const s=spoken;
 if(!s?.listening||s.stopping){finishVoice();return}
 s.stopping=true;
 setVoiceState('Terminer la dictée','…',true);
 // Vider le dernier tampon avant de finaliser le texte.
 s.pcm.port.postMessage('flush');
 s.timeout=setTimeout(()=>{if(s===spoken)finishVoice()},2000)
}
function watchVolume(s){
 const start=performance.now(),samples=new Float32Array(512);
 let level=0;
 const update=()=>{
  const seconds=Math.floor((performance.now()-start)/1000);
  const stamp=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  if(voiceState.textContent!==stamp)voiceState.textContent=stamp;
  if(reduced.matches)return;
  s.analyser.getFloatTimeDomainData(samples);
  let energy=0;for(const sample of samples)energy+=sample*sample;
  const volume=Math.min(1,Math.sqrt(energy/samples.length)*12);
  level=Math.max(volume,level*.72);
  voiceBars.forEach((bar,i)=>{
   const height=3+level*(i===2?16:12)*(0.78+0.22*Math.sin(performance.now()/96+i*1.9));
   bar.style.transform='scaleY('+(height/bar.height.baseVal.value).toFixed(2)+')'
  })
 };
 update();s.meter=setInterval(update,65)
}
function writeDictation(s,words){
 if(!words||s.words===words)return;
 s.words=words;
 if(!s.from)words=words.charAt(0).toUpperCase()+words.slice(1);
 const left=s.draft.slice(0,s.from),right=s.draft.slice(s.to);
 const insertion=(/\S$/.test(left)?' ':'')+words+(/^[\p{L}\d]/u.test(right)?' ':'');
 const room=entry.maxLength-left.length-right.length;
 const next=left+insertion.slice(0,room);
 entry.value=next+right;
 entry.setSelectionRange(next.length,next.length);fit();sendColor();
 entry.scrollTop=entry.scrollHeight;
 if(insertion.length>room)finishVoice('La question a atteint la limite de 2 000 caractères.')
}
async function dictate(){
 if(run)return;
 closeMenu();closeConnections();hideThreads();
 clearTimeout(timer);liveTyping=false;hint.textContent='';
 const s=spoken={id:String(++voiceId),final:[],draft:entry.value,from:entry.selectionStart,to:entry.selectionEnd,placeholder:entry.placeholder};
 setVoiceState('Annuler la dictée','…',true);
 const unavailable='La dictée locale en français est indisponible dans ce navigateur.';
 try{
  if(!navigator.mediaDevices?.getUserMedia||!window.AudioWorkletNode){finishVoice(unavailable);return}
  const context=s.context=new AudioContext({sampleRate:16000});
  if(context.state==='suspended')await context.resume();
  if(s!==spoken)return;
  entry.placeholder='Préparation de la dictée…';
  const [worker]=await Promise.all([loadFrenchModel(),context.audioWorklet.addModule('/accueil/dictee-pcm.js')]);
  if(s!==spoken)return;
  const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1}});
  if(spoken!==s){stream.getTracks().forEach(t=>t.stop());return}
  s.stream=stream;
  stream.getAudioTracks()[0].onended=()=>{if(spoken===s)finishVoice('Le microphone a été déconnecté.')};
  s.worker=worker;
  const sampleRate=context.sampleRate,recognizerId=s.id;
  worker.postMessage({action:'create',recognizerId,sampleRate});
  const source=context.createMediaStreamSource(stream);
  s.analyser=context.createAnalyser();s.analyser.fftSize=512;source.connect(s.analyser);
  s.pcm=new AudioWorkletNode(context,'dictee-pcm',{numberOfOutputs:0});
  s.pcm.port.onmessage=({data})=>{
   if(s!==spoken)return;
   if(data===null){
    releaseMic(s);worker.postMessage({action:'retrieveFinalResult',recognizerId});return
   }
   worker.postMessage({action:'audioChunk',recognizerId,data,sampleRate},[data.buffer])
  };
  source.connect(s.pcm);
  s.listening=true;entry.placeholder='Parlez maintenant…';
  setVoiceState('Arrêter la dictée');switchState('listen','À votre écoute…');watchVolume(s)
 }catch(error){
  if(spoken!==s)return;
  if(error.name==='NotAllowedError')finishVoice('Autorisez le microphone dans votre navigateur pour dicter.');
  else if(['NotFoundError','NotReadableError'].includes(error.name))finishVoice('Aucun microphone disponible.');
  else finishVoice(unavailable)
 }
}
mic.addEventListener('click',()=>spoken?stopDictation():dictate());
window.addEventListener('pagehide',()=>finishVoice());
document.addEventListener('visibilitychange',()=>{if(document.hidden)finishVoice()});
function periodTitle(){
 if(!current)return '';
 const agent=gestures.role(current.persona);
 if(agent)return agent.label+' · '+(current.report?.scope||dossiers[project].label);
 if(current.type==='clients')return 'Projection '+F()+' · '+current.report.currency;
 if(current.type==='report'){
  const scope=current.report.scope;
  if(['market','agent'].includes(current.context?.kind)||scope==='Pigment')return productName;
  return scope?serviceMessage(scope):productName
 }
 if(current.type==='analyse'&&current.ids.includes('sales'))return 'Novembre '+Y();
 if(current.type==='forecast')return (current.horizon===3?'Premier trimestre ':current.horizon===6?'Premier semestre ':'Exercice ')+F();
 if(current.type==='simulate'&&current.growth!=null)return 'Exercice '+F()+' · Revenus '+(current.growth>0?'+':'')+current.growth+' %';
 if(current.type==='prior')return 'Exercices '+(Y()-1)+' et '+Y();
 if(current.type==='automate')return 'Chaque lundi à 8 h';
 if(current.type==='modify')return 'Budget '+Y();
 return (period===3?'Dernier trimestre ':period===6?'Second semestre ':'Exercice ')+Y()
}
const fmt=new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0});
const money=n=>fmt.format(n)+' €', compact=n=>Math.abs(n)>=1000000?(n/1000000).toLocaleString('fr-FR',{maximumFractionDigits:2})+' M€':fmt.format(n/1000)+' k€';
const pct=n=>(n>0?'+':'')+(100*n).toLocaleString('fr-FR',{maximumFractionDigits:1})+' %';
const sum=(r,k)=>r.reduce((n,x)=>n+(x[k]||0),0);
const names=['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];
function clientsMarkup(item){
 const r=item.report,p=r.portefeuille,contracts=r.accounts;
 const symbol=r.currency==='USD'?'$':'€';
 const names=contracts?[...new Set(contracts.map(c=>c.client))].sort((a,b)=>a.localeCompare(b,'fr')):[];
 const chosen=names[item.clientIndex??-1];
 const scope=chosen?contracts.filter(c=>c.client===chosen):contracts;
 const rows=scope?Array.from({length:12},(_,i)=>{
  const month=i+1,active=scope.filter(c=>c.start<=month&&c.end>=month);
  return {month,planned:sum(active,'annual')/12,active:new Set(active.map(c=>c.client)).size}
 }):projectPortfolio(p);
 item.clientSeries=rows.map(r=>({label:String(r.month),value:r.planned,ref:r.reference}));
 const total=sum(rows,'planned'),closing=scope?rows[11].active:p.count+p.added-p.lost;
 const arr=scope?rows[11].planned*12:closing*p.annual;
 item.exportRows=scope?scope.map(c=>({Client:c.client,Devise:r.currency,Début:c.start,Fin:c.end,ARR:c.annual,
   ['Revenus '+F()]:c.annual*(c.end-c.start+1)/12})):rows.map(r=>({Mois:r.month,'Clients moyens':r.active,
   ['Revenus '+F()+' USD']:r.planned,'Base USD':r.reference,'Clients initiaux':p.count,'Contrat moyen USD':p.annual,
   'Nouveaux clients':p.added,'Départs':p.lost}));
 const desc=scope?'Contrats de '+r.file+' · '+r.currency+' · mois de début et de fin inclus.':
  'Estimation à partir de chiffres publics et d’hypothèses. Importez vos contrats pour obtenir le détail par client.';
 const select=scope?'<select class="client-picker" aria-label="Client"><option value="-1">Tous les clients</option>'+
   names.map((s,i)=>'<option value="'+i+'"'+(s===chosen?' selected':'')+'>'+esc(s)+'</option>').join('')+'</select>':'';
 let html='<section class="board forecast-board"><div class="sales-heading nexus-head viz-head"><div class="title-row"><h1>'+ (scope?'Revenus par client':'Simulation des revenus · '+F())+'</h1>'+select+'</div><p>'+esc(desc)+'</p></div>';
 html+=metrics([['Revenus '+F(),boardMoney(total,symbol)],['Clients en déc.',fmt.format(closing)],['ARR en déc.',boardMoney(arr,symbol)]]);
 if(p)html+=forecastControls(p);
 html+=forecastDetail(item,rows,scope);
 const refs=references(r);
 if(!scope){
  for(const v of r.links)refs.add(v.url,v.name);
  html+='<details class="reply-groups"><summary>'+icon('chevron-down',14)+'Méthode et hypothèses de départ</summary><p>'+
   'Pigment annonce un revenu récurrent annuel supérieur à '+boardMoney(r.baseline.arr,symbol)+'. BARC estime sa clientèle à '+esc(r.repere_clients)+
   ' organisations. Le modèle divise ce seuil par '+fmt.format(r.baseline.count)+' pour approcher le contrat annuel moyen. Il répartit les entrées et les départs uniformément sur l’année. L’ARR de décembre correspond au revenu récurrent annualisé en fin d’exercice.</p></details>'
 }else{
  html+='<p class="board-note">Revenus calculés au prorata des mois actifs. L’ARR de décembre annualise les contrats de ce mois.</p>'
 }
 html+='<div class="line client-buttons reply-footer">'+publicationDetails(refs,r)+'<div class="viz-actions">'+button('export','Exporter',false,'Exporter les résultats en CSV')+'</div></div></section>';
 return html
}


// Une série numérique validée par Nexus. Le modèle ne fournit aucun balisage.
// Palette Pigment partagée par les graphiques et leurs légendes.
const barColor='var(--chart-bar)',lineColor='var(--chart-line)';
function reportMarkup(report){
 const {title,rows,sources:origins}=report,stats=fundingMetrics(report);
 const refs=references(report),agent=report.context.kind==='agent';
 const description=agent?serviceMessage(report.description):report.description;
 const labels={montant_musd:'Montant (M$)',valorisation_musd:'Valorisation (M$)',chef_de_file:'Chef de file',fiabilite:'Fiabilité',annee:'Année',role:'Rôle',detail:'Détail',editeur:'Éditeur',url:'Source'};
 const columns=[...new Set(rows.flatMap(r=>Object.keys(r)))];
 const titleFor=k=>Object.hasOwn(labels,k)?labels[k]:k.charAt(0).toUpperCase()+k.slice(1).replaceAll('_',' ');
 const market=(report.context.dataset||report.context.kind)==='market';
 const cell=(r,k)=>{
  const v=r[k];if(v==null)return '—';
  if(k==='url')return refs.cite(v)||'—';
  return esc(v)
 };

 const fields=stats.map(([k,v])=>k+' · '+v).join('   ');
 let mode=report.layout||'table',notice=report.notice||'';
 if(mode==='chart'&&!(report.series?.length>1)&&!(report.visualType==='timeline'&&datedEvents(report).length>1)){
  notice='Un graphique nécessite au moins deux valeurs comparables.';
  mode=stats.length?'kpi':market?'text':'table'
 }
 if((mode==='kpi'||mode==='summary')&&!stats.length)mode=market?'text':'table';
 const intro=()=>'<div class="sales-heading nexus-head viz-head"><h1>'+esc(title)+'</h1>'+reportLead(report,refs,description)+'</div>';
 const table=()=>report.context.section==='concurrents'&&!report.explicit?competitorTable(report):tableGrid(report,refs);
 const evidence=()=>'<div class="market-entries">'+rows.map(r=>{
   const name=r.nom||r.champ||r.tour||r.ville||r.editeur||r.valeur;
   const details=columns.filter(k=>r[k]!=null&&r[k]!==name&&!['url','date','fiabilite','annee'].includes(k))
    .map(k=>(['montant_musd','valorisation_musd','chef_de_file'].includes(k)?esc(titleFor(k))+' · ':'')+cell(r,k)).join(' · ');
   return '<div class="market-item"><strong>'+esc(name)+'</strong><span>'+details+'</span><small>'+[esc(r.date||r.annee||''),cell(r,'url'),esc(r.fiabilite)].filter(Boolean).join(' · ')+'</small></div>'
  }).join('')+'</div>';
 let content='';
 const board=market&&hasBoard(report)&&!report.explicit;
 const small=market&&!agent&&!report.explicit&&['text','kpi'].includes(mode)?shortMarketView(report,refs):'';
 const narrative=!agent&&market&&['text','detail'].includes(mode)?marketReply(report,refs):'';
 if(board){
  content=report.context.section==='clients'?customerBoard(report):competitionBoard(report);
 }else if(small){
  content=small
 }else if(narrative){
  content='<div class="reply-text">'+narrative+'</div>';
  if(mode==='detail'&&report.context.section==='concurrents')content+=evidence()
 }else if(mode==='text'){
  const detail=report.context.kind==='file'&&rows[0]?.Extrait?rows[0].Extrait:
    !agent&&fields&&(!description.includes(stats[0][1])||market&&stats.length)?fields:'';
  content='<div class="reply-text">'+paragraphs(description,refs,agent)+(detail?'<p>'+esc(detail)+'</p>':'')+'</div>'
 }else if(mode==='summary'){
  content=intro()+metrics(stats)
 }else if(mode==='kpi'){
  if(Number.isInteger(report.focus)&&stats[report.focus]){
   const [label,value]=stats[report.focus];
   content='<div class="single-value"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong></div>'
  }else{
   content='<div class="sales-heading nexus-head"><h1>'+esc(title)+'</h1></div>'+metrics(stats)
  }
 }else if(mode==='analysis'&&report.segments){
  content=analysisMarkup(report.segments)
 }else if(mode==='detail'){
  content=intro()+evidence()
 }else if(mode==='chart'){
  content=intro()+(stats.length&&report.context.kind!=='file'?metrics(stats):'')+renderFigure(report,refs);
  if(market&&report.context.section==='clients')content+=linkedGroups(report,refs);
  if(report.visualType&&!visualOptions(report).includes(report.visualType))notice='Ce format ne convient pas à ces données. Vue proposée · '+visualNames[selectedVisual(report,visualOptions(report))]+'.'
 }else{
  content=intro()+(!report.explicit&&stats.length?metrics(stats):'')+(rows.length?table():'')
 }
 if(market&&report.context.section==='levees'&&['chart','table'].includes(mode)&&rows.length>1){
  content+='<p class="viz-scope">Hors amorçage et séries A et B, dont les montants publiés divergent.</p>'
 }
 if(['chart','table'].includes(mode))content+=marketFacts(report,refs)+relatedAnalysis(report,refs);
 if(report.related?.items?.length&&!(mode==='text'&&report.explicit))content+=relatedLinks(report.related,refs);
 if(notice)content+='<p class="nexus-note">'+refs.inline(notice)+'</p>';
 if(!market&&mode==='summary'&&!report.explicit&&rows.length>1){
  content+='<details class="nexus-details"><summary>'+(market?'Voir les publications':'Voir le détail')+'</summary>'+(market?evidence():table())+'</details>'
 }
 if(market||agent)for(const r of rows)if(r.url&&r.url!==r.etude)refs.add(r.url,r.titre||r.tour||report.annonce?.titre||'');
 for(const link of report.links||[])if(link.url)refs.add(link.url,link.name);
 const compact=mode==='text'||mode==='kpi';
 const details=report.context.kind==='scenario'&&report.conversational?'':publicationDetails(refs,report);
 const provenance=details||(!agent&&origins?.length?'<span class="meta">'+origins.map(value=>esc(serviceMessage(value))).join(' · ')+'</span>':'');
 const csv=rows.length&&(!compact||!market&&!agent)?button('export','Exporter en CSV'):'';
 const picker=report.conversational?'':visualPicker(report,board?'board':small?'compact':undefined);
 return '<div data-display="'+esc(mode)+'" data-section="'+esc(report.context.section||'')+'">'+content+((provenance||csv||picker)?'<div class="line reply-footer">'+provenance+'<div class="viz-actions">'+picker+csv+'</div></div>':'')+'</div>'
}

// Une consigne de présentation réutilise le résultat de ce fil, y compris les curseurs ajustés.
function reformatOnly(q){
 if(!current||files.length||q.startsWith('/')||!justFormat(q))return false;
 const mode=viewOf(q),old=lastData(),source=old.report||{};
 if(old.unavailable||itemMissing(old).length||old.type==='report'&&!source.rows?.length)return false;
 const original=old.originalReport||source;
 const report=mode==='auto'?original:{...source,layout:mode,focus:null,explicit:true,notice:'',visualType:styleOf(q)||original.visualType||''};
 if(mode==='chart'&&old.type==='report'&&!(report.series?.length>1)){
  if(datedEvents(report).length>1&&report.context.section==='produits')report.visualType='timeline';
  else {report.layout='table';report.notice='Les données de cette réponse ne permettent pas de comparer deux valeurs. Voici leur détail.'}
 }
 const item={...old,q,report,welcome:false,originalReport:original,initial:{...old.initial},state:{...planState},snapshot:null};
 startTurn(q);current=item;memory.push(current);showAnswer();
 current.answerLabel=result.innerText;refreshHistory('',true);hint.textContent='';switchState('idle',periodTitle());
 return true
}
function compactView(){
 const layout=current.report?.layout;
 if(current.type==='report'||!['kpi','text','table','summary','chart'].includes(layout))return;
 const title=result.querySelector('h1')?.textContent||'Synthèse';
 let stats=[...result.querySelectorAll('.metrics>div,.scenario-choice')].map(e=>[e.querySelector('small,span')?.textContent,e.querySelector('b')?.textContent]).filter(([k,v])=>k&&v);
 const desc=result.querySelector('.sales-heading p,p')?.textContent||'';
 let rows=current.exportRows||[], series=[],legend=[],unit='€';
 if(current.type==='simulate'){
  const a=compute(current.rows,planState);
  const {plans,reference}=projections(current.rows.map(v=>v.revenue),current.rows.map(v=>v.cost+v.marketing*planState.marketing/100),a.hires,planState.month,planState.cut/100);
  const index=planState.pess?1:planState.optim?2:0;
  series=reference.map((ref,i)=>({label:names[i],value:plans[index][i],ref}));
  legend=[['Central','Prudent','Optimiste'][index],'Référence'];
  rows=reference.map((val,i)=>({Mois:names[i],Central:money(plans[0][i]),Prudent:money(plans[1][i]),Optimiste:money(plans[2][i]),Référence:money(val)}))
 }else if(current.type==='forecast'){
  series=rows.map(r=>({label:names[r.month-1],value:r.forecast,ref:r.reference}));legend=['Prévision '+F(),'Référence '+Y()];
  rows=rows.map(r=>({Mois:names[r.month-1],['Revenus '+Y()]:money(r.reference),['Prévision '+F()]:money(r.forecast)}))
 }else if(['dashboard','compare','prior','brief'].includes(current.type)){
  series=rows.map(r=>({label:names[r.month-1],value:r.revenue??r.plan,ref:r.previous??(r.revenue!=null?r.plan:undefined)}));
  legend=[rows[0]?.revenue==null?'Objectif':'Ventes',current.type==='prior'?'Ventes '+(Y()-1):'Objectif'];
  rows=rows.map(r=>({Mois:names[r.month-1],...(r.revenue!=null?{Ventes:money(r.revenue)}:{}),...(r.plan!=null?{Objectif:money(r.plan)}:{}),...(r.previous!=null?{['Ventes '+(Y()-1)]:money(r.previous)}:{})}))
 }else if(current.type==='analyse'){
  series=rows.map(r=>({label:names[r.month-1],value:r.revenue}));legend=['Ventes'];
  const [a,b]=rows;stats=[['Octobre',money(a.revenue)],['Novembre',money(b.revenue)],['Écart',money(b.revenue-a.revenue)]]
 }
 if(current.type==='clients'){series=current.clientSeries;legend=['Revenus mensuels','À clientèle constante'];unit=current.report.currency==='USD'?'$':'€'}
 const source=current.type==='clients'?(current.report.file||'Pigment · BARC · Hypothèses indicatives'):current.ids.map(i=>sources.find(o=>o.id===i)?.title).join(' · ');
 result.innerHTML=reportMarkup({title,scope:periodTitle(),description:desc,metrics:stats,rows,layout,explicit:true,
   context:{kind:'snapshot'},series,legend,unit,ordered:true,additive:true,visualType:current.report.visualType||'',sources:[source],calls:current.report.calls});
 current.exportRows=rows
}

function csvCell(value){
 if(typeof value==='number')return String(Math.round(value*100)/100).replace('.',',');
 const s=String(value??'');
 const prefix=/^\s*[=+@-]/.test(s)&&!/^[-+]\d[\d\s,.]*\s*[€%]?$/.test(s)?"'":"";
 return '"'+prefix+s.replaceAll('"','""')+'"'
}


function compute(rows,state){
 const annual=sum(rows,'revenue')*(state.pess?.95:state.optim?1.05:1);
 const hires=Math.round(state.head*state.salary*(100+state.charges)*(13-state.month)/12)/100;
 const baseline=sum(rows,'cost')+sum(rows,'marketing')*state.marketing/100;
 const saved=baseline*state.cut/100;
 return {annual,baseline,hires,saved,profit:annual-baseline-hires+saved};
}
function forecastRows(rows,growth=5){
 const key=rows[0].revenue!=null?'revenue':'plan';
 return rows.map(({month,[key]:reference})=>({year:F(),month,reference,growth,forecast:Math.round(reference*(1+growth/100))}))
}
function projectionMarkup(){
 const r=current,months=r.horizon,annual=months===12,baseLabel=(r.ids.includes('sales')?'Revenus ':'Budget ')+Y();
 r.exportRows=forecastRows(r.rows,r.growth).slice(0,months);
 const base=sum(r.exportRows,'reference'),total=sum(r.exportRows,'forecast'),diff=total-base;
 const options=[...new Set([-10,-5,0,5,10,15,20,r.growth])].sort((a,b)=>a-b);
 const revenueHeading='<div class="sales-heading forecast-heading"><div class="title-row"><h1>Prévision des revenus</h1><label class="growth-setting"><select class="growth-input" aria-label="Croissance annuelle">'+options.map(v=>'<option value="'+v+'" '+(v===r.growth?'selected':'')+'>Croissance '+(v>0?'+':'')+v+' %</option>').join('')+'</select>'+icon('chevron-down',14)+'</label></div><p>Projection mensuelle à partir '+(r.ids.includes('sales')?'des ventes':'du budget')+' de '+Y()+'.</p></div>';
 const totals=[['Revenus prévus',simMoney(total)],[baseLabel,simMoney(base)],['Écart',(diff>0?'+':'')+simMoney(diff).replace('-','−')]];
 const viz='<div class="plot monthly projection"><div class="line"><b>Revenus mensuels</b><select class="horizon" aria-label="Horizon de prévision">'+[[12,'Année '+F()],[6,'Premier semestre '+F()],[3,'Premier trimestre '+F()]].map(([n,label])=>'<option value="'+n+'" '+(n===months?'selected':'')+'>'+label+'</option>').join('')+'</select></div><div class="monthly-body">'+chart(r.exportRows,[['forecast','Prévision '+F()],['reference',baseLabel]])+'</div></div>';
 return {revenueHeading,totals,viz}
}
function analysisMarkup(rows){
 const [from,to]=rows.length===2?rows:rows.slice(9,11),fall=from.revenue-to.revenue,share=100*(from.enterprises-to.enterprises)/fall;
 const sens=fall>0?'baisse':'hausse',periode=(to.year-from.year)*12+to.month-from.month;
 const ratioText=v=>v.toLocaleString('fr-FR',{maximumFractionDigits:1})+' %';
 const signed=n=>n===0?'0 €':(n>0?'+':'−')+simMoney(Math.abs(n));
 const parts=[['Grands comptes','enterprises',share],['PME','smb',100-share]];
 const ring='<div class="distribution" style="--share:'+share+'%" aria-label="Répartition de la variation"><span><b>'+pct(-fall/from.revenue).replace('-','−')+'</b><small>sur '+periode+' mois</small></span></div>';
 const story='<div class="diagnosis">'+ring+'<div class="insight"><h2>Les grands comptes représentent '+ratioText(share)+' de la '+sens+'.</h2><p>Les ventes '+(fall>0?'reculent':'progressent')+' de '+simMoney(Math.abs(fall))+' entre '+fullMonths[from.month-1]+' et '+fullMonths[to.month-1]+'.</p>'+parts.map(([name,k,ratio])=>'<div class="contribution"><i></i><span>'+name+'</span><b>'+signed(to[k]-from[k])+'</b><span>'+ratioText(ratio)+'</span></div>').join('')+'</div></div>';
 const tab='<table class="segments"><caption>Ventes par segment</caption><thead><tr><th>Segment</th><th>'+names[from.month-1]+'</th><th>'+names[to.month-1]+'</th><th>Écart</th></tr></thead><tbody>'+[...parts,['Total','revenue']].map(([name,k])=>'<tr><th scope="row">'+name+'</th><td>'+simMoney(from[k])+'</td><td>'+simMoney(to[k])+'</td><td>'+signed(to[k]-from[k])+'</td></tr>').join('')+'</tbody></table>';
 return '<div class="sales-heading analysis-title"><h1>Analyse des performances</h1></div>'+story+tab
}
function chart(rows,keys,unit='€'){
 const selectedKeys=keys.filter(([key])=>rows.some(r=>r[key]!=null))
  .map(([key,label],i)=>[key,label,i?lineColor:barColor]);
 const max=Math.max(1,...rows.flatMap(r=>selectedKeys.map(([k])=>r[k]??0)));
 const step=max>1800000?500000:max>600000?200000:max>50000?50000:10**Math.max(0,Math.floor(Math.log10(max))-1);
 const axis=n=>(max<50000?fmt.format(n)+' '+unit:compact(n).replace('€',unit));
 const top=Math.max(step,Math.ceil(max/step)*step),w=694,h=194,x0=58,base=158,dy=143;
 const interval=(w-x0-5)/rows.length,bw=Math.min(interval*.52,58);
 let svg='<svg class="chart" role="img" aria-label="Montants mensuels en '+unit+'"  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 694 194">';
 for(let j=0;j<=3;j++){
  const y=base-dy*j/3;svg+='<path d="M58 '+y+'H691" stroke="var(--chart-grid)" stroke-width=".75" stroke-dasharray="3 5"/><text x="50" text-anchor="end" y="'+(y+4)+'" fill="var(--chart-scale)" font-size="11">'+axis(top*j/3)+'</text>'
 }
 const curves=[];
 selectedKeys.forEach(([key,label,color],idx)=>{
 const points=[];rows.forEach((r,i)=>{
 const x=x0+(i+.5)*interval,v=r[key],y=base-v/top*dy;
 if(v==null)return;
 if(idx===0){
 svg+='<rect style="--bar:'+i+'" x="'+(x-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+(base-y)+'" fill="'+color+'"><title>'+names[r.month-1]+' · '+label+' · '+money(v).replace('€',unit)+'</title></rect><text x="'+x+'" y="179" fill="var(--chart-month)" font-size="12" text-anchor="middle">'+names[r.month-1]+'</text>'
 }else points.push([x,y,v])
 });
 if(idx&&points.length)curves.push('<path d="M'+points.map(pt=>pt.slice(0,2).join(' ')).join(' L')+'" stroke="'+color+'" stroke-width="2.15" fill="none" stroke-linejoin="round"/>'+points.map(([x,y,v],i)=>'<circle style="--point:'+i+'" cx="'+x+'" cy="'+y+'" r="3.05" fill="'+color+'" stroke="white" stroke-width="1.5"><title>'+label+' · '+money(v).replace('€',unit)+'</title></circle>').join(''))
 });
 return '<div class="legend">'+selectedKeys.map(([,label,col])=>'<span><i style="background:'+col+'"></i>'+label+'</span>').join('')+'</div>'+svg+curves.join('')+'</svg>'
}
const metrics=arr=>'<div class="metrics">'+arr.map(([k,v])=>'<div><small>'+esc(k)+'</small><b>'+esc(v)+'</b></div>').join('')+'</div>';
const button=(id,label,p=false,description='')=>'<button class="sm '+(p?'primary':'')+'" data-do="'+id+'"'+(description?' title="'+esc(description)+'" aria-label="'+esc(description)+'"':'')+'>'+label+'</button>';
const fullMonths=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const cases=[['central','Central','Ventes stables'],['prudent','Prudent','Repli au T3 · Ventes −5 %'],['optimiste','Optimiste','Accélération au T4 · Ventes +5 %']];
const selectedCase=s=>s.pess?'prudent':s.optim?'optimiste':'central';
const ranges=[['head','Recrutements',0,80,1],['salary','Salaire brut annuel',24000,150000,1000],['charges','Charges patronales',0,65,1],['cut','Réduction des dépenses',0,40,1]];
function sliders(){
 const tabs=cases.map(([key,title,desc])=>'<button type="button" class="scenario-choice" data-case="'+key+'" title="'+desc+'" aria-pressed="false"><span>'+title+'</span><b></b></button>').join('');
 const controls=ranges.map(([key,label,min,max,step])=>'<label class="tune">'+label+'<output id="o'+key+'"></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+planState[key]+'" data-slider="'+key+'" aria-label="'+label+'"></label>').join('');
 const start='<label class="month-pick">Mois de début<span><select data-slider="month" aria-label="Mois de début">'+fullMonths.map((v,i)=>'<option value="'+(i+1)+'" '+(i+1===planState.month?'selected':'')+'>'+v[0].toUpperCase()+v.slice(1)+'</option>').join('')+'</select>'+icon('chevron-down',14)+'</span></label>';
 return '<div class="scenario-tabs" role="group" aria-label="Résultat annuel par scénario">'+tabs+'</div><div class="sim-grid"><div class="assumptions" hidden><div class="sim-line"><h2>Hypothèses</h2><button class="sim-reset" aria-label="Rétablir les hypothèses initiales" title="Rétablir les hypothèses initiales" data-do="revert">'+icon('rotate-ccw',16)+'Rétablir</button></div>'+controls+start+'</div><div class="impact"><div class="sim-line"><h2>Résultat mensuel</h2><span class="revenue-assumption"></span></div><div id="calc"></div></div></div>'
}
function adjustView(open){
 const grid=result.querySelector('.sim-grid'),btn=result.querySelector('[data-do=edit]');
 const expanded=!!open&&!!grid;
 document.body.classList.toggle('adjusting',expanded);
 if(!grid)return;
 grid.classList.toggle('editing',expanded);
 grid.querySelector('.assumptions').hidden=!expanded;
 btn.setAttribute('aria-expanded',String(expanded));
 btn.innerHTML=expanded?icon('check',16,'#168360')+'Terminé':icon('sliders-horizontal',16,'#526075')+'Hypothèses';
 recalc();
}
const weightedImpact=(rows,scenario)=>{
 const shape=[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,3,4,9,13,11,8,7,5],[0,.5,1,1.5,2,3,4,5.5,7.5,9,12,15]][scenario];
 const total=rows.reduce((s,n)=>s+n,0),weights=rows.reduce((s,n,i)=>s+n*shape[i],0);
 const delta=[0,-.05,.05][scenario]*total;
 return rows.map((n,i)=>weights?n*shape[i]*delta/weights:0)
};
function projections(revs,costs,hire,start,cut){
 const reference=revs.map((v,i)=>v-costs[i]);
 const plans=[0,1,2].map(variant=>{
  const impact=weightedImpact(revs,variant);
  return reference.map((base,i)=>base+impact[i]+costs[i]*cut-(i>=start-1?hire/(13-start):0))
 });
 const min=Math.min(0,...reference,...plans.flat()),max=Math.max(0,...reference,...plans.flat());
 const step=(max-min)>1600000?500000:(max-min)>580000?200000:100000;
 const low=Math.floor(min/step)*step,high=Math.ceil(max/step)*step;
 return {reference,plans,low,high:high||step}
}
function curve(rows,s,baseProfit,a,active,editing){
 const {reference,plans,low,high}=projections(rows.map(v=>v.revenue),rows.map(v=>v.cost+v.marketing*s.marketing/100),a.hires,s.month,s.cut/100);
 const index=s.pess?1:s.optim?2:0,values=plans[index];
 const mobile=window.innerWidth<590,w=mobile?380:editing?440:768,h=mobile?154:editing?172:178,bottom=h-32,margin=mobile?44:54,span=(w-margin-6)/12;
 const x=i=>margin+(i+.5)*span,y=v=>+(14+(bottom-14)*(high-v)/(high-low)).toFixed(2);
 const marks=[0,high,high/2,low].filter(v=>v>=low&&v<=high).filter((v,i,a)=>a.indexOf(v)===i);
 let chart='<svg class="sim-chart" role="img" aria-label="Résultats mensuels, de janvier à décembre. Référence '+money(baseProfit)+', scénario '+money(a.profit)+'." viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">';
 for(const v of marks){
 chart+='<path d="M'+margin+' '+y(v)+'H'+(w-6)+'" stroke="'+(v?'#E8ECF3':'#DCE2ED')+'"/><text x="'+(margin-7)+'" y="'+(y(v)+3.8)+'" font-size="11.5" text-anchor="end" fill="#697A92">'+(v?compact(v).replace('-','−'):'0 €')+'</text>'
 }
 chart+=values.map((v,i)=>'<rect x="'+(x(i)-span*.26)+'" y="'+Math.min(y(v),y(0))+'" width="'+(span*.52)+'" height="'+Math.max(.15,Math.abs(y(v)-y(0)))+'" fill="var(--chart-bar)"><title>'+names[i]+' · Résultat '+money(v)+'</title></rect><text x="'+x(i)+'" y="'+(h-10)+'" font-size="11.5" text-anchor="middle" fill="#687689">'+names[i]+'</text>').join('');
 chart+='<path d="'+reference.map((v,i)=>(i?'L':'M')+x(i)+' '+y(v)).join(' ')+'" fill="none" stroke="var(--chart-line)" stroke-linejoin="round" stroke-width="1.6"/>'+reference.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="2.9" fill="var(--chart-line)" stroke="white" stroke-width="1.2"><title>'+names[i]+' · Référence '+money(v)+'</title></circle>').join('')+'</svg>';
 return '<div class="sim-legend"><span>Scénario '+active.toLowerCase()+'</span><span>Référence'+(editing?'':' · '+simMoney(baseProfit))+'</span></div>'+chart
}
function simMoney(v){return v===0?'0 €':Math.abs(v)<1000000?compact(v):(v/1000000).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' M€'}
function recalc(smooth=false){
 const old=smooth&&!reduced.matches?result.querySelector('.sim-chart'):null;
 const a=compute(current.rows,planState),code=selectedCase(planState);
 const original=sum(current.rows,'revenue')-a.baseline,diff=a.profit-original;
 for(const [key,label,min,max] of ranges){
  const v=planState[key],input=result.querySelector('[data-slider="'+key+'"]'),value=key==='salary'?money(v):v+(['charges','cut'].includes(key)?' %':'');
  $('#o'+key).textContent=value;input.value=v;input.setAttribute('aria-valuetext',value);input.style.setProperty('--level',((v-min)/(max-min)*100)+'%')
 }
 const month=planState.month;
 result.querySelector('[data-slider="month"]').value=month;
 for(const tab of result.querySelectorAll('[data-case]'))tab.setAttribute('aria-pressed',String(tab.dataset.case===code));
 result.querySelector('.revenue-assumption').textContent=cases.find(v=>v[0]===code)[2];
 const count=planState.head,active=cases.find(v=>v[0]===code)[1];
 const text=count?count+' recrutement'+(count!==1?'s':'')+' à partir '+(/^[ao]/.test(fullMonths[month-1])?'d’':'de ')+fullMonths[month-1]:'une année sans recrutement';
 const editing=result.querySelector('.sim-grid').classList.contains('editing');
 
 result.querySelector('.sim-caption').textContent='Résultat annuel estimé pour '+text+'.';
 result.querySelectorAll('.scenario-choice').forEach((el,i)=>{
 const r=compute(current.rows,{...planState,pess:i===1,optim:i===2});
 el.querySelector('b').textContent=simMoney(r.profit).replace('-','−');
 el.title=cases[i][2]+' · '+money(r.profit)+' par an';
 });
 $('#calc').innerHTML=curve(current.rows,planState,original,a,active,editing)+'<div class="sim-details"><div>Embauches<b title="'+money(a.hires)+'">'+simMoney(a.hires)+'</b></div><div>Économies<b title="'+money(a.saved)+'">'+simMoney(a.saved)+'</b></div></div>';
 if(old){
   const prev=old.querySelectorAll('rect'),next=result.querySelectorAll('.sim-chart rect');
   next.forEach((rect,i)=>{
    const from=prev[i],a=+from.getAttribute('y'),b=+rect.getAttribute('y');
    const scale=+from.getAttribute('height')/Number(rect.getAttribute('height'));
    rect.style.transformBox='fill-box';rect.style.transformOrigin='0 0';
    rect.animate?.([{transform:'translateY('+(a-b)+'px) scaleY('+scale+')'},{transform:'none'}],{duration:380,delay:i*8,easing:'cubic-bezier(.22,.74,.18,1)',fill:'backwards'})
   })
 }
 current.exportRows=[{...planState,scenario:code,...a,reference:original,ecart:diff}];current.state={...planState}
}
function salesHeading(title,actual,goal,months){
 const value=100*actual/goal,displayValue=value.toLocaleString('fr-FR',{maximumFractionDigits:1})+' %';
 const arc=Math.min(100,Math.max(0,value)).toFixed(3);
 const caption=months===12?'de l’objectif annuel de ventes':months===6?'de l’objectif de ventes du semestre':'de l’objectif de ventes du trimestre';
 const meter='<svg class="attainment" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke-width="2.4"><circle cx="9" cy="9" r="7.8" stroke="#DFE6F3"/><circle cx="9" cy="9" r="7.8" pathLength="100" stroke="var(--answer-accent)" transform="rotate(-90 9 9)" stroke-dasharray="'+arc+' 100"/></svg>';
 return '<div class="sales-heading"><h1>'+esc(title)+'</h1><p>'+meter+'<span><strong>'+displayValue+'</strong> '+caption+'</span></p></div>'
}
// Le serveur confirme chaque hypothèse après l’aperçu local.
const rateText=n=>Number(n).toLocaleString('fr-FR',{maximumFractionDigits:2})+' %';
function transportView(report){
 const t=report.transport;
 const rows=report.rows.filter(row=>row.Poste!=='Transport simulé');
 const detail='<details class="postes"><summary>Voir le détail par poste</summary><div><table><thead><tr>'+
   Object.keys(rows[0]).map(k=>'<th scope="col">'+esc(k)+'</th>').join('')+'</tr></thead><tbody>'+
   rows.map(row=>'<tr>'+Object.values(row).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details>';
 const caption='Les frais de transport expliquent '+esc(t.variance)+' de dépassement sur le trimestre.';
 return '<div class="transport-view"><div class="sales-heading"><h1>Marge et transport</h1><p>'+caption+'</p></div>'+
  metrics([['Marge prévue',t.budget],['Marge réalisée',t.actual],['Écart au budget',t.gap]])+
  (report.series?.length>1?renderFigure({...report,layout:'chart',visualType:'cascade'},references(report)):'')+detail+
  '<section class="hypothesis"><label class="hypothesis-head"><span>Baisse des frais de transport</span><output data-percent title="Glisser pour ajuster le taux">'+rateText(t.pct)+'</output>'+
  '<input type="range" min="0" max="50" step="0.5" data-rate aria-label="Baisse des frais de transport" aria-valuetext="'+rateText(t.pct)+'" value="'+Number(t.pct)+'" style="--level:'+Math.min(100,t.pct*2)+'%"></label>'+
  '<div class="scale"><span>0 %</span><span>50 %</span></div>'+
  '<div class="estimates" aria-live="polite">'+metrics([['Économie',t.saving],['Marge simulée',t.margin],['Écart restant',t.remaining]])+'</div>'+
  '<p class="target">'+(t.threshold!=null?'Pour atteindre la marge prévue, il faudrait réduire le transport de '+rateText(t.threshold)+'.':'Cette seule baisse ne permet pas de retrouver la marge prévue.')+'</p></section>'+
  '<div class="line"><span class="meta">'+report.sources.map(esc).join(' · ')+'</span>'+button('export','Exporter en CSV')+'</div></div>'
}
function slackPreview(){
 if(!current?.report?.transport||current.unavailable||itemMissing(current).length||controllerForRate){
  hint.textContent='Calculez d’abord la marge du dossier Analyse de marge avec ses deux sources.';return
 }
 const t=current.report.transport;
 const preview=document.createElement('section');preview.className='local-preview';
 preview.innerHTML='<div class="line"><b>Aperçu Slack</b>'+button('dismiss','Fermer')+'</div><p></p><span class="meta">Aperçu local · Aucun message envoyé</span>';
 preview.querySelector('p').textContent=dossiers[0].label+' · '+currentPeriod(dossiers[0]).label+'. La marge atteint '+t.actual+' pour '+t.budget+' prévus. Écart de '+t.gap+'.'+(t.pct?' Une baisse de '+rateText(t.pct)+' des frais de transport ferait économiser '+t.saving+' et porterait la marge à '+t.margin+'.':'');
 result.querySelector('.local-preview')?.remove();result.append(preview);hint.textContent='';
 preview.querySelector('button').focus({preventScroll:true});preview.scrollIntoView({block:'nearest'})
}
function unavailableView(item){
 const missing=itemMissing(item);
 const why=missing.length?'Source indisponible · '+missing.map(id=>sourceTitle(id)+(id==='sales'?' ('+actuals+')':id==='budget'?' (CSV)':'')).join(' et ')+'.':item.reason||'Nouvelle lecture nécessaire.';
 result.innerHTML='<div class="blocked" role="status"><h1>Calcul suspendu</h1><p>'+esc(why)+'</p><p>'+
 (missing.length?'Rétablissez la connexion pour recalculer les résultats.':'Vérifiez les sources puis relancez le calcul.')+'</p>'+
 button(missing.length?'connections':'retry',missing.length?'Ouvrir les connexions':'Réessayer')+'</div>';
 result.hidden=false;gestures.sendBubble(item);
 document.body.classList.add('showResult');switchState('idle',dossiers[project].label);
 entry.placeholder=projectHint();refreshHistory()
}
let controllerForRate=null,rateTimer;
function stopRate(){
 clearTimeout(rateTimer);controllerForRate?.abort();controllerForRate=null
}
function rememberFailure(err){
 rememberCalls(err.calls);
 for(const id of err.missing||[])available.delete(id);
 lastFailure=err.message;updateCount()
}
function transportRequest(pct){
 return {text:pct==null?'Compare la marge réalisée au budget.':'Baisse du transport de '+pct+' %',sources:[...selected],dossier:'transport',periode:currentPeriod(dossiers[0]).id}
}
async function retryResult(rate=null){
 const item=current;
 if(!item||itemMissing(item).length)return;
 stopRate();
 const ctrl=new AbortController();controllerForRate=ctrl;
 const transport=item.context?.kind==='transport'||item.welcome;
 const payload=transport&&(!item.report?.explicit||rate!=null)?transportRequest(rate??item.rate??item.report?.transport?.pct):
  {...item.request,text:(item.request?.text||item.q).replace(/@(planning|finance|data|claude)\b/ig,''),sources:[...selected]};
 item.request=payload;
 if(item.unavailable)result.innerHTML='<p role="status">Vérification des sources…</p>';
 try{
  const answer=preparePresentation(await workspace('ask',payload,ctrl.signal),item.q);
  if(ctrl.signal.aborted||item!==current)return;
  lastFailure='';rememberCalls(answer.calls);
  const expanded=result.querySelector('details.postes')?.open,focus=document.activeElement?.matches('[data-rate]');
  Object.assign(item,{type:answer.view,context:answer.context,report:answer,ids:answer.ids,rows:answer.rows||[],
    prior:answer.prior,growth:answer.growth,horizon:answer.horizon||12,unavailable:false,reason:'',rate:answer.transport?.pct,originalReport:null});
  if(answer.state)planState={...answer.state};
  display();item.answerLabel=result.innerText;
  if(expanded&&result.querySelector('details.postes'))result.querySelector('details.postes').open=true;
  if(focus)result.querySelector('[data-rate]')?.focus({preventScroll:true});
  refreshHistory('',true)
 }catch(err){
  if(ctrl.signal.aborted||item!==current)return;
  rememberFailure(err);item.unavailable=true;item.reason=err.message;item.exportRows=null;item.answerLabel='';unavailableView(item)
 }finally{if(controllerForRate===ctrl)controllerForRate=null}
}
async function verifySources(){
 const pos=project,rev=revision;
 if(!selected.size)return;
 const q=project===0?'Écart de marge':project===1?'Compare les ventes aux objectifs du budget.':'Qui sont les clients de Pigment ?';
 try{
  const answer=await workspace('ask',{text:q,dossier:dossiers[pos].id,periode:pos===0?currentPeriod(dossiers[0]).id:'',sources:[...selected]});
  if(project===pos&&rev===revision)rememberCalls(answer.calls)
 }catch(err){if(project===pos&&rev===revision)rememberFailure(err)}
}
function openWorkspace(){
 if(project!==0||current)return;
 current={q:'Marge et transport',welcome:true,type:'report',ids:['sales','budget'],rows:[],attachments:[],context:{kind:'transport'},
  report:{scope:dossiers[0].label+' · '+currentPeriod(dossiers[0]).label},initial:{...planState},state:{...planState},unavailable:true};
 memory.push(current);unavailableView(current);
 if(!itemMissing(current).length)return retryResult()
}
async function init(){
 const clientsView=new URLSearchParams(location.search).get('vue')==='clients';
 if(clientsView)project=2;
 updateCount();refreshHistory();entry.placeholder=projectHint();
 try{
  await checkTrial();
  if(clientsView){entry.value=commands.find(c=>c[0]==='clients')[3];execute()}
  else await openWorkspace()
 }catch(err){hint.textContent=err.message;lastFailure=err.message}
}

function fileReading(file,index,pending){
 const ext=file.document.split('.').pop().toLowerCase();
 const engine=({xls:'Excel',xlsx:'Excel',csv:'CSV',pdf:'PDF',docx:'Word',txt:'Texte'})[ext]||'Fichier';
 return {...file,engine,index,pending,ok:!pending}
}
function readingRows(report){
 const calls=(report?.calls||[]).filter(row=>row.document);
 const docs=(report?.documents||[]).map((doc,i)=>fileReading(doc,i,false));
 return calls.concat(docs)
}
function readingMarkup(row,progress=false){
 const {engine,ok,pending}=row;
 const glyph=['slack','drive','salesforce','notion'].includes(row.tool)?brandImage(row.tool):
  engine==='PostgreSQL'?brandImage('postgres'):engine==='SQLite'?icon('database',18,'#419FFF'):
  icon('file-text',18,({CSV:'#107A43',Excel:'#107A43',Word:'#185ABD',PDF:'#C42E2A'})[engine]||'#424951');
 const place=[readingName(row),readingLocation(row)].filter(Boolean).map(esc).join(' · ');
 const engineName=engine==='Nexus'?'Mon acolyte':engine;
 const number=progress&&Number.isInteger(row.rows)&&row.rows>0?row.rows+(['ventes_mensuelles','budget_mensuel'].includes(row.tool)?' mois':row.rows===1?' ligne':' lignes'):'';
 const state=pending?'<span class="source-state pending" aria-label="Lecture en cours">'+(progress?'Lecture en cours':'…')+'</span>':
  ok?'<span class="source-state" aria-label="Lecture réussie">'+number+icon('check',16,'currentColor',2)+'</span>':
  '<span class="source-state failed">Indisponible</span>';
 
 return '<div class="source-line">'+glyph+'<b>'+esc(engineName)+'</b><span class="source-place">'+place+'</span>'+state+'</div>'
}
function showSources(report){
 if(result.querySelector('.source-detail'))return;
 const refs=references();
 for(const link of report?.links||[])if(link.url)refs.add(link.url,link.name);
 const markup=publicationDetails(refs,report);
 if(!markup)return;
 const target=result.querySelector('.line:not(.client-buttons) > span.meta');
 if(target)target.outerHTML=markup;
 else result.insertAdjacentHTML('beforeend',markup)
}
function display(){
 if(current.unavailable||itemMissing(current).length){unavailableView(current);return}
 const {type,rows,ids,prior}=current;const s=ids.includes('sales'),b=ids.includes('budget');
 const a=compute(rows,planState),r=rows.slice(-period);
 let title='',desc='',html='',stats=[],tools='',summary='';
 const keys=[['revenue','Chiffre d’affaires'],['plan','Objectif'],['cost','Dépenses']];
 current.exportRows=rows;
 if(type==='clients'){
  summary=clientsMarkup(current)
 }else if(type==='report'){
  summary=current.report.transport&&!current.report.explicit?transportView(current.report):reportMarkup(current.report)
 }else if(type==='simulate'){
  title='Simulation financière';summary='<div class="sales-heading sim-heading"><div class="title-row"><h1>'+title+'</h1><button class="edit-view" type="button" aria-expanded="false" data-do="edit">'+icon('sliders-horizontal',16,'#526075')+'Hypothèses</button></div><p class="sim-caption"></p></div>';html=sliders()
 }else if(type==='automate'||type==='modify'){
  const adjust=type==='modify',prev=sum(rows,'marketing')*(1+current.originalMarketing/100),next=prev*(1+current.delta/100);
  title=adjust?'Révision du budget marketing':'Rapport de ventes hebdomadaire';
  desc=adjust?'Le budget marketing passerait de '+money(prev)+' à '+money(next)+'. Le résultat annuel estimé serait de '+money(a.profit-(current.confirmed?0:next-prev)*(1-planState.cut/100))+'.':'Chaque lundi à 8 h, préparer le rapport des ventes pour la direction sur Slack.';
  html='<div class="plot">'+(current.confirmed?'Scénario validé dans la démo.':current.cancelled?'Proposition annulée.':'<p>Validation locale uniquement. Aucun changement externe ni envoi.</p><div class="flex" style="gap:10px">'+button('confirm','Valider la proposition',true)+button('cancel','Annuler')+'</div>')+'</div>'
 }else if(type==='prior'){
  const old=compute(prior,{...planState,head:0,cut:0,pess:false,optim:false,marketing:0});
  title='Comparaison avec '+(Y()-1);desc='Le résultat du scénario '+Y()+' évolue de '+pct((a.profit-old.profit)/old.profit)+' par rapport au résultat '+(Y()-1)+'.';
  stats=[['Résultat '+(Y()-1),compact(old.profit)],['Résultat '+Y(),compact(a.profit)],['Écart',compact(a.profit-old.profit)]];
  current.exportRows=rows.map((v,i)=>({...v,previous:prior[i].revenue}));html='<div class="plot">'+chart(current.exportRows,[keys[0],['previous','Ventes '+(Y()-1)]])+'</div>'
 }else if(type==='brief'){
  title='Comité de direction · '+Y();
  desc='Synthèse du scénario en cours. Les hypothèses portent sur '+planState.head+' recrutements et une réduction des dépenses de '+planState.cut+' %.';
  stats=[['Revenus estimés',compact(a.annual)],['Coût des embauches',compact(a.hires)],['Résultat estimé',compact(a.profit)]];
  html='<div class="plot">'+chart(rows,keys.slice(0,2))+'</div>';tools=button('print','Imprimer la synthèse')
 }else if(type==='forecast'){
  const view=projectionMarkup();summary=view.revenueHeading;stats=view.totals;html=view.viz
 }else if(type==='analyse'&&s){
  summary=analysisMarkup(rows);current.exportRows=rows.slice(9,11)
 }else{
  const sumS=sum(r,'revenue'),sumB=sum(r,'plan'),variance=sumS-sumB;
  
  if(type==='compare'){
   title='Ventes et objectifs';desc='Les ventes atteignent '+(sumS/sumB*100).toLocaleString('fr-FR',{maximumFractionDigits:1})+' % de l’objectif.';
  }else{
   title=s?'Performances commerciales':'Prévisions et dépenses';
   if(s&&b&&sumB>0)summary=salesHeading(title,sumS,sumB,period);
   else desc=s?'Ventes issues de la base '+actuals+'.':'Objectifs et dépenses du budget CSV.'
  }
  if(!stats.length)stats=s&&b?[['Ventes',compact(sumS)],['Objectif',compact(sumB)],['Écart',compact(variance)]]:s?[['Ventes',compact(sumS)],['Grands comptes',compact(sum(r,'enterprises'))],['PME',compact(sum(r,'smb'))]]:[['Objectif',compact(sumB)],['Dépenses',compact(sum(r,'cost'))],['Marketing',compact(sum(r,'marketing'))]];
  html='<div class="plot monthly"><div class="line"><b>Évolution mensuelle</b><select id="period" aria-label="Période">'+[[12,'Année '+Y()],[6,'Deuxième semestre'],[3,'Dernier trimestre']].map(([n,label])=>'<option value="'+n+'" '+(n===period?'selected':'')+'>'+label+'</option>').join('')+'</select></div><div class="monthly-body">'+chart(r,s?keys.slice(0,2):keys.slice(1))+'</div></div>';current.exportRows=r
 }
 result.innerHTML=(type==='report'||type==='clients')?summary:(summary||'<h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p>')+(stats.length?metrics(stats):'')+html+'<div class="line"><span class="meta">'+ids.map(id=>sources.find(o=>o.id===id).title).join(' · ')+'</span><div class="flex" style="gap:7px">'+tools+button('export','Exporter en CSV')+'</div></div>';
 document.body.classList.remove('adjusting');if(type==='simulate')recalc();
 compactView();
 mountBoardZoom(result);
 if(!result.querySelector('[data-display]')&&['report','clients','simulate','forecast','dashboard','compare','prior','brief','analyse'].includes(type)){
  const slot=result.querySelector('[data-do="export"]');
  const opts=type==='report'?current.report:{rows:current.exportRows,metrics:[1],description:'yes',context:{kind:'snapshot'}};
  slot?.insertAdjacentHTML('beforebegin',visualPicker(opts,'interactive'))
 }
 showSources(current.report);
 anchorCitations(result);
 if(current.report?.note && !/(?:claude|nexus|interprétation locale|appels? d.outils)/i.test(current.report.note))
  result.insertAdjacentHTML('beforeend','<p class="nexus-note">'+esc(current.report.note)+'</p>');
 if(current.attachments.length){result.insertAdjacentHTML('beforeend','<div class="meta" style="margin:10px 0 6px">Fichiers analysés</div><div class="flex" style="gap:8px;flex-wrap:wrap">'+current.attachments.map((file,i)=>attachmentChip(file,i,true)).join('')+'</div>')}
 document.body.classList.add('showResult');entry.placeholder=projectHint();fit();
 gestures.sendBubble(current);
 gestures.rendered();
 if(!run&&!spoken)switchState('idle',periodTitle());
}
function exportData(item=current){
 if(item?.unavailable||itemMissing(item).length||!item?.exportRows?.length){hint.textContent='Exécutez une analyse avant d’exporter les résultats.';return}
 const out=item.exportRows,fields=[...new Set(out.flatMap(r=>Object.keys(r)))];
 const lines=[fields.map(csvCell).join(';'),...out.map(r=>fields.map(k=>csvCell(r[k])).join(';'))];
 const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='finance-'+item.type+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}

function busy(b){
 mic.disabled=b;
 run=b;sendColor();send.classList.toggle('busy',b);send.setAttribute('aria-label',b?'Arrêter':'Exécuter');send.title=b?'Arrêter':'Exécuter · Entrée';compose.setAttribute('aria-busy',String(b));
}
const outgoing=$('#outgoing'),activity=$('#activity'),chatArea=$('#conversation-area');
// Safari peut déplacer le cadre visible avant même de le réduire pour le clavier.
// La page suit ces deux mesures. Seul le fil de discussion défile.
function followViewport(){
 const screenBox=window.visualViewport,root=document.documentElement;
 let frame,settled,previousHeight,previousTop;
 function resizeChat(){
  frame=0;
  if(!mobileLayout.matches){
   root.style.removeProperty('--chat-height');root.style.removeProperty('--chat-top');
   root.classList.remove('short-chat','tiny-chat');previousHeight=previousTop=undefined;return
  }
  // Ne pas contrarier le défilement d'une page agrandie au pincement.
  if(screenBox&&Math.abs(screenBox.scale-1)>.02)return;
  const h=Math.round(screenBox?.height||innerHeight);
  const top=Math.max(0,Math.round(screenBox?.offsetTop||0));
  if(!h||h===previousHeight&&top===previousTop)return;
  const pin=previousHeight!==h&&chatArea.clientHeight>0&&chatArea.scrollTop>0&&
    chatArea.scrollHeight-chatArea.clientHeight-chatArea.scrollTop<4;
  previousTop=top;previousHeight=h;
  root.style.setProperty('--chat-top',top+'px');
  root.style.setProperty('--chat-height',h+'px');
  root.classList.toggle('short-chat',h<=545);
  root.classList.toggle('tiny-chat',h<=330);
  if(pin)chatArea.scrollTop=chatArea.scrollHeight
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(resizeChat)}
 function settle(){
  schedule();clearTimeout(settled);
  settled=setTimeout(schedule,400)
 }
 for(const event of ['scroll','resize'])screenBox?.addEventListener(event,schedule,{passive:true});
 for(const event of ['pageshow','resize','orientationchange'])window.addEventListener(event,settle);
 for(const event of ['focusin','focusout'])document.addEventListener(event,settle);
 mobileLayout.addEventListener?.('change',settle);
 resizeChat()
}
followViewport();
chatArea.addEventListener('click',event=>{
 const mark=event.target.closest('button.citation[data-ref]');
 if(!mark)return;
 const details=mark.closest('#result,.past-result')?.querySelector('details.source-detail');
 const row=details?.querySelector('[data-source-ref="'+mark.dataset.ref+'"]');
 if(!row)return;
 details.open=true;
 row.focus({preventScroll:true});
 row.scrollIntoView({block:'nearest',behavior:reduced.matches?'auto':'smooth'})
});
const conversationOptions=$('#conversation-options');
function toggleOptions(open){
 conversationOptions.setAttribute('aria-expanded',String(open))
}
conversationOptions.addEventListener('click',event=>{
 const open=conversationOptions.getAttribute('aria-expanded')!=='true';
 toggleOptions(open);
 if(open&&!event.detail)mobileHistory.focus({preventScroll:true})
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!menu&&panel.hidden&&threadPanel.hidden&&conversationOptions.getAttribute('aria-expanded')==='true'&&conversationOptions.offsetWidth){
  e.preventDefault();e.stopImmediatePropagation();
  toggleOptions(false);conversationOptions.focus({preventScroll:true})
 }
},true);
document.addEventListener('pointerdown',event=>{
 if(!event.target.closest('header,#compose,.sessions'))toggleOptions(false)
});
entry.addEventListener('focus',()=>toggleOptions(false));
let queued=null;
function resetConversation(){
 toggleOptions(false);
 document.body.classList.remove("adjusting");
 gestures.clearRead();outgoing.textContent='';activity.replaceChildren();result.hidden=false;queued=null;
}
function measureComposer(){
 return [compose,$('#logo'),notice,$('.sessions')].map(el=>el.getBoundingClientRect())
}
function moveIntoChat(boxes,first){
 if(reduced.matches||!boxes[0].width)return;
 const glide='cubic-bezier(.22,.78,.15,1)';
 function travel(el,rect,ms,delay,scale){
  const final=el.getBoundingClientRect(),x=rect.left-final.left,y=rect.top-final.top+(rect.height-final.height)/2;
  for(const a of el.getAnimations())if(a.id==='handoff')a.cancel();
  el.animate([{transform:'translate3d('+x+'px,'+y+'px,0) scale('+scale+')',transformOrigin:'left center'},{transform:'translate3d(0,0,0) scale(1)',transformOrigin:'left center'}],{id:'handoff',duration:ms,easing:glide,delay,fill:'backwards'})
 }
 if(first){
  travel(compose,boxes[0],395,0,1);
  travel($('#logo'),boxes[1],345,0,boxes[1].width/$('#logo').getBoundingClientRect().width);
  travel(notice,boxes[2],360,0,boxes[2].height/notice.getBoundingClientRect().height);
  $('.sessions').animate([{opacity:0,transform:'translateY(-7px)'},{opacity:1,transform:'none'}],{duration:185,delay:215,fill:'backwards',easing:glide})
 }
 outgoing.animate([{opacity:0,transform:'translateY(17px) scale(.97)'},{opacity:1,transform:'none'}],{duration:240,delay:first?80:0,easing:glide,fill:'backwards'})
}
function archiveAnswer(item){
 gestures.settleChart();
 const article=document.createElement('article');
 article.className='past-turn';
 const message=outgoing.cloneNode(true);message.removeAttribute('id');message.className='past-question';
 const byline=document.createElement('div');byline.className='identity';
 const mark=document.createElementNS(ns,'svg');mark.setAttribute('viewBox','0 0 512 512');mark.setAttribute('class','static-mark');mark.setAttribute('aria-hidden','true');
 const colors=gestures.role(item.persona)?.palette;
 for(const [i,p] of petals.entries())svgNode(mark,'path',{d:p.path(),fill:colors?.[i]||p.hex,transform:'translate('+(256+p.cx)+' '+(256+p.cy)+')'});
 const label=document.createElement('span');label.className='static-label';label.textContent=periodTitle();byline.append(mark,label);
 const copy=result.cloneNode(true);copy.className='past-result';copy.removeAttribute('aria-live');copy.removeAttribute('id');copy.hidden=false;
 copy.querySelector('[data-enlarge]')?.remove();copy.querySelector('.undo-action')?.remove();
 copy.querySelector('#period')?.classList.add('past-period');
 for(const x of copy.querySelectorAll('[id]'))x.removeAttribute('id');
 const input=result.querySelectorAll('input,select');
 copy.querySelectorAll('input,select').forEach((el,i)=>{el.value=input[i].value;el.setAttribute('aria-disabled','true');el.tabIndex=-1;el.disabled=true});
 for(const node of copy.querySelectorAll('button')){
  if(node.hasAttribute('data-ref'))continue;
  if(node.dataset.do==='export'){node.addEventListener('click',()=>exportData(item))}

  else if(node.dataset.do==='save-file'){node.addEventListener('click',()=>saveAttachment(item,Number(node.dataset.n)))}
  else {node.tabIndex=-1;node.disabled=true}
 }
 article.append(message,byline,copy);item.snapshot=article;trail.append(article)
}
function alignTurn(animate){
 const top=trail.offsetHeight;
 if(!animate||reduced.matches||!chatArea.scrollTo){chatArea.scrollTop=top;return}
 chatArea.scrollTo({top,behavior:'smooth'})
}
function restoreTrail(){
 trail.replaceChildren(...memory.filter(m=>m!==current&&m.snapshot).map(m=>m.snapshot));
 alignTurn(false)
}
function saveAttachment(item,n){
 const file=item.attachments[n];if(!file)return;
 const u=URL.createObjectURL(file),a=document.createElement('a');a.href=u;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2500)
}
function startTurn(q){
 if(document.body.classList.contains("adjusting"))adjustView(false);
 const first=!document.body.classList.contains('showResult'),boxes=measureComposer();
 toggleOptions(false);
 queued={draft:entry.value,attachments:files.slice(),top:chatArea.scrollTop,quote:gestures.quote};
 gestures.setQuote(null);
 if(!first&&current)archiveAnswer(current);
 entry.value='';entry.placeholder='Posez une question de suivi…';files=[];renderFiles();
 result.hidden=true;activity.replaceChildren();
 const ref=queued.quote;
 queued.cited=ref?{message:queued.draft.trim(),title:ref.title,label:ref.label,value:ref.value}:null;
 gestures.sendBubble({q},queued.cited);
 document.body.classList.add('showResult');
 refreshHistory(q);fit();alignTurn(!first);moveIntoChat(boxes,first)
}
function abortTurn(){
 if(!queued)return;
 if(!entry.value){entry.value=queued.draft;gestures.setQuote(queued.quote)}
 const oldTop=queued.top;files=queued.attachments;renderFiles();resetConversation();
 if(current){current.snapshot?.remove();current.snapshot=null;gestures.sendBubble(current);chatArea.scrollTop=oldTop}
 else document.body.classList.remove('showResult');
 entry.placeholder=projectHint();refreshHistory();fit();
 for(const el of [compose,notice,$('#logo')])for(const a of el.getAnimations?.()||[])if(a.id==='handoff')a.cancel()
}

function showAnswer(){
 current.cited=queued?.cited;
 activity.replaceChildren();result.hidden=false;display();gestures.finishRead(current);queued=null;
 revealAnswer(result)
}
let pendingRequest=null;
function cancelWork(){
 queuedSend=false;job++;pendingRequest?.abort();pendingRequest=null;abortTurn();busy(false);clearTimeout(timer);liveTyping=false;
 switchState('idle',hasResult()?periodTitle():'');hint.textContent=''
}
function lastData(){
 const contextual=item=>!item?.report?.conversational||item?.context?.kind==='scenario';
 return contextual(current)?current:(memory.findLast(contextual)||current)
}
function questionPayload(q){
 const contextItem=lastData(),ctx=contextItem?.context||{};
 // Le rôle de l’agent n’est pas un type de dossier. Garder la portée de la question précédente.
 const last=ctx.kind==='agent'?(['transport','sales','market'][project]||'other'):(ctx.kind||contextItem?.type||'');
 return {
  ...(ctx.kind==='scenario'&&ctx.scenario?{scenario:ctx.scenario}:{}),
  dossier:dossiers[project].id,transport_pct:contextItem?.rate??contextItem?.report?.transport?.pct??null,
  portefeuille:contextItem?.report?.portefeuille||null,text:ctx.kind==='scenario'?q:formatQuestion(q,dossiers[project].id,ctx),sources:[...selected],state:planState,last,
  periode:dossiers[project].id==='transport'?currentPeriod().id:'',
  year:ctx.year||Y(),months:ctx.months||[],field:ctx.field||'revenue',section:ctx.section||'',
  growth:contextItem?.growth??null,horizon:contextItem?.horizon||12
 }
}
starters.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button||run||spoken||entry.value.trim()||files.length||starters.hidden||hasResult())return;
 const record=gestures.starterPreview(button);
 entry.value=button.textContent;
 execute(record)
});
async function execute(preview){
 if(run)return;
 if(spoken)finishVoice();closeMenu();closeConnections();clearTimeout(timer);liveTyping=false;
 const raw=gestures.question(entry.value.trim());
 if(raw.length>2000){hint.textContent='Raccourcissez la question ou la sélection pour rester sous 2 000 caractères.';return}
 const quick=commands.find(c=>optionsByProject[project].includes(c[0])&&clean(raw)==='/'+c[0]&&c[3]);
 const q=(quick?withYears(quick[3]):/^\/clients\b/i.test(raw)?withYears(commands.find(c=>c[0]==='clients')[3])+' '+raw.slice(8).trim():raw).trim()||(files.length?'Analyse les fichiers joints.':'');
 if(!q){entry.focus();hint.textContent='Saisissez une demande ou choisissez un exemple.';return}
 const s=clean(q),cmd=s.match(/^\/(\w+)/)?.[1];
 if(['export','agent','connect'].includes(cmd)){textInput('');utility(cmd);return}
 if(cmd==='slack'||(dossiers[project].id==='transport'&&/\bslack\b/.test(s))){textInput('');slackPreview();return}
 if(cmd==='automate'){hint.textContent='Aucun envoi programmé pendant l’essai.';return}
 if(q.startsWith('/')&&!optionsByProject[project].includes(cmd)){showMenu('command');return}
 if(controllerForRate||result.querySelector('[data-do="export"]:disabled')){hint.textContent='Calcul en cours. Réessayez dans un instant.';return}
 if(gestures.quote&&(gestures.quote.owner.unavailable||itemMissing(gestures.quote.owner).length)){
  hint.textContent='La source de la sélection est indisponible. Retirez la sélection ou rétablissez la connexion.';return
 }
 if(gestures.localFollowUp(q)||reformatOnly(q))return;
 const accountFollow=current?.report?.accounts&&!files.length&&!cmd&&!q.includes('@')&&/^(et |pour |uniquement |tous les clients)/.test(s);
 if(accountFollow){
  const names=[...new Set(current.report.accounts.map(c=>c.client))].sort((a,b)=>a.localeCompare(b,'fr'));
  const all=/tous les clients|ensemble des clients/.test(s);
  const match=names.filter(name=>s.includes(clean(name))).sort((a,b)=>b.length-a.length)[0];
  if(!all&&!match){hint.textContent='Précisez le nom du client du fichier ou utilisez le sélecteur.';return}
  const item=current;startTurn(q);
  current={...item,q,clientIndex:all?-1:names.indexOf(match),snapshot:null};
  memory.push(current);showAnswer();current.answerLabel=result.innerText;refreshHistory('',true);
  hint.textContent='';switchState('idle',periodTitle());return
 }
 const previous=current?.context?.kind==='file'&&(/^(et |avec |idem|plutot|pour |par )/.test(s)||/fichier|document|feuille|colonne|moyenne|total|maximum|minimum/.test(s));
 const redoContracts=current?.context?.kind==='file'&&/client|contrat/.test(s)&&new RegExp('prevoi|projection|'+F()).test(s)&&!s.includes('pigment');
 const last=lastData(),scenario=last?.context?.scenario;
 const nextDelay=scenario&&['clients','fournisseurs'].includes(scenario.kind)&&
  /(?:\bjours?\b|\d\s*j\b|plus tot|plus tard|en avance|^(?:et |avec |pour |a )*\d+\s*[?!.]*$)/.test(s)&&
  !/fournisseur|stock|delai client|recrut|pigment|budget|€|euros?/.test(s);
 const repeatSchedule=last?.context?.schedule&&(nextDelay||justFormat(q))&&!cmd;
 const attachments=files.length?files.slice():repeatSchedule?last.attachments:redoContracts?current.attachments:previous&&!cmd&&!q.includes('@')&&!/pigment|simulation|recrut|prevoi|scenario|20(25|26|27)/.test(s)?current.attachments:[];

 const action=attachments.length?'upload':'ask';
 const payload=action==='upload'?new FormData():questionPayload(q);
 if(action==='upload'){
  payload.set('question',q);
  if(scenario&&(repeatSchedule||files.length&&last?.report?.pending&&['clients','fournisseurs'].includes(scenario.kind)))
   payload.set('scenario',JSON.stringify(scenario));
  for(const file of attachments)payload.append('file',file)
 }
 const id=++job,ctrl=new AbortController();pendingRequest=ctrl;
 const label=gestures.startSearch(q);
 startTurn(q);busy(true);hint.textContent='';switchState('search',label);
 if(action==='upload')showActivity('Lecture des fichiers');
 const onRead=row=>{
  if(job===id&&!ctrl.signal.aborted){readingActivity(row);gestures.trackRead(row)}
 };
 if(action==='upload')attachments.forEach((f,i)=>onRead(fileReading({document:f.name},i,true)));
 try{
  let response;
  try{
   if(preview?.request===JSON.stringify(payload)&&Date.now()-preview.at<30000){
    if(preview.controller)ctrl.signal.addEventListener('abort',()=>preview.controller.abort(),{once:true});
    response=preview.answer||await preview.pending
   }
   if(ctrl.signal.aborted)return;
   if(!response)response=await workspace(action,payload,ctrl.signal,action==='ask'?onRead:null)
  }catch(err){
   if(action!=='ask'||err.status!==422||err.missing?.length)throw err;
   response={view:'report',layout:'text',title:productName,context:{kind:'other'},description:err.message,
    rows:[],metrics:[],ids:[],calls:[],sources:[],conversational:true}
  }
  const answer=preparePresentation(response,q);
  if(job!==id||ctrl.signal.aborted)return;
  lastFailure='';rememberCalls(answer.calls)
  const cfg={...(answer.state||planState)};
  const previousState=planState,previousItem=current;
  planState=cfg;
  current={q,request:action==='ask'?payload:null,type:answer.view,report:answer,context:answer.context,ids:answer.ids||[],rows:answer.rows||[],
    prior:answer.prior,growth:answer.growth??null,horizon:answer.horizon||12,delta:answer.delta||0,
    attachments,persona:answer.agent||gestures.mention(q)?.tag||'',originalMarketing:cfg.marketing,initial:{...cfg},state:{...cfg}};
  period=12;
  try{showAnswer()}catch(error){
   current=previousItem;planState=previousState;console.error('Affichage de la réponse',error);
   throw Error('Impossible d’afficher cette réponse.')
  }
  memory.push(current);pendingRequest=null;current.answerLabel=result.innerText||result.textContent;
  refreshHistory('',true);busy(false);switchState('talk',['automate','modify'].includes(answer.view)?'Proposition à valider':periodTitle());
  timer=setTimeout(()=>{if(job===id)switchState('idle',periodTitle())},850);
  if(queuedSend){
   queuedSend=false;hint.textContent='';
   if(entry.value.trim()||files.length)queueMicrotask(execute)
  }
  if(!mobileLayout.matches)window.scrollTo?.({top:0,behavior:reduced.matches?'auto':'smooth'})
 }catch(err){
  if(job!==id)return;
  cancelWork();
  if(action==='ask'&&(err.missing?.length||err.status>=500)){
   rememberFailure(err);
   if(current?.ids?.length&&(err.status>=500||err.missing?.some(id=>current.ids.includes(id)))){
    current.unavailable=true;current.reason=err.message;current.exportRows=null;current.answerLabel='';display()
   }
  }
  hint.textContent=err.message

 }
}


bindBoards(result);
result.addEventListener('input',e=>{if(e.target.dataset.slider){planState[e.target.dataset.slider]=+e.target.value;recalc()}});
result.addEventListener('change',e=>{
 if(e.target.matches('[data-visual]')){changeVisual(e.target.value);return}
 const field=e.target.dataset.portfolio;
 if(field){
  const cfg=current.report.portefeuille,val=e.target.valueAsNumber;
  if(!e.target.validity.valid||!Number.isFinite(val)||(field==='count'&&val<cfg.lost)){
   e.target.value=cfg[field];hint.textContent='Valeur hors limites. Les départs ne peuvent pas dépasser le nombre initial de clients.';return
  }
  current.report={...current.report,portefeuille:{...cfg,[field]:val}};current.originalReport=current.report;hint.textContent='';display()
 }
 if(e.target.matches('.client-picker')){current.clientIndex=Number(e.target.value);display()}
 if(e.target.id==='period'){period=+e.target.value;display()}if(e.target.matches('.growth-input')){current.growth=+e.target.value;display();result.querySelector('.growth-input').focus({preventScroll:true})}if(e.target.matches('.horizon')){current.horizon=+e.target.value;display()}});
result.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(button?.dataset.do==='edit'){
  adjustView(!document.body.classList.contains('adjusting'));alignTurn(false);return
 }
 if(button?.dataset.case){
   planState.pess=button.dataset.case==='prudent';planState.optim=button.dataset.case==='optimiste';recalc(true);return
 }
 const op=button?.dataset.do;if(!op)return;
 if(op==='connections')return openConnections();
 if(op==='retry')return retryResult();
 if(op==='dismiss'){button.closest('.local-preview')?.remove();entry.focus();return}
 if(op==='revert'){planState={...current.initial};recalc(true);return}

 if(op==='export'){exportData();return}
 if(op==='save-file'){saveAttachment(current,Number(button.dataset.n));return}
 if(op==='print'){window.print();return}
 if(op==='confirm'&&!current.confirmed&&!current.cancelled){
  current.confirmed=true;if(current.type==='modify')planState.marketing=(1+planState.marketing/100)*(100+current.delta)-100;
  current.state={...planState};display()
 }
 if(op==='cancel'){current.cancelled=true;display()}
});

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('adjusting')&&!menu){adjustView(false);alignTurn(false)}});
gestures.setup();
frame();
init();
window.addEventListener("pageshow", event => { if (event.persisted) location.reload(); });
