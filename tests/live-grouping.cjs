const {chromium}=require('playwright');
const assert=require('node:assert/strict');
async function main(){
 const dir=process.argv[2];
 const ctx=await chromium.launchPersistentContext('',{channel:'chromium',headless:true,args:['--disable-extensions-except='+dir,'--load-extension='+dir]});
 try{
 const sw=ctx.serviceWorkers()[0]||await ctx.waitForEvent('serviceworker',{timeout:30000});
 const page=await ctx.newPage();
 page.on('console',msg=>console.log(msg.text().split('?')[0].slice(0,150)));
 await page.goto('chrome-extension://'+new URL(sw.url()).hostname+'/sidepanel.html');
 for(const offline of [false,true]){
 await ctx.setOffline(offline);
 const result=await page.evaluate(()=>new Promise((resolve,reject)=>{
 const worker=new Worker('worker/ai-worker.js',{type:'module'});
 const timer=setTimeout(()=>reject(Error('timeout')),150000);
 worker.onerror=e=>reject(Error(e.message));
 worker.onmessage=({data})=>{
 if(data.type==='ERROR')reject(Error(data.error));
 if(data.type==='GROUPS_GENERATED'){clearTimeout(timer);worker.terminate();resolve(data);}
 };
 const tabs=['Bread sourdough starter recipe','Bread sourdough starter recipe','Jupiter telescope astronomy','Jupiter telescope astronomy'].map((title,i)=>({id:i+1,index:i,title,url:'https://fixture'+i+'.example/'}));
 worker.postMessage({type:'SORT_TABS',tabs});
 }),null);
 console.log(JSON.stringify({offline,result}));
 assert.deepEqual(Object.values(result.groups).map(g=>g.sort()).sort(),[[1,2],[3,4]]);
 }
 }finally{await ctx.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
