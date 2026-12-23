// Drop-in Vercel Edge Middleware (place at <repo>/middleware.js or <repo>/src/middleware.js).
// Copy createClaudeRoastResponse from templates/cloudflare-pages/functions/_middleware.js into this file or import it.

import { createClaudeRoastResponse } from '../cloudflare-pages/functions/_middleware.js';

export function middleware(request) {
  const blocked = createClaudeRoastResponse(request);
  if (blocked) return blocked;
}

export const config = {
  matcher: '/:path*'
};
