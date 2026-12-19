# Anleitung: Inhalte in PartyPedia eintragen

Die Website ist fertig, aber noch leer. Alle Inhalte schreibst du selbst. Kurze Einträge stehen in Textdateien im Ordner `data`, lange Artikel mit Formatierung, Bildern, Audio und Video in Dateien im Ordner `articles`. Diese Anleitung zeigt dir Schritt für Schritt, wie das geht.

## 1. Das Prinzip

| Bereich | Datei | Pflichtfelder |
| --- | --- | --- |
| Spiele | `data/games.js` | `id`, `title` |
| Figuren | `data/characters.js` | `id`, `name` |
| Spielbretter | `data/boards.js` | `id`, `name`, `game` |
| Minispiele | `data/minigames.js` | `id`, `name`, `game`, `type` |
| Glossar | `data/glossary.js` | `id`, `term`, `definition` |
| Artikel | `data/articles.js` und eine Datei in `articles/` | `id`, `title` (siehe Abschnitt 9) |

Jeder Eintrag ist ein Block in geschweiften Klammern `{ … }`, und nach jedem Block steht ein Komma. Alles andere (Filter, Suche, Zeitleiste, Verlinkungen zwischen den Seiten) macht die Website von selbst.

In jeder Datei steht schon eine **Vorlage** als Kommentar (Zeilen, die mit `//` beginnen). Zum Aktivieren entfernst du die beiden Schrägstriche `//` am Anfang der Zeilen und ersetzt die Beispieltexte durch deine eigenen.

## 2. Eine Datei auf GitHub bearbeiten

1. Öffne dein Repository auf github.com.
2. Klicke auf den Ordner `data` und dann auf die Datei, zum Beispiel `games.js`.
3. Klicke oben rechts auf das **Stift-Symbol** (Edit this file).
4. Tippe oder füge deine Einträge ein (siehe Abschnitt 3).
5. Klicke oben rechts auf **Commit changes…** und im Fenster noch einmal auf **Commit changes**.
6. Warte ein bis zwei Minuten, öffne deine Website und lade die Seite mit **Strg+F5** (Mac: **Cmd+Shift+R**) neu.

Tipp: Speichere lieber oft in kleinen Schritten (zum Beispiel nach jedem Spiel), dann ist ein Fehler schnell gefunden.

## 3. Einträge schreiben

Die Reihenfolge der Einträge in der Datei ist egal. Die Website sortiert selbst.

### 3.1 Spiele (`games.js`)

```js
window.PP_DATA.games = [
  {
    id: 'mein-spiel',
    title: 'Titel des Spiels',
    year: 2000,
    platforms: ['Plattform 1', 'Plattform 2'],
    developer: 'Entwickler',
    summary: 'Ein oder zwei Sätze zum Spiel.',
    highlights: ['Besonderheit 1', 'Besonderheit 2']
  },
  {
    id: 'mein-zweites-spiel',
    title: 'Titel des zweiten Spiels',
    year: 2002
  }
];
```

| Feld | Pflicht | Bedeutung |
| --- | --- | --- |
| `id` | ja | Eindeutiger Kurzname. Nur Kleinbuchstaben, Zahlen und `-`, keine Leerzeichen und keine Umlaute. Er erscheint in der Adresse der Seite. |
| `title` | ja | Anzeigename. |
| `year` | nein | Jahr der Erstveröffentlichung, eine Zahl **ohne** Anführungszeichen. Ohne Jahr erscheint das Spiel nicht in der Zeitleiste. |
| `platforms` | nein | Liste in eckigen Klammern. Daraus entsteht der Filter „Platform“. |
| `developer` | nein | Entwickler. |
| `summary` | nein | Kurzbeschreibung. |
| `highlights` | nein | Liste von Besonderheiten. |

### 3.2 Figuren (`characters.js`)

```js
  {
    id: 'meine-figur',
    name: 'Name der Figur',
    species: 'Art',
    description: 'Beschreibung der Figur.'
  },
```

`species` ist optional. Aus den Werten entsteht der Filter „Species“. Schreibe gleiche Arten immer gleich (zum Beispiel immer „Mensch“, nicht mal „Mensch“ und mal „Menschen“), sonst erscheinen sie als getrennte Filter.

### 3.3 Spielbretter (`boards.js`)

```js
  {
    id: 'mein-spielbrett',
    name: 'Name des Spielbretts',
    game: 'mein-spiel',
    theme: 'Thema',
    description: 'Beschreibung.'
  },
```

