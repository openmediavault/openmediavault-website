---
title: "New updates available"
date: 2026-11-29T09:41:26
slug: "new-updates-available-76905362"
categories: ["News"]
---

**openmediavault 8.8.0**

- Update i18n files.
- Methods without an `allowlist` can no longer be called via the `download` entrypoint, not even by administrators.
- System user and group accounts can no longer be deleted. Thanks to Nader Eloshaiker for submitting a patch.
- Do not return the password from UserMgmt::setUser. Thanks to Nader Eloshaiker for submitting a patch.
- Quote the owner and group argument of ShareMgmt::setFileACL. Thanks to Nader Eloshaiker for submitting a patch.
- Remove the temporary file created by LogFile::getList. Thanks to Nader Eloshaiker for submitting a patch.
- Fix the SMB user lookup that matched user names by substring.
- Fix regular expression patterns.
- Remove the dead check for inactive accounts in UserMgmt::authUser. PAM already denies expired and locked accounts.
- Do not create SMB accounts for users with an empty password, these were able to log in without a password.
- Remove the shared folder privileges of a user or group when it is deleted.
- Terminate the web UI sessions of users that have been deleted or that are no longer administrators.
- Do not follow symlinks out of the shared folder when setting the owner or ACL of a file in a shared folder. Thanks to Hasnain Naeem and Ryan Henry (University of Calgary) for reporting this issue.
- Disable the SMTP VRFY command in Postfix. Use the environment variable `OMV_POSTFIX_MAIN_DISABLE_VRFY_COMMAND` to customize this.

**openmediavault-clamav 8.0.4**

- Update i18n files.
- Fix regular expression patterns.

**openmediavault-md 8.1.8**

- Update i18n files.
- Quote the arguments of the RAID management commands. Thanks to Nader Eloshaiker for submitting a patch.
- Issue #2338: Remove the undefined `_used` field from `MdMgmt::get`.
- Issue #2339: Fix calculation of the number of devices when removing devices from a RAID.
