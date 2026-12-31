// Background Service Worker for Research Methodology Lexicon
importScripts('lexicon-store.js');

// Bản sao từ điển mà các phiên bản cũ từng ghi vào storage; không còn được dùng.
const LEGACY_CACHE_KEYS = ['cached_methodology_terms', 'cached_acronyms', 'cached_awl', 'cached_search_index'];

chrome.runtime.onInstalled.addListener(async (details) => {
  console.log('[Research Lexicon] Extension installed/updated:', details.reason);

  await chrome.storage.local.remove(LEGACY_CACHE_KEYS);

  // Initialize default user settings if not present
  const defaults = {
    trigger_mode: 'pin', // 'pin' (floating icon), 'auto' (instant popup), 'alt' (hold Alt key)
    show_pronunciation: true,
    font_size: 'normal',
    data_version: '1.0.0',
    last_sync_time: new Date().toISOString()
  };
  const current = await chrome.storage.local.get(Object.keys(defaults));
  const missing = Object.fromEntries(Object.entries(defaults).filter(([key]) => current[key] === undefined));
  if (Object.keys(missing).length > 0) {
    await chrome.storage.local.set(missing);
  }
});

// Content script chạy trên mọi trang nên chỉ gửi truy vấn sang đây, không tự nạp kho 13 MB.
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || message.type !== 'lexicon-lookup' || typeof message.query !== 'string') return false;

  ResearchLexicon.loadLexicon()
    .then((lexicon) => sendResponse({ result: ResearchLexicon.lookup(lexicon, message.query) }))
    .catch((err) => {
      console.error('[Research Lexicon] Lookup failed:', err);
      sendResponse({ error: String(err) });
    });
  return true; // trả lời bất đồng bộ
});
