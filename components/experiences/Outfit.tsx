"use client";

import Link from "next/link";
import { useState } from "react";

const looks = [
  { name:"Rain, refined", pieces:"Oxford shirt · Navy trouser · Field jacket", weather:"68° / RAIN", className:"" },
  { name:"Clean commute", pieces:"Knit polo · Pleated pant · Mac coat", weather:"61° / WIND", className:"look-wind" },
  { name:"Friday light", pieces:"White tee · Wide denim · Overshirt", weather:"74° / CLEAR", className:"look-clear" },
];

export default function Outfit() {
  const [look, setLook] = useState(0);
  const [closet, setCloset] = useState(false);
  return <main className={`dx dx-outfit ${looks[look].className}`}>
    <header className="fashion-mast"><Link href="/">FORM / 04</Link><p>DIGITAL WARDROBE</p><span>{looks[look].weather}</span></header>
    <section className="fashion-hero"><div className="fashion-title"><small>OUTFIT OF THE DAY</small><h1>{looks[look].name.split(",")[0].toUpperCase()},<br /><i>{looks[look].name.split(",")[1] ?? "today."}</i></h1><p>Built from your closet for the current weather and the pieces you have ignored lately.</p><div className="weather-switch">{looks.map((item,index)=><button className={look===index?"active":""} onClick={()=>setLook(index)} key={item.weather}>{item.weather}</button>)}</div></div><div className="fashion-model"><i /><span>LOOK 0{look+1}</span></div><aside><b>03 PIECES</b><p>{looks[look].pieces}</p><em>{[93,88,91][look]}% MATCH</em></aside></section>
    <section className="closet-strip"><header><div><span>YOUR CLOSET</span><h2>Recently ignored.</h2></div><button onClick={()=>setCloset(!closet)}>{closet?"Hide closet":"Open closet"}</button></header><div className={closet?"open":""}>{["Linen shirt","Navy mac","Grey loafer","Wide denim"].map((item,index)=><article key={item}><div className={`closet-piece piece-${index}`} /><span>{item}</span><small>{14+index*8} days ago</small></article>)}</div></section>
  </main>;
}
