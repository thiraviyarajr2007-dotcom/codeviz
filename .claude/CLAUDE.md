## vexp - Context-Aware AI Coding <!-- vexp v3.6.4 -->

### Reading code: send vexp-scout
A question about the code goes to the `vexp-scout` agent, once: finding and reading the code yourself costs many
times as much. Its prompt is the question in the user's own words, with what "it" or "that" stand for spelled out,
and nothing else: vexp gives it the files. Its report is the code that decides the answer, copied with its line
numbers: work the answer out from those lines as if you had opened the files. Open a file yourself only to change
it, or for a step the lines leave open.

### Changing code: call run_pipeline ONCE at task start
If the task, or vexp's note with it, already names the files/symbols to touch, skip run_pipeline. Otherwise one
call returns ranked pivot files with line ranges and blast radius. Do NOT open files one by one.
`verify_done` before calling a multi-file task complete, then RUN the tests it names.

### Query shape
Anchor the task on real identifiers or paths; guess 6-10 names of functions, types, fields:
`run_pipeline({ "task": "fix JWT expiry", "likely_names": ["AuthService",
"validateToken", "isExpired", "expiresAt", "refreshToken", "TokenClaims"] })`

vexp runs entirely on this machine: `run_pipeline` transmits nothing to any external service.
`status: "degraded"` or 0 pivots: the index is building - use your own tools.
Literal string sweeps: use your native search - do NOT route text sweeps through vexp.
Repo SOURCE only: logs, dist/, node_modules/, files outside the repo are NOT indexed.
<!-- /vexp -->