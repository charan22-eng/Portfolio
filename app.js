const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2,'0');
const external = 'target="_blank" rel="noopener noreferrer"';
const mobile = matchMedia('(max-width:760px)');
const reducePref = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = reducePref.matches;
try { reduced = JSON.parse(localStorage.getItem('sc-motion')) ?? reduced; } catch {}
gsap.registerPlugin(ScrollTrigger);

$('#ribbons').innerHTML = stacks.map(row=>{
  const strip = row.concat(row).map(name=>'<span>'+name+'</span>').join('');
  return '<div class="ribbon"><div>'+strip+'</div><div aria-hidden="true">'+strip+'</div></div>';
}).join('');
$('#offerings').innerHTML=services.map(([title,items,desc],i)=>`
  <div class="service"><h3><button aria-controls="s${i}" aria-expanded="false"><span>${pad(i+1)}</span><strong>${title}</strong><i aria-hidden="true">↘</i></button></h3>
  <div class="expansion" id="s${i}" inert><div><div class="details">
  <ul>${items.split(', ').map(t=>'<li>'+t+'</li>').join('')}</ul>
  <div>${desc}<br><a href="#work-${[1,0,3,2,0,1][i]}">View ${repos[[1,0,3,2,0,1][i]][1]} ↗</a></div></div></div></div></div>`).join('');
$$('.service button').forEach(btn=>btn.onclick=()=>{
  const open=!btn.closest('.service').classList.contains('active');
  $$('.service').forEach(row=>{
    const active = open && row.contains(btn);
    row.classList.toggle('active',active);
    row.querySelector('button').setAttribute('aria-expanded',active);
    row.querySelector('.expansion').inert=!active;
  });
  setTimeout(()=>ScrollTrigger.refresh(),480);
});

$('#work').innerHTML=featured.map(([title,label,url,art],i)=>{
  const [slug,name,desc,tools]=repos[i];
  return `<article class="project" id="work-${i}"><a class="picture pic${i}" href="${url}" ${external} aria-label="${name} — ${label}">${art}</a>
    <div><span class="number">${studies[i].metric}</span><h3>${title}</h3><p>${desc}</p><small>${tools}</small>
    <div class="actions"><button class="pill light case-link">Case study</button><a class="pill" href="${url}" ${external}>${label} <span>↗</span></a>
    <a class="pill" href="${github+slug}" ${external}>GitHub <span>↗</span></a></div></div></article>`;
}).join('');

const menu=$('#menu'),header=$('header');
function toggleMenu(open){
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  if(open&&!reduced) gsap.fromTo('#links a',{y:20,opacity:0},{y:0,opacity:1,stagger:.05,duration:.35,clearProps:'all'});
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'));
mobile.addEventListener('change',()=>toggleMenu(false));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && header.classList.contains('open')){toggleMenu(false);menu.focus()}
});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return;
  const id=a.getAttribute('href'), target=$(id);
  if(!target)return;
  e.preventDefault();toggleMenu(false);
  if(location.hash!==id) history.pushState(null,'',id);
  target.scrollIntoView({behavior:reduced?'instant':'smooth'});
  if(a.classList.contains('skip')){ target.tabIndex=-1;target.focus({preventScroll:true}); }
}));
const navLinks=$$('#links a');
const sections=navLinks.map(link=>$(link.hash));
function progress(){
  const y=window.scrollY,max=document.documentElement.scrollHeight-innerHeight;
  header.classList.toggle('scrolled',y>12);
  $('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,y/max))+')';
  let index=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.35);
  if(y>=max-2)index=sections.length-1;
  navLinks.forEach((link,i)=>{
    if(i===index)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',progress,{passive:true});progress();

const dialog=$('dialog'),search=$('input[type=search]');
function filter(){
  const terms=search.value.trim().toLowerCase().split(/\s+/);
  const list=repos.filter(r=>terms.every(t=>r.join(' ').toLowerCase().includes(t)));
  $('#index').innerHTML=list.map(([slug,name,desc,tools])=>`<a href="${github+slug}" ${external}><b>${name} ↗</b><span>${desc}</span><small>${tools}</small></a>`).join('');
  $('#index').scrollTop=0;
  $('#results').textContent=list.length?list.length+' of '+repos.length+' repositories':'No matches. Try a language, tool or project name.';
}
search.oninput=filter;
$$('.all').forEach(b=>b.onclick=()=>{search.value='';filter();dialog.showModal();search.focus()});
$('#close').onclick=()=>dialog.close();
dialog.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();dialog.close()}
};
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
};

