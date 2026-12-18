const SAMPLE_PORTRAIT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3b2f2a"/>
      <stop offset="50%" stop-color="#6b584d"/>
      <stop offset="100%" stop-color="#2c2421"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="48%">
      <stop offset="0%" stop-color="#f7d5bf" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#2c2421" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1b1412"/>
      <stop offset="100%" stop-color="#382924"/>
    </linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fde4d8"/>
      <stop offset="100%" stop-color="#f1c5b1"/>
    </linearGradient>
    <linearGradient id="shirt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7c8773"/>
      <stop offset="100%" stop-color="#5d6655"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg)"/>
  <rect width="400" height="400" fill="url(#glow)"/>
  <!-- Back hair -->
  <path d="M110 155 C106 85 150 48 200 48 C250 48 294 85 290 155 L298 320 L102 320 Z" fill="url(#hair)"/>
  <!-- Shoulders / top -->
  <path d="M84 400 C92 315 138 282 200 282 C262 282 308 315 316 400 Z" fill="url(#shirt)"/>
  <!-- Neck -->
  <rect x="176" y="232" width="48" height="68" rx="22" fill="#ecc0ab"/>
  <!-- Face -->
  <path d="M138 148 C138 100 166 78 200 78 C234 78 262 100 262 148 C262 198 232 246 200 246 C168 246 138 198 138 148 Z" fill="url(#skin)"/>
  <!-- Soft blush -->
  <ellipse cx="163" cy="184" rx="14" ry="8" fill="#ea8f86" opacity="0.28"/>
  <ellipse cx="237" cy="184" rx="14" ry="8" fill="#ea8f86" opacity="0.28"/>
  <!-- Eyes -->
  <ellipse cx="172" cy="158" rx="9" ry="6" fill="#231917"/>
  <ellipse cx="228" cy="158" rx="9" ry="6" fill="#231917"/>
  <circle cx="174" cy="156" r="2.2" fill="#ffffff"/>
  <circle cx="230" cy="156" r="2.2" fill="#ffffff"/>
  <!-- Brows -->
  <path d="M158 143 Q172 138 184 143" stroke="#2c201d" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M216 143 Q228 138 242 143" stroke="#2c201d" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <!-- Nose -->
  <path d="M200 162 L197 183 Q200 186 204 183" stroke="#d59c87" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <!-- Lips -->
  <path d="M185 206 Q200 214 215 206 Q200 218 185 206 Z" fill="#d96b64"/>
  <path d="M187 206 Q200 201 213 206" stroke="#c85a53" stroke-width="2" fill="none" stroke-linecap="round"/>
  <!-- Front bangs / hair strands -->
  <path d="M128 164 C132 104 162 66 200 66 C238 66 268 104 272 164 C264 126 244 102 212 96 C192 108 168 110 144 126 C136 138 132 150 128 164 Z" fill="url(#hair)"/>
  <!-- Subtle earphone cords like portrait -->
  <path d="M142 184 Q146 250 164 316" stroke="#f4f4f5" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85"/>
  <path d="M258 184 Q254 250 236 316" stroke="#f4f4f5" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85"/>
</svg>
`;

export const SAMPLE_PORTRAIT_DATA_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  SAMPLE_PORTRAIT_SVG.trim(),
)}`;
