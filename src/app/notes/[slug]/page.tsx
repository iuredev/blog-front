import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import ClientPost from './ClientPost';
import { getPostByDocumentId, getPostBySlug } from '@/api/queries/posts';
import { getGlobal, getStrapiMediaUrl } from '@/api/queries/global';

const FALLBACK_SHARE_IMAGE = 'https://iure.dev/android-chrome-512x512.png';

type PostPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

async function getStrapiLocale(searchParams: PostPageProps["searchParams"]) {
  const params = await searchParams;
  const lang = Array.isArray(params.lang) ? params.lang[0] : params.lang;

  return lang === "pt-br" ? "pt-BR" : undefined;
}

// Slugs can differ between locales (or a translation may not exist), so when the
// slug isn't found in the requested locale, resolve the translation by documentId.
async function resolvePost(slug: string, locale: string | undefined) {
  const post = await getPostBySlug(slug, locale);
  if (post) return { post };

  const otherLocale = locale ? undefined : "pt-BR";
  const other = await getPostBySlug(slug, otherLocale);
  if (!other) return { post: null };

  const translated = await getPostByDocumentId(other.documentId, locale);
  if (translated && translated.slug !== slug) {
    return { post: translated, redirectTo: `/notes/${translated.slug}${locale ? "?lang=pt-br" : ""}` };
  }
  // No translation: keep showing the post in its original language.
  return { post: translated ?? other };
}

export async function generateMetadata({ params, searchParams }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const strapiLocale = await getStrapiLocale(searchParams);
  const { post } = await resolvePost(slug, strapiLocale);

  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested post could not be found',
    };
  }

  const isPt = strapiLocale === "pt-BR";
  const path = `/notes/${post.slug}${isPt ? "?lang=pt-br" : ""}`;
  const global = post.cover?.url ? null : await getGlobal();
  const image = getStrapiMediaUrl(post.cover?.url ?? global?.ogImage?.url) ?? FALLBACK_SHARE_IMAGE;

  return {
    title: `${post.title} | Iure`,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      siteName: 'Iure',
      locale: isPt ? 'pt_BR' : 'en_US',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: ['Iure'],
      url: `https://iure.dev${path}`,
      images: [{ url: image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export default async function Post({ params, searchParams }: PostPageProps) {
  const { slug } = await params;
  const { post, redirectTo } = await resolvePost(slug, await getStrapiLocale(searchParams));
  if (!post) notFound();
  if (redirectTo) redirect(redirectTo);
  return <ClientPost slug={post.slug} initialData={post} />;
}
