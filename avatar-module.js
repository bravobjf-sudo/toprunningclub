// Top Running Club - Pixar-inspired 2.5D Shaded Avatar Module (Male & Female)
// Lightweight, zero-dependency, exports PNG DataURL + compact JSON config for Supabase/localStorage.

export const DEFAULT_AVATAR_CONFIG = {
  gender: "M", // "M" | "F"
  skin: "#c68642",
  hairColor: "#1a1a1a",
  hairStyle: "short", // M: short, fade, curly | F: ponytail, bun, curly, braids
  eyeColor: "#3b2314",
  lipColor: "#c96f6b",
  topStyle: "singlet", // singlet, hoodie, jacket
  topColor: "#00a8ff",
  shortsColor: "#0f172a",
  shoeColor: "#ff6b00",
  capStyle: "cap", // none, cap, visor
  capColor: "#1e293b",
  glasses: "no", // no, yes
  watch: "yes" // yes, no
};

export const PALETTES = {
  skin: ["#f5d0b5", "#f1c27d", "#e0ac69", "#c68642", "#9e6238", "#6f4225", "#4a2a16"],
  hair: ["#1a1a1a", "#3b2314", "#6b3e26", "#a6633c", "#d97706", "#64748b", "#991b1b"],
  eyes: ["#3b2314", "#1f2937", "#0369a1", "#15803d", "#78350f"],
  clothes: ["#00a8ff", "#ff6b00", "#ff2e4c", "#10b981", "#1e293b", "#6366f1", "#f8fafc", "#eab308"]
};

