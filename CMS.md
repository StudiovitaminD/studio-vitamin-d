# Studio CMS

Run npm run dev and open /admin. With both settings absent, development uses localStorage on this browser and origin only. Use small test images because browser storage is limited. Demo records do not sync.

For a shared installation:

1. Run cms.sql once in a new Supabase project's SQL editor. Disable public signups in Auth.
2. Create confirmed email/password users in Supabase Auth. Add each trusted editor's user UUID to public.studio_editors via Table Editor. All editors can publish. Removing the row revokes editorial access.
3. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local and the deployment environment. Use the project URL without a trailing slash and only the publishable key. Restart Vite or rebuild. Configure the host to serve index.html on direct application routes.
4. Sign in at /admin. Choose New blog or New work, preview, select Published and click Publish. Check /blogs or /case-study in a signed-out window. Saving another status immediately removes the public entry. Keep published slugs stable to preserve links.

Uploads are public immediately, including draft images. Removing an image from an entry leaves its file in Storage. Sessions require signing in again when the access token expires. Keep a copy of lengthy edits before submitting. Production requires Supabase.
