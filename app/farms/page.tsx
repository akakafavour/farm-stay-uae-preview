import {Header,Footer} from "../../components/Chrome";
import {FARMS,wa} from "../../lib/data";
export default function Farms(){return <><Header/><main className="wrap" style={{paddingTop:48,paddingBottom:64}}>
<h1 style={{fontSize:"clamp(40px,6vw,68px)",maxWidth:820}}>Twelve farms. Your date decides.</h1>
<p style={{maxWidth:680,fontSize:18}}>Every farm is booked whole, with its own private pool. Prices below are starting prices for the whole farm — your exact price depends on the day and whether you stay overnight.</p>
{["Al Khatim","Al Bahyah","Ajban"].map(area=><section key={area} style={{marginTop:44}}>
<h2 style={{fontSize:38}}>{area} <span lang="ar" style={{color:"#b4552d"}}>{FARMS.find(f=>f.area===area)?.ar}</span></h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(280px,100%),1fr))",gap:20,marginTop:20}}>
{FARMS.filter(f=>f.area===area).map(f=><article key={f.name} style={{background:"#fff",borderRadius:18,overflow:"hidden"}}>
<img src={f.img} alt={f.name} style={{width:"100%",height:280,objectFit:"cover"}}/>
<div style={{padding:22}}><h3 style={{fontSize:26}}>{f.name}</h3><p>{f.note}</p>
<p style={{fontWeight:900}}>From AED {f.from.toLocaleString()} whole farm</p>
<a className="btn dark" href={wa(`Hello Farm Stay UAE, is ${f.name.split(",")[0]} in ${f.area} free on my date?`)}>Ask on WhatsApp</a></div></article>)}
</div></section>)}
</main><Footer/></>}
