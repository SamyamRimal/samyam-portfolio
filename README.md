# React + Vite

## Contact form email setup

The contact form sends submissions through the Express server using Gmail SMTP.
Create a Gmail App Password for `samyamrimal@gmail.com` (Google requires
2-Step Verification), then copy `server/.env.example` to `server/.env` and set
`SMTP_USER` and `SMTP_PASS` (paste the 16-character app password without
spaces). Never put the app password in frontend code or commit the `.env` file.

Run the backend from the `server` directory with `npm install` and `npm run dev`.
Run the frontend from the repository root with `npm run dev`. By default, the
frontend calls `http://localhost:5000`; set `VITE_API_URL` to the deployed
backend URL when hosting the frontend elsewhere. Set the SMTP variables in the
backend host's environment for production.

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
