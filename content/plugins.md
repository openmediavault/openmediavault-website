---
title: "Plugins"
url: "/plugins.html"
showDate: false
showAuthor: false
showReadingTime: false
showWordCount: false
showPagination: false
---

The system can be enhanced via plugins. These plugins are installed directly on the system and provide a UI extension in the web interface that simplifies the configuration of the software or service.

{{< cards >}}
{{< card >}}
| Plugin | Section | Description |
| :--- | :--- | :--- |
| **2fa-emailotp** | Administration | Two-factor authentication (2FA) with one-time passwords sent via email |
| **2fa-totp** | Administration | Two-factor authentication (2FA) with RFC 6238 time-based one-time passwords (TOTP) |
| **k8s** | Administration | Lightweight Kubernetes (K3s) with [curated application recipes](https://github.com/openmediavault/openmediavault-k8s-recipes) |
| **nut** | Administration | Network UPS Tools (NUT) for UPS monitoring and automated shutdown |
| **podman** | Administration | Podman container, image, volume and pod management |
| **sharerootfs** | Administration | Allow creating shared folders on the root file system |
| **wbprefs** | Administration | Additional settings for the Workbench (e.g. login screen wallpaper) |
| **usbbackup** | Backup | Automated backup to USB/eSATA/SAS/SD devices on connect |
| **bcache** | Filesystems | Use an SSD as a read/write cache for another block device |
| **lvm2** | Filesystems | Logical Volume Manager (LVM2) management |
| **md** | Filesystems | Linux MD (Multiple Device) software RAID management and monitoring |
| **diskstats** | Monitoring | Collect and display hard disk performance and I/O statistics |
| **owntone** | Multimedia | DAAP (iTunes), MPD and RSP media server for audio streaming |
| **photoprism** | Multimedia | AI-powered app for browsing, organizing and sharing photo collections |
| **shairport** | Multimedia | AirPlay/RAOP audio receiver for streaming music from Apple devices |
| **hosts** | Network | Manage custom entries in the `/etc/hosts` file |
| **snmp** | Network | Simple Network Management Protocol (SNMP) agent |
| **wetty** | Network | Terminal access directly in the browser over HTTP/HTTPS |
| **ftp** | Sharing | ProFTPD modular FTP/FTPS server |
| **tftp** | Sharing | TFTP server for network booting and configuration |
| **apt** | Utilities | Manage APT (Advanced Package Tool) repositories |
| **clamav** | Utilities | Antivirus scanning toolkit (ClamAV) |
| **filebrowser** | Utilities | Web-based file managing interface to upload, preview and edit files |
| **onedrive** | Utilities | Synchronize a shared folder with Microsoft OneDrive cloud storage |
{{< /card >}}
{{< /cards >}}

{{< button href="https://www.omv-extras.org" target="_blank" rel="noopener" class="text" center="true" >}}More plugins on omv-extras.org{{< /button >}}
