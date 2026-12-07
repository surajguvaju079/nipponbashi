# NipponBashi

The NipponBashi Japanese Language Institute website, built with Next.js, React, TypeScript, and Tailwind CSS.

## Local development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. For a production preview:

```bash
pnpm build
pnpm start
```

Run `pnpm typecheck` to check TypeScript.

## Content and interactions

- `src/data/courses.ts` contains course descriptions, curriculum details, and enquiry options.
- `src/components/Pathways.tsx` contains study, SSW, TITP, and documentation enquiry content. Additional preparation routes are presented as enquiries; confirm availability with the institute before advertising them as active intakes.
- `src/components/Contact.tsx` contains the existing address, phone numbers, and email address. Course and pathway buttons select the relevant enquiry topic automatically.
- The enquiry form validates the visitor’s details and opens an email draft addressed to `nipponbashi05@gmail.com`. Visitors send it from their email app. The website does not store enquiries or send email through a server.
- `src/components/Faq.tsx` contains the frequently asked questions. Fees, class times, and intake dates are confirmed directly with the institute.
- `src/app/globals.css` defines the indigo, white, and vermilion design, responsive layouts, and reduced-motion support. Fonts are loaded from Google Fonts with system fallbacks.

The redesign follows the service coverage of the supplied [Hinode](https://hinode.com.np/), [IJLI](https://ijli.com.np/), [BJLI](https://www.bjli.edu.np/), and [Shin Jidai](https://shinjidai.com.np/) references with original NipponBashi copy. Other institutes’ credentials, testimonials, prices, and performance claims are not reused.

## Photography

Photographs are stored locally and served through Next.js image optimisation:

- `public/images/kyoto.jpg`: [Kyoto photograph on Unsplash](https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e).
- `public/images/japan.jpg`: [Mount Fuji and Chureito Pagoda image on Unsplash](https://images.unsplash.com/photo-1528164344705-47542687000d).
