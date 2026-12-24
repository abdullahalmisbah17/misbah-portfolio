# Misbah Portfolio

A modern, responsive, and bilingual full-stack developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Supabase.

Designed to showcase professional skills, projects, services, experience, and personal information through a dynamic, database-driven website with a custom admin dashboard.

## Live Demo

Coming soon.

## Features

- Modern and responsive user interface
- English and Bangla language support
- Light and dark theme support
- Dynamic portfolio content
- Project showcase and management
- Skills and services management
- Blog management
- Profile and About section management
- Contact form with database integration
- Admin authentication and dashboard
- Supabase database and storage integration
- Smooth animations and interactive components
- Meeting booking page
- FAQ and professional work process pages

## Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

### Backend & Database

- Next.js API Routes
- Supabase
- PostgreSQL
- Supabase Authentication
- Supabase Storage
- Row Level Security (RLS)

### Development & Deployment

- Git & GitHub
- Vercel

## Project Structure

```text
misbah-portfolio/
├── app/
│   ├── admin/
│   ├── api/
│   ├── book-meeting/
│   ├── faq/
│   ├── journey/
│   ├── why-work-with-me/
│   └── work-process/
├── components/
├── lib/
├── public/
├── middleware / proxy
├── package.json
└── README.md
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

Create a `.env.local` file in the project root and add the required environment variables for Supabase and other configured services.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ADMIN_EMAIL=
```

Never commit private environment variables or secret keys to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Create a production build

```bash
npm run build
```

### 7. Start the production server

```bash
npm start
```

## Deployment

This project is prepared for deployment on Vercel.

## Developer

**Abdullah Al Misbah**

Full Stack Web Developer

- GitHub: [abdullahalmisbah17](https://github.com/abdullahalmisbah17)
- LinkedIn: [Abdullah Al Misbah](https://linkedin.com/in/abdullah-al-misbah-80212841a)
- Email: abdullahalmisbah17@gmail.com

## License

All rights reserved unless otherwise stated.