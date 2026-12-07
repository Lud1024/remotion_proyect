import React from 'react';
const clamp=(p:number)=>Math.max(0,Math.min(1,p));
const rnd=(n:number)=>{const a=Math.sin(n*127.1+19.5)*43758.5453;return a-Math.floor(a)};
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
const Label:React.FC<{x:number;y:number;children:React.ReactNode;amber?:boolean}>=({x,y,children,amber})=><text x={x} y={y} textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="35" fontWeight="800" letterSpacing="1.3" fill={amber?'#ffd28d':'#bce8dc'}>{children}</text>;
const Starfield:React.FC<{t:number}>=({t})=><g>{Array.from({length:135},(_,i)=><circle key={i} cx={(rnd(i+11)*1080+t*(i%3-1)*.5+1080)%1080} cy={rnd(i+151)*1920} r={.6+rnd(i+510)*1.8} fill="#e1edff" opacity={.14+rnd(i)*.65}/>)}</g>;
const Lander:React.FC<{x:number;y:number;s:number;t:number;angle?:number;engine?:boolean}>=({x,y,s,t,angle=0,engine=false})=><g transform={'translate('+x+' '+y+') rotate('+angle+') scale('+s+')'}>
 {engine&&<g opacity={.57+.12*Math.sin(t*19)}><path d="M-23 122 L-44 192 L-14 169 L0 234 L15 169 L44 192 L23 122Z" fill="url(#plume)"/><path d="M-12 126 L0 190 L12 126Z" fill="#fff1cb" opacity=".38"/></g>}
 <path d="M-103 63 L-189 170 L-215 178 M103 63 L189 170 L215 178 M-85 98 L-119 178 M85 98 L119 178" fill="none" stroke="#d8c4a1" strokeWidth="10" strokeLinejoin="round"/><path d="M-106 70L-160 170 M106 70L160 170" stroke="#878478" strokeWidth="4" fill="none"/>
 {[-195,195,-120,120].map((a,i)=><ellipse key={i} cx={a} cy={i<2?181:185} rx="27" ry="7" fill="#bfb5a2" stroke="#e7d9c0" strokeWidth="2"/>)}
 <path d="M-110 -10 L110 -10 L142 28 L117 111 L-117 111 L-142 28Z" fill="url(#gold)" stroke="#b68a4b" strokeWidth="3"/>
 {Array.from({length:13},(_,i)=><path key={i} d={'M'+(-118+i*19)+' 21 l'+(12*Math.sin(i))+' 86'} stroke={i%2?'#f4d894':'#83552e'} strokeWidth="2" opacity=".45"/>)}
 <path d="M-33 111 L-24 132 H24 L33 111Z" fill="#555a60" stroke="#a5a6a0" strokeWidth="3"/>
 <path d="M-92 -119 L-42 -169 L47 -165 L105 -109 L112 -24 L63 11 L-70 11 L-112 -27Z" fill="url(#metal)" stroke="#d3d7d0" strokeWidth="3"/>
 <path d="M-92 -119 L-111 -28 L-70 11 L-50 -69Z M105 -109 L112 -24 L63 11 L49 -70Z" fill="#717e83" opacity=".83"/>
 <path d="M-48 -109 L-10 -130 L-17 -56 L-60 -72Z M48 -109 L10 -130 L17 -56 L60 -72Z" fill="#122a38" stroke="#a8c0c6" strokeWidth="3"/>
 <path d="M-33 -113 L-17 -119 L-22 -85Z M33 -113 L17 -119 L22 -85Z" fill="#79a7b5" opacity=".48"/>
 <rect x="-21" y="-41" width="42" height="45" rx="4" fill="#56616a" stroke="#c1c8ca" strokeWidth="2"/>
 <path d="M-83 -123L-128 -191 M81 -126L128 -180 M-128 -191l-12 -33 M128 -180l20 -27" stroke="#c7d2d3" strokeWidth="4" fill="none"/>
 <g transform="translate(127 -185) rotate(35)"><ellipse rx="43" ry="12" fill="#c7c3b6" stroke="#e2e3d5" strokeWidth="2"/><path d="M-33 0 Q0 29 33 0 M0 0V-24" fill="none" stroke="#777e7f" strokeWidth="3"/></g>
 <path d="M-112 -49h-30v-17h30 M112 -49h30v-17h-30" fill="#9da4a2" stroke="#e2e1d0" strokeWidth="2"/>
 </g>;
