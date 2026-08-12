"use client";

import Link from "next/link";
import { useState } from "react";

const shows=[{artist:"DREAMVILLE SUMMER STAGE",date:"AUG 22",venue:"Red Hat Amphitheater",price:54,genre:"Hip-hop"},{artist:"SZA — SOS DELUXE",date:"SEP 04",venue:"PNC Music Pavilion",price:89,genre:"R&B"},{artist:"JID + EARTHGANG",date:"SEP 18",venue:"The Ritz",price:42,genre:"Hip-hop"},{artist:"VICTORIA MONÉT",date:"OCT 02",venue:"The Fillmore",price:61,genre:"R&B"}];

export default function Concert(){
 const [genre,setGenre]=useState("All");const [saved,setSaved]=useState<string[]>([]);const shown=shows.filter(show=>genre==="All"||show.genre===genre);
 return <main className="dx dx-concert"><nav className="concert-nav"><Link href="/">LOUDER</Link><span>RALEIGH · 50 MILES</span><button>My nights {saved.length}</button></nav><header className="concert-hero"><p>FRI / AUG 22 / 8PM</p><h1>DREAMVILLE<br/><i>SUMMER</i> STAGE</h1><div><span>RALEIGH, NC</span><span>FROM $54</span><b>13 ARTISTS</b></div></header>
 <section className="concert-discover"><header><div><p>DISCOVER NEARBY</p><h2>Make some noise.</h2></div><div className="genre-switch">{["All","Hip-hop","R&B"].map(name=><button className={genre===name?"active":""} onClick={()=>setGenre(name)} key={name}>{name}</button>)}</div></header><div className="event-ledger">{shown.map((show,index)=><article key={show.artist}><time><b>{show.date.split(" ")[1]}</b>{show.date.split(" ")[0]}</time><span>0{index+1}</span><div><small>{show.genre} · {show.venue}</small><h3>{show.artist}</h3></div><strong>FROM ${show.price}</strong><button onClick={()=>setSaved(items=>items.includes(show.artist)?items.filter(i=>i!==show.artist):[...items,show.artist])}>{saved.includes(show.artist)?"SAVED ✓":"SAVE DATE"}</button></article>)}</div></section><footer><span>LOUDER live discovery</span></footer></main>;
}
