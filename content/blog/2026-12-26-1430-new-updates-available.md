---
title: "New updates available"
date: 2026-12-26T14:30:34
slug: "new-updates-available-56b4cc8e"
categories: ["News"]
---

## openmediavault 8.9.6

- Update i18n files.
- Issue #2380: Reduce disk reads when listing and cleaning up Btrfs snapshots. Sleeping disks can still wake up, e.g. if expired snapshots have to be deleted. When this happens can be influenced by the snapshot schedules and the retention period and limits in the shared folder snapshot settings.

## openmediavault-mcp 8.0.0

- Initial release.
