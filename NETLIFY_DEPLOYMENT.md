# Netlify Deployment Guide for CJ's Minglers

This guide will walk you through deploying your CJ's Minglers application to Netlify.

## Prerequisites

1. A Netlify account (sign up at [netlify.com](https://www.netlify.com))
2. Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
3. Your Supabase project URL and keys ready

## Step 1: Prepare Your Project

### 1.1 Create a `netlify.toml` file

Create a `netlify.toml` file in your project root with the following configuration:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### 1.2 Update Environment Variables

Make sure you have a `.env.example` file (or document your environment variables):

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key
VITE_API_URL=your_backend_api_url
```

## Step 2: Deploy via Netlify Dashboard

### 2.1 Connect Your Repository

1. Log in to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose your Git provider (GitHub, GitLab, or Bitbucket)
4. Authorize Netlify to access your repositories
5. Select your `minglers-gold-spark-main` repository

### 2.2 Configure Build Settings

Netlify should auto-detect your build settings, but verify:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Base directory:** (leave empty unless your project is in a subfolder)

### 2.3 Add Environment Variables

1. In the **"Environment variables"** section, click **"Add variable"**
2. Add each variable:
   - `VITE_SUPABASE_URL` = Your Supabase project URL
   - `VITE_SUPABASE_PUBLISHABLE_KEY` = Your Supabase anon/public key
   - `VITE_API_URL` = Your backend API URL (if different from default)

### 2.4 Deploy

1. Click **"Deploy site"**
2. Wait for the build to complete (usually 2-5 minutes)
3. Your site will be live at a URL like `https://random-name-123.netlify.app`

## Step 3: Configure Custom Domain (Optional)

1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter your domain name (e.g., `cjsminglers.com`)
4. Follow Netlify's DNS configuration instructions
5. Update your DNS records as instructed

## Step 4: Update Supabase Redirect URLs

After deployment, you need to update your Supabase authentication settings:

1. Go to your [Supabase Dashboard](https://app.supabase.com)
2. Navigate to **Authentication** → **URL Configuration**
3. Add your Netlify URL to **Redirect URLs:**
   - `https://your-site.netlify.app`
   - `https://your-site.netlify.app/auth/login`
   - `https://your-site.netlify.app/dashboard/profile`
4. If using a custom domain, also add:
   - `https://yourdomain.com`
   - `https://yourdomain.com/auth/login`
   - `https://yourdomain.com/dashboard/profile`

## Step 5: Enable Google OAuth (If Using)

1. In Supabase Dashboard → **Authentication** → **Providers**
2. Enable **Google** provider
3. Add your **Client ID** and **Client Secret** from Google Cloud Console
4. Add redirect URLs:
   - `https://your-site.netlify.app`
   - `https://yourdomain.com` (if using custom domain)

## Step 6: Continuous Deployment

Netlify automatically deploys when you push to your main branch:

1. Make changes to your code
2. Commit and push to your repository
3. Netlify will automatically rebuild and deploy

## Troubleshooting

### Build Fails

- Check build logs in Netlify dashboard
- Ensure all dependencies are in `package.json`
- Verify Node version matches (Netlify uses Node 18 by default)

### Environment Variables Not Working

- Make sure variables start with `VITE_` for Vite projects
- Redeploy after adding new variables
- Check variable names match exactly (case-sensitive)

### Authentication Issues

- Verify Supabase redirect URLs include your Netlify domain
- Check that `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are set correctly
- Clear browser cache and cookies

### 404 Errors on Refresh

- Ensure `netlify.toml` has the redirect rule (should be auto-configured)
- Check that `publish` directory is set to `dist`

## Additional Resources

- [Netlify Documentation](https://docs.netlify.com)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#netlify)
- [Supabase Authentication Setup](https://supabase.com/docs/guides/auth)

## Quick Deploy Button

You can also use Netlify's one-click deploy:

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge-id/deploy-status)](https://app.netlify.com/sites/your-site/deploys)

---

**Need Help?** Check Netlify's [community forum](https://answers.netlify.com) or [documentation](https://docs.netlify.com).

