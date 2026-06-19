const OPS_SIGNAL_SEED = {
  events: [
    {
      id: "OPS-1042",
      title: "Dispatch feed latency above threshold",
      domain: "Integrations",
      severity: "Critical",
      impact: 94,
      age: "12m",
      owner: "Integration Support",
      signal: "API response time jumped from 420ms to 4.8s after a scheduled vendor sync.",
      symptoms: ["late status updates", "queue retry spike", "customer ETA drift"],
      timeline: [
        ["09:18", "Latency alert created by synthetic monitor."],
        ["09:21", "Retry queue exceeded normal operating band."],
        ["09:26", "Mock AI correlated spike with vendor sync window."]
      ]
    },
    {
      id: "OPS-1039",
      title: "Route planning job missed completion window",
      domain: "Automation",
      severity: "High",
      impact: 81,
      age: "28m",
      owner: "Ops Automation",
      signal: "Nightly planning task completed 18 minutes late and blocked downstream reporting.",
      symptoms: ["scheduler delay", "warehouse report stale", "manual refresh needed"],
      timeline: [
        ["08:57", "Batch job exceeded target completion time."],
        ["09:05", "Downstream report showed stale operational data."],
        ["09:12", "Runbook suggested scheduler health check."]
      ]
    },
    {
      id: "OPS-1034",
      title: "Field device authentication failures rising",
      domain: "Security",
      severity: "High",
      impact: 76,
      age: "41m",
      owner: "Identity Operations",
      signal: "Authentication failures increased across a subset of mobile field devices.",
      symptoms: ["access denied", "token refresh failures", "support calls increasing"],
      timeline: [
        ["08:31", "Help desk pattern flagged repeated lockouts."],
        ["08:42", "Failures isolated to mobile client version 6.4."],
        ["08:54", "Mock AI recommended token refresh validation."]
      ]
    },
    {
      id: "OPS-1028",
      title: "Warehouse dashboard missing inventory deltas",
      domain: "Data Quality",
      severity: "Medium",
      impact: 58,
      age: "1h 4m",
      owner: "Data Products",
      signal: "Dashboard loaded successfully but current-period delta cards did not populate.",
      symptoms: ["blank widget", "ETL warning", "manual export mismatch"],
      timeline: [
        ["08:03", "User reported missing delta cards."],
        ["08:09", "ETL warning found in mock job log."],
        ["08:17", "Data quality rule suggested schema drift check."]
      ]
    },
    {
      id: "OPS-1021",
      title: "Service desk tags show repeated billing access issue",
      domain: "Service Support",
      severity: "Medium",
      impact: 49,
      age: "1h 39m",
      owner: "Product Support",
      signal: "Ticket tags show repeated access confusion after a permissions update.",
      symptoms: ["duplicate tickets", "role mismatch", "knowledge article gap"],
      timeline: [
        ["07:34", "Ticket volume rose above support baseline."],
        ["07:48", "Common tag detected across three user groups."],
        ["08:02", "Mock AI suggested KB update and access audit."]
      ]
    }
  ],
  domains: [
    { name: "Integrations", health: 64, trend: "degraded" },
    { name: "Automation", health: 78, trend: "watch" },
    { name: "Security", health: 82, trend: "watch" },
    { name: "Data Quality", health: 88, trend: "stable" },
    { name: "Service Support", health: 91, trend: "stable" }
  ]
};

if (typeof globalThis !== "undefined") {
  globalThis.OPS_SIGNAL_SEED = OPS_SIGNAL_SEED;
}

if (typeof module !== "undefined") {
  module.exports = OPS_SIGNAL_SEED;
}
