# Vercel Deployment Fix

## Issue
When deploying the Sales Dashboard application to Vercel, users encountered deployment errors. There were two main issues:

1. The `vercel.json` file contained a `builds` section that was conflicting with Vercel's automatic Next.js detection.
2. Vercel was not properly detecting the Next.js application structure with the `app` directory located in `src/app`.

## Root Cause
The main issue was in the `vercel.json` configuration. Initially, it contained a `builds` section that conflicted with Vercel's automatic Next.js detection. Later, even after removing that section, Vercel was still not properly detecting the application because the Next.js app directory was in `src/app` rather than the project root.

## Solution
The fix involved modifying the `vercel.json` file to explicitly specify the framework:

### Before (causing issues):
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next",
      "config": {
        "includeFiles": ["next.config.js", "next.config.ts"]
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/"
    }
  ]
}
```

### After (fixed):
```json
{
  "version": 2,
  "framework": "nextjs",
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/"
    }
  ]
}
```

## Additional Improvements
1. Updated the GitHub Actions workflow to use Node.js 20.x instead of 18.x for better compatibility with Next.js 15
2. Ensured the deployment documentation reflects the correct process

## Deployment Steps (Updated)
1. Commit and push these changes to your GitHub repository
2. Sign in to Vercel
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect the Next.js framework
6. Click "Deploy"
7. Your application should deploy successfully

## Notes
- Vercel's automatic detection works better for Next.js applications than manual configuration
- Removing the `builds` section allows Vercel to use its optimized build process for Next.js
- Explicitly specifying `"framework": "nextjs"` helps Vercel properly detect and configure Next.js applications with non-standard directory structures
- The routes configuration is still valid and useful for handling routing