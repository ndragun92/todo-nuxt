# todo-nuxt

Todo list made with [Nuxt](https://nuxt.com) and Bootstrap. Tasks are saved in the browser.

Needs Node.js 22.22.3 or newer (or 24.15+, 26+).

```bash
# install dependencies
$ npm install

# serve with hot reload at localhost:3000
$ npm run dev

# lint and test
$ npm run lint
$ npm test

# generate the static site in .output/public
$ npm run generate
```

## Deploy to GitHub Pages

`DEPLOY_ENV` sets the `/todo-nuxt/` base path, so generate with it before deploying:

```bash
$ DEPLOY_ENV=GH_PAGES npm run generate
$ npm run deploy
```

In PowerShell, set it first with `$env:DEPLOY_ENV = 'GH_PAGES'`.
