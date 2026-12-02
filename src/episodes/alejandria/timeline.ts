import story from './story.json';
export const FPS=30;
export const SOURCE='audio/alejandria/narration.mp3';
let cursor=0;
export const scenes=story.map((r,i)=>{
 const [a,b,gap,title,text,kind]=r as [number,number,number,string,string,string];
 const sourceStart=Math.round(a*FPS),sourceEnd=Math.ceil(b*FPS);
 const endTrim=i===story.length-1?sourceEnd:Math.round(b*FPS);
 const frames=endTrim-sourceStart,start=cursor;
 cursor+=frames+Math.round(gap*FPS);
 return {id:i,sourceStart,sourceEnd:endTrim,frames,start,end:cursor,title,text,kind};
});
export const TOTAL=cursor+60;
export const sceneAt=(frame:number)=>scenes.find(s=>frame>=s.start&&frame<s.end)??scenes[scenes.length-1];
