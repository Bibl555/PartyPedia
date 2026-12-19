/* PartyPedia mini Markdown renderer.
 * Turns the text of an article file (articles/*.md) into HTML.
 * It never inserts raw HTML from the article, so articles cannot break the page.
 *
 * Supported:
 *   # Heading, ## Subheading, ### Smaller heading
 *   **bold**, *italic*, `code`, [link text](https://example.com)
 *   - list, 1. numbered list, > quote, --- line, ``` code block ```
 *   | table | with | pipes |
 *   ![alt text](images/picture.jpg "Optional caption")
 *   {{audio: media/sound.mp3 | Optional caption}}
 *   {{video: media/clip.mp4 | Optional caption}}
 *   {{youtube: VIDEO-ID | Optional caption}}
 */
window.PPMarkdown = (function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Blocks links such as javascript:... but allows normal links and relative paths.
  function safe(url) {
    return !/^(javascript|data|vbscript):/i.test(String(url).replace(/[\u0000-\u0020]/g, ''));
  }

  function inline(src) {
    var codes = [];
    var s = String(src).replace(/`([^`]+)`/g, function (m, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = esc(s);
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;(.*?)&quot;)?\)/g, function (m, alt, url) {
      if (!safe(url)) return alt;
      return '<img src="' + url + '" alt="' + alt + '" loading="lazy">';
    });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, text, url) {
      if (!safe(url)) return text;
      var external = /^https?:/i.test(url);
      return '<a href="' + url + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + text + '</a>';
    });
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/\u0000(\d+)\u0000/g, function (m, i) { return '<code>' + esc(codes[Number(i)]) + '</code>'; });
    return s;
  }

  function figure(url, alt, caption) {
    return '<figure><img src="' + esc(url) + '" alt="' + esc(alt) + '" loading="lazy">' +
      (caption ? '<figcaption>' + inline(caption) + '</figcaption>' : '') + '</figure>';
  }

  function media(kind, value) {
    var parts = value.split('|');
    var src = parts[0].trim();
    var caption = parts.slice(1).join('|').trim();
    var cap = caption ? '<figcaption>' + inline(caption) + '</figcaption>' : '';
    var player;
    if (kind === 'youtube') {
      var m = src.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{6,20})/) || src.match(/^([\w-]{6,20})$/);
      if (!m) return '<p class="media-missing">YouTube: ' + esc(src) + '</p>';
      player = '<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + m[1] +
        '" title="' + esc(caption || 'YouTube video') + '" loading="lazy" allowfullscreen ' +
        'allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"></iframe></div>';
    } else {
      if (!safe(src)) return '';
      player = kind === 'audio'
        ? '<audio controls preload="none" src="' + esc(src) + '"></audio>'
        : '<video controls preload="metadata" src="' + esc(src) + '"></video>';
    }
    return '<figure class="media">' + player + cap + '</figure>';
  }

  function splitRow(line) {
    var cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|');
    return cells.map(function (c) { return c.trim(); });
  }

  function render(markdown, opts) {
    opts = opts || {};
    var lines = String(markdown).replace(/\r\n?/g, '\n').split('\n');
    var out = [], para = [], heads = [], hn = 0, i = 0;

    function flush() {
      if (!para.length) return;
      var text = para.join(' ');
      var m = text.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"(.*?)")?\)$/);
      if (m && safe(m[2])) out.push(figure(m[2], m[1], m[3]));
      else out.push('<p>' + inline(text) + '</p>');
      para = [];
    }

    while (i < lines.length) {
      var line = lines[i];
      var m;

      if (/^```/.test(line)) {
        flush();
        var code = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i])) { code.push(lines[i]); i++; }
        i++;
        out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>');
        continue;
      }
      if (!line.trim()) { flush(); i++; continue; }

      if ((m = line.match(/^(#{1,4})\s+(.*?)\s*#*\s*$/))) {
        flush();
        var level = m[1].length + 1;
        var id = 'sec-' + (++hn);
        if (level === 2) heads.push({ id: id, text: m[2] });
        out.push('<h' + level + ' id="' + id + '">' + inline(m[2]) + '</h' + level + '>');
        i++; continue;
      }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { flush(); out.push('<hr>'); i++; continue; }

      if ((m = line.match(/^\{\{\s*(audio|video|youtube)\s*:\s*(.+?)\s*\}\}\s*$/i))) {
        flush(); out.push(media(m[1].toLowerCase(), m[2])); i++; continue;
      }

      if (/^\s*>/.test(line)) {
        flush();
        var quote = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) { quote.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
        out.push('<blockquote><p>' + inline(quote.join(' ')) + '</p></blockquote>');
        continue;
      }

      if (/^\s*(?:[-*+]|\d+[.)])\s+/.test(line)) {
        flush();
        var ordered = /^\s*\d/.test(line);
        var items = [];
        while (i < lines.length && /^\s*(?:[-*+]|\d+[.)])\s+/.test(lines[i])) {
          items.push('<li>' + inline(lines[i].replace(/^\s*(?:[-*+]|\d+[.)])\s+/, '')) + '</li>');
          i++;
        }
        out.push((ordered ? '<ol>' : '<ul>') + items.join('') + (ordered ? '</ol>' : '</ul>'));
        continue;
      }

      if (line.indexOf('|') !== -1 && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(lines[i + 1])) {
        flush();
        var head = splitRow(line);
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') !== -1) { rows.push(splitRow(lines[i])); i++; }
        out.push('<div class="table-wrap"><table><thead><tr>' + head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + rows.map(function (r) {
            return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
          }).join('') + '</tbody></table></div>');
        continue;
      }

      para.push(line.trim());
      i++;
    }
    flush();

    var toc = '';
    if (opts.toc && heads.length >= 3) {
      toc = '<nav class="toc" aria-label="' + esc(opts.tocLabel || 'Contents') + '"><strong>' + esc(opts.tocLabel || 'Contents') + '</strong><ol>' +
        heads.map(function (h) { return '<li><button type="button" class="linklike" data-scroll="' + h.id + '">' + inline(h.text) + '</button></li>'; }).join('') +
        '</ol></nav>';
    }
    return toc + out.join('\n');
  }

  return { render: render };
})();
