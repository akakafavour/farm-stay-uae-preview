import {Header,Footer} from "../../components/Chrome";
import {FARMS,wa} from "../../lib/data";
const rules=[
["How prices work","Prices are for the whole farm, not per person. They depend on the day — weekday or weekend — and on whether you stay overnight. Whole farms start from AED 1,000. Send your date and group size and we reply with the exact price and what is included."],
["Check-in and check-out","Check-in from 3pm. Check-out between 11am and 12pm."],
["Security deposit","A refundable security deposit of AED 1,000 applies."],
["Extra guests and events","Extra guests above a farm's limit are about AED 100 each. A celebration or event at Farmhouse 4 in Al Khatim is AED 3,500. Larger events elsewhere are priced on WhatsApp — tell us your group size and we will quote it properly."],
["Location","The exact location is sent once your booking is confirmed. The farms are in Al Khatim, Ajban and Al Bahyah, about 45 minutes from Abu Dhabi city."],
["Privacy","You book the whole farm. The pool, garden and house are only for you and your guests."],
];
export default function Prices(){return <><Header/><main className="wrap" style={{paddingTop:48,paddingBottom:64,maxWidth:920}}>
<h1 style={{fontSize:"clamp(40px,6vw,68px)"}}>Prices &amp; rules, in the open.</h1>
<p style={{fontSize:18}}>Starting prices for all 13 farms, for the whole farm. Your date decides the exact price.</p>
<div style={{background:"#fff",borderRadius:18,padding:24,marginTop:24}}>
{FARMS.map(f=><div key={f.name} style={{display:"flex",justifyContent:"space-between",gap:16,padding:"13px 0",borderBottom:"2px solid #f0e6d2",flexWrap:"wrap"}}>
<span><strong>{f.name}</strong> · {f.area}</span><strong>from AED {f.from.toLocaleString()}</strong></div>)}
</div>
<div style={{display:"grid",gap:14,marginTop:28}}>
{rules.map(([t,b])=><details key={t}><summary>{t}</summary><p>{b}</p></details>)}
</div>
<p style={{marginTop:28}}><a className="btn green" href={wa("Hello Farm Stay UAE, I would like to check a date and price.")}>Check my date and price</a></p>
</main><Footer/></>}
