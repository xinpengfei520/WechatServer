# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repo layout: two independent Node apps

This repo contains **two separate Node.js apps**, each with its own `package.json` and `node_modules`:

1. **Root app** — an Express web server (express-generator skeleton) using Pug views.
   - Run: `npm start` (runs `node ./bin/www`), listens on `PORT` env or **3000**.
2. **`WechatVerify/`** — a standalone learning/demo scratchpad implementing WeChat server URL signature verification (`day01/Verify.js`). It is **not** part of the deployed server; keep it isolated and don't merge its code into the root app.
   - Run: `cd WechatVerify && npm install && node day01/Verify.js`, also listens on **3000**.

Gotchas:
- `WechatVerify/` has its own dependencies (e.g. `sha1`) that are **not** in the root `package.json`. Install them separately inside that folder.
- Both apps bind port 3000, so **they cannot run at the same time**.

## Also a WeChat Mini Program project

`project.config.json` / `project.private.config.json` make the root a WeChat DevTools Mini Program project (appid `wxee1bcb68140e5425`). `project.private.config.json` is gitignored and holds local-machine settings.

## Secrets

`WechatVerify/day01/Verify.js` has hardcoded WeChat credentials (`token`, `appID`, `appsecret`). Treat these as sensitive — don't echo them in output or copy them into new committed files.

## Git workflow

Solo project — commit directly to `master` (no PR flow). Note the default branch is `master`, not `main`.
