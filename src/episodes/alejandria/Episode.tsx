import React from 'react';
import {AbsoluteFill,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {scenes,sceneAt,SOURCE,TOTAL} from './timeline';
import {Visuals} from './Visuals';
import {Captions} from './Captions';
import {Soundscape} from './Soundscape';
export type EpisodeProps={withAudio:boolean;captions:boolean};
const fade=(v:number)=>Math.max(0,Math.min(1,v));
export const Episode:React.FC<EpisodeProps>=({withAudio,captions})=>{
 const frame=useCurrentFrame(),scene=sceneAt(frame),local=frame-scene.start;
 const close=fade((frame-(TOTAL-60))/35);
 return <AbsoluteFill style={{background:'#09111b',overflow:'hidden',fontFamily:'Arial, sans-serif',color:'#fff4df'}}>
 <Visuals id={scene.id} local={local} duration={scene.end-scene.start} kind={scene.kind}/>
 <div style={{position:'absolute',left:76,top:130,fontSize:23,color:'#94e4e0',fontWeight:800,letterSpacing:3.5}}>CIENCIA Y DATOS <span style={{color:'#f1c887'}}> / 001</span></div>
 {captions&&<Captions frame={frame}/>}
 <div style={{position:'absolute',left:76,right:180,bottom:155,height:3,background:'#ffffff25'}}><div style={{height:3,width:`${frame/(TOTAL-1)*100}%`,background:'#e9b96a'}}/></div>
 {withAudio&&<><Soundscape/><>{scenes.map(s=><Sequence key={s.id} from={s.start} durationInFrames={s.frames} name={s.title}><Audio src={staticFile(SOURCE)} trimBefore={s.sourceStart} trimAfter={s.sourceEnd} volume={.95}/></Sequence>)}</></>}
 {close>0&&<AbsoluteFill style={{background:'#08121f',opacity:close,alignItems:'center',justifyContent:'center'}}><div style={{fontSize:75,fontWeight:900,letterSpacing:3}}>CIENCIA <span style={{color:'#77e3e5'}}>Y DATOS</span></div><div style={{marginTop:20,fontSize:31,color:'#d9c7a8'}}>La curiosidad no termina aquí.</div></AbsoluteFill>}
 </AbsoluteFill>
};
