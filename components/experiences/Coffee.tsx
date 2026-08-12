"use client";

import Link from "next/link";
import { useState } from "react";

const cafes=[{name:"Night Swim Coffee",wifi:4.9,outlets:18,noise:"LOW",distance:9},{name:"The Hobbyist",wifi:4.7,outlets:12,noise:"MED",distance:13},{name:"Not Just Coffee",wifi:4.6,outlets:9,noise:"LOW",distance:15}];

export default function Coffee(){
 const [selected,setSelected]=useState(0);const [mode,setMode]=useState("Focus");const cafe=cafes[selected];
 return <main className="dx dx-coffee"><header className="coffee-head"><Link href="/">THE WORK CUP</Link><span>CHARLOTTE FIELD GUIDE / 2026</span><button>Issue<br/>No. 08</button></header>
 <section className="coffee-feature"><div className="coffee-art"><div className="coffee-cup"><i/></div><span>BEST {mode.toUpperCase()} MATCH</span></div><div className="coffee-copy"><p>{cafe.distance} MINUTES AWAY</p><h1>{cafe.name.split(" ").slice(0,-1).join(" ")}<br/><i>{cafe.name.split(" ").slice(-1)}.</i></h1><blockquote>“Long tables, quiet afternoons, and enough outlets to stay awhile.”</blockquote><div className="work-mode">{["Focus","Meeting","Quick stop"].map(name=><button className={mode===name?"active":""} onClick={()=>setMode(name)} key={name}>{name}</button>)}</div><div className="coffee-facts"><span>WI-FI <b>{cafe.wifi}</b></span><span>OUTLETS <b>{cafe.outlets}</b></span><span>NOISE <b>{cafe.noise}</b></span></div></div></section>
 <section className="coffee-ledger"><h2>Choose a table</h2>{cafes.map((item,index)=><article className={selected===index?"selected":""} onClick={()=>setSelected(index)} key={item.name}><b>{String(index+1).padStart(2,"0")}</b><h3>{item.name}</h3><span>{item.distance} min away</span><p>{item.outlets} outlets · Wi-Fi {item.wifi} · {item.noise.toLowerCase()} noise</p><strong>→</strong></article>)}</section><footer><span>Independent café field notes</span></footer></main>;
}
