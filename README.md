# React + Vite

## Contact form email setup

The contact form sends submissions through Gmail SMTP. The Vercel deployment
uses `api/contact.js` as `/api/contact`; local development uses the Express
server. Create a Gmail App Password for `samyamrimal@gmail.com` (Google requires
2-Step Verification). Never put the app password in frontend code or commit it.

For local development, copy `server/.env.example` to `server/.env` and set
`SMTP_USER` and `SMTP_PASS` (paste the 16-character app password without
spaces). Run `npm run dev` from `server`, then run `npm run dev` from the
repository root. For Vercel, add `SMTP_USER` and `SMTP_PASS` in the project's
Environment Variables settings, then redeploy. `MAIL_TO` defaults to
`samyamrimal@gmail.com`.

MongoDB is optional for email delivery. If `MONGODB_URI` is configured, messages
are also saved to MongoDB; email delivery still works when MongoDB is not
configured or unavailable.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
