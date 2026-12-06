# 01 — Web App Enumeration

When a web service is open.

## First look
- What language/stack? Python (Gunicorn → Flask/Django), PHP, etc.
- View source: `view-source:http://<url>/` or `Ctrl+U`
- Check cookies / local storage in devtools
- Look for login, password reset, contact and upload forms

## Directory & content discovery
```bash
dirb http://$TARGET /usr/share/wordlists/seclists/Discovery/Web-Content/quickhits.txt
dirb http://$TARGET /usr/share/wordlists/seclists/Discovery/Web-Content/common.txt
gobuster dir -u http://<ip> -w /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt
```

## Subdomain / vhost fuzzing
```bash
ffuf -w /usr/share/wordlists/seclists/Discovery/DNS/namelist.txt \
  -H "Host: FUZZ.$TARGET.htb" -u http://$TARGET.htb
```

## Things to test on every form/endpoint
- [ ] SQLi in login, password reset, contact forms
- [ ] Code execution in those same forms
- [ ] LFI on file/path params
- [ ] RFI on file/path params
- [ ] File upload → access the file again to trigger it
- [ ] IDOR: increment/decrement ids in the URL (`/data/1`, `/data/0`)
- [ ] Exposed `.git/` → `curl http://<ip>/.git/HEAD`

## Related
- [[00-initial-enumeration]]
- [[02-privesc-checklist]]
