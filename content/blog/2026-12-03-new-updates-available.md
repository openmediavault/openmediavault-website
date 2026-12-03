---
title: "New updates available"
date: 2026-12-03T08:51:08
slug: "new-updates-available-b9b3591b"
categories: ["News"]
---

**openmediavault 8.8.2**

- Do not accept control characters in the relative path of a shared folder.
- Add Jinja filters `escape_percent` and `escape_dollar` to safely embed values in systemd unit files. They are required by plugins.
- Harden the handling of percent signs in exception messages and in the systemd unit files of shared folders.

**openmediavault-filebrowser 8.0.10**

- Use Podman Quadlets instead of custom systemd unit files to run the containers. The main systemd service has been renamed to `filebrowser-pod.service`.
- Restart the pod when the proxy configuration changes.
- Pin the File Browser container image to version `2.1.0-stable`.
- The service is briefly interrupted during the package upgrade while the Quadlets are deployed.

**openmediavault-onedrive 8.0.3**

- Escape percent signs in the mount path of the systemd drop-in file.

**openmediavault-owntone 8.0.3**

- Use Podman Quadlets instead of custom systemd unit files to run the containers. The main systemd service has been renamed to `owntone-app.service`.
- Stop the container gracefully instead of killing it after a timeout.
- Pin the OwnTone container image to version `29.4`.
- The service is briefly interrupted during the package upgrade while the Quadlets are deployed.

**openmediavault-photoprism 8.0.5**

- Use Podman Quadlets instead of custom systemd unit files to run the containers. The main systemd service has been renamed to `photoprism-pod.service`.
- Restart the pod when the proxy configuration changes.
- Pin the PhotoPrism container image to version `261029` and the MariaDB container image to version `11`.
- The service is briefly interrupted during the package upgrade while the Quadlets are deployed.

**openmediavault-wetty 8.1.1**

- Use Podman Quadlets instead of custom systemd unit files to run the containers. The main systemd service has been renamed to `wetty-pod.service`.
- Fix WeTTY not starting because the latest upstream version requires an allowed origin. The Caddy proxy now validates the origin.
- Pin the WeTTY container image to version `sha-1161894`.
- The service is briefly interrupted during the package upgrade while the Quadlets are deployed.
