# Seek Wisdom

A quiet daily place to seek wisdom. Next.js preview of the next seekwisdom.co site, ready for Vercel.

The live WordPress site is unchanged. This project keeps the published posts, pages, and images so the same permalinks can be served later. The home page is built around four rooms: Listen, Watch, Read, and Practice.

## Scripts

- `npm run dev`: local preview
- `npm run lint`: ESLint
- `npm run build`: production build
- `python3 scripts/migrate.py`: re-fetch public WordPress content and images

Content lives in `content/site.json`. The 52 cards live in `content/affirmations-52.json`. Brand marks live in `public/brand/`.
