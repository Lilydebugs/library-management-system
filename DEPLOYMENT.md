# Deployment Guide

## Database (Neon PostgreSQL)
- Provisioned a serverless PostgreSQL instance on Neon (eu-central-1).
- Configured DATABASE_URL with ?sslmode=require.

## Backend (api/ on Render)
- *Root Directory:* api- *Build Command:* 
pm install && npx prisma generate && npm run build- *Start Command:* 
px prisma db push && npm run start:prod- *Environment Variables:* DATABASE_URL, JWT_SECRET, FRONTEND_URL
## Frontend (client/ on Vercel)
- *Root Directory:* client- *Build Command:* 
pm run build- *Output Directory:* dist- *Environment Variables:* VITE_API_URL pointing to the deployed Render API URL.

## Issues Resolved
1. *Prisma Client Generation in Production:* Added 
px prisma generate to the Render build command.
2. *SPA Deep-Link Routing (404 on refresh):* Added ercel.json rewrite rule redirecting all routes to /index.html.
3. *CORS Policy:* Configured app.enableCors() in api/src/main.ts.
