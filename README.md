# STICS — Computer Science and Information Technology

An open educational platform dedicated to Computer Science, Programming, Networking, and Software Engineering, featuring concise theory notes, hands-on lab exercises, multi-step projects, quizzes, and interactive simulations.

- **Website:** [https://www.stics.it](https://www.stics.it)
- **Content License:** Creative Commons BY-NC 4.0 (unless otherwise stated in specific files or assets)

---

## Project Structure

- `src/content/docs/` — Lessons, guides, lab exercises, and projects written in Markdown/MDX.
- `public/` — Static assets, standalone interactive simulations, and configuration/security files (e.g., `.well-known/security.txt`).
- `astro.config.mjs` — Astro and Starlight configuration.

---

## Tech Stack & Infrastructure

- **Framework:** [Astro](https://astro.build) + [Starlight](https://starlight.astro.build)
- **Hosting & Deployment:** Cloudflare Pages (automated branch previews and production deployment from `main`)
- **Workflow & Project Management:** Git, GitHub Issues, Pull Requests, and GitHub Projects (Kanban)

---

## Local Development

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build for production
npm run build