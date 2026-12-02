import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const dir='src/episodes/alejandria/';
const story=JSON.parse(fs.readFileSync(dir+'story.json','utf8'));
const captions=JSON.parse(fs.readFileSync(dir+'captions.json','utf8'));
const measured=JSON.parse(fs.readFileSync('qa/audio-timing.json','utf8'));
const audio=fs.readFileSync('public/audio/alejandria/narration.mp3');
const blobSha=createHash('sha1').update('blob '+audio.length+'\0').update(audio).digest('hex');
assert.equal(blobSha,captions.sourceSha);
assert.equal(blobSha,'5114ed116af3f70c8cd4c71f829e805d03c7b767');
assert.match(fs.readFileSync('src/Root.tsx','utf8'),/withAudio:\s*true,captions:\s*true/);
let frames=0,covered=0;
for(let i=0;i<story.length;i++){
 const [a,b,gap,title,text]=story[i];assert(b>a&&gap>=0);assert.equal(a,i?story[i-1][1]:0);
 if(i)assert(measured.silences.some(([s,e])=>s<=Math.round(a*30)/30&&Math.round(a*30)/30<=e),'Corte fuera de silencio: '+title);
 const words=captions.words.filter(w=>w.scene===i);
 assert.equal(words.map(w=>w.text).join(' '),text);
 for(let j=0;j<words.length;j++){const w=words[j];assert(w.endMs>w.startMs);assert(w.startMs>=Math.round(a*1000)-1);assert(w.endMs<=Math.round(b*1000)+1);if(j)assert(w.startMs>=words[j-1].endMs);}
 covered+=words.length;frames+=(i===story.length-1?Math.ceil(b*30):Math.round(b*30))-Math.round(a*30)+Math.round(gap*30);
}
assert.equal(covered,captions.words.length);
assert(Math.abs(story.at(-1)[1]-measured.duration)<.001);
for(const name of ['ambient.wav','accent.wav']){const buf=fs.readFileSync('public/audio/alejandria/'+name);assert.equal(buf.toString('ascii',0,4),'RIFF');assert.equal(buf.toString('ascii',8,12),'WAVE');}
console.log({scenes:story.length,words:covered,emphasis:captions.words.filter(w=>w.emphasis).length,cutsInSilence:story.length-1,frames:frames+60,seconds:(frames+60)/30,captionMethod:captions.method,phoneticVerified:captions.verifiedPhonetic});
