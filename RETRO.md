# Tokenledger — Development Retrospective

## 1. What was the hardest bug you encountered, and how did you find it?

One of the most challenging problems I encountered during the
development of Tokenledger was a failure in the AI-powered workload
extraction feature.

The application initially processed natural language descriptions
successfully, but subsequent requests started returning HTTP 502
errors. The frontend displayed a generic message indicating that
Gemini could not process the description.

The difficulty was that several components were involved in a single
request, including input validation, database usage verification,
Gemini communication and structured response validation.

I inspected the terminal output and identified repeated failures on
the intake endpoint. I then improved the server-side error handling
to distinguish external API errors from exceptions occurring during
request processing.

During this process, I also encountered a syntax error caused by
incorrectly inserting a new error-handling block. I corrected the
duplicated response handling and verified the updated route.

The improved diagnostics reported a TimeoutError. I increased the
Gemini request timeout from 12 seconds to 30 seconds and the frontend
timeout from 18 seconds to 40 seconds.

A subsequent request completed successfully with an HTTP 200 response
in approximately 4.9 seconds.

Although that successful request did not conclusively establish the
original cause of the latency, the investigation improved the
application's diagnostics and tolerance for slower external responses.

This experience helped me understand the importance of isolating
failures, maintaining useful server-side logs and providing users
with a functional fallback.

## 2. Describe a decision you reversed during development.

One implementation decision I revised during development concerned
the execution of automated tests written for TypeScript modules.

The original testing configuration used the native Node.js testing
framework with direct imports of TypeScript source files. This
appeared to be a straightforward approach because it reduced the
number of dependencies required by the project.

However, when I attempted to execute the tests on my local
development environment using Node.js version 20.20.1, the test
runner failed with an unknown file extension error.

The problem demonstrated that a testing approach that worked in one
runtime environment could fail in another environment because of
differences in TypeScript execution support.

I reconsidered the original configuration and introduced TSX as a
development dependency.

I updated the test script in package.json to execute the existing
Node.js tests through TSX. This allowed the application to retain
its TypeScript implementation while supporting my local development
environment.

After making the change, I executed the test suite again and
confirmed that the previously failing tests could run successfully.

The revised approach introduced an additional development dependency,
but improved compatibility and reduced the need for manual
configuration.

This experience changed the way I evaluate technical decisions.
I learned that simplicity should also account for the environments
in which an application will actually be developed, tested and
reviewed.

## 3. How did your AI intake prompt evolve?

The purpose of the AI intake feature was to simplify workload
collection for users who may not understand token-based pricing or
technical configuration fields.

During development, I identified several challenges associated with
converting natural language descriptions into structured workloads.
Users may describe multiple tasks in one sentence, omit model names,
provide approximate request volumes or use ambiguous expressions.

The intake prompt was designed to extract structured fields including
the model name, task type, quality requirements, monthly requests,
input tokens, output tokens, repeated prefix percentage and batch
eligibility.

The current implementation also requires inferred values to be
identified so that users can review assumptions before financial
calculations take place.

### Actual Prompt Experiment

Original user input:

[Insert an actual input that failed during your testing.]

Original response or observed problem:

[Describe the genuine incorrect extraction.]

Prompt modification:

[Describe the exact instruction you added or changed.]

Result after retesting:

[Record the actual corrected output.]

The experience demonstrated why structured output requirements must
be combined with independent application-level validation.

Even when an AI system returns syntactically valid JSON, the extracted
values may contain unsupported models, incomplete workloads or
incorrect numerical assumptions.

For this reason, the application validates extracted fields and
requires user confirmation before passing them to the optimization
engine.

## 4. How did you use AI coding tools?

I used ChatGPT extensively throughout the development of Tokenledger
as an AI-assisted development and debugging tool.

It helped generate the initial project structure, frontend
components, pricing catalog, optimization algorithms, database
scripts, API routes, automated tests and documentation drafts.

I followed implementation instructions, configured external
services, executed the application locally and tested the behavior
of individual features.

AI assistance was particularly useful when diagnosing unfamiliar
errors involving Node.js, TypeScript execution, environment
variables, Supabase configuration and Gemini API communication.

However, I encountered situations where AI-generated instructions
required correction.

One example involved the original automated testing configuration.
The provided testing command attempted to import TypeScript files
directly using a Node.js environment that did not support this
behavior.

The resulting unknown file extension error prevented the tests
from executing.

I reported the error, installed TSX and updated the testing
configuration. I then verified that the tests executed successfully.

Another example involved PowerShell environment variable expansion
during project updates. The first archive extraction command failed
because of incorrect quoting, requiring a corrected command for
Windows Command Prompt.

These experiences demonstrated that AI-generated code and
instructions still require careful execution, verification and
understanding.

The production application uses AI for workload interpretation.
Financial calculations remain deterministic and independently
testable.

## 5. How would you rate yourself?

The following ratings represent my proposed assessment of the
development process. They should be evaluated against my actual
contribution and the final project results.

### Discipline — 7/10

I approached the project through separate development milestones,
tested features incrementally and maintained project documentation.
I recognize that distributing implementation and verification more
consistently throughout the assignment period is important.

### Code Quality — 7/10

The application separates workload processing, pricing information,
optimization calculations and report generation. Automated tests
help protect important behavior. Additional refactoring and stronger
type coverage would improve maintainability.

### Design Sense — 8/10

I focused on making financial information understandable through
clear input fields, readable expenditure figures and visible
optimization recommendations. Further usability testing would help
identify areas requiring improvement.

### Problem-Solving — 8/10

I worked through dependency compatibility problems, terminal errors,
database configuration issues and AI request failures by examining
error messages and testing proposed corrections.

### Product Thinking — 7/10

I considered the relationship between technical optimization,
customer trust and business lead generation. The application
provides immediate value before requesting contact information.
Additional conversations with real API customers and practical
quality evaluations would strengthen my understanding of customer
requirements.

Overall, the project helped me understand the relationship between
software engineering, artificial intelligence integration, product
development and business decision-making.