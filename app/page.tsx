import {Footer,MobileMenu} from "../components/Chrome";
import {FARMS,AREAS,wa} from "../lib/data";
const AREA_IMG:Record<string,string>={"Al Khatim":"/images/night.jpg","Al Bahyah":"/images/pool2.jpg","Ajban":"/images/majlis.jpg"};
export default function Home(){return <><main>
{/* Hero: Homevia feel, not a copy — inset rounded frame on warm taupe, glass nav over the
    dusk photo, giant translucent word, small copy bottom-left, floating thumbs + real farm card right.
    No date checker / WhatsApp box in the hero; booking lives on /book/. */}
<section className="hv-shell">
<div className="hv-frame">
<img className="hv-photo" src="/images/hero.jpg" alt="Private pool at dusk, string lights on, at a Farm Stay UAE farm"/>
<div className="hv-shade"/>
<nav className="hv-nav" aria-label="Main">
<a className="hv-brand" href="/"><span className="hv-logo"><img src="/images/logo.png" alt=""/></span>Farm Stay UAE</a>
<span className="hv-links"><a href="/">Home</a><a href="/farms/">Farms</a><a href="/prices/">Prices &amp; rules</a><a href="/book/">Book</a></span>
<span className="hv-actions"><a className="hv-book" href="/book/">Book a visit ↗</a><MobileMenu/></span>
</nav>
<div className="hv-word" aria-hidden="true">Farm Stay</div>
<div className="hv-copy">
<h1>A whole farm, just for your family.</h1>
<p>13 private farms in Al Khatim, Ajban and Al Bahyah — each with its own pool, majlis and garden, and no other guests. Whole farm from <strong>AED 1,000</strong>.</p>
</div>
<p className="hv-proof">13 farms&nbsp;&nbsp;·&nbsp;&nbsp;3 areas&nbsp;&nbsp;·&nbsp;&nbsp;private pool each</p>
<div className="hv-float">
<img src="/images/night.jpg" alt="Farm pool lit up at night"/>
<img src="/images/majlis.jpg" alt="Majlis seating ready for guests"/>
<div className="hv-card">
<p className="hv-card-name">Farmhouse 6, pool slide</p>
<p className="hv-card-meta">Al Khatim · from AED 2,000 whole farm</p>
<a href="/farms/">Explore the farms</a>
</div>
</div>
</div></section>

{/* Catalog: Business Alliance tall category tiles, areas as the catalog */}
<section className="wrap" style={{paddingTop:64,paddingBottom:10}}>
<h2 style={{fontSize:"clamp(34px,5vw,56px)",maxWidth:760}}>Pick your area. Then your farm.</h2>
<p style={{maxWidth:620}}>About 45 minutes from Abu Dhabi city. Prices are for the whole farm, day or night.</p>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(280px,100%),1fr))",gap:20,marginTop:28}}>
{AREAS.map(a=><a key={a.name} className="areatile" href="/farms/">
<img src={AREA_IMG[a.name]} alt={`${a.name} farm pool`}/>
<div className="cap"><span lang="ar" style={{fontSize:30,fontWeight:800,color:"#e8c98a"}}>{a.ar}</span>
<h3 style={{fontSize:34}}>{a.name}</h3>
<p style={{margin:"6px 0 0"}}>{a.count} {a.count===1?"farm":"farms"} · from AED {a.from.toLocaleString()} whole farm</p></div></a>)}
</div></section>

{/* Lineup catalog: Icon price panel floating on the photo, glass because it sits on water/light */}
<section className="wrap" style={{paddingTop:56,paddingBottom:20}}>
<h2 style={{fontSize:"clamp(34px,5vw,56px)"}}>The farms</h2>
<p style={{maxWidth:640}}>Weekday, weekend and overnight prices vary. Send your date and we reply with the exact price and what is included.</p>
<div className="catalog" style={{marginTop:26}}>
{FARMS.slice(0,6).map(f=><article key={f.name} className="farmcard">
{f.img?<img src={f.img} alt={f.name}/>:<div role="img" aria-label={`${f.name} — photos on WhatsApp`} style={{position:"absolute",inset:0,background:"radial-gradient(circle at 78% 18%,#e8c98a 0 34px,transparent 35px),linear-gradient(160deg,#3a2a1c,#171310 72%)",color:"#f3ead9",padding:"24px 96px 24px 24px",fontWeight:800}}>Photos on WhatsApp — ask and we will send them.</div>}
<div className="panel glass">
<p style={{margin:0,fontWeight:800,color:"#9a4523"}}>{f.area} <span lang="ar">{f.ar}</span></p>
<h3 style={{fontSize:26,marginTop:4}}>{f.name}</h3>
<p style={{margin:"6px 0"}}>{f.note}</p>
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
<strong style={{fontSize:19}}>From AED {f.from.toLocaleString()} <span style={{fontWeight:500,fontSize:14}}>whole farm</span></strong>
<a className="btn dark" style={{padding:"10px 16px",minHeight:44}} href={wa(`Hello Farm Stay UAE, is ${f.name.split(",")[0]} in ${f.area} free on my date?`)}>Ask →</a></div>
</div></article>)}
</div>
<p style={{marginTop:24}}><a href="/farms/" style={{fontWeight:900,textDecoration:"underline"}}>See all 13 farms →</a></p>
</section>

{/* How it works: Business Alliance ruled list, real rules only, no invented stats */}
<section style={{background:"#f1e7d3",marginTop:48}}><div className="wrap" style={{paddingTop:60,paddingBottom:60,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(300px,100%),1fr))",gap:36}}>
<div><h2 style={{fontSize:"clamp(34px,5vw,56px)"}}>How booking works</h2>
<img src="/images/majlis.jpg" alt="Majlis seating ready for guests" style={{width:"100%",height:380,objectFit:"cover",borderRadius:22,marginTop:24}}/></div>
<div>
<div className="workrow"><h3 style={{fontSize:24}}>Send your date</h3><p style={{margin:0}}>Area, date, guests, day use or overnight — on WhatsApp, filled in for you.</p></div>
<div className="workrow"><h3 style={{fontSize:24}}>We reply with the truth</h3><p style={{margin:0}}>What is free, the exact price and what is included. Nothing is booked until we confirm.</p></div>
<div className="workrow"><h3 style={{fontSize:24}}>Arrive to a ready farm</h3><p style={{margin:0}}>Location shared after confirmation. Check-in from 3pm, check-out 11am–12pm.</p></div>
<div className="workrow"><h3 style={{fontSize:24}}>Deposit, returned</h3><p style={{margin:0}}>Refundable security deposit AED 1,000. Extra guests about AED 100 each.</p></div>
<a className="btn green" href="/book/" style={{marginTop:26}}>Check a date</a>
</div></div></section>
</main><Footer/></>}
