  # Astro 5 + Cloudflare Pages + Tailwind v4 Reference

> **Purpose:** Provide Claude Code with project context so it doesn't need to web search for common patterns.

---

## Project Structure

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Header.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── api/
│   │       └── hello.ts
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── wrangler.toml
├── package.json
└── tsconfig.json
```

---

## Configuration Files

### astro.config.mjs

```javascript
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'server', // 'server' for full SSR, 'hybrid' for mixed
  adapter: cloudflare(),
  vite: {
    plugins: [tailwindcss()]
  }
});
```

### wrangler.toml

```toml
name = "my-astro-site"
compatibility_date = "2024-12-01"
compatibility_flags = ["nodejs_compat"]

[build]
command = "npm run build"

[site]
bucket = "./dist"

# Optional: KV namespace binding
# [[kv_namespaces]]
# binding = "MY_KV"
# id = "your-kv-id"

# Optional: D1 database binding
# [[d1_databases]]
# binding = "DB"
# database_name = "my-db"
# database_id = "your-d1-id"
```

### package.json (typical dependencies)

```json
{
  "dependencies": {
    "astro": "^5.0.0",
    "@astrojs/cloudflare": "^12.0.0"
  },
  "devDependencies": {
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0",
    "wrangler": "^3.0.0",
    "typescript": "^5.0.0"
  }
}
```

---

## Tailwind CSS v4 Setup

Tailwind v4 uses a Vite plugin instead of PostCSS. No `tailwind.config.js` required.

### Installation

```bash
npm install tailwindcss @tailwindcss/vite
```

### src/styles/global.css

```css
@import "tailwindcss";

/* Custom theme overrides (optional) */
@theme {
  --color-primary: #3b82f6;
  --color-secondary: #10b981;
}

/* Custom utilities (optional) */
@utility container-narrow {
  max-width: 48rem;
  margin-inline: auto;
  padding-inline: 1rem;
}
```

### Import in Layout.astro

```astro
---
import '../styles/global.css';
---
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{Astro.props.title}</title>
  </head>
  <body>
    <slot />
  </body>
</html>
```

---

## Cloudflare Runtime & Bindings

### Accessing Cloudflare Environment

In any `.astro` file or API route:

```astro
---
const runtime = Astro.locals.runtime;
const { env, ctx, caches } = runtime;

// Access KV
const value = await env.MY_KV.get('key');

// Access D1
const result = await env.DB.prepare('SELECT * FROM users').all();

// Access R2
const object = await env.MY_BUCKET.get('file.txt');
---
```

### API Routes (src/pages/api/hello.ts)

```typescript
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ locals }) => {
  const { env } = locals.runtime;
  
  // Use Cloudflare bindings
  const data = await env.MY_KV.get('key');
  
  return new Response(JSON.stringify({ data }), {
    headers: { 'Content-Type': 'application/json' }
  });
};

export const POST: APIRoute = async ({ request, locals }) => {
  const body = await request.json();
  const { env } = locals.runtime;
  
  await env.MY_KV.put('key', JSON.stringify(body));
  
  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
};
```

### Type Definitions (src/env.d.ts)

```typescript
/// <reference types="astro/client" />

type Runtime = import('@astrojs/cloudflare').Runtime<Env>;

interface Env {
  MY_KV: KVNamespace;
  DB: D1Database;
  MY_BUCKET: R2Bucket;
}

declare namespace App {
  interface Locals extends Runtime {}
}
```

---

## Common Patterns

### Hybrid Rendering (static + SSR)

```javascript
// astro.config.mjs
export default defineConfig({
  output: 'hybrid', // Default static, opt-in to SSR
  adapter: cloudflare()
});
```

```astro
---
// This page will be server-rendered
export const prerender = false;
---
```

```astro
---
// This page will be static (default in hybrid mode)
export const prerender = true;
---
```

### Dynamic Routes

```
src/pages/
├── blog/
│   ├── [slug].astro      # /blog/my-post
│   └── [...path].astro   # /blog/any/nested/path
```

### Middleware (src/middleware.ts)

```typescript
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async ({ locals, request }, next) => {
  // Add custom data to locals
  locals.user = await getUser(request);
  
  return next();
});
```

---

## Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Deploy to Cloudflare Pages
npx wrangler pages deploy dist

# Or connect to Git for automatic deployments via Cloudflare dashboard
```

---

## Gotchas & Tips

1. **Node.js APIs:** Enable `nodejs_compat` flag in wrangler.toml for Node.js compatibility
2. **Environment variables:** Use `wrangler.toml` or Cloudflare dashboard, access via `env.VAR_NAME`
3. **Static assets:** Put in `public/` folder, served from root path
4. **Build output:** Cloudflare adapter outputs to `dist/`
5. **Local dev with bindings:** Use `wrangler pages dev` instead of `astro dev` to test bindings locally
6. **Tailwind v4:** No config file needed, use `@theme` in CSS for customization
