# Praisetech Website Project Request Portal

A responsive React + Vite intake form with conditional questions for corporate, CMS, e-commerce, blog/magazine, booking, education, portal, landing-page, portfolio and custom website projects.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Netlify

1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project** and select the repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy. Netlify Forms detects the hidden `website-project-request` form in `index.html` during the build.
6. In Netlify, open **Forms** and confirm that `website-project-request` is detected. Form submissions remain stored in Netlify as a backup record.
7. Add the Resend environment variables listed below in **Site configuration → Environment variables**.
8. Redeploy the site after adding the variables and function.
9. Disable the old Netlify form email notification to avoid duplicate plain-text emails. Resend will send the branded notification instead.

### Configure Resend email

1. Create a free account at [Resend](https://resend.com/).
2. Add and verify a domain you control in Resend. Use an address on that verified domain as the sender.
3. Create a Resend API key.
4. In Netlify, add these environment variables (do not put secrets in frontend code):
   - `RESEND_API_KEY` — your Resend API key.
   - `PRAISETECH_FROM_EMAIL` — sender in the format `Praisetech Creative Hub <website@your-verified-domain.com>`.
   - `PRAISETECH_NOTIFICATION_EMAIL` — the inbox that should receive project enquiries.
5. Redeploy, then submit a test request.

The Netlify Function sends the formatted HTML project report through Resend. The client email is set as the reply-to address, so you can reply directly to the enquiry. Netlify Forms still stores a backup submission. The function is invoked only when a client submits the form.

## Use with Lovable

You can import the GitHub repository into Lovable or use the project as a code reference. If you want Lovable to store submissions in Supabase instead of Netlify Forms, ask it to replace the Netlify submission handler with a Supabase insert and create a `website_project_requests` table. Enable Row Level Security and allow public inserts only; do not expose service-role keys in frontend code.

## Notes

- No prices or package amounts are displayed in the client intake form.
- Praisetech reviews each submission and prepares a quotation separately.
- This starter does not collect file uploads or process payments.
