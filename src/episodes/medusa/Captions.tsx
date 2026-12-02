import React from 'react';
import data from './captions.json';
import {sourceTime} from './Direction';
type Word=typeof data.words[number];
const pages:{words:Word[];start:number;end:number}[]=[];
let group:Word[]=[];
const flush=()=>{if(group.length)pages.push({words:group,start:group[0].startMs,end:group[group.length-1].endMs});group=[];};
for(const w of data.words){const last=group[group.length-1];if(group.length&&(group.length>=4||group.map(x=>x.text).join(' ').length+w.text.length>33||(last&&w.startMs-last.endMs>150)||last.scene!==w.scene))flush();group.push(w);if(/[.!?…]$/.test(w.text))flush();}flush();
export const Captions:React.FC<{frame:number}>=({frame})=>{
 const {ms,speaking}=sourceTime(frame);if(!speaking)return null;
 const page=pages.find(p=>ms>=p.start&&ms<p.end);if(!page)return null;
 const current=page.words.find(w=>ms>=w.startMs&&ms<w.endMs);if(!current)return null;
 return <div style={{position:'absolute',bottom:320,left:74,right:176,display:'flex',justifyContent:'center',pointerEvents:'none'}}>
 <div style={{background:'linear-gradient(100deg,#04121ceb,#071e2be6)',borderRadius:18,padding:'14px 22px',display:'flex',flexWrap:'wrap',justifyContent:'center',gap:'4px 15px',fontSize:64,fontWeight:850,lineHeight:1.09,letterSpacing:-1.1,color:'#f4fbff',textShadow:'0 3px 7px #001019',boxShadow:'0 6px 25px #0005'}}>
 {page.words.map((w,i)=>{const active=w===current,done=ms>=w.startMs;return <span key={i} style={{display:'inline-block',visibility:done?'visible':'hidden',color:w.emphasis&&done?'#ffe3a1':active?'#74ffde':'#f4fbff',transform:`scale(${active?1+.065*Math.sin(Math.PI*Math.min(1,(ms-w.startMs)/150)):1})`}}>{w.text}</span>})}
 </div></div>;
};
