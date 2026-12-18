param(
  [Parameter(Mandatory = $true)][string]$Url,
  [Parameter(Mandatory = $true)][string]$OutPath,
  [int]$Width = 1440,
  [int]$Height = 900,
  [switch]$Mobile,
  [string]$ChromePath = ""
)

$ErrorActionPreference = "Stop"

if (-not $ChromePath) {
  $candidates = @(
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
  )
  foreach ($c in $candidates) {
    if (Test-Path $c) { $ChromePath = $c; break }
  }
}

if (-not $ChromePath -or -not (Test-Path $ChromePath)) {
  throw "Chrome or Edge executable not found. Pass -ChromePath explicitly."
}

$outDir = Split-Path -Parent $OutPath
if ($outDir -and -not (Test-Path $outDir)) {
  New-Item -ItemType Directory -Force -Path $outDir | Out-Null
}

$port = Get-Random -Minimum 9300 -Maximum 9900
$profile = Join-Path $env:TEMP ("fufu-cdp-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Force -Path $profile | Out-Null

$proc = Start-Process -FilePath $ChromePath -ArgumentList @(
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  "--no-default-browser-check",
  "--remote-debugging-port=$port",
  "--user-data-dir=$profile",
  "about:blank"
) -PassThru -NoNewWindow

function Invoke-Cdp {
  param($ws, [int]$id, [string]$method, $params)
  $payload = @{ id = $id; method = $method; params = $params } | ConvertTo-Json -Depth 10 -Compress
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
  $seg = New-Object System.ArraySegment[byte](, $bytes)
  $ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).Wait()

  $ms = New-Object System.IO.MemoryStream
  $buf = New-Object byte[] 65536
  while ($true) {
    while ($true) {
      $rseg = New-Object System.ArraySegment[byte](, $buf)
      $res = $ws.ReceiveAsync($rseg, [Threading.CancellationToken]::None).Result
      $ms.Write($buf, 0, $res.Count)
      if ($res.EndOfMessage) { break }
    }
    $txt = [System.Text.Encoding]::UTF8.GetString($ms.ToArray())
    $ms.SetLength(0)
    $msg = $txt | ConvertFrom-Json
    if ($msg.id -eq $id) { return $msg }
  }
}

try {
  $wsUrl = $null
  for ($i = 0; $i -lt 30; $i++) {
    try {
      $targets = Invoke-RestMethod -Uri "http://127.0.0.1:$port/json/list" -TimeoutSec 2
      $page = $targets | Where-Object { $_.type -eq "page" } | Select-Object -First 1
      if ($page.webSocketDebuggerUrl) { $wsUrl = $page.webSocketDebuggerUrl; break }
    } catch {}
    Start-Sleep -Milliseconds 200
  }
  if (-not $wsUrl) { throw "Failed to connect to headless browser CDP." }

  $ws = New-Object System.Net.WebSockets.ClientWebSocket
  $ws.ConnectAsync([Uri]$wsUrl, [Threading.CancellationToken]::None).Wait()

  Invoke-Cdp $ws 1 "Page.enable" @{} | Out-Null
  Invoke-Cdp $ws 2 "Runtime.enable" @{} | Out-Null
  Invoke-Cdp $ws 3 "Emulation.setDeviceMetricsOverride" @{
    width = $Width
    height = $Height
    deviceScaleFactor = 1
    mobile = [bool]$Mobile
  } | Out-Null

  Invoke-Cdp $ws 4 "Page.navigate" @{ url = $Url } | Out-Null
  Start-Sleep -Milliseconds 3500

  $metrics = Invoke-Cdp $ws 5 "Runtime.evaluate" @{
    expression = "JSON.stringify({ iw: window.innerWidth, cw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight })"
    returnByValue = $true
  }
  $mJson = $metrics.result.result.value | ConvertFrom-Json
  $fullH = [Math]::Max($Height, [Math]::Min(6000, [int]$mJson.sh))

  Invoke-Cdp $ws 6 "Emulation.setDeviceMetricsOverride" @{
    width = $Width
    height = $fullH
    deviceScaleFactor = 1
    mobile = [bool]$Mobile
  } | Out-Null
  Start-Sleep -Milliseconds 400

  $shot = Invoke-Cdp $ws 7 "Page.captureScreenshot" @{ format = "png"; fromSurface = $true }
  $imgBytes = [Convert]::FromBase64String($shot.result.data)
  [System.IO.File]::WriteAllBytes($OutPath, $imgBytes)

  $overflow = $mJson.sw -gt $mJson.cw
  Write-Output "$OutPath -> iw=$($mJson.iw) cw=$($mJson.cw) sw=$($mJson.sw) sh=$($mJson.sh) overflow=$overflow bytes=$($imgBytes.Length)"
  $ws.Dispose()
} finally {
  if ($proc -and -not $proc.HasExited) { Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue }
  Start-Sleep -Milliseconds 300
  Remove-Item -Recurse -Force $profile -ErrorAction SilentlyContinue
}
