#### Web

- [ ] Run dirb `dirb http://$TARGET /usr/share/wordlists/seclists/Discovery/Web-Content/quickhits.txt` ➕ {{date}} ⏫
- [ ] Run dirb `dirb http://$TARGET /usr/share/wordlists/seclists/Discovery/Web-Content/common.txt` ➕ {{date}} ⏫
- [ ] Subdomain enum `ffuf -w /usr/share/wordlists/seclists/Discovery/DNS/namelist.txt -H "Host: FUZZ.$TARGET.htb" -u http://$TARGET.htb` ➕ {{date}} 🔼 
- [ ] Identify stack and version to look for publicly known vulnerabilities ➕ {{date}}🔺  
- [ ] Check for SQLi in login, password reset and contact forms ➕ {{date}}  🔼 
- [ ] Check for code execution in login, password reset and contact forms ➕ {{date}} 🔼 
- [ ] Check endpoints for LFI ➕ {{date}} 🔼 
- [ ] Check endpoints for RFI ➕ {{date}} 🔼 
- [ ] Check endpoints for uploads to access again ➕ {{date}} 🔼 