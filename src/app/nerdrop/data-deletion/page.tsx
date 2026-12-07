import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage, PAGE_URL, Section } from "../legal";

export const metadata: Metadata = {
  title: "Data Deletion | Nerdrop",
  description: "How to revoke Nerdrop Engine's access to Facebook and request deletion of stored data.",
  alternates: { canonical: "/nerdrop/data-deletion" },
  robots: { index: true, follow: true },
};

const subject = encodeURIComponent("Nerdrop data deletion request");

export default function NerdropDataDeletion() {
  return (
    <LegalPage
      title="Data Deletion Instructions"
      intro={
        <p>
          Nerdrop Engine does not store data about the people who see or interact with the{" "}
          <a href={PAGE_URL}>Nerdrop Facebook Page</a>. It stores the Page&apos;s access token, the posts it published and
          the public project information used to write them (see the <Link href="/nerdrop/privacy">privacy policy</Link>).
          You can revoke its access and request deletion at any time.
        </p>
      }
    >
      <Section id="revoke" title="1. Revoke the app's access on Facebook">
        <p>If you ever granted Nerdrop Engine access to your Facebook account or a Page you manage:</p>
        <ol>
          <li>
            On Facebook, open <strong>Settings &amp; privacy → Settings</strong>.
          </li>
          <li>
            Open <strong>Business integrations</strong> (on some accounts it is listed under <strong>Apps and websites</strong>
            ).
          </li>
          <li>
            Select <strong>Nerdrop Engine</strong> and click <strong>Remove</strong>.
          </li>
        </ol>
        <p>Its access token stops working immediately, and the app can no longer read from or post to your account.</p>
      </Section>

      <Section id="request" title="2. Request deletion of stored data">
        <ol>
          <li>
            Email <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}`}>{CONTACT_EMAIL}</a> with the subject
            &quot;Nerdrop data deletion request&quot;.
          </li>
          <li>
            Say what you want deleted, for example a post about your project, the public data collected about your GitHub
            repository, or any data you believe is stored about you.
          </li>
          <li>You get a reply confirming the request.</li>
          <li>
            The data is deleted from the database, image files and logs within 30 days, and you get a confirmation. If you
            ask, the related post is also removed from the Nerdrop Page.
          </li>
        </ol>
      </Section>

      <Section id="contact" title="Contact">
        <p>
          Iure Gomes, operator of Nerdrop Engine: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
