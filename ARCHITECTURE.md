# Tokenledger — System Architecture

## 1. Introduction

Tokenledger follows a modular full-stack architecture that separates
workload collection, artificial intelligence processing, deterministic
cost calculations, persistent storage and transactional communication.

The primary architectural objective is to provide accurate,
reproducible and understandable optimization estimates while keeping
the application accessible without mandatory registration.

## 2. System Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[Manual Workload Input]
    B --> D[Natural Language Input]

    D --> E[Server API Route]
    E --> F[Supabase Usage Check]
    F --> G[Gemini API]

    G --> H[Schema Validation]
    H --> I[User Review]

    E -->|Failure| C

    C --> J[Cost Optimization Engine]
    I --> J

    J --> K[Pricing Catalog]
    J --> L[Model Quality Tiers]

    J --> M[Results Dashboard]

    M --> N[Report API]
    N --> O[Supabase Database]

    O --> P[Public Report]
    O --> Q[Resend Email]

    P --> R[Dynamic Preview Image]
```

## 3. Technology Selection

### Next.js

Next.js was selected because it supports frontend development,
server-side rendering and backend API routes within a single
application.

It reduces the complexity of maintaining separate frontend and
backend deployments.

### React

React enables reusable interface components, dynamic workload forms
and immediate recalculation of financial estimates.

### TypeScript

TypeScript provides compile-time validation for important application
structures, including workload inputs, model definitions and
optimization results.

### Supabase

Supabase provides a managed PostgreSQL database with support for
transactions, database functions and row-level security.

### Gemini API

Gemini is used to convert natural-language workload descriptions into
structured information.

### Resend

Resend provides transactional email delivery for saved optimization
reports.

### Vercel

Vercel provides deployment infrastructure and integration with GitHub.

## 4. Application Components

### Presentation Layer

The presentation layer manages user interaction and displays workload
information.

Responsibilities include:

- Workload collection
- Provider selection
- Model selection
- Input validation
- Savings visualization
- Report sharing
- Email submission

### Application Layer

The application layer manages business logic.

Important files include:

- app/engine.ts
- app/catalog.ts
- app/optimizer.ts
- app/intake.ts
- app/reportLogic.js

### API Layer

The API layer communicates with external services and validates
incoming requests.

#### POST /api/intake

Responsible for:

- Request validation
- Input length restrictions
- Usage protection
- Gemini API communication
- Structured response validation

#### POST /api/reports

Responsible for:

- Workload validation
- Server-side cost recalculation
- Contact validation
- Report creation
- Email delivery
- Abuse protection

#### GET /report/[id]

Retrieves a saved public report through its unique identifier.

#### GET /report/[id]/card

Generates a dynamic Open Graph image containing estimated savings.

## 5. Data Flow

### Step 1: Workload Collection

Users enter workload information manually or describe their workload
using natural language.

### Step 2: AI Extraction

Natural language descriptions are submitted to the server.

The application validates input length and checks available usage
capacity before contacting Gemini.

### Step 3: Schema Validation

The AI response is validated against predefined fields and permitted
values.

Invalid responses trigger a manual fallback.

### Step 4: User Confirmation

Extracted workloads are displayed for review.

The user can correct inferred information before calculations begin.

### Step 5: Cost Calculation

The engine calculates current expenditure using workload volume,
input tokens, output tokens and model pricing.

### Step 6: Optimization

The optimization engine evaluates eligible models and applicable
pricing strategies.

### Step 7: Report Generation

The application displays estimated savings, candidate models and
optimization recommendations.

### Step 8: Report Persistence

When requested, a report snapshot is stored in Supabase.

The application generates a unique URL and optionally sends it by
email.

## 6. Optimization Engine Design

Financial calculations are independent of the language model.

The optimization engine follows this sequence.

1. Calculate the baseline monthly expenditure.
2. Identify eligible models based on task and quality requirements.
3. Compare full model replacement and partial routing scenarios.
4. Apply eligible batch processing discounts.
5. Calculate caching savings on remaining synchronous traffic.
6. Apply the optional commitment discount.
7. Calculate monthly and annual savings.

### Prevention of Double Counting

Model replacement and partial routing are evaluated as competing
strategies.

Requests receiving batch discounts are excluded from caching
calculations.

Commitment discounts are applied only to remaining eligible
expenditure.

This ensures that individual savings contributions reconcile with
the total reduction in expenditure.

## 7. Database Architecture

### intake_slots

Stores usage reservations for AI extraction.

Fields include:

- Reservation timestamp
- Hashed client identifier

### tl_reports

Stores saved optimization snapshots.

Fields include:

- Unique report identifier
- Report snapshot
- Creation timestamp

### tl_contacts

Stores optional contact information separately from public reports.

Fields include:

- Report identifier
- Contact information
- Follow-up preferences

### tl_limits

Stores temporary usage information for report creation and email
delivery restrictions.

## 8. AI Cost and Latency Management

The application uses multiple controls to manage AI resource usage.

| Control | Configured Limit |
|---------|------------------|
| Description length | 1,200 characters |
| Request body | 8,192 bytes |
| Extracted workloads | 3 |
| Output tokens | 2,048 |
| Requests per client bucket | 3 per minute |
| Global requests | 40 per rolling 24 hours |
| Database timeout | 3 seconds |
| Gemini timeout | 30 seconds |
| Frontend timeout | 40 seconds |

Usage reservations are created before external AI requests.

Failed requests also consume reservations.

Database-level locking coordinates usage limits across multiple
application instances.

A dedicated Gemini project with billing disabled provides the
intended financial protection.

The application enforces request limits. A paid deployment would
also require a verified monetary budget enforcement mechanism to
guarantee the assignment's five-dollar daily spending ceiling.

## 9. Security and Privacy

Security measures include:

- Server-side environment variables
- Restricted database access
- Input length validation
- Structured output validation
- Hashed client identifiers
- Separate public and private information
- API usage restrictions
- Server-side report recalculation

Public report URLs are accessible to anyone possessing the link.

Users should avoid sharing commercially sensitive workloads publicly.

## 10. Failure Handling

The application supports graceful degradation.

AI extraction failures preserve access to manual workload entry.

Database failures prevent unsafe report creation.

Email delivery failures preserve successfully generated report links.

Invalid workloads are rejected before financial recommendations are
generated.

## 11. Scalability to 10,000 Reports per Day

The current implementation is intended for an early-stage deployment.

The following changes would support higher traffic.

### Database Optimization

- Introduce suitable database indexes.
- Implement connection pooling.
- Optimize report retrieval queries.
- Introduce report retention policies.

### Distributed Rate Limiting

Replace global serialization with scalable atomic counters and
indexed time buckets.

Retain a separate financial allowance for AI requests.

### Asynchronous Email Processing

Introduce a message queue for transactional email delivery.

Failed deliveries could be retried using bounded retry policies and
idempotency keys.

### Caching

Cache immutable public reports and preview images.

Introduce a revocation mechanism for deleted reports.

### Observability

Monitor:

- API response latency
- AI extraction success rate
- Database query performance
- Email delivery failures
- Report generation volume
- External service costs

### Infrastructure Scaling

Increase the current report limits only after validating infrastructure
capacity, operating costs and abuse protection.

## 12. Future Improvements

- CSV workload import
- Automated pricing synchronization
- Historical expenditure analysis
- Real workload quality benchmarking
- Automated price-drop notifications
- Report deletion and expiry controls
- Improved accessibility and performance monitoring