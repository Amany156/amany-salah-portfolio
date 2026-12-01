# Amany Salah — Portfolio Website

A responsive, English-language UI/UX and website design portfolio built with plain HTML5, CSS3, and vanilla JavaScript.

## 1. Open the website

- Keep `index.html`, `style.css`, and `script.js` together in the `portfolio` folder.
- Double-click `index.html` to preview it in a browser.
- For best results, use a simple local server (for example, VS Code Live Server). No build step or package installation is needed.

## 2. Add your profile photo

Replace the placeholder by placing your portrait at:

`images/profile/profile.png`

Use a well-lit, high-quality image with a portrait-friendly crop. Keep the exact filename so the website picks it up automatically.

## 3. Add project covers

Place the real project cover images at:

- `images/projects/tiqo-cover.png`
- `images/projects/sheflex-cover.png`
- `images/projects/rehlty-cover.png` (reserved for a future project)
- `images/projects/teamflow-cover.png` (reserved for a future project)

Seven project cards are displayed: TIQO, SHEFLEX, Tripora, TeamFlow, Raya, and two unnamed placeholders. Replace placeholder names and descriptions when you provide the remaining project details.

## 4. Add certificate images

The supplied certificate images are already included at:

- `images/certificates/iti-uiux-150-hours.jpg` — ITI UI/UX, 150 hours (2022)
- `images/certificates/depi-digital-arts-uiux-web-designer.png` — DEPI Digital Arts – UI & UX Web Designer (Nov 2024–May 2025)
- `images/certificates/route-uiux-diploma.png` — Route UI/UX Design Diploma (20 Oct 2026)
- `images/certificates/sprints-sprintup-uiux.png` — Sprints SprintUp – UI/UX Design
- `images/certificates/iti-platform-ux-design-fundamentals.png` — Mahara-Tech / ITI Platform UX Design Fundamentals (24 Jul 2024)
- `images/certificates/coursera-get-started-with-figma.png` — Coursera Get Started with Figma (5 Feb 2023)
- `images/certificates/alx-ai-career-essentials.png` — ALX AI Career Essentials
- `images/certificates/black-horse-uiux-30-hours.jpg` — Black Horse UI/UX, 30 hours (Excellent)

Clicking a certificate opens its full image. Keep the original files and filenames if replacing them. The separate NTI certificate is not included because no NTI certificate image was supplied.

## 5. Add your CV PDF

Place your actual PDF here:

`files/Amany-Salah-CV.pdf`

The navigation button downloads this file. The PDF is not included because it was not provided.

## 6. Update Behance and Figma links

Open `script.js` and find the `portfolioConfig` object near the top. Add each real project URL independently:

```js
projects: {
  tiqo: "https://www.behance.net/your-real-project",
  sheflex: "https://www.figma.com/your-real-project"
}
```

Use the original URL for each case study. Empty values intentionally trigger a reminder instead of sending visitors to a fake link.

## 7. Update email, LinkedIn, and WhatsApp

In the same `portfolioConfig` object, replace the empty values:

```js
email: "your-real-email@example.com",
linkedin: "https://www.linkedin.com/in/your-real-profile/",
whatsapp: "201xxxxxxxxx"
```

WhatsApp must be the full international number with country code and digits only (no `+`, spaces, or dashes). These details are intentionally blank until you supply them.

## 8. Add another project

Before publishing another case study:
1. Add its real cover image to `images/projects/`.
2. Add a project card in `index.html`, following the existing TIQO or SHEFLEX card structure.
3. Add a new key and its real URL under `portfolioConfig.projects` in `script.js`.
4. Only publish it after the project content and case study are ready and approved.

Do not copy the current card's title or description as a substitute for real project information.

## 9. Automatic testimonials (Supabase)

The feedback form is prepared to publish testimonials automatically **only when the person checks the explicit publication-consent box**. The visitor's email field is not stored in the public testimonials table and is never displayed on the website.

### One-time setup (required before the form can work)

1. Create a free project at [Supabase](https://supabase.com/).
2. In the Supabase project, open **SQL Editor → New query**.
3. Open `supabase/schema.sql` in this folder, copy all its contents into the SQL Editor, and click **Run**. This creates the table and security policies.
4. In Supabase, open **Project Settings → API** (or **Data API / API Keys**, depending on the dashboard layout).
5. Copy the **Project URL** and the **anon / publishable public key**. Never copy the `service_role` or secret key.
6. Open `supabase-config.js` and replace the two placeholder values:

   ```js
   window.SUPABASE_CONFIG = {
     url: "https://YOUR-PROJECT-REF.supabase.co",
     anonKey: "YOUR-ANON-KEY"
   };
   ```

7. Save the file. Upload the **contents of this `portfolio` folder** to your GitHub repository (make sure `index.html` is at the repository root), then enable GitHub Pages from **Settings → Pages → Deploy from a branch → main → /(root)**.
8. Open the published website and send a test feedback with the consent checkbox selected. It should appear in Testimonials after successful submission.

### How publishing works

- If a visitor checks the consent box and submits, the testimonial is saved to Supabase and appears automatically.
- If the visitor does not check consent, the browser blocks submission.
- Names, relationship, message, and consent are stored. Email is deliberately not stored in the public table.
- The Supabase anon/public key is designed to be used in browser code. **Never put a service-role/secret key in this website.**
- The existing Amira testimonial remains in `testimonials-data.js` because you confirmed she agreed to publication.

**Important trade-off:** automatic public publishing means you will not manually approve each entry. A malicious visitor could submit spam or offensive text while claiming consent. The SQL policies restrict what anonymous visitors can do, but they do not provide human moderation or strong anti-spam/rate limiting. If you want manual review, use a private admin approval workflow instead.

## 10. Publish on GitHub Pages

1. Extract the ZIP file.
2. Open the inner `portfolio` folder.
3. Upload everything *inside* that folder to the root of a new GitHub repository. Do not upload the outer wrapper folder.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
6. Wait for GitHub Pages to provide the website URL. Keep `index.html` at the repository root.

## 11. Other details to confirm before launch

- Check all project covers and links before making the site public.
- Replace any remaining placeholders with actual assets/details when available.
- The feedback form will not connect until the Supabase project URL and anon/public key are added and the SQL setup is completed.
