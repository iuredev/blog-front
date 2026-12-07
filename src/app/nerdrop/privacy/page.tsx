import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage, PAGE_URL, Section } from "../legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Nerdrop",
  description: "How Nerdrop Engine handles data when it manages the Nerdrop Facebook Page.",
  alternates: { canonical: "/nerdrop/privacy" },
};

export default function NerdropPrivacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 7, 2026">
      <p>
        This policy describes how <strong>Nerdrop Engine</strong> (the &quot;app&quot;) handles data. Nerdrop Engine is a
        self-hosted tool operated by Iure Gomes, the owner of the{" "}
        <a href={PAGE_URL}>Nerdrop Facebook Page</a>. Its only purpose is to publish technology posts to that Page and
        measure how they perform. It is not offered to other people or Pages, and it has no public sign-up or Facebook Login.
      </p>

      <Section title="Data the app uses">
        <ul>
          <li>
            <strong>Page access token.</strong> A token issued by Meta that lets the app publish to and read insights of the
            Nerdrop Page. It is stored only on the operator&apos;s own server, used only to call the official Meta Graph API,
            and never shared, sold, logged or given to any other service.
          </li>
          <li>
            <strong>Page information.</strong> The Page id, name, link, category and follower count.
          </li>
          <li>
            <strong>Posts published by the app.</strong> Post and photo ids, permalinks, captions, images and publication
            times.
          </li>
          <li>
            <strong>Engagement metrics.</strong> Aggregated Page and post insights provided by Meta, such as views, reach,
            engagements, reactions and clicks. These are totals; the app does not collect the identity of the people who
            viewed or reacted to a post.
          </li>
        </ul>
      </Section>

      <Section title="Data the app does not collect">
        <p>
          The app does not read private messages, does not collect personal profiles of people who follow or interact with
          the Page, does not use cookies or tracking on Facebook, and does not sell or share data with advertisers or data
          brokers.
        </p>
      </Section>

      <Section title="Content sources and AI">
        <p>
          Posts are written from public information about open-source projects and technology news (for example public
          GitHub repositories and Hacker News stories), with the help of AI tools. Aggregated, non-personal metrics may be
          analysed by automated tools to decide which topics and times work best. Access tokens are never sent to AI tools.
        </p>
      </Section>

      <Section title="Storage and retention">
        <p>
          Data is stored in a private database on the operator&apos;s own infrastructure. Post records and aggregated metrics
          are kept while the Nerdrop project is active. The access token is kept until it expires or is revoked. When the
          project ends, or on request, the stored data is deleted.
        </p>
      </Section>

      <Section title="Your choices and deletion">
        <p>
          You can ask for any data related to you to be deleted, or remove the app&apos;s access to a Page you manage, as
          described on the <Link href="/nerdrop/data-deletion">data deletion page</Link>.
        </p>
      </Section>

      <Section title="Changes">
        <p>If this policy changes, the new version is published on this page with a new date.</p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about this policy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or send a message to the{" "}
          <a href={PAGE_URL}>Nerdrop Page</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
