import story from './story.json';
export const FPS=30;
export const SOURCE='audio/medusa/narration.mp3';
let cursor=0;
export const scenes=story.map((s,id)=>{const sourceStart=Math.round(s.start*FPS),sourceEnd=id===story.length-1?Math.ceil(s.end*FPS):Math.round(s.end*FPS);const frames=sourceEnd-sourceStart,start=cursor;cursor+=frames+Math.round(s.pause*FPS);return {...s,id,start,sourceStart,sourceEnd,frames,end:cursor};});
export const TOTAL=cursor+60;
export const sceneAt=(frame:number)=>scenes.find(s=>frame>=s.start&&frame<s.end)??scenes[scenes.length-1];
