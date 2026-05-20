// 2CCX / 2CC Award SVG Renderer
// Stylized recreation of the Two Comma Club X plaque (silver platinum-record X on black).
window.renderAward = function(type = '2CCX', size = 220) {
  // type: '2CCX' ($10M), '2CC' ($1M)
  const config = {
    '2CCX': { letter: 'X', amount: '10,000,000', tier: 'EIGHT FIGURE CLUB', subtitle: 'Ten Million Dollars' },
    '2CC':  { letter: '',  amount: '1,000,000',  tier: 'SEVEN FIGURE CLUB', subtitle: 'One Million Dollars' }
  };
  const c = config[type] || config['2CCX'];
  return `
    <svg width="${size}" height="${Math.round(size * 1.28)}" viewBox="0 0 280 360" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="plaque-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1a1a1a"/>
          <stop offset="100%" stop-color="#000"/>
        </linearGradient>
        <linearGradient id="frame-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e8e8e8"/>
          <stop offset="50%" stop-color="#b8b8b8"/>
          <stop offset="100%" stop-color="#8a8a8a"/>
        </linearGradient>
        <radialGradient id="record-gradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="25%" stop-color="#e0e0e0"/>
          <stop offset="60%" stop-color="#a8a8a8"/>
          <stop offset="100%" stop-color="#707070"/>
        </radialGradient>
        <filter id="emboss" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1"/>
          <feOffset dx="0" dy="1" result="offsetblur"/>
          <feFlood flood-color="#000" flood-opacity="0.6"/>
          <feComposite in2="offsetblur" operator="in"/>
          <feMerge>
            <feMergeNode/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Frame (silver outer + bevel) -->
      <rect x="0" y="0" width="280" height="360" rx="2" fill="url(#frame-grad)"/>
      <rect x="6" y="6" width="268" height="348" rx="1" fill="#1a1a1a"/>

      <!-- Black plaque interior -->
      <rect x="20" y="20" width="240" height="320" fill="url(#plaque-bg)"/>

      <!-- Decorative double inner border -->
      <rect x="28" y="28" width="224" height="304" fill="none" stroke="#b8b8b8" stroke-width="0.8" opacity="0.65"/>
      <rect x="34" y="34" width="212" height="292" fill="none" stroke="#b8b8b8" stroke-width="0.4" opacity="0.45"/>

      <!-- Hero: large platinum record with X letter -->
      <g transform="translate(140, 110)">
        <!-- Vinyl record disc -->
        <circle cx="0" cy="0" r="58" fill="url(#record-gradient)"/>
        <!-- Record grooves -->
        <circle cx="0" cy="0" r="56" fill="none" stroke="#7a7a7a" stroke-width="0.3" opacity="0.5"/>
        <circle cx="0" cy="0" r="48" fill="none" stroke="#7a7a7a" stroke-width="0.3" opacity="0.5"/>
        <circle cx="0" cy="0" r="40" fill="none" stroke="#7a7a7a" stroke-width="0.3" opacity="0.5"/>
        <circle cx="0" cy="0" r="32" fill="none" stroke="#7a7a7a" stroke-width="0.3" opacity="0.5"/>
        <!-- Big letter -->
        <text x="0" y="0" text-anchor="middle" dominant-baseline="central"
              font-family="Georgia, serif" font-weight="900" font-size="80"
              fill="#1a1a1a" filter="url(#emboss)">${c.letter}</text>
        <!-- Center label -->
        <circle cx="0" cy="0" r="18" fill="#1a1a1a"/>
        <circle cx="0" cy="0" r="17" fill="none" stroke="#b8b8b8" stroke-width="0.5"/>
        <text x="0" y="-7" text-anchor="middle" font-family="serif" font-size="3.2" fill="#b8b8b8" letter-spacing="0.5">TWO COMMA</text>
        <text x="0" y="-3" text-anchor="middle" font-family="serif" font-size="3.2" fill="#b8b8b8" letter-spacing="0.5">CLUB X</text>
        <circle cx="0" cy="1" r="1" fill="#b8b8b8"/>
        <text x="0" y="6" text-anchor="middle" font-family="serif" font-size="2.8" fill="#b8b8b8" letter-spacing="0.4">${c.subtitle.toUpperCase()}</text>
      </g>

      <!-- $10,000,000 row of platinum mini-records -->
      <g transform="translate(140, 215)">
        ${(() => {
          const digits = c.amount.split('');
          const startX = -(digits.length * 14) / 2 + 7;
          return digits.map((d, i) => {
            const x = startX + i * 14;
            if (d === ',') {
              return `<text x="${x}" y="9" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="20" fill="#b8b8b8">,</text>`;
            }
            return `
              <circle cx="${x}" cy="0" r="6.5" fill="url(#record-gradient)"/>
              <circle cx="${x}" cy="0" r="6" fill="none" stroke="#7a7a7a" stroke-width="0.2" opacity="0.55"/>
              <text x="${x}" y="0" text-anchor="middle" dominant-baseline="central"
                    font-family="Georgia, serif" font-weight="900" font-size="9" fill="#1a1a1a">${d}</text>`;
          }).join('');
        })()}
      </g>

      <!-- Subtitle text -->
      <text x="140" y="248" text-anchor="middle" font-family="Georgia, serif" font-size="7" fill="#b8b8b8" letter-spacing="1.2">MEMBERSHIP INTO THE ${c.tier}</text>
      <text x="140" y="259" text-anchor="middle" font-family="Georgia, serif" font-size="6.2" fill="#a0a0a0" letter-spacing="0.8">FOR EARNING OVER $${c.amount} THROUGH A SINGLE FUNNEL</text>

      <!-- Nameplate -->
      <rect x="56" y="278" width="168" height="48" fill="#0c0c0c" stroke="#b8b8b8" stroke-width="0.6"/>
      <rect x="60" y="282" width="160" height="40" fill="none" stroke="#888" stroke-width="0.3"/>
      <text x="140" y="298" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="11" fill="#e0e0e0" letter-spacing="1.5">ATOMIC FUNNELS</text>
      <line x1="80" y1="304" x2="200" y2="304" stroke="#888" stroke-width="0.3"/>
      <text x="140" y="313" text-anchor="middle" font-family="Georgia, serif" font-size="6.5" fill="#a8a8a8" letter-spacing="2">JON PRESTON</text>
      <text x="140" y="319" text-anchor="middle" font-family="Georgia, serif" font-size="5.5" fill="#888" letter-spacing="1.8">${new Date().getFullYear()}</text>
    </svg>
  `;
};
