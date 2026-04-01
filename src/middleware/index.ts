import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (_context, next) => {
  // Auth middleware scaffold — passthrough for now.
  // When auth is implemented, this will:
  // 1. Check for JWT in cookies/headers
  // 2. Verify token against JWT_SECRET
  // 3. Set context.locals.user with decoded payload
  // 4. Redirect unauthenticated users on protected routes

  return next();
});
