import React from 'react';
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const noise=(n:number)=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const lerp=(a:number,b:number,p:number)=>a+(b-a)*p;
const Jelly:React.FC<{t:number;x:number;y:number;scale:number;tilt?:number;opacity?:number;contract?:number}>=({t,x,y,scale,tilt=0,opacity=1,contract=0})=>{
 const pulse=Math.sin(t*2.6),w=(1+.07*pulse)*(1-.22*contract),h=(1-.055*pulse)*(1-.13*contract);
 const tentacles=Array.from({length:22},(_,i)=>{const ax=(i-10.5)*15,depth=i%3;const len=(185+noise(i+4)*155)*(1-.28*contract);let d=`M${ax*w} ${h*(11+Math.cos(ax/160)*14)}`;for(let j=1;j<=28;j++){const q=j/28;d+=` L${ax*w+q*ax*.20+Math.sin(q*8-t*1.85+i*.7)*q*27+Math.sin(q*3+t*.6)*q*17} ${h*24+len*q}`;}return {d,depth,i};});
 return <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`} opacity={opacity}>
 <g>{tentacles.filter(v=>v.depth===0).map(v=><path key={v.i} d={v.d} stroke="#69bbb8" strokeWidth="2" opacity=".38" fill="none" strokeLinecap="round"/>)}</g>
 <g transform={`scale(${w} ${h})`}>
 <path d="M-164 3 C-168 -85 -125 -186 -48 -212 Q0 -228 48 -212 C125 -186 168 -85 164 3 Q124 35 0 35 Q-124 35 -164 3Z" fill="url(#cine-bell)" stroke="#abece9" strokeWidth="2.5"/>
 <path d="M-151 1 C-144 -93 -104 -168 -32 -195 Q0 -203 32 -195 C104 -168 144 -93 151 1 Q0 34 -151 1Z" fill="url(#cine-inner)" stroke="#72b7b9" strokeWidth="1.5" opacity=".85"/>
 <ellipse cy="-68" rx="63" ry="84" fill="url(#cine-corehalo)" opacity=".85"/>
 <path d="M-17 -143 C-39 -124 -44 -91 -24 -61 C-12 -38 -27 -22 -18 -3 C-3 8 4 -5 9 -21 C25 -36 30 -48 24 -66 C45 -94 28 -123 12 -143Z" fill="url(#cine-core)" stroke="#db9999" strokeWidth="1.4" opacity=".83"/>
 <path d="M0 -150 Q-28 -96 0 -22 Q18 -62 0 -150" fill="#f8baa4" opacity=".24"/>
 {Array.from({length:18},(_,i)=>{const a=(i-8.5)/8.5;return <path key={i} d={`M${a*26} ${-195+Math.abs(a)*25} Q${a*100} -110 ${a*145} 4`} fill="none" stroke="#bcf5e9" strokeWidth={i%3===0?1.5:.75} opacity={i%3===0?.32:.13}/>})}
 <path d="M-151 -8 Q-147 -108 -83 -176 Q-43 -209 -13 -212" fill="none" stroke="#e3fff4" strokeWidth="5.2" strokeLinecap="round" opacity=".64"/>
 <path d="M-141 -17 Q-131 -114 -75 -168" fill="none" stroke="#f7fffb" strokeWidth="1.8" strokeLinecap="round" opacity=".65"/>
 <ellipse cy="7" rx="160" ry="23" fill="#71dcd0" fillOpacity=".11" stroke="#a2f0e4" strokeWidth="3"/>
 <ellipse cy="12" rx="144" ry="13" fill="none" stroke="#e2fff4" strokeWidth="1.2" opacity=".48"/>
 {Array.from({length:24},(_,i)=><circle key={i} cx={-151+i*13.15} cy={12+Math.sin(i/23*Math.PI)*18} r={1.8+noise(i)*1.6} fill="#b7fff0" opacity=".78"/>)}
 {Array.from({length:35},(_,i)=><circle key={i} cx={(noise(i+80)-.5)*210} cy={-18-noise(i+150)*150} r={.6+noise(i+250)*1.7} fill="#d5f8ed" opacity=".13"/>)}
 </g>
 {tentacles.filter(v=>v.depth!==0).map(v=><path key={v.i} d={v.d} stroke={v.depth===1?'#b3e9dd':'#66c8c6'} strokeWidth={v.depth===1?1.9:1.25} opacity={v.depth===1?.76:.55} fill="none" strokeLinecap="round"/>)}
 </g>;
};
const PathCell:React.FC<{x:number;y:number;t:number;variant:number;scale?:number}>=({x,y,t,variant,scale=1})=><g transform={`translate(${x} ${y}) scale(${scale})`}>
 {variant===0?<><ellipse rx="89" ry="43" fill="#ad6e92" fillOpacity=".48" stroke="#dfa0ba" strokeWidth="3"/>{Array.from({length:8},(_,i)=><path key={i} d={`M${-65+i*18} -28 v56`} stroke="#f5bdc5" opacity=".43" strokeWidth="3"/>)}<ellipse rx="24" ry="13" fill="#f0accb"/></>:variant===1?<><path d="M-94 -20 Q-30 -5 -12 -12 Q0 -44 24 -12 Q90 -7 115 -65 M18 12 Q88 22 126 66 M-10 15 Q-64 52 -102 72 M-16 -7 L-87 -65" stroke="#aa9ce8" strokeWidth="8" fill="none" strokeLinecap="round"/><circle r="33" fill="#9a78ce" stroke="#dbc6ff" strokeWidth="2"/><circle r="13" fill="#e4bcff"/>{[[-87,-65],[-102,72],[115,-65],[126,66]].map(([x1,y1],i)=><circle key={i} cx={x1} cy={y1} r={4+Math.sin(t*3+i)*1.8} fill="#ffdbaa"/>)}</>:<><rect x="-76" y="-58" width="152" height="116" rx="23" fill="#448b9d" fillOpacity=".45" stroke="#91dcca" strokeWidth="3"/><ellipse rx="23" ry="18" fill="#9cddd3"/>{Array.from({length:9},(_,i)=><path key={i} d={`M${-64+i*16} -59 v-10`} stroke="#bff4e1" strokeWidth="3" strokeLinecap="round"/>)}</>}
 </g>;
export const cinematicKinds=new Set(['mystery','macro','detail','tease','tentacle','adult','swim','settle','muscle','neuron','barrier','repair','compare','chromosome','human']);
export const Cinematic:React.FC<{kind:string;frame:number;duration:number;motionFrame?:number}>=({kind,frame,duration,motionFrame=frame})=>{
 const t=motionFrame/30,p=clamp(frame/Math.max(1,duration-1));
 const tissue=['muscle','neuron','barrier','repair','compare','chromosome','human'].includes(kind);
 const detail=kind==='detail',tentacle=kind==='tentacle',wide=kind==='mystery',swim=kind==='swim',tease=kind==='tease';
 const cx=detail?520:tentacle?550:swim?lerp(250,730,p):wide?540+Math.sin(t*.65)*32:540+Math.sin(t*.65)*15;
 const cy=detail?1050:tentacle?430:swim?lerp(1030,640,p):wide?770+Math.sin(t*.8)*26:820+Math.sin(t*.9)*13;
 const scale=detail?3.15:tentacle?2.7:wide?1.2+.30*p:swim?1.02+.35*p:tease?1.75:1.85+.10*p;
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" aria-hidden="true">
 <defs>
 <linearGradient id="cine-depth" x1="0" y1="0" x2=".7" y2="1"><stop stopColor={tissue?'#15263d':'#104a5c'}/><stop offset=".36" stopColor="#062638"/><stop offset=".8" stopColor="#04111f"/><stop offset="1" stopColor="#020a12"/></linearGradient>
 <radialGradient id="cine-halo" cx=".48" cy=".4" r=".68"><stop stopColor="#5ac4be" stopOpacity=".32"/><stop offset=".52" stopColor="#276e79" stopOpacity=".11"/><stop offset="1" stopColor="#12313c" stopOpacity="0"/></radialGradient>
 <radialGradient id="cine-bell" cx=".43" cy=".27" r=".84"><stop stopColor="#d1ffff" stopOpacity=".32"/><stop offset=".42" stopColor="#9cddd5" stopOpacity=".14"/><stop offset=".73" stopColor="#448e97" stopOpacity=".14"/><stop offset=".94" stopColor="#9df0e1" stopOpacity=".56"/><stop offset="1" stopColor="#74d6d7" stopOpacity=".23"/></radialGradient>
 <radialGradient id="cine-inner"><stop stopColor="#a0cfc6" stopOpacity=".12"/><stop offset="1" stopColor="#aadbd2" stopOpacity=".04"/></radialGradient>
 <radialGradient id="cine-corehalo"><stop stopColor="#eaa493" stopOpacity=".4"/><stop offset="1" stopColor="#d87782" stopOpacity="0"/></radialGradient>
 <linearGradient id="cine-core" x1="0" y1="0" x2="1" y2=".8"><stop stopColor="#ffd0b3"/><stop offset=".35" stopColor="#d78e88"/><stop offset=".72" stopColor="#b05b71"/><stop offset="1" stopColor="#653b62"/></linearGradient>
 <linearGradient id="cine-beam" x1="0" y1="0" x2=".2" y2="1"><stop stopColor="#a9f4e0" stopOpacity=".22"/><stop offset="1" stopColor="#63dacf" stopOpacity="0"/></linearGradient>
 <radialGradient id="cine-vignette"><stop offset=".48" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000814" stopOpacity=".68"/></radialGradient>
 <pattern id="cine-grid" width="65" height="65" patternUnits="userSpaceOnUse"><path d="M65 0H0V65" fill="none" stroke="#9ad5cd" opacity=".08"/></pattern>
 <filter id="cine-soft"><feGaussianBlur stdDeviation="3.5"/></filter>
 </defs>
 <rect width="1080" height="1920" fill="url(#cine-depth)"/>
 <ellipse cx={400+Math.sin(t*.32)*105} cy="725" rx="740" ry="900" fill="url(#cine-halo)"/>
 {!tissue&&Array.from({length:5},(_,i)=><path key={i} d={`M${-190+i*235} 0 L${-100+i*235} 0 L${260+i*240+Math.sin(t*.35+i)*55} 1320 L${40+i*240} 1320Z`} fill="url(#cine-beam)" opacity={.25+.23*noise(i+5)}/>)}
 {tissue&&<rect width="1080" height="1920" fill="url(#cine-grid)"/>}
 {Array.from({length:85},(_,i)=>{const x=(noise(i+45)*1080+t*(i%3-1)*4+10800)%1080,y=(noise(i+275)*1920-t*(2+noise(i+70)*8)+19200)%1920;return <circle key={i} cx={x} cy={y} r={.55+noise(i+40)*2.4} fill="#d1fff2" opacity={.07+noise(i+95)*.22}/>})}
 {!tissue&&kind!=='settle'&&<>{(wide||swim)&&[0,1,2].map(i=><g key={i} filter="url(#cine-soft)"><Jelly t={t+i} x={130+i*380+Math.sin(t*.4+i)*35} y={420+noise(i+23)*690} scale={.22+noise(i+24)*.27} opacity={.19}/></g>)}<Jelly t={t} x={cx} y={cy} scale={scale} tilt={detail?-8:tentacle?8:swim?12:Math.sin(t*.55)*7} contract={tease?.23*Math.sin(p*Math.PI):0}/></>}
 {kind==='settle'&&<g><path d="M0 1160Q235 1115 455 1195T1080 1170V1920H0Z" fill="#1e4949"/><path d="M0 1160Q235 1115 455 1195T1080 1170" stroke="#94c4ac" strokeWidth="3" fill="none"/>{Array.from({length:23},(_,i)=><ellipse key={i} cx={noise(i+12)*1080} cy={1200+noise(i+25)*250} rx={20+noise(i+32)*35} ry={7+noise(i+42)*13} fill="#789988" opacity=".19"/>)}<g transform={`translate(${540+Math.sin(t*2)*45*(1-p)} ${lerp(650,1155,p)}) rotate(${lerp(18,-10,p)})`}><ellipse rx="103" ry="43" fill="#9fd8be" stroke="#d0f6d9" strokeWidth="3"/><ellipse rx="55" ry="23" fill="#477b78"/>{Array.from({length:32},(_,i)=>{const a=i*Math.PI/16;return <path key={i} d={`M${103*Math.cos(a)} ${43*Math.sin(a)} l${Math.cos(a)*13+Math.sin(t*7+i)*4} ${Math.sin(a)*12}`} stroke="#b9f2df" strokeWidth="2"/>})}</g></g>}
 {['muscle','neuron','barrier'].includes(kind)&&<g>{Array.from({length:9},(_,i)=><PathCell key={i} x={220+i%3*320+Math.sin(t+i)*9} y={500+Math.floor(i/3)*310} t={t+i} variant={kind==='muscle'?0:kind==='neuron'?1:2} scale={1.24}/>)}</g>}
 {kind==='repair'&&<g>{Array.from({length:20},(_,i)=>{const q=clamp(p*1.3-noise(i)*.35);const x=165+(i%5)*187+(1-q)*(noise(i+10)-.5)*125,y=470+Math.floor(i/5)*200+(1-q)*(noise(i+40)-.5)*180;return <PathCell key={i} x={x} y={y} t={t+i} variant={i%3} scale={.67}/>})}</g>}
 {kind==='compare'&&<g><path d="M540 420V1250" stroke="#b0d9d6" opacity=".2" strokeDasharray="8 12" strokeWidth="3"/>{[0,1].map(side=><g key={side} transform={`translate(${side?795:285} 0)`}>{Array.from({length:15},(_,i)=>{const a=i*.52+t*.5,x=Math.sin(a)*116,y=500+i*43;return <g key={i}><path d={`M${x} ${y}H${-x}`} stroke={i%5===side?'#ffc78c':'#91b5ca'} strokeWidth="6"/><circle cx={x} cy={y} r="9" fill="#6dd9ce"/><circle cx={-x} cy={y} r="9" fill="#b59cfa"/></g>})}<text y="1260" textAnchor="middle" fill="#c7eee6" fontSize="28">{side?'ESPECIE EMPARENTADA':'T. DOHRNII'}</text></g>)}</g>}
 {kind==='chromosome'&&<g>{[0,1,2].map(i=><g key={i} transform={`translate(${225+i*315} ${760+Math.sin(t*.8+i)*18}) rotate(${-14+i*14}) scale(${.85+i*.09})`}><path d="M-73 -225Q-12 -110 0 0Q9 100 76 225 M73 -225Q12 -110 0 0Q-9 100 -76 225" stroke="#b497e1" strokeWidth="63" fill="none" strokeLinecap="round"/><path d="M-73 -225Q-12 -110 0 0Q9 100 76 225 M73 -225Q12 -110 0 0Q-9 100 -76 225" stroke="#e8d4ff" strokeWidth="12" opacity=".42" fill="none" strokeLinecap="round"/>{[[-73,-225],[73,-225],[-76,225],[76,225]].map(([x,y],j)=><circle key={j} cx={x} cy={y} r="24" fill="#eec688" stroke="#ffdfad" strokeWidth="3"/>)}</g>)}</g>}
 {kind==='human'&&<g><circle cx="540" cy="555" r="113" fill="#3a727b" stroke="#a5d5ce" strokeWidth="4"/><path d="M411 705Q540 675 669 705L780 1010L690 1048L650 910L655 1230L602 1430H555L540 1220L525 1430H478L425 1230L430 910L390 1048L300 1010Z" fill="#315d6c" stroke="#8cbeb9" strokeWidth="4"/>{Array.from({length:6},(_,i)=><circle key={i} cx={470+noise(i+11)*140} cy={790+noise(i+12)*300} r={13+4*Math.sin(t*2+i)} fill="#b2e6d6" opacity=".45"/>)}<circle cx="540" cy="920" r={150+Math.sin(t*1.5)*10} fill="none" stroke="#8cc8bf" strokeWidth="2" opacity=".4"/></g>}
 <g filter="url(#cine-soft)">{Array.from({length:12},(_,i)=><circle key={i} cx={(noise(i+200)*1080+t*(i%2?12:-8)+10800)%1080} cy={(noise(i+300)*1920-t*(9+noise(i+40)*8)+19200)%1920} r={4+noise(i+400)*9} fill="#c2eee2" opacity=".065"/>)}</g>
 <rect width="1080" height="1920" fill="url(#cine-vignette)"/>
 </svg>;
};
