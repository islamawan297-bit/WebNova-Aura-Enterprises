# WebNova Aura Enterprises

A professional demonstration agency website for **WebNova Aura Enterprises**, built with a modern dark technology agency aesthetic and a scalable full-stack foundation.

## Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Backend / Auth Preparation:** Supabase (`@supabase/supabase-js`, `@supabase/ssr`)
- **Linting:** ESLint (`eslint-config-next`)
- **Package Manager:** npm
- **Version Control:** Git & GitHub

## Project Structure

```text
src/
  app/            # Next.js App Router pages, layouts, and global styles
  components/     # Reusable UI components
  lib/
    supabase/     # Reusable Supabase client, server, and middleware helpers
  types/          # Shared TypeScript types and interfaces
  hooks/          # Custom React hooks
  utils/          # Utility functions
public/
  images/         # Static image assets
  icons/          # Static icon assets
```

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd "WebNova Aura Enterprises"
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase project credentials:

```bash
cp .env.example .env.local
```

Required variables:

- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase anonymous/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Your Supabase service role key (server-side only; never expose in client-side code)

> **Note:** `.env.local` is ignored by Git and must never be committed.

## Local Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Build & Verification Commands

- **Lint:** `npm run lint`
- **Production Build:** `npm run build`
- **Start Production Server:** `npm run start`
