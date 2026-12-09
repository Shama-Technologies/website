import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocument from "../../../../components/legal/LegalDocument";
import { LEGAL_DOCS, getDoc, getVersion } from "../../../../lib/legal";

export const dynamicParams = false;
export const generateStaticParams = () =>
  LEGAL_DOCS.flatMap((d) => d.versions.map((v) => ({ doc: d.slug, version: `v${v.version}` })));

type P = { params: Promise<{ doc: string; version: string }> };

function resolve(doc: string, version: string) {
  const d = getDoc(doc);
  const ver = version.startsWith("v") ? version.slice(1) : "";
  return d && getVersion(d, ver) ? { d, ver } : null;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { doc, version } = await params;
  const r = resolve(doc, version);
  if (!r) return {};
  const url = `https://shamaapp.com/legal/${r.d.slug}/v${r.ver}`;
  return {
    title: `${r.d.title} v${r.ver} | Shama`,
    description: r.d.description,
    alternates: { canonical: url },
    openGraph: { title: `${r.d.title} (v${r.ver})`, description: r.d.description, url, siteName: "Shama", type: "article" },
  };
}

export default async function VersionedLegalPage({ params }: P) {
  const { doc, version } = await params;
  const r = resolve(doc, version);
  if (!r) notFound();
  return <LegalDocument doc={r.d} version={r.ver} />;
}
