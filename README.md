# Life coach homepage

Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run

    npm install
    npm run dev      # development
    npm run build    # production build
    npm start        # serve the build

## Edit

- Copy, links, services, testimonials, FAQs: `src/content/site.ts` (hero, about and closing text are in `src/components/sections/`)
- Colours and fonts: `src/app/globals.css`, `src/app/layout.tsx`
- Images: replace the files in `public/images/`, then update `alt`, `width` and `height`

## Before launch

- Set `NEXT_PUBLIC_SITE_URL` to the real domain (used for canonical, sitemap and social tags)
- Replace the placeholder name, email, images, copy and sample testimonials
