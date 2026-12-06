# 02 — Privilege Escalation Checklist

After getting a foothold.

## Linux
- [ ] `sudo -l` — what can I run as root?
- [ ] SUID binaries: `find / -perm -4000 -type f 2>/dev/null` → check against [GTFOBins](https://gtfobins.github.io)
- [ ] Cron jobs: `cat /etc/crontab`, `ls -la /etc/cron.*`
- [ ] Writable files run by root (scripts, web app code running as root)
- [ ] Credentials in config files, history, `.git`
- [ ] Kernel version vs known exploits (`uname -a`)
- [ ] Automated: LinPEAS, pspy (watch processes)

## Windows
- [ ] `whoami /priv` — token privileges (SeImpersonate → Potato attacks)
- [ ] Service misconfigurations (weak permissions, unquoted paths)
- [ ] Registry autoruns / AlwaysInstallElevated
- [ ] Stored credentials, unattended install files
- [ ] Automated: WinPEAS, PowerUp.ps1

## Automated tools quick ref
| Tool | OS | Use |
|---|---|---|
| LinPEAS | Linux | all-in-one enum |
| pspy | Linux | watch cron/processes without root |
| WinPEAS | Windows | all-in-one enum |
| PowerUp.ps1 | Windows | service/registry misconfig |

## Related
- [[00-initial-enumeration]]
