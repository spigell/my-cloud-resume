# My Cloud Resume

This repository contains the source code and files for my cloud resume. The project was started as part of the Cloud Resume Challenge and is a web-based representation of my professional experience, skills and projects.

To view my cloud resume, visit <https://sergeichukh.cloud/resume.html>.

## Build the website resume locally

From the repository root, install dependencies and build the default `sre-devops-en` variant:

```sh
yarn install
yarn build:website-resume
```

To build another variant, pass its name with `--variant` (or `-v`), for example `yarn build:website-resume --variant sre-devops-ru`. You can also set `RESUME_VARIANT`; the command-line option takes precedence.

The build writes `resume/artifacts/resume-<variant>.html`. The default variant also writes `resume/artifacts/resume.html`.

## Build the PDF resumes locally

The PDF theme renders with the `Roboto` font (`resume/patches/jsonresume-theme-relaxed-font.patch`). Install `Roboto` locally (for example, `sudo apt-get install fonts-roboto` on Debian/Ubuntu) and verify `fc-match Roboto` resolves to Roboto before running `yarn build:pdf`, so local page breaks match CI.

## Architecture

This cloud resume is stored in GCS and served through a GCS proxy on Cloud Run, with Cloudflare CDN in front and Traefik routing requests to the proxy. All non-GCP infrastructure is deployed in the GKE cluster. The deployment process is automated using GitHub Actions, which builds and deploys the code to the GCS bucket whenever changes are pushed to the `main` branch. Deployment is handled via Pulumi.

Tools used

- **Frontend**: HTML, CSS, JS.
- **Infrastructure**: GKE, Cloud Run, Traefik
- **CI/CD**: GitHub Actions, Pulumi

The brief diagram of the current infrastructure:
![infrastructure](img/infra.png)

The main consideration for this project is the cost. It runs for about ≈$0.5 per month (mostly for the GKE node storage) and relies on the free tier. The architecture is not designed for high availability but aims to provide approximately 99.9% uptime.

### To do list

- **CRC**:
  - [ ] Obtain the certificate
  - [x] Make a resume
  - [x] Deploy
  - [x] Deploy Loadbalancer
  - [x] Use my own domain
  - [x] Use caching (Cloudflare)
  - [ ] Make an api service with the cloud functions
  - [ ] Store data in storage (cloud database/firestore)
  - [x] CI/CD (GitHub Actions)
  - [x] IAC (Pulumi)
  - [ ] Make an article for challenge

- **autogeneration**:
  - [x] Add a pdf generation

## License

This repository is licensed under the MIT License. All personal data belong to me.
