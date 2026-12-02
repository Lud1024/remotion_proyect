import fs from 'node:fs';import assert from 'node:assert/strict';
const s=JSON.parse(fs.readFileSync('src/episodes/alejandria/story.json','utf8'));
let total=0;
for(let i=0;i<s.length;i++){const [a,b,p]=s[i];assert(b>a&&p>=0);assert.equal(a,i?s[i-1][1]:0);total+=(i===s.length-1?Math.ceil(b*30):Math.round(b*30))-Math.round(a*30)+Math.round(p*30)}
console.log({scenes:s.length,frames:total+60,seconds:(total+60)/30,sourceSeconds:s.at(-1)[1],audioPresent:fs.existsSync('public/audio/alejandria/narration.mp3')});
