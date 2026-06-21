---
description: Read this file to understand the data fetching conventions and best practices for this project.
---
# Data Fetching Instructions
This file outlines the conventions and best practices for data fetching in this Next.js project. Follow these guidelines to ensure consistency, performance, and maintainability when implementing data fetching logic.

## 1. Use Server Components for Data Fetching
In Next.js, ALWAYS use server components for data fetching. NEVER use client components for data fetching.

## 2. Data Fetching Methods
ALWAYS use the helper functions in the /data directory to fetch data. NEVER fetch data directly in the component file.

ALL helper functions inteh /data directory shoud use Drizzle ORM for database queries. NEVER use raw SQL or other database libraries.