const STORAGE_KEY = "opssignal-demo-state";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.events?.length) {
      return saved;
    }
  } catch (error) {
    return null;
  }
  return null;
}

const savedState = loadState();
let events = savedState?.events || [...OPS_SIGNAL_SEED.events];
let selectedId = savedState?.selectedId || events[0].id;

const metricGrid = document.getElementById("metric-grid");
const eventTable = document.getElementById("event-table");
const issueChart = document.getElementById("issue-chart");
const aiSummary = document.getElementById("ai-summary");
const apiResponse = document.getElementById("api-response");
const selectedTitle = document.getElementById("selected-title");
const riskPill = document.getElementById("risk-pill");
const rootCause = document.getElementById("root-cause");
const recommendation = document.getElementById("recommendation");
const timeline = document.getElementById("timeline");
const playbookList = document.getElementById("playbook-list");
const domainList = document.getElementById("domain-list");
const toast = document.getElementById("toast");
const severityFilter = document.getElementById("severity-filter");
severityFilter.value = savedState?.severity || "All";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      events,
      selectedId,
      severity: severityFilter.value
    }));
  } catch (error) {
    return;
  }
}

function selectedEvent() {
  return events.find(event => event.id === selectedId) || events[0];
}

function renderMetrics() {
  metricGrid.innerHTML = OpsEngine.metrics(events).map(([label, value, trend]) => `
    <article class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <em>${trend}</em>
    </article>
  `).join("");
}

function renderEvents() {
  const severity = severityFilter.value;
  const visibleEvents = events.filter(event => severity === "All" || event.severity === severity);
  if (!visibleEvents.some(event => event.id === selectedId) && visibleEvents.length > 0) {
    selectedId = visibleEvents[0].id;
  }

  eventTable.innerHTML = `
    <div class="table-head">
      <span>ID</span>
      <span>Signal</span>
      <span>Severity</span>
      <span>Risk</span>
    </div>
    ${visibleEvents.map(event => `
      <article class="event-row ${event.id === selectedId ? "active" : ""}">
        <button data-id="${event.id}">${event.id}</button>
        <div>
          <strong>${event.title}</strong>
          <span class="muted">${event.domain} · ${event.age} · ${event.owner}</span>
        </div>
        <span class="pill ${event.severity.toLowerCase()}">${event.severity}</span>
        <span>${OpsEngine.scoreEvent(event)}%</span>
      </article>
    `).join("")}
  `;

  eventTable.querySelectorAll("button[data-id]").forEach(button => {
    button.addEventListener("click", () => {
      selectedId = button.dataset.id;
      render();
      saveState();
    });
  });
}

function renderIssueMix() {
  const mix = OpsEngine.issueMix(events);
  const max = Math.max(...Object.values(mix));
  issueChart.innerHTML = Object.entries(mix).map(([domain, count]) => `
    <div class="bar-row">
      <span>${domain}</span>
      <div class="bar-track"><span style="width:${Math.round((count / max) * 100)}%"></span></div>
      <strong>${count}</strong>
    </div>
  `).join("");
}

function renderAI() {
  const event = selectedEvent();
  const triage = OpsEngine.summarize(event);
  selectedTitle.textContent = event.title;
  riskPill.textContent = `${triage.risk} · ${triage.score}%`;
  riskPill.className = `risk-pill ${triage.risk.toLowerCase()}`;
  aiSummary.textContent = triage.summary;
  rootCause.textContent = triage.likelyCause;
  recommendation.textContent = triage.recommendation;
  apiResponse.textContent = JSON.stringify(OpsEngine.mockApiResponse(event), null, 2);
  timeline.innerHTML = triage.timeline.map(([time, detail]) => `
    <div class="timeline-item">
      <strong>${time}</strong>
      <span>${detail}</span>
    </div>
  `).join("");
  playbookList.innerHTML = OpsEngine.playbooks(event).map(item => `
    <article class="playbook-card">
      <strong>${item.title}</strong>
      <p>${item.detail}</p>
    </article>
  `).join("");
}

function renderDomains() {
  domainList.innerHTML = OPS_SIGNAL_SEED.domains.map(domain => `
    <article class="domain-card">
      <strong>${domain.name}</strong>
      <p>${domain.trend} · ${domain.health}% health</p>
      <div class="health-meter"><span style="width:${domain.health}%"></span></div>
    </article>
  `).join("");
}

function simulateSignal() {
  const newEvent = {
    id: `OPS-${1043 + events.length}`,
    title: "New operational pattern detected",
    domain: "Service Support",
    severity: "Medium",
    impact: 52,
    age: "now",
    owner: "Support Operations",
    signal: "Three related tickets arrived with similar wording and workflow timing.",
    symptoms: ["ticket pattern", "workflow confusion", "repeat contact"],
    timeline: [
      ["Now", "Mock signal generated from repeated ticket tags."],
      ["Now", "Pattern marked as support automation candidate."],
      ["Next", "Prepare plain-language workaround and KB note."]
    ]
  };
  events = [newEvent, ...events];
  selectedId = newEvent.id;
  render();
  saveState();
  showToast("Mock signal added to the queue");
}

async function copyBrief() {
  const brief = OpsEngine.incidentBrief(selectedEvent());
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(brief);
    showToast("Incident brief copied");
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = brief;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
  showToast("Incident brief copied");
}

function generateBrief() {
  aiSummary.textContent = OpsEngine.incidentBrief(selectedEvent());
  showToast("Mock AI brief generated");
}

function render() {
  renderMetrics();
  renderEvents();
  renderIssueMix();
  renderAI();
  renderDomains();
}

severityFilter.addEventListener("change", () => {
  render();
  saveState();
});
document.getElementById("simulate-btn").addEventListener("click", simulateSignal);
document.getElementById("generate-brief").addEventListener("click", generateBrief);
document.getElementById("copy-brief").addEventListener("click", copyBrief);

render();
saveState();
