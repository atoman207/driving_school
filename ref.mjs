import puppeteer from "puppeteer-core";
const CH="C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT=process.env.OUT, URL=process.env.URL, N=Number(process.env.N||8);
const b=await puppeteer.launch({executablePath:CH,headless:"new",args:["--disable-gpu","--hide-scrollbars"]});
const p=await b.newPage();
await p.setViewport({width:1440,height:1000});
await p.goto(URL,{waitUntil:"networkidle2",timeout:90000});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}window.scrollTo(0,0);});
await new Promise(r=>setTimeout(r,1500));
const H=await p.evaluate(()=>document.body.scrollHeight);
console.log("height",H);
for(let i=0;i<N;i++){
  const y=Math.round(i*(H-1000)/(N-1));
  await p.evaluate(v=>window.scrollTo(0,v),y);
  await new Promise(r=>setTimeout(r,700));
  await p.screenshot({path:`${OUT}/ref_${String(i).padStart(2,"0")}.png`});
}
console.log("done");
await b.close();
