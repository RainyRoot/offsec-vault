# Tools

Short reference for the tools I use most.

| Tool | What it does |
|---|---|
| **Nmap** | Network scanner: discovers hosts, open ports and services; first step on every box. |
| **Burp Suite** | Web proxy + scanner: intercept, modify and analyze HTTP/S; find SQLi, XSS, auth issues. |
| **Shodan** | Search engine for internet-connected devices; find exposed servers, IoT and misconfigs. |
| **Gobuster / ffuf** | Directory, file and vhost/subdomain fuzzing. |
| **Hydra** | Online brute force (FTP, SSH, SMB, telnet, HTTP forms). |
| **Metasploit** | Exploit framework. |
| **searchsploit** | Offline Exploit-DB search by software/version. |
| **CrackMapExec / NetExec** | Automated AD/SMB attacks, pass-the-hash. |
| **LinPEAS / WinPEAS** | Automated privesc enumeration. |

## Common Nmap invocation
```bash
sudo nmap -sC -sV -oA nmap/<target> <ip> -v
```

## Burp Suite
Set browser proxy to `127.0.0.1:8080`, intercept requests, send interesting ones to Repeater/Intruder.
