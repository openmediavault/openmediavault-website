---
title: "New updates available"
date: 2026-12-31T11:03:57
slug: "new-updates-available-2c7b8fef"
categories: ["News"]
---

## openmediavault 8.11.0

- Add the `Critical Log Messages` dashboard widget that lists the critical journal messages of the last 24 hours.
- Add the dashboard widget property `cols` to let a widget span multiple columns. The dashboard now uses a CSS grid instead of CSS columns, so widgets are ordered row by row.
- Do not evaluate URL query parameters as templates when they pre-fill form fields. This prevents script execution via a crafted link.

## openmediavault-bcache 8.0.5

- Add the `Bcache - Cache Devices` dashboard widget.

## openmediavault-k8s 8.2.11

- Add the `Kubernetes - Events` dashboard widget.

## openmediavault-k8s 8.2.12

- Update i18n files.
- Do not make SQLite snapshots world-readable.

## openmediavault-lvm2 8.0.6

- Add the `LVM - Volume Groups` dashboard widget.

## openmediavault-md 8.1.12

- Rename the `MD Devices` dashboard widget to `MD - Devices`.

## openmediavault-nut 8.0.12

- Add the `UPS Load` dashboard widget.

## openmediavault-podman 8.0.2

- Add the `Podman - Containers` and `Podman - Container Resources` dashboard widgets.

## openmediavault-usbbackup 8.1.1

- Add the `USB Backup Jobs` dashboard widget.
