# Tokenledger • Day 4

This update replaces app/page.tsx from Day 3. Back up any edits. It leaves your Git history, environment and package files alone. From Windows Command Prompt inside ledger after extraction run

    npm pkg set scripts.test="tsx --test engine.test.mjs catalog.test.mjs optimizer.test.mjs intake.test.mjs"
    npm test
    npm run typecheck
    npm run build
    npm run dev

## Test locally

At http://localhost:3000 choose Try sample review. The demo is a fixed example. Select GPT-6 Luna in the second workload. Check the yellow tags and edit one field. Cancel should preserve your data. Replace and calculate replaces all saved lines. Use a private browser window if you want to keep your original inputs.

## Enable live intake

1. Use a dedicated free-tier Google AI Studio project with billing disabled. Open https://aistudio.google.com/apikey and create a Gemini key for that project. Confirm gemini-4-hydrogen is available. If unavailable keep manual mode and do not enable paid billing to bypass a quota.
2. Create a project at https://supabase.com/dashboard. Open SQL Editor, start a new query, paste all of intake.sql and run it once. Use a fresh database or check for conflicting objects first.
3. From Supabase project settings copy the project URL and legacy service_role JWT. This server key is privileged. Do not use a public anon key. If your project only supports newer secret keys, leave AI disabled until the server authentication is adapted.
4. Create .env.local next to package.json using VS Code. Replace the placeholders below only on your computer.

    GEMINI_API_KEY=your_google_key
    SUPABASE_URL=https://your_project_ref.supabase.co
    SUPABASE_SERVICE_ROLE_KEY=your_service_role_jwt

5. Check git check-ignore .env.local prints .env.local before entering secrets. Never share these values or add NEXT_PUBLIC_ to their names. Restart npm run dev. Set the same secrets server-side on your deployment when ready.
6. Enter "Our chat service uses GPT-6.2 Sol for 40k requests per month with 1200 input and 300 output tokens per request." Click Extract with Gemini. Check that the description produces a review form, then verify the inputs. No live API or SQL access was available during development. Check that the fourth request in one minute gets a limit message.
7. If setup fails check the environment names and restart. A usage-check error points to Supabase configuration. A Gemini failure may indicate key access, API version, model availability or quota. Never post keys in errors or screenshots.

## Limits and costs

Use a dedicated unbilled project. The database serializes reservations with a transaction lock. Every attempt costs a slot, even failures. The limit is 40 calls per rolling 24 hours across all clients and 3 per minute per HMAC of the Vercel edge address. Other deployments and localhost share a single bucket. Expired entries are purged at the next reservation. No prompts are stored in this table. Gemini receives the description, so avoid personal data and secrets. Browser storage keeps reviewed rows after confirmation.

The endpoint rejects bodies over 8192 bytes and descriptions over 1200 characters. Output is limited to 2048 tokens. At the Day 2 paid snapshot of $1.50 input and $7.50 output per million, even budgeting 16000 input tokens per call including schema yields 40 × (16000 × 1.50 + 2048 × 7.50) / 1000000 = $1.5744. This is an estimate. The database enforces calls, not provider charges. Keep billing disabled for the hard spending boundary. Verify pricing at https://ai.google.dev/gemini-api/docs/pricing before deployment. No automatic retries. Usage checks time out after 3 seconds and generation after 12 seconds.

## Record actual work

Add your real hours and findings to the current dated BUILD_LOG.md entry. Document the AI help and any mistakes you observe. Do not create a new calendar day just for a milestone. Include intake.test.mjs in TESTS.md and run all tests in CI. Only stage intended files. Verify .env.local is ignored.
