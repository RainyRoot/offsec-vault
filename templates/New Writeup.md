#writeup-{{VALUE:BOXNAME}}

## Box Info

|OS|Difficulty|
|--|--|
|{{VALUE:OS}}|{{VALUE:DIFF}}|

### Setup

- [x] Run box setup  ➕ {{Date}} 🔺 ✅ 2026-12-06

```bash
mkdir -p ~/challenges/{{VALUE:HOSTER}}/{{VALUE:BOXNAME}}/{nmap,data};
cd ~/challenges/{{VALUE:HOSTER}}/{{VALUE:BOXNAME}};
echo "{{VALUE:IP}} {{VALUE:BOXNAME}}.htb" | sudo tee -a /etc/hosts;
export TARGET={{VALUE:BOXNAME}}.htb;
export TARGETIP={{VALUE:IP}};
```

---

## Tasks

### Conspicuous

```tasks
status.name includes finding
path includes {{query.file.path}}

short mode
```

### Open Tasks

```tasks
not done
path includes {{query.file.path}}
sort by priority

short mode
limit groups 25
```

---

## Enumeration

### Services

- [ ] Screenshot or Code block results of portscan here 🔼 ➕ {{date}}
### Checklist-Enumeration

- [ ] TCP Connect Scan `nmap -sT -p- -Pn -v10 $TARGETIP -oA nmap/sT_` ➕ {{date}} ⏫
- [ ] Optional: Version Scan on desired port `nmap -sCV -p PORT -Pn -v10 $TARGETIP -oA nmap/sCV_PORT ➕ {{date}} 🔼


### Foothold

This is how i gained foothold

---
## Privesc

### Checklist-Privesc

### Root

This is how i gained root

---
## Final Words

HAHA whatever EZPZ pwnd!

## References

## Finished Tasks

```tasks
done
path includes {{query.file.path}}

short mode
```