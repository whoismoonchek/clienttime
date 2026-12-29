param(
  [switch]$Silent
)

$ErrorActionPreference = 'Stop'
$scriptDir = $PSScriptRoot
$rootDir = Split-Path -Parent $scriptDir
$exePath = Join-Path $rootDir 'dist\win-unpacked\ClientTime.exe'
$iconPath = Join-Path $rootDir 'assets\icon.ico'

if (-not (Test-Path $exePath)) {
  throw "ClientTime.exe not found at $exePath. Run 'npm run pack' first."
}

$shell = New-Object -ComObject WScript.Shell

# 1. Desktop shortcut
$desktopDir = [Environment]::GetFolderPath('Desktop')
$desktopShortcutPath = Join-Path $desktopDir 'ClientTime.lnk'
$desktopShortcut = $shell.CreateShortcut($desktopShortcutPath)
$desktopShortcut.TargetPath = $exePath
$desktopShortcut.WorkingDirectory = Split-Path -Parent $exePath
$desktopShortcut.IconLocation = "$iconPath,0"
$desktopShortcut.Description = 'ClientTime: what time it is for your clients'
$desktopShortcut.Save()

# 2. Start Menu shortcut
$startMenuDir = Join-Path ([Environment]::GetFolderPath('StartMenu')) 'Programs'
$startShortcutPath = Join-Path $startMenuDir 'ClientTime.lnk'
$startShortcut = $shell.CreateShortcut($startShortcutPath)
$startShortcut.TargetPath = $exePath
$startShortcut.WorkingDirectory = Split-Path -Parent $exePath
$startShortcut.IconLocation = "$iconPath,0"
$startShortcut.Description = 'ClientTime: what time it is for your clients'
$startShortcut.Save()

# Refresh Windows Shell icon cache so Desktop & Start Menu show the updated icon immediately
try {
  Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class ShellIconRefresh {
  [DllImport("shell32.dll")]
  public static extern void SHChangeNotify(int wEventId, int uFlags, IntPtr dwItem1, IntPtr dwItem2);
}
"@
  [ShellIconRefresh]::SHChangeNotify(0x08000000, 0x0000, [IntPtr]::Zero, [IntPtr]::Zero)
} catch {}

Write-Output "Created shortcuts:"
Write-Output "  Desktop:    $desktopShortcutPath"
Write-Output "  Start Menu: $startShortcutPath"

if (-not $Silent) {
  Add-Type -AssemblyName PresentationFramework
  [System.Windows.MessageBox]::Show(
    "ClientTime is ready. You will find its shortcuts on the Desktop and in the Start menu.",
    "ClientTime",
    "OK",
    "Information"
  ) | Out-Null
}
