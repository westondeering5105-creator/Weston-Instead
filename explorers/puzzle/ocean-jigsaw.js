'use strict';
window.oceanJigsaw=(()=>{
 const configs={
  water:{id:'deep-dive',title:'Dive into the deep',image:'depth.webp',hint:'Can you find where the sunlight fades?',note:'Sunlight lights up the top of the ocean. Go far enough down and none of it reaches the midnight zone.',pieces:['Surface waves on the left','Sunbeams at the surface','Surface waves on the right','Turquoise water on the left','Where the light fades','Turquoise water on the right','Deep plants on the left','Deep ocean floor','Deep plants on the right']},
  map:{id:'ocean-globe',title:'Put the ocean globe together',image:'globe.webp',hint:'Point to the Atlantic between the Americas and Africa.',note:'The water connects around the globe. We give five big parts of it different names.',pieces:['North America’s northwest','Greenland and the north Atlantic','Europe and north Africa','Central America and the Pacific','Middle of the Atlantic','Africa and the Indian Ocean','South Pacific and left globe edge','South America and Antarctica','South Atlantic and right globe edge']}
 };
 const svgNS='http://www.w3.org/2000/svg', cache=new Map(), n=9;
 const east=[1,-1,-1,1,1,-1],south=[-1,1,-1,1,-1,1];
 const positions=['top left','top center','top right','middle left','center','middle right','bottom left','bottom center','bottom right'];
 const html=(tag,cls,value)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(value)el.textContent=value;return el;};
 const svg=(tag,attrs)=>{const el=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el;};
 // Shared edges use opposite signs so tabs and sockets have matching outlines.
 function outline(row,col){
  let d='M0 0';
  const edge=(x,y,dx,dy,type)=>{
   const at=(t,b)=>[x+dx*t+dy*b*type,y+dy*t-dx*b*type].join(' ');
   if(type)d+=' L'+at(34,0)+' C'+[at(42,0),at(45,4),at(40,8)].join(' ')+' C'+[at(28,23),at(72,23),at(60,8)].join(' ')+' C'+[at(55,4),at(58,0),at(66,0)].join(' ');
   d+=' L'+at(100,0);
  };
  edge(0,0,1,0,row?-south[(row-1)*3+col]:0);
  edge(100,0,0,1,col<2?east[row*2+col]:0);
  edge(100,100,-1,0,row<2?south[row*3+col]:0);
  edge(0,100,0,-1,col?-east[row*2+col-1]:0);
  return d+' Z';
 }
 function make(c){
  const root=html('details','tide-puzzle ocean-jigsaw');root.id='puzzle-'+c.id;
  const summary=html('summary','tide-summary'),thumb=html('img');thumb.src='field-art/'+c.image;thumb.alt='';thumb.width=65;thumb.height=65;
  const words=html('span');words.append(html('small','','RUCKUS’S FIELD GAME'),html('strong','',c.title),html('span','','Nine jigsaw pieces. No timer.'));
  summary.append(thumb,words);
  const body=html('div','tide-body'),help=html('p','tide-help','Tap a piece. Then tap where it fits.');help.id=c.id+'-help';
  const layout=html('div','tide-layout'),board=html('div','ocean-board'),tray=html('div','ocean-tray');
  for(const [box,group,title] of [[board,'Jigsaw board','The picture'],[tray,'Jigsaw pieces','Your pieces']]){
   box.setAttribute('role','group');box.setAttribute('aria-label',group);box.setAttribute('aria-describedby',help.id);
   const col=html('div');col.append(html('h2','',title),box);layout.append(col);
  }
  const state=html('p','tide-message','0 of 9 pieces placed.');state.setAttribute('role','status');state.setAttribute('aria-live','polite');
  const actions=html('div','tide-actions');
  const button=text=>{const b=html('button','',text);b.type='button';return b;};
  const hint=button('Hide picture clue'),undo=button('Undo'),reset=button('Shuffle & start over');
  hint.setAttribute('aria-pressed','true');undo.disabled=true;actions.append(hint,undo,reset);
  const reward=html('aside','tide-reward');reward.hidden=true;
  const mascot=html('img');mascot.src='ruckus-art/standing.webp';mascot.alt='';mascot.width=62;mascot.height=88;
  const note=html('div');note.append(html('strong','',c.hint),html('p','',c.note));reward.append(mascot,note);
  body.append(help,layout,state,actions,reward);root.append(summary,body);
  let choice=null;
  const placed=[],cells=[],pieces=[];
  function tile(i,side){
   const col=i%3,row=Math.floor(i/3),d=outline(row,col);
   const tile=button();tile.className='ocean-cell';
   const art=svg('svg',{viewBox:'0 0 100 100','aria-hidden':'true',focusable:'false'});
   const clipId=c.id+'-'+side+'-'+i,defs=svg('defs',{}),clip=svg('clipPath',{id:clipId});
   clip.append(svg('path',{d}));defs.append(clip);
   art.append(defs,svg('image',{href:'field-art/'+c.image,x:-100*col,y:-100*row,width:300,height:300,'clip-path':'url(#'+clipId+')',class:'tile-photo'}),svg('path',{d,class:'tile-line'}));
   tile.append(art);return tile;
  }
  function status(prefix=''){
   const done=placed.length===n;
   state.textContent=done?'Picture complete! You solved the jigsaw.':(prefix?prefix+' ':'')+placed.length+' of '+n+' pieces placed.';
   board.toggleAttribute('data-finished',done);reward.hidden=!done;undo.disabled=!placed.length;
  }
  function choose(i){choice=i;pieces.forEach((b,index)=>b.setAttribute('aria-pressed',String(index===i)));}
  function place(i,used){
   cells[i].toggleAttribute('data-filled',used);cells[i].disabled=used;cells[i].setAttribute('aria-label',(used?'Filled: ':'Empty: ')+positions[i]);
   pieces[i].toggleAttribute('data-used',used);pieces[i].disabled=used;
  }
  function shuffle(){
   const order=[...pieces],before=[...tray.children];
   for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
   if(order.every((b,i)=>b===pieces[i])||order.every((b,i)=>b===before[i]))order.push(order.shift());
   tray.replaceChildren(...order);
  }
  const firstPiece=()=>tray.querySelector('button:not(:disabled)');
  for(let i=0;i<n;i++){
   const cell=tile(i,'board'),piece=tile(i,'tray');
   cell.setAttribute('aria-label','Empty: '+positions[i]);piece.setAttribute('aria-label',c.pieces[i]+' puzzle piece');piece.setAttribute('aria-pressed','false');
   cell.addEventListener('click',e=>{
    if(choice===null){status('Pick a piece first.');if(e.detail===0)firstPiece()?.focus();return;}
    if(i!==choice){status('Not quite. Try another spot.');return;}
    placed.push(i);place(i,true);choose(null);status();
    if(e.detail===0)(firstPiece()||reset).focus();
   });
   piece.addEventListener('click',e=>{
    choose(choice===i?null:i);status(choice===null?'':'Now pick a spot.');
    if(choice!==null&&e.detail===0)board.querySelector('button:not(:disabled)')?.focus();
   });
   board.append(cell);cells.push(cell);pieces.push(piece);
  }
  shuffle();
  hint.addEventListener('click',()=>{
   const hiding=!board.hasAttribute('data-clue-off');board.toggleAttribute('data-clue-off',hiding);
   hint.setAttribute('aria-pressed',String(!hiding));hint.textContent=hiding?'Show picture clue':'Hide picture clue';
  });
  undo.addEventListener('click',()=>{
   const i=placed.pop();if(i===undefined)return;
   place(i,false);choose(null);status('Piece returned.');if(undo.disabled)pieces[i].focus();
  });
  reset.addEventListener('click',()=>{placed.length=0;for(let i=0;i<n;i++)place(i,false);choose(null);shuffle();status('Pieces shuffled.');});
  return root;
 }
 function mount(parent,slug){
  const c=configs[slug];if(!c)return;
  if(!cache.has(slug))cache.set(slug,make(c));
  const root=cache.get(slug);parent.append(root);
  if(new URLSearchParams(location.search).get('puzzle')===c.id){
   root.open=true;requestAnimationFrame(()=>{if(root.isConnected&&!parent.hidden)root.scrollIntoView({block:'start'});});
  }
 }
 return {mount};
})();
