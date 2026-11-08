import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import ClientPost from './ClientPost';
import { getPostByDocumentId, getPostBySlug } from '@/api/queries/posts';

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
  const { post } = await resolvePost(slug, await getStrapiLocale(searchParams));

  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested post could not be found',
    };
  }

  return {
    title: `${post.title} | Iure`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: ['Iure'],
      url: `https://iure.dev/notes/${post.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    }
  };
}

export default async function Post({ params, searchParams }: PostPageProps) {
  const { slug } = await params;
  const { post, redirectTo } = await resolvePost(slug, await getStrapiLocale(searchParams));
  if (!post) notFound();
  if (redirectTo) redirect(redirectTo);
  return <ClientPost slug={post.slug} initialData={post} />;
}
