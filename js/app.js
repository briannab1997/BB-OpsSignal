let events = [...OPS_SIGNAL_SEED.events];
let selectedId = events[0].id;

const metricGrid = document.getElementById("metric-grid");
const eventTable = document.getElementById("event-table");
const issueChart = document.getElementById("issue-chart");
const aiSummary = document.getElementById("ai-summary");
const selectedTitle = document.getElementById("selected-title");
const riskPill = document.getElementById("risk-pill");
const rootCause = document.getElementById("root-cause");
const recommendation = document.getElementById("recommendation");
const timeline = document.getElementById("timeline");
const playbookList = document.getElementById("playbook-list");
const domainList = document.getElementById("domain-list");
const toast = document.getElementById("toast");
const severityFilter = document.getElementById("severity-filter");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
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
  showToast("Mock signal added to the queue");
}

function render() {
  renderMetrics();
  renderEvents();
  renderIssueMix();
  renderAI();
  renderDomains();
}

severityFilter.addEventListener("change", render);
document.getElementById("simulate-btn").addEventListener("click", simulateSignal);

render();
