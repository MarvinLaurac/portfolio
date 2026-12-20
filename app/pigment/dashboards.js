// Les aperçus lisent le dossier public uniquement à l'ouverture du menu.
// Aucun message, fichier, ni appel d'agent n'est envoyé pour construire la galerie.
const boardTitles={clients:'Revenus par client',marche:'Références clients',concurrence:'Concurrence'};
let previewController;
function stopBoardPreviews(){previewController?.abort();previewController=null}
function boardChoice(item,index){
 return '<button type="button" class="board-option" id="choice'+index+'" role="option" data-i="'+index+'" aria-selected="false">'+
  '<span class="board-option-title">'+esc(boardTitles[item.key])+icon('arrow-right',15)+'</span>'+
  '<span class="preview-content" data-preview="'+item.key+'"><span class="preview-wait">Lecture des données…</span></span></button>'
}
function loadBoardPreviews(options){
 const controller=previewController=new AbortController();
 for(const item of options){
  const node=popup.querySelector('[data-preview="'+item.key+'"]');
  if(!node)continue;
  if(!selected.has('marche')||outages.has('marche')){node.textContent='Publications indisponibles';continue}
  const text=withYears(commands.find(c=>c[0]===item.key)[3]);
  const payload=questionPayload(text);
  workspace('ask',payload,controller.signal).then(data=>{
   if(controller.signal.aborted||!node.isConnected)return;
   node.innerHTML=previewChart(item.key,data);
   node.dataset.ready='true';
   item.preview={request:JSON.stringify(payload),answer:data,at:Date.now()}
  }).catch(()=>{if(!controller.signal.aborted)node.textContent='Ouvrir pour actualiser'})
 }
}
function previewChart(key,r){
 const svg=shapes=>'<svg aria-hidden="true" viewBox="0 0 168 52" class="preview-chart">'+shapes+'</svg>';
 const info=(amount,label,shapes)=>'<span class="preview-copy"><b>'+esc(amount)+'</b><span>'+esc(label)+'</span></span>'+svg(shapes);
 if(key==='clients'){
  const p=r.portefeuille,values=projectPortfolio(p).map(row=>row.planned);
  let cumulative=0;
  const bars=values.map((v,i)=>{
   cumulative+=v;
   const h=cumulative/(Number(r.projection.revenus)||1)*48;
   return '<rect x="'+(i*14+1)+'" width="10" y="'+(51-h)+'" height="'+h+'" fill="'+(i===11?'var(--chart-share)':'var(--chart-bar)')+'"/>'
  }).join('');
  return info(boardMoney(Number(r.projection.revenus),'$'),'Simulation '+F()+' · cumul',bars)
 }
 if(key==='marche'){
  const pts=r.series.slice(0,5);
  const bars=pts.map((v,i)=>'<rect x="0" y="'+(i*11+1)+'" width="'+(164*v.value/pts[0].value)+'" height="7" fill="'+(i?'var(--chart-bar)':'var(--chart-share)')+'"/>').join('');
  return info(r.rows.length+' noms',r.series.length+' secteurs représentés',bars)
 }
 const n=r.comparison.length,l=r.comparison.filter(c=>c.position==='Leader').length;
 const segments='<circle cx="26" cy="26" r="20" stroke="var(--chart-line)" stroke-width="9" fill="none"/>'+
   '<circle cx="26" cy="26" r="20" fill="none" stroke="var(--chart-share)" stroke-width="9" transform="rotate(-90 26 26)" pathLength="100" stroke-dasharray="'+l/n*100+' 100"/>';
 return info(n+' éditeurs','Gartner '+r.edition+' · dont Pigment',segments+
  [[l+' leaders','var(--chart-share)'],[(n-l)+' visionnaires','var(--chart-line)']].map(([label,color],i)=>
  '<circle cx="65" cy="'+(15+i*21)+'" r="3" fill="'+color+'"/><text x="74" y="'+(19+i*21)+'" font-size="12" fill="var(--answer-copy)">'+label+'</text>').join(''))
}

