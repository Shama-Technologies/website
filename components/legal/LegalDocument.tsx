import Link from "next/link";
import { LEGAL_DOCS, getVersion, renderLegal, type LegalDoc } from "../../lib/legal";
import PrintButton from "./PrintButton";

export default function LegalDocument({ doc, version }: { doc: LegalDoc; version: string }) {
  const v = getVersion(doc, version)!;
  const { html, toc } = renderLegal(v.file);
  const isCurrent = version === doc.current;
  const other = LEGAL_DOCS.find((d) => d.slug !== doc.slug)!;
  const base = `/legal/${doc.slug}`;

  return (
    <main className="legal-page pb-24 pt-28 md:pt-36">
      <div className="wrap">
        <nav aria-label="Legal documents" className="legal-chrome mb-8 flex flex-wrap items-center gap-3 text-sm">
          <Link href="/legal" className="text-fg-3 hover:text-fg">
            Legal
          </Link>
          <span className="text-fg-3">/</span>
          <span className="text-fg-2">{doc.short}</span>
          <span className="ml-auto flex flex-wrap gap-3">
            <Link href={`/legal/${other.slug}`} className="text-fg-2 underline-offset-4 hover:text-fg hover:underline">
              Read the {other.short} →
            </Link>
          </span>
        </nav>

        <div className="mb-10 max-w-[760px]">
          <h1 className="text-[clamp(32px,4.6vw,52px)] font-semibold leading-[1.05]">{doc.title}</h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-fg-3">
            Version {v.version} · Effective {v.effective}
          </p>
          {!isCurrent && (
            <p className="legal-chrome mt-4 rounded-xl border border-line-2 bg-brand/10 p-3 text-sm text-fg-2">
              This is an earlier version. <Link className="underline" href={base}>Read the current version ({doc.current})</Link>.
            </p>
          )}
          <div className="legal-chrome mt-6 flex flex-wrap items-center gap-3">
            <PrintButton />
            {doc.versions.length > 1 && (
              <span className="text-sm text-fg-3">
                Versions:{" "}
                {doc.versions.map((x) => (
                  <Link key={x.version} href={`${base}/v${x.version}`} className="mr-2 underline">
                    v{x.version}
                  </Link>
                ))}
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="legal-chrome lg:sticky lg:top-28 lg:self-start">
            <details className="rounded-xl border border-line bg-ink-2/60 p-4 lg:border-0 lg:bg-transparent lg:p-0" open>
              <summary className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.16em] text-fg-3 lg:cursor-default">
                Contents
              </summary>
              <ol className="mt-3 grid gap-1.5 text-sm lg:max-h-[calc(100vh-10rem)] lg:overflow-y-auto">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-fg-2 hover:text-fg">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          </aside>
          <article className="legal-prose min-w-0 max-w-[760px]" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </main>
  );
}
