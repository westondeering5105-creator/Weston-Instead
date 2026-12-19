'use strict';
window.explorerVisuals=(()=>{
 const lessonArt=['fish','shark','whale','octopus','reef'];
 const themes={learn:'globe',creatures:'reef',water:'depth',map:'globe',land:'land',rivers:'current',skills:'ranger',home:'ranger',expeditions:'compass'};
 function art(key,extra=''){const img=document.createElement('img');img.className='ex-art '+extra;img.alt='';img.width=336;img.height=336;img.src='field-art/'+key+'.webp';img.decoding='async';return img;}
 function tile(el,key){el.prepend(art(key,'ex-tile-art'));el.classList.add('ex-press');}
 function fact(page,title,copy,key){const row=document.createElement('div'),words=document.createElement('div');row.className='ex-fact';if(title)words.append(title);words.append(copy);row.append(art(key),words);page.append(row);}
 function clue(el,key='ranger'){el.classList.add('ex-picture-clue');el.prepend(art(key));return el;}
 function choice(el,i){const badge=document.createElement('span');badge.className='ex-stamp';badge.setAttribute('aria-hidden','true');badge.textContent=['✦','◈','✹'][i];el.prepend(badge);return el;}
 function trail(to,slug,ch,world,index){
  const nav=document.querySelector('.ex-trail');
  const ocean=['learn','creatures','lesson'].includes(to)||(to==='chapter'&&!world)||(to==='quiz'&&!world);
  nav.hidden=!ocean;nav.replaceChildren();if(!ocean)return;
  const first=index>=0||slug==='creatures'||to==='creatures';
  const links=[['Ocean map','#learn','globe']];
  if(first)links.push(['Sea creatures','#creatures','reef']);
  if(index>=0)links.push(['Dive '+(index+1),'#lesson-'+(index+1),lessonArt[index]]);
  else if(to==='chapter'||to==='quiz'&&ch)links.push([ch.slug==='water'?'Ocean water':'Five oceans','#'+ch.slug,themes[ch.slug]]);
  for(const [label,href,key] of links){const a=document.createElement('a');a.href=href;a.className='ex-press';a.append(art(key),label);if(location.hash===href)a.setAttribute('aria-current','page');nav.append(a);}
 }
 // Include static cards and headers without reworking the approved desert pilot.
 for(const a of document.querySelectorAll('.chapter-tile'))tile(a,themes[a.hash.slice(1)]||'ranger');
 for(const [selector,key] of [['#learn > p:not(.kicker)','globe'],['#creatures > p:not(.kicker)','reef'],['#home .print-panel > div','compass'],['#home details.field-plans p','ranger']]){
  for(const box of document.querySelectorAll(selector))clue(box,key);
 }
 for(const a of document.querySelectorAll('.btn'))if(!a.closest('#deering-pilot'))a.classList.add('ex-press');
 document.addEventListener('click',e=>{
  const el=e.target.closest('.ex-press'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!el||reduce||el.closest('#deering-pilot'))return;el.classList.add('ex-popping');setTimeout(()=>el.classList.remove('ex-popping'),175);
 },true);
 return {art,tile,clue,fact,choice,trail,themes,lessonArt};
})();
