# Tokenledger — AI-Powered LLM Cost Optimizer

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-Database-green)
![Deployment](https://img.shields.io/badge/Deployment-Vercel-black)

Tokenledger is an AI-powered web application that helps developers,
engineering teams and startup founders understand and optimize their
Large Language Model (LLM) API expenditure.

It analyzes API workloads, compares model pricing, identifies potential
cost-saving opportunities and generates shareable optimization reports.

## Live Project

- Live Website: https://tokenledger-sangharsh95.vercel.app/
- GitHub Repository: https://github.com/sangharsh95/Tokenledger
- GitHub Actions: https://github.com/sangharsh95/Tokenledger/actions
- Demo Video: [Add your actual demo video URL]

## Problem Statement

Many organizations use expensive AI models for every task, including
simple classification, summarization and data extraction.

This increases operational expenditure and reduces profitability.

Tokenledger helps users identify opportunities to reduce expenditure
while considering their workload quality requirements.

## Key Features

- AI-powered natural language workload extraction
- Multiple workload management
- Six AI provider integrations in the pricing catalog
- Automatic model pricing selection
- Monthly and annual cost estimation
- Task-specific model recommendations
- Prompt caching savings estimation
- Batch processing optimization
- Intelligent routing simulation
- Committed-capacity discount simulation
- Interactive savings visualization
- Email report delivery
- Public report sharing
- Dynamic Open Graph preview images
- Local browser persistence
- API rate limiting
- Manual fallback when AI extraction fails
- Responsive user interface

## Supported AI Providers

| Provider | Models in Catalog |
|----------|-------------------|
| OpenAI | 4 |
| Anthropic | 4 |
| Google Gemini | 3 |
| Mistral | 3 |
| DeepSeek | 2 |
| Groq | 3 |

The catalog contains 19 model entries, including a preview entry
excluded from production recommendations.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Next.js | Full-stack web application |
| React | User interface |
| TypeScript | Type safety |
| JavaScript | Report processing |
| CSS | Responsive styling |
| Gemini API | Natural language extraction |
| Supabase | PostgreSQL database |
| Resend | Transactional emails |
| GitHub | Version control |
| GitHub Actions | Continuous integration |
| Vercel | Application deployment |
| TSX | TypeScript test execution |

## Screenshots

### Workload Input

![Workload Input](docs/workload.png)

### AI Workload Extraction

![AI Extraction](docs/review.png)

### Cost Optimization Dashboard

![Optimization Dashboard](docs/savings.png)

## Installation

### Prerequisites

- Node.js 24 recommended
- npm
- Git
- Supabase account for database features
- Gemini API key for AI extraction
- Resend account for email delivery

### Clone the Repository

```bash
git clone https://github.com/sangharsh95/Tokenledger.git
```

### Navigate to the Project

```bash
cd Tokenledger
```

### Install Dependencies

```bash
npm ci
```

### Environment Configuration

Create a file named `.env.local` in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
RESEND_API_KEY=your_resend_api_key
REPORT_FROM=Tokenledger <onboarding@resend.dev>
SITE_URL=http://localhost:3000
```

Never commit actual API keys or environment files.

### Database Configuration

Open the Supabase SQL Editor and execute the following files.

1. intake.sql
2. reports.sql

These scripts create the database structures and functions required
for usage protection, report storage and lead management.

### Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Run Automated Tests

```bash
npm test
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

## Cost Calculation

Monthly input cost:

Input Cost = Requests × Input Tokens × Input Rate / 1,000,000

Monthly output cost:

Output Cost = Requests × Output Tokens × Output Rate / 1,000,000

Total Monthly Cost = Input Cost + Output Cost

Monthly Savings = Current Cost - Optimized Cost

Annual Savings = Monthly Savings × 12

## Optimization Strategies

### Model Optimization

Identifies less expensive model candidates that satisfy the selected
task-specific quality requirement.

### Prompt Caching

Estimates potential savings from repeated input prefixes while
considering cache reading and writing costs.

### Batch Processing

Estimates discounts for eligible requests that can tolerate delayed
processing.

### Intelligent Routing

Simulates moving a portion of simpler requests to economical models
while retaining complex requests on the original model.

### Committed Capacity

Simulates a 20% Meterline commitment discount on eligible remaining
expenditure.

## Decisions

### 1. Next.js as the Application Framework

Next.js provides frontend rendering, backend API routes and deployment
support within one project. This reduced integration complexity and
made it easier to protect credentials on the server.

### 2. Deterministic Cost Calculations

Financial calculations are implemented using deterministic application
logic. This makes results reproducible, explainable and independently
testable without relying on AI-generated arithmetic.

### 3. Manual Input Alongside AI Extraction

Natural language input improves usability, but external AI services can
experience latency and availability problems. A manual input form
ensures continuous access to the calculator.

### 4. Supabase for Persistent Storage

Supabase provides PostgreSQL storage, database functions and access
control. It supports persistent report storage and coordinated API
usage limits across application instances.

### 5. Separate Public Reports and Private Contacts

Public reports contain workload information and financial estimates.
Contact information is stored separately to reduce accidental exposure
of personal information.

## Deployment

The application is deployed using Vercel.

1. Import the GitHub repository into Vercel.
2. Select the Next.js framework.
3. Configure the required environment variables.
4. Set SITE_URL to the production website URL.
5. Deploy the application.

## Limitations

- Optimization results are estimates.
- Model quality classifications require workload-specific validation.
- Pricing may change after the catalog is updated.
- Cache hit rates and routing percentages are assumptions.
- The commitment discount is a simulated business scenario.
- The Resend testing domain restricts external email delivery.
- Automated price monitoring is not currently implemented.

## Additional Documentation

- ARCHITECTURE.md
- TESTS.md
- PRICING_SOURCES.md
- MODEL_TIERS.md
- PROMPTS.md
- BUILD_LOG.md
- RETRO.md
- GTM.md
- UNIT_ECONOMICS.md
- CUSTOMER_CONVERSATIONS.md
- LANDING_COPY.md
- METRICS.md

## Author

Sangharsh Singh Yadav

B.Tech – Computer Science and Engineering

GitHub: https://github.com/sangharsh95

## Disclaimer

Meterline is a fictional company created for the Credex Web Development
Internship Assignment.

All financial recommendations are illustrative estimates and should be
validated against actual provider invoices and workload requirements.