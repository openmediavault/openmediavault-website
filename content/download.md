---
title: "Download"
url: "/download.html"
ads: true
showDate: false
showAuthor: false
showReadingTime: false
showWordCount: false
showPagination: false
---

{{< adsense >}}

## ISO images

{{< cards cols="2" >}}
{{< release label="Stable" version="8.3.1" debian="Debian 13 (Trixie)" >}}
5ada7dea09dbb10365b6f245515e71c79c5398d8f8f1acda675ee6d8b572d2e5
{{< /release >}}
{{< release label="Oldstable (EOL)" version="7.4.17" debian="Debian 12 (Bookworm)" class="secondary" >}}
ee20ddab3e42b320972cf3446b413ac698b4e5b85d1482ec52c8fdf247ffb28e
{{< /release >}}
{{< /cards >}}

> [!WARNING]
> openmediavault 7 reached end of life on 10 June 2026. It no longer receives security or bugfix updates, see the [announcement](/blog/2026/06/openmediavault-7-approaching-eol/). Please use openmediavault 8.

All available installation images are listed on [SourceForge](https://sourceforge.net/projects/openmediavault/files/iso/). The ISO image can also be used to [create a USB stick](https://docs.openmediavault.org/en/latest/installation/index.html) to boot and install openmediavault, see the [installation guide](/install.html). The Debian binary/source packages used to create the ISO images are available in the [GPL archive](https://sourceforge.net/projects/openmediavault/files/GPL/). The ISO images are signed with:

```text {title="ISO images"}
PGP key ID: 716B980B
Fingerprint: D675 06C8 78E0 8A94 FD7E  0094 2486 3F0C 716B 980B
```

## Packages

The package repository can be accessed via <https://packages.openmediavault.org/>. The repository is signed with:

```text {title="Repository"}
PGP key ID: 2EF35D13
Fingerprint: 0F6B CC17 C26B FADC 27F2  2100 7E7A 6C59 2EF3 5D13
```

```text {title="Repository"}
PGP key ID: 716B980B
Fingerprint: D675 06C8 78E0 8A94 FD7E  0094 2486 3F0C 716B 980B
```

## Source code

The source code is available at [scm.openmediavault.org](https://scm.openmediavault.org/).
