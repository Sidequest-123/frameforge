# FrameForge

A mobile-friendly AI video workspace with a static website and a separate secure generation API.

## Current features
- Text-to-video and image-to-video project setup
- Local image preview and image upload to the backend only when Generate is pressed
- Real generation requests through the server-side Wan 2.2 model integration
- Generation status polling, video preview, and an output link
- Mobile-friendly layout

## Important: two parts must be deployed
1. **Website:** GitHub Pages serves `index.html`.
2. **Backend:** the Node.js app in `server/` must be deployed to a server that supports Node.js. The website cannot generate videos using GitHub Pages alone.

After deploying the backend, enter its public HTTPS address in the website's **Backend URL** field.

## Backend setup
See [server/README.md](server/README.md). The backend requires a Replicate API token stored as a server environment variable named `REPLICATE_API_TOKEN`. Never put the token in `index.html`, commit it to GitHub, or send it in chat.

Video generation may incur provider charges. Have a parent or guardian review the provider's terms and any billing before enabling paid generation.

## Provider
The starter backend uses the Wan 2.2 5B fast model through Replicate for both text-to-video and image-to-video requests. Provider model availability, pricing, input limits, and output retention can change; check the provider's current model page before use.

## Before making this public
Add user sign-in, per-user quotas, persistent video storage, stronger abuse protection, and clear usage/billing limits. This starter backend is for controlled testing, not an unrestricted public service.

Only upload images and likenesses you have permission to use. Do not create deceptive or non-consensual content.
