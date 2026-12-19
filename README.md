# PartyPedia – das Mario-Party-Nachschlagewerk

PartyPedia ist eine kostenlose, inoffizielle Fan-Website zum Nachschlagen rund um die Mario-Party-Reihe.

**Bereiche:** Spiele, Figuren, Spielbretter, Minispiele, ein Glossar mit Spielbegriffen und Artikel.

**Wichtig:** Die Website ist die fertige Oberfläche. Die Inhalte sind noch leer und werden von dir selbst eingetragen. Wie das geht, steht in der **[INHALTE-ANLEITUNG.md](INHALTE-ANLEITUNG.md)**.

**Funktionen**

- Suche über alle Bereiche (Taste `/` springt in das Suchfeld)
- Listen mit Filtern und Sortierung
- Detailseiten mit Verknüpfungen (Spiel → Spielbretter und Minispiele, Spielbrett → Spiel)
- Ausführliche Artikel mit Formatierung, Bildern, Audio und Video (freie Artikel oder als Teil eines Eintrags)
- Zeitleiste aller Spiele
- Favoriten (werden nur im eigenen Browser gespeichert)
- Zufälliger Eintrag
- Automatische Prüfung der Einträge: Fehler (zum Beispiel ein fehlendes Komma) werden oben auf der Seite angezeigt
- Helles und dunkles Farbschema
- Mehrsprachig vorbereitet: **Englisch ist aktiv, Deutsch ist fertig übersetzt, aber noch ausgeschaltet**

Die Website braucht keine Installation, keine Datenbank und keinen Build-Schritt. Es sind nur Dateien.

---

## So veröffentlichst du die Website (Schritt für Schritt)

### 1. Konto anlegen

1. Öffne https://github.com und klicke auf **Sign up**.
2. Gib E-Mail-Adresse, Passwort und einen Benutzernamen ein und bestätige die E-Mail-Adresse.

### 2. Dateien vorbereiten

1. Entpacke die ZIP-Datei `partypedia.zip` (Rechtsklick → „Alle extrahieren“ bzw. Doppelklick auf dem Mac).
2. Du erhältst einen Ordner `partypedia` mit `index.html`, den Ordnern `css`, `js`, `data`, `locales`, `assets` und weiteren Dateien.

### 3. Repository erstellen

1. Klicke auf GitHub oben rechts auf das **+** und dann auf **New repository**.
2. Bei **Repository name** gib `partypedia` ein.
3. Wähle **Public** (nur dann funktioniert die kostenlose Veröffentlichung).
4. Setze **kein** Häkchen bei „Add a README file“.
5. Klicke auf **Create repository**.

### 4. Dateien hochladen

1. Auf der neuen Seite klicke auf den Link **uploading an existing file**.
2. Öffne den entpackten Ordner `partypedia` auf deinem Computer, markiere **alles, was darin liegt** (Strg+A bzw. Cmd+A) und ziehe es in das Browserfenster. Wichtig: den Inhalt des Ordners hochladen, nicht den Ordner selbst. Die Unterordner werden mit hochgeladen.
3. Warte, bis alle Dateien in der Liste stehen.
4. Klicke unten auf **Commit changes**.

Danach siehst du im Repository direkt die Datei `index.html` und die Ordner. Wenn stattdessen ein Ordner `partypedia` mit allem darin angezeigt wird, hast du den Ordner selbst hochgeladen. Dann lösche das Repository (Settings → ganz unten) und wiederhole Schritt 3 und 4.

### 5. Website einschalten (GitHub Pages)

1. Klicke im Repository oben auf **Settings**.
2. Klicke links auf **Pages**.
3. Bei **Source** wähle **Deploy from a branch**.
4. Bei **Branch** wähle **main** und daneben **/ (root)**, dann klicke auf **Save**.
5. Warte ein bis zwei Minuten und lade die Seite neu. Oben steht dann die Adresse deiner Website:

   `https://DEIN-BENUTZERNAME.github.io/partypedia/`

### 6. Lokal ansehen (optional)

Du kannst die Website auch ohne Internet testen: Doppelklick auf `index.html` im entpackten Ordner.

---

## Sprache Deutsch einschalten

Deutsch ist vollständig übersetzt, aber ausgeschaltet. So schaust du es dir an:

- **Vorschau:** Hänge `?lang=de` an die Adresse, zum Beispiel `https://DEIN-BENUTZERNAME.github.io/partypedia/?lang=de`.

So schaltest du Deutsch für alle Besucher ein:

1. Öffne im Repository den Ordner `js` und die Datei `i18n.js`.
2. Klicke oben rechts auf das **Stift-Symbol** (Edit this file).
3. Ändere die Zeile `de: { label: 'Deutsch', enabled: false }` zu `de: { label: 'Deutsch', enabled: true }`.
4. Klicke auf **Commit changes…** und dann auf **Commit changes**.
5. Nach ein bis zwei Minuten erscheint oben rechts eine Sprachauswahl.

Die Oberfläche ist komplett auf Deutsch. Für deine Inhalte kannst du jeden Text als `{ en: "…", de: "…" }` schreiben (Einzelheiten in der INHALTE-ANLEITUNG.md). Fehlt die deutsche Fassung, wird automatisch Englisch angezeigt.

---

## Inhalte eintragen

Kurze Einträge stehen in sechs einfachen Textdateien im Ordner `data` (`games.js`, `characters.js`, `boards.js`, `minigames.js`, `glossary.js`, `articles.js`). Sie sind am Anfang leer und enthalten nur eine Vorlage als Kommentar. Die langen Artikeltexte stehen als `.md`-Dateien im Ordner `articles`, Bilder in `images`, Audio und Video in `media`.

Die komplette Anleitung mit Vorlagen, Beispielen, Schreibregeln und Fehlerhilfe steht in der **[INHALTE-ANLEITUNG.md](INHALTE-ANLEITUNG.md)**.

---

## Ordnerübersicht

```
partypedia/
├── index.html          Startseite und Rahmen der Website
├── css/style.css       Aussehen
├── js/app.js           Funktionen (Suche, Seiten, Favoriten)
├── js/markdown.js      Wandelt Artikeltexte in Seiten um
├── js/i18n.js          Sprachen ein- und ausschalten
├── locales/en.js       Oberflächentexte Englisch
├── locales/de.js       Oberflächentexte Deutsch
├── data/               Kurze Einträge (Spiele, Figuren, Spielbretter, Minispiele, Glossar, Artikelliste), zunächst leer
├── articles/           Artikeltexte (.md), mit Vorlage _VORLAGE.md
├── images/             Bilder für Artikel
├── media/              Audio und Video für Artikel
├── INHALTE-ANLEITUNG.md Anleitung zum Eintragen der Inhalte
├── assets/favicon.svg  Symbol im Browser-Tab
├── LICENSE             Lizenz (MIT)
└── README.md           Diese Anleitung
```

## Rechtliches

PartyPedia ist ein inoffizielles Fanprojekt. Mario, Mario Party und zugehörige Namen sind Marken und Eigentum von Nintendo. Das Projekt steht in keiner Verbindung zu Nintendo. Der Programmcode steht unter der MIT-Lizenz (siehe `LICENSE`).

---

## English summary

PartyPedia is an unofficial, free reference website for the Mario Party series (games, characters, boards, minigames, glossary). It is a static site with no build step: upload the files to a GitHub repository and enable GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root). English is live. German is fully translated but disabled; set `enabled: true` for `de` in `js/i18n.js` to switch it on, or append `?lang=de` to the URL to preview it. Content lives in `data/` and is empty by default; see `INHALTE-ANLEITUNG.md` (German) for how to fill it.
