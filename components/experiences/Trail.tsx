"use client";

import Link from "next/link";
import { useState } from "react";

const trails=[{name:"Crowders Summit Loop",miles:5.4,gain:2100,level:"Moderate",score:96},{name:"Stone Mountain Circuit",miles:4.6,gain:1650,level:"Hard",score:91},{name:"Lake Norman Shoreline",miles:3.2,gain:420,level:"Easy",score:86}];

export default function Trail(){
 const [level,setLevel]=useState("All");const [selected,setSelected]=useState(0);const shown=trails.filter(trail=>level==="All"||trail.level===level);
 return <main className="dx dx-trail"><header className="trail-landscape"><nav><Link href="/">RIDGELINE</Link><span>NC TRAIL CONDITIONS</span><button>Saved hikes</button></nav><div className="mountain mountain-back"/><div className="mountain mountain-front"/><div className="trail-weather"><span>72°F</span><b>CLEAR UNTIL 4PM</b></div><div className="trail-title"><p>TRAIL 014 / CROWDERS</p><h1>Find your<br/>way up.</h1><div className="difficulty-switch">{["All","Easy","Moderate","Hard"].map(name=><button className={level===name?"active":""} onClick={()=>setLevel(name)} key={name}>{name}</button>)}</div></div></header>
 <section className="trail-profile"><div><span>0 MI</span><svg viewBox="0 0 700 130" preserveAspectRatio="none"><polyline points="0,115 75,102 150,78 220,93 300,42 370,70 450,25 540,48 620,18 700,8"/></svg><span>{trails[selected].miles} MI</span></div><aside><b>{trails[selected].gain.toLocaleString()} FT</b><span>ELEVATION GAIN</span><b>2H 48M</b><span>EST. TIME</span></aside></section>
 <section className="trail-list"><header><p>MATCHED TO YOUR PACE</p><h2>{level === "All" ? "Three ways outside." : `${level} trails.`}</h2></header><div>{shown.map((trail,index)=><article className={trails[selected].name===trail.name?"selected":""} onClick={()=>setSelected(trails.indexOf(trail))} key={trail.name}><div className={`trail-thumb trail-thumb-${index}`}><span>{trail.score}</span></div><h3>{trail.name}</h3><b>{trail.level} · {trail.miles} mi · {trail.gain.toLocaleString()} ft</b><p>Current conditions are dry with clear visibility through late afternoon.</p><button>View route</button></article>)}</div></section><footer><span>RIDGELINE trail explorer</span><span>Weather is demonstration data</span></footer></main>;
}
