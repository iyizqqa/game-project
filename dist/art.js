// Original vector assets generated for this project. Every counted prop has a distinct scene instance.
const shapes={
book:`<path d="M20 20L70 13l14 8v62l-58 8-7-10z" fill="var(--c)"/><path d="M28 27l50-7v56l-50 8z" fill="#efe4c8"/><path d="M20 20l8 7v57l-8-4z" fill="var(--d)"/><path d="M34 34l35-5m-35 16l35-5m-35 16l35-5m-35 16l35-5" stroke="#b6a78b" stroke-width="2"/>`,
diary:`<rect x="21" y="12" width="58" height="78" rx="5" fill="var(--c)"/><path d="M30 14v73" stroke="var(--d)" stroke-width="4"/><rect x="40" y="27" width="26" height="22" rx="2" fill="#dac9a4"/><path d="M47 34h12m-12 6h12" stroke="#8d7259" stroke-width="2"/><path d="M70 56h17v18H70z" fill="#8c5a40"/><circle cx="78" cy="65" r="3" fill="#c4a771"/>`,
portrait:`<path d="M12 13h76v75H12z" fill="var(--d)"/><path d="M19 20h62v61H19z" fill="#bca780"/><path d="M21 57l15-18 17 20 15-24 12 23v20H21z" fill="#8e917a"/><circle cx="41" cy="42" r="10" fill="#e2c29d"/><path d="M30 73v-15q11-12 23 0v15" fill="#8e5849"/><circle cx="63" cy="47" r="9" fill="#debd9b"/><path d="M52 76V62q10-11 21 0v14" fill="#596d70"/>`,
rice:`<ellipse cx="50" cy="77" rx="39" ry="9" fill="#ad7c55"/><path d="M18 45q32-20 64 0L71 76q-21 13-42 0z" fill="var(--c)"/><ellipse cx="50" cy="44" rx="32" ry="14" fill="#f2e7ca"/><path d="M28 44l4 4m7-12l3 5m10-4l-1 5m11 1l4 3m-17 4l4 3" stroke="#c6bda5" stroke-width="2"/>`,
tea:`<ellipse cx="50" cy="79" rx="39" ry="9" fill="#c8ae80"/><path d="M23 27h54l-5 43q-22 16-44 0z" fill="#647d62"/><ellipse cx="50" cy="28" rx="27" ry="9" fill="#d5cb9a"/><ellipse cx="50" cy="29" rx="21" ry="5" fill="#66704a"/><path d="M76 38q25 0 4 25h-6" fill="none" stroke="#556849" stroke-width="7"/>`,
vase:`<path d="M39 13h23l-3 20q26 19 23 41c-4 23-61 23-65 0q-3-22 25-41z" fill="var(--c)"/><path d="M26 61q22 15 48 0m-48 12q24 15 48 0" fill="none" stroke="#ddd0ad" stroke-width="4"/><ellipse cx="51" cy="14" rx="13" ry="4" fill="var(--d)"/>`,
bottle:`<path d="M40 11h20v24l16 16v33q-26 13-52 0V51l16-16z" fill="var(--c)"/><rect x="39" y="9" width="22" height="10" rx="3" fill="#77583f"/><path d="M32 57h36v18H32z" fill="#d9c8a4"/><path d="M39 63h22m-22 6h16" stroke="#8b7b62" stroke-width="2"/>`,
jar:`<path d="M24 28h52l6 51q-31 16-64 0z" fill="var(--c)"/><path d="M22 22q28-10 56 0v10H22z" fill="var(--d)"/><path d="M24 57q26 13 53 0" fill="none" stroke="#d5c39c" stroke-width="4"/>`,
teapot:`<path d="M25 42q25-24 48 0l6 30q-26 21-55 0z" fill="var(--c)"/><path d="M27 48L8 39l7 28 15 5" fill="var(--c)"/><path d="M70 44q35-24 19 20l-12 8" fill="none" stroke="var(--d)" stroke-width="8"/><ellipse cx="50" cy="37" rx="24" ry="6" fill="var(--d)"/><circle cx="50" cy="27" r="6" fill="var(--d)"/>`,
cup:`<path d="M22 25h55l-5 45q-22 16-44 0z" fill="var(--c)"/><ellipse cx="50" cy="26" rx="28" ry="8" fill="#d8c29a"/><ellipse cx="50" cy="27" rx="20" ry="4" fill="#655343"/><path d="M75 39q26 0 6 24h-8" fill="none" stroke="var(--d)" stroke-width="6"/>`,
plate:`<ellipse cx="50" cy="55" rx="43" ry="24" fill="var(--c)"/><ellipse cx="50" cy="53" rx="34" ry="17" fill="#dacba9"/><ellipse cx="50" cy="53" rx="23" ry="11" fill="none" stroke="var(--d)" stroke-width="2"/>`,
bowl:`<path d="M11 42h78q-7 42-39 43Q19 81 11 42" fill="var(--c)"/><ellipse cx="50" cy="42" rx="39" ry="14" fill="#d9caa4"/><path d="M26 64q23 10 46 0" fill="none" stroke="var(--d)" stroke-width="3"/>`,
box:`<path d="M13 30l49-15 28 16-3 45-48 15-25-18z" fill="var(--c)"/><path d="M13 30l25 16 52-15M38 46v45" fill="none" stroke="var(--d)" stroke-width="3"/><path d="M38 22l29 17v21l-10 4V43L29 25z" fill="#b99c68"/>`,
letter:`<path d="M11 27l73-9 7 59-73 9z" fill="#d8c49c"/><path d="M11 27l41 29 32-38M18 86l27-37m46 28L57 49" stroke="#9b8967" stroke-width="2" fill="none"/><path d="M68 28l10-1 1 11-10 1z" fill="var(--c)"/>`,
envelope:`<path d="M10 24h80v58H10z" fill="#c7b59d"/><path d="M10 24l40 32 40-32M10 82l32-32m48 32L58 50" fill="none" stroke="#897b68" stroke-width="2"/><path d="M72 30h12v14H72z" fill="#8c5954"/><path d="M67 48l19 11M69 51l14 8" stroke="#725c53" stroke-width="2"/><circle cx="32" cy="52" r="13" fill="none" stroke="#a26d61" stroke-width="2"/>`,
postcard:`<path d="M11 17h78v68H11z" fill="#dccaaa"/><path d="M18 24h64v43H18z" fill="#8ca6a2"/><path d="M18 48q15-9 30 1t34 0v18H18z" fill="#617d80"/><path d="M23 74h39" stroke="#a58d6e" stroke-width="3"/><circle cx="67" cy="35" r="6" fill="#d6bd83"/>`,
scroll:`<path d="M27 13h48v72H27z" fill="#d7c69e"/><path d="M23 13h57M23 85h57" stroke="var(--d)" stroke-width="9"/><path d="M38 29q25 8 20 21t-16 20" fill="none" stroke="#6e7961" stroke-width="3"/>`,
mountain:`<rect x="17" y="9" width="68" height="80" fill="#6e6551"/><path d="M23 15h56v65H23z" fill="#d7c9a7"/><circle cx="64" cy="29" r="9" fill="#c49673"/><path d="M24 66l20-33 12 18 8-9 14 25v10H24z" fill="#6f7f78"/><path d="M38 42l6-9 8 13-8-3z" fill="#e5dbc6"/>`,
river:`<rect x="13" y="15" width="74" height="68" fill="#88704e"/><path d="M19 21h62v56H19z" fill="#bbc5a3"/><path d="M41 23q35 12 8 25T62 77H35q-25-17 6-29t0-25z" fill="#648c90"/><path d="M20 42l15-12 9 10m18-7l10-9 10 15" fill="#6f8768"/>`,
field:`<path d="M12 15h76v72H12z" fill="#7d684a"/><path d="M18 21h64v60H18z" fill="#acba82"/><path d="M18 52l64-19M18 68l64-19M43 22l-5 59m28-60l-3 60" stroke="#7c925e" stroke-width="5"/><path d="M18 32l64 4" stroke="#c1ba89" stroke-width="4"/>`,
map:`<path d="M10 22l25-9 30 9 26-9v67l-26 9-30-9-25 9z" fill="#cbbb8b"/><path d="M35 13v67m30-58v67" stroke="#998c66" stroke-width="2"/><path d="M20 69Q56 74 40 39t42-7" fill="none" stroke="#6e8e87" stroke-width="7"/><path d="M37 18v61l-7 2V18z" fill="#574e42"/><path d="M35 13v67" stroke="#e9d8b7" stroke-width="2"/>`,
pitcher:`<path d="M31 19h35l9 54q-25 25-51 0z" fill="#60838a"/><path d="M65 31q31-12 22 23L73 65" fill="none" stroke="#446b73" stroke-width="8"/><path d="M29 22l-12-8 5 23 8 2" fill="#60838a"/><path d="M32 58q15 9 35 0" fill="none" stroke="#a0b0a7" stroke-width="4"/><ellipse cx="48" cy="20" rx="18" ry="6" fill="#3e6065"/>`,
lantern:`<path d="M39 13q10-22 22 0" fill="none" stroke="#69513e" stroke-width="4"/><path d="M28 16q-25 30 0 64h44q25-35 0-64z" fill="#bb744e"/><path d="M31 25h39m-47 13h56m-58 14h58M25 66h50" stroke="#dfa570" stroke-width="3"/><path d="M26 16h48M26 81h48" stroke="#63513d" stroke-width="7"/>`,
moonfan:`<path d="M50 72L8 39Q50-17 92 39z" fill="#c7b58d"/><path d="M50 72L20 30m30 42L35 20m15 52V17m0 55l17-51m-17 51l30-43" stroke="#9c815e" stroke-width="1.7"/><path d="M50 70v23" stroke="#785e40" stroke-width="6"/><path d="M57 25q-13 13 3 21-21 4-17-13 4-9 14-8" fill="#687c83"/>`,
fan:`<path d="M50 72L8 39Q50-17 92 39z" fill="var(--c)"/><path d="M50 72L20 30m30 42L35 20m15 52V17m0 55l17-51m-17 51l30-43" stroke="#c3a97a" stroke-width="2"/><path d="M50 70v23" stroke="#795d43" stroke-width="6"/><circle cx="49" cy="36" r="10" fill="#d7bc8d"/>`,
plant:`<path d="M50 65V23M48 44L28 30m22 23l24-17" stroke="#657047" stroke-width="4"/><ellipse cx="29" cy="29" rx="15" ry="8" transform="rotate(25 29 29)" fill="#71845c"/><ellipse cx="72" cy="34" rx="15" ry="8" transform="rotate(-20 72 34)" fill="#84905d"/><ellipse cx="50" cy="19" rx="9" ry="16" fill="#657e59"/><path d="M29 62h43l-7 27H36z" fill="var(--c)"/><path d="M27 61h47v9H27z" fill="var(--d)"/>`,
bonsai:`<path d="M47 73q18-20 2-38l11-19M49 50L26 37m27-5l22-8" fill="none" stroke="#6c5840" stroke-width="7"/><path d="M13 34q-3-22 23-16 3-27 28-11 29-8 30 18-2 17-28 13-20 14-33 2-17 8-20-6" fill="#657c5a"/><path d="M21 69h62l-8 20H29z" fill="#6e7672"/><ellipse cx="52" cy="70" rx="31" ry="6" fill="#4e614d"/>`,
coin:`<circle cx="50" cy="50" r="35" fill="#b59b59"/><circle cx="50" cy="50" r="27" fill="none" stroke="#d8bc75" stroke-width="3"/><path d="M40 39h21v22H40z" fill="#6f6248"/><path d="M44 43h13v14H44z" fill="#a29470"/><path d="M48 21v8m-27 20h8m42 0h8M49 71v8" stroke="#85723f" stroke-width="4"/>`,
compass:`<circle cx="50" cy="53" r="36" fill="#ac945b"/><circle cx="50" cy="53" r="28" fill="#dbcfaa"/><path d="M50 29L39 66l11-7 11 7z" fill="#925a4d"/><path d="M50 77l11-37-11 7-11-7z" fill="#617f81"/><circle cx="50" cy="53" r="4" fill="#bda46d"/><circle cx="50" cy="11" r="8" fill="none" stroke="#ac945b" stroke-width="4"/>`,
sun:`<circle cx="50" cy="45" r="23" fill="#c59c58"/><path d="M50 8v9m27 1l-6 7m16 20h-10m1 27l-8-7m-20 18v-9M22 72l7-7M12 45h10m0-26l7 7" stroke="#c49d5e" stroke-width="4"/><path d="M36 87h30" stroke="#9c7851" stroke-width="4"/><path d="M50 68v19" stroke="#8e7650" stroke-width="3"/>`,
scarf:`<path d="M19 21l44-8 15 65-19 6-7-48-15 3 13 44-21 6z" fill="#8e6865"/><path d="M24 36l42-8m-36 25l12-3m18-3l11-3M35 69l12-3m17-2l10-3" stroke="#c4a290" stroke-width="5"/><path d="M30 87l-1 8m8-10v9m7-11l1 8m15-8l2 8m6-10l2 8m5-10l2 8" stroke="#8e6865" stroke-width="3"/>`,
suitcase:`<rect x="9" y="27" width="82" height="60" rx="8" fill="#8e6648"/><path d="M34 27V16h32v11" stroke="#72553e" stroke-width="7" fill="none"/><path d="M25 28v57m49-57v57" stroke="#c0a376" stroke-width="8"/><path d="M22 44h7v10h-7m49-10h7v10h-7" fill="#766548"/><path d="M44 52h15v14H44z" fill="#c8b796"/>`,
clock:`<circle cx="50" cy="48" r="34" fill="var(--d)"/><circle cx="50" cy="48" r="27" fill="#ddcda7"/><path d="M50 25v24l17 11" stroke="#746044" stroke-width="4" fill="none"/><path d="M26 82h48" stroke="var(--d)" stroke-width="7"/>`,
keys:`<circle cx="35" cy="29" r="14" fill="none" stroke="#b29a60" stroke-width="7"/><path d="M44 39l36 37m-13-7l9-10m-21-3l8-10" stroke="#b29a60" stroke-width="7"/>`,
brush:`<path d="M70 13L39 68" stroke="#836346" stroke-width="9"/><path d="M40 64q-25-6-21 21 17 2 25-16z" fill="#42423b"/><path d="M44 57l-8 13" stroke="#d4ba8a" stroke-width="10"/>`,
scissors:`<circle cx="26" cy="73" r="12" fill="none" stroke="var(--c)" stroke-width="6"/><circle cx="58" cy="79" r="12" fill="none" stroke="var(--c)" stroke-width="6"/><path d="M32 65l32-50M53 68L29 13" stroke="#b7b3a0" stroke-width="5"/><circle cx="44" cy="49" r="5" fill="#8c866f"/>`,
thread:`<path d="M33 18h36l7 62H25z" fill="var(--c)"/><path d="M29 27h43m-43 9h43m-44 9h46m-47 9h48m-50 9h51m-52 9h53" stroke="var(--d)" stroke-width="3"/><path d="M27 18h47m-54 64h60" stroke="#ad9570" stroke-width="8"/>`,
fruit:`<path d="M50 29q-26-18-35 10-10 40 34 47 41-6 35-41-6-32-34-16" fill="var(--c)"/><path d="M50 29l2-17m-1 12q17-17 29-7-7 16-29 7" stroke="#6d7950" stroke-width="4" fill="#7f8e5c"/>`,
candle:`<path d="M32 40h36v41H32z" fill="#d5c18b"/><path d="M26 83h49" stroke="var(--d)" stroke-width="7"/><path d="M50 42v-11" stroke="#594e3c" stroke-width="3"/><path d="M49 9q-21 25 0 25 16-2 0-25" fill="#c7924a"/>`,
umbrella:`<path d="M10 43q39-65 80 0l-20-4-20 8-20-8z" fill="var(--c)"/><path d="M50 18v63q0 17 15 7" fill="none" stroke="#a18458" stroke-width="4"/><path d="M50 18Q28 24 30 39m20-21q20 7 20 21" fill="none" stroke="var(--d)" stroke-width="2"/>`,
pillow:`<path d="M11 36q35-13 76-5l3 42q-35 16-76 6z" fill="var(--c)"/><path d="M17 42q34-9 64-5l3 31q-33 12-65 6z" fill="none" stroke="var(--d)" stroke-width="2"/><path d="M45 42l14 22m-16-3l18-14" stroke="#c7ad85" stroke-width="2"/>`,
shoe:`<path d="M16 53q8-11 22 0l15 9 22-29 14 8-4 36H24q-20-1-8-24" fill="var(--c)"/><path d="M14 77h72" stroke="#c9b991" stroke-width="7"/>`,
cloth:`<path d="M19 23l59-9 8 65-64 11z" fill="var(--c)"/><path d="M22 34l56-9M24 50l57-9M26 67l57-9M35 24l6 61m15-64l6 61" stroke="var(--d)" stroke-width="3"/>`,
tray:`<path d="M10 36l67-17 16 38-68 20z" fill="var(--d)"/><path d="M18 40l55-14 11 26-55 17z" fill="var(--c)"/>`,
incense:`<path d="M16 70h69l-10 14H27z" fill="var(--c)"/><path d="M35 69V27m16 42V17m15 52V32" stroke="#82734c" stroke-width="3"/><path d="M36 21q-12-10 0-18m17 10q8-9-1-15" stroke="#adac91" stroke-width="2" fill="none"/>`,
radio:`<rect x="13" y="27" width="74" height="55" rx="6" fill="var(--c)"/><path d="M22 38h30v30H22z" fill="#5b5e51"/><path d="M26 43h22m-22 6h22m-22 6h22m-22 6h22" stroke="#a6a48b" stroke-width="2"/><circle cx="69" cy="58" r="9" fill="#b9a376"/><path d="M70 27l9-20" stroke="#a49e88" stroke-width="3"/>`,
paper:`<path d="M20 12h51l12 15v62H20z" fill="#d8c9a5"/><path d="M71 12v16h12" fill="#af9e79"/><path d="M30 40h40m-40 9h40m-40 9h31m-31 9h35m-35 9h20" stroke="#a49170" stroke-width="2"/>`,
kite:`<path d="M50 10l32 32-32 39-32-39z" fill="var(--c)"/><path d="M50 10v71M18 42h64m-32 39q-17 11 0 15" stroke="#c8b080" stroke-width="3" fill="none"/>`,
doll:`<circle cx="50" cy="26" r="17" fill="#dfc49d"/><path d="M33 23q16-28 34 0v-6q-18-26-34 0z" fill="#454239"/><path d="M31 48q19-15 38 0l10 35H20z" fill="var(--c)"/><path d="M35 44l27 34M65 44L38 79" stroke="#c7ac82" stroke-width="6"/><circle cx="44" cy="27" r="2" fill="#584b3e"/><circle cx="56" cy="27" r="2" fill="#584b3e"/>`,
flower:`<path d="M49 69V33m0 22l-20-9m20 13l20-10" stroke="#6a7c50" stroke-width="3"/><path d="M47 24q-15-26-22-9-4 15 15 19-25 1-19 15 11 15 27-9-3 28 12 23 13-8-3-24 26 6 24-10-4-14-26 1 18-20 2-23-15-2-10 17" fill="var(--c)"/><circle cx="48" cy="31" r="8" fill="#b7a35c"/><path d="M34 69h31l-4 20H38z" fill="var(--d)"/>`,
cat:`<path d="M27 47L23 14l26 15 26-15-3 34q20 27-1 42H29q-21-17-2-43" fill="#d0b894"/><path d="M27 18l6 19 10-8m25-10l-6 18-9-8" fill="#b68b73"/><path d="M34 48l8 2m17 0l8-2" stroke="#434b43" stroke-width="3"/><path d="M45 59l7 5 7-5m-7 5v8" stroke="#95705e" stroke-width="2" fill="none"/><path d="M28 86q-24 4-20-23" stroke="#d0b894" stroke-width="9" fill="none"/><path d="M34 76l3 11m26-11l-2 11" stroke="#b79c7c" stroke-width="2"/>`
};
export const catSVG=`<svg viewBox="0 0 100 100" aria-hidden="true">${shapes.cat}</svg>`;
// Coordinates are authored against the actual 1536×1024 paintings, not generated by a shelf grid.
export const sceneArtwork = ['./assets/rooms/guest.jpg','./assets/rooms/kitchen.jpg','./assets/rooms/garden.jpg','./assets/rooms/attic.jpg'];
export const roomLooks = [
 {name:'Гостевая на закате',light:'Золотой час · татами и старое дерево',accent:'#aa6e42'},
 {name:'Кухня с верандой',light:'Утренний свет · медь и синяя керамика',accent:'#5f8792'},
 {name:'Комната у сада',light:'Летний день · зелень и светлый дуб',accent:'#628c69'},
 {name:'Кабинет под крышей',light:'Сумерки · тёплая лампа и старые письма',accent:'#8b667b'}
];
const polygon = (id,type,points,zone,sector,targetId=null) => {
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 return {id,type,targetId,points:points.map(([x,y])=>[x/1536,y/1024]),x:Math.min(...xs)/1536,y:Math.min(...ys)/1024,w:(Math.max(...xs)-Math.min(...xs))/1536,h:(Math.max(...ys)-Math.min(...ys))/1024,zone,sector};
};
const ellipse=(id,type,cx,cy,rx,ry,zone,sector,targetId=null)=>polygon(id,type,Array.from({length:24},(_,i)=>[cx+rx*Math.cos(i*Math.PI/12),cy+ry*Math.sin(i*Math.PI/12)]),zone,sector,targetId);
const rect=(id,type,x,y,w,h)=>polygon(id,type,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],'',null);
// Sectors are normalized broad areas. They never trace the target's silhouette.
const sectors=[
 {table:{x:.27,y:.57,w:.73,h:.43},left:{x:0,y:.56,w:.38,h:.44},alcove:{x:.72,y:.07,w:.28,h:.51}},
 {pantry:{x:.74,y:.03,w:.26,h:.59},veranda:{x:.56,y:.01,w:.18,h:.64},counter:{x:.19,y:.14,w:.38,h:.49},worktop:{x:.54,y:.63,w:.46,h:.37}},
 {desk:{x:0,y:.58,w:.43,h:.42},wall:{x:0,y:0,w:.41,h:.58},bench:{x:0,y:.30,w:.53,h:.41},pillar:{x:.84,y:.04,w:.16,h:.38}},
 {desk:{x:.67,y:.28,w:.33,h:.39},trunk:{x:.37,y:.43,w:.23,h:.31},chair:{x:.13,y:.27,w:.27,h:.53},floor:{x:.02,y:.66,w:.43,h:.34}}
];
const targets=[
 [
 polygon('R1-diary','diary',[[765,824],[903,748],[1018,774],[991,869],[914,916],[764,883]],'передний край чайного столика',sectors[0].table,'diary'),
 polygon('R1-book','book',[[46,739],[173,674],[248,664],[380,694],[460,760],[283,834],[160,835],[70,801]],'левая часть комнаты, ближе к полу',sectors[0].left,'book'),
 polygon('R1-portrait','portrait',[[1373,321],[1484,318],[1481,465],[1358,456]],'ниша в правой части комнаты',sectors[0].alcove,'portrait'),
 polygon('R1-rice','rice',[[1126,736],[1140,714],[1204,711],[1270,741],[1265,784],[1236,827],[1170,832],[1145,799]],'низкий чайный столик',sectors[0].table,'rice'),
 polygon('R1-tea','tea',[[946,650],[958,639],[1004,641],[1039,655],[1035,701],[1021,727],[979,737],[956,719]],'низкий чайный столик',sectors[0].table,'tea')
 ],
 [
 polygon('R2-moonfan','moonfan',[[1217,298],[1256,255],[1323,235],[1396,257],[1424,301],[1340,347],[1285,342]],'открытый буфет справа',sectors[1].pantry,'moonfan'),
 polygon('R2-lantern','lantern',[[1008,194],[1013,180],[1035,169],[1060,179],[1075,204],[1070,238],[1053,269],[1035,269],[1017,244]],'дверной проём на веранду',sectors[1].veranda,'lantern'),
 polygon('R2-pitcher','pitcher',[[460,350],[487,336],[526,348],[559,337],[579,342],[595,361],[593,391],[572,423],[561,466],[544,480],[481,480]],'рабочая поверхность под окном',sectors[1].counter,'pitcher'),
 polygon('R2-bonsai','bonsai',[[651,369],[673,319],[709,295],[742,277],[787,280],[823,302],[822,327],[782,343],[779,392],[801,393],[806,422],[731,425],[716,406],[737,385],[745,352],[699,371]],'дальний край поверхности под окном',sectors[1].counter,'bonsai'),
 ellipse('R2-coin','coin',1048,811,68,40,'рабочий стол на переднем плане',sectors[1].worktop,'coin')
 ],
 [
 polygon('R3-map','map',[[158,809],[393,749],[447,746],[527,854],[279,925],[178,881]],'письменный стол слева',sectors[2].desk,'map'),
 polygon('R3-mountain','mountain',[[133,29],[276,50],[272,321],[123,325]],'стена над скамьёй',sectors[2].wall,'mountain'),
 polygon('R3-river','river',[[61,404],[294,381],[342,571],[104,621]],'рядом со скамьёй слева',sectors[2].bench,'river'),
 ellipse('R3-sun','sun',1425,204,42,42,'стойка открытой двери справа',sectors[2].pillar,'sun'),
 polygon('R3-field','field',[[452,449],[601,425],[636,459],[482,487]],'скамья под окнами',sectors[2].bench,'field')
 ],
 [
 ellipse('R4-compass','compass',1225,450,59,40,'освещённая часть письменного стола',sectors[3].desk,'compass'),
 polygon('R4-envelope','envelope',[[1340,464],[1484,477],[1449,529],[1295,505]],'письменный стол справа',sectors[3].desk,'envelope'),
 polygon('R4-postcard','postcard',[[665,601],[792,608],[785,701],[655,695]],'старый сундук в глубине комнаты',sectors[3].trunk,'postcard'),
 polygon('R4-scarf','scarf',[[251,336],[290,322],[347,336],[370,406],[351,457],[405,513],[439,621],[464,735],[405,771],[350,748],[332,634],[307,553],[274,460],[235,410]],'деревянное кресло слева',sectors[3].chair,'scarf'),
 polygon('R4-suitcase','suitcase',[[85,777],[202,745],[239,725],[278,738],[314,752],[386,775],[402,870],[358,913],[134,947],[87,918]],'ковёр на переднем плане слева',sectors[3].floor,'suitcase')
 ]
];
// A few real non-target objects support keyboard exploration and neutral clicks.
// This is an interaction map; its length is not a claimed count of all painted belongings.
const decor=[
 [['radio',72,208,184,110],['wall-clock',242,12,100,193],['coat',436,147,99,287],['woven-basket',537,372,136,135],['slippers',416,485,114,50],['sora',907,461,144,76],['flower-vase',1199,100,154,351],['incense-burner',1265,361,88,102],['sewing-basket',1163,573,242,151],['brushes',617,536,84,184],['branch-vase',708,533,150,214]],
 [['stove',14,614,385,407],['copper-kettle',82,403,205,216],['hanging-pan',448,50,117,146],['strainer',623,146,62,81],['flowers',185,226,194,284],['vegetables',1166,391,369,116],['linen',1177,534,152,52],['bread-box',1327,531,125,94],['sora',484,715,166,156],['firewood',1,899,266,124],['mixing-bowl',1345,690,178,142],['jar-lemons',1270,112,64,104],['jar-berries',1342,116,72,102]],
 [['garden-chair',1196,375,338,555],['sora',1252,587,197,107],['watering-can',860,422,100,98],['hydrangea',1335,790,198,231],['desk-lamp',0,511,164,293],['brushes',194,601,79,148],['inkwell',153,736,61,49],['woven-basket',376,535,161,142],['flower-vase',565,291,76,122],['globe',743,182,45,43],['gallery-photo',359,69,55,87],['wooden-chest',564,503,109,112],['sewing-box',1050,802,244,181],['garden-pond',1084,351,269,153]],
 [['dormer-window',151,0,292,321],['sewing-machine',780,187,124,80],['linen-bundle',681,313,173,110],['knitting-basket',857,324,113,89],['paper-rolls',533,260,116,209],['writing-lamp',1225,175,185,257],['inkwell',1319,395,59,49],['brushes',1369,304,94,123],['sora',874,592,109,155],['archive-boxes',3,213,167,262],['violet-cushion',333,386,138,181],['books',1431,397,104,75]]
];
export const scenes=targets.map((ts,r)=>[...decor[r].map(([type,x,y,w,h],i)=>rect(`R${r+1}-decor-${i}`,type,x,y,w,h)),...ts]);
export function pointInObject(o,nx,ny){
 let inside=false;
 for(let i=0,j=o.points.length-1;i<o.points.length;j=i++){
  const [xi,yi]=o.points[i],[xj,yj]=o.points[j];
  if(((yi>ny)!==(yj>ny))&&(nx<(xj-xi)*(ny-yi)/(yj-yi)+xi))inside=!inside;
 }
 return inside;
}
export function objectAt(room,nx,ny){return [...scenes[room]].reverse().find(o=>pointInObject(o,nx,ny))||null;}
export function targetSector(room,id){const o=scenes[room].find(x=>x.targetId===id);if(!o)return null;return {x:o.sector.x*1200,y:o.sector.y*800,w:o.sector.w*1200,h:o.sector.h*800,zone:o.zone};}
export function renderScene(room,found=[],interactive=false,sector=null,debug=false){
 const regions=scenes[room].map((o,i)=>{
  const points=o.points.map(([x,y])=>`${(x*1200).toFixed(2)},${(y*800).toFixed(2)}`).join(' '),done=o.targetId&&found.includes(o.targetId);
  return `<g class="prop painted-object${done?' found':''}" data-object="${o.id}" ${interactive?`tabindex="0" role="button" aria-label="Рассмотреть предмет ${i+1}"`:''}><polygon class="hotspot-shape" points="${points}" fill="${debug?(o.targetId?'#53e4a6':'#f6c95d'):'#000'}" fill-opacity="${debug?'.24':'0'}" stroke="${debug?'#fff':'none'}" stroke-width="${debug?'2':'0'}"/>${done?`<g class="found-mark" transform="translate(${(o.x+o.w/2)*1200} ${(o.y+o.h/2)*800})" pointer-events="none"><circle r="15" fill="#263e30" fill-opacity=".87" stroke="#e7dbb8" stroke-width="1.5"/><path d="M-7 0l5 5 10-11" fill="none" stroke="#f3e7c9" stroke-width="2.5"/></g>`:''}${debug&&o.targetId?`<text x="${o.x*1200}" y="${o.y*800-5}" fill="#fff" font-size="16" font-family="Arial">${o.targetId}</text>`:''}</g>`;
 }).join('');
 const hint=sector?`<rect class="sector" x="${sector.x}" y="${sector.y}" width="${sector.w}" height="${sector.h}" rx="12" fill="#fae2ad" fill-opacity=".06" stroke="#fae2ad" stroke-opacity=".75" stroke-width="2" stroke-dasharray="12 12" pointer-events="none"/>`:'';
 return `<svg class="room-art" viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="${roomLooks[room].name}"><image class="room-painting" href="${sceneArtwork[room]}" width="1200" height="800" preserveAspectRatio="xMidYMid meet"/>${regions}${hint}</svg>`;
}

