# Shipping a release with Git tags

How I finish a change and ship a new version of one of my apps, from the merge
to installing it on a Windows PC. `vX.Y.Z` is the new version number and
`MyApp` is the app's name, so swap in the real ones.

!!! info "What this assumes"
    The repo has a GitHub Actions workflow that runs when a tag starting with
    `v` is pushed. It builds the app, zips it, and attaches the zip to a new
    GitHub Release. The trigger at the top of that workflow looks like this:

    ```yaml
    on:
      push:
        tags:
          - 'v*'
    ```

    Pushing the tag is what starts the build. Merging alone doesn't make a
    release.

## The steps

1. **Merge.** Open the pull request on GitHub, click **Merge pull request**,
   then **Confirm merge**.
2. **Sync.** In VS Code, check that the branch name in the bottom-left corner
   says `main` (click it and pick `main` if it doesn't). Then click **Sync
   Changes** in Source Control so your copy has the merged code.
3. **Tag.** Press ++f1++, run **Git: Create Tag**, type `vX.Y.Z` and press
   ++enter++. Press ++enter++ again to skip the tag message. Then press
   ++f1++ and run **Git: Push Tags** and choose `origin`.
4. **Download.** When the build finishes (often about 10 minutes), open
   **Releases** on the repo page and download `MyApp-vX.Y.Z-windows.zip`
   under **Assets**.
5. **Install.** Close the app. Delete its old folder, extract the zip in the
   same place, and start the app. Its window or title should show `vX.Y.Z`.
6. **Install on another PC.** Do the same, but first right-click the zip,
   choose **Properties**, tick **Unblock** at the bottom of the General tab,
   and click **OK**. Then extract it.

!!! warning "Check where the app keeps its data first"
    Deleting the old folder is only safe when the app saves its data
    somewhere else, such as your user folder or `AppData`. My apps do, so the
    data stays put during an update. If an app keeps its data inside its own
    folder, copy that data out before deleting the folder.

## Did Push Tags work?

VS Code shows no message when a push works, only when it fails. To check:

- **Actions tab.** Open the repo's **Actions** tab on GitHub. A run of the
  build workflow for `vX.Y.Z` should appear within a minute. A yellow dot
  means it's still building, a green check means it's done, and a red X
  means it failed. Click the run to see which step broke.
- **Tags list.** On the repo's main page, open the branch menu and switch to
  the **Tags** tab (or go to **Releases → Tags**). `vX.Y.Z` should be listed.
- **Releases page.** Once the run is green, the new release shows at the top
  of **Releases**, with the zip under **Assets**.

If none of these show the tag after a couple of minutes, the push didn't go
through. Check the **Output** panel in VS Code (choose **Git** in its menu)
for errors.

## Why Windows needs "Unblock"

Windows marks files downloaded from the internet. When you extract a marked
zip, every file inside gets the mark too, so SmartScreen may block the app or
warn about it each time it starts. Ticking **Unblock** on the zip before
extracting removes the mark. On the PC where you build or already ran the
app you may never see this, so it's easy to forget on someone else's laptop.

If the **Unblock** box isn't there, the zip isn't marked and you can skip it.

## Fixing a mistake

**Tagged the wrong commit, or the build failed and you've fixed it?** It's
simplest to ship the next patch number instead of reusing a tag, for
example `v1.0.2` after a bad `v1.0.1`.

**If the bad tag must go:** delete its release on the Releases page if one
was made, then delete the tag on GitHub and on your PC. In a terminal:

```bash
git push --delete origin vX.Y.Z   # remove the tag from GitHub
git tag -d vX.Y.Z                 # remove it from your PC
```

Then tag and push again. Anyone who already downloaded the old zip keeps the
old build, which is why a new number is usually the better choice.

## The same thing from a terminal

Steps 2 and 3 without the VS Code menus:

```bash
git switch main
git pull
git tag vX.Y.Z
git push origin vX.Y.Z
```

`git push origin vX.Y.Z` pushes only that one tag. **Git: Push Tags** pushes
every tag you have locally.

## Picking the version number

The usual pattern is `vMAJOR.MINOR.PATCH`:

- **PATCH** (`v1.0.0` to `v1.0.1`): bug fixes only.
- **MINOR** (`v1.0.1` to `v1.1.0`): new features that don't break anything.
- **MAJOR** (`v1.1.0` to `v2.0.0`): changes that break how it worked before,
  such as an old data file that no longer opens.
