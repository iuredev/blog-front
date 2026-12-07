import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage, PAGE_URL, Section } from "../legal";

export const metadata: Metadata = {
  title: "Data Deletion | Nerdrop",
  description: "How to request deletion of data handled by Nerdrop Engine.",
  alternates: { canonical: "/nerdrop/data-deletion" },
};

export default function NerdropDataDeletion() {
  return (
    <LegalPage title="Data Deletion Instructions" updated="December 7, 2026">
      <p>
        Nerdrop Engine does not collect personal data about the people who see or interact with the Nerdrop Facebook
        Page. It only stores the Page&apos;s own posts and aggregated metrics (see the{" "}
        <Link href="/nerdrop/privacy">privacy policy</Link>). You can still ask for any data related to you to be deleted.
      </p>

      <Section title="Request deletion">
        <ol>
          <li>
            Send an email to <a href={`mailto:${CONTACT_EMAIL}?subject=Nerdrop%20data%20deletion`}>{CONTACT_EMAIL}</a> with
            the subject &quot;Nerdrop data deletion&quot;, or send a message to the <a href={PAGE_URL}>Nerdrop Page</a>.
          </li>
          <li>Say what you want deleted (for example a post that mentions your project, or any data you believe we hold).</li>
          <li>The request is confirmed and completed within 30 days.</li>
        </ol>
      </Section>

      <Section title="Remove the app's access">
        <p>
          If you manage a Page and ever granted access to Nerdrop Engine, you can revoke it at any time on Facebook: go to{" "}
          <strong>Settings &amp; privacy → Settings → Business integrations</strong> (or <strong>Apps and websites</strong>
          ), select <strong>Nerdrop Engine</strong> and click <strong>Remove</strong>. Its access token stops working
          immediately.
        </p>
      </Section>
    </LegalPage>
  );
}