function hasBoard(r){
 return (r.context?.dataset||r.context?.kind)==='market'&&(
  r.context.section==='clients'&&r.series?.length>0&&r.rows?.length>0||
  r.context.section==='concurrents'&&r.comparison?.length>1)
}
function boardMoney(value,symbol){
 const magnitude=Math.abs(value);
 const scale=magnitude>=1e9?1e9:magnitude>=1e6?1e6:magnitude>=1000?1000:1;
 return dataNumber(value/scale,({1:'',1000:'k',1000000:'M',1000000000:'Md'})[scale]+symbol)
}
function projectPortfolio(p){
 return Array.from({length:12},(_,i)=>{
  const active=p.count+(p.added-p.lost)*(i+.5)/12;
  return {month:i+1,planned:p.annual*active/12,reference:p.annual*p.count/12,active}
 })
}
function boardLink(url,label,description=''){
 const safe=publicationURL(url);
 return safe?'<a href="'+esc(safe.href)+'" target="_blank" rel="noopener noreferrer"'+
  (description?' aria-label="'+esc(description)+'"':'')+'>'+esc(label)+'</a>':esc(label)
}
function boardSelect(attr,name,items,active){
 return '<label class="board-select"><select aria-label="'+esc(name)+'" data-'+attr+'>'+
  items.map(([id,text])=>'<option value="'+esc(id)+'"'+(String(id)===String(active)?' selected':'')+'>'+esc(text)+'</option>').join('')+
  '</select>'+icon('chevron-down',13)+'</label>'
}
function boardTable(head,rows,label,extra=''){
 return '<div class="board-table '+extra+'"><table class="nexus-table" aria-label="'+esc(label)+'"><thead><tr>'+
  head.map(s=>'<th scope="col">'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>'
}
function customerLead(report,detail=false){
 const r=report.estimate,all=report.rows;
 const names=all.filter(row=>row.date).slice(0,3).map(row=>row.nom);
 const who=r?.url?.includes('barc.com/')?'BARC estime que ':r?.fiabilite==='officielle'?'Selon ses publications, ':'Selon les estimations disponibles, ';
 const total=r?who+'Pigment compte <strong>'+esc(r.valeur)+' clients</strong> en '+esc(r.date)+'. ':'';
 const examples=names.length?' '+esc(naturalList(names))+' en font partie.':'';
 return '<p>'+total+(detail?' Les documents citent '+all.length+' organisations par leur nom.':'')+examples+'</p>'
}
function customerBoard(r){
 const list=r.series;
 return '<section class="board accounts-board"><div class="sales-heading nexus-head viz-head"><h1>Clients de Pigment</h1>'+
  customerLead(r)+'</div>'+metrics(r.metrics.length?r.metrics:[['Noms identifiés',r.rows.length],['Secteurs',list.length]])+
  '<div class="board-heading"><h2>Les '+r.rows.length+' références par secteur</h2><button type="button" data-more-sectors aria-expanded="false">Voir tout</button></div>'+
  '<div class="sector-list" data-figure="rank">'+list.map(({label,value},i)=>
   '<button type="button" data-sector="'+esc(label)+'" aria-pressed="false"'+(i>=5?' hidden':'')+'><span>'+esc(label)+'</span>'+
   '<span class="sector-track"><i style="width:'+100*value/list[0].value+'%"></i></span><b>'+value+'</b><small>'+dataNumber(Math.round(1000*value/r.rows.length)/10,'%')+'</small></button>'
  ).join('')+'</div><div class="board-heading directory-tools"><h2>Annuaire</h2><label class="board-search">'+icon('search',15)+
  '<input type="search" data-find-client placeholder="Rechercher un client" aria-label="Rechercher un client ou un usage"></label>'+
  boardSelect('sector-filter','Filtrer par secteur',[['','Tous les secteurs'],...list.map(s=>[s.label,s.label])],'')+'</div>'+
  '<div data-directory>'+directory(r,'','',0)+'</div><details class="reply-groups"><summary>'+icon('chevron-down',14)+
  'Périmètre des données</summary><p>Les annonces et les études de cas sont regroupées par organisation. Les récits anonymes et les podcasts sont exclus. Les pourcentages décrivent cet échantillon, qui peut différer de la clientèle mondiale.</p></details></section>'
}
function directory(r,search,sector,page){
 const key=s=>clean(s).replace(/[^a-z0-9]/g,'');
 const list=r.rows.filter(c=>(!sector||c.secteur===sector)&&key([c.nom,c.secteur,c.usage].join(' ')).includes(key(search)));
 const size=6,first=page*size;
 current.exportRows=list.map(c=>({Organisation:c.nom,Secteur:c.secteur,Usage:c.usage||c.detail||'',Source:c.etude||c.url}));
 if(!list.length)return '<p class="board-note" role="status">Aucune référence avec ces filtres.</p>';
 const rows=list.slice(first,first+size).map(c=>{
  const label=c.etude?'Étude de cas':c.fiabilite==='presse'?'Presse':'Annonce';
  const usage=c.usage||c.detail;
  return '<tr><td>'+esc(c.nom)+(usage?'<small>'+esc(usage)+'</small>':'')+'</td><td>'+esc(c.secteur)+'</td><td>'+esc(usage||'—')+'</td><td>'+
   boardLink(c.etude||c.url,label,label+' · '+c.nom)+'</td></tr>'
 }).join('');
 return boardTable(['Organisation','Secteur','Usage documenté','Publication'],rows,'Références clients','directory')+
  '<div class="directory-pages"><span role="status">'+(first+1)+'–'+Math.min(first+size,list.length)+' sur '+list.length+'</span>'+
  '<button type="button" aria-label="Page précédente" data-page="'+(page-1)+'"'+(page===0?' disabled':'')+'>'+icon('arrow-right',15)+'</button>'+
  '<button type="button" aria-label="Page suivante" data-page="'+(page+1)+'"'+(first+size>=list.length?' disabled':'')+'>'+icon('arrow-right',15)+'</button></div>'
}

function competitionBoard(r){
 const names=r.comparison.map(c=>c.nom),peers=names.filter(s=>s!=='Pigment');
 const group=r.comparison.find(c=>c.nom==='Pigment')?.position;
 const similar=r.comparison.filter(c=>c.nom!=='Pigment'&&c.position===group).map(c=>c.nom);
 const intro=similar.length?'Pigment et '+esc(naturalList(similar))+' figurent dans la catégorie <strong>'+esc(group)+'</strong>. ':
  'Comparaison de Pigment avec '+esc(naturalList(peers))+'. ';
 const rows=r.comparison.map(c=>'<tr><td>'+boardLink(c.url,c.nom)+'</td><td><span class="peer-key'+(c.position==='Visionnaire'?' variant':'')+'">'+
  esc(c.position)+'</span></td><td>'+esc(c.usage)+'</td></tr>').join('');
 const annual=r.accountsByFirm||{},firms=Object.keys(annual).sort((a,b)=>annual[b].at(-1).fin.localeCompare(annual[a].at(-1).fin));
 const selector=boardSelect('firm','Comptes du groupe',firms.map(name=>[name,name]),firms[0]);
 const select=boardSelect('peer','Choisir un concurrent',[['','Tous les concurrents'],...peers.map(name=>[name,name])],'');
 current.exportRows=r.comparison.map(c=>({Solution:c.nom,['Gartner '+r.edition]:c.position,Usage:c.usage,Source:c.url}));
 return '<section class="board peers-board"><div class="sales-heading nexus-head viz-head"><h1>Concurrents de Pigment</h1><p>'+intro+
  'La comparaison couvre '+peers.length+' '+(peers.length===1?'alternative':'alternatives')+' en planification financière.</p></div>'+
  metrics(r.metrics)+'<div class="board-heading"><h2>Positionnement des solutions</h2>'+select+'</div>'+
  boardTable(['Solution','Gartner '+r.edition,'Exemple d’usage'],rows,'Solutions de planification financière','peers')+
  '<p class="board-note">Catégories du Magic Quadrant pour la planification financière. Chaque nom renvoie à la publication de l’éditeur.</p>'+
  (firms.length?'<div class="board-heading"><h2>Chiffre d’affaires du groupe</h2>'+selector+'</div><div data-statements>'+
   annualFigure(r,firms[0])+'</div>':'')+
  '<details class="reply-groups"><summary>'+icon('chevron-down',14)+'Autres repères publiés</summary>'+
  boardTable(['Éditeur','Indicateur','Valeur','Date'],r.rows.map(c=>'<tr><td>'+esc(c.nom)+'</td><td>'+esc(c.fait)+'</td><td>'+
    boardLink(c.url,c.valeur)+'</td><td>'+esc(dateForReply(c.date))+'</td></tr>').join(''),'Repères historiques','other-facts')+'</details></section>'
}
function annualFigure(report,name){
 const rows=report.accountsByFirm[name];
 const last=rows.at(-1),prev=rows.at(-2);
 const change=prev?.usd&&Number(last.fin.slice(0,4))-Number(prev.fin.slice(0,4))===1?pct(last.usd/prev.usd-1):'';
 const unit=last.usd>=1e9?'Md$':'M$',factor=last.usd>=1e9?1e9:1e6;
 const series=rows.map(r=>({label:r.fin.slice(0,4),value:r.usd/factor}));
 const graph=cartesianFigure({context:{section:'comptes'},series,legend:[name+' · '+unit],unit},'columns');
 return '<div class="statement-value"><b>'+boardMoney(last.usd,'$')+'</b>'+
  (change?'<span>'+esc(change)+' sur un an</span>':'')+'</div><div class="plot dynamic" data-figure="columns">'+graph+'</div>'+
  '<p class="board-note">'+esc(name)+' · Ensemble des activités du groupe. Dernier exercice disponible clos le '+esc(dateForReply(last.fin))+
  '. '+boardLink(last.url,'Rapport annuel SEC')+'</p>'+
  '<details class="reply-groups"><summary>'+icon('chevron-down',14)+'Détail annuel et rapports SEC</summary>'+
  boardTable(['Clôture','Chiffre d’affaires','Variation'],rows.map((r,i)=>{
   const prev=rows[i-1];
   const diff=prev?.usd&&Number(r.fin.slice(0,4))-Number(prev.fin.slice(0,4))===1?pct(r.usd/prev.usd-1):'—';
   return '<tr><td>'+boardLink(r.url,dateForReply(r.fin))+'</td><td>'+dataNumber(r.usd,'$')+'</td><td>'+diff+'</td></tr>'
  }).join(''),'Comptes de '+name,'statements')+'</details>'
}
function bindBoards(host){
 const filter=(page=0)=>{
  const search=host.querySelector('[data-find-client]').value;
  const sector=host.querySelector('[data-sector-filter]').value;
  host.querySelectorAll('[data-sector]').forEach(b=>b.setAttribute('aria-pressed',String(sector===b.dataset.sector)));
  host.querySelector('[data-directory]').innerHTML=directory(current.report,search,sector,page);
  const exp=host.querySelector('[data-do="export"]');
  if(exp){exp.hidden=!current.exportRows.length;exp.textContent=search||sector?'Exporter la sélection':'Exporter en CSV'}
 };
 host.addEventListener('input',e=>{if(e.target.matches('[data-find-client]'))filter()});
 host.addEventListener('change',e=>{
  const el=e.target;
  if(el.matches('[data-sector-filter]'))filter();
  if(el.matches('[data-firm]'))host.querySelector('[data-statements]').innerHTML=annualFigure(current.report,el.value);
  if(el.matches('[data-peer]')){
   const r=current.report;
   host.querySelectorAll('.peers tbody tr').forEach((row,i)=>{row.hidden=!!el.value&&i!==0&&r.comparison[i].nom!==el.value});
   current.exportRows=r.comparison.filter(c=>!el.value||c.nom==='Pigment'||c.nom===el.value).map(c=>({Solution:c.nom,['Gartner '+r.edition]:c.position,Usage:c.usage,Source:c.url}));
   const firm=host.querySelector('[data-firm]');
   if(firm){
    const match=Object.keys(r.accountsByFirm).find(n=>el.value.startsWith(n));
    firm.closest('.board-heading').hidden=!!el.value&&!match;
    const plot=host.querySelector('[data-statements]');
    if(el.value&&!match)plot.innerHTML='<p class="board-note">Aucune série annuelle comparable dans les comptes SEC consultés pour '+esc(el.value)+'.</p>';
    else{if(match)firm.value=match;plot.innerHTML=annualFigure(r,firm.value)}
   }
  }
  if(el.matches('[data-cadence]')){
   current.cadence=el.value;
   host.querySelector('[data-forecast-figure]').innerHTML=forecastFigure(current)
  }
 });
 host.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-more-sectors')){
   const open=b.getAttribute('aria-expanded')!=='true';
   host.querySelectorAll('[data-sector]').forEach((n,i)=>n.hidden=!open&&i>=5);
   b.setAttribute('aria-expanded',String(open));
   b.textContent=open?'Réduire':'Voir tout'
  }
  if(b.hasAttribute('data-sector')){
   const select=host.querySelector('[data-sector-filter]');
   select.value=select.value===b.dataset.sector?'':b.dataset.sector;
   host.querySelector('[data-find-client]').value='';
   filter()
  }
  if(b.hasAttribute('data-page')){
   filter(Number(b.dataset.page));
   host.querySelector('.directory-tools').scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'})
  }
  if(b.hasAttribute('data-model')){
   const p=current.report.portefeuille;
   const patch=forecastScenarios(p)[+b.dataset.model].params;
   current.report={...current.report,portefeuille:{...p,...patch}};
   current.originalReport=current.report;
   display();
   host.querySelector('[data-model="'+b.dataset.model+'"]')?.focus({preventScroll:true})
  }
 })
}


