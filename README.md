# EatOnTime — Static Landing Page

A production-ready static landing page for EatOnTime.

Features
- Mobile-first responsive design using TailwindCSS CDN
- Vanilla JavaScript for interactivity (mobile menu, smooth scroll, animations)
- Netlify form-ready parent registration and business enquiry forms
- SEO meta tags and Open Graph tags
- Floating WhatsApp and Call buttons
- Accessible and performance-minded

Local preview

1. Open the project folder in a static server or use Live Server extension in VS Code.

Simple Python server:

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Deploy to Netlify

1. Create a Git repository and push the project to GitHub (or another Git provider).
2. Sign in to Netlify and choose "New site from Git".
3. Connect your repo and set the build settings (no build command required for static site). Set publish directory to `/`.
4. Deploy — Netlify will host your static site. Netlify will also handle the HTML POST forms automatically.

Notes
- Tailwind is loaded via CDN; for more control, replace with a compiled Tailwind build.
- Replace placeholder images in `assets/` with production assets.
- Update contact details and privacy/policy pages as needed.

Credits
Designed and implemented for EatOnTime.
