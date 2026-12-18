#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "440",
  "slug": "prj-change-management-rollout",
  "title": "Leading Organizational Tool or Process Rollouts With High Adoption",
  "description": "Plans and executes organizational change rollouts using ADKAR readiness, stakeholder impact mapping, pilot cohorts, training enablement, and adoption telemetry.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Change Scope & Rationale",
      "detail": "What is changing, why now, and the measurable business benefit."
    },
    {
      "field": "Impacted Personas",
      "detail": "Teams and roles whose daily workflows will change (and how severely)."
    },
    {
      "field": "Target Cutover Date",
      "detail": "Pilot window, general rollout date, and legacy system deprecation date."
    },
    {
      "field": "Executive Sponsor & Champions",
      "detail": "Visible leadership sponsor and peer champions inside each team."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Conduct Stakeholder Impact and ADKAR Assessment",
      "actions": [
        "Map each impacted group by Impact Level (High/Medium/Low) and Resistance Risk.",
        "Identify gaps across ADKAR stages (Awareness, Desire, Knowledge, Ability, Reinforcement)."
      ]
    },
    {
      "stepTitle": "Recruit Champions and Run a Controlled Pilot",
      "actions": [
        "Select 1-2 respected peer champions per department to co-design workflows and test edge cases.",
        "Run a 2-week pilot with 10-20% of users, logging bugs, UX friction, and FAQ gaps daily."
      ]
    },
    {
      "stepTitle": "Execute Multi-Channel Comms and Role-Based Enablement",
      "actions": [
        "Sequence communications: Sponsor 'Why' announcement -> Manager toolkit -> Role-specific how-to guides & 3-minute video walkthroughs.",
        "Host live office hours during launch week instead of a single 60-minute lecture."
      ]
    },
    {
      "stepTitle": "Enforce Cutover and Sunset Legacy Paths",
      "actions": [
        "Set a clear legacy read-only/deprecation date so teams cannot quietly revert to old spreadsheets.",
        "Staff a dedicated launch-week support channel with <2 hour response times."
      ]
    },
    {
      "stepTitle": "Track Adoption Telemetry and Reinforce",
      "actions": [
        "Monitor weekly active usage, error rates, and process compliance by team for 60 days post-launch.",
        "Share early wins publicly and follow up with lagging teams to remove workflow blockers."
      ]
    }
  ],
  "rules": [
    "ADKAR Gate Rule: never schedule Knowledge training before Awareness ('Why') and Desire ('WIIFM') are communicated.",
    "Pilot Exit Criterion: >= 80% pilot user satisfaction and zero unresolved P1 workflow blockers before company-wide rollout.",
    "Sunset Rule: legacy workflows must be archived or set read-only within 14-30 days of general availability."
  ],
  "pitfalls": [
    "Treating change management as a single launch-day email from IT or Ops.",
    "Forgetting to equip middle managers with talking points and coaching guides before their teams hear the news.",
    "Leaving the old tool or spreadsheet active indefinitely, guaranteeing split data and low adoption."
  ],
  "checklist": [
    "Stakeholder Impact & Resistance Matrix.",
    "Phased Rollout & Communications Plan (Pre-launch, Pilot, GA, Deprecation).",
    "Role-based Quick-Start Guides, FAQ, and Office Hours schedule.",
    "30/60-day Adoption Dashboard and Reinforcement Plan."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
