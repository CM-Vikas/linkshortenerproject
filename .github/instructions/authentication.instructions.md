---
description: This file documents the authentication rules and implementation guidance for using Clerk in the app.
---
# Clerk Authentication — Instructions

Purpose
- Document the app's auth rules and minimal implementation guidance using Clerk.

Key rules
- All authentication MUST be handled by Clerk. No other auth providers or custom auth flows are allowed.
- The `/dashboard` route is protected and requires the user to be signed in.
- If a signed-in user visits the homepage (`/`), redirect them to `/dashboard`.
- Clerk sign-in and sign-up UI must launch as modals (do not navigate to separate pages).

Implementation notes
- Use `clerkMiddleware()` in `proxy.ts` to proxy Clerk requests and match `'/__clerk/:path*'`.
- Wrap `<body>` with `<ClerkProvider>` in `app/layout.tsx` and import Clerk UI components from `@clerk/nextjs` only.
- Server-side protection (recommended): use `auth()` from `@clerk/nextjs/server` in route handlers or server components to check session and redirect.

Minimal examples

Protecting `/dashboard` (server component example):

```ts
// app/dashboard/page.tsx (server)
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const { userId } = auth()
  if (!userId) redirect('/sign-in') // or redirect to modal trigger route
  return <div>Dashboard content</div>
}
```

Redirect signed-in users from `/` to `/dashboard` (server component):

```ts
// app/page.tsx (server)
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default function HomePage() {
  const { userId } = auth()
  if (userId) redirect('/dashboard')
  return <div>Public homepage</div>
}
```

Sign-in / Sign-up modal behavior
- Use Clerk's client components such as `SignInButton` and `SignUpButton` configured to open modals. Do not implement custom page-based flows.

Validation checklist
- Confirm `proxy.ts` uses `clerkMiddleware()` and includes `'/__clerk/:path*'`.
- Confirm `app/layout.tsx` wraps `<body>` with `<ClerkProvider>`.
- Confirm `/dashboard` route requires a signed-in user (server-side `auth()` or equivalent).
- Confirm homepage redirects signed-in users to `/dashboard`.

Commands
```bash
npm run lint
tsc --noEmit
npm run dev
# Manually test: sign-up, sign-in modal flows and /dashboard access
```

When to escalate
- If a change requires secrets, new packages, or modifying CI, stop and request human review.
- If multi-provider auth is requested, escalate — this repo enforces Clerk-only auth.
