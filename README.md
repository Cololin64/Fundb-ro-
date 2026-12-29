# Fundbüro Sonnenschein

Ein 2D-Browserspiel über eine Nachtschicht im Fundbüro. Kunden fragen nach verlorenen Sachen, und nicht jeder sagt die Wahrheit.

**Spielen:** https://cololin64.github.io/Fundb-ro-/

Läuft in Chrome, Edge, Firefox und Safari, auch auf Handy und iPad (ab iPadOS 16). Der Spielstand bleibt auf dem jeweiligen Gerät.

## Aufbau

| Ort | Inhalt |
| --- | --- |
| `index.html` | Startseite, lädt alles andere |
| `spiel.js` | Ablauf und Logik |
| `nacht20.js`, `eigenes.js`, `naechte.js` | Nächte und Ereignisse |
| `pc.js`, `pc.css` | Computer im Spiel und Übergänge |
| `leute/` | Bilder, ein Paket je Person |
| `ton/`, `stimmen/` | Musik und Stimmen |

Kein Build nötig. Zum Ausprobieren auf dem eigenen Rechner im Ordner `python3 -m http.server` starten und `http://localhost:8000` öffnen.
