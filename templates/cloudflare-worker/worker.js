// Drop-in Cloudflare Worker wrapper.
// Copy createClaudeRoastResponse from ../cloudflare-pages/functions/_middleware.js (or import it).

import { createClaudeRoastResponse } from '../cloudflare-pages/functions/_middleware.js';

export default {
  async fetch(request) {
    const blocked = createClaudeRoastResponse(request);
    if (blocked) return blocked;
    return fetch(request);
  }
};
