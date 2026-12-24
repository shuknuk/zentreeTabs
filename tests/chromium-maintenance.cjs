const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const extension = path.resolve(process.argv[2]);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'zentree-chromium-'));
const server = http.createServer((req,res)=>{
  const name = req.url.replace(/^\//,'').replace(/[^a-zA-Z0-9-]/g,'');
  res.writeHead(200,{'Content-Type':'text/html'});
  res.end('<html><title>ZT-'+name+'</title><body>Local fixture</body></html>');
});
async function main(){
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port;
  let context;
  try{
    context=await chromium.launchPersistentContext(profile,{
      channel:'chromium',headless:true,
      args:['--disable-extensions-except='+extension,'--load-extension='+extension]
    });
    const worker=context.serviceWorkers()[0] || await context.waitForEvent('serviceworker',{timeout:30000});
    const id=new URL(worker.url()).hostname;
    const panel=context.pages()[0] || await context.newPage();
    const pageErrors=[], dialogs=[];
    panel.on('pageerror',e=>pageErrors.push(e.message));
    panel.on('dialog',async d=>{dialogs.push(d.message());await d.accept(d.type()==='prompt'?'ZT Manual':undefined);});
    await panel.goto('chrome-extension://'+id+'/sidepanel.html');
    await panel.locator('#tab-search').waitFor();
    const ids=await panel.evaluate(async url=>{
      const tabs={};
      for(const name of ['Home','Research','Docs','Other','Pinned']){
        const t=await chrome.tabs.create({url:url+'/'+name,active:false,pinned:name==='Pinned'});
        tabs[name]=t.id;
      }
      return tabs;
    },url);
    // MV3 extension CSP disallows the string evaluation used internally by
    // Playwright waitForFunction. Poll direct CDP evaluations from Node instead.
    async function waitFor(fn, arg){
      const deadline=Date.now()+15000;
      while(Date.now()<deadline){
        if(await panel.evaluate(fn,arg))return;
        await new Promise(resolve=>setTimeout(resolve,100));
      }
      throw new Error('Condition did not become true: '+fn.toString());
    }
    const row=n=>panel.locator('.tab-tree-node[data-tab-id="'+ids[n]+'"]');
    const waitForTitle=async n=>waitFor(id=>{
      const item=document.querySelector('.tab-tree-node[data-tab-id="'+id+'"] .tab-title');
      return item && item.textContent.startsWith('ZT-');
    },ids[n]);
    for(const n of Object.keys(ids))await waitForTitle(n);
    const g=await panel.evaluate(async ids=>{
      const g=await chrome.tabs.group({tabIds:[ids.Research,ids.Docs]});
      await chrome.tabGroups.update(g,{title:'ZT Project',collapsed:false});
      return g;
    },ids);
    const group=title=>panel.locator('.group-node').filter({has:panel.locator('.group-title',{hasText:title})});
    await group('ZT Project').waitFor();
    const search=panel.locator('#tab-search');
    await search.fill('ZT-Research');
    await row('Research').waitFor();
    assert.equal(await row('Other').count(),0);
    await search.fill('');
    await group('ZT Project').waitFor();
    assert.equal(await row('Docs').count(),1);
    console.log('PASS search reset restores real group');
    await search.fill('no-such-fixture-zt');
    assert.equal(await row('Research').count(),0);
    await search.fill('');
    await group('ZT Project').waitFor();
    console.log('PASS empty search reset');
    await search.fill('ZT-Docs');
    await panel.evaluate(g=>chrome.tabGroups.update(g,{title:'ZT Renamed',collapsed:true}),g);
    await waitFor(()=>currentGroupsMap && Array.from(currentGroupsMap.values()).some(g=>g.title==='ZT Renamed' && g.collapsed));
    await search.fill('');
    await group('ZT Renamed').waitFor();
    assert.equal(await group('ZT Renamed').locator('.group-body.collapsed').count(),1);
    await panel.evaluate(g=>chrome.tabGroups.update(g,{collapsed:false}),g);
    await row('Docs').waitFor();
    console.log('PASS group rename/collapse during search');
    // Interact with the actual multi-select toolbar and real Chrome tab APIs.
    await row('Pinned').locator('.tab-item').first().click({modifiers:['Control']});
    await row('Other').locator('.tab-item').first().click({modifiers:['Control']});
    await panel.locator('#group-selected-btn').click();
    for(let i=0;i<50 && !dialogs.some(x=>x.includes('Pinned tabs'));i++)await new Promise(r=>setTimeout(r,100));
    assert.ok(dialogs.some(x=>x.includes('Pinned tabs')),'Expected pinned warning');
    const after=await panel.evaluate(async ids=>({pinned:await chrome.tabs.get(ids.Pinned),other:await chrome.tabs.get(ids.Other)}),ids);
    assert.equal(after.pinned.pinned,true);assert.equal(after.pinned.groupId,-1);assert.equal(after.other.groupId,-1);
    console.log('PASS real pinned/mixed selection rejected without mutation');
    await panel.locator('#clear-selection-btn').click();
    await row('Home').locator('.tab-item').first().click({modifiers:['Control']});
    await row('Other').locator('.tab-item').first().click({modifiers:['Control']});
    await panel.locator('#group-selected-btn').click();
    await waitFor(async ids=>{const a=await chrome.tabs.get(ids.Home),b=await chrome.tabs.get(ids.Other);return a.groupId!==-1&&a.groupId===b.groupId},ids);
    console.log('PASS real unpinned selection grouped');
    const extra=await panel.evaluate(async url=>{
      const w=await chrome.windows.create({url:url+'/Elsewhere',focused:false});
      return {window:w.id,tab:w.tabs[0].id};
    },url);
    for(const term of ['ZT-Docs','/Research','nothing-matches-123']){
      await search.fill(term);
      assert.equal(await panel.locator('[data-tab-id="'+extra.tab+'"]').count(),0);
      await search.fill('');
      await group('ZT Renamed').waitFor();
      for(const n of Object.keys(ids))assert.equal(await row(n).count(),1);
    }
    assert.equal(await panel.evaluate(id=>groupUnpinnedTabs([id]),extra.tab),null);
    assert.equal(await panel.evaluate(async id=>(await chrome.tabs.get(id)).groupId,extra.tab),-1);
    await panel.evaluate(id=>chrome.windows.remove(id),extra.window);
    console.log('PASS repeated searches and second-window isolation');
    await panel.evaluate(async id=>{await chrome.tabs.update(id,{pinned:false});},ids.Pinned);
    await waitFor(async id=>!(await chrome.tabs.get(id)).pinned,ids.Pinned);
    await panel.reload();
    await group('ZT Renamed').waitFor();
    await row('Pinned').locator('.tab-item').first().dragTo(group('ZT Renamed').locator('.group-header').first());
    await waitFor(async ([id,g])=>(await chrome.tabs.get(id)).groupId===g,[ids.Pinned,g]);
    console.log('PASS reload, unpin and drag into group');
    assert.deepEqual(pageErrors,[]);
    console.log('PASS no uncaught extension page exceptions');
  }finally{if(context)await context.close();server.close();fs.rmSync(profile,{recursive:true,force:true});}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
