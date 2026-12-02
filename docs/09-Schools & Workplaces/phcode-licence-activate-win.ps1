#Requires -Version 5.1
#Requires -RunAsAdministrator
<#
.SYNOPSIS
Activate a Phoenix Code education/volume licence for all users on Windows.
.PARAMETER KeyFile
UTF-8 file containing the licence key. Otherwise use PHCODE_LICENCE_KEY.
.PARAMETER Remove
Remove the script-installed system-wide activation without contacting the server.
.EXAMPLE
powershell.exe -NoProfile -File .\phcode-licence-activate-win.ps1 -KeyFile C:\Deployment\licence.txt
#>
[CmdletBinding(DefaultParameterSetName = 'Activate')]
param(
    [Parameter(ParameterSetName = 'Activate')]
    [string] $KeyFile,
    [Parameter(Mandatory = $true, ParameterSetName = 'Remove')]
    [switch] $Remove
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$workDir = $null
$registered = $false

try {
    if ($env:OS -ne 'Windows_NT') {
        throw 'This script requires Windows.'
    }
    # Keep this literal in sync with src-node/constants.js, including the C: drive.
    $licenceDir = 'C:\Program Files\Phoenix Code Control'
    if ((Test-Path -LiteralPath $licenceDir) -and
        ((Get-Item -LiteralPath $licenceDir).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        throw 'The licence directory must not be a symbolic link or junction.'
    }
    $marker = Join-Path $licenceDir 'device-license'
    if ((Test-Path -LiteralPath $marker) -and
        ((Get-Item -LiteralPath $marker).Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        throw 'The licence marker must not be a symbolic link.'
    }
    if ((Test-Path -LiteralPath $marker) -and (Get-Item -LiteralPath $marker).PSIsContainer) {
        throw 'The licence marker is not a regular file.'
    }
    if ($Remove) {
        if (Test-Path -LiteralPath $marker) {
            Remove-Item -LiteralPath $marker -Force
        }
        Write-Output 'System-wide activation removed. Restart Phoenix Code to apply it.'
        Write-Output 'A license activated through the app may also need Help > Manage Licenses > Deactivate for that user.'
        exit 0
    }

    $licenceKey = $env:PHCODE_LICENCE_KEY
    if ($KeyFile) {
        $licenceKey = [IO.File]::ReadAllText((Resolve-Path -LiteralPath $KeyFile).Path, [Text.Encoding]::UTF8)
    }
    if ([string]::IsNullOrWhiteSpace($licenceKey)) {
        throw 'Use -KeyFile FILE or set PHCODE_LICENCE_KEY.'
    }
    $licenceKey = $licenceKey.Trim()

    # Explicit 64-bit registry view also works from a 32-bit management agent.
    $registry = [Microsoft.Win32.RegistryKey]::OpenBaseKey(
        [Microsoft.Win32.RegistryHive]::LocalMachine, [Microsoft.Win32.RegistryView]::Registry64)
    try {
        $cryptography = $registry.OpenSubKey('SOFTWARE\Microsoft\Cryptography')
        if ($null -eq $cryptography) {
            throw 'Cannot read the Windows MachineGuid.'
        }
        try {
            $deviceId = [string] $cryptography.GetValue('MachineGuid')
        } finally {
            $cryptography.Dispose()
        }
    } finally {
        $registry.Dispose()
    }
    $deviceId = $deviceId.Trim()
    if ($deviceId -notmatch '^[a-fA-F0-9-]+$') {
        throw 'The Windows MachineGuid is missing or invalid.'
    }

    # Match the app: UTF-8 SHA-256, preserving ID case, with no salt or newline.
    $sha256 = [Security.Cryptography.SHA256]::Create()
    try {
        $deviceHash = ([BitConverter]::ToString(
            $sha256.ComputeHash([Text.Encoding]::UTF8.GetBytes($deviceId)))).Replace('-', '').ToLowerInvariant()
    } finally {
        $sha256.Dispose()
    }

    New-Item -ItemType Directory -Path $licenceDir -Force | Out-Null
    $workDir = Join-Path $licenceDir ('.activate.' + [Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $workDir | Out-Null
    $stagedMarker = Join-Path $workDir 'device-license'
    # Windows PowerShell's Set-Content UTF8 adds a BOM, which the app's JSON parser rejects.
    [IO.File]::WriteAllText($stagedMarker, '{}', (New-Object Text.UTF8Encoding($false)))
    & "$env:SystemRoot\System32\icacls.exe" $stagedMarker '/inheritance:e' '/grant' '*S-1-1-0:RX' | Out-Null
    if ($LASTEXITCODE -ne 0) {
        throw 'Cannot grant all users read access to the licence marker.'
    }

    $body = @{
        licenseKey = $licenceKey
        deviceLicenseKey = $deviceHash
        platform = 'win'
        deviceLabel = 'Phoenix Code - win'
    } | ConvertTo-Json -Compress
    # TLS 1.2 for Windows PowerShell 5.1; preserve any stronger enabled protocols.
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor
        [Net.SecurityProtocolType]::Tls12
    try {
        $result = Invoke-RestMethod -Uri 'https://account.phcode.dev/registerDevice' -Method Post `
            -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($body)) `
            -TimeoutSec 60 -MaximumRedirection 0
    } catch {
        # Do not echo request data, credentials or arbitrary server response bodies.
        throw 'Registration could not be confirmed. Check connectivity, the key, expiry and device quota, then rerun.'
    } finally {
        $licenceKey = $null
        $body = $null
    }
    if ($null -eq $result -or $null -eq $result.PSObject.Properties['isSuccess'] -or
        $result.isSuccess -isnot [bool] -or $result.isSuccess -ne $true) {
        throw 'The server did not confirm activation. Check the key, expiry and available device quota.'
    }
    $registered = $true
    Move-Item -LiteralPath $stagedMarker -Destination $marker -Force
    Write-Output 'Licence activated for all users. Restart Phoenix Code to apply it.'
} catch {
    if ($registered) {
        [Console]::Error.WriteLine('The device was registered, but the local marker could not be installed. Rerun as Administrator.')
    } else {
        [Console]::Error.WriteLine($_.Exception.Message)
    }
    exit 1
} finally {
    if ($workDir -and (Test-Path -LiteralPath $workDir)) {
        Remove-Item -LiteralPath $workDir -Recurse -Force
    }
}
