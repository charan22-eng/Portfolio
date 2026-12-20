// Sample the portrait in tiles that preserve the original facial detail.
// The CSS filter keeps every animation frame and the fallback monochrome.
(() => {
  const screen = $('#portrait'), ctx = screen.getContext('2d', {alpha:true});
  const hero = $('#home');
  const face = new Image();
  const sample=document.createElement('canvas');
  const mask=sample.getContext('2d',{willReadFrequently:true});
  let width,height,step,ratio,start,raf=0,prev=0,visible=true,ready=false;
  let particles=[],stars=[],pointer={x:-1000,y:0},intro=true;
  const rand=Math.random;
  function resize(){
    if(!ready)return;
    width=hero.clientWidth;height=hero.clientHeight;
    ratio=Math.min(2,Math.sqrt(6500000/(width*height)));
    screen.width=width*ratio;screen.height=height*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const phone=mobile.matches && height>width;
    const top=Math.max(85,height*(phone ? .21 : .094));
    const bottom=$('h1').getBoundingClientRect().top-hero.getBoundingClientRect().top+$('h1').offsetHeight*.13;
    const side=Math.max(80,Math.min((bottom-top)/.56,width*1.59,height*1.14));
    const y0=bottom-side*.56;
    const grid=phone?104:width<1050?138:175;
    const source=face.naturalWidth/grid;
    sample.width=sample.height=grid;step=side/grid;
    mask.drawImage(face,0,0,grid,grid);
    const px=mask.getImageData(0,0,grid,grid).data;
    particles=[];
    for(let i=0;i<grid*grid;i++){
      const light=px[4*i+1]/255*px[4*i+3]/255;
      if(light<.032)continue;
      const x=(i%grid-grid/2)*step+width/2;
      const fy=Math.floor(i/grid)/grid;
      const y=y0+side*fy;
      const a=rand()*6.283,r=.2+rand()*.72;
      const distance=Math.hypot((i%grid/grid-.49)*4.8,(fy-.29)*3.4);
      const edge=Math.min(1,Math.max(0,(distance-.63)*1.9));
      const fade=Math.min(1,Math.max(0,(fy-.49)/.33));
      const size=step*(.92-edge*(.06+rand()*.14));
      particles.push({x,y,dx:0,dy:0,ax:Math.cos(a)*width*r,ay:Math.sin(a)*height*r,
        delay:rand()*.55,tx:i%grid*source,ty:Math.floor(i/grid)*source,source,
        opacity:(1-fade*.89)*(1-rand()*(.11+edge*.15)),size,edge});
    }
    stars=Array.from({length:Math.floor(width*height/920)},()=>[rand()*width,rand()*height,rand()*1.5+.3,rand()*.32]);
    wake();
  }
  function wake(){if(!raf && visible && ready)raf=requestAnimationFrame(render)}
  function render(time){
    raf=0;
    if(!visible)return;
    const dt=Math.min(60,time-prev);prev=time;
    const ease=1-Math.exp(-dt/85);
    const t=(time-start)/1000;
    if(t>1.55 || reduced)intro=false;
    const scroll=reduced?0:Math.min(1,Math.max(0,-hero.getBoundingClientRect().top/height));
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle='#ededed';
    for(const s of stars){
      ctx.globalAlpha=s[3];ctx.fillRect(s[0],s[1]+scroll*90,s[2],s[2]);
    }
    ctx.globalAlpha=1-scroll*.7;
    const radius=Math.min(100,width*.11);
    let moving=false;
    for(const p of particles){
      const u=intro?Math.pow(1-Math.min(1,Math.max(0,t-p.delay)),3):0;
      const gust=scroll*scroll*(.65+p.delay);
      const dx=p.x-pointer.x,dy=p.y-pointer.y,d2=dx*dx+dy*dy;
      let force=0;
      if(!reduced && d2<radius*radius){
        const d=Math.sqrt(d2);
        force=(radius-d)*(.32+.6*p.edge)/(d+1);
      }
      const targetX=force*dx+gust*p.ax,targetY=force*dy+gust*p.ay;
      p.dx+=reduced?-p.dx:(targetX-p.dx)*ease;
      p.dy+=reduced?-p.dy:(targetY-p.dy)*ease;
      if(Math.abs(p.dx-targetX)+Math.abs(p.dy-targetY)>.12)moving=true;
      const size=p.size*(1+u*1.35);
      ctx.globalAlpha=p.opacity*(1-scroll*.7);
      ctx.drawImage(face,p.tx,p.ty,p.source,p.source,p.x+p.dx+p.ax*u,p.y+p.dy+p.ay*u,size,size);
    }
    if(intro||moving)wake();
  }
  hero.addEventListener('pointermove',e=>{
    if(reduced)return;
    pointer.x=e.clientX;pointer.y=e.clientY-hero.getBoundingClientRect().top;wake();
  });
  function release(){pointer.x=-1000;wake()}
  hero.addEventListener('pointerleave',release);
  hero.addEventListener('pointercancel',release);
  hero.addEventListener('pointerup',release);
  window.addEventListener('scroll',release,{passive:true});
  let pendingResize;
  const scheduleResize=()=>{
    cancelAnimationFrame(pendingResize);
    pendingResize=requestAnimationFrame(resize);
  };
  new ResizeObserver(scheduleResize).observe(hero);
  new ResizeObserver(scheduleResize).observe($('.hero-type'));
  window.addEventListener('motionchange',release);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(hero);
  face.src='assets/portrait.png';
  async function init(){
    if(location.protocol==='file:'){
      // Keep direct disk opens functional under local-file canvas restrictions.
      const script=document.createElement('script');
      script.src='assets/offline.js';
      await new Promise(resolve=>{script.onload=script.onerror=resolve;document.head.append(script)});
      if(window.offlinePortrait)face.src=window.offlinePortrait;
    }
    await Promise.all([face.decode(),document.fonts.ready]);
    ready=true;start=performance.now()+($('.name-flight') ? 480 : 0);resize();
  }
  init().catch(()=>{
    screen.style.background='url(assets/portrait.png) center 55% / auto 72% no-repeat';
    screen.style.mixBlendMode='screen';
  });
})();
