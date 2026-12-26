// The ski area pictures, copied from www.basicsnowreport.com. R is the list of ski areas
let R=[];
// Posters. ground, then three inks, then the color family, which keeps neighbors apart. White is kept for the snow, so no ground is pale
const PAL=[['#3f3dee','#111','#ff8262','#b5b8ff','blue'],['#ee4b27','#111','#ffd0bd','#f8d749','red'],['#14532f','#ffb3d9','#f8d749','#7cc698','green'],['#b79cff','#ff5b35','#23211f','#f8d749','purple'],['#0b7a75','#f8d749','#ff8c6b','#bdeee2','teal'],['#ff8fc0','#d3271c','#3f3dee','#ffd9e8','pink'],
 ['#161616','#f8d749','#ff8c5d','#6d6bff','black'],['#f2a20c','#3b1f8f','#d3271c','#ffe9a8','yellow'],['#7396ea','#14532f','#f8d749','#d6e2ff','blue'],['#6e1237','#ff9a6b','#ffc7dc','#ef5aae','wine'],['#5fae2e','#0f3d22','#e03a1c','#fff3a0','green'],['#5b1e8c','#ff8fc0','#f8d749','#b79cff','purple'],
 ['#1fb5c9','#14206b','#f8d749','#ff5b35','teal'],['#d3271c','#ffd0bd','#161616','#f8d749','red'],['#14206b','#ff8262','#f8d749','#8fe0e8','blue'],['#e0348f','#f8d749','#2a0f52','#ffc4e1','pink'],['#8fc4ae','#ef5aae','#3d4a12','#3f3dee','green'],['#ff7a6b','#6e1237','#14206b','#ffd9c9','red']];
