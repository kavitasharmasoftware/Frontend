# Project Setup Guide

This document explains how to set up and run the Sales Dashboard project.

## Prerequisites

1. Node.js (version 18.17 or later)
2. npm, yarn, or pnpm package manager

## Installation Steps

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd sales-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Project Structure

- `src/app/` - Main application pages and layout
- `src/components/` - Reusable UI components
- `src/types/` - TypeScript type definitions

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm start` - Starts the production server
- `npm run lint` - Runs the linter

## Technologies Used

- Next.js 15
- TypeScript
- Tailwind CSS
- Recharts for data visualization