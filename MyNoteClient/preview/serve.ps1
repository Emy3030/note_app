$ErrorActionPreference = 'Stop'
$previewRoot = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:4173/')
$listener.Start()
Write-Output 'My Notes preview running at http://localhost:4173'
try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $name = switch ($context.Request.Url.AbsolutePath) { '/' { 'index.html' } '/index.html' { 'index.html' } '/app.js' { 'app.js' } default { $null } }
    if ($name) {
      $bytes = [System.IO.File]::ReadAllBytes((Join-Path $previewRoot $name))
      $context.Response.ContentType = if ($name.EndsWith('.js')) { 'text/javascript; charset=utf-8' } else { 'text/html; charset=utf-8' }
      $context.Response.ContentLength64 = $bytes.Length
      $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else { $context.Response.StatusCode = 404 }
    $context.Response.Close()
  }
} finally { $listener.Stop(); $listener.Close() }
