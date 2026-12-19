# Vorlage für einen Artikel

Diese Datei ist nur eine Vorlage und erscheint nicht auf der Website. Kopiere sie, gib der Kopie einen neuen Namen (zum Beispiel `mein-artikel.md`), lösche diese Erklärungen und schreibe deinen eigenen Text. Der Titel des Artikels steht in `data/articles.js`, deshalb beginnt der Text direkt mit einer Überschrift der ersten Ebene (`#`).

# Überschriften

Mit einem `#` am Zeilenanfang entsteht eine Hauptüberschrift. Hast du drei oder mehr davon, erscheint oben automatisch ein Inhaltsverzeichnis.

## Unterüberschrift

Mit `##` entsteht eine Unterüberschrift, mit `###` eine noch kleinere.

# Text formatieren

Ein neuer Absatz beginnt nach einer **leeren Zeile**. Mit zwei Sternchen wird Text **fett**, mit einem Sternchen *kursiv*. Ein Link sieht so aus: [Text des Links](https://www.example.com).

Links auf andere Seiten deiner Website schreibst du mit `#/` davor: [zum Spiel](#/games/mein-spiel) oder [zum Glossar](#/glossary).

# Listen und Zitate

- Erster Punkt
- Zweiter Punkt
- Dritter Punkt

1. Erster Schritt
2. Zweiter Schritt

> So sieht ein Zitat aus.

# Tabellen

| Spalte 1 | Spalte 2 |
| --- | --- |
| Zelle A | Zelle B |
| Zelle C | Zelle D |

# Bilder

Das Bild muss vorher im Ordner `images` hochgeladen sein. Der Text in den eckigen Klammern ist die Bildbeschreibung (wichtig für Screenreader). Der Text in Anführungszeichen ist die sichtbare Bildunterschrift und kann weggelassen werden.

![Beschreibung des Bildes](images/beispiel.jpg "Bildunterschrift")

# Audio und Video

Die Zeile muss allein in einem Absatz stehen. Nach dem senkrechten Strich folgt eine optionale Beschriftung.

{{audio: media/beispiel.mp3 | Beschriftung}}

{{video: media/beispiel.mp4 | Beschriftung}}

{{youtube: VIDEO-ID | Beschriftung}}

Bei YouTube ist die VIDEO-ID der Teil der Adresse nach `v=`. Du kannst auch die ganze Adresse einfügen.

---

Mit drei Strichen entsteht eine Trennlinie.
