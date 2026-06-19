# OpsSignal AI

OpsSignal AI is a mock operations intelligence console for my software engineering portfolio. I built it to show how software, automation, support workflows, and data analysis can come together in an enterprise-style tool.

![OpsSignal AI overview](assets/opssignal-overview.png)

## Why I Built It

I wanted this project to feel different from my other recent dashboards. Instead of a large card layout, OpsSignal AI uses a compact operations-console style with event queues, risk scoring, issue patterns, system health, and AI-style triage summaries.

The AI behavior is mocked on purpose, so the project can run on GitHub Pages without a paid API key. The mock engine scores events, summarizes operational impact, suggests likely causes, and recommends next actions based on the selected signal.

## Screenshots

### Operations Console

![OpsSignal AI overview](assets/opssignal-overview.png)

### Filtered Queue

![OpsSignal AI filtered queue](assets/opssignal-filtered.png)

## What It Does

- Shows operational signals across integrations, automation, security, data quality, and support
- Scores each signal by severity, impact, and symptoms
- Generates a mock AI triage summary for the selected event
- Suggests likely root causes and recommended actions
- Shows incident timeline details
- Groups issue patterns by domain
- Displays suggested playbooks and domain health
- Includes a simulated signal button for demo interaction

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

## LinkedIn Project Description

OpsSignal AI is a mock operations intelligence console that demonstrates incident triage, root-cause analysis, risk scoring, and automation recommendations in an enterprise-style interface. Built with HTML, CSS, and JavaScript, the project uses a local mock AI/rules engine to summarize operational events, suggest likely causes, recommend next actions, and generate support playbooks without requiring a paid API key.

## Skills Highlighted

JavaScript, front-end development, mock AI logic, operations support, root-cause analysis, automation workflows, dashboard design, technical communication, incident triage, and GitHub Pages deployment.
