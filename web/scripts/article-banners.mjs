import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { AI_RESEARCH_ARTICLES, AI_ARTICLE_CATEGORIES } from "../src/lib/academy/ai-articles-data.ts";

const palettes = [
  ["#093a41","#18a689","#ffc453"], ["#102d59","#339ad2","#ff805a"],
  ["#28215a","#8070dc","#ffb643"], ["#482442","#d96a57","#ffc969"],
  ["#083254","#18afa9","#f9c652"], ["#421f48","#ca5384","#ffad59"]
];
const paper = "#fff6df";
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join("");
const group = (transform,body) => `<g transform="${transform}">${body}</g>`;
const circle = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const rect = (x,y,w,h,fill,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
const path = (d,fill="none",stroke="none",w=1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;

function illustration({category,id,slug}) {
  const index = AI_ARTICLE_CATEGORIES.findIndex(c=>c.id===category);
  const [ink,tone,sun] = palettes[index % palettes.length];
  const seed = [...slug].reduce((s,c)=>(s*31+c.charCodeAt(0))>>>0,0);
  const line = (d,color=ink,w=4)=>path(d,"none",color,w);
  const sheet = (x,y,a=0)=> group(`translate(${x} ${y}) rotate(${a})`,
    rect(-64,-85,140,188,ink,4)+rect(-70,-92,140,188,paper,4)+
    rect(-50,-68,63,12,tone)+repeat(9,i=>rect(-50,-40+i*13,i%3===2?64:100,4,ink)));
  const check = line("M-22 0l15 16 32-35",ink,10);
  const badge = circle(0,0,48,ink)+circle(0,0,41,sun)+check;
  const lens = group("translate(333 138) rotate(-6)",
    line("M46 46L119 119",ink,27)+line("M61 61L113 113",sun,15)+
    circle(0,0,79,ink)+circle(0,0,70,sun)+circle(0,0,64,paper)+line("M-49 0A49 49 0 0 1 0-49",tone,5));
  const chat = (x,y,c,flip)=>group(`translate(${x} ${y}) scale(${flip} 1)`,
    path("M-82-52H82V44H-27L-65 75V44H-82Z",c,ink,5)+
    repeat(3,i=>rect(-59,i*19-29,i===2?76:118,6,ink)));
  const wave = (x,y,n,c)=>group(`translate(${x} ${y})`,repeat(n,i=>{
    const h=6+Math.abs(Math.sin(i*0.38)*Math.cos(i*0.16))*62;
    return rect(i*9,-h,5,h*2,c,2);
  }));
  const person = (x,y,c)=>group(`translate(${x} ${y})`,
    circle(0,-21,19,c)+path("M-33 28A33 28 0 0 1 33 28Z",c));
  const terminal = rect(174,75,266,176,ink,13)+rect(167,67,266,176,paper,12)+
    rect(178,101,244,131,ink,5)+repeat(3,i=>circle(187+15*i,84,4,[sun,tone,ink][i]));
  const scenes = {
    "ai-art-01":()=>sheet(243,163,-16)+sheet(349,161,14)+sheet(300,154)+group("translate(360 207)",badge),
    "ai-art-02":()=>sheet(255,151,-12)+path("M350 64Q388 95 438 98Q440 216 350 256Q260 216 262 98Q312 95 350 64",sun,ink,7)+
      line("M326 160V139a24 24 0 0 1 48 0v21",ink,11)+rect(311,150,78,54,ink,7)+circle(350,174,8,paper)+rect(347,177,6,14,paper),
    "ai-art-03":()=>sheet(264,154,-8)+lens+group("translate(333 138) scale(1.55)",check),
    "ai-art-04":()=>repeat(3,i=>group(`translate(196 ${79+76*i})`,
      rect(-51,-29,102,58,paper,4)+rect(-40,-17,32,7,tone)+repeat(2,j=>rect(-40,j*10,80,4,ink))+
      line(`M51 0Q110 0 133 ${(1-i)*76}H185`,sun,4)))+sheet(392,155,5)+group("translate(431 213) scale(.75)",badge),
    "ai-art-05":()=>repeat(9,i=>group(`translate(${144+i*39} ${135+Math.sin(i*Math.PI/8)*40}) rotate(${i*5-20})`,
      rect(-33,-65,76,130,i===4?sun:paper,3)+rect(-31,-65,7,130,ink)+repeat(6,j=>rect(-15,j*16-46,45,4,ink))))+
      path("M284 64H316L300 88Z",sun),
    "ai-art-06":()=>terminal+line("M205 138l29 24-29 24M253 188h47",sun,9)+
      repeat(3,i=>rect(317,138+i*20,77-i*12,6,paper))+group("translate(415 224) scale(.76)",badge),
    "ai-art-07":()=>sheet(258,155,-5)+repeat(3,i=>group(`translate(0 ${i*43})`,
      rect(213,113,93,10,[sun,tone,sun][i])+line("M307 118h35l20-17h26",ink,3)+rect(355,89,85,25,[sun,paper,sun][i],4)+rect(366,99,58,5,ink))),
    "ai-art-08":()=>chat(242,117,paper,1)+chat(361,188,sun,-1)+rect(282,140,158,87,sun)+group("translate(290 185) scale(.8 .55)",wave(0,0,20,ink)),
    "ai-art-09":()=>repeat(8,i=>person(174+84*(i%4),119+91*Math.floor(i/4),i===5?sun:i<4?paper:"url(#stripe)")),
    "ai-art-10":()=>terminal+line("M235 143l-28 25 28 25M270 199l20-63M319 143l28 25-28 25",paper,8)+
      group("translate(394 193)",circle(0,0,53,sun)+line("M24-10A26 26 0 1 0 24 12",ink,7)+path("M5-9H32V-35Z",ink)),
    "ai-art-11":()=>sheet(299,151,-5)+group("translate(201 111) scale(.78)",chat(0,0,sun,1))+group("translate(398 190) scale(.8)",chat(0,0,paper,-1)),
    "ai-art-12":()=>sheet(265,156,-7)+lens+group("translate(285 139) scale(.8 .55)",wave(0,0,14,ink)),
    "ai-art-13":()=>line("M184 157H243V89H439M243 157V225H363",ink,12)+
      circle(183,157,48,ink)+person(183,162,paper)+
      repeat(3,i=>circle(289+i*73,89,27,paper))+
      repeat(2,i=>circle(289+i*73,225,27,sun))+
      line("M402 225h8m8 0h8m8 0h8",ink,5)+circle(435,225,30,ink)+line("M424 214l22 22m0-22l-22 22",sun,6),
    "ai-art-14":()=>sheet(299,152,-6)+line("M298 96V148H196V207M298 148H404V207",ink,9)+
      path("M298 48l47 47-47 47-47-47Z",sun,ink,6)+
      group("translate(196 207)",badge)+circle(404,207,48,ink)+circle(404,207,41,paper)+
      line("M385 188l38 38m0-38l-38 38",ink,10),
    "ai-art-15":()=>chat(385,105,sun,-1)+rect(141,65,155,127,ink,9)+
      repeat(4,i=>rect(159+i*32,173-[45,76,57,93][i],21,[45,76,57,93][i],paper,3))+
      rect(216,153,204,114,ink,10)+repeat(3,i=>repeat(3,j=>rect(228+j*62,165+i*32,56,26,
        i===1&&j===2?sun:j===0?tone:paper,3))),
    "ai-art-16":()=>line("M193 207L300 82L407 207ZM193 207L300 164L407 207",ink,9)+
      path("M230 142l-7 27 26-9ZM368 142l8 27-27-9ZM245 194l22 13-22 13ZM351 171l14 18-26 3Z",ink)+
      circle(300,82,39,ink)+circle(300,82,31,sun)+circle(300,164,23,ink)+circle(300,164,15,paper)+
      repeat(2,i=>circle(193+214*i,207,44,ink)+circle(193+214*i,207,36,paper))+
      group("translate(193 211) scale(.64)",person(0,0,ink))+repeat(3,i=>rect(387+i*15,220-10*i,10,10+i*10,tone,2)),
    "ai-art-17":()=>chat(239,110,paper,1)+chat(368,184,sun,-1)+
      rect(183,161,141,88,ink,12)+group("translate(196 205) scale(.7 .48)",wave(0,0,18,paper))+
      circle(381,83,42,ink)+circle(381,83,34,paper)+path("M373 66l25 17-25 17Z",ink),
    "ai-art-18":()=>repeat(2,i=>group(`translate(${180+i*166} 63)`,
      rect(6,7,88,190,ink,7)+rect(0,0,88,190,paper,7)+
      repeat(9,j=>rect(i?0:j%2?59:42,13+j*20,j%2?29:46,5,ink))+
      rect(0,i?112:72,88,9,sun)))+
      line("M245 139H357M245 179H357",ink,5)+circle(300,159,34,ink)+circle(300,159,26,sun)+
      line("M289 152H311M289 166H311M309 143L291 175",ink,5),
    "ai-art-19":()=>group("rotate(-7 300 155)",
      rect(204,60,182,208,ink,12)+rect(197,53,182,208,paper,12)+
      repeat(3,i=>group(`translate(216 ${77+i*45})`,
        rect(0,0,28,28,tone,5)+line("M6 14L12 20L23 7",paper,4)+rect(43,5,97,6,ink)+rect(43,17,68,5,tone)))+
      rect(226,203,182,45,ink,7)+rect(222,198,182,45,sun,7)+
      circle(248,220,12,ink)+line("M243 220H253",paper,4)+rect(274,211,108,6,ink)+rect(274,224,79,5,ink)),
    "ai-art-20":()=>line("M161 234H439",ink,6)+
      path("M166 230C203 230 193 86 257 86S311 230 357 230Z",paper,ink,4)+
      path("M243 230C289 230 279 86 343 86S397 230 434 230Z",sun,ink,4)+
      path("M243 230Q274 230 300 148Q326 230 357 230Z",ink)+
      line("M257 66H343M270 54L257 66L270 78M330 54L343 66L330 78",ink,5)+
      repeat(2,i=>group(`translate(${234+i*89} 152)`,repeat(3,j=>circle(j*20,12*(j%2),8,ink)))),
    "ai-art-21":()=>rect(180,57,200,196,ink,15)+rect(174,51,200,196,paper,15)+
      repeat(4,i=>repeat(4,j=>circle(201+i*48,78+j*47,14,(i+j)%3?ink:tone)))+
      line("M380 122L431 71",ink,18)+circle(362,153,64,ink)+circle(362,153,55,sun)+
      circle(362,138,17,ink)+path("M328 185C329 148 395 148 396 185Z",ink)+
      line("M347 174L359 186L381 161",paper,6),
    "ai-art-22":()=>rect(199,59,218,210,ink,12)+rect(191,51,218,210,paper,12)+
      line("M278 64V245",tone,3)+repeat(5,i=>group(`translate(${[256,317,289,342,308][i]} ${80+27*i})`,
        line("M-43 0H43M-43 -4V4M43 -4V4",ink,3)+rect(-8,-8,16,16,ink,2)))+
      line("M219 226H381",ink,4)+path("M267 226L300 210L333 226L300 242Z",sun,ink,3),
    "ai-art-23":()=>rect(181,77,252,176,ink,12)+rect(173,69,252,176,paper,12)+
      repeat(5,i=>rect(196+i*44,57,12,32,ink,6))+
      repeat(3,j=>repeat(5,i=>rect(190+i*45,104+j*45,37,34,i>j+1?sun:tone,4)))+
      line("M276 98V143H321V188H366V228",ink,5),
    "ai-art-28":()=>repeat(5,i=>repeat(3-Math.abs(i-2),j=>{
      const x=188+46*i,y=120-27*(2-Math.abs(i-2))+54*j;
      return rect(x+3,y+4,40,48,ink,5)+rect(x,y,40,48,i===4?sun:paper,5)+
        circle(x+10,y+11,4,i===4?ink:tone)+repeat(3,r=>rect(x+6,y+21+r*7,r===2?17:28,3,ink,1));
    }))+line("M195 194H260M336 194H401M392 185L401 194L392 203",paper,4),
    "ai-art-29":()=>rect(194,72,201,167,ink,14)+rect(189,66,201,167,paper,14)+
      repeat(6,j=>repeat(8,i=>circle(207+i*23,88+j*24,7,(i===6&&j===4)||(j===0&&i!==2)?sun:tone)))+
      line("M371 193L414 236",ink,19)+line("M371 193L414 236",sun,9)+
      circle(345,184,38,ink)+circle(345,184,31,paper)+circle(345,184,18,sun)+line("M336 184L343 191L355 176",ink,5),
    "ai-art-30":()=>repeat(2,i=>group(`translate(0 ${i*104})`,
      repeat(3,j=>line(`M248 102L354 ${70+j*32}`,ink,5)+
        group(`translate(301 ${86+j*16}) rotate(${(j-1)*17+i*180})`,path("M10 0L-6 -8V8Z",ink))+
        rect(351,58+j*32,44,25,ink,5)+rect(355,62+j*32,36,17,paper,2))+
      circle(232,102,35,ink)+circle(232,102,28,i?sun:paper)+
      (i?line("M220 102H244M232 90V114",ink,5):circle(232,102,12,tone)))),
    "ai-art-25":()=>rect(212,68,157,181,ink,9)+rect(206,62,157,181,paper,9)+
      rect(219,77,87,9,ink,4)+repeat(4,j=>repeat(4,i=>rect(220+i*33,101+j*32,26,25,(i+j)%3?tone:sun,4)))+
      line("M353 191L406 244",ink,19)+line("M353 191L406 244",sun,10)+
      circle(331,165,47,ink)+circle(331,165,39,paper)+rect(310,144,42,42,sun,6)+
      line("M321 161Q331 142 342 158Q346 164 331 170V172",ink,5)+circle(331,180,3,ink),
    "ai-art-26":()=>rect(192,71,218,172,ink,10)+rect(187,66,218,172,paper,10)+
      line("M208 86V216H384",ink,4)+line("M213 187L380 146",tone,5)+
      line("M213 190L362 94",ink,4)+repeat(8,i=>circle(219+i*20,[187,165,165,132,151,114,96,114][i],6,tone))+
      circle(379,201,15,ink)+circle(379,201,10,sun)+line("M379 178V164",ink,3),
    "ai-art-27":()=>line("M185 228H417",ink,7)+rect(193,116,202,98,ink,16)+rect(193,108,202,96,sun,16)+
      repeat(4,i=>rect(203+46*i,122,41,39,ink,5))+rect(193,175,202,9,paper)+
      repeat(2,i=>circle(235+i*119,211,17,ink)+circle(235+i*119,211,8,paper))+
      circle(354,96,43,ink)+circle(354,96,36,paper)+line("M354 72V96L372 106",ink,6)+circle(354,96,5,tone),
    "ai-art-24":()=>repeat(3,i=>group(`translate(${184+i*79} ${95+(i===1?-25:0)})`,
      rect(4,6,76,135,ink,7)+rect(0,0,76,135,paper,7)+rect(10,14,56,40,tone,3)+
      repeat(3,j=>rect(11,66+12*j,j===2?34:53,5,ink))))+
      line("M222 211L301 186L380 211",ink,6)+repeat(3,i=>circle(222+i*79,i===1?186:211,15,ink)+circle(222+i*79,i===1?186:211,9,sun))
  };
  const fallback = ()=>sheet(299,153,seed%25-12)+group("translate(365 197)",badge);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 600 315" stroke-linecap="round" stroke-linejoin="round">
  <defs><pattern id="stripe" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="2.5" height="5" fill="${paper}"/></pattern>
  <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="${paper}"/></pattern></defs>
  ${rect(0,0,600,315,ink)}
  ${circle(300,158,138,tone)}
  <g opacity=".26">${circle(seed%2?179:425,161,114,"url(#dots)")}</g>
  <g opacity=".52">${repeat(28,i=>line(`M-5 ${90+i*6} C145 ${seed%250+i*3} 135 ${360-i*6} 300 157 S470 ${seed%300-i*4} 605 ${80+i*6}`,tone,1))}</g>
  ${repeat(10,i=>{
    const x=34+(seed+i*73)%113+(i%2)*420,y=32+(seed+i*53)%250;
    return i%3?circle(x,y,2,sun):group(`translate(${x} ${y})`,path("M0-10L2-2 10 0 2 2 0 10-2 2-10 0-2-2Z",paper));
  })}
  ${(scenes[id]??fallback)()}</svg>`;
}

await mkdir("public/article-banners",{recursive:true});
for (const article of AI_RESEARCH_ARTICLES) {
  if (!/^[a-z0-9-]+$/.test(article.slug)) throw Error(article.slug);
  const svg = Buffer.from(illustration(article));
  for (const width of [1200,600]) {
    const file = `public/article-banners/${article.slug}${width===600?"-small":""}.webp`;
    const data = await sharp(svg,{density:144}).resize(width).webp({quality:86,effort:5}).toBuffer();
    if (data.length > (width===600?40000:100000)) throw Error("Oversized banner "+file);
    await writeFile(file,data);
    console.log(article.id,width,data.length);
  }
}