const track=$('#track'), tiles=repos.slice(4,10);
track.innerHTML=tiles.map(([slug,name,desc],i)=>`<a class="tile" style="--h:${[224,170,282,198,26,325][i]};--radius:${['22%','50% 4%','34% 6%','50%','4% 50%','20%'][i]}" href="${github+slug}" ${external}>
  <div class="art" aria-hidden="true"><strong>${['API','P2P','C11','RAG','ML','Aa'][i]}</strong></div>
  <h3>${name} ↗</h3><p>${desc}</p></a>`).join('');
$('#dots').innerHTML=tiles.map((r,i)=>'<button aria-label="Show '+r[1]+'"></button>').join('');
const dots=$$('#dots button'),cards=$$('.tile');
let selected=0;
function stepWidth(){return cards[1].offsetLeft-cards[0].offsetLeft}
function mark(){
  selected=gsap.utils.clamp(0,tiles.length-1,Math.round(track.scrollLeft/stepWidth()));
  cards.forEach((el,i)=>{el.classList.toggle('current',selected===i);dots[i].classList.toggle('on',selected===i)});
  $('#count').textContent=(selected+1)+' / '+tiles.length;
  $('#prev').disabled=selected===0;$('#next').disabled=selected===tiles.length-1;
}
function go(i){
  track.scrollTo({left:i*stepWidth(),behavior:reduced?'instant':'smooth'});
}
dots.forEach((b,i)=>b.onclick=()=>go(i));
$('#prev').onclick=()=>go(selected-1);$('#next').onclick=()=>go(selected+1);
track.onkeydown=e=>{
  if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
  e.preventDefault();go(selected+(e.key==='ArrowRight'?1:-1));
};
track.addEventListener('scroll',mark,{passive:true});mark();
const bio=$('.bio');
const walker=document.createTreeWalker(bio,NodeFilter.SHOW_TEXT);
const words=[];while(walker.nextNode())words.push(walker.currentNode);
for(const node of words){
  node.replaceWith(...node.data.split(/(\s+)/).map(t=>{
    if(!t.trim())return t;
    const word=document.createElement('span');word.textContent=t;return word;
  }));
}
let effects;
function setMotion(){
  document.documentElement.classList.toggle('reduce',reduced);
  $('#motion').textContent=reduced?'Enable motion':'Reduce motion';
  effects?.revert();
  if(!reduced) effects=gsap.context(()=>{
    gsap.from('.bio span',{opacity:.18,stagger:.065,duration:.35,ease:'none',
      scrollTrigger:{trigger:'.bio',start:'top 93%',end:'bottom 80%',scrub:.3}});
    $$('.picture').forEach(pic=>{
      gsap.timeline({scrollTrigger:{trigger:pic.closest('article'),start:'top 100%',end:'bottom top',scrub:.35}})
        .fromTo(pic,{scale:.83,opacity:.4},{scale:1,opacity:1,duration:.3})
        .to(pic,{opacity:.18,duration:.24},.76);
    });
    $$('.service,.heading,.contact-grid').forEach(el=>gsap.from(el,{y:25,opacity:0,duration:.58,scrollTrigger:{trigger:el,start:'top 97%',once:true}}));
  });
  ScrollTrigger.refresh();progress();
  window.dispatchEvent(new Event('motionchange'));
}
$('#motion').onclick=()=>{
  reduced=!reduced;
  try{localStorage.setItem('sc-motion',JSON.stringify(reduced))}catch{}
  setMotion();
};
reducePref.addEventListener('change',e=>{reduced=e.matches;setMotion()});
function fit(){
  const h=$('h1');
  if(mobile.matches){h.style.transform='none';return}
  const w=[...h.children].reduce((sum,el)=>sum+el.offsetWidth,parseFloat(getComputedStyle(h).columnGap)||0);
  h.style.transform='scaleX('+(innerWidth*(mobile.matches ? .91 : .922)/w)+')';
}
fit();
window.addEventListener('resize',()=>{fit();mark();progress()});
document.fonts.ready.then(()=>{fit();ScrollTrigger.refresh()});
setMotion();
if(!reduced&&scrollY<20&&!location.hash){
  const intro=document.createElement('div');
  intro.className='name-flight';
  intro.setAttribute('aria-hidden','true');
  for(const character of 'CHARAN'){
    const letter=document.createElement('span');
    letter.className='metal';letter.textContent=character;intro.append(letter);
  }
  $('#home').append(intro);
  const tl=gsap.timeline({defaults:{ease:'power4.out'},onComplete:()=>intro.remove()});
  tl.from(intro.children,{yPercent:i=>i%2?145:-145,rotation:i=>i%2?-54:54,opacity:0,duration:.34,stagger:.025})
    .to(intro.children,{yPercent:55,scale:.57,opacity:0,stagger:.022,duration:.27,ease:'power2.in'},.49)
    .from('#portrait',{opacity:0,duration:.67},.52)
    .from('h1 span',{xPercent:i=>i?85:-85,rotation:i=>i?16:-16,yPercent:35,opacity:0,duration:.87,stagger:.06},.56)
    .from('.hero-row,header',{opacity:0,y:12,duration:.55,stagger:.07},.62);
  window.addEventListener('motionchange',()=>tl.progress(1),{once:true});
}

