# Dimple Verma Portfolio
Edit content in `data/site.ts` and `data/projects.ts`. Placeholders say "EDIT ME" or "Editable placeholder".
Run: `npm install && npm run dev`  |  Production check: `npm run build`

## Deploy to Vercel
1. `git init && git add . && git commit -m "Portfolio"`
2. Create an empty GitHub repo, then `git remote add origin <url> && git push -u origin main`
3. vercel.com > Add New > Project > import the repo (framework Next.js is auto-detected; no settings needed)
4. Deploy, then set `site.url` in `data/site.ts` to the live URL and push again
5. Custom domain: Project > Settings > Domains > add domain, then set the DNS records Vercel shows at your registrar