`game` muss genau der `id` eines Spiels aus `games.js` entsprechen. Das Spielbrett erscheint dann automatisch auf der Seite dieses Spiels.

### 3.4 Minispiele (`minigames.js`)

```js
  {
    id: 'mein-minispiel',
    name: 'Name des Minispiels',
    game: 'mein-spiel',
    type: '4p',
    description: 'Beschreibung.'
  },
```

`type` muss einer dieser Werte sein:

| Wert | Bedeutung |
| --- | --- |
| `4p` | 4 Spieler |
| `1v3` | 1 gegen 3 |
| `2v2` | 2 gegen 2 |
| `battle` | Kampf |
| `duel` | Duell |
| `item` | Item |

### 3.5 Glossar (`glossary.js`)

```js
  {
    id: 'mein-begriff',
    term: 'Begriff',
    definition: 'Erklärung des Begriffs.',
    see: ['anderer-begriff']
  },
```

`see` ist optional und enthält die `id`s verwandter Begriffe aus derselben Datei.

## 4. Die vier Schreibregeln

Die meisten Fehler entstehen durch eine dieser vier Regeln:

1. **Komma zwischen den Einträgen.** Nach jedem `}` steht ein Komma, nur nach dem letzten Eintrag ist es erlaubt, aber nicht nötig.
2. **Komma zwischen den Feldern.** Nach jedem Feld steht ein Komma, außer nach dem letzten Feld im Block.
3. **Texte stehen in Anführungszeichen,** zum Beispiel `'Mario Party'`. Zahlen (`year: 2000`) stehen ohne.
4. **Apostroph im Text:** Steht in einem Text mit `'…'` ein Apostroph (zum Beispiel in *Peach's*), setze davor einen Rückwärtsschrägstrich: `'Peach\'s Birthday Cake'`. Einfacher: Setze den ganzen Text in doppelte Anführungszeichen: `"Peach's Birthday Cake"`. Das typografische Zeichen ’ (zum Beispiel `Peach’s`) funktioniert ebenfalls ohne Probleme.

## 5. Texte auf Deutsch und Englisch

Ein Text kann einfach ein Satz sein. Dann wird er in allen Sprachen angezeigt. Für zwei Sprachen schreibst du ihn so:

```js
summary: { en: 'English text.', de: 'Deutscher Text.' },
```

Das geht bei jedem Textfeld, auch bei `term` und `definition`. Bei Listen gilt es für jeden Listeneintrag:

```js
highlights: [
  { en: 'First point', de: 'Erster Punkt' },
  { en: 'Second point', de: 'Zweiter Punkt' }
]
```

Fehlt die deutsche Fassung, zeigt die Website automatisch den englischen Text. Solange Deutsch noch ausgeschaltet ist (siehe README), sehen Besucher nur Englisch. Es lohnt sich trotzdem, die deutschen Texte schon jetzt mitzuschreiben.

Hinweis: Namen von Spielen, Figuren und Spielbrettern (`title`, `name`) sind einfache Texte und gelten für alle Sprachen.

## 6. Wenn etwas nicht funktioniert

Die Website prüft deine Dateien selbst und zeigt oben auf der Seite ein **gelbes Feld** mit der Fehlermeldung. Typische Meldungen:

| Meldung | Ursache und Lösung |
| --- | --- |
| „data/… .js: This file could not be read“ (bzw. „konnte nicht gelesen werden“) | Es fehlt ein Komma, ein Anführungszeichen oder eine Klammer. Gehe die vier Schreibregeln durch, am besten zuerst deinen zuletzt geschriebenen Eintrag. |
| „The id … is used more than once“ | Zwei Einträge in derselben Datei haben dieselbe `id`. Vergib eine neue. |
| „… refers to the game id …“ | Bei einem Spielbrett oder Minispiel steht in `game` eine `id`, die es in `games.js` nicht gibt. Prüfe die Schreibweise. |
| „… has the unknown type …“ | Bei einem Minispiel ist `type` falsch. Erlaubt sind `4p`, `1v3`, `2v2`, `battle`, `duel`, `item`. |
| „An entry is missing its id …“ | Bei einem Eintrag fehlt `id` oder der Name. |

Wenn die Seite gar nicht mehr lädt oder sich nichts ändert:

- Lade mit **Strg+F5** neu und warte zwei Minuten nach dem Speichern.
- Öffne die Datei auf GitHub, klicke auf **History**, öffne die letzte Version, die noch funktioniert hat, und kopiere ihren Inhalt zurück. Es geht nichts verloren.

## 7. Eine Datei auf dem Computer vorbereiten (optional)

Wenn du längere Texte schreibst, kannst du die Dateien auch lokal bearbeiten und dir das Ergebnis ansehen, bevor du sie hochlädst:

1. Öffne die Datei (zum Beispiel `data/games.js`) in einem **einfachen Texteditor** (Windows: Editor; Mac: TextEdit im Modus „Reiner Text“). Kein Word.
2. Speichere die Datei in UTF-8, damit Umlaute richtig angezeigt werden (im Editor beim Speichern unten „Codierung: UTF-8“ wählen).
3. Öffne `index.html` per Doppelklick im Browser. Du siehst sofort deine Inhalte.
4. Zum Veröffentlichen öffnest du die Datei auf GitHub (Abschnitt 2), markierst den ganzen Inhalt, ersetzt ihn durch deinen Text und speicherst mit **Commit changes**.

## 8. Eine sinnvolle Reihenfolge

1. Zuerst die **Spiele** eintragen, denn Spielbretter und Minispiele verweisen darauf.
2. Dann **Spielbretter** und **Minispiele**.
3. Danach **Figuren** und das **Glossar**.
4. Dann **Artikel** (Abschnitt 9).
5. Zum Schluss auf die Seite schauen: Stimmen die Filter, die Zeitleiste und die Verlinkungen?

## 9. Artikel mit Formatierung, Bildern, Audio und Video

### 9.1 Zwei Arten von Artikeln

- **Freie Artikel** zu beliebigen Themen, zum Beispiel „Geschichte der Reihe“. Sie erscheinen unter **Articles** in der Navigation und in der Suche.
- **Artikel zu einem Eintrag.** Ein Spiel, eine Figur, ein Spielbrett, ein Minispiel oder ein Glossarbegriff kann einen ausführlichen Artikel haben. Er erscheint unten auf der Seite des Eintrags.

Beide funktionieren gleich. Der Unterschied ist nur, ob du den Artikel zusätzlich bei einem Eintrag angibst.

### 9.2 Einen Artikel anlegen (3 Schritte)

**Schritt 1: Die Textdatei erstellen.**

1. Öffne auf GitHub den Ordner `articles`.
2. Klicke oben rechts auf **Add file** und dann auf **Create new file**.
3. Gib oben als Dateinamen den Namen deines Artikels ein, mit der Endung `.md`, zum Beispiel `geschichte-der-reihe.md`. Nur Kleinbuchstaben, Zahlen und `-`, keine Leerzeichen, keine Umlaute.
4. Schreibe oder füge deinen Text ein (Schreibweise siehe 9.3). Als Hilfe öffne die Datei `articles/_VORLAGE.md`: Sie zeigt jede Formatierung zum Abschauen.
5. Klicke auf **Commit changes…** und dann auf **Commit changes**.

**Schritt 2: Den Artikel anmelden.** Öffne `data/articles.js`, klicke auf das Stift-Symbol und trage den Artikel ein:

```js
window.PP_DATA.articles = [
  {
    id: 'geschichte-der-reihe',
    title: 'Geschichte der Reihe',
    summary: 'Ein Satz als Vorschau in Listen und in der Suche.'
  }
];
```

Der Dateiname ist automatisch `articles/<id>.md`. Heißt deine Datei anders, ergänze `file: 'articles/anderer-name.md'`. Der Titel steht in `articles.js`, deshalb beginnt der Text in der Datei direkt mit einer Überschrift (`#`) und nicht mit dem Titel.

**Schritt 3 (nur für Artikel zu einem Eintrag): Den Artikel beim Eintrag angeben.** Ergänze im Eintrag eine Zeile mit der `id` des Artikels:

```js
  {
    id: 'mein-spiel',
    title: 'Titel des Spiels',
    article: 'geschichte-der-reihe'
  },
```

Dasselbe Feld `article` gibt es bei Spielen, Figuren, Spielbrettern, Minispielen und Glossarbegriffen. Ein Artikel kann bei mehreren Einträgen stehen.

### 9.3 Schreibweise (Markdown)

Die Artikel werden in „Markdown“ geschrieben. Das ist normaler Text mit ein paar Zeichen für die Formatierung:

| Du schreibst | Ergebnis |
| --- | --- |
| `# Überschrift` | Hauptüberschrift (ab drei Stück erscheint ein Inhaltsverzeichnis) |
| `## Überschrift` | Unterüberschrift |
| `**fett**` | **fett** |
| `*kursiv*` | *kursiv* |
| `[Text](https://beispiel.de)` | Link zu einer anderen Website |
| `[Text](#/games/mein-spiel)` | Link zu einer Seite deiner Website (`#/` plus Bereich plus `id`) |
| `- Punkt` | Aufzählung (jede Zeile beginnt mit `- `) |
| `1. Schritt` | nummerierte Liste |
| `> Zitat` | Zitat |
| `---` | Trennlinie |

Wichtig: Ein neuer **Absatz** beginnt erst nach einer **leeren Zeile**. Tabellen schreibst du mit senkrechten Strichen, wie in `_VORLAGE.md` gezeigt.

### 9.4 Bilder

1. Öffne auf GitHub den Ordner `images`.
2. Klicke auf **Add file** und dann auf **Upload files**, ziehe deine Bilder hinein und klicke auf **Commit changes**.
3. Binde das Bild im Artikel ein:

```
![Beschreibung des Bildes](images/spielbrett-1.jpg "Sichtbare Bildunterschrift")
```

- Der Pfad beginnt immer mit `images/` (vom Hauptordner aus gesehen), auch wenn der Artikel im Ordner `articles` liegt.
- Die Beschreibung in den eckigen Klammern ist für Screenreader wichtig. Die Bildunterschrift in Anführungszeichen ist optional.
- Dateinamen: Kleinbuchstaben, keine Leerzeichen, keine Umlaute.
- Bildgröße: Am besten JPG oder WebP, höchstens 1600 Pixel breit und unter 1 MB. Große Bilder machen die Seite langsam.

### 9.5 Audio und Video

Lade Dateien im Ordner `media` hoch (wie bei den Bildern) und schreibe jeweils **in einen eigenen Absatz**:

```
{{audio: media/titelmusik.mp3 | Beschriftung}}

{{video: media/ausschnitt.mp4 | Beschriftung}}

{{youtube: VIDEO-ID | Beschriftung}}
```

- Audio: MP3, M4A oder OGG. Video: MP4.
- Beim Hochladen im Browser darf eine Datei höchstens 25 MB groß sein. Größere Videos lädst du bei YouTube hoch und bindest sie mit `{{youtube: …}}` ein. Als VIDEO-ID kannst du auch die ganze YouTube-Adresse einfügen.
- Die Beschriftung nach dem senkrechten Strich ist optional.

**Rechte:** Lade nur Bilder, Audio und Video hoch, die du selbst gemacht hast oder die du verwenden darfst. Screenshots, Musik und Videomaterial aus den Spielen gehören Nintendo und anderen Rechteinhabern. Prüfe vorher, ob du sie auf einer öffentlichen Website zeigen darfst.

### 9.6 Vorschau und Fehlersuche

- **Artikel erscheinen nur online.** Artikel werden aus einzelnen Dateien nachgeladen. Öffnest du `index.html` per Doppelklick, blockiert der Browser das, und du siehst stattdessen einen Hinweis. Auf deiner GitHub-Pages-Adresse funktioniert alles. Nach dem Speichern dauert es ein bis zwei Minuten, dann mit **Strg+F5** neu laden.
- **„Die Artikeldatei … wurde nicht gefunden“:** Der Dateiname in `articles/` passt nicht zur `id` (oder zu `file`) in `articles.js`. Achte auf die Endung `.md` und auf Groß- und Kleinschreibung.
- **Gelbes Feld „Datei nicht gefunden: images/…“** im Artikel: Das Bild, Audio oder Video fehlt oder der Pfad ist falsch geschrieben.
- **Gelbes Feld oben auf der Seite** mit „… verweist auf die Artikel-id …“: Bei einem Eintrag steht in `article` eine `id`, die es in `articles.js` nicht gibt.
- Die Suche findet auch Wörter im Artikeltext.
- HTML im Artikel wird nicht ausgeführt. Du kannst also nichts kaputt machen, es wird aber auch nicht angezeigt.

### 9.7 Checkliste für einen neuen Artikel

1. Textdatei in `articles/` angelegt (Endung `.md`).
2. Bilder und Medien in `images/` bzw. `media/` hochgeladen.
3. Artikel in `data/articles.js` eingetragen.
4. Optional bei einem Eintrag `article: '…'` ergänzt.
5. Zwei Minuten gewartet, auf der Website mit Strg+F5 neu geladen und geprüft.
