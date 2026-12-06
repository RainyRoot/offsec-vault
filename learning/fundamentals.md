# Pentesting Fundamentals

Condensed study notes on the ten core areas, with why each matters and where to learn more.

## 1. Linux & command line
HTB machines are mostly Linux and most tools are CLI-first.
- **Navigation:** `cd`, `ls`, `pwd`
- **Files:** `cat`, `touch`, `rm`, `mv`, `cp`
- **Permissions:** `chmod` (rwx = read 4 / write 2 / execute 1, e.g. `chmod 421 file`), `chown user:group file`
- **Text:** `grep "error" log.txt`, `awk '{print $1,$3}' data.txt`, `sed 's/old/new/g' file.txt`
- **Scripting:** basic bash for automation

Resources: linuxjourney.com · OverTheWire Bandit · linuxcommand.org

## 2. Networking & protocols
Knowing protocols helps identify services and attack vectors.
- **HTTP/HTTPS** - GET/POST, headers, TLS
- **FTP (21)** - anonymous login
- **SSH (22)** - weak passwords
- **SMB (139/445)** - misconfigurations
- **DNS** - zone transfers
- **SMTP** - open relay

Resources: Wireshark labs · MDN HTTP docs

## 3. Enumeration & recon
Enumeration reveals what you can exploit.
- `nmap` - ports, services, versions
- `gobuster` / `dirbuster` - directories & files
- `smbclient` / `ldapsearch` - shares & directory
- `nikto` - web vulns

Resources: HackTricks (book.hacktricks.xyz) · Nmap book

## 4. Web app vulnerabilities
Most boxes have a web component.
- **SQLi** - unsanitized DB queries
- **XSS** - inject scripts into pages
- **LFI/RFI** - load unauthorized files
- **CSRF** - forged authenticated actions

Resources: OWASP WSTG · PortSwigger Web Security Academy · THM OWASP Top 10

## 5. Exploitation tools
- **Metasploit** - exploit framework
- **searchsploit / Exploit-DB** - public exploits by version
- **John / Hashcat** - password cracking
- **Impacket** - attacking Windows services

Resources: Metasploit Unleashed · exploit-db.com · HTB Starting Point

## 6. Scripting (Python, Bash, PowerShell)
Automate repetitive tasks and handle data.
- **Bash** - Linux automation, files, network
- **Python** - custom scripts, parsing, exploits
- **PowerShell** - deep Windows interaction

Resources: Automate the Boring Stuff · learnshell.org · MS PowerShell docs

## 7. Privilege escalation
Usually required for full control.
- **Linux:** SUID binaries, cron jobs, kernel exploits
- **Windows:** service misconfig, registry, token manipulation

Resources: GTFOBins · PayloadsAllTheThings · THM Privesc rooms

## 8. Cryptography basics
- **Hashing:** MD5, SHA
- **Symmetric:** AES, DES
- **Encoding:** Base64, hex

Resources: Crypto101 · CryptoPals · CyberChef

## 9. Windows-specific knowledge
- Filesystem permissions & paths
- PowerShell and cmd
- Active Directory: LDAP, Kerberos
- Services: SMB, RDP, WMI as entry points

Resources: NetworkChuck Windows CLI · HTB Starting Point (Windows)

## 10. Persistence & mindset
Hard boxes need persistence and a flexible mindset: trial and error, resourcefulness, logical decomposition.

Resources: IppSec YouTube · HTB/THM forums · r/AskNetsec
