import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const s=JSON.parse(fs.readFileSync('src/episodes/alejandria/story.json','utf8'));
let total=0;
for(let i=0;i<s.length;i++){const [a,b,p]=s[i];assert(b>a&&p>=0);assert.equal(a,i?s[i-1][1]:0);total+=(i===s.length-1?Math.ceil(b*30):Math.round(b*30))-Math.round(a*30)+Math.round(p*30)}
const audio=fs.readFileSync('public/audio/alejandria/narration.mp3');
const blobSha=createHash('sha1').update(`blob ${audio.length}\0`).update(audio).digest('hex');
assert.equal(blobSha,'5114ed116af3f70c8cd4c71f829e805d03c7b767','El MP3 no coincide con el original');
assert.match(fs.readFileSync('src/Root.tsx','utf8'),/withAudio:\s*true/);
console.log({scenes:s.length,frames:total+60,seconds:(total+60)/30,sourceSeconds:s.at(-1)[1],audioPresent:fs.existsSync('public/audio/alejandria/narration.mp3')});
