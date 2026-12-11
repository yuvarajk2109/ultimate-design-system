# Publishing

How the `yk21.web` npm package is built, published to npmjs.com and released again.

## Contents

- [The Package](#the-package)
- [One-Time Setup](#one-time-setup)
- [Publishing a Version](#publishing-a-version)
- [Verifying a Release](#verifying-a-release)
- [Future Releases](#future-releases)
- [Warnings](#warnings)
- [Fixing a Bad Release](#fixing-a-bad-release)

## The Package

One package, `yk21.web`, serves plain HTML, Angular and Vue. It is public, unscoped and published to npmjs.com.

| Import | Holds |
|---|---|
| `yk21.web/styles.css` | Every style, with the `fonts` folder beside it |
| `yk21.web/icons.js` | Injects the icon sprite |
| `yk21.web/sprite.svg`, `yk21.web/icons/*.svg` | The sprite and each icon as its own file |
| `yk21.web/yk21w.js` | Plain JavaScript behaviours on `window.yk21w` |
| `yk21.web/angular` | Angular components, built by ng-packagr in the Angular Package Format |
| `yk21.web/vue` | Vue components, built by Vite library mode with vue-tsc declarations |
| `yk21.web/agent-instructions/*` | Instructions, reference and checker for coding agents, from the repository's `agent-instructions` folder |

Angular and Vue are optional peer dependencies, so npm installs neither. An app bundles only what it imports: an Angular app never includes the Vue code, and the other way round. The package has no dependencies of its own.

`npm run package` runs [scripts/package.mjs](../scripts/package.mjs), which:

1. Runs `npm run build` for the stylesheet, icons and plain JavaScript, then `npm run agent-docs` for the generated agent reference.
2. Builds `packages/angular` with ng-packagr (`ng-package.json`, `tsconfig.lib.json`).
3. Builds `packages/vue` with Vite (`vite.config.ts`) and writes its types with vue-tsc (`tsconfig.lib.json`).
4. Assembles everything in `dist/yk21.web`, including `agent-instructions`, with [packages/README.md](../packages/README.md) as the npm readme and the root `LICENSE`.
5. Writes the package's own `package.json`: name, version, description, licence, repository and keywords come from the root `package.json`; the exports map, peer dependencies and side effects are set by the script.

`dist` is ignored by git. The workspace names `yk21.web-angular` and `yk21.web-vue` are internal and are never published.

## One-Time Setup

1. Create an account at npmjs.com and verify its email address. npm refuses to publish from an unverified account.
2. Turn on two-factor authentication under Account, Two-Factor Authentication. npm asks for a code from the authenticator app on every publish.
3. Log in from a terminal. It opens the browser to confirm.

   ```powershell
   npm login
   ```

4. Check the login. It prints the npm username.

   ```powershell
   npm whoami
   ```

5. Run `npm install` once in the repository, so ng-packagr, Vite and vue-tsc are present.

## Publishing a Version

1. Commit all work first, so the published files match a commit.
2. Build the package. It ends with `yk21.web ready in …\dist\yk21.web`.

   ```powershell
   npm run package
   ```

3. List what would be uploaded, without uploading anything.

   ```powershell
   npm pack --dry-run ./dist/yk21.web
   ```

   Check the name and version, then the files: `styles.css`, `fonts/` (four font files and two font licences), `icons.js`, `sprite.svg`, `icons/` (one SVG per icon), `yk21w.js`, `angular/`, `vue/`, `agent-instructions/` (`INSTRUCTIONS.md`, `SKILL.md`, `README.md`, `check.mjs` and `reference/`), `README.md`, `LICENSE` and `package.json`. Nothing else belongs there: no source folders, build manifests (including the reference's `.generated.json`), `node_modules` or notes.

4. Publish. Enter the two-factor code when asked. An unscoped package is public by default, so no `--access` flag is needed.

   ```powershell
   npm publish ./dist/yk21.web
   ```

## Verifying a Release

1. Ask npm for the package. The `latest` tag shows the new version.

   ```powershell
   npm view yk21.web
   ```

2. Open npmjs.com/package/yk21.web and check that the readme renders.
3. Load `https://cdn.jsdelivr.net/npm/yk21.web/styles.css` in a browser. The CDN can take a few minutes to pick up a new version.
4. Install it in a scratch project outside the repository, then build an app that imports `yk21.web/angular` or `yk21.web/vue`.

   ```powershell
   npm install yk21.web
   ```

## Future Releases

The version lives only in the root `package.json`; the package build copies it. Any change to what the package holds, including `packages/README.md`, reaches npm only in a new version. The repository's root `README.md` is never published.

Choose the version with semantic versioning. Before 1.0.0, a patch (0.1.1) fixes bugs or docs, and a minor version (0.2.0) adds components or changes existing ones. From 1.0.0, a change that breaks existing code takes a major version. The steps below use 0.2.0.

1. Commit the work that goes into the release.
2. Set the version in the root `package.json`, without creating a git tag:

   ```powershell
   npm version 0.2.0 --no-git-tag-version
   ```

3. Commit the change to `package.json` and `package-lock.json`.
4. Build the package:

   ```powershell
   npm run package
   ```

5. List what would be uploaded, and check it as in [Publishing a Version](#publishing-a-version):

   ```powershell
   npm pack --dry-run ./dist/yk21.web
   ```

6. Publish, and enter the two-factor code when asked. npm moves its `latest` tag to the new version by itself.

   ```powershell
   npm publish ./dist/yk21.web
   ```

7. Check the release as in [Verifying a Release](#verifying-a-release):

   ```powershell
   npm view yk21.web version
   ```

8. Tag the release commit in git and push the tag. This is optional, and only marks which commit each version came from; npm never reads it. Tag only after the publish succeeds, so a failed publish leaves no tag behind.

   ```powershell
   git tag v0.2.0
   ```

   ```powershell
   git push origin v0.2.0
   ```

Without `--no-git-tag-version`, step 2 also makes the commit and the `v0.2.0` tag itself. That saves steps 3 and 8, but the tag then exists before the publish.

## Warnings

- A published version is permanent. Publishing the same version again is refused, so every publish needs a new version number. `npm unpublish` removes a version only when no other package depends on it: within 72 hours of publishing, or later only while it has fewer than 300 downloads a week and a single maintainer. A version number can never be used again, even after unpublishing.
- Always run `npm run package` straight before publishing. Publishing an old `dist/yk21.web` ships stale files.
- Always publish `./dist/yk21.web`, never the repository root. The root `package.json` is private and holds the workspaces and dev dependencies.
- Never edit files inside `dist/yk21.web` by hand. Change the source or `scripts/package.mjs`, then build again.
- Run `npm pack --dry-run` before every publish. Anything in the list goes public.
- Never put npm tokens in the repository or in an `.npmrc` that git tracks.

## Fixing a Bad Release

1. Mark the bad version as deprecated. Installs still work, with a warning that shows the message.

   ```powershell
   npm deprecate yk21.web@0.2.0 "Use 0.2.1"
   ```

2. Fix the problem, raise the patch version and publish again.
3. Where the rules in [Warnings](#warnings) allow it, `npm unpublish yk21.web@0.2.0` removes a version entirely. Prefer deprecating, since others may already depend on it. Unpublishing every version blocks the name from being published again for 24 hours.
