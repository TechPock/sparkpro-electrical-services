# ============================================================================
#  PUSH-TO-TECHPOCK.ps1
#  Copies the SparkPro frontend into the assigned TechPock repo clone,
#  then creates the feature branch, commits and pushes it.
#
#  HOW TO RUN (PowerShell, from anywhere):
#     powershell -ExecutionPolicy Bypass -File .\PUSH-TO-TECHPOCK.ps1 `
#        -ClonePath "C:\Users\Ayesha Nadeem\Desktop\techpock-sparkpro"
#
#  If the clone does not exist yet, run the clone first:
#     git clone <TECHPOCK_REPO_URL> "C:\Users\Ayesha Nadeem\Desktop\techpock-sparkpro"
# ============================================================================

param(
  [Parameter(Mandatory = $true)]
  [string]$ClonePath,

  # Folder that contains this script (your SparkPro project)
  [string]$SourcePath = $PSScriptRoot,

  [string]$Branch = "feature/ayesha-sparkpro-frontend",
  [string]$CommitMessage = "feat: add SparkPro electrical services frontend (Phase 1)"
)

$ErrorActionPreference = "Stop"

function Write-Step($text) { Write-Host "`n=== $text ===" -ForegroundColor Cyan }
function Write-OkMsg($text) { Write-Host "  OK  $text" -ForegroundColor Green }
function Write-WarnMsg($text) { Write-Host "  !!  $text" -ForegroundColor Yellow }

# ---------------------------------------------------------------- 1. validate
Write-Step "Checking paths"

if (-not (Test-Path (Join-Path $SourcePath "package.json"))) {
  throw "SourcePath does not look like the SparkPro project (no package.json): $SourcePath"
}
if (-not (Test-Path (Join-Path $ClonePath ".git"))) {
  throw "ClonePath is not a git clone (no .git folder): $ClonePath`nClone the TechPock repo first."
}
Write-OkMsg "Source: $SourcePath"
Write-OkMsg "Clone : $ClonePath"

# ------------------------------------------------------- 2. make sure develop
Write-Step "Updating develop branch"
Push-Location $ClonePath
try {
  git fetch origin
  git checkout develop
  git pull origin develop
  Write-OkMsg "develop is up to date"
}
finally {
  Pop-Location
}

# ----------------------------------------------------------------- 3. copy in
Write-Step "Copying project files (node_modules, dist and .git excluded)"
$excludeDirs = @("node_modules", "dist", "dist-ssr", ".git", ".vite")
$args = @($SourcePath, $ClonePath, "/E", "/NFL", "/NDL", "/NJH", "/NJS", "/NP")
foreach ($dir in $excludeDirs) { $args += @("/XD", $dir) }
& robocopy @args | Out-Null

if ($LASTEXITCODE -ge 8) { throw "robocopy failed with code $LASTEXITCODE" }
Write-OkMsg "Files copied"

# ------------------------------------------------------------ 4. create branch
Write-Step "Creating branch $Branch"
Push-Location $ClonePath
try {
  $existing = git branch --list $Branch
  if ($existing) {
    git checkout $Branch
    Write-WarnMsg "Branch already existed - checked it out"
  }
  else {
    git checkout -b $Branch
    Write-OkMsg "Branch created"
  }

  # ------------------------------------------------------------- 5. stage all
  Write-Step "Staging changes"
  git add -A

  $staged = git diff --cached --name-only
  if (-not $staged) {
    Write-WarnMsg "Nothing to commit - the clone already matches these files"
    return
  }

  Write-Host "  Files staged: $((($staged | Measure-Object).Count))"
  $staged | Select-Object -First 15 | ForEach-Object { Write-Host "    $_" }
  if ($staged.Count -gt 15) { Write-Host "    ... and $($staged.Count - 15) more" }

  # Safety check: node_modules / dist must never be staged
  $bad = $staged | Where-Object { $_ -match "^(node_modules|dist)/" }
  if ($bad) {
    throw "node_modules or dist slipped in. Fix .gitignore before committing.`n$($bad -join "`n")"
  }
  Write-OkMsg "No node_modules or dist staged"

  # -------------------------------------------------------------- 6. commit
  Write-Step "Committing"
  git commit -m $CommitMessage
  Write-OkMsg "Committed"

  # ---------------------------------------------------------------- 7. push
  Write-Step "Pushing to origin/$Branch"
  git push -u origin $Branch
  Write-OkMsg "Pushed"

  Write-Host "`n--------------------------------------------------------------" -ForegroundColor Green
  Write-Host " NEXT: open the Pull Request on GitHub" -ForegroundColor Green
  Write-Host "--------------------------------------------------------------" -ForegroundColor Green
  git remote get-url origin
  Write-Host "`nBase branch    : develop"
  Write-Host "Compare branch : $Branch"
  Write-Host "Title          : SparkPro Electrical Services - Phase 1 frontend (TP-CP-2026-003)"
  Write-Host "Description    : copy from SUBMISSION.md section 4"
  Write-Host ""
}
finally {
  Pop-Location
}
