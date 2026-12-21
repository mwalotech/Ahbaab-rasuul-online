# Ahbaab Rasuul Online

Next.js 15 (App Router) + React 19 + TypeScript (strict) + Tailwind CSS + Framer Motion + Supabase.
Languages: English, Arabic (RTL), Kiswahili. Colors: logo green, gold and white on a dark mosque-green base.

## Two modes
- **Demo mode** (no Supabase variables): sample content in memory, demo logins. Good for a first look.
- **Live mode** (Supabase variables set): real login, content and uploads in your database, contact/feedback saved.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run type-check && npm run lint && npm test && npm run build
```
Demo logins (demo mode only): `admin@demo.local` / `demo-admin-123`.

## Go live: Supabase + Vercel (step by step)
1. **Supabase project:** supabase.com > New project. Wait until it is ready.
2. **Database:** SQL Editor > New query. Paste `supabase/schema.sql` > Run. (Optional: paste `supabase/seed.sql` > Run, for sample content.)
3. **Keys:** Project Settings > API. Copy the Project URL and the `anon` (or publishable) key. Never use the `service_role` key in this project.
4. **Create your admin account:** Authentication > Users > Add user (email + password, tick "Auto confirm"). Then in SQL Editor run:
   ```sql
   update public.profiles set role = 'admin' where email = 'YOUR-EMAIL@example.com';
   ```
5. **GitHub:** push this folder to a GitHub repository (`.env.local` is git-ignored).
6. **Vercel:** vercel.com > Add New Project > import the repo. Add environment variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Deploy. Do NOT set `DEMO_AUTH`.
7. **Auth URLs:** Supabase > Authentication > URL Configuration. Set Site URL to your Vercel domain and add it to Redirect URLs.
8. Open `/login`, sign in with the admin account, open `/admin`, add content. Upload buttons put files in the `media` storage bucket (max 50 MB, images, audio, video, PDF).

## How security works
- Browser only has the public anon key. Every table has Row Level Security: anyone can read content, only users whose `profiles.role = 'admin'` can write, and roles cannot be changed from the client.
- `/admin` is guarded by `middleware.ts` and `app/admin/layout.tsx` (role read from the database on the server).
- Contact and feedback go through `/api/contact` and `/api/feedback` (validated with Zod, basic rate limit, stored in `contact_messages` / `feedback`, readable by admins only).
- Demo logins are disabled automatically when Supabase is configured, and in production unless `DEMO_AUTH=true`.

## Routes
`/`, `/about`, `/contact`, `/help-feedback`, `/ahbaab-tv`, `/archive`, `/library`, `/audios`, `/updates`, `/live-session`, `/login`, `/admin`, plus `/api/auth/*`, `/api/contact`, `/api/feedback`.

## Structure
`app/` routes and API, `components/` ui, layout, home, media, library, live, admin. `contexts/` Language, Content (demo or Supabase), AudioPlayer (single persistent player). `lib/supabase/` clients, `lib/services/` adapters, `supabase/` SQL. Content is stored in `content_items (kind, data jsonb)`; admin form fields are defined in `components/admin/fields.ts`.

## Still needed from the client / not done yet
- Live Session is a labelled simulation. A real HLS/WebRTC provider must be connected behind `lib/services/liveService.ts`.
- Real videos, audio, PDFs and verified Qur'an/Burda/Dua texts with permission to use them. No religious text is bundled.
- About text, FAQ answers, contact details and updates are sample copy until approved by the client.
- Contact messages are stored in the database; there is no email notification yet (add a Supabase Edge Function or email provider).
- Rate limiting is in memory per server instance; use a shared store for heavy traffic.
- Content loads in the browser (not server-rendered), so search engines see little of the lists.
- No password-reset or sign-up pages yet: create users in Supabase.
# Ahbaab-rasuul-online
