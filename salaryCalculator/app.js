(function () {
  "use strict";

  const DEFAULTS = {
    mode: "annual",
    preset: "kr",
    annualAmount: 50000000,
    monthlyAmount: 4200000,
    nonTax: 200000,
    dependents: 1,
    customTax: 15,
    customIns: 9
  };

  const I18N = {
    en: {
      modeAnnual: "Annual Salary",
      modeMonthly: "Monthly Salary",
      taxPresetLabel: "Deduction Standard",
      presetKr: "Korea Standard (4 Insurances + Tax)",
      presetCustom: "Custom Tax & Insurance (%)",
      lblAnnualAmount: "Annual Pre-Tax Salary",
      lblMonthlyAmount: "Monthly Pre-Tax Salary",
      lblNonTax: "Monthly Non-Taxable Allowance",
      lblDependents: "Dependents (Incl. Self)",
      lblCustomTax: "Income Tax Rate (%)",
      lblCustomIns: "Social / Insurance Rate (%)",
      btnCopySummary: "Copy Summary",
      btnReset: "Reset",
      kpiMonthlyNet: "Monthly Take-Home Pay",
      kpiMonthlyDed: "Total Monthly Deductions",
      kpiAnnualNet: "Annual Take-Home Pay",
      kpiEffRate: "Effective Deduction Rate",
      breakdownTitle: "Monthly Deduction Breakdown",
      kvGross: "Monthly Pre-Tax Pay",
      kvPension: "National Pension (4.5%)",
      kvHealth: "Health Insurance (3.545%)",
      kvCare: "Long-Term Care",
      kvEmp: "Employment Insurance (0.9%)",
      kvIncomeTax: "Income Tax",
      kvLocalTax: "Local Income Tax",
      kvCustomTax: "Estimated Income Tax",
      kvCustomIns: "Social / Insurance Deduction",
      copiedMsg: "Salary summary copied to clipboard!",
      copyFailedMsg: "Could not copy automatically. Please try again.",
      summaryTitle: "[Net Salary Summary]"
    },
    ko: {
      modeAnnual: "연봉 기준",
      modeMonthly: "월급 기준",
      taxPresetLabel: "공제 기준 선택",
      presetKr: "한국 4대보험·근로소득세 기준",
      presetCustom: "공제율 직접 입력 (%)",
      lblAnnualAmount: "세전 연봉",
      lblMonthlyAmount: "세전 월급",
      lblNonTax: "월 비과세 수당 (식대 등)",
      lblDependents: "부양가족 수 (본인 포함)",
      lblCustomTax: "소득세율 (%)",
      lblCustomIns: "보험·연금 공제율 (%)",
      btnCopySummary: "계산 결과 복사",
      btnReset: "초기화",
      kpiMonthlyNet: "예상 월 실수령액",
      kpiMonthlyDed: "월 공제액 합계",
      kpiAnnualNet: "예상 연 실수령액",
      kpiEffRate: "실효 공제율",
      breakdownTitle: "월 급여 공제 상세 내역",
      kvGross: "세전 월 급여",
      kvPension: "국민연금 (4.5%)",
      kvHealth: "건강보험 (3.545%)",
      kvCare: "장기요양보험",
      kvEmp: "고용보험 (0.9%)",
      kvIncomeTax: "근로소득세",
      kvLocalTax: "지방소득세 (10%)",
      kvCustomTax: "예상 소득세",
      kvCustomIns: "보험·연금 공제액",
      copiedMsg: "연봉·월급 실수령액 요약이 클립보드에 복사되었습니다!",
      copyFailedMsg: "자동 복사에 실패했습니다. 다시 시도해 주세요.",
      summaryTitle: "[연봉 · 월급 실수령액 계산 결과]"
    },
    zh: {
      modeAnnual: "按年薪计算",
      modeMonthly: "按月薪计算",
      taxPresetLabel: "扣除标准",
      presetKr: "韩国标准（四大保险+所得税）",
      presetCustom: "自定义税率与社保 (%)",
      lblAnnualAmount: "税前年薪",
      lblMonthlyAmount: "税前月薪",
      lblNonTax: "每月免税补贴",
      lblDependents: "扶养人数（含本人）",
      lblCustomTax: "个人所得税率 (%)",
      lblCustomIns: "社保/保险扣除率 (%)",
      btnCopySummary: "复制结果摘要",
      btnReset: "重置",
      kpiMonthlyNet: "预计月实发工资",
      kpiMonthlyDed: "每月扣除合计",
      kpiAnnualNet: "预计年实发总额",
      kpiEffRate: "综合扣除率",
      breakdownTitle: "每月工资扣除明细",
      kvGross: "税前月薪",
      kvPension: "国民养老金 (4.5%)",
      kvHealth: "健康保险 (3.545%)",
      kvCare: "长期护理保险",
      kvEmp: "雇佣保险 (0.9%)",
      kvIncomeTax: "个人所得税",
      kvLocalTax: "地方所得税",
      kvCustomTax: "预计所得税",
      kvCustomIns: "社保/保险扣除额",
      copiedMsg: "税后工资摘要已复制到剪贴板！",
      copyFailedMsg: "自动复制失败，请重试。",
      summaryTitle: "[税后实发工资计算摘要]"
    },
    hi: {
      modeAnnual: "वार्षिक वेतन",
      modeMonthly: "मासिक वेतन",
      taxPresetLabel: "कटौती मानक",
      presetKr: "कोरिया मानक (4 बीमा + कर)",
      presetCustom: "कस्टम कर और बीमा (%)",
      lblAnnualAmount: "वार्षिक सकल वेतन",
      lblMonthlyAmount: "मासिक सकल वेतन",
      lblNonTax: "मासिक कर-मुक्त भत्ता",
      lblDependents: "आश्रित (स्वयं सहित)",
      lblCustomTax: "आयकर दर (%)",
      lblCustomIns: "सामाजिक / बीमा दर (%)",
      btnCopySummary: "सारांश कॉपी करें",
      btnReset: "रीसेट",
      kpiMonthlyNet: "मासिक इन-हैंड वेतन",
      kpiMonthlyDed: "कुल मासिक कटौती",
      kpiAnnualNet: "वार्षिक इन-हैंड वेतन",
      kpiEffRate: "प्रभावी कटौती दर",
      breakdownTitle: "मासिक कटौती विवरण",
      kvGross: "मासिक सकल वेतन",
      kvPension: "पेंशन (4.5%)",
      kvHealth: "स्वास्थ्य बीमा (3.545%)",
      kvCare: "दीर्घकालिक देखभाल",
      kvEmp: "रोजगार बीमा (0.9%)",
      kvIncomeTax: "आयकर",
      kvLocalTax: "स्थानीय आयकर",
      kvCustomTax: "अनुमानित आयकर",
      kvCustomIns: "बीमा कटौती",
      copiedMsg: "वेतन सारांश क्लिपबोर्ड पर कॉपी हो गया!",
      copyFailedMsg: "स्वतः कॉपी विफल। कृपया पुनः प्रयास करें।",
      summaryTitle: "[शुद्ध वेतन सारांश]"
    },
    es: {
      modeAnnual: "Salario Anual",
      modeMonthly: "Salario Mensual",
      taxPresetLabel: "Estándar de Deducción",
      presetKr: "Estándar Corea (Seguros + Impuestos)",
      presetCustom: "Tasas Personalizadas (%)",
      lblAnnualAmount: "Salario Bruto Anual",
      lblMonthlyAmount: "Salario Bruto Mensual",
      lblNonTax: "Asignación Mensual Exenta",
      lblDependents: "Dependientes (Incl. Titular)",
      lblCustomTax: "Tasa de Impuesto (%)",
      lblCustomIns: "Tasa de Seguro Social (%)",
      btnCopySummary: "Copiar Resumen",
      btnReset: "Reiniciar",
      kpiMonthlyNet: "Salario Neto Mensual",
      kpiMonthlyDed: "Deducciones Mensuales",
      kpiAnnualNet: "Salario Neto Anual",
      kpiEffRate: "Tasa Efectiva de Retención",
      breakdownTitle: "Desglose Mensual de Deducciones",
      kvGross: "Bruto Mensual",
      kvPension: "Pensión (4.5%)",
      kvHealth: "Seguro de Salud (3.545%)",
      kvCare: "Cuidados de Largo Plazo",
      kvEmp: "Seguro de Empleo (0.9%)",
      kvIncomeTax: "Impuesto sobre la Renta",
      kvLocalTax: "Impuesto Local",
      kvCustomTax: "Impuesto Estimado",
      kvCustomIns: "Deducción de Seguros",
      copiedMsg: "¡Resumen salarial copiado al portapapeles!",
      copyFailedMsg: "No se pudo copiar automáticamente.",
      summaryTitle: "[Resumen de Salario Neto]"
    },
    fr: {
      modeAnnual: "Salaire Annuel",
      modeMonthly: "Salaire Mensuel",
      taxPresetLabel: "Barème de Retenue",
      presetKr: "Standard Corée (Cotisations + Impôt)",
      presetCustom: "Taux Personnalisés (%)",
      lblAnnualAmount: "Salaire Brut Annuel",
      lblMonthlyAmount: "Salaire Brut Mensuel",
      lblNonTax: "Indemnité Mensuelle Exonérée",
      lblDependents: "Personnes à Charge (Soi inclus)",
      lblCustomTax: "Taux d'Imposition (%)",
      lblCustomIns: "Taux Cotisations Sociales (%)",
      btnCopySummary: "Copier le Résumé",
      btnReset: "Réinitialiser",
      kpiMonthlyNet: "Salaire Net Mensuel",
      kpiMonthlyDed: "Total Retenues Mensuelles",
      kpiAnnualNet: "Salaire Net Annuel",
      kpiEffRate: "Taux de Retenue Effectif",
      breakdownTitle: "Détail des Retenues Mensuelles",
      kvGross: "Brut Mensuel",
      kvPension: "Retraite (4,5%)",
      kvHealth: "Assurance Santé (3,545%)",
      kvCare: "Dépendance",
      kvEmp: "Assurance Chômage (0,9%)",
      kvIncomeTax: "Impôt sur le Revenu",
      kvLocalTax: "Impôt Local",
      kvCustomTax: "Impôt Estimé",
      kvCustomIns: "Cotisations Sociales",
      copiedMsg: "Résumé salarial copié dans le presse-papiers !",
      copyFailedMsg: "Échec de la copie automatique.",
      summaryTitle: "[Résumé Salaire Net]"
    },
    ja: {
      modeAnnual: "年俸ベース",
      modeMonthly: "月給ベース",
      taxPresetLabel: "控除基準",
      presetKr: "韓国標準（4大保険＋所得税）",
      presetCustom: "税率・保険料を手動入力 (%)",
      lblAnnualAmount: "額面年収",
      lblMonthlyAmount: "額面月給",
      lblNonTax: "月間非課税手当",
      lblDependents: "扶養家族数（本人含む）",
      lblCustomTax: "所得税率 (%)",
      lblCustomIns: "社会保険料率 (%)",
      btnCopySummary: "結果をコピー",
      btnReset: "リセット",
      kpiMonthlyNet: "手取り月収",
      kpiMonthlyDed: "月の控除合計",
      kpiAnnualNet: "手取り年収",
      kpiEffRate: "実質控除率",
      breakdownTitle: "月間控除の内訳",
      kvGross: "額面月給",
      kvPension: "国民年金 (4.5%)",
      kvHealth: "健康保険 (3.545%)",
      kvCare: "長期療養保険",
      kvEmp: "雇用保険 (0.9%)",
      kvIncomeTax: "所得税",
      kvLocalTax: "住民税・地方所得税",
      kvCustomTax: "予想所得税",
      kvCustomIns: "社会保険控除額",
      copiedMsg: "手取り計算結果をコピーしました！",
      copyFailedMsg: "自動コピーに失敗しました。",
      summaryTitle: "[手取り給与シミュレーション結果]"
    },
    pt: {
      modeAnnual: "Salário Anual",
      modeMonthly: "Salário Mensal",
      taxPresetLabel: "Padrão de Descontos",
      presetKr: "Padrão Coreia (Seguros + Imposto)",
      presetCustom: "Taxas Personalizadas (%)",
      lblAnnualAmount: "Salário Bruto Anual",
      lblMonthlyAmount: "Salário Bruto Mensal",
      lblNonTax: "Benefício Mensal Isento",
      lblDependents: "Dependentes (Incl. Titular)",
      lblCustomTax: "Alíquota de Imposto (%)",
      lblCustomIns: "Alíquota Previdência / Seguro (%)",
      btnCopySummary: "Copiar Resumo",
      btnReset: "Reiniciar",
      kpiMonthlyNet: "Salário Líquido Mensal",
      kpiMonthlyDed: "Total de Descontos / Mês",
      kpiAnnualNet: "Salário Líquido Anual",
      kpiEffRate: "Taxa Efetiva de Desconto",
      breakdownTitle: "Detalhamento Mensal de Descontos",
      kvGross: "Salário Bruto Mensal",
      kvPension: "Previdência (4,5%)",
      kvHealth: "Seguro Saúde (3,545%)",
      kvCare: "Cuidados Prolongados",
      kvEmp: "Seguro Desemprego (0,9%)",
      kvIncomeTax: "Imposto de Renda",
      kvLocalTax: "Imposto Local",
      kvCustomTax: "Imposto Estimado",
      kvCustomIns: "Desconto Previdenciário",
      copiedMsg: "Resumo salarial copiado!",
      copyFailedMsg: "Não foi possível copiar automaticamente.",
      summaryTitle: "[Resumo de Salário Líquido]"
    },
    de: {
      modeAnnual: "Jahresgehalt",
      modeMonthly: "Monatsgehalt",
      taxPresetLabel: "Abzugsstandard",
      presetKr: "Korea-Standard (Sozialabgaben + Steuer)",
      presetCustom: "Eigene Sätze (%)",
      lblAnnualAmount: "Brutto-Jahresgehalt",
      lblMonthlyAmount: "Brutto-Monatsgehalt",
      lblNonTax: "Steuerfreie Zulage / Monat",
      lblDependents: "Unterhaltsberechtigte (inkl. selbst)",
      lblCustomTax: "Einkommensteuersatz (%)",
      lblCustomIns: "Sozialabgabensatz (%)",
      btnCopySummary: "Zusammenfassung kopieren",
      btnReset: "Zurücksetzen",
      kpiMonthlyNet: "Monatliches Nettogehalt",
      kpiMonthlyDed: "Monatliche Abzüge",
      kpiAnnualNet: "Jährliches Nettogehalt",
      kpiEffRate: "Effektive Abzugsquote",
      breakdownTitle: "Monatliche Abzüge im Detail",
      kvGross: "Brutto pro Monat",
      kvPension: "Rentenversicherung (4,5%)",
      kvHealth: "Krankenversicherung (3,545%)",
      kvCare: "Pflegeversicherung",
      kvEmp: "Arbeitslosenversicherung (0,9%)",
      kvIncomeTax: "Einkommensteuer",
      kvLocalTax: "Lokale Einkommensteuer",
      kvCustomTax: "Geschätzte Steuer",
      kvCustomIns: "Sozialabgaben",
      copiedMsg: "Gehaltsübersicht in die Zwischenablage kopiert!",
      copyFailedMsg: "Automatisches Kopieren fehlgeschlagen.",
      summaryTitle: "[Nettogehalt-Ergebnis]"
    }
  };

  let mode = DEFAULTS.mode;
  let preset = DEFAULTS.preset;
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
    const bar = document.getElementById("sal-status");
    if (!bar) return;
    bar.textContent = msg;
    bar.className = "status-bar show " + (isError ? "error" : "success");
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      bar.className = "status-bar";
    }, 2800);
  }

  function computeKoreanIncomeTax(monthlyTaxable, dependents, monthlyInsTotal) {
    const annualTaxable = monthlyTaxable * 12;
    if (annualTaxable <= 0) return 0;

    let earnedDed = 0;
    if (annualTaxable <= 5000000) {
      earnedDed = annualTaxable * 0.7;
    } else if (annualTaxable <= 15000000) {
      earnedDed = 3500000 + (annualTaxable - 5000000) * 0.4;
    } else if (annualTaxable <= 45000000) {
      earnedDed = 7500000 + (annualTaxable - 15000000) * 0.15;
    } else if (annualTaxable <= 100000000) {
      earnedDed = 12000000 + (annualTaxable - 45000000) * 0.05;
    } else {
      earnedDed = 14750000 + (annualTaxable - 100000000) * 0.02;
    }
    earnedDed = Math.min(20000000, earnedDed);

    const personalDed = dependents * 1500000;
    const annualIns = monthlyInsTotal * 12;
    const taxBase = Math.max(0, annualTaxable - earnedDed - personalDed - annualIns);

    let calcTax = 0;
    if (taxBase <= 14000000) {
      calcTax = taxBase * 0.06;
    } else if (taxBase <= 50000000) {
      calcTax = taxBase * 0.15 - 1260000;
    } else if (taxBase <= 88000000) {
      calcTax = taxBase * 0.24 - 5760000;
    } else if (taxBase <= 150000000) {
      calcTax = taxBase * 0.35 - 15440000;
    } else if (taxBase <= 300000000) {
      calcTax = taxBase * 0.38 - 19940000;
    } else if (taxBase <= 500000000) {
      calcTax = taxBase * 0.40 - 25940000;
    } else if (taxBase <= 1000000000) {
      calcTax = taxBase * 0.42 - 35940000;
    } else {
      calcTax = taxBase * 0.45 - 65940000;
    }

    const rawCredit = calcTax <= 1300000 ? calcTax * 0.55 : 715000 + (calcTax - 1300000) * 0.30;
    let creditCap = 740000;
    if (annualTaxable > 70000000) {
      creditCap = Math.max(500000, 660000 - (annualTaxable - 70000000) * 0.5);
    } else if (annualTaxable > 33000000) {
      creditCap = Math.max(660000, 740000 - (annualTaxable - 33000000) * 0.008);
    }
    const taxCredit = Math.min(rawCredit, creditCap);
    const annualIncomeTax = Math.max(0, calcTax - taxCredit - 130000);
    return annualIncomeTax / 12;
  }

  function updateModeAndPresetUI() {
    const t = dict();
    document.querySelectorAll("#sal-modes .mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    document.querySelectorAll("#sal-presets .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === preset);
    });
    document.getElementById("sal-amount-label").textContent =
      mode === "annual" ? t.lblAnnualAmount : t.lblMonthlyAmount;
    document.getElementById("sal-custom-row").classList.toggle("show", preset === "custom");
    document.getElementById("sal-dep-wrap").style.display = preset === "kr" ? "" : "none";
  }

  function calculate() {
    const t = dict();
    const amount = numVal("sal-amount");
    const nonTax = numVal("sal-nontax");
    const dependents = Math.min(11, Math.max(1, Math.floor(numVal("sal-dependents") || 1)));
    const monthlyGross = mode === "annual" ? amount / 12 : amount;
    const taxableMonthly = Math.max(0, monthlyGross - nonTax);

    const rows = [{ label: t.kvGross, value: monthlyGross }];
    let totalDed = 0;

    if (preset === "kr") {
      const pension = Math.round(Math.min(taxableMonthly, 6170000) * 0.045);
      const health = Math.round(taxableMonthly * 0.03545);
      const care = Math.round(health * 0.1295);
      const emp = Math.round(taxableMonthly * 0.009);
      const insTotal = pension + health + care + emp;
      const incomeTax = Math.round(computeKoreanIncomeTax(taxableMonthly, dependents, insTotal));
      const localTax = Math.round(incomeTax * 0.1);
      totalDed = insTotal + incomeTax + localTax;

      rows.push(
        { label: t.kvPension, value: pension },
        { label: t.kvHealth, value: health },
        { label: t.kvCare, value: care },
        { label: t.kvEmp, value: emp },
        { label: t.kvIncomeTax, value: incomeTax },
        { label: t.kvLocalTax, value: localTax }
      );
    } else {
      const customTaxRate = Math.min(100, numVal("sal-custom-tax"));
      const customInsRate = Math.min(100, numVal("sal-custom-ins"));
      const taxAmt = Math.round(taxableMonthly * (customTaxRate / 100));
      const insAmt = Math.round(taxableMonthly * (customInsRate / 100));
      totalDed = taxAmt + insAmt;

      rows.push(
        { label: t.kvCustomTax, value: taxAmt },
        { label: t.kvCustomIns, value: insAmt }
      );
    }

    const monthlyNet = Math.max(0, monthlyGross - totalDed);
    const annualNet = monthlyNet * 12;
    const effRate = monthlyGross > 0 ? (totalDed / monthlyGross) * 100 : 0;

    lastSummary = { monthlyNet, totalDed, annualNet, effRate, rows };

    document.getElementById("sal-res-net").textContent = fmtRound(monthlyNet);
    document.getElementById("sal-res-ded").textContent = fmtRound(totalDed);
    document.getElementById("sal-res-annual-net").textContent = fmtRound(annualNet);
    document.getElementById("sal-res-rate").textContent = monthlyGross > 0 ? effRate.toFixed(1) + "%" : "-";

    const grid = document.getElementById("sal-kv-grid");
    grid.innerHTML = "";
    rows.forEach((item) => {
      const div = document.createElement("div");
      div.className = "sal-kv-item";
      const lbl = document.createElement("span");
      lbl.className = "sal-kv-label";
      lbl.textContent = item.label;
      const val = document.createElement("span");
      val.className = "sal-kv-val";
      val.textContent = fmtRound(item.value);
      div.appendChild(lbl);
      div.appendChild(val);
      grid.appendChild(div);
    });
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });
    updateModeAndPresetUI();
    calculate();
  }

  function copySummary() {
    if (!lastSummary) return;
    const t = dict();
    const lines = [
      t.summaryTitle,
      `${t.kpiMonthlyNet}: ${fmtRound(lastSummary.monthlyNet)}`,
      `${t.kpiMonthlyDed}: ${fmtRound(lastSummary.totalDed)}`,
      `${t.kpiAnnualNet}: ${fmtRound(lastSummary.annualNet)}`,
      `${t.kpiEffRate}: ${lastSummary.effRate.toFixed(1)}%`
    ];
    lastSummary.rows.forEach((r) => {
      lines.push(`${r.label}: ${fmtRound(r.value)}`);
    });
    const text = lines.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showStatus(t.copiedMsg, false),
        () => showStatus(t.copyFailedMsg, true)
      );
    } else {
      showStatus(t.copyFailedMsg, true);
    }
  }

  document.querySelectorAll("#sal-modes .mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.dataset.mode === "monthly" ? "monthly" : "annual";
      if (nextMode !== mode) {
        const cur = numVal("sal-amount");
        document.getElementById("sal-amount").value =
          nextMode === "monthly" ? Math.round(cur / 12) : Math.round(cur * 12);
        mode = nextMode;
        updateModeAndPresetUI();
        calculate();
      }
    });
  });

  document.querySelectorAll("#sal-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      preset = btn.dataset.preset === "custom" ? "custom" : "kr";
      updateModeAndPresetUI();
      calculate();
    });
  });

  ["sal-amount", "sal-nontax", "sal-dependents", "sal-custom-tax", "sal-custom-ins"].forEach((id) => {
    document.getElementById(id).addEventListener("input", calculate);
  });

  document.getElementById("sal-copy-btn").addEventListener("click", copySummary);
  document.getElementById("sal-reset-btn").addEventListener("click", () => {
    mode = DEFAULTS.mode;
    preset = DEFAULTS.preset;
    document.getElementById("sal-amount").value = DEFAULTS.annualAmount;
    document.getElementById("sal-nontax").value = DEFAULTS.nonTax;
    document.getElementById("sal-dependents").value = DEFAULTS.dependents;
    document.getElementById("sal-custom-tax").value = DEFAULTS.customTax;
    document.getElementById("sal-custom-ins").value = DEFAULTS.customIns;
    updateModeAndPresetUI();
    calculate();
  });

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  updateModeAndPresetUI();
  applyLanguage();
})();