const Moon:React.FC<{y:number;t:number;close?:boolean}>=({y,t,close=false})=><g>
 <path d={'M-100 '+(y+155)+' Q540 '+(y-200)+' 1180 '+(y+155)+' V1920H-100Z'} fill="url(#regolith)" stroke="#777f86" strokeWidth="2"/>
 {Array.from({length:48},(_,i)=>{const x=rnd(i+5)*1200-60,yy=y+175+rnd(i+205)*660;const r=(6+rnd(i+105)*47)*(close?1.7:1);return <g key={i} transform={'translate('+((x+t*(close?2:.3)+1200)%1200-60)+' '+yy+')'} opacity={.22+rnd(i+55)*.32}><ellipse rx={r} ry={r*.31} fill="#10161c" stroke="#6c7479" strokeWidth="2"/><path d={'M'+(-r*.83)+' '+(r*.1)+' Q0 '+(r*.45)+' '+(r*.83)+' '+(r*.1)} stroke="#a9a9a3" strokeWidth="2.5" fill="none"/></g>})}
 {close&&Array.from({length:18},(_,i)=><path key={i} d={'M'+(rnd(i+120)*1080)+' '+(y+250+rnd(i+200)*590)+' l18 -16 23 6 9 14 -50 1Z'} fill="#575c60" opacity=".67"/>)}
 </g>;
const Panel:React.FC<{alarm?:string;t:number}>=({alarm,t})=><g transform="translate(118 435)">
 <rect width="844" height="858" rx="32" fill="#1b2327" stroke="#697980" strokeWidth="5"/>
 <rect x="40" y="38" width="764" height="780" rx="16" fill="#0b1114" stroke="#3c494d" strokeWidth="3"/>
 {[[64,60],[780,60],[64,798],[780,798]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="9" fill="#727b78"/><path d={'M'+(x-5)+' '+y+'h10'} stroke="#14191a" strokeWidth="2"/></g>)}
 <text x="422" y="110" fill="#a9b8b4" fontFamily="monospace" fontSize="29" textAnchor="middle" letterSpacing="3">GUIDANCE COMPUTER</text>
 {['PROG','VERB','NOUN'].map((name,i)=><g key={name} transform={'translate('+(87+i*235)+' 150)'}><text x="94" y="0" fill="#839a94" fontFamily="monospace" fontSize="26" textAnchor="middle">{name}</text><rect y="15" width="188" height="78" rx="5" fill="#061d17" stroke="#426355" strokeWidth="2"/><text x="94" y="75" textAnchor="middle" fontFamily="monospace" fontSize="59" fill="#96f2a8">{i===0?'63':i===1?'06':'62'}</text></g>)}
 {[0,1,2].map((i)=><g key={i} transform={'translate(90 '+(272+i*95)+')'}><rect width="664" height="77" rx="5" fill="#041b13" stroke="#355c4b" strokeWidth="2"/><text x="332" y="57" fontFamily="monospace" textAnchor="middle" fontSize="57" letterSpacing="15" fill={alarm&&i===0?'#ffcf85':'#91eba3'}>{alarm&&i===0?alarm:['+00541','+00138','+00072'][i]}</text></g>)}
 {Array.from({length:15},(_,i)=><g key={i} transform={'translate('+(108+i%5*130)+' '+(586+Math.floor(i/5)*68)+')'}><rect width="108" height="49" rx="6" fill="#2b373b" stroke="#758383" strokeWidth="2"/><text x="54" y="33" fontSize="24" fontFamily="monospace" fill="#d3dad4" textAnchor="middle">{['VERB','NOUN','+','-','ENTR','7','8','9','CLR','PRO','4','5','6','KEY','RSET'][i]}</text></g>)}
 {alarm&&<g opacity={.67+.33*Math.sin(t*6)**2}><rect x="220" y="-54" width="404" height="48" rx="5" fill="#50351a" stroke="#eeb568" strokeWidth="3"/><text x="422" y="-20" textAnchor="middle" fontFamily="monospace" fontSize="29" fill="#ffe0ab">PROGRAM ALARM</text></g>}
 </g>;
