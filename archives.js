/* Audio archive: no media request until the visitor explicitly asks to listen. */
(() => {
  'use strict';
  const content = window.PORTFOLIO_CONTENT;
  if (!content) return;
  const $ = selector => document.querySelector(selector);
  let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'fr';
  const audioFiles = [
    'podcast_notebooklm_deep_dive.m4a',
    'Bâtir_une_IA_souveraine_sans_hallucinations.m4a',
    'IA_sans_cloud_du_BTP_au_Sahel.m4a',
    'L’IA_souveraine_et_déterministe_sans_cloud.m4a',
    'Offline_AI_for_African_Construction_and_Health.m4a',
    'Sovereign_AI_for_air-gapped_aviation_security.m4a'
  ];
  const audio = $('#archive-player');
  const select = $('#audio-select');
  const status = $('.audio-status');
  function render(nextLang, updateUrl = false) {
    lang = nextLang;
    const ui = content[lang].ui;
    document.documentElement.lang = lang;
    document.title = ui.archive_page_title;
    $('meta[name="description"]').content = ui.archive_page_description;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (ui[el.dataset.i18n] !== undefined) el.textContent = ui[el.dataset.i18n];
    });
    document.querySelectorAll('[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
    document.querySelectorAll('[data-portfolio-link]').forEach(link => { link.href = 'index.html?lang=' + lang; });
    audio.setAttribute('aria-label', lang === 'fr' ? 'Synthèse audio NotebookLM' : 'NotebookLM audio summary');
    status.textContent = '';
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => render(button.dataset.lang, true)));
  $('#load-track').addEventListener('click', async () => {
    const selected = audioFiles[Number(select.value)];
    const nextSrc = 'assets/audio/' + encodeURIComponent(selected);
    if (audio.getAttribute('src') !== nextSrc) {
      audio.src = nextSrc;
      audio.load();
    }
    status.textContent = '';
    try { await audio.play(); } catch { /* Native controls remain available if playback is blocked. */ }
  });
  select.addEventListener('change', () => {
    audio.pause();
    audio.removeAttribute('src');
    status.textContent = '';
  });
  audio.addEventListener('error', () => { status.textContent = content[lang].ui.audio_error; });
  $('#year').textContent = new Date().getFullYear();
  render(lang);
})();
