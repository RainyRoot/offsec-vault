# 00 — Initial Enumeration

The first thing I do on every box.

```bash
tmux                       # always work in tmux
sudo nmap -sC -sV -oA nmap/<target> <ip> -v
```
- `-sC` default NSE scripts (gather info)
- `-sV` version detection on open ports
- `-oA` save output in all formats
- `-v` show ports as they're found

Then review and pivot per open port:

```bash
less nmap/<target>.nmap     # read results
```

## Per-port first moves
- **21 FTP** → `nc <ip> 21` for the banner, then `searchsploit <software>`. Try anonymous login.
- **22 SSH** → note version, look for creds elsewhere first.
- **80/443 HTTP** → see [[01-web-app]].
- **139/445 SMB** → see [[services/smb]].
- **3389 RDP** → see [[services/rdp]].

> Rule of thumb: enumerate fully before exploiting. The entry point is almost always something you already walked past.

## Related
- [[01-web-app]]
- [[02-privesc-checklist]]
- Services: [[services/ftp]], [[services/smb]], [[services/rdp]], [[services/telnet]], [[services/mongodb]]
