interface CtaBannerBlockProps {
  label: string;
  url: string;
}

export default function CtaBannerBlock({ label, url }: CtaBannerBlockProps) {
  return (
    <div 
      style={{
        background: '#007acc',
        color: 'white',
        padding: '2rem',
        textAlign: 'center',
        margin: '2rem 0'
      }}
    >
      <a
        href={url}
        style={{
          display: 'inline-block',
          padding: '1rem 2rem',
          backgroundColor: 'white',
          color: '#007acc',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}
      >
        {label}
      </a>
    </div>
  );
}