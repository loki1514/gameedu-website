# GAME website — development journal

## 2026-11-15 — GAME website: four redesign directions for review

**Built four complete, animated website concepts for gameedu.in, all running from one local project.**

- **Why:** gameedu.in is currently a "coming soon" page. The founder wants a new look and feel that keeps the existing brand (the GAME logo, its navy and red) and explains clearly what GAME does, with a premium feel and motion. Four directions let the founder choose a personality before anything is finalised.
- **Structural decisions:**
  - One React project (Vite) holds all four concepts at `/v1` to `/v4`, plus an index page that introduces them. The alternative, four separate projects, would have meant four installs and four copies of the content; one project lets the founder flip between them with a single click.
  - All wording lives in one file (`src/shared/content.js`). Change a course or a contact detail once and all four concepts update. Each concept only decides how things look and move.
  - The logo was rebuilt as a vector graphic in the logo's own typeface style, so it stays sharp at any size and can be animated. The original image is kept alongside it.
  - No stock photos were used. All visuals are drawn in code (light fields, shapes, diagrams), so there are no licensing questions and nothing to replace later.
- **What works now:** Run the project and open the address it prints. The four concepts are:
  - **Atelier:** prestigious and editorial. The letters G, A, M, E become the four chapters of the page: Global, Academy, Management, Entrepreneurship.
  - **Aurora:** a dark night sky with a live, moving light field. The 20 courses are shown as a star map.
  - **Kinetic:** electric blue, giant moving type, aimed at Class XII students. A "pick your subject" finder shows which free course fits what they already study.
  - **Pathway:** a plain explainer. A line draws itself down the page from Class XII to career, with diagrams of the four-hour course format and of what GAME does for universities.
  PDF copies of all four, page by page at desktop size, are in `exports/` for sharing with people who can't run the project. They show each design in its finished state; the motion only exists in the live version.
  All four cover the same ground: about, vision and mission, the ten things GAME brings to universities, the five program families, the Future Ready 2027 series with all 20 courses, the student journey, partners, events, FAQs and contact. Each works on phones and respects the "reduce motion" accessibility setting.
- **Left undone:**
  - Contact details, event dates and the partner list are placeholders. They need real information before launch.
  - The enquiry forms do not send anything yet. They need an email or CRM destination.
  - No real photos of campus, students or faculty, because none were supplied.
  - Not deployed as a live website. The code is in a public GitHub repository, github.com/loki1514/gameedu-website (added 2026-11-30), so anyone can download and run it, but no one can browse it as a site yet.
- **Open questions for the founder:**
  - Which direction (or which mix) should become the real site?
  - Is "Synergeversity" a public brand that should appear on the site, or an internal program name?
  - Should the site lead with the Future Ready 2027 free courses (students) or with university partnerships (institutions)?
  - Which partner universities, accreditations and contact details can be published?
