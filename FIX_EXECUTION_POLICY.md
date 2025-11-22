# 🔐 Fix PowerShell Execution Policy Error

## Problem
PowerShell is blocking npm from running scripts due to execution policy restrictions.

## Quick Solution

### **Method 1: Enable Execution Policy (Recommended)**

Run **PowerShell as Administrator** and execute:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

When prompted, type `Y` and press Enter.

Then verify it worked:
```powershell
Get-ExecutionPolicy
# Should output: RemoteSigned
```

Now you can run npm commands normally:
```powershell
npm cache clean --force
npm config set legacy-peer-deps=true
npm config set strict-ssl=false
npm install
```

---

### **Method 2: Bypass Without Changing Policy (One-Time)**

If you don't want to change system policy, use cmd.exe instead:

```cmd
# Open regular Command Prompt (not PowerShell)
# Navigate to project:
cd e:\practice\innovaralab

# Run npm commands directly (no PowerShell script blocking):
npm cache clean --force
npm config set legacy-peer-deps=true
npm config set strict-ssl=false
npm install
```

Command Prompt doesn't have execution policy restrictions.

---

### **Method 3: Full Admin PowerShell Setup**

If you want complete control, do this:

```powershell
# 1. Open PowerShell as Administrator

# 2. Set policy to allow all scripts (most permissive)
Set-ExecutionPolicy -ExecutionPolicy Unrestricted -Scope CurrentUser -Force

# 3. Verify it worked
Get-ExecutionPolicy

# 4. Now run npm commands
npm cache clean --force
npm config set legacy-peer-deps=true
npm config set strict-ssl=false
npm install

# 5. (Optional) Revert to RemoteSigned after done
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
```

---

## 🎯 Recommended: Use Command Prompt Instead

Since you're having PowerShell issues, just use **Command Prompt** for npm:

```cmd
REM 1. Open Command Prompt (cmd.exe) - NOT PowerShell
REM 2. Navigate to project
cd e:\practice\innovaralab

REM 3. Kill stuck processes
taskkill /F /IM node.exe

REM 4. Clean everything
rmdir /s /q node_modules
del package-lock.json
rmdir /s /q .next

REM 5. Fix npm
npm cache clean --force
npm config set legacy-peer-deps=true
npm config set strict-ssl=false

REM 6. Install
npm install

REM 7. Verify
npm list --depth=0

REM 8. Start dev server
npm run dev
```

---

## Understanding Execution Policies

| Policy | Description | Usage |
|--------|-------------|-------|
| **Restricted** | No scripts allowed (DEFAULT) | ❌ Blocks npm |
| **RemoteSigned** | Local scripts OK, remote need signature | ✅ Recommended |
| **Unrestricted** | All scripts allowed | ⚠️ Less secure |
| **Bypass** | Skip policy for this session only | Temporary fix |

---

## Step-by-Step: Fix and Install (Safest Method)

### **Step 1: Fix Execution Policy**
1. Press `Windows Key`
2. Type `PowerShell`
3. Right-click "Windows PowerShell"
4. Click "Run as Administrator"
5. Copy & paste this:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
6. Type `Y` and press Enter

### **Step 2: Navigate to Project**
```powershell
cd e:\practice\innovaralab
```

### **Step 3: Kill Stuck Processes**
```powershell
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force -ErrorAction SilentlyContinue
```

### **Step 4: Clean Everything**
```powershell
Remove-Item -Path "node_modules" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "package-lock.json" -Force -ErrorAction SilentlyContinue
Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue
```

### **Step 5: Fix NPM Config**
```powershell
npm cache clean --force
npm config set legacy-peer-deps=true
npm config set strict-ssl=false
```

### **Step 6: Install**
```powershell
npm install
```

### **Step 7: Verify**
```powershell
npm list --depth=0
```

### **Step 8: Start Dev Server**
```powershell
npm run dev
```

---

## If You Still Get Errors After Fixing Policy

Try these in order:

```powershell
# 1. Clear npm cache more aggressively
npm cache clean --force --verbose

# 2. Set npm registry explicitly
npm config set registry https://registry.npmjs.org/

# 3. Disable SSL verification (temporary)
npm config set strict-ssl false

# 4. Install with verbose output to see what's happening
npm install --verbose

# 5. If still fails, try yarn instead
npm install -g yarn
yarn install
```

---

## Verify Execution Policy Changed

After running the fix command, verify it worked:

```powershell
Get-ExecutionPolicy
Get-ExecutionPolicy -List
```

Expected output:
```
Scope        ExecutionPolicy
-----        ---------------
MachinePolicy               Undefined
UserPolicy                  Undefined
Process                     Undefined
CurrentUser           RemoteSigned
LocalMachine          Restricted
```

---

## 🎯 Quickest Solution

Just use **Command Prompt** instead of PowerShell:

1. Press `Windows Key + R`
2. Type `cmd` and press Enter
3. Copy & paste this entire block:
   ```cmd
   cd e:\practice\innovaralab
   taskkill /F /IM node.exe 2>nul
   rmdir /s /q node_modules 2>nul
   del package-lock.json 2>nul
   rmdir /s /q .next 2>nul
   npm cache clean --force
   npm config set legacy-peer-deps=true
   npm config set strict-ssl=false
   npm install
   npm run dev
   ```

Done! ✅

---

## Prevention: Always Use This For Future

Create a batch file (`install.bat`) in your project:

```batch
@echo off
cd /d "%~dp0"
echo Killing node processes...
taskkill /F /IM node.exe 2>nul

echo Cleaning old files...
rmdir /s /q node_modules 2>nul
del package-lock.json 2>nul
rmdir /s /q .next 2>nul

echo Clearing npm cache...
npm cache clean --force

echo Setting npm config...
npm config set legacy-peer-deps=true
npm config set strict-ssl=false

echo Installing dependencies...
npm install

echo Starting dev server...
npm run dev
```

Save as `install.bat`, then just double-click it anytime you need fresh install!

---

## Summary

**Choose one:**

1. **Best (Fix Policy + PowerShell)**: Run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser` in admin PowerShell, then use PowerShell normally

2. **Easiest (Use Command Prompt)**: Forget PowerShell, use `cmd.exe` for npm commands

3. **Fastest (Batch File)**: Create `install.bat` file for one-click installation

Pick whichever you're most comfortable with! 🚀
