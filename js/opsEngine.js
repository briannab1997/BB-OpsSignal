const OpsEngine = (() => {
  const severityWeight = {
    Critical: 1.25,
    High: 1.1,
    Medium: 0.9
  };

  const causeMap = {
    Integrations: "External API latency or retry queue saturation.",
    Automation: "Scheduler delay, dependency timing, or batch job resource contention.",
    Security: "Token refresh, device policy, or identity configuration drift.",
    "Data Quality": "ETL warning, schema drift, or incomplete transformation output.",
    "Service Support": "Role mapping confusion, missing knowledge article, or access workflow gap."
  };

  const actionMap = {
    Integrations: "Check vendor sync status, inspect retry queue, and route the incident to integration support.",
    Automation: "Validate scheduler health, rerun the delayed job, and notify downstream report owners.",
    Security: "Review authentication logs, confirm device client version, and trigger a token refresh runbook.",
    "Data Quality": "Compare source and transformed records, validate schema changes, and rerun the affected ETL step.",
    "Service Support": "Update the knowledge article, audit affected roles, and prepare a support-facing summary."
  };

  function scoreEvent(event) {
    const base = event.impact * (severityWeight[event.severity] || 1);
    const symptomBoost = event.symptoms.length * 2;
    return Math.min(100, Math.round(base + symptomBoost));
  }

  function summarize(event) {
    const score = scoreEvent(event);
    return {
      id: event.id,
      score,
      risk: event.severity,
      summary: `${event.title} is currently rated ${event.severity.toLowerCase()} with an operational risk score of ${score}. The strongest signal is ${event.signal.toLowerCase()} Recommended next step: ${actionMap[event.domain]}`,
      likelyCause: causeMap[event.domain],
      recommendation: actionMap[event.domain],
      timeline: event.timeline
    };
  }

  function incidentBrief(event) {
    const triage = summarize(event);
    return [
      `Incident Brief: ${event.id}`,
      `Signal: ${event.title}`,
      `Risk: ${triage.risk} (${triage.score}%)`,
      `Owner: ${event.owner}`,
      `Likely cause: ${triage.likelyCause}`,
      `Recommended action: ${triage.recommendation}`,
      `Business summary: ${triage.summary}`
    ].join("\n");
  }

  function mockApiResponse(event) {
    const triage = summarize(event);
    return {
      endpoint: `/api/mock/signals/${event.id}/triage`,
      status: 200,
      body: {
        id: event.id,
        domain: event.domain,
        severity: event.severity,
        riskScore: triage.score,
        owner: event.owner,
        likelyCause: triage.likelyCause,
        recommendedAction: triage.recommendation,
        automationReady: event.domain === "Automation" || event.domain === "Service Support",
        generatedBy: "local mock AI rules engine"
      }
    };
  }

  function metrics(events) {
    const open = events.length;
    const critical = events.filter(event => event.severity === "Critical").length;
    const avgRisk = Math.round(events.reduce((sum, event) => sum + scoreEvent(event), 0) / open);
    const automationCandidates = events.filter(event => event.domain === "Automation" || event.domain === "Service Support").length;
    return [
      ["Open Signals", open, "+2 today"],
      ["Critical", critical, "watch now"],
      ["Avg Risk", `${avgRisk}%`, "-6% trend"],
      ["Automation Ideas", automationCandidates, "ready"],
      ["Domains", new Set(events.map(event => event.domain)).size, "covered"],
      ["MTTR Target", "42m", "mock SLA"]
    ];
  }

  function issueMix(events) {
    return events.reduce((mix, event) => {
      mix[event.domain] = (mix[event.domain] || 0) + 1;
      return mix;
    }, {});
  }

  function playbooks(event) {
    return [
      {
        title: "Root Cause Brief",
        detail: `Summarize ${event.id}, include impact, symptoms, owner, and likely cause.`
      },
      {
        title: "Stakeholder Update",
        detail: `Prepare a plain-language update for ${event.domain} teams and affected business users.`
      },
      {
        title: "Automation Candidate",
        detail: `Turn the repeated ${event.domain.toLowerCase()} pattern into a checklist or runbook trigger.`
      }
    ];
  }

  return {
    scoreEvent,
    summarize,
    incidentBrief,
    mockApiResponse,
    metrics,
    issueMix,
    playbooks
  };
})();

if (typeof globalThis !== "undefined") {
  globalThis.OpsEngine = OpsEngine;
}

if (typeof module !== "undefined") {
  module.exports = OpsEngine;
}