export function renderPixarStyleSVG(cfg = {}) {
  const c = { ...DEFAULT_AVATAR_CONFIG, ...cfg };
  const isF = c.gender === "F";

  const hairBack = isF
    ? (c.hairStyle === "ponytail"
      ? `<path d="M126 56 C154 44, 168 78, 154 114 C146 98, 140 78, 124 72 Z" fill="${c.hairColor}" />`
      : c.hairStyle === "curly"
      ? `<circle cx="94" cy="70" r="28" fill="${c.hairColor}" /><circle cx="126" cy="70" r="28" fill="${c.hairColor}" />`
      : c.hairStyle === "bun"
      ? `<circle cx="110" cy="30" r="18" fill="${c.hairColor}" />`
      : `<path d="M84 68 L80 122 L92 122 L96 72 Z M124 68 L128 122 L140 122 L134 72 Z" fill="${c.hairColor}" />`)
    : "";

  const hairFront = c.capStyle !== "cap"
    ? `<path d="M82 64 C84 36, 136 36, 138 64 C132 50, 88 50, 82 64 Z" fill="${c.hairColor}" />`
    : "";

  const capSvg = c.capStyle === "cap"
    ? `<g>
         <path d="M78 58 C80 28, 140 28, 142 58 Z" fill="${c.capColor}" />
         <path d="M84 55 L146 60 C148 66, 100 68, 82 62 Z" fill="#090d16" opacity="0.92" />
         <text x="110" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff" opacity="0.9">TRC</text>
       </g>`
    : c.capStyle === "visor"
    ? `<g>
         <path d="M78 56 L142 56 L140 48 L80 48 Z" fill="${c.capColor}" />
         <path d="M84 55 L146 62 C140 67, 96 66, 82 60 Z" fill="${c.capColor}" opacity="0.88" />
       </g>`
    : "";

  const glassesSvg = c.glasses === "yes"
    ? `<g>
         <rect x="88" y="64" width="19" height="11" rx="4" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" stroke-width="2" />
         <rect x="113" y="64" width="19" height="11" rx="4" fill="rgba(15,23,42,0.85)" stroke="#38bdf8" stroke-width="2" />
         <line x1="107" y1="68" x2="113" y2="68" stroke="#38bdf8" stroke-width="2" />
       </g>`
    : "";

  const sleevePath = c.topStyle === "singlet"
    ? ""
    : `<path d="M78 106 L60 144 L76 149 L89 120 Z M142 106 L160 144 L144 149 L131 120 Z" fill="${c.topColor}" />`;

  const watchSvg = c.watch === "yes"
    ? `<rect x="56" y="138" width="10" height="14" rx="2" fill="#0f172a" stroke="#00a8ff" stroke-width="1.5" />`
    : "";

  const waistWidth = isF ? 132 : 140;
  const shoulderLeft = isF ? 82 : 76;
  const shoulderRight = isF ? 138 : 144;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 260">
    <defs>
      <radialGradient id="skinGrad" cx="42%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.24" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.22" />
      </radialGradient>
      <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c.topColor}" />
        <stop offset="100%" stop-color="#0b1120" stop-opacity="0.35" />
      </linearGradient>
    </defs>

    <!-- Hair Back -->
    ${hairBack}

    <!-- Arms -->
    <path d="M${shoulderLeft} 106 L60 150" stroke="${c.skin}" stroke-width="${isF ? 13 : 16}" stroke-linecap="round" />
    <path d="M${shoulderRight} 106 L162 146" stroke="${c.skin}" stroke-width="${isF ? 13 : 16}" stroke-linecap="round" />
    ${watchSvg}

    <!-- Legs -->
    <path d="M98 176 L88 226" stroke="${c.skin}" stroke-width="${isF ? 15 : 17}" stroke-linecap="round" />
    <path d="M122 176 L136 220" stroke="${c.skin}" stroke-width="${isF ? 15 : 17}" stroke-linecap="round" />

    <!-- Running Shoes -->
    <path d="M74 226 L102 226 L105 239 L70 239 Z" fill="${c.shoeColor}" />
    <path d="M70 236 L105 236 L105 241 L70 241 Z" fill="#f8fafc" />
    <path d="M122 220 L150 220 L154 233 L118 233 Z" fill="${c.shoeColor}" />
    <path d="M118 230 L154 230 L154 235 L118 235 Z" fill="#f8fafc" />

    <!-- Shorts -->
    <path d="M84 156 L136 156 L140 186 L112 186 L110 174 L108 186 L80 186 Z" fill="${c.shortsColor}" />

    <!-- Torso / Top -->
    <path d="M${shoulderLeft} 104 Q110 96 ${shoulderRight} 104 L${waistWidth} 158 L88 158 Z" fill="${c.topColor}" />
    <path d="M${shoulderLeft} 104 Q110 96 ${shoulderRight} 104 L${waistWidth} 158 L88 158 Z" fill="url(#shirtGrad)" />
    ${c.topStyle === "jacket" || c.topStyle === "hoodie" ? `<line x1="110" y1="102" x2="110" y2="158" stroke="rgba(255,255,255,0.28)" stroke-width="2" />` : ""}
    ${sleevePath}

    <!-- Neck -->
    <rect x="101" y="90" width="18" height="16" rx="6" fill="${c.skin}" />

    <!-- Head -->
    <ellipse cx="110" cy="68" rx="${isF ? 29 : 30}" ry="${isF ? 31 : 32}" fill="${c.skin}" />
    <ellipse cx="110" cy="68" rx="${isF ? 29 : 30}" ry="${isF ? 31 : 32}" fill="url(#skinGrad)" />

    <!-- Ears -->
    <circle cx="${isF ? 80 : 79}" cy="69" r="6" fill="${c.skin}" />
    <circle cx="${isF ? 140 : 141}" cy="69" r="6" fill="${c.skin}" />

    <!-- Eyes (Expressive Pixar-style) -->
    <ellipse cx="97" cy="67" rx="6.5" ry="7.5" fill="#ffffff" />
    <circle cx="97" cy="68" r="4.2" fill="${c.eyeColor}" />
    <circle cx="97" cy="68" r="2.2" fill="#0b0f19" />
    <circle cx="95.5" cy="66" r="1.4" fill="#ffffff" />

    <ellipse cx="123" cy="67" rx="6.5" ry="7.5" fill="#ffffff" />
    <circle cx="123" cy="68" r="4.2" fill="${c.eyeColor}" />
    <circle cx="123" cy="68" r="2.2" fill="#0b0f19" />
    <circle cx="121.5" cy="66" r="1.4" fill="#ffffff" />

    <!-- Eyebrows -->
    <path d="M89 58 Q97 54 104 57" stroke="${c.hairColor}" stroke-width="${isF ? 2.4 : 3.2}" stroke-linecap="round" fill="none" />
    <path d="M116 57 Q123 54 131 58" stroke="${c.hairColor}" stroke-width="${isF ? 2.4 : 3.2}" stroke-linecap="round" fill="none" />

    <!-- Nose -->
    <path d="M110 70 Q113 76 108 79" stroke="rgba(0,0,0,0.22)" stroke-width="2" stroke-linecap="round" fill="none" />

    <!-- Smile / Lips -->
    <path d="M98 84 Q110 92 122 84" stroke="${c.lipColor}" stroke-width="${isF ? 3.2 : 2.5}" stroke-linecap="round" fill="none" />

    ${hairFront}
    ${capSvg}
    ${glassesSvg}
  </svg>`;
}

export function svgToPngDataUrl(svgString, size = 320) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}
