"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const SRCS = [
  "/images/night.jpg",
  "/images/pool2.jpg",
  "/images/majlis.jpg",
  "/images/farm.jpg",
  "/images/hero.jpg",
];

const GRID = [
  { src: "/images/night.jpg", alt: "Pool lit at night" },
  { src: "/images/pool2.jpg", alt: "Guests enjoying a private farm pool" },
  { src: "/images/majlis.jpg", alt: "Majlis seating set out for guests" },
  { src: "/images/farm.jpg", alt: "Farm garden in daylight" },
];

interface TrailItem {
  id: number;
  src: string;
  x: number;
  y: number;
  rot: number;
  visible: boolean;
  leaving: boolean;
}

export function PhotoTrail() {
  const sectionRef = useRef<HTMLElement>(null);
  const [items, setItems] = useState<TrailItem[]>([]);
  const counter = useRef(0);
  const last = useRef(0);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  function spawn(clientX: number, clientY: number) {
    if (reduced.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const id = ++counter.current;
    const item: TrailItem = {
      id,
      src: SRCS[(id - 1) % SRCS.length],
      x: clientX - rect.left - 110,
      y: clientY - rect.top - 140,
      rot: Math.random() * 8 - 4,
      visible: false,
      leaving: false,
    };
    setItems((prev) => [...prev.slice(-6), item]);
    requestAnimationFrame(() =>
      setItems((prev) =>
        prev.map((p) => (p.id === id ? { ...p, visible: true } : p))
      )
    );
    setTimeout(
      () =>
        setItems((prev) =>
          prev.map((p) => (p.id === id ? { ...p, visible: false, leaving: true } : p))
        ),
      850
    );
    setTimeout(
      () => setItems((prev) => prev.filter((p) => p.id !== id)),
      1450
    );
  }

  return (
    <section
      ref={sectionRef}
      className="dark pad gallery"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const now = Date.now();
        if (now - last.current < 190) return;
        last.current = now;
        spawn(e.clientX, e.clientY);
      }}
      onClick={(e) => spawn(e.clientX, e.clientY)}
    >
      <div className="trail-layer" aria-hidden="true">
        {items.map((item) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={item.id}
            src={item.src}
            alt=""
            loading="lazy"
            style={{
              left: item.x,
              top: item.y,
              opacity: item.visible ? 1 : 0,
              transform: `rotate(${item.rot.toFixed(1)}deg) translateY(${item.leaving ? 26 : 0}px)`,
            }}
          />
        ))}
      </div>
      <h2>A weekend here, in their own photos.</h2>
      <p className="hint">
        Move across this section and the farm photos follow. On a phone, tap
        for the next photo. Nothing here is stock.
      </p>
      <div className="trail-grid">
        {GRID.map((photo) => (
          <figure key={photo.src}>
            <Image src={photo.src} alt={photo.alt} width={800} height={600} />
          </figure>
        ))}
      </div>
    </section>
  );
}
