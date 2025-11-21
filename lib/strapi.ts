import { StrapiData } from '@/types/strapi';

const mockData = {
  "data": [
    {
      "id": 1,
      "attributes": {
        "slug": "marketing-campaign-2025",
        "title": "Future of MarTech",
        "seo": {
          "metaTitle": "The Future of MarTech | 2025 Guide",
          "metaDescription": "A complete guide to marketing technology."
        },
        "heroImage": {
          "data": {
            "attributes": {
              "url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80",
              "width": 2015,
              "height": 1344,
              "formats": {
                "thumbnail": { "url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80" }
              }
            }
          }
        },
        "blocks": [
          {
            "__component": "shared.rich-text",
            "body": "<p>Here is the main content...</p>"
          },
          {
            "__component": "shared.cta-banner",
            "label": "Sign Up Now",
            "url": "/signup"
          }
        ],
        "publishedAt": "2025-11-20T10:00:00.000Z"
      }
    }
  ]
};

export async function getStrapiData(slug: string): Promise<StrapiData | null> {
  const article = mockData.data.find(item => item.attributes.slug === slug);
  return article || null;
}

