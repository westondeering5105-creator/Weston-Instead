'use strict';
const vx=window.explorerVisuals, trailArt=window.trailArtV7;
const oceanFactArt=[
 ['bony-skeleton','gills','eel'],
 ['shark','whale-shark','ray'],
 ['dolphin-calf','blowhole','orca'],
 ['arms','mollusks','ink'],
 ['crabs','reef','turtle-penguin']
];
document.querySelector('.hub-ask')?.addEventListener('click',()=>{
 const trigger=document.querySelector('.ruckus-trigger');
 if(trigger?.getAttribute('aria-expanded')==='false')trigger.click();
 else document.querySelector('#ruckus-panel input')?.focus();
});
let lessons=[], creatureBank=[], bank=[], active='creatures', games={}, game, startError=false;
const worlds=window.fieldExpeditions||[];
const chapters=[...window.oceanChapters,...worlds.flatMap(w=>w.chapters.map((c,i)=>({...c,world:w.slug,chapterNumber:i+1})))];
const getWorld=(c)=>worlds.find(w=>w.slug===c?.world);
const activeChapter=()=>chapters.find(c=>c.slug===active);
const chapterListHref=(c)=>getWorld(c)?'#'+getWorld(c).slug:'#learn';
const finished=new Set();
const fresh=()=>({i:0,score:0,answered:false});
const q=(s)=>document.querySelector(s);
const n=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!=null)a.textContent=text;return a};
function link(text,href,cls='btn ink'){const a=n('a',cls+(cls.includes('btn')?' ex-press':''),text);a.href=href;return a}
function button(text,cb,cls='btn ink'){const b=n('button',cls+' ex-press',text);b.type='button';b.addEventListener('click',cb);return b}
function head(el,label,title){el.append(n('p','kicker dark',label));const h=n('h1','',title);h.tabIndex=-1;el.append(h);}
function tiles(){for(const id of ['#lesson-index']){const dest=q(id);dest.replaceChildren();lessons.forEach((l,i)=>{const a=link(l.title,'#lesson-'+(i+1),'tile');vx.tile(a,vx.lessonArt[i]);dest.append(a);});}}
function lesson(i){const el=q('#lesson'),l=lessons[i];el.replaceChildren();head(el,'DIVE STOP '+(i+1)+' OF 5',l.title);const card=n('div','lesson-body');card.append(vx.art(vx.lessonArt[i],'ex-hero-art'),n('p','intro',l.intro));const ul=n('ul','facts ex-illustrated-list');l.facts.forEach((f,k)=>{const item=n('li');vx.fact(item,null,n('p','',f),oceanFactArt[i][k]||vx.lessonArt[i]);ul.append(item);});card.append(ul,vx.clue(n('p','clue','Try it: '+l.challenge)));el.append(card);const actions=n('div','actions');actions.append(i===4?link('Play ocean trivia','#quiz'):link('Next discovery','#lesson-'+(i+2)),i===0?link('All creatures','#creatures','btn light'):link('Previous discovery','#lesson-'+i,'btn light'));el.append(actions);}
function restart(){game=games[active]=fresh();quiz(true);}
function useBank(slug){active=slug;bank=slug==='creatures'?creatureBank:chapters.find(c=>c.slug===slug).q;game=games[active]??(games[active]=fresh());}
function quiz(focus=false){const el=q('#quiz');el.replaceChildren();
 if(game.i>=bank.length){const ch=activeChapter(),world=getWorld(ch);finished.add(active);const stamps=world?.chapters.filter(c=>finished.has(c.slug)).length??0;const won=!world||stamps===world.chapters.length;head(el,'MISSION COMPLETE',won?'Badge earned!':'Field stamp earned!');const card=n('div','quiz-card');if(won)card.append(badge(world?.badge));card.append(n('p','intro','You found '+game.score+' of '+bank.length+' answers.'),n('p','',world?(won?'You finished every chapter in this expedition!':'You’ve earned '+stamps+' of '+world.chapters.length+' stamps. Finish all three to collect your badge.'):'That’s a full dive. Every answer you missed was another thing you learned.'));const row=n('div','actions');row.append(button('Play again',restart),link('Revisit this chapter','#'+active,'btn light'),link('All chapters',chapterListHref(ch),'btn light'));card.append(row);el.append(card);}
 else {const [prompt,...rest]=bank[game.i];const [a,b,c,correct,why,topic]=rest;head(el,'RUCKUS’S CHALLENGE',getWorld(activeChapter())?'Field challenge':'Ocean trivia');const status=n('div','progress');status.append(n('span','','Question '+(game.i+1)+' of '+bank.length),n('span','','Score: '+game.score));el.append(status);const tr=n('div','track'),bar=n('span');tr.setAttribute('aria-hidden','true');bar.style.width=(game.i/bank.length*100)+'%';tr.append(bar);el.append(tr);const card=n('div','quiz-card'),h=n('h2','',prompt),opts=n('div','answers'),fb=n('div','feedback'),go=n('div','actions');h.tabIndex=-1;fb.setAttribute('aria-live','polite');const portrait=vx.art('ranger','ex-hero-art ruckus-quiz-portrait');portrait.src='ruckus-art/standing.webp';card.append(portrait,h,opts,fb,go);el.append(card);
  function showAnswer(chosen){game.answered=true;game.chosen=chosen;[...opts.children].forEach((btn,index)=>{btn.disabled=true;if(index===correct){btn.classList.add('good');btn.append(' ✓');}else if(index===chosen){btn.classList.add('miss');btn.append(' ×');}});status.lastChild.textContent='Score: '+game.score;fb.replaceChildren(n('strong','',chosen===correct?'You got it!':'Good guess!'),vx.clue(n('span','',why),active==='creatures'?vx.lessonArt[topic]:(trailArt[active]?.cover||vx.themes[active]||'ranger')));const next=button(game.i===bank.length-1?'See my badge':'Next question',()=>{game.i++;game.answered=false;quiz(true);});go.replaceChildren(next,link('Read this lesson',active==='creatures'?'#lesson-'+(topic+1):'#'+active,'btn light'));return next;}
  [a,b,c].forEach((label,idx)=>opts.append(vx.choice(button(label,()=>{if(game.answered)return;if(idx===correct)game.score++;showAnswer(idx).focus();},'btn option'),idx)));
  if(game.answered)showAnswer(game.chosen);if(focus)h.focus();
 }
 if(focus&&game.i>=bank.length)el.querySelector('h1').focus();
}
function badge(label){
 const fragment=q('#badge-template').content.cloneNode(true);
 if(label){const card=fragment.querySelector('.merit');card.firstElementChild.textContent=label.toUpperCase();card.setAttribute('aria-label',label+' badge with the Deering crest');}
 return fragment;
}
function expeditionTiles(){
 for(const id of ['#expedition-menu','#expedition-index']){
  const el=q(id);if(!el)continue;el.replaceChildren();
  for(const w of [{slug:'learn',title:'Ocean Explorer',subtitle:'Salt water, sea creatures, and the five oceans.',icon:'🐋',theme:'ocean'},...worlds]){
   const a=link(w.title,'#'+w.slug,'tile expedition-tile '+w.theme);
   const title=n('strong','',w.title), theme=n('span','kicker dark',w.icon+'  FIELD GUIDE'), sub=n('small','',w.subtitle);
   a.replaceChildren(theme,title,sub);vx.tile(a,vx.themes[w.slug]|| (w.theme==='land'?'land':w.theme==='river'?'current':'ranger'));el.append(a);
  }
 }
}
function worldPage(w){
 const el=q('#expedition');el.replaceChildren();head(el,'DEERING EXPEDITIONS',w.title);
 el.append(vx.clue(n('p','intro',w.ask),vx.themes[w.slug]||'ranger'),n('p','',w.subtitle));
 const grid=n('div','chapter-grid');w.chapters.forEach((c,i)=>{
  const a=link(c.title,'#'+c.slug,'tile chapter-tile '+w.theme);
  a.replaceChildren(n('span','kicker dark','CHAPTER '+(i+1)+(finished.has(c.slug)?' • STAMP EARNED':'')),n('strong','',c.title),n('small','',c.subtitle));vx.tile(a,trailArt[c.slug]?.cover||'ranger');grid.append(a);
 });el.append(grid);
 const stamps=w.chapters.filter(c=>finished.has(c.slug)).length; const goals=n('aside','print-panel trail-pass'),words=n('div','');
 words.append(n('p','kicker dark','FIELD PASS'),n('h2','',w.badge),n('p','',stamps+' of 3 chapter stamps this visit.'));
 goals.append(words,link('Printable field notes','#print-'+w.slug,'btn ink'));el.append(goals);
 if(stamps===3)el.append(badge(w.badge));el.append(link('All expeditions','#expeditions','trail-back'));
}
function printWorld(w){
 const el=q('#field-print');el.replaceChildren();head(el,'PRINTABLE FIELD NOTES',w.title);
 el.append(n('p','',w.ask),n('p','field-name','Explorer: ________________________________'));
 const list=n('div','paper-chapters');
 for(const c of w.chapters){
  const part=n('section','paper-chapter');part.append(n('h2','',c.title),n('p','','Field test: '+c.tryIt),n('p','draw-line','What did you notice? Draw or write it here.'));
  list.append(part);
 }
 const actions=n('div','actions no-print');actions.append(button('Print or save as PDF',()=>window.print()),link('Back to the expedition','#'+w.slug,'btn light'));el.append(list,actions);
}
function chapter(c){
 const el=q('#chapter');el.replaceChildren();const w=getWorld(c), pictures=trailArt[c.slug];
 if(c.slug==='land-neighbors'){
  window.renderDeeringNeighbors(el,c,w,chapterListHref(c));
  el.querySelectorAll('.reading article').forEach((article,i)=>{
   const key=pictures?.facts[i]; if(key) article.prepend(vx.art(key,'pilot-reading-art'));
  });
  return;
 }
 head(el,'CHAPTER '+(c.chapterNumber??(chapters.indexOf(c)+2))+' • '+(w?.title??c.subtitle).toUpperCase(),c.title);
 window.oceanJigsaw?.mount(el,c.slug);
 const card=n('div','lesson-body'), scene=pictures?.cover||vx.themes[c.slug]||'ranger';card.append(vx.art(scene,'ex-hero-art'),n('p','kicker dark','ASK'),n('p','intro',c.ask));
 const labels=c.visualLabels??(c.slug==='water'?['Sunlight • bright','Twilight • dim','Midnight • no sunlight']:c.slug==='map'?['Pacific','Atlantic','Indian','Arctic','Southern']:[]);
 if(labels.length){const key=n('ul','field-key '+c.slug);key.setAttribute('aria-label',c.slug==='water'?'Light zones from shallow to deep':c.slug==='map'?'The five ocean regions':'Clues in this chapter');labels.forEach(label=>key.append(n('li','',label)));card.append(key);}
 card.append(n('p','kicker dark lesson-tag','SPOT'));
 c.facts.forEach(([title,copy],i)=>vx.fact(card,n('h3','',title),n('p','',copy),pictures?.facts[i]||(c.slug==='water'?['current','reef','depth','current'][i]:scene)));
 card.append(n('p','kicker dark lesson-tag','TRY'),vx.clue(n('p','clue',c.tryIt),pictures?.tryArt||(c.slug==='water'?'current':'ranger')));
 const sources=n('details','source-list');sources.append(n('summary','','Read more with a grown-up'));
 for(const [label,url] of c.sources)sources.append(link(label,url,''));
 card.append(sources);el.append(card);const actions=n('div','actions');actions.append(link('Play 5 questions','#quiz-'+c.slug),link('All chapters',chapterListHref(c),'btn light'));el.append(actions);
}
function route(focus=true){let route=location.hash.slice(1),target='home';if(route==='main'){q('#main').focus();return;}document.body.classList.toggle('is-deering-pilot',route==='land-neighbors');if(['learn','creatures'].includes(route))target=route;const world=worlds.find(w=>w.slug===route);if(world){target='expedition';worldPage(world);}const toPrint=worlds.find(w=>'print-'+w.slug===route);if(toPrint){target='field-print';printWorld(toPrint);}const chapterData=chapters.find(c=>c.slug===route);if(chapterData){target='chapter';chapter(chapterData);}const slug=route==='quiz'&&creatureBank.length?'creatures':chapters.find(c=>'quiz-'+c.slug===route)?.slug;if(slug){target='quiz';useBank(slug);quiz();}const m=route.match(/^lesson-([1-5])$/);if(m&&lessons.length){target='lesson';lesson(Number(m[1])-1);}const trailChapter=chapterData||(slug&&slug!=='creatures'?chapters.find(c=>c.slug===slug):null);vx.trail(target,slug,trailChapter,getWorld(trailChapter),m&&lessons.length?Number(m[1])-1:-1);for(const el of document.querySelectorAll('.screen'))el.hidden=el.id!==target;if(focus){document.querySelector('#'+target+' h1')?.focus();window.scrollTo(0,0);}}
expeditionTiles();
route(false);
window.addEventListener('hashchange',()=>route());
fetch('discovery.json').then(r=>{if(!r.ok)throw new Error('No lessons');return r.json()}).then(data=>{lessons=data;creatureBank=data.flatMap((l,i)=>l.q.map(item=>[...item,i]));tiles();route(false)}).catch(()=>{if(startError)return;startError=true;q('#lesson-index').append(n('p','','The lessons didn’t load. Refresh to try again, or use the PDF below.'));});
