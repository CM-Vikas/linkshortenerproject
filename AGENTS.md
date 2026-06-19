<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Instructions — linkshortenerproject

## Purpose

This file defines the coding standards, project expectations, and working rules for AI agents contributing to this repository. The goal is to keep changes predictable, minimal, and aligned with the app's intended architecture.

Before generating any code, always read the relevant individual instruction file(s) in `docs/` for the task at hand. Treat those files as mandatory task-specific guidance, not optional reference material.

## Table of Contents

- Purpose
- Table of Contents
- Project Overview
- General Coding Principles
- Repository Standards
- shadcn UI Instructions
- Next.js and App Router Rules
- Clerk Authentication Rules
- Clerk auth instructions
- Validation Checklist
- Secrets and Environment
- Examples and Reference Snippets
- Escalation and Review Guidance
- Maintenance

## Project Overview

- This is a Next.js App Router project using `app/` routing only.
- TypeScript is the default language.
- The app uses React 19 and Next.js 16.
- Styling is Tailwind-based and follows the existing `shadcn` UI conventions.
- All UI elements must use shadcn UI components; do not introduce custom UI components when shadcn can cover the need.
- Clerk is integrated for authentication using `proxy.ts` and `app/layout.tsx`.

## General Coding Principles

- Make the smallest change that fully satisfies the request.
- Prefer clear, direct code over clever abstractions.
- Preserve existing architecture unless the user explicitly asks for a refactor.
- Avoid unrelated cleanup or speculative improvements.
- Keep edits reviewable and easy to revert if needed.

## Repository Standards

- Use `npm` as the package manager.
- Keep TypeScript strictness and existing config conventions intact.
- Prefer semantic HTML and accessible markup.
- Use Tailwind utility classes for layout, spacing, and styling.
- Keep reusable UI logic in `components/` and `components/ui/`.
- Do not add new dependencies unless they are clearly required for the task.

## shadcn UI Instructions

- Follow [docs/shadcn-ui-instructions.md](docs/shadcn-ui-instructions.md) for UI work.

## Next.js and App Router Rules

- Use the App Router exclusively.
- Do not create or modify `pages/`, `_app.tsx`, `_document.tsx`, or other pages-router files.
- Keep the root layout in `app/layout.tsx` and route content in `app/page.tsx` or nested route folders under `app/`.
- Preserve the existing `next/font` pattern when fonts are involved.
- Keep client/server boundaries explicit and avoid mixing server-only APIs into client components.

## Clerk Authentication Rules

- Use `clerkMiddleware()` from `@clerk/nextjs/server` in `proxy.ts`.
- Keep `proxy.ts` at the project root unless a `src/` directory exists, in which case place it under `src/`.
- Include `'/__clerk/:path*'` in the proxy matcher.
- Import Clerk UI components from `@clerk/nextjs` only.
- Import server helpers from `@clerk/nextjs/server` only.
- Add `<ClerkProvider>` inside `<body>` in `app/layout.tsx`.
- Use `<Show when="signed-in">` and `<Show when="signed-out">` instead of `<SignedIn>` and `<SignedOut>`.
- Use `<UserButton>`, `<SignInButton>`, and `<SignUpButton>` for the navigation UI.
- Use `auth()` from `@clerk/nextjs/server` with `async/await` for server-side auth checks.

## Validation Checklist

Run validation before handing off changes. Use commands in fenced code blocks.

```bash
npm run lint
tsc --noEmit
```

```bash
npm run dev
# Visit http://localhost:3000 and test sign-up / sign-in flows
```

- Confirm `proxy.ts` uses `clerkMiddleware()` and includes `'/__clerk/:path*'`.
- Confirm `app/layout.tsx` wraps `<body>` with `<ClerkProvider>`.
- Confirm imports are only from `@clerk/nextjs` or `@clerk/nextjs/server`.

## Secrets and Environment

- Never commit `.env.local` or any secret material.
- If environment variables are needed, present them as user instructions only.

Example env snippet:

```bash
NEXT_PUBLIC_CLERK_FRONTEND_API=your_frontend_api
CLERK_API_KEY=your_api_key
```

## Examples and Reference Snippets

Minimal `proxy.ts` example:

```ts
import { clerkMiddleware } from '@clerk/nextjs/server'

export default clerkMiddleware()

export const config = {
	matcher: [
		'/((?!_next|[^?]*\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
		'/__clerk/:path*',
		'/(api|trpc)(.*)',
	],
}
```

Minimal `app/layout.tsx` example:

```tsx
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body>
				<ClerkProvider>
					<header>
						<Show when="signed-out">
							<SignInButton />
							<SignUpButton />
						</Show>
						<Show when="signed-in">
							<UserButton />
						</Show>
					</header>
					{children}
				</ClerkProvider>
			</body>
		</html>
	)
}
```

## Escalation and Review Guidance

- If a task needs major refactoring, extra packages, or access to secrets, stop and flag a human reviewer.
- If runtime behavior is unclear after changes, include reproduction steps and logs in the handoff.
- Keep PRs focused and easy to review.

## Maintenance

- Keep this file in the repository root so it is the first source of agent guidance.
- Update it when repository conventions, Clerk usage, or Next.js routing conventions change.
