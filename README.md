
# Misbah Portfolio

A modern, responsive, and bilingual full-stack developer portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Supabase.

Designed to showcase professional skills, projects, services, and personal information through a dynamic, database-driven website with a custom admin dashboard.

## Live Demo

**Live Website:**  
https://misbah-portfolio-woad.vercel.app/

## Features

### Public Website

- Modern and responsive user interface
- English and Bangla language support
- Dynamic portfolio content
- Project showcase
- Skills and services sections
- Profile and About section
- Interactive contact form
- Journey and experience page
- Why Work With Me page
- Professional work process page
- Interactive FAQ
- Calendly meeting booking
- Smooth animations with Framer Motion
- Mobile-friendly navigation

### Admin Dashboard

- Secure admin authentication
- Dynamic project management
- Skills management
- Services management
- Blog content management
- Profile and About section management
- Supabase Storage integration
- Contact message management
- Realtime message inbox
- Read and unread message status
- Permanent message deletion
- Responsive admin sidebar
- Database-driven dashboard statistics

### Backend and Security

- Next.js Route Handlers
- Supabase PostgreSQL database
- Supabase Authentication
- Supabase Realtime
- Supabase Storage
- Row Level Security (RLS)
- Environment-based admin authorization

## Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

### Backend and Database

- Next.js App Router
- Next.js Route Handlers
- Supabase
- PostgreSQL
- Supabase Authentication
- Supabase Realtime
- Supabase Storage
- Row Level Security (RLS)

### Development and Deployment

- Git
- GitHub
- Vercel
- npm

## Project Structure

```text
misbah-portfolio/
|-- app/
|   |-- (public)/
|   |   |-- book-meeting/
|   |   |-- faq/
|   |   |-- journey/
|   |   |-- why-work-with-me/
|   |   |-- work-process/
|   |   `-- layout.tsx
|   |-- admin/
|   |   |-- login/
|   |   `-- page.tsx
|   |-- api/
|   |   `-- contact/
|   |-- layout.tsx
|   `-- page.tsx
|-- components/
|-- lib/
|-- public/
|-- package.json
`-- README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/abdullahalmisbah17/misbah-portfolio.git
```

### 2. Navigate to the project

```bash
cd misbah-portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and configure the required Supabase credentials and admin email.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
ADMIN_EMAIL=your_admin_email
```

Additional environment variables may be required depending on your Supabase configuration.

Never commit private environment variables or secret keys to GitHub.

### 5. Configure Supabase

Create and configure the required database tables, storage buckets, authentication settings, Realtime subscriptions, and Row Level Security policies.

The admin email must match the authorized Supabase authentication account and corresponding RLS policies.

### 6. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 7. Create a production build

```bash
npm run build
```

### 8. Start the production server

```bash
npm run start
```

## Public Routes

| Route | Description |
|---|---|
| `/` | Main portfolio |
| `/journey` | Personal journey |
| `/why-work-with-me` | Professional advantages |
| `/work-process` | Development workflow |
| `/faq` | Frequently asked questions |
| `/book-meeting` | Meeting scheduling |

## Admin Dashboard

The custom admin dashboard provides a centralized interface for managing portfolio content and contact messages.

The dashboard includes:

- Project management
- Skills management
- Services management
- Blog management
- Profile management
- Contact inbox
- Realtime database updates

Access to administrative content is restricted through authentication and database security policies.

## Deployment

The project is deployed on Vercel with GitHub integration.

**Live Website:**  
https://misbah-portfolio-woad.vercel.app/

Production deployment requires the appropriate environment variables and Supabase configuration.

## Developer

**Abdullah Al Misbah**

Full Stack Web Developer

- Portfolio: https://misbah-portfolio-woad.vercel.app/
- GitHub: https://github.com/abdullahalmisbah17
- LinkedIn: https://linkedin.com/in/abdullah-al-misbah-80212841a
- Email: abdullahalmisbah17@gmail.com

## License

All rights reserved unless otherwise stated.
