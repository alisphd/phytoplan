# PhytoPlan

PhytoPlan is a browser-based assistant for planning agricultural experiments, recommending a suitable design, and generating randomized layouts.

## Run locally

Prerequisites: Node.js 20+

1. Install dependencies with `npm install`
2. Start the development server with `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)

This app is fully static and stores data in the browser, so it can be deployed directly to GitHub Pages.

## Deploy to GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml` that builds and publishes the site automatically whenever you push to the `main` branch.

1. Create a new GitHub repository, ideally named `phytoplan`
2. Open a terminal in `D:\Codex\phytoplan`
3. Run:

```bash
git init -b main
git add .
git commit -m "Initial PhytoPlan release"
git remote add origin https://github.com/<your-username>/phytoplan.git
git push -u origin main
```

4. In GitHub, open `Settings > Pages`
5. Set `Source` to `GitHub Actions`
6. Push any new commit to `main` and GitHub will publish the latest version

Your live URL will normally be:

```text
https://<your-username>.github.io/phytoplan/
```

## Notes

- The Vite base path is detected automatically in GitHub Actions from the repository name
- The build creates a `404.html` copy so React Router routes keep working when the page is refreshed
- If you later use a custom domain or a different base path, set `VITE_BASE_PATH` before building