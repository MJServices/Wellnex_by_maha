# 🚀 Deployment Checklist

## Pre-Deployment

- [ ] Test the application locally (`npm run dev`)
- [ ] Run production build (`npm run build`)
- [ ] Preview production build (`npm run preview`)
- [ ] Check all links work correctly
- [ ] Test on mobile devices
- [ ] Verify all images load
- [ ] Check console for errors
- [ ] Test all animations

## SEO & Meta Tags

- [ ] Update meta description in `index.html`
- [ ] Add Open Graph image
- [ ] Update Twitter card image
- [ ] Verify page title
- [ ] Add favicon (replace `/vite.svg`)

## Performance

- [ ] Run Lighthouse audit
- [ ] Optimize images (use WebP format)
- [ ] Check bundle size
- [ ] Enable compression on server
- [ ] Set up CDN (optional)

## Deployment Options

### Option 1: Vercel (Easiest)

```bash
npm install -g vercel
vercel login
vercel
```

### Option 2: Netlify

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Option 3: GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run: `npm run deploy`

### Option 4: Custom Server

1. Build: `npm run build`
2. Upload `dist/` folder to server
3. Configure server to serve `index.html` for all routes

## Post-Deployment

- [ ] Test live URL
- [ ] Check SSL certificate
- [ ] Verify custom domain (if applicable)
- [ ] Test on different browsers
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Monitor performance
- [ ] Set up error tracking (Sentry, etc.)

## Environment Variables

If you need environment variables:

1. Copy `.env.example` to `.env`
2. Add your variables
3. Configure in hosting platform

## Custom Domain

### Vercel

1. Go to project settings
2. Add domain
3. Update DNS records

### Netlify

1. Go to domain settings
2. Add custom domain
3. Update DNS records

## Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      # Add deployment step
```

## Monitoring

- Set up uptime monitoring
- Configure error tracking
- Enable performance monitoring
- Set up analytics

---

**Ready to launch? 🚀**
