(function () {
  "use strict";

  const DEFAULTS = {
    principal: 10000000,
    monthly: 500000,
    rate: 7,
    years: 10,
    freq: "monthly",
    tax: 15.4
  };

  const I18N = {
    en: {
      lblPrincipal: "Initial Investment",
      lblMonthly: "Monthly Contribution",
      lblRate: "Annual Return Rate (%)",
      lblYears: "Investment Period (Years)",
      lblFreq: "Compounding Frequency",
      freqMonthly: "Monthly",
      freqYearly: "Annually",
      lblTax: "Interest Tax Rate (%)",
      taxPresetLabel: "Quick Tax Rate:",
      taxZero: "Tax-Free (0%)",
      taxPref: "Preferential (9.9%)",
      taxStd: "Standard (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "Copy Summary",
      btnCopyTable: "Copy Table (TSV)",
      btnReset: "Reset",
      kpiPrincipal: "Total Principal",
      kpiPreTax: "Pre-Tax Interest",
      kpiAfterTax: "After-Tax Interest",
      kpiFinal: "Final Amount (After Tax)",
      tableTitle: "Yearly Growth Summary",
      optIncludeHeader: "Include header row when copying",
      colYear: "Year",
      colPrincipal: "Total Principal",
      colPreTax: "Pre-Tax Interest",
      colAfterTax: "After-Tax Interest",
      colBalance: "After-Tax Balance",
      yearFmt: "Year {n}",
      legPrincipal: "Principal ({pct}%)",
      legInterest: "After-Tax Interest ({pct}%)",
      copiedSummary: "Summary copied to clipboard!",
      copiedTable: "Yearly table copied as plain text!",
      copyFailed: "Could not copy automatically. Please try again.",
      summaryTitle: "[Compound Interest Summary]"
    },
    ko: {
      lblPrincipal: "초기 투자금",
      lblMonthly: "매월 추가 납입액",
      lblRate: "연 수익률 (%)",
      lblYears: "투자 기간 (년)",
      lblFreq: "복리 주기",
      freqMonthly: "월 복리",
      freqYearly: "연 복리",
      lblTax: "이자소득세 (%)",
      taxPresetLabel: "세율 빠른 선택:",
      taxZero: "비과세 (0%)",
      taxPref: "세금우대 (9.9%)",
      taxStd: "일반과세 (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "요약 복사",
      btnCopyTable: "표 데이터 복사 (TSV)",
      btnReset: "초기화",
      kpiPrincipal: "총 납입원금",
      kpiPreTax: "세전 이자수익",
      kpiAfterTax: "세후 이자수익",
      kpiFinal: "최종 수령액 (세후)",
      tableTitle: "연도별 성장 요약",
      optIncludeHeader: "복사 시 제목 행 포함",
      colYear: "연차",
      colPrincipal: "누적 원금",
      colPreTax: "세전 이자",
      colAfterTax: "세후 이자",
      colBalance: "세후 평가금액",
      yearFmt: "{n}년차",
      legPrincipal: "납입원금 ({pct}%)",
      legInterest: "세후 이자 ({pct}%)",
      copiedSummary: "복리 계산 요약이 클립보드에 복사되었습니다!",
      copiedTable: "연도별 표 데이터가 순수 텍스트로 복사되었습니다!",
      copyFailed: "자동 복사에 실패했습니다. 다시 시도해 주세요.",
      summaryTitle: "[복리 · 적금 · 투자 수익 계산 결과]"
    },
    zh: {
      lblPrincipal: "初始投资金额",
      lblMonthly: "每月定投金额",
      lblRate: "年化收益率 (%)",
      lblYears: "投资年限 (年)",
      lblFreq: "复利周期",
      freqMonthly: "按月复利",
      freqYearly: "按年复利",
      lblTax: "利息税率 (%)",
      taxPresetLabel: "常用税率：",
      taxZero: "免税 (0%)",
      taxPref: "优惠 (9.9%)",
      taxStd: "标准 (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "复制摘要",
      btnCopyTable: "复制表格 (TSV)",
      btnReset: "重置",
      kpiPrincipal: "累计投入本金",
      kpiPreTax: "税前利息收益",
      kpiAfterTax: "税后利息收益",
      kpiFinal: "税后最终总额",
      tableTitle: "年度增长明细",
      optIncludeHeader: "复制时包含表头行",
      colYear: "年份",
      colPrincipal: "累计本金",
      colPreTax: "税前收益",
      colAfterTax: "税后收益",
      colBalance: "税后总额",
      yearFmt: "第 {n} 年",
      legPrincipal: "本金占比 ({pct}%)",
      legInterest: "税后收益 ({pct}%)",
      copiedSummary: "复利计算摘要已复制到剪贴板！",
      copiedTable: "年度数据表格已复制为纯文本！",
      copyFailed: "自动复制失败，请重试。",
      summaryTitle: "[复利投资计算摘要]"
    },
    hi: {
      lblPrincipal: "प्रारंभिक निवेश",
      lblMonthly: "मासिक जमा राशि",
      lblRate: "वार्षिक ब्याज दर (%)",
      lblYears: "निवेश अवधि (वर्ष)",
      lblFreq: "चक्रवृद्धि अवधि",
      freqMonthly: "मासिक",
      freqYearly: "वार्षिक",
      lblTax: "ब्याज कर दर (%)",
      taxPresetLabel: "त्वरित कर दर:",
      taxZero: "कर-मुक्त (0%)",
      taxPref: "रियायती (9.9%)",
      taxStd: "मानक (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "सारांश कॉपी करें",
      btnCopyTable: "टेबल कॉपी (TSV)",
      btnReset: "रीसेट",
      kpiPrincipal: "कुल मूलधन",
      kpiPreTax: "कर-पूर्व ब्याज",
      kpiAfterTax: "कर-पश्चात ब्याज",
      kpiFinal: "अंतिम राशि (कर बाद)",
      tableTitle: "वार्षिक वृद्धि सारांश",
      optIncludeHeader: "कॉपी करते समय हेडर पंक्ति शामिल करें",
      colYear: "वर्ष",
      colPrincipal: "कुल मूलधन",
      colPreTax: "कर-पूर्व ब्याज",
      colAfterTax: "कर-पश्चात ब्याज",
      colBalance: "अंतिम शेष",
      yearFmt: "वर्ष {n}",
      legPrincipal: "मूलधन ({pct}%)",
      legInterest: "शुद्ध ब्याज ({pct}%)",
      copiedSummary: "सारांश क्लिपबोर्ड पर कॉपी हो गया!",
      copiedTable: "वार्षिक तालिका सादे टेक्स्ट में कॉपी हो गई!",
      copyFailed: "स्वतः कॉपी विफल। कृपया पुनः प्रयास करें।",
      summaryTitle: "[चक्रवृद्धि ब्याज सारांश]"
    },
    es: {
      lblPrincipal: "Capital Inicial",
      lblMonthly: "Aporte Mensual",
      lblRate: "Rendimiento Anual (%)",
      lblYears: "Plazo (Años)",
      lblFreq: "Frecuencia de Capitalización",
      freqMonthly: "Mensual",
      freqYearly: "Anual",
      lblTax: "Impuesto sobre Intereses (%)",
      taxPresetLabel: "Tasa rápida:",
      taxZero: "Sin impuesto (0%)",
      taxPref: "Reducido (9.9%)",
      taxStd: "Estándar (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "Copiar Resumen",
      btnCopyTable: "Copiar Tabla (TSV)",
      btnReset: "Reiniciar",
      kpiPrincipal: "Capital Aportado",
      kpiPreTax: "Interés Bruto",
      kpiAfterTax: "Interés Neto",
      kpiFinal: "Monto Final (Neto)",
      tableTitle: "Resumen de Crecimiento Anual",
      optIncludeHeader: "Incluir fila de encabezado al copiar",
      colYear: "Año",
      colPrincipal: "Capital Total",
      colPreTax: "Interés Bruto",
      colAfterTax: "Interés Neto",
      colBalance: "Saldo Final Neto",
      yearFmt: "Año {n}",
      legPrincipal: "Capital ({pct}%)",
      legInterest: "Interés Neto ({pct}%)",
      copiedSummary: "¡Resumen copiado al portapapeles!",
      copiedTable: "¡Tabla anual copiada como texto plano!",
      copyFailed: "No se pudo copiar automáticamente.",
      summaryTitle: "[Resumen de Interés Compuesto]"
    },
    fr: {
      lblPrincipal: "Capital Initial",
      lblMonthly: "Versement Mensuel",
      lblRate: "Rendement Annuel (%)",
      lblYears: "Durée (Années)",
      lblFreq: "Fréquence de Composition",
      freqMonthly: "Mensuelle",
      freqYearly: "Annuelle",
      lblTax: "Impôt sur les Intérêts (%)",
      taxPresetLabel: "Taux rapide :",
      taxZero: "Exonéré (0%)",
      taxPref: "Réduit (9.9%)",
      taxStd: "Standard (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "Copier le Résumé",
      btnCopyTable: "Copier Tableau (TSV)",
      btnReset: "Réinitialiser",
      kpiPrincipal: "Capital Versé",
      kpiPreTax: "Intérêts Bruts",
      kpiAfterTax: "Intérêts Nets",
      kpiFinal: "Montant Final (Net)",
      tableTitle: "Évolution Annuelle",
      optIncludeHeader: "Inclure l'en-tête lors de la copie",
      colYear: "Année",
      colPrincipal: "Capital Versé",
      colPreTax: "Intérêts Bruts",
      colAfterTax: "Intérêts Nets",
      colBalance: "Solde Net",
      yearFmt: "Année {n}",
      legPrincipal: "Capital ({pct}%)",
      legInterest: "Intérêts Nets ({pct}%)",
      copiedSummary: "Résumé copié dans le presse-papiers !",
      copiedTable: "Tableau annuel copié en texte brut !",
      copyFailed: "Échec de la copie automatique.",
      summaryTitle: "[Résumé des Intérêts Composés]"
    },
    ja: {
      lblPrincipal: "初期投資額",
      lblMonthly: "毎月の積立額",
      lblRate: "年利 (%)",
      lblYears: "運用期間 (年)",
      lblFreq: "複利頻度",
      freqMonthly: "毎月複利",
      freqYearly: "毎年複利",
      lblTax: "税率 (%)",
      taxPresetLabel: "税率プリセット：",
      taxZero: "非課税 (0%)",
      taxPref: "優遇 (9.9%)",
      taxStd: "標準 (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "サマリーをコピー",
      btnCopyTable: "表をコピー (TSV)",
      btnReset: "リセット",
      kpiPrincipal: "元本合計",
      kpiPreTax: "税引前利益",
      kpiAfterTax: "税引後利益",
      kpiFinal: "最終受取額 (税引後)",
      tableTitle: "年別資産推移",
      optIncludeHeader: "コピー時に見出し行を含める",
      colYear: "年次",
      colPrincipal: "元本累計",
      colPreTax: "税引前利益",
      colAfterTax: "税引後利益",
      colBalance: "税引後残高",
      yearFmt: "{n}年目",
      legPrincipal: "元本 ({pct}%)",
      legInterest: "税引後利益 ({pct}%)",
      copiedSummary: "計算サマリーをコピーしました！",
      copiedTable: "年別推移データをテキストでコピーしました！",
      copyFailed: "自動コピーに失敗しました。",
      summaryTitle: "[複利・積立シミュレーション結果]"
    },
    pt: {
      lblPrincipal: "Investimento Inicial",
      lblMonthly: "Aporte Mensal",
      lblRate: "Taxa Anual (%)",
      lblYears: "Período (Anos)",
      lblFreq: "Capitalização",
      freqMonthly: "Mensal",
      freqYearly: "Anual",
      lblTax: "Imposto sobre Rendimento (%)",
      taxPresetLabel: "Alíquota rápida:",
      taxZero: "Isento (0%)",
      taxPref: "Reduzido (9.9%)",
      taxStd: "Padrão (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "Copiar Resumo",
      btnCopyTable: "Copiar Tabela (TSV)",
      btnReset: "Reiniciar",
      kpiPrincipal: "Total Investido",
      kpiPreTax: "Juros Brutos",
      kpiAfterTax: "Juros Líquidos",
      kpiFinal: "Valor Final (Líquido)",
      tableTitle: "Resumo Anual de Crescimento",
      optIncludeHeader: "Incluir cabeçalho ao copiar",
      colYear: "Ano",
      colPrincipal: "Total Investido",
      colPreTax: "Juros Brutos",
      colAfterTax: "Juros Líquidos",
      colBalance: "Saldo Líquido",
      yearFmt: "Ano {n}",
      legPrincipal: "Principal ({pct}%)",
      legInterest: "Juros Líquidos ({pct}%)",
      copiedSummary: "Resumo copiado para a área de transferência!",
      copiedTable: "Tabela anual copiada em texto simples!",
      copyFailed: "Não foi possível copiar automaticamente.",
      summaryTitle: "[Resumo de Juros Compostos]"
    },
    de: {
      lblPrincipal: "Anfangskapital",
      lblMonthly: "Monatliche Sparrate",
      lblRate: "Jährliche Rendite (%)",
      lblYears: "Anlagedauer (Jahre)",
      lblFreq: "Zinsgutschrift",
      freqMonthly: "Monatlich",
      freqYearly: "Jährlich",
      lblTax: "Abgeltungsteuer (%)",
      taxPresetLabel: "Schnellauswahl:",
      taxZero: "Steuerfrei (0%)",
      taxPref: "Ermäßigt (9.9%)",
      taxStd: "Standard (15.4%)",
      taxTwenty: "20%",
      btnCopySummary: "Zusammenfassung kopieren",
      btnCopyTable: "Tabelle kopieren (TSV)",
      btnReset: "Zurücksetzen",
      kpiPrincipal: "Eingezahltes Kapital",
      kpiPreTax: "Zinsen (Vor Steuern)",
      kpiAfterTax: "Zinsen (Nach Steuern)",
      kpiFinal: "Endkapital (Nach Steuern)",
      tableTitle: "Jährliche Entwicklung",
      optIncludeHeader: "Kopfzeile beim Kopieren einschließen",
      colYear: "Jahr",
      colPrincipal: "Gesamtkapital",
      colPreTax: "Zinsen Brutto",
      colAfterTax: "Zinsen Netto",
      colBalance: "Endsaldo Netto",
      yearFmt: "Jahr {n}",
      legPrincipal: "Kapital ({pct}%)",
      legInterest: "Nettozinsen ({pct}%)",
      copiedSummary: "Zusammenfassung in die Zwischenablage kopiert!",
      copiedTable: "Jahrestabelle als Klartext kopiert!",
      copyFailed: "Automatisches Kopieren fehlgeschlagen.",
      summaryTitle: "[Zinseszins-Ergebnis]"
    }
  };

  let lastRows = [];
  let lastSummary = null;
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

  function fmtRound(val) {
    return Math.round(val).toLocaleString();
  }

  function showStatus(msg, isError) {
    const bar = document.getElementById("ci-status");
    if (!bar) return;
    bar.textContent = msg;
    bar.className = "status-bar show " + (isError ? "error" : "success");
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      bar.className = "status-bar";
    }, 2800);
  }

  function syncTaxPresetPills() {
    const curTax = parseFloat(document.getElementById("ci-tax").value);
    document.querySelectorAll("#ci-tax-presets .cat-pill").forEach((btn) => {
      const targetTax = parseFloat(btn.dataset.tax);
      btn.classList.toggle("active", Number.isFinite(curTax) && Math.abs(curTax - targetTax) < 0.001);
    });
  }

  function calculate() {
    const t = dict();
    const principal = numVal("ci-principal");
    const monthly = numVal("ci-monthly");
    const rate = numVal("ci-rate");
    const rawYears = Math.floor(numVal("ci-years"));
    const years = Math.min(100, Math.max(1, rawYears || 1));
    const freq = document.getElementById("ci-freq").value === "yearly" ? "yearly" : "monthly";
    const taxRate = Math.min(100, Math.max(0, numVal("ci-tax")));

    let balance = principal;
    let totalPrincipal = principal;
    const rows = [];

    for (let y = 1; y <= years; y++) {
      if (freq === "monthly") {
        const rm = rate / 100 / 12;
        for (let m = 0; m < 12; m++) {
          balance = balance * (1 + rm) + monthly;
          totalPrincipal += monthly;
        }
      } else {
        balance = balance * (1 + rate / 100) + monthly * 12;
        totalPrincipal += monthly * 12;
      }
      const preTaxInterest = balance - totalPrincipal;
      const taxAmount = preTaxInterest > 0 ? preTaxInterest * (taxRate / 100) : 0;
      const afterTaxInterest = preTaxInterest - taxAmount;
      const afterTaxTotal = totalPrincipal + afterTaxInterest;
      rows.push({
        year: y,
        principal: totalPrincipal,
        preTaxInterest,
        afterTaxInterest,
        afterTaxTotal
      });
    }

    lastRows = rows;
    const finalRow = rows[rows.length - 1];
    lastSummary = finalRow;

    document.getElementById("ci-res-principal").textContent = fmtRound(finalRow.principal);
    document.getElementById("ci-res-pretax").textContent = fmtRound(finalRow.preTaxInterest);
    document.getElementById("ci-res-aftertax").textContent = fmtRound(finalRow.afterTaxInterest);
    document.getElementById("ci-res-final").textContent = fmtRound(finalRow.afterTaxTotal);

    const totalForBar = finalRow.afterTaxTotal > 0 ? finalRow.afterTaxTotal : 1;
    const pPct = finalRow.afterTaxTotal > 0 ? Math.min(100, Math.max(0, (finalRow.principal / totalForBar) * 100)) : 100;
    const iPct = 100 - pPct;
    document.getElementById("ci-bar-principal").style.width = pPct.toFixed(1) + "%";
    document.getElementById("ci-bar-interest").style.width = iPct.toFixed(1) + "%";
    document.getElementById("ci-leg-principal").textContent = t.legPrincipal.replace("{pct}", pPct.toFixed(1));
    document.getElementById("ci-leg-interest").textContent = t.legInterest.replace("{pct}", iPct.toFixed(1));

    const tbody = document.getElementById("ci-tbody");
    tbody.innerHTML = "";
    rows.forEach((row) => {
      const tr = document.createElement("tr");
      tr.innerHTML =
        `<td>${t.yearFmt.replace("{n}", row.year)}</td>` +
        `<td>${fmtRound(row.principal)}</td>` +
        `<td>${fmtRound(row.preTaxInterest)}</td>` +
        `<td>${fmtRound(row.afterTaxInterest)}</td>` +
        `<td>${fmtRound(row.afterTaxTotal)}</td>`;
      tbody.appendChild(tr);
    });
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });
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

  function copySummary() {
    if (!lastSummary) return;
    const t = dict();
    const text = [
      t.summaryTitle,
      `${t.kpiPrincipal}: ${fmtRound(lastSummary.principal)}`,
      `${t.kpiPreTax}: ${fmtRound(lastSummary.preTaxInterest)}`,
      `${t.kpiAfterTax}: ${fmtRound(lastSummary.afterTaxInterest)}`,
      `${t.kpiFinal}: ${fmtRound(lastSummary.afterTaxTotal)}`
    ].join("\n");
    writeClipboard(text, t.copiedSummary);
  }

  function copyTable() {
    if (!lastRows.length) return;
    const t = dict();
    const includeHeader = document.getElementById("ci-include-header").checked;
    const lines = [];
    if (includeHeader) {
      lines.push([t.colYear, t.colPrincipal, t.colPreTax, t.colAfterTax, t.colBalance].join("\t"));
    }
    lastRows.forEach((r) => {
      lines.push([
        t.yearFmt.replace("{n}", r.year),
        Math.round(r.principal),
        Math.round(r.preTaxInterest),
        Math.round(r.afterTaxInterest),
        Math.round(r.afterTaxTotal)
      ].join("\t"));
    });
    writeClipboard(lines.join("\n"), t.copiedTable);
  }

  function resetAll() {
    document.getElementById("ci-principal").value = DEFAULTS.principal;
    document.getElementById("ci-monthly").value = DEFAULTS.monthly;
    document.getElementById("ci-rate").value = DEFAULTS.rate;
    document.getElementById("ci-years").value = DEFAULTS.years;
    document.getElementById("ci-freq").value = DEFAULTS.freq;
    document.getElementById("ci-tax").value = DEFAULTS.tax;
    syncTaxPresetPills();
    calculate();
  }

  document.querySelectorAll("#ci-tax-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("ci-tax").value = btn.dataset.tax;
      syncTaxPresetPills();
      calculate();
    });
  });

  document.getElementById("ci-tax").addEventListener("input", () => {
    syncTaxPresetPills();
    calculate();
  });

  ["ci-principal", "ci-monthly", "ci-rate", "ci-years"].forEach((id) => {
    document.getElementById(id).addEventListener("input", calculate);
  });
  document.getElementById("ci-freq").addEventListener("change", calculate);

  document.getElementById("ci-copy-summary").addEventListener("click", copySummary);
  document.getElementById("ci-copy-table").addEventListener("click", copyTable);
  document.getElementById("ci-reset").addEventListener("click", resetAll);

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  syncTaxPresetPills();
  applyLanguage();
})();
