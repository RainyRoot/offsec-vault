# Pentester Roadmap (3–6 Months)

> My structured path toward OSCP. Focus: hands-on practice, structured learning, real-world application.

## Month 1–2 — Core Skills

### Linux & command line
- Daily driver: Kali / Parrot
- Core utils: `grep`, `awk`, `sed`, `find`, `tar`, `curl`, `wget`, `nc`
- Process management: `ps`, `top`, `kill`
- Permissions: `chmod`, `chown`, `sudo`, capabilities
- Practice: OverTheWire (Bandit, Narnia)

### Recon & enumeration
- `nmap -sC -sV -A -oN scan.txt <IP>`
- `gobuster` / `dirsearch` → hidden directories
- `ffuf` / `wfuzz` → web fuzzing
- `nikto` → web vuln scanner
- `sqlmap` → automated SQLi
- Practice: HackTheBox easy boxes

### Windows & AD basics
- Win privesc: WinPEAS, PowerUp.ps1
- AD: Kerberos, NTLM, SAM hashes
- Attacks: Pass-the-Hash, Kerberoasting
- Practice: TryHackMe "Windows PrivEsc", "AD Basics"

## Month 3–4 — Exploitation & Privesc
- Web: OWASP Top 10 (XSS, SQLi, IDOR, SSRF) on PortSwigger Academy
- Exploits: `searchsploit`, Metasploit, Burp Suite
- Buffer overflow basics in C
- Privesc Linux: LinPEAS, pspy, GTFOBins
- Privesc Windows: WinPEAS, JuicyPotato, PrintNightmare
- Reversing intro: GDB, radare2, x64dbg, IDA Free

## Month 5–6 — Advanced & Specialization
- AD attacks: BloodHound + Neo4j, NetExec/CrackMapExec, Responder, Mimikatz
- Practice: TryHackMe "Attacktive Directory", HTB AD boxes
- Red teaming & evasion: AV/EDR bypass, obfuscation, custom payloads
- Build your own vulnerable lab

## Bonus — Apply it
- Bug bounty: HackerOne, Bugcrowd
- CTFs: CTFtime, HTB CTFs
- Certs: eJPT → **OSCP**

## Goals
- [ ] Linux & Windows privilege escalation
- [ ] Network, web and AD pentesting
- [ ] Buffer overflow & reverse engineering basics
- [ ] Solid HTB/THM experience
- [ ] Start bug bounty & CTFs
- [ ] Pass OSCP
