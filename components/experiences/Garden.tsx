"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const habits=[{name:"Read for 20 minutes",xp:18},{name:"Walk outside",xp:15},{name:"Review tomorrow",xp:12},{name:"Drink water",xp:10}];

export default function Garden(){
 const [done,setDone]=useState<number[]>([0,1]);const xp=useMemo(()=>done.reduce((sum,index)=>sum+habits[index].xp,0),[done]);
 return <main className="dx dx-garden"><header className="garden-top"><Link href="/">little plot</Link><div><span>Day 12 streak</span><b>{1480+xp} XP</b><button>Garden log</button></div></header>
 <section className="garden-world"><div className="garden-sky"><i className="garden-sun"/><span className="cloud one"/><span className="cloud two"/></div><div className="garden-ground"><div className="plant-bed">{["seed","sprout","flower","cactus","herb","tree"].map((plant,index)=><i className={`plant ${plant} ${done.length>index?"grown":""}`} key={plant}><b>{done.length>index?"✓":"+"}</b></i>)}</div></div><div className="garden-level"><span>GARDEN LEVEL 07 · {xp} XP TODAY</span><i><b style={{width:`${72+done.length*5}%`}}/></i></div></section>
 <aside className="garden-quests"><p>TODAY&apos;S QUESTS</p><h1>Small things<br/>grow here.</h1><div className="daily-progress"><b>{done.length}/{habits.length}</b><span>completed today</span></div><div>{habits.map((habit,index)=><article className={done.includes(index)?"done":""} key={habit.name}><button onClick={()=>setDone(items=>items.includes(index)?items.filter(i=>i!==index):[...items,index])}>{done.includes(index)?"✓":"○"}</button><div><h2>{habit.name}</h2><p>{done.includes(index)?"Complete — your garden grew.":"Tap when you finish this habit."}</p></div><span>+{habit.xp} XP</span></article>)}</div><section className="plant-unlock"><span>NEXT UNLOCK</span><b>Blue hydrangea</b><i><b style={{width:`${Math.min(100,xp)}%`}}/></i></section></aside>
 </main>;
}
