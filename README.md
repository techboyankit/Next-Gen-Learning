# Next-Gen Learning Dashboard

A modern, high-performance student learning dashboard built using Next.js App Router, Supabase, Tailwind CSS, and Framer Motion.

## Overview

The application provides a futuristic learning experience through a responsive Bento Grid dashboard that displays active courses, learning progress, activity insights, and personalized student information.

## Tech Stack

* Next.js (App Router)
* TypeScript
* Supabase PostgreSQL
* Tailwind CSS
* Framer Motion
* Lucide React

## Key Features

* Responsive Bento Grid Layout
* Dynamic Course Management
* Server-Side Data Fetching
* Interactive Sidebar Navigation


### Server Components

Dashboard data is fetched using Next.js Server Components to reduce client-side JavaScript and improve performance.

### Client Components

Interactive elements such as navigation, animations, and progress indicators are implemented using Client Components and Framer Motion.

## Database Schema

## Performance Considerations

* Server-side data fetching
* Component-based architecture
* Optimized rendering strategy

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Local Setup

```bash
npm install

npm run dev
```

## Deployment

The application is deployed using Vercel and connected to a Supabase PostgreSQL backend.
