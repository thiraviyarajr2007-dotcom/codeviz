# vexp-hook: what the vexp-*.cmd beside it run where the agent's JSON is its own.
# Fails open. Managed by vexp.
param([string]$Kind, [string]$Scope)
$ErrorActionPreference = 'Stop'
try {
  $agent = $env:VEXP_HOOK_AGENT
  $utf8 = New-Object System.Text.UTF8Encoding $false
  function Say($o) {
    $b = $utf8.GetBytes((ConvertTo-Json $o -Compress -Depth 6) + [char]10)
    $s = [Console]::OpenStandardOutput(); $s.Write($b, 0, $b.Length); $s.Flush()
  }
  function Ask([string]$arguments, [string]$text) {
    $p = New-Object System.Diagnostics.Process
    $p.StartInfo.FileName = $env:VEXP_BIN
    $p.StartInfo.Arguments = $arguments
    $p.StartInfo.UseShellExecute = $false
    $p.StartInfo.CreateNoWindow = $true
    $p.StartInfo.RedirectStandardInput = $true
    $p.StartInfo.RedirectStandardOutput = $true
    $p.StartInfo.StandardOutputEncoding = $utf8
    [void]$p.Start()
    $b = $utf8.GetBytes($text)
    $s = $p.StandardInput.BaseStream; $s.Write($b, 0, $b.Length); $s.Close()
    $out = $p.StandardOutput.ReadToEnd(); $p.WaitForExit()
    if ($out) { return ($out | ConvertFrom-Json) }
  }
  if ($agent -eq 'cursor' -and $Kind -eq 'hint') { Say @{ continue = $true } }
  $raw = (New-Object System.IO.StreamReader ([Console]::OpenStandardInput()), $utf8).ReadToEnd()
  $in = $raw | ConvertFrom-Json
  $session = [string](@($in.session_id, $in.conversation_id, $in.conversationId) | Where-Object { $_ } | Select-Object -First 1)
  $id = $session -replace '[^A-Za-z0-9_-]', ''
  if (-not $id) { exit 0 }
  if ($Scope -eq 'project') { $root = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\..')) }
  else {
    $root = $null; $d = [string]$in.cwd
    while ($d -and $d -ne $env:USERPROFILE) {
      if (Test-Path -LiteralPath (Join-Path $d '.vexp')) { $root = $d; break }
      $d = Split-Path -Parent $d
    }
  }
  if (-not $root -or -not (Test-Path -LiteralPath (Join-Path $root '.vexp'))) { exit 0 }
  $at = ' --workspace "' + $root.TrimEnd('\') + '"'
  $box = Join-Path $root '.vexp\search-hints'
  $file = Join-Path $box ('hint-' + $agent + '-' + $id)
  if ($Kind -eq 'hint') {
    $prompt = [string](@($in.prompt, $in.user_prompt, $in.lastUserInput) | Where-Object { $_ } | Select-Object -First 1)
    if ($agent -eq 'antigravity') {
      if ((Test-Path -LiteralPath $file) -and [System.IO.File]::ReadAllText($file) -ceq $prompt) { exit 0 }
    } elseif (Test-Path -LiteralPath $file) { Remove-Item -LiteralPath $file -Force }
    if (-not $prompt) { exit 0 }
    [void][System.IO.Directory]::CreateDirectory($box)
    if ($agent -eq 'antigravity') { [System.IO.File]::WriteAllText($file, $prompt, $utf8) }
    Get-ChildItem -LiteralPath $box -Filter 'hint-*' | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-1) } | Remove-Item -Force
    $q = ConvertTo-Json @{ hook_event_name = 'UserPromptSubmit'; session_id = $session; prompt = $prompt } -Compress
    $text = (Ask ('prompt-hint' + $at) $q).hookSpecificOutput.additionalContext
    if (-not $text) { exit 0 }
    if ($agent -eq 'antigravity') { Say @{ injectSteps = @(@{ systemMessage = @{ systemMessage = $text } }) } }
    else { [System.IO.File]::WriteAllText($file, $text, $utf8) }
  } elseif ($Kind -eq 'search') {
    $kept = $null
    if (Test-Path -LiteralPath $file) { $kept = [System.IO.File]::ReadAllText($file); Remove-Item -LiteralPath $file -Force }
    $found = $null
    try { $found = (Ask ('search-hint' + $at) $raw).hookSpecificOutput.additionalContext } catch {}
    $text = (@($kept, $found) | Where-Object { $_ }) -join ([string][char]10 + [char]10)
    if (-not $text) { exit 0 }
    if ($agent -eq 'cursor') { Say @{ additional_context = $text } }
    elseif ($agent -eq 'copilot') { Say @{ additionalContext = $text } }
    else { Say @{ hookSpecificOutput = @{ hookEventName = 'PostToolUse'; additionalContext = $text } } }
  } elseif ($Kind -eq 'again') {
    [void](Ask ('session-context --later' + $at) $raw)
  } else {
    if ($agent -eq 'cursor' -and $in.status -ne 'completed') { exit 0 }
    if ($agent -eq 'antigravity' -and ($in.terminationReason -ne 'NO_TOOL_CALL' -or -not $in.fullyIdle)) { exit 0 }
    $q = ConvertTo-Json @{ hook_event_name = 'Stop'; session_id = $session; cwd = $root; stop_hook_active = [bool]$in.continuationActive } -Compress
    $why = (Ask 'stop-gate --agent copilot' $q).reason
    if (-not $why) { exit 0 }
    if ($agent -eq 'cursor') { Say @{ followup_message = $why } } else { Say @{ decision = 'continue'; reason = $why } }
  }
} catch {}
exit 0
