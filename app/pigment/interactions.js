// Interactions locales du chat. L'état des conversations ne quitte pas cet onglet.
const gestures=(()=>{
 const easeOut='cubic-bezier(.2,.8,.25,1)';
 let identity=null,sequenceStart=0,searching=null;
 const role=value=>agents.find(a=>a.tag.toLowerCase()===String(value||'').toLowerCase());
 const mention=value=>role(value?.trim().match(/^@(data|finance|planning)\b/i)?.[1]);
 function syncIdentity(){
  const agent=run?searching:(mention(entry.value)||role(current?.persona));
  if(agent===identity)return;
  identity=agent;sequenceStart=now();
  const logo=$('#logo');
  logo.setAttribute('aria-label',agent?.label||productName);
  layers.forEach(({path},i)=>path.setAttribute('fill',agent?.palette[i]||petals[i].hex))
 }

 // Flux de lecture. Les montants ne sont dessinés qu'après la réponse du moteur.
 const readings=new Map();
 let explicitAgent=null;
 function startSearch(question){
  readings.clear();
  explicitAgent=mention(question);
  searching=explicitAgent;sequenceStart=now();
  return productName
 }
 function trackRead(row){
  const key=row.index??[row.tool,row.document,row.location].join('|');
  readings.set(key,row);
  const completed=[...readings.values()].filter(r=>r.ok&&!r.pending);
  const analysis=completed.length>1&&![...readings.values()].some(r=>r.pending);
  searching=explicitAgent||role(analysis?'Finance':'Data');
  syncIdentity();
  const panel=$('#reading');
  const docs=[...readings.values()].filter(r=>r.document);
  if(!docs.length)return;
  const monthly=docs.some(r=>['budget_mensuel','ventes_mensuelles'].includes(r.tool));
  const title=monthly?'Ventes et objectifs':project===0?'Analyse de la marge':'Sources consultées';
  const display=docs.slice(-4);
  panel.innerHTML='<h2>'+esc(title)+'</h2><div class="read-list">'+display.map(r=>readingMarkup(r,true)).join('')+'</div>'+
   '<div class="read-task"><strong>'+esc(searching?.label||productName)+'</strong><span>'+
   (row.pending?'Lecture des données':!row.ok?'Vérification de la source':analysis?'Rapprochement des données':'Vérification des données')+'</span></div>';
  panel.dataset.agent=searching?.tag||'';
  activity.replaceChildren()
 }
 function clearRead(){
  readings.clear();$('#reading').replaceChildren()
 }
 let settleChart=()=>{};
 function finishRead(item){
  clearRead();
  if(reduced.matches||item.unavailable||itemMissing(item).length)return;
  const readingsForAnswer=readingRows(item.report).filter(r=>r.ok);
  const plot=result.querySelector('.monthly-body .chart,[data-figure="combo"] .auto-chart,[data-figure="columns"] .auto-chart');
  const stats=result.querySelector(':scope > .metrics,[data-display="chart"] > .metrics');
  if(!plot||!stats||!readingsForAnswer.length)return;
  const wrap=document.createElement('div');
  wrap.className='read-handoff';
  wrap.setAttribute('aria-hidden','true');
  wrap.innerHTML=readingsForAnswer.slice(0,2).map(row=>readingMarkup(row,true)).join('');
  stats.before(wrap);
  const frame=plot.parentElement;
  [...plot.querySelectorAll('rect')].forEach((el,i)=>el.style.setProperty('--bar',Math.min(i,11)));
  [...plot.querySelectorAll('circle')].forEach((el,i)=>el.style.setProperty('--point',Math.min(i,11)));
  frame.classList.add('building');
  const phase=document.createElement('div');
  phase.className='read-task';
  phase.dataset.agent=role(item.persona)?.tag||(project===2?'Data':'Finance');
  phase.innerHTML='<strong>'+esc(phase.dataset.agent)+'</strong><span>'+
   (project===2?'Analyse des publications':item.type==='forecast'?'Projection des revenus':item.ids.includes('budget')&&item.ids.includes('sales')?'Comparaison des ventes et des objectifs':'Analyse mensuelle')+'</span>';
  wrap.style.height=stats.offsetHeight+'px';
  stats.hidden=true;
  const footer=result.querySelector(':scope > .line:last-of-type,[data-display="chart"] > .reply-footer');
  if(footer)footer.before(phase);else frame.after(phase);
  const release=()=>{
   if(!wrap.isConnected)return;
   wrap.remove();phase.remove();stats.hidden=false;
   stats.animate([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:170,easing:easeOut})
  };
  settleChart=release;
  window.setTimeout(()=>{release();if(settleChart===release)settleChart=()=>{}},1530);
  // Les commandes restent actives pendant la révélation du graphique.
  wrap.addEventListener('pointerdown',release,{once:true})
 }
 function agentPose(){
  if(!identity||mode==='listen')return null;
  const root=[0,0,0,1,1];
  const parts=petals.map(p=>[p.cx,p.cy,0,1,1,1,1,0]);
  const elapsed=now()-sequenceStart;
  const t=run?elapsed%1.65:elapsed;
  if(!reduced.matches&&t<1.6){
   const pulse=Math.sin(Math.PI*Math.min(1,t/1.48))**2;
   if(identity.tag==='Finance'){
    // Les deux côtés s'équilibrent autour du centre du logo.
    const sway=Math.sin(t*Math.PI*2/1.48)*pulse;
    root[2]=9*sway;parts[0][1]+=16*sway;parts[2][1]-=16*sway
   }else if(identity.tag==='Planning'){
    parts.forEach((v,i)=>{
     const open=Math.sin(Math.min(1,Math.max(0,(t-i*.075)/1.32))*Math.PI)**2;
     v[0]+=open*[-19,4,27][i];v[1]+=open*[8,-29,11][i];v[2]+=open*[8,-4,-12][i]
    })
   }else{
    parts.forEach((v,i)=>{
     const moment=Math.min(1,Math.max(0,(t-i*.16)/.8));
     const distance=Math.sin(Math.PI*moment)**2;
     v[0]+=distance*[-27,0,27][i];v[1]+=distance*[10,-27,10][i];
     v[3]=v[4]=1-distance*.09
    })
   }
  }
  if(liveTyping&&!reduced.matches)parts.forEach((v,i)=>{
   const age=now()-lastKeys[i];
   if(age>=0&&age<.29)v[1]-=11*Math.sin(age*Math.PI/.29)
  });
  return {root,parts}
 }
 function arrive(){
  let origin;
  try{
   origin=JSON.parse(sessionStorage.getItem('pigment-entry'));
   sessionStorage.removeItem('pigment-entry')
  }catch{return}

  if(!origin||reduced.matches||Date.now()-origin.at>6000||
    ![origin.left,origin.top,origin.width,origin.height,origin.at].every(Number.isFinite)||origin.width<=0)return;
  switchState('idle','',true);
  const target=compose.getBoundingClientRect();
  if(!target.width)return;
  const paper=document.createElement('span');
  paper.className='ticket-entry';paper.setAttribute('aria-hidden','true');
  for(const height of [8,13,11,17,14,20,24]){
   const bar=document.createElement('i');bar.style.height=height+'px';paper.append(bar)
  }
  document.body.append(paper);
  const px=(left,top,width,height)=>({left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
  const arrival=paper.animate([
   {...px(origin.left,origin.top,origin.width,origin.height),opacity:1},
   {...px(target.left,target.top,target.width,target.height),opacity:1,offset:.77},
   {...px(target.left,target.top,target.width,target.height),opacity:0}
  ],{duration:445,easing:'cubic-bezier(.27,.58,.23,1)',fill:'both'});
  arrival.finished.then(()=>paper.remove(),()=>paper.remove());
  const animated=[arrival];
  for(const bar of paper.children) animated.push(bar.animate([{opacity:1},{opacity:0}],{delay:60,duration:130,fill:'forwards'}));
  for(const [el,delay] of [[$('#turn .identity'),145],[starters,185],[compose,190],[$('.sessions'),215],[$('header'),90]]){
   animated.push(el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],
     {duration:230,delay,easing:easeOut,fill:'backwards'}))
  }
  const end=new AbortController();
  const cancel=()=>{end.abort();for(const a of animated)a.cancel()};
  for(const event of ['pointerdown','keydown','resize'])window.addEventListener(event,cancel,{once:true,signal:end.signal});
  setTimeout(()=>end.abort(),500)
 }
 function foldFiles(start){
  if(reduced.matches)return;
  [...$('#chips').children].slice(start).forEach((el,i)=>{
   el.animate([{opacity:0,transform:'perspective(220px) rotateX(-54deg) translateY(3px)'},{opacity:1,transform:'none'}],{duration:285,delay:55*i,fill:'backwards',easing:easeOut});
   el.querySelector('svg path:nth-child(2)')?.animate([{transform:'scale(.05)'},{transform:'scale(1)'}],{duration:325,delay:55*i,fill:'backwards',easing:easeOut})
  })
 }
 function commandPalette(){
  const open=$('#commands-button'),dialog=$('#commands-dialog'),input=$('#command-search'),list=$('#command-results');
  const shortcut=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K';
  open.innerHTML=icon('search',16)+'<kbd>'+shortcut+'</kbd>';
  open.title='Commandes rapides · '+shortcut;
  input.insertAdjacentHTML('beforebegin',icon('search',19));
  let choices=[],activeIndex=0;
  function choicesForDraft(){
   const rows=[];
   function add(section,label,detail,mark,select,keywords=''){
    rows.push({section,label,detail,mark,select,index:clean([section,label,detail,keywords].join(' '))})
   }
   for(const [key,label,pic,prompt] of availableTools()){
    if(key==='slack'&&!current?.report?.transport)continue;
    add('Outils',label,'/'+key,menuIcon({pic},'tools'),()=>{
     if(!prompt)return utility(key);
     const draft=entry.value.trim().replace(/^\/\w*\s*/,'');
     textInput([draft,withYears(prompt)].filter(Boolean).join(' '));press()
    },prompt)
   }
   for(const a of agents)add('Agents',a.label,'@'+a.tag,agentMark(a.palette),()=>{
    textInput('@'+a.tag+' '+entry.value.replace(/^\s*@(data|finance|planning)\b\s*/i,''));press()
   },a.mission);
   add('Espace de travail','Nouvelle conversation','',icon('plus',18),()=>changeThread());
   add('Espace de travail','Connexions et sources','/connect',icon('database',18),openConnections);
   if(current?.exportRows?.length&&!current.unavailable)add('Espace de travail','Exporter en CSV','/export',icon('download',18),()=>exportData());
   dossiers.forEach((d,i)=>{
    if(!d.missing&&i!==project)add('Dossiers',d.label,'',menuIcon({folder:d.id},'projects'),()=>selectProject(i))
   });
   for(const n of recentThreads){
    if(n.id!==book().active)add('Discussions',n.title,'',icon('history',18),()=>changeThread(n.id),n.index)
   }
   return rows
  }
  function focusRow(index,scroll=true){
   if(!choices.length)return;
   activeIndex=(index+choices.length)%choices.length;
   list.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-selected',String(i===activeIndex)));
   const row=$('#cmd-'+activeIndex);
   input.setAttribute('aria-activedescendant',row.id);
   if(scroll)row.scrollIntoView({block:'nearest'})
  }
  function render(){
   const terms=clean(input.value).split(/\s+/).filter(Boolean);
   choices=choicesForDraft().filter(row=>terms.every(t=>row.index.includes(t)));
   let section='';
   list.innerHTML=choices.map(({section:group,label,detail,mark},i)=>{
    const heading=section===group?'':'<div role="presentation" class="command-heading">'+esc(group)+'</div>';
    section=group;
    return heading+'<button type="button" role="option" tabindex="-1" id="cmd-'+i+'" data-choice="'+i+'">'+mark+
     '<span class="clip">'+esc(label)+'</span><small>'+esc(detail)+'</small></button>'
   }).join('')||'<p role="status">Aucun résultat dans ce dossier.</p>';
   list.scrollTop=0;input.removeAttribute('aria-activedescendant');focusRow(0,false)
  }
  function show(){
   if(dialog.open){dialog.close();return}
   if(run||spoken){hint.textContent=run?'Une réponse est en cours.':'Terminez la dictée avant d’ouvrir les commandes.';return}
   hidePeek();closeConnections();closeMenu();hideThreads();toggleOptions(false);hideSelection();
   input.value='';render();dialog.showModal();input.focus({preventScroll:true})
  }
  function chooseRow(i){
   if(!choices[i])return;
   dialog.close();choices[i].select()
  }
  open.addEventListener('click',show);
  document.addEventListener('keydown',e=>{
   if(e.isComposing||e.altKey||e.shiftKey||!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=='k')return;
   if(document.querySelector('dialog[open]:not(#commands-dialog)'))return;
   e.preventDefault();e.stopPropagation();if(!e.repeat)show()
  },true);
  dialog.addEventListener('keydown',e=>{
   e.stopPropagation();
   if(e.isComposing)return;
   if(e.key==='Escape'){e.preventDefault();dialog.close();return}
   if(e.target!==input)return;
   if(e.key==='Enter'){e.preventDefault();chooseRow(activeIndex)}
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();focusRow(activeIndex+(e.key==='ArrowDown'?1:-1))}
  });
  input.addEventListener('input',render);
  list.addEventListener('pointermove',e=>{
   const row=e.target.closest('button');
   if(row&&e.pointerType==='mouse'&&+row.dataset.choice!==activeIndex)focusRow(+row.dataset.choice,false)
  });
  list.addEventListener('click',e=>{const row=e.target.closest('button');if(row)chooseRow(+row.dataset.choice)});
  dialog.querySelector('.command-search button').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{list.replaceChildren();choices=[];input.value=''})
 }
