(function () {
  "use strict";

  /* =========================
   * 1. Pure Color & WCAG Core
   * ========================= */

  function clamp(num, min, max) {
    return Math.min(max, Math.max(min, num));
  }

  function componentToHex(c) {
    const n = clamp(Math.round(c), 0, 255);
    return n.toString(16).padStart(2, "0").toUpperCase();
  }

  function rgbToHex(r, g, b) {
    return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
  }

  function rgbToHsl(r, g, b) {
    const rn = clamp(r, 0, 255) / 255;
    const gn = clamp(g, 0, 255) / 255;
    const bn = clamp(b, 0, 255) / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) {
        h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
      } else if (max === gn) {
        h = ((bn - rn) / d + 2) / 6;
      } else {
        h = ((rn - gn) / d + 4) / 6;
      }
    }

    return {
      h: Math.round(h * 360) % 360,
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  }

  function hslToRgb(h, s, l) {
    const hn = (((Number(h) % 360) + 360) % 360) / 360;
    const sn = clamp(Number(s), 0, 100) / 100;
    const ln = clamp(Number(l), 0, 100) / 100;

    if (sn === 0) {
      const gray = Math.round(ln * 255);
      return { r: gray, g: gray, b: gray };
    }

    function hue2rgb(p, q, t) {
      let tn = t;
      if (tn < 0) tn += 1;
      if (tn > 1) tn -= 1;
      if (tn < 1 / 6) return p + (q - p) * 6 * tn;
      if (tn < 1 / 2) return q;
      if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
      return p;
    }

    const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
    const p = 2 * ln - q;

    return {
      r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, hn) * 255),
      b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255)
    };
  }

  function hslToHex(h, s, l) {
    const rgb = hslToRgb(h, s, l);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  }

  function parseColor(input) {
    if (typeof input !== "string") return null;
    const str = input.trim();
    if (!str) return null;

    // 1) #RGB or RGB or #RRGGBB or RRGGBB
    const hexMatch = str.match(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
    if (hexMatch) {
      let raw = hexMatch[1];
      if (raw.length === 3) {
        raw = raw[0] + raw[0] + raw[1] + raw[1] + raw[2] + raw[2];
      }
      const r = parseInt(raw.slice(0, 2), 16);
      const g = parseInt(raw.slice(2, 4), 16);
      const b = parseInt(raw.slice(4, 6), 16);
      const hsl = rgbToHsl(r, g, b);
      return {
        hex: "#" + raw.toUpperCase(),
        r,
        g,
        b,
        h: hsl.h,
        s: hsl.s,
        l: hsl.l
      };
    }

    // 2) rgb(r, g, b)
    const rgbMatch = str.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i);
    if (rgbMatch) {
      const r = parseInt(rgbMatch[1], 10);
      const g = parseInt(rgbMatch[2], 10);
      const b = parseInt(rgbMatch[3], 10);
      if (r > 255 || g > 255 || b > 255) return null;
      const hsl = rgbToHsl(r, g, b);
      return {
        hex: rgbToHex(r, g, b),
        r,
        g,
        b,
        h: hsl.h,
        s: hsl.s,
        l: hsl.l
      };
    }

    // 3) hsl(h, s%, l%)
    const hslMatch = str.match(/^hsl\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(\d{1,3}(?:\.\d+)?)%?\s*,\s*(\d{1,3}(?:\.\d+)?)%?\s*\)$/i);
    if (hslMatch) {
      const hRaw = parseFloat(hslMatch[1]);
      const sRaw = parseFloat(hslMatch[2]);
      const lRaw = parseFloat(hslMatch[3]);
      if (!Number.isFinite(hRaw) || sRaw < 0 || sRaw > 100 || lRaw < 0 || lRaw > 100) {
        return null;
      }
      const rgb = hslToRgb(hRaw, sRaw, lRaw);
      const normHsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      return {
        hex: rgbToHex(rgb.r, rgb.g, rgb.b),
        r: rgb.r,
        g: rgb.g,
        b: rgb.b,
        h: normHsl.h,
        s: normHsl.s,
        l: normHsl.l
      };
    }

    return null;
  }

  function relativeLuminance(r, g, b) {
    if (
      !Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b) ||
      r < 0 || r > 255 || g < 0 || g > 255 || b < 0 || b > 255
    ) {
      return null;
    }
    function linearize(channel) {
      const s = channel / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
  }

  function contrastRatioFromRgb(c1, c2) {
    if (!c1 || !c2) return null;
    const l1 = relativeLuminance(c1.r, c1.g, c1.b);
    const l2 = relativeLuminance(c2.r, c2.g, c2.b);
    if (l1 === null || l2 === null) return null;
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
  }

  function formatRatioDisplay(ratio) {
    if (!Number.isFinite(ratio) || ratio <= 0) return "-";
    if (ratio < 7.0 && ratio >= 6.995) return "6.99";
    if (ratio < 4.5 && ratio >= 4.495) return "4.49";
    if (ratio < 3.0 && ratio >= 2.995) return "2.99";
    return ratio.toFixed(2);
  }

  function evaluateWcag(fgInput, bgInput) {
    const fg = typeof fgInput === "string" ? parseColor(fgInput) : fgInput;
    const bg = typeof bgInput === "string" ? parseColor(bgInput) : bgInput;
    if (!fg || !bg) return null;

    const fgLum = relativeLuminance(fg.r, fg.g, fg.b);
    const bgLum = relativeLuminance(bg.r, bg.g, bg.b);
    const ratio = (Math.max(fgLum, bgLum) + 0.05) / (Math.min(fgLum, bgLum) + 0.05);

    const normalAA = ratio >= 4.5;
    const normalAAA = ratio >= 7.0;
    const largeAA = ratio >= 3.0;
    const largeAAA = ratio >= 4.5;
    const uiAA = ratio >= 3.0;

    let grade = "Fail";
    if (normalAAA) grade = "AAA";
    else if (normalAA) grade = "AA";
    else if (largeAA) grade = "AA Large";

    return {
      fg,
      bg,
      fgLuminance: fgLum,
      bgLuminance: bgLum,
      ratio,
      ratioDisplay: formatRatioDisplay(ratio),
      normalAA,
      normalAAA,
      largeAA,
      largeAAA,
      uiAA,
      grade,
      isLightOnDark: fgLum > bgLum
    };
  }

  function suggestAccessibleColor(fgInput, bgInput, targetRatio, adjustTarget) {
    const target = Number(targetRatio) || 4.5;
    const mode = adjustTarget === "bg" ? "bg" : "fg";
    const fg = parseColor(fgInput);
    const bg = parseColor(bgInput);
    if (!fg || !bg) return null;

    const fixed = mode === "fg" ? bg : fg;
    const moving = mode === "fg" ? fg : bg;
    const current = contrastRatioFromRgb(fg, bg);
    if (current >= target) {
      return {
        hex: moving.hex,
        ratio: current,
        ratioDisplay: formatRatioDisplay(current),
        changed: false,
        target: mode
      };
    }

    let best = null;
    for (let step = 0; step <= 1000; step++) {
      const l = step / 10;
      const rgb = hslToRgb(moving.h, moving.s, l);
      const ratio = contrastRatioFromRgb(rgb, fixed);
      if (ratio >= target) {
        const dist = Math.abs(l - moving.l);
        if (!best || dist < best.dist || (Math.abs(dist - best.dist) < 1e-6 && ratio < best.ratio)) {
          best = {
            hex: rgbToHex(rgb.r, rgb.g, rgb.b),
            ratio,
            ratioDisplay: formatRatioDisplay(ratio),
            dist,
            changed: true,
            target: mode
          };
        }
      }
    }

    return best;
  }

  function suggestDualAccessiblePair(fgInput, bgInput, targetRatio) {
    const target = Number(targetRatio) || 7.0;
    const fg = parseColor(fgInput);
    const bg = parseColor(bgInput);
    if (!fg || !bg) return null;

    const current = contrastRatioFromRgb(fg, bg);
    if (current >= target) {
      return { fgHex: fg.hex, bgHex: bg.hex, ratio: current, ratioDisplay: formatRatioDisplay(current) };
    }

    const fgLum = relativeLuminance(fg.r, fg.g, fg.b);
    const bgLum = relativeLuminance(bg.r, bg.g, bg.b);
    const fgShouldGoLighter = fgLum > bgLum;

    for (let delta = 1; delta <= 100; delta++) {
      const fgL = clamp(fg.l + (fgShouldGoLighter ? delta : -delta), 0, 100);
      const bgL = clamp(bg.l + (fgShouldGoLighter ? -delta : delta), 0, 100);
      const fgRgb = hslToRgb(fg.h, fg.s, fgL);
      const bgRgb = hslToRgb(bg.h, bg.s, bgL);
      const ratio = contrastRatioFromRgb(fgRgb, bgRgb);
      if (ratio >= target) {
        return {
          fgHex: rgbToHex(fgRgb.r, fgRgb.g, fgRgb.b),
          bgHex: rgbToHex(bgRgb.r, bgRgb.g, bgRgb.b),
          ratio,
          ratioDisplay: formatRatioDisplay(ratio)
        };
      }
    }

    const fallbackFg = fgShouldGoLighter ? "#FFFFFF" : "#000000";
    const fallbackBg = fgShouldGoLighter ? "#000000" : "#FFFFFF";
    return {
      fgHex: fallbackFg,
      bgHex: fallbackBg,
      ratio: 21,
      ratioDisplay: "21.00"
    };
  }

  function generatePaletteScale(baseInput, bgInput) {
    const base = parseColor(baseInput);
    if (!base) return [];
    const bg = parseColor(bgInput) || parseColor("#FFFFFF");
    const white = { r: 255, g: 255, b: 255 };
    const dark = { r: 17, g: 24, b: 39 }; // #111827

    const steps = [
      { step: "50", l: 97, satScale: 0.72 },
      { step: "100", l: 93, satScale: 0.8 },
      { step: "200", l: 85, satScale: 0.88 },
      { step: "300", l: 74, satScale: 0.94 },
      { step: "400", l: 62, satScale: 0.98 },
      { step: "500", l: 50, satScale: 1.0 },
      { step: "600", l: 41, satScale: 1.0 },
      { step: "700", l: 32, satScale: 0.98 },
      { step: "800", l: 23, satScale: 0.94 },
      { step: "900", l: 15, satScale: 0.9 }
    ];

    return steps.map((cfg) => {
      const sat = base.s === 0 ? 0 : clamp(Math.round(Math.max(base.s, 18) * cfg.satScale), 0, 100);
      const rgb = hslToRgb(base.h, sat, cfg.l);
      const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
      const cWhite = contrastRatioFromRgb(rgb, white);
      const cDark = contrastRatioFromRgb(rgb, dark);
      const cBg = contrastRatioFromRgb(rgb, bg);
      const bestTextHex = cWhite >= cDark ? "#FFFFFF" : "#111827";

      return {
        step: cfg.step,
        hex,
        r: rgb.r,
        g: rgb.g,
        b: rgb.b,
        rgbText: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
        contrastWhite: cWhite,
        contrastWhiteDisplay: formatRatioDisplay(cWhite),
        contrastDark: cDark,
        contrastDarkDisplay: formatRatioDisplay(cDark),
        contrastBg: cBg,
        contrastBgDisplay: formatRatioDisplay(cBg),
        bestTextHex
      };
    });
  }

  function generateHarmonies(baseInput) {
    const base = parseColor(baseInput);
    if (!base) return [];
    const effS = base.s === 0 ? 0 : clamp(base.s, 28, 92);
    const effL = clamp(base.l, 26, 72);

    const defs = [
      { id: "complementary", offset: 180 },
      { id: "analogous1", offset: 330 },
      { id: "analogous2", offset: 30 },
      { id: "triadic1", offset: 120 },
      { id: "triadic2", offset: 240 }
    ];

    return defs.map((d) => {
      const h = (base.h + d.offset) % 360;
      const hex = hslToHex(h, effS, effL);
      return { id: d.id, h, s: effS, l: effL, hex };
    });
  }

  const ColorContrastCore = {
    parseColor,
    rgbToHex,
    rgbToHsl,
    hslToRgb,
    hslToHex,
    relativeLuminance,
    contrastRatioFromRgb,
    formatRatioDisplay,
    evaluateWcag,
    suggestAccessibleColor,
    suggestDualAccessiblePair,
    generatePaletteScale,
    generateHarmonies
  };

  if (typeof globalThis !== "undefined") {
    globalThis.ColorContrastCore = ColorContrastCore;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = ColorContrastCore;
  }

  if (typeof document === "undefined") {
    return;
  }

  /* =========================
   * 2. 9-Language Dictionary
   * ========================= */

  const DEFAULTS = {
    fg: "#1D4ED8",
    bg: "#FFFFFF",
    paletteSource: "fg"
  };

  const I18N = {
    en: {
      lblPresets: "Quick Samples:",
      presetBrand: "Brand Blue (AA)",
      presetDark: "Dark Mode (AAA)",
      presetLow: "Low Contrast (Try Auto-Fix)",
      presetWarm: "Warm Editorial (AAA)",
      presetEmerald: "Emerald Badge (AAA)",
      lblForeground: "Text / Icon Color (Foreground)",
      lblBackground: "Background Color",
      lblLightness: "Lightness",
      btnSwap: "⇄ Swap Colors",
      btnRandom: "Random Accessible Pair",
      btnCopySummary: "Copy Summary",
      lblContrastRatio: "Contrast Ratio",
      gradeAAA: "WCAG AAA Excellent",
      gradeAA: "WCAG AA Pass",
      gradeLarge: "Large Text Only (3.0:1+)",
      gradeFail: "Low Contrast — Fail",
      polarityDarkOnLight: "Dark foreground on light background",
      polarityLightOnDark: "Light foreground on dark background",
      polarityEqual: "Identical luminance (1.00 : 1)",
      wcagNormalAA: "Normal Text (AA)",
      wcagNormalAAA: "Normal Text (AAA)",
      wcagLargeAA: "Large Text (AA)",
      wcagLargeAAA: "Large Text (AAA)",
      wcagUiAA: "Buttons, Form Borders & Icons (AA)",
      req45: "Minimum 4.5 : 1 (Body copy)",
      req70: "Enhanced 7.0 : 1 (Long reading)",
      req30Large: "Minimum 3.0 : 1 (18pt+ / 14pt bold)",
      req45Large: "Enhanced 4.5 : 1 (Headlines)",
      req30Ui: "Minimum 3.0 : 1 (Interactive controls & charts)",
      badgePass: "PASS",
      badgeFail: "FAIL",
      secAutoFix: "Smart Accessible Color Suggestions",
      hintAutoFix: "Click any suggestion below to satisfy AA (4.5:1) or AAA (7.0:1) while preserving your color hue.",
      hintAllPassed: "Great! Your color pair already passes the highest WCAG AAA (7.0:1) readability standard.",
      fixFgAA: "Fix Text for AA ({hex} · {ratio}:1)",
      fixFgAAA: "Fix Text for AAA ({hex} · {ratio}:1)",
      fixBgAA: "Fix Background for AA ({hex} · {ratio}:1)",
      fixBgAAA: "Fix Background for AAA ({hex} · {ratio}:1)",
      fixBothAAA: "Adjust Both for AAA ({fg} / {bg} · {ratio}:1)",
      secPreview: "Live Readability Preview",
      prevTag: "Accessibility Check",
      prevHeading: "Clear contrast makes every headline effortless to read",
      prevBody: "Good contrast between text and background ensures comfortable reading on bright outdoor screens, projectors, presentations, and mobile devices for everyone.",
      prevBtnPrimary: "✓ Primary Action",
      prevBtnOutline: "Secondary Button",
      secHarmony: "Harmonious Companion Colors (Click to Copy HEX)",
      lblPaletteBase: "Base:",
      baseForeground: "Text Color",
      baseBackground: "Background Color",
      harmComplementary: "Complementary",
      harmAnalogous1: "Analogous (-30°)",
      harmAnalogous2: "Analogous (+30°)",
      harmTriadic1: "Triadic 1",
      harmTriadic2: "Triadic 2",
      secScale: "10-Step Tint & Shade Palette (50–900)",
      btnCopyHexList: "Copy Palette HEX List",
      tableTitle: "Palette Contrast Reference Table",
      optIncludeHeaders: "Include header row",
      btnCopyTable: "Copy Table (Text)",
      colStep: "Step",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "vs White (#FFFFFF)",
      colVsDark: "vs Dark (#111827)",
      colVsCurrentBg: "vs Current BG",
      colBestText: "Recommended Text",
      txtWhite: "White (#FFFFFF)",
      txtDark: "Dark (#111827)",
      errInvalidColor: "Enter a valid HEX (#1D4ED8 or #36F), RGB (rgb(29, 78, 216)), or HSL (hsl(224, 76%, 48%)) color.",
      msgCopiedHex: "Copied {hex} to clipboard!",
      msgCopiedSummary: "Contrast summary copied to clipboard!",
      msgCopiedHexList: "10-step palette HEX list copied to clipboard!",
      msgCopiedTable: "Palette table copied as plain text!",
      msgCopyFail: "Could not copy automatically. Please try again.",
      summaryHeader: "[Color Contrast & WCAG Accessibility Summary]",
      lumLabel: "Lum"
    },
    ko: {
      lblPresets: "빠른 샘플 체험:",
      presetBrand: "브랜드 블루 (AA 통과)",
      presetDark: "다크 모드 (AAA 통과)",
      presetLow: "저대비 예시 (자동 보정 체험)",
      presetWarm: "따뜻한 에디토리얼 (AAA 통과)",
      presetEmerald: "에메랄드 배지 (AAA 통과)",
      lblForeground: "글자 · 아이콘 색상 (전경색)",
      lblBackground: "배경 색상",
      lblLightness: "밝기 조절",
      btnSwap: "⇄ 글자·배경 색상 바꾸기",
      btnRandom: "접근성 통과 랜덤 조합",
      btnCopySummary: "검사 결과 복사",
      lblContrastRatio: "명도 대비율",
      gradeAAA: "WCAG AAA 최우수 통과",
      gradeAA: "WCAG AA 기준 통과",
      gradeLarge: "큰 글자·아이콘만 통과 (3.0:1+)",
      gradeFail: "명도 대비 부족 (미달)",
      polarityDarkOnLight: "밝은 배경 위 어두운 글자",
      polarityLightOnDark: "어두운 배경 위 밝은 글자",
      polarityEqual: "글자색과 배경색 밝기가 동일함 (1.00 : 1)",
      wcagNormalAA: "일반 본문 글자 (AA)",
      wcagNormalAAA: "일반 본문 글자 (AAA)",
      wcagLargeAA: "큰 글자 · 제목 (AA)",
      wcagLargeAAA: "큰 글자 · 제목 (AAA)",
      wcagUiAA: "버튼 · 입력창 테두리 · 아이콘 (AA)",
      req45: "최소 4.5 : 1 이상 (웹·모바일 본문 기준)",
      req70: "권장 7.0 : 1 이상 (장문 독서·고대비)",
      req30Large: "최소 3.0 : 1 이상 (18pt+ 또는 14pt 굵게)",
      req45Large: "권장 4.5 : 1 이상 (주요 헤드라인)",
      req30Ui: "최소 3.0 : 1 이상 (버튼·차트·그래픽 요소)",
      badgePass: "통과",
      badgeFail: "미달",
      secAutoFix: "기준 충족 색상 원클릭 자동 보정",
      hintAutoFix: "원래 색감(색상·채도)을 유지하면서 AA(4.5:1) 또는 AAA(7.0:1) 기준을 만족하는 가장 가까운 색상을 클릭 한 번으로 적용합니다.",
      hintAllPassed: "현재 글자색과 배경색 조합은 가장 높은 WCAG AAA(7.0:1 이상) 가독성 기준을 모두 통과했습니다.",
      fixFgAA: "글자색 AA 보정 ({hex} · {ratio}:1)",
      fixFgAAA: "글자색 AAA 보정 ({hex} · {ratio}:1)",
      fixBgAA: "배경색 AA 보정 ({hex} · {ratio}:1)",
      fixBgAAA: "배경색 AAA 보정 ({hex} · {ratio}:1)",
      fixBothAAA: "글자·배경 동시 AAA 보정 ({fg} / {bg} · {ratio}:1)",
      secPreview: "실제 화면 가독성 미리보기",
      prevTag: "가독성 & 접근성 점검",
      prevHeading: "선명한 명도 대비는 제목과 핵심 메시지를 한눈에 전달합니다",
      prevBody: "글자색과 배경색의 명도 대비가 충분하면 밝은 야외 스마트폰 화면, 빔프로젝터 발표 자료, 상세페이지, 모바일 앱 어디서나 눈의 피로 없이 편안하게 읽을 수 있습니다.",
      prevBtnPrimary: "✓ 주요 버튼 예시",
      prevBtnOutline: "보조 테두리 버튼",
      secHarmony: "어울리는 조화 배색 추천 (클릭 시 색상 코드 복사)",
      lblPaletteBase: "기준 색상:",
      baseForeground: "글자색 기준",
      baseBackground: "배경색 기준",
      harmComplementary: "보색 (강조 포인트)",
      harmAnalogous1: "유사색 (-30°)",
      harmAnalogous2: "유사색 (+30°)",
      harmTriadic1: "삼각 배색 1",
      harmTriadic2: "삼각 배색 2",
      secScale: "10단계 명암 팔레트 (50~900 · 클릭 시 복사)",
      btnCopyHexList: "팔레트 색상 코드 복사",
      tableTitle: "단계별 팔레트 명도 대비표",
      optIncludeHeaders: "제목 행 포함 복사",
      btnCopyTable: "표 데이터 복사",
      colStep: "단계",
      colHex: "HEX 코드",
      colRgb: "RGB 값",
      colVsWhite: "흰색(#FFFFFF) 대비",
      colVsDark: "진한 먹색(#111827) 대비",
      colVsCurrentBg: "현재 배경색 대비",
      colBestText: "권장 글자색",
      txtWhite: "흰색 (#FFFFFF)",
      txtDark: "진한 먹색 (#111827)",
      errInvalidColor: "올바른 HEX(#1D4ED8 또는 #36F), RGB(rgb(29, 78, 216)), 또는 HSL(hsl(224, 76%, 48%)) 형식으로 입력해 주세요.",
      msgCopiedHex: "{hex} 색상 코드가 클립보드에 복사되었습니다!",
      msgCopiedSummary: "명도 대비 검사 요약이 클립보드에 복사되었습니다!",
      msgCopiedHexList: "10단계 팔레트 색상 코드가 복사되었습니다!",
      msgCopiedTable: "팔레트 명도 대비표가 순수 텍스트로 복사되었습니다!",
      msgCopyFail: "자동 복사에 실패했습니다. 다시 시도해 주세요.",
      summaryHeader: "[색상 명도 대비 & 접근성 검사 요약]",
      lumLabel: "상대 휘도"
    },
    zh: {
      lblPresets: "快捷示例：",
      presetBrand: "品牌蓝 (AA 通过)",
      presetDark: "深色模式 (AAA 通过)",
      presetLow: "低对比度 (体验自动修复)",
      presetWarm: "暖色排版 (AAA 通过)",
      presetEmerald: "翠绿徽章 (AAA 通过)",
      lblForeground: "文字 / 图标颜色（前景色）",
      lblBackground: "背景颜色",
      lblLightness: "亮度调节",
      btnSwap: "⇄ 交换文字与背景色",
      btnRandom: "随机无障碍配色",
      btnCopySummary: "复制检测摘要",
      lblContrastRatio: "对比度",
      gradeAAA: "WCAG AAA 极佳",
      gradeAA: "WCAG AA 达标",
      gradeLarge: "仅大字号达标 (3.0:1+)",
      gradeFail: "对比度不足（未达标）",
      polarityDarkOnLight: "浅色背景配深色文字",
      polarityLightOnDark: "深色背景配浅色文字",
      polarityEqual: "前景与背景亮度相同 (1.00 : 1)",
      wcagNormalAA: "常规正文 (AA)",
      wcagNormalAAA: "常规正文 (AAA)",
      wcagLargeAA: "大号文字 / 标题 (AA)",
      wcagLargeAAA: "大号文字 / 标题 (AAA)",
      wcagUiAA: "按钮、边框与图标 (AA)",
      req45: "最低 4.5 : 1（正文标准）",
      req70: "增强 7.0 : 1（长文阅读）",
      req30Large: "最低 3.0 : 1（18pt+ 或 14pt 粗体）",
      req45Large: "增强 4.5 : 1（主标题）",
      req30Ui: "最低 3.0 : 1（交互控件与图表）",
      badgePass: "通过",
      badgeFail: "未通过",
      secAutoFix: "一键智能无障碍配色修正",
      hintAutoFix: "在保持原有色相与饱和度的前提下，点击下方建议即可一键达到 AA (4.5:1) 或 AAA (7.0:1) 标准。",
      hintAllPassed: "当前配色已满足最高级别的 WCAG AAA (7.0:1) 可读性标准。",
      fixFgAA: "修正文字达 AA ({hex} · {ratio}:1)",
      fixFgAAA: "修正文字达 AAA ({hex} · {ratio}:1)",
      fixBgAA: "修正背景达 AA ({hex} · {ratio}:1)",
      fixBgAAA: "修正背景达 AAA ({hex} · {ratio}:1)",
      fixBothAAA: "同时调整达 AAA ({fg} / {bg} · {ratio}:1)",
      secPreview: "实际界面可读性预览",
      prevTag: "可读性检测",
      prevHeading: "清晰的对比度让标题与核心信息一目了然",
      prevBody: "良好的文字与背景对比度可确保用户在户外强光手机屏幕、投影演示文稿与网页应用中都能轻松阅读。",
      prevBtnPrimary: "✓ 主要操作按钮",
      prevBtnOutline: "次要描边按钮",
      secHarmony: "和谐搭配推荐（点击复制 HEX）",
      lblPaletteBase: "基准：",
      baseForeground: "按文字颜色",
      baseBackground: "按背景颜色",
      harmComplementary: "互补色",
      harmAnalogous1: "邻近色 (-30°)",
      harmAnalogous2: "邻近色 (+30°)",
      harmTriadic1: "三角色 1",
      harmTriadic2: "三角色 2",
      secScale: "10 级明暗色阶调色板 (50–900)",
      btnCopyHexList: "复制调色板色值",
      tableTitle: "色阶对比度参考表",
      optIncludeHeaders: "包含表头行",
      btnCopyTable: "复制表格（纯文本）",
      colStep: "色阶",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "对比白色 (#FFFFFF)",
      colVsDark: "对比深色 (#111827)",
      colVsCurrentBg: "对比当前背景",
      colBestText: "推荐文字颜色",
      txtWhite: "白色 (#FFFFFF)",
      txtDark: "深色 (#111827)",
      errInvalidColor: "请输入有效的 HEX（如 #1D4ED8）、RGB（rgb(29, 78, 216)）或 HSL（hsl(224, 76%, 48%)）颜色值。",
      msgCopiedHex: "已复制颜色 {hex}！",
      msgCopiedSummary: "对比度检测摘要已复制到剪贴板！",
      msgCopiedHexList: "10 级调色板色值已复制！",
      msgCopiedTable: "对比度表格已按纯文本复制！",
      msgCopyFail: "自动复制失败，请重试。",
      summaryHeader: "[颜色对比度与无障碍检测摘要]",
      lumLabel: "相对亮度"
    },
    hi: {
      lblPresets: "त्वरित नमूने:",
      presetBrand: "ब्रांड ब्लू (AA पास)",
      presetDark: "डार्क मोड (AAA पास)",
      presetLow: "कम कंट्रास्ट (ऑटो-फ़िक्स आज़माएं)",
      presetWarm: "वार्म एडिटोरियल (AAA पास)",
      presetEmerald: "एमराल्ड बैज (AAA पास)",
      lblForeground: "टेक्स्ट / आइकन रंग (फ़ोरग्राउंड)",
      lblBackground: "बैकग्राउंड रंग",
      lblLightness: "चमक (Lightness)",
      btnSwap: "⇄ रंग बदलें",
      btnRandom: "रैंडम सुलभ रंग जोड़ी",
      btnCopySummary: "सारांश कॉपी करें",
      lblContrastRatio: "कंट्रास्ट अनुपात",
      gradeAAA: "WCAG AAA उत्कृष्ट",
      gradeAA: "WCAG AA पास",
      gradeLarge: "केवल बड़े टेक्स्ट हेतु (3.0:1+)",
      gradeFail: "कम कंट्रास्ट — असफल",
      polarityDarkOnLight: "हल्के बैकग्राउंड पर गहरा टेक्स्ट",
      polarityLightOnDark: "गहरे बैकग्राउंड पर हल्का टेक्स्ट",
      polarityEqual: "समान चमक स्तर (1.00 : 1)",
      wcagNormalAA: "सामान्य टेक्स्ट (AA)",
      wcagNormalAAA: "सामान्य टेक्स्ट (AAA)",
      wcagLargeAA: "बड़ा टेक्स्ट / शीर्षक (AA)",
      wcagLargeAAA: "बड़ा टेक्स्ट / शीर्षक (AAA)",
      wcagUiAA: "बटन, बॉर्डर और आइकन (AA)",
      req45: "न्यूनतम 4.5 : 1 (सामान्य लेख)",
      req70: "उन्नत 7.0 : 1 (लंबे लेख)",
      req30Large: "न्यूनतम 3.0 : 1 (18pt+ / 14pt बोल्ड)",
      req45Large: "उन्नत 4.5 : 1 (मुख्य शीर्षक)",
      req30Ui: "न्यूनतम 3.0 : 1 (बटन व चार्ट)",
      badgePass: "पास",
      badgeFail: "फेल",
      secAutoFix: "स्मार्ट ऑटो-फ़िक्स रंग सुझाव",
      hintAutoFix: "मूल रंग टोन बनाए रखते हुए AA (4.5:1) या AAA (7.0:1) पूरा करने के लिए किसी सुझाव पर क्लिक करें।",
      hintAllPassed: "शानदार! आपकी रंग जोड़ी उच्चतम WCAG AAA (7.0:1) पठनीयता मानक को पूरा करती है।",
      fixFgAA: "टेक्स्ट AA सुधारें ({hex} · {ratio}:1)",
      fixFgAAA: "टेक्स्ट AAA सुधारें ({hex} · {ratio}:1)",
      fixBgAA: "बैकग्राउंड AA सुधारें ({hex} · {ratio}:1)",
      fixBgAAA: "बैकग्राउंड AAA सुधारें ({hex} · {ratio}:1)",
      fixBothAAA: "दोनों को AAA हेतु सुधारें ({fg} / {bg} · {ratio}:1)",
      secPreview: "लाइव पठनीयता प्रीव्यू",
      prevTag: "पठनीयता जांच",
      prevHeading: "स्पष्ट कंट्रास्ट हर शीर्षक को पढ़ने में आसान बनाता है",
      prevBody: "टेक्स्ट और बैकग्राउंड के बीच पर्याप्त कंट्रास्ट मोबाइल स्क्रीन, प्रेज़ेंटेशन और वेबसाइट पर आरामदायक पढ़ने का अनुभव देता है।",
      prevBtnPrimary: "✓ मुख्य बटन",
      prevBtnOutline: "आउटलाइन बटन",
      secHarmony: "मेल खाते रंग सुझाव (HEX कॉपी करने हेतु क्लिक करें)",
      lblPaletteBase: "आधार:",
      baseForeground: "टेक्स्ट रंग",
      baseBackground: "बैकग्राउंड रंग",
      harmComplementary: "पूरक रंग (Complementary)",
      harmAnalogous1: "समान रंग (-30°)",
      harmAnalogous2: "समान रंग (+30°)",
      harmTriadic1: "ट्रायडिक 1",
      harmTriadic2: "ट्रायडिक 2",
      secScale: "10-चरणीय टिंट और शेड पैलेट (50–900)",
      btnCopyHexList: "पैलेट HEX सूची कॉपी करें",
      tableTitle: "पैलेट कंट्रास्ट संदर्भ तालिका",
      optIncludeHeaders: "हेडर पंक्ति शामिल करें",
      btnCopyTable: "टेबल कॉपी करें (टेक्स्ट)",
      colStep: "चरण",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "सफ़ेद (#FFFFFF) के साथ",
      colVsDark: "गहरे (#111827) के साथ",
      colVsCurrentBg: "वर्तमान BG के साथ",
      colBestText: "अनुशंसित टेक्स्ट",
      txtWhite: "सफ़ेद (#FFFFFF)",
      txtDark: "गहरा (#111827)",
      errInvalidColor: "कृपया मान्य HEX (#1D4ED8), RGB (rgb(29, 78, 216)) या HSL रंग कोड दर्ज करें।",
      msgCopiedHex: "{hex} क्लिपबोर्ड पर कॉपी हो गया!",
      msgCopiedSummary: "कंट्रास्ट सारांश क्लिपबोर्ड पर कॉपी हो गया!",
      msgCopiedHexList: "10-चरणीय पैलेट HEX सूची कॉपी हो गई!",
      msgCopiedTable: "पैलेट तालिका सादे टेक्स्ट में कॉपी हो गई!",
      msgCopyFail: "कॉपी नहीं हो सका। कृपया पुनः प्रयास करें।",
      summaryHeader: "[रंग कंट्रास्ट और पठनीयता सारांश]",
      lumLabel: "चमक"
    },
    es: {
      lblPresets: "Ejemplos rápidos:",
      presetBrand: "Azul de marca (AA)",
      presetDark: "Modo oscuro (AAA)",
      presetLow: "Bajo contraste (Probar autoajuste)",
      presetWarm: "Editorial cálido (AAA)",
      presetEmerald: "Insignia esmeralda (AAA)",
      lblForeground: "Color de texto / icono (Primer plano)",
      lblBackground: "Color de fondo",
      lblLightness: "Luminosidad",
      btnSwap: "⇄ Invertir colores",
      btnRandom: "Par accesible aleatorio",
      btnCopySummary: "Copiar resumen",
      lblContrastRatio: "Relación de contraste",
      gradeAAA: "WCAG AAA Excelente",
      gradeAA: "WCAG AA Aprobado",
      gradeLarge: "Solo texto grande (3.0:1+)",
      gradeFail: "Contraste insuficiente",
      polarityDarkOnLight: "Texto oscuro sobre fondo claro",
      polarityLightOnDark: "Texto claro sobre fondo oscuro",
      polarityEqual: "Misma luminosidad (1.00 : 1)",
      wcagNormalAA: "Texto normal (AA)",
      wcagNormalAAA: "Texto normal (AAA)",
      wcagLargeAA: "Texto grande (AA)",
      wcagLargeAAA: "Texto grande (AAA)",
      wcagUiAA: "Botones, bordes e iconos (AA)",
      req45: "Mínimo 4.5 : 1 (Cuerpo de texto)",
      req70: "Mejorado 7.0 : 1 (Lectura extensa)",
      req30Large: "Mínimo 3.0 : 1 (18pt+ / 14pt negrita)",
      req45Large: "Mejorado 4.5 : 1 (Titulares)",
      req30Ui: "Mínimo 3.0 : 1 (Controles y gráficos)",
      badgePass: "APTO",
      badgeFail: "FALLA",
      secAutoFix: "Sugerencias automáticas de color accesible",
      hintAutoFix: "Haz clic en una sugerencia para cumplir AA (4.5:1) o AAA (7.0:1) conservando el matiz original.",
      hintAllPassed: "¡Excelente! Tu combinación ya supera el nivel máximo WCAG AAA (7.0:1).",
      fixFgAA: "Ajustar texto a AA ({hex} · {ratio}:1)",
      fixFgAAA: "Ajustar texto a AAA ({hex} · {ratio}:1)",
      fixBgAA: "Ajustar fondo a AA ({hex} · {ratio}:1)",
      fixBgAAA: "Ajustar fondo a AAA ({hex} · {ratio}:1)",
      fixBothAAA: "Ajustar ambos a AAA ({fg} / {bg} · {ratio}:1)",
      secPreview: "Vista previa de legibilidad en vivo",
      prevTag: "Control de accesibilidad",
      prevHeading: "Un buen contraste hace que cada titular se lea sin esfuerzo",
      prevBody: "Un contraste adecuado entre texto y fondo garantiza una lectura cómoda en móviles bajo el sol, presentaciones y páginas web.",
      prevBtnPrimary: "✓ Acción principal",
      prevBtnOutline: "Botón secundario",
      secHarmony: "Colores armónicos recomendados (Clic para copiar HEX)",
      lblPaletteBase: "Base:",
      baseForeground: "Color de texto",
      baseBackground: "Color de fondo",
      harmComplementary: "Complementario",
      harmAnalogous1: "Análogo (-30°)",
      harmAnalogous2: "Análogo (+30°)",
      harmTriadic1: "Triádico 1",
      harmTriadic2: "Triádico 2",
      secScale: "Paleta de 10 tonos y matices (50–900)",
      btnCopyHexList: "Copiar lista HEX",
      tableTitle: "Tabla de contraste de la paleta",
      optIncludeHeaders: "Incluir fila de encabezado",
      btnCopyTable: "Copiar tabla (Texto)",
      colStep: "Nivel",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "vs Blanco (#FFFFFF)",
      colVsDark: "vs Oscuro (#111827)",
      colVsCurrentBg: "vs Fondo actual",
      colBestText: "Texto recomendado",
      txtWhite: "Blanco (#FFFFFF)",
      txtDark: "Oscuro (#111827)",
      errInvalidColor: "Introduce un color válido en formato HEX (#1D4ED8), RGB (rgb(29, 78, 216)) o HSL.",
      msgCopiedHex: "¡{hex} copiado al portapapeles!",
      msgCopiedSummary: "¡Resumen de contraste copiado al portapapeles!",
      msgCopiedHexList: "¡Lista HEX de la paleta copiada!",
      msgCopiedTable: "¡Tabla copiada como texto sin formato!",
      msgCopyFail: "No se pudo copiar automáticamente. Inténtalo de nuevo.",
      summaryHeader: "[Resumen de Contraste de Color y Accesibilidad WCAG]",
      lumLabel: "Lum"
    },
    fr: {
      lblPresets: "Exemples rapides :",
      presetBrand: "Bleu marque (AA)",
      presetDark: "Mode sombre (AAA)",
      presetLow: "Faible contraste (Auto-correction)",
      presetWarm: "Éditorial chaud (AAA)",
      presetEmerald: "Badge émeraude (AAA)",
      lblForeground: "Couleur du texte / icône (Premier plan)",
      lblBackground: "Couleur d'arrière-plan",
      lblLightness: "Luminosité",
      btnSwap: "⇄ Inverser les couleurs",
      btnRandom: "Duo accessible aléatoire",
      btnCopySummary: "Copier le résumé",
      lblContrastRatio: "Ratio de contraste",
      gradeAAA: "WCAG AAA Excellent",
      gradeAA: "WCAG AA Conforme",
      gradeLarge: "Grand texte uniquement (3.0:1+)",
      gradeFail: "Contraste insuffisant",
      polarityDarkOnLight: "Texte foncé sur fond clair",
      polarityLightOnDark: "Texte clair sur fond foncé",
      polarityEqual: "Luminosité identique (1.00 : 1)",
      wcagNormalAA: "Texte normal (AA)",
      wcagNormalAAA: "Texte normal (AAA)",
      wcagLargeAA: "Grand texte (AA)",
      wcagLargeAAA: "Grand texte (AAA)",
      wcagUiAA: "Boutons, bordures & icônes (AA)",
      req45: "Minimum 4.5 : 1 (Corps de texte)",
      req70: "Renforcé 7.0 : 1 (Lecture longue)",
      req30Large: "Minimum 3.0 : 1 (18pt+ / 14pt gras)",
      req45Large: "Renforcé 4.5 : 1 (Titres)",
      req30Ui: "Minimum 3.0 : 1 (Composants & graphiques)",
      badgePass: "OK",
      badgeFail: "ÉCHEC",
      secAutoFix: "Correction automatique de couleur accessible",
      hintAutoFix: "Cliquez sur une suggestion pour atteindre AA (4.5:1) ou AAA (7.0:1) tout en gardant votre teinte.",
      hintAllPassed: "Parfait ! Votre duo respecte déjà le niveau maximal WCAG AAA (7.0:1).",
      fixFgAA: "Corriger texte pour AA ({hex} · {ratio}:1)",
      fixFgAAA: "Corriger texte pour AAA ({hex} · {ratio}:1)",
      fixBgAA: "Corriger fond pour AA ({hex} · {ratio}:1)",
      fixBgAAA: "Corriger fond pour AAA ({hex} · {ratio}:1)",
      fixBothAAA: "Ajuster les deux pour AAA ({fg} / {bg} · {ratio}:1)",
      secPreview: "Aperçu de lisibilité en direct",
      prevTag: "Test d'accessibilité",
      prevHeading: "Un contraste net rend chaque titre agréable à lire",
      prevBody: "Un bon contraste entre le texte et l'arrière-plan assure une lecture confortable sur mobile en plein soleil, projecteur et écran.",
      prevBtnPrimary: "✓ Action principale",
      prevBtnOutline: "Bouton secondaire",
      secHarmony: "Harmonies de couleurs (Cliquer pour copier le HEX)",
      lblPaletteBase: "Base :",
      baseForeground: "Couleur du texte",
      baseBackground: "Couleur du fond",
      harmComplementary: "Complémentaire",
      harmAnalogous1: "Analogue (-30°)",
      harmAnalogous2: "Analogue (+30°)",
      harmTriadic1: "Triadique 1",
      harmTriadic2: "Triadique 2",
      secScale: "Palette de 10 nuances (50–900)",
      btnCopyHexList: "Copier la liste HEX",
      tableTitle: "Tableau de contraste de la palette",
      optIncludeHeaders: "Inclure la ligne d'en-tête",
      btnCopyTable: "Copier le tableau (Texte)",
      colStep: "Nuance",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "vs Blanc (#FFFFFF)",
      colVsDark: "vs Foncé (#111827)",
      colVsCurrentBg: "vs Fond actuel",
      colBestText: "Texte conseillé",
      txtWhite: "Blanc (#FFFFFF)",
      txtDark: "Foncé (#111827)",
      errInvalidColor: "Veuillez saisir une couleur HEX (#1D4ED8), RGB (rgb(29, 78, 216)) ou HSL valide.",
      msgCopiedHex: "{hex} copié dans le presse-papiers !",
      msgCopiedSummary: "Résumé du contraste copié !",
      msgCopiedHexList: "Liste HEX de la palette copiée !",
      msgCopiedTable: "Tableau copié en texte brut !",
      msgCopyFail: "Échec de la copie automatique. Veuillez réessayer.",
      summaryHeader: "[Résumé du Contraste des Couleurs & Accessibilité WCAG]",
      lumLabel: "Lum"
    },
    ja: {
      lblPresets: "サンプル配色：",
      presetBrand: "ブランドブルー (AA合格)",
      presetDark: "ダークモード (AAA合格)",
      presetLow: "低コントラスト (自動補正を体験)",
      presetWarm: "ウォーム紙面風 (AAA合格)",
      presetEmerald: "エメラルドバッジ (AAA合格)",
      lblForeground: "文字・アイコン色（前景色）",
      lblBackground: "背景色",
      lblLightness: "明度スライダー",
      btnSwap: "⇄ 文字色と背景色を入れ替え",
      btnRandom: "ランダム合格ペア",
      btnCopySummary: "判定結果をコピー",
      lblContrastRatio: "コントラスト比",
      gradeAAA: "WCAG AAA 最高評価",
      gradeAA: "WCAG AA 基準クリア",
      gradeLarge: "大きい文字のみ合格 (3.0:1+)",
      gradeFail: "コントラスト不足（不合格）",
      polarityDarkOnLight: "明るい背景に暗い文字",
      polarityLightOnDark: "暗い背景に明るい文字",
      polarityEqual: "同じ明るさ (1.00 : 1)",
      wcagNormalAA: "通常テキスト (AA)",
      wcagNormalAAA: "通常テキスト (AAA)",
      wcagLargeAA: "大きいテキスト・見出し (AA)",
      wcagLargeAAA: "大きいテキスト・見出し (AAA)",
      wcagUiAA: "ボタン・枠線・アイコン (AA)",
      req45: "最低 4.5 : 1（本文の標準基準）",
      req70: "推奨 7.0 : 1（長文・高視認性）",
      req30Large: "最低 3.0 : 1（18pt以上 / 14pt太字）",
      req45Large: "推奨 4.5 : 1（主要見出し）",
      req30Ui: "最低 3.0 : 1（UI部品・グラフ）",
      badgePass: "合格",
      badgeFail: "不適",
      secAutoFix: "基準クリア色のワンクリック自動補正",
      hintAutoFix: "元の色相・鮮やかさを保ったまま、AA (4.5:1) または AAA (7.0:1) を満たす最も近い色へワンクリックで補正します。",
      hintAllPassed: "現在の配色は最高水準の WCAG AAA (7.0:1以上) をすべてクリアしています。",
      fixFgAA: "文字色をAA補正 ({hex} · {ratio}:1)",
      fixFgAAA: "文字色をAAA補正 ({hex} · {ratio}:1)",
      fixBgAA: "背景色をAA補正 ({hex} · {ratio}:1)",
      fixBgAAA: "背景色をAAA補正 ({hex} · {ratio}:1)",
      fixBothAAA: "両方をAAA補正 ({fg} / {bg} · {ratio}:1)",
      secPreview: "リアルタイム視認性プレビュー",
      prevTag: "アクセシビリティ確認",
      prevHeading: "十分なコントラスト比は見出しを一目で読みやすくします",
      prevBody: "文字と背景の明度差が適切であれば、屋外のスマホ画面やプレゼン資料、Webページでも目の負担なく快適に読めます。",
      prevBtnPrimary: "✓ メインボタン",
      prevBtnOutline: "アウトラインボタン",
      secHarmony: "相性の良い配色ハーモニー（クリックでHEXコピー）",
      lblPaletteBase: "基準色：",
      baseForeground: "文字色ベース",
      baseBackground: "背景色ベース",
      harmComplementary: "補色（アクセント）",
      harmAnalogous1: "類似色 (-30°)",
      harmAnalogous2: "類似色 (+30°)",
      harmTriadic1: "トライアド 1",
      harmTriadic2: "トライアド 2",
      secScale: "10段階ティント＆シェードパレット (50–900)",
      btnCopyHexList: "パレットHEX一覧をコピー",
      tableTitle: "パレット別コントラスト比一覧表",
      optIncludeHeaders: "見出し行を含めてコピー",
      btnCopyTable: "表データをコピー",
      colStep: "段階",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "白 (#FFFFFF) との比",
      colVsDark: "濃色 (#111827) との比",
      colVsCurrentBg: "現在の背景との比",
      colBestText: "推奨テキスト色",
      txtWhite: "白 (#FFFFFF)",
      txtDark: "濃色 (#111827)",
      errInvalidColor: "有効な HEX（#1D4ED8）、RGB（rgb(29, 78, 216)）、または HSL カラーコードを入力してください。",
      msgCopiedHex: "{hex} をコピーしました！",
      msgCopiedSummary: "コントラスト判定サマリーをコピーしました！",
      msgCopiedHexList: "10段階パレットのHEX一覧をコピーしました！",
      msgCopiedTable: "パレット表をプレーンテキストでコピーしました！",
      msgCopyFail: "コピーに失敗しました。もう一度お試しください。",
      summaryHeader: "[カラーコントラスト＆WCAGアクセシビリティ判定結果]",
      lumLabel: "相対輝度"
    },
    pt: {
      lblPresets: "Exemplos rápidos:",
      presetBrand: "Azul da marca (AA)",
      presetDark: "Modo escuro (AAA)",
      presetLow: "Baixo contraste (Testar ajuste)",
      presetWarm: "Editorial quente (AAA)",
      presetEmerald: "Selo esmeralda (AAA)",
      lblForeground: "Cor do texto / ícone (Primeiro plano)",
      lblBackground: "Cor de fundo",
      lblLightness: "Luminosidade",
      btnSwap: "⇄ Inverter cores",
      btnRandom: "Par acessível aleatório",
      btnCopySummary: "Copiar resumo",
      lblContrastRatio: "Taxa de contraste",
      gradeAAA: "WCAG AAA Excelente",
      gradeAA: "WCAG AA Aprovado",
      gradeLarge: "Apenas texto grande (3.0:1+)",
      gradeFail: "Contraste insuficiente",
      polarityDarkOnLight: "Texto escuro sobre fundo claro",
      polarityLightOnDark: "Texto claro sobre fundo escuro",
      polarityEqual: "Mesma luminosidade (1.00 : 1)",
      wcagNormalAA: "Texto normal (AA)",
      wcagNormalAAA: "Texto normal (AAA)",
      wcagLargeAA: "Texto grande (AA)",
      wcagLargeAAA: "Texto grande (AAA)",
      wcagUiAA: "Botões, bordas e ícones (AA)",
      req45: "Mínimo 4.5 : 1 (Corpo de texto)",
      req70: "Aprimorado 7.0 : 1 (Leitura longa)",
      req30Large: "Mínimo 3.0 : 1 (18pt+ / 14pt negrito)",
      req45Large: "Aprimorado 4.5 : 1 (Títulos)",
      req30Ui: "Mínimo 3.0 : 1 (Controles e gráficos)",
      badgePass: "APROVADO",
      badgeFail: "FALHOU",
      secAutoFix: "Sugestões automáticas de cor acessível",
      hintAutoFix: "Clique em uma sugestão abaixo para atingir AA (4.5:1) ou AAA (7.0:1) mantendo o matiz da cor.",
      hintAllPassed: "Ótimo! Sua combinação já atende ao nível máximo WCAG AAA (7.0:1).",
      fixFgAA: "Ajustar texto p/ AA ({hex} · {ratio}:1)",
      fixFgAAA: "Ajustar texto p/ AAA ({hex} · {ratio}:1)",
      fixBgAA: "Ajustar fundo p/ AA ({hex} · {ratio}:1)",
      fixBgAAA: "Ajustar fundo p/ AAA ({hex} · {ratio}:1)",
      fixBothAAA: "Ajustar ambos p/ AAA ({fg} / {bg} · {ratio}:1)",
      secPreview: "Pré-visualização de legibilidade ao vivo",
      prevTag: "Verificação de leitura",
      prevHeading: "O contraste nítido torna qualquer título fácil de ler",
      prevBody: "Um bom contraste entre texto e fundo garante leitura confortável em celulares sob luz forte, apresentações e sites.",
      prevBtnPrimary: "✓ Ação principal",
      prevBtnOutline: "Botão secundário",
      secHarmony: "Cores harmônicas sugeridas (Clique para copiar HEX)",
      lblPaletteBase: "Base:",
      baseForeground: "Cor do texto",
      baseBackground: "Cor do fundo",
      harmComplementary: "Complementar",
      harmAnalogous1: "Análoga (-30°)",
      harmAnalogous2: "Análoga (+30°)",
      harmTriadic1: "Tríade 1",
      harmTriadic2: "Tríade 2",
      secScale: "Paleta de 10 tons e sombras (50–900)",
      btnCopyHexList: "Copiar lista HEX",
      tableTitle: "Tabela de contraste da paleta",
      optIncludeHeaders: "Incluir linha de cabeçalho",
      btnCopyTable: "Copiar tabela (Texto)",
      colStep: "Tom",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "vs Branco (#FFFFFF)",
      colVsDark: "vs Escuro (#111827)",
      colVsCurrentBg: "vs Fundo atual",
      colBestText: "Texto recomendado",
      txtWhite: "Branco (#FFFFFF)",
      txtDark: "Escuro (#111827)",
      errInvalidColor: "Digite uma cor válida em formato HEX (#1D4ED8), RGB (rgb(29, 78, 216)) ou HSL.",
      msgCopiedHex: "{hex} copiado para a área de transferência!",
      msgCopiedSummary: "Resumo de contraste copiado!",
      msgCopiedHexList: "Lista HEX da paleta copiada!",
      msgCopiedTable: "Tabela copiada como texto simples!",
      msgCopyFail: "Não foi possível copiar automaticamente. Tente novamente.",
      summaryHeader: "[Resumo de Contraste de Cores e Acessibilidade WCAG]",
      lumLabel: "Lum"
    },
    de: {
      lblPresets: "Schnellbeispiele:",
      presetBrand: "Markenblau (AA)",
      presetDark: "Dark Mode (AAA)",
      presetLow: "Wenig Kontrast (Auto-Fix testen)",
      presetWarm: "Warmes Editorial (AAA)",
      presetEmerald: "Smaragd-Badge (AAA)",
      lblForeground: "Text- / Icon-Farbe (Vordergrund)",
      lblBackground: "Hintergrundfarbe",
      lblLightness: "Helligkeit",
      btnSwap: "⇄ Farben tauschen",
      btnRandom: "Zufälliges barrierefreies Paar",
      btnCopySummary: "Zusammenfassung kopieren",
      lblContrastRatio: "Kontrastverhältnis",
      gradeAAA: "WCAG AAA Hervorragend",
      gradeAA: "WCAG AA Bestanden",
      gradeLarge: "Nur großer Text (3.0:1+)",
      gradeFail: "Kontrast zu niedrig",
      polarityDarkOnLight: "Dunkler Text auf hellem Hintergrund",
      polarityLightOnDark: "Heller Text auf dunklem Hintergrund",
      polarityEqual: "Gleiche Helligkeit (1.00 : 1)",
      wcagNormalAA: "Normaler Text (AA)",
      wcagNormalAAA: "Normaler Text (AAA)",
      wcagLargeAA: "Großer Text / Überschrift (AA)",
      wcagLargeAAA: "Großer Text / Überschrift (AAA)",
      wcagUiAA: "Buttons, Rahmen & Icons (AA)",
      req45: "Mindestens 4.5 : 1 (Fließtext)",
      req70: "Erhöht 7.0 : 1 (Lange Texte)",
      req30Large: "Mindestens 3.0 : 1 (ab 18pt / 14pt fett)",
      req45Large: "Erhöht 4.5 : 1 (Überschriften)",
      req30Ui: "Mindestens 3.0 : 1 (Bedienelemente & Grafiken)",
      badgePass: "BESTANDEN",
      badgeFail: "FEHLER",
      secAutoFix: "Automatische barrierefreie Farbvorschläge",
      hintAutoFix: "Klicken Sie auf einen Vorschlag, um AA (4.5:1) oder AAA (7.0:1) bei gleichem Farbton sofort zu erreichen.",
      hintAllPassed: "Perfekt! Ihre Farbkombination erfüllt bereits den höchsten WCAG-AAA-Standard (7.0:1).",
      fixFgAA: "Text auf AA anpassen ({hex} · {ratio}:1)",
      fixFgAAA: "Text auf AAA anpassen ({hex} · {ratio}:1)",
      fixBgAA: "Hintergrund auf AA anpassen ({hex} · {ratio}:1)",
      fixBgAAA: "Hintergrund auf AAA anpassen ({hex} · {ratio}:1)",
      fixBothAAA: "Beide auf AAA anpassen ({fg} / {bg} · {ratio}:1)",
      secPreview: "Live-Lesbarkeitsvorschau",
      prevTag: "Barrierefreiheits-Check",
      prevHeading: "Klarer Kontrast macht jede Überschrift mühelos lesbar",
      prevBody: "Ausreichender Kontrast zwischen Text und Hintergrund sorgt auf Smartphones im Sonnenlicht, Präsentationen und Websites für entspanntes Lesen.",
      prevBtnPrimary: "✓ Primäre Aktion",
      prevBtnOutline: "Sekundärer Button",
      secHarmony: "Harmonische Begleitfarben (Klick kopiert HEX)",
      lblPaletteBase: "Basis:",
      baseForeground: "Textfarbe",
      baseBackground: "Hintergrundfarbe",
      harmComplementary: "Komplementär",
      harmAnalogous1: "Analog (-30°)",
      harmAnalogous2: "Analog (+30°)",
      harmTriadic1: "Triadisch 1",
      harmTriadic2: "Triadisch 2",
      secScale: "10-stufige Farbpalette (50–900)",
      btnCopyHexList: "Paletten-HEX kopieren",
      tableTitle: "Kontrasttabelle der Farbpalette",
      optIncludeHeaders: "Kopfzeile einschließen",
      btnCopyTable: "Tabelle kopieren (Text)",
      colStep: "Stufe",
      colHex: "HEX",
      colRgb: "RGB",
      colVsWhite: "vs Weiß (#FFFFFF)",
      colVsDark: "vs Dunkel (#111827)",
      colVsCurrentBg: "vs Aktueller HG",
      colBestText: "Empfohlener Text",
      txtWhite: "Weiß (#FFFFFF)",
      txtDark: "Dunkel (#111827)",
      errInvalidColor: "Bitte geben Sie eine gültige HEX- (#1D4ED8), RGB- (rgb(29, 78, 216)) oder HSL-Farbe ein.",
      msgCopiedHex: "{hex} in die Zwischenablage kopiert!",
      msgCopiedSummary: "Kontrast-Zusammenfassung kopiert!",
      msgCopiedHexList: "10-stufige HEX-Liste kopiert!",
      msgCopiedTable: "Palettentabelle als reiner Text kopiert!",
      msgCopyFail: "Automatisches Kopieren fehlgeschlagen. Bitte erneut versuchen.",
      summaryHeader: "[Farbkontrast- & WCAG-Barrierefreiheits-Übersicht]",
      lumLabel: "Lum"
    }
  };

  /* =========================
   * 3. Browser UI Controller
   * ========================= */

  function getLang() {
    return (window.MiniToolkitI18n && window.MiniToolkitI18n.getLang()) || "en";
  }

  function dict() {
    const lang = getLang();
    return I18N[lang] || I18N.en;
  }

  function tpl(str, vars) {
    return String(str || "").replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
  }

  let state = {
    fgHex: DEFAULTS.fg,
    bgHex: DEFAULTS.bg,
    fgHue: 224,
    fgSat: 76,
    bgHue: 0,
    bgSat: 0,
    paletteSource: DEFAULTS.paletteSource
  };

  let lastEval = null;
  let lastScale = [];
  let statusTimer = null;

  const fgPicker = document.getElementById("ccc-fg-picker");
  const fgInput = document.getElementById("ccc-fg-input");
  const fgLightness = document.getElementById("ccc-fg-lightness");
  const fgLVal = document.getElementById("ccc-fg-l-val");
  const fgMeta = document.getElementById("ccc-fg-meta");

  const bgPicker = document.getElementById("ccc-bg-picker");
  const bgInput = document.getElementById("ccc-bg-input");
  const bgLightness = document.getElementById("ccc-bg-lightness");
  const bgLVal = document.getElementById("ccc-bg-l-val");
  const bgMeta = document.getElementById("ccc-bg-meta");

  const errorBanner = document.getElementById("ccc-error-banner");
  const statusEl = document.getElementById("ccc-status");

  function showStatus(msg, isError) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = "status-bar show " + (isError ? "error" : "success");
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      statusEl.className = "status-bar";
    }, 2800);
  }

  async function copyPlainText(text, successMsg) {
    const t = dict();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showStatus(successMsg, false);
        return;
      }
    } catch {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showStatus(successMsg, false);
    } catch {
      showStatus(t.msgCopyFail, true);
    }
  }

  function syncHueSatMemory(parsedFg, parsedBg) {
    if (parsedFg && parsedFg.s > 0) {
      state.fgHue = parsedFg.h;
      state.fgSat = parsedFg.s;
    } else if (parsedFg && parsedFg.l > 0 && parsedFg.l < 100) {
      state.fgHue = 0;
      state.fgSat = 0;
    }
    if (parsedBg && parsedBg.s > 0) {
      state.bgHue = parsedBg.h;
      state.bgSat = parsedBg.s;
    } else if (parsedBg && parsedBg.l > 0 && parsedBg.l < 100) {
      state.bgHue = 0;
      state.bgSat = 0;
    }
  }

  function setColors(nextFg, nextBg, syncTextInputs) {
    const pFg = parseColor(nextFg);
    const pBg = parseColor(nextBg);
    if (!pFg || !pBg) return;

    state.fgHex = pFg.hex;
    state.bgHex = pBg.hex;
    syncHueSatMemory(pFg, pBg);

    fgPicker.value = pFg.hex.toLowerCase();
    bgPicker.value = pBg.hex.toLowerCase();
    if (syncTextInputs !== false) {
      fgInput.value = pFg.hex;
      bgInput.value = pBg.hex;
    }
    errorBanner.hidden = true;
    updatePresetPills();
    renderAll();
  }

  function updatePresetPills() {
    document.querySelectorAll("#ccc-presets .cat-pill").forEach((btn) => {
      const match =
        (btn.dataset.fg || "").toUpperCase() === state.fgHex &&
        (btn.dataset.bg || "").toUpperCase() === state.bgHex;
      btn.classList.toggle("active", match);
    });
  }

  function setBadge(id, passed, t) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = passed ? t.badgePass : t.badgeFail;
    el.className = "ccc-badge " + (passed ? "pass" : "fail");
  }

  function renderAutoFix(ev, t) {
    const hintEl = document.getElementById("ccc-autofix-hint");
    const btnsEl = document.getElementById("ccc-autofix-btns");
    btnsEl.innerHTML = "";

    if (ev.normalAAA) {
      hintEl.textContent = t.hintAllPassed;
      return;
    }

    hintEl.textContent = t.hintAutoFix;
    const actions = [];

    if (!ev.normalAA) {
      const fgAA = suggestAccessibleColor(state.fgHex, state.bgHex, 4.5, "fg");
      if (fgAA && fgAA.changed) {
        actions.push({
          label: tpl(t.fixFgAA, { hex: fgAA.hex, ratio: fgAA.ratioDisplay }),
          dotHex: fgAA.hex,
          onClick: () => setColors(fgAA.hex, state.bgHex, true)
        });
      }
      const bgAA = suggestAccessibleColor(state.fgHex, state.bgHex, 4.5, "bg");
      if (bgAA && bgAA.changed) {
        actions.push({
          label: tpl(t.fixBgAA, { hex: bgAA.hex, ratio: bgAA.ratioDisplay }),
          dotHex: bgAA.hex,
          onClick: () => setColors(state.fgHex, bgAA.hex, true)
        });
      }
    }

    const fgAAA = suggestAccessibleColor(state.fgHex, state.bgHex, 7.0, "fg");
    if (fgAAA && fgAAA.changed) {
      actions.push({
        label: tpl(t.fixFgAAA, { hex: fgAAA.hex, ratio: fgAAA.ratioDisplay }),
        dotHex: fgAAA.hex,
        onClick: () => setColors(fgAAA.hex, state.bgHex, true)
      });
    }

    const bgAAA = suggestAccessibleColor(state.fgHex, state.bgHex, 7.0, "bg");
    if (bgAAA && bgAAA.changed) {
      actions.push({
        label: tpl(t.fixBgAAA, { hex: bgAAA.hex, ratio: bgAAA.ratioDisplay }),
        dotHex: bgAAA.hex,
        onClick: () => setColors(state.fgHex, bgAAA.hex, true)
      });
    }

    if (!fgAAA && !bgAAA) {
      const dual = suggestDualAccessiblePair(state.fgHex, state.bgHex, 7.0);
      if (dual) {
        actions.push({
          label: tpl(t.fixBothAAA, { fg: dual.fgHex, bg: dual.bgHex, ratio: dual.ratioDisplay }),
          dotHex: dual.fgHex,
          onClick: () => setColors(dual.fgHex, dual.bgHex, true)
        });
      }
    }

    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ccc-fix-btn";
      const dot = document.createElement("span");
      dot.className = "ccc-fix-dot";
      dot.style.backgroundColor = act.dotHex;
      const span = document.createElement("span");
      span.textContent = act.label;
      btn.appendChild(dot);
      btn.appendChild(span);
      btn.addEventListener("click", act.onClick);
      btnsEl.appendChild(btn);
    });
  }

  function renderPaletteAndHarmonies(t) {
    const baseHex = state.paletteSource === "bg" ? state.bgHex : state.fgHex;
    const harmonies = generateHarmonies(baseHex);
    const harmGrid = document.getElementById("ccc-harmony-grid");
    harmGrid.innerHTML = "";

    const harmNameMap = {
      complementary: t.harmComplementary,
      analogous1: t.harmAnalogous1,
      analogous2: t.harmAnalogous2,
      triadic1: t.harmTriadic1,
      triadic2: t.harmTriadic2
    };

    harmonies.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "ccc-harmony-card";
      card.innerHTML = `
        <div class="ccc-harmony-swatch" style="background:${item.hex};"></div>
        <div class="ccc-harmony-meta">
          <div class="ccc-harmony-name">${harmNameMap[item.id] || item.id}</div>
          <div class="ccc-harmony-hex">${item.hex}</div>
        </div>
      `;
      card.addEventListener("click", () => {
        copyPlainText(item.hex, tpl(t.msgCopiedHex, { hex: item.hex }));
      });
      harmGrid.appendChild(card);
    });

    lastScale = generatePaletteScale(baseHex, state.bgHex);
    const strip = document.getElementById("ccc-scale-strip");
    strip.innerHTML = "";
    lastScale.forEach((row) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "ccc-scale-chip";
      chip.style.backgroundColor = row.hex;
      chip.style.color = row.bestTextHex;
      chip.innerHTML = `
        <span class="ccc-scale-step">${row.step}</span>
        <span class="ccc-scale-hex">${row.hex}</span>
      `;
      chip.addEventListener("click", () => {
        copyPlainText(row.hex, tpl(t.msgCopiedHex, { hex: row.hex }));
      });
      strip.appendChild(chip);
    });

    const tbody = document.getElementById("ccc-table-body");
    tbody.innerHTML = "";
    lastScale.forEach((row) => {
      const tr = document.createElement("tr");
      const recLabel = row.bestTextHex === "#FFFFFF" ? t.txtWhite : t.txtDark;
      tr.innerHTML = `
        <td><strong>${row.step}</strong></td>
        <td style="font-family:var(--font-mono);"><span class="ccc-mini-swatch" style="background:${row.hex};"></span>${row.hex}</td>
        <td style="font-family:var(--font-mono);">${row.rgbText}</td>
        <td>${row.contrastWhiteDisplay} : 1</td>
        <td>${row.contrastDarkDisplay} : 1</td>
        <td><strong>${row.contrastBgDisplay} : 1</strong></td>
        <td>${recLabel}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderAll() {
    const t = dict();
    const ev = evaluateWcag(state.fgHex, state.bgHex);
    if (!ev) return;
    lastEval = ev;

    fgLightness.value = ev.fg.l;
    fgLVal.textContent = ev.fg.l + "%";
    fgMeta.textContent = `rgb(${ev.fg.r}, ${ev.fg.g}, ${ev.fg.b}) · hsl(${ev.fg.h}, ${ev.fg.s}%, ${ev.fg.l}%) · ${t.lumLabel} ${(ev.fgLuminance * 100).toFixed(1)}%`;

    bgLightness.value = ev.bg.l;
    bgLVal.textContent = ev.bg.l + "%";
    bgMeta.textContent = `rgb(${ev.bg.r}, ${ev.bg.g}, ${ev.bg.b}) · hsl(${ev.bg.h}, ${ev.bg.s}%, ${ev.bg.l}%) · ${t.lumLabel} ${(ev.bgLuminance * 100).toFixed(1)}%`;

    document.getElementById("ccc-ratio-val").textContent = `${ev.ratioDisplay} : 1`;

    const gradeEl = document.getElementById("ccc-grade-badge");
    if (ev.grade === "AAA") {
      gradeEl.textContent = t.gradeAAA;
      gradeEl.className = "ccc-grade-pill is-aaa";
    } else if (ev.grade === "AA") {
      gradeEl.textContent = t.gradeAA;
      gradeEl.className = "ccc-grade-pill is-aa";
    } else if (ev.grade === "AA Large") {
      gradeEl.textContent = t.gradeLarge;
      gradeEl.className = "ccc-grade-pill is-large";
    } else {
      gradeEl.textContent = t.gradeFail;
      gradeEl.className = "ccc-grade-pill is-fail";
    }

    const polEl = document.getElementById("ccc-polarity-note");
    if (Math.abs(ev.fgLuminance - ev.bgLuminance) < 1e-6) {
      polEl.textContent = t.polarityEqual;
    } else {
      polEl.textContent = ev.isLightOnDark ? t.polarityLightOnDark : t.polarityDarkOnLight;
    }

    setBadge("ccc-badge-normal-aa", ev.normalAA, t);
    setBadge("ccc-badge-normal-aaa", ev.normalAAA, t);
    setBadge("ccc-badge-large-aa", ev.largeAA, t);
    setBadge("ccc-badge-large-aaa", ev.largeAAA, t);
    setBadge("ccc-badge-ui-aa", ev.uiAA, t);

    renderAutoFix(ev, t);

    // Live UI Preview
    const card = document.getElementById("ccc-preview-card");
    const solidBtn = document.getElementById("ccc-prev-btn-solid");
    const outlineBtn = document.getElementById("ccc-prev-btn-outline");
    card.style.backgroundColor = state.bgHex;
    card.style.color = state.fgHex;
    solidBtn.style.backgroundColor = state.fgHex;
    solidBtn.style.color = state.bgHex;
    outlineBtn.style.color = state.fgHex;
    outlineBtn.style.borderColor = state.fgHex;

    renderPaletteAndHarmonies(t);
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });
    if (!errorBanner.hidden) {
      errorBanner.textContent = t.errInvalidColor;
    }
    renderAll();
  }

  /* =========================
   * 4. Event Listeners
   * ========================= */

  document.querySelectorAll("#ccc-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      setColors(btn.dataset.fg, btn.dataset.bg, true);
    });
  });

  fgPicker.addEventListener("input", () => {
    setColors(fgPicker.value, state.bgHex, true);
  });

  bgPicker.addEventListener("input", () => {
    setColors(state.fgHex, bgPicker.value, true);
  });

  function handleTextColorInput(which) {
    const t = dict();
    const raw = which === "fg" ? fgInput.value : bgInput.value;
    const parsed = parseColor(raw);
    if (!parsed) {
      errorBanner.textContent = t.errInvalidColor;
      errorBanner.hidden = false;
      return;
    }
    errorBanner.hidden = true;
    if (which === "fg") {
      state.fgHex = parsed.hex;
      syncHueSatMemory(parsed, null);
      fgPicker.value = parsed.hex.toLowerCase();
    } else {
      state.bgHex = parsed.hex;
      syncHueSatMemory(null, parsed);
      bgPicker.value = parsed.hex.toLowerCase();
    }
    updatePresetPills();
    renderAll();
  }

  fgInput.addEventListener("input", () => handleTextColorInput("fg"));
  bgInput.addEventListener("input", () => handleTextColorInput("bg"));

  fgInput.addEventListener("blur", () => {
    if (parseColor(fgInput.value)) {
      fgInput.value = state.fgHex;
      errorBanner.hidden = true;
    }
  });

  bgInput.addEventListener("blur", () => {
    if (parseColor(bgInput.value)) {
      bgInput.value = state.bgHex;
      errorBanner.hidden = true;
    }
  });

  fgLightness.addEventListener("input", () => {
    const l = parseInt(fgLightness.value, 10);
    const nextHex = hslToHex(state.fgHue, state.fgSat, l);
    state.fgHex = nextHex;
    fgPicker.value = nextHex.toLowerCase();
    fgInput.value = nextHex;
    errorBanner.hidden = true;
    updatePresetPills();
    renderAll();
  });

  bgLightness.addEventListener("input", () => {
    const l = parseInt(bgLightness.value, 10);
    const nextHex = hslToHex(state.bgHue, state.bgSat, l);
    state.bgHex = nextHex;
    bgPicker.value = nextHex.toLowerCase();
    bgInput.value = nextHex;
    errorBanner.hidden = true;
    updatePresetPills();
    renderAll();
  });

  document.getElementById("ccc-fg-copy").addEventListener("click", () => {
    const t = dict();
    copyPlainText(state.fgHex, tpl(t.msgCopiedHex, { hex: state.fgHex }));
  });

  document.getElementById("ccc-bg-copy").addEventListener("click", () => {
    const t = dict();
    copyPlainText(state.bgHex, tpl(t.msgCopiedHex, { hex: state.bgHex }));
  });

  document.getElementById("ccc-swap-btn").addEventListener("click", () => {
    setColors(state.bgHex, state.fgHex, true);
  });

  document.getElementById("ccc-random-btn").addEventListener("click", () => {
    const darkMode = Math.random() < 0.45;
    const h = Math.floor(Math.random() * 360);
    const s = 55 + Math.floor(Math.random() * 35);
    let fgHex;
    let bgHex;
    if (darkMode) {
      bgHex = hslToHex(h, Math.min(45, s), 10 + Math.floor(Math.random() * 8));
      fgHex = hslToHex((h + 15) % 360, Math.min(70, s), 90 + Math.floor(Math.random() * 8));
    } else {
      bgHex = hslToHex(h, Math.min(50, s), 95 + Math.floor(Math.random() * 5));
      fgHex = hslToHex(h, s, 20 + Math.floor(Math.random() * 14));
    }
    const fixed = suggestAccessibleColor(fgHex, bgHex, 4.8, "fg");
    if (fixed) fgHex = fixed.hex;
    setColors(fgHex, bgHex, true);
  });

  document.getElementById("ccc-copy-summary-btn").addEventListener("click", () => {
    if (!lastEval) return;
    const t = dict();
    const lines = [
      t.summaryHeader,
      `${t.lblForeground}: ${state.fgHex} (rgb(${lastEval.fg.r}, ${lastEval.fg.g}, ${lastEval.fg.b}))`,
      `${t.lblBackground}: ${state.bgHex} (rgb(${lastEval.bg.r}, ${lastEval.bg.g}, ${lastEval.bg.b}))`,
      `${t.lblContrastRatio}: ${lastEval.ratioDisplay} : 1 (${lastEval.grade})`,
      `${t.wcagNormalAA}: ${lastEval.normalAA ? t.badgePass : t.badgeFail}`,
      `${t.wcagNormalAAA}: ${lastEval.normalAAA ? t.badgePass : t.badgeFail}`,
      `${t.wcagLargeAA}: ${lastEval.largeAA ? t.badgePass : t.badgeFail}`,
      `${t.wcagUiAA}: ${lastEval.uiAA ? t.badgePass : t.badgeFail}`
    ];
    copyPlainText(lines.join("\n"), t.msgCopiedSummary);
  });

  document.getElementById("ccc-reset-btn").addEventListener("click", () => {
    state.paletteSource = DEFAULTS.paletteSource;
    document.querySelectorAll("#ccc-palette-source .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.source === state.paletteSource);
    });
    setColors(DEFAULTS.fg, DEFAULTS.bg, true);
  });

  document.querySelectorAll("#ccc-palette-source .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.paletteSource = btn.dataset.source === "bg" ? "bg" : "fg";
      document.querySelectorAll("#ccc-palette-source .cat-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.source === state.paletteSource);
      });
      renderPaletteAndHarmonies(dict());
    });
  });

  document.getElementById("ccc-copy-hexlist-btn").addEventListener("click", () => {
    if (!lastScale.length) return;
    const t = dict();
    const lines = lastScale.map((r) => `${r.step}: ${r.hex}`);
    copyPlainText(lines.join("\n"), t.msgCopiedHexList);
  });

  document.getElementById("ccc-copy-table-btn").addEventListener("click", () => {
    if (!lastScale.length) return;
    const t = dict();
    const includeHeader = document.getElementById("ccc-include-header").checked;
    const lines = [];
    if (includeHeader) {
      lines.push([
        t.colStep,
        t.colHex,
        t.colRgb,
        t.colVsWhite,
        t.colVsDark,
        t.colVsCurrentBg,
        t.colBestText
      ].join("\t"));
    }
    lastScale.forEach((row) => {
      const recLabel = row.bestTextHex === "#FFFFFF" ? t.txtWhite : t.txtDark;
      lines.push([
        row.step,
        row.hex,
        row.rgbText,
        `${row.contrastWhiteDisplay}:1`,
        `${row.contrastDarkDisplay}:1`,
        `${row.contrastBgDisplay}:1`,
        recLabel
      ].join("\t"));
    });
    copyPlainText(lines.join("\n"), t.msgCopiedTable);
  });

  setColors(DEFAULTS.fg, DEFAULTS.bg, true);
  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  applyLanguage();
})();
