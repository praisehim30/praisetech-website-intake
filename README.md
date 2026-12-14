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

The form submits the complete answers as JSON in the `requirements_json` field. Netlify Forms stores the submission; configure notifications to receive new enquiries by email.

## Use with Lovable

You can import the GitHub repository into Lovable or use the project as a code reference. If you want Lovable to store submissions in Supabase instead of Netlify Forms, ask it to replace the Netlify submission handler with a Supabase insert and create a `website_project_requests` table. Enable Row Level Security and allow public inserts only; do not expose service-role keys in frontend code.

## Notes

- The displayed ₦150,000 is a starting price, not an automatically calculated quote.
- The final quote should be prepared after reviewing the submitted scope.
- This starter does not collect file uploads or process payments.
