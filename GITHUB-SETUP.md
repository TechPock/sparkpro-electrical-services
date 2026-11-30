# GitHub Setup — SparkPro Electrical Services

Complete, copy-paste guide to put this project on GitHub from **Windows PowerShell**,
following the TechPock workflow from the project plan (`main` → `develop` → `feature/*`).

---

## 0. Before you start

Open PowerShell **inside the project folder** (the one that contains `package.json`):

```powershell
cd "C:\Users\Ayesha Nadeem\Desktop\workspace-01a1a8ab-ed31-7e31-9ab7-84db72aefccd\sparkpro"
Get-ChildItem        # you must see package.json, vite.config.js, src, public, README.md
```

> ❗ The most common mistake: running git/npm from the **parent** folder. If `package.json`
> is not listed, you are in the wrong place.

Check Git is installed:

```powershell
git --version
```

If it is missing, install from <https://git-scm.com/download/win> and restart VS Code.

---

## 1. One-time Git identity (only needed once per computer)

```powershell
git config --global user.name "Ayesha Nadeem"
git config --global user.email "your-github-email@example.com"
git config --global init.defaultBranch main
git config --global core.autocrlf false      # we use .gitattributes instead
```

---

## 2. Create the repository on GitHub

1. Go to <https://github.com/new>
2. **Repository name:** `sparkpro-electrical-services`
3. **Visibility:** Public (portfolio) or Private (TechPock assigned repo)
4. **Do NOT** tick "Add a README / .gitignore / licence" — the project already has them.
5. Click **Create repository** and copy the repo URL, e.g.
   `https://github.com/your-username/sparkpro-electrical-services.git`

> **If TechPock gave you a repo:** skip step 2 and instead clone it:
> ```powershell
> cd ..
> git clone https://github.com/TechPock/sparkpro-electrical-services.git
> ```
> Then copy your `sparkpro` project files (except `node_modules` and `dist`) into that clone
> and continue from step 4.

---

## 3. Authentication (choose ONE)

### Option A — GitHub CLI (easiest, recommended)

```powershell
winget install --id GitHub.cli
gh auth login      # choose: GitHub.com → HTTPS → Login with a web browser
```

### Option B — Personal Access Token

1. GitHub → **Settings → Developer settings → Personal access tokens → Tokens (classic)**
2. Generate new token → scope **`repo`** → copy it (starts with `ghp_`)
3. When Git asks for a password during `push`, paste the **token** (not your account password).

### Option C — SSH key

```powershell
ssh-keygen -t ed25519 -C "your-github-email@example.com"
Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub    # paste into GitHub → Settings → SSH keys
```

---

## 4. Initialise the repo and make the first commit

```powershell
cd "C:\Users\Ayesha Nadeem\Desktop\workspace-01a1a8ab-ed31-7e31-9ab7-84db72aefccd\sparkpro"

git init
git add .
git status                # ⚠️ node_modules and dist must NOT appear here
git commit -m "chore: initial commit — SparkPro concept project frontend scaffold"
```

Check the ignore rules worked:

```powershell
git status --ignored --short | Select-String "node_modules|dist"   # should show them as ignored
```

---

## 5. Create the branch structure from the plan

```powershell
# first push of the default branch
git branch -M main
git remote add origin https://github.com/your-username/sparkpro-electrical-services.git
git push -u origin main

# integration branch
git checkout -b develop
git push -u origin develop

# your working branch
git checkout -b feature/ayesha-sparkpro-frontend
git push -u origin feature/ayesha-sparkpro-frontend
```

Now do your day-to-day work on `feature/ayesha-sparkpro-frontend`:

```powershell
git add .
git commit -m "feat(home): add hero, trust highlights and services grid"
git push
```

Commit message style used in this project: `feat(area): …`, `fix(area): …`, `style(area): …`,
`docs: …`, `chore: …`.

---

## 6. Open a Pull Request (targeting `develop`)

**Via browser:** GitHub → your repo → **Compare & pull request** →
base: `develop` ← compare: `feature/ayesha-sparkpro-frontend` → add a short description → **Create**.

**Via GitHub CLI:**

```powershell
gh pr create --base develop --head feature/ayesha-sparkpro-frontend `
  --title "SparkPro frontend — Phase 1 complete" `
  --body "All 12 routes, brand assets, responsive navigation, contact form validation, SEO metadata. See README.md and HANDOVER.md."
```

Then: wait for **Mubeen Islam's** review → address comments → get approval → reviewer merges.
Per the plan, **you do not merge into `main` and you do not deploy to production.**

---

## 7. What gets committed (and what does not)

Already handled by `.gitignore` and `.gitattributes` in this repo:

| Committed | Ignored |
| --- | --- |
| `src/`, `public/`, `docs/screenshots/` | `node_modules/` |
| `package.json`, `package-lock.json` | `dist/` |
| `README.md`, `HANDOVER.md`, `vercel.json` | `.env`, `.vite`, log files |
| config files, `index.html` | OS junk (`.DS_Store`) |

Total tracked size is small (~10 MB, mostly the screenshot images in `docs/screenshots/`).
`package-lock.json` **must** be committed — it locks dependency versions for the reviewer.

---

## 8. Common errors and fixes

| Error | Cause | Fix |
| --- | --- | --- |
| `ENOENT: no such file or directory, open '…\package.json'` | npm run from the parent folder | `cd sparkpro` first |
| `src refspec main does not match any` | no commit exists yet | `git add .` then `git commit -m "…"` |
| `remote origin already exists` | remote added twice | `git remote set-url origin <url>` |
| `Authentication failed` on push | wrong password used | use a Personal Access Token or `gh auth login` |
| `LF will be replaced by CRLF` warnings | Windows line endings | already solved by `.gitattributes` (safe to ignore) |
| `node_modules` accidentally committed | added before `.gitignore` existed | `git rm -r --cached node_modules` then commit |
| `fatal: not a git repository` | wrong folder | `cd` into `sparkpro` |
| Push rejected / `non-fast-forward` | remote has newer commits | `git pull --rebase origin develop` then push |

---

## 9. Optional — quick preview link

Deployment is the project lead's responsibility, but a preview is handy for the PR description.
Import the repo at <https://vercel.com/new> — `vercel.json` already contains the SPA rewrite so
`/services/electrical-repairs` and other client-side routes work on refresh.

---

## 10. Checklist before you push

- [ ] Running commands inside the `sparkpro` folder
- [ ] `npm install` and `npm run build` succeed locally
- [ ] `git status` shows no `node_modules/` or `dist/`
- [ ] `.gitignore` and `.gitattributes` present
- [ ] On branch `feature/ayesha-sparkpro-frontend`
- [ ] PR targets `develop` (not `main`)
- [ ] README.md and HANDOVER.md included in the commit
