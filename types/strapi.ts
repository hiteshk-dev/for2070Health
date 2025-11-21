export interface StrapiBlock {
  __component: string;
  body?: string;
  label?: string;
  url?: string;
}

export interface StrapiData {
  id: number;
  attributes: {
    slug: string;
    title: string;
    seo: {
      metaTitle: string;
      metaDescription: string;
    };
    heroImage: {
      data: {
        attributes: {
          url: string;
          width: number;
          height: number;
          formats: {
            thumbnail: { url: string };
          };
        };
      };
    };
    blocks: StrapiBlock[];
    publishedAt: string;
  };
}

export interface BlogPageProps {
  params: {
    slug: string;
  };
}