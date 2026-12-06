# RDP / ms-wbt-server (3389)

Remote Desktop Protocol — Microsoft's protocol for remotely controlling a Windows host.

## Connect
```bash
xfreerdp /v:<ip>
xfreerdp /v:<ip>:3389 /u:Administrator /d:WORKGROUP /p:""   # try blank password
```

Flags:
- `/v:<ip>` — server to connect to
- `/u:` `/d:` `/p:` — user / domain / password
- `/f` — full screen
- `/admin` — admin session

## In-session shortcuts
- `Ctrl+Alt+End` — sends Ctrl+Alt+Del
- `Ctrl+Alt+Pause` — toggle full screen

## Checks
- [ ] Administrator with blank password
- [ ] Reused credentials found elsewhere on the box

## Related
- [[../00-initial-enumeration]]
