---
title: "New updates available"
date: 2026-12-09T12:11:34
slug: "new-updates-available-857ea140"
categories: ["News"]
---

**openmediavault 8.8.4**

- Add support for ECDSA SSH keys. New SSH certificates can be created as RSA (3072/4096 bit) or ECDSA (P-384/P-521), with ECDSA  P-384 being the new default. Ed25519 is no longer offered.
- Fix default hour of the SMART scheduled test form.
- Fix copying the SSH public key to remote systems that only allow SFTP, e.g. the Hetzner Storage Box.
- Issue #2188: Add signed-by option to the Debian repositories.
- Issue #2312: Show long shared folder names, devices and paths completely in tooltips.
- Issue #2356: Harden default sshd settings X11Forwarding and LoginGraceTime.

**openmediavault-md 8.1.10**

- Issue #2358: Re-enable the `mdcheck_start` and `mdcheck_continue` timers.
