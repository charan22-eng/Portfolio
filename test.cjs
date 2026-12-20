// Isolated build test. No requests leave the test process.
const {chromium}=require(process.env.PW_PACKAGE||'playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const p=await browser.newPage({viewport:{width:1280,height:720}});
 p.setDefaultTimeout(4000);
 const errors=[];
 p.on('pageerror',e=>{console.log(e);errors.push(e.message)});
 p.on('console',c=>{if(c.type()==='error')console.log(c.text())});
 await p.route('**/*',r=>{
   const url=new URL(r.request().url());
   const file=url.pathname.slice(1)||'index.html';
   if(url.hostname!=='portfolio.invalid'||!/^((assets|vendor)\/)?[A-Za-z0-9_.-]+$/.test(file))return r.abort();
   if(!fs.existsSync(file))return r.fulfill({status:404});
   return r.fulfill({path:file});
 });
 await p.goto('https://portfolio.invalid/'+(process.argv.includes('--bundle')?'Sri-Charan-Portfolio.html':''));
 const still=async(name,ms=800)=>{await p.waitForTimeout(ms);await p.screenshot({path:'qa-'+name+'.jpg',quality:87})};
 await still('name',550);
 await still('hero',2000);
 assert(await p.locator('#portrait').evaluate(el=>el.width>=1000));
 const portrait=()=>p.locator('#portrait').evaluate(el=>el.getContext('2d').getImageData(el.width/2-100,el.height*.4,200,100).data.reduce((sum,x)=>sum+x,0));
 assert(await p.locator('#portrait').evaluate(el=>getComputedStyle(el).filter.includes('grayscale(1)')));
 const baseline=await portrait();
 assert(baseline>0);
 await p.mouse.move(640,300);await p.waitForTimeout(350);assert.notEqual(await portrait(),baseline);
 await p.mouse.move(100,50);
 const position=async id=>{await p.locator(id).evaluate(el=>el.scrollIntoView({behavior:'instant'}));await p.waitForTimeout(200)};
 const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await check();
 assert.equal(await p.locator('a[href="https://www.linkedin.com/in/sri-charan-resmai/"]').count(),2);
 await position('#about');await still('bio');
 await position('#service');await p.locator('.service button').first().click();await still('service');
 await p.locator('.service button').first().click();await p.waitForTimeout(540);
 await position('#project');await still('work');
 for(const sel of ['.case-link','#articles button']){
   await p.locator(sel).first().click();assert(await p.locator('#reader').isVisible());
   await p.keyboard.press('Escape');assert(!await p.locator('#reader').isVisible());
 }
 await p.locator('.all').first().click();
 assert.equal(await p.locator('#index a').count(),21);
 await p.locator('input').fill('kafka');assert.equal(await p.locator('#index a').count(),2);
 await p.locator('input').fill('~~~~');assert.equal(await p.locator('#index a').count(),0);
 await p.keyboard.press('Escape');assert(!await p.locator('dialog').first().isVisible());
 await position('#components');await still('shelf');
 await p.locator('#next').click();await p.waitForTimeout(570);
 assert.equal(await p.locator('#count').innerText(),'2 / 6');
 await p.locator('.bonus summary').click();await position('#play');await still('game');
 await p.locator('#launch').click();await p.waitForTimeout(170);await p.keyboard.press('Space');
 assert.match(await p.locator('#score').innerText(),/Paused/);
 await position('#contact');await still('contact');
 await p.locator('#motion').click();assert(await p.locator('html.reduce').count());
 await position('#home');
 for(const [width,height] of [[1440,900],[1024,768],[960,720],[768,1024],[844,390],[667,375],[412,915],[390,844],[360,640],[320,568]]){
   await p.setViewportSize({width,height});await check();await still('v'+width,370);
   const issues=await p.evaluate(()=>[...document.querySelectorAll('header nav>a,.hero-row a,.project .actions a,.paths a,.contact-info a,h1 span')].filter(el=>{
     const r=el.getBoundingClientRect();
     return r.left< -2||r.right>innerWidth+2||(el.closest('.hero-row')&&innerHeight>=350&&r.bottom>innerHeight+1);
   }).map(el=>el.textContent));
   assert.deepEqual(issues,[],width+'px '+issues.join(', '));
 }
 await p.setViewportSize({width:390,height:844});
 await p.locator('#menu').click();assert(await p.locator('#links').isVisible());
 await p.locator('#links a[href="#project"]').click();await still('phoneWork');
 assert(!await p.locator('#links').isVisible());
 await position('#components');await still('phoneShelf');
 await position('#contact');await still('phoneContact');
 await p.locator('#motion').click();await position('#home');await still('phone',600);
 await p.goto('https://portfolio.invalid/'+(process.argv.includes('--bundle')?'Sri-Charan-Portfolio.html':'')+'#case-SiteSync');
 await p.locator('#reader[open]').waitFor({timeout:3000});
 assert.equal(await p.locator('#reader-title').textContent(),'SiteSync');
 await p.locator('#dismiss').click();
 assert.deepEqual(errors,[]);console.log('PASS');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
