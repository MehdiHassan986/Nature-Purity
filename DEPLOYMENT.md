# Deployment Guide

This guide explains how to deploy the Nature & Purity e-commerce app to **Render** (backend) and **Vercel** (frontend).

## Prerequisites

- Git repository (already initialized)
- GitHub account with your code pushed to a repo
- Render account (free)
- Vercel account (free)

---

## Step 1: Push Code to GitHub

```bash
git add .
git commit -m "Add deployment configurations"
git push origin main
```

---

## 🚀 Backend Deployment (Render)

### Step 1: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Connect your GitHub account

### Step 2: Create Web Service
1. Click **New +** → **Web Service**
2. Select your GitHub repository
3. Configure:
   - **Name**: `nature-purity-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Root Directory**: `server`

### Step 3: Set Environment Variables
1. In Render dashboard, go to **Environment** section
2. Add variables:
   ```
   NODE_ENV = production
   PORT = 5000
   ```

### Step 4: Deploy
1. Click **Create Web Service**
2. Render will automatically deploy (watch the logs)
3. Once deployed, you'll get a URL like: `https://nature-purity-api.onrender.com`

**Keep this URL for the frontend setup!**

---

## 🌐 Frontend Deployment (Vercel)

### Step 1: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Connect your GitHub account

### Step 2: Create New Project
1. Click **Add New** → **Project**
2. Select your GitHub repository
3. Configure:
   - **Framework Preset**: `Create React App`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`

### Step 3: Set Environment Variables
1. Under **Environment Variables**, add:
   ```
   REACT_APP_API_URL = https://nature-purity-api.onrender.com
   ```
   (Replace with your actual Render URL from Step 1)

### Step 4: Deploy
1. Click **Deploy**
2. Vercel will build and deploy your app
3. You'll get a URL like: `https://nature-purity.vercel.app`

---

## ✅ Verify Deployment

### Test Backend
```bash
curl https://nature-purity-api.onrender.com/api/health
```

### Test Frontend
- Visit your Vercel URL
- Check console (DevTools) for any API errors
- Try adding products to cart and signing up

---

## 🔄 Redeploy After Code Changes

### Backend (Render)
- Auto-deploys when you push to GitHub (if using Render GitHub integration)
- Or manually trigger in Render dashboard

### Frontend (Vercel)
- Auto-deploys on GitHub push
- Or use `vercel deploy` if using Vercel CLI

---

## ⚠️ Common Issues

### "CORS Error" on Frontend
**Solution**: Ensure backend has CORS enabled (already configured in server/index.js)

### "API not responding"
**Check**:
- Render service is running (check logs in Render dashboard)
- REACT_APP_API_URL environment variable is set correctly
- Rebuild/redeploy frontend if you changed the URL

### "Build fails on Vercel"
**Solution**: Make sure all dependencies are in package.json:
```bash
cd frontend directory
npm install (missing-package-name)
```

---

## 📦 Optional: Use Custom Domain

### Vercel Custom Domain
1. Go to **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS instructions

### Render Custom Domain
1. Go to **Settings** → **Custom Domain**
2. Add your domain
3. Update DNS records

---

## 📝 Environment Files

Create `.env` locally for development:
```
REACT_APP_API_URL=http://localhost:5000
```

For production (set in Vercel/Render dashboards):
```
REACT_APP_API_URL=https://your-backend.onrender.com
```

---

## 🆘 Need Help?

- **Render Docs**: https://render.com/docs
- **Vercel Docs**: https://vercel.com/docs
- Check service logs in their dashboards for error messages
