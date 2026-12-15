# Prashant Tyagi — B.Tech CSE E-Portfolio (`2K25CSUN01050`)

Multi-page static e-portfolio built for **Prashant Tyagi (`2K25CSUN01050`, B.Tech CSE, Manav Rachna University)**, showcasing his Machine Learning capstone project **Smart Attendance System Using Face Recognition**, mentored by **Dimple Saproo** (Submission Date: **16 Dec 2026**).

## Folder Structure
```text
prashant-tyagi-ml-eportfolio/
├── index.html
├── education.html
├── skills.html
├── projects.html
├── contact.html
├── vercel.json
├── README.md
├── projects/
│   └── project1.html
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── main.js
    └── img/
        └── prashant_tyagi.jpg
```

## Deploying on Vercel
1. **Via Vercel CLI:**
   ```bash
   cd prashant-tyagi-ml-eportfolio
   npx vercel --prod
   ```
2. **Via Vercel Dashboard (Drag & Drop or GitHub):**
   - Upload or select `prashant-tyagi-ml-eportfolio` as the **Root Directory**.
   - **Framework Preset:** `Other`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.`
   - `vercel.json` is pre-configured with `"cleanUrls": true` for clean extensionless routes (`/education`, `/skills`, `/projects/project1`, `/contact`).
