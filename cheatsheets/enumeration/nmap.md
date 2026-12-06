# Nmap Cheatsheet

```bash
# Standard first scan (scripts + versions, saved)
sudo nmap -sC -sV -oA nmap/<target> <ip> -v

# All TCP ports
nmap -sC -sV -p- <ip> -v

# TCP connect scan (no root needed)
nmap -sT -p- -Pn -v10 <ip> -oA nmap/sT_

# Version scan on a specific port
nmap -sCV -p <PORT> -Pn -v10 <ip> -oA nmap/sCV_<PORT>

# SYN stealth full scan
nmap -sS -p- <ip> -v
```

## Flags
| Flag | Meaning |
|---|---|
| `-sC` | default NSE scripts |
| `-sV` | service/version detection |
| `-sT` | TCP connect scan |
| `-sS` | SYN stealth scan |
| `-p-` | all 65535 ports |
| `-Pn` | skip host discovery (assume up) |
| `-oA` | output all formats |
| `-v` / `-v10` | verbosity |

## Targeted NSE
```bash
nmap -p445 --script smb-os-discovery <ip>
nmap -p445 --script smb-vuln-ms17-010 <ip>
```

## Reading results
```bash
less nmap/<target>.nmap    # q quit, b/B start/end, /text search
```

## Related
- [[../../methodology/00-initial-enumeration]]
