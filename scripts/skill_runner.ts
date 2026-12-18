import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
