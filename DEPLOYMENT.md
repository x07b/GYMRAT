# GainAI - Deployment Guide

## 🚀 Local Development

### Prerequisites
- Node.js 16+ installed
- npm, yarn, or pnpm package manager

### Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:5173 in browser
```

The app will auto-reload when you make changes.

---

## 🔨 Building for Production

### Create Optimized Build
```bash
npm run build
```

Output directory: `dist/`
Build time: ~30-60 seconds

### Preview Production Build
```bash
npm run preview
```

This starts a local server showing the production build.

---

## 📦 Deployment Platforms

### Option 1: Vercel (Recommended)

**Why**: Zero-config deployment, auto-deploy from Git

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts to connect your Git repo
```

**Vercel Dashboard**:
1. Go to vercel.com
2. Import your Git repository
3. Click "Deploy"
4. Done! Auto-deploys on every push

### Option 2: Netlify

**Why**: Simple, free tier, great for static sites

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

**Or via Dashboard**:
1. Go to netlify.com
2. Connect Git repository
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Click Deploy

### Option 3: GitHub Pages

**Why**: Free, integrates with GitHub

1. Update `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/gainai/',  // Your repo name
})
```

2. Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

3. Go to Settings > Pages
4. Set Source to `gh-pages` branch

### Option 4: AWS Amplify

**Why**: Full AWS integration, scalable

```bash
# Install Amplify CLI
npm i -g @aws-amplify/cli

# Configure
amplify init

# Deploy
amplify publish
```

### Option 5: Railway

**Why**: Modern, simple platform

1. Go to railway.app
2. Create new project
3. Connect GitHub repo
4. Set build command: `npm run build`
5. Set start command: `npm run preview`
6. Deploy

### Option 6: Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 4173
CMD ["npm", "run", "preview"]
```

Build & run:
```bash
docker build -t gainai .
docker run -p 4173:4173 gainai
```

---

## 🔧 Environment Variables

### For Production

Create `.env.production` (never commit this):

```env
# API Configuration
VITE_API_URL=https://your-api.com
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=xxxxx
VITE_OPENAI_API_KEY=sk-xxxxx

# Analytics
VITE_GA_ID=G-xxxxxxx
VITE_SENTRY_DSN=https://xxxx@sentry.io/xxxxx
```

### Set on Hosting Platform

**Vercel**:
1. Project Settings > Environment Variables
2. Add each variable
3. Redeploy

**Netlify**:
1. Build & Deploy > Environment
2. Add each variable
3. Redeploy

---

## 🚨 Common Issues & Solutions

### Issue: Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### Issue: Port Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### Issue: Large Bundle Size
```bash
# Analyze bundle
npm install -g vite-plugin-visualizer
# Check dist/stats.html after build
```

### Issue: CORS Errors
Make sure your backend has proper CORS headers:
```javascript
headers: {
  'Access-Control-Allow-Origin': 'https://yourdomain.com',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
}
```

---

## ✅ Pre-Deployment Checklist

### Code Quality
- [ ] Run `npm run type-check` - no errors
- [ ] Run `npm run lint` - no errors
- [ ] Test all pages in production build
- [ ] Check responsive design on mobile

### Performance
- [ ] Run Lighthouse audit
- [ ] Check bundle size
- [ ] Test image optimization
- [ ] Verify lazy loading

### Security
- [ ] Update all dependencies: `npm update`
- [ ] Check for vulnerabilities: `npm audit`
- [ ] Remove console.logs from code
- [ ] Check for secrets in code

### Testing
- [ ] Test landing page
- [ ] Test authentication flow
- [ ] Test dashboard features
- [ ] Test mobile responsiveness
- [ ] Test form submissions
- [ ] Test navigation

### Configuration
- [ ] Set proper environment variables
- [ ] Configure CORS if needed
- [ ] Set up error logging (Sentry)
- [ ] Configure analytics
- [ ] Set up monitoring

---

## 📈 Post-Deployment

### Monitoring
1. **Set up Error Tracking**:
   - Go to sentry.io
   - Create project
   - Add DSN to `.env`

2. **Analytics**:
   - Set up Google Analytics
   - Configure events
   - Monitor user behavior

3. **Performance**:
   - Monitor build times
   - Check bundle size trends
   - Monitor page load times

### Maintenance
- Monitor error logs daily
- Update dependencies monthly
- Plan feature releases
- Gather user feedback
- Schedule security audits

---

## 🔗 Domain Setup

### Adding Custom Domain

**Vercel**:
1. Project Settings > Domains
2. Enter domain
3. Add DNS records shown

**Netlify**:
1. Domain Settings
2. Custom domain
3. Update DNS at registrar

### SSL Certificate
- Vercel: Automatic
- Netlify: Automatic
- Others: Use Let's Encrypt

---

## 📊 Deployment Comparison

| Platform | Cost | Setup | Features | Best For |
|----------|------|-------|----------|----------|
| Vercel | Free+ | 1 min | Auto-deploy, analytics | Startups |
| Netlify | Free+ | 2 min | Forms, CMS, CI/CD | Teams |
| GitHub Pages | Free | 5 min | Git-native | Open source |
| Railway | Free+ | 3 min | Simple, fast | Quick deploys |
| AWS Amplify | Free+ | 10 min | Full AWS integration | Enterprise |
| Docker | Varies | 15 min | Self-hosted | Full control |

---

## 🎯 Recommended Setup

### For Learning/Testing
```
Use: Vercel
Cost: Free
Time: 1 minute
```

### For Production
```
Use: Vercel + Supabase
Cost: ~$30-50/month
Features: Full-stack, scalable
```

### For Enterprise
```
Use: AWS Amplify + RDS
Cost: $100-500+/month
Features: Full control, scalable
```

---

## 📋 Post-Launch Checklist

- [ ] Domain is working
- [ ] SSL certificate is valid
- [ ] All pages load correctly
- [ ] Forms submit successfully
- [ ] Mobile design works
- [ ] Error logging is active
- [ ] Analytics are tracking
- [ ] Backups are configured
- [ ] Auto-scaling is enabled
- [ ] Monitoring alerts are set

---

## 🆘 Getting Help

### Deployment Issues
1. Check platform's documentation
2. Review build logs
3. Check environment variables
4. Try rebuilding
5. Contact platform support

### Code Issues
1. Check browser console (F12)
2. Check network tab for API errors
3. Review error logs
4. Test locally with `npm run dev`
5. Check GitHub issues

---

## 🚀 Zero-Downtime Deployment

For production updates:

1. **Test staging first**:
   - Push to staging branch
   - Verify on staging server
   - Get approval

2. **Deploy main**:
   - Merge to main branch
   - Automatic deployment starts
   - Monitor for errors

3. **Rollback if needed**:
   - Revert commit
   - Previous version auto-deploys
   - <30 seconds downtime

---

## 📞 Support Contacts

### Vercel Support
- Docs: vercel.com/docs
- Status: status.vercel.com
- Community: vercel.com/community

### Netlify Support
- Docs: docs.netlify.com
- Support: app.netlify.com/support
- Community: community.netlify.com

### Supabase Support
- Docs: supabase.com/docs
- Discord: discord.supabase.com

---

## ✨ Summary

GainAI is ready to be deployed to production. Recommended flow:

1. **Test Locally**: `npm run dev`
2. **Build**: `npm run build`
3. **Deploy to Vercel**: `vercel`
4. **Add Domain**: Configure DNS
5. **Monitor**: Set up error tracking
6. **Iterate**: Deploy updates as needed

**Estimated setup time**: 5-15 minutes
**Estimated cost**: Free-$50/month

Good luck with your deployment! 🚀
