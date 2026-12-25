# Hosted Phase 2 deployment status — 2026-12-25

Target: `gnsaibyigcfrhangvezv` (`devgiahuy's Project`, main).

The owner explicitly approved the 12 business tables, RLS, seed data, and specified authentication configuration.

## Applied and verified

- Preflight: public contained 0 base tables; `auth.users` contained 0 users.
- `phase2_initial_schema.sql`: applied via Dashboard SQL Editor in a transaction. The RLS enable statements are explicit rather than dynamic (equivalent scope, to satisfy Dashboard static analysis). The successful execution returned `Success. No rows returned`. A preceding attempt failed on a malformed dollar delimiter and did not commit; the corrected query succeeded.
- Verified: 12 public base tables, 12/12 RLS enabled, 0 tables with anon SELECT, 11 with authenticated SELECT. The answer-key table was intentionally excluded from authenticated grants.
- Authentication: Email enabled (already enabled), public signups disabled (changed from enabled), anonymous sign-in disabled (already disabled), confirm email retained. Site URL updated from `http://localhost:3000` to `http://localhost:5173`. Added the exact redirect `http://localhost:5173/reset-password`; there were no previous redirects. Dashboard confirmed save.
- No account created. No provider, storage, function, SMTP or secret key changes. The migration history has not been modified via CLI; preserve the applied SQL for later approved baseline reconciliation.
- Seed: owner executed `supabase/seed.sql` via Dashboard successfully. Read-only verification returned 12 lessons, 72 study sessions, 98 vocabulary cards, 77 exercises, 68 answer keys and 34 MCQ questions. 12/12 tables have RLS, anon SELECT on 0 tables and authenticated SELECT on answer keys is denied. All 10 checks matched expected values, including 0 Auth users.
- Policy verification: 21 policies, all targeted at `authenticated`; ownership policies have `auth.uid()` conditions in the relevant `USING` / `WITH CHECK` clauses. These are catalog checks, not a real-user isolation or login/recovery test.

## Remaining

- Owner needs a separately authorized account creation and end-to-end login/recovery/RLS verification; never request or share passwords in chat. No need for a secret key to test login.