// Un aperçu réutilise la même lecture publique pendant 30 s. Aucun brouillon, fichier ou agent.
 const previewCache=new Map();
 let anchor=null,peekTimer,touchBlock=null;
 function starterPreview(button,load=false){
  if(project!==2||!selected.has('marche')||outages.has('marche')||revision<0||run||spoken||current||files.length||entry.value.trim())return;
  const question=button.textContent;
  const payload=questionPayload(question),request=JSON.stringify(payload);
  const old=previewCache.get(question);
  if(old&&old.request===request&&old.revision===revision&&Date.now()-old.at<30000)return old;
  if(!load)return;
  const controller=new AbortController();
  const record={request,at:Date.now(),revision,controller};
  record.pending=workspace('ask',payload,controller.signal).then(data=>{
   record.answer=data;
   return data
  }).catch(()=>{
   if(previewCache.get(question)===record)previewCache.delete(question);
   return null
  });
  previewCache.set(question,record);
  return record
 }
 function invalidate(){
  hidePeek();hideSelection();
  for(const record of previewCache.values())record.controller.abort();
  previewCache.clear()
 }
 function snippet(text,n=175){
  const words=String(text||'').replace(/\s+/g,' ').trim();
  return words.length>n?words.slice(0,n).replace(/\s+\S*$/,'')+'…':words
 }
 function peekCard(title,description,chart=''){
  return '<strong>'+esc(title)+'</strong>'+chart+'<span>'+esc(snippet(description))+'</span>'
 }
 function starterContent(data){
  const points=(data.series||[]).filter(p=>Number.isFinite(+p.value)&&+p.value>=0);
  const rows=data.rows||[];
  if(data.context?.section==='objectifs'&&rows[0]?.objectif){
   return peekCard(data.title,rows[0].objectif,'<small>'+rows.length+' axes publiés</small>')
  }
  if(!points.length)return peekCard(data.title||'Publications',data.description);
  const funding=data.context?.section==='levees';
  const values=points.slice(0,5),max=Math.max(...values.map(p=>+p.value),1);
  const title=funding?'Fonds levés par tour':'Exemples par secteur';
  const bars=values.map(p=>'<div class="peek-row"><span class="clip">'+esc(p.label)+'</span><i style="width:'+
    (100*+p.value/max)+'%"></i><b>'+esc(Number(p.value).toLocaleString('fr-FR')+(funding?' M$':''))+'</b></div>').join('');
  return peekCard(title,funding?'Tours documentés dans les publications.':'Liste partielle des clients cités.',bars)
 }
 function sourceContent(node){
  const past=node.closest('.past-turn');
  const item=past?memory.find(m=>m.snapshot===past):current;
  if(!item||item.unavailable||itemMissing(item).length)return '';
  const report=item.report||{};
  if(node.matches('.source-line')){
   const read=readingRows(report)[[...node.parentElement.querySelectorAll('.source-line')].indexOf(node)];
   if(!read)return '';
   const detail=[readingLocation(read),read.rows!=null?read.rows+' lignes':'',read.ok===false?'Lecture impossible':''].filter(Boolean).join(' · ');
   return peekCard(readingName(read),detail||read.document)
  }
  const link=node.href;
  const row=link&&[...(report.rows||[]),...(report.related?.items||[]),...(report.links||[])].find(r=>r.url===link||r.etude===link);
  const title=node.querySelector('span:nth-child(2)')?.firstChild?.textContent||node.getAttribute('aria-label')||'Source';
  const passage=row&&(row.extrait||row.objectif||row.description||row.titre||row.detail||
    [row.nom,row.secteur,row.tour,row.montant_musd!=null?row.montant_musd+' M$':'',row.date].filter(Boolean).join(' · '));
  const info=link?new URL(link).hostname.replace(/^www\./,''):'';
  return peekCard(title,passage||info||report.scope||'Référence de la réponse',info&&passage?'<small>'+esc(info)+'</small>':'')
 }
 // Une miniature reprend la dernière réponse du fil, sans requête supplémentaire.
 function threadSummary(id){
  const saved=book().threads.get(id);
  const item=id===book().active?current:saved?.current;
  if(!item)return {copy:saved?.draft?'Brouillon':'Nouvelle conversation'};
  if(item.unavailable||itemMissing(item).length)return {copy:'Source indisponible'};
  const {type,report:r={},exportRows:rows=[]}=item;
  const isNumbers=key=>rows.length>0&&rows.every(row=>Number.isFinite(row[key]));
  if(type==='analyse'&&rows.length===2&&isNumbers('revenue')){
   const [start,end]=rows,months=rows.map(row=>names[row.month-1]);
   return {metric:simMoney(end.revenue),values:rows.map(row=>row.revenue),months,
    caption:months.join(' – '),rate:start.revenue?pct((end.revenue-start.revenue)/start.revenue):''}
  }
  if(type==='forecast'&&isNumbers('forecast')){
   return {metric:simMoney(sum(rows,'forecast')),values:rows.map(row=>row.forecast),
    rate:pct(item.growth/100),caption:'Prévision · '+rows[0].year}
  }
  if(isNumbers('revenue')&&(rows.length===12||['dashboard','compare','prior','brief'].includes(type))){
   const plan=isNumbers('plan')?sum(rows,'plan'):0,total=sum(rows,'revenue');
   return {metric:simMoney(total),values:rows.map(row=>row.revenue),
    rate:plan?rateText(total/plan*100):'',caption:plan?'Part de l’objectif':'Ventes · '+rows[0].year}
  }
  if(r.transport)return {metric:r.transport.margin,caption:'Marge simulée',rate:rateText(r.transport.pct)+' de baisse'};
  if(r.context?.section==='clients'&&r.rows?.length&&r.series?.length){
   return {metric:r.rows.length+' noms',caption:'Clients cités par secteur',values:r.series.map(x=>+x.value)}
  }
  if(r.context?.section==='levees'&&r.series?.length&&r.metrics?.length){
   const series=r.series.filter(p=>Number.isFinite(+p.value));
   if(series.length)return {metric:r.metrics[0][1],caption:series.length+' tours documentés',values:series.map(p=>+p.value)}
  }
  if(type==='clients'&&r.portefeuille&&r.projection){
   return {metric:boardMoney(Number(r.projection.revenus),'$'),caption:'Revenus simulés',values:projectPortfolio(r.portefeuille).map(x=>x.planned)}
  }
  if(r.comparison?.length)return {metric:r.comparison.length+' éditeurs',caption:'Comparatif · '+r.edition};
  const metric=r.metrics?.find(m=>Array.isArray(m)&&m.length>1);
  if(metric)return {metric:metric[1],caption:metric[0],values:r.series?.map(x=>+x.value)};
  return {copy:snippet(r.intro||r.description||item.answerLabel||item.q,115)}
 }
 function microChart(summary){
  const values=(summary.values||[]).filter(Number.isFinite).slice(0,16);
  if(values.length<2||Math.min(...values)<0)return '';
  const max=Math.max(...values,1);
  const bars=values.map((v,i)=>'<i style="--level:'+Math.round(100*v/max)+'%">'+(summary.months?'<span>'+esc(summary.months[i])+'</span>':'')+'</i>').join('');
  return '<span class="thread-chart'+(summary.months?' by-month':'')+'" aria-hidden="true">'+bars+'</span>'
 }
 function threadIcon(id){return microChart(threadSummary(id))}
 function expandThread(row){
  const data=threadSummary(Number(row.dataset.thread)),rate=String(data.rate||'');
  const panel=document.createElement('span');
  panel.className='thread-panel';panel.id='thread-preview-'+row.dataset.thread;
  const tone=/^[-−]/.test(rate)?'down':rate.startsWith('+')?'up':'';
  panel.innerHTML='<span class="thread-inner">'+(data.copy?
   '<span class="thread-copy">'+esc(data.copy)+'</span>':
   '<span class="thread-amount"><b>'+esc(data.metric)+'</b><small class="'+tone+'">'+esc(rate)+'</small></span>'+microChart(data))+
   '<span class="thread-caption"><span>'+esc(data.caption||'Ouvrir la discussion')+'</span>'+icon('arrow-right',15,'currentColor')+'</span></span>';
  row.append(panel);
  row.setAttribute('aria-describedby',panel.id);
  panel.getBoundingClientRect();
  row.classList.add('is-preview');
  const reveal=()=>{
   if(!row.isConnected||anchor!==row)return;
   const delta=row.getBoundingClientRect().bottom-recentList.getBoundingClientRect().bottom;
   if(delta>0)recentList.scrollTop+=Math.min(delta,Math.max(0,row.offsetTop-recentList.scrollTop))
  };
  if(reduced.matches)reveal();else panel.addEventListener('transitionend',reveal,{once:true})
 }
 function closeThread(){
  const panel=anchor?.querySelector('.thread-panel');
  if(!panel)return;
  anchor.classList.remove('is-preview');
  anchor.removeAttribute('aria-describedby');
  panel.remove()
 }
 function placeFloating(el,rect,side=false){
  const vv=window.visualViewport,left=vv?.offsetLeft||0,top=vv?.offsetTop||0;
  const right=left+(vv?.width||innerWidth),bottom=top+(vv?.height||innerHeight);
  const w=el.offsetWidth,h=el.offsetHeight;
  const beside=side&&rect.right+w+18<right;
  const x=beside?rect.right+10:rect.left+(rect.width-w)/2;
  const y=beside?rect.top-8:rect.top-h-10>top?rect.top-h-10:rect.bottom+10;
  el.style.left=Math.max(left+8,Math.min(x,right-w-8))+'px';
  el.style.top=Math.max(top+8,Math.min(y,bottom-h-8))+'px'
 }
 function hidePeek(){
  clearTimeout(peekTimer);closeThread();
  if(anchor?.getAttribute('aria-describedby')==='peek')anchor.removeAttribute('aria-describedby');
  anchor=null;const box=$('#peek');box.hidden=true;box.replaceChildren()
 }
 function previewBindings(){
  const target='#starters button,#recent-list button[data-thread],.source-detail .reference-link,.source-detail .source-line,.citation';
  const box=$('#peek');
  function show(node,html){
   if(!html||anchor!==node||!node.isConnected||!node.getClientRects().length)return;
   node.setAttribute('aria-describedby','peek');box.innerHTML=html;box.hidden=false;
   const rect=node.getBoundingClientRect();
   const heading=$('#turn .identity').getBoundingClientRect();
   if(starters.contains(node)&&heading.top>box.offsetHeight+20)rect.y=heading.top;
   placeFloating(box,rect,!!node.dataset.thread)
  }
  function wait(node,delay,longPress=false){
   if(!node||anchor===node||run||spoken||node.hasAttribute('aria-current'))return;
   hidePeek();anchor=node;
   peekTimer=setTimeout(async()=>{
    if(!node.isConnected||!node.getClientRects().length||document.hidden||anchor!==node||run||spoken)return;
    const confirmTouch=()=>{
     if(!longPress)return;
     touchBlock=node;
     if(!reduced.matches)try{navigator.vibrate?.(10)}catch{}
    };
    if(node.dataset.thread){expandThread(node);confirmTouch();return}
    if(starters.contains(node)){
     const cached=starterPreview(node,true);
     if(!cached)return;
     confirmTouch();
     if(!cached.answer)show(node,peekCard('Publications','Lecture des données…'));
     const data=cached.answer||await cached.pending;
     if(anchor!==node||revision!==cached.revision)return;
     show(node,data?starterContent(data):peekCard('Aperçu indisponible','Ouvrez la question pour réessayer.'))
    }else{
     const content=sourceContent(node);
     if(content){show(node,content);confirmTouch()}
    }
   },delay)
  }
  document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')wait(e.target.closest(target),235)});
  document.addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&anchor?.contains(e.target)&&!anchor.contains(e.relatedTarget))hidePeek()});
  document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))wait(e.target.closest(target),190)});
  document.addEventListener('focusout',e=>{if(anchor?.contains(e.target))hidePeek()});
  let holdPoint=null;
  document.addEventListener('pointerdown',e=>{
   holdPoint=null;touchBlock=null;
   if(anchor?.dataset.thread&&anchor.contains(e.target))return;
   hidePeek();
   if(e.pointerType==='touch'){
    holdPoint={x:e.clientX,y:e.clientY,id:e.pointerId};
    wait(e.target.closest(target),440,true)
   }
  },true);
  document.addEventListener('pointermove',e=>{
   if(holdPoint?.id===e.pointerId&&Math.hypot(e.clientX-holdPoint.x,e.clientY-holdPoint.y)>9){
    holdPoint=null;hidePeek()
   }
  },{passive:true});
  document.addEventListener('pointerup',e=>{
   holdPoint=null;if(e.pointerType==='touch'&&!touchBlock)hidePeek()
  });
  document.addEventListener('pointercancel',()=>{holdPoint=null;hidePeek()});
  document.addEventListener('click',e=>{
   if(touchBlock?.contains(e.target)){e.preventDefault();e.stopPropagation();touchBlock=null;return}
   if(!anchor?.dataset.thread)hidePeek()
  },true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePeek()});
  window.addEventListener('scroll',()=>{if(!anchor?.dataset.thread)hidePeek()},true);window.addEventListener('resize',hidePeek)
 }
