import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage, PAGE_URL, Section } from "../legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Nerdrop",
  description: "What data the Nerdrop Engine app collects, stores, processes and deletes.",
  alternates: { canonical: "/nerdrop/privacy" },
  robots: { index: true, follow: true },
};

export default function NerdropPrivacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          Nerdrop Engine is a self-hosted application run by Iure Gomes, the owner of the{" "}
          <a href={PAGE_URL}>Nerdrop Facebook Page</a>. It is used only to create technology posts, publish them to that
          one Page through Meta&apos;s official Graph API, and check how they perform. It is not offered to other people,
          it has no public sign-up, and it does not use Facebook Login for visitors.
        </p>
      }
    >
      <Section id="facebook-data" title="1. Facebook data the app uses">
        <ul>
          <li>
            <strong>Page access token.</strong> A token issued by Meta for the Nerdrop Page, with the permissions{" "}
            <em>pages_show_list</em>, <em>pages_manage_posts</em>, <em>pages_read_engagement</em> and <em>read_insights</em>.
            It is kept in a private configuration file on the operator&apos;s own computer, read only by the publishing
            component, and sent only to graph.facebook.com in the request authorization header. It is removed from logs
            and error messages, and it is never shared, sold, or given to AI tools or any other service.
          </li>
          <li>
            <strong>Token details.</strong> To check that the token is valid, the app reads its type, Page, permissions and
            expiry date from Meta. These details are shown to the operator and are not stored.
          </li>
          <li>
            <strong>Page details.</strong> The Page id, name, link, category and follower count, read when the operator runs
            a check. They are not stored.
          </li>
          <li>
            <strong>Posts published by the app.</strong> For each post the app stores the Facebook post id, caption, image,
            topic, publication time, status and, when checked, its permalink and privacy setting. To confirm a publication,
            the app reads the Page&apos;s own recent posts (id, time, text, permalink, privacy).
          </li>
          <li>
            <strong>Engagement metrics.</strong> Aggregated Page and post insights provided by Meta (for example media views,
            engagements, reactions by type, clicks and follows). These are totals; they do not identify the people who saw
            or reacted to a post. Today they are read on demand and shown to the operator; they are not stored. If they are
            stored in the future, only these aggregated values will be kept.
          </li>
        </ul>
      </Section>

      <Section id="not-collected" title="2. What the app does not collect">
        <p>
          The app does not read comments, private messages, or the profiles, names or ids of people who follow or interact
          with the Page. It does not use cookies, advertising trackers or Facebook Login, and it does not sell or share data
          with advertisers or data brokers.
        </p>
      </Section>

      <Section id="public-sources" title="3. Public information used to write posts">
        <p>
          Posts are based on public information about open-source projects and technology news: public GitHub repository
          data (repository name and owner username, description, stars, forks, licence, topics, README text and latest
          release) and public Hacker News stories (title, link, score and comment count; the submitter&apos;s username is
          not stored). This information is collected through the official GitHub and Hacker News APIs and stored with the
          post it was used for.
        </p>
      </Section>

      <Section id="ai" title="4. AI processing">
        <p>
          Drafts, fact checks, design and reviews are produced with AI tools: Google Antigravity (Gemini models), and in
          tests OpenAI Codex. Only the public information described in section 3 and the drafts themselves are sent to
          these tools. Facebook access tokens, Page insights and any data about Facebook users are not sent to them.
        </p>
      </Section>

      <Section id="storage" title="5. Storage, security and retention">
        <ul>
          <li>
            Data is stored in a private database, image files and logs on the operator&apos;s own computer. There is no
            cloud database and no third-party hosting of this data.
          </li>
          <li>The app<li>All network requests use HTTPS and only go to allow-listed hosts.</li>apos;s own requests to Meta, GitHub and Hacker News use HTTPS and only go to allow-listed hosts.</li>
          <li>
            There is no automatic expiry: stored records are kept while the Nerdrop project is active, and are deleted when
            the project ends or when deletion is requested. The access token is kept until it expires or is revoked.
          </li>
        </ul>
      </Section>

      <Section id="deletion" title="6. Revoking access and deleting data">
        <p>
          You can revoke the app&apos;s access to your Facebook account, and request deletion of any stored data, as
          described on the <Link href="/nerdrop/data-deletion">data deletion page</Link>. Requests are completed within 30
          days.
        </p>
      </Section>

      <Section id="changes" title="7. Changes">
        <p>If this policy changes, the new version is published on this page with a new date.</p>
      </Section>

      <Section id="contact" title="8. Contact">
        <p>
          Iure Gomes, operator of Nerdrop Engine: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </Section>
    </LegalPage>
  );
}
