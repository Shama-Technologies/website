import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_DOCS } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Legal | Shama",
  description: "Shama's Creator Terms and Conditions and Privacy Policy.",
  alternates: { canonical: "https://shamaapp.com/legal" },
};

export default function LegalIndex() {
  return (
    <main className="pb-24 pt-32 md:pt-40">
      <div className="wrap max-w-[860px]">
        <h1 className="text-[clamp(36px,5vw,60px)] font-semibold leading-[1.02]">Legal</h1>
        <p className="mt-4 text-fg-2">The documents that govern how Shama works for creators and listeners.</p>
        <div className="mt-10 grid gap-4">
          {LEGAL_DOCS.map((d) => {
            const cur = d.versions.find((v) => v.version === d.current)!;
            return (
              <Link
                key={d.slug}
                href={`/legal/${d.slug}`}
                className="rounded-2xl border border-line bg-ink-2/60 p-6 transition hover:border-line-2"
              >
                <h2 className="text-2xl font-semibold">{d.title}</h2>
                <p className="mt-2 text-fg-2">{d.description}</p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-fg-3">
                  Version {cur.version} · Effective {cur.effective}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
