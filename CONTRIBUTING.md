# Contributing to TestMu AI Browser Cloud Cookbook

Thank you for your interest in contributing. This document explains how to propose new examples, fix bugs, or improve docs.

## Code of Conduct

By participating, you agree to uphold our [Code of Conduct](./CODE_OF_CONDUCT.md).

## How to contribute

### Reporting bugs

- Use the [GitHub issue tracker](https://github.com/testmuai/browser-cloud-cookbook/issues).
- Choose the **Bug report** template and fill in the details.
- Include: Node version, example name, steps to reproduce, and error output.

### Suggesting new examples or features

- Open an [issue](https://github.com/testmuai/browser-cloud-cookbook/issues) with the **Feature request** template.
- Describe the use case and how it would use `@testmuai/browser-cloud`.

### Submitting changes

1. **Fork** the repo and clone your fork.
2. **Create a branch** (e.g. `git checkout -b example/my-new-example`).
3. **Make your changes** in a single example or in docs/root files.
4. **Test** the example: from the example directory, `npm install` and `npm start` (with a valid `.env`).
5. **Commit** with a clear message (e.g. `Add browser-cloud-my-example` or `Fix playwright cleanup in browser-cloud-session`).
6. **Push** to your fork and open a **Pull request** against `main` (or the default branch).

### Example structure

New examples should follow the existing pattern:

- **Directory name:** `browser-cloud-<slug>` (e.g. `browser-cloud-playwright`).
- **Contents:** `package.json`, `index.ts` or `index.js`, `README.md`, `.env.example` (if credentials are needed).
- **README:** Describe what the example does, prerequisites, installation, quick start, key APIs, and cleanup. Link to [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud) for credentials.
- **Cleanup:** Prefer closing the browser/driver before `client.sessions.release(session.id)` in a `finally` block.

### Documentation

- Keep READMEs accurate and concise.
- Use the product name **TestMu AI Browser Cloud** and link to [http://testmu.ai/browser-cloud](http://testmu.ai/browser-cloud) where appropriate.
- The NPM package name is `@testmuai/browser-cloud` (unchanged).

### Questions

If something is unclear, open a [Discussion](https://github.com/testmuai/browser-cloud-cookbook/discussions) or an issue and we’ll help.

Thanks for contributing.
