import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const dir='src/episodes/medusa/';
const story=JSON.parse(fs.readFileSync(dir+'story.json','utf8'));
const captions=JSON.parse(fs.readFileSync(dir+'captions.json','utf8'));
const measured=JSON.parse(fs.readFileSync('qa/medusa-audio.json','utf8'));
let frames=60,words=0;
for(let i=0;i<story.length;i++){
 const s=story[i];assert(s.end>s.start&&s.pause>=0);assert.equal(s.start,i?story[i-1].end:0);
 if(i)assert(measured.silences.some(([a,b])=>a<=Math.round(s.start*30)/30&&Math.round(s.start*30)/30<=b),'Corte fuera de silencio: '+i);
 const ws=captions.words.filter(w=>w.scene===i);assert.equal(ws.map(w=>w.text).join(' '),s.text);
 for(let j=0;j<ws.length;j++){assert(ws[j].endMs>ws[j].startMs);if(j)assert(ws[j].startMs>=ws[j-1].endMs);}
 words+=ws.length;frames+=(i===story.length-1?Math.ceil(s.end*30):Math.round(s.end*30))-Math.round(s.start*30)+Math.round(s.pause*30);
}
assert.equal(words,captions.words.length);
assert.equal(story.at(-1).end,measured.duration);
const audioPath='public/audio/medusa/narration.mp3';
assert(fs.existsSync(audioPath),'Falta narration.mp3. Extrae el ZIP de audio del episodio 002 en la raíz del proyecto.');
const audio=fs.readFileSync(audioPath);
assert.equal(audio.length,measured.bytes);
const sha=createHash('sha1').update('blob '+audio.length+'\0').update(audio).digest('hex');assert.equal(sha,measured.sourceSha);
assert.equal(captions.sourceSha,sha);
assert(fs.existsSync('public/audio/medusa/ocean.wav'));
console.log({scenes:story.length,words,frames,seconds:frames/30,phoneticVerified:captions.verifiedPhonetic});
