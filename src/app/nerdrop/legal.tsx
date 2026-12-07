import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const CONTACT_EMAIL = "iuresg.dev@gmail.com";
export const PAGE_URL = "https://www.facebook.com/1414132885126484";
export const UPDATED = "December 7, 2026";

/** Nerdrop's minimal identity: cream/navy panel, yellow accent, Poppins headings. Follows the site's light/dark theme. */
export function LegalPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-3xl rounded-3xl bg-[#FAF4E8] px-5 py-8 text-[#121E2C] sm:px-10 sm:py-12 dark:bg-[#121E2C] dark:text-[#E8EDF3] [&_p_a]:font-semibold [&_li_a]:font-semibold [&_p_a]:underline [&_li_a]:underline [&_p_a]:decoration-[#FFB800] [&_li_a]:decoration-[#FFB800] [&_p_a]:decoration-2 [&_li_a]:decoration-2 [&_p_a]:underline-offset-4 [&_li_a]:underline-offset-4 [&_footer_a]:underline">
      <header className="flex flex-col gap-4">
        <Link href={PAGE_URL} className="flex w-fit items-center gap-3 no-underline" aria-label="Nerdrop on Facebook">
          <Image src="/nerdrop-icon.png" alt="" width={44} height={44} className="rounded-xl" priority />
          <span className="font-[family-name:var(--font-nerdrop)] text-2xl font-extrabold tracking-tight">
            Ner<span className="text-[#FFB800]">drop</span>
          </span>
        </Link>
        <h1 className="font-[family-name:var(--font-nerdrop)] text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
        <div className="h-1.5 w-20 rounded-full bg-[#FFB800]" aria-hidden="true" />
        <p className="text-sm opacity-70">App: Nerdrop Engine · Last updated: {UPDATED}</p>
        <div className="text-base leading-7 sm:text-lg sm:leading-8">{intro}</div>
      </header>
      <div className="mt-6 flex flex-col gap-2 text-base leading-7 sm:text-lg sm:leading-8 [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
      <footer className="mt-10 border-t border-[#121E2C]/15 pt-6 text-sm opacity-80 dark:border-white/15">
        Nerdrop · Your daily drop of technology. ·{" "}
        <Link href="/nerdrop/privacy">Privacy Policy</Link> · <Link href="/nerdrop/data-deletion">Data Deletion</Link> ·{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </footer>
    </article>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-6 flex flex-col gap-3">
      <h2 id={id} className="font-[family-name:var(--font-nerdrop)] text-xl font-semibold sm:text-2xl">{title}</h2>
      {children}
    </section>
  );
}
