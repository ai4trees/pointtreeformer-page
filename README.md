# PointTreeFormer Project Page

Source code of the project page for the WACV 2027 paper
**PointTreeFormer: Towards Efficient and Generalizable Tree Segmentation in 3D Point Clouds**.

The code of the paper is available at [ai4trees/pointtreeformer](https://github.com/ai4trees/pointtreeformer).

## Local Preview

The website is plain static HTML/CSS/JS without a build step. To preview it locally, run the following
command in the root directory of this repository and open <http://localhost:8000>:

```bash
python -m http.server 8000
```

## Deployment

The page is served by GitHub Pages directly from the `main` branch:

1. In the repository on GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, then select the `main` branch and the
   `/ (root)` folder and click **Save**.

Every push to `main` then redeploys the page automatically. The empty `.nojekyll` file disables the Jekyll build so
that the files are served as they are.

## Updating the Content

All content is in `index.html`. Places that still need content are marked with `TODO` comments. Figures go into
`static/images/` and are referenced with relative paths (e.g. `./static/images/teaser.png`). Once all figures are
in place, the `.figure-placeholder` and `.placeholder-text` styles in `static/css/index.css` can be removed.

## License and Acknowledgements

This website is based on the [Nerfies project page](https://github.com/nerfies/nerfies.github.io) and, like it, is
licensed under a [Creative Commons Attribution-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-sa/4.0/).
It uses [Bulma](https://bulma.io/) (MIT), [Font Awesome Free](https://fontawesome.com/) (icons: CC BY 4.0,
code: MIT), and [Academicons](https://jpswalsh.github.io/academicons/) (SIL OFL 1.1).
