# zBlog

A clean, modern blogging app with a sky blue theme. Anyone can read posts, and signed-in users can write, edit, and delete their own, while admins can remove any post.

This app connects to the [zBlog API](https://github.com/Briestro/zBlog-backend).

## Tech Stack

- **Vue 3** (Composition API)
- **Vite** for development and builds
- **Pinia** for global state (authentication)
- **Vue Router 4** with a route guard for protected pages
- **Axios** with request and response interceptors
- Custom CSS, set in **DM Serif Display** and **Sora**

## Features

### Everyone
- Browse all posts on the home page, with a short excerpt on each card
- Read full posts with author and date
- Register and log in, with sessions that persist across refreshes

### Signed-in users
- Create new posts
- Edit and delete their own posts

### Admins
- Delete any post

### General
- Protected routes that redirect guests to the login page
- Automatic logout when a session expires
- Loading and empty states, with error messages for failed actions
- Mobile-friendly layout with a compact navigation bar on small screens

## Getting Started

### Prerequisites

- Node.js 18 or later
- A running instance of the zBlog API

### Installation

```bash
git clone https://github.com/Briestro/zBlog-frontend.git
cd zBlog-frontend
npm install
```

### Environment Variables

For local development, no setup is needed. Requests to `/api` are proxied to the API at `http://localhost:5000`, so start the API first.

For a hosted API, create a `.env` file in the project root:

```env
VITE_API_URL=https://your-api-url.onrender.com
```

Use the API's base URL with no trailing slash. Vite reads it at build time, so rebuild after changing it.

### Run

```bash
npm run dev
```

The app runs at `http://localhost:3000`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
├── public/            # Favicon
├── src/
│   ├── components/    # Navbar, post card
│   ├── router/        # Routes and auth guard
│   ├── stores/        # Pinia auth store
│   ├── views/         # Home, Post, Create, Edit, Login, Register
│   ├── axios.js       # Axios instance with token and error handling
│   └── style.css      # Theme and global styles
├── vercel.json        # SPA rewrite rule for Vercel
└── vite.config.js
```

## Deployment

Hosted on **Vercel**, with the API on **Render** and the database on **MongoDB Atlas**. Set `VITE_API_URL` in the Vercel project settings to the API URL. The `vercel.json` rewrite lets direct links and page refreshes work with Vue Router.

## Author

**Brian Kelly Roque**
