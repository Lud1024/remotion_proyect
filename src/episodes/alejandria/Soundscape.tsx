import React from 'react';
import {Sequence,staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {scenes,TOTAL,FPS} from './timeline';
const LOOP=12*FPS;
export const Soundscape:React.FC=()=> <>
 {Array.from({length:Math.ceil(TOTAL/LOOP)},(_,i)=><Sequence key={i} from={i*LOOP} durationInFrames={Math.min(LOOP,TOTAL-i*LOOP)} name="Atmósfera"><Audio src={staticFile('audio/alejandria/ambient.wav')} volume={f=>{const g=i*LOOP+f;const s=scenes.find(s=>g>=s.start&&g<s.end);return (s && g < s.start+s.frames ? .12 : .20)*Math.min(1,(TOTAL-g)/45)}}/></Sequence>)}
 {[0,1,5,8,10,11,14].map(i=><Sequence key={i} from={scenes[i].start} durationInFrames={36} name="Acento sonoro"><Audio src={staticFile('audio/alejandria/accent.wav')} volume={i===0 ? .24 : .15}/></Sequence>)}
 </>;
