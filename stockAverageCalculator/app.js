(function () {
  "use strict";

  const DEFAULTS = {
    mode: "simulate",
    curPrice: 50000,
    curQty: 100,
    lots: [{ price: 35000, qty: 100 }],
    sellPrice: 46000,
    feeRate: 0.25,
    revCurPrice: 50000,
    revCurQty: 100,
    revBuyPrice: 35000,
    revTargetAvg: 40000
  };

  const MAX_LOTS = 10;

  const I18N = {
    en: {
      modeSimulate: "Average Down & Profit",
      modeReverse: "Target Average Finder",
      secCurrent: "Current Holding",
      lblCurPrice: "Current Average Price",
      lblCurQty: "Current Shares / Quantity",
      lblCurAmount: "Current Invested Amount",
      secAdditional: "Additional Purchases",
      btnAddLot: "+ Add Purchase Lot",
      lotLabel: "Add #{n}",
      lotPrice: "Buy Price",
      lotQty: "Shares",
      lotSubtotal: "Subtotal",
      btnRemove: "Remove",
      secTarget: "Target Sell & Fee Settings",
      lblTargetSell: "Target Sell Price",
      lblFeeRate: "Sell Fee & Tax Rate (%)",
      feePresetLabel: "Quick Fee Rate:",
      feeZero: "No Fee (0%)",
      feeUs: "0.10%",
      feeKr: "0.25%",
      feeHalf: "0.50%",
      btnCopySummary: "Copy Summary",
      btnReset: "Reset",
      kpiNewAvg: "New Average Price",
      kpiTotalShares: "Total Shares",
      kpiBreakEven: "Break-Even Price",
      kpiNetProfit: "Expected Net Profit",
      subTotalInvested: "Total Invested: {val}",
      subFeeNote: "After {rate}% sell fee/tax",
      subRoi: "ROI: {roi}%",
      tableTitle: "Purchase Breakdown",
      optIncludeHeaders: "Include header row",
      btnCopyTable: "Copy Table (Text)",
      colLot: "Lot",
      colPrice: "Buy Price",
      colShares: "Shares",
      colAmount: "Amount",
      colWeight: "Weight",
      rowInitial: "Current Holding",
      rowAdd: "Additional #{n}",
      rowTotal: "Total / Average",
      lblPlannedBuy: "Planned Buy Price",
      lblTargetAvg: "Desired Target Average Price",
      btnApplySim: "Apply to Simulator",
      kpiNeededShares: "Shares to Buy",
      kpiNeededBudget: "Additional Capital Needed",
      kpiFinalShares: "Total Shares After Buy",
      kpiFinalInvested: "Total Invested After Buy",
      subCeilShares: "Whole shares: {n} (Avg: {avg})",
      revValidNote: "Buying {exact} shares ({ceil} whole shares) at {buy} lowers or moves your average from {cur} to {target}.",
      revAlreadyDone: "Your current average price ({cur}) already equals your target ({target}). No additional purchase is needed.",
      revSamePriceErr: "Planned buy price must differ from your current average price to change the average.",
      revRangeDownErr: "When averaging down (buy price lower than current average), the target average must stay strictly between {buy} and {cur}.",
      revRangeUpErr: "When averaging up (buy price higher than current average), the target average must stay strictly between {cur} and {buy}.",
      revInvalidInput: "Enter valid positive numbers for current holding, planned buy price, and target average.",
      copiedMsg: "Summary copied to clipboard!",
      copiedTableMsg: "Table data copied as plain text!",
      copyFailedMsg: "Could not copy automatically. Please try again.",
      appliedMsg: "Applied target calculation to the simulator.",
      summaryTitle: "[Stock Average Calculation Summary]",
      revSummaryTitle: "[Target Average Price Plan]"
    },
    ko: {
      modeSimulate: "물타기 · 수익률 계산",
      modeReverse: "목표 평단가 역산",
      secCurrent: "현재 보유 종목",
      lblCurPrice: "현재 평균 단가",
      lblCurQty: "보유 수량 (주)",
      lblCurAmount: "현재 매수 금액",
      secAdditional: "추가 매수 계획",
      btnAddLot: "+ 추가 매수 회차 추가",
      lotLabel: "추가 {n}차",
      lotPrice: "추가 매수가",
      lotQty: "추가 수량",
      lotSubtotal: "매수 금액",
      btnRemove: "삭제",
      secTarget: "목표 매도가 · 수수료 설정",
      lblTargetSell: "목표 매도 단가",
      lblFeeRate: "매도 수수료·세금 합계 (%)",
      feePresetLabel: "자주 쓰는 비율:",
      feeZero: "수수료 없음 (0%)",
      feeUs: "0.10%",
      feeKr: "0.25%",
      feeHalf: "0.50%",
      btnCopySummary: "계산 결과 복사",
      btnReset: "초기화",
      kpiNewAvg: "예상 최종 평단가",
      kpiTotalShares: "총 보유 수량",
      kpiBreakEven: "손익분기 매도가",
      kpiNetProfit: "목표가 예상 순손익",
      subTotalInvested: "총 투자 원금: {val}",
      subFeeNote: "매도 수수료·세금 {rate}% 반영",
      subRoi: "예상 수익률: {roi}%",
      tableTitle: "회차별 매수 내역 요약",
      optIncludeHeaders: "제목 행 포함 복사",
      btnCopyTable: "표 데이터 복사",
      colLot: "구분",
      colPrice: "매수 단가",
      colShares: "수량",
      colAmount: "매수 금액",
      colWeight: "비중",
      rowInitial: "기존 보유",
      rowAdd: "추가 매수 {n}차",
      rowTotal: "합계 / 평균",
      lblPlannedBuy: "추가 매수 예정 단가",
      lblTargetAvg: "원하는 목표 평단가",
      btnApplySim: "시뮬레이터에 적용",
      kpiNeededShares: "필요한 추가 수량",
      kpiNeededBudget: "필요한 추가 자금",
      kpiFinalShares: "매수 후 총 수량",
      kpiFinalInvested: "매수 후 총 투자금",
      subCeilShares: "정수 올림 {n}주 매수 시 평단가 {avg}",
      revValidNote: "{buy} 단가로 {exact}주(정수 기준 {ceil}주)를 추가 매수하면 평단가가 {cur}에서 목표치인 {target} 수준으로 조정됩니다.",
      revAlreadyDone: "현재 평단가({cur})가 이미 목표 평단가({target})와 같습니다. 추가 매수가 필요하지 않습니다.",
      revSamePriceErr: "평단가를 바꾸려면 추가 매수 단가가 현재 평단가와 달라야 합니다.",
      revRangeDownErr: "물타기(추가 매수가 < 현재 평단가) 시 목표 평단가는 {buy}보다 크고 {cur}보다 작아야 합니다.",
      revRangeUpErr: "불타기(추가 매수가 > 현재 평단가) 시 목표 평단가는 {cur}보다 크고 {buy}보다 작아야 합니다.",
      revInvalidInput: "현재 평단가, 보유 수량, 추가 매수가, 목표 평단가를 모두 0보다 크게 입력해 주세요.",
      copiedMsg: "평단가 계산 요약이 클립보드에 복사되었습니다!",
      copiedTableMsg: "표 데이터가 순수 텍스트로 복사되었습니다!",
      copyFailedMsg: "자동 복사에 실패했습니다. 다시 시도해 주세요.",
      appliedMsg: "역산 결과를 물타기 시뮬레이터에 반영했습니다.",
      summaryTitle: "[주식 물타기 · 평단가 계산 결과]",
      revSummaryTitle: "[목표 평단가 역산 결과]"
    },
    zh: {
      modeSimulate: "补仓摊薄与收益计算",
      modeReverse: "目标均价反推",
      secCurrent: "当前持仓",
      lblCurPrice: "当前持仓均价",
      lblCurQty: "当前持股数量",
      lblCurAmount: "当前持仓总额",
      secAdditional: "计划补仓 / 加仓",
      btnAddLot: "+ 添加补仓批次",
      lotLabel: "补仓第 {n} 次",
      lotPrice: "买入单价",
      lotQty: "买入股数",
      lotSubtotal: "小计金额",
      btnRemove: "删除",
      secTarget: "目标卖出价与费率",
      lblTargetSell: "目标卖出单价",
      lblFeeRate: "卖出手续费与税率 (%)",
      feePresetLabel: "常用费率:",
      feeZero: "免手续费 (0%)",
      feeUs: "0.10%",
      feeKr: "0.25%",
      feeHalf: "0.50%",
      btnCopySummary: "复制计算摘要",
      btnReset: "重置",
      kpiNewAvg: "补仓后新均价",
      kpiTotalShares: "总持股数",
      kpiBreakEven: "保本卖出价",
      kpiNetProfit: "预期净收益",
      subTotalInvested: "累计总投入: {val}",
      subFeeNote: "已扣除 {rate}% 卖出费税",
      subRoi: "收益率: {roi}%",
      tableTitle: "分批买入明细",
      optIncludeHeaders: "复制时包含表头",
      btnCopyTable: "复制表格数据",
      colLot: "批次",
      colPrice: "买入单价",
      colShares: "股数",
      colAmount: "金额",
      colWeight: "占比",
      rowInitial: "现有持仓",
      rowAdd: "追加买入 #{n}",
      rowTotal: "合计 / 均价",
      lblPlannedBuy: "计划补仓单价",
      lblTargetAvg: "期望目标均价",
      btnApplySim: "应用到模拟计算",
      kpiNeededShares: "需买入股数",
      kpiNeededBudget: "所需追加资金",
      kpiFinalShares: "买入后总股数",
      kpiFinalInvested: "买入后总本金",
      subCeilShares: "取整 {n} 股（均价 {avg}）",
      revValidNote: "以 {buy} 买入 {exact} 股（取整 {ceil} 股），可将均价从 {cur} 调整至 {target}。",
      revAlreadyDone: "当前均价（{cur}）已等于目标均价（{target}），无需追加买入。",
      revSamePriceErr: "计划买入价必须与当前均价不同才能改变平均成本。",
      revRangeDownErr: "向下补仓时，目标均价必须介于 {buy} 与 {cur} 之间。",
      revRangeUpErr: "向上加仓时，目标均价必须介于 {cur} 与 {buy} 之间。",
      revInvalidInput: "请输入大于 0 的有效持仓、买入价与目标均价。",
      copiedMsg: "计算摘要已复制到剪贴板！",
      copiedTableMsg: "表格纯文本数据已复制！",
      copyFailedMsg: "自动复制失败，请重试。",
      appliedMsg: "已将反推方案应用到模拟计算器。",
      summaryTitle: "[股票补仓平均成本摘要]",
      revSummaryTitle: "[目标均价反推方案]"
    },
    hi: {
      modeSimulate: "एवरेज और लाभ कैलकुलेटर",
      modeReverse: "लक्ष्य औसत कैलकुलेटर",
      secCurrent: "वर्तमान होल्डिंग",
      lblCurPrice: "वर्तमान औसत मूल्य",
      lblCurQty: "वर्तमान शेयर संख्या",
      lblCurAmount: "वर्तमान निवेश राशि",
      secAdditional: "अतिरिक्त खरीद",
      btnAddLot: "+ खरीद जोड़ें",
      lotLabel: "खरीद #{n}",
      lotPrice: "खरीद मूल्य",
      lotQty: "शेयर",
      lotSubtotal: "उप-योग",
      btnRemove: "हटाएं",
      secTarget: "लक्ष्य बिक्री और शुल्क",
      lblTargetSell: "लक्ष्य बिक्री मूल्य",
      lblFeeRate: "बिक्री शुल्क और कर (%)",
      feePresetLabel: "त्वरित दर:",
      feeZero: "कोई शुल्क नहीं (0%)",
      feeUs: "0.10%",
      feeKr: "0.25%",
      feeHalf: "0.50%",
      btnCopySummary: "सारांश कॉपी करें",
      btnReset: "रीसेट",
      kpiNewAvg: "नया औसत मूल्य",
      kpiTotalShares: "कुल शेयर",
      kpiBreakEven: "ब्रेक-ईवन मूल्य",
      kpiNetProfit: "अनुमानित शुद्ध लाभ",
      subTotalInvested: "कुल निवेश: {val}",
      subFeeNote: "{rate}% शुल्क/कर के बाद",
      subRoi: "ROI: {roi}%",
      tableTitle: "खरीद विवरण तालिका",
      optIncludeHeaders: "हेडर पंक्ति शामिल करें",
      btnCopyTable: "तालिका कॉपी करें",
      colLot: "लॉट",
      colPrice: "खरीद मूल्य",
      colShares: "शेयर",
      colAmount: "राशि",
      colWeight: "हिस्सा",
      rowInitial: "वर्तमान होल्डिंग",
      rowAdd: "अतिरिक्त #{n}",
      rowTotal: "कुल / औसत",
      lblPlannedBuy: "अतिरिक्त खरीद मूल्य",
      lblTargetAvg: "वांछित लक्ष्य औसत मूल्य",
      btnApplySim: "सिम्युलेटर में लागू करें",
      kpiNeededShares: "आवश्यक शेयर",
      kpiNeededBudget: "आवश्यक अतिरिक्त पूंजी",
      kpiFinalShares: "खरीद के बाद कुल शेयर",
      kpiFinalInvested: "खरीद के बाद कुल निवेश",
      subCeilShares: "पूर्ण शेयर: {n} (औसत: {avg})",
      revValidNote: "{buy} पर {exact} शेयर ({ceil} पूर्ण शेयर) खरीदने से औसत {cur} से {target} हो जाता है।",
      revAlreadyDone: "आपका वर्तमान औसत ({cur}) पहले से ही लक्ष्य ({target}) के बराबर है।",
      revSamePriceErr: "औसत बदलने के लिए खरीद मूल्य वर्तमान औसत से अलग होना चाहिए।",
      revRangeDownErr: "औसत घटाते समय लक्ष्य औसत {buy} और {cur} के बीच होना चाहिए।",
      revRangeUpErr: "औसत बढ़ाते समय लक्ष्य औसत {cur} और {buy} के बीच होना चाहिए।",
      revInvalidInput: "कृपया सभी फ़ील्ड में शून्य से अधिक मान्य संख्या दर्ज करें।",
      copiedMsg: "सारांश क्लिपबोर्ड पर कॉपी हो गया!",
      copiedTableMsg: "तालिका डेटा सादे टेक्स्ट में कॉपी हो गया!",
      copyFailedMsg: "स्वतः कॉपी विफल। कृपया पुनः प्रयास करें।",
      appliedMsg: "लक्ष्य गणना सिम्युलेटर में लागू की गई।",
      summaryTitle: "[स्टॉक औसत लागत सारांश]",
      revSummaryTitle: "[लक्ष्य औसत योजना]"
    },
    es: {
      modeSimulate: "Promedio y Ganancia",
      modeReverse: "Calculadora de Meta",
      secCurrent: "Posición Actual",
      lblCurPrice: "Precio Promedio Actual",
      lblCurQty: "Acciones Actuales",
      lblCurAmount: "Capital Actual Invertido",
      secAdditional: "Compras Adicionales",
      btnAddLot: "+ Añadir Compra",
      lotLabel: "Compra #{n}",
      lotPrice: "Precio Compra",
      lotQty: "Acciones",
      lotSubtotal: "Subtotal",
      btnRemove: "Quitar",
      secTarget: "Venta Objetivo y Comisiones",
      lblTargetSell: "Precio de Venta Objetivo",
      lblFeeRate: "Comisión e Impuesto de Venta (%)",
      feePresetLabel: "Tasa rápida:",
      feeZero: "Sin comisión (0%)",
      feeUs: "0.10%",
      feeKr: "0.25%",
      feeHalf: "0.50%",
      btnCopySummary: "Copiar Resumen",
      btnReset: "Reiniciar",
      kpiNewAvg: "Nuevo Precio Promedio",
      kpiTotalShares: "Total de Acciones",
      kpiBreakEven: "Punto de Equilibrio",
      kpiNetProfit: "Beneficio Neto Esperado",
      subTotalInvested: "Total Invertido: {val}",
      subFeeNote: "Tras {rate}% de comisión",
      subRoi: "Rendimiento: {roi}%",
      tableTitle: "Desglose de Compras",
      optIncludeHeaders: "Incluir encabezados",
      btnCopyTable: "Copiar Tabla (Texto)",
      colLot: "Lote",
      colPrice: "Precio",
      colShares: "Acciones",
      colAmount: "Importe",
      colWeight: "Peso",
      rowInitial: "Posición Actual",
      rowAdd: "Adicional #{n}",
      rowTotal: "Total / Promedio",
      lblPlannedBuy: "Precio de Compra Previsto",
      lblTargetAvg: "Precio Promedio Deseado",
      btnApplySim: "Aplicar al Simulador",
      kpiNeededShares: "Acciones a Comprar",
      kpiNeededBudget: "Capital Adicional Necesario",
      kpiFinalShares: "Acciones Totales Finales",
      kpiFinalInvested: "Inversión Total Final",
      subCeilShares: "Enteras: {n} (Prom: {avg})",
      revValidNote: "Comprar {exact} acciones ({ceil} enteras) a {buy} ajusta tu promedio de {cur} a {target}.",
      revAlreadyDone: "Tu promedio actual ({cur}) ya coincide con el objetivo ({target}).",
      revSamePriceErr: "El precio de compra previsto debe ser distinto al promedio actual.",
      revRangeDownErr: "Al promediar a la baja, el objetivo debe estar estrictamente entre {buy} y {cur}.",
      revRangeUpErr: "Al promediar al alza, el objetivo debe estar estrictamente entre {cur} y {buy}.",
      revInvalidInput: "Introduce valores positivos válidos en todos los campos.",
      copiedMsg: "¡Resumen copiado al portapapeles!",
      copiedTableMsg: "¡Tabla copiada como texto plano!",
      copyFailedMsg: "No se pudo copiar automáticamente.",
      appliedMsg: "Plan aplicado al simulador.",
      summaryTitle: "[Resumen de Precio Promedio]",
      revSummaryTitle: "[Plan de Precio Objetivo]"
    },
    fr: {
      modeSimulate: "Prix Moyen & Gain",
      modeReverse: "Objectif de Prix Moyen",
      secCurrent: "Position Actuelle",
      lblCurPrice: "Prix de Revient Actuel",
      lblCurQty: "Actions Détenues",
      lblCurAmount: "Montant Investi Actuel",
      secAdditional: "Achats Complémentaires",
      btnAddLot: "+ Ajouter un Achat",
      lotLabel: "Achat #{n}",
      lotPrice: "Prix d'Achat",
      lotQty: "Titres",
      lotSubtotal: "Sous-total",
      btnRemove: "Supprimer",
      secTarget: "Objectif de Vente & Frais",
      lblTargetSell: "Prix de Vente Cible",
      lblFeeRate: "Frais & Taxes de Vente (%)",
      feePresetLabel: "Taux rapides :",
      feeZero: "Sans frais (0%)",
      feeUs: "0,10%",
      feeKr: "0,25%",
      feeHalf: "0,50%",
      btnCopySummary: "Copier le Résumé",
      btnReset: "Réinitialiser",
      kpiNewAvg: "Nouveau Prix Moyen",
      kpiTotalShares: "Total des Actions",
      kpiBreakEven: "Seuil de Rentabilité",
      kpiNetProfit: "Gain Net Estimé",
      subTotalInvested: "Total Investi : {val}",
      subFeeNote: "Après {rate}% de frais",
      subRoi: "Rendement : {roi}%",
      tableTitle: "Détail des Achats",
      optIncludeHeaders: "Inclure l'en-tête",
      btnCopyTable: "Copier le Tableau",
      colLot: "Ordre",
      colPrice: "Prix",
      colShares: "Titres",
      colAmount: "Montant",
      colWeight: "Poids",
      rowInitial: "Position Actuelle",
      rowAdd: "Renfort #{n}",
      rowTotal: "Total / Moyenne",
      lblPlannedBuy: "Prix d'Achat Prévu",
      lblTargetAvg: "Prix Moyen Souhaité",
      btnApplySim: "Appliquer au Simulateur",
      kpiNeededShares: "Actions à Acheter",
      kpiNeededBudget: "Capital Supplémentaire",
      kpiFinalShares: "Actions Totales Après Achat",
      kpiFinalInvested: "Investissement Total Final",
      subCeilShares: "Titres entiers : {n} (Moy : {avg})",
      revValidNote: "Acheter {exact} titres ({ceil} entiers) à {buy} ajuste votre moyenne de {cur} à {target}.",
      revAlreadyDone: "Votre prix moyen actuel ({cur}) correspond déjà à votre objectif ({target}).",
      revSamePriceErr: "Le prix d'achat prévu doit être différent du prix moyen actuel.",
      revRangeDownErr: "En moyennant à la baisse, l'objectif doit être strictement compris entre {buy} et {cur}.",
      revRangeUpErr: "En moyennant à la hausse, l'objectif doit être strictement compris entre {cur} et {buy}.",
      revInvalidInput: "Veuillez saisir des nombres positifs valides dans tous les champs.",
      copiedMsg: "Résumé copié dans le presse-papiers !",
      copiedTableMsg: "Tableau copié en texte brut !",
      copyFailedMsg: "Échec de la copie automatique.",
      appliedMsg: "Calcul appliqué au simulateur.",
      summaryTitle: "[Résumé Prix Moyen d'Action]",
      revSummaryTitle: "[Plan Prix Moyen Cible]"
    },
    ja: {
      modeSimulate: "ナンピン・損益計算",
      modeReverse: "目標単価の逆算",
      secCurrent: "現在の保有状況",
      lblCurPrice: "現在の平均取得単価",
      lblCurQty: "保有株数",
      lblCurAmount: "現在の投資額",
      secAdditional: "追加購入（買い増し）",
      btnAddLot: "+ 購入枠を追加",
      lotLabel: "追加 {n}回目",
      lotPrice: "購入単価",
      lotQty: "株数",
      lotSubtotal: "小計",
      btnRemove: "削除",
      secTarget: "目標売値・手数料設定",
      lblTargetSell: "目標売却単価",
      lblFeeRate: "売却手数料・税金 (%)",
      feePresetLabel: "よく使う料率:",
      feeZero: "手数料なし (0%)",
      feeUs: "0.10%",
      feeKr: "0.25%",
      feeHalf: "0.50%",
      btnCopySummary: "結果をコピー",
      btnReset: "リセット",
      kpiNewAvg: "新しい平均取得単価",
      kpiTotalShares: "合計保有株数",
      kpiBreakEven: "損益分岐点（売値）",
      kpiNetProfit: "予想純損益",
      subTotalInvested: "総投資額: {val}",
      subFeeNote: "売却手数料・税 {rate}% 反映",
      subRoi: "利回り: {roi}%",
      tableTitle: "購入履歴・内訳表",
      optIncludeHeaders: "見出し行を含める",
      btnCopyTable: "表データをコピー",
      colLot: "区分",
      colPrice: "取得単価",
      colShares: "株数",
      colAmount: "購入金額",
      colWeight: "比率",
      rowInitial: "現在の保有",
      rowAdd: "追加購入 #{n}",
      rowTotal: "合計 / 平均",
      lblPlannedBuy: "追加購入予定単価",
      lblTargetAvg: "目標とする平均取得単価",
      btnApplySim: "シミュレーターへ反映",
      kpiNeededShares: "必要な追加株数",
      kpiNeededBudget: "必要な追加資金",
      kpiFinalShares: "購入後の合計株数",
      kpiFinalInvested: "購入後の総投資額",
      subCeilShares: "整数切り上げ {n}株（平均 {avg}）",
      revValidNote: "{buy} で {exact}株（整数 {ceil}株）を買い増すと、平均単価が {cur} から {target} に調整されます。",
      revAlreadyDone: "現在の平均単価（{cur}）はすでに目標単価（{target}）と同じです。",
      revSamePriceErr: "平均単価を変更するには、追加購入単価を現在単価と異なる値にしてください。",
      revRangeDownErr: "ナンピン（買い下げ）の場合、目標単価は {buy} より大きく {cur} より小さい必要があります。",
      revRangeUpErr: "買い増し（買い上げ）の場合、目標単価は {cur} より大きく {buy} より小さい必要があります。",
      revInvalidInput: "すべての項目に 0 より大きい有効な数値を入力してください。",
      copiedMsg: "計算結果をクリップボードにコピーしました！",
      copiedTableMsg: "表データをプレーンテキストでコピーしました！",
      copyFailedMsg: "自動コピーに失敗しました。",
      appliedMsg: "逆算結果をシミュレーターに反映しました。",
      summaryTitle: "[株式ナンピン・平均取得単価結果]",
      revSummaryTitle: "[目標取得単価の逆算プラン]"
    },
    pt: {
      modeSimulate: "Preço Médio e Lucro",
      modeReverse: "Simulador de Preço-Alvo",
      secCurrent: "Posição Atual",
      lblCurPrice: "Preço Médio Atual",
      lblCurQty: "Quantidade Atual",
      lblCurAmount: "Valor Atual Investido",
      secAdditional: "Novos Aportes",
      btnAddLot: "+ Adicionar Compra",
      lotLabel: "Compra #{n}",
      lotPrice: "Preço de Compra",
      lotQty: "Quantidade",
      lotSubtotal: "Subtotal",
      btnRemove: "Remover",
      secTarget: "Venda-Alvo e Taxas",
      lblTargetSell: "Preço-Alvo de Venda",
      lblFeeRate: "Taxa e Imposto na Venda (%)",
      feePresetLabel: "Taxas rápidas:",
      feeZero: "Sem taxa (0%)",
      feeUs: "0,10%",
      feeKr: "0,25%",
      feeHalf: "0,50%",
      btnCopySummary: "Copiar Resumo",
      btnReset: "Reiniciar",
      kpiNewAvg: "Novo Preço Médio",
      kpiTotalShares: "Quantidade Total",
      kpiBreakEven: "Ponto de Equilíbrio",
      kpiNetProfit: "Lucro Líquido Estimado",
      subTotalInvested: "Total Investido: {val}",
      subFeeNote: "Após {rate}% de taxa",
      subRoi: "Retorno: {roi}%",
      tableTitle: "Detalhamento dos Aportes",
      optIncludeHeaders: "Incluir cabeçalho",
      btnCopyTable: "Copiar Tabela (Texto)",
      colLot: "Lote",
      colPrice: "Preço",
      colShares: "Qtd",
      colAmount: "Valor",
      colWeight: "Peso",
      rowInitial: "Posição Atual",
      rowAdd: "Aporte #{n}",
      rowTotal: "Total / Médio",
      lblPlannedBuy: "Preço do Novo Aporte",
      lblTargetAvg: "Preço Médio Desejado",
      btnApplySim: "Aplicar ao Simulador",
      kpiNeededShares: "Ações a Comprar",
      kpiNeededBudget: "Capital Adicional",
      kpiFinalShares: "Total de Ações Final",
      kpiFinalInvested: "Investimento Total Final",
      subCeilShares: "Inteiras: {n} (Méd: {avg})",
      revValidNote: "Comprar {exact} ações ({ceil} inteiras) a {buy} ajusta seu preço médio de {cur} para {target}.",
      revAlreadyDone: "Seu preço médio atual ({cur}) já é igual ao alvo ({target}).",
      revSamePriceErr: "O preço do novo aporte deve ser diferente do preço médio atual.",
      revRangeDownErr: "Para baixar o médio, o alvo deve estar estritamente entre {buy} e {cur}.",
      revRangeUpErr: "Para subir o médio, o alvo deve estar estritamente entre {cur} e {buy}.",
      revInvalidInput: "Informe números positivos válidos em todos os campos.",
      copiedMsg: "Resumo copiado para a área de transferência!",
      copiedTableMsg: "Tabela copiada em texto simples!",
      copyFailedMsg: "Não foi possível copiar automaticamente.",
      appliedMsg: "Cálculo aplicado ao simulador.",
      summaryTitle: "[Resumo de Preço Médio]",
      revSummaryTitle: "[Plano de Preço Médio Alvo]"
    },
    de: {
      modeSimulate: "Einstandskurs & Gewinn",
      modeReverse: "Zielkurs-Rechner",
      secCurrent: "Aktueller Bestand",
      lblCurPrice: "Aktueller Durchschnittskurs",
      lblCurQty: "Aktuelle Stückzahl",
      lblCurAmount: "Aktuell investiert",
      secAdditional: "Nachkäufe",
      btnAddLot: "+ Kauf hinzufügen",
      lotLabel: "Kauf #{n}",
      lotPrice: "Kaufkurs",
      lotQty: "Stückzahl",
      lotSubtotal: "Zwischensumme",
      btnRemove: "Entfernen",
      secTarget: "Zielkurs & Gebühren",
      lblTargetSell: "Ziel-Verkaufskurs",
      lblFeeRate: "Verkaufsgebühr & Steuer (%)",
      feePresetLabel: "Schnellwahl:",
      feeZero: "Keine Gebühr (0%)",
      feeUs: "0,10%",
      feeKr: "0,25%",
      feeHalf: "0,50%",
      btnCopySummary: "Zusammenfassung kopieren",
      btnReset: "Zurücksetzen",
      kpiNewAvg: "Neuer Einstandskurs",
      kpiTotalShares: "Gesamtstückzahl",
      kpiBreakEven: "Break-Even-Kurs",
      kpiNetProfit: "Erwarteter Nettogewinn",
      subTotalInvested: "Gesamtinvestition: {val}",
      subFeeNote: "Nach {rate}% Gebühr/Steuer",
      subRoi: "Rendite: {roi}%",
      tableTitle: "Kaufübersicht",
      optIncludeHeaders: "Kopfzeile einbeziehen",
      btnCopyTable: "Tabelle kopieren (Text)",
      colLot: "Position",
      colPrice: "Kaufkurs",
      colShares: "Stück",
      colAmount: "Betrag",
      colWeight: "Anteil",
      rowInitial: "Aktueller Bestand",
      rowAdd: "Nachkauf #{n}",
      rowTotal: "Gesamt / Schnitt",
      lblPlannedBuy: "Geplanter Kaufkurs",
      lblTargetAvg: "Gewünschter Ziel-Einstandskurs",
      btnApplySim: "In Simulator übernehmen",
      kpiNeededShares: "Benötigte Stückzahl",
      kpiNeededBudget: "Zusätzliches Kapital",
      kpiFinalShares: "Stückzahl danach",
      kpiFinalInvested: "Gesamtinvestition danach",
      subCeilShares: "Ganze Stücke: {n} (Schnitt: {avg})",
      revValidNote: "Mit dem Kauf von {exact} Stück ({ceil} ganze) zu {buy} sinkt/wandert Ihr Einstand von {cur} auf {target}.",
      revAlreadyDone: "Ihr aktueller Einstandskurs ({cur}) entspricht bereits dem Ziel ({target}).",
      revSamePriceErr: "Der geplante Kaufkurs muss vom aktuellen Einstand abweichen.",
      revRangeDownErr: "Beim Verbilligen muss der Zielkurs strikt zwischen {buy} und {cur} liegen.",
      revRangeUpErr: "Beim Zukaufen zu höherem Kurs muss der Zielkurs strikt zwischen {cur} und {buy} liegen.",
      revInvalidInput: "Bitte geben Sie in allen Feldern gültige positive Zahlen ein.",
      copiedMsg: "Zusammenfassung in die Zwischenablage kopiert!",
      copiedTableMsg: "Tabellendaten als Klartext kopiert!",
      copyFailedMsg: "Automatisches Kopieren fehlgeschlagen.",
      appliedMsg: "Berechnung in den Simulator übernommen.",
      summaryTitle: "[Aktien-Einstandskurs Ergebnis]",
      revSummaryTitle: "[Ziel-Einstandskurs Plan]"
    }
  };

  let mode = DEFAULTS.mode;
  let lots = DEFAULTS.lots.map((item) => ({ ...item }));
  let lastSim = null;
  let lastRev = null;
  let statusTimers = {};

  function getLang() {
    return window.MiniToolkitI18n ? window.MiniToolkitI18n.getLang() : "en";
  }

  function dict() {
    return I18N[getLang()] || I18N.en;
  }

  function tpl(str, vars) {
    return String(str || "").replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : ""));
  }

  function numVal(id) {
    const el = document.getElementById(id);
    if (!el) return 0;
    const raw = parseFloat(el.value);
    return Number.isFinite(raw) && raw >= 0 ? raw : 0;
  }

  function fmtNum(val) {
    if (!Number.isFinite(val)) return "-";
    const abs = Math.abs(val);
    if (abs > 0 && abs < 1) {
      return val.toLocaleString(undefined, { maximumFractionDigits: 4 });
    }
    return val.toLocaleString(undefined, { maximumFractionDigits: 2 });
  }

  function fmtSigned(val) {
    if (!Number.isFinite(val)) return "-";
    const prefix = val > 0 ? "+" : "";
    return prefix + fmtNum(val);
  }

  function showStatus(barId, msg, isError) {
    const bar = document.getElementById(barId);
    if (!bar) return;
    bar.textContent = msg;
    bar.className = "status-bar show " + (isError ? "error" : "success");
    if (statusTimers[barId]) clearTimeout(statusTimers[barId]);
    statusTimers[barId] = setTimeout(() => {
      bar.className = "status-bar";
    }, 2800);
  }

  function copyPlainText(text, barId, successMsg) {
    const t = dict();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showStatus(barId, successMsg, false),
        () => showStatus(barId, t.copyFailedMsg, true)
      );
    } else {
      showStatus(barId, t.copyFailedMsg, true);
    }
  }

  function renderLots() {
    const t = dict();
    const list = document.getElementById("avg-lots-list");
    list.innerHTML = "";

    lots.forEach((lot, idx) => {
      const row = document.createElement("div");
      row.className = "lot-row";

      const badge = document.createElement("div");
      badge.className = "lot-badge";
      badge.textContent = tpl(t.lotLabel, { n: idx + 1 });

      const priceWrap = document.createElement("div");
      const priceLbl = document.createElement("label");
      priceLbl.className = "field-label";
      priceLbl.textContent = t.lotPrice;
      const priceInput = document.createElement("input");
      priceInput.type = "number";
      priceInput.className = "text-input-box";
      priceInput.min = "0";
      priceInput.step = "any";
      priceInput.value = lot.price;
      priceInput.addEventListener("input", () => {
        const v = parseFloat(priceInput.value);
        lots[idx].price = Number.isFinite(v) && v >= 0 ? v : 0;
        subVal.textContent = fmtNum(lots[idx].price * lots[idx].qty);
        calculateSim();
      });
      priceWrap.appendChild(priceLbl);
      priceWrap.appendChild(priceInput);

      const qtyWrap = document.createElement("div");
      const qtyLbl = document.createElement("label");
      qtyLbl.className = "field-label";
      qtyLbl.textContent = t.lotQty;
      const qtyInput = document.createElement("input");
      qtyInput.type = "number";
      qtyInput.className = "text-input-box";
      qtyInput.min = "0";
      qtyInput.step = "any";
      qtyInput.value = lot.qty;
      qtyInput.addEventListener("input", () => {
        const v = parseFloat(qtyInput.value);
        lots[idx].qty = Number.isFinite(v) && v >= 0 ? v : 0;
        subVal.textContent = fmtNum(lots[idx].price * lots[idx].qty);
        calculateSim();
      });
      qtyWrap.appendChild(qtyLbl);
      qtyWrap.appendChild(qtyInput);

      const subBox = document.createElement("div");
      subBox.className = "lot-subtotal-box";
      const subLbl = document.createElement("span");
      subLbl.className = "lot-subtotal-label";
      subLbl.textContent = t.lotSubtotal;
      const subVal = document.createElement("span");
      subVal.textContent = fmtNum(lot.price * lot.qty);
      subBox.appendChild(subLbl);
      subBox.appendChild(subVal);

      const rmBtn = document.createElement("button");
      rmBtn.type = "button";
      rmBtn.className = "lot-remove-btn";
      rmBtn.textContent = t.btnRemove;
      rmBtn.disabled = lots.length <= 1;
      rmBtn.addEventListener("click", () => {
        if (lots.length <= 1) return;
        lots.splice(idx, 1);
        renderLots();
        calculateSim();
      });

      row.appendChild(badge);
      row.appendChild(priceWrap);
      row.appendChild(qtyWrap);
      row.appendChild(subBox);
      row.appendChild(rmBtn);
      list.appendChild(row);
    });

    document.getElementById("avg-add-lot-btn").disabled = lots.length >= MAX_LOTS;
  }

  function updateFeePills() {
    const current = numVal("avg-fee-rate");
    document.querySelectorAll("#avg-fee-presets .cat-pill").forEach((btn) => {
      const target = parseFloat(btn.dataset.fee);
      btn.classList.toggle("active", Math.abs(current - target) < 0.001);
    });
  }

  function calculateSim() {
    const t = dict();
    const curPrice = numVal("avg-cur-price");
    const curQty = numVal("avg-cur-qty");
    const curAmount = curPrice * curQty;
    const sellPrice = numVal("avg-sell-price");
    const feeRate = Math.min(99, numVal("avg-fee-rate"));

    document.getElementById("avg-cur-total").textContent = fmtNum(curAmount);

    let totalShares = curQty;
    let totalInvested = curAmount;
    const rows = [
      { label: t.rowInitial, price: curPrice, shares: curQty, amount: curAmount }
    ];

    lots.forEach((lot, idx) => {
      const p = Number.isFinite(lot.price) && lot.price >= 0 ? lot.price : 0;
      const q = Number.isFinite(lot.qty) && lot.qty >= 0 ? lot.qty : 0;
      const amt = p * q;
      totalShares += q;
      totalInvested += amt;
      rows.push({
        label: tpl(t.rowAdd, { n: idx + 1 }),
        price: p,
        shares: q,
        amount: amt
      });
    });

    const newAvg = totalShares > 0 ? totalInvested / totalShares : 0;
    const diffPct = curPrice > 0 && totalShares > 0 ? ((newAvg - curPrice) / curPrice) * 100 : 0;
    const feeFactor = 1 - feeRate / 100;
    const breakEven = newAvg > 0 && feeFactor > 0 ? newAvg / feeFactor : 0;
    const grossSell = totalShares * sellPrice;
    const netProceeds = grossSell * feeFactor;
    const netProfit = totalShares > 0 ? netProceeds - totalInvested : 0;
    const roi = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;

    document.getElementById("avg-res-new").textContent = totalShares > 0 ? fmtNum(newAvg) : "-";
    const diffEl = document.getElementById("avg-res-diff");
    diffEl.textContent = curPrice > 0 && totalShares > 0
      ? (diffPct > 0 ? "+" : "") + diffPct.toFixed(2) + "%"
      : "-";

    document.getElementById("avg-res-shares").textContent = fmtNum(totalShares);
    document.getElementById("avg-res-invested").textContent = tpl(t.subTotalInvested, { val: fmtNum(totalInvested) });
    document.getElementById("avg-res-breakeven").textContent = totalShares > 0 ? fmtNum(breakEven) : "-";
    document.getElementById("avg-res-fee-note").textContent = tpl(t.subFeeNote, { rate: feeRate.toFixed(2).replace(/\.?0+$/, "") || "0" });

    const profitEl = document.getElementById("avg-res-profit");
    profitEl.textContent = totalShares > 0 ? fmtSigned(netProfit) : "-";
    profitEl.className = "stat-value " + (totalShares === 0 ? "" : netProfit >= 0 ? "is-positive" : "is-negative");
    document.getElementById("avg-res-roi").textContent = totalInvested > 0
      ? tpl(t.subRoi, { roi: (roi > 0 ? "+" : "") + roi.toFixed(2) })
      : "-";

    const tbody = document.getElementById("avg-table-body");
    tbody.innerHTML = "";
    const tableLines = [];

    rows.forEach((r) => {
      const weight = totalInvested > 0 ? (r.amount / totalInvested) * 100 : 0;
      const tr = document.createElement("tr");
      const cells = [r.label, fmtNum(r.price), fmtNum(r.shares), fmtNum(r.amount), weight.toFixed(1) + "%"];
      tableLines.push(cells);
      cells.forEach((text) => {
        const td = document.createElement("td");
        td.textContent = text;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });

    const totalTr = document.createElement("tr");
    totalTr.className = "is-total-row";
    const totalCells = [t.rowTotal, totalShares > 0 ? fmtNum(newAvg) : "-", fmtNum(totalShares), fmtNum(totalInvested), "100.0%"];
    tableLines.push(totalCells);
    totalCells.forEach((text) => {
      const td = document.createElement("td");
      td.textContent = text;
      totalTr.appendChild(td);
    });
    tbody.appendChild(totalTr);

    lastSim = { newAvg, diffPct, totalShares, totalInvested, breakEven, netProfit, roi, tableLines };
  }

  function calculateReverse() {
    const t = dict();
    const curPrice = numVal("rev-cur-price");
    const curQty = numVal("rev-cur-qty");
    const buyPrice = numVal("rev-buy-price");
    const targetAvg = numVal("rev-target-avg");

    const noteEl = document.getElementById("rev-note");
    const sharesEl = document.getElementById("rev-res-shares");
    const ceilEl = document.getElementById("rev-res-shares-ceil");
    const costEl = document.getElementById("rev-res-cost");
    const totSharesEl = document.getElementById("rev-res-total-shares");
    const totInvEl = document.getElementById("rev-res-total-invested");

    function setInvalid(msg, isWarn) {
      sharesEl.textContent = "-";
      ceilEl.textContent = "-";
      costEl.textContent = "-";
      totSharesEl.textContent = "-";
      totInvEl.textContent = "-";
      noteEl.textContent = msg;
      noteEl.className = "reverse-note" + (isWarn ? " is-warning" : "");
      lastRev = null;
    }

    if (curPrice <= 0 || curQty <= 0 || buyPrice <= 0 || targetAvg <= 0) {
      setInvalid(t.revInvalidInput, true);
      return;
    }

    if (Math.abs(targetAvg - curPrice) < 1e-9) {
      setInvalid(tpl(t.revAlreadyDone, { cur: fmtNum(curPrice), target: fmtNum(targetAvg) }), false);
      return;
    }

    if (Math.abs(buyPrice - curPrice) < 1e-9) {
      setInvalid(t.revSamePriceErr, true);
      return;
    }

    if (buyPrice < curPrice && !(targetAvg > buyPrice && targetAvg < curPrice)) {
      setInvalid(tpl(t.revRangeDownErr, { buy: fmtNum(buyPrice), cur: fmtNum(curPrice) }), true);
      return;
    }

    if (buyPrice > curPrice && !(targetAvg > curPrice && targetAvg < buyPrice)) {
      setInvalid(tpl(t.revRangeUpErr, { buy: fmtNum(buyPrice), cur: fmtNum(curPrice) }), true);
      return;
    }

    const neededExact = curQty * ((targetAvg - curPrice) / (buyPrice - targetAvg));
    const neededCeil = Math.ceil(neededExact);
    const neededCost = neededExact * buyPrice;
    const totalShares = curQty + neededExact;
    const totalInvested = curPrice * curQty + neededCost;
    const ceilAvg = (curPrice * curQty + neededCeil * buyPrice) / (curQty + neededCeil);

    sharesEl.textContent = fmtNum(neededExact);
    ceilEl.textContent = tpl(t.subCeilShares, { n: fmtNum(neededCeil), avg: fmtNum(ceilAvg) });
    costEl.textContent = fmtNum(neededCost);
    totSharesEl.textContent = fmtNum(totalShares);
    totInvEl.textContent = fmtNum(totalInvested);

    noteEl.textContent = tpl(t.revValidNote, {
      buy: fmtNum(buyPrice),
      exact: fmtNum(neededExact),
      ceil: fmtNum(neededCeil),
      cur: fmtNum(curPrice),
      target: fmtNum(targetAvg)
    });
    noteEl.className = "reverse-note";

    lastRev = { curPrice, curQty, buyPrice, targetAvg, neededExact, neededCeil, neededCost, totalShares, totalInvested };
  }

  function updateModeUI() {
    document.querySelectorAll("#avg-modes .mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    document.getElementById("avg-panel-simulate").hidden = mode !== "simulate";
    document.getElementById("avg-panel-reverse").hidden = mode !== "reverse";
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });
    updateModeUI();
    renderLots();
    calculateSim();
    calculateReverse();
  }

  document.querySelectorAll("#avg-modes .mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode === "reverse" ? "reverse" : "simulate";
      updateModeUI();
    });
  });

  document.getElementById("avg-add-lot-btn").addEventListener("click", () => {
    if (lots.length >= MAX_LOTS) return;
    const prev = lots[lots.length - 1] || { price: 35000, qty: 100 };
    lots.push({ price: prev.price, qty: prev.qty });
    renderLots();
    calculateSim();
  });

  document.querySelectorAll("#avg-fee-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("avg-fee-rate").value = btn.dataset.fee;
      updateFeePills();
      calculateSim();
    });
  });

  ["avg-cur-price", "avg-cur-qty", "avg-sell-price", "avg-fee-rate"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      if (id === "avg-fee-rate") updateFeePills();
      calculateSim();
    });
  });

  ["rev-cur-price", "rev-cur-qty", "rev-buy-price", "rev-target-avg"].forEach((id) => {
    document.getElementById(id).addEventListener("input", calculateReverse);
  });

  document.getElementById("avg-copy-btn").addEventListener("click", () => {
    if (!lastSim) return;
    const t = dict();
    const lines = [
      t.summaryTitle,
      `${t.kpiNewAvg}: ${fmtNum(lastSim.newAvg)} (${(lastSim.diffPct > 0 ? "+" : "") + lastSim.diffPct.toFixed(2)}%)`,
      `${t.kpiTotalShares}: ${fmtNum(lastSim.totalShares)}`,
      tpl(t.subTotalInvested, { val: fmtNum(lastSim.totalInvested) }),
      `${t.kpiBreakEven}: ${fmtNum(lastSim.breakEven)}`,
      `${t.kpiNetProfit}: ${fmtSigned(lastSim.netProfit)} (${(lastSim.roi > 0 ? "+" : "") + lastSim.roi.toFixed(2)}%)`
    ];
    copyPlainText(lines.join("\n"), "avg-status", t.copiedMsg);
  });

  document.getElementById("avg-copy-table-btn").addEventListener("click", () => {
    if (!lastSim) return;
    const t = dict();
    const includeHeader = document.getElementById("avg-include-header").checked;
    const lines = [];
    if (includeHeader) {
      lines.push([t.colLot, t.colPrice, t.colShares, t.colAmount, t.colWeight].join("\t"));
    }
    lastSim.tableLines.forEach((cells) => lines.push(cells.join("\t")));
    copyPlainText(lines.join("\n"), "avg-status", t.copiedTableMsg);
  });

  document.getElementById("avg-reset-btn").addEventListener("click", () => {
    document.getElementById("avg-cur-price").value = DEFAULTS.curPrice;
    document.getElementById("avg-cur-qty").value = DEFAULTS.curQty;
    document.getElementById("avg-sell-price").value = DEFAULTS.sellPrice;
    document.getElementById("avg-fee-rate").value = DEFAULTS.feeRate;
    lots = DEFAULTS.lots.map((item) => ({ ...item }));
    updateFeePills();
    renderLots();
    calculateSim();
  });

  document.getElementById("rev-copy-btn").addEventListener("click", () => {
    if (!lastRev) return;
    const t = dict();
    const lines = [
      t.revSummaryTitle,
      `${t.lblCurPrice}: ${fmtNum(lastRev.curPrice)} (${fmtNum(lastRev.curQty)})`,
      `${t.lblPlannedBuy}: ${fmtNum(lastRev.buyPrice)}`,
      `${t.lblTargetAvg}: ${fmtNum(lastRev.targetAvg)}`,
      `${t.kpiNeededShares}: ${fmtNum(lastRev.neededExact)} (${fmtNum(lastRev.neededCeil)})`,
      `${t.kpiNeededBudget}: ${fmtNum(lastRev.neededCost)}`,
      `${t.kpiFinalShares}: ${fmtNum(lastRev.totalShares)}`,
      `${t.kpiFinalInvested}: ${fmtNum(lastRev.totalInvested)}`
    ];
    copyPlainText(lines.join("\n"), "rev-status", t.copiedMsg);
  });

  document.getElementById("rev-apply-btn").addEventListener("click", () => {
    if (!lastRev) return;
    const t = dict();
    document.getElementById("avg-cur-price").value = lastRev.curPrice;
    document.getElementById("avg-cur-qty").value = lastRev.curQty;
    lots = [{ price: lastRev.buyPrice, qty: lastRev.neededCeil }];
    mode = "simulate";
    updateModeUI();
    renderLots();
    calculateSim();
    showStatus("avg-status", t.appliedMsg, false);
  });

  document.getElementById("rev-reset-btn").addEventListener("click", () => {
    document.getElementById("rev-cur-price").value = DEFAULTS.revCurPrice;
    document.getElementById("rev-cur-qty").value = DEFAULTS.revCurQty;
    document.getElementById("rev-buy-price").value = DEFAULTS.revBuyPrice;
    document.getElementById("rev-target-avg").value = DEFAULTS.revTargetAvg;
    calculateReverse();
  });

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  updateFeePills();
  applyLanguage();
})();
