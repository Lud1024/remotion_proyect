import story from './story.json';
import timing from './timing.json';
export const FPS=30;
export const READY=timing.status==='aligned';
export const TOTAL=Math.ceil(timing.durationMs*FPS/1000)+60;
export const DURATION=timing.durationMs;
export const shotAt=(frame:number)=>{
 const ms=Math.min(DURATION,frame*1000/FPS);
 let index=0;
 for(let i=1;i<timing.cues.length;i++){if(timing.cues[i].startMs>ms)break;index=i;}
 const cue=timing.cues[index],next=timing.cues[index+1]?.startMs??DURATION;
 return {...story[cue.id],local:Math.max(0,frame-Math.round(cue.startMs*FPS/1000)),duration:Math.max(1,Math.round((next-cue.startMs)*FPS/1000)),ms};
};
export const WORDS=timing.words;
