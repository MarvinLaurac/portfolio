// Présentation des messages. Seuls les éléments créés ici peuvent produire du HTML.
function serviceMessage(value){
 const message=String(value||'')
  .replace(/^(?:(?:Claude (?:non configuré|indisponible)|Reformulation écartée)\.\s*)?Interprétation locale par Nexus\.\s*/i,'')
  .replace(/(?<![./])\b(?:Nexus(?: AI)?|Claude)\b(?!\.\w|\/)/gi,productName);
 return message.trim()||'Précisez votre question pour poursuivre.'
}

const sectionNames={
 profil:'Profil de Pigment',clients:'Clients annoncés',nb_clients:'Nombre de clients',
 effectifs:'Effectifs',bureaux:'Bureaux',concurrents:'Concurrents',levees:'Levées de fonds',
 produits:'Produits',classements:'Classements'
};
// Les noms d’appels du service ne servent pas de légendes dans le texte.
const readingTitles={
 marche_pigment:'Publications de Pigment',chercher_pigment:'Publications et presse',sections_pigment:'Rubriques de Pigment',
 lire_realise:'Ventes et dépenses',ventes_mensuelles:'Ventes mensuelles',budget_mensuel:'Budget mensuel',lire_budget:'Budget',
 analyser_marge:'Analyse de la marge',analyser_ventes:'Analyse des ventes',simuler_transport:'Simulation du transport',
 periodes:'Périodes disponibles',consulter_agent_data:'Agent Data'
};
function sourceLabel(text,report){
 const label=text.replace(/[*\u0060]/g,'').trim();
 const simple=clean(label).replace(/^(?:(?:sources?|ref\.?|outils?|mcp|donnees|via|selon|d.apres)\b(?:\s*[:·-]\s*|\s+))+/,'');
 const key=simple.split(/[\s,:·/]+/)[0].split('__').at(-1);
 const call=(report?.calls||[]).find(c=>c.tool===key);
 if(Object.hasOwn(readingTitles,key)||call){
  const suffix=simple.slice(simple.indexOf(key)+key.length).replace(/^[\s,.:·/-]*(?:section|rubrique)?[\s=,:·"'«»/-]*/,'').replace(/["'»]$/,'');
  const section=Object.hasOwn(sectionNames,suffix)?sectionNames[suffix]:'';
  const display=Object.hasOwn(readingTitles,key)?readingTitles[key]:readingName(call);
  return {label:[display,section||suffix||call&&readingLocation(call)].filter(Boolean).join(' · '),
   kind:key==='consulter_agent_data'?'Data':'database'}
 }
 const agent=simple.match(/^(?:(?:l['’])?agent\s*[:·-]?\s*@?|@)(data|finance|planning)\b/);
 if(agent)return {label,kind:agents.find(a=>clean(a.tag)===agent[1])?.tag||'info'};
 let kind='';
 if(/\b(?:csv|xlsx?|ods)\b/.test(simple))kind='file-spreadsheet';
 else if(/\.(?:pdf|docx?|pptx?|odt|txt|json|md)\b|^(?:fichiers?|documents?|feuille|classeur|pdf|word|excel|piece jointe|contrat|annexe)\b/.test(simple))kind='file-text';
 else if(/\b(?:mcp|sql|postgres(?:ql)?|sqlite|crm|erp|base de donnees)\b|\.db\b/.test(simple))kind='database';
 else if(/^(?:press[e]?|media[s]?|articles?|communiques?|publications?|journal|revue|newsroom|blog|temoignage|interview|podcast)\b/.test(simple))kind='press';
 else if(/^(?:site (?:web|officiel)|page|lien|web)\b/.test(simple))kind='web';
 else if(/^(?:rapports?|etudes?|bilans? annuels?|classement|catalogue|dossier|documentation|livre blanc|fiche|bibliotheque)\b/.test(simple))kind='book-open';
 else if(/^(?:sources?|agents?|selon|d.apres|via|ref(?:erences?)?\.?|voir|cf\.?|provenance|attribution|fiabilite|methode|methodologie|note|information|origine|estimation(?:s)?(?:\s+(?:externe|interne|tierce|de|du|par))?|donnees (?:publiques?|internes?|externes?|officielles?)|chiffres? (?:officiels?|internes?)|officiel(?:le)?s?|tierce|calculs? (?:interne|python|de|du)|extrait de)\b/.test(clean(label))||
   /^(?:google (?:drive|sheets)|salesforce|notion|slack|pigment (?:public|newsroom|blog))\b/.test(simple)||
   /^[\p{Lu}][\p{L} .&'-]{1,65}\s*[,·]\s*(?:\w+\s+)?(?:19|20)\d{2}$/u.test(label))kind='info';
 return kind?{label,kind}:null
}
function sourceGlyph(ref){
 const agent=agents.find(a=>a.tag===ref.kind);
 if(agent)return agentMark(agent.palette);
 return icon(ref.kind,15)
}
function sourceBadge(ref){
 // Les liens de provenance restent regroupés au pied de la réponse.
 if(!ref||!agents.some(a=>a.tag===ref.kind))return '';
 const name=ref.host&&ref.label!==ref.host?ref.label+' · '+ref.host:ref.label;
 const attr='class="citation" title="'+esc(name)+'" aria-label="'+(ref.href?'Consulter la source':'Afficher le détail')+' · '+esc(name)+'"';
 const glyph=sourceGlyph(ref);
 if(ref.href)return '<a '+attr+' href="'+esc(ref.href)+'" target="_blank" rel="noopener noreferrer">'+glyph+'</a>';
 return '<button type="button" '+attr+' data-ref="'+ref.number+'">'+glyph+'</button>'
}
function readingLocation(row){
 const location=row.location||'';
 return row.tool==='marche_pigment'&&Object.hasOwn(sectionNames,location)?sectionNames[location]:location
}
function showActivity(label){
 if(activity.textContent===label)return;
 const step=document.createElement('span');
 step.textContent=label;
 activity.replaceChildren(step)
}
function readingActivity(row){
 if(!row.pending){showActivity(row.ok?'Analyse…':'Vérification…');return}
 if(row.tool==='marche_pigment'||row.tool==='chercher_pigment')showActivity('Recherche dans les publications…');
 else if(row.tool==='periodes')showActivity('Vérification des périodes…');
 else if(row.document)showActivity('Lecture · '+readingName(row));
 else showActivity('Recherche…')
}
function readingName(row){
 if(row.tool==='chercher_pigment')return 'Publications et presse';
 if(row.tool==='sections_pigment')return 'Rubriques de Pigment';
 if(row.tool==='periodes')return 'Périodes disponibles';
 return row.engine==='SQLite'?String(row.document).replace(/^nexus\.db · /i,''):row.document
}

function publicationURL(value){
 try{
  const url=new URL(value);
  return ['https:','http:'].includes(url.protocol)&&!url.username&&!url.password?url:null
 }catch{return null}
}
function references(report){
 const entries=[];
 function add(raw,label='',kind=''){
  const url=publicationURL(raw);
  if(!url)return null;
  let record=entries.find(r=>r.href===url.href);
  const host=url.hostname.replace(/^www\./,'');
  const name=/^\d+$|^https?:/i.test(label)?'':label;
  if(!record){
   record={href:url.href,host,label:name||host,number:entries.length+1,kind:kind||(/\.pdf$/i.test(url.pathname)?'file-text':'web')};
   entries.push(record)
  }else if(name&&record.label===host)record.label=name;
  return record
 }
 function local(ref){
  const found=entries.find(r=>!r.href&&clean(r.label)===clean(ref.label));
  if(found)return found;
  const entry={...ref,number:entries.length+1};
  entries.push(entry);return entry
 }
 function cite(raw,label=''){return sourceBadge(add(raw,label))}
 function group(rows){
  const links=Array.from(new Set(rows.map(r=>r.url).filter(Boolean)));
  for(const url of links)add(url);
  return ''
 }
 function inline(text){
  // Échapper tout le texte avant de réinjecter uniquement nos propres icônes.
  const marks=[];
  const mark=ref=>'\uE000'+(marks.push(ref)-1)+'\uE001';
  const token=/\uE000(\d+)\uE001/g;
  const domain=/\b(?:[a-z0-9][a-z0-9-]*\.)+(?:[a-z]{2}|com|net|org|edu|gov|xyz|info|biz|tech|app|dev|news|finance|cloud|online|press|digital|solutions|group)\b(?:\/[^\s()<>«»]*)?/gi;
  function parenthesis(part){
   const fragments=part.trim().split(/\s*(?:;|[·,]\s*(?=(?:agent |source |presse |@|\uE000)))\s*/i);
   const replaced=fragments.map(fragment=>{
    const refs=[];
    let name=fragment.replace(token,(_,id)=>{if(marks[id])refs.push(marks[id]);return ''}).trim();
    // Une URL explicitement fournie est ouvrable. Un titre seul reste une indication de provenance.
    if(!refs.length&&!/@|:\/\/|\.db\b/i.test(name)&&!/\.(?:csv|xlsx?|pdf|docx?|pptx?|ods|txt|md|json)\b/i.test(name)){
     name=name.replace(domain,raw=>{
      const ref=add('https://'+raw.replace(/[.,]+$/,''));
      if(!ref)return raw;
      refs.push(ref);return ''
     })
    }
    name=name.replace(/^[\s:·,–-]+|[\s:·,–-]+$/g,'').trim();
    const meta=sourceLabel(name,report);
    if(refs.length){
     // Conserver dans la phrase les précisions métier qui accompagnent un lien.
     const factual=!meta&&(/\d\s*(?:[€$%]|clients?\b|salariés?\b)/i.test(name)||name.length>118);
     const label=factual?'':(meta?.label||name).replace(/^(?:sources?|voir|cf\.?)\b\s*[:·]?\s*/i,'');
     for(const ref of refs){
      if(label&&ref.label===ref.host)ref.label=label;
      if(meta&&meta.kind!=='info')ref.kind=meta.kind
     }
     return (factual?'('+name+')':'')+Array.from(new Set(refs)).map(mark).join('')
    }
    if(meta)return mark(local(meta));
    return null
   });
   if(replaced.every(s=>s===null))return '('+part+')';
   if(replaced.every(s=>s!==null))return replaced.join('');
   return replaced.map((s,i)=>s??'('+fragments[i]+')').join(' ')
  }
  const prepared=String(text).replace(/[\uE000\uE001]/g,'')
   .replace(/\[([^\]\n]{1,250})\]\((https?:\/\/[^\s()]+(?:\([^\s()]*\)[^\s()]*)*)\)/gi,
    (full,label,url,offset,source)=>{
     const ref=add(url,label);if(!ref)return label;
     const compact=/^\s*(?:\d+|lien|source\s*\d*|https?:\/\/\S+|\S+\.\w{2,})\s*$/i.test(label)||source.lastIndexOf('(',offset)>source.lastIndexOf(')',offset);
     return (compact?'':label)+mark(ref)
    })
   .replace(/<?\bhttps?:\/\/[^\s<>()\[\]"'«»]+(?:\([^\s()]*\)[^\s<>()\[\]"'«»]*)*>?/gi,raw=>{
    const value=raw.replace(/^<|>$/g,'');
    const url=value.replace(/[.,;:!?]+$/,'');
    const ref=add(url);
    return ref?mark(ref)+value.slice(url.length):raw
   })
   .replace(/\(([^()\n]{1,350})\)/g,(part,inside)=>parenthesis(inside))
   .replace(/\[([^\[\]\n]{1,250})\](?!\()/g,(part,inside)=>{
    const value=parenthesis(inside);
    return value.includes('\uE000')?value:part
   })
   .replace(/[ \t\u00a0]*(?::[ \t\u00a0]*)?(?=\uE000)/g,'')
   .replace(/((?:\uE000\d+\uE001)+)([.,!?])/g,'$2$1');
  return esc(prepared)
   .replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>')
   .replace(/__([^_\n]+)__/g,'<strong>$1</strong>')
   .replace(/\u0060([^\u0060\n]+)\u0060/g,'<code>$1</code>')
   .replace(token,(_,idx)=>sourceBadge(marks[Number(idx)]))
   .replace(/\s+([,.])/g,'$1').replace(/\.{2}(?!\.)/g,'.')
 }
 return {entries,add,group,cite,inline}
}

function paragraphs(value,refs,agent=false){
 if(agent)value=String(value)
  .replace(/\s*\((\d{4}-\d\d(?:-\d\d)?)\)/g,(_,v)=>(v.length===10?' le ':' en ')+dateForReply(v))
  .replace(/(\d{1,3})(\d{3})(?=\s*(?:M\$|M€|k€|\$|€))/g,'$1 $2')
  .replace(/«\s*((?:(?:près de|plus de|environ|moins de)\s+)?[\d .,+ ]+)\s*»/gi,'$1');
 if(agent&&!value.includes('**')){
  // Une seule mise en évidence, sans modifier les chiffres ni le degré de certitude.
  value=value.replace(/(^|[\s(])((?:«\s*)?(?:(?:près de|plus de|environ|moins de)\s+)?\d[\d \u202f\u00a0.,]*(?:\s*»)?\s*(?:clients?\b|salariés?\b|employés?\b|collaborateurs?\b|(?:millions?|milliards?) d[’'](?:euros?|dollars?)\b|[kKM]?[€$%]))/iu,'$1**$2**')
 }
 const out=[];
 let list='',paragraph=[];
 function finish(){
  if(paragraph.length)out.push('<p>'+refs.inline(paragraph.join(' '))+'</p>');
  paragraph=[];
  if(list){out.push('</'+list+'>');list=''}
 }
 const lines=String(value).replace(/\r\n?/g,'\n').split('\n');
 for(const raw of lines){
  const s=raw.trim();
  if(!s){finish();continue}
  const heading=s.match(/^#{1,5}\s+(.+)/),item=s.match(/^([-*•]|\d{1,3}[.)])\s+(.+)/);
  if(heading){finish();out.push('<h2>'+refs.inline(heading[1])+'</h2>');continue}
  if(item){
   const kind=/^\d/.test(item[1])?'ol':'ul';
   if(list!==kind){finish();list=kind;out.push('<'+list+'>')}
   out.push('<li>'+refs.inline(item[2])+'</li>');continue
  }
  if(list||paragraph.length)finish();
  // Éviter les pavés lorsque le moteur renvoie plusieurs phrases sur une seule ligne.
  if(agent&&s.length>240&&typeof Intl.Segmenter==='function'){
   const protectedLinks=[];
   const plain=s.replace(/\[[^\]\n]*\]\(https?:\/\/\S+?\)|\[(?:sources?|réf)[^\]]*\]|\(https?:\/\/[^\s)]+\)/gi,ref=>'\uE010'+(protectedLinks.push(ref)-1)+'\uE011');
   for(const {segment} of new Intl.Segmenter('fr',{granularity:'sentence'}).segment(plain)){
    const fragment=segment.trim().replace(/\uE010(\d+)\uE011/g,(_,idx)=>protectedLinks[idx]||'');
    if(paragraph.length&&paragraph.join(' ').length+fragment.length>230)finish();
    paragraph.push(fragment)
   }
  }else paragraph.push(s)
 }
 finish();
 return out.join('').replace(/<p>\s*<\/p>/g,'')
}

const naturalList=values=>new Intl.ListFormat('fr',{type:'conjunction'}).format(values);
function dateForReply(value){
 if(!/^\d{4}-\d\d(?:-\d\d)?$/.test(value))return value||'';
 const [y,m,d]=value.split('-').map(Number);
 return new Intl.DateTimeFormat('fr',{day:d?'numeric':undefined,month:'long',year:'numeric'}).format(new Date(y,m-1,d||1))
}

function clientUse(item){
 const name='<strong>'+esc(item.nom)+'</strong>';
 const detail=item.detail.replace(/[.]$/,'');
 if(/^Planification des salaires /i.test(detail))
  return name+' utilise Pigment pour planifier les salaires '+esc(detail.slice('Planification des salaires '.length));
 if(/^Système de planification /i.test(detail))
  return name+' s’appuie sur Pigment pour sa '+esc(detail.slice('Système de '.length));
 return name+' <span class="case-sep">·</span> '+esc(detail)
}
function marketReply(report,refs){
 const {rows,context}=report;
 if(!rows.length)return '';
 const section=context.section;
 const byName=(a,b)=>a.nom.localeCompare(b.nom,'fr');
 if(section==='clients'){
  const accounts=Array.from(new Map(rows.filter(r=>r.nom).map(r=>[r.nom,r])).values());
  if(!accounts.length)return '';
  const cases=accounts.filter(r=>r.detail);
  const count=accounts.length+' client'+(accounts.length===1?'':'s');
  if(report.explicit&&report.layout==='text'){
   return customerLead(report,true)
  }
  const sectors=new Map();
  for(const item of accounts.sort(byName)){
   const key=item.secteur||'Autres';
   if(!sectors.has(key))sectors.set(key,[]);
   sectors.get(key).push(item)
  }
  const lead=customerLead(report,true);
  const casesList=cases.length?'<h2>Exemples d’utilisation</h2><ul>'+cases.map(r=>
   '<li>'+clientUse(r)+'.'+refs.cite(r.url)+'</li>').join('')+'</ul>':'';
  const groups=Array.from(sectors.entries()).sort(([a,x],[b,y])=>y.length-x.length||a.localeCompare(b,'fr'));
  const all='<details class="reply-groups"'+(report.layout==='detail'?' open':'')+'><summary>'+icon('chevron-down',15)+
   'Voir les '+count+' par secteur</summary><dl>'+groups.map(([name,items])=>
    '<div><dt>'+esc(name)+'</dt><dd>'+items.map(r=>esc(r.nom)+refs.cite(r.url)).join(', ')+'</dd></div>').join('')+'</dl></details>';
  return lead+casesList+all
 }
 if(section==='bureaux'){
  const offices=rows.filter(r=>r.ville);
  const head=offices.find(r=>/siège/i.test(r.role));
  const others=offices.filter(r=>r!==head);
  return '<p>'+(head?'Le siège de Pigment se trouve à <strong>'+esc(head.ville)+'</strong>. ':'')+
    (others.length?'Les publications mentionnent '+(head?'aussi ':'')+'des bureaux à '+esc(naturalList(others.map(r=>r.ville)))+'.':'')+
    refs.group(offices)+'</p>'
 }
 if(section==='nb_clients'||section==='effectifs'){
  const record=rows.slice().reverse().find(r=>r.fiabilite==='officielle')||rows.at(-1);
  const value=String(record.valeur).replace(/^(\d+)\+$/,'plus de $1');
  const unit=section==='nb_clients'?' clients':' salariés';
  const date=dateForReply(record.date);
  const official=record.fiabilite==='officielle';
  const text=(official?'Pigment annonçait ':'Pigment compterait ')+'<strong>'+esc(value+unit)+'</strong>'+
   (date?' en '+esc(date):'')+'.'+refs.cite(record.url,record.note);
  const note=official?'':'<p class="reply-aside">Ce chiffre provient d’une estimation externe.</p>';
  return '<p>'+text+'</p>'+note
 }
 if(section==='concurrents'){
  const firms=Array.from(new Map(rows.map(r=>[r.nom,r])).values());
  return '<p>'+(firms.length===1?'Voici les informations disponibles sur <strong>'+esc(firms[0].nom)+'</strong>.':
   'Les publications recensent <strong>'+firms.length+' concurrents de Pigment</strong>.')+'</p>'+
   '<ul>'+firms.map(r=>'<li><strong>'+esc(r.nom)+'</strong> <span class="case-sep">·</span> '+esc(r.statut)+'.'+
   refs.group(rows.filter(v=>v.nom===r.nom))+'</li>').join('')+'</ul>'+
   '<p class="reply-aside">Les indicateurs et les dates diffèrent selon les entreprises.</p>'
 }
 if(section==='profil')return '<p>'+refs.inline(report.description)+refs.group(rows)+'</p>';
 if(section==='produits'||section==='classements'){
  const title=section==='produits'?'Produits et fonctionnalités de Pigment':'Classements publiés';
  return '<h2>'+title+'</h2><ul>'+rows.map(r=>'<li><strong>'+esc(r.nom||[r.annee,r.editeur].join(' · '))+'</strong> <span class="case-sep">·</span> '+
   esc(r.description||r.position)+refs.cite(r.url)+'</li>').join('')+'</ul>'
 }
 return ''
}

function publicationDetails(refs,report){
 const entries=refs.entries;
 const reads=readingRows(report);
 if(!entries.length&&!reads.length)return '';
 const count=entries.length||new Set(reads.map(row=>row.document)).size;
 const caption=(count===1?'Source':'Sources')+' · '+count;
 const links=entries.map(r=>{
  const glyph='<span class="ref-index">'+sourceGlyph(r)+'</span>';
  const content=glyph+'<span>'+esc(r.label)+(r.host&&r.label!==r.host?'<small>'+esc(r.host)+'</small>':'')+'</span>';
  const attr='class="reference-link" data-source-ref="'+r.number+'"';
  if(!r.href)return '<div '+attr+' tabindex="-1">'+content+'</div>';
  return '<a '+attr+' href="'+esc(r.href)+'" target="_blank" rel="noopener noreferrer">'+content+
   '<svg height="14" width="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></a>'
 }).join('');
 return '<details class="source-detail meta"><summary><span>'+caption+'</span>'+icon('chevron-down',13)+'</summary>'+
  '<div class="source-list">'+links+reads.map(row=>readingMarkup(row,true)).join('')+'</div></details>'
}

// Le renvoi reste sur la ligne de la phrase qu’il documente, y compris sur mobile.
function anchorCitations(root){
 // Empêcher une coupure dans les milliers et avant les symboles monétaires.
 for(const part of root.querySelectorAll('.reply-text,.nexus-note,.nexus-head')){
  const nodes=document.createTreeWalker(part,NodeFilter.SHOW_TEXT);
  while(nodes.nextNode()){
   const node=nodes.currentNode;
   node.data=node.data.replace(/(\d) (?=\d{3}(?:\D|$)|[€$%])/g,'$1\u202f')
  }
 }
 for(const link of root.querySelectorAll('.reply-text .citation,.nexus-note .citation,.nexus-head .citation')){
  const prev=link.previousSibling;
  if(!prev||prev.nodeType!==Node.TEXT_NODE)continue;
  const word=prev.data.match(/[^ \t\n]{1,32}$/);
  if(!word)continue;
  const holder=document.createElement('span');
  holder.className='cited-word';
  const end=prev.splitText(word.index);
  link.before(holder);
  holder.append(end,link)
 }
}
function revealAnswer(root){
 if(reduced.matches||!root.animate)return;
 const prose=root.querySelector('.reply-text');
 if(!prose){root.animate([{opacity:.55,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:170,easing:'ease-out'});return}
 // Le texte et sa mise en page sont disponibles dès le premier rendu, même pendant l’animation.
 const first=prose.querySelector('p');
 if(first&&first.textContent.length<550){
  const walk=document.createTreeWalker(first,NodeFilter.SHOW_TEXT);
  const pieces=[],nodes=[];
  while(walk.nextNode())if(!walk.currentNode.parentElement.closest('a,button,svg,code'))nodes.push(walk.currentNode);
  for(const node of nodes){
   const fragment=document.createDocumentFragment();
   for(const piece of node.data.match(/[ \n\t]+|[^ \n\t]+[ \n\t]*/gu)||[]){
    if(!piece.trim()){fragment.append(piece);continue}
    const part=document.createElement('span');
    part.textContent=piece;pieces.push(part);fragment.append(part)
   }
   node.replaceWith(fragment)
  }
  for(const link of first.querySelectorAll('.citation')){
   link.animate([{opacity:0},{opacity:1}],{duration:120,delay:Math.min(310,pieces.length*19),fill:'backwards'})
  }
  for(const [i,part] of pieces.entries()){
   const effect=part.animate([{opacity:0},{opacity:1}],{duration:120,delay:i*Math.min(22,310/Math.max(1,pieces.length)),fill:'backwards',easing:'ease-out'});
   effect.onfinish=()=>part.replaceWith(part.textContent)
  }
 }
 const blocks=[...prose.children].filter(el=>el!==first);
 for(const [i,block] of blocks.entries()){
  block.animate([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'none'}],
   {duration:185,delay:Math.min(390,(first?185:0)+i*50),fill:'backwards',easing:'ease-out'})
 }
}
