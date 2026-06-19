const assert = require("node:assert");
global.OPS_SIGNAL_SEED = require("../js/data.js");
const OpsEngine = require("../js/opsEngine.js");

const [event] = OPS_SIGNAL_SEED.events;

assert.equal(typeof OpsEngine.scoreEvent(event), "number");
assert.ok(OpsEngine.scoreEvent(event) <= 100);

const summary = OpsEngine.summarize(event);
assert.equal(summary.id, event.id);
assert.ok(summary.summary.includes(event.title));
assert.ok(summary.recommendation.length > 20);
assert.ok(summary.timeline.length >= 3);

const brief = OpsEngine.incidentBrief(event);
assert.ok(brief.includes(event.id));
assert.ok(brief.includes("Recommended action"));

const apiResponse = OpsEngine.mockApiResponse(event);
assert.equal(apiResponse.status, 200);
assert.equal(apiResponse.body.id, event.id);
assert.ok(apiResponse.endpoint.includes(event.id));

const metrics = OpsEngine.metrics(OPS_SIGNAL_SEED.events);
assert.equal(metrics.length, 6);
assert.equal(metrics[0][1], OPS_SIGNAL_SEED.events.length);

const mix = OpsEngine.issueMix(OPS_SIGNAL_SEED.events);
assert.ok(mix.Integrations >= 1);

const playbooks = OpsEngine.playbooks(event);
assert.equal(playbooks.length, 3);

console.log("All OpsSignal AI tests passed.");
