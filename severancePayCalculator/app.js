(function () {
  "use strict";

  const DEFAULTS = {
    mode: "statutory",
    payMode: "monthly",
    startDate: "2023-01-01",
    endDate: "2026-01-01",
    basePayMonthly: 3500000,
    annualBonus: 4000000,
    annualLeave: 0,
    ordinaryDaily: 0,
    taxRate: 3.5,
    cusMonthlyPay: 4000000,
    cusYears: 5,
    cusUnit: "months",
    cusRate: 1,
    cusExtraMonths: 2,
    cusTaxRate: 5
  };

  const MILESTONE_YEARS = [1, 2, 3, 5, 7, 10, 15, 20];

  const I18N = {
    en: {
      modeStatutory: "30-Day Average Wage (Statutory)",
      modeCustom: "Tenure Multiplier (Global / Package)",
      secPeriod: "Service Period",
      lblStartDate: "Start Date (Hire Date)",
      lblEndDate: "Separation Date (Day After Last Workday)",
      lblQuickTenure: "Quick Tenure:",
      yr1: "1 Year",
      yr2: "2 Years",
      yr3: "3 Years",
      yr5: "5 Years",
      yr10: "10 Years",
      secWage: "Final 3-Month Pay, Bonus & Leave",
      lblPayInputMode: "Salary Input:",
      payModeMonthly: "Monthly Salary (×3)",
      payModeThreeMonth: "Exact 3-Month Total",
      lblMonthlyPay: "Monthly Pre-Tax Salary",
      lblThreeMonthPay: "Last 3 Months Pre-Tax Pay Total",
      lblAnnualBonus: "Annual Bonus Total (3/12 Included)",
      lblAnnualLeave: "Annual Unused Leave Payout (3/12 Included)",
      lblOrdinaryDaily: "Daily Ordinary Wage (Optional Floor)",
      secTax: "Estimated Tax & Withholding",
      lblTaxRate: "Estimated Severance Tax Rate (%)",
      lblTaxPresets: "Quick Tax Rate",
      taxZero: "0% (Pre-Tax / Rollover)",
      btnCopySummary: "Copy Summary",
      btnReset: "Reset",
      kpiGross: "Gross Severance Pay",
      kpiNet: "Estimated Net Payout",
      kpiDailyAvg: "Applied Daily Wage",
      kpiThreeMonthBase: "3-Month Wage Base",
      subTenureDays: "{days} days ({yrs} yrs)",
      subTaxDed: "Est. Tax: {tax} ({rate}%)",
      subWindowDays: "3-mo window: {days} days",
      subOrdinaryApplied: "Ordinary wage floor applied",
      subThirtyDayPay: "30-day avg: {val}",
      breakdownTitle: "Average Wage & Severance Breakdown",
      kvBase3M: "3-Month Regular Salary Total",
      kvBonus3M: "Bonus Portion (Annual × 3/12)",
      kvLeave3M: "Unused Leave Portion (Annual × 3/12)",
      kvRawDaily: "Calculated Daily Average Wage",
      kvServiceDays: "Total Service Days",
      kvEstTax: "Estimated Tax Deduction",
      bannerEligible: "Total service: {days} days ({yrs} yrs) · Final 3-month window: {wStart} ~ {wEnd} ({wDays} days) · Meets 1-year statutory threshold",
      bannerUnderYear: "Total service: {days} days · Continuous service under 1 year (365 days) may not qualify for statutory severance; figures below show a pro-rata reference.",
      bannerInvalidDate: "Separation date must be later than the start date.",
      tableTitle: "Severance Projection by Tenure",
      optIncludeHeaders: "Include header row",
      btnCopyTable: "Copy Table (Text)",
      colTenure: "Tenure",
      colDays: "Service Days",
      colGross: "Gross Severance",
      colTax: "Estimated Tax",
      colNet: "Estimated Net",
      rowCurrent: "Current Input ({yrs} yrs)",
      rowYearN: "{n} Year(s)",
      secCustomRule: "Severance Package Formula",
      lblFormulaPreset: "Quick Rule:",
      preset1m: "1 Month / Year",
      preset2w: "2 Weeks / Year",
      presetPkg: "1 Month / Yr + 2 Extra Months",
      lblServiceYears: "Years of Service",
      lblPayoutUnit: "Payout Unit per Year",
      unitMonths: "Months of Pay per Year",
      unitWeeks: "Weeks of Pay per Year",
      lblRatePerYear: "Multiplier per Year",
      lblExtraMonths: "Additional Base Months",
      kpiPkgGross: "Gross Package Total",
      kpiEquivMonths: "Total Equivalent Months",
      kpiEstTax: "Estimated Tax Deduction",
      subTenurePart: "Tenure payout: {val}",
      subNetRate: "After {rate}% tax",
      subExtraPart: "Extra package: +{m} mo",
      subMonthsUnit: "{m} mo",
      copiedMsg: "Severance summary copied to clipboard!",
      copiedTableMsg: "Projection table copied as plain text!",
      copyFailedMsg: "Could not copy automatically. Please try again.",
      summaryTitle: "[Severance Pay Calculation Summary]",
      cusSummaryTitle: "[Severance Package Summary]"
    },
    ko: {
      modeStatutory: "평균임금 기준 법정 퇴직금",
      modeCustom: "근속연수 배수 · 희망퇴직 계산",
      secPeriod: "재직 기간 설정",
      lblStartDate: "입사일",
      lblEndDate: "퇴직일 (마지막 근무일 다음날)",
      lblQuickTenure: "근속기간 빠른 선택:",
      yr1: "1년",
      yr2: "2년",
      yr3: "3년",
      yr5: "5년",
      yr10: "10년",
      secWage: "최근 3개월 급여 · 상여금 · 연차수당",
      lblPayInputMode: "급여 입력 방식:",
      payModeMonthly: "세전 월급으로 간편 입력 (×3)",
      payModeThreeMonth: "최근 3개월 급여 합계 직접 입력",
      lblMonthlyPay: "세전 월 급여 (기본급·고정수당)",
      lblThreeMonthPay: "퇴직 전 3개월 세전 급여 합계",
      lblAnnualBonus: "연간 상여금 총액 (3/12 반영)",
      lblAnnualLeave: "연차수당 총액 (전년도 미사용분 3/12 반영)",
      lblOrdinaryDaily: "1일 통상임금 (선택 · 평균임금보다 높을 때 적용)",
      secTax: "예상 퇴직소득세 · 공제 설정",
      lblTaxRate: "예상 세금·공제율 (%)",
      lblTaxPresets: "자주 쓰는 세율 선택",
      taxZero: "0% (세전 · IRP 과세이연)",
      btnCopySummary: "계산 결과 복사",
      btnReset: "초기화",
      kpiGross: "세전 예상 퇴직금",
      kpiNet: "세후 예상 실수령액",
      kpiDailyAvg: "적용 1일 평균임금",
      kpiThreeMonthBase: "3개월 산정 임금 총액",
      subTenureDays: "재직 {days}일 ({yrs}년)",
      subTaxDed: "예상 세금: {tax} ({rate}%)",
      subWindowDays: "최근 3개월 일수: {days}일",
      subOrdinaryApplied: "1일 통상임금 보정 적용됨",
      subThirtyDayPay: "30일분 평균임금: {val}",
      breakdownTitle: "평균임금 및 퇴직금 산정 상세 내역",
      kvBase3M: "최근 3개월 급여 합계",
      kvBonus3M: "상여금 가산액 (연간 총액 × 3/12)",
      kvLeave3M: "연차수당 가산액 (연간 총액 × 3/12)",
      kvRawDaily: "산출 1일 평균임금",
      kvServiceDays: "총 재직일수",
      kvEstTax: "예상 퇴직소득세·공제액",
      bannerEligible: "총 재직일수 {days}일 (약 {yrs}년) · 최근 3개월 산정 기간: {wStart} ~ {wEnd} ({wDays}일) · 법정 퇴직금 지급 기준(1년 이상) 충족",
      bannerUnderYear: "총 재직일수 {days}일 · 계속근로기간 1년(365일) 미만은 법정 퇴직금 대상에서 제외될 수 있으며, 아래 금액은 일할 비례 참고치입니다.",
      bannerInvalidDate: "퇴직일은 입사일보다 뒤의 날짜여야 합니다.",
      tableTitle: "근속연수별 예상 퇴직금 비교표",
      optIncludeHeaders: "제목 행 포함 복사",
      btnCopyTable: "표 데이터 복사",
      colTenure: "근속 기간",
      colDays: "재직일수",
      colGross: "세전 퇴직금",
      colTax: "예상 세금",
      colNet: "세후 예상액",
      rowCurrent: "현재 입력 기준 ({yrs}년)",
      rowYearN: "{n}년 근속",
      secCustomRule: "근속연수 배수 · 희망퇴직 위로금 설정",
      lblFormulaPreset: "빠른 산정 방식:",
      preset1m: "1년당 1개월분 (기본)",
      preset2w: "1년당 2주분 (해외 표준)",
      presetPkg: "1년당 1개월 + 위로금 2개월",
      lblServiceYears: "총 근속연수 (년)",
      lblPayoutUnit: "연간 지급 단위",
      unitMonths: "근속 1년당 개월 수",
      unitWeeks: "근속 1년당 주(Week) 수",
      lblRatePerYear: "1년당 지급 배수",
      lblExtraMonths: "추가 고정 위로금 (개월)",
      kpiPkgGross: "세전 총 퇴직·위로금",
      kpiEquivMonths: "총 지급 환산 개월수",
      kpiEstTax: "예상 세금·공제액",
      subTenurePart: "근속 비례분: {val}",
      subNetRate: "세율 {rate}% 공제 후",
      subExtraPart: "추가 위로금: +{m}개월",
      subMonthsUnit: "{m}개월분",
      copiedMsg: "퇴직금 계산 요약이 클립보드에 복사되었습니다!",
      copiedTableMsg: "근속연수별 퇴직금 비교표가 순수 텍스트로 복사되었습니다!",
      copyFailedMsg: "자동 복사에 실패했습니다. 다시 시도해 주세요.",
      summaryTitle: "[퇴직금 · 평균임금 계산 결과]",
      cusSummaryTitle: "[근속연수 배수 · 퇴직 위로금 계산 결과]"
    },
    zh: {
      modeStatutory: "30日平均工资法定退职金",
      modeCustom: "工龄倍数与离职补偿方案",
      secPeriod: "在职期间设置",
      lblStartDate: "入职日期",
      lblEndDate: "离职日期（最后工作日次日）",
      lblQuickTenure: "快捷工龄:",
      yr1: "1年",
      yr2: "2年",
      yr3: "3年",
      yr5: "5年",
      yr10: "10年",
      secWage: "离职前3个月薪资、奖金与年假津贴",
      lblPayInputMode: "薪资输入方式:",
      payModeMonthly: "按税前月薪输入 (×3)",
      payModeThreeMonth: "直接输入近3个月总额",
      lblMonthlyPay: "税前月薪（基本工资与固定津贴）",
      lblThreeMonthPay: "离职前3个月税前薪资总额",
      lblAnnualBonus: "年度奖金总额（按 3/12 计入）",
      lblAnnualLeave: "未休年假津贴总额（按 3/12 计入）",
      lblOrdinaryDaily: "日通常工资（选填 · 高于平均日薪时适用）",
      secTax: "预估税率与扣款",
      lblTaxRate: "预估退职税率 (%)",
      lblTaxPresets: "常用税率",
      taxZero: "0%（税前 / 养老账户递延）",
      btnCopySummary: "复制计算摘要",
      btnReset: "重置",
      kpiGross: "税前预估退职金",
      kpiNet: "税后预估实发额",
      kpiDailyAvg: "适用日平均工资",
      kpiThreeMonthBase: "近3个月计薪总额",
      subTenureDays: "在职 {days} 天（{yrs} 年）",
      subTaxDed: "预估税额: {tax} ({rate}%)",
      subWindowDays: "近3个月天数: {days} 天",
      subOrdinaryApplied: "已按日通常工资保底计算",
      subThirtyDayPay: "30日平均薪资: {val}",
      breakdownTitle: "平均工资与退职金计算明细",
      kvBase3M: "近3个月常规薪资合计",
      kvBonus3M: "奖金计入额（年奖金 × 3/12）",
      kvLeave3M: "年假津贴计入额（总额 × 3/12）",
      kvRawDaily: "计算日平均工资",
      kvServiceDays: "累计在职天数",
      kvEstTax: "预估税费扣除",
      bannerEligible: "累计在职 {days} 天（约 {yrs} 年）· 近3个月核算期: {wStart} ~ {wEnd}（{wDays} 天）· 已满1年法定标准",
      bannerUnderYear: "累计在职 {days} 天 · 连续工作未满1年（365天）可能不符合法定退职金条件，以下为按比例折算参考值。",
      bannerInvalidDate: "离职日期必须晚于入职日期。",
      tableTitle: "不同工龄预估退职金对比表",
      optIncludeHeaders: "复制时包含表头",
      btnCopyTable: "复制表格数据",
      colTenure: "工龄",
      colDays: "在职天数",
      colGross: "税前退职金",
      colTax: "预估税额",
      colNet: "税后预估",
      rowCurrent: "当前输入（{yrs} 年）",
      rowYearN: "满 {n} 年",
      secCustomRule: "工龄倍数补偿金公式（如 N+2）",
      lblFormulaPreset: "快捷规则:",
      preset1m: "每年 1 个月 (N)",
      preset2w: "每年 2 周薪资",
      presetPkg: "每年 1 个月 + 额外 2 个月 (N+2)",
      lblServiceYears: "工作年限（年）",
      lblPayoutUnit: "每年补偿单位",
      unitMonths: "每年补偿月数",
      unitWeeks: "每年补偿周数",
      lblRatePerYear: "每年倍数",
      lblExtraMonths: "额外固定补偿月数",
      kpiPkgGross: "税前补偿金总额",
      kpiEquivMonths: "折合总月薪数",
      kpiEstTax: "预估税费扣除",
      subTenurePart: "工龄部分: {val}",
      subNetRate: "扣除 {rate}% 税费后",
      subExtraPart: "额外补偿: +{m} 个月",
      subMonthsUnit: "{m} 个月",
      copiedMsg: "退职金计算摘要已复制到剪贴板！",
      copiedTableMsg: "对比表纯文本数据已复制！",
      copyFailedMsg: "自动复制失败，请重试。",
      summaryTitle: "[退职金与平均工资计算摘要]",
      cusSummaryTitle: "[离职补偿方案计算摘要]"
    },
    hi: {
      modeStatutory: "30-दिन औसत वेतन (वैधानिक)",
      modeCustom: "सेवा वर्ष गुणक (पैकेज / ग्रेच्युटी)",
      secPeriod: "सेवा अवधि",
      lblStartDate: "नियुक्ति तिथि (Start Date)",
      lblEndDate: "कार्यमुक्ति तिथि (अंतिम कार्यदिवस के अगले दिन)",
      lblQuickTenure: "त्वरित अवधि:",
      yr1: "1 वर्ष",
      yr2: "2 वर्ष",
      yr3: "3 वर्ष",
      yr5: "5 वर्ष",
      yr10: "10 वर्ष",
      secWage: "अंतिम 3 माह वेतन, बोनस और छुट्टी भत्ता",
      lblPayInputMode: "वेतन इनपुट:",
      payModeMonthly: "मासिक वेतन (×3)",
      payModeThreeMonth: "3 माह का कुल वेतन",
      lblMonthlyPay: "मासिक सकल वेतन",
      lblThreeMonthPay: "अंतिम 3 माह का कुल सकल वेतन",
      lblAnnualBonus: "वार्षिक बोनस कुल (3/12 शामिल)",
      lblAnnualLeave: "अप्रयुक्त छुट्टी भत्ता (3/12 शामिल)",
      lblOrdinaryDaily: "दैनिक सामान्य वेतन (वैकल्पिक न्यूनतम)",
      secTax: "अनुमानित कर कटौती",
      lblTaxRate: "अनुमानित सेवरेंस कर दर (%)",
      lblTaxPresets: "त्वरित कर दर",
      taxZero: "0% (कर-पूर्व / रोलओवर)",
      btnCopySummary: "सारांश कॉपी करें",
      btnReset: "रीसेट",
      kpiGross: "कुल सेवरेंस पे (कर-पूर्व)",
      kpiNet: "अनुमानित शुद्ध भुगतान",
      kpiDailyAvg: "लागू दैनिक औसत वेतन",
      kpiThreeMonthBase: "3-माह वेतन आधार",
      subTenureDays: "{days} दिन ({yrs} वर्ष)",
      subTaxDed: "अनुमानित कर: {tax} ({rate}%)",
      subWindowDays: "3-माह अवधि: {days} दिन",
      subOrdinaryApplied: "सामान्य दैनिक वेतन लागू",
      subThirtyDayPay: "30-दिन औसत: {val}",
      breakdownTitle: "औसत वेतन और सेवरेंस विवरण",
      kvBase3M: "3 माह का नियमित वेतन योग",
      kvBonus3M: "बोनस हिस्सा (वार्षिक × 3/12)",
      kvLeave3M: "छुट्टी भत्ता हिस्सा (वार्षिक × 3/12)",
      kvRawDaily: "गणना किया गया दैनिक औसत वेतन",
      kvServiceDays: "कुल सेवा दिवस",
      kvEstTax: "अनुमानित कर कटौती",
      bannerEligible: "कुल सेवा: {days} दिन ({yrs} वर्ष) · अंतिम 3-माह अवधि: {wStart} ~ {wEnd} ({wDays} दिन) · 1-वर्ष मानदंड पूर्ण",
      bannerUnderYear: "कुल सेवा: {days} दिन · 1 वर्ष (365 दिन) से कम सेवा पर वैधानिक पात्रता लागू न होने की स्थिति में यह आनुपातिक संदर्भ मान है।",
      bannerInvalidDate: "कार्यमुक्ति तिथि नियुक्ति तिथि के बाद की होनी चाहिए।",
      tableTitle: "सेवा वर्षों के अनुसार सेवरेंस तालिका",
      optIncludeHeaders: "हेडर पंक्ति शामिल करें",
      btnCopyTable: "तालिका कॉपी करें",
      colTenure: "सेवा अवधि",
      colDays: "सेवा दिवस",
      colGross: "सकल राशि",
      colTax: "अनुमानित कर",
      colNet: "शुद्ध राशि",
      rowCurrent: "वर्तमान इनपुट ({yrs} वर्ष)",
      rowYearN: "{n} वर्ष",
      secCustomRule: "सेवरेंस पैकेज फॉर्मूला",
      lblFormulaPreset: "त्वरित नियम:",
      preset1m: "1 माह / वर्ष",
      preset2w: "2 सप्ताह / वर्ष",
      presetPkg: "1 माह / वर्ष + 2 अतिरिक्त माह",
      lblServiceYears: "कुल सेवा वर्ष",
      lblPayoutUnit: "प्रति वर्ष भुगतान इकाई",
      unitMonths: "प्रति वर्ष महीनों का वेतन",
      unitWeeks: "प्रति वर्ष सप्ताहों का वेतन",
      lblRatePerYear: "प्रति वर्ष गुणक",
      lblExtraMonths: "अतिरिक्त आधार महीने",
      kpiPkgGross: "कुल पैकेज राशि",
      kpiEquivMonths: "कुल समतुल्य महीने",
      kpiEstTax: "अनुमानित कर कटौती",
      subTenurePart: "सेवा हिस्सा: {val}",
      subNetRate: "{rate}% कर के बाद",
      subExtraPart: "अतिरिक्त पैकेज: +{m} माह",
      subMonthsUnit: "{m} माह",
      copiedMsg: "सेवरेंस सारांश क्लिपबोर्ड पर कॉपी हो गया!",
      copiedTableMsg: "तालिका डेटा सादे टेक्स्ट में कॉपी हो गया!",
      copyFailedMsg: "स्वतः कॉपी विफल। कृपया पुनः प्रयास करें।",
      summaryTitle: "[सेवरेंस पे गणना सारांश]",
      cusSummaryTitle: "[सेवरेंस पैकेज सारांश]"
    },
    es: {
      modeStatutory: "Salario Promedio 30 Días (Legal)",
      modeCustom: "Multiplicador por Antigüedad",
      secPeriod: "Periodo de Servicio",
      lblStartDate: "Fecha de Ingreso",
      lblEndDate: "Fecha de Salida (Día posterior al último día)",
      lblQuickTenure: "Antigüedad rápida:",
      yr1: "1 Año",
      yr2: "2 Años",
      yr3: "3 Años",
      yr5: "5 Años",
      yr10: "10 Años",
      secWage: "Sueldo Últimos 3 Meses, Bonos y Vacaciones",
      lblPayInputMode: "Modo de sueldo:",
      payModeMonthly: "Sueldo Mensual (×3)",
      payModeThreeMonth: "Total Exacto 3 Meses",
      lblMonthlyPay: "Sueldo Mensual Bruto",
      lblThreeMonthPay: "Total Bruto Últimos 3 Meses",
      lblAnnualBonus: "Bono Anual Total (Incluye 3/12)",
      lblAnnualLeave: "Vacaciones No Gozadas Anuales (3/12)",
      lblOrdinaryDaily: "Salario Diario Ordinario (Mínimo Opcional)",
      secTax: "Impuesto Estimado",
      lblTaxRate: "Tasa Impositiva Estimada (%)",
      lblTaxPresets: "Tasas rápidas",
      taxZero: "0% (Bruto / Diferido)",
      btnCopySummary: "Copiar Resumen",
      btnReset: "Reiniciar",
      kpiGross: "Indemnización Bruta",
      kpiNet: "Pago Neto Estimado",
      kpiDailyAvg: "Salario Diario Aplicado",
      kpiThreeMonthBase: "Base Salarial 3 Meses",
      subTenureDays: "{days} días ({yrs} años)",
      subTaxDed: "Impuesto: {tax} ({rate}%)",
      subWindowDays: "Ventana 3m: {days} días",
      subOrdinaryApplied: "Salario diario ordinario aplicado",
      subThirtyDayPay: "Promedio 30 días: {val}",
      breakdownTitle: "Desglose de Salario Promedio y Liquidación",
      kvBase3M: "Sueldo Regular de 3 Meses",
      kvBonus3M: "Proporción Bono (Anual × 3/12)",
      kvLeave3M: "Proporción Vacaciones (Anual × 3/12)",
      kvRawDaily: "Salario Diario Promedio Calculado",
      kvServiceDays: "Días Totales de Servicio",
      kvEstTax: "Retención de Impuestos Estimada",
      bannerEligible: "Servicio total: {days} días ({yrs} años) · Últimos 3 meses: {wStart} ~ {wEnd} ({wDays} días) · Cumple mínimo de 1 año",
      bannerUnderYear: "Servicio total: {days} días · Con menos de 1 año (365 días), se muestra el monto proporcional de referencia.",
      bannerInvalidDate: "La fecha de salida debe ser posterior a la fecha de ingreso.",
      tableTitle: "Proyección de Indemnización por Antigüedad",
      optIncludeHeaders: "Incluir encabezados",
      btnCopyTable: "Copiar Tabla (Texto)",
      colTenure: "Antigüedad",
      colDays: "Días",
      colGross: "Monto Bruto",
      colTax: "Impuesto Est.",
      colNet: "Neto Estimado",
      rowCurrent: "Entrada Actual ({yrs} años)",
      rowYearN: "{n} Año(s)",
      secCustomRule: "Fórmula por Paquete de Retiro",
      lblFormulaPreset: "Regla rápida:",
      preset1m: "1 Mes / Año",
      preset2w: "2 Semanas / Año",
      presetPkg: "1 Mes / Año + 2 Meses Extra",
      lblServiceYears: "Años de Antigüedad",
      lblPayoutUnit: "Unidad por Año",
      unitMonths: "Meses de Sueldo por Año",
      unitWeeks: "Semanas de Sueldo por Año",
      lblRatePerYear: "Multiplicador por Año",
      lblExtraMonths: "Meses Base Adicionales",
      kpiPkgGross: "Total Bruto del Paquete",
      kpiEquivMonths: "Meses Equivalentes Totales",
      kpiEstTax: "Impuesto Estimado",
      subTenurePart: "Por antigüedad: {val}",
      subNetRate: "Tras {rate}% de impuesto",
      subExtraPart: "Extra fijo: +{m} meses",
      subMonthsUnit: "{m} meses",
      copiedMsg: "¡Resumen de liquidación copiado al portapapeles!",
      copiedTableMsg: "¡Tabla copiada como texto plano!",
      copyFailedMsg: "No se pudo copiar automáticamente.",
      summaryTitle: "[Resumen de Liquidación e Indemnización]",
      cusSummaryTitle: "[Resumen de Paquete de Indemnización]"
    },
    fr: {
      modeStatutory: "Salaire Moyen 30 Jours (Légal)",
      modeCustom: "Multiplicateur d'Ancienneté",
      secPeriod: "Période d'Emploi",
      lblStartDate: "Date d'Embauche",
      lblEndDate: "Date de Départ (Lendemain du dernier jour)",
      lblQuickTenure: "Ancienneté rapide :",
      yr1: "1 An",
      yr2: "2 Ans",
      yr3: "3 Ans",
      yr5: "5 Ans",
      yr10: "10 Ans",
      secWage: "Salaire des 3 Derniers Mois, Primes & Congés",
      lblPayInputMode: "Saisie du salaire :",
      payModeMonthly: "Salaire Mensuel (×3)",
      payModeThreeMonth: "Total Exact sur 3 Mois",
      lblMonthlyPay: "Salaire Mensuel Brut",
      lblThreeMonthPay: "Total Brut des 3 Derniers Mois",
      lblAnnualBonus: "Prime Annuelle Totale (3/12 inclus)",
      lblAnnualLeave: "Indemnité Congés Non Pris (3/12 inclus)",
      lblOrdinaryDaily: "Salaire Journalier Ordinaire (Plancher optionnel)",
      secTax: "Impôt & Retenue Estimés",
      lblTaxRate: "Taux d'Imposition Estimé (%)",
      lblTaxPresets: "Taux rapides",
      taxZero: "0% (Brut / Épargne retraite)",
      btnCopySummary: "Copier le Résumé",
      btnReset: "Réinitialiser",
      kpiGross: "Indemnité Brute",
      kpiNet: "Montant Net Estimé",
      kpiDailyAvg: "Salaire Journalier Retenu",
      kpiThreeMonthBase: "Base Salariale 3 Mois",
      subTenureDays: "{days} jours ({yrs} ans)",
      subTaxDed: "Impôt est. : {tax} ({rate}%)",
      subWindowDays: "Période 3 mois : {days} j",
      subOrdinaryApplied: "Plancher journalier ordinaire appliqué",
      subThirtyDayPay: "Moyenne 30 j : {val}",
      breakdownTitle: "Détail du Salaire Moyen & de l'Indemnité",
      kvBase3M: "Salaires Réguliers sur 3 Mois",
      kvBonus3M: "Quote-part Prime (Annuel × 3/12)",
      kvLeave3M: "Quote-part Congés (Annuel × 3/12)",
      kvRawDaily: "Salaire Journalier Moyen Calculé",
      kvServiceDays: "Jours Totaux d'Ancienneté",
      kvEstTax: "Impôt Estimé",
      bannerEligible: "Ancienneté : {days} jours ({yrs} ans) · Période de 3 mois : {wStart} ~ {wEnd} ({wDays} j) · Seuil d'un an atteint",
      bannerUnderYear: "Ancienneté : {days} jours · Moins d'un an (365 j) de service continu ; montant calculé au prorata à titre indicatif.",
      bannerInvalidDate: "La date de départ doit être postérieure à la date d'embauche.",
      tableTitle: "Projection de l'Indemnité par Ancienneté",
      optIncludeHeaders: "Inclure l'en-tête",
      btnCopyTable: "Copier le Tableau",
      colTenure: "Ancienneté",
      colDays: "Jours",
      colGross: "Indemnité Brute",
      colTax: "Impôt Estimé",
      colNet: "Net Estimé",
      rowCurrent: "Durée Actuelle ({yrs} ans)",
      rowYearN: "{n} An(s)",
      secCustomRule: "Formule d'Indemnité Conventionnelle",
      lblFormulaPreset: "Règle rapide :",
      preset1m: "1 Mois / An",
      preset2w: "2 Semaines / An",
      presetPkg: "1 Mois / An + 2 Mois Bonus",
      lblServiceYears: "Années d'Ancienneté",
      lblPayoutUnit: "Unité par Année",
      unitMonths: "Mois de Salaire par An",
      unitWeeks: "Semaines de Salaire par An",
      lblRatePerYear: "Multiplicateur par An",
      lblExtraMonths: "Mois Supplémentaires Fixes",
      kpiPkgGross: "Total Brut du Forfait",
      kpiEquivMonths: "Équivalent en Mois",
      kpiEstTax: "Impôt Estimé",
      subTenurePart: "Part ancienneté : {val}",
      subNetRate: "Après {rate}% d'impôt",
      subExtraPart: "Bonus fixe : +{m} mois",
      subMonthsUnit: "{m} mois",
      copiedMsg: "Résumé de l'indemnité copié !",
      copiedTableMsg: "Tableau copié en texte brut !",
      copyFailedMsg: "Échec de la copie automatique.",
      summaryTitle: "[Résumé de l'Indemnité de Départ]",
      cusSummaryTitle: "[Résumé du Forfait de Départ]"
    },
    ja: {
      modeStatutory: "30日平均賃金ベース（法定計算）",
      modeCustom: "勤続年数倍率・希望退職パッケージ",
      secPeriod: "在職期間の設定",
      lblStartDate: "入社日",
      lblEndDate: "退職日（最終勤務日の翌日）",
      lblQuickTenure: "勤続期間の目安:",
      yr1: "1年",
      yr2: "2年",
      yr3: "3年",
      yr5: "5年",
      yr10: "10年",
      secWage: "直近3ヶ月の給与・賞与・有給手当",
      lblPayInputMode: "給与の入力方法:",
      payModeMonthly: "額面月給から簡単入力 (×3)",
      payModeThreeMonth: "直近3ヶ月の合計額を入力",
      lblMonthlyPay: "額面月給（基本給・固定手当）",
      lblThreeMonthPay: "退職前3ヶ月間の額面給与合計",
      lblAnnualBonus: "年間賞与総額（3/12 を算入）",
      lblAnnualLeave: "未消化有給手当総額（3/12 を算入）",
      lblOrdinaryDaily: "1日通常賃金（任意・平均賃金を上回る場合に適用）",
      secTax: "予想税金・控除設定",
      lblTaxRate: "予想退職税率 (%)",
      lblTaxPresets: "よく使う税率",
      taxZero: "0%（税引前・年金口座移管）",
      btnCopySummary: "計算結果をコピー",
      btnReset: "リセット",
      kpiGross: "税引前 予想退職金",
      kpiNet: "税引後 予想手取り額",
      kpiDailyAvg: "適用 1日平均賃金",
      kpiThreeMonthBase: "3ヶ月間の算定賃金総額",
      subTenureDays: "在職 {days}日（{yrs}年）",
      subTaxDed: "予想税額: {tax} ({rate}%)",
      subWindowDays: "直近3ヶ月日数: {days}日",
      subOrdinaryApplied: "1日通常賃金を優先適用",
      subThirtyDayPay: "30日分平均賃金: {val}",
      breakdownTitle: "平均賃金および退職金の算定内訳",
      kvBase3M: "直近3ヶ月の給与合計",
      kvBonus3M: "賞与算入額（年間総額 × 3/12）",
      kvLeave3M: "有給手当算入額（年間総額 × 3/12）",
      kvRawDaily: "算出1日平均賃金",
      kvServiceDays: "総在職日数",
      kvEstTax: "予想税金・控除額",
      bannerEligible: "総在職日数 {days}日（約 {yrs}年）· 直近3ヶ月算定期間: {wStart} ~ {wEnd}（{wDays}日）· 勤続1年以上を満たしています",
      bannerUnderYear: "総在職日数 {days}日 · 継続勤務1年（365日）未満の場合、日割り比例の参考値として表示しています。",
      bannerInvalidDate: "退職日は入社日より後の日付を指定してください。",
      tableTitle: "勤続年数別の予想退職金比較表",
      optIncludeHeaders: "見出し行を含める",
      btnCopyTable: "表データをコピー",
      colTenure: "勤続期間",
      colDays: "在職日数",
      colGross: "税引前退職金",
      colTax: "予想税額",
      colNet: "税引後予想額",
      rowCurrent: "現在の入力（{yrs}年）",
      rowYearN: "{n}年勤続",
      secCustomRule: "勤続年数倍率・特別加算シミュレーション",
      lblFormulaPreset: "クイック設定:",
      preset1m: "1年あたり1ヶ月分",
      preset2w: "1年あたり2週間分",
      presetPkg: "1年1ヶ月 + 特別加算2ヶ月",
      lblServiceYears: "勤続年数（年）",
      lblPayoutUnit: "1年あたりの支給単位",
      unitMonths: "勤続1年あたりの月数",
      unitWeeks: "勤続1年あたりの週数",
      lblRatePerYear: "1年あたりの支給倍率",
      lblExtraMonths: "特別加算月数（基本加算）",
      kpiPkgGross: "税引前 退職金総額",
      kpiEquivMonths: "支給換算月数",
      kpiEstTax: "予想税金・控除額",
      subTenurePart: "勤続比例分: {val}",
      subNetRate: "税率 {rate}% 控除後",
      subExtraPart: "特別加算: +{m}ヶ月",
      subMonthsUnit: "{m}ヶ月分",
      copiedMsg: "退職金の計算結果をクリップボードにコピーしました！",
      copiedTableMsg: "比較表データをプレーンテキストでコピーしました！",
      copyFailedMsg: "自動コピーに失敗しました。",
      summaryTitle: "[退職金・平均賃金 計算結果]",
      cusSummaryTitle: "[退職パッケージ試算結果]"
    },
    pt: {
      modeStatutory: "Salário Médio 30 Dias (Legal)",
      modeCustom: "Multiplicador por Tempo de Serviço",
      secPeriod: "Período de Vínculo",
      lblStartDate: "Data de Admissão",
      lblEndDate: "Data de Desligamento (Dia seguinte ao último dia)",
      lblQuickTenure: "Tempo rápido:",
      yr1: "1 Ano",
      yr2: "2 Anos",
      yr3: "3 Anos",
      yr5: "5 Anos",
      yr10: "10 Anos",
      secWage: "Salário dos Últimos 3 Meses, Bônus e Férias",
      lblPayInputMode: "Entrada salarial:",
      payModeMonthly: "Salário Mensal (×3)",
      payModeThreeMonth: "Total Exato de 3 Meses",
      lblMonthlyPay: "Salário Mensal Bruto",
      lblThreeMonthPay: "Total Bruto dos Últimos 3 Meses",
      lblAnnualBonus: "Bônus Anual Total (3/12 incluído)",
      lblAnnualLeave: "Férias Não Gozadas Anuais (3/12 incluído)",
      lblOrdinaryDaily: "Salário Diário Ordinário (Piso opcional)",
      secTax: "Imposto e Retenção Estimados",
      lblTaxRate: "Alíquota Estimada (%)",
      lblTaxPresets: "Alíquotas rápidas",
      taxZero: "0% (Bruto / Isento)",
      btnCopySummary: "Copiar Resumo",
      btnReset: "Reiniciar",
      kpiGross: "Indenização Bruta",
      kpiNet: "Valor Líquido Estimado",
      kpiDailyAvg: "Salário Diário Aplicado",
      kpiThreeMonthBase: "Base Salarial 3 Meses",
      subTenureDays: "{days} dias ({yrs} anos)",
      subTaxDed: "Imposto: {tax} ({rate}%)",
      subWindowDays: "Janela 3m: {days} dias",
      subOrdinaryApplied: "Piso diário ordinário aplicado",
      subThirtyDayPay: "Média 30 dias: {val}",
      breakdownTitle: "Detalhamento do Salário Médio e Rescisão",
      kvBase3M: "Salários Regulares (3 Meses)",
      kvBonus3M: "Parcela de Bônus (Anual × 3/12)",
      kvLeave3M: "Parcela de Férias (Anual × 3/12)",
      kvRawDaily: "Salário Diário Médio Calculado",
      kvServiceDays: "Total de Dias Trabalhados",
      kvEstTax: "Imposto Estimado",
      bannerEligible: "Tempo total: {days} dias ({yrs} anos) · Últimos 3 meses: {wStart} ~ {wEnd} ({wDays} dias) · Cumpre 1 ano mínimo",
      bannerUnderYear: "Tempo total: {days} dias · Menos de 1 ano (365 dias) exibido como cálculo proporcional de referência.",
      bannerInvalidDate: "A data de desligamento deve ser posterior à data de admissão.",
      tableTitle: "Projeção de Indenização por Tempo de Serviço",
      optIncludeHeaders: "Incluir cabeçalho",
      btnCopyTable: "Copiar Tabela (Texto)",
      colTenure: "Tempo",
      colDays: "Dias",
      colGross: "Valor Bruto",
      colTax: "Imposto Est.",
      colNet: "Valor Líquido",
      rowCurrent: "Período Atual ({yrs} anos)",
      rowYearN: "{n} Ano(s)",
      secCustomRule: "Fórmula de Pacote de Desligamento",
      lblFormulaPreset: "Regra rápida:",
      preset1m: "1 Mês / Ano",
      preset2w: "2 Semanas / Ano",
      presetPkg: "1 Mês / Ano + 2 Meses Extras",
      lblServiceYears: "Anos de Serviço",
      lblPayoutUnit: "Unidade por Ano",
      unitMonths: "Meses de Salário por Ano",
      unitWeeks: "Semanas de Salário por Ano",
      lblRatePerYear: "Multiplicador por Ano",
      lblExtraMonths: "Meses Extras Adicionais",
      kpiPkgGross: "Total Bruto do Pacote",
      kpiEquivMonths: "Total Equivalente em Meses",
      kpiEstTax: "Imposto Estimado",
      subTenurePart: "Por tempo: {val}",
      subNetRate: "Após {rate}% de imposto",
      subExtraPart: "Pacote extra: +{m} meses",
      subMonthsUnit: "{m} meses",
      copiedMsg: "Resumo copiado para a área de transferência!",
      copiedTableMsg: "Tabela copiada em texto simples!",
      copyFailedMsg: "Não foi possível copiar automaticamente.",
      summaryTitle: "[Resumo de Indenização e Rescisão]",
      cusSummaryTitle: "[Resumo do Pacote de Desligamento]"
    },
    de: {
      modeStatutory: "30-Tage-Durchschnittslohn (Gesetzlich)",
      modeCustom: "Dienstjahres-Faktor (Abfindungspaket)",
      secPeriod: "Beschäftigungszeitraum",
      lblStartDate: "Eintrittsdatum",
      lblEndDate: "Austrittsdatum (Tag nach letztem Arbeitstag)",
      lblQuickTenure: "Schnellwahl:",
      yr1: "1 Jahr",
      yr2: "2 Jahre",
      yr3: "3 Jahre",
      yr5: "5 Jahre",
      yr10: "10 Jahre",
      secWage: "Gehalt der letzten 3 Monate, Bonus & Urlaub",
      lblPayInputMode: "Gehaltseingabe:",
      payModeMonthly: "Monatsgehalt (×3)",
      payModeThreeMonth: "Exakte 3-Monats-Summe",
      lblMonthlyPay: "Monatliches Bruttogehalt",
      lblThreeMonthPay: "Bruttosumme der letzten 3 Monate",
      lblAnnualBonus: "Jahresbonus gesamt (3/12 anteilig)",
      lblAnnualLeave: "Urlaubsabgeltung gesamt (3/12 anteilig)",
      lblOrdinaryDaily: "Regulärer Tageslohn (Optionales Minimum)",
      secTax: "Geschätzter Steuerabzug",
      lblTaxRate: "Geschätzter Steuersatz (%)",
      lblTaxPresets: "Schnellwahl Steuersatz",
      taxZero: "0% (Brutto / Steuerfrei)",
      btnCopySummary: "Zusammenfassung kopieren",
      btnReset: "Zurücksetzen",
      kpiGross: "Brutto-Abfindung",
      kpiNet: "Geschätzte Netto-Auszahlung",
      kpiDailyAvg: "Angesetzter Tageslohn",
      kpiThreeMonthBase: "3-Monats-Bemessungsbasis",
      subTenureDays: "{days} Tage ({yrs} J.)",
      subTaxDed: "Steuer ca.: {tax} ({rate}%)",
      subWindowDays: "3-Monats-Zeitraum: {days} Tage",
      subOrdinaryApplied: "Regulärer Tageslohn als Untergrenze",
      subThirtyDayPay: "30-Tage-Schnitt: {val}",
      breakdownTitle: "Aufschlüsselung von Durchschnittslohn & Abfindung",
      kvBase3M: "Reguläres Gehalt (3 Monate)",
      kvBonus3M: "Bonusanteil (Jahresbonus × 3/12)",
      kvLeave3M: "Urlaubsabgeltung (Jahreswert × 3/12)",
      kvRawDaily: "Berechneter Tagesdurchschnitt",
      kvServiceDays: "Gesamte Diensttage",
      kvEstTax: "Geschätzter Steuerabzug",
      bannerEligible: "Dienstzeit: {days} Tage ({yrs} J.) · 3-Monats-Zeitraum: {wStart} ~ {wEnd} ({wDays} Tage) · Mindestdauer (1 Jahr) erfüllt",
      bannerUnderYear: "Dienstzeit: {days} Tage · Unter 1 Jahr (365 Tage) wird ein zeitanteiliger Referenzwert angezeigt.",
      bannerInvalidDate: "Das Austrittsdatum muss nach dem Eintrittsdatum liegen.",
      tableTitle: "Abfindungsprognose nach Betriebszugehörigkeit",
      optIncludeHeaders: "Kopfzeile einbeziehen",
      btnCopyTable: "Tabelle kopieren (Text)",
      colTenure: "Dienstzeit",
      colDays: "Tage",
      colGross: "Brutto-Abfindung",
      colTax: "Steuer ca.",
      colNet: "Netto ca.",
      rowCurrent: "Aktuelle Eingabe ({yrs} J.)",
      rowYearN: "{n} Jahr(e)",
      secCustomRule: "Abfindungsformel nach Faktor",
      lblFormulaPreset: "Schnellregel:",
      preset1m: "1 Monatsgehalt / Jahr",
      preset2w: "2 Wochengehälter / Jahr",
      presetPkg: "1 Monat / Jahr + 2 Zusatzmonate",
      lblServiceYears: "Dienstjahre",
      lblPayoutUnit: "Einheit pro Dienstjahr",
      unitMonths: "Monatsgehälter pro Jahr",
      unitWeeks: "Wochengehälter pro Jahr",
      lblRatePerYear: "Faktor pro Jahr",
      lblExtraMonths: "Zusätzliche Basismonate",
      kpiPkgGross: "Brutto-Gesamtpaket",
      kpiEquivMonths: "Entspricht Monatsgehältern",
      kpiEstTax: "Geschätzter Steuerabzug",
      subTenurePart: "Dienstzeitanteil: {val}",
      subNetRate: "Nach {rate}% Steuer",
      subExtraPart: "Zusatzpaket: +{m} Mon.",
      subMonthsUnit: "{m} Mon.",
      copiedMsg: "Abfindungsübersicht in die Zwischenablage kopiert!",
      copiedTableMsg: "Tabellendaten als Klartext kopiert!",
      copyFailedMsg: "Automatisches Kopieren fehlgeschlagen.",
      summaryTitle: "[Abfindungsberechnung Übersicht]",
      cusSummaryTitle: "[Abfindungspaket Übersicht]"
    }
  };

  let mode = DEFAULTS.mode;
  let payMode = DEFAULTS.payMode;
  let lastStat = null;
  let lastCus = null;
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

  function parseDateUTC(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const parts = iso.split("-").map(Number);
    const utc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
    const check = new Date(utc);
    if (
      check.getUTCFullYear() !== parts[0] ||
      check.getUTCMonth() !== parts[1] - 1 ||
      check.getUTCDate() !== parts[2]
    ) {
      return null;
    }
    return { y: parts[0], m: parts[1], d: parts[2], utc };
  }

  function formatDateUTC(utcMs) {
    const dt = new Date(utcMs);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const d = String(dt.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function subtractYearsISO(endIso, years) {
    const parsed = parseDateUTC(endIso);
    if (!parsed) return DEFAULTS.startDate;
    const ty = parsed.y - years;
    const maxDay = new Date(Date.UTC(ty, parsed.m, 0)).getUTCDate();
    const td = Math.min(parsed.d, maxDay);
    return formatDateUTC(Date.UTC(ty, parsed.m - 1, td));
  }

  function computeThreeMonthWindow(endParsed) {
    const totalMonths = endParsed.y * 12 + (endParsed.m - 1) - 3;
    const py = Math.floor(totalMonths / 12);
    const pm = (totalMonths % 12) + 1;
    const maxDay = new Date(Date.UTC(py, pm, 0)).getUTCDate();
    const pd = Math.min(endParsed.d, maxDay);
    const startUtc = Date.UTC(py, pm - 1, pd);
    const lastWorkdayUtc = endParsed.utc - 86400000;
    const days = Math.max(1, Math.round((endParsed.utc - startUtc) / 86400000));
    return {
      startIso: formatDateUTC(startUtc),
      endIso: formatDateUTC(lastWorkdayUtc),
      days
    };
  }

  function fmtCurrency(val, useDecimals) {
    if (!Number.isFinite(val)) return "-";
    if (useDecimals) {
      return val.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    }
    return Math.round(val).toLocaleString();
  }

  function fmtInt(val) {
    if (!Number.isFinite(val)) return "-";
    return Math.round(val).toLocaleString();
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

  function updateTenurePills() {
    const startVal = document.getElementById("sev-start-date").value;
    const endVal = document.getElementById("sev-end-date").value;
    document.querySelectorAll("#sev-tenure-presets .cat-pill").forEach((btn) => {
      const yrs = parseInt(btn.dataset.years, 10);
      const expectedStart = subtractYearsISO(endVal, yrs);
      btn.classList.toggle("active", Boolean(startVal && endVal && startVal === expectedStart));
    });
  }

  function updateTaxPills() {
    const rate = numVal("sev-tax-rate");
    document.querySelectorAll("#sev-tax-presets .cat-pill").forEach((btn) => {
      const target = parseFloat(btn.dataset.tax);
      btn.classList.toggle("active", Math.abs(rate - target) < 0.01);
    });
  }

  function updatePayModeUI() {
    const t = dict();
    document.querySelectorAll("#sev-pay-modes .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.paymode === payMode);
    });
    const lbl = document.getElementById("sev-base-pay-label");
    if (lbl) {
      lbl.textContent = payMode === "threeMonth" ? t.lblThreeMonthPay : t.lblMonthlyPay;
    }
  }

  function updateCustomPresetPills() {
    const unit = document.getElementById("cus-unit").value;
    const rate = numVal("cus-rate");
    const extra = numVal("cus-extra-months");
    document.querySelectorAll("#cus-presets .cat-pill").forEach((btn) => {
      const match =
        btn.dataset.unit === unit &&
        Math.abs(parseFloat(btn.dataset.rate) - rate) < 0.01 &&
        Math.abs(parseFloat(btn.dataset.extra) - extra) < 0.01;
      btn.classList.toggle("active", match);
    });
  }

  function calculateStatutory() {
    const t = dict();
    const startParsed = parseDateUTC(document.getElementById("sev-start-date").value);
    const endParsed = parseDateUTC(document.getElementById("sev-end-date").value);
    const banner = document.getElementById("sev-tenure-banner");

    const rawBase = numVal("sev-base-pay");
    const base3M = payMode === "threeMonth" ? rawBase : rawBase * 3;
    const refMonthly = payMode === "threeMonth" ? rawBase / 3 : rawBase;
    const useDecimals = refMonthly > 0 && refMonthly < 100000;

    const annualBonus = numVal("sev-annual-bonus");
    const annualLeave = numVal("sev-annual-leave");
    const ordinaryDaily = numVal("sev-ordinary-daily");
    const taxRate = Math.min(90, numVal("sev-tax-rate"));

    if (!startParsed || !endParsed || endParsed.utc <= startParsed.utc) {
      banner.textContent = t.bannerInvalidDate;
      banner.className = "tenure-banner is-err";
      ["sev-res-gross", "sev-res-net", "sev-res-daily", "sev-res-3m-total",
       "sev-res-tenure-sub", "sev-res-tax-sub", "sev-res-daily-sub", "sev-res-30d-sub"].forEach((id) => {
        document.getElementById(id).textContent = "-";
      });
      document.getElementById("sev-kv-grid").innerHTML = "";
      document.getElementById("sev-table-body").innerHTML = "";
      lastStat = null;
      return;
    }

    const serviceDays = Math.round((endParsed.utc - startParsed.utc) / 86400000);
    const serviceYears = serviceDays / 365;
    const win = computeThreeMonthWindow(endParsed);

    if (serviceDays >= 365) {
      banner.textContent = tpl(t.bannerEligible, {
        days: fmtInt(serviceDays),
        yrs: serviceYears.toFixed(2),
        wStart: win.startIso,
        wEnd: win.endIso,
        wDays: win.days
      });
      banner.className = "tenure-banner is-ok";
    } else {
      banner.textContent = tpl(t.bannerUnderYear, { days: fmtInt(serviceDays) });
      banner.className = "tenure-banner is-warn";
    }

    const bonus3M = annualBonus * (3 / 12);
    const leave3M = annualLeave * (3 / 12);
    const total3M = base3M + bonus3M + leave3M;
    const rawDaily = total3M / win.days;
    const isOrdinaryApplied = ordinaryDaily > rawDaily;
    const appliedDaily = isOrdinaryApplied ? ordinaryDaily : rawDaily;
    const thirtyDayPay = appliedDaily * 30;

    const gross = thirtyDayPay * (serviceDays / 365);
    const taxAmt = gross * (taxRate / 100);
    const net = Math.max(0, gross - taxAmt);
    const cleanRate = taxRate.toFixed(2).replace(/\.?0+$/, "") || "0";

    document.getElementById("sev-res-gross").textContent = fmtCurrency(gross, useDecimals);
    document.getElementById("sev-res-tenure-sub").textContent = tpl(t.subTenureDays, {
      days: fmtInt(serviceDays),
      yrs: serviceYears.toFixed(2)
    });

    document.getElementById("sev-res-net").textContent = fmtCurrency(net, useDecimals);
    document.getElementById("sev-res-tax-sub").textContent = tpl(t.subTaxDed, {
      tax: fmtCurrency(taxAmt, useDecimals),
      rate: cleanRate
    });

    document.getElementById("sev-res-daily").textContent = fmtCurrency(appliedDaily, useDecimals);
    document.getElementById("sev-res-daily-sub").textContent = isOrdinaryApplied
      ? t.subOrdinaryApplied
      : tpl(t.subWindowDays, { days: win.days });

    document.getElementById("sev-res-3m-total").textContent = fmtCurrency(total3M, useDecimals);
    document.getElementById("sev-res-30d-sub").textContent = tpl(t.subThirtyDayPay, {
      val: fmtCurrency(thirtyDayPay, useDecimals)
    });

    const kvRows = [
      { label: t.kvBase3M, val: fmtCurrency(base3M, useDecimals) },
      { label: t.kvBonus3M, val: fmtCurrency(bonus3M, useDecimals) },
      { label: t.kvLeave3M, val: fmtCurrency(leave3M, useDecimals) },
      { label: t.kvRawDaily, val: fmtCurrency(rawDaily, useDecimals) },
      { label: t.kvServiceDays, val: tpl(t.subTenureDays, { days: fmtInt(serviceDays), yrs: serviceYears.toFixed(2) }) },
      { label: t.kvEstTax, val: fmtCurrency(taxAmt, useDecimals) }
    ];

    const kvGrid = document.getElementById("sev-kv-grid");
    kvGrid.innerHTML = "";
    kvRows.forEach((item) => {
      const div = document.createElement("div");
      div.className = "sev-kv-item";
      const l = document.createElement("span");
      l.className = "sev-kv-label";
      l.textContent = item.label;
      const v = document.createElement("span");
      v.className = "sev-kv-val";
      v.textContent = item.val;
      div.appendChild(l);
      div.appendChild(v);
      kvGrid.appendChild(div);
    });

    const tbody = document.getElementById("sev-table-body");
    tbody.innerHTML = "";
    const tableLines = [];

    function appendProjectionRow(label, days, isCurrent) {
      const g = thirtyDayPay * (days / 365);
      const tx = g * (taxRate / 100);
      const n = Math.max(0, g - tx);
      const cells = [
        label,
        fmtInt(days),
        fmtCurrency(g, useDecimals),
        fmtCurrency(tx, useDecimals),
        fmtCurrency(n, useDecimals)
      ];
      tableLines.push(cells);
      const tr = document.createElement("tr");
      if (isCurrent) tr.className = "is-current-row";
      cells.forEach((txt) => {
        const td = document.createElement("td");
        td.textContent = txt;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    }

    appendProjectionRow(tpl(t.rowCurrent, { yrs: serviceYears.toFixed(2) }), serviceDays, true);
    MILESTONE_YEARS.forEach((yr) => {
      const milestoneDays = yr * 365;
      appendProjectionRow(tpl(t.rowYearN, { n: yr }), milestoneDays, false);
    });

    lastStat = {
      gross,
      net,
      taxAmt,
      cleanRate,
      appliedDaily,
      total3M,
      serviceDays,
      serviceYears,
      useDecimals,
      kvRows,
      tableLines
    };
  }

  function calculateCustom() {
    const t = dict();
    const monthlyPay = numVal("cus-monthly-pay");
    const years = numVal("cus-years");
    const unit = document.getElementById("cus-unit").value;
    const rate = numVal("cus-rate");
    const extraMonths = numVal("cus-extra-months");
    const taxRate = Math.min(90, numVal("cus-tax-rate"));
    const useDecimals = monthlyPay > 0 && monthlyPay < 100000;

    const tenureMonthsEquiv = unit === "weeks"
      ? (years * rate * 12) / 52
      : years * rate;
    const totalEquivMonths = tenureMonthsEquiv + extraMonths;
    const tenurePartPay = monthlyPay * tenureMonthsEquiv;
    const gross = monthlyPay * totalEquivMonths;
    const taxAmt = gross * (taxRate / 100);
    const net = Math.max(0, gross - taxAmt);
    const cleanRate = taxRate.toFixed(2).replace(/\.?0+$/, "") || "0";

    document.getElementById("cus-res-gross").textContent = fmtCurrency(gross, useDecimals);
    document.getElementById("cus-res-base-sub").textContent = tpl(t.subTenurePart, {
      val: fmtCurrency(tenurePartPay, useDecimals)
    });

    document.getElementById("cus-res-net").textContent = fmtCurrency(net, useDecimals);
    document.getElementById("cus-res-net-sub").textContent = tpl(t.subNetRate, { rate: cleanRate });

    document.getElementById("cus-res-equiv").textContent = tpl(t.subMonthsUnit, {
      m: totalEquivMonths.toFixed(2).replace(/\.?0+$/, "") || "0"
    });
    document.getElementById("cus-res-extra-sub").textContent = tpl(t.subExtraPart, {
      m: extraMonths.toFixed(2).replace(/\.?0+$/, "") || "0"
    });

    document.getElementById("cus-res-tax").textContent = fmtCurrency(taxAmt, useDecimals);

    lastCus = {
      monthlyPay,
      years,
      totalEquivMonths,
      gross,
      taxAmt,
      net,
      cleanRate,
      useDecimals
    };
  }

  function updateModeUI() {
    document.querySelectorAll("#sev-modes .mode-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    document.getElementById("sev-panel-statutory").hidden = mode !== "statutory";
    document.getElementById("sev-panel-custom").hidden = mode !== "custom";
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });
    updateModeUI();
    updatePayModeUI();
    updateTenurePills();
    updateTaxPills();
    updateCustomPresetPills();
    calculateStatutory();
    calculateCustom();
  }

  document.querySelectorAll("#sev-modes .mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode === "custom" ? "custom" : "statutory";
      updateModeUI();
    });
  });

  document.querySelectorAll("#sev-tenure-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const yrs = parseInt(btn.dataset.years, 10);
      const endEl = document.getElementById("sev-end-date");
      if (!parseDateUTC(endEl.value)) {
        endEl.value = DEFAULTS.endDate;
      }
      document.getElementById("sev-start-date").value = subtractYearsISO(endEl.value, yrs);
      updateTenurePills();
      calculateStatutory();
    });
  });

  ["sev-start-date", "sev-end-date"].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener("input", () => {
      updateTenurePills();
      calculateStatutory();
    });
    el.addEventListener("change", () => {
      updateTenurePills();
      calculateStatutory();
    });
  });

  document.querySelectorAll("#sev-pay-modes .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.paymode === "threeMonth" ? "threeMonth" : "monthly";
      if (next !== payMode) {
        const cur = numVal("sev-base-pay");
        document.getElementById("sev-base-pay").value =
          next === "threeMonth" ? Math.round(cur * 3) : Math.round(cur / 3);
        payMode = next;
        updatePayModeUI();
        calculateStatutory();
      }
    });
  });

  document.querySelectorAll("#sev-tax-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("sev-tax-rate").value = btn.dataset.tax;
      updateTaxPills();
      calculateStatutory();
    });
  });

  ["sev-base-pay", "sev-annual-bonus", "sev-annual-leave", "sev-ordinary-daily", "sev-tax-rate"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      if (id === "sev-tax-rate") updateTaxPills();
      calculateStatutory();
    });
  });

  document.getElementById("sev-copy-btn").addEventListener("click", () => {
    if (!lastStat) return;
    const t = dict();
    const lines = [
      t.summaryTitle,
      `${t.kpiGross}: ${fmtCurrency(lastStat.gross, lastStat.useDecimals)}`,
      `${t.kpiNet}: ${fmtCurrency(lastStat.net, lastStat.useDecimals)}`,
      `${t.kpiDailyAvg}: ${fmtCurrency(lastStat.appliedDaily, lastStat.useDecimals)}`,
      `${t.kpiThreeMonthBase}: ${fmtCurrency(lastStat.total3M, lastStat.useDecimals)}`
    ];
    lastStat.kvRows.forEach((r) => lines.push(`${r.label}: ${r.val}`));
    copyPlainText(lines.join("\n"), "sev-status", t.copiedMsg);
  });

  document.getElementById("sev-copy-table-btn").addEventListener("click", () => {
    if (!lastStat) return;
    const t = dict();
    const includeHeader = document.getElementById("sev-include-header").checked;
    const lines = [];
    if (includeHeader) {
      lines.push([t.colTenure, t.colDays, t.colGross, t.colTax, t.colNet].join("\t"));
    }
    lastStat.tableLines.forEach((cells) => lines.push(cells.join("\t")));
    copyPlainText(lines.join("\n"), "sev-status", t.copiedTableMsg);
  });

  document.getElementById("sev-reset-btn").addEventListener("click", () => {
    payMode = DEFAULTS.payMode;
    document.getElementById("sev-start-date").value = DEFAULTS.startDate;
    document.getElementById("sev-end-date").value = DEFAULTS.endDate;
    document.getElementById("sev-base-pay").value = DEFAULTS.basePayMonthly;
    document.getElementById("sev-annual-bonus").value = DEFAULTS.annualBonus;
    document.getElementById("sev-annual-leave").value = DEFAULTS.annualLeave;
    document.getElementById("sev-ordinary-daily").value = DEFAULTS.ordinaryDaily;
    document.getElementById("sev-tax-rate").value = DEFAULTS.taxRate;
    updatePayModeUI();
    updateTenurePills();
    updateTaxPills();
    calculateStatutory();
  });

  document.querySelectorAll("#cus-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("cus-unit").value = btn.dataset.unit;
      document.getElementById("cus-rate").value = btn.dataset.rate;
      document.getElementById("cus-extra-months").value = btn.dataset.extra;
      updateCustomPresetPills();
      calculateCustom();
    });
  });

  ["cus-monthly-pay", "cus-years", "cus-unit", "cus-rate", "cus-extra-months", "cus-tax-rate"].forEach((id) => {
    const el = document.getElementById(id);
    const ev = id === "cus-unit" ? "change" : "input";
    el.addEventListener(ev, () => {
      updateCustomPresetPills();
      calculateCustom();
    });
  });

  document.getElementById("cus-copy-btn").addEventListener("click", () => {
    if (!lastCus) return;
    const t = dict();
    const lines = [
      t.cusSummaryTitle,
      `${t.lblMonthlyPay}: ${fmtCurrency(lastCus.monthlyPay, lastCus.useDecimals)}`,
      `${t.lblServiceYears}: ${lastCus.years}`,
      `${t.kpiEquivMonths}: ${tpl(t.subMonthsUnit, { m: lastCus.totalEquivMonths.toFixed(2).replace(/\.?0+$/, "") || "0" })}`,
      `${t.kpiPkgGross}: ${fmtCurrency(lastCus.gross, lastCus.useDecimals)}`,
      `${t.kpiEstTax}: ${fmtCurrency(lastCus.taxAmt, lastCus.useDecimals)} (${lastCus.cleanRate}%)`,
      `${t.kpiNet}: ${fmtCurrency(lastCus.net, lastCus.useDecimals)}`
    ];
    copyPlainText(lines.join("\n"), "cus-status", t.copiedMsg);
  });

  document.getElementById("cus-reset-btn").addEventListener("click", () => {
    document.getElementById("cus-monthly-pay").value = DEFAULTS.cusMonthlyPay;
    document.getElementById("cus-years").value = DEFAULTS.cusYears;
    document.getElementById("cus-unit").value = DEFAULTS.cusUnit;
    document.getElementById("cus-rate").value = DEFAULTS.cusRate;
    document.getElementById("cus-extra-months").value = DEFAULTS.cusExtraMonths;
    document.getElementById("cus-tax-rate").value = DEFAULTS.cusTaxRate;
    updateCustomPresetPills();
    calculateCustom();
  });

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  applyLanguage();
})();
