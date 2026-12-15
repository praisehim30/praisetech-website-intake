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
6. In Netlify, open **Forms** and confirm that `website-project-request` is detected. Configure email notifications under the form's notification settings.
7. After changing the hidden form fields, trigger a new deploy so Netlify can detect the updated form.

The form submits a structured, human-readable project report in the `project_report` field. Netlify Forms stores the submission; configure email notifications for `website-project-request` in Netlify so the team receives each enquiry. The report is organised into clear sections (client details, project overview, pages and features, content and design, domain and delivery, and quotation status), rather than exposing raw application data.

## Use with Lovable

You can import the GitHub repository into Lovable or use the project as a code reference. If you want Lovable to store submissions in Supabase instead of Netlify Forms, ask it to replace the Netlify submission handler with a Supabase insert and create a `website_project_requests` table. Enable Row Level Security and allow public inserts only; do not expose service-role keys in frontend code.

## Notes

- No prices or package amounts are displayed in the client intake form.
- Praisetech reviews each submission and prepares a quotation separately.
- This starter does not collect file uploads or process payments.
