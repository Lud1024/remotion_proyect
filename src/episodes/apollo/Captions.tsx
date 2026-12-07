import React from 'react';
import {WORDS} from './timeline';
type Word=typeof WORDS[number];
const pages:Word[][]=[];let group:Word[]=[];
const flush=()=>{if(group.length)pages.push(group);group=[];};
for(const w of WORDS){const last=group[group.length-1];if(group.length&&(group.length>=4||group.map(x=>x.text).join(' ').length+w.text.length>32||w.startMs-last.endMs>180))flush();group.push(w);if(/[.!?]$/.test(w.text))flush();}flush();
export const Captions:React.FC<{ms:number}>=({ms})=>{
 const page=pages.find(p=>ms>=p[0].startMs&&ms<p[p.length-1].endMs);if(!page)return null;
 if(!page.some(w=>ms>=w.startMs&&ms<w.endMs))return null;
 return <div style={{position:'absolute',left:70,right:178,bottom:330,display:'flex',justifyContent:'center',pointerEvents:'none'}}><div style={{padding:'12px 22px',background:'#060b14e8',borderRadius:16,display:'flex',flexWrap:'wrap',gap:'4px 14px',justifyContent:'center',fontFamily:'Arial,sans-serif',fontSize:64,fontWeight:850,letterSpacing:-1,lineHeight:1.08,textShadow:'0 3px 5px #000'}}>
 {page.map((w,i)=>{const active=ms>=w.startMs&&ms<w.endMs;return <span key={i} style={{visibility:ms>=w.startMs?'visible':'hidden',color:w.emphasis?'#ffd18a':active?'#b3ffe4':'#f5f5f3',display:'inline-block',transform:active?'scale(1.035)':'scale(1)'}}>{w.text}</span>})}
 </div></div>;
};
