import data from './direction.json';
import {scenes,FPS,TOTAL} from './timeline';
export const cues=data;
export const sourceTime=(frame:number)=>{
 const s=scenes.find(x=>frame>=x.start&&frame<x.end)??scenes[scenes.length-1];
 const local=Math.max(0,Math.min(s.frames-1,frame-s.start));
 return {ms:(s.sourceStart+local)*1000/FPS,speaking:frame<s.start+s.frames&&frame<TOTAL-60};
};
export const directionAt=(ms:number)=>{
 let index=0;for(let i=1;i<cues.length;i++){if(ms<cues[i].at)break;index=i;}
 const cue=cues[index],next=cues[index+1]?.at??296673;
 let first=index,last=index;
 while(first>0&&cues[first-1].kind===cue.kind)first--;
 while(last+1<cues.length&&cues[last+1].kind===cue.kind)last++;
 const toFrames=(v:number)=>Math.max(0,Math.floor(v*FPS/1000));
 const end=cues[last+1]?.at??296673;
 return {...cue,index,local:toFrames(ms-cues[first].at),duration:Math.max(1,toFrames(end-cues[first].at)),titleAge:toFrames(ms-cue.at),titleRemaining:toFrames(next-ms),cutAge:toFrames(ms-cues[first].at),changedKind:index===first};
};
