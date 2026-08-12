"use client";

import Link from "next/link";
import { useState } from "react";

const spots=[{name:"F.D. Bluford Library",meta:"Quiet · 18 outlets",crowd:28,score:96},{name:"GCB Room 214",meta:"Low noise · whiteboard",crowd:52,score:91},{name:"Student Center Loft",meta:"Social · open late",crowd:75,score:84}];

export default function Study(){
 const [selected,setSelected]=useState(0);const [quiet,setQuiet]=useState(true);const [outlets,setOutlets]=useState(true);
 return <main className="dx dx-study"><div className="campus-map"><div className="campus-roads"/><button onClick={()=>setSelected(0)} className={`campus-building lib ${selected===0?"selected":""}`}>LIBRARY</button><button onClick={()=>setSelected(1)} className={`campus-building gcb ${selected===1?"selected":""}`}>GCB</button><button onClick={()=>setSelected(2)} className={`campus-building sc ${selected===2?"selected":""}`}>STUDENT<br/>CENTER</button><i className="you-are-here">YOU</i></div>
 <nav className="study-nav"><Link href="/">SPOT / NCAT</Link><span>Campus is 34% busy</span></nav><section className="study-filters"><button className={quiet?"active":""} onClick={()=>setQuiet(!quiet)}>Quiet</button><button className={outlets?"active":""} onClick={()=>setOutlets(!outlets)}>Outlets</button><button>Open after 8</button><button>Group room</button></section>
 <section className="study-drawer"><header><p>BEST RIGHT NOW</p><h1>{spots[selected].name}</h1><span>{spots[selected].meta}. Ranked from crowd, Wi-Fi, outlets, and student notes.</span></header><div>{spots.map((spot,index)=><article className={selected===index?"selected":""} onClick={()=>setSelected(index)} key={spot.name}><span className={`occupancy occupancy-${index}`}><i/></span><div><h2>{spot.name}</h2><b>{spot.meta}</b><p>{spot.crowd}% occupied now</p></div><strong>{spot.score}</strong></article>)}</div><aside className="spot-detail"><b>{spots[selected].crowd}%</b><span>OCCUPIED</span><button>Route me there</button></aside></section>
 </main>;
}