// Aperçu instantané en centimes. Le moteur Decimal confirme le résultat au relâchement.
 const undoByItem=new WeakMap();
 let dragging=null,gestureField=null,redraw=0;
 const centimes=str=>Math.round(Number(String(str).replace(/[€\s]/g,'').replace('−','-').replace(',','.'))*100);
 const euros=cents=>(cents/100).toLocaleString('fr-FR',{minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2})+' €';
 function goalStatus(t,met,celebrate=false){
  const pane=result.querySelector('.hypothesis'),line=pane?.querySelector('.target');
  if(!line)return;
  const was=pane.classList.contains('goal-met');
  pane.classList.toggle('goal-met',met);
  if(was===met&&line.dataset.checked)return;
  line.dataset.checked='yes';
  if(!met){
   line.textContent=t.threshold==null||Number(t.threshold)>50?'Cette baisse seule ne suffit pas à atteindre la marge prévue.':
    'Pour atteindre la marge prévue, il faudrait réduire le transport d’environ '+rateText(t.threshold)+'.';
   return
  }
  line.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M12 0C14 9 15 10 24 12C15 14 14 15 12 24C10 15 9 14 0 12C9 10 10 9 12 0Z"/></svg>Objectif de marge atteint';
  if(celebrate&&!was&&!reduced.matches){
   line.querySelector('svg').animate([{transform:'scale(.3) rotate(-35deg)'},{offset:.56,transform:'scale(1.38) rotate(8deg)'},{transform:'none'}],{duration:420,easing:easeOut});
   pane.querySelector('.estimates').animate([{transform:'translateY(0)'},{transform:'translateY(-2px)'},{transform:'none'}],{duration:220})
  }
 }
 function ratePreview(input){
  const t=current?.report?.transport;
  if(!t||current.unavailable||itemMissing(current).length)return;
  stopRate();
  const next=Number(input.value);
  const cost=centimes(t.cost),actual=centimes(t.actual),budget=centimes(t.budget);
  if(![cost,actual,budget].every(Number.isSafeInteger))return;
  const saving=Math.round(cost*Math.round(next*100)/10000);
  current.rate=next;current.exportRows=null;
  input.style.setProperty('--level',next*2+'%');
  input.setAttribute('aria-valuetext',rateText(next));
  result.querySelector('[data-percent]').textContent=rateText(next);
  result.querySelector('.local-preview')?.remove();
  const amounts=[saving,actual+saving,actual+saving-budget];
  result.querySelectorAll('.estimates b').forEach((el,i)=>el.textContent=euros(amounts[i]));
  goalStatus(t,amounts[2]>=0,true);
  result.querySelectorAll('[data-do="export"]').forEach(el=>el.disabled=true);
  cancelAnimationFrame(redraw);
  redraw=requestAnimationFrame(()=>{
   const plot=result.querySelector('.transport-view .plot.dynamic');
   if(!plot||!input.isConnected||!result.contains(input))return;
   const report=current.report;
   const series=report.series.filter(p=>p.label!=='Économie simulée');
   series.push({label:'Économie simulée',value:saving/100});
   plot.outerHTML=renderFigure({...report,series,layout:'chart',visualType:'cascade'},references(report))
  })
 }
 function snapshot(){
  return {state:{...planState},rate:current.rate??current.report?.transport?.pct,growth:current.growth,
   horizon:current.horizon,portfolio:current.report?.portefeuille,scope:current.report?.scope}
 }
 function recordChange(el){
  if(!current||current.unavailable||!el||gestureField===el)return;
  undoByItem.set(current,snapshot());
  if(el.matches('[data-slider],[data-rate]'))gestureField=el
 }
 function showUndo(){
  const before=undoByItem.get(current);
  const target=result.querySelector('[data-do="export"]');
  if(!target||!before)return;
  if(before.scope!==current.report?.scope){undoByItem.delete(current);return}
  let restore=result.querySelector('.undo-action');
  if(!restore){
   restore=document.createElement('button');restore.type='button';restore.className='undo-action';
   restore.innerHTML=icon('rotate-ccw',14)+'Annuler';
   restore.setAttribute('aria-label','Annuler la dernière modification');restore.title='Annuler la dernière modification';
   const edit=result.querySelector('.sim-heading [data-do="edit"]');
   const group=document.createElement('div');group.className='undo-group';
   const next=edit||target;
   next.replaceWith(group);group.append(restore,next)
  }
  restore.hidden=JSON.stringify(before)===JSON.stringify(snapshot())
 }
 function undo(){
  const prev=undoByItem.get(current);
  if(!prev||current.unavailable||itemMissing(current).length)return;
  undoByItem.delete(current);gestureField=null;
  if(prev.rate!=null&&result.querySelector('[data-rate]')){
   const input=result.querySelector('[data-rate]');
   input.value=prev.rate;ratePreview(input);result.querySelector('.undo-action')?.remove();
   retryResult(prev.rate);return
  }
  const editing=document.body.classList.contains('adjusting');
  current.growth=prev.growth;current.horizon=prev.horizon;
  planState={...prev.state};
  if(prev.portfolio){
   current.report={...current.report,portefeuille:prev.portfolio};
   current.originalReport=current.report
  }
  display();if(editing)adjustView(true);
  current.answerLabel=result.innerText
 }
 function scenarioBindings(){
  const track='[data-slider],[data-rate],[data-portfolio],.growth-input,.horizon';
  result.addEventListener('input',e=>{
   if(e.target.matches('[data-slider],[data-rate]'))recordChange(e.target)
  },true);
  result.addEventListener('change',e=>{
   if(!e.target.matches(track))return;
   if(!e.target.matches('[data-slider],[data-rate]')||gestureField!==e.target)recordChange(e.target);
   gestureField=null
  },true);
  result.addEventListener('click',e=>{
   const change=e.target.closest('[data-case],[data-model],[data-do="revert"]');
   if(change&&change.getAttribute('aria-pressed')!=='true')recordChange(change)
  },true);
  result.addEventListener('click',e=>{
   if(e.target.closest('.undo-action'))undo();
   else if(e.target.closest('[data-case],[data-do="revert"]'))showUndo()
  });
  result.addEventListener('input',e=>{
   if(e.target.matches('[data-rate]'))ratePreview(e.target);
   if(e.target.matches('[data-rate],[data-slider]'))showUndo()
  });
  result.addEventListener('change',e=>{
   if(!e.target.matches('[data-rate]'))return;
   const input=e.target;clearTimeout(rateTimer);
   // Les flèches du clavier peuvent produire plusieurs changements en rafale.
   rateTimer=setTimeout(()=>{if(result.contains(input)&&!run)retryResult(Number(input.value))},90)
  });
  result.addEventListener('pointerdown',e=>{
   const label=e.target.closest('[data-percent]');
   if(!label||e.button!==0||!e.isPrimary||run)return;
   const input=result.querySelector('[data-rate]');
   dragging={label,input,x:e.clientX,initial:Number(input.value),id:e.pointerId};
   label.setPointerCapture(e.pointerId);e.preventDefault()
  });
  result.addEventListener('pointermove',e=>{
   if(!dragging||e.pointerId!==dragging.id)return;
   const {input,x,initial}=dragging;
   const width=Math.max(200,Math.min(460,input.offsetWidth));
   const next=Math.min(50,Math.max(0,Math.round((initial+(e.clientX-x)*50/width)*2)/2));
   if(next===Number(input.value))return;
   input.value=next;input.dispatchEvent(new Event('input',{bubbles:true}))
  });
  const end=e=>{
   if(!dragging||dragging.id!==e.pointerId)return;
   const {input,initial}=dragging;dragging=null;
   if(gestureField!==input)return;
   if(e.type==='pointercancel'){input.value=initial;ratePreview(input)}
   input.dispatchEvent(new Event('change',{bubbles:true}))
  };
  for(const event of ['pointerup','pointercancel','lostpointercapture'])result.addEventListener(event,end)
 }
 function rendered(){
  const t=current?.report?.transport;
  if(t)goalStatus(t,centimes(t.remaining)>=0);
  showUndo();
  result.querySelectorAll('div.reference-link,.source-detail .source-line').forEach(node=>node.tabIndex=0);
  result.querySelectorAll('.citation[title]').forEach(node=>node.removeAttribute('title'));
  hideSelection()
 }
