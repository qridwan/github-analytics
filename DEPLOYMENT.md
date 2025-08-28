# Deployment Guide 🚀

This guide covers how to deploy your GitHub README Stats application to various platforms.

## 🎯 Quick Deploy Options

### 1. Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy your Next.js application:

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository

3. **Configure Environment Variables**
   - Add your `GITHUB_TOKEN` in Vercel dashboard
   - Set `NEXT_PUBLIC_APP_URL` to your Vercel domain

4. **Deploy**
   - Vercel will automatically build and deploy
   - Your app will be available at `https://your-project.vercel.app`

### 2. Deploy to Netlify

1. **Build your project**
   ```bash
   npm run build
   npm run export
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `out` folder
   - Or connect your GitHub repository

3. **Configure build settings**
   - Build command: `npm run build && npm run export`
   - Publish directory: `out`

## 🔧 Environment Setup

### Required Environment Variables

```bash
# GitHub Configuration
GITHUB_TOKEN=your_github_personal_access_token_here

# Application Configuration
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_APP_NAME=GitHub README Stats
```

### Optional Environment Variables

```bash
# Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your_vercel_analytics_id

# Security
JWT_SECRET=your_jwt_secret_here
ENCRYPTION_KEY=your_encryption_key_here

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000
```

## 🐳 Docker Deployment

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Build and Run

```bash
# Build image
docker build -t github-readme-stats .

# Run container
docker run -p 3000:3000 \
  -e GITHUB_TOKEN=your_token \
  -e NEXT_PUBLIC_APP_URL=http://localhost:3000 \
  github-readme-stats
```

### Docker Compose

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - GITHUB_TOKEN=${GITHUB_TOKEN}
      - NEXT_PUBLIC_APP_URL=${NEXT_PUBLIC_APP_URL}
    restart: unless-stopped
```

## ☁️ Cloud Platform Deployment

### AWS (Elastic Beanstalk)

1. **Install EB CLI**
   ```bash
   pip install awsebcli
   ```

2. **Initialize EB project**
   ```bash
   eb init
   eb create production
   ```

3. **Deploy**
   ```bash
   eb deploy
   ```

### Google Cloud Platform

1. **Install gcloud CLI**
2. **Deploy to App Engine**
   ```bash
   gcloud app deploy
   ```

### Azure

1. **Install Azure CLI**
2. **Deploy to App Service**
   ```bash
   az webapp up --name your-app-name --resource-group your-rg
   ```

## 🚀 Production Optimization

### Performance

1. **Enable compression**
   ```javascript
   // next.config.js
   const withBundleAnalyzer = require('@next/bundle-analyzer')({
     enabled: process.env.ANALYZE === 'true',
   })
   ```

2. **Optimize images**
   ```javascript
   // next.config.js
   images: {
     formats: ['image/webp', 'image/avif'],
     minimumCacheTTL: 60,
   }
   ```

3. **Enable caching**
   ```javascript
   // API routes
   headers: {
     'Cache-Control': 'public, max-age=3600, s-maxage=3600',
   }
   ```

### Security

1. **Set security headers**
   ```javascript
   // next.config.js
   async headers() {
     return [
       {
         source: '/(.*)',
         headers: [
           {
             key: 'X-Frame-Options',
             value: 'DENY',
           },
           {
             key: 'X-Content-Type-Options',
             value: 'nosniff',
           },
           {
             key: 'Referrer-Policy',
             value: 'origin-when-cross-origin',
           },
         ],
       },
     ]
   }
   ```

2. **Rate limiting**
   ```javascript
   // API routes
   import rateLimit from 'express-rate-limit'
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   })
   ```

### Monitoring

1. **Health checks**
   ```javascript
   // pages/api/health.js
   export default function handler(req, res) {
     res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() })
   }
   ```

2. **Error tracking**
   - Sentry
   - LogRocket
   - Bugsnag

## 📊 Analytics Setup

### Google Analytics

1. **Create GA4 property**
2. **Add tracking code**
   ```javascript
   // pages/_app.js
   import { useEffect } from 'react'
   import { useRouter } from 'next/router'
   
   export default function App({ Component, pageProps }) {
     const router = useRouter()
     
     useEffect(() => {
       const handleRouteChange = (url) => {
         gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
           page_location: url,
         })
       }
       router.events.on('routeChangeComplete', handleRouteChange)
       return () => {
         router.events.off('routeChangeComplete', handleRouteChange)
       }
     }, [router.events])
     
     return <Component {...pageProps} />
   }
   ```

### Vercel Analytics

1. **Enable in Vercel dashboard**
2. **Add to your app**
   ```javascript
   import { Analytics } from '@vercel/analytics/react'
   
   export default function App({ Component, pageProps }) {
     return (
       <>
         <Component {...pageProps} />
         <Analytics />
       </>
     )
   }
   ```

## 🔍 Troubleshooting

### Common Issues

1. **Build failures**
   - Check Node.js version (18+)
   - Clear node_modules and reinstall
   - Check for TypeScript errors

2. **Environment variables**
   - Ensure all required vars are set
   - Check variable names (case-sensitive)
   - Restart deployment after adding vars

3. **API errors**
   - Verify GitHub token permissions
   - Check rate limiting
   - Review API response logs

### Performance Issues

1. **Slow loading**
   - Enable compression
   - Optimize images
   - Use CDN for static assets

2. **High memory usage**
   - Monitor container resources
   - Optimize bundle size
   - Enable tree shaking

## 📚 Additional Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Docker Documentation](https://docs.docker.com)

---

*Need help with deployment? Open an issue or join our community!*
