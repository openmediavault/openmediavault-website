---
title: "New updates available"
date: 2026-12-29T15:43:11
slug: "new-updates-available-266643b5"
categories: ["News"]
---

## openmediavault 8.10.0

[![Live Dashboard Widgets](/wp-content/uploads/2026/12/omv8_live_dashboard_widgets.png)](/wp-content/uploads/2026/12/omv8_live_dashboard_widgets.png)

- Prevent globally configured nginx filters from modifying the scripts and styles of the web UI. Otherwise they are blocked by the browser because of the subresource integrity check.
- Avoid slow reverse DNS lookups when generating the diagnostic report.
- Reject cross-site requests to `download.php`. POST requests must have the content type `application/json`, GET requests used by the RRD graphs must come from the web UI itself. This prevents other pages on the same host from triggering downloads.
- Add the option `onlyonerror` to cron and rsync jobs to send the email only if the job failed. Rsync jobs now report an already running job, which results in an email if `sendemail` is set.
- Fix the action buttons of the "Pending configuration changes" panel overflowing the card on narrow screens in Chrome.
- Add the dashboard widget type `livechart` that draws live line charts from an RPC or a data store, and the new widgets "CPU &  Memory", "Disk I/O", "Load Average" and "Network Traffic".
- Dashboard widgets configure their data via `dataSource` of kind `request`, `service` or `datastore`. The `request` and `store` keys still work.

## openmediavault-clamav 8.1.0

- Update i18n files.
- Add the option `onlyonerror` to scan jobs to send the email only if the scan failed or found a virus. Report an already running scan, which results in an email if `sendemail` is set.

## openmediavault-k8s 8.2.10

- Update i18n files.
- Use the `dataSource` configuration in the dashboard widgets.

## openmediavault-md 8.1.11

- Update i18n files.
- Use the `dataSource` configuration in the dashboard widget.

## openmediavault-nut 8.0.11

- Update i18n files.
- Use the `dataSource` configuration in the dashboard widgets.
- Issue #2386: Display battery date and battery manufacturing date separately in the dashboard widget.

## openmediavault-usbbackup 8.1.0

- Update i18n files.
- Add the option `onlyonerror` to jobs to send the email only if the job failed. Report an already running job, which results in an email if `sendemail` is set.
