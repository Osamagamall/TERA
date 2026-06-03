# TERA - Angular Application with Vercel Web Analytics

This Angular application is configured with Vercel Web Analytics for tracking page views and user interactions.

## Features

- Angular 17+ standalone components
- Vercel Web Analytics integration
- Modern build configuration

## Vercel Web Analytics Setup

This project has been configured with `@vercel/analytics` following the official Vercel documentation.

### Installation

The `@vercel/analytics` package is already installed in `package.json`:

```json
"dependencies": {
  "@vercel/analytics": "^1.4.1"
}
```

### Configuration

Vercel Analytics is initialized in `src/main.ts` using the `inject()` method:

```typescript
import { inject } from '@vercel/analytics';

// Initialize Vercel Analytics
inject({
  mode: 'production',
  debug: false
});
```

### How It Works

- The analytics script is automatically injected when the app bootstraps
- Page views are tracked automatically
- Custom events can be tracked using the `track()` function from `@vercel/analytics`
- Analytics data is visible in your Vercel dashboard after deployment

### Enabling Analytics on Vercel

1. Deploy this application to Vercel
2. Go to your project's dashboard on Vercel
3. Navigate to the "Analytics" tab in the sidebar
4. Click "Enable" to activate Web Analytics
5. Data will start appearing after users visit your deployed site

## Development

### Prerequisites

- Node.js 18+ recommended
- npm, yarn, pnpm, or bun

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

### Build

```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

## Deployment

This application is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect the Angular framework
4. Deploy!

Or use the Vercel CLI:

```bash
vercel deploy
```

## Learn More

- [Vercel Web Analytics Documentation](https://vercel.com/docs/analytics)
- [Angular Documentation](https://angular.io/docs)
- [Vercel Documentation](https://vercel.com/docs)
