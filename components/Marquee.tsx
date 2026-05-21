"use client";

const items = [
  "Cellulose",
  "Spray Foam",
  "Mineral Wool",
  "Rigid Board",
  "Blown-In Fiberglass",
  "Radiant Barrier",
  "Air Sealing",
  "Thermal Imaging",
];

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={`flex whitespace-nowrap ${reverse ? "marquee-track-rev" : "marquee-track"}`}>
      {[...items, ...items].map((item, i) => (
        <span key={i} className="flex items-center gap-8 px-8 font-display font-medium italic text-ink text-3xl md:text-5xl tracking-kerned">
          {item}
          <span className="text-coral text-2xl md:text-4xl" aria-hidden>
            ✺
          </span>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="relative py-12 md:py-14 border-y border-ink/10 overflow-hidden bg-butter/70 space-y-4">
      <Row />
      <Row reverse />
    </section>
  );
}
