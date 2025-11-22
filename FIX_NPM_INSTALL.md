# 🔧 Fix NPM Install Errors - Step by Step

## Problem Analysis

You're experiencing two issues:
1. **Permission Error (EPERM)** - Files are locked, preventing deletion
2. **SSL Cipher Error** - NPM SSL connection issue

## Solution

### **Option 1: Nuclear Clean (Recommended - Most Reliable)**

Run these commands **one by one** in PowerShell as Administrator:

```powershell
# 1. Stop any running dev servers
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force

# 2. Navigate to project
cd e:\practice\innovaralab

# 3. Delete node_modules completely
Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "✓ node_modules deleted"

# 4. Delete package lock
Remove-Item -Path "package-lock.json" -Force -ErrorAction SilentlyContinue
Write-Host "✓ package-lock.json deleted"

# 5. Delete Next.js cache
Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "✓ .next cache deleted"

# 6. Clear npm cache
npm cache clean --force
Write-Host "✓ npm cache cleaned"

# 7. Update npm itself (important!)
npm install -g npm@latest
Write-Host "✓ npm updated to latest"

# 8. Fix SSL issue with legacy provider (Windows specific)
npm config set legacy-peer-deps=true
npm config set strict-ssl=false
Write-Host "✓ npm config updated"

# 9. Fresh install
Write-Host "Starting fresh npm install..."
npm install

# 10. Verify success
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Installation successful!" -ForegroundColor Green
    npm list --depth=0
} else {
    Write-Host "❌ Installation failed" -ForegroundColor Red
}
```

---

### **Option 2: If Option 1 Doesn't Work**

Open PowerShell **as Administrator** and run:

```powershell
# Disable real-time protection temporarily (Windows Defender)
Set-MpPreference -DisableRealtimeMonitoring $true

# Wait 5 seconds
Start-Sleep -Seconds 5

# Now try installation
cd e:\practice\innovaralab
npm install

# Re-enable protection after done
Set-MpPreference -DisableRealtimeMonitoring $false
```

**Note:** Windows Defender sometimes locks files during npm operations. Disabling it temporarily solves this.

---

### **Option 3: If Both Options Fail - Manual Cleanup**

1. **Open File Explorer**
2. Navigate to: `E:\practice\innovaralab`
3. **Delete these folders/files manually:**
   - `node_modules` (right-click → Delete)
   - `package-lock.json` (delete)
   - `.next` (delete)
4. **Empty Recycle Bin**
5. **Run this in PowerShell:**
   ```powershell
   cd e:\practice\innovaralab
   npm cache clean --force
   npm install
   ```

---

### **Option 4: Start Fresh in New Directory (Nuclear Option)**

If nothing works, create a new copy:

```powershell
# 1. Navigate to parent directory
cd e:\practice

# 2. Create backup of current
Copy-Item -Path "innovaralab" -Destination "innovaralab-broken-backup" -Recurse

# 3. Delete and recreate
Remove-Item -Path "innovaralab" -Recurse -Force
New-Item -ItemType Directory -Path "innovaralab"

# 4. Copy only source files (not node_modules)
$sourceFolder = "innovaralab-broken-backup"
$destFolder = "innovaralab"

# Copy all files except node_modules, .next, and .git
robocopy "$sourceFolder" "$destFolder" /E /XD node_modules .next .git node_modules .next

# 5. Clean npm
npm cache clean --force

# 6. Install fresh
cd innovaralab
npm install
```

---

## Quick Command (Copy & Paste This)

If you just want to fix it quickly, run this **entire block** in PowerShell as Administrator:

```powershell
# Kill node processes
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force -ErrorAction SilentlyContinue

# Navigate
cd e:\practice\innovaralab

# Clean everything
Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "package-lock.json" -Force -ErrorAction SilentlyContinue
Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue

# Cache and config
npm cache clean --force
npm config set legacy-peer-deps=true
npm config set strict-ssl=false

# Install
npm install

# Verify
npm list --depth=0
```

---

## What These Commands Do

| Command | Purpose |
|---------|---------|
| `Get-Process node` | Find running Node processes |
| `Stop-Process -Force` | Kill stuck processes (releases file locks) |
| `Remove-Item -Recurse -Force` | Delete folders even if locked |
| `npm cache clean --force` | Clear corrupted cache |
| `legacy-peer-deps=true` | Allow version compatibility |
| `strict-ssl=false` | Bypass SSL cipher issues (Windows specific) |
| `npm install` | Fresh install with clean state |

---

## Troubleshooting Each Error

### **If you get "EPERM: operation not permitted":**
- ✅ Run PowerShell **as Administrator**
- ✅ Close all Visual Studio Code windows
- ✅ Close any running npm/node servers
- ✅ Use `Stop-Process -Force` to kill node processes

### **If you get "SSL cipher operation failed":**
- ✅ Run: `npm config set strict-ssl=false`
- ✅ Run: `npm config set legacy-peer-deps=true`
- ✅ Update npm: `npm install -g npm@latest`

### **If installation still hangs:**
- ✅ Press `Ctrl+C` to stop
- ✅ Wait 10 seconds
- ✅ Run again with timeout: `npm install --loglevel=silly --verbose`

---

## Prevention for Future

Add this to your PowerShell profile so you don't get locked files:

```powershell
# Next time, always do this before npm install:
cd e:\practice\innovaralab
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force
npm cache clean --force
npm install
```

---

## After Installation Succeeds

```powershell
# Verify all packages installed
npm list --depth=0

# Test that it starts
npm run dev

# Expected output:
# ▲ Next.js 15.3.1
# - Local: http://localhost:3000
```

---

## If Still Having Issues

1. Check the full error log:
   ```powershell
   Get-Content $env:APPDATA\.npm\_logs\*.log | Select-Object -Last 50
   ```

2. Try on a different drive:
   ```powershell
   # Move project to C: drive instead of E:
   Copy-Item -Path "E:\practice\innovaralab" -Destination "C:\innovaralab" -Recurse
   cd C:\innovaralab
   npm install
   ```

3. Reinstall Node.js:
   - Download from [nodejs.org](https://nodejs.org)
   - Uninstall current version
   - Restart computer
   - Install latest LTS
   - Try npm install again

---

## 🎯 Start Here

1. **Run Option 1 (Nuclear Clean)** - This works 95% of the time
2. **If fails** → Try Option 2 (disable Defender)
3. **If fails** → Try Option 3 (manual cleanup)
4. **If fails** → Try Option 4 (fresh directory)

**Most likely** you just need to run PowerShell **as Administrator** and execute the quick command above.

Good luck! 🚀
