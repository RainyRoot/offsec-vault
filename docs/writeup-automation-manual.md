# Writeup Automation — Manual

This vault automates box writeups with two Obsidian plugins. This is the "ptsd" system you built with a colleague, documented so it's reusable.

## What it does
When you start a new box, one command creates a fully structured writeup file (box info, setup commands, enumeration checklist, privesc sections) and fills in the box name, OS, difficulty and IP for you. A second command appends a ready-made **web enumeration** checklist. The checkboxes become trackable tasks that are auto-collected into "Open Tasks" and "Findings" views inside each writeup.

## Plugins involved
| Plugin | Role |
|---|---|
| **QuickAdd** | Runs the macros that prompt you and create/append files. |
| **Tasks** | Renders the `tasks` query blocks (open/done/findings) and adds due dates, priorities, statuses. |

Both are already installed and configured in `.obsidian/plugins/`. Community plugins must be enabled: **Settings → Community plugins → turn off Restricted/Safe mode**, then enable *QuickAdd* and *Tasks*.

## One-time setup after cloning
1. Open this folder as a vault in Obsidian (*Open folder as vault*).
2. Enable community plugins (see above).
3. (Optional) Bind the QuickAdd macros to hotkeys or the ribbon: **Settings → QuickAdd**, or **Settings → Hotkeys → search "QuickAdd"**.

## Daily use

### 1. Start a new box — macro "New Writeup"
Run QuickAdd → **New Writeup** (command palette: `QuickAdd: New Writeup`, or your hotkey). It prompts you for:

| Prompt | Example |
|---|---|
| `HOSTER` | HTB |
| `BOXNAME` | cap |
| `OS` | Linux |
| `DIFF` | Easy |
| `IP` | 10.10.10.245 |

It then creates `Writeups/<HOSTER>/<BOXNAME>/writeup <BOXNAME>.md` from the template, including a ready-to-paste setup block:
```bash
mkdir -p ~/challenges/<HOSTER>/<BOXNAME>/{nmap,data}
cd ~/challenges/<HOSTER>/<BOXNAME>
echo "<IP> <BOXNAME>.htb" | sudo tee -a /etc/hosts
export TARGET=<BOXNAME>.htb
export TARGETIP=<IP>
```

### 2. Add the web checklist — macro "AddWeb"
With a writeup open, run QuickAdd → **AddWeb**. It inserts a `#### Web` checklist (dirb, ffuf subdomain enum, SQLi/LFI/RFI/upload checks) right after the `### Checklist-Enumeration` heading.

### 3. Work the tasks
The template uses the Tasks plugin's emoji format:
- `➕ 2026-02-07` created date
- `🔺 ⏫ 🔼` priority (highest → medium)
- Statuses (configured in Tasks settings): `[ ]` todo, `[/]` in progress, `[x]` done, `[-]` cancelled, `[!]` **finding**

Mark anything interesting with the `!` (finding) status — it shows up automatically under the **Conspicuous / Findings** query at the top of the writeup. Open items appear under **Open Tasks**, sorted by priority; completed ones drop into **Finished Tasks** at the bottom.

## Templates
Reference copies live in [`../templates/`](../templates/):
- [`New Writeup.md`](../templates/New%20Writeup.md) — the full box template
- [`Web.md`](../templates/Web.md) — the web enumeration block

> The macros themselves store these strings in `.obsidian/plugins/quickadd/data.json`. If you edit the template files, update the macro too (QuickAdd settings → New Writeup / AddWeb → edit the format).

## Customizing
- **Change what the setup block does:** QuickAdd settings → New Writeup → the Capture's *format*.
- **Add another checklist** (e.g. AD, privesc): copy the AddWeb macro, change the inserted text and the "insert after" heading.
- **Change task statuses/priorities:** Tasks plugin settings → Statuses.

## Troubleshooting
- *Macro does nothing / prompts missing:* community plugins not enabled, or Restricted mode on.
- *`tasks` blocks show as code:* Tasks plugin disabled.
- *File created in the wrong place:* check the `captureTo` path in the New Writeup macro (`Writeups/{{VALUE:HOSTER}}/{{VALUE:BOXNAME}}/...`).
