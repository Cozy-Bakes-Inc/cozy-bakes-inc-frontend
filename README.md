This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment

Set `NEXT_PUBLIC_API_BASE_URL` to the Cozy Bakes API URL and set
`BUSINESS_TIME_ZONE` to the bakery's confirmed IANA timezone (for example,
`America/Chicago`). The app intentionally fails its production build when the
business timezone is missing or invalid so ordering hours are never evaluated
in the customer's timezone or an assumed server timezone.

The storefront server validates the recurring Sunday-through-Tuesday ordering
window immediately before forwarding checkout. The separately deployed API
must enforce the same bakery-local window on its order-creation and
payment-initiation endpoints so its public URL cannot bypass the restriction.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# cozy-bakes-inc
# cozy-bakes-inc
# cozy-bakes-inc-frontend
# cozy-bakes-inc-frontend
# cozy-bakes-inc-frontend
