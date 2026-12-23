# Studio Vitamin D contact page

## Frontend
Replace the project's src folder with the included src. Keep your existing
Assets, public directory and package.json. The contact page uses the existing
React/Vite layout, Poppins font, route registry and GSAP.

## Google Sheets submissions
The live contact form has three fields: message, name and email. Optional company
and phone values are sent as empty strings for compatibility with the previous
relay and spreadsheet schema. The spreadsheet URL is a destination, not a POST webhook. No live data was sent
and the existing spreadsheet/tab schema was not inspected. The included sample
creates a **Contact Enquiries** tab on the first successful submission to avoid
changing existing Framer response columns or rows.

### 1. Deploy an Apps Script web app
1. Open the Google Sheet, then Extensions > Apps Script. If there is already a
   script, do not overwrite it: create a separate Apps Script project or merge
   the handler deliberately.
2. Paste setup/ContactWebhook.gs into the script and save.
3. In Project Settings > Script properties add:
   - SHEET_ID = 1BfKhNOOSrFn3arwjXJYd1JNSHwnn4bNbJYtt26w69Rg
   - CONTACT_WEBHOOK_SECRET = a new randomly generated long secret (generate
     locally, for example with `openssl rand -hex 32`; do not commit it)
   - CONTACT_SHEET_NAME = Contact Enquiries (optional)
4. Deploy > New deployment > Web app. Execute as the owner and allow access
   for Anyone if your Google Workspace policy permits. The script independently
   requires the secret for all writes.
5. Copy the deployed HTTPS script.google.com web app URL ending in /exec.

Official instructions: https://developers.google.com/apps-script/guides/web

### 2. Configure the website API (optional Vercel example)
The uploaded project is a Vite/React application. For Vercel hosting, copy
the included api/contact.js into the project-root api directory, next to src,
and set these project environment variables:
- CONTACT_WEBHOOK_URL = the deployed Apps Script /exec URL
- CONTACT_WEBHOOK_SECRET = exactly the same secret as the Apps Script property
- VITE_CONTACT_FORM_ENDPOINT = /api/contact

Only the last variable is public. Do not prefix the secret with VITE_ or put it
in the browser source. Redeploy after setting the variables. For another host,
adapt the server handler to that platform or point VITE_CONTACT_FORM_ENDPOINT
at an existing compatible API you control. The frontend expects JSON { "ok": true }
on a successful POST. The API needs to return an appropriate non-2xx status on failure.

For the included Vercel API, test locally with vercel dev after configuring
environment variables. Plain npm run dev serves the frontend but not the
root api function. With no configured endpoint, clicking Submit after validation shows a clear
configuration message and the studio email; no enquiry is transmitted.

Before public launch, configure host-side rate limiting / spam protection,
verify your privacy notice and run a single test enquiry against the deployed
web app. Neither the web app nor the API has been deployed by this delivery.
Do not test with real personal information until the destination is verified.

Reference: https://vercel.com/docs/functions/runtimes/node-js

## UI verification
The original desktop page was visually inspected and measured at a 1348px
document width. The local headings, form fields, submit button, contact details,
map and footer start positions matched those measurements. The original desktop,
tablet and mobile breakpoint layout rules were checked. Exact mobile inline text
sizes were unavailable, so mobile typography was inferred from the site styles.
The page was tested locally from 320px to 1440px with mocked API and map responses.
The contact page reuses the existing project-root Assets/orange Vector.svg.
The original asset and three other shared SVGs are not in the uploaded src archive;
local test placeholders were not included in this delivery. Existing header and
footer components are unchanged.
