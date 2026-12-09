import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

// Single source of truth for legal documents. To publish a new version, add
// the markdown file to content/legal, add an entry to `versions` and set
// `current`. Old versions stay readable at /legal/<slug>/v<version>.
export type LegalVersion = { version: string; effective: string; file: string };
export type LegalDoc = {
  slug: "creator-terms" | "privacy-policy";
  title: string;
  short: string;
  description: string;
  current: string;
  versions: LegalVersion[];
};

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: "creator-terms",
    title: "Shama Creator Terms and Conditions",
    short: "Creator Terms",
    description:
      "The agreement between Shama and every ministry, minister or artiste that publishes on Shama: ownership, licence, AI consent, removal and more.",
    current: "1.0",
    versions: [{ version: "1.0", effective: "November 20, 2026", file: "creator-terms-v1.0.md" }],
  },
  {
    slug: "privacy-policy",
    title: "Shama Privacy Policy",
    short: "Privacy Policy",
    description:
      "What personal data Shama collects, why, how it is used (including in Shama AI), who it is shared with and your rights.",
    current: "1.0",
    versions: [{ version: "1.0", effective: "November 20, 2026", file: "privacy-policy-v1.0.md" }],
  },
];

export function getDoc(slug: string) {
  return LEGAL_DOCS.find((d) => d.slug === slug);
}

export function getVersion(doc: LegalDoc, version: string) {
  return doc.versions.find((v) => v.version === version);
}

export type TocItem = { id: string; text: string };

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Renders a document's markdown to HTML at build time. The text is trusted
// (it lives in this repo); nothing is paraphrased or rewritten here.
export function renderLegal(file: string): { html: string; toc: TocItem[]; title: string } {
  const src = fs.readFileSync(path.join(process.cwd(), "content", "legal", file), "utf8");
  const toc: TocItem[] = [];
  let title = "";
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const text = inner.replace(/<[^>]+>/g, "");
        if (depth === 1) {
          title = text;
          return "";
        }
        const id = slugify(text);
        if (depth === 2) toc.push({ id, text });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link({ href, tokens }) {
        const text = this.parser.parseInline(tokens);
        return `<a href="${href}">${text}</a>`;
      },
    },
  });
  const html = md.parse(src) as string;
  return { html, toc, title };
}
