// Kho dữ liệu và bộ tra cứu dùng chung của tiện ích.
// Dữ liệu được đọc thẳng từ các tệp JSON đóng gói kèm tiện ích. Không sao chép vào
// chrome.storage.local: kho thuật ngữ đã vượt hạn mức 10 MB nên thao tác ghi luôn thất bại.
(function (root) {
  'use strict';

  let loading = null;

  function buildLexicon(terms, acronyms, awl, searchIndex) {
    return {
      terms: terms.terms || [],
      acronyms: acronyms.acronyms || {},
      awl: awl.words || {},
      searchIndex: searchIndex.terms || []
    };
  }

  // Nạp một lần cho mỗi vòng đời của trang/service worker; nếu lỗi thì lần gọi sau thử lại.
  function loadLexicon() {
    if (!loading) {
      const read = (file) =>
        fetch(chrome.runtime.getURL(`data/${file}`)).then((res) => {
          if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
          return res.json();
        });
      loading = Promise.all([
        read('methodology_terms.json'),
        read('acronyms.json'),
        read('awl_vocabulary.json'),
        read('search_index.json')
      ])
        .then((files) => buildLexicon(...files))
        .catch((err) => {
          loading = null;
          throw err;
        });
    }
    return loading;
  }

  // Tra cứu theo tầng: từ viết tắt, thuật ngữ, AWL, chỉ mục tổng, câu, dự phòng.
  function lookup(lexicon, query) {
    const qLower = query.toLowerCase();
    const qUpper = query.toUpperCase();
    const { terms, acronyms, awl, searchIndex } = lexicon;

    // Tầng 1: Từ viết tắt (PLS-SEM, AVE, HTMT, VIF, CMB...)
    if (Object.hasOwn(acronyms, qUpper)) {
      return { type: 'acronym', data: { acronym: qUpper, ...acronyms[qUpper] } };
    }

    // Tầng 2: Thuật ngữ phương pháp
    const exactTerm = terms.find(
      (t) => t.term.toLowerCase() === qLower || t.id === qLower || (t.vietnamese && t.vietnamese.toLowerCase() === qLower)
    );
    if (exactTerm) {
      return { type: 'methodology', data: exactTerm, source: sourceLabel(exactTerm.apa_reference) };
    }

    const partialTerm = terms.find((t) => {
      const termLower = t.term.toLowerCase();
      return termLower.includes(qLower) || qLower.includes(termLower);
    });
    if (partialTerm && Math.abs(partialTerm.term.length - qLower.length) <= 5) {
      return { type: 'methodology', data: partialTerm, source: sourceLabel(partialTerm.apa_reference) };
    }

    // Tầng 3: Từ vựng học thuật AWL
    if (Object.hasOwn(awl, qLower)) {
      return { type: 'awl', data: { word: query, ...awl[qLower] } };
    }

    // Tầng 3b: Chỉ mục tìm kiếm tổng
    const indexMatch = searchIndex.find(
      (t) => t.term.toLowerCase() === qLower || (t.vietnamese && t.vietnamese.toLowerCase().includes(qLower))
    );
    if (indexMatch) {
      return { type: 'search_index', data: indexMatch };
    }

    // Tầng 4: Câu / mệnh đề
    if (query.split(/\s+/).length >= 5) {
      return { type: 'sentence', data: { original: query } };
    }

    return { type: 'fallback', data: { query } };
  }

  // Rút gọn trích dẫn APA thành "Tác giả (năm)" để ghi nguồn trên thẻ tra cứu.
  function sourceLabel(apaReference) {
    const match = (apaReference || '').match(/^(.*?)\s*\((\d{4}|n\.d\.)/s);
    if (!match) return '';
    const authors = match[1].replace(/\s*\((?:Eds?|Hrsg)\.\)\.?$/, '').trim();
    const surnames = [...authors.matchAll(/([^,&]+?),\s*\p{Lu}[\p{L}'’]{0,2}\.(?:[\s-]?\p{Lu}[\p{L}'’]{0,2}\.)*/gu)].map((m) =>
      m[1].replace(/^[\s.…]+/, '').trim()
    );
    const isEtAl = /\.\.\.|…|et al/.test(authors);
    let name;
    if (surnames.length === 0) name = authors.replace(/\.$/, '');
    else if (surnames.length > 2 || isEtAl) name = `${surnames[0]} et al.`;
    else name = surnames.join(' & ');
    return name ? `${name} (${match[2]})` : '';
  }

  // Thuật ngữ có trên kho trực tuyến nhưng chưa có trong bản đang cài.
  function newTerms(localIndex, remoteIndex) {
    const known = new Set(localIndex.map((t) => t.slug));
    return remoteIndex.filter((t) => t.slug && !known.has(t.slug));
  }

  const api = { buildLexicon, loadLexicon, lookup, sourceLabel, newTerms };
  root.ResearchLexicon = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : globalThis);
