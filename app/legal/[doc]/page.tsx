import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocument from "../../../components/legal/LegalDocument";
import { LEGAL_DOCS, getDoc } from "../../../lib/legal";

export const dynamicParams = false;
export const generateStaticParams = () => LEGAL_DOCS.map((d) => ({ doc: d.slug }));

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const doc = getDoc((await params).doc);
  if (!doc) return {};
  const url = `https://shamaapp.com/legal/${doc.slug}`;
  return {
    title: `${doc.title} | Shama`,
    description: doc.description,
    alternates: { canonical: url },
    openGraph: { title: doc.title, description: doc.description, url, siteName: "Shama", type: "article" },
  };
}

export default async function CurrentLegalPage({ params }: { params: Promise<{ doc: string }> }) {
  const doc = getDoc((await params).doc);
  if (!doc) notFound();
  return <LegalDocument doc={doc} version={doc.current} />;
}
