/* SPIELE
 * Diese Datei ist noch leer. Die Einträge schreibst du selbst.
 * Eine ausführliche Anleitung steht in INHALTE-ANLEITUNG.md.
 * Jeder Eintrag steht in geschweiften Klammern { }, nach jedem Eintrag folgt ein Komma.
 * Text kann einfach ein Satz in Anführungszeichen sein (wird dann in allen Sprachen angezeigt)
 * oder zweisprachig: { en: '...', de: '...' }.
 */
window.PP_DATA = window.PP_DATA || {};
window.PP_DATA.games = [

// VORLAGE. Zum Aktivieren: die zwei Schrägstriche // am Zeilenanfang entfernen und die Texte ersetzen.
   {
     id: 'mario-party-1',                       // Pflicht: einmalig, Kleinbuchstaben, keine Leerzeichen
     title: 'Mario Party',              // Pflicht
     year: 1998/99,                             // Jahr der Erstveröffentlichung (Zahl ohne Anführungszeichen)
     platforms: ['Nintendo 64', 'Nintendo Switch Online'],
     developer: ['Hudson Soft', 'CAProduction'],
     summary: 'Kurze Beschreibung in einem oder zwei Sätzen.',
     article: 'mario-party-1',                 // optional: id eines Artikels aus articles.js
     highlights: ['Besonderheit 1', 'Besonderheit 2']
   },
  
  // Zweisprachig geht so: summary: { en: 'English text', de: 'Deutscher Text' },

];
