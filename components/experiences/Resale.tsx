"use client";

import Link from "next/link";
import { useState } from "react";

const items=[{name:"Avirex varsity jacket",price:68,match:94,market:"Depop"},{name:"Schott leather racer",price:112,match:91,market:"eBay"},{name:"Wilson racing jacket",price:54,match:88,market:"Poshmark"},{name:"Marlboro moto coat",price:86,match:84,market:"Grailed"},{name:"Vintage café racer",price:73,match:81,market:"Depop"},{name:"Brown panel jacket",price:49,match:78,market:"eBay"}];

export default function Resale(){
 const [max,setMax]=useState(120);const [saved,setSaved]=useState<number[]>([]);const [sort,setSort]=useState<"match"|"price">("match");const shown=[...items].filter(i=>i.price<=max).sort((a,b)=>sort==="match"?b.match-a.match:a.price-b.price);
 return <main className="dx dx-resale"><nav className="resale-nav"><Link href="/">FOUND / AGAIN</Link><div>Women　Men　Designers　Saved ({saved.length})</div></nav><header className="resale-head"><div><p>VISUAL RESALE SEARCH</p><h1>Find the one<br/>you missed.</h1></div><div className="resale-upload"><div className="mini-jacket"/><span>REFERENCE LOADED</span><button>Replace image</button></div></header>
 <section className="resale-body"><aside className="reference-card"><span>SEARCH CONTROLS</span><div className="jacket reference-jacket"/><h2>Vintage brown racing jacket</h2><label>MAX PRICE <b>${max}</b><input type="range" min="40" max="160" value={max} onChange={e=>setMax(Number(e.target.value))}/></label><div className="market-toggles"><button>All sizes</button><button>Good+</button><button>Brown</button></div></aside>
 <section className="resale-market"><header><span>{shown.length} visual matches</span><select aria-label="Sort listings" value={sort} onChange={e=>setSort(e.target.value as "match"|"price")}><option value="match">Sort: similarity</option><option value="price">Sort: price</option></select></header><div>{shown.map((item,index)=><article key={item.name}><div className={`jacket jacket-${index%3}`}><b>{item.match}%</b></div><h2>{item.name}</h2><span>${item.price} · {item.market}</span><button onClick={()=>setSaved(list=>list.includes(index)?list.filter(i=>i!==index):[...list,index])}>{saved.includes(index)?"♥ Saved":"♡ Save"}</button></article>)}</div></section></section><footer><span>Curated marketplace demonstration</span></footer></main>;
}
