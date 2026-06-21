---
description: This file describes the UI component guidelines for the project, specifically focusing on using shadcn UI components.
---
# shadcn UI — Instructions

Purpose
- Keep all UI work aligned with the app's shadcn-based design system.

Key rules
- All UI elements in this app must use shadcn UI components.
- Do not create custom UI components when a shadcn component or composition will do.
- Prefer importing from `components/ui/` and extending the existing shadcn patterns already used in the repo.
- Avoid introducing new visual primitives, styling systems, or component libraries.
- Keep UI changes consistent with the current Tailwind and shadcn conventions.

Implementation notes
- Reuse existing shadcn components such as buttons, dialogs, inputs, sheets, dropdowns, and cards instead of building bespoke replacements.
- If a UI control is missing, add it in the shadcn style rather than inventing a separate custom component system.
- Keep component APIs simple and composable.

Validation checklist
- Confirm new UI uses shadcn components from `components/ui/`.
- Confirm no bespoke UI component library or custom design system was introduced.

When to escalate
- If the requested UI requires a new dependency, a major design-system change, or conflicts with the shadcn-only rule, stop and request human review.