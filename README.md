# Seek Wisdom

Advice Worth Following. Static Next.js version of [Seek Wisdom](https://seekwisdom.co), ready to deploy on Vercel.

The live WordPress site is unchanged. This project keeps the published posts, pages, and images so the same permalinks can be served from Vercel after DNS is pointed here. The home page is now an affirmations hub: daily quotes, YouTube sessions launching soon, a merch preview, and the 32-post archive.

## Scripts

- `npm run dev`: local preview
- `npm run lint`: ESLint
- `npm run build`: production build
- `python3 scripts/migrate.py`: re-fetch public WordPress content and images

Content lives in `content/site.json`. Images live under `public/wp-content/uploads/`.
