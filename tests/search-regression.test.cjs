// Run with: node --test tests/search-regression.test.cjs
// Exercises actual sidepanel functions in a small mocked Chrome/DOM environment.
// No network, real browser, or third-party dependencies are needed.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(process.env.ZENTREE_SIDEPANEL || path.join(__dirname, '..', 'sidepanel.js'), 'utf8');

function extract(name) {
  const start = source.search(new RegExp('^(?:async )?function ' + name + '\\(', 'm'));
  const end = source.indexOf('\n}', start);
  assert.ok(start >= 0 && end > start, 'Missing function: ' + name);
  return source.slice(start, end + 2);
}
function createHarness() {
  const names = ['fetchAndRenderTabs','buildTree','renderTree','renderFilteredList','handleSearch'];
  const sourceFunctions = names.map(extract).join('\n');
  return vm.runInNewContext(`
    let tabsMap=new Map(),rootTabs=[],groupBuckets=new Map(),parentOverrides=new Map(),
        pendingScrollTabId=null,isInitialRender=false,currentGroupsMap=new Map();
    const saveParentOverrides=()=>{};
    let rows=[], tabs=[], groups=[];
    const searchInput={value:""};
    const tabsListEl={set innerHTML(v){rows=[]},appendChild(node){rows.push(node)},querySelector(){return null}};
    const chrome={tabs:{query:async()=>tabs},tabGroups:{query:async()=>groups},windows:{WINDOW_ID_CURRENT:-2}};
    const createTabNode=id=>"tab:"+id;
    const createGroupNode=(group,children)=>"group:"+group.id+":"+group.title+":"+children.join(",")+":"+Boolean(group.collapsed);
    ${sourceFunctions}
    ({
      setData(t,g){tabs=t;groups=g;},
      search(term){searchInput.value=term;handleSearch({target:searchInput});return rows.slice();},
      refresh:fetchAndRenderTabs,
      rows:()=>rows.slice()
    })
  `);
}
const tab=(id,index,groupId,title)=>({id,index,groupId,title,url:'https://example.test/'+id});
const tabs=[tab(1,0,-1,'Home'),tab(2,1,7,'Research'),tab(3,2,7,'Docs'),tab(4,3,-1,'Other')];
const groups=[{id:7,title:'Project',collapsed:false}];
const baseline=['tab:1','group:7:Project:2,3:false','tab:4'];
const equal=(actual,expected)=>assert.deepEqual(Array.from(actual),expected);
async function setup(){const h=createHarness();h.setData(tabs,groups);await h.refresh();return h;}

test('initial tree ordering',async()=>{const h=await setup();equal(h.rows(),baseline);});
test('search ungrouped tab',async()=>{const h=await setup();equal(h.search('Home'),['tab:1']);});
test('search grouped tab',async()=>{const h=await setup();equal(h.search('Research'),['tab:2']);});
test('clear search restores groups',async()=>{const h=await setup();h.search('Research');equal(h.search(''),baseline);});
test('no results then clear',async()=>{const h=await setup();equal(h.search('absent'),[]);equal(h.search(''),baseline);});
test('group changes during search',async()=>{const h=await setup();h.search('Docs');h.setData([tabs[0],{...tabs[1],groupId:8},{...tabs[2],groupId:8},tabs[3]],[{id:8,title:'New',collapsed:false}]);await h.refresh();equal(h.search(''),['tab:1','group:8:New:2,3:false','tab:4']);});
test('rename and collapse during search',async()=>{const h=await setup();h.search('Docs');h.setData(tabs,[{id:7,title:'Renamed',collapsed:true}]);await h.refresh();equal(h.search(''),['tab:1','group:7:Renamed:2,3:true','tab:4']);});
test('repeated search clearing',async()=>{const h=await setup();for(let i=0;i<5;i++){h.search('Docs');equal(h.search(''),baseline);}});
test('group removed while searching',async()=>{const h=await setup();h.search('Docs');h.setData(tabs.map(x=>({...x,groupId:-1})),[]);await h.refresh();equal(h.search(''),['tab:1','tab:2','tab:3','tab:4']);});
