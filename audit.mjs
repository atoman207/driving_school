import puppeteer from "puppeteer-core";
const CH="C:/Program Files/Google/Chrome/Application/chrome.exe";
const B=process.env.BASE;
const br=await puppeteer.launch({executablePath:CH,headless:"new",args:["--disable-gpu","--hide-scrollbars"]});
for(const [n,w,h] of [["desktop",1440,900],["tablet",820,1180],["mobile",390,844]]){
  const p=await br.newPage(); await p.setViewport({width:w,height:h});
  const errs=[];
  p.on("pageerror",e=>errs.push("js:"+e.message));
  p.on("response",r=>{if(r.status()>=400)errs.push(r.status()+":"+r.url().split("/").pop());});
  await p.goto(B,{waitUntil:"networkidle2",timeout:90000});
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,25));}});
  await new Promise(r=>setTimeout(r,1000));
  const rep=await p.evaluate(v=>{
    const cs=n=>getComputedStyle(document.querySelector(n));
    return{ scrollWidth:document.documentElement.scrollWidth, horiz:document.documentElement.scrollWidth>v+1,
      body:cs("body").fontSize, ls:cs("body").letterSpacing, weight:cs("body").fontWeight,
      h2title:cs(".h2-title").fontSize, h2sub:cs(".h2-subtitle").fontSize,
      h3:document.querySelector("h3")?getComputedStyle(document.querySelector("h3")).fontSize:null,
      imgs:document.images.length, broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length,
      noAlt:[...document.images].filter(i=>!i.hasAttribute("alt")).length,
      h1:[...document.querySelectorAll("h1")].length, h2:[...document.querySelectorAll("h2")].length,
      hidden:[...document.querySelectorAll("[data-reveal]")].filter(e=>getComputedStyle(e).opacity!=="1").length,
      emptyLinks:[...document.querySelectorAll("a")].filter(a=>!a.textContent.trim()&&!a.getAttribute("aria-label")).length};
  },w);
  console.log(`\n${n} ${w}x${h}:`, JSON.stringify(rep));
  console.log("errors:", errs.length?[...new Set(errs)].slice(0,5):"none");
  await p.close();
}
await br.close();
