import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const dir='src/episodes/apollo/';
const story=JSON.parse(fs.readFileSync(dir+'story.json','utf8'));
const timing=JSON.parse(fs.readFileSync(dir+'timing.json','utf8'));
const script=story.map(b=>[b.tag,b.text].filter(Boolean).join('\n')).join('\n\n')+'\n';
assert.equal(fs.readFileSync('docs/apollo-guion.txt','utf8'),script);
assert.equal(timing.words.map(w=>w.text).join(' '),story.map(b=>b.text).join(' '));
assert.equal(story.length,timing.cues.length);assert.equal(timing.cues[0].startMs,0);
for(let i=0;i<timing.cues.length;i++){assert.equal(timing.cues[i].id,i);if(i)assert(timing.cues[i].startMs>timing.cues[i-1].startMs);}
for(let i=0;i<timing.words.length;i++){const w=timing.words[i];assert(w.endMs>w.startMs&&w.endMs<=timing.durationMs);if(i)assert(w.startMs>=timing.words[i-1].endMs);}
const first=k=>story.findIndex(b=>b.kind===k);
assert(first('radar')>first('alarm'));assert(first('recover')>first('overload'));assert(first('touchdown')>first('recover'));
assert(['draft','aligned'].includes(timing.status));
if(timing.status==='aligned'||process.argv.includes('--require-audio')){assert.equal(timing.status,'aligned','Falta validar alineación de la narración');const audio=fs.readFileSync('public/audio/apollo/narration.mp3');assert.equal(createHash('sha256').update(audio).digest('hex'),timing.audioSha256);}
console.log({status:timing.status,beats:story.length,words:timing.words.length,durationMs:timing.durationMs});
