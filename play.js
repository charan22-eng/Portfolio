// Original "SHIP CODE" paddle challenge. Logical coordinates keep the
// bounce angles consistent at different device pixel ratios.
(() => {
  const canvas=$('#game'),c=canvas.getContext('2d'),button=$('#launch');
  const glyphs={
    S:'11111 10000 10000 11111 00001 00001 11111',
    H:'10001 10001 10001 11111 10001 10001 10001',
    I:'11111 00100 00100 00100 00100 00100 11111',
    P:'11110 10001 10001 11110 10000 10000 10000',
    C:'01111 10000 10000 10000 10000 10000 01111',
    O:'01110 10001 10001 10001 10001 10001 01110',
    D:'11110 10001 10001 10001 10001 10001 11110',
    E:'11111 10000 10000 11110 10000 10000 11111'
  };
  let h,w,x,y,vx,vy,px,pw,r,unit,last,blocks,points,mode='Ready',dir=0,frame;
  function reset(){
    cancelAnimationFrame(frame);
    const pixel=Math.min(2,devicePixelRatio);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*pixel;canvas.height=h*pixel;
    c.setTransform(pixel,0,0,pixel,0,0);
    px=w/2;pw=w*.22;r=Math.max(5,w*.008);
    x=w/2;y=h*.81;vx=w*.27;vy=-h*.67;
    unit=Math.min(w/28,h/29);blocks=[];points=0;
    ['SHIP','CODE'].forEach((word,j)=>[...word].forEach((letter,k)=>{
      glyphs[letter].split(' ').forEach((row,b)=>[...row].forEach((bit,a)=>{
        if(bit==='1')blocks.push({x:w/2+(6*k+a-11.5)*unit,y:h*.1+(j*9+b)*unit});
      }));
    }));
    state('Ready');draw();
  }
  function state(next){
    mode=next;
    canvas.classList.toggle('live',mode==='Playing');
    button.textContent=({Playing:'Pause',Paused:'Resume',Ready:'Play'})[mode]||'Replay';
    $('#score').textContent=mode==='Playing'?'Pixels · '+points:mode+(points?' · '+points:'');
  }
  function draw(){
    c.clearRect(0,0,w,h);c.fillStyle='#eae6dc';
    for(const b of blocks)c.fillRect(b.x,b.y,unit*.8,unit*.8);
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
    c.beginPath();c.roundRect(px-pw/2,h*.92,pw,Math.max(7,h*.02),8);c.fill();
  }
  function move(v){px=Math.max(pw/2,Math.min(w-pw/2,v));draw()}
  function tick(time){
    const dt=Math.min((time-last)/1000,.035);last=time;
    if(dir)move(px+dir*dt*w*.8);
    for(let s=0;s<3&&mode==='Playing';s++){
      const oldY=y;x+=vx*dt/3;y+=vy*dt/3;
      if(x<r||x>w-r){x=Math.max(r,Math.min(w-r,x));vx=-vx}
      if(y<r){y=r;vy=Math.abs(vy)}
      if(vy>0&&oldY+r<=h*.92&&y+r>=h*.92&&Math.abs(x-px)<pw/2+r){
        vx=(x-px)/pw*w*1.25;vy=-Math.abs(vy);y=h*.92-r;
      }
      if(y>h+r)state('Try again');
      const hit=blocks.findIndex(b=>x+r>b.x&&x-r<b.x+unit*.8&&y+r>b.y&&y-r<b.y+unit*.8);
      if(hit>=0){
        const b=blocks.splice(hit,1)[0];
        if(oldY+r<=b.y||oldY-r>=b.y+unit*.8)vy=-vy;else vx=-vx;
        points++;state(blocks.length?'Playing':'Shipped');
      }
    }
    draw();if(mode==='Playing')frame=requestAnimationFrame(tick);
  }
  function toggle(){
    if(mode==='Playing'){cancelAnimationFrame(frame);state('Paused');return}
    if(!['Ready','Paused'].includes(mode))reset();
    state('Playing');last=performance.now();frame=requestAnimationFrame(tick);
  }
  button.onclick=()=>{toggle();canvas.focus({preventScroll:true})};
  canvas.onpointerdown=e=>{canvas.focus({preventScroll:true});move(e.clientX-canvas.getBoundingClientRect().left)};
  canvas.onpointermove=e=>{if(mode==='Playing')move(e.clientX-canvas.getBoundingClientRect().left)};
  canvas.onkeydown=e=>{
    if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)toggle()}
    if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();dir=e.key==='ArrowLeft'?-1:1;if(mode!=='Playing')move(px+dir*w*.05)}
  };
  canvas.onkeyup=canvas.onblur=()=>dir=0;
  const pause=()=>{if(mode==='Playing')toggle()};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)pause()}).observe(canvas);
  new ResizeObserver(()=>{if(w!==canvas.clientWidth||h!==canvas.clientHeight)reset()}).observe(canvas);
  reset();
})();
