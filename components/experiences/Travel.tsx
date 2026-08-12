"use client";

import Link from "next/link";
import { useState } from "react";

const days=[{title:"Alfama on foot",meta:"5 stops · $86",note:"Coffee at Copenhagen, São Jorge, a tile workshop, and sunset at Portas do Sol."},{title:"Belém by the river",meta:"4 stops · $102",note:"Early tram, Jerónimos, pastéis, MAAT, and a slow dinner near the waterfront."},{title:"Sintra day line",meta:"3 stops · $118",note:"First train out, Pena Palace, the old center, then a flexible return window."},{title:"Markets and light",meta:"4 stops · $74",note:"Feira da Ladra, Graça lunch, photography walk, and a final neighborhood dinner."}];

export default function Travel(){
 const [active,setActive]=useState(0);const [saved,setSaved]=useState(false);const [budget,setBudget]=useState(1400);
 return <main className="dx dx-travel"><header className="travel-cover"><nav><Link href="/">WAYFARE</Link><button onClick={()=>setSaved(!saved)}>{saved?"Trip saved ✓":"Save trip"}</button></nav><div><p>04 DAYS / PORTUGAL</p><h1>LIS<br/>BOA</h1><span>38.7223° N, 9.1393° W</span></div><aside><b>${budget.toLocaleString()}</b><span>TRIP BUDGET</span><b>12</b><span>PLANNED STOPS</span></aside></header>
 <section className="travel-planner-ui"><aside><p>YOUR TRIP</p><h2>Four days between light and tile.</h2><label>BUDGET <strong>${budget}</strong><input type="range" min="800" max="2400" step="50" value={budget} onChange={e=>setBudget(Number(e.target.value))}/></label><div>{days.map((day,index)=><button className={active===index?"active":""} onClick={()=>setActive(index)} key={day.title}><span>0{index+1}</span>{day.title}</button>)}</div></aside>
 <article className="day-detail"><header><span>DAY 0{active+1}</span><b>{days[active].meta}</b></header><div className={`travel-photo travel-photo-${active%3}`}/><h2>{days[active].title}</h2><p>{days[active].note}</p><ol>{["09:00 · First stop","12:30 · Local lunch","16:00 · Flexible discovery","20:15 · Dinner table"].map(item=><li key={item}>{item}</li>)}</ol></article>
 <aside className="trip-budget"><h3>Budget board</h3><div><span>Stay</span><b>$620</b></div><div><span>Food</span><b>$248</b></div><div><span>Transit</span><b>$96</b></div><div><span>Tickets</span><b>$150</b></div><i><b style={{width:`${Math.min(100,1114/budget*100)}%`}}/></i><strong>${Math.max(0,budget-1114)} buffer</strong></aside></section><footer><span>WAYFARE trip journal</span></footer></main>;
}
