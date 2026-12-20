---
title: "New update available"
date: 2026-12-20T10:47:51
slug: "new-update-available-6b62c1a7"
categories: ["News"]
---

## openmediavault 8.9.4

* Update i18n files.
* Do not allow closing the dialog of a system upgrade or plugin installation by pressing `ESC` while it is running. Closing the dialog no longer aborts a running system upgrade or plugin installation.
* Create Btrfs subvolumes with an explicit file mode instead of the one derived from the umask. Fix the mode of existing `.snapshots` subvolumes when upgrading, so that only root can write to them. Before 8.5.12 they were created world-writable. Thanks to Nader Eloshaiker for reporting that issue.
* Only accept requests with the content type `application/json` for `rpc.php`. Requests via GET, forms or with `text/plain` are rejected with the HTTP status 415. Thanks to Nader Eloshaiker for reporting that issue.
* Sort the navigation menu items of the Workbench by their translated text instead of the English one, respecting the rules of the selected language.
* Sort tables, drop-down lists and tag inputs of the Workbench by the rules of the selected language and in natural order.
* Issue #2372: Make the Workbench more tolerant of connection errors while installing updates or plugins. The output of the running task is fetched again for up to 2 minutes, e.g. while the web server or PHP is restarted by the upgrade.
* Issue #2374: Do not wake up sleeping disks by the `Disk Temperatures` and `S.M.A.R.T. Status` dashboard widgets. Disks in standby or sleep mode are shown as such instead of being read. Thanks to Nader Eloshaiker for submitting a patch.