export function evidenceArt(name){
 let extra='';
 if(name.startsWith('dots')) {const n=Number(name.slice(4));for(let i=0;i<n;i++)extra+=`<ellipse cx="${22+(i%3)*28}" cy="${35+Math.floor(i/3)*28}" rx="11" ry="8" fill="#858777"/>`;}
 else if(name.startsWith('bundle'))extra=shapes.letter+`<path d="M35 20l12 65m22-65L57 83" stroke="#9c6860" stroke-width="5"/><circle cx="50" cy="52" r="9" fill="#b08565"/>`;
 else if(name.startsWith('clock')){const hr=Number(name.slice(5))||3;extra=`<circle cx="50" cy="50" r="36" fill="#e1d1ac" stroke="#817050" stroke-width="5"/><path d="M50 22v28l${Math.round(22*Math.sin(hr*Math.PI/6))} ${Math.round(-22*Math.cos(hr*Math.PI/6))}" fill="none" stroke="#765c43" stroke-width="4"/>`;}
 else if(['woman','man'].includes(name))extra=`<circle cx="50" cy="29" r="17" fill="#d4b68e"/><path d="M30 27q20-36 40 0v${name==='woman'?22:0}H30z" fill="#595246"/><path d="M22 88V64q27-30 56 0v24" fill="${name==='woman'?'#9c7065':'#73878a'}"/>`;
 else if(['right','left','drawer'].includes(name))extra=`<rect x="12" y="10" width="76" height="80" fill="#b69b6b" stroke="#7b6344" stroke-width="3"/><path d="M50 10v60M12 70h76" stroke="#7b6344" stroke-width="3"/><rect x="${name==='right'?53:16}" y="${name==='drawer'?74:14}" width="${name==='drawer'?68:31}" height="${name==='drawer'?12:52}" fill="#6e8068"/><circle cx="41" cy="42" r="3" fill="#d7c08a"/><circle cx="59" cy="42" r="3" fill="#d7c08a"/>`;
 else if(['inside','outside','onbox'].includes(name)){const x=name==='outside'?82:50,y=name==='onbox'?20:58;extra=`<path d="M17 37h55v47H17z" fill="#bfa37b" stroke="#7c684b" stroke-width="3"/><path d="M17 37l10-17h39l6 17" fill="#d5bf98" stroke="#7c684b" stroke-width="3"/><circle cx="${x}" cy="${y}" r="10" fill="#738979" stroke="#e1d4ae" stroke-width="3"/>`;}
 else if(['under','table'].includes(name))extra=`<path d="M12 42h76v12H12z" fill="#9c7b53"/><path d="M23 52v34m54-34v34" stroke="#806140" stroke-width="7"/><path d="M36 ${name==='under'?69:24}h29v13H36z" fill="#d1bd95" stroke="#8c7655" stroke-width="2"/>`;
 else if(name==='route')extra=`<path d="M12 44l17-17 17 17v29H12z" fill="#a08c68"/><path d="M25 74q8 20 24 4t27-10" fill="none" stroke="#73867b" stroke-width="5"/><path d="M65 24h24v44H65z" fill="#b5a278"/><path d="M71 30h12v17H71z" fill="#7e928a"/>`;
 else if(name==='window')extra=`<path d="M14 13h72v74H14z" fill="#b6c0a3" stroke="#857456" stroke-width="6"/><path d="M50 13v74M14 50h72" stroke="#857456" stroke-width="4"/>`;
 else if(name==='soil')extra=`<path d="M15 37q35-24 70 0l-7 40H22z" fill="#a58b5b"/><path d="M21 39l7 14 12-10 15 13 14-14 10 5" fill="none" stroke="#78664b" stroke-width="7"/>`;
 else if(name==='glass')extra=`<path d="M26 17h48l-8 66H34z" fill="#b0c1b6" fill-opacity=".7" stroke="#738d86" stroke-width="3"/><path d="M36 28l-1 35m8-40l-1 19" stroke="#e0e5d6" stroke-width="4"/>`;
 else if(name==='snow')extra=`<path d="M50 13v75M17 30l66 40M17 70l66-40m-41-10l8 9 9-9m-17 62l8-10 9 10" fill="none" stroke="#839c9a" stroke-width="4"/>`;
 else if(name==='calendar')extra=`<rect x="16" y="17" width="68" height="69" rx="3" fill="#dccca8" stroke="#8a7757" stroke-width="3"/><path d="M16 35h68M33 44v33m18-33v33m18-33v33M23 56h54m-54 15h54" stroke="#9b8967" stroke-width="2"/><path d="M34 10v17m32-17v17" stroke="#6e765c" stroke-width="5"/>`;
 else if(name==='stamp')extra=`<circle cx="50" cy="50" r="32" fill="none" stroke="#a26d61" stroke-width="6"/><path d="M25 37h50m-50 13h50m-43 13h36" stroke="#a26d61" stroke-width="4"/>`;
 else if(name==='pen')extra=shapes.brush;
 else if(name==='mouth')extra=`<path d="M15 39q35 40 70 0" fill="none" stroke="#986c5b" stroke-width="9" stroke-linecap="round"/>`;
 else if(name==='eyes')extra=`<ellipse cx="28" cy="45" rx="13" ry="17" fill="#74674e"/><ellipse cx="72" cy="45" rx="13" ry="17" fill="#74674e"/>`;
 else if(name==='ear')extra=`<path d="M36 71q-7-13 6-20 29-8 19-30-10-19-30 2m4 8q18-17 19 4" fill="none" stroke="#ab8b6a" stroke-width="7" stroke-linecap="round"/>`;
 else if(name==='smile')extra=`<circle cx="50" cy="47" r="33" fill="#d8c099"/><circle cx="38" cy="38" r="3" fill="#73634c"/><circle cx="62" cy="38" r="3" fill="#73634c"/><path d="M35 58q15 15 30 0" stroke="#936b57" stroke-width="3" fill="none"/>`;
 else if(name.startsWith('shelf')){const y=name==='shelfTop'?18:name==='shelfMiddle'?44:70;extra=`<path d="M12 11h76v79H12zM12 37h76M12 63h76" fill="#cbb38a" stroke="#80694a" stroke-width="4"/><rect x="31" y="${y}" width="38" height="13" fill="#75887a"/>`;}
 else if(name==='receipt')extra=shapes.paper;
 else if(name==='back')extra=shapes.paper+`<path d="M30 48l39-7m-39 17l30-7" stroke="#866e54" stroke-width="3"/>`;
 else extra=shapes[name]||shapes.paper;
 return `<svg viewBox="0 0 100 100" aria-hidden="true" style="--c:#839180;--d:#667158">${extra.replaceAll('var(--c)','#839180').replaceAll('var(--d)','#667158')}</svg>`;
}
