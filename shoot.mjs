import puppeteer from "puppeteer-core";
const CH="C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT=process.env.OUT,BASE=process.env.BASE,W=+(process.env.W||1440),H=+(process.env.H||1000);
const ids=(process.env.TARGETS||"").split(",").filter(Boolean);
const b=await puppeteer.launch({executablePath:CH,headless:"new",args:["--disable-gpu","--hide-scrollbars"]});
const p=await b.newPage(); await p.setViewport({width:W,height:H});
const errs=[]; p.on("pageerror",e=>errs.push("js:"+e.message));
p.on("response",r=>{if(r.status()>=400)errs.push(r.status()+":"+r.url().split("/").pop());});
await p.goto(BASE,{waitUntil:"networkidle2",timeout:90000});
await p.addStyleTag({content:"html{scroll-behavior:auto!important}"});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=350){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,30));}window.scrollTo(0,0);});
await new Promise(r=>setTimeout(r,1200));
for(const id of ids){
  const ok=await p.evaluate(s=>{if(s==="top"){window.scrollTo(0,0);return true;}const e=document.getElementById(s);if(!e)return false;window.scrollTo(0,e.getBoundingClientRect().top+scrollY-70);return true;},id);
  if(!ok){console.log("MISSING #"+id);continue;}
  await new Promise(r=>setTimeout(r,900));
  await p.screenshot({path:`${OUT}/n_${id}.png`});
}
const rep=await p.evaluate(v=>({sw:document.documentElement.scrollWidth,horiz:document.documentElement.scrollWidth>v+1,
 broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src.split("/").pop()),
 hidden:[...document.querySelectorAll("[data-reveal]")].filter(e=>getComputedStyle(e).opacity!=="1").length,
 bodyFS:getComputedStyle(document.body).fontSize, ls:getComputedStyle(document.body).letterSpacing,
 h2t:getComputedStyle(document.querySelector(".h2-title")).fontSize,
 h2s:getComputedStyle(document.querySelector(".h2-subtitle")).fontSize}),W);
console.log(JSON.stringify(rep));
console.log("ERR:",errs.length?[...new Set(errs)].slice(0,5):"none");
await b.close();