const Circuit:React.FC<{t:number;mode:string;p:number}>=({t,mode,p})=><g>
 <rect x="115" y="435" width="850" height="880" rx="35" fill="#122921" stroke="#6a8f78" strokeWidth="3"/>
 {Array.from({length:70},(_,i)=>{const x=150+rnd(i+50)*730,y=470+rnd(i+150)*780;return <path key={i} d={'M'+x+' '+y+'h'+(rnd(i+250)*70-35)+'v'+(rnd(i+350)*95-45)} fill="none" stroke="#b1b77b" strokeWidth="2" opacity=".27"/>})}
 {mode==='memory'?<>{Array.from({length:18},(_,row)=><g key={row}>{Array.from({length:14},(_,col)=><g key={col} transform={'translate('+(176+col*56)+' '+(505+row*41)+')'}><circle r="12" fill="#101419" stroke="#c6b08b" strokeWidth="5"/><path d="M-17 15L17 -15" stroke="#b38043" strokeWidth="2" opacity=".8"/></g>)}</g>)}<Label x={540} y={1260}>2 048 PALABRAS</Label></>:<>{Array.from({length:9},(_,i)=><g key={i} transform={'translate('+(195+i%3*240)+' '+(500+Math.floor(i/3)*230)+')'}><rect width="175" height="150" rx="10" fill="#0c1418" stroke="#a7b2a2" strokeWidth="3"/>{Array.from({length:7},(_,j)=><g key={j}><path d={'M-17 '+(16+j*20)+'H0 M175 '+(16+j*20)+'h17'} stroke="#c3b99d" strokeWidth="3"/></g>)}<circle cx="20" cy="20" r="5" fill="#a0eac6" opacity={.45+.5*Math.sin(t*2+i)**2}/><text x="87" y="86" textAnchor="middle" fontFamily="monospace" fontSize="22" fill="#9cae9f">AGC</text></g>)}</>}
 </g>;
