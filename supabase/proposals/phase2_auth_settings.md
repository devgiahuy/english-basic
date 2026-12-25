# Proposed hosted Auth configuration — approval required

Target project: `gnsaibyigcfrhangvezv`.

Only these selected settings are proposed; do not push all settings or change other providers.

- Email/password provider enabled; public signup disabled (accounts issued by operator).
- Anonymous sign-in disabled.
- During local web development, Site URL: `http://localhost:5173` (if an existing production URL is configured, retain it and review separately).
- Add the exact recovery redirect `http://localhost:5173/reset-password` to the allowlist; preserve existing entries.
- No custom SMTP, additional OAuth provider, Storage or Edge Function changes.
- First account: owner creates it in Authentication → Users using their own email and password. Never send the password or secret key in chat. Creating the hosted user requires a separate confirmation.

Verify these values through the dashboard before changing any. Keep real secret keys server-only. The frontend and the `/api/v1/me` JWT verifier require only the publishable key. Account login, email recovery, and RLS tests still need a real test user after approval. A production deployment will need its own reviewed site and redirect URLs.
