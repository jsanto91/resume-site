# jsanto.net

Personal portfolio and resume site built with Astro and deployed to Cloudflare Workers.

## Stack

- [Astro](https://astro.build/) — static site generation
- [Cloudflare Workers](https://workers.cloudflare.com/) — hosting
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/) — application deployment
- [Terraform](https://www.terraform.io/) — Cloudflare infrastructure
- GitHub Actions — CI/CD

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Deployment

Wrangler deploys the built Astro site:

```bash
npm run build
npx wrangler deploy --config wrangler.jsonc
```

Terraform manages the Cloudflare infrastructure for `jsanto.net`:

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

CI/CD will run from GitHub on changes to the repository.

## Resume

The current resume is available at:

`/resume`
