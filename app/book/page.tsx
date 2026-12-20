import {Header,Footer} from "../../components/Chrome";
import Checker from "../../components/Checker";
export default function Book(){return <><Header/><main style={{background:"#171310",color:"#fbf7ee"}}>
<div className="wrap" style={{paddingTop:52,paddingBottom:64,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(300px,100%),1fr))",gap:34,alignItems:"start"}}>
<div><h1 style={{fontSize:"clamp(40px,6vw,68px)"}}>Send the date. We reply with what is free.</h1>
<p style={{fontSize:18,maxWidth:520}}>Tell us the area, date, group size and whether it is day use or overnight. We reply on WhatsApp with availability, the exact price and what is included.</p>
<p>13 farms in Al Khatim, Al Bahyah and Ajban · Whole farm from AED 1,000 · Check-in 3pm · Nothing is booked until we confirm.</p>
<img src="/images/pool2.jpg" alt="Private farm pool" style={{width:"100%",height:380,objectFit:"cover",borderRadius:20,marginTop:18}}/></div>
<Checker dark/>
</div></main><Footer/></>}
