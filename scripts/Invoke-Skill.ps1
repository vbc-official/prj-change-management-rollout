<#
.SYNOPSIS
PowerShell runner for standalone skill repository prj-change-management-rollout.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/prj-change-management-rollout'
)

$ErrorActionPreference = 'Stop'
$SkillId = '440'
$SkillSlug = 'prj-change-management-rollout'
$RepoUrl = 'https://github.com/vbc-official/prj-change-management-rollout.git'

$RequiredInputs = @(
    @{ Field = 'Change Scope & Rationale'; Detail = 'What is changing, why now, and the measurable business benefit.' },
    @{ Field = 'Impacted Personas'; Detail = 'Teams and roles whose daily workflows will change (and how severely).' },
    @{ Field = 'Target Cutover Date'; Detail = 'Pilot window, general rollout date, and legacy system deprecation date.' },
    @{ Field = 'Executive Sponsor & Champions'; Detail = 'Visible leadership sponsor and peer champions inside each team.' }
)
$Checklist = @(
    'Stakeholder Impact & Resistance Matrix.',
    'Phased Rollout & Communications Plan (Pre-launch, Pilot, GA, Deprecation).',
    'Role-based Quick-Start Guides, FAQ, and Office Hours schedule.',
    '30/60-day Adoption Dashboard and Reinforcement Plan.'
)

$WorkflowSteps = @(
    @{ Step = 'Conduct Stakeholder Impact and ADKAR Assessment'; Actions = @('Map each impacted group by Impact Level (High/Medium/Low) and Resistance Risk.', 'Identify gaps across ADKAR stages (Awareness, Desire, Knowledge, Ability, Reinforcement).') },
    @{ Step = 'Recruit Champions and Run a Controlled Pilot'; Actions = @('Select 1-2 respected peer champions per department to co-design workflows and test edge cases.', 'Run a 2-week pilot with 10-20% of users, logging bugs, UX friction, and FAQ gaps daily.') },
    @{ Step = 'Execute Multi-Channel Comms and Role-Based Enablement'; Actions = @('Sequence communications: Sponsor ''Why'' announcement -> Manager toolkit -> Role-specific how-to guides & 3-minute video walkthroughs.', 'Host live office hours during launch week instead of a single 60-minute lecture.') },
    @{ Step = 'Enforce Cutover and Sunset Legacy Paths'; Actions = @('Set a clear legacy read-only/deprecation date so teams cannot quietly revert to old spreadsheets.', 'Staff a dedicated launch-week support channel with <2 hour response times.') },
    @{ Step = 'Track Adoption Telemetry and Reinforce'; Actions = @('Monitor weekly active usage, error rates, and process compliance by team for 60 days post-launch.', 'Share early wins publicly and follow up with lagging teams to remove workflow blockers.') }
)
$Rules = @(
    'ADKAR Gate Rule: never schedule Knowledge training before Awareness (''Why'') and Desire (''WIIFM'') are communicated.',
    'Pilot Exit Criterion: >= 80% pilot user satisfaction and zero unresolved P1 workflow blockers before company-wide rollout.',
    'Sunset Rule: legacy workflows must be archived or set read-only within 14-30 days of general availability.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Leading Organizational Tool or Process Rollouts With High Adoption'
            Category = 'Operations, Projects & Leadership'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
