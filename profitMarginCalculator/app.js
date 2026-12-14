(function () {
  "use strict";

  const PRESETS = {
    smartstore: { platformFee: 2.0, paymentFee: 3.63 },
    coupang: { platformFee: 10.8, paymentFee: 0 },
    delivery: { platformFee: 9.8, paymentFee: 3.0 },
    amazon: { platformFee: 15.0, paymentFee: 0 },
    shopify: { platformFee: 0, paymentFee: 2.9 }
  };

  const DEFAULTS = {
    preset: "smartstore",
    price: 29900,
    cost: 11000,
    platformFee: 2.0,
    paymentFee: 3.63,
    shipping: 3000,
    ad: 2500,
    vat: 10,
    target: 3000000
  };

  const I18N = {
    en: {
      presetsLabel: "Platform Fee Presets",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "Delivery App",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "Custom",
      lblPrice: "Selling Price",
      lblCost: "Product Cost",
      lblShipping: "Shipping & Packaging",
      lblPlatformFee: "Platform Fee (%)",
      lblPaymentFee: "Payment Fee (%)",
      lblAd: "Ad Cost per Unit",
      lblVat: "VAT Rate (%)",
      lblTarget: "Target Monthly Net Profit",
      btnCopySummary: "Copy Summary",
      btnReset: "Reset",
      kpiNetProfit: "Net Profit per Unit",
      kpiMarginPct: "Net Margin (%)",
      kpiBeRoas: "Break-Even ROAS",
      kpiReqUnits: "Required Monthly Sales",
      breakdownTitle: "Unit Cost & Revenue Breakdown",
      kvPlatformAmt: "Platform Fee Amount",
      kvPaymentAmt: "Payment Fee Amount",
      kvVatAmt: "Estimated Net VAT",
      kvTotalCost: "Total Cost per Unit",
      kvCurRoas: "Current Ad ROAS",
      kvTargetRev: "Target Monthly Revenue",
      unitSuffix: " units",
      lossText: "Loss",
      impossibleText: "Unreachable",
      noAdText: "No Ad Spend",
      copiedMsg: "Calculation summary copied to clipboard!",
      copyFailedMsg: "Could not copy automatically. Please try again.",
      summaryTitle: "[Margin & ROAS Summary]"
    },
    ko: {
      presetsLabel: "마켓·플랫폼 수수료 프리셋",
      presetSmartstore: "스마트스토어",
      presetCoupang: "쿠팡",
      presetDelivery: "배달앱",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "직접 입력",
      lblPrice: "판매가",
      lblCost: "매입원가",
      lblShipping: "배송·포장비",
      lblPlatformFee: "플랫폼 수수료 (%)",
      lblPaymentFee: "결제 수수료 (%)",
      lblAd: "개당 광고비",
      lblVat: "부가세율 (%)",
      lblTarget: "목표 월 순수익",
      btnCopySummary: "결과 요약 복사",
      btnReset: "초기화",
      kpiNetProfit: "개당 순수익",
      kpiMarginPct: "순마진율 (%)",
      kpiBeRoas: "손익분기 ROAS",
      kpiReqUnits: "목표 달성 필요 판매량",
      breakdownTitle: "개당 비용·매출 상세 내역",
      kvPlatformAmt: "플랫폼 수수료 금액",
      kvPaymentAmt: "결제 수수료 금액",
      kvVatAmt: "예상 납부 부가세",
      kvTotalCost: "개당 총 비용 합계",
      kvCurRoas: "현재 광고 ROAS",
      kvTargetRev: "목표 달성 시 월 매출",
      unitSuffix: "개",
      lossText: "적자",
      impossibleText: "달성 불가",
      noAdText: "광고비 없음",
      copiedMsg: "마진 및 손익분기 요약이 클립보드에 복사되었습니다!",
      copyFailedMsg: "자동 복사에 실패했습니다. 다시 시도해 주세요.",
      summaryTitle: "[마진 · 수수료 · ROAS 계산 결과]"
    },
    zh: {
      presetsLabel: "平台佣金预设",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "外卖平台",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "自定义",
      lblPrice: "销售价格",
      lblCost: "采购成本",
      lblShipping: "运费与包装费",
      lblPlatformFee: "平台佣金 (%)",
      lblPaymentFee: "支付手续费 (%)",
      lblAd: "单件广告费",
      lblVat: "增值税率 (%)",
      lblTarget: "目标月净利润",
      btnCopySummary: "复制结果摘要",
      btnReset: "重置",
      kpiNetProfit: "单件净利润",
      kpiMarginPct: "净利润率 (%)",
      kpiBeRoas: "盈亏平衡 ROAS",
      kpiReqUnits: "目标月销量",
      breakdownTitle: "单件成本与收入明细",
      kvPlatformAmt: "平台佣金金额",
      kvPaymentAmt: "支付手续费金额",
      kvVatAmt: "预计净增值税",
      kvTotalCost: "单件总成本",
      kvCurRoas: "当前广告 ROAS",
      kvTargetRev: "目标月销售额",
      unitSuffix: " 件",
      lossText: "亏损",
      impossibleText: "无法达成",
      noAdText: "无广告费",
      copiedMsg: "计算摘要已复制到剪贴板！",
      copyFailedMsg: "自动复制失败，请重试。",
      summaryTitle: "[利润率与 ROAS 计算摘要]"
    },
    hi: {
      presetsLabel: "प्लेटफ़ॉर्म शुल्क प्रीसेट",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "डिलीवरी ऐप",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "कस्टम",
      lblPrice: "विक्रय मूल्य",
      lblCost: "खरीद लागत",
      lblShipping: "शिपिंग और पैकिंग",
      lblPlatformFee: "प्लेटफ़ॉर्म शुल्क (%)",
      lblPaymentFee: "पेमेंट शुल्क (%)",
      lblAd: "प्रति यूनिट विज्ञापन खर्च",
      lblVat: "वैट / टैक्स दर (%)",
      lblTarget: "लक्ष्य मासिक शुद्ध लाभ",
      btnCopySummary: "सारांश कॉपी करें",
      btnReset: "रीसेट",
      kpiNetProfit: "प्रति यूनिट शुद्ध लाभ",
      kpiMarginPct: "शुद्ध मार्जिन (%)",
      kpiBeRoas: "ब्रेक-ईवन ROAS",
      kpiReqUnits: "आवश्यक मासिक बिक्री",
      breakdownTitle: "लागत और राजस्व विवरण",
      kvPlatformAmt: "प्लेटफ़ॉर्म शुल्क राशि",
      kvPaymentAmt: "पेमेंट शुल्क राशि",
      kvVatAmt: "अनुमानित शुद्ध वैट",
      kvTotalCost: "प्रति यूनिट कुल लागत",
      kvCurRoas: "वर्तमान विज्ञापन ROAS",
      kvTargetRev: "लक्ष्य मासिक राजस्व",
      unitSuffix: " यूनिट",
      lossText: "नुकसान",
      impossibleText: "असंभव",
      noAdText: "कोई विज्ञापन नहीं",
      copiedMsg: "गणना सारांश क्लिपबोर्ड पर कॉपी हो गया!",
      copyFailedMsg: "स्वतः कॉपी विफल। कृपया पुनः प्रयास करें।",
      summaryTitle: "[मार्जिन और ROAS सारांश]"
    },
    es: {
      presetsLabel: "Ajustes de Plataforma",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "App de Reparto",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "Personalizado",
      lblPrice: "Precio de Venta",
      lblCost: "Costo del Producto",
      lblShipping: "Envío y Embalaje",
      lblPlatformFee: "Comisión Plataforma (%)",
      lblPaymentFee: "Comisión de Pago (%)",
      lblAd: "Costo Publicitario / Unidad",
      lblVat: "Tasa de IVA (%)",
      lblTarget: "Beneficio Mensual Objetivo",
      btnCopySummary: "Copiar Resumen",
      btnReset: "Reiniciar",
      kpiNetProfit: "Beneficio Neto / Unidad",
      kpiMarginPct: "Margen Neto (%)",
      kpiBeRoas: "ROAS de Equilibrio",
      kpiReqUnits: "Ventas Mensuales Necesarias",
      breakdownTitle: "Desglose de Costos e Ingresos",
      kvPlatformAmt: "Comisión de Plataforma",
      kvPaymentAmt: "Comisión de Pago",
      kvVatAmt: "IVA Neto Estimado",
      kvTotalCost: "Costo Total / Unidad",
      kvCurRoas: "ROAS Actual",
      kvTargetRev: "Ingresos Mensuales Objetivo",
      unitSuffix: " uds.",
      lossText: "Pérdida",
      impossibleText: "Inviable",
      noAdText: "Sin gasto pub.",
      copiedMsg: "¡Resumen copiado al portapapeles!",
      copyFailedMsg: "No se pudo copiar automáticamente.",
      summaryTitle: "[Resumen de Margen y ROAS]"
    },
    fr: {
      presetsLabel: "Préréglages Plateforme",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "App Livraison",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "Personnalisé",
      lblPrice: "Prix de Vente",
      lblCost: "Coût d'Achat",
      lblShipping: "Livraison & Emballage",
      lblPlatformFee: "Frais Plateforme (%)",
      lblPaymentFee: "Frais de Paiement (%)",
      lblAd: "Coût Pub / Unité",
      lblVat: "Taux de TVA (%)",
      lblTarget: "Bénéfice Mensuel Cible",
      btnCopySummary: "Copier le Résumé",
      btnReset: "Réinitialiser",
      kpiNetProfit: "Bénéfice Net / Unité",
      kpiMarginPct: "Marge Nette (%)",
      kpiBeRoas: "ROAS d'Équilibre",
      kpiReqUnits: "Ventes Mensuelles Requises",
      breakdownTitle: "Détail des Coûts et Revenus",
      kvPlatformAmt: "Frais de Plateforme",
      kvPaymentAmt: "Frais de Paiement",
      kvVatAmt: "TVA Nette Estimée",
      kvTotalCost: "Coût Total / Unité",
      kvCurRoas: "ROAS Publicitaire Actuel",
      kvTargetRev: "Chiffre d'Affaires Cible",
      unitSuffix: " unités",
      lossText: "Perte",
      impossibleText: "Inatteignable",
      noAdText: "Sans pub",
      copiedMsg: "Résumé copié dans le presse-papiers !",
      copyFailedMsg: "Échec de la copie automatique.",
      summaryTitle: "[Résumé Marge & ROAS]"
    },
    ja: {
      presetsLabel: "プラットフォーム手数料プリセット",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "フードデリバリー",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "カスタム入力",
      lblPrice: "販売価格",
      lblCost: "仕入原価",
      lblShipping: "送料・梱包費",
      lblPlatformFee: "販売手数料 (%)",
      lblPaymentFee: "決済手数料 (%)",
      lblAd: "1個あたり広告費",
      lblVat: "消費税率 (%)",
      lblTarget: "目標月間純利益",
      btnCopySummary: "結果をコピー",
      btnReset: "リセット",
      kpiNetProfit: "1個あたり純利益",
      kpiMarginPct: "純利益率 (%)",
      kpiBeRoas: "損益分岐 ROAS",
      kpiReqUnits: "目標達成の必要販売数",
      breakdownTitle: "1個あたりのコスト・売上内訳",
      kvPlatformAmt: "販売手数料金額",
      kvPaymentAmt: "決済手数料金額",
      kvVatAmt: "予想納付消費税",
      kvTotalCost: "1個あたり総コスト",
      kvCurRoas: "現在の広告 ROAS",
      kvTargetRev: "目標達成時の月商",
      unitSuffix: "個",
      lossText: "赤字",
      impossibleText: "達成不可",
      noAdText: "広告費なし",
      copiedMsg: "計算結果のサマリーをコピーしました！",
      copyFailedMsg: "自動コピーに失敗しました。",
      summaryTitle: "[利益率・手数料・ROAS 計算結果]"
    },
    pt: {
      presetsLabel: "Predefinições de Plataforma",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "App de Entrega",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "Personalizado",
      lblPrice: "Preço de Venda",
      lblCost: "Custo do Produto",
      lblShipping: "Frete e Embalagem",
      lblPlatformFee: "Taxa da Plataforma (%)",
      lblPaymentFee: "Taxa de Pagamento (%)",
      lblAd: "Custo de Anúncio / Unid.",
      lblVat: "Imposto / IVA (%)",
      lblTarget: "Lucro Mensal Desejado",
      btnCopySummary: "Copiar Resumo",
      btnReset: "Reiniciar",
      kpiNetProfit: "Lucro Líquido / Unid.",
      kpiMarginPct: "Margem Líquida (%)",
      kpiBeRoas: "ROAS de Equilíbrio",
      kpiReqUnits: "Vendas Mensais Necessárias",
      breakdownTitle: "Detalhamento por Unidade",
      kvPlatformAmt: "Valor Taxa Plataforma",
      kvPaymentAmt: "Valor Taxa Pagamento",
      kvVatAmt: "Imposto Líquido Estimado",
      kvTotalCost: "Custo Total / Unid.",
      kvCurRoas: "ROAS Atual",
      kvTargetRev: "Receita Mensal Desejada",
      unitSuffix: " unid.",
      lossText: "Prejuízo",
      impossibleText: "Inviável",
      noAdText: "Sem anúncio",
      copiedMsg: "Resumo copiado para a área de transferência!",
      copyFailedMsg: "Não foi possível copiar automaticamente.",
      summaryTitle: "[Resumo de Margem e ROAS]"
    },
    de: {
      presetsLabel: "Plattform-Vorlagen",
      presetSmartstore: "Smart Store",
      presetCoupang: "Coupang",
      presetDelivery: "Liefer-App",
      presetAmazon: "Amazon",
      presetShopify: "Shopify",
      presetCustom: "Benutzerdefiniert",
      lblPrice: "Verkaufspreis",
      lblCost: "Einkaufspreis",
      lblShipping: "Versand & Verpackung",
      lblPlatformFee: "Plattformgebühr (%)",
      lblPaymentFee: "Zahlungsgebühr (%)",
      lblAd: "Werbekosten / Stück",
      lblVat: "MwSt.-Satz (%)",
      lblTarget: "Monatliches Gewinnziel",
      btnCopySummary: "Zusammenfassung kopieren",
      btnReset: "Zurücksetzen",
      kpiNetProfit: "Reingewinn pro Stück",
      kpiMarginPct: "Nettomarge (%)",
      kpiBeRoas: "Break-Even-ROAS",
      kpiReqUnits: "Benötigte Monatsverkäufe",
      breakdownTitle: "Kosten- & Umsatzaufschlüsselung",
      kvPlatformAmt: "Plattformgebühr",
      kvPaymentAmt: "Zahlungsgebühr",
      kvVatAmt: "Geschätzte Netto-MwSt.",
      kvTotalCost: "Gesamtkosten / Stück",
      kvCurRoas: "Aktueller Werbe-ROAS",
      kvTargetRev: "Ziel-Monatsumsatz",
      unitSuffix: " Stk.",
      lossText: "Verlust",
      impossibleText: "Nicht erreichbar",
      noAdText: "Keine Werbekosten",
      copiedMsg: "Zusammenfassung in die Zwischenablage kopiert!",
      copyFailedMsg: "Automatisches Kopieren fehlgeschlagen.",
      summaryTitle: "[Margen- & ROAS-Ergebnis]"
    }
  };

  let activePreset = DEFAULTS.preset;
  let lastResult = null;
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

  function fmtNum(val) {
    const rounded = Math.round(val * 100) / 100;
    return Number.isInteger(rounded)
      ? rounded.toLocaleString()
      : rounded.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtRound(val) {
    return Math.round(val).toLocaleString();
  }

  function fmtPct(val) {
    return (Math.round(val * 10) / 10).toFixed(1) + "%";
  }

  function showStatus(msg, isError) {
    const bar = document.getElementById("pm-status");
    if (!bar) return;
    bar.textContent = msg;
    bar.className = "status-bar show " + (isError ? "error" : "success");
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      bar.className = "status-bar";
    }, 2800);
  }

  function updatePresetButtons() {
    document.querySelectorAll("#pm-presets .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === activePreset);
    });
  }

  function calculate() {
    const t = dict();
    const price = numVal("pm-price");
    const cost = numVal("pm-cost");
    const platformFee = numVal("pm-platform-fee");
    const paymentFee = numVal("pm-payment-fee");
    const shipping = numVal("pm-shipping");
    const ad = numVal("pm-ad");
    const vatRate = numVal("pm-vat");
    const target = numVal("pm-target");

    const platformAmt = price * (platformFee / 100);
    const paymentAmt = price * (paymentFee / 100);
    const totalFees = platformAmt + paymentAmt;
    const preAdProfit = price - cost - totalFees - shipping;
    const preVatProfit = preAdProfit - ad;
    const vatPayable = vatRate > 0 && preVatProfit > 0 ? preVatProfit * (vatRate / (100 + vatRate)) : 0;
    const netProfit = preVatProfit - vatPayable;
    const marginPct = price > 0 ? (netProfit / price) * 100 : 0;
    const breakEvenRoas = price > 0 && preAdProfit > 0 ? (price / preAdProfit) * 100 : null;
    const currentRoas = price > 0 && ad > 0 ? (price / ad) * 100 : null;
    const requiredUnits = target > 0 && netProfit > 0 ? Math.ceil(target / netProfit) : null;
    const projectedRevenue = requiredUnits !== null ? requiredUnits * price : null;
    const totalCost = cost + totalFees + shipping + ad + vatPayable;

    lastResult = {
      price,
      netProfit,
      marginPct,
      breakEvenRoas,
      currentRoas,
      requiredUnits,
      projectedRevenue,
      platformAmt,
      paymentAmt,
      vatPayable,
      totalCost
    };

    const netEl = document.getElementById("pm-res-net");
    netEl.textContent = fmtRound(netProfit);
    netEl.className = "stat-value " + (netProfit > 0 ? "is-positive" : netProfit < 0 ? "is-negative" : "");

    const marginEl = document.getElementById("pm-res-margin");
    marginEl.textContent = price > 0 ? fmtPct(marginPct) : "-";
    marginEl.className = "stat-value " + (marginPct > 0 ? "is-positive" : marginPct < 0 ? "is-negative" : "");

    const beEl = document.getElementById("pm-res-be-roas");
    if (price <= 0) {
      beEl.textContent = "-";
      beEl.className = "stat-value";
    } else if (breakEvenRoas === null) {
      beEl.textContent = t.lossText;
      beEl.className = "stat-value is-negative";
    } else {
      beEl.textContent = fmtPct(breakEvenRoas);
      beEl.className = "stat-value is-accent";
    }

    const unitsEl = document.getElementById("pm-res-units");
    if (target <= 0) {
      unitsEl.textContent = "0" + t.unitSuffix;
      unitsEl.className = "stat-value";
    } else if (requiredUnits === null) {
      unitsEl.textContent = t.impossibleText;
      unitsEl.className = "stat-value is-negative";
    } else {
      unitsEl.textContent = requiredUnits.toLocaleString() + t.unitSuffix;
      unitsEl.className = "stat-value is-accent";
    }

    document.getElementById("pm-kv-platform").textContent = fmtRound(platformAmt);
    document.getElementById("pm-kv-payment").textContent = fmtRound(paymentAmt);
    document.getElementById("pm-kv-vat").textContent = fmtRound(vatPayable);
    document.getElementById("pm-kv-cost").textContent = fmtRound(totalCost);
    document.getElementById("pm-kv-roas").textContent = currentRoas !== null ? fmtPct(currentRoas) : t.noAdText;
    document.getElementById("pm-kv-rev").textContent = projectedRevenue !== null ? fmtRound(projectedRevenue) : (target <= 0 ? "0" : "-");
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });
    calculate();
  }

  function copySummary() {
    if (!lastResult) return;
    const t = dict();
    const lines = [
      t.summaryTitle,
      `${t.lblPrice}: ${fmtNum(lastResult.price)}`,
      `${t.kpiNetProfit}: ${fmtRound(lastResult.netProfit)}`,
      `${t.kpiMarginPct}: ${lastResult.price > 0 ? fmtPct(lastResult.marginPct) : "-"}`,
      `${t.kpiBeRoas}: ${lastResult.breakEvenRoas !== null ? fmtPct(lastResult.breakEvenRoas) : t.lossText}`,
      `${t.kpiReqUnits}: ${lastResult.requiredUnits !== null ? lastResult.requiredUnits.toLocaleString() + t.unitSuffix : t.impossibleText}`,
      `${t.kvPlatformAmt}: ${fmtRound(lastResult.platformAmt)}`,
      `${t.kvPaymentAmt}: ${fmtRound(lastResult.paymentAmt)}`,
      `${t.kvVatAmt}: ${fmtRound(lastResult.vatPayable)}`,
      `${t.kvTotalCost}: ${fmtRound(lastResult.totalCost)}`
    ];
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

  function resetAll() {
    activePreset = DEFAULTS.preset;
    document.getElementById("pm-price").value = DEFAULTS.price;
    document.getElementById("pm-cost").value = DEFAULTS.cost;
    document.getElementById("pm-platform-fee").value = DEFAULTS.platformFee;
    document.getElementById("pm-payment-fee").value = DEFAULTS.paymentFee;
    document.getElementById("pm-shipping").value = DEFAULTS.shipping;
    document.getElementById("pm-ad").value = DEFAULTS.ad;
    document.getElementById("pm-vat").value = DEFAULTS.vat;
    document.getElementById("pm-target").value = DEFAULTS.target;
    updatePresetButtons();
    calculate();
  }

  document.querySelectorAll("#pm-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const presetKey = btn.dataset.preset;
      activePreset = presetKey;
      updatePresetButtons();
      if (PRESETS[presetKey]) {
        document.getElementById("pm-platform-fee").value = PRESETS[presetKey].platformFee;
        document.getElementById("pm-payment-fee").value = PRESETS[presetKey].paymentFee;
      } else {
        document.getElementById("pm-platform-fee").focus();
      }
      calculate();
    });
  });

  ["pm-platform-fee", "pm-payment-fee"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      activePreset = "custom";
      updatePresetButtons();
      calculate();
    });
  });

  ["pm-price", "pm-cost", "pm-shipping", "pm-ad", "pm-vat", "pm-target"].forEach((id) => {
    document.getElementById(id).addEventListener("input", calculate);
  });

  document.getElementById("pm-copy-btn").addEventListener("click", copySummary);
  document.getElementById("pm-reset-btn").addEventListener("click", resetAll);

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  applyLanguage();
})();
