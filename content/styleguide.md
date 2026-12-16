---
title: "Styleguide"
url: "/styleguide/"
robots: "noindex"
excludeFromSearch: true
sitemap:
  disable: true
showDate: false
showAuthor: false
showReadingTime: false
showWordCount: false
showPagination: false
---

Internal page to check the look of all content elements in light and dark mode.

## Text

Normal text with **bold**, *italic*, `inline code`, a [link](/about.html) and a <kbd>Ctrl</kbd> + <kbd>C</kbd> key.

> A normal blockquote.

1. Ordered
2. List

- Unordered
- List

| Plugin | Description |
|---|---|
| filebrowser | File managing interface |
| lvm2 | LVM management |

## Code

```bash
wget -O - https://get.openmediavault.io | sh -
```

```console
$ omv-confdbadm read conf.system.network.dns
$ sudo omv-salt deploy run nginx
```

```yaml
version: "3"
services:
  app:
    image: nginx:latest
```

## Alerts

> [!NOTE]
> Useful information that users should know.

> [!TIP]
> Helpful advice for doing things better.

> [!IMPORTANT]
> Key information users need to know.

> [!WARNING]
> Urgent info that needs immediate attention.

> [!CAUTION]
> Advises about risks or negative outcomes.

## Buttons

{{< button href="/download.html" icon="mdi-download" >}}Download{{< /button >}}
{{< button href="/install.html" >}}Install{{< /button >}}
{{< button href="/install.html" class="text" >}}Text button{{< /button >}}

## Release cards

{{< cards cols="2" >}}
{{< release label="Stable" version="8.3.1" debian="Debian 13 (Trixie)" >}}
5ada7dea09dbb10365b6f245515e71c79c5398d8f8f1acda675ee6d8b572d2e5
{{< /release >}}
{{< release label="Oldstable (EOL)" version="7.4.17" debian="Debian 12 (Bookworm)" class="secondary" >}}
ee20ddab3e42b320972cf3446b413ac698b4e5b85d1482ec52c8fdf247ffb28e
{{< /release >}}
{{< /cards >}}

## Cards

{{< cards cols="2" >}}
{{< card title="With title and icon" icon="mdi-home" >}}
- Unordered
- List
{{< /card >}}
{{< card >}}
- Without title
- List
{{< /card >}}
{{< /cards >}}
