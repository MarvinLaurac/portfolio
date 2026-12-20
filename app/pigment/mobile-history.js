// La liste de discussions est partagée avec la colonne de l’ordinateur.
function bindMobileHistory(){
 const pane=historyDrawer.querySelector('.history-pane'),close=$('#close-history');
 const page=$('.page'),curve='cubic-bezier(.22,.82,.22,1)';
 let drag=null,closing=false,motion;
 close.innerHTML=icon('x',19);
 function place(x){
  const progress=Math.max(0,Math.min(1,x/pane.offsetWidth));
  historyDrawer.style.setProperty('--reveal',progress);
  pane.style.transform='translateX('+((progress-1)*100)+'%)'
 }
 function finish(open,animated=true){
  if(!historyDrawer.open)return;
  closing=!open;
  const from=pane.getBoundingClientRect().left;
  motion?.cancel();
  const width=pane.offsetWidth,to=open?0:-width;
  place(open?width:0);
  const done=()=>{
   motion=null;
   if(!open)hideThreads();
   closing=false
  };
  if(!animated||reduced.matches||Math.abs(from-to)<2){done();return}
  motion=pane.animate([{transform:'translateX('+from+'px)'},{transform:'translateX('+to+'px)'}],
    {duration:open?235:175,easing:curve});
  motion.onfinish=done
 }
 function openHistory(interactive=false){
  if(!mobileLayout.matches||historyDrawer.open)return;
  closeMenu();toggleOptions(false);gestures.hidePeek();
  conversationOptions.focus({preventScroll:true});
  refreshHistory(queued?outgoing.textContent:'');
  historyDrawer.showModal();
  place(0);shadeList();
  if(!interactive)finish(true)
 }
 mobileHistory.addEventListener('click',()=>openHistory());
 close.addEventListener('click',()=>finish(false));
 historyDrawer.addEventListener('click',e=>{if(e.target===historyDrawer)finish(false)});
 historyDrawer.addEventListener('cancel',e=>{e.preventDefault();finish(false)});
 historyDrawer.addEventListener('close',()=>{
  drag=null;closing=false;motion?.cancel();motion=null;
  historyDrawer.classList.remove('dragging');
  gestures.hidePeek()
 });
 mobileLayout.addEventListener('change',()=>{
  drag=null;hideThreads();refreshHistory(queued?outgoing.textContent:'')
 });
 // Commencer dans la marge. Un tableau, un champ ou un curseur reste libre.
 document.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!mobileLayout.matches||closing)return;
  if(!e.isPrimary){cancelDrag();return}
  if(e.target.closest('input,textarea,select,button:not([data-thread]),a,.table-scroll,[contenteditable="true"]'))return;
  const opened=historyDrawer.open;
  if(!opened&&(e.clientX>38||!page.contains(e.target)||menu||!panel.hidden||spoken||moving||
     document.querySelector('dialog[open]')||(window.visualViewport?.scale||1)>1.01))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,opened,active:false,distance:0}
 },{passive:true});
 document.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=(e.clientX-drag.x)*(drag.opened?-1:1),dy=Math.abs(e.clientY-drag.y);
  if(!drag.active){
   if(dy>9&&dy>dx||dx< -8){drag=null;return}
   if(dx<12||dx<dy*1.55)return;
   drag.active=true;
   gestures.hidePeek();
   if(!drag.opened)openHistory(true);
   motion?.cancel();motion=null;
   historyDrawer.classList.add('dragging');
   try{historyDrawer.setPointerCapture(e.pointerId)}catch{}
  }
  drag.distance=Math.max(dx,0);
  if(!reduced.matches)place(drag.opened?pane.offsetWidth-drag.distance:drag.distance)
 },{passive:true});
 function endDrag(cancel){
  const d=drag;drag=null;
  if(!d?.active)return;
  historyDrawer.classList.remove('dragging');
  const change=!cancel&&d.distance>=Math.min(72,pane.offsetWidth*.21);
  finish(change?!d.opened:d.opened)
 }
 function cancelDrag(){endDrag(true)}
 document.addEventListener('pointerup',e=>{if(e.pointerId===drag?.id)endDrag(false)});
 document.addEventListener('pointercancel',e=>{if(e.pointerId===drag?.id)cancelDrag()});
 window.addEventListener('blur',cancelDrag)
}
