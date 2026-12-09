import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "../../lib/site";

export const metadata: Metadata = {
  title: "Delete your Shama account | Shama",
  description: "How to delete your Shama account and what happens to your data.",
  alternates: { canonical: "https://shamaapp.com/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <main className="pb-24 pt-32 md:pt-40">
      <div className="wrap max-w-[760px]">
        <h1 className="text-[clamp(32px,5vw,56px)] font-semibold leading-[1.04]">Delete your Shama account</h1>
        <p className="mt-4 text-fg-2">
          This page explains how to delete your Shama account and your data. Shama is operated by Shama by Adom
          Technologies Labs.
        </p>

        <h2 className="mt-12 text-2xl font-semibold">Delete it yourself in the app</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-fg-2">
          <li>Open the Shama app and sign in.</li>
          <li>Go to <strong>Profile</strong>, then <strong>Account</strong>.</li>
          <li>Tap <strong>Delete account</strong> at the bottom and confirm.</li>
        </ol>
        <p className="mt-4 text-fg-2">Deletion is immediate and cannot be undone.</p>

        <h2 className="mt-12 text-2xl font-semibold">Can&apos;t use the app?</h2>
        <p className="mt-4 text-fg-2">
          Email <a className="underline" href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20Shama%20account`}>{CONTACT_EMAIL}</a>{" "}
          from the email address on your account with the subject &ldquo;Delete my Shama account&rdquo;. We may ask
          you to confirm your identity, and we will reply within 30 days.
        </p>

        <h2 className="mt-12 text-2xl font-semibold">What is deleted</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-fg-2">
          <li>Your profile, sign-in details, devices and notification settings.</li>
          <li>Your playlists, likes, followed channels, downloads list, search history and comments.</li>
          <li>
            If you are a creator: your channel and the songs, sermons and podcasts you published. Download or keep
            your own copies first, as we cannot restore them.
          </li>
        </ul>

        <h2 className="mt-12 text-2xl font-semibold">What we may keep, and for how long</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-fg-2">
          <li>Backups are cleared in the ordinary course within 90 days.</li>
          <li>
            Records of the Terms and Privacy Policy you accepted and your consent choices (including AI consent),
            kept as proof of consent.
          </li>
          <li>Creator verification records for 12 months after a creator leaves.</li>
          <li>Transaction records, for as long as the law requires.</li>
          <li>Reports you made about content, kept so we can finish reviewing them.</li>
        </ul>

        <p className="mt-12 text-fg-2">
          See our <Link className="underline" href="/legal/privacy-policy">Privacy Policy</Link> for the full details of
          how we handle your data.
        </p>
      </div>
    </main>
  );
}
