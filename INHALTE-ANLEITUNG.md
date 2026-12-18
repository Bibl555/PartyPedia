# Anleitung: Inhalte in PartyPedia eintragen

Die Website ist fertig, aber noch leer. Alle Inhalte schreibst du selbst, und zwar in fünf Textdateien im Ordner `data`. Diese Anleitung zeigt dir Schritt für Schritt, wie das geht.

## 1. Das Prinzip

| Bereich | Datei | Pflichtfelder |
| --- | --- | --- |
| Spiele | `data/games.js` | `id`, `title` |
| Figuren | `data/characters.js` | `id`, `name` |
| Spielbretter | `data/boards.js` | `id`, `name`, `game` |
| Minispiele | `data/minigames.js` | `id`, `name`, `game`, `type` |
| Glossar | `data/glossary.js` | `id`, `term`, `definition` |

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
4. Zum Schluss auf die Seite schauen: Stimmen die Filter, die Zeitleiste und die Verlinkungen?
