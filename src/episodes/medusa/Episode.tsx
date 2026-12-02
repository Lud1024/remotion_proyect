import React from 'react';
import {AbsoluteFill,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {scenes,sceneAt,SOURCE,TOTAL,FPS} from './timeline';
import {Ocean} from './Ocean';
import {Captions} from './Captions';
export type EpisodeProps={withAudio:boolean;captions:boolean;ambience:boolean};
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
export const Episode:React.FC<EpisodeProps>=({withAudio,captions,ambience})=>{
 const frame=useCurrentFrame(),s=sceneAt(frame),local=frame-s.start,d=s.end-s.start,sec=local/FPS;
 // A shot change every ~3–5 seconds in longer blocks; the physical reversal stays continuous.
 const continuous=['collapse','cyst','regrow','larva','polyp','bud','cells'].includes(s.kind);
 const shot=continuous?0:Math.floor(sec/3.8),within=continuous?local:local-shot*114;
 const zoom=continuous?1:([1.02,1.18,1.10,1.27][shot%4]+.055*clamp(within/114));
 const dx=continuous?0:[0,-45,45,-25][shot%4],dy=continuous?0:[0,0,-25,35][shot%4];
 const opening=s.id===0;const hookKind=sec<2.5?'hook':sec<5?'anatomy':'reverse';const visualKind=opening?hookKind:s.kind;const title=opening?(sec<2.5?'ESTA MEDUSA':sec<5?'PUEDE REVERTIR':'SU EDAD'):s.title.toUpperCase();
 const opacity=opening?1:clamp(local/9)*clamp((Math.min(115,d)-local)/12);
 const close=clamp((frame-(TOTAL-60))/35);
 return <AbsoluteFill style={{overflow:'hidden',background:'#061321',fontFamily:'Arial,sans-serif',color:'#f5ffff'}}>
 <AbsoluteFill style={{transform:`translate(${dx}px,${dy}px) scale(${zoom})`,transformOrigin:'50% 48%'}}><Ocean kind={visualKind} frame={local} duration={d}/></AbsoluteFill>
 <AbsoluteFill style={{background:'linear-gradient(180deg,#02121cb5 0%,transparent 28%,transparent 62%,#02121cce 100%)'}}/>
 <div style={{position:'absolute',left:70,top:135,letterSpacing:4,fontSize:24,fontWeight:800,color:'#9cfbe4'}}>CIENCIA Y DATOS <span style={{color:'#f7d995'}}>/ 002</span></div>
 <div style={{position:'absolute',left:70,right:150,top:218,fontSize:opening?88:58,lineHeight:1.04,fontWeight:900,color:opening?'#f4fffc':'#bdfdee',letterSpacing:-1.5,opacity,textShadow:'0 5px 22px #00131f'}}>{title}</div>
 {captions&&<Captions frame={frame}/>}
 <div style={{position:'absolute',left:70,right:177,bottom:155,height:3,background:'#ffffff29'}}><div style={{width:`${frame/(TOTAL-1)*100}%`,height:3,background:'#70e4d0'}}/></div>
 {withAudio&&scenes.map(s=><Sequence key={s.id} from={s.start} durationInFrames={s.frames} name={s.title}><Audio src={staticFile(SOURCE)} trimBefore={s.sourceStart} trimAfter={s.sourceEnd} volume={.95}/></Sequence>)}
 {ambience&&Array.from({length:Math.ceil(TOTAL/360)},(_,i)=><Sequence key={i} from={i*360} durationInFrames={Math.min(360,TOTAL-i*360)} name="Océano"><Audio src={staticFile('audio/medusa/ocean.wav')} volume={f=>{const g=i*360+f;const x=scenes.find(s=>g>=s.start&&g<s.end);return (x && g < x.start+x.frames ? .12 : .20)*clamp((TOTAL-g)/45);}}/></Sequence>)}
 {close>0&&<AbsoluteFill style={{background:'#04141f',opacity:close,alignItems:'center',justifyContent:'center'}}><div style={{fontWeight:900,fontSize:72}}>CIENCIA <span style={{color:'#7cebd7'}}>Y DATOS</span></div><div style={{marginTop:16,fontSize:34,color:'#c9f3e6'}}>La naturaleza aún guarda secretos.</div></AbsoluteFill>}
 </AbsoluteFill>;
};
