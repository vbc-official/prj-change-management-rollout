#!/usr/bin/env python3
"""Python runner and input validator for prj-change-management-rollout."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
