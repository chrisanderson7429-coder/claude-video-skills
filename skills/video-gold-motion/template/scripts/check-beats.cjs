// Kiểm cảnh: mọi cụm q("...") trong Scenes.tsx và c(p,"...") trong Video.tsx phải có trong lời đọc,
// và mỗi cảnh ngắn dài 1,2–6 giây.  Usage: node scripts/check-beats.cjs src/videos/<ten>
const fs=require("fs");const dir=process.argv[2];
const W=JSON.parse(fs.readFileSync(dir+"/words.json"));const norm=s=>s.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"");
const pf=(p,ph,nth=0)=>{const ws=W.filter(w=>w.p===p),parts=ph.split(/\s+/).map(norm);let seen=0;for(let i=0;i+parts.length<=ws.length;i++)if(parts.every((x,k)=>norm(ws[i+k].t)===x)){if(seen===nth)return ws[i].s/1000;seen++;}return null;};
const src=fs.readFileSync(dir+"/Scenes.tsx","utf8");const parts=src.split(/const q = cues\((\d+)\);/);let bad=0;
for(let i=1;i<parts.length;i+=2){const p=+parts[i];for(const m of parts[i+1].matchAll(/q\("([^"]+)"(?:,\s*(\d+))?/g)){if(pf(p,m[1],+(m[2]||0))===null){console.log("MISSING P"+p,m[1]);bad++;}}}
const vid=fs.readFileSync(dir+"/Video.tsx","utf8");const cuts=eval(vid.split("export const CUTS: string[][] =")[1].split("];")[0]+"]");
for(const m of vid.matchAll(/c\((\d+), "([^"]+)"/g)) if(pf(+m[1],m[2])===null){console.log("MISSING sfx P"+m[1],m[2]);bad++;}
let long=[];cuts.forEach((cs,p)=>{const st=[W.find(w=>w.p===p).s/1000,...cs.map(c=>pf(p,c))];const nx=p+1<cuts.length?W.find(w=>w.p===p+1).s/1000:W.at(-1).e/1000+1.5;st.push(nx);
 const d=st.slice(1).map((t,k)=>(t-st[k]).toFixed(1));console.log("P"+p,d.join(" "));d.forEach((x,k)=>{if(+x>6||+x<1.2)long.push(`P${p} beat${k} ${x}s`)})});
console.log("missing:",bad,"| out of range:",long.join(", ")||"none");
