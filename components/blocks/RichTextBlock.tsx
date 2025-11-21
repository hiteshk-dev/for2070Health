interface RichTextBlockProps {
  body: string;
}

export default function RichTextBlock({ body }: RichTextBlockProps) {
  return (
    <div 
      style={{ 
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem'
      }}
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}