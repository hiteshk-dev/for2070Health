import { StrapiBlock } from '@/types/strapi';
import RichTextBlock from './blocks/RichTextBlock';
import CtaBannerBlock from './blocks/CtaBannerBlock';

interface BlockRendererProps {
  block: StrapiBlock;
}

export default function BlockRenderer({ block }: BlockRendererProps) {
  switch (block.__component) {
    case 'shared.rich-text':
      return <RichTextBlock body={block.body || ''} />;
    
    case 'shared.cta-banner':
      return (
        <CtaBannerBlock 
          label={block.label || 'Learn More'} 
          url={block.url || '#'} 
        />
      );
    
    default:
      return null;
  }
}