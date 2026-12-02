---
title: "New updates available"
date: 2026-12-02T08:03:06
slug: "new-updates-available-1e321df6"
categories: ["News"]
---

**openmediavault 8.8.1**

- Change URL to package repository.
- Do not store characters in the configuration database that XML does not allow.
- Do not accept control characters in email addresses.
- Do not adopt home directories created by other users.
- Set the sticky bit on the shared folder for home directories.
- Only clean up the snapshots of the shared folders. Snapshots that are not located in the `.snapshots` subvolume or that were taken before a shared folder was restored from a snapshot are no longer cleaned up automatically and must be deleted manually.
- Do not follow symlinks out of the shared folder when setting the owner of a user home directory.
- Limit the size of the web UI local storage of a user to 1 MiB. Use the environment variable `OMV_WEBGUI_LOCALSTORAGE_MAX_SIZE` to customize this.
- Do not fail to read or clear an empty web UI local storage of a user and do not fail to clear the settings of a device type that has none.
- Do not create the rsync log file world-readable.
- Do not make the APT proxy configuration world-readable.

**openmediavault-2fa-emailotp 8.0.3**

- Keep the email OTP for enabling or disabling 2FA on the server.

**openmediavault-2fa-totp 8.0.4**

- Only accept base32 encoded secrets in TFATotp::enableByContext.
- Do not replace the TOTP secret of an enabled configuration.

**openmediavault-clamav 8.0.5**

- Fix freshclam failing to start with proxy credentials by making the configuration file accessible by root only.
- Disable the clamav-freshclam-once timer and service units shipped by Debian, they conflict with the clamav-freshclam daemon.

**openmediavault-filebrowser 8.0.9**

- Do not follow symlinks when writing the configuration files into directories owned by the service account.

**openmediavault-md 8.1.9**

- Re-enable the `mdcheck_start` and `mdcheck_continue` timers. They perform the periodic RAID consistency check, which is not covered by the `openmediavault-mdadm` cron job.
- Disable the `mdmonitor-oneshot` timer, the monitoring is done by the `openmediavault-mdadm` cron job.

**openmediavault-onedrive 8.0.2**

- Do not follow symlinks when writing the configuration files into directories owned by the service account.

**openmediavault-owntone 8.0.2**

- Do not follow symlinks when writing the configuration files into directories owned by the service account.

**openmediavault-usbbackup 8.0.3**

- Use the environment variable `OMV_RSYNC_LOGFILE` instead of `OMV_USBBACKUP_LOGFILE` to customize the path of the log file.
