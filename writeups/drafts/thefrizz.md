#writeup-thefrizz

# TheFrizz (HackTheBox · Windows / AD) — DRAFT

> Raw notes. Only the initial nmap so far. This is an Active Directory box (`frizz.htb`, host `FRIZZDC`).

## Enumeration
```bash
nmap -sC -sV -p- 10.129.22.57 -v
```
Open ports:
```
22/tcp    ssh           OpenSSH for_Windows_9.5
53/tcp    domain        Simple DNS Plus
80/tcp    http          Apache 2.4.58 (Win64) OpenSSL/3.1.3 PHP/8.2.12
                        -> redirects to http://frizzdc.frizz.htb/home/
88/tcp    kerberos-sec  Microsoft Windows Kerberos
135/tcp   msrpc
139/tcp   netbios-ssn
389/tcp   ldap          AD LDAP (Domain: frizz.htb)
445/tcp   microsoft-ds
464/tcp   kpasswd5
593/tcp   ncacn_http
636/tcp   ldaps
3268/tcp  ldap          Global Catalog
3269/tcp  ldaps
9389/tcp  mc-nmf        .NET Message Framing (AD Web Services)
49664+    msrpc
```
Notes:
- `clock-skew: 6h59m59s` → fix time before Kerberos (`sudo ntpdate frizz.htb` / `faketime`).
- SMB signing enabled and required.

### TODO
- [ ] Add `frizz.htb` and `frizzdc.frizz.htb` to `/etc/hosts`
- [ ] Enumerate web on port 80 (the PHP app at `/home/`)
- [ ] SMB: `enum4linux -a`, `smbclient -L`, null session?
- [ ] LDAP enum: `ldapsearch`, usernames
- [ ] AS-REP roasting / Kerberoast once I have usernames