const reader=$('#reader');
$('#dismiss').onclick=()=>reader.close();
reader.onclick=e=>{if(e.target===reader && (e.clientX<reader.getBoundingClientRect().left || e.clientX>reader.getBoundingClientRect().right || e.clientY<reader.getBoundingClientRect().top || e.clientY>reader.getBoundingClientRect().bottom))reader.close()};
function readStudy(i,note=false){
  const study=studies[i], [slug,name,desc,tools]=repos[i];
  const [,action,url]=featured[i];
  const hash='#'+(note?'note-':'case-')+slug;
  if(location.hash!==hash)history.pushState({reading:true},'',hash);
  document.title=(note?study.title:name)+' | Sri Charan Resmai';
  $('#kind').textContent=note?'Engineering notes':'Case study';
  $('#story').innerHTML=`<h2 id="reader-title">${note?study.title:name}</h2>
    <small>${tools}</small>
    <p>${note?study.lead:desc}</p>
    <ol class="flow">${study.flow.map(step=>'<li>'+step+'</li>').join('')}</ol>
    ${note?study.paragraphs.map(p=>'<p>'+p+'</p>').join(''):`
      <h3>What I built</h3><p>${study.built}</p>
      <h3>What the tests showed</h3><p>${study.test}</p>
      <h3>Trade-off</h3><p>${study.limit}</p>`}
    <div class="actions"><a class="pill light" href="${github+slug+study.proof}" ${external}>View evidence ↗</a>
    <a class="pill" href="${url}" ${external}>${action} ↗</a>
    <button class="pill" id="copy-study" aria-live="polite">Copy link</button></div>`;
  $('#copy-study').onclick=async e=>{
    const button=e.currentTarget, link=document.querySelector('link[rel=canonical]').href+hash;
    try{await navigator.clipboard.writeText(link);button.textContent='Link copied'}
    catch{window.prompt('Copy this link',link)}
  };
  reader.showModal();reader.scrollTop=0;
}
$$('.case-link').forEach((b,i)=>b.onclick=()=>readStudy(i));
$('#articles').innerHTML=studies.map((s,i)=>`<button class="entry"><small>${repos[i][1]}</small><span>${s.title} ↗</span></button>`).join('');
$$('#articles button').forEach((b,i)=>b.onclick=()=>readStudy(i,true));
const statsObserver=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
    const el=e.target, value=el.textContent;
    statsObserver.unobserve(el);
    if(!reduced)gsap.fromTo(el,{textContent:0},{textContent:Number(value),duration:1.1,snap:{textContent:value.includes('.') ? .01 : 1},onComplete:()=>el.textContent=value});
  }
});
$$('.stats strong').forEach(el=>statsObserver.observe(el));
$$('.hero-row .pill').forEach(el=>{
  el.onpointermove=e=>{
    if(reduced||e.pointerType!=='mouse')return;
    const r=el.getBoundingClientRect();
    gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.1,y:(e.clientY-r.top-r.height/2)*.16,duration:.22,overwrite:true});
  };
  el.onpointerleave=()=>gsap.to(el,{x:0,y:0,duration:.25,overwrite:true});
});

const homeTitle=document.title;
function syncReader(){
  const index=repos.slice(0,featured.length).findIndex(([slug])=>['#case-'+slug,'#note-'+slug].includes(location.hash));
  if(index<0){
    if(reader.open)reader.close();
    return;
  }
  readStudy(index,location.hash.startsWith('#note-'));
}
reader.addEventListener('close',()=>{
  document.title=homeTitle;
  if(!/^#(case|note)-/.test(location.hash))return;
  if(history.state?.reading)history.back();
  else {
    const section=location.hash.startsWith('#note-')?'#notes':'#project';
    history.replaceState(null,'',section);
    $(section).scrollIntoView({behavior:'instant'});
  }
});
window.addEventListener('hashchange',syncReader);
syncReader();
