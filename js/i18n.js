/* PartyPedia language handling.
 *
 * HOW LANGUAGES WORK
 * - Every language has a file in the folder "locales" (en.js, de.js, ...).
 * - The list below decides which languages visitors can pick.
 *
 * ENGLISH is live. GERMAN is fully translated but still switched off.
 * To turn German on for everyone, change   enabled: false   to   enabled: true   in the "de" line.
 * To preview German before that, open the site with  ?lang=de  at the end of the address,
 * for example  https://YOURNAME.github.io/partypedia/?lang=de
 */
window.I18N = (function () {
  var LANGUAGES = {
    en: { label: 'English', enabled: true },
    de: { label: 'Deutsch', enabled: false }
  };

  var lang = 'en';
  function isEnabled(code) { return !!(LANGUAGES[code] && LANGUAGES[code].enabled); }

  var fromUrl = new URLSearchParams(window.location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('pp.lang'); } catch (e) {}

  if (fromUrl && LANGUAGES[fromUrl]) lang = fromUrl;       // preview, works even if disabled
  else if (saved && isEnabled(saved)) lang = saved;

  function t(key, vars) {
    var table = (window.LOCALES && window.LOCALES[lang]) || {};
    var fallback = (window.LOCALES && window.LOCALES.en) || {};
    var text = table[key] !== undefined ? table[key] : (fallback[key] !== undefined ? fallback[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) { text = text.split('{' + k + '}').join(vars[k]); });
    }
    return text;
  }

  // Text in the data files can be a plain string (English only)
  // or an object like { en: "...", de: "..." }.
  function L(value) {
    if (value && typeof value === 'object') return value[lang] || value.en || '';
    return value == null ? '' : value;
  }

  function setLang(code) {
    if (!LANGUAGES[code]) return;
    lang = code;
    if (isEnabled(code)) { try { localStorage.setItem('pp.lang', code); } catch (e) {} }
    document.documentElement.lang = code;
    document.dispatchEvent(new Event('langchange'));
  }

  document.documentElement.lang = lang;

  return {
    get lang() { return lang; },
    t: t,
    L: L,
    setLang: setLang,
    languages: LANGUAGES,
    enabled: function () { return Object.keys(LANGUAGES).filter(isEnabled); }
  };
})();
