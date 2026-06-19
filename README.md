# OpsSignal AI

OpsSignal AI is a mock operations intelligence console for my software engineering portfolio. I built it to show how software, automation, support workflows, and data analysis can come together in an enterprise-style tool.

![OpsSignal AI overview](assets/opssignal-overview.png)

## Why I Built It

I wanted this project to feel different from my other recent dashboards. Instead of a large card layout, OpsSignal AI uses a compact operations-console style with event queues, risk scoring, issue patterns, system health, and AI-style triage summaries.

The AI behavior is mocked on purpose, so the project can run on GitHub Pages without a paid API key. The mock engine scores events, summarizes operational impact, suggests likely causes, recommends next actions, generates incident briefs, and previews a mock API response based on the selected signal.

## Screenshots

### Operations Console

![OpsSignal AI overview](assets/opssignal-overview.png)

### Filtered Queue

![OpsSignal AI filtered queue](assets/opssignal-filtered.png)

## What It Does

- Shows operational signals across integrations, automation, security, data quality, and support
- Scores each signal by severity, impact, and symptoms
- Generates a mock AI triage summary for the selected event
- Includes a Generate AI Brief button for a support-ready incident summary
- Lets users copy the generated incident brief
- Suggests likely root causes and recommended actions
- Shows incident timeline details
- Previews a mock API response for the selected signal
- Groups issue patterns by domain
- Displays suggested playbooks and domain health
- Includes a simulated signal button for demo interaction
- Saves demo selection, filters, and simulated signals in local storage

## Tech Stack

- HTML
- CSS
- JavaScript
- Mock AI/rules engine
- Node-based tests
- GitHub Pages-ready static structure

## Links

- GitHub: https://github.com/briannab1997/BB-OpsSignal
- Live Demo: https://briannab1997.github.io/BB-OpsSignal/

## Run Locally

```bash
npm start
```

Then open:

```text
http://localhost:8000
```

## Run Tests

```bash
npm test
```

## Skills Highlighted

JavaScript, front-end development, mock AI logic, operations support, root-cause analysis, automation workflows, dashboard design, technical communication, incident triage, and GitHub Pages deployment.
