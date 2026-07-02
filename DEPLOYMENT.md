# Deployment Guide

Follow this guide to deploy the AI Interviewer SaaS in production.

---

## 1. Database & Authentication Setup (Supabase)

1. Create a new project in the [Supabase Dashboard](https://supabase.com).
2. Go to the project settings, and copy your PostgreSQL connection strings:
   - **Transaction Connection URL**: Usually port `6543` with pgBouncer pooling.
   - **Session Direct URL**: Direct connection (usually port `5432`).
3. Set up the schema parameters in your `.env.production` or configuration settings:
   - `DATABASE_URL` (with `pgbouncer=true` parameter)
   - `DIRECT_URL` (direct connect url)
4. Deploy the schema migrations using Prisma:
   ```bash
   npx prisma migrate deploy
   ```
5. Seed database categories:
   ```bash
   npx prisma db seed
   ```

### Auth Configurations
- Set up **Google OAuth credentials** under Supabase **Authentication -> Providers -> Google**.
- Configure redirect URLs in Supabase matching your Vercel URL (e.g. `https://your-app.vercel.app/auth/callback`).

---

## 2. Frontend Hosting (Vercel)

1. Connect your GitHub repository to [Vercel](https://vercel.com).
2. Configure environment settings under **Project Settings -> Environment Variables**:
   - `DATABASE_URL` (Supabase pooled URI)
   - `DIRECT_URL` (Supabase direct connection URI)
   - `NEXT_PUBLIC_SUPABASE_URL` (Supabase Project URL API endpoint)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase Anonymous key)
   - `SUPABASE_SERVICE_ROLE_KEY` (Supabase Service Key)
   - `GEMINI_API_KEY` (Google Gemini API Key)
3. Set the **Build Command** to standard:
   ```bash
   npm run build
   ```
4. Click **Deploy**. Vercel will automatically configure compilation, edge functions, routing, and deploy your site.
