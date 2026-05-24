# FreshSprout Gardening Website

A modern gardening business landing page built with a React + TypeScript frontend, a Node.js + Express backend, and PostgreSQL for feature and plant data.

## Tech Stack

- React
- TypeScript
- Vite
- Node.js
- Express
- PostgreSQL
- CSS

## Main Features

- Clean, beginner-friendly gardening landing page
- Hero section with headline, subheadline, email signup, and call-to-action buttons
- Feature cards loaded from the backend API
- PostgreSQL-backed feature data
- Clickable plant category cards
- Plant list view with image, price, and stock for each plant
- Fallback preview data when PostgreSQL is not connected
- Responsive layout for desktop and mobile screens

## Install

Install dependencies:

```powershell
npm install
```

## Database Setup

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

Update `.env` with your PostgreSQL connection string:

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/gardening_landing
PORT=4000
```

Create the database in PostgreSQL if it does not already exist, then seed the tables:

```powershell
npm run db:seed
```

The seed command creates:

- `features`
- `plants`

It also adds starter gardening feature cards and sample plant products.

## Start the App

Run the frontend and backend together:

```powershell
npm run dev
```

Open the frontend:

[http://localhost:5173](http://localhost:5173)

The backend API runs at:

[http://localhost:4000](http://localhost:4000)

Useful API endpoints:

```text
GET /api/health
GET /api/features
GET /api/features/:featureId/plants
```

## Build

Create a production build:

```powershell
npm run build
```

Preview the production build:

```powershell
npm run preview
```
