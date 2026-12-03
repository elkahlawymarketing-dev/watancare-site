# WatanCare website

Next.js site for WatanCare (watancareksa), deployed on Vercel.

## Workflow
- Work directly on `main`: commit and push to `main` when a change is done. No pull requests or reviews are needed.
- Every push to `main` deploys to production automatically (GitHub Action → Vercel Deploy Hook, see `.github/workflows/deploy.yml`). Check the Actions tab if a deploy seems missing.
- Run `npm run build` before pushing; a broken build means the live site is not updated.
- Always `git pull` before starting work.
- Never commit `.env*` files or secrets.

## Local setup
- `npm install`, then `npm run dev`.
- `.env.local` needs `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (ask the owner).
