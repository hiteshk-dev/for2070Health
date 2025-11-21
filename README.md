//Took help from claude sonnet 4 for creating attributes here 

  <!-- const { seo, heroImage, title } = article.attributes;
  
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: [heroImage.data.attributes.url],
    },
  };
} -->


//Took help from claude sonnet 4 for finding  priority={true}

//Took help from sonnet 4 for writing the below setup process
## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (required for Next.js 16)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd for2070Health
   ```

2. **Install Node.js 20+ (if not already installed)**
   ```bash
   # Using nvm (recommended)
   nvm install 20
   nvm use 20
   
   # Verify version
   node --version  # Should show v20.x.x
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Local: http://localhost:3000 (or next available port)

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Troubleshooting

**Port 3000 in use:**
- Next.js will automatically use the next available port (3001, 3002, etc.)

**Node.js version issues:**
```bash
# Switch to correct Node.js version
nvm use 20
# Clear npm cache if needed
npm cache clean --force
```

**Build errors:**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```


