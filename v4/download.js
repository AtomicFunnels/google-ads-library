// download.js — high-resolution JPEG export + bulk ZIP for Atomic Funnels Ad Library
// Uses html2canvas-pro + JSZip (loaded via CDN in index.html)
//
// Per-ad: capture .ad root at 2x DPR → JPEG blob → file download
// Bulk:   iterate every (ratio × archetype × headshot) → render → capture → zip with folder structure

(function () {
  const RATIO_PIXELS = {
    '1.91:1': '1200x628',
    '1:1':    '600x600',
    '4:5':    '960x1200',
    '9:16':   '1080x1920'
  };

  const ALL_RATIOS = ['1.91:1', '1:1', '4:5', '9:16'];

  // Wait for iframe contentDocument to be ready, fonts loaded, images loaded
  async function waitForIframeReady(iframe, timeoutMs = 6000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      try {
        const doc = iframe.contentDocument;
        const root = doc?.querySelector('.ad');
        if (root && doc.readyState === 'complete') {
          // Wait for fonts
          try { await doc.fonts?.ready; } catch (e) {}
          // Wait for images
          const imgs = Array.from(doc.images || []);
          await Promise.all(imgs.map(img => {
            if (img.complete && img.naturalWidth > 0) return Promise.resolve();
            return new Promise(res => {
              img.addEventListener('load', res, { once: true });
              img.addEventListener('error', res, { once: true });
            });
          }));
          // Tiny extra paint delay
          await new Promise(r => setTimeout(r, 80));
          return root;
        }
      } catch (e) {}
      await new Promise(r => setTimeout(r, 60));
    }
    return null;
  }

  // Capture an .ad root element to a JPEG blob at the requested DPR
  async function captureAdToJpeg(adRoot, dpr = 2, quality = 0.95) {
    const w = adRoot.offsetWidth;
    const h = adRoot.offsetHeight;
    const canvas = await html2canvas(adRoot, {
      scale: dpr,
      useCORS: true,
      backgroundColor: null,
      logging: false,
      width: w,
      height: h,
      windowWidth: w,
      windowHeight: h,
      foreignObjectRendering: false
    });
    return new Promise(resolve => {
      canvas.toBlob(b => resolve(b), 'image/jpeg', quality);
    });
  }

  function safeName(s) {
    return String(s).replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function buildFilename(archetype, ratio, headshot, idx) {
    const px = RATIO_PIXELS[ratio] || safeName(ratio);
    const headstub = safeName(String(headshot).slice(0, 8));
    return `${px}/${archetype}/${archetype}-${headstub}-${String(idx).padStart(2, '0')}.jpg`;
  }

  // Click handler for the single-ad download button
  window.downloadOneAd = async function (btn) {
    const card = btn.closest('.ad-card');
    if (!card) return;
    const iframe = card.querySelector('iframe');
    const meta = card.dataset;
    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = 'CAPTURING…';
    try {
      const adRoot = await waitForIframeReady(iframe);
      if (!adRoot) throw new Error('Ad not loaded');
      const blob = await captureAdToJpeg(adRoot, 2, 0.95);
      const fname = buildFilename(meta.archetype, meta.ratio, meta.headshot, meta.idx || 0)
        .replace(/\//g, '_');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      btn.textContent = 'DONE ✓';
      setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 1400);
    } catch (e) {
      console.error(e);
      btn.textContent = 'ERROR';
      setTimeout(() => { btn.textContent = originalText; btn.disabled = false; }, 1800);
    }
  };

  // Bulk download — iterate every ratio + capture every visible iframe, zip with folder structure
  window.downloadAllAds = async function (opts = {}) {
    const dpr = opts.dpr || 2;
    const quality = opts.quality || 0.95;
    const ratios = opts.ratios || ALL_RATIOS;
    const headshotMode = document.getElementById('headshot-mode').value;
    const archetypeFilter = document.getElementById('archetype-filter').value;

    // UI progress
    const overlay = ensureProgressOverlay();
    overlay.show();
    overlay.update({ phase: 'Preparing…', current: 0, total: 0 });

    const zip = new JSZip();
    let totalCaptured = 0;
    let totalErrors = 0;
    let plannedTotal = 0;

    // Pre-compute planned total
    const headshotCount = (function () {
      if (headshotMode === '6') return 6;
      if (headshotMode === '12') return 12;
      if (headshotMode === 'formal') return 5;
      if (headshotMode === 'casual') return 8;
      return window.HEADSHOTS?.length || 24;
    })();
    const archetypeCount = archetypeFilter === 'all' ? 7 : 1;
    plannedTotal = ratios.length * archetypeCount * headshotCount;

    overlay.update({ phase: 'Rendering ads…', current: 0, total: plannedTotal });

    const ratioSelect = document.getElementById('ratio-filter');
    const originalRatio = ratioSelect.value;

    try {
      for (const ratio of ratios) {
        ratioSelect.value = ratio;
        ratioSelect.dispatchEvent(new Event('change'));
        // Wait for gallery to re-render
        await new Promise(r => setTimeout(r, 400));

        const cards = Array.from(document.querySelectorAll('.ad-card'));
        for (let i = 0; i < cards.length; i++) {
          const card = cards[i];
          const iframe = card.querySelector('iframe');
          const meta = card.dataset;
          try {
            const adRoot = await waitForIframeReady(iframe, 8000);
            if (!adRoot) {
              totalErrors++;
              continue;
            }
            const blob = await captureAdToJpeg(adRoot, dpr, quality);
            if (!blob) {
              totalErrors++;
              continue;
            }
            const fname = buildFilename(meta.archetype, ratio, meta.headshot, i);
            zip.file(fname, blob);
            totalCaptured++;
            overlay.update({
              phase: `Capturing ${ratio} · ${meta.archetype || ''}`,
              current: totalCaptured,
              total: plannedTotal,
              errors: totalErrors
            });
          } catch (e) {
            console.warn('Capture failed:', e);
            totalErrors++;
          }
        }
      }

      overlay.update({ phase: 'Building ZIP…', current: totalCaptured, total: plannedTotal, errors: totalErrors });
      const zipBlob = await zip.generateAsync(
        { type: 'blob', compression: 'STORE' },  // STORE: JPEGs already compressed
        m => {
          overlay.update({
            phase: 'Building ZIP…',
            current: totalCaptured,
            total: plannedTotal,
            errors: totalErrors,
            zipPct: m.percent.toFixed(0)
          });
        }
      );
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url; a.download = `atomic-funnels-ads-${stamp}.zip`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      overlay.update({
        phase: `Complete — ${totalCaptured} ads zipped${totalErrors ? `, ${totalErrors} errors` : ''}`,
        current: totalCaptured, total: plannedTotal, done: true, errors: totalErrors
      });
      setTimeout(() => overlay.hide(), 3200);
    } catch (e) {
      console.error('Bulk download failed:', e);
      overlay.update({ phase: 'Error — see console', done: true, errors: totalErrors + 1 });
      setTimeout(() => overlay.hide(), 3200);
    } finally {
      // Restore original ratio
      ratioSelect.value = originalRatio;
      ratioSelect.dispatchEvent(new Event('change'));
    }
  };

  // Progress overlay
  function ensureProgressOverlay() {
    let el = document.getElementById('dl-progress');
    if (el) return overlayApi(el);

    el = document.createElement('div');
    el.id = 'dl-progress';
    el.innerHTML = `
      <div class="dl-progress-card">
        <div class="dl-progress-title">Exporting ad library</div>
        <div class="dl-progress-phase" id="dl-phase">Preparing…</div>
        <div class="dl-progress-bar-wrap"><div class="dl-progress-bar" id="dl-bar"></div></div>
        <div class="dl-progress-stats" id="dl-stats">0 / 0</div>
        <div class="dl-progress-note">Keep this tab open & focused for best capture quality.</div>
      </div>
    `;
    document.body.appendChild(el);
    return overlayApi(el);
  }
  function overlayApi(el) {
    return {
      show: () => { el.style.display = 'flex'; },
      hide: () => { el.style.display = 'none'; },
      update: ({ phase, current, total, errors, zipPct, done }) => {
        const phEl = el.querySelector('#dl-phase');
        const bar = el.querySelector('#dl-bar');
        const st = el.querySelector('#dl-stats');
        if (phase) phEl.textContent = phase;
        if (total > 0) {
          const pct = Math.min(100, Math.round((current / total) * 100));
          bar.style.width = pct + '%';
          st.textContent = `${current} / ${total} ads${errors ? ` · ${errors} errors` : ''}${zipPct ? ` · zip ${zipPct}%` : ''}`;
        }
        if (done) bar.style.background = 'linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)';
      }
    };
  }

  // Inject CSS for progress overlay + download buttons
  const style = document.createElement('style');
  style.textContent = `
    #dl-progress {
      display: none; position: fixed; inset: 0; z-index: 9999;
      background: rgba(5,4,24,0.86); backdrop-filter: blur(8px);
      align-items: center; justify-content: center;
      font-family: 'Inter', system-ui, sans-serif;
    }
    .dl-progress-card {
      background: #0f0c28; border: 1px solid rgba(34,211,238,0.35);
      border-radius: 10px; padding: 28px 32px; min-width: 420px; max-width: 560px;
      box-shadow: 0 30px 80px rgba(0,0,0,0.6);
    }
    .dl-progress-title { color: #22d3ee; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 800; }
    .dl-progress-phase { color: #f4f4f0; font-size: 18px; font-weight: 700; margin: 10px 0 14px; }
    .dl-progress-bar-wrap { width: 100%; height: 8px; border-radius: 4px; background: #1a1635; overflow: hidden; }
    .dl-progress-bar {
      width: 0%; height: 100%;
      background: linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%);
      transition: width 0.3s ease;
    }
    .dl-progress-stats { color: rgba(255,255,255,0.65); font-size: 12px; margin-top: 8px; font-variant-numeric: tabular-nums; }
    .dl-progress-note { color: rgba(255,255,255,0.40); font-size: 11px; margin-top: 10px; }

    .dl-btn {
      background: linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%);
      color: #fff !important; text-decoration: none;
      border: 0; border-radius: 4px; padding: 4px 9px;
      font-size: 10px; letter-spacing: 0.10em; text-transform: uppercase; font-weight: 800;
      cursor: pointer; font-family: inherit;
    }
    .dl-btn:hover { filter: brightness(1.12); }
    .dl-btn:disabled { opacity: 0.55; cursor: wait; }
    .dl-btn-bulk {
      background: linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%);
      color: #fff !important; border: 0;
      padding: 8px 16px; border-radius: 5px;
      font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
      cursor: pointer; font-family: inherit;
      box-shadow: 0 6px 18px rgba(139,92,246,0.40);
    }
    .dl-btn-bulk:hover { filter: brightness(1.10); transform: translateY(-1px); }
    .dl-btn-bulk:disabled { opacity: 0.5; cursor: wait; transform: none; }
  `;
  document.head.appendChild(style);
})();
