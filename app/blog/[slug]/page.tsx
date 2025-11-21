import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getStrapiData } from '@/lib/strapi';
import { BlogPageProps, StrapiBlock } from '@/types/strapi';
import BlockRenderer from '@/components/BlockRenderer';

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = await getStrapiData(resolvedParams.slug);

  if (!article) {
    return {
      title: 'Page Not Found'
    };
  }
  //Generated with
  const { seo, heroImage } = article.attributes;

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: [heroImage.data.attributes.url],
    },
  };
}


export default async function BlogPage({ params }: BlogPageProps) {
  const resolvedParams = await params;
  const article = await getStrapiData(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  const { title, heroImage, blocks } = article.attributes;

  return (
    <>
      <div style={{
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '2rem',
            margin: 0
          }}>
            {title}
          </h1>
        </div>
      <div>
        <Image
          src={heroImage.data.attributes.url}
          alt={title}
          width={heroImage.data.attributes.width}
          height={heroImage.data.attributes.height}
          priority={true}
        />
      
      </div>

      <main>
        {blocks.map((block: StrapiBlock, index: number) => (
          <BlockRenderer key={index} block={block} />
        ))}
      </main>
    </>
  );
}


export function generateStaticParams() {
  return [
    { slug: 'marketing-campaign-2025' }
  ];
}