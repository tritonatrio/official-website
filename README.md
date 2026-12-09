# Tritona Website

Static website for [Tritona](https://tritonatrio.com/), hosted with GitHub Pages.

## First-time setup

Clone the repository into a clearly named directory:

```bash
git clone https://github.com/tritonatrio/official-website.git tritona-website
cd tritona-website
```

## Structure

- `index.html` contains the page content and metadata.
- `public/css/` contains the stylesheets.
- `public/js/` contains the JavaScript.
- `public/images/` contains the website images.
- `public/promo_music.mp3` is the promotional audio.
- `CNAME` maps the custom domain and must remain in the repository.

## Local preview

From the repository root, run:

```bash
python3 -m http.server 5500 --bind 127.0.0.1
```

Then open [http://127.0.0.1:5500/](http://127.0.0.1:5500/).

## Updating the website

Create a descriptive branch from the latest `master`:

```bash
git fetch origin
git switch -c <descriptive-branch> origin/master
```

Make and preview the changes, then review the diff before committing:

```bash
git diff
git add <changed-files>
git commit -m "Describe the website update"
git push -u origin <descriptive-branch>
```

Open a pull request into `master`, review it, and merge it. GitHub Pages deploys the `master` branch automatically.

After merging, verify the change at [https://tritonatrio.com/](https://tritonatrio.com/).

Do not force-push or rewrite `master`.
