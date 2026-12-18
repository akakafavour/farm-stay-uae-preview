import Image from "next/image";
import Link from "next/link";
import { GENERIC_WA } from "@/lib/farms";

export function Nav() {
  return (
    <header className="nav">
      <Link className="brand" href="/">
        <Image src="/images/logo.png" alt="" width={38} height={38} />
        Farm Stay UAE
      </Link>
      <nav className="links" aria-label="Main">
        <Link href="/farms">The twelve farms</Link>
        <Link href="/prices">Prices and rules</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link className="btn" href="/booking">
          Check a date
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="dark">
      <div>
        <h2>Pick a farm. Send the date.</h2>
        <a className="wa" href={GENERIC_WA} target="_blank" rel="noopener noreferrer">
          Book on WhatsApp
        </a>
      </div>
      <div className="meta">
        Al Khatim, Ajban, Al Bahyah, Abu Dhabi
        <br />
        +971 50 454 6725
        <br />
        Instagram @farm_stay_uae_
        <p className="concept">
          Preview concept prepared by Frontage Studio for Farm Stay UAE. Prices
          and details from their website, December 2026.
        </p>
      </div>
    </footer>
  );
}