const A='var(--c1)',B='var(--c2)',C='var(--c3)',G='var(--b0)';
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,shp=(p,f)=>`<path d="${p}" fill="${f}"/>`,ln=(p,f,w)=>`<path d="${p}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,box=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const pine=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})">${shp('M0-150l52 70h-28l44 60h-56v24h-24v-24h-56l44-60h-28z',f)}</g>`;
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
// Pictures are drawn in a space 600 by 400, but the ground runs on past its edges, so a wide or a nearly square card can show more of it
const g=(t,s)=>`<g transform="${t}">${s}</g>`,el=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`,mir=s=>s+g('translate(600 0) scale(-1 1)',s);
const starP=(x,y,r,f,n=5,k=.42)=>shp('M'+many(n*2,i=>{const q=i%2?r*k:r,t=Math.PI*(i/n-.5);return`${i?'L':''}${(x+q*Math.cos(t)).toFixed(1)} ${(y+q*Math.sin(t)).toFixed(1)}`})+'z',f);
const HILL=f=>shp('M-300 340Q-150 380 0 330q150-50 300-20t300-30Q750 220 900 250V700H-300z',f);
const EVERYDAY=[
 // mitten
 ()=>g('rotate(-14 300 200)',shp('M214 300V150a78 78 0 0 1 156 0v52q34-44 62-22t2 58l-64 74v0z',A)+box(200,290,186,62,B,20)+ln('M250 150l42 34 42-34M250 200l42 34 42-34',C,14)),
 // hat with a pompom
 ()=>dot(300,84,46,C)+shp('M142 284a158 164 0 0 1 316 0z',A)+ln('M196 214l34 34 35-34 35 34 35-34 35 34 34-34',B,16)+box(118,268,364,74,B,37),
 // hot chocolate
 ()=>box(-300,322,1200,380,A)+ln('M392 190h30a46 46 0 0 1 0 92h-30',B,24)+shp('M180 150h224v132a56 56 0 0 1-56 56H236a56 56 0 0 1-56-56z',B)+el(292,152,112,24,C)+ln('M236 104q-22-24 0-44t0-42M292 104q-22-24 0-44t0-42M348 104q-22-24 0-44t0-42',C,13)+shp('M292 292l-42-42q-14-26 12-34 20-4 30 18 10-22 30-18 26 8 12 34z',A),
 // snowman
 ()=>HILL(C)+dot(300,292,92,'#fff')+dot(300,156,62,'#fff')+box(246,84,108,16,A,8)+box(262,26,76,66,A,6)+dot(280,146,8,A)+dot(322,146,8,A)+shp('M300 156l66 14-66 10z',B)+ln('M250 206q50 26 100 0M334 214l16 56',B,20)+dot(300,270,8,A)+dot(300,304,8,A)+ln('M214 270l-74-54M386 270l74-54M160 230l-2-34M440 230l2-34',A,11),
 // two snowboards
 ()=>g('rotate(28 300 200)',box(196,-20,84,440,A,42)+box(196,96,84,34,C)+box(196,270,84,34,C))+g('rotate(28 300 200)',box(322,-20,84,440,B,42)+dot(364,200,30,A)+box(338,96,52,20,A,10)+box(338,284,52,20,A,10)),
 // night skiing
 ()=>dot(430,116,72,B)+dot(462,96,62,G)+[[90,70,18],[196,130,12],[270,54,14],[540,210,12],[60,190,11]].map(([x,y,r])=>starP(x,y,r,B,4,.35)).join('')+shp('M-157 590L190 170l120 130 90-80L811 590z',A)+ln('M190 206l-34 60 52 44-60 60',C,10)+[[156,266],[208,310],[148,370]].map(([x,y])=>dot(x,y,13,B)).join(''),
 // trail signs
 ()=>g('translate(36 24) scale(.88)',dot(122,200,76,A)+box(224,124,152,152,B,10)+g('rotate(45 478 200)',box(420,142,116,116,C,8))),
 // boot
 ()=>box(120,330,360,26,B,13)+shp('M206 44h132l14 150 96 44q36 18 34 60v24H176l8-130z',A)+ln('M196 110h146M192 166h156M232 236l126 0M224 286h236',C,16)+dot(196,110,13,B)+dot(192,166,13,B)+dot(228,236,13,B),
 // sled
 ()=>HILL(C)+g('rotate(-9 300 240)',box(130,176,310,22,B,11)+box(130,208,310,22,B,11)+ln('M196 230v50M374 230v50',A,13)+ln('M110 284h350q58 0 58-50t-44-40',A,15)+ln('M440 188q60-60 120-50',B,8)),
 // snowcat at work
 ()=>shp('M-300 345L900 165V700H-300z',C)+g('rotate(-8 300 250)',box(168,206,280,66,B,12)+shp('M210 206v-86h118l44 86z',A)+shp('M228 136h40v54h-40zM282 136h38l26 54h-64z',G)+box(150,266,316,58,A,29)+many(5,i=>dot(184+i*62,295,15,C))+shp('M466 206l52-18v128l-52-24z',B)),
 // goggles on a face of a mountain: a skier going down
 ()=>shp('M-300-100L900 540V700H-300z',C)+g('rotate(28 300 200)',box(160,208,300,13,A,6)+ln('M300 200l34-44-50-40 40-50',B,30)+ln('M318 84l50 34 40-14',B,20)+dot(346,38,27,A)+ln('M408 104l-70 104',A,7)),
 // helmet
 ()=>shp('M110 262q-10-190 190-200 200 10 196 170 0 36-34 40H270q-20 70-70 74-80-10-90-84z',A)+shp('M280 176h230q14 90-46 96H290q-30-50-10-96z',C)+shp('M310 196h70l-40 56h-34q-10-30 4-56z',G)+box(100,196,190,24,B)+many(3,i=>box(210+i*56,92,34,16,B,8))+ln('M196 340q40 40 90 20',B,14),
 // lift ticket
 ()=>g('rotate(-9 300 200)',ln('M300 96V20q0-44 44-34',C,12)+shp('M190 70h220l30 34v250q0 16-16 16H176q-16 0-16-16V104z',B)+dot(300,104,15,G)+shp('M182 262l72-104 40 54 30-38 94 88z',A)+many(16,i=>box(184+i*15,288,i%3?5:9,52,A))),
 // poles
 ()=>g('translate(42 34) scale(.86)',g('rotate(20 300 200)',box(214,60,14,330,A,7)+box(205,16,32,92,B,14)+`<circle cx="221" cy="340" r="32" fill="none" stroke="${C}" stroke-width="13"/>`+ln('M221 40q-58 20-14 86',C,10))+g('rotate(-20 300 200)',box(372,60,14,330,A,7)+box(363,16,32,92,B,14)+`<circle cx="379" cy="340" r="32" fill="none" stroke="${C}" stroke-width="13"/>`+ln('M379 40q58 20 14 86',C,10))),
 // shovel in a snowbank
 ()=>g('rotate(12 300 200)',box(288,60,24,190,A,8)+`<path d="M256 62h88l-20-44h-48z" fill="none" stroke="${B}" stroke-width="20" stroke-linejoin="round"/>`+shp('M226 214h148v110q0 60-74 90-74-30-74-90z',B)+ln('M270 246v70M330 246v70',A,12))+shp('M-300 350Q-60 400 90 340q90-50 190-10 110 44 200-6 150-50 420 20V700H-300z',C),
 // snow globe
 ()=>dot(300,176,148,C)+`<path d="M168 244q132-54 264 0a148 148 0 0 1-264 0z" fill="#fff"/>`+pine(300,268,1.05,A)+pine(226,272,.6,A)+pine(372,272,.6,A)+[[230,110],[350,84],[392,156],[290,66],[196,170],[262,150],[338,134]].map(([x,y])=>dot(x,y,8,'#fff')).join('')+shp('M196 296h208l30 74H166z',B)+box(150,362,300,24,A,12),
 ()=>ln('M-300 42L900 158',A,12)+shp('M288 98h24v72h-24z',A)+box(160,164,280,190,B,38)+box(186,196,106,76,G,12)+box(308,196,106,76,G,12)+box(160,296,280,18,A)+shp('M-80 470L80 330 260 470zM351 470L520 320 707 470z',C),
 ()=>ln('M-300 17L900 114',A,10)+many(2,i=>{const x=130+i*290,y=52+i*24;return ln(`M${x} ${y}v120`,A,12)+box(x-74,y+118,148,20,B,10)+box(x-74,y+172,148,24,B,10)+ln(`M${x-62} ${y+130}v60M${x+62} ${y+130}v60`,B,12)+ln(`M${x-40} ${y+190}v50M${x+40} ${y+190}v50`,C,12)})+shp('M-300 480Q-100 460 0 400q150-90 300-30t300-40Q700 263 900 290V700H-300z',C),
 ()=>`<g transform="rotate(24 300 200)">${box(272,-10,34,420,A,17)}${box(262,190,54,60,C,8)}</g><g transform="rotate(-24 300 200)">${box(294,-10,34,420,B,17)}${box(284,190,54,60,C,8)}</g>`,
 ()=>shp('M-300 570L900-110V700H-300z',C)+many(2,i=>ln(`M${470+i*34} ${150+i*6}c-150-10-170 60-70 84s60 92-80 84-160 40-120 100l60 160`,A,12))+dot(110,96,56,B)+pine(70,392,.9,B),
 ()=>box(-310,176,386,54,C)+box(524,176,386,54,C)+box(70,120,460,170,A,80)+box(94,144,412,122,B,60)+shp('M120 250L210 160h70l-100 100zM310 250l90-92h36l-96 100z',C)+shp('M258 290q42-60 84 0z',G),
 ()=>shp('M-300 430Q300 260 900 430V700H-300z',C)+box(388,92,34,120,A)+box(170,220,260,140,A)+shp('M300 70l190 160H110z',B)+box(276,270,48,90,G)+box(200,256,46,46,C)+box(354,256,46,46,C)+pine(70,372,1.2,A)+pine(536,372,1.2,A)];
// what the name says. [what it is, words in the name, drawing, the color it looks best in, if any]
const eye=(x,y,r=11,f=G)=>dot(x,y,r,f);
const NAMED=[
 ['Bear',/\bbear(town|)\b|bruin/i,()=>mir(dot(188,108,58,A)+dot(188,108,28,B))+el(300,216,150,142,A)+el(300,272,72,56,B)+el(300,246,30,20,G)+ln('M300 262v28M300 290q-22 20-40 4M300 290q22 20 40 4',G,9)+mir(eye(240,184,14))],
 ['Beaver',/beaver/i,()=>mir(dot(206,96,40,A))+el(300,196,138,132,A)+el(300,232,86,60,B)+box(268,262,31,64,'#fff',6)+box(301,262,31,64,'#fff',6)+el(300,206,34,22,G)+mir(eye(238,154,14))+ln('M206 236l-70-14M206 256l-70 8M394 236l70-14M394 256l70 8',C,8)],
 ['Moose',/moose/i,()=>g('translate(300 208) scale(.86) translate(-300 -196)',mir(shp('M262 118q-60 0-92-22-90 10-130-66 30 20 44 8-14-22-4-34 22 40 48 30-4-26 10-34 10 44 36 48 4-18 18-20 4 40 70 52z',B)+shp('M240 130l-66 8q12 36 62 26z',A))+shp('M240 110h120l-6 110q34 60 12 110-18 40-66 40t-66-40q-22-50 12-110z',A)+el(276,326,9,13,G)+el(324,326,9,13,G)+mir(eye(264,166,11)))],
 ['Deer',/deer|\bbuck\b|whitetail|blacktail|\belk\b|antelope|\bstag/i,()=>mir(ln('M262 136Q180 120 170 20M212 104Q150 100 118 46M190 76l30-46',B,17)+shp('M236 160q-70-24-110 6 34 46 104 34z',A))+shp('M232 150q68-50 136 0l-20 130q-12 72-48 72t-48-72z',A)+el(300,328,26,20,G)+mir(eye(262,196,12))+dot(300,180,9,C)],
 ['Buffalo',/buffalo|bison/i,()=>mir(shp('M196 150Q90 150 104 44q26 50 108 52z',B)+shp('M190 164q-60 0-80 40 50 20 92-6z',A))+shp('M180 120q120-90 240 0 26 90-20 150l-40 92q-60 40-120 0l-40-92q-46-60-20-150z',A)+shp('M212 104q88-60 176 0-20 50-88 46t-88-46z',C)+el(300,322,56,34,B)+el(278,322,9,12,G)+el(322,322,9,12,G)+mir(eye(238,206,12))],
 ['Wolf',/\bwolf|\bloup\b/i,()=>mir(shp('M300 90l-60 10-66-80-18 170z',A))+shp('M156 180L300 90l144 90-34 90-110 110-110-110z',A)+shp('M156 190l100 40 44 150-110-110zM444 190l-100 40-44 150 110-110z',B)+shp('M268 330h64l-32 42z',G)+mir(shp('M214 200l50 22-34 10z',G))],
 ['Fox',/\bfox\b/i,()=>mir(shp('M300 110l-70 0-70-86-8 170z',B)+shp('M194 110l-18-44-4 70z',A))+shp('M150 190L230 108h140l80 82-150 180z',B)+mir(shp('M150 190q90 10 150 180-100-90-150-180z',C))+dot(300,352,24,A)+mir(eye(236,196,13,A))],
 ['Cat',/wildcat|catamount|cougar|\blynx/i,()=>mir(shp('M280 90l-60-4-44-66-20 150z',A)+shp('M200 90l-14-30-8 60z',B))+el(300,206,150,136,A)+mir(el(238,184,32,22,B)+el(238,184,8,20,G))+shp('M276 238h48l-24 28z',B)+ln('M300 264v16M300 280q-24 24-46 6M300 280q24 24 46 6',B,9)+ln('M206 250l-96-18M206 270l-96 10M394 250l96-18M394 270l96 10',C,8)+ln('M300 80v44M268 84v30M332 84v30',B,12)],
 ['Eagle',/eagle|snowbird/i,()=>dot(300,150,96,B)+mir(shp('M300 170Q200 70 20 80q20 30 60 36-30 6-44 0 20 40 70 42-24 8-40 4 40 54 130 44 60 0 104 30z',A))+shp('M268 180q32-90 64 0l-6 110 34 70h-120l34-70z',A)+el(300,140,30,34,C)+shp('M288 150h24l-12 34z',B)],
 ['Loon',/\bloon\b/i,()=>box(-300,280,1200,420,C)+shp('M130 288q-10-70 90-84 90-8 130-60 0-80 66-84 46 0 52 40l70 14-70 16q-4 30-22 54 16 90-66 110z',A)+dot(424,96,10,B)+ln('M372 176q36 16 68 4',B,13)+[[200,244],[240,232],[284,238],[224,266],[268,264],[316,256]].map(([x,y])=>dot(x,y,8,B)).join('')+ln('M60 330h150M290 340h240M110 372h260',A,9),1],
 ['Whale',/whale/i,()=>box(-300,290,1200,410,C)+shp('M60 300q0-150 180-150 150 0 200 70 40 10 56-40-50-6-56-52 50-6 72 26 26-34 76-26-6 50-54 56-6 90-60 116z',A)+dot(150,232,11,B)+ln('M250 130q0-60-44-70M250 130q0-60 44-70',B,14)+ln('M30 336h200M300 350h250',A,9)],
 ['Camel',/camelback/i,()=>dot(110,84,48,B)+shp('M-300 380Q300 270 900 380V700H-300z',C)+shp('M130 376V240q0-50 36-70 14-80 52-80t58 74q14 10 28 0 20-74 58-74t54 90q30 6 36-40V90q0-40 44-40 64 0 76 36l-6 20h-56v90q-4 80-80 96v84h-32v-90H196v90h-32v-90l-8 90z',A)+shp('M452 54l-8-26 26 20z',A)+dot(494,74,6,G)],
 ['Snake',/snake/i,()=>ln('M40 330q60-130 140-40t130-30q40-90-60-110t-20-90q60-34 150 10',A,50)+ln('M40 330q60-130 140-40t130-30q40-90-60-110t-20-90q60-34 150 10',C,10)+el(410,82,58,38,A)+dot(424,70,9,G)+ln('M464 88h50m0 0l26-16m-26 16l26 16',B,9)],
 ['Saddle',/saddleback|steeplechase/i,()=>shp('M130 120q30-14 56 20 50 60 130 40 60-16 74-90-4-40 34-40t30 44q-10 50 10 84 20 40-10 60H170q-50-60-40-118z',A)+shp('M220 226h170l20 84q-100 60-210 0z',B)+ln('M306 240v60',C,16)+`<path d="M262 372q0-74 44-74t44 74z" fill="none" stroke="${C}" stroke-width="16" stroke-linejoin="round"/>`],
 ['Bowl',/bowl\b/i,()=>shp('M150 200q20-110 90-90 50-70 110-6 80-30 100 96z',C)+shp('M90 200h420q0 150-140 166H230Q90 350 90 200z',A)+box(216,356,168,26,A,10)+ln('M130 244h340',B,18)],
 ['Sugar',/sugar(loaf|bush| mountain)/i,()=>shp('M300 40q60 0 80 120l50 200H170l50-200q20-120 80-120z',C)+shp('M220 160q-10-60 24-96 56-44 112 0 34 36 24 96-26 30-46 4-22 34-48 4-30 30-66-8z','#fff')+box(130,344,340,30,A,15)+dot(120,300,12,B)+dot(480,290,16,B)+dot(500,330,10,B)],
 ['Crown',/\bking\b|royal|monarch|crown|\bqueen/i,()=>shp('M120 310L90 110l110 90L300 60l100 140 110-90-30 200z',B)+box(120,300,360,50,A,10)+dot(90,100,22,A)+dot(300,52,24,A)+dot(510,100,22,A)+many(3,i=>dot(200+i*100,325,13,C))],
 ['Gem',/crystal|crystella|diamond|sapphire|\bgem\b/i,()=>shp('M170 80h260l90 100-220 190L80 180z',A)+shp('M170 80l50 100H80zM430 80l-50 100h140z',B)+shp('M220 180h160l-80 190z',C)+shp('M170 80h130l-80 100zM300 80h130l-50 100z',B)+shp('M300 80l80 100H220z',C)],
 ['Sun',/\bsun(light|rise|burst| valley|dance|day|down)/i,()=>many(12,i=>`<path d="M270 100L300 0l30 100z" fill="${i%2?C:B}" transform="rotate(${i*30} 300 210)"/>`)+dot(300,210,112,B)+shp('M-300 360Q300 190 900 360V700H-300z',A)],
 ['Star',/\bstar\b|northstar|snowstar/i,()=>starP(300,206,196,B,4,.2)+g('rotate(45 300 206)',starP(300,206,110,C,4,.25))+dot(300,206,24,A)],
 ['Fire',/\bfire\b/i,()=>shp('M300 20q20 90 80 130 80 60 70 140-14 100-150 100T150 290q-4-60 44-110 6 40 34 50-6-120 72-210z',A)+shp('M300 170q14 50 46 76 40 36 34 76-10 62-80 62t-80-62q0-40 34-70 4 24 18 30-2-60 28-112z',B)+shp('M300 290q40 40 34 66-6 26-34 26t-34-26q-4-30 34-66z',C)],
 ['Bolt',/thunder|lightning|dynamite/i,()=>dot(210,130,76,A)+dot(310,104,92,A)+dot(410,140,66,A)+box(150,130,310,76,A,38)+shp('M320 180H226l-40 120h70l-30 96 140-144h-70z',B)],
 ['Steamboat',/steamboat/i,()=>box(-300,300,1200,400,C)+shp('M70 220h390l-30 100H110z',A)+box(120,160,300,64,B)+many(5,i=>box(140+i*56,176,34,30,G,4))+box(190,60,34,104,A)+box(300,60,34,104,A)+dot(230,40,20,C)+dot(262,26,26,C)+dot(342,40,20,C)+dot(376,24,28,C)+dot(480,260,72,B)+many(4,i=>g(`rotate(${i*45} 480 260)`,box(472,192,16,136,A)))],
 ['Key',/keystone|\bkeyes/i,()=>g('rotate(-18 300 200)',`<circle cx="160" cy="200" r="76" fill="none" stroke="${A}" stroke-width="42"/>`+box(240,180,280,42,A,8)+box(420,200,36,84,A,6)+box(480,200,36,64,A,6))],
 ['Cannon',/cannon/i,()=>HILL(C)+g('rotate(-22 260 220)',shp('M150 168l330-14v112l-330-14q-44-42 0-84z',A)+box(456,142,34,136,A,10)+dot(118,210,20,A))+dot(236,290,72,B)+dot(236,290,20,A)+many(3,i=>g(`rotate(${i*60} 236 290)`,box(231,226,10,128,A)))+dot(548,66,24,A)],
 ['Magic',/magic|mystic/i,()=>g('rotate(-10 300 220)',shp('M196 310L320 40l84 270z',A)+el(300,314,190,38,A)+shp('M204 292l11-24q90 26 176 0l8 24q-100 30-195 0z',B))+starP(300,190,22,B)+starP(330,120,14,C)+starP(110,120,30,C)+starP(500,90,38,B)+starP(520,230,18,C)],
 ['Devil',/devil|purgatory/i,()=>mir(shp('M220 130Q130 110 140 10q30 60 112 66z',B))+shp('M176 160q30-90 124-90t124 90q10 130-124 220-134-90-124-220z',A)+mir(shp('M206 180l66 26q-20 26-46 16-20-12-20-42z',B))+ln('M240 270q60 44 120 0',B,13)+shp('M280 330h40l-20 60z',B)],
 ['Cup',/coffee|kettle/i,EVERYDAY[2]],
 ['Kiss',/kissing/i,()=>shp('M70 190q110-110 170-120 40-4 60 30 20-34 60-30 60 10 170 120-60 150-230 150T70 190z',A)+shp('M70 190q130-30 170-24 40 6 60 6t60-6q40-6 170 24-120 24-230 24T70 190z',G)+ln('M200 270q90 34 200 0',C,14)],
 ['Rose',/\brose\b/i,()=>ln('M300 220v400M300 340q-60-10-80-50M300 370q60-10 80-60',C,16)+many(6,i=>`<circle cx="300" cy="86" r="58" fill="${A}" transform="rotate(${i*60} 300 150)"/>`)+dot(300,150,62,B)+dot(300,150,28,A)],
 ['Cherry',/cherry|plum/i,()=>ln('M210 270Q240 120 380 50Q400 150 400 250',B,14)+shp('M380 50q90-50 160 20-90 50-160-20z',C)+dot(200,292,78,A)+dot(396,280,78,A)+dot(172,262,14,C)+dot(368,250,14,C)],
 ['Nut',/chestnut|butternut|hickory|\bnutt?\b/i,()=>shp('M170 170h260q10 130-130 210-140-80-130-210z',B)+shp('M146 176q0-110 154-110t154 110q-20 26-50 4-30 28-56 0-28 28-50 0-28 28-56 0-26 28-46 0-30 22-50-4z',A)+box(286,20,28,56,A,12)],
 ['Leaf',/maple|\boak|aspen|beech|birch|\belm\b|brush/i,()=>g('rotate(18 300 200)',ln('M300 250v140',B,16)+shp('M300 20l36 66 44-22-10 80 66-26-14 48 58 22-88 62 10 36-102-16-102 16 10-36-88-62 58-22-14-48 66 26-10-80 44 22z',A)+ln('M300 290V120M300 230l70-50M300 230l-70-50',B,9))],
 ['Milkshake',/buttermilk|\bcream/i,()=>shp('M170 110h260l-30 260H200z',C)+shp('M178 180h244l-22 190H200z','#fff')+box(156,86,288,34,A,14)+ln('M340 86l50-80',B,16)],
 ['Holiday',/holiday|christmas|\bholly\b/i,()=>starP(300,48,40,B)+pine(300,372,2,A)+[[284,150],[330,200],[262,222],[300,262],[356,290],[238,300],[300,320]].map(([x,y],i)=>dot(x,y,14,i%2?B:C)).join('')],
 ['Paul Bunyan',/bunyan|sawmill/i,()=>g('rotate(28 300 200)',box(286,40,28,360,B,12)+shp('M314 60q90-20 130 20v90q-60 20-130-10z',A)+shp('M286 60h-40v100h40z',A)+shp('M444 80v90l20-4V84z',C))],
 ['Wave',/\briver\b|\blakes?\b|\bsprings?\b/i,()=>many(9,i=>ln(`M-370 ${-74+i*72}q55-54 110 0${'t110 0'.repeat(11)}`,[B,C,A][i%3],30))],
 ['Cloud',/\bsky|cloud/i,()=>dot(440,110,74,B)+dot(190,240,80,A)+dot(300,190,108,A)+dot(410,240,76,A)+box(112,234,374,86,A,43)+box(60,344,220,26,C,13)+box(330,344,150,26,C,13)],
 ['Pine',/\bpine|timber|woods?\b|forest|spruce|cedar|tamarack/i,()=>shp('M-300 370Q300 250 900 370V700H-300z',C)+pine(300,372,2.1,A)+pine(130,366,1.3,B)+pine(470,366,1.3,B)],
 ['Flake',/snow|blizzard|frost|winter|\bpowder\b/i,h=>h%3===1?EVERYDAY[3]():h%3===2?EVERYDAY[15]():many(6,i=>g(`rotate(${i*60} 300 200)`,ln('M300 200V30M300 96l-44-36M300 96l44-36M300 146l-30-24M300 146l30-24',A,20)+dot(300,30,17,B)))+shp('M300 158l36 21v42l-36 21-36-21v-42z',C)]];
const named=l=>NAMED.find(n=>n[1].test(l.name));
let LOOK=null;
const look=l=>{if(!LOOK){LOOK={};let n=0;[...R].sort((a,b)=>a.region.localeCompare(b.region)||a.state.localeCompare(b.state)||a.rank-b.rank).forEach((x,i)=>LOOK[x.id]={art:named(x)?-1:n++%EVERYDAY.length,pal:named(x)?.[3]??i%PAL.length})}return LOOK[l.id]};
const picture=l=>{const n=named(l);return n?n[2](hash(l.id)):EVERYDAY[look(l).art]()};
// how much of the drawing each shape of card shows: [left, top, width, height] for a third, a half, two thirds, and the third beside two thirds
const VIEW={t:[0,0,600,400],h:[-56,0,712,400],w:[-174,0,948,400],s:[15,-45,570,490]};
const poster=(l,k='t')=>{const p=look(l).pal,v=(n,c)=>PAL[c].slice(0,4).map((x,i)=>`--${n}${i}:${x}`).join(';');return`<span class="poster" style="${v('x',p)};${v('y',(p+4)%PAL.length)}"><svg viewBox="${VIEW[k].join(' ')}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${picture(l)}</svg></span>`};
