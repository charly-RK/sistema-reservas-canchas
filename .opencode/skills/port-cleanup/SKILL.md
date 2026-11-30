---
name: port-cleanup
description: Stops dev servers and background processes after testing and resolves busy ports (EADDRINUSE)
---

# Port and process cleanup

## Rule
Any dev server, watcher, test runner or background job you start must be stopped as soon as validation is finished. Never leave a process holding a port.

## Find the process holding a port
Windows (PowerShell):
```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen | Select-Object OwningProcess
Get-Process -Id <PID>
```
Linux / macOS:
```bash
lsof -i :3000
```

## Stop it
Windows:
```powershell
Stop-Process -Id <PID> -Force
```
Linux / macOS:
```bash
kill <PID>        # use kill -9 only if it does not stop
```

## EADDRINUSE
1. Identify the PID with the commands above.
2. Confirm it is a process you started (or an obvious leftover of this project).
3. Terminate it, then start again.
4. If the process belongs to something else (unknown service), ask the owner before killing it.

## Before finishing a task
Check the ports used by the project (see `AGENTS.md`) and confirm nothing is still listening.
