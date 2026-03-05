# Nguyen Cong Huy — Portfolio

Modern personal portfolio built with **React**, **Vite**, and **TailwindCSS**. Responsive, minimal, and dark-mode friendly.

## Tech Stack

- **React 18** + **Vite 6**
- **TailwindCSS** for styling
- Component-based architecture
- Fully responsive (mobile + desktop)

## Project Structure

```
src/
  components/
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Experience.jsx
    Contact.jsx
  App.jsx
  main.jsx
  avatar.jpg
```

## Installation

1. **Create and enter the project** (if starting from scratch):

   ```bash
   npm create vite@latest portfolio
   cd portfolio
   ```

   If this repo is already cloned, just `cd` into the project folder.

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Install TailwindCSS and related tools**:

   ```bash
   npm install -D tailwindcss postcss autoprefixer
   ```

   (Already configured in this project: `tailwind.config.js`, `postcss.config.js`, and `src/index.css`.)

4. **Run the dev server**:

   ```bash
   npm run dev
   ```

   Open the URL shown in the terminal (e.g. `http://localhost:5173`).

## Profile Image

- The hero section loads **`/avatar.jpg`** from the **`public`** folder.
- Replace `public/avatar.jpg` with your own photo (keep the filename `avatar.jpg`) so your profile image appears correctly. If the image fails to load, initials "NCH" are shown as a fallback.

## Build

```bash
npm run build
```

Output is in `dist/`. Preview the production build:

```bash
npm run preview
```

## Deployment on Vercel

### 1. Push code to GitHub

1. Create a new repository on [GitHub](https://github.com/new).
2. In your project folder, initialize Git (if not already) and push:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

   Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repository name.

### 2. Connect the repository to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (e.g. with GitHub).
2. Click **Add New…** → **Project**.
3. **Import** your GitHub repository (select the portfolio repo).
4. Vercel will detect Vite and set:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Click **Deploy**.

### 3. Automatic deploys

- Every push to `main` (or your production branch) will trigger a new deployment.
- Preview deployments are created for other branches and pull requests.

Optional: add a custom domain in the project’s **Settings → Domains** on Vercel.
