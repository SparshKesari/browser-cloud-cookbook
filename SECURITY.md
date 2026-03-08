# Security

## Reporting a vulnerability

If you believe you have found a security vulnerability in this repository or in the [@testmuai/browser-cloud](https://www.npmjs.com/package/@testmuai/browser-cloud) SDK, please report it responsibly.

**Do not** open a public GitHub issue for security-sensitive bugs.

- **For this cookbook (examples, docs):** Open a [GitHub Security Advisory](https://github.com/testmuai/browser-cloud-cookbook/security/advisories/new) or contact the maintainers through the contact channel listed on [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud).
- **For the Browser Cloud service or SDK:** Report through [TestMu AI](http://testmu.ai/browser-cloud) (see their official documentation or support for a dedicated security contact).

Include a clear description, steps to reproduce, and impact. We will acknowledge receipt and work with you on a fix and disclosure timeline.

## Best practices in examples

- **Never commit** `.env` files or real `LT_USERNAME` / `LT_ACCESS_KEY` (or other API keys). Use `.env.example` with placeholders only.
- Keep dependencies up to date; run `npm audit` in example directories when applicable.
- This repo is for **examples only**. Production secrets and credentials must be managed in your own environment (e.g. CI secrets, vaults).
