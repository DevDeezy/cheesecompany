# Brindle & Bloom

A static showcase website for a fictional cheese company. The creamery sells cheese only in its shops. This site introduces the company, describes the cheeses, and lists the counters. It does not sell anything: there is no cart, no checkout, no buy button, and no prices.

The page is plain HTML, CSS, and vanilla JavaScript, with no build step. It is served from the repository root, so it works on GitHub Pages under a project path such as `/cheesecompany/`.

## Placeholder company name

**Brindle & Bloom**

The name is a placeholder and is not a real business. To rename the creamery, replace the exact string `Brindle & Bloom` in:

- `index.html` (the HTML comment at the top, the title, the logo, the hero, the story, and the footer)
- this README

The logo mark is an unnamed drawing, so it does not need to change. Shop names, street addresses, postcodes, and telephone numbers are fictional. The phone numbers use the `01632` range reserved for drama.

## Run it locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

You can also open `index.html` directly in a browser. Styles, scripts, fonts, and the illustration use relative paths, and the catalogue filter works without a server.

No install and no build are required.

## Deploy

GitHub Actions deploys the site with the workflow **Deploy Frontend to GitHub Pages** (`.github/workflows/deploy.yml`).

- It runs on every push to `main`, and it can be started by hand with `workflow_dispatch`.
- The build job checks out the repository, configures Pages, and uploads the repository root as the Pages artifact.
- The deploy job publishes that artifact to the `github-pages` environment.

There is no compile step. `index.html` at the root of the repository is the site entry.

On this account, GitHub Pages uses the custom domain `www.diogomendes.me`, so this project is served at:

[https://www.diogomendes.me/cheesecompany/](https://www.diogomendes.me/cheesecompany/)

Pages has to be set to **GitHub Actions** as the source (the Pages API `build_type` of `workflow`) before that workflow can publish.

## What’s on the page

- A hero introducing Brindle & Bloom
- A catalogue of 12 cheeses, with type, milk, origin or style, flavour and texture, and suggested pairings, filterable by type
- A short story of the creamery
- A visit-us note that points to the shops
- Four fictional shop cards, each with an address, opening hours, and phone number
- A footer

## Fonts

Headlines use [Fraunces](https://github.com/undercasetype/Fraunces) (Copyright 2018 The Fraunces Project Authors). Body text uses [Source Sans 3](https://github.com/adobe-fonts/source-sans) (Copyright 2010–2020 Adobe). Both are licensed under the SIL Open Font License, Version 1.1. The license texts are in `assets/fonts/`.
