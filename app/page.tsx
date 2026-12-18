import Image from "next/image";
import Link from "next/link";
import { Configurator } from "@/components/Configurator";
import { Lineup } from "@/components/Lineup";
import { PhotoTrail } from "@/components/PhotoTrail";
import { Reveal } from "@/components/Reveal";
import { HOME_LINEUP } from "@/lib/farms";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            Stay awhile.
            <br />
            The farm is yours.
          </h1>
          <p className="sub muted">
            12 privately owned farms, each with its own pool, about 45 minutes
            from Abu Dhabi city. Only your group, booked direct.
          </p>
          <Configurator />
        </div>
        <div className="hero-media">
          <Image
            src="/images/hero.jpg"
            alt="Private pool and garden at a Farm Stay UAE farm"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 55vw"
            style={{ objectFit: "cover" }}
          />
          <div className="fact-bar">
            12 farms &nbsp;·&nbsp; private pool each &nbsp;·&nbsp; 9 reviews,
            all recommend us
          </div>
          <div className="price-disc">
            <p>
              whole farm
              <br />
              <span className="serif">AED 1,000</span>
              <br />
              from
            </p>
          </div>
        </div>
      </section>

      <Reveal className="pad">
        <p className="label">The lineup</p>
        <h2 className="big">Every farm, priced in the open.</h2>
        <Lineup farms={HOME_LINEUP} />
        <p className="muted" style={{ marginTop: 18 }}>
          Highlighted: Farmhouse 7, the roomiest, heated long pool.{" "}
          <Link href="/farms">See all twelve farms</Link>.
        </p>
      </Reveal>

      <PhotoTrail />

      <Reveal className="pad split">
        <div>
          <h2 className="big">Booked direct, confirmed by a person.</h2>
          <p className="muted" style={{ fontSize: 19 }}>
            Send your date and group size. We reply with free farms, price and
            what is included. Before you arrive, the farm is clean and ready.
          </p>
          <p className="quote">
            “We highly recommend their farms as they are clean and not far from
            Dubai. Mr. Adnan was very trustworthy.”
          </p>
          <p className="muted" style={{ marginTop: 12 }}>
            Elaine F., February 2026, Facebook
          </p>
        </div>
        <div className="ph">
          <Image
            src="/images/night.jpg"
            alt="Farm pool after dark"
            width={1200}
            height={900}
          />
        </div>
      </Reveal>
    </main>
  );
}
