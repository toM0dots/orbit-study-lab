import React,{useId} from 'react'
export function Emblem({large=false}){
 const id="o"+useId().replace(/\W/g,"")
 return <svg viewBox="0 0 120 110" aria-hidden="true" className={large?"mascot":"brand-img"}>
 <defs>
 <radialGradient id={id+"a"} cx="30%" cy="16%" r="90%">
 <stop stopColor="#e5fdff"/><stop offset=".26" stopColor="#8de3ff"/><stop offset=".5" stopColor="#49a9ff"/>
 <stop offset=".76" stopColor="#2475fc"/><stop offset=".94" stopColor="#3c45da"/><stop offset="1" stopColor="#7785ff"/></radialGradient>
 <linearGradient id={id+"b"} x1=".05" x2=".9" y1=".4" y2="1"><stop stopColor="#1c55ff"/><stop offset=".46" stopColor="#32bafe"/><stop offset=".7" stopColor="#c5ffff"/><stop offset="1" stopColor="#5165f5"/></linearGradient>
 <linearGradient id={id+"g"} x1="0" x2="0" y1="0" y2="1"><stop stopColor="white" stopOpacity=".88"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
 </defs>
 <g transform="rotate(-28 59 56)">
 <ellipse cx="59" cy="56" rx="56" ry="17.5" stroke={"url(#"+id+"b)"} strokeWidth="6" fill="none"/>
 <circle cx="59" cy="56" r="39" fill={"url(#"+id+"a)"}/>
 <ellipse cx="59" cy="37" rx="27" ry="17" fill={"url(#"+id+"g)"} opacity=".53"/>
 <path d="M3 56 a56 17.5 0 0 0 112 0" stroke="#fff" opacity=".8" strokeWidth="10" fill="none"/>
 <path d="M3 56 a56 17.5 0 0 0 112 0" stroke={"url(#"+id+"b)"} strokeWidth="6" fill="none"/>
 </g>
 {large&&<><g fill="#10347f"><ellipse cx="43" cy="49" rx="3.2" ry="6.6"/><ellipse cx="62" cy="46" rx="3.2" ry="6.6"/></g>
 <path d="M96 1Q97 10 105 11Q97 12 96 21Q94 12 86 11Q94 10 96 1" fill="#4d88ff"/>
 <path d="M16 24Q17 30 23 31Q17 32 16 38Q15 32 9 31Q15 30 16 24M102 70Q103 78 110 79Q103 80 102 88Q101 80 94 79Q101 78 102 70" fill="#78c9ff"/></>}
 </svg>
}

