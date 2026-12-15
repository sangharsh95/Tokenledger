# Tokenledger • Day 1

A Next.js and TypeScript calculator for engineers checking monthly LLM spending. The example rates are fictional. Enter standard uncached rates from your bill for each workload. Changing provider does not fetch rates.

## Windows quick start

Open the extracted ledger folder in VS Code. Use a terminal with Node 24 installed.

    npm ci
    npm test
    npm run dev

Visit http://localhost:3000. No API key is required. Stop with Ctrl+C. Run npm run build to check production compilation.

## Check your understanding

The example sends 48 million input and 12 million output tokens each month. At $2 and $8 per million respectively, each side costs $96. Try halving requests. You should see $96 total per month and $1,152 annually. Refresh to check persistence. Only use non-sensitive information because browser storage survives closing the page.

## First commit

Confirm your real release date and edit BUILD_LOG.md with actual time and observations before committing. Create an empty public GitHub repository without a README. Substitute its URL below.

    git init -b main
    git add .
    git status
    git commit -m "feat: calculate monthly token costs across saved workloads"
    git remote add origin YOUR_REPOSITORY_URL
    git push -u origin main

Record genuine work each day, with commits on at least five calendar dates inside the assignment window. Disclose AI assistance in RETRO.md. This starter was generated with ChatGPT, including UI, calculation logic and tests.

## Six-day plan

1. Run the calculator, test your own example, commit and recruit three API buyers.
2. Verify official pricing for three current models at each of six providers. Record sources, dates, cache thresholds and batch rules. Define evidence-backed tiers by task. Conduct first interview.
3. Compare replacement and routing as alternative scenarios. Apply eligible cache and batch rates to remaining traffic without overlap. Show a separate assumed 20% commitment scenario. Test for double counting. Conduct second interview.
4. Add server-side Gemini intake, schema tests, inferred markers, review before calculation and manual fallback. Reserve a conservative maximum cost atomically before each request with a $5 daily ceiling. Finish third interview.
5. Build ranked results and savings chart, conditional calls to action, Supabase persistence, private lead capture, email and public reports with dynamic social cards. Rate limit both endpoints. Deploy early.
6. Verify CI, mobile Lighthouse, email delivery, public privacy and all required Markdown files against pages 5–7. Record demo, add screenshots and submit both URLs before the deadline.

## Interview guide

Invite three people who actually pay for LLM APIs for separate 10–15 minute calls. Ask permission to quote them and offer initials. Ask about the last bill, which task drove spend, what they tried, what quality loss would be unacceptable and what evidence would justify switching. Show the calculator after asking about their current process.

For each person record initials, role, company stage, monthly spend range, three exact quotes, a surprise and a concrete change to the product. Write 150–300 words each in CUSTOMER_CONVERSATIONS.md. Never invent quotations.
