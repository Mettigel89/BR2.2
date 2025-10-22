# BR-PWA (v28, ohne QR) – Offline‑First & iPad‑optimiert
Diese Version basiert auf deiner **Originaldatei** und ergänzt nur:
- PWA/Service Worker (offline), Manifest & Icons
- Bildschirm-an (WakeLock / NoSleep Fallback)
- Schließen-Bestätigung (beforeunload)
- iOS-Audio-Unlock + dezenter Ton beim Lagemeldungs-Popup
- **"Lagemeldung geben"**: Nach Klick auf „Verstanden“ erscheint es **im aktuellen Tageszyklus** nicht erneut (Reset täglich oder via `BR.getCycleKey()`).

## 1‑Klick Deploy (GitHub Pages)
1. Neues Repo erstellen.
2. Inhalte dieses ZIPs **entpackt** hochladen (nicht die ZIP).
3. Push auf `main` → Actions laden Libs in `/lib` und deployen.
4. URL öffnen: `/index.html?v=28` → PWA installieren.
