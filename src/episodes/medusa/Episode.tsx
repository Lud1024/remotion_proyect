import React from 'react';
import {AbsoluteFill,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {scenes,SOURCE,TOTAL} from './timeline';
import {Ocean} from './Ocean';
import {Captions} from './Captions';
import {sourceTime,directionAt} from './Direction';
import {Cinematic,cinematicKinds} from './Cinematic';
export type EpisodeProps={withAudio:boolean;captions:boolean;ambience:boolean};
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export const Episode:React.FC<EpisodeProps>=({withAudio,captions,ambience})=>{
 const frame=useCurrentFrame(),clock=sourceTime(frame),shot=directionAt(clock.ms);
 const {kind,title,local,duration}=shot;
 const isCinema=cinematicKinds.has(kind);
 const diagram=['cycle','recap','repeat','anatomy','scale','dna','types','lab','research'].includes(kind);
 const gentle=diagram?0:.035*clamp(local/Math.max(1,duration));
 const zoom=shot.zoom+gentle;
 const opacity=title?clamp((shot.titleAge+3)/9)*clamp((shot.titleRemaining+2)/10):0;
 const close=clamp((frame-(TOTAL-60))/35);
 return <AbsoluteFill style={{overflow:'hidden',background:'#061321',fontFamily:'Arial,sans-serif',color:'#f5ffff'}}>
 <AbsoluteFill style={{transform:`scale(${zoom})`,transformOrigin:'50% 48%'}}>{isCinema?<Cinematic kind={kind} frame={local} duration={duration} motionFrame={frame}/>:<Ocean kind={kind} frame={local} duration={duration} motionFrame={frame}/>}</AbsoluteFill>
 <AbsoluteFill style={{background:'linear-gradient(180deg,#02121cbd 0%,transparent 24%,transparent 67%,#02121cc4 100%)'}}/>
 <AbsoluteFill style={{pointerEvents:'none',background:'#02121c',opacity:shot.index>0 && shot.changedKind ? .18*(1-clamp(shot.cutAge/5)) : 0}}/>
 <div style={{position:'absolute',left:70,top:135,letterSpacing:4,fontSize:24,fontWeight:800,color:'#9cfbe4'}}>CIENCIA Y DATOS <span style={{color:'#f7d995'}}>/ 002</span></div>
 <div style={{position:'absolute',left:70,right:150,top:218,fontSize:title.length>25?55:72,lineHeight:1.04,fontWeight:900,color:'#d9faf0',letterSpacing:-1.5,opacity,transform:`translateY(${(1-clamp(shot.titleAge/9))*9}px)`,textShadow:'0 5px 22px #00131f'}}>{title}</div>
 {captions&&<Captions frame={frame}/>}
 <div style={{position:'absolute',left:70,right:177,bottom:155,height:3,background:'#ffffff29'}}><div style={{width:`${frame/(TOTAL-1)*100}%`,height:3,background:'#70e4d0'}}/></div>
 {withAudio&&scenes.map(s=><Sequence key={s.id} from={s.start} durationInFrames={s.frames} name={s.title}><Audio src={staticFile(SOURCE)} trimBefore={s.sourceStart} trimAfter={s.sourceEnd} volume={.95}/></Sequence>)}
 {ambience&&Array.from({length:Math.ceil(TOTAL/360)},(_,i)=><Sequence key={i} from={i*360} durationInFrames={Math.min(360,TOTAL-i*360)} name="Océano"><Audio src={staticFile('audio/medusa/ocean.wav')} volume={f=>{const g=i*360+f;const x=scenes.find(s=>g>=s.start&&g<s.end);return (x && g < x.start+x.frames ? .12 : .20)*clamp((TOTAL-g)/45);}}/></Sequence>)}
 {close>0&&<AbsoluteFill style={{background:'#04141f',opacity:close,alignItems:'center',justifyContent:'center'}}><div style={{fontWeight:900,fontSize:72}}>CIENCIA <span style={{color:'#7cebd7'}}>Y DATOS</span></div><div style={{marginTop:16,fontSize:34,color:'#c9f3e6'}}>La naturaleza aún guarda secretos.</div></AbsoluteFill>}
 </AbsoluteFill>;
};
