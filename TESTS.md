# Tokenledger — Automated Testing

## Overview

Tokenledger uses automated tests to validate pricing calculations,
workload validation, optimization strategies, AI response processing
and report privacy.

Testing is performed using the Node.js testing framework with TSX
support for TypeScript modules.

## Running Tests

Install dependencies:

```bash
npm ci
```

Execute all automated tests:

```bash
npm test
```

Run static type checking:

```bash
npm run typecheck
```

Run linting:

```bash
npm run lint
```

Verify production compilation:

```bash
npm run build
```

## Test Distribution

| Test File | Number of Tests |
|-----------|-----------------|
| engine.test.mjs | 6 |
| catalog.test.mjs | 7 |
| optimizer.test.mjs | 10 |
| intake.test.mjs | 9 |
| reports.test.mjs | 6 |
| Total | 38 |

## 1. engine.test.mjs

Run independently:

```bash
npx tsx --test engine.test.mjs
```

### Test 1: Million-token pricing

Verifies the correct calculation of input and output token costs
using prices expressed per million tokens.

### Test 2: Idle workload

Verifies that a workload containing zero requests produces zero
monthly expenditure.

### Test 3: Output-only workload

Ensures output costs are calculated correctly when input token
volume is zero.

### Test 4: No premature rounding

Ensures fractional monetary values retain precision before final
display formatting.

### Test 5: Invalid inputs

Verifies rejection of negative quantities, empty prices, invalid
percentages and fractional request counts.

### Test 6: Invalid saved state

Ensures malformed browser storage data safely falls back to the
default workload.

## 2. catalog.test.mjs

Run independently:

```bash
npx tsx --test catalog.test.mjs
```

### Test 7: Provider coverage

Verifies that the catalog includes six providers and unique model
names.

### Test 8: Quality tiers and source links

Checks the structure of task-specific quality tiers, source URL
format and positive pricing values.

### Test 9: Context-dependent pricing

Verifies configured Claude Haiku pricing changes above the specified
input threshold.

### Test 10: DeepSeek traffic windows

Checks the distinction between peak and off-peak pricing.

### Test 11: Long-context pricing restrictions

Ensures unsupported long-context requests cannot silently receive
short-context pricing.

### Test 12: Preview model exclusion

Verifies that preview models are excluded from standard quality
recommendations.

### Test 13: Standard expenditure calculation

Ensures baseline calculations exclude hypothetical future discounts.

## 3. optimizer.test.mjs

Run independently:

```bash
npx tsx --test optimizer.test.mjs
```

### Test 14: Standard monthly workload

Validates the expected monthly expenditure of a predefined workload.

### Test 15: Invalid request count

Ensures invalid workloads cannot receive optimization advice.

### Test 16: Zero-cost workload

Verifies that zero-cost workloads cannot generate artificial savings.

### Test 17: Frontier quality preservation

Ensures strict frontier requirements prevent routing to lower-quality
models.

### Test 18: Batch and caching interaction

Verifies that fully batched workloads do not receive additional
caching savings.

### Test 19: Cache write expenditure

Ensures estimated caching benefits account for applicable cache
writing costs and exclude batched traffic.

### Test 20: Commitment discount

Ensures commitment discounts are applied exactly once to remaining
eligible expenditure.

### Test 21: Custom pricing restrictions

Verifies that custom pricing arrangements do not receive automatic
commitment discounts.

### Test 22: Partial routing selection

Ensures partial routing can be selected when it provides a more
economical eligible strategy.

### Test 23: Double-counting prevention

Evaluates combinations of catalog models, workload types and quality
requirements.

The test verifies the following relationship:

```text
Current Cost =
Optimized Cost + Total Savings
```

It additionally checks that:

- Optimized costs remain non-negative.
- Savings are non-negative.
- Routing and full replacement do not overlap.
- Preview models are excluded from recommendations.
- No more than three model candidates are returned.

## 4. intake.test.mjs

Run independently:

```bash
npx tsx --test intake.test.mjs
```

### Test 24: Valid field conversion

Ensures correctly extracted AI values are converted into calculator
workload fields.

### Test 25: Unknown model rejection

Rejects model names that do not exist in the configured catalog.

### Test 26: Fabricated pricing rejection

Rejects unauthorized pricing information supplied by an AI response.

### Test 27: Numeric boundary validation

Rejects invalid percentages, negative token counts and inappropriate
numeric formats.

### Test 28: Inferred field validation

Ensures inference markers contain permitted field names.

### Test 29: Missing model handling

Requires user selection when a supported model cannot be identified.

### Test 30: Workload count restrictions

Rejects empty workload arrays and excessive workload counts.

### Test 31: Oversized request rejection

Checks that excessively long descriptions are rejected before
consuming AI resources.

### Test 32: Server-side quota enforcement

Uses mocked external responses to verify quota enforcement, invalid
AI response handling and valid structured output processing.

## 5. reports.test.mjs

Run independently:

```bash
npx tsx --test reports.test.mjs
```

### Test 33: Public report privacy

Verifies that private text and contact information are excluded
from public report snapshots.

### Test 34: Invalid financial inputs

Ensures invalid workload quantities cannot be saved as valid reports.

### Test 35: Maximum workload count

Rejects report requests exceeding the configured workload limit.

### Test 36: Email recipient validation

Rejects attempts to include multiple recipients in a single email
address field.

### Test 37: Anonymous report sharing

Ensures reports can be shared without storing contact information.

### Test 38: Optional commitment handling

Verifies that committed-capacity discounts remain optional in saved
reports.

## Continuous Integration

The GitHub Actions workflow is configured in:

```text
.github/workflows/ci.yml
```

The workflow performs:

1. Dependency installation.
2. ESLint validation.
3. TypeScript checking.
4. Automated testing.
5. Production build verification.

## Manual Verification Checklist

The following checks complement automated testing.

- AI extraction using live credentials.
- Manual workload entry.
- Editing inferred values.
- Browser refresh persistence.
- Multiple workload creation and removal.
- Public report sharing.
- Email delivery.
- Mobile responsiveness.
- Keyboard navigation.
- Public report privacy.
- Dynamic Open Graph image generation.

## Testing Limitations

Automated provider tests validate the configured pricing data and
calculation behavior.

They do not independently verify current provider pricing or prove
that a model will achieve a particular quality level.

External services require separate integration testing with valid
credentials.