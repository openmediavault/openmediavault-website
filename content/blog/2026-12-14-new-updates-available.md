---
title: "New updates available"
date: 2026-12-14T10:10:52
slug: "new-updates-available-1ee4b74f"
categories: ["News"]
---

**openmediavault 8.9.0**

- Upgrade the Workbench to Angular 22 and Angular Material 22 (Material 3 theme).
- Add support to close dialogs with `ESC`.
- Add support to select number of displayed rows in datatables.
- Show the serial number in the description of storage devices, e.g. `/dev/sda [ST4000VN008, 3.64 TiB, S/N ZDH1ABCD]`.
- Fix apt-listchanges mail notifications being randomly disabled because the processing order of the configuration files is not guaranteed.

**openmediavault-bcache 8.0.4**

- Adapt the description of cache and backing devices to the new storage device description format, e.g. `/dev/sdb [Bcache cache device, ...]`.
 
**openmediavault-lvm2 8.0.5**

- Adapt the description of volume groups to the new storage device description format, e.g. `/dev/vg0 [LVM volume group vg0, ...]`.
