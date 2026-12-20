import {wa} from "../lib/data";
export function MobileMenu(){return <details className="mobileMenu"><summary aria-label="Menu"><span className="burger" aria-hidden="true"><i></i><i></i><i></i></span></summary><nav aria-label="Mobile"><a href="/">Home</a><a href="/farms/">Farms</a><a href="/prices/">Prices &amp; rules</a><a href="/book/">Book</a></nav></details>}
export function Header({hideWhatsApp=false}:{hideWhatsApp?:boolean}={}){return <header style={{position:"sticky",top:0,zIndex:20,background:"rgba(251,247,238,.78)",backdropFilter:"blur(16px)",borderBottom:"2px solid #e7dbc4"}}><div className="wrap" style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,paddingTop:12,paddingBottom:12}}>
<a href="/" style={{display:"flex",alignItems:"center",gap:10,fontWeight:900}}><img src="/images/logo.png" alt="Farm Stay UAE logo" width={42} height={40}/><span className="headerBrand">Farm Stay UAE</span></a>
<nav className="mainnav" aria-label="Main" style={{display:"flex",gap:20,fontWeight:700,flexWrap:"wrap"}}><a href="/farms/">Farms</a><a href="/prices/">Prices &amp; rules</a><a href="/book/">Book</a></nav>
<div className="headerActions">{!hideWhatsApp&&<a className="btn green headerWhatsApp" style={{padding:"11px 18px",minHeight:46}} href={wa("Hello Farm Stay UAE, I would like to check a date.")}>WhatsApp</a>}<a className="headerBook" href="/book/">Book a visit</a><MobileMenu/></div></div></header>}
export function Footer(){return <footer style={{background:"#171310",color:"#f3ead9",marginTop:0}}><div className="wrap" style={{paddingTop:56,paddingBottom:56,display:"grid",gap:28}}>
<h2 style={{fontSize:"clamp(34px,6vw,58px)",maxWidth:700}}>A whole farm, just for your family.</h2>
<p style={{maxWidth:620,margin:0}}>13 privately owned farms in Al Khatim, Ajban and Al Bahyah, Abu Dhabi. Taking bookings since October 2024. Nothing is booked until we confirm on WhatsApp.</p>
<div style={{display:"flex",gap:14,flexWrap:"wrap"}}><a className="btn green" href={wa("Hello Farm Stay UAE, I would like to check a date.")}>Check a date on WhatsApp</a><a className="btn" href="/farms/">See the farms</a></div>
<p style={{margin:0,opacity:.85}}>WhatsApp +971 50 454 6725 · Instagram @farm_stay_uae_ · Facebook Farm Stay UAE</p>
<p style={{margin:0,opacity:.7,fontSize:14}}>© 2026 Farm Stay UAE</p></div></footer>}