const Flow:React.FC<{kind:string;p:number;t:number}>=({kind,p,t})=>{
 const recovering=kind==='recover',traffic=['traffic','overload'].includes(kind),priority=kind==='priority'||recovering;const labels=traffic?['RADAR','SOLICITUDES','COMPUTADORA']:priority?['GUIADO Y CONTROL','TAREAS SECUNDARIAS',recovering?'RECUPERACIÓN':'EN ESPERA']:['SENSORES','NAVEGACIÓN','MOTOR'];
 return <g>{labels.map((label,i)=>{const y=465+i*270;const inactive=recovering&&i===1&&p>.35;return <g key={label} opacity={inactive?.22:1}><rect x="175" y={y} width="730" height="168" rx="20" fill="#111f29" stroke={traffic&&i===2?'#e5a967':priority&&i===0?'#91e9b3':'#587a85'} strokeWidth="4"/><text x="540" y={y+60} fontFamily="Arial" fontWeight="800" fontSize="38" fill={traffic&&i===2?'#ffce8e':'#cce6e0'} textAnchor="middle">{label}</text>{Array.from({length:10},(_,j)=><rect key={j} x={236+j*61} y={y+95} width="48" height="18" rx="4" fill={inactive?'#58626a':traffic&&i===2?'#de9858':'#8dcdb0'} opacity={.2+.7*Math.sin(t*3+j+i)**2}/>)}{i<2&&<path d={'M540 '+(y+171)+'v90'} stroke="#6c9a9f" strokeWidth="4" strokeDasharray="8 12"/>}</g>})}
 {traffic&&Array.from({length:12},(_,i)=><circle key={i} cx={540+Math.sin(i*3+t)*28} cy={650+((i*67+t*170)%620)} r="7" fill="#ffba76" opacity=".7"/>)}
 {recovering&&p>.35&&<><path d="M250 760L830 875" stroke="#e9a27b" strokeWidth="6"/><Label x={540} y={1320}>TAREAS CRÍTICAS RECUPERADAS</Label></>}
 </g>;
};
const Control:React.FC<{t:number}>=({t})=><g>
 <path d="M0 1010L1080 910V1920H0Z" fill="#0b131d"/>
 {Array.from({length:3},(_,row)=><g key={row}>{Array.from({length:3},(_,i)=><g key={i} transform={'translate('+(85+i*312)+' '+(450+row*245)+')'}><rect width="280" height="200" rx="9" fill="#222c34" stroke="#75818a" strokeWidth="3"/><rect x="17" y="16" width="246" height="118" fill="#10291f" stroke="#38564b" strokeWidth="2"/><path d={'M29 92 L65 91 90 '+(54+Math.sin(t+i+row)*16)+' 120 87 150 64 191 78 244 46'} stroke="#85d6ac" strokeWidth="2.5" fill="none"/>{Array.from({length:8},(_,j)=><circle key={j} cx={25+j*32} cy="167" r="6" fill={j===row?'#f2bd82':'#8eaca2'} opacity=".7"/>)}</g>)}</g>)}
 {[0,1,2].map(i=><g key={i} transform={'translate('+(270+i*275)+' '+(1240+i%2*40)+')'}><path d="M-95 190Q-90 65 0 64Q90 65 95 190Z" fill="#0b1117" stroke="#414d57" strokeWidth="2"/><ellipse cy="10" rx="55" ry="66" fill="#1d242b"/><path d="M-50 6Q-60 -55 0 -65Q60 -55 50 6" stroke="#74828a" strokeWidth="8" fill="none"/><rect x="45" y="5" width="13" height="38" rx="5" fill="#8c9797"/></g>)}
 </g>;
