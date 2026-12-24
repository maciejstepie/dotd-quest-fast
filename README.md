# dotd-quest-fast

Very simple chrome based browser extension to add a button that will allow to click once to perform all required clicks on node.

# Features

-   Allows to click one new button to runs all clicks on the node
-   Turns text green or red if you have enough energy to run all clicks

## Building bundle

I use `pnpm` as packet manager but feel free to use `npm` or `yarn` or whatever you like
Run `pnpm run build` script to update bundle in `build` directory.

## 🧩 How to Install This Extension

You can load this extension into any Chromium-based browser (such as Chrome, Brave, or Edge) by following these steps:

## Settings

-   Click the extension icon to enable or disable the quest button, change the delay between clicks, choose English or Polish, and check for updates.
-   The helper updates its energy status when the game UI changes and stops a click sequence if energy is no longer available.

### 1. Download or Clone the Repository

```bash
git clone git@github.com:maciejstepie/dotd-quest-fast.git
```

Or download it as a ZIP and extract it to a folder.

### 2. Open the Chrome Extensions Page

-   Open your browser and go to (when for example chrome): `chrome://extensions/`
-   Enable **Developer mode** using the toggle in the top right corner.

### 3. Load the Unpacked Extension

-   Click the **"Load unpacked"** button.
-   Select the `build` folder that contains the extension files (make sure it includes `manifest.json`).

### 4. Done!

-   The extension should now appear in your browser's extension list.
-   If you make changes to the code, click the **Reload** button on the extensions page to apply them.

## Releases

-   Use Conventional Commits (for example, `fix: update energy display` or `feat: add quest settings`) on `main`.
-   Release Please opens a release PR with the version and generated `CHANGELOG.md` updates. Merge the PR to publish the GitHub release.
-   GitHub Actions builds the extension and attaches a ZIP of the `build` folder to the release.
-   The initial release is bootstrapped by the `chore: bootstrap v1.2.0 release` commit; it creates the matching tag/release and uploads the ZIP. A manual workflow run can retry the release build if needed.
-   The extension popup's **Check for updates** button compares the installed version with `package.json` on the repository's `main` branch.
