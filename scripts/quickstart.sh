#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="440"
SKILL_SLUG="prj-change-management-rollout"
REPO_URL="https://github.com/vbc-official/prj-change-management-rollout.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Change Scope & Rationale" "What is changing, why now, and the measurable business benefit."
  printf '  - %s: %s\n' "Impacted Personas" "Teams and roles whose daily workflows will change (and how severely)."
  printf '  - %s: %s\n' "Target Cutover Date" "Pilot window, general rollout date, and legacy system deprecation date."
  printf '  - %s: %s\n' "Executive Sponsor & Champions" "Visible leadership sponsor and peer champions inside each team."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Stakeholder Impact & Resistance Matrix."
  printf '%s\n' "2. [ ] Phased Rollout & Communications Plan (Pre-launch, Pilot, GA, Deprecation)."
  printf '%s\n' "3. [ ] Role-based Quick-Start Guides, FAQ, and Office Hours schedule."
  printf '%s\n' "4. [ ] 30/60-day Adoption Dashboard and Reinforcement Plan."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
