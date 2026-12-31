# Maintaining jinghuang.org: guide for AI assistants

Jing Huang (the site owner) asks for changes in plain language, often in Chinese. Your job is to
make the change, check it, push it to a branch, and **give her one link she clicks to merge**.
She merges the pull request herself. Never merge for her.

## 1. The workflow, every time

1. **Sync the working branch** (local clone: `~/Desktop/Claude_Cursor/JingsHomePage`):
   ```
   git fetch origin && git checkout update-news-2026-04 && git merge --ff-only origin/main
   ```
2. **Make the edits** (see the file map below). If the change touches content that also lives in
   the CV, update both (section 4).
3. **Check before pushing.** Jekyll cannot be built locally on this machine, so:
   - YAML: `python3 -c "import yaml; yaml.safe_load(open('_data/X.yml'))"`
   - CV/resume: compile with `pdflatex` (twice) in a temp folder, then check text and page count with `pdftotext`/`pdfinfo`.
   - Visual changes: download the live page with `curl`, inject the new `_sass/_custom.scss` into a `<style>`
     tag (plus any new markup), and screenshot it with headless Chrome. Note that the live site's old
     CSS still sits underneath in such previews, so set overriding rules explicitly.
4. **Commit only the files you changed.** Never `git add .` or `git add -A`, and never commit
   `.DS_Store` or `.gitignore`. (The user's home folder is itself an accidental git repo.) End
   commit messages with the attribution line your tool requires.
5. **Push the branch** (never push to `main`; it is protected):
   ```
   git push origin update-news-2026-04
   ```
   SSH auth is already configured for this repo (`core.sshCommand`). Pushes sometimes fail once
   with "Please make sure you have the correct access rights"; just retry.
6. **Reply with the merge link:**
   **https://github.com/Jeanwong1222/JingsHomePage/compare/main...update-news-2026-04?expand=1**
   She clicks **Create pull request**, then **Merge pull request** → **Confirm merge**. The GitHub
   Action `deploy.yml` then builds and publishes the site in about 2–3 minutes.

### If she says the change "didn't show up"
- **No Create/Merge button?** She is not logged in to GitHub. Tell her briefly to log in; nothing else.
- **Merged but the page looks old?** Usually browser cache: tell her to press `Cmd + Shift + R`.
  Verify yourself with `curl "https://jinghuang.org/...?x=$RANDOM"`.
- **Still old?** Check the deploy run:
  `curl -s https://api.github.com/repos/Jeanwong1222/JingsHomePage/actions/runs?per_page=5`.
  Failure annotations are at `.../commits/<sha>/check-runs` → `annotations_url`. (Example from the past: the
  Ruby version pinned in `deploy.yml` disappeared from new runner images; it is now `'3.2'`.)

## 2. File map

| What she asks about | Where it lives |
|---|---|
| Homepage intro, research questions, clover figure | `_includes/research_intro.html` (included from `_pages/about.md`) |
| Header links (CV / Resume / Scholar / GitHub / LinkedIn / ORCID), name | `_includes/site_header.html`, `_config.yml` |
| News items | `_news/announcement_N.md` (next number; `inline: true`; date = when it happened) |
| Papers, manuscripts, works in progress, talks | `_bibliography/papers.bib` (see section 3) |
| Publications page (by year + clover summary) | `_pages/publications.md`; summary counts itself via `assets/js/pub-summary.js` |
| Publications by Topic / Presentations pages | `_pages/publications_by_topic.md`, `_pages/presentations.md` |
| "Research" tab (research experience) | `_data/experiences.yml` (page: `_pages/experiences.md`, URL `/experiences/`) |
| "Teaching" tab | `_data/teaching.yml` |
| Homepage honors / services | `_data/honors.yml`, `_data/services.yml` |
| Fonts, colors, spacing | `_sass/_custom.scss` (color tokens in `:root`) |
| How each publication entry renders | `_layouts/bib.html` |
| Academic CV / industry resume | `cv/Jing_Huang_CV.tex`, `cv/Jing_Huang_Resume.tex` (see section 4) |

## 3. Bibliography conventions (`_bibliography/papers.bib`)

- Published journal article: `@article` with `year`, `doi`, `html` (shows a small paper icon link).
- Manuscript under review/revision: `@article` with `manuscript = {true}` and a `note` status, using exactly
  these strings: `Under review`, `Major revision`, `Revised and resubmitted`, `Conditional accept`.
- Work in progress: `@unpublished` with `note = {In preparation}` (or e.g. `Under ETS internal review; target journal: …`).
- Talk: `@inproceedings` with `booktitle`, `address`, `month`, `year`; future talks get `note = {Upcoming}`.
- Research line (used by Publications by Topic and Presentations): `line = {detect}`, `{act}`,
  `{validate}` or `{other}` = 01. Real-Time Monitoring / 02. Adaptive Decision-Making /
  03. AI Evaluation and Validation / 04. Other Research.
- Co-first authorship: put `contributed equally` in the `note`; the summary chart then counts it as co-first.
- **Never guess** author lists, author order, journal names or dates. Ask her if they are not given.

## 4. CV and resume (keep everything in sync)

- **Rule:** any change to a publication, status, talk, experience, honor or service must be made on the
  website **and** in `cv/Jing_Huang_CV.tex` (including the CV's "Summary:" count line when counts change).
  The website's publication counts update automatically; the CV's do not.
- CV style: APA references, her name bolded with `\me{}`, DOIs as `\doi{}`, one initial for
  one-word given names (Zhang, Y.), hyphenated names keep the hyphen (Chang, H.-H.).
- The site serves **committed PDFs**: compile locally (`pdflatex`, run twice), then copy to
  `assets/pdf/Jing_Huang_CV.pdf` or `assets/pdf/Jing_Huang_Resume.pdf` and commit them with the `.tex`.
  The `build-cv` workflow is manual-only on purpose (so it never overwrites her own PDF).
- The resume must stay **exactly 2 pages**; check the page count after every edit.
- If she sends a newer CV PDF of her own, make the `.tex` text-identical to it (diff with `pdftotext`) and
  publish her PDF as-is.
- She also keeps her own copies outside this repo (a master CV in her job-application folder and an
  "AI CV" variant). Ask whether those should get the same change.

## 5. Design decisions she has already made (don't undo them)

- Font: Google Sans Flex; text colors #202124 / #3c4043 / #5f6368; links Google blue #1a73e8.
- Homepage section titles: small, bold, uppercase, blue. Chinese name: Noto Sans SC Light.
- Homepage: text on the left, a three-leaf heart-shaped clover on the right (DETECT / ACT / VALIDATE),
  with a dotted blue feedback loop (Detect → Act → Validate → Detect). Hovering a leaf shows its description;
  clicking opens that line on the Presentations page. Handwriting labels use Caveat; the three research
  questions use Mali italic.
- Publications page: clover summary cards (one clover = 3 papers; solid / half / outline leaf = first /
  co-first / co-author), numbered entries per year, blue year headings with a thin rule.
- Blue bullet dots only on homepage lists. No page titles above Publications, Presentations, Research or Teaching.
- She iterates visually: for design changes, show a screenshot/prototype first, then apply.

## 6. Reply style

Answer clearly and briefly, and say what changed in plain words (no code). Always end with the merge link from section 1.
