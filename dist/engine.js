export const SAVE_KEY = 'kyoto-house:progress:v1';
export const STATES = ['ROOM_INTRO','CLUE','SEARCH','EVIDENCE','WORD_CARD','DISCOVERY','ROOM_SUMMARY','ENDING'];
export const roomEntries = (data, room) => data.entries.filter(e => e.roomId === data.rooms[room].id);
export const currentEntry = (data, s) => roomEntries(data,s.room)[s.step];
export function freshProgress() { return {schemaVersion:1,room:0,step:0,phase:'ROOM_INTRO',learned:[],hints:{},usedHints:[0,0,0,0],errors:{},attempts:0,wrong:0,foundTargets:[],openedEvidence:[],endingChoice:null}; }
export function validProgress(data,s) {
 try {
  if (!s || s.schemaVersion!==1 || !STATES.includes(s.phase) || !Number.isInteger(s.room) || s.room<0 || s.room>3 || !Number.isInteger(s.step)) return false;
  const es=roomEntries(data,s.room), before=data.entries.filter(e=>data.rooms.findIndex(r=>r.id===e.roomId)<s.room).length;
  if(s.step<0 || s.step>es.length) return false;
  if(['ROOM_SUMMARY','ENDING'].includes(s.phase) ? s.step!==es.length : s.step===es.length) return false;
  if(s.phase==='ENDING'&&s.room!==3 || s.phase==='ROOM_INTRO'&&s.step!==0) return false;
  const n=before+s.step+(['WORD_CARD','DISCOVERY'].includes(s.phase)?1:0);
  if(!Array.isArray(s.learned)||s.learned.length!==n||s.learned.some((id,i)=>data.entries[i]?.id!==id)) return false;
  if(!Array.isArray(s.usedHints)||s.usedHints.length!==4||s.usedHints.some(x=>!Number.isInteger(x)||x<0||x>3)) return false;
  if(!s.hints||typeof s.hints!=='object'||Array.isArray(s.hints)||!s.errors||typeof s.errors!=='object'||Array.isArray(s.errors)) return false;
  if(!Number.isInteger(s.attempts)||!Number.isInteger(s.wrong)||s.wrong<0||s.attempts<s.wrong) return false;
  const successes=n+(['SEARCH','EVIDENCE'].includes(s.phase)?1:0);
  if(s.attempts-s.wrong!==successes||Object.values(s.errors).reduce((a,b)=>a+b,0)!==s.wrong)return false;
  if(Object.keys(s.errors).some(k=>!data.entries.some(e=>e.id===k)||!Number.isInteger(s.errors[k])||s.errors[k]<0)) return false;
  const counts=[0,0,0,0];
  for(const [key,v] of Object.entries(s.hints)){
   const [id,kind]=key.split(':'); const e=data.entries.find(e=>e.id===id);
   if(v!==true||!e||!['context','strong','search'].includes(kind))return false;
   if(kind==='search'&&e.actionType!=='SEARCH_TARGET')return false;
   counts[data.rooms.findIndex(r=>r.id===e.roomId)]++;
  }
  if(counts.some((v,i)=>v!==s.usedHints[i]))return false;
  for(const [field,type] of [['foundTargets','SEARCH_TARGET'],['openedEvidence','EVIDENCE_ACTION']]){
   const expected=data.entries.filter(e=>s.learned.includes(e.id)&&e.actionType===type).map(e=>e.actionId);
   if(!Array.isArray(s[field])||s[field].length!==expected.length||s[field].some((x,i)=>x!==expected[i]))return false;
  }
  if(![null,'write','wait'].includes(s.endingChoice)||s.endingChoice!==null&&s.phase!=='ENDING')return false;
  const e=es[s.step];
  if(s.phase==='SEARCH'&&e.actionType!=='SEARCH_TARGET'||s.phase==='EVIDENCE'&&e.actionType!=='EVIDENCE_ACTION')return false;
  return true;
 } catch { return false; }
}
export function transition(data, previous, action) {
 const s=structuredClone(previous), e=currentEntry(data,s); let feedback='';
 const complete=()=>{
  if(s.learned.includes(e.id))return;
  s.learned.push(e.id); s[e.actionType==='SEARCH_TARGET'?'foundTargets':'openedEvidence'].push(e.actionId); s.phase='WORD_CARD';
 };
 switch(action.type){
  case 'BEGIN_ROOM': if(s.phase==='ROOM_INTRO')s.phase='CLUE'; break;
  case 'ANSWER':
   if(s.phase!=='CLUE'||!e.options.some(o=>o.id===action.id))break;
   s.attempts++;
   if(action.id===e.correctOptionId){s.phase=e.actionType==='SEARCH_TARGET'?'SEARCH':'EVIDENCE';feedback='Верно. Теперь примени подсказку.';}
   else{s.wrong++;s.errors[e.id]=(s.errors[e.id]||0)+1;feedback='Не совсем. Попробуй ещё раз.';}
   break;
  case 'FIND':
   if(s.phase!=='SEARCH')break;
   if(action.id===e.actionId){complete();feedback='Сора довольно мурлычет. Находка сохранена.';} else feedback='Сора принюхался и пошёл дальше. Пока ничего.';
   break;
  case 'EVIDENCE':
   if(s.phase!=='EVIDENCE'||!e.evidence.choices.some(c=>c.id===action.id))break;
   if(action.id===e.evidence.correctId){complete();feedback='Деталь встала на своё место.';}else feedback='Эта деталь пока не совпадает с записью.';
   break;
  case 'CARD_NEXT': if(s.phase==='WORD_CARD')s.phase='DISCOVERY'; break;
  case 'DISCOVERY_NEXT':
   if(s.phase!=='DISCOVERY')break;
   s.step++;s.phase=s.step===roomEntries(data,s.room).length?'ROOM_SUMMARY':'CLUE';break;
  case 'NEXT_ROOM':
   if(s.phase!=='ROOM_SUMMARY')break;
   if(s.room===3)s.phase='ENDING';else{s.room++;s.step=0;s.phase='ROOM_INTRO';}break;
  case 'HINT':{
   if(!['CLUE','SEARCH','EVIDENCE'].includes(s.phase))break;
   const kind=s.phase==='SEARCH'?'search':((s.errors[e.id]||0)>=2||s.hints[e.id+':context'])?'strong':'context';
   const key=e.id+':'+kind;
   if(s.hints[key]){feedback='Подсказка уже открыта. Повторный просмотр бесплатный.';break;}
   if(s.usedHints[s.room]>=3){feedback='Сора устал: три подсказки этой комнаты уже использованы.';break;}
   s.hints[key]=true;s.usedHints[s.room]++;feedback='Сора заметил кое-что. Подсказка открыта.';break;
  }
  case 'ENDING_CHOICE':if(s.phase==='ENDING'&&['write','wait'].includes(action.id))s.endingChoice=action.id;break;
 }
 return {state:s,feedback};
}
export function validateContent(data, scenes) {
 const failures=[];const need='一二三四五六七八九十百千万円時日本人月火水木金土曜上下中半山川元気天私今田女男見行食飲東西南北口出右';
 if(data.entries.length!==50||new Set(data.entries.map(e=>e.id)).size!==50||new Set(data.entries.map(e=>e.kanji)).size!==50) failures.push('50 unique IDs/kanji required');
 if([...need].some(k=>!data.entries.some(e=>e.kanji===k)))failures.push('Canonical kanji mismatch');
 if(data.entries.filter(e=>e.questionType==='reading').length!==25||data.entries.filter(e=>e.questionType==='meaning').length!==25)failures.push('25/25 split');
 data.rooms.forEach((r,i)=>{
  const es=roomEntries(data,i), targets=es.filter(e=>e.actionType==='SEARCH_TARGET');
  if(es.length!==[12,13,12,13][i]||targets.length!==5)failures.push(r.id+': distribution');
  if(scenes){const objs=scenes[i];
   // Painted interiors have an authored interaction map. Region count is not visual object count.
   if(!Array.isArray(objs)||objs.filter(o=>o.targetId).length!==5)failures.push(r.id+': search map');
   if(new Set(objs.map(o=>o.id)).size!==objs.length)failures.push(r.id+': object IDs');
   for(const o of objs)if(o.x<0||o.y<0||o.w<=0||o.h<=0||o.x+o.w>1||o.y+o.h>1)failures.push(r.id+': geometry '+o.id);
   for(const t of targets)if(objs.filter(o=>o.targetId===t.actionId).length!==1)failures.push(r.id+': target '+t.id);
  }
 });
 data.entries.forEach(e=>{
  if(e.id!==`K${String(e.sourceIndex).padStart(3,'0')}`||!e.targetWord.includes(e.kanji))failures.push(e.id+': source');
  for(const field of ['targetWord','reading','meaning','example','exampleReading','exampleTranslation','context'])if(!e[field])failures.push(e.id+': '+field);
  if(!/^[ぁ-ゖー]+$/.test(e.reading)||e.reviewStatus!=='source_checked'||e.humanReview!=='author_approved')failures.push(e.id+': reading/review');
  if(e.options.length!==4||new Set(e.options.map(o=>o.text)).size!==4||e.options.filter(o=>o.id===e.correctOptionId).length!==1)failures.push(e.id+': options');
  const expected=e.questionType==='reading'?e.reading:e.meaning;
  if(e.options.find(o=>o.id===e.correctOptionId)?.text!==expected)failures.push(e.id+': answer');
  const leaks=(h,a)=>{if(/^[ぁ-ゖー]+$/.test(a))return h.includes(a);const text=h.toLowerCase(),word=a.toLowerCase();let from=0,pos;while((pos=text.indexOf(word,from))!==-1){const before=text[pos-1]||'',after=text[pos+word.length]||'';if(!/[\p{L}\p{N}]/u.test(before)&&!/[\p{L}\p{N}]/u.test(after))return true;from=pos+1;}return false;};
  if(e.hintLevels.length<2||e.hintLevels.some(h=>leaks(h,e.reading)||leaks(h,e.meaning)))failures.push(e.id+': hint leaks');
  if(e.actionType==='EVIDENCE_ACTION'&&(!e.evidence||e.evidence.choices.filter(c=>c.id===e.evidence.correctId).length!==1))failures.push(e.id+': evidence');
 });
 return failures;
}
