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
const cues=JSON.parse(fs.readFileSync(dir+'direction.json','utf8'));
assert.equal(cues[0].at,0);
for(let i=1;i<cues.length;i++)assert(cues[i].at>cues[i-1].at);
for(let i=1;i<captions.words.length;i++)assert(captions.words[i].startMs>=captions.words[i-1].endMs);
assert(cues.every(c=>c.at>=0&&c.at<measured.duration*1000));
const firstNormal=cues.find(c=>c.kind==='cycle');
const firstReverse=cues.find(c=>c.kind==='recap'||c.kind==='repeat');
const regeneration=cues.find(c=>c.kind==='regrow');
assert(firstNormal.at>=80000,'El diagrama normal se adelanta');
assert(firstReverse.at>regeneration.at,'La reversión se revela demasiado pronto');
assert(!cues.some(c=>c.kind==='reverse'),'La antigua apertura no debe reaparecer');
assert.equal(frames,9054,'Duración del montaje modificada');
console.log({scenes:story.length,words,cues:cues.length,frames,seconds:frames/30,firstNormalMs:firstNormal.at,firstReverseMs:firstReverse.at,phoneticVerified:captions.verifiedPhonetic});
