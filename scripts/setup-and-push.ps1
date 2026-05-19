# Jalankan di PowerShell (bukan dari Cursor jika git/npm tidak di PATH):
#   Set-ExecutionPolicy -Scope Process Bypass
#   cd "C:\Users\ryan saputra\Projects\ritual-card"
#   .\scripts\setup-and-push.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

Write-Host "=== Ritual Card — setup & push ===" -ForegroundColor Cyan

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Error "npm tidak ditemukan. Install Node.js: https://nodejs.org"
}
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "git tidak ditemukan. Install Git: https://git-scm.com/download/win"
}

npm install

if (-not (Test-Path .git)) { git init }
git add .
$status = git status --porcelain
if ($status) {
  git commit -m "Initial commit: Ritual Identity Card dApp for Ritual testnet"
}
git branch -M main

$remote = "https://github.com/fery30/ritual-card.git"
git remote remove origin 2>$null
git remote add origin $remote

Write-Host "Pushing ke $remote ..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -ne 0) {
  Write-Host "Push gagal. Coba: gh auth login" -ForegroundColor Red
  exit 1
}

Write-Host "Selesai! Repo: https://github.com/fery30/ritual-card" -ForegroundColor Green
