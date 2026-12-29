# NetKit · Live-Demo

> [!IMPORTANT]
> Nur für private, nichtkommerzielle Tests durch Privatpersonen. Keine berufliche, kommerzielle, organisatorische oder produktive Nutzung. [Vollständige Lizenz](LICENSE)

## [NetKit direkt im Browser ausprobieren ↗](https://wm87.github.io/netkit-demo/)

[![NetKit mit IPv4-Rechner und grafischer Darstellung der Netz- und Hostbits](preview.png)](https://wm87.github.io/netkit-demo/)

NetKit bietet **16 Werkzeuge zur Netzwerkplanung** auf Deutsch und Englisch. Die Demo läuft ohne Anmeldung im Browser. Sie enthält ein fiktives Büro, ein IPv6-Labor und ein Gästenetz.

### Drei Dinge zum Ausprobieren

1. **IP-Rechner** – Gib `192.168.1.42/24` ein und verschiebe den Regler auf `/26`. Beobachte, wie sich Adressbereich, Broadcast und nutzbare Hostanzahl ändern.
2. **VLAN- und DHCP-Planung** – Öffne den DHCP-Planer. Im Berliner Büro bleiben aus einem Pool mit 21 Adressen nach drei Ausschlüssen und einer Reservierung 17 dynamische Adressen. Im VLAN-Planer führt die ID 14 zum IPv6-Labor.
3. **Dokumentation** – Öffne IPAM und wähle PDF, um die Planung beider Standorte herunterzuladen. Das Neuladen der Seite stellt die Beispieldaten wieder her.

### Werkzeuge

| Bereich | Funktionen |
|---|---|
| Netzwerk | IPv4 und IPv6, Subnetzplaner, VLSM |
| CIDR | Aggregation, Bereiche, Netzvergleich |
| Konverter | IP-Formate, MAC und EUI-64, Bandbreite |
| Planung | Subnetzbaum, IPAM, VLAN, DHCPv4 |
| Technik | NAT64 und 6to4, MTU und MSS, Glasfaser |

### So funktioniert die Demo

```mermaid
flowchart LR
  Pages["GitHub Pages"] -->|Statische Dateien| Browser["NetKit im Browser"]
  Browser -->|Lokale Berechnung| Ergebnisse["Netzwerkdaten"]
  Browser --> Speicher["Fiktiver Bestand im Arbeitsspeicher"]
  Browser --> Export["PDF, CSV und JSON"]
```

Der Browser lädt die Anwendung und legt statische Dateien für den Offlinebetrieb ab. Änderungen am Demobestand bleiben bis zum Neuladen im Arbeitsspeicher. Heruntergeladene Berichte verbleiben auf deinem Gerät. Verwende ausschließlich fiktive Daten.

Dieses Repository enthält die veröffentlichte Browserfassung. Die Demo hat keinen Zugriff auf eine Teamdatenbank, ein Unternehmensverzeichnis oder ein Audit-Archiv.

### Quellcode und automatische Veröffentlichung

Der vollständige [Quellcode mit Systemarchitektur](https://github.com/wm87/netkit#systemarchitektur) und das [Betriebshandbuch](https://github.com/wm87/netkit/blob/main/docs/operations.md) sind öffentlich. Änderungen gehören in das Hauptprojekt [wm87/netkit](https://github.com/wm87/netkit). Nach einem Push auf `main` veröffentlicht [GitHub Actions](https://github.com/wm87/netkit/actions/workflows/check.yml) die geprüfte Browserfassung hier. Der [Versionsnachweis](https://wm87.github.io/netkit-demo/release.json) nennt den zugehörigen Quellcode-Commit.
