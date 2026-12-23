'use strict';
(()=>{
 const root=document.getElementById('tide-puzzle');
 if(!root)return;
 const board=root.querySelector('.tide-board'),tray=root.querySelector('.tide-tray');
 const message=root.querySelector('[data-tide-message]'),reward=root.querySelector('.tide-reward');
 const hint=root.querySelector('[data-tide-hint]'),undo=root.querySelector('[data-tide-undo]'),reset=root.querySelector('[data-tide-reset]');
 const names=['Barnacles on rock','Seaweed','Rock and water','Big sea star and shell','Little sea star','Anemone and spiral shell'];
 const count=names.length,slots=[],pieces=[],placed=[];
 let selected=null;
 const spot=['top left','top middle','top right','bottom left','bottom middle','bottom right'];
 function tile(cls,i){
  const b=document.createElement('button');b.type='button';b.className=cls;
  b.style.setProperty('--piece-x',(i%3)*50+'%');b.style.setProperty('--piece-y',i<3?'0%':'100%');
  return b;
 }
 function labelStatus(extra=''){
  const n=placed.length;
  message.textContent=n===count?'Picture complete! You rebuilt the tide pool.':(extra?extra+' ':'')+n+' of '+count+' pieces placed.';
  reward.hidden=n!==count;undo.disabled=!n;
 }
 function select(i){
  selected=i;
  pieces.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
 }
 function setPlaced(i,used){
  slots[i].toggleAttribute('data-filled',used);
  slots[i].setAttribute('aria-label',(used?'Filled: ':'Empty: ')+spot[i]);
  slots[i].disabled=used;
  pieces[i].toggleAttribute('data-used',used);
  pieces[i].disabled=used;
 }
 function shuffle(){
  const before=[...tray.children],order=[...pieces];
  for(let i=count-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  if(order.every((p,i)=>p===pieces[i])||order.every((p,i)=>p===before[i]))order.push(order.shift());
  tray.replaceChildren(...order);
 }
 for(let i=0;i<count;i++){
  const a=tile('tide-slot',i),b=tile('tide-piece',i);
  a.setAttribute('aria-label','Empty: '+spot[i]);b.setAttribute('aria-label',names[i]+' puzzle piece');b.setAttribute('aria-pressed','false');
  a.addEventListener('click',event=>{
   const byKey=event.detail===0;
   if(selected===null){labelStatus('Pick a piece first.');if(byKey)tray.querySelector('button:not(:disabled)')?.focus();return;}
   if(i!==selected){labelStatus('Not quite. Try another spot.');return;}
   placed.push(i);setPlaced(i,true);select(null);labelStatus();
   if(byKey)(tray.querySelector('button:not(:disabled)')||reset).focus();
  });
  b.addEventListener('click',event=>{
   const next=selected===i?null:i;
   select(next);labelStatus(next===null?'':'Now pick a spot.');
   if(next!==null&&event.detail===0)board.querySelector('button:not(:disabled)')?.focus();
  });
  slots.push(a);pieces.push(b);board.append(a);
 }
 shuffle();
 hint.addEventListener('click',()=>{
  const hiding=!board.hasAttribute('data-clue-off');
  board.toggleAttribute('data-clue-off',hiding);
  hint.setAttribute('aria-pressed',String(!hiding));hint.textContent=hiding?'Show picture clue':'Hide picture clue';
 });
 undo.addEventListener('click',()=>{
  const i=placed.pop();if(i===undefined)return;
  setPlaced(i,false);select(null);labelStatus('Piece returned.');
  if(undo.disabled)pieces[i].focus();
 });
 reset.addEventListener('click',()=>{
  placed.splice(0);for(let i=0;i<count;i++)setPlaced(i,false);
  select(null);shuffle();labelStatus('Pieces shuffled.');
 });
 if(new URLSearchParams(location.search).get('puzzle')==='tide-pool'){
  root.open=true;
  if(location.hash==='#creatures')window.addEventListener('load',()=>requestAnimationFrame(()=>root.scrollIntoView({block:'start'})),{once:true});
 }
})();
