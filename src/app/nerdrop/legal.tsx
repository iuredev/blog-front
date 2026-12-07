import type { ReactNode } from "react";

export const CONTACT_EMAIL = "iuresg.dev@gmail.com";
export const PAGE_URL = "https://www.facebook.com/1414132885126484";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="flex flex-col gap-2">
      <p className="text-sm uppercase tracking-widest text-gray-500">Nerdrop</p>
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-gray-500">Last updated: {updated}</p>
      <div className="mt-6 flex flex-col gap-4 [&_a]:text-blue-500 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-8 [&_ol]:list-decimal [&_ol]:pl-8">
        {children}
      </div>
    </article>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="mt-4 text-xl font-bold uppercase">{title}</h2>
      {children}
    </section>
  );
}
