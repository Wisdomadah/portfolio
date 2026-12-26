# Adah Wisdom — Developer Portfolio

React/Vite portfolio for Adah Wisdom Chukwunweikem, Junior Frontend Developer.

## Local development

```bash
npm install
npm run dev
```

The local address is printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Netlify

1. Push this project to GitHub.
2. In Netlify, choose **Add new site** → **Import an existing project**.
3. Select the repository.
4. Use build command `npm run build` and publish directory `dist`.
5. Deploy after adding the Web3Forms environment variable described below.

You can alternatively add a `netlify.toml` and use Netlify's repository integration.

## Deployment to GitHub Pages

GitHub Pages requires a repository and a Pages workflow or a correctly configured base path in `vite.config.js`. Netlify is currently the simplest deployment target.

## Activating the CV download

The supplied CV is published as `public/Adah-Wisdom-Chukwunweikem-CV.pdf`, and `src/App.jsx` uses that path for the download controls.

To replace it later, add the new PDF to `public/` and update `const cvUrl` in `src/App.jsx`.

## Contact form

The contact form submits to the official Web3Forms endpoint. It remains safely disabled until `VITE_WEB3FORMS_ACCESS_KEY` is configured.

### Configure locally

1. Copy `.env.example` to `.env.local`.
2. Replace the example value with your own Web3Forms access key:

   ```dotenv
   VITE_WEB3FORMS_ACCESS_KEY=your_real_access_key
   ```

3. Restart the Vite development server after changing environment variables.

Never commit `.env.local` or paste a real access key into source files or GitHub. `.env.local` is ignored by Git.

### Configure in Netlify

1. Open your Netlify site.
2. Go to **Site configuration** → **Environment variables**.
3. Add `VITE_WEB3FORMS_ACCESS_KEY` with the access key as its value (or `WEB3FORMS_ACCESS_KEY` for server-function-only configuration).
4. Trigger a new deployment (or redeploy the latest commit).

Vite variables are included in the client bundle. The portfolio also includes a Netlify Function fallback that reads `VITE_WEB3FORMS_ACCESS_KEY` or `WEB3FORMS_ACCESS_KEY` on the server. At least one of those variables must be configured in Netlify.

### Test a submission

After configuring the key locally or on Netlify, open the contact section and submit a valid name, email address, subject and message. A success state is shown only when Web3Forms responds successfully. Test with a known safe email address and confirm delivery in the configured Web3Forms/destination inbox.

The CV PDF is already included in `public/`.

## Updating content

Portfolio projects, skills and journey entries are currently defined near the top of `src/App.jsx`. Add or edit those arrays to expand the site. Project previews are reusable React components and can be extended for additional project types.
