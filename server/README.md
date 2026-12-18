# FrameForge backend

This server keeps the Replicate API token off the public GitHub Pages website.

## Requirements
- Node.js 18 or newer
- A Replicate account and API token (provider usage may be charged)

## Run locally
1. Copy `.env.example` to `.env`.
2. Put your provider token in `REPLICATE_API_TOKEN` inside the server environment only.
3. Set `ALLOWED_ORIGIN` to the exact website origin.
4. Run `npm install` and `npm start`.

Never commit `.env`, share a token in chat, or place it in browser JavaScript. Add `.env` to `.gitignore` before using a local environment.

## API
- `GET /api/health`
- `POST /api/generate` with `{ mode: "text" | "image", prompt, imageData?, aspectRatio }`
- `GET /api/status/:id`

The generation route uses the Wan 2.2 5B fast model through Replicate. Image uploads are limited to 4 MB. Provider output URLs are temporary; production deployments should copy finished files to storage you control and add user authentication, quotas, and abuse protection before opening the service publicly.
