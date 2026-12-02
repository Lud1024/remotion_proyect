import React from 'react';
import data from './captions.json';
import {scenes,FPS} from './timeline';
type Word=typeof data.words[number];
type Page={scene:number;words:Word[];startMs:number;endMs:number};
const pages:Page[]=[];
for(const s of scenes){
 const words=data.words.filter(w=>w.scene===s.id);
 let group:Word[]=[];
 const flush=()=>{if(!group.length)return;pages.push({scene:s.id,words:group,startMs:group[0].startMs,endMs:group[group.length-1].endMs});group=[];};
 for(const w of words){
  const last=group[group.length-1];
  if(group.length&&(group.length>=4||group.map(x=>x.text).join(' ').length+w.text.length>32||w.startMs-last.endMs>170))flush();
  group.push(w);
  if(/[.!?…]$/.test(w.text))flush();
 }flush();
}
export const Captions:React.FC<{frame:number}>=({frame})=>{
 const scene=scenes.find(s=>frame>=s.start&&frame<s.start+s.frames);
 if(!scene)return null;
 const ms=(scene.sourceStart+frame-scene.start)*1000/FPS;
 const page=pages.find(p=>p.scene===scene.id&&ms>=p.startMs&&ms<p.endMs+90);
 if(!page)return null;
 const active=page.words.findIndex(w=>ms>=w.startMs&&ms<w.endMs);
 const entrance=Math.min(1,Math.max(0,(ms-page.startMs)/100));
 return <div data-captions="true" style={{position:'absolute',left:76,right:174,bottom:335,textAlign:'center',display:'flex',justifyContent:'center',pointerEvents:'none',transform:`translateY(${(1-entrance)*10}px)`,opacity:.85+.15*entrance}}>
 <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',columnGap:15,rowGap:4,maxWidth:830,padding:'16px 20px',borderRadius:20,background:'linear-gradient(110deg,#07111bea,#07111bb5)',boxShadow:'0 8px 32px #0005',fontFamily:'Arial, sans-serif',fontSize:66,fontWeight:850,lineHeight:1.07,letterSpacing:-1.6,textShadow:'0 3px 5px #000'}}>
 {page.words.map((w,i)=>{const spoken=ms>=w.startMs,now=active===i;const pop=now?1+.055*Math.sin(Math.PI*Math.min(1,(ms-w.startMs)/160)):1;return <span key={i} style={{display:'inline-block',color:spoken&&w.emphasis?'#ffd27c':now?'#94f3ed':'#fff8e9',opacity:spoken?1:.56,transform:`scale(${pop})`,transformOrigin:'center bottom',textShadow:spoken&&w.emphasis?'0 0 17px #d6a34e60,0 3px 5px #000':'0 3px 5px #000'}}>{w.text}</span>})}
 </div></div>;
};
