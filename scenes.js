/* ==========================================================================
   Placeholder illustrations (architectural elevations) used until real
   project photos are uploaded. Each scene renders as an inline SVG.
   MAScenes.render("scene:kitchen:after:black:white") -> markup
   MAScenes.render("photos/x.jpg")                    -> <img>
   ========================================================================== */
(function () {
  let uid = 0;
  const FIN = {
    black:  { hw: "#1f1f1d", hi: "#4a4a46" },
    nickel: { hw: "#9fa2a0", hi: "#e1e3e1" },
    copper: { hw: "#a8653a", hi: "#e0a77a" }
  };
  const CAB = {
    white: "#f2f0eb", sage: "#8d9a84", charcoal: "#3a3c37",
    greige: "#cdc5b6", navy: "#2e3949", oak: "#c09a6b"
  };

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }
  function rng(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }
  const R = (x, y, w, h, f, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;

  function wrap(p, label, body, defs = "") {
    return `<svg class="scene" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
<defs>
  <radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".32"/></radialGradient>
  ${defs}
</defs>${body}<rect width="1200" height="800" fill="url(#${p}vig)"/></svg>`;
  }

  /* ---------- shared pieces ---------- */
  function shaker(x, y, w, h, col, hw, pull = "v-right") {
    const s = shade(col, -22), s2 = shade(col, 10);
    let k = R(x, y, w, h, col, `stroke="${s}" stroke-width="2"`) +
      R(x + 13, y + 13, w - 26, h - 26, "none", `stroke="${s}" stroke-width="2"`) +
      `<line x1="${x + 14}" y1="${y + 14}" x2="${x + w - 14}" y2="${y + 14}" stroke="${s2}" stroke-width="2"/>`;
    if (pull === "v-right") k += R(x + w - 26, y + h / 2 - 22, 5, 44, hw, 'rx="2.5"');
    if (pull === "v-left") k += R(x + 21, y + h / 2 - 22, 5, 44, hw, 'rx="2.5"');
    if (pull === "v-right-low") k += R(x + w - 26, y + h - 70, 5, 44, hw, 'rx="2.5"');
    if (pull === "v-left-low") k += R(x + 21, y + h - 70, 5, 44, hw, 'rx="2.5"');
    if (pull === "h") k += R(x + w / 2 - 28, y + 18, 56, 5, hw, 'rx="2.5"');
    return k;
  }
  function cathedral(x, y, w, h, col, missing = false, tilt = 0) {
    if (missing) {
      return R(x, y, w, h, "#2c2117") + R(x + 4, y + h * 0.5, w - 8, 5, "#5a4128") +
        `<rect x="${x + 10}" y="${y + h * 0.5 - 38}" width="22" height="38" fill="#a99a7a"/><rect x="${x + 36}" y="${y + h * 0.5 - 30}" width="30" height="30" fill="#8c7a5c"/>`;
    }
    const s = shade(col, -30), s2 = shade(col, 18);
    const t = tilt ? `transform="rotate(${tilt} ${x + 4} ${y + 4})"` : "";
    return `<g ${t}>` + R(x, y, w, h, col, `stroke="${s}" stroke-width="2"`) +
      `<path d="M${x + 14} ${y + h - 14} V${y + 44} Q${x + w / 2} ${y + 6} ${x + w - 14} ${y + 44} V${y + h - 14} Z" fill="${s2}" stroke="${s}" stroke-width="3"/>` +
      `<circle cx="${x + w - 22}" cy="${y + h - 30}" r="5" fill="#8a6a3a"/>` +
      // wood grain
      `<path d="M${x + 24} ${y + 60} q8 40 0 90 M${x + w - 30} ${y + 70} q-6 40 2 90" stroke="${s}" stroke-opacity=".35" fill="none"/></g>`;
  }
  function planks(p, y0, tones, seed, rowH = 22) {
    const r = rng(seed); let out = "";
    for (let y = y0; y < 800; y += rowH) {
      let x = -r() * 200;
      while (x < 1200) {
        const w = 180 + r() * 220;
        const t = tones[Math.floor(r() * tones.length)];
        out += R(x.toFixed(1), y, w.toFixed(1), rowH, t, `stroke="${shade(tones[0], -26)}" stroke-width="1"`);
        x += w;
      }
    }
    return out + `<rect x="0" y="${y0}" width="1200" height="${800 - y0}" fill="url(#${p}floorlight)"/>`;
  }
  function perspectiveFloor(y0, colA, colB, lines = 16) {
    let out = R(0, y0, 1200, 800 - y0, colA);
    for (let i = -lines; i <= lines; i++) {
      const xb = 600 + i * 95;
      out += `<line x1="${600 + i * 38}" y1="${y0}" x2="${xb}" y2="800" stroke="${colB}" stroke-width="1.5"/>`;
    }
    const r = rng(lines * 7);
    for (let i = 0; i < 26; i++) {
      const y = y0 + 8 + r() * (800 - y0 - 10), x = r() * 1200;
      out += `<line x1="${x}" y1="${y}" x2="${x + 6}" y2="${y + 2}" stroke="${colB}" stroke-width="1.2"/>`;
    }
    return out;
  }
  function stains(seed, n, x0, y0, w, h, col, op = 0.18) {
    const r = rng(seed); let out = "";
    for (let i = 0; i < n; i++) {
      out += `<ellipse cx="${x0 + r() * w}" cy="${y0 + r() * h}" rx="${10 + r() * 46}" ry="${8 + r() * 30}" fill="${col}" opacity="${(op * (0.4 + r())).toFixed(2)}"/>`;
    }
    return out;
  }
  function windowView(p, x, y, w, h, frame, opts = {}) {
    const fw = opts.fw || 12;
    let k = `<clipPath id="${p}win${x}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
    k += R(x, y, w, h, `url(#${p}sky)`);
    k += `<g clip-path="url(#${p}win${x})">
      <ellipse cx="${x + w * 0.25}" cy="${y + h * 0.95}" rx="${w * 0.4}" ry="${h * 0.38}" fill="#7f9277" opacity=".85"/>
      <ellipse cx="${x + w * 0.8}" cy="${y + h}" rx="${w * 0.45}" ry="${h * 0.45}" fill="#6c8065" opacity=".9"/>
      <rect x="${x}" y="${y + h * 0.82}" width="${w}" height="${h}" fill="#9aa889"/>
      <polygon points="${x},${y} ${x + w * 0.35},${y} ${x},${y + h * 0.6}" fill="#fff" opacity=".18"/>
    </g>`;
    if (opts.dirty) k += R(x, y, w, h, "#8b7f5e", 'opacity=".35"');
    k += R(x, y, w, h, "none", `stroke="${frame}" stroke-width="${fw}"`);
    const mx = opts.mullions || 1;
    for (let i = 1; i <= mx; i++) k += R(x + (w * i) / (mx + 1) - 3, y, 6, h, frame);
    if (opts.transom) k += R(x, y + h * 0.3 - 3, w, 6, frame);
    return k;
  }
  const SKY = (p) => `<linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cbd6"/><stop offset="1" stop-color="#eef0e9"/></linearGradient>`;
  const FLOORLIGHT = (p) => `<linearGradient id="${p}floorlight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>`;

  /* ---------- KITCHEN ---------- */
  function kitchen(state, fin = "black", cabKey = "white") {
    const p = "k" + (++uid);
    if (state === "before") return kitchenBefore(p);
    const hw = FIN[fin].hw, hi = FIN[fin].hi, cab = CAB[cabKey] || CAB.white;
    const defs = SKY(p) + FLOORLIGHT(p) + `
      <linearGradient id="${p}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1efea"/><stop offset="1" stop-color="#e3e0d9"/></linearGradient>
      <pattern id="${p}tile" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#f8f7f4"/><path d="M0 .5H64M0 32.5H64M.5 0V32M32.5 32V64" stroke="#d9d6cf" stroke-width="1.6"/></pattern>
      <linearGradient id="${p}steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9bcbb"/><stop offset=".5" stop-color="#e6e8e7"/><stop offset="1" stop-color="#a9acab"/></linearGradient>
      <linearGradient id="${p}glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6df" stop-opacity=".75"/><stop offset="1" stop-color="#fff6df" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}hw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${hw}"/><stop offset=".45" stop-color="${hi}"/><stop offset="1" stop-color="${hw}"/></linearGradient>`;
    let b = R(0, 0, 1200, 800, `url(#${p}wall)`);
    b += R(0, 300, 1200, 175, `url(#${p}tile)`);
    // window
    b += windowView(p, 505, 120, 190, 250, "#262724", { fw: 12, mullions: 1 });
    b += R(492, 368, 216, 10, "#f4f3ef");
    // uppers
    [[60, 128], [188, 128], [316, 128]].forEach(([x, w]) => (b += shaker(x, 100, w, 205, cab, hw, x === 316 ? "v-left-low" : "v-right-low")));
    [[750, 100], [1030, 112]].forEach(([x, w]) => (b += shaker(x, 100, w, 205, cab, hw, x === 750 ? "v-right-low" : "v-left-low")));
    b += R(52, 92, 1096, 12, shade(cab, -8)); // crown
    // hood
    b += `<path d="M872 0 H1008 V170 L1024 260 H856 L872 170 Z" fill="#f4f2ee" stroke="#d8d4cc" stroke-width="2"/>`;
    b += R(856, 248, 168, 14, `url(#${p}hw)`);
    b += R(856, 262, 168, 40, "#e9e6e0");
    // under-cabinet glow
    b += R(60, 305, 384, 70, `url(#${p}glow)`) + R(750, 305, 392, 70, `url(#${p}glow)`);
    b += `<polygon points="505,370 695,370 900,760 300,760" fill="url(#${p}beam)"/>`;
    // counter
    b += R(40, 470, 1120, 22, "#f6f5f2", 'stroke="#d6d3cc" stroke-width="2"');
    b += `<path d="M120 476 q60 6 120 -2 t140 4 M640 482 q80 -6 160 2 t180 -3" stroke="#cfcbc3" stroke-width="1.4" fill="none"/>`;
    // lowers
    b += shaker(60, 492, 140, 62, cab, hw, "h") + shaker(60, 554, 140, 62, cab, hw, "h") + shaker(60, 616, 140, 74, cab, hw, "h");
    b += shaker(200, 492, 140, 198, cab, hw, "v-right") + shaker(340, 492, 140, 198, cab, hw, "v-left");
    b += R(480, 492, 240, 90, "#fbfbf9", 'stroke="#d9d7d1" stroke-width="2"'); // apron sink
    b += shaker(480, 582, 120, 108, cab, hw, "v-right") + shaker(600, 582, 120, 108, cab, hw, "v-left");
    b += shaker(720, 492, 140, 198, cab, hw, "v-right");
    // range
    b += R(860, 470, 160, 220, `url(#${p}steel)`, 'stroke="#8e9190" stroke-width="2"');
    b += R(872, 520, 136, 130, "#2a2c2b", 'rx="4"') + R(880, 528, 120, 40, "#3c3f3e", 'opacity=".6"');
    b += R(874, 502, 132, 7, `url(#${p}hw)`, 'rx="3"');
    [884, 912, 940, 968, 996].forEach((x) => (b += `<circle cx="${x}" cy="484" r="6" fill="#2b2c2b"/>`));
    b += R(866, 458, 148, 12, "#262726");
    b += shaker(1020, 492, 120, 62, cab, hw, "h") + shaker(1020, 554, 120, 136, cab, hw, "h");
    b += R(40, 690, 1120, 14, shade(cab, -60));
    // faucet
    b += `<path d="M600 470 V392 Q600 362 630 362 Q656 362 656 390 V408" stroke="url(#${p}hw)" stroke-width="8" fill="none" stroke-linecap="round"/>
          <rect x="586" y="440" width="10" height="30" fill="${hw}"/><rect x="574" y="438" width="22" height="6" rx="3" fill="${hw}"/>`;
    // decor
    b += `<rect x="110" y="408" width="98" height="62" rx="6" fill="#b48a5a"/><circle cx="196" cy="420" r="6" fill="#efe9dc"/>
          <path d="M300 470 q-6 -36 16 -48 q22 12 16 48 Z" fill="#e8e4dc" stroke="#cfc9bd"/>
          <path d="M316 424 q-18 -50 -40 -80 M316 424 q8 -60 30 -96 M316 424 q-2 -40 -16 -70" stroke="#6f7c63" stroke-width="3" fill="none"/>
          <ellipse cx="770" cy="462" rx="54" ry="12" fill="#efede8" stroke="#d2cec6"/>
          <circle cx="752" cy="448" r="12" fill="#e2c35a"/><circle cx="776" cy="446" r="12" fill="#d9b84e"/><circle cx="764" cy="436" r="11" fill="#e8cb66"/>`;
    // floor
    b += planks(p, 704, ["#cfb592", "#c7ab86", "#d6bf9e", "#c2a47c"], 11);
    return wrap(p, "Renovated kitchen (placeholder illustration)", b, defs);
  }

  function kitchenBefore(p) {
    const defs = SKY(p) + FLOORLIGHT(p) + `
      <pattern id="${p}tile4" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#e1d5b8"/><path d="M0 .5H40M.5 0V40" stroke="#8f8163" stroke-width="2"/></pattern>
      <pattern id="${p}check" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#cbbd9c"/><rect width="40" height="40" fill="#a8956f"/><rect x="40" y="40" width="40" height="40" fill="#a8956f"/></pattern>
      <linearGradient id="${p}almond" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cfb2"/><stop offset=".5" stop-color="#ebe3cb"/><stop offset="1" stop-color="#cfc4a6"/></linearGradient>`;
    const oak = "#b7803f";
    let b = R(0, 0, 1200, 800, "#d6c99c");
    b += stains(3, 10, 0, 0, 1200, 300, "#7a6a3a", 0.16);
    b += R(0, 0, 1200, 92, "#cdbf92") + stains(9, 3, 300, 0, 600, 80, "#6b5a2c", 0.3);
    b += R(0, 300, 1200, 175, `url(#${p}tile4)`);
    b += `<path d="M180 330 l22 30 l-8 26 M820 420 l14 -22 l20 8" stroke="#6d5f44" stroke-width="2" fill="none"/>`;
    // window with blinds
    b += windowView(p, 505, 120, 190, 250, "#b3ae9f", { fw: 8, mullions: 0, dirty: true });
    for (let y = 132; y < 300; y += 12) {
      const tilt = (y > 220 && y < 260) ? 9 : 0;
      b += `<line x1="510" y1="${y}" x2="690" y2="${y + tilt}" stroke="#ece6d3" stroke-width="7"/>`;
    }
    b += `<line x1="600" y1="124" x2="600" y2="300" stroke="#d7d0bd" stroke-width="2"/>`;
    // uppers
    b += cathedral(60, 100, 128, 205, oak) + cathedral(188, 100, 128, 205, oak, true) + cathedral(316, 100, 128, 205, oak, false, 4);
    b += cathedral(750, 100, 110, 205, oak) + cathedral(860, 100, 160, 140, oak) + cathedral(1030, 100, 112, 205, oak);
    // old hood
    b += R(866, 240, 150, 36, `url(#${p}almond)`) + R(880, 270, 122, 6, "#7b735f");
    // counter laminate
    b += R(40, 470, 1120, 22, "#c3b393", 'stroke="#7e6c4c" stroke-width="3"');
    b += `<ellipse cx="300" cy="480" rx="26" ry="6" fill="#4a3b26" opacity=".6"/>`;
    // lowers
    b += cathedral(60, 494, 140, 196, oak) + cathedral(200, 494, 140, 196, oak) + cathedral(340, 494, 140, 196, oak);
    b += cathedral(480, 494, 120, 196, oak) + cathedral(600, 494, 120, 196, oak);
    // dishwasher almond
    b += R(720, 494, 140, 196, `url(#${p}almond)`, 'stroke="#a79c80" stroke-width="2"') + R(730, 504, 120, 24, "#a69a7c");
    b += `<path d="M760 600 q20 14 40 2" stroke="#9d9175" stroke-width="3" fill="none"/>`;
    // range almond
    b += R(860, 470, 160, 220, `url(#${p}almond)`, 'stroke="#a79c80" stroke-width="2"');
    b += R(860, 440, 160, 32, "#d3c8aa", 'stroke="#a79c80"') + R(918, 448, 44, 16, "#51473a");
    b += R(878, 520, 124, 120, "#4b4337") + R(886, 528, 108, 30, "#6e6452");
    [884, 912, 968, 996].forEach((x) => (b += `<circle cx="${x}" cy="484" r="7" fill="#f2ebd6" stroke="#8a7f66"/>`));
    b += cathedral(1020, 494, 120, 196, oak);
    b += R(40, 690, 1120, 14, "#3d2c18");
    // faucet chrome
    b += `<path d="M600 470 V440 H632" stroke="#c4c4bf" stroke-width="9" fill="none"/><rect x="584" y="424" width="34" height="8" fill="#c4c4bf"/>`;
    // dangling outlet
    b += R(720, 400, 22, 34, "#efe8d4", 'stroke="#8d8268"') + `<path d="M731 412 l-6 10 M736 406 l4 14" stroke="#6b5f45" stroke-width="2"/>`;
    // floor checker + peel
    b += R(0, 704, 1200, 96, `url(#${p}check)`) + `<polygon points="420,704 560,704 520,760 430,740" fill="#7e776c"/>`;
    b += `<rect x="0" y="704" width="1200" height="96" fill="url(#${p}floorlight)"/>`;
    b += R(0, 0, 1200, 800, "#5a5a20", 'opacity=".12" style="mix-blend-mode:multiply"');
    return wrap(p, "Kitchen before renovation (placeholder illustration)", b, defs);
  }

  /* ---------- BATH ---------- */
  function bath(state, fin = "black", cabKey = "oak") {
    const p = "b" + (++uid);
    if (state === "before") return bathBefore(p);
    const hw = FIN[fin].hw, hi = FIN[fin].hi, cab = CAB[cabKey] || CAB.oak;
    const defs = FLOORLIGHT(p) + `
      <pattern id="${p}stack" width="44" height="132" patternUnits="userSpaceOnUse"><rect width="44" height="132" fill="#eeece7"/><path d="M.5 0V132M0 .5H44" stroke="#d6d2ca" stroke-width="1.5"/></pattern>
      <pattern id="${p}floor" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#cfccc5"/><path d="M0 .5H120M.5 0V120" stroke="#b8b4ac" stroke-width="2"/></pattern>
      <linearGradient id="${p}mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe5e6"/><stop offset=".5" stop-color="#c7cfd1"/><stop offset="1" stop-color="#e9edee"/></linearGradient>
      <radialGradient id="${p}sc" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3d6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}hw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${hw}"/><stop offset=".45" stop-color="${hi}"/><stop offset="1" stop-color="${hw}"/></linearGradient>`;
    let b = R(0, 0, 1200, 800, "#e8e5df");
    b += R(740, 0, 460, 690, `url(#${p}stack)`);
    // mirrors
    [[180, 270], [430, 520]].forEach(([x]) => {
      b += `<rect x="${x}" y="150" width="150" height="230" rx="75" fill="url(#${p}mir)" stroke="${hw}" stroke-width="6"/>`;
      b += `<path d="M${x + 30} 220 l40 -40 M${x + 30} 250 l70 -70" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>`;
    });
    // sconces
    [150, 380, 610].forEach((x) => {
      b += `<circle cx="${x}" cy="230" r="70" fill="url(#${p}sc)"/>`;
      b += R(x - 3, 240, 6, 40, hw) + R(x - 12, 276, 24, 8, hw, 'rx="3"') + `<circle cx="${x}" cy="226" r="18" fill="#fffaf0" stroke="#e6dcc4"/>`;
    });
    // vanity
    b += R(110, 452, 560, 22, "#f7f6f3", 'stroke="#d5d1c9" stroke-width="2"');
    b += `<ellipse cx="255" cy="460" rx="58" ry="6" fill="#e1ded8"/><ellipse cx="505" cy="460" rx="58" ry="6" fill="#e1ded8"/>`;
    [255, 505].forEach((x) => (b += `<rect x="${x - 16}" y="392" width="32" height="6" rx="3" fill="${hw}"/><rect x="${x - 4}" y="398" width="8" height="30" rx="4" fill="url(#${p}hw)"/>`));
    b += shaker(120, 474, 270, 120, cab, hw, "h") + shaker(390, 474, 270, 120, cab, hw, "h");
    b += `<ellipse cx="390" cy="684" rx="300" ry="16" fill="#000" opacity=".12"/>`;
    // shower glass + fixtures
    b += R(800, 300, 90, 140, "#e2ded6", 'stroke="#cfcac0" stroke-width="3"'); // niche
    b += `<rect x="815" y="380" width="22" height="58" rx="4" fill="#f4f0e6"/><rect x="845" y="398" width="30" height="40" rx="4" fill="#9fae95"/>`;
    b += `<path d="M1010 60 V120 H950" stroke="url(#${p}hw)" stroke-width="8" fill="none"/><rect x="900" y="114" width="100" height="12" rx="6" fill="${hw}"/>`;
    b += `<circle cx="1010" cy="420" r="26" fill="none" stroke="${hw}" stroke-width="6"/><rect x="1006" y="396" width="8" height="34" fill="${hw}" transform="rotate(40 1010 420)"/>`;
    b += R(738, 0, 10, 690, "#c9d2d2", 'opacity=".9"') + R(748, 40, 380, 650, "#d9e4e6", 'opacity=".18"');
    b += `<path d="M790 140 l80 -80 M790 210 l150 -150" stroke="#fff" stroke-opacity=".45" stroke-width="6"/>`;
    // towel
    b += `<circle cx="700" cy="320" r="22" fill="none" stroke="${hw}" stroke-width="5"/><path d="M682 330 h36 v90 q-18 10 -36 0 Z" fill="#f3efe6" stroke="#ddd5c6"/>`;
    // floor
    b += R(0, 690, 1200, 110, `url(#${p}floor)`) + R(0, 690, 1200, 110, `url(#${p}floorlight)`);
    b += R(0, 682, 740, 8, "#f3f1ec");
    // plant
    b += `<path d="M60 690 q-6 -60 30 -70 q36 10 30 70 Z" fill="#d9d4ca"/><path d="M90 620 q-30 -60 -50 -90 M90 620 q10 -70 40 -100 M90 620 q-10 -50 -6 -110" stroke="#5f6f56" stroke-width="5" fill="none"/>`;
    return wrap(p, "Renovated bathroom (placeholder illustration)", b, defs);
  }

  function bathBefore(p) {
    const defs = FLOORLIGHT(p) + `
      <pattern id="${p}pink" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#e2b3ad"/><path d="M0 .5H36M.5 0V36" stroke="#b78a84" stroke-width="2"/></pattern>
      <pattern id="${p}paper" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#e7dcc1"/><circle cx="20" cy="20" r="7" fill="#c9a98e" opacity=".55"/><circle cx="60" cy="60" r="7" fill="#9fae8c" opacity=".45"/></pattern>
      <linearGradient id="${p}mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9ccc3"/><stop offset="1" stop-color="#b4b7ae"/></linearGradient>
      <linearGradient id="${p}almond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece3c9"/><stop offset="1" stop-color="#d1c6a6"/></linearGradient>`;
    let b = R(0, 0, 1200, 800, `url(#${p}paper)`);
    b += R(0, 470, 1200, 220, `url(#${p}pink)`) + R(740, 140, 460, 330, `url(#${p}pink)`);
    b += R(0, 462, 740, 10, "#c99a93");
    b += stains(21, 8, 0, 0, 740, 440, "#7d6a45", 0.14);
    // mirror with desilvering
    b += R(130, 180, 520, 240, `url(#${p}mir)`, 'stroke="#9a9a91" stroke-width="3"');
    b += stains(33, 9, 130, 180, 520, 40, "#2c2b26", 0.5) + stains(41, 6, 130, 380, 520, 40, "#2c2b26", 0.5);
    // hollywood strip
    b += R(130, 140, 520, 26, "#c7a34d");
    [160, 240, 320, 400, 480, 560, 620].forEach((x, i) => (b += i === 2 || i === 5 ? `<circle cx="${x}" cy="153" r="8" fill="#3b3428"/>` : `<circle cx="${x}" cy="153" r="15" fill="#fff6dc" stroke="#d6c69e"/>`));
    // vanity
    b += R(120, 470, 540, 26, "#e4d6bb", 'stroke="#b19f7f" stroke-width="2"') + `<path d="M150 480 q80 -8 160 4 t200 -2" stroke="#c4a87c" fill="none" stroke-width="3"/>`;
    b += `<ellipse cx="390" cy="482" rx="64" ry="7" fill="#d0bf9e"/>`;
    b += `<rect x="378" y="436" width="24" height="34" fill="#c6a046"/><path d="M390 440 v-6 h-28" stroke="#c6a046" stroke-width="8" fill="none"/>`;
    b += cathedral(130, 496, 170, 190, "#b7803f") + cathedral(300, 496, 180, 190, "#b7803f") + cathedral(480, 496, 170, 190, "#b7803f");
    // tub + curtain
    b += R(750, 560, 450, 130, `url(#${p}almond)`, 'stroke="#b0a585" stroke-width="2"');
    b += R(740, 120, 460, 8, "#c6a046");
    let curtain = "";
    for (let x = 760; x < 1060; x += 30) curtain += `<path d="M${x} 128 q15 220 0 430" stroke="#c9cfc8" stroke-width="28" fill="none" opacity=".92"/>`;
    b += curtain + stains(55, 14, 760, 380, 300, 180, "#4b5a3a", 0.35);
    b += `<rect x="1120" y="300" width="10" height="40" fill="#c6a046"/>`;
    // floor vinyl
    b += R(0, 690, 1200, 110, "#cfc2a3") + `<path d="M0 730 H1200 M300 690 V800 M760 690 V800" stroke="#a89a78" stroke-width="2"/>` + stains(61, 5, 0, 700, 1200, 90, "#6f5d3b", 0.25);
    b += R(0, 690, 1200, 110, `url(#${p}floorlight)`);
    b += R(0, 0, 1200, 800, "#5a5a20", 'opacity=".1" style="mix-blend-mode:multiply"');
    return wrap(p, "Bathroom before renovation (placeholder illustration)", b, defs);
  }

  /* ---------- LIVING ---------- */
  function living(state, fin = "black", cabKey = "charcoal") {
    const p = "l" + (++uid);
    if (state === "before") return livingBefore(p);
    const hw = FIN[fin].hw, accent = CAB[cabKey] || CAB.charcoal;
    const defs = SKY(p) + `
      <radialGradient id="${p}can" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#fff6e0" stop-opacity=".8"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></radialGradient>
      <linearGradient id="${p}beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="${p}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b99a72"/><stop offset="1" stop-color="#d7bf9c"/></linearGradient>`;
    let b = R(0, 0, 1200, 640, "#ecebe6") + R(0, 0, 1200, 40, "#f5f4f0");
    [240, 600, 960].forEach((x) => (b += `<ellipse cx="${x}" cy="40" rx="140" ry="190" fill="url(#${p}can)"/><ellipse cx="${x}" cy="42" rx="18" ry="5" fill="#fffdf6"/>`));
    // wainscot
    b += R(0, 400, 1200, 240, accent);
    for (let x = 0; x < 1200; x += 100) b += R(x, 400, 10, 240, shade(accent, 14));
    b += R(0, 392, 1200, 14, shade(accent, 22));
    // window
    b += R(370, 120, 460, 420, "#ecebe6");
    b += windowView(p, 390, 130, 420, 400, "#222320", { fw: 14, mullions: 2, transom: true });
    b += `<polygon points="390,530 810,530 1000,800 200,800" fill="url(#${p}beam)"/>`;
    // fan
    b += R(596, 40, 8, 50, hw) + `<ellipse cx="600" cy="96" rx="26" ry="10" fill="${hw}"/><path d="M574 96 H430 q-6 8 0 12 H574 M626 96 H770 q6 8 0 12 H626" fill="${hw}"/>`;
    // art + bench + plant
    b += R(120, 170, 160, 200, "#f6f4ee", 'stroke="#2a2a27" stroke-width="6"') + `<path d="M140 340 q40 -90 80 -40 t40 -60" stroke="#8d9a84" stroke-width="10" fill="none"/>`;
    b += R(470, 560, 260, 16, "#b48a5a") + R(486, 576, 12, 64, "#2a2a27") + R(702, 576, 12, 64, "#2a2a27");
    b += `<path d="M960 640 q-10 -70 50 -80 q60 10 50 80 Z" fill="#ddd6c8"/>
          <path d="M1010 560 q-60 -90 -70 -200 M1010 560 q40 -120 30 -240 M1010 560 q-10 -120 10 -260 M1010 560 q60 -60 90 -170" stroke="#4f6146" stroke-width="7" fill="none"/>`;
    b += R(0, 630, 1200, 12, "#f6f5f1");
    // floor
    b += `<rect x="0" y="642" width="1200" height="158" fill="url(#${p}fl)"/>` + perspectiveFloor(642, "transparent", "#a88762", 14).replace('fill="transparent"', 'fill="none"');
    b += `<ellipse cx="600" cy="652" rx="300" ry="10" fill="#000" opacity=".1"/>`;
    return wrap(p, "Renovated living room (placeholder illustration)", b, defs);
  }

  function livingBefore(p) {
    const defs = SKY(p) + `<pattern id="${p}panel" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="60" height="10" fill="#6a4a2c"/><rect width="2" height="10" fill="#4b331d"/><rect x="24" width="1" height="10" fill="#7d5a37"/></pattern>
      <pattern id="${p}pop" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#e9e4d6"/><circle cx="4" cy="5" r="2" fill="#d2cbb8"/><circle cx="12" cy="11" r="2.4" fill="#d2cbb8"/></pattern>`;
    let b = R(0, 0, 1200, 640, `url(#${p}panel)`) + R(0, 0, 1200, 46, `url(#${p}pop)`);
    b += stains(71, 3, 300, 0, 600, 40, "#8a7448", 0.45);
    b += R(380, 140, 440, 380, "#bfb9aa");
    b += windowView(p, 390, 150, 420, 360, "#b3ae9f", { fw: 8, mullions: 1, dirty: true });
    for (let y = 160; y < 420; y += 13) b += `<line x1="394" y1="${y}" x2="${y > 300 && y < 360 ? 600 : 806}" y2="${y + (y > 300 && y < 360 ? 14 : 0)}" stroke="#e9e1c9" stroke-width="7"/>`;
    b += R(360, 128, 480, 8, "#9d8a5a");
    // brass fan w/ missing blade
    b += R(596, 46, 8, 40, "#b39042") + `<ellipse cx="600" cy="92" rx="24" ry="12" fill="#b39042"/><path d="M576 92 H440 l-6 14 H576 Z" fill="#7a5530"/><circle cx="600" cy="116" r="12" fill="#f3e6bf"/>`;
    // holes / outlet
    b += `<path d="M180 300 l20 -12 l18 16 l-10 20 l-24 -2 Z" fill="#1c140b"/><rect x="980" y="560" width="22" height="34" fill="#efe6cc"/><path d="M990 575 q-30 40 -60 50" stroke="#2d2a26" stroke-width="3" fill="none"/>`;
    // carpet
    b += R(0, 630, 1200, 10, "#5e4027") + R(0, 640, 1200, 160, "#8d7a5a");
    const r = rng(77); for (let i = 0; i < 400; i++) { const x = r() * 1200, y = 642 + r() * 156; b += `<line x1="${x}" y1="${y}" x2="${x + 2}" y2="${y + 4}" stroke="#76664a" stroke-width="2"/>`; }
    b += stains(81, 6, 0, 650, 1200, 140, "#4b3a22", 0.4);
    b += R(0, 0, 1200, 800, "#3d3a10", 'opacity=".14" style="mix-blend-mode:multiply"');
    return wrap(p, "Living room before renovation (placeholder illustration)", b, defs);
  }

  /* ---------- EXTERIOR ---------- */
  function exterior(state, fin = "black", cabKey = "sage") {
    const p = "e" + (++uid);
    const before = state === "before", rough = state === "rough";
    const hw = FIN[fin].hw, doorCol = CAB[cabKey] || CAB.sage;
    const defs = `
      <linearGradient id="${p}skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${before ? "#a9adab" : "#9fb8c9"}"/><stop offset="1" stop-color="${before ? "#d8d6cd" : "#eef0ea"}"/></linearGradient>
      <pattern id="${p}lap" width="40" height="18" patternUnits="userSpaceOnUse"><rect width="40" height="18" fill="#c8b38d"/><rect y="15" width="40" height="3" fill="#a89169"/></pattern>
      <pattern id="${p}bb" width="48" height="40" patternUnits="userSpaceOnUse"><rect width="48" height="40" fill="#f0eee9"/><rect width="6" height="40" fill="#e0ddd5"/></pattern>
      <pattern id="${p}shing" width="40" height="22" patternUnits="userSpaceOnUse"><rect width="40" height="22" fill="${before ? "#6e5b45" : "#3b3c38"}"/><path d="M0 21H40M20 0V11" stroke="${before ? "#56462f" : "#2b2c29"}" stroke-width="2"/></pattern>
      <pattern id="${p}wrap" width="160" height="60" patternUnits="userSpaceOnUse"><rect width="160" height="60" fill="#f4f5f6"/><text x="10" y="36" font-family="Arial" font-size="16" fill="#9fb2c6" font-weight="700">HOUSEWRAP</text></pattern>
      <linearGradient id="${p}glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b4650"/><stop offset=".6" stop-color="#5f6f7b"/><stop offset="1" stop-color="#2d353c"/></linearGradient>`;
    let b = R(0, 0, 1200, 800, `url(#${p}skyA)`);
    // trees background
    b += `<ellipse cx="90" cy="430" rx="140" ry="190" fill="${before ? "#7c7e65" : "#6f8163"}"/><ellipse cx="1130" cy="420" rx="150" ry="200" fill="${before ? "#81826a" : "#748667"}"/>`;
    // lawn
    b += R(0, 600, 1200, 200, before ? "#a99a6c" : rough ? "#8f8a6c" : "#7f9566");
    if (before) b += stains(91, 9, 0, 610, 1200, 180, "#7d6a3e", 0.5);
    // driveway
    b += `<polygon points="790,600 960,600 1080,800 700,800" fill="${before ? "#b3ada0" : "#d4d1ca"}"/>`;
    if (before) b += `<path d="M820 640 l40 40 l-10 40 l30 50 M900 610 l-20 60" stroke="#6d675c" stroke-width="3" fill="none"/>`;
    // roof
    const roofPts = "200,372 600,180 1000,372";
    b += rough ? `<polygon points="${roofPts}" fill="#c9a46d"/>` + (() => { let s = ""; for (let x = 230; x < 980; x += 40) s += `<line x1="${x}" y1="372" x2="600" y2="190" stroke="#a9844f" stroke-width="2"/>`; return s; })()
      : `<polygon points="${roofPts}" fill="url(#${p}shing)"/>`;
    if (before) b += `<polygon points="460,280 600,220 640,300 520,330" fill="#3c6ea3" opacity=".9"/><polygon points="700,300 780,320 760,350 690,340" fill="#8a7357"/>`;
    b += `<polyline points="200,372 600,180 1000,372" fill="none" stroke="${before ? "#4e3f2c" : "#25261f"}" stroke-width="10"/>`;
    // body
    const bodyFill = before ? `url(#${p}lap)` : rough ? `url(#${p}wrap)` : `url(#${p}bb)`;
    b += R(240, 372, 720, 228, bodyFill);
    if (before) b += stains(101, 7, 240, 372, 720, 220, "#e8dcc0", 0.5);
    b += R(240, 372, 720, 14, before ? "#8e7a58" : rough ? "#cdb38a" : "#2b2c28");
    // gutter
    b += before ? `<path d="M232 384 Q600 410 968 384" stroke="#9c9178" stroke-width="10" fill="none"/>` : rough ? "" : R(232, 380, 736, 9, "#2b2c28");
    // windows
    const win = (x, y, w, h) => {
      if (rough) return R(x, y, w, h, "#2c2722") + R(x - 8, y - 12, w + 16, 12, "#c9a46d");
      let s = R(x, y, w, h, before ? "#6c7072" : `url(#${p}glass)`) + R(x, y, w, h, "none", `stroke="${before ? "#e8e1cc" : "#1f201d"}" stroke-width="10"`) + R(x + w / 2 - 3, y, 6, h, before ? "#e8e1cc" : "#1f201d");
      if (!before) s += `<polygon points="${x + 6},${y + 6} ${x + w * 0.4},${y + 6} ${x + 6},${y + h * 0.5}" fill="#fff" opacity=".18"/>`;
      return s;
    };
    b += win(300, 430, 110, 100);
    b += before ? R(440, 430, 110, 100, "#b48c56") + `<path d="M440 430 L550 530 M550 430 L440 530" stroke="#8a6a3c" stroke-width="10"/>` : win(440, 430, 110, 100);
    // door
    if (rough) b += R(600, 440, 70, 160, "#2c2722");
    else if (before) b += R(600, 440, 70, 160, "#7a5a3c") + R(604, 444, 62, 152, "none", 'stroke="#d8d2bf" stroke-width="4"') + `<path d="M604 460 H666 M604 500 H666 M604 540 H666" stroke="#cfc8b3" stroke-width="2"/>`;
    else b += R(600, 440, 70, 160, doorCol) + R(612, 456, 46, 70, shade(doorCol, -18)) + R(656, 520, 5, 30, hw) + `<circle cx="690" cy="458" r="10" fill="#ffe7b0"/><circle cx="690" cy="458" r="30" fill="#ffe7b0" opacity=".25"/>` + `<text x="700" y="500" font-family="Georgia,serif" font-size="18" fill="#2b2c28">1104</text>`;
    // garage
    if (rough) b += R(790, 450, 140, 150, "#2c2722");
    else {
      b += R(790, 450, 140, 150, before ? "#d7cdb4" : "#3c3d39");
      for (let y = 450; y < 600; y += 30) b += `<line x1="790" y1="${y}" x2="930" y2="${y}" stroke="${before ? "#a59a7f" : "#2a2b28"}" stroke-width="3"/>`;
      if (!before) b += R(800, 462, 120, 16, `url(#${p}glass)`);
      else b += `<path d="M840 520 q20 10 40 0" stroke="#8a7f66" stroke-width="4" fill="none"/>`;
    }
    // walkway & landscaping
    if (!rough) {
      b += `<polygon points="610,600 660,600 700,800 560,800" fill="${before ? "#b4ad9c" : "#e2ded6"}"/>`;
      if (before) {
        const r = rng(5); for (let i = 0; i < 70; i++) { const x = 240 + r() * 360; b += `<path d="M${x} 602 q${-6 + r() * 12} -40 ${-4 + r() * 8} -${30 + r() * 50}" stroke="#7d7f4d" stroke-width="3" fill="none"/>`; }
        b += `<ellipse cx="290" cy="590" rx="70" ry="50" fill="#6e7048"/><ellipse cx="520" cy="596" rx="60" ry="36" fill="#77784e"/>`;
      } else {
        b += R(240, 586, 350, 22, "#4a3a2c") + R(690, 586, 90, 22, "#4a3a2c");
        [[280, 40], [350, 34], [420, 40], [490, 30], [555, 34], [730, 34]].forEach(([x, r]) => (b += `<ellipse cx="${x}" cy="${590 - r * 0.5}" rx="${r}" ry="${r * 0.8}" fill="#4f6545"/><ellipse cx="${x - 8}" cy="${582 - r * 0.6}" rx="${r * 0.5}" ry="${r * 0.4}" fill="#62795a"/>`));
      }
    } else {
      b += `<rect x="40" y="560" width="160" height="70" fill="#4c5a47"/><rect x="40" y="552" width="160" height="10" fill="#3a4537"/><text x="74" y="604" font-family="Georgia,serif" font-size="22" fill="#e9e6df">M.A.</text>`;
      b += `<polygon points="70,552 110,520 150,552" fill="#9b8a6c"/>`;
    }
    if (!before && !rough) b += `<ellipse cx="600" cy="380" rx="420" ry="40" fill="#000" opacity=".06"/>`;
    return wrap(p, `House exterior ${before ? "before" : rough ? "during" : "after"} renovation (placeholder illustration)`, b, defs);
  }

  /* ---------- ROUGH-IN (interior) ---------- */
  function interiorRough() {
    const p = "r" + (++uid);
    const defs = `<pattern id="${p}osb" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#c9a26a"/><rect x="4" y="6" width="9" height="3" fill="#b38b55"/><rect x="16" y="18" width="8" height="3" fill="#dbb67e"/><rect x="20" y="4" width="5" height="2" fill="#a67f4b"/></pattern>
      <radialGradient id="${p}lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2c8" stop-opacity=".7"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></radialGradient>`;
    let b = R(0, 0, 1200, 800, `url(#${p}osb)`);
    b += R(0, 0, 1200, 800, "#000", 'opacity=".12"');
    // window rough opening
    b += R(480, 150, 240, 250, "#9fb4c0") + `<ellipse cx="560" cy="400" rx="140" ry="90" fill="#7d8f74"/>`;
    for (let x = 30; x < 1200; x += 64) {
      if (x > 470 && x < 730) { b += R(x, 0, 18, 150, "#e3c48f") + R(x, 400, 18, 290, "#e3c48f"); continue; }
      b += R(x, 0, 18, 690, "#e3c48f") + R(x + 18, 0, 4, 690, "#000", 'opacity=".15"');
    }
    b += R(462, 130, 276, 22, "#d8b47c") + R(462, 400, 276, 14, "#d8b47c") + R(462, 130, 18, 560, "#e3c48f") + R(720, 130, 18, 560, "#e3c48f");
    b += R(0, 0, 1200, 26, "#d8b47c") + R(0, 674, 1200, 18, "#d8b47c");
    // MEP
    b += `<path d="M120 690 V380 H330 V140" stroke="#2f6fb5" stroke-width="9" fill="none"/>
          <path d="M150 690 V410 H360 V150" stroke="#c0392b" stroke-width="9" fill="none"/>
          <path d="M800 690 V520" stroke="#f1f0ea" stroke-width="22"/>
          <path d="M0 300 H220 q20 0 20 20 V470 M780 260 H1200 M940 260 V470" stroke="#e8c33a" stroke-width="7" fill="none"/>`;
    [[228, 470], [928, 470], [600, 120]].forEach(([x, y]) => (b += R(x, y, 26, 38, "#2c62a6", 'rx="3"')));
    // floor subfloor
    b += R(0, 692, 1200, 108, "#b48f5c") + `<path d="M0 744 H1200 M400 692 V800 M900 692 V800" stroke="#8f6e40" stroke-width="2"/>`;
    // lamp + ladder
    b += `<circle cx="1000" cy="150" r="160" fill="url(#${p}lamp)"/><path d="M990 140 l30 20 l-10 18 l-30 -20 Z" fill="#c9cbca"/>`;
    b += `<path d="M300 800 L370 440 M420 800 L470 440" stroke="#8b8e8d" stroke-width="10"/>`;
    for (let i = 0; i < 6; i++) { const y = 470 + i * 58, t = (y - 440) / 360; b += `<line x1="${370 - t * 70}" y1="${y}" x2="${470 - t * 50}" y2="${y}" stroke="#8b8e8d" stroke-width="8"/>`; }
    return wrap(p, "Rough-in stage with framing, plumbing and electrical (placeholder illustration)", b, defs);
  }

  function render(spec, alt) {
    if (!spec) return "";
    if (!spec.startsWith("scene:")) return `<img src="${spec}" alt="${alt || ""}" loading="lazy" decoding="async">`;
    const [, room, state, fin, cab] = spec.split(":");
    if (room === "kitchen") return kitchen(state, fin, cab);
    if (room === "bath") return bath(state, fin, cab);
    if (room === "living") return living(state, fin, cab);
    if (room === "exterior") return exterior(state, fin, cab);
    if (room === "interior") return interiorRough();
    return "";
  }

  window.MAScenes = { render, bath, kitchen, living, exterior, FIN, CAB };
})();
