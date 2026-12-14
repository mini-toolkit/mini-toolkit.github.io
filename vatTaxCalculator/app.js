(function () {
  "use strict";

  const DEFAULTS = {
    mode: "add",
    preset: "kr",
    amount: 100000,
    rate: 10,
    round: "int"
  };

  const I18N = {
    en: {
      modeAdd: "Supply Price → Total (Add VAT)",
      modeExtract: "Total (incl. VAT) → Reverse Calculate",
      presetLabel: "Quick Tax Rate Presets",
      presetKr: "Korea 10%",
      presetJp: "Japan 10%",
      presetUs: "US 8%",
      presetEu: "UK / Europe 20%",
      presetCustom: "Custom",
      lblSupplyInput: "Supply Price (Excl. VAT)",
      lblTotalInput: "Total Amount (Incl. VAT)",
      lblRate: "Tax Rate (%)",
      lblRounding: "Rounding",
      roundInt: "Whole Numbers",
      roundDec2: "2 Decimal Places",
      btnCopyAll: "Copy All Results",
      btnSwap: "Swap Direction",
      btnReset: "Reset",
      resSupply: "Supply Price",
      resTax: "VAT Amount",
      resTotal: "Total (Incl. VAT)",
      btnCopyOne: "Copy",
      copiedAll: "All results copied to clipboard!",
      copiedSingle: "Copied to clipboard: {val}",
      copyFailed: "Could not copy automatically. Please try again."
    },
    ko: {
      modeAdd: "공급가액 → 합계 (부가세 추가)",
      modeExtract: "합계(VAT 포함) → 공급가액·부가세 역산",
      presetLabel: "국가별 빠른 세율 선택",
      presetKr: "한국 10%",
      presetJp: "일본 10%",
      presetUs: "미국 8%",
      presetEu: "영국·유럽 20%",
      presetCustom: "직접 입력",
      lblSupplyInput: "공급가액 (부가세 별도)",
      lblTotalInput: "합계 금액 (부가세 포함)",
      lblRate: "세율 (%)",
      lblRounding: "반올림 단위",
      roundInt: "정수 단위 (원 단위 반올림)",
      roundDec2: "소수점 둘째 자리",
      btnCopyAll: "전체 결과 복사",
      btnSwap: "계산 방향 전환",
      btnReset: "초기화",
      resSupply: "공급가액",
      resTax: "부가세 (VAT)",
      resTotal: "합계 금액 (VAT 포함)",
      btnCopyOne: "복사",
      copiedAll: "공급가액·부가세·합계 금액이 모두 복사되었습니다!",
      copiedSingle: "복사 완료: {val}",
      copyFailed: "자동 복사에 실패했습니다. 다시 시도해 주세요."
    },
    zh: {
      modeAdd: "不含税价 → 含税总额（加增值税）",
      modeExtract: "含税总额 → 反算不含税价与税额",
      presetLabel: "常用税率快捷按钮",
      presetKr: "韩国 10%",
      presetJp: "日本 10%",
      presetUs: "美国 8%",
      presetEu: "英国·欧洲 20%",
      presetCustom: "自定义",
      lblSupplyInput: "不含税价格（供货价）",
      lblTotalInput: "含税总金额",
      lblRate: "税率 (%)",
      lblRounding: "舍入方式",
      roundInt: "取整数",
      roundDec2: "保留两位小数",
      btnCopyAll: "复制全部结果",
      btnSwap: "切换方向",
      btnReset: "重置",
      resSupply: "不含税价",
      resTax: "税额 (VAT)",
      resTotal: "含税总额",
      btnCopyOne: "复制",
      copiedAll: "全部计算结果已复制到剪贴板！",
      copiedSingle: "已复制：{val}",
      copyFailed: "自动复制失败，请重试。"
    },
    hi: {
      modeAdd: "मूल राशि → कुल (VAT जोड़ें)",
      modeExtract: "कुल राशि → मूल राशि और VAT निकालें",
      presetLabel: "त्वरित कर दर बटन",
      presetKr: "कोरिया 10%",
      presetJp: "जापान 10%",
      presetUs: "अमेरिका 8%",
      presetEu: "यूके / यूरोप 20%",
      presetCustom: "कस्टम",
      lblSupplyInput: "आपूर्ति मूल्य (बिना VAT)",
      lblTotalInput: "कुल राशि (VAT सहित)",
      lblRate: "कर दर (%)",
      lblRounding: "राउंडिंग",
      roundInt: "पूर्ण संख्या",
      roundDec2: "2 दशमलव स्थान",
      btnCopyAll: "सभी परिणाम कॉपी करें",
      btnSwap: "दिशा बदलें",
      btnReset: "रीसेट",
      resSupply: "आपूर्ति मूल्य",
      resTax: "VAT राशि",
      resTotal: "कुल राशि (VAT सहित)",
      btnCopyOne: "कॉपी",
      copiedAll: "सभी परिणाम क्लिपबोर्ड पर कॉपी हो गए!",
      copiedSingle: "कॉपी हो गया: {val}",
      copyFailed: "स्वतः कॉपी विफल। कृपया पुनः प्रयास करें।"
    },
    es: {
      modeAdd: "Base Imponible → Total (Añadir IVA)",
      modeExtract: "Total (IVA incl.) → Calcular Base e IVA",
      presetLabel: "Tasas de IVA Rápidas",
      presetKr: "Corea 10%",
      presetJp: "Japón 10%",
      presetUs: "EE. UU. 8%",
      presetEu: "Reino Unido / Europa 20%",
      presetCustom: "Personalizado",
      lblSupplyInput: "Base Imponible (Sin IVA)",
      lblTotalInput: "Importe Total (Con IVA)",
      lblRate: "Tasa de Impuesto (%)",
      lblRounding: "Redondeo",
      roundInt: "Números Enteros",
      roundDec2: "2 Decimales",
      btnCopyAll: "Copiar Todo",
      btnSwap: "Invertir Sentido",
      btnReset: "Reiniciar",
      resSupply: "Base Imponible",
      resTax: "Importe IVA",
      resTotal: "Total (IVA incl.)",
      btnCopyOne: "Copiar",
      copiedAll: "¡Todos los resultados copiados!",
      copiedSingle: "Copiado: {val}",
      copyFailed: "No se pudo copiar automáticamente."
    },
    fr: {
      modeAdd: "Prix HT → Total TTC (Ajouter TVA)",
      modeExtract: "Total TTC → Calcul Inversé (HT & TVA)",
      presetLabel: "Taux de TVA Rapides",
      presetKr: "Corée 10%",
      presetJp: "Japon 10%",
      presetUs: "États-Unis 8%",
      presetEu: "Royaume-Uni / Europe 20%",
      presetCustom: "Personnalisé",
      lblSupplyInput: "Montant HT (Hors Taxes)",
      lblTotalInput: "Montant TTC (Taxes Comprises)",
      lblRate: "Taux de TVA (%)",
      lblRounding: "Arrondi",
      roundInt: "Nombres Entiers",
      roundDec2: "2 Décimales",
      btnCopyAll: "Tout Copier",
      btnSwap: "Inverser le Sens",
      btnReset: "Réinitialiser",
      resSupply: "Montant HT",
      resTax: "Montant TVA",
      resTotal: "Total TTC",
      btnCopyOne: "Copier",
      copiedAll: "Tous les résultats ont été copiés !",
      copiedSingle: "Copié : {val}",
      copyFailed: "Échec de la copie automatique."
    },
    ja: {
      modeAdd: "税抜価格 → 税込合計（消費税加算）",
      modeExtract: "税込合計 → 税抜価格・消費税を逆算",
      presetLabel: "国・地域別 税率プリセット",
      presetKr: "韓国 10%",
      presetJp: "日本 10%",
      presetUs: "米国 8%",
      presetEu: "英国・欧州 20%",
      presetCustom: "カスタム",
      lblSupplyInput: "税抜価格（本体価格）",
      lblTotalInput: "税込合計金額",
      lblRate: "税率 (%)",
      lblRounding: "端数処理",
      roundInt: "整数（円単位で四捨五入）",
      roundDec2: "小数点以下2桁",
      btnCopyAll: "全結果をコピー",
      btnSwap: "計算方向を切替",
      btnReset: "リセット",
      resSupply: "税抜価格",
      resTax: "消費税額",
      resTotal: "税込合計",
      btnCopyOne: "コピー",
      copiedAll: "計算結果をすべてコピーしました！",
      copiedSingle: "コピーしました: {val}",
      copyFailed: "自動コピーに失敗しました。"
    },
    pt: {
      modeAdd: "Valor Base → Total (Adicionar IVA)",
      modeExtract: "Total (com IVA) → Cálculo Reverso",
      presetLabel: "Alíquotas Rápidas",
      presetKr: "Coreia 10%",
      presetJp: "Japão 10%",
      presetUs: "EUA 8%",
      presetEu: "Reino Unido / Europa 20%",
      presetCustom: "Personalizado",
      lblSupplyInput: "Valor Base (Sem Imposto)",
      lblTotalInput: "Valor Total (Com Imposto)",
      lblRate: "Alíquota (%)",
      lblRounding: "Arredondamento",
      roundInt: "Números Inteiros",
      roundDec2: "2 Casas Decimais",
      btnCopyAll: "Copiar Tudo",
      btnSwap: "Inverter Direção",
      btnReset: "Reiniciar",
      resSupply: "Valor Base",
      resTax: "Valor do Imposto",
      resTotal: "Total (Com Imposto)",
      btnCopyOne: "Copiar",
      copiedAll: "Todos os resultados foram copiados!",
      copiedSingle: "Copiado: {val}",
      copyFailed: "Não foi possível copiar automaticamente."
    },
    de: {
      modeAdd: "Nettopreis → Brutto (MwSt. aufschlagen)",
      modeExtract: "Bruttopreis → Netto & MwSt. herausrechnen",
      presetLabel: "Steuersatz-Vorlagen",
      presetKr: "Korea 10%",
      presetJp: "Japan 10%",
      presetUs: "USA 8%",
      presetEu: "UK / Europa 20%",
      presetCustom: "Benutzerdefiniert",
      lblSupplyInput: "Nettobetrag (ohne MwSt.)",
      lblTotalInput: "Bruttobetrag (inkl. MwSt.)",
      lblRate: "Steuersatz (%)",
      lblRounding: "Rundung",
      roundInt: "Ganze Zahlen",
      roundDec2: "2 Nachkommastellen",
      btnCopyAll: "Alle Ergebnisse kopieren",
      btnSwap: "Richtung wechseln",
      btnReset: "Zurücksetzen",
      resSupply: "Nettobetrag",
      resTax: "MwSt.-Betrag",
      resTotal: "Bruttobetrag",
      btnCopyOne: "Kopieren",
      copiedAll: "Alle Ergebnisse in die Zwischenablage kopiert!",
      copiedSingle: "Kopiert: {val}",
      copyFailed: "Automatisches Kopieren fehlgeschlagen."
    }
  };

  let mode = DEFAULTS.mode;
  let activePreset = DEFAULTS.preset;
  let lastResult = { supply: 0, tax: 0, total: 0 };
  let statusTimer = null;

  function getLang() {
    return window.MiniToolkitI18n ? window.MiniToolkitI18n.getLang() : "en";
  }

  function dict() {
    return I18N[getLang()] || I18N.en;
  }

  function numVal(id) {
    const raw = parseFloat(document.getElementById(id).value);
    return Number.isFinite(raw) && raw >= 0 ? raw : 0;
  }

  function fmtValue(val, roundMode) {
    if (roundMode === "dec2") {
      return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return Math.round(val).toLocaleString();
  }

  function showStatus(msg, isError) {
    const bar = document.getElementById("vat-status");
    if (!bar) return;
    bar.textContent = msg;
    bar.className = "status-bar show " + (isError ? "error" : "success");
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      bar.className = "status-bar";
    }, 2600);
  }

  function updateModeUI() {
    const t = dict();
    document.querySelectorAll("#vat-modes .mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    const lbl = document.getElementById("vat-amount-label");
    lbl.textContent = mode === "add" ? t.lblSupplyInput : t.lblTotalInput;
  }

  function updatePresetUI() {
    document.querySelectorAll("#vat-presets .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === activePreset);
    });
  }

  function calculate() {
    const amount = numVal("vat-amount");
    const rate = numVal("vat-rate");
    const roundMode = document.getElementById("vat-round").value === "dec2" ? "dec2" : "int";

    let supplyD = 0;
    let taxD = 0;
    let totalD = 0;

    if (mode === "add") {
      const rawTax = amount * (rate / 100);
      if (roundMode === "int") {
        supplyD = Math.round(amount);
        taxD = Math.round(rawTax);
        totalD = supplyD + taxD;
      } else {
        supplyD = +amount.toFixed(2);
        taxD = +rawTax.toFixed(2);
        totalD = +(supplyD + taxD).toFixed(2);
      }
    } else {
      const factor = 1 + rate / 100;
      const rawSupply = factor > 0 ? amount / factor : amount;
      if (roundMode === "int") {
        totalD = Math.round(amount);
        supplyD = Math.round(rawSupply);
        taxD = totalD - supplyD;
      } else {
        totalD = +amount.toFixed(2);
        supplyD = +rawSupply.toFixed(2);
        taxD = +(totalD - supplyD).toFixed(2);
      }
    }

    lastResult = { supply: supplyD, tax: taxD, total: totalD, roundMode };
    document.getElementById("vat-res-supply").textContent = fmtValue(supplyD, roundMode);
    document.getElementById("vat-res-tax").textContent = fmtValue(taxD, roundMode);
    document.getElementById("vat-res-total").textContent = fmtValue(totalD, roundMode);
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });
    updateModeUI();
    calculate();
  }

  function writeClipboard(text, successMsg) {
    const t = dict();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showStatus(successMsg, false),
        () => showStatus(t.copyFailed, true)
      );
    } else {
      showStatus(t.copyFailed, true);
    }
  }

  document.querySelectorAll("#vat-modes .mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode === "extract" ? "extract" : "add";
      updateModeUI();
      calculate();
    });
  });

  document.querySelectorAll("#vat-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePreset = btn.dataset.preset;
      updatePresetUI();
      if (btn.dataset.rate !== undefined) {
        document.getElementById("vat-rate").value = btn.dataset.rate;
      } else {
        document.getElementById("vat-rate").focus();
      }
      calculate();
    });
  });

  document.getElementById("vat-rate").addEventListener("input", () => {
    activePreset = "custom";
    updatePresetUI();
    calculate();
  });

  document.getElementById("vat-amount").addEventListener("input", calculate);
  document.getElementById("vat-round").addEventListener("change", calculate);

  document.querySelectorAll(".btn-mini-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-copy-target");
      const rawVal = lastResult[target];
      const formatted = fmtValue(rawVal, lastResult.roundMode);
      const plainNum = String(rawVal);
      writeClipboard(plainNum, dict().copiedSingle.replace("{val}", formatted));
    });
  });

  document.getElementById("vat-copy-all").addEventListener("click", () => {
    const t = dict();
    const r = lastResult.roundMode;
    const text = [
      `${t.resSupply}: ${fmtValue(lastResult.supply, r)}`,
      `${t.resTax}: ${fmtValue(lastResult.tax, r)}`,
      `${t.resTotal}: ${fmtValue(lastResult.total, r)}`
    ].join("\n");
    writeClipboard(text, t.copiedAll);
  });

  document.getElementById("vat-swap").addEventListener("click", () => {
    mode = mode === "add" ? "extract" : "add";
    updateModeUI();
    calculate();
  });

  document.getElementById("vat-reset").addEventListener("click", () => {
    mode = DEFAULTS.mode;
    activePreset = DEFAULTS.preset;
    document.getElementById("vat-amount").value = DEFAULTS.amount;
    document.getElementById("vat-rate").value = DEFAULTS.rate;
    document.getElementById("vat-round").value = DEFAULTS.round;
    updateModeUI();
    updatePresetUI();
    calculate();
  });

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  updateModeUI();
  updatePresetUI();
  applyLanguage();
})();
