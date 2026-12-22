'use strict';
/* Pilot view only. Route, lesson data, quiz and badges still belong to game.js. */
window.renderDeeringNeighbors = (screen, chapter, world, backHref) => {
 screen.append(document.getElementById('deering-pilot-template').content.cloneNode(true));
 const root=screen.querySelector('#deering-pilot');
 root.querySelector('.eyebrow').textContent='CHAPTER '+chapter.chapterNumber+' • '+world.title.toUpperCase();
 root.querySelector('h1').textContent=chapter.title;
 root.querySelector('#pilot-question').textContent=chapter.ask;
 root.querySelector('.try-box').textContent=chapter.tryIt;
 for(const clue of chapter.visualLabels ?? []){
  const li=document.createElement('li');li.textContent=clue;root.querySelector('.clues').append(li);
 }
 const reading=root.querySelector('.reading');
 for(const [index,[heading,copy]] of chapter.facts.entries()){
  const article=document.createElement('article'), h=document.createElement('h3'), p=document.createElement('p');
  h.textContent=heading;p.textContent=copy;article.append(h,p);
  if(index===1){const image=document.createElement('img');image.className='pinecone';image.alt='';image.src='pilot-assets/pinecone.webp';article.append(image);}
  reading.append(article);
 }
 for(const [caption,url] of chapter.sources){
  const item=document.createElement('li'), a=document.createElement('a');
  a.textContent=caption;a.href=url;item.append(a);root.querySelector('.sources').append(item);
 }
 root.querySelector('.action.primary').href='#quiz-'+chapter.slug;
 root.querySelector('.action:not(.primary)').href=backHref;
 const picture=root.querySelector('.picture');
 const target=root.querySelector('.hotspot');
 const feedback=root.querySelector('.feedback');
 const replay=root.querySelector('.replay');
 let found=false;
 const ranger=root.querySelector('.ranger-tap');
 const face=ranger.querySelector('.ranger-face');
 const notebook=root.querySelector('.ranger-notebook');
 const note=notebook.querySelector('.ranger-note');
 const line=notebook.querySelector('.ranger-line');
 function rangerMood(mood){face.dataset.mood=mood;}
 function showNotebook(open){
  notebook.hidden=!open;
  ranger.setAttribute('aria-expanded',String(open));
  ranger.querySelector('small').textContent=open?'Close my field notebook':'Open my field notebook';
  rangerMood(found?'delighted':open?'curious':'neutral');
 }
 ranger.addEventListener('click',()=>showNotebook(notebook.hidden));
 root.querySelector('.pilot-ranger').addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!notebook.hidden){event.preventDefault();showNotebook(false);ranger.focus();}
 });
 notebook.querySelector('[data-note="clue"]').addEventListener('click',()=>{
  note.textContent='Look below the branches, where the tree shades the ground.';
  rangerMood(found?'delighted':'curious');
 });
 notebook.querySelector('[data-note="fact"]').addEventListener('click',()=>{
  note.textContent='A palo verde can be a nurse tree. Its shade helps a young saguaro stay cooler.';
 });
 target.addEventListener('click',event=>{
  event.stopPropagation();
  if(found)return;
  found=true;
  rangerMood('delighted');
  line.textContent='You spotted it, explorer!';
  note.textContent='';
  picture.classList.add('found');
  target.setAttribute('aria-pressed','true');
  feedback.textContent='You found it! The palo verde’s shade shelters the baby saguaro.';
  replay.hidden=false;
 });
 picture.addEventListener('click',()=>{
  if(!found)feedback.textContent='Look near the ground. Can you find the little cactus?';
 });
 replay.addEventListener('click',()=>{
  found=false;
  rangerMood(notebook.hidden?'neutral':'curious');
  line.textContent='Hang on. Did you see that?';
  note.textContent='';
  picture.classList.remove('found');
  target.setAttribute('aria-pressed','false');
  feedback.textContent='Can you spot the baby cactus? Tap it.';
  replay.hidden=true;
  target.focus({preventScroll:true});
 });
 root.querySelectorAll('.trail a').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  const section=root.querySelector(link.getAttribute('href'));
  section.scrollIntoView({behavior:'instant',block:'start'});
  section.tabIndex=-1;
  section.focus({preventScroll:true});
 }));
};
