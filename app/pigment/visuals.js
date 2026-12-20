// Une seule lecture des sources. Le sélecteur et les relances utilisent le même jeu de données.
const visualNames={
 compact:'Aperçu',board:'Tableau de bord',
 text:'Texte',summary:'Synthèse',detail:'Détail',analysis:'Analyse',kpi:'Chiffres clés',table:'Tableau',
 horizontal:'Barres horizontales',columns:'Colonnes',rank:'Classement',dots:'Points reliés',
 line:'Courbe',area:'Aire',running:'Cumul',combo:'Colonnes et courbe',paired:'Colonnes groupées',
 stacked:'Colonnes empilées',share:'Répartition à 100 %',slope:'Écarts par paire',scatter:'Nuage de points',
 donut:'Anneau',pie:'Camembert',treemap:'Carte proportionnelle',bubble:'Bulles',heat:'Carte de chaleur',
 cascade:'Cascade',pareto:'Pareto',hist:'Histogramme',box:'Boîte à moustaches',timeline:'Chronologie',
 interactive:'Vue interactive'
};
const styleWords=[
 ['share',/100\s*%|empile\w* en (?:part|pourcentage)/],['stacked',/empile/],['paired',/groupee?s?\b|cote a cote/],
 ['combo',/combin|mixte|(?:colonnes|barres) et courbe/],['scatter',/nuage de points|scatter|correlation/],
 ['slope',/pentes?|halteres?|ecarts par paire/],['dots',/lollipop|sucettes?|points relies/],
 ['pareto',/pareto/],['running',/cumul/],['timeline',/chronologie|frise/],['rank',/classement|ordre decroissant|trie par/],
 ['cascade',/cascade|waterfall/],['hist',/histogramme/],['box',/boite a moustaches|boxplot/],
 ['heat',/heat\s?map|carte (?:de chaleur|thermique)/],['treemap',/treemap|compartiments?|mosaique|carte proportionnelle/],
 ['donut',/anneau|donut/],['pie',/camembert|circulaire|diagramme (?:en |a )?secteurs/],
 ['bubble',/bulles?/],['area',/\baires?\b/],['line',/courbe|lineaire/],['columns',/colonnes?|vertical|batons?/],['horizontal',/barres?|horizontal/]
];
function styleOf(q){
 const s=clean(q);
 return styleWords.find(([,pattern])=>pattern.test(s))?.[0]||''
}
function viewOf(q){
 const s=clean(q);
 if(/mode auto|vue initiale|vue interactive/.test(s))return 'auto';
 if(/texte/.test(s)&&/kpi|chiffre|indicateur/.test(s))return 'summary';
 if(/en texte|texte seul|uniquement du texte|sans visuel|en une phrase|en deux phrases|resume (ca|ce|la|le)|reponse courte|^texte$/.test(s))return 'text';
 if(/\b(?:tableaux?|tables?|tabulaire)\b(?!\s+de bord)|ligne par ligne/.test(s)&&!/sans (?:le |de )?tableau|pas de tableau/.test(s))return 'table';
 if(/kpis?\b|chiffres? cles?|sans (le |de )?graph|pas de graph|indicateurs? (seul|cle)/.test(s))return 'kpi';
 if(/\b(?:graph(?:e|ique)?s?|chart[s]?|diagrammes?|dashboard|tableau de bord)\b|visualis|trace /.test(s))return 'chart';
 if(styleOf(q)&&!/\b(?:classement|colonnes?|100\s*%)\b/.test(s))return 'chart';
 return ''
}
function justFormat(q){
 const s=clean(q).replace(/^\s*@(data|finance|planning)\b/,'');
 if(!viewOf(s))return false;
 // Une mesure, une nouvelle date ou un autre sujet doit relancer la lecture.
 const rest=s.replace(/\b(?:graph(?:e|ique)?s?|charts?|diagrammes?|tableaux?(?: de bord)?|dashboard|tables?|tabulaire|visualisations?|ligne par ligne|texte|chiffres? cles?|kpis?|indicateurs?|reponse courte|en (?:une|deux) phrases?|mode auto|vue (?:initiale|interactive))\b/g,' ');
 const residue=styleWords.reduce((t,[,pattern])=>t.replace(pattern,' '),rest);
 return (residue.match(/[a-z0-9]+/g)||[]).every(m=>/^(?:a|au|aux|avec|ca|cela|ce|ces|cet|cette|chiffres|d|de|des|du|donnees|en|et|il|j|je|l|la|le|les|leur|m|me|mes|moi|mon|nous|pour|par|qu|s|se|sous|sur|t|te|tes|toi|ton|ta|tu|un|une|vous|peu|peux|pourrai[st]|pourriez|pouvez|voudrais|veux|aimerais|veut|svp|stp|plait|merci|aussi|meme|chose|pareil|idem|fai[st]?|faire|refais|cree[rzs]?|creer|genere[rzs]?|trace|dessine|affiche[rzs]?|donne|montre[rzs]?|propose|presente|visualise|met[st]?|mettre|change|transforme[rz]?|passe|convertis|reprends|resume|plutot|maintenant|tout|tous|toutes|precedente?s?|derniere?s?|resultats?|reponse|infos?|informations?|forme|beau|belle|jolie?|clair|simple|detaille|complet|comparatif|recapitulatif|juste|seul|uniquement|sans|pas|cles?|horizontales?|verticales?|groupees?|empilees?|circulaire|cumulee?|e|es|s|vue|format)$/.test(m))
}
function formatQuestion(q,dossier,ctx){
 if(!justFormat(q)||!['chart','table'].includes(viewOf(q)))return q;
 const topics={levees:'les levées de fonds de Pigment',clients:'les clients annoncés de Pigment',bureaux:'les bureaux de Pigment',
  concurrents:'les concurrents de Pigment',produits:'les produits de Pigment',classements:'les classements de Pigment',
  effectifs:'les effectifs de Pigment',nb_clients:'le nombre de clients de Pigment',profil:'le profil de Pigment'};
 const topic=dossier==='market'?(topics[ctx.section]||topics.levees):dossier==='transport'?'les écarts de marge au budget':selected.has('sales')?'les ventes mensuelles':'le budget mensuel';
 const who=q.match(/^\s*@(data|finance|planning)\b/i)?.[0]||'';
 return (who+' '+(viewOf(q)==='table'?'Fais un tableau sur ':'Fais un graphique sur ')+topic).trim()
}
function preparePresentation(answer,q){
 let report=answer;
 if(answer.context?.kind==='agent'){
  // Les étapes d'exécution ne sont jamais des lignes de données.
  const data=answer.visual;
  report=data?{...data,description:answer.description,agent:answer.agent,ids:answer.ids,calls:answer.calls,
    sources:answer.sources,context:{...data.context,kind:'agent',dataset:data.context.kind},explicit:true}:
   {...answer,rows:[],metrics:[],layout:'text'};
 }
 if(report.conversational)return report;
 if(report.view!=='report'){
  if(report.layout==='interactive'&&viewOf(q)==='chart'&&styleOf(q))return {...report,layout:'chart',visualType:styleOf(q)};
  return report
 }
 const mode=viewOf(q);
 const section=report.context.section;
 if(section==='concurrents'&&report.comparison?.length){
  const counts=new Map();
  for(const firm of report.comparison)counts.set(firm.position,(counts.get(firm.position)||0)+1);
  report={...report,categorical:true,additive:true,legend:['Éditeurs par catégorie · Gartner '+report.edition],
   series:Array.from(counts,([label,value])=>({label,value})),visualType:'donut'}
 }
 if(!report.series?.length&&['clients','bureaux'].includes(section)&&report.rows?.length){
  const customers=section==='clients',byId=new Map(),counts=new Map();
  for(const row of report.rows){
   const name=customers?row.nom:row.ville;
   if(name)byId.set(name,(customers?row.secteur:row.pays)||'Non précisé')
  }
  for(const group of byId.values())counts.set(group,(counts.get(group)||0)+1);
  report={...report,categorical:true,additive:true,series:Array.from(counts,([label,value])=>({label,value})).sort((a,b)=>b.value-a.value),
    legend:[customers?'Références par secteur':'Bureaux par pays']}
 }
 if(hasBoard(report)&&(!mode||/\b(tableau de bord|dashboard)\b/.test(clean(q)))){
  return {...report,layout:section==='clients'?'chart':'table',explicit:false,notice:''}
 }
 if(!mode&&!report.segments){
  if(['clients','bureaux','levees'].includes(section)&&report.series?.length>1&&!/combien de clients|quel est le siege|ou est le siege/.test(clean(q)))report.layout='chart';
  else if(section==='produits'&&datedEvents(report).length>1)report.layout='chart';
  else if(['concurrents','classements'].includes(section)&&report.rows.length>1)report.layout='table'
 }
 if(mode==='table'&&report.rows?.length)report={...report,layout:'table',explicit:true};
 if(mode==='chart'||report.layout==='chart'){
  const style=(mode==='chart'&&styleOf(q))||report.visualType||({clients:'rank',levees:'columns',bureaux:'horizontal',produits:'timeline'})[section]||'';
  if(report.series?.length>1||style==='timeline'&&datedEvents(report).length>1){
   report={...report,layout:'chart',visualType:style,explicit:!!mode||report.explicit}
  }else if(mode==='chart'&&report.rows?.length&&!report.metrics?.length){
   report={...report,layout:'table',explicit:true,notice:'Ces données ne contiennent pas deux valeurs comparables. Le tableau conserve les informations disponibles.'}
  }
 }
 return report
}
function datedEvents(r){
 return (r.rows||[]).filter(row=>row.date&&/^\d{4}(?:-\d\d){0,2}$/.test(row.date)&&(row.tour||row.nom||row.titre||row.valeur)).sort((a,b)=>a.date.localeCompare(b.date))
}
function visualOptions(r){
 const opts=[];
 const points=r.series||[],n=points.length;
 const kind=r.context.dataset||r.context.kind;
 const dated=datedEvents(r).length;
 if(n>1&&points.every(p=>Number.isFinite(p.value))){
  const pair=points.every(p=>Number.isFinite(p.ref));
  const order=r.ordered??(!r.categorical||r.context.section==='levees');
  const positive=points.every(p=>p.value>=0)&&points.some(p=>p.value>0);
  const additive=r.additive??(['sales','transport','market'].includes(kind)&&!pair);
  const short=points.every(p=>String(p.label).length<12)&&n<=16;
  if(pair)opts.push(order?'combo':'paired','paired','slope','scatter');
  if(r.categorical||!short)opts.push('horizontal');
  if(short||n<=10)opts.push('columns');
  opts.push('horizontal','rank','dots');
  if(order){
   opts.push('line','area');
   if(additive)opts.push('running')
  }
  if(r.components?.length>1&&r.components.every(c=>c.parts.every(v=>Number.isFinite(v)&&v>=0))){
   opts.push('stacked');
   if(r.components.every(c=>c.parts.some(Boolean)))opts.push('share')
  }
  if(additive&&positive){
   if(n<=8)opts.push('donut','pie');
   if(n<=24)opts.push('treemap','bubble');
   if(n<=15)opts.push('pareto')
  }
  if(additive&&n<=16)opts.push('cascade');
  opts.push('heat');
  if(n>=4)opts.push('hist','box')
 }
 if(dated>1&&dated<=32)opts.push('timeline');
 if(r.rows?.length)opts.push('table');
 if(r.metrics?.length)opts.push('kpi');
 if(r.description)opts.push('text');
 if(['summary','analysis','detail'].includes(r.layout))opts.push(r.layout);
 return [...new Set(opts)]
}
function selectedVisual(report,opts){
 if(report.layout!=='chart')return report.layout;
 if(opts.includes(report.visualType))return report.visualType;
 return opts[0]
}
function visualPicker(report,active){
 const opts=visualOptions(report);
 if(hasBoard(report))opts.unshift('board');
 if(active==='compact'||!report.agent&&hasCompactView(report))opts.unshift('compact');
 if(active==='interactive'||report.context.kind==='snapshot'||report.transport&&!report.agent)opts.push('interactive');
 if(opts.length<2)return '';
 const picked=active||selectedVisual(report,opts);
 if(!opts.includes(picked))return '';
 return '<label class="visual-picker">'+icon('chart-line',15)+'<select data-visual aria-label="Visualisation">'+
  opts.map(k=>'<option value="'+k+'"'+(picked===k?' selected':'')+'>'+visualNames[k]+'</option>').join('')+
  '</select>'+icon('chevron-down',13)+'</label>'
}
function changeVisual(next){
 if(!current||current.unavailable||itemMissing(current).length)return;
 const item=current;
 const original=item.originalReport||item.report;
 item.originalReport=original;
 const layout=['table','text','kpi','summary','detail','analysis'].includes(next)?next:'chart';
 item.report=next==='board'?{...original,layout:original.context.section==='clients'?'chart':'table',explicit:false,notice:''}:
  next==='interactive'?{...original,layout:'interactive',explicit:false}:
  next==='compact'?{...original,layout:'text',explicit:false,notice:''}:
  {...item.report,layout,visualType:next,explicit:true,notice:'',focus:null};
 display();
 item.answerLabel=result.innerText;
 result.querySelector('[data-visual]')?.focus({preventScroll:true})
}