let candidate=null,quote=null;
 function hideSelection(){
  candidate=null;$('#selection-actions').hidden=true
 }
 function setQuote(value){
  quote=value||null;
  const chip=$('#quoted');
  chip.hidden=!quote;
  chip.replaceChildren();
  if(!quote)return;
  chip.innerHTML='<span class="clip">'+esc([quote.label,quote.value].filter(Boolean).join(' · '))+'</span>'+icon('x',14);
  chip.title=quote.title+' · '+quote.value;
  chip.setAttribute('aria-label','Retirer la sélection '+quote.value)
 }
 function selectionBindings(){
  const toolbar=$('#selection-actions');
  let delay;
  function detect(){
   const selection=window.getSelection();
   if(!selection?.rangeCount||selection.isCollapsed||run||spoken||$('#commands-dialog').open)return hideSelection();
   const range=selection.getRangeAt(0);
   const from=range.startContainer.parentElement;
   const box=from?.closest('#result,.past-result');
   const value=selection.toString().trim().replace(/\s+/g,' ');
   if(!box||!box.contains(range.endContainer)||value.length<1||value.length>350||
      from.closest('button,input,textarea,select,.source-detail,.blocked,.local-preview'))return hideSelection();
   const past=box.closest('.past-turn');
   const owner=past?memory.find(m=>m.snapshot===past):current;
   if(!owner||owner.unavailable||itemMissing(owner).length)return hideSelection();
   const metric=from.closest('.metrics>div,.single-value,.sim-details>div,td');
   const heading=metric?.closest('table')?.querySelectorAll('thead th')[metric?.cellIndex];
   const label=heading?.textContent||metric?.querySelector('small,span')?.textContent||'';
   const title=box.querySelector('h1')?.textContent||owner.report?.title||owner.q;
   const rect=range.getBoundingClientRect();
   if(!rect.width||rect.bottom<0||rect.top>innerHeight)return hideSelection();
   candidate={value,label:label===value?'':snippet(label,60),title:snippet(title,90),owner,transport:owner.report?.transport};
   toolbar.hidden=false;placeFloating(toolbar,rect)
  }
  document.addEventListener('selectionchange',()=>{
   clearTimeout(delay);
   if(!toolbar.contains(document.activeElement))delay=setTimeout(detect,95)
  });
  document.addEventListener('pointerdown',e=>{if(!toolbar.contains(e.target))hideSelection()});
  document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!toolbar.hidden){e.stopPropagation();hideSelection();window.getSelection()?.removeAllRanges()}
  },true);
  window.addEventListener('resize',hideSelection);
  chatArea.addEventListener('scroll',hideSelection);
  toolbar.addEventListener('pointerdown',e=>e.preventDefault());
  toolbar.addEventListener('click',e=>{
   const action=e.target.closest('button')?.textContent;
   if(!candidate||!action)return;
   const template={Expliquer:'Explique ce résultat.',Comparer:'Compare cette valeur aux autres données du tableau.',
     Simuler:'Simule un scénario à partir de cette valeur.',Approfondir:'Détaille les facteurs qui expliquent ce résultat.'};
   if(candidate.transport){
    template.Comparer='Compare la marge simulée au budget.';
    const next=Number(candidate.transport.pct)>=45?40:Number(candidate.transport.pct)+5;
    template.Simuler='Simule une baisse des frais de transport de '+rateText(next)+'.'
   }else if(project===1)template.Simuler='Simule un scénario avec 5 recrutements en janvier.';
   else if(candidate.owner.report?.context?.section==='clients')template.Simuler=withYears('Prévois les revenus de Pigment par client en {F}.');
   if(!candidate.transport&&currency(candidate.value))template.Simuler='Simule une variation de +10 % sur ce montant.';
   const prior=quote&&entry.value===quote.prompt?quote.draft:entry.value;
   const prompt=[prior.trim(),template[action]].filter(Boolean).join(' ');
   setQuote({...candidate,prompt,action,draft:prior});
   hideSelection();window.getSelection()?.removeAllRanges();
   textInput(prompt);press()
  });
  $('#quoted').onclick=()=>{
   if(quote&&entry.value===quote.prompt)textInput(quote.draft);
   setQuote(null);entry.focus({preventScroll:true})
  }
 }
 function question(raw){
  if(!quote||!raw)return raw;
  const context=[quote.title,quote.label,quote.value].filter(Boolean).join(' · ');
  return (raw+' « '+context+' »').trim()
 }
 function sendBubble(item,cited=item.cited){
  if(item.welcome||!cited){outgoing.textContent=item.welcome?'':item.q;return}
  const link=document.createElement('span');link.className='sent-quote';
  link.textContent=snippet([cited.label||cited.title,cited.value].filter(Boolean).join(' · '),112);
  outgoing.replaceChildren(link,document.createTextNode(cited.message))
 }
 function currency(value){
  const m=value.match(/^([−+-]?\d+(?:[ \u202f\u00a0]\d{3})*(?:,\d+)?)\s*((?:Md|M|k)?[€$])$/);
  if(!m)return;
  const amount=Number(m[1].replace(/\s/g,'').replace('−','-').replace(',','.'));
  if(!Number.isFinite(amount)||Math.abs(amount)>1e12)return;
  return {amount,unit:m[2]}
 }
 function publishFollowUp(q,item){
  startTurn(q);current=item;memory.push(item);showAnswer();
  current.answerLabel=result.innerText;refreshHistory('',true);hint.textContent='';switchState('idle',periodTitle());
  return true
 }
 function selectedAmount(q,reference){
  const {amount,unit}=reference;
  const {owner,action,label}=quote;
  const origin=owner.report;
  const asMoney=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:4})+' '+unit;
  const links=[...(origin.links||[]),...(origin.rows||[]).filter(r=>r.url).map(r=>({name:r.tour||r.nom||r.titre||'',url:r.url}))];
  const report={view:'report',layout:'summary',context:{kind:'selection'},explicit:true,
   scope:origin.scope,sources:origin.sources||[],calls:origin.calls||[],links,rows:[],metrics:[]};
  const variation=entry.value.trim().match(/^Simule une variation de ([+−-]?\d{1,3}(?:[.,]\d{1,2})?)\s*% sur ce montant\.$/i);
  if(action==='Simuler'&&variation){
   const rate=Number(variation[1].replace(',','.').replace('−','-'));
   const diff=amount*rate/100;
   report.title='Simulation sur le montant sélectionné';
   report.description='Hypothèse de '+rateText(rate)+' appliquée à la valeur affichée. Les données d’origine restent inchangées.';
   report.metrics=[[label||'Montant de départ',asMoney(amount)],['Variation',asMoney(diff)],['Montant simulé',asMoney(amount+diff)]]
  }else if(entry.value===quote.prompt&&origin.context.section==='levees'&&unit==='M$'&&action!=='Simuler'){
   const tours=origin.rows.filter(row=>Number.isFinite(+row.montant_musd));
   const index=tours.findIndex(row=>+row.montant_musd===amount),tour=tours[index];
   const total=tours.reduce((n,row)=>n+Number(row.montant_musd),0);
   if(!tour||!total)return false;
   if(action==='Comparer'&&index>0){
    const previous=tours[index-1],before=Number(previous.montant_musd);
    report.title=tour.tour+' et '+previous.tour;
    report.description='Le montant levé est '+(amount>=before?'supérieur':'inférieur')+' de '+asMoney(Math.abs(amount-before))+' à celui du tour précédent documenté.';
    report.metrics=[[previous.tour,asMoney(before)],[tour.tour,asMoney(amount)],['Écart',asMoney(amount-before)]]
   }else if(action==='Expliquer'){
    report.title=tour.tour+' de Pigment';
    report.description='Ce montant correspond aux fonds levés lors de ce tour. Les '+tours.length+' tours étudiés représentent ensemble '+asMoney(total)+'.';
    report.metrics=[['Montant levé',asMoney(amount)],['Part des tours étudiés',rateText(amount*100/total)],['Autres tours',asMoney(total-amount)]]
   }else{
    report.layout='table';report.title='Détail des tours documentés';
    report.description='Les montants sont exprimés en millions de dollars.';
    report.rows=tours.map(r=>({Tour:r.tour,Date:r.date,'Montant levé':asMoney(+r.montant_musd),'Part du total':rateText(+r.montant_musd*100/total)}))
   }
  }else return false;
  if(!report.rows.length)report.rows=report.metrics.map(([Indicateur,Valeur])=>({Indicateur,Valeur}));
  return publishFollowUp(q,{...owner,type:'report',q,report,rows:report.rows,originalReport:null,
   attachments:[],welcome:false,persona:'',snapshot:null})
 }
 function localFollowUp(q){
  if(!quote||quote.draft.trim()||files.length||quote.owner.unavailable||itemMissing(quote.owner).length)return false;
  const value=currency(quote.value);
  if(!quote.transport&&value)return selectedAmount(q,value);
  if(quote.prompt!==entry.value)return false;
  const {transport:t,action,owner}=quote;
  if(!t||action==='Simuler')return false;
  const report=owner.report;
  const formula=rateText(t.pct)+' de '+t.cost+' de frais de transport représentent '+t.saving+' d’économie. La marge réalisée de '+t.actual+' passerait à '+t.margin+'.';
  const difference='La marge simulée atteint '+t.margin+' pour un budget de '+t.budget+'. L’écart est de '+t.remaining+'.';
  const description=action==='Comparer'?difference:action==='Approfondir'?formula+' '+difference:formula;
  const answer={...report,title:'Marge et transport',description,explicit:true,layout:action==='Comparer'?'summary':action==='Approfondir'?'table':'text',
    metrics:action==='Comparer'?[['Budget',t.budget],['Simulation',t.margin],['Écart',t.remaining]]:[],notice:''};
  const item={...owner,rate:t.pct,report:answer,originalReport:report,q,welcome:false,snapshot:null};
  return publishFollowUp(q,item)
 }
 function setup(){
  bindMobileHistory();commandPalette();previewBindings();selectionBindings();scenarioBindings();arrive();
  const sheet=$('.sheet');
  // Une seule invitation visuelle par ouverture du chat, toutes discussions confondues.
  let sheenPlayed=false;
  function sheen(){
   if(reduced.matches||sheenPlayed)return;
   sheenPlayed=true;
   sheet.classList.add('lit');
   setTimeout(()=>sheet.classList.remove('lit'),910)
  }
  sheet.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')sheen()});
  entry.addEventListener('focus',sheen);
  entry.addEventListener('input',syncIdentity);
  window.addEventListener('pagehide',invalidate)
 }
 return {setup,hidePeek,settleChart:()=>settleChart(),trackRead,clearRead,finishRead,threadIcon,sendBubble,syncIdentity,agentPose,role,mention,startSearch,foldFiles,rendered,
  starterPreview,invalidate,question,localFollowUp,setQuote,get quote(){return quote}}
})();
