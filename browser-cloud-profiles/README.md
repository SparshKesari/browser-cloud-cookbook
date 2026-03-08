# Browser Profiles

Persist browser state (cookies, storage, login state) across runs using a **profile**. Create a session with a `profileId`; the SDK loads the saved profile if it exists and saves it again when the browser is closed. Run 1: log in and close; Run 2: same `profileId`, already authenticated — no need to log in again.

## What this example does

- Creates a session with `profileId: 'my-profile'` (or a value from env). If this profile was saved in a previous run, the browser starts with that state (e.g. already logged in).
- Navigates to a page (e.g. a dashboard or authenticated area). On first run you might perform login; on subsequent runs the profile restores the session.
- Closes the browser (triggering an auto-save of the profile) and releases the session in `finally`

You can also use `client.profiles.saveProfile()` and `client.profiles.loadProfile()` explicitly; `listProfiles()` and `deleteProfile()` help manage profile IDs.

## Prerequisites

- Node.js 18+
- TestMu AI credentials: `LT_USERNAME`, `LT_ACCESS_KEY` in `.env` — [TestMu AI Browser Cloud](http://testmu.ai/browser-cloud)

## Installation

```bash
git clone https://github.com/testmuai/browser-cloud-cookbook.git
cd browser-cloud-cookbook/examples/browser-cloud-profiles
npm install
```

## Quick start

1. Copy environment variables and set credentials:

   ```bash
   cp .env.example .env
   ```

2. Run the example twice to see profile persistence:

   ```bash
   npm start
   # Second run: same profileId, state restored
   npm start
   ```

   On the first run, do any login or setup; on the second run, the same `profileId` loads the saved state.

## Key APIs

- `client.sessions.create({ profileId, ... })` — Create a session that uses the given profile. If the profile exists, it is loaded; when the browser is closed, the profile is saved automatically.
- `client.profiles.saveProfile(...)` — Explicitly save the current session’s state to a profile.
- `client.profiles.loadProfile(...)` — Load a profile by ID (e.g. when creating a session).
- `client.profiles.listProfiles()` — List available profile IDs.
- `client.profiles.deleteProfile(profileId)` — Remove a saved profile.

## Cleanup

The example closes the browser first (which triggers profile save), then releases the session in a `finally` block, following the [recommended cleanup pattern](/docs/getting-started.md#5-cleanup).
