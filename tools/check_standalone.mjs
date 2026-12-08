import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../Kyoto_House.html',import.meta.url),'utf8');
assert.equal(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),html,'Published entry point matches the standalone build');
const script=html.match(/<script type="module">([\s\S]*)<\/script>/)?.[1];
assert.ok(script,'Inline module exists');assert.equal(/\bimport\s.+from\s/.test(script),false);assert.equal(html.includes("fetch('./content.json')"),false);
const element=()=>({innerHTML:'',addEventListener(){},querySelectorAll(){return[]},querySelector(){return null},classList:{add(){},remove(){}},style:{}});
const app=element(),modal=element();const document={querySelector:s=>s==='#app'?app:modal,addEventListener(){},body:element()};
const errors=[];
await vm.runInNewContext('(async()=>{'+script+'})()',{document,window:{addEventListener(){}},localStorage:{getItem(){return null}},console:{error:e=>errors.push(String(e))},structuredClone,performance,setTimeout,clearTimeout});
assert.deepEqual(errors,[]);assert.ok(app.innerHTML.includes('Войти в старый дом'));assert.ok(app.innerHTML.includes('title-illustration'));assert.equal(app.innerHTML.includes('Дом пока не открылся'),false);
console.log('Standalone bootstrap passed with a minimal DOM stub. This is not a real browser or visual test.');

// Exercise the actual bundled save function when browser storage is unavailable.
// The in-memory copy must remain usable by the title screen's Continue command.
for(const blocked of [false,true]){
 let written=null;
 const result=await vm.runInNewContext('(async()=>{'+script+`;state=freshProgress();state=transition(data,state,{type:'BEGIN_ROOM'}).state;save();return {saved,warning:storageWarning};})()`,{
  document,window:{addEventListener(){}},
  localStorage:{getItem(){return null},setItem(key,value){if(blocked)throw new Error('Storage disabled');written=value;}},
  console,structuredClone,performance,setTimeout(){return 0},clearTimeout
 });
 assert.equal(result.saved.phase,'CLUE');assert.equal(result.saved.room,0);
 if(blocked){assert.ok(result.warning.includes('Не удалось сохранить'));assert.equal(written,null);}
 else {assert.deepEqual(JSON.parse(written),JSON.parse(JSON.stringify(result.saved)));assert.equal(result.warning,'');}
}
console.log('Bundled persistence passed: successful writes and session continuation with blocked storage.');
