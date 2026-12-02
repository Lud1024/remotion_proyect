import React from 'react';
import {AbsoluteFill,Sequence,staticFile,useCurrentFrame,interpolate} from 'remotion';
import {Audio} from '@remotion/media';
import {scenes,sceneAt,SOURCE,TOTAL} from './timeline';
import {World} from './World';
export type EpisodeProps={withAudio:boolean;captions:boolean};
const fade=(v:number)=>Math.max(0,Math.min(1,v));
export const Episode:React.FC<EpisodeProps>=({withAudio,captions})=>{
 const frame=useCurrentFrame(),scene=sceneAt(frame),local=frame-scene.start;
 const prev=scenes[scene.id-1],intro=scene.id===0,transition=fade(local/18);
 const close=fade((frame-(TOTAL-60))/35);
 // Provisional captions only: no claimed word-level alignment. Disable for final export until verified.
 const words=scene.text.split(/\s+/),pages=Array.from({length:Math.ceil(words.length/5)},(_,i)=>words.slice(i*5,i*5+5).join(' '));
 const caption=pages[Math.min(pages.length-1,Math.floor(local/Math.max(1,scene.frames)*pages.length))];
 return <AbsoluteFill style={{background:'#09111b',overflow:'hidden',fontFamily:'Arial, sans-serif',color:'#fff4df'}}>
 <AbsoluteFill><World kind={scene.kind} frame={local} duration={scene.end-scene.start} id={scene.id}/></AbsoluteFill>
 {prev&&local<18&&<AbsoluteFill style={{opacity:1-transition}}><World kind={prev.kind} frame={prev.end-prev.start-1} duration={prev.end-prev.start} id={prev.id}/></AbsoluteFill>}
 <AbsoluteFill style={{background:'linear-gradient(180deg,#08121bd9 0%,transparent 35%,transparent 65%,#08121bdd 100%)'}}/>
 <div style={{position:'absolute',left:90,top:154,fontSize:27,color:'#77e3e5',fontWeight:700,letterSpacing:5}}>CIENCIA Y DATOS · 001</div>
 <div style={{position:'absolute',left:90,top:230,right:115,fontSize:intro?91:73,fontWeight:900,lineHeight:1.03,textShadow:'0 4px 24px #0009',opacity:fade(local/10)*fade((Math.min(scene.end-scene.start,180)-local)/18),transform:`translateY(${(1-transition)*24}px)`}}>{scene.title.toUpperCase()}</div>
 {captions&&local<scene.frames&&<div style={{position:'absolute',left:90,right:135,bottom:300,textAlign:'center',fontSize:55,fontWeight:700,lineHeight:1.17,textShadow:'0 3px 10px #000',background:'#07111cbb',padding:'15px 22px',borderRadius:13}}>{caption}</div>}
 <div style={{position:'absolute',left:90,right:135,bottom:140,height:4,background:'#ffffff25'}}><div style={{height:4,width:`${frame/(TOTAL-1)*100}%`,background:'#e9b96a'}}/></div>
 {withAudio&&scenes.map(s=><Sequence key={s.id} from={s.start} durationInFrames={s.frames} name={s.title}><Audio src={staticFile(SOURCE)} trimBefore={s.sourceStart} trimAfter={s.sourceEnd}/></Sequence>)}
 {close>0&&<AbsoluteFill style={{background:'#08121f',opacity:close,alignItems:'center',justifyContent:'center'}}><div style={{fontSize:75,fontWeight:900,letterSpacing:4}}>CIENCIA <span style={{color:'#77e3e5'}}>Y DATOS</span></div><div style={{marginTop:20,fontSize:31,color:'#d9c7a8'}}>La curiosidad no termina aquí.</div></AbsoluteFill>}
 </AbsoluteFill>
};
