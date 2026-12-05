param(
  [string]$CommitMessage = "deploy: publish Invoke Tech preview"
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$DistDir = Join-Path $RepoRoot "dist"
$StagingDir = Join-Path $env:TEMP "invoke-tech-preview-deploy"
$PreviewRemote = "https://github.com/akash9676/invoke-tech-preview.git"

Push-Location $RepoRoot
try {
  Write-Host "Building Invoke Tech production bundle..."
  pnpm run build
  if ($LASTEXITCODE -ne 0) {
    throw "Build failed with exit code $LASTEXITCODE"
  }

  if (-not (Test-Path $DistDir)) {
    throw "Expected build output directory not found: $DistDir"
  }

  if (Test-Path $StagingDir) {
    Remove-Item -Path $StagingDir -Recurse -Force
  }
  New-Item -ItemType Directory -Path $StagingDir | Out-Null

  Copy-Item -Path (Join-Path $DistDir "*") -Destination $StagingDir -Recurse -Force
  New-Item -ItemType File -Path (Join-Path $StagingDir ".nojekyll") -Force | Out-Null

  Push-Location $StagingDir
  try {
    git init -b main | Out-Null
    git add -A
    git commit -m $CommitMessage | Out-Null
    if ($LASTEXITCODE -ne 0) {
      throw "Git commit failed in preview staging directory"
    }
    git push --force $PreviewRemote main
    if ($LASTEXITCODE -ne 0) {
      throw "Git push to preview repository failed"
    }
  }
  finally {
    Pop-Location
  }

  Write-Host "Published compiled static preview to https://akash9676.github.io/invoke-tech-preview/"
}
finally {
  Pop-Location
}
