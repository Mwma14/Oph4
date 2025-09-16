# Myanmar Telecom Services Platform

## Overview
A full-stack web application for purchasing telecom services (data packages, minutes, points, etc.) for various Myanmar operators (ATOM, MPT, MYTEL, OOREDOO). Built with React frontend and Express backend using TypeScript.

## Project Architecture
- **Frontend**: React + Vite, Wouter routing, shadcn/ui components, TailwindCSS
- **Backend**: Express.js with TypeScript, Drizzle ORM
- **Database**: PostgreSQL (Replit built-in database)
- **Styling**: TailwindCSS with dark mode support
- **Build System**: Vite for frontend, esbuild for backend production builds

## Key Features
- User authentication and profiles
- Credit-based purchasing system
- Multiple telecom operators support
- Product categories (Data, Minutes, Points, Packages, Beautiful Numbers)
- Admin panel for managing products and orders
- Payment integration (KPay, Wave Pay)
- Order tracking and history

## Recent Changes
- **2025-09-16**: Initial setup in Replit environment
  - Configured PostgreSQL database with Drizzle schema
  - Set up development workflow on port 5000
  - Configured deployment for production
  - Verified all components load correctly

## Database Schema
- Users (with roles and credit balances)
- Operators (telecom companies)
- Categories (service types)
- Products (available services)
- Orders (purchase transactions)
- Credit Requests (payment requests)

## Development Commands
- `npm run dev` - Start development server (frontend + backend)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:push` - Push database schema changes

## Current Status
✅ Database configured and schema deployed
✅ Development server running on port 5000
✅ Frontend and backend properly integrated
✅ Deployment configuration set up

## Environment
- Host: 0.0.0.0 (for Replit proxy compatibility)
- Port: 5000 (required for Replit)
- Database: PostgreSQL with environment variables set