const figurePalette=['#91bafb','#f45077','#78cebb','#ffc267','#ad9eea','#5794d9','#e997a9','#9bcdd7'];
function dataNumber(value,unit='',short=false){
 return value.toLocaleString('fr-FR',{maximumFractionDigits:short?1:2,notation:short?'compact':'standard'})+(unit?' '+unit:'')
}
function visualLegend(labels,colors=[barColor,lineColor]){
 return '<div class="legend">'+labels.map((v,i)=>'<span><i style="background:'+colors[i%colors.length]+'"></i>'+esc(v)+'</span>').join('')+'</div>'
}
function sectorRows(r,style){
 const sorted=[...r.series];
 if(style==='rank')sorted.sort((a,b)=>b.value-a.value);
 const lo=Math.min(0,...sorted.map(p=>p.value)),hi=Math.max(0,...sorted.map(p=>p.value));
 const span=hi-lo||1,base=-lo/span*100;
 const label=r.legend?.[0]||r.title;
 const body=sorted.map(p=>{
  const x=(p.value-lo)/span*100;
  const color=p.value<0?lineColor:barColor;
  const dot=style==='dots'?'<em style="left:'+x+'%;background:'+(p.value<0?lineColor:'var(--blue)')+'"></em>':'';
  return '<div class="category"><span>'+esc(p.label)+'</span><div><i style="left:'+Math.min(base,x)+'%;width:'+Math.abs(x-base)+'%;background:'+color+'"></i>'+dot+'</div><b>'+esc(dataNumber(p.value,r.unit))+'</b></div>'
 }).join('');
 const key=lo<0?visualLegend(hi>0?[label+' (+)',label+' (−)']:[label+' (−)'],hi>0?[barColor,lineColor]:[lineColor]):visualLegend([label]);
 return key+'<div class="viz-bars '+(style==='dots'?'lollipop':'')+'">'+body+'</div>'
}
function proportionalFigure(r,style){
 const list=r.series.filter(p=>p.value>0).sort((a,b)=>b.value-a.value);
 const total=sum(list,'value'),fmt=n=>esc(dataNumber(n,r.unit)),per=n=>dataNumber(100*n/total,'%');
 const hue=i=>figurePalette[i%figurePalette.length];
 const entries=list.map((p,i)=>'<li><i style="background:'+hue(i)+'"></i><span>'+esc(p.label)+'</span><b>'+fmt(p.value)+'</b><small>'+per(p.value)+'</small></li>').join('');
 let svg='';
 if(style==='treemap'){
  function tiles(start,end,x,y,w,h){
   if(end-start===1){
    const p=list[start],label=String(p.label);
    return '<g><title>'+esc(label)+' · '+fmt(p.value)+'</title><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke="#f8f8f8" stroke-width="2" fill="'+hue(start)+'"/>'+
     (h>24&&w>26?'<text x="'+(x+w/2)+'" y="'+(y+h/2+4)+'" text-anchor="middle" fill="#19243a">'+esc(w>label.length*7+15?label:String(start+1))+'</text>':'')+'</g>'
   }
   const size=sum(list.slice(start,end),'value');
   let mid=start+1,a=list[start].value;
   while(mid<end-1&&Math.abs(a+list[mid].value-size/2)<Math.abs(a-size/2))a+=list[mid++].value;
   const f=a/size;
   return w>=h?tiles(start,mid,x,y,w*f,h)+tiles(mid,end,x+w*f,y,w*(1-f),h):
    tiles(start,mid,x,y,w,h*f)+tiles(mid,end,x,y+h*f,w,h*(1-f))
  }
  svg='<svg viewBox="0 0 310 218">'+tiles(0,list.length,0,0,310,218)+'</svg>'
 }else if(style==='bubble'){
  const cols=Math.min(4,Math.ceil(Math.sqrt(list.length)));
  svg='<svg viewBox="0 0 '+(cols*96)+' '+(Math.ceil(list.length/cols)*96)+'">'+list.map((p,i)=>{
   const x=i%cols*96+48,y=Math.floor(i/cols)*96+48;
   const radius=45*Math.sqrt(p.value/list[0].value);
   return '<g><title>'+esc(p.label)+' · '+fmt(p.value)+'</title><circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+hue(i)+'"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle">'+(i+1)+'</text></g>'
  }).join('')+'</svg>'
 }else{
  let pos=0;
  const donut=style==='donut',radius=donut?82:46;
  svg='<svg viewBox="0 0 194 194">'+list.map((p,i)=>{
   const n=p.value*100/total,start=pos;pos+=n;
   return '<circle transform="rotate(-90 97 97)" fill="none" r="'+radius+'" cx="97" cy="97" pathLength="100" stroke="'+hue(i)+'" stroke-width="'+(donut?21:92)+'" stroke-dasharray="'+n+' '+(100-n)+'" stroke-dashoffset="'+(-start)+'"><title>'+esc(p.label)+' · '+per(p.value)+'</title></circle>'
  }).join('')+(donut?'<text x="97" y="95" text-anchor="middle" class="viz-total">'+esc(dataNumber(total,r.unit,total>=1e4))+'</text><text x="97" y="115" text-anchor="middle">Total</text>':'')+'</svg>'
 }
 return '<div class="viz-shares"><div aria-hidden="true">'+svg+'</div><ol class="'+(['bubble','treemap'].includes(style)?'numbered':'')+'">'+entries+'</ol></div>'
}
function intensityFigure(r){
 const min=Math.min(...r.series.map(p=>p.value),0),max=Math.max(...r.series.map(p=>p.value),0);
 const peak=Math.max(Math.abs(min),max)||1;
 return visualLegend([r.legend[0]])+'<div class="viz-heat">'+r.series.map(p=>{
  const bg=p.value<0?'244,80,119':'92,152,255';
  return '<div style="background:rgba('+bg+','+(.06+.50*Math.abs(p.value)/peak)+')"><span>'+esc(p.label)+'</span><b>'+esc(dataNumber(p.value,r.unit))+'</b></div>'
 }).join('')+'</div>'
}
function dateFigure(r,refs){
 return '<ol class="viz-timeline">'+datedEvents(r).map(row=>{
  const date=dateForReply(row.date)||row.date;
  return '<li><time>'+esc(date)+'</time><div><b>'+esc(row.nom||row.tour||row.titre||row.valeur)+'</b>'+
   (row.montant_musd!=null?' · '+esc(dataNumber(row.montant_musd,'M$')):'')+(row.url?refs.cite(row.url):'')+
   (row.description||row.detail?'<span>'+esc(row.description||row.detail)+'</span>':'')+'</div></li>'
 }).join('')+'</ol>'
}
function distributionFigure(r,style){
 const vals=r.series.map(p=>p.value).sort((a,b)=>a-b),n=vals.length,min=vals[0],max=vals[n-1];
 const q=f=>{const i=(n-1)*f,a=Math.floor(i);return vals[a]+(i-a)*(vals[Math.ceil(i)]-vals[a])};
 const fmt=v=>esc(dataNumber(v,r.unit));
 const cap=visualLegend([r.legend[0]]);
 if(style==='box'){
  const x=v=>max===min?50:3+(v-min)*94/(max-min);
  const items=['Min.','Q1','Médiane','Q3','Max.'].map((t,i)=>'<div><span>'+t+'</span><b>'+fmt(q(i/4))+'</b></div>').join('');
  return cap+'<div class="viz-whiskers"><div style="left:'+x(min)+'%;width:'+(x(max)-x(min))+'%"></div><span style="left:'+x(q(.25))+'%;width:'+(x(q(.75))-x(q(.25)))+'%"></span><b style="left:'+x(q(.5))+'%"></b></div><div class="viz-quantiles">'+items+'</div>'
 }
 const count=max===min?1:Math.min(10,Math.ceil(Math.sqrt(n))),step=(max-min)/count;
 const bins=Array.from({length:count},(_,i)=>({label:!step?fmt(min):fmt(min+i*step)+' – '+fmt(min+(i+1)*step),value:0}));
 for(const v of vals)bins[step?Math.min(count-1,Math.floor((v-min)/step)):0].value++;
 const peak=Math.max(...bins.map(b=>b.value));
 return cap+'<div class="viz-hist">'+bins.map(p=>'<div title="'+p.label+'"><b>'+p.value+'</b><i style="height:'+(p.value/peak*80)+'%"></i></div>').join('')+'</div>'+
  '<div class="viz-extrema"><span>'+fmt(min)+'</span><span>Fréquence · '+count+' classe'+(count>1?'s':'')+'</span><span>'+fmt(max)+'</span></div>'
}

