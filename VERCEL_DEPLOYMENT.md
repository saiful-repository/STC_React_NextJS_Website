# Vercel Deployment Guide for STC Next.js App

## Overview
This guide explains how to deploy the STC Next.js application to Vercel with proper internationalization support.

## Configuration Files Created

### 1. `vercel.json`
- Configures build commands and output directory
- Sets up function timeouts for dynamic routes
- Configures rewrites for locale routing
- Adds security headers and caching rules

### 2. Updated `next.config.ts`
- Added `output: 'standalone'` for better Vercel compatibility
- Configured redirects for root path to `/en`
- Added security headers
- Enabled compression and optimization

### 3. Updated `src/middleware.ts`
- Improved locale detection and routing
- Better handling of root path redirects
- Excludes internal Next.js paths from middleware

### 4. Updated `src/app/page.tsx`
- Simplified root page to use proper redirect
- Removed direct component rendering that could cause issues

### 5. `.vercelignore`
- Excludes unnecessary files from deployment
- Improves build performance

## Deployment Steps

### 1. Install Vercel CLI (if not already installed)
```bash
npm i -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy to Vercel
```bash
# From the stc-nextjs directory
vercel --prod
```

### 4. Alternative: Use the deployment script
```bash
chmod +x deploy.sh
./deploy.sh
```

## Environment Variables

Set these in your Vercel dashboard:

- `NEXT_PUBLIC_APP_URL`: Your Vercel app URL
- `NODE_ENV`: `production`
- `NEXT_TELEMETRY_DISABLED`: `1`

## Routing Structure

The app uses the following routing structure:
- `/` → Redirects to `/en`
- `/en` → English homepage
- `/ar` → Arabic homepage
- `/en/about` → English about page
- `/ar/about` → Arabic about page
- etc.

## Troubleshooting

### 404 Errors
1. Ensure all locale pages exist in `src/app/[locale]/`
2. Check that middleware is properly configured
3. Verify `vercel.json` rewrites are correct

### Build Errors
1. Check that all dependencies are in `package.json`
2. Ensure TypeScript compilation passes locally
3. Verify environment variables are set in Vercel

### Performance Issues
1. Check function timeouts in `vercel.json`
2. Optimize images and assets
3. Enable caching headers for static assets

## Monitoring

After deployment, monitor:
- Build logs in Vercel dashboard
- Function execution times
- Error rates in Vercel analytics
- Page load performance

## Support

If you encounter issues:
1. Check Vercel deployment logs
2. Verify local build works: `npm run build`
3. Test locally: `npm run dev`
4. Review Next.js and Vercel documentation 