export const Space:React.FC<{kind:string;local:number;duration:number;frame:number}>=({kind,local,duration,frame})=>{
 const p=clamp(local/Math.max(1,duration-1)),t=frame/30;
 const exterior=['descent','orbit','date','terrain','touchdown','surface','final'].includes(kind);
 const flow=['guidance','traffic','overload','priority','recover'].includes(kind);
 const panel=['cockpit','alarm','alarm2','question'].includes(kind);
 const hardware=['computer','memory','software','code'].includes(kind);
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" aria-hidden="true">
 <defs><linearGradient id="space" x1="0" y1="0" x2=".5" y2="1"><stop stopColor="#101d2d"/><stop offset=".55" stopColor="#040810"/><stop offset="1" stopColor="#06080d"/></linearGradient><linearGradient id="gold" x1="0" y1="0" x2="1" y2=".8"><stop stopColor="#f0d18f"/><stop offset=".3" stopColor="#a7793d"/><stop offset=".58" stopColor="#dcb774"/><stop offset="1" stopColor="#6d4c2c"/></linearGradient><linearGradient id="metal" x1="0" y1="0" x2="1" y2=".9"><stop stopColor="#f3f0dc"/><stop offset=".48" stopColor="#a5adb0"/><stop offset="1" stopColor="#394653"/></linearGradient><linearGradient id="regolith" x1="0" y1="0" x2=".15" y2="1"><stop stopColor="#a2a7a8"/><stop offset=".24" stopColor="#626c75"/><stop offset="1" stopColor="#1c242d"/></linearGradient><linearGradient id="plume" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffefc2" stopOpacity=".85"/><stop offset="1" stopColor="#e3b380" stopOpacity="0"/></linearGradient><radialGradient id="vignette"><stop offset=".45" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#00050e" stopOpacity=".72"/></radialGradient><radialGradient id="earth"><stop stopColor="#b4dbf1"/><stop offset=".62" stopColor="#4a91bc"/><stop offset="1" stopColor="#102b51"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="url(#space)"/><Starfield t={t}/>
 {exterior&&<><Moon y={kind==='orbit'?1420:kind==='terrain'||kind==='touchdown'||kind==='surface'?1080:1240-p*180} t={t} close={['terrain','touchdown','surface'].includes(kind)}/>
 {kind==='orbit'&&<><circle cx="775" cy="460" r="95" fill="url(#earth)"/><path d="M721 412Q743 390 776 420L803 411 830 441 802 465 771 448 754 475 731 455Z" fill="#7eae98" opacity=".8"/><ellipse cx="540" cy="1220" rx="445" ry="265" fill="none" stroke="#8eb0bc" strokeWidth="3" strokeDasharray="12 16" opacity=".5"/><g transform={'translate('+(250+p*480)+' '+(655+Math.sin(p*Math.PI)*65)+')'}><path d="M-60 -55 L38 -55 86 0 38 55H-60Z" fill="url(#metal)" stroke="#a5b4bb" strokeWidth="3"/><path d="M-60 -55L-90 -40V40L-60 55" fill="#75848a"/><path d="M86 0H120" stroke="#b1bdbd" strokeWidth="4"/></g></>}
 <Lander x={kind==='terrain'?mix(410,650,p):540+Math.sin(t*.4)*35} y={kind==='touchdown'?mix(650,882,p):kind==='surface'?890:kind==='final'?830:kind==='orbit'?965:mix(570,780,p)} s={kind==='orbit'?.68:kind==='final'?mix(1.1,.58,p):kind==='surface'?1.25:kind==='touchdown'?1.25:mix(1.05,1.22,p)} t={t} angle={kind==='terrain'?mix(-7,2,p):kind==='touchdown'||kind==='surface'||kind==='final'?0:Math.sin(t*.4)*5} engine={!['orbit','surface','final'].includes(kind)&&!(kind==='touchdown'&&p>.83)}/>
 {kind==='touchdown'&&p>.65&&Array.from({length:24},(_,i)=><ellipse key={i} cx={540+(rnd(i)-.5)*(180+(p-.65)*1000)} cy={1100+rnd(i+90)*45} rx={15+rnd(i+30)*46} ry="5" fill="#d3d0b9" opacity={.19*(1-p*.5)}/>)}
 {kind==='date'&&<Label x={540} y={420}>20 JULIO 1969</Label>}
 </>}
 {panel&&<Panel t={t} alarm={kind==='alarm'?'1202':kind==='alarm2'?(p<.48?'1202':'1201'):undefined}/>}
 {hardware&&<Circuit t={t} p={p} mode={kind==='memory'?'memory':'computer'}/>}
 {flow&&<Flow kind={kind} p={p} t={t}/>}
 {kind==='radar'&&<g><Lander x={440} y={830} s={1.55} t={t}/>{Array.from({length:5},(_,i)=><path key={i} d={'M660 '+(520-i*45)+'Q'+(770+i*45)+' '+(480-i*60)+' '+(810+i*40)+' '+(360-i*40)} fill="none" stroke="#8dd8c6" strokeWidth="3" opacity={.15+.45*Math.sin(t*2+i)**2}/>)}<Label x={540} y={1210}>RADAR DE ENCUENTRO</Label></g>}
 {(kind==='control'||kind==='silence')&&<Control t={t}/>}
 <rect width="1080" height="1920" fill="url(#vignette)"/>
 </svg>;
};
