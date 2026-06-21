---
description: Read this file when implementing server actions for authenticated data mutations, typed inputs, and validated database writes.
---
# Server Actions Instructions
This file outlines the conventions for using server actions in this project. Follow these rules whenever implementing data mutations.

## 1. Use Server Actions for Mutations
ALL data mutations in the app must be done via server actions.
Server actions must be called from client components.

## 2. File Naming and Placement
Server action files MUST be named `actions.ts`.
They MUST be colocated in the same directory as the component that calls the server action.

## 3. Type Safety and Validation
ALL data passed to server actions must have explicit TypeScript types.
Do NOT use the `FormData` type.
ALL input must be validated in the server action with `zod` before any mutation runs.

## 4. Authentication First
ALL server actions MUST first check for a logged-in user before continuing with database operations.
If no user is authenticated, stop early.

## 5. Database Access
Database operations in server actions must go through helper functions in the `/data` directory.
Server actions must NOT call Drizzle queries directly.

## 6. Implementation Guidance
Keep server actions small, focused, and easy to reuse.
Do not throw errors from server actions.
Return a typed object with either a `success` property or an `error` property so client components can handle results cleanly.
