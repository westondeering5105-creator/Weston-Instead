'use strict';
(() => {
const notes=[
 [
  "Why is the ocean salty?",
  [
   "why (is|are) (the )?(ocean|sea|oceans|seas|ocean water|sea water|seawater) (so )?salty",
   "why (does|do) (the )?(ocean|sea|ocean water) taste salty",
   "where (does|did) (the )?salt (in the ocean )?come from",
   "(ocean|sea) salt"
  ],
  "Rain and rivers carry tiny bits of dissolved minerals from rocks to the ocean. When water goes back into the air, the salt stays behind!"
 ],
 [
  "Where does ocean water go?",
  [
   "(how does|what is) (the )?water cycle( work)?",
   "where does (ocean|sea) water (go|come from)",
   "(the )?water cycle",
   "what is evaporation"
  ],
  "Some ocean water warms up and rises into the air as invisible vapor. It can help form clouds and fall as rain. Rivers can carry that water back to the ocean."
 ],
 [
  "What makes an ocean current?",
  [
   "what (is|are|makes|causes) (an? |the )?(ocean |sea )?currents?",
   "what (makes|moves) (the )?(ocean|sea)( water)?( move)?",
   "how do (ocean )?currents move",
   "(ocean )?currents?"
  ],
  "A current is water moving from one place to another. Wind pushes surface water. Differences in temperature and saltiness can help move deep water."
 ],
 [
  "Why does the ocean get dark?",
  [
   "why (does|is) (the )?(deep )?(ocean|sea) (get )?dark(er)?",
   "why does (it|the ocean|the water) get dark(er)? (deeper down|underwater|as you go deeper)",
   "what (are|is) (the )?(ocean |light |depth )?zones?",
   "(ocean |depth )?zones",
   "how far does (sun)?light (go|travel|reach)( (down|in|into|through) (the )?(ocean|water))?"
  ],
  "Sunlight fades as it travels through water. The sunlight zone is near the surface, the twilight zone is dim, and the midnight zone is too deep for sunlight."
 ],
 [
  "Why is the ocean blue?",
  [
   "why (is|are) (the )?(ocean|sea|oceans|seas|sea water|ocean water) blue"
  ],
  "Water absorbs much of the red light from the sun. More blue light can reach your eyes. Tiny particles and other things in the water can change its color, too."
 ],
 [
  "How many oceans are there?",
  [
   "how many oceans (are there|do (we|i) have)",
   "(name|list|tell me) (the )?(five|5) oceans",
   "what are (the )?(five|5)? ?oceans",
   "(the )?(five|5) oceans"
  ],
  "Earth has one connected ocean. Maps give five big parts their own names: Pacific, Atlantic, Indian, Arctic, and Southern."
 ],
 [
  "Which ocean is biggest?",
  [
   "(which|what) ocean is (the )?(biggest|largest)",
   "(which|what) is (the )?(biggest|largest) ocean",
   "(the )?(biggest|largest) ocean"
  ],
  "The Pacific is the largest ocean region. From Arizona, trace west on a map past the California coast to find it."
 ],
 [
  "Where are the five oceans?",
  [
   "where (is|are) (the )?(pacific|atlantic|southern|arctic|indian|five oceans|5 oceans)( oceans?)?",
   "which ocean is (around the north pole|around antarctica|by antarctica)"
  ],
  "On a globe, the Pacific is between Asia and the Americas; the Atlantic is between the Americas and Europe and Africa. The Indian is south of India. The Arctic surrounds the North Pole, and the Southern surrounds Antarctica."
 ],
 [
  "What’s the difference between an ocean and a sea?",
  [
   "what( s| is) the difference between (an? |the )?(ocean and (a |the )?sea|sea and (an? |the )?ocean)",
   "how (is|are) (a |the )?seas? different from (an? |the )?oceans?",
   "what is a sea",
   "sea vs ocean"
  ],
  "A sea is usually a smaller part of the ocean, often partly surrounded by land. The Mediterranean Sea is a good one to spot on a map."
 ],
 [
  "Is a whale shark a whale?",
  [
   "is (a |the )?whale shark (a )?(whale|shark|fish)( or (a )?(whale|shark|fish))?",
   "are whale sharks (whales|sharks|fish)",
   "what is a whale shark",
   "whale sharks?"
  ],
  "A whale shark is a shark, so it’s a fish. It breathes through gills. A whale is a mammal with lungs."
 ],
 [
  "Are eels really fish?",
  [
   "(are|is) (an? |the )?(moray )?eels? (really )?(a )?(fish|fishes|snakes?)",
   "what (is|are) (an? |the )?(moray )?eels?",
   "(moray )?eels?"
  ],
  "Yes. A moray eel is a bony fish. Its long body looks a bit like a snake, but it uses gills to get oxygen from water."
 ],
 [
  "Are sharks really fish?",
  [
   "(are|is) (a |the )?sharks? (really )?(a )?fish",
   "what (are|is) (shark|sharks|a shark)( skeletons?)? (made of|bones made of)",
   "(shark|sharks) skeletons?"
  ],
  "Sharks are fish with skeletons made of cartilage. That’s like the bendy stuff in your nose. Rays have skeletons made of cartilage, too."
 ],
 [
  "How do dolphins breathe?",
  [
   "how do (whales|dolphins|orcas) breathe",
   "why do (whales|dolphins|orcas) (come (up|to the surface)|need air)",
   "what is a blowhole",
   "are dolphins (fish|mammals)"
  ],
  "Dolphins are mammals. They come to the surface to breathe air with their lungs through a blowhole on top of their head."
 ],
 [
  "Is an orca a dolphin?",
  [
   "is (an? |the )?orca (a )?(dolphin|whale|fish)",
   "are orcas (dolphins|whales|fish)",
   "what (is|are) (an? |the )?orcas?",
   "orcas?"
  ],
  "An orca is a dolphin, and dolphins belong to the toothed whale group. So an orca is both a dolphin and a toothed whale."
 ],
 [
  "How many arms does a squid have?",
  [
   "how many (arms|tentacles|legs) (does (an? |the )?(squid|octopus) have|do (squid|octopuses) have)",
   "(do|does) (an? |the )?(octopus|squid|octopuses) have (eight|8|ten|10) (arms|tentacles|legs)",
   "what (is|s) the difference between (a |an )?(squid and (an? )?octopus|octopus and (a )?squid)"
  ],
  "A squid has eight arms plus two longer tentacles. An octopus has eight arms. Both are mollusks called cephalopods."
 ],
 [
  "Is a jellyfish a real fish?",
  [
   "is (a |the )?jellyfish (a )?(real )?(fish|invertebrate)",
   "are jellyfish (fish|invertebrates)",
   "what (is|are) (a |the )?jellyfish",
   "jellyfish"
  ],
  "No fish here! A jellyfish is an invertebrate, which means it has no backbone."
 ],
 [
  "Is coral alive?",
  [
   "is coral (alive|an animal|a rock|a plant)",
   "are corals (alive|animals|rocks|plants)",
   "what (is|are) (a |the )?corals?",
   "corals?"
  ],
  "Corals are animals. Many are made up of tiny animals called polyps that live together. They don’t have backbones."
 ],
 [
  "What is a habitat?",
  [
   "what (is|are) (a |an |the )?(ocean )?habitats?",
   "(ocean )?habitats?"
  ],
  "A habitat is a place that gives living things what they need. A rocky shore, a coral reef, and the open ocean are different habitats."
 ]
];
const fallback="That’s outside my field notes. If you’re curious about it, ask Dad or another grown-up you trust. Want to pick an explorer question instead?";
const normalize=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/^(please|hey ruckus|ruckus) /,'').replace(/ please$/,'');
const extended=(window.fieldExpeditions||[]).flatMap(w=>w.chapters.map(c=>[c.ask,[],c.facts.map(f=>f[1]).join(' ')]));notes.push(...extended);
const rules=notes.map(([,patterns,answer])=>[patterns.map(p=>new RegExp('^(?:'+p+')$')),answer]);
const answer=s=>{const k=normalize(s);return rules.find(([ps])=>ps.some(p=>p.test(k)))?.[1]??notes.find(([prompt])=>normalize(prompt)===k)?.[2]??fallback;};
const root=document.getElementById('ask-ruckus');
if(!root)return;
root.hidden=false;
const trigger=root.querySelector('.ruckus-trigger'),panel=root.querySelector('.ruckus-panel'),closer=root.querySelector('.ruckus-close'),input=root.querySelector('input'),form=root.querySelector('form'),out=root.querySelector('.ruckus-answer'),quick=root.querySelector('.ruckus-prompts');
const greeting="Hey, explorer! I can answer questions from the expedition field notes. Try one below, or type your own.";
function showText(text){out.replaceChildren();const p=document.createElement('p');p.textContent=text;out.append(p);}
function show(isOpen,returnFocus=true){panel.hidden=!isOpen;trigger.setAttribute('aria-expanded',String(isOpen));if(isOpen){closer.focus({preventScroll:true});}else{input.value='';showText(greeting);if(returnFocus)trigger.focus();}}
trigger.addEventListener('click',()=>show(panel.hidden));
closer.addEventListener('click',()=>show(false));
root.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){event.preventDefault();show(false);}});
form.addEventListener('submit',event=>{event.preventDefault();const k=input.value.trim();if(!k)return;input.value='';showText(answer(k));});
function refreshPrompts(){
 const hash=location.hash;const w=(window.fieldExpeditions||[]).find(w=>hash==='#'+w.slug||hash==='#print-'+w.slug||w.chapters.some(c=>hash==='#'+c.slug||hash==='#quiz-'+c.slug));const ids=w?w.chapters.map(c=>notes.findIndex(x=>x[0]===c.ask)).filter(i=>i>=0):/(map)/.test(hash)?[5,6,8]:/(water)/.test(hash)?[0,2,3]:/(creatures|lesson-|#quiz$)/.test(hash)?[9,14,15]:[0,5,9];
 quick.replaceChildren();for(const id of ids){const b=document.createElement('button');b.type='button';b.textContent=notes[id][0];b.addEventListener('click',()=>showText(notes[id][2]));quick.append(b);}
}
refreshPrompts();window.addEventListener('hashchange',()=>{if(!panel.hidden)show(false,false);refreshPrompts();});
showText(greeting);
})();
