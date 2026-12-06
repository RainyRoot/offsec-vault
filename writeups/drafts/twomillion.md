#writeup-twomillion

# TwoMillion (HackTheBox · Linux) - DRAFT

> Raw notes, early enumeration.

## Enumeration
```bash
# find 22 (ubuntu ssh), 80 (nginx http)
```
- Site resolves to `2million.htb` → add to hosts:
```bash
echo "10.10.11.221 2million.htb" | sudo tee -a /etc/hosts
```
- Found `/invite` - needs an invite code generated in JavaScript; mentions a `makeInviteCode` function.

## Invite code path
```bash
dirbuster -u http://2million.htb -l /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt
```
- API endpoint of interest: `/api/v1/invite/verify`
- Likely key file: `htb-frontend.min.js` (loaded via XHR)
- Beautify the obfuscated JS (js-beautify.io, enable "detect packers and obfuscators") from:
  `view-source:http://2million.htb/js/inviteapi.min.js`
- Found endpoint: `/api/v1/invite/how/to/generate`

### TODO
- [ ] Call `/api/v1/invite/how/to/generate` and decode the response to craft an invite code
- [ ] Register, enumerate the API further
