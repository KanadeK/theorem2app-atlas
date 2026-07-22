# Release checklist

- [ ] `npm ci` completed from the lockfile.
- [ ] `npm run lint`, `npm run typecheck`, `npm run test:coverage`, `npm run test:e2e`, and `npm run build` passed.
- [ ] `npm run demo` regenerated the committed deterministic example output.
- [ ] `npm run package` produced the web archive and checksum in `dist-release/`.
- [ ] The archive was opened in a clean temporary directory and served successfully.
- [ ] The working tree is clean, the package version matches this changelog, and the current commit author/committer matches the authenticated GitHub user.
- [ ] The marker scan and secret scan passed.
- [ ] GitHub Actions for `main` are green.
- [ ] The annotated tag and published release point to the checked commit.
