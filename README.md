# Leading Organizational Tool or Process Rollouts With High Adoption (Triển khai chuyển đổi công cụ hoặc quy trình đạt tỷ lệ áp dụng cao)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-change-management-rollout` | **License:** MIT

- **EN:** Plans and executes organizational change rollouts using ADKAR readiness, stakeholder impact mapping, pilot cohorts, training enablement, and adoption telemetry.
- **VI:** **Triển khai chuyển đổi công cụ hoặc quy trình đạt tỷ lệ áp dụng cao** - Lập kế hoạch và thực thi thay đổi tổ chức dựa trên mô hình ADKAR, bản đồ tác động bên liên quan, nhóm thí điểm, đào tạo và đo lường mức độ tiếp nhận.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Leading Organizational Tool or Process Rollouts With High Adoption** (**Triển khai chuyển đổi công cụ hoặc quy trình đạt tỷ lệ áp dụng cao**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Rolling out a new company-wide software tool, CRM/ERP workflow, or cross-team operating process.
- Replacing a deeply entrenched legacy habit where passive resistance or shadow spreadsheets are likely.
- Recovering a stalled rollout where leadership announced a change by email and adoption flatlined.

**Sample Prompts (EN / VI):**
- *"Use `prj-change-management-rollout` to execute Leading Organizational Tool or Process Rollouts With High Adoption for my current project."*
- *"Áp dụng skill `prj-change-management-rollout` (Triển khai chuyển đổi công cụ hoặc quy trình đạt tỷ lệ áp dụng cao) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Leading Organizational Tool or Process Rollouts With High Adoption."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- People do not resist change; they resist loss of clarity, status, or efficiency - answer 'What's in it for me?' for every persona.
- Always pilot with a representative early-adopter cohort to surface friction before full-scale cutover.
- Measure behavioral adoption (active usage, process compliance), not just training attendance or email open rates.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Change Scope & Rationale** | What is changing, why now, and the measurable business benefit. |
| **Impacted Personas** | Teams and roles whose daily workflows will change (and how severely). |
| **Target Cutover Date** | Pilot window, general rollout date, and legacy system deprecation date. |
| **Executive Sponsor & Champions** | Visible leadership sponsor and peer champions inside each team. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Change Scope & Rationale": "<What is changing, why now, and the measurable bu>",
  "Impacted Personas": "<Teams and roles whose daily workflows will chang>",
  "Target Cutover Date": "<Pilot window, general rollout date, and legacy s>",
  "Executive Sponsor & Champions": "<Visible leadership sponsor and peer champions in>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Conduct Stakeholder Impact and ADKAR Assessment
  - Map each impacted group by Impact Level (High/Medium/Low) and Resistance Risk.
  - Identify gaps across ADKAR stages (Awareness, Desire, Knowledge, Ability, Reinforcement).

### Step 2: Recruit Champions and Run a Controlled Pilot
  - Select 1-2 respected peer champions per department to co-design workflows and test edge cases.
  - Run a 2-week pilot with 10-20% of users, logging bugs, UX friction, and FAQ gaps daily.

### Step 3: Execute Multi-Channel Comms and Role-Based Enablement
  - Sequence communications: Sponsor 'Why' announcement -> Manager toolkit -> Role-specific how-to guides & 3-minute video walkthroughs.
  - Host live office hours during launch week instead of a single 60-minute lecture.

### Step 4: Enforce Cutover and Sunset Legacy Paths
  - Set a clear legacy read-only/deprecation date so teams cannot quietly revert to old spreadsheets.
  - Staff a dedicated launch-week support channel with <2 hour response times.

### Step 5: Track Adoption Telemetry and Reinforce
  - Monitor weekly active usage, error rates, and process compliance by team for 60 days post-launch.
  - Share early wins publicly and follow up with lagging teams to remove workflow blockers.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- ADKAR Gate Rule: never schedule Knowledge training before Awareness ('Why') and Desire ('WIIFM') are communicated.
- Pilot Exit Criterion: >= 80% pilot user satisfaction and zero unresolved P1 workflow blockers before company-wide rollout.
- Sunset Rule: legacy workflows must be archived or set read-only within 14-30 days of general availability.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Treating change management as a single launch-day email from IT or Ops.
- [!] Forgetting to equip middle managers with talking points and coaching guides before their teams hear the news.
- [!] Leaving the old tool or spreadsheet active indefinitely, guaranteeing split data and low adoption.

### Verification Checklist
- [ ] Stakeholder Impact & Resistance Matrix.
- [ ] Phased Rollout & Communications Plan (Pre-launch, Pilot, GA, Deprecation).
- [ ] Role-based Quick-Start Guides, FAQ, and Office Hours schedule.
- [ ] 30/60-day Adoption Dashboard and Reinforcement Plan.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-change-management-rollout.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-change-management-rollout` (Windows) or `~/.gemini/config/plugins/prj-change-management-rollout` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-change-management-rollout/` into `.agents/skills/prj-change-management-rollout` or `.claude/skills/prj-change-management-rollout`.

### Repository Layout / Cấu trúc tệp
```text
prj-change-management-rollout/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-change-management-rollout/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
