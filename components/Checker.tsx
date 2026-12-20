"use client";
import {useState} from "react";
import {wa} from "../lib/data";
export default function Checker({dark=false}:{dark?:boolean}){
const [area,setArea]=useState("Any area");const [date,setDate]=useState("");const [guests,setGuests]=useState("");const [stay,setStay]=useState("Day use");
const today=new Date().toISOString().slice(0,10);
const msg=`Hello Farm Stay UAE, I would like to check a farm.\nArea: ${area}\nDate: ${date||"to confirm"}\nGuests: ${guests||"to confirm"}\nStay: ${stay}\nPlease tell me what is free, the price and what is included.`;
return <form onSubmit={e=>{e.preventDefault();window.open(wa(msg),"_blank")}} className={dark?"glass":""} style={{background:dark?undefined:"#fff",borderRadius:18,padding:24,display:"grid",gap:16,color:"#241a12"}} aria-label="Check a date">
<h3 style={{fontSize:28}}>Check your date</h3>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(150px,100%),1fr))",gap:12}}>
<div><label htmlFor="area">Area</label><select id="area" value={area} onChange={e=>setArea(e.target.value)}><option>Any area</option><option value="Al Khatim">Al Khatim (7 farms)</option><option value="Al Bahyah">Al Bahyah (5 farms)</option><option value="Ajban">Ajban (1 farm)</option></select></div>
<div><label htmlFor="date">Date</label><input id="date" type="date" min={today} value={date} onChange={e=>setDate(e.target.value)}/></div>
<div><label htmlFor="guests">Guests</label><input id="guests" type="number" min="1" inputMode="numeric" placeholder="e.g. 20" value={guests} onChange={e=>setGuests(e.target.value)}/></div>
<div><label htmlFor="stay">Day or night</label><select id="stay" value={stay} onChange={e=>setStay(e.target.value)}><option>Day use</option><option>Overnight</option></select></div>
</div>
<p aria-live="polite" style={{margin:0,fontSize:15,fontWeight:700}}>{area} · {date||"date to confirm"} · {guests?guests+" guests":"guests to confirm"} · {stay}</p>
<button className="btn green" type="submit">Send on WhatsApp</button>
<p style={{margin:0,fontSize:15,fontWeight:600,color:"#3d2c1e"}}>Opens WhatsApp with your details filled in. Nothing is booked until we confirm.</p>
</form>}