function cartesianFigure(report,style){
 const compact=innerWidth<600,W=compact?356:754,H=compact?206:report.context.section==='levees'?210:251;
 const funding=report.context.section==='levees'&&['columns','line','area','running'].includes(style);
 const left=compact?58:74,right=W-(style==='pareto'?41:12),bottom=H-(funding?41:30),top=18;
 const unit=report.unit||'',fmt=n=>dataNumber(n,unit),small=n=>dataNumber(n,unit,true);
 let labels=report.legend?.slice()||['Valeur'];
 let points=report.series.map(p=>({...p}));
 const pairs=points.every(p=>Number.isFinite(p.ref));
 const stacks=style==='stacked'||style==='share',cascade=style==='cascade',pareto=style==='pareto';
 if(stacks){
  labels=report.componentNames;
  points=report.components.map(({label,parts})=>{
   const factor=style==='share'?100/(parts[0]+parts[1]):1;
   return {label,value:parts[0]*factor,ref:parts[1]*factor}
  })
 }else if(cascade){
  const first=report.baseline??0;
  let previous=first;
  points=points.map(p=>{
   const before=previous;previous+=p.value;
   return {...p,from:before,to:previous}
  });
  const absolute=(label,v)=>({label,value:v,from:0,to:v,total:true});
  if(report.baseline!=null)points.unshift(absolute('Budget',first));
  points.push(absolute(report.baseline==null?'Total':report.transport?.pct?'Simulée':'Réalisée',previous));
  labels=['Hausse','Baisse','Total']
 }else if(pareto||style==='running'){
  if(pareto)points.sort((a,b)=>b.value-a.value);
  const total=sum(points,'value');
  let totalValue=0,totalRef=0;
  points=points.map(p=>{
   totalValue+=p.value;totalRef+=p.ref||0;
   return pareto?{...p,ref:totalValue/total*100}:{...p,value:totalValue,ref:totalRef}
  });
  labels=pareto?[labels[0],'Part cumulée']:labels.map(s=>s+' · cumul')
 }
 const withRef=stacks||pairs&&['line','area','combo','paired','slope','running','scatter'].includes(style);
 if(!withRef&&!pareto&&!cascade)labels=labels.slice(0,1);
 const vals=points.flatMap(p=>cascade?[p.from,p.to]:stacks?[p.value+p.ref]:style==='scatter'?[p.value]:withRef?[p.value,p.ref]:[p.value]);
 const min=Math.min(...vals,0),max=Math.max(...vals,0);
 const raw=(max-min||1)/4,scale=10**Math.floor(Math.log10(raw));
 const step=[1,1.25,1.5,2,2.5,3,4,5,6,8,10].find(n=>n*scale>=raw)*scale;
 const low=Math.floor(min/step)*step,high=Math.ceil(max/step)*step||(!min?step:0);
 const y=n=>bottom-(n-low)/(high-low)*(bottom-top),span=(right-left)/points.length;
 const x=i=>left+span*(i+.5),width=Math.min(span*.56,compact?42:66);
 const title=label=>'<title>'+esc(label)+'</title>';
 const text=(x,y,label,anchor='middle',style='')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" class="'+style+'">'+esc(label)+'</text>';
 const rect=(cx,a,b,w,fill,titleText)=>'<rect x="'+(cx-w/2)+'" y="'+Math.min(a,b)+'" width="'+w+'" height="'+Math.abs(a-b)+'" fill="'+fill+'">'+title(titleText)+'</rect>';
 const dot=(cx,cy,color,tip,r=4)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+color+'" stroke="#fff" stroke-width="1.6">'+title(tip)+'</circle>';
 const describe=(p,k)=>p.label+' · '+(labels[k]||'')+' · '+(style==='share'||k&&pareto?dataNumber(k?p.ref:p.value,'%'):fmt(k?p.ref:p.value));
 const discreet=compact?4:9;
 const margin=n=>Math.min(n,Math.max(3,Math.floor(span/(compact?5.8:6.5))));
 let svg='<svg class="auto-chart" role="img" aria-label="'+esc(visualNames[style]+' · '+labels.join(' et '))+'" viewBox="0 0 '+W+' '+H+'">';
 const ticks=Math.round((high-low)/step);
 for(let i=0;i<=ticks;i++){
  const n=low+i*step;
  svg+='<path d="M'+left+' '+y(n)+'H'+right+'" stroke="var(--chart-grid)" stroke-dasharray="'+(n===0?'none':'3 5')+'"/>'+text(left-8,y(n)+4,style==='share'?dataNumber(n,'%'):small(n),'end')
 }
 if(pareto)for(const p of [0,50,100])svg+=text(right+6,bottom-(bottom-top)*p/100+4,p+' %','start');
 const blue='#508ceb';
 if(style==='scatter'){
  const lo=Math.min(...points.map(p=>p.ref),0),hi=Math.max(...points.map(p=>p.ref),0);
  const sx=v=>left+7+(right-left-14)*(v-lo)/(hi-lo||1);
  for(const v of new Set([lo,(lo+hi)/2,hi]))svg+=text(sx(v),H-8,small(v),v===hi?'end':'middle','month');
  for(const p of points)svg+=dot(sx(p.ref),y(p.value),blue,describe(p,0)+' · '+describe(p,1),5);
  labels=['X · '+labels[1],'Y · '+labels[0]]
 }else{
  const every=Math.max(1,Math.ceil(points.length/(compact?7:13)));
  points.forEach((p,i)=>{
   const cx=x(i),z=y(0),py=y(p.value);
   if(cascade){
    if(i>0)svg+='<path d="M'+(x(i-1)+width/2)+' '+y(points[i-1].to)+'H'+(cx-width/2)+'" stroke="#9facbe" stroke-dasharray="3 2"/>';
    svg+=rect(cx,y(p.from),y(p.to),width,p.total?blue:p.value<0?lineColor:barColor,p.label+' · '+fmt(p.value))
   }else if(stacks){
    svg+=rect(cx,py,z,width,barColor,describe(p,0))+rect(cx,y(p.value+p.ref),py,width,lineColor,describe(p,1))
   }else if(style==='paired'){
    svg+=rect(cx-width*.29,py,z,width*.53,barColor,describe(p,0))+rect(cx+width*.29,y(p.ref),z,width*.53,lineColor,describe(p,1))
   }else if(style==='slope'){
    svg+='<path d="M'+cx+' '+y(p.ref)+'V'+py+'" stroke="#adb9c8" stroke-width="2"/>'+dot(cx,y(p.ref),lineColor,describe(p,1))+dot(cx,py,blue,describe(p,0))
   }else if(['columns','combo','pareto'].includes(style)){
    svg+=rect(cx,py,z,width,funding&&i===points.length-1?'var(--chart-share)':barColor,describe(p,0));
    if(style==='columns'&&points.length<=discreet&&span>55)svg+=text(cx,py+(p.value>=0?-8:15),report.context.section==='comptes'?fmt(p.value):small(p.value),'middle','value')
   }
   if(i%every===0){
    const len=margin(17),s=String(p.label);
    svg+=text(cx,H-(funding?23:9),s.length>len?s.slice(0,len)+'…':s,'middle','month');
    if(funding&&report.rows[i]?.date)svg+=text(cx,H-7,String(report.rows[i].date).slice(0,4))
   }
  });
  const curves=['line','area','running'].includes(style);
  for(const k of [...(curves?[0]:[]),...(pareto||style==='combo'||curves&&withRef?[1]:[])]){
   const color=k?lineColor:blue;
   const cy=p=>pareto?bottom-(bottom-top)*p.ref/100:y(k?p.ref:p.value);
   const coords=points.map((p,i)=>x(i)+','+cy(p)).join(' ');
   if(style==='area'&&!k)svg+='<polygon points="'+x(0)+','+y(0)+' '+coords+' '+x(points.length-1)+','+y(0)+'" fill="var(--chart-bar)" fill-opacity=".72"/>';
   svg+='<polyline stroke="'+color+'" stroke-width="2.3" stroke-linejoin="round" fill="none" points="'+coords+'"/>';
   svg+=points.map((p,i)=>dot(x(i),cy(p),color,describe(p,k),points.length>20?2.5:3.7)).join('')
  }
 }
 const colors=cascade?[barColor,lineColor,blue]:['line','area','running','slope','scatter'].includes(style)?[blue,lineColor]:[barColor,lineColor];
 return visualLegend(labels,colors)+svg+'</svg>'
}

