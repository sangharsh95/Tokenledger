# Day 3 • Comparing monthly costs

Install over the Day 2 ledger folder. This replaces app/page.tsx and app/style.css and adds app/optimizer.ts and optimizer.test.mjs. Save local edits first. The archive does not overwrite package.json, Git history or BUILD_LOG.md.

In Windows Command Prompt, from ledger with tsx already installed, run:

    npm pkg set scripts.test="tsx --test engine.test.mjs catalog.test.mjs optimizer.test.mjs"
    npm test
    npm run typecheck
    npm run dev

## Worked example

Use GPT-6.2 Sol, Chat, Good enough is fine, 40,000 requests, 1,200 input and 300 output, 25% repeated prefix and 10% batch. Disable both optional checkboxes. The Day 2 snapshot costs $216. Mistral Small 4 at $0.15 in and $0.60 out per million costs $14.40 before discounts. The batch discount saves $0.72. A 300-token repeated prefix earns no cache credit in this scenario. Estimated monthly spend is $13.68. The optional commitment reduces the residual by $2.736. Round only at display. See PRICING_SOURCES.md for sources.

## Boundaries

The model comparison shows up to three task-eligible options with list cost at or below the current baseline. It retains the current setup as a fallback even when no eligible option fits. The catalog, provisional tiers and batch coverage inherit Day 2 limitations. Confirm context limits, provider access and quality before migrating. No live prices or API calls.

For balanced workloads only, the optional routing trial sends 30% of requests to an economy model. This illustrative minority tests conservative adoption. Only enable after identifying easy traffic. Assume equal token lengths. The full switch and routing scenarios compete. Batch jobs leave the synchronous pool first. Apply cache pricing only to the remaining repeated input. The 4096-token floor and 80% hits are scenario assumptions, not verified provider thresholds. Each miss pays the listed short write rate if known, otherwise standard input. Negative savings disable caching. Storage, routing fees, and taxes are omitted. Commitment applies last to non-preview catalog workloads. No email or booking is connected yet.

## Record your work

Update the entry for the actual calendar date in BUILD_LOG.md. Record what you tested and what surprised you. Explain the assumptions in your own words. If this is a new date use the required headings from the brief. Disclose AI assistance in RETRO.md.

Suggested commit after review:

    git add app/page.tsx app/style.css app/optimizer.ts optimizer.test.mjs DAY3.md package.json BUILD_LOG.md
    git diff --cached --stat
    git commit -m "feat: compare model switches and routing without double counting savings"
    git push origin main
