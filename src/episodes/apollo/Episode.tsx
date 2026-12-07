import React from 'react';
import {AbsoluteFill,staticFile,useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {shotAt,TOTAL,DURATION,READY} from './timeline';
import {Captions} from './Captions';
import {Space} from './Space';
export type EpisodeProps={withAudio:boolean;captions:boolean};
const titles:Record<string,string>={date:'APOLO 11',memory:'MEMORIA DE TRABAJO',overload:'SOBRECARGA',priority:'PRIORIDADES',recover:'RECUPERACIÓN',control:'HOUSTON',touchdown:'MAR DE LA TRANQUILIDAD'};
export const Episode:React.FC<EpisodeProps>=({withAudio,captions})=>{
 const frame=useCurrentFrame(),shot=shotAt(frame),p=Math.min(1,shot.local/Math.max(1,shot.duration)),end=Math.max(0,Math.min(1,(frame-(TOTAL-60))/40));
 const stable=['touchdown','recover','terrain'].includes(shot.kind),cut=stable?0:Math.floor(shot.local/110);
 const zoom=stable?1:1+.035*p+(cut%2)*.045;
 const title=titles[shot.kind]??'';
 return <AbsoluteFill style={{background:'#050a11',color:'#f1f2ef',fontFamily:'Arial,sans-serif',overflow:'hidden'}}>
 <AbsoluteFill style={{transform:'scale('+zoom+')',transformOrigin:'50% 47%'}}><Space kind={shot.kind} local={shot.local} duration={shot.duration} frame={frame}/></AbsoluteFill>
 <AbsoluteFill style={{background:'linear-gradient(180deg,#060a13b8 0%,transparent 26%,transparent 64%,#060a13c8 100%)'}}/>
 <div style={{position:'absolute',top:124,left:68,fontSize:25,fontWeight:800,letterSpacing:4,color:'#c0d7d5'}}>CIENCIA Y DATOS <span style={{color:'#f1c58a'}}>/ 003</span></div>
 {!READY&&<div style={{position:'absolute',top:170,left:68,fontSize:21,letterSpacing:1.5,color:'#ffd18a'}}>BORRADOR VISUAL · TIEMPOS PROVISIONALES</div>}
 {title&&<div style={{position:'absolute',top:237,left:68,right:155,fontSize:62,fontWeight:900,letterSpacing:-1.6,lineHeight:1.05,opacity:Math.min(1,shot.local/12),textShadow:'0 5px 20px #000'}}>{title}</div>}
 {captions&&frame*1000/30<DURATION&&<Captions ms={shot.ms}/>}
 {withAudio&&READY&&<Audio src={staticFile('audio/apollo/narration.mp3')} volume={.95}/>}
 <div style={{position:'absolute',bottom:155,left:68,right:178,height:3,background:'#b5c3c62a'}}><div style={{height:3,width:(frame/(TOTAL-1)*100)+'%',background:'#d9b679'}}/></div>
 {end>0&&<AbsoluteFill style={{background:'#060b13',opacity:end,justifyContent:'center',alignItems:'center'}}><div style={{fontWeight:900,fontSize:73}}>CIENCIA <span style={{color:'#d9b679'}}>Y DATOS</span></div><div style={{fontSize:33,marginTop:15,color:'#c3d8dc'}}>El conocimiento cambia la historia.</div></AbsoluteFill>}
 </AbsoluteFill>;
};
