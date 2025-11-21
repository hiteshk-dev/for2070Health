import Link from 'next/link';
import { Metadata } from 'next';
import { getStrapiData } from '@/lib/strapi';

export async function generateMetadata(): Promise<Metadata> {
  const article = await getStrapiData('marketing-campaign-2025');
  
  if (!article) {
    return {
      title: 'MarTech Platform',
      description: 'Marketing technology platform',
    };
  }

  const { seo } = article.attributes;
  
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
    },
  };
}

export default function Home() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <Link 
        href="/blog/marketing-campaign-2025"
        style={{
          display: 'inline-block',
          padding: '1rem 2rem',
          backgroundColor: '#007acc',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px'
        }}
      >
        Click to move to next page
      </Link>
    </div>
  );
}
