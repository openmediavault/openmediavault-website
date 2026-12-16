---
title: "New updates available"
date: 2026-12-16T09:40:04
slug: "new-updates-available-92b50a4c"
categories: ["News"]
---

**openmediavault 8.9.1**

- Update i18n files.
- Fix the on-screen keyboard opening every time the sidebar menu is opened on mobile devices.
- Fix the action buttons of alert panels not being stacked vertically on small screens. Because of this the `Apply` button of the pending configuration changes panel was not reachable on mobile devices.
- Issue #2365: Improve the contrast between the page background and the cards in the dark theme of the Workbench.
- Issue #2366: Fix dashboard widgets being split across columns in Safari.

**openmediavault-onedrive 8.0.5**

- Stop the correct service when the package is removed.
- Stop the service before the ownership of its data is changed.
- Issue #2363: Propagate exit statuses in omv-onedrive and omv-onedrive-auth, abort if the service can not be stopped and do not restart it after a failure.
