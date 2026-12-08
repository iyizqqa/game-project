import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {freshProgress,validProgress,transition,validateContent,currentEntry,roomEntries} from '../dist/engine.js';
import {scenes,targetSector,renderScene,objectAt,sceneArtwork,pointInObject} from '../dist/art.js';
const data=JSON.parse(fs.readFileSync(new URL('../dist/content.json',import.meta.url)));
const act=(s,type,id)=>transition(data,s,{type,id}).state;
function playTo(s,phase){for(let i=0;i<500&&s.phase!==phase;i++)s=forward(s);return s;}
function forward(s){const e=currentEntry(data,s);switch(s.phase){case 'ROOM_INTRO':return act(s,'BEGIN_ROOM');case 'CLUE':return act(s,'ANSWER',e.correctOptionId);case 'SEARCH':return act(s,'FIND',e.actionId);case 'EVIDENCE':return act(s,'EVIDENCE',e.evidence.correctId);case 'WORD_CARD':return act(s,'CARD_NEXT');case 'DISCOVERY':return act(s,'DISCOVERY_NEXT');case 'ROOM_SUMMARY':return act(s,'NEXT_ROOM');default:return s;}}
test('canonical curriculum, 25/25 questions, 20/30 actions and authored target geometry',()=>{assert.deepEqual(validateContent(data,scenes),[]);assert.deepEqual(scenes.map(x=>x.filter(o=>o.targetId).length),[5,5,5,5]);assert.equal(data.entries.filter(e=>e.actionType==='EVIDENCE_ACTION').length,30);});
test('all 50 tasks can be completed through guarded transitions, with valid save at every step',()=>{let s=freshProgress(),n=0;assert.ok(validProgress(data,s));while(s.phase!=='ENDING'&&n++<400){s=forward(s);assert.ok(validProgress(data,s),JSON.stringify(s));}assert.equal(s.phase,'ENDING');assert.equal(s.learned.length,50);assert.equal(s.foundTargets.length,20);assert.equal(s.openedEvidence.length,30);assert.equal(s.attempts,50);assert.equal(s.wrong,0);assert.ok(n>200);for(const id of ['write','wait']){const ending=act(s,'ENDING_CHOICE',id);assert.equal(ending.endingChoice,id);assert.ok(validProgress(data,ending));}});
test('wrong answer cannot unlock a scene or leak a card, retry remains possible',()=>{let s=act(freshProgress(),'BEGIN_ROOM'),e=currentEntry(data,s);s=act(s,'ANSWER',e.options.find(o=>o.id!==e.correctOptionId).id);assert.equal(s.phase,'CLUE');assert.deepEqual(s.learned,[]);assert.equal(s.wrong,1);s=act(s,'FIND',e.actionId);assert.equal(s.phase,'CLUE');s=act(s,'ANSWER',e.correctOptionId);assert.equal(s.phase,'SEARCH');});
test('decor, other target and early scene clicks never advance learning',()=>{let s=act(freshProgress(),'BEGIN_ROOM');assert.deepEqual(act(s,'FIND','diary'),s);s=forward(s);for(const id of ['decor','book','random'])assert.deepEqual(act(s,'FIND',id),s);});
test('double find and duplicate confirmations cannot double-count a word',()=>{let s=playTo(freshProgress(),'SEARCH'),id=currentEntry(data,s).actionId;s=act(s,'FIND',id);const copy=structuredClone(s);assert.deepEqual(act(s,'FIND',id),copy);assert.equal(s.learned.length,1);s=act(s,'CARD_NEXT');assert.equal(s.phase,'DISCOVERY');assert.deepEqual(act(s,'CARD_NEXT'),s);s=act(s,'DISCOVERY_NEXT');assert.equal(s.phase,'CLUE');assert.equal(s.step,1);assert.deepEqual(act(s,'DISCOVERY_NEXT'),s);});
test('exactly three hints per room, already opened hint is free and does not solve a task',()=>{let s=act(freshProgress(),'BEGIN_ROOM');s=act(s,'HINT');s=act(s,'HINT');s=forward(s);s=act(s,'HINT');assert.equal(s.usedHints[0],3);assert.equal(s.phase,'SEARCH');assert.deepEqual(s.learned,[]);assert.deepEqual(act(s,'HINT'),s);s=playTo(s,'CLUE');const exhausted=act(s,'HINT');assert.equal(exhausted.usedHints[0],3);assert.deepEqual(s,exhausted);assert.ok(validProgress(data,s));});
test('chapter unlock and ending cannot be skipped',()=>{const s=freshProgress();for(const type of ['NEXT_ROOM','CARD_NEXT','DISCOVERY_NEXT','ENDING_CHOICE'])assert.deepEqual(act(s,type,'write'),s);});
test('evidence requires an explicit correct artifact action',()=>{let s=freshProgress();while(!(s.phase==='EVIDENCE'))s=forward(s);const e=currentEntry(data,s),before=s.learned.length;s=act(s,'EVIDENCE',e.evidence.choices.find(c=>c.id!==e.evidence.correctId).id);assert.equal(s.phase,'EVIDENCE');assert.equal(s.learned.length,before);s=act(s,'EVIDENCE',e.evidence.correctId);assert.equal(s.phase,'WORD_CARD');assert.equal(s.learned.length,before+1);});
test('invalid, tampered, inconsistent and incompatible saves are rejected',()=>{const mutations=[s=>s.schemaVersion=90,s=>s.room=4,s=>s.step=-1,s=>s.phase='SEARCH',s=>s.learned=['K016'],s=>s.usedHints=[4,0,0,0],s=>s.hints={'K016:search':true},s=>s.openedEvidence=['fake'],s=>s.endingChoice='write',s=>s.errors={bad:2},s=>s.hints={'K016:fake':true},s=>s.attempts=-1];for(const mut of mutations){const s=freshProgress();mut(s);assert.equal(validProgress(data,s),false,JSON.stringify(s));}assert.equal(validProgress(data,null),false);assert.equal(validProgress(data,{}),false);});
test('word card, search, evidence, discovery and end survive JSON round-trip',()=>{let s=freshProgress();for(let i=0;i<260;i++){assert.deepEqual(JSON.parse(JSON.stringify(s)),s);assert.ok(validProgress(data,JSON.parse(JSON.stringify(s))));s=forward(s);}});
test('each target lies within its broad hint sector and all objects have visual elements',()=>{for(let r=0;r<4;r++){for(const o of scenes[r].filter(o=>o.targetId)){const h=targetSector(r,o.targetId);assert.ok(o.x*1200>=h.x&&o.x*1200<h.x+h.w);assert.ok(o.y*800>=h.y&&o.y*800<h.y+h.h);}const svg=renderScene(r);assert.equal((svg.match(/data-object=/g)||[]).length,scenes[r].length);assert.equal(svg.includes('tabindex'),false);assert.equal(/title="(?:diary|book)/.test(svg),false);}});
test('content validator rejects broken data and direct answer leaks',()=>{let d=structuredClone(data);d.entries[0].hintLevels[0]=d.entries[0].reading;assert.ok(validateContent(d,scenes).some(x=>x.includes('hint leaks')));d=structuredClone(data);d.entries[0].options[0].text=d.entries[0].options[1].text;assert.ok(validateContent(d,scenes).some(x=>x.includes('options')));});
test('search targets are visually unique within each room',()=>{for(const objects of scenes)for(const target of objects.filter(o=>o.targetId))assert.equal(objects.filter(o=>o.type===target.type).length,1,target.type);});
test('Russian answer detector treats words as words and still catches a direct translation',()=>{const d=structuredClone(data);const e=d.entries.find(e=>e.kanji==='私');e.hintLevels=['Посмотри, кто ведёт дневник. Остальные записи появятся позже.','Автор говорит от первого лица.'];assert.deepEqual(validateContent(d,scenes),[]);e.hintLevels[0]='Ответ: я.';assert.ok(validateContent(d,scenes).some(x=>x.startsWith(e.id)&&x.includes('hint leaks')));});

test('all 20 search regions match known points inside the illustrated objects',()=>{
 const points=[[[894,833,'diary'],[248,749,'book'],[1420,390,'portrait'],[1200,771,'rice'],[993,680,'tea']],[[1326,291,'moonfan'],[1042,218,'lantern'],[526,413,'pitcher'],[752,333,'bonsai'],[1048,811,'coin']],[[340,845,'map'],[198,175,'mountain'],[200,500,'river'],[1425,204,'sun'],[541,455,'field']],[[1225,450,'compass'],[1390,492,'envelope'],[728,649,'postcard'],[354,550,'scarf'],[247,846,'suitcase']]];
 for(let r=0;r<4;r++)for(const [x,y,id] of points[r])assert.equal(objectAt(r,x/1536,y/1024)?.targetId,id);
});
test('every room uses a different local painting and the dormant scene reveals no targets',()=>{
 assert.equal(new Set(sceneArtwork).size,4);
 const hashes=new Set();for(const path of sceneArtwork){const bytes=fs.readFileSync(new URL('../dist/'+path.slice(2),import.meta.url));assert.ok(bytes.length>200000);hashes.add(bytes.subarray(0,20000).toString('base64'));}assert.equal(hashes.size,4);
 for(let r=0;r<4;r++){const svg=renderScene(r);assert.ok(svg.includes('<image'));assert.ok(!svg.includes('class="found-mark"'));assert.ok(!svg.includes('stroke-dasharray'));assert.ok(!svg.includes('<text'));}
});
test('a bounding-box corner outside a target silhouette cannot count as a find',()=>{
 const o=scenes[0].find(o=>o.targetId==='book');const x=o.x+.002,y=o.y+.002;assert.equal(pointInObject(o,x,y),false);assert.notEqual(objectAt(0,x,y)?.targetId,'book');
});

test('two failed attempts select stronger help without solving or charging twice',()=>{
 let s=act(freshProgress(),'BEGIN_ROOM');const e=currentEntry(data,s),wrong=e.options.find(o=>o.id!==e.correctOptionId).id;
 s=act(act(s,'ANSWER',wrong),'ANSWER',wrong);s=act(s,'HINT');
 assert.equal(s.hints[e.id+':strong'],true);assert.equal(s.usedHints[0],1);
 assert.equal(s.phase,'CLUE');assert.equal(s.learned.length,0);assert.equal(s.wrong,2);
 assert.ok(validProgress(data,s));assert.deepEqual(act(s,'HINT'),s);
 s=act(s,'ANSWER',e.correctOptionId);s=act(s,'HINT');
 assert.equal(s.hints[e.id+':search'],true);assert.equal(s.usedHints[0],2);assert.ok(validProgress(data,s));
});

test('the 50 records retain the exact room assignment and source indices in the original specification',()=>{
 const expected=['日本人私今女男見行食飲口','万円時月火水木金土曜上下中','半山川元気天田一二三四五','六七八九十百千東西南北出右'];
 assert.deepEqual(data.rooms.map((r,i)=>roomEntries(data,i).map(e=>e.kanji).join('')),expected);
 assert.deepEqual(data.entries.map(e=>e.sourceIndex).sort((a,b)=>a-b),Array.from({length:50},(_,i)=>i+1));
});

test('every released teaching record carries author approval; an unreviewed record is rejected',()=>{
 assert.equal(data.languageReview.status,'approved');assert.equal(data.languageReview.entriesReviewed,50);
 assert.equal(data.languageReview.level,'N4');
 assert.ok(data.entries.every(e=>e.humanReview==='author_approved'));
 const d=structuredClone(data);d.entries[0].humanReview='pending';
 assert.ok(validateContent(d,scenes).includes(d.entries[0].id+': reading/review'));
});
