# Product Metrics

## 1. Measurement Objective

Tokenledger is designed as a free AI expenditure optimization tool
and a customer acquisition channel for Meterline.

The primary business objective is to identify organizations with
meaningful optimization opportunities and convert qualified interest
into commercial conversations.

Since users may only review AI expenditure periodically, traditional
daily engagement metrics provide limited information about the
product's commercial effectiveness.

## 2. North Star Metric

### Monthly Qualified Optimization Consultations

The North Star metric is the number of distinct organizations that
attend a qualified Meterline optimization consultation after
completing a Tokenledger report.

A qualified consultation requires:

- An organization with recurring LLM API expenditure.
- A credible cost optimization opportunity.
- A participant with technical or purchasing influence.
- A completed discussion regarding potential optimization.

Each organization is counted once per calendar month.

This metric connects the commercial objectives of Meterline with
the practical value delivered by Tokenledger.

## 3. Supporting Input Metrics

### Metric 1 — Workload Completion Rate

Measures the percentage of users who begin entering their own
workload and successfully generate an optimization report.

Formula:

Completed Workloads / Started Workloads × 100

Initial target: 60%

Sample demonstrations are excluded from this calculation.

### Metric 2 — Qualified Call Request Rate

Measures the percentage of high-savings reports that generate
consultation requests.

Formula:

Consultation Requests / Reports With Monthly Savings Above $1,000
× 100

Initial target: 10%

This metric measures the effectiveness of the commercial
recommendation and the level of trust users place in the results.

### Metric 3 — Consultation Attendance Rate

Measures how many qualified consultation requests result in
completed conversations.

Formula:

Attended Consultations / Qualified Consultation Requests × 100

Initial target: 70%

This metric helps evaluate follow-up effectiveness and customer
intent.

## 4. Initial Instrumentation

The first analytics implementation would track the following events:

- Landing page visited
- Workload entry started
- AI extraction completed
- AI extraction failed
- Optimization report generated
- Report saved
- Public report opened
- Consultation requested
- Consultation attended
- Customer converted

Event information would include acquisition channel, broad
expenditure category, savings category and an anonymous report
identifier where appropriate.

Raw prompts, API keys and email addresses would be excluded from
general analytics.

These events represent the proposed measurement plan.

## 5. Success Targets

The initial first-week targets are:

- 150 qualified visitors
- 45 completed workload reports
- 9 saved reports
- 2 qualified consultation requests

These figures are hypotheses to validate through actual usage.

## 6. Conditions for Changing Direction

If 100 high-savings reports generate fewer than three qualified
consultation requests, I would investigate whether users trust
the recommendations and understand the commercial offering.

I would conduct follow-up research with consenting users and
evaluate pricing transparency, workload accuracy and the relevance
of the recommended models.

If workload completion remains below 30% across a meaningful sample,
I would prioritize simplifying the input experience and improving
workload estimation assistance.

Product decisions would be based on observed behavior, customer
feedback and measurable commercial outcomes.