function renderFigure(report,refs){
 const style=selectedVisual(report,visualOptions(report));
 let body='';
 if(style==='timeline')body=dateFigure(report,refs);
 else if(['donut','pie','treemap','bubble'].includes(style))body=proportionalFigure(report,style);
 else if(['horizontal','rank','dots'].includes(style))body=sectorRows(report,style);
 else if(['box','hist'].includes(style))body=distributionFigure(report,style);
 else if(style==='heat')body=intensityFigure(report);
 else body=cartesianFigure(report,style);
 const pair=report.series?.every(p=>Number.isFinite(p.ref));
 const solo=pair&&!['line','area','running','combo','paired','slope','scatter','timeline'].includes(style);
 const note=solo?'<small class="viz-scope">Série représentée · '+esc(report.legend[0])+'</small>':'';
 return '<div class="plot dynamic" data-figure="'+esc(style)+'">'+body+note+'</div>'
}

// Présentation courte à partir des enregistrements, sans reconstituer de montants à partir du texte.
function reportLead(report,refs,description){
 const {section}=report.context;
 if(section==='objectifs'&&report.intro)return '<p>'+esc(report.intro)+'</p>';
 const rows=report.rows;
 if(section==='clients'&&rows[0]?.nom){
  return customerLead(report,true)
 }
 if(report.context.kind==='agent'&&description.length<290&&!report.sections)return paragraphs(description,refs,true);
 if(section==='bureaux')return marketReply(report,refs);
 if(section==='concurrents'){
  const firms=new Set(rows.map(r=>r.nom));
  return '<p>'+(firms.size>1?firms.size+' concurrents sont cités. ':'')+'Les chiffres portent sur des dates et des indicateurs différents.</p>'
 }
 if(section==='produits')return '<p>'+rows.length+' annonces de produits et de fonctionnalités sont documentées.</p>';
 if(section==='classements')return '';
 if(section==='levees'&&rows.length>1){
  const peak=rows.reduce((a,b)=>a.montant_musd>b.montant_musd?a:b);
  const share=peak.montant_musd/sum(rows,'montant_musd')*100;
  return '<p>La '+esc(peak.tour.replace(/^Série/,'série'))+' d'+(/^[aeiouéè]/.test(dateForReply(peak.date.slice(0,7)))?'’':'e ')+esc(dateForReply(peak.date.slice(0,7)))+
   ' représente <strong>'+dataNumber(Math.round(share*10)/10,'%')+'</strong> des fonds levés sur les '+rows.length+' tours documentés.'+refs.cite(peak.url)+'</p>'
 }
 if(report.context.kind==='agent'&&description.length>=290){
  if(report.series?.length)return '';
  return '<p>'+refs.inline(description.split(/\n|(?<=[.!?])\s+(?=[A-ZÀ-Ü])/)[0])+'</p>'
 }
 return description?'<p>'+refs.inline(description)+'</p>':''
}
function shortColumns(report){
 const all=[...new Set(report.rows.flatMap(row=>Object.keys(row)))];
 if(!report.context.section)return all.filter(k=>k!=='url'||report.context.kind!=='agent');
 const hidden=new Set(['fiabilite','url']);
 const order={clients:['nom','secteur','usage'],concurrents:['nom','fait','valeur','date'],
   levees:['tour','date','montant_musd','valorisation_musd']};
 const candidates=order[report.context.section]||all.filter(k=>!hidden.has(k));
 return candidates.filter(k=>all.includes(k)&&report.rows.some(r=>r[k]!=null&&r[k]!=='')); 
}
function tableGrid(report,refs){
 const aliases={montant_musd:'Montant (M$)',valorisation_musd:'Valorisation (M$)',chef_de_file:'Chef de file',
  fait:'Indicateur',annee:'Année',role:'Rôle',detail:'Détail',editeur:'Éditeur',url:'Source',nom:({clients:'Client',concurrents:'Entreprise'})[report.context.section]||'Nom'};
 const headers=shortColumns(report);
 const title=k=>Object.hasOwn(aliases,k)?aliases[k]:k.charAt(0).toUpperCase()+k.slice(1).replaceAll('_',' ');
 const rows=report.rows;
 const numeric=new Set(headers.filter(k=>rows.some(r=>r[k]!=null)&&rows.every(r=>r[k]==null||typeof r[k]==='number'||/^[+−-]?\d[\d\s.,]*\s*(?:[€$%]|M€|k€)?$/.test(r[k]))));
 const attr=k=>numeric.has(k)?' class="number"':k==='url'?' class="source-cell"':'';
 function cell(row,k){
  const v=row[k];
  if(v==null||v==='')return '—';
  if(k==='nom'&&report.context.section==='clients')return boardLink(row.etude||row.url,v);
  if(k==='url'&&(report.context.kind==='agent'||report.context.kind==='market'))return refs.cite(v)||'—';
  if(typeof v==='number')return esc(dataNumber(v));
  if(k==='date'&&/^\d{4}-\d\d(?:-\d\d)?$/.test(v)){
   const [y,m,d]=v.split('-').map(Number);
   return '<time>'+esc(new Intl.DateTimeFormat('fr',{year:'numeric',month:'short',day:d?'numeric':undefined}).format(new Date(y,m-1,d||1)))+'</time>'
  }
  return esc(v)
 }
 return '<div class="table-scroll" tabindex="0" role="region" aria-label="'+esc(report.title)+'"><table class="nexus-table"><thead><tr>'+
  headers.map(k=>'<th scope="col"'+attr(k)+'>'+esc(title(k))+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(row=>'<tr>'+headers.map(k=>'<td'+attr(k)+'>'+cell(row,k)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function linkedGroups(report,refs){
 const clients=report.context.section==='clients';
 if(!clients)return '';
 const people=[...new Map(report.rows.filter(r=>r.nom).map(r=>[r.nom,r])).values()];
 const groups=new Map();
 for(const r of people){
  const key=r.secteur||'Autres';
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(r)
 }
 return '<details class="reply-groups"><summary>'+icon('chevron-down',15)+'Voir les '+people.length+' clients par secteur</summary><dl>'+
  Array.from(groups).sort((a,b)=>b[1].length-a[1].length).map(([name,items])=>'<div><dt>'+esc(name)+'</dt><dd>'+
  items.map(r=>esc(r.nom)+refs.cite(r.url)).join(', ')+'</dd></div>').join('')+'</dl></details>'
}

function marketFacts(report,refs){
 const sections=report.sections;
 if(!sections)return '';
 const {profil=[],effectifs=[],nb_clients=[],clients=[],bureaux=[]}=sections;
 const facts=[];
 function fact(label,value,note=''){
  if(!value)return;
  facts.push('<div><dt>'+esc(label)+'</dt><dd><strong>'+esc(value)+'</strong>'+(note?'<span>'+esc(note)+'</span>':'')+'</dd></div>')
 }
 for(const [section,rows] of Object.entries(sections)){
  for(const row of rows)if(row.url)refs.add(row.url,sectionNames[section]||'')
 }
 const annual=profil.find(r=>r.champ==='arr');
 if(annual){
  const [v,...note]=String(annual.valeur).split(', ');
  fact('Revenu récurrent annuel',v,note.join(', ').replace(/^./,s=>s.toUpperCase()))
 }
 const staff=[...effectifs].reverse().find(row=>row.fiabilite==='officielle')||effectifs.at(-1);
 if(staff){
  const official=staff.fiabilite==='officielle';
  const date=dateForReply(staff.date);
  fact('Effectif',String(staff.valeur).replace(/^(\d+)\+$/,'Plus de $1')+' salariés',
   (official?'Chiffre publié par Pigment':'Estimation externe')+(date?' · '+date:''))
 }
 const accounts=[...nb_clients].reverse().find(row=>row.fiabilite==='officielle')||nb_clients.at(-1);
 if(accounts)fact('Clients',accounts.valeur.charAt(0).toUpperCase()+accounts.valeur.slice(1),
  [accounts.fiabilite==='officielle'?'Chiffre publié par Pigment':'Estimation externe',accounts.note,accounts.date].filter(Boolean).join(' · '));
 if(bureaux.length){
  const countries=new Set(bureaux.map(r=>r.pays)),hq=bureaux.find(r=>/siège/i.test(r.role));
  fact('Implantation',bureaux.length+' bureaux dans '+countries.size+' pays',hq?'Siège à '+hq.ville:'')
 }
 if(clients.length)fact('Exemples de clients',naturalList(clients.filter(c=>c.nom).slice(0,4).map(c=>c.nom)),
  'Sélection issue des annonces publiques');
 return facts.length?'<section class="market-facts"><h2>Activité et présence</h2><dl>'+facts.join('')+'</dl></section>':''
}
function competitorTable(report){
 const companies=Array.from(new Map(report.rows.map(r=>[r.nom,r.statut])));
 return '<div class="table-scroll company-table"><table class="nexus-table"><thead><tr><th>Entreprise</th><th>Statut</th><th>Repère publié</th></tr></thead><tbody>'+
  companies.map(([name,status])=>{
   const facts=report.rows.filter(r=>r.nom===name).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
   const first=facts[0];
   return '<tr><td>'+esc(name)+'</td><td>'+esc(status)+'</td><td><strong>'+esc(first.valeur)+'</strong> <span>· '+esc(String(first.date).slice(0,4))+'</span><small>'+esc(first.fait)+'</small></td></tr>'
  }).join('')+'</tbody></table></div>'
}
function relatedAnalysis(report,refs){
 if(report.context.kind!=='agent'||!report.description)return '';
 const text=serviceMessage(report.description);
 if(text.length<290&&!report.sections)return '';
 const content=paragraphs(text,refs,true);
 return '<details class="reply-groups agency-notes"><summary>'+icon('chevron-down',15)+'Lire l’analyse complète</summary><div class="reply-text">'+content+'</div></details>'
}
function fundingMetrics(report){
 if(report.context.section!=='levees'||report.rows.length<2)return report.metrics;
 const last=report.rows.at(-1);
 const items=[['Fonds documentés',dataNumber(sum(report.rows,'montant_musd'),'M$')],['Dernier tour · '+last.tour,dataNumber(last.montant_musd,'M$')]];
 if(last.valorisation_musd)items.push(['Valorisation · '+String(last.date).slice(0,4),last.valorisation_musd>=1000?
   dataNumber(last.valorisation_musd/1000,'Md$'):dataNumber(last.valorisation_musd,'M$')]);
 return items
}

function hasCompactView(report){
 if(report.context.kind!=='market'||!report.rows?.length)return false;
 const s=report.context.section;
 return ['objectifs','actualites','nb_clients','effectifs','profil'].includes(s)||s==='levees'&&report.rows.length===1
}
function shortMarketView(report,refs){
 if(!hasCompactView(report))return '';
 const {rows,context:{section}}=report;
 const fact=(label,value,note='')=>'<div class="fact"><dt>'+esc(label)+'</dt><dd><strong>'+esc(value)+'</strong>'+
  (note?'<small>'+esc(note)+'</small>':'')+'</dd></div>';
 const facts=items=>'<dl class="facts-small">'+items+'</dl>';
 if(section==='objectifs'&&report.annonce){
  const date=dateForReply(report.annonce.date);
  return '<section class="directions"><h2>'+esc(report.title)+'</h2>'+
   '<p>'+esc(report.annonce.tour)+' <span>·</span> '+esc(date)+'</p><ol>'+
   rows.map((r,i)=>'<li><span aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><div><strong>'+esc(r.priorite)+'</strong><p>'+esc(r.objectif)+'</p></div></li>').join('')+
   '</ol><small>'+esc(report.limite)+'</small></section>'
 }
 if(section==='actualites'){
  return '<div class="reply-text"><p>'+esc(report.description)+'</p></div><div class="public-docs">'+
    rows.map(r=>publicLink(r,refs)).join('')+'</div>'
 }
 if(section==='nb_clients'||section==='effectifs'){
  const r=[...rows].reverse().find(x=>x.fiabilite==='officielle')||rows.at(-1);
  const valeur=String(r.valeur).replace(/^(\d+)\+$/,'plus de $1').replace(/^./,x=>x.toUpperCase());
  const sujet=section==='nb_clients'?'Clients de Pigment':'Effectif de Pigment';
  const date=dateForReply(r.date);
  const preuve=r.fiabilite==='officielle'?'Chiffre publié par Pigment':r.url?.includes('barc.com/')?'Estimation BARC':'Estimation externe';
  return facts(fact(sujet,valeur+(section==='nb_clients'?' clients':' salariés'),[preuve,date].filter(Boolean).join(' · ')))
 }
 if(section==='levees'){
  const r=rows[0],v=r.valorisation_musd;
  return facts(fact(r.tour+' · '+dateForReply(r.date),dataNumber(r.montant_musd,'M$'),'Fonds levés')+
   (v?fact('Valorisation',v>=1000?dataNumber(v/1000,'Md$'):dataNumber(v,'M$')):''))
 }
 const profil=Object.fromEntries(rows.map(r=>[r.champ,r.valeur]));
 if(rows.length>1&&profil.fondation&&profil.fondateurs){
  return '<div class="reply-text"><p>Pigment est une '+esc(profil.activite?.toLocaleLowerCase('fr')||'plateforme de planification')+'.</p></div>'+
   facts(fact('Création',profil.fondation)+fact('Fondateurs',profil.fondateurs.split(',')[0]))
 }
 if(rows.length!==1)return '';
 const {champ,valeur,date}=rows[0];
 if(champ==='fondateurs'){
  const noms=valeur.split(',')[0].split(' et ');
  return '<div class="founders"><p>Pigment a été fondée par</p><ul>'+noms.map(nom=>{
   const initiales=nom.split(' ').map(m=>m[0]).join('').slice(0,2);
   return '<li><span aria-hidden="true">'+esc(initiales)+'</span>'+esc(nom)+'</li>'
  }).join('')+'</ul></div>'
 }
 const label={fondation:'Création de Pigment',siege:'Siège de Pigment',moteur:'Moteur de calcul',arr:'Revenu récurrent annuel'};
 if(!label[champ])return '';
 const [principal,...details]=valeur.replace(' (',', ').replace(/\)$/,'').split(', ');
 return facts(fact(label[champ],principal,details.join(', ')||(champ==='arr'?dateForReply(date):'')))
}
function publicLink(item,refs){
 const url=publicationURL(item.url);
 if(!url)return '';
 const name=item.titre||item.nom||url.host;
 refs.add(url.href,name);
 return '<a href="'+esc(url.href)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+
  '<svg width="12" height="12" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13 13 3M4 3h9v9"/></svg></a>'
}
function relatedLinks(related,refs){
 return '<details class="reply-groups"><summary>'+icon('chevron-down',15)+esc(related.label)+'</summary>'+
  '<div class="public-docs">'+related.items.map(item=>publicLink(item,refs)).join('')+'</div></details>'
}