function forecastScenarios(p){
 // Les trois options ne modifient que les entrées et les départs. Le montant contractuel reste éditable.
 return [{label:'Stable',params:{added:0,lost:0}},
         {label:'Prudent',params:{added:0,lost:Math.round(p.count*.05)}},
         {label:'Expansion',params:{added:Math.round(p.count*.10),lost:0}}]
}
function forecastFigure(item){
 const symbol=item.report.currency==='USD'?'$':'€',monthly=item.cadence==='month';
 let total=0,base=0;
 const pts=item.clientSeries.map((s,i)=>{
  total+=s.value;base+=s.ref||0;
  return {label:names[i],value:monthly?s.value:total,ref:s.ref==null?undefined:monthly?s.ref:base}
 });
 const compare=pts.some(s=>Number.isFinite(s.ref)&&Math.abs(s.ref-s.value)>.005);
 const unit=Math.max(...pts.map(row=>Math.max(row.value,compare?row.ref:0)));
 const factor=unit>=1e9?1e9:unit>=1e6?1e6:unit>=1000?1000:1;
 const series=pts.map(p=>({label:p.label,value:p.value/factor,ref:compare?p.ref/factor:undefined}));
 const legend=[monthly?'Revenus mensuels':'Revenus cumulés','À clientèle constante'];
 const context={section:'forecast'};
 const view=compare?'combo':'columns';
 return '<div class="plot dynamic" data-figure="'+view+'">'+cartesianFigure({context,series,legend,unit:({1:'',1000:'k',1000000:'M',1000000000:'Md'})[factor]+symbol},view)+'</div>'
}
function forecastDetail(item,rows,scope){
 const p=item.report.portefeuille;
 const symbol=item.report.currency==='USD'?'$':'€';
 const price=v=>boardMoney(v,symbol);
 const cad=boardSelect('cadence','Affichage des revenus',[['year','Cumul annuel'],['month','Par mois']],item.cadence||'year');
 const quarters=Array.from({length:4},(_,q)=>{
  const months=rows.slice(3*q,3*q+3),toDate=rows.slice(0,3*q+3);
  const mean=sum(months,'active')/3;
  return '<tr><td>T'+(q+1)+'</td><td>'+dataNumber(mean)+'</td><td>'+price(sum(months,'planned'))+'</td><td>'+price(sum(toDate,'planned'))+'</td></tr>'
 }).join('');
 let html='<div class="board-heading"><h2>Trajectoire des revenus</h2>'+cad+'</div><div data-forecast-figure>'+forecastFigure(item)+'</div>';
 if(p){
  const net=p.added-p.lost,delta=net*p.annual/2;
  html+='<p class="board-note">'+(net?'<strong>'+(net>0?'+':'')+fmt.format(net)+' clients nets</strong> à la clôture, soit '+(delta>0?'+':'')+price(delta)+' de revenus sur l’année par rapport au scénario stable.':
   'Le portefeuille reste stable en nombre. Le revenu mensuel moyen est de <strong>'+price(sum(rows,'planned')/12)+'</strong>.')+'</p>'
 }
 html+='<div class="board-heading"><h2>Résultats trimestriels</h2><span>'+F()+' · '+esc(item.report.currency)+'</span></div>'+
  boardTable(['Période','Clients moyens','Revenus','Cumul'],quarters,'Revenus et clientèle par trimestre','quarterly');
 if(scope){
  const byName=new Map();
  for(const c of scope)byName.set(c.client,(byName.get(c.client)||0)+c.annual*(c.end-c.start+1)/12);
  html+='<div class="board-heading"><h2>Revenus par client</h2></div>'+boardTable(['Client','Revenus sur l’année','Part du total'],
   [...byName.entries()].sort((a,b)=>b[1]-a[1]).map(([client,rev])=>'<tr><td>'+esc(client)+'</td><td>'+dataNumber(rev,symbol)+'</td><td>'+
      (sum(rows,'planned')?dataNumber(100*rev/sum(rows,'planned'),'%'):'—')+'</td></tr>').join(''),'Revenus par client','statements')
 }
 return html
}
function forecastControls(p){
 const inputs=[['count','Clients au départ',1,1e6],['annual','Contrat annuel moyen ($)',0,1e9],['added','Nouveaux clients',0,1e6],['lost','Départs',0,p.count]];
 const scenarios=forecastScenarios(p).map(({label,params},i)=>{
  const net=params.added-params.lost,active=p.added===params.added&&p.lost===params.lost;
  return '<button type="button" data-model="'+i+'" aria-pressed="'+active+'"><span>'+label+'</span>'+
   '<b>'+boardMoney((p.count+net/2)*p.annual,'$')+'</b><small>'+(net?(net>0?'+':'')+fmt.format(net)+' client'+(Math.abs(net)===1?'':'s'):'Sans variation')+'</small></button>'
 }).join('');
 return '<div class="board-heading"><h2>Scénarios de revenus</h2><span>Hypothèses modifiables</span></div><div class="forecast-options">'+scenarios+'</div>'+
  '<div class="client-fields">'+inputs.map(([k,label,min,max])=>'<label>'+label+'<input type="number" step="'+(k==='annual'?'0.01':'1')+'" min="'+min+'" max="'+max+'" value="'+(k==='annual'?Number(p[k].toFixed(2)):p[k])+'" data-portfolio="'+k+'"></label>').join('')+'</div>'
}

// Une seule instance des contrôles et des filtres, même pendant la lecture agrandie.
function mountBoardZoom(host){
 const heading=host.querySelector('.board .viz-head');
 if(!heading)return;
 const toggle=document.createElement('button');
 toggle.type='button';
 toggle.dataset.enlarge='';
 toggle.title='Agrandir le tableau de bord';
 toggle.setAttribute('aria-label',toggle.title);
 toggle.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg>';
 heading.prepend(toggle);
 toggle.addEventListener('click',()=>{
  const dialog=document.createElement('dialog');
  dialog.className='board-reader';
  dialog.setAttribute('aria-label',heading.querySelector('h1').textContent);
  const marker=document.createComment('Emplacement dans le fil');
  host.before(marker);
  const scroll=chatArea.scrollTop;
  dialog.innerHTML='<div class="reader-tools"><span>Tableau de bord</span><button type="button" aria-label="Retour à la discussion">Fermer '+icon('x',16)+'</button></div>';
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{
   marker.replaceWith(host);dialog.remove();
   chatArea.scrollTop=scroll;
   host.querySelector('[data-enlarge]')?.focus({preventScroll:true})
  },{once:true});
  document.body.append(dialog);dialog.append(host);dialog.showModal()
 })
}
