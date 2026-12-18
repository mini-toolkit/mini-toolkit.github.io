export const POST_SLUGS = {
  utmBuilder: "utm-builder-guide",
  privacyMasker: "privacy-masker-guide",
  colorContrastChecker: "color-contrast-checker-guide",
  severancePayCalculator: "severance-pay-calculator-guide",
  stockAverageCalculator: "stock-average-calculator-guide",
  salaryCalculator: "salary-calculator-guide",
  profitMarginCalculator: "profit-margin-calculator-guide",
  compoundInterestCalculator: "compound-interest-calculator-guide",
  vatTaxCalculator: "vat-tax-calculator-guide",
  barcodeGen: "barcode-generator-guide",
  imageToPdf: "image-to-pdf-guide",
  jsonFormatter: "json-formatter-guide",
  base64Converter: "base64-guide",
  textCounter: "text-counter-guide",
  urlEncoder: "url-encoder-guide",
  uuidGenerator: "uuid-generator-guide",
  passwordGenerator: "password-generator-guide",
  hashGenerator: "hash-generator-guide",
  timestampConverter: "timestamp-converter-guide",
  colorConverter: "color-converter-guide",
  imageResizer: "image-resizer-guide",
  caseConverter: "case-converter-guide",
  diffChecker: "diff-checker-guide",
  regexTester: "regex-tester-guide",
  markdownPreview: "markdown-preview-guide",
  csvJsonConverter: "csv-json-converter-guide",
  jwtDecoder: "jwt-decoder-guide",
  loremGenerator: "lorem-generator-guide",
  unitConverter: "unit-converter-guide",
  bmiCalculator: "bmi-calculator-guide",
  percentageCalculator: "percentage-calculator-guide",
  loanCalculator: "loan-calculator-guide",
  ageCalculator: "age-calculator-guide",
  pomodoroTimer: "pomodoro-timer-guide",
  stopwatchTimer: "stopwatch-timer-guide",
  timezoneConverter: "timezone-converter-guide",
  numberBaseConverter: "number-base-converter-guide",
  htmlEntityConverter: "html-entity-converter-guide",
  aspectRatioCalculator: "aspect-ratio-calculator-guide",
  tableCopy: "table-copy-guide"
};

export const GUIDES_CONTENT = {
  utmBuilder: {
    toolSummary: "Create standardized UTM campaign tracking URLs, preview Google Analytics 4 (GA4) channel classification, extract parameters from existing links, and export multi-channel campaign sheets in your browser.",
    highlights: [
      "Builds clean tracking URLs with utm_source, utm_medium, utm_campaign, utm_content, utm_term, and utm_id while preserving existing query parameters and #section anchors.",
      "Predicts how Google Analytics 4 (GA4) will classify your link (Paid Search, Paid Social, Email, Organic Video, or Unassigned) before you launch a campaign.",
      "Extracts and cleans parameters from any existing tracking link while optionally stripping external click IDs like fbclid, gclid, and msclkid.",
      "Generates a 5-channel campaign set in one click with plain-text table copy and UTF-8 CSV spreadsheet download."
    ],
    seoI18n: {
      zh: {
        summary: "在浏览器内快速生成标准 UTM 推广追踪链接，实时预览 GA4 默认渠道归类，解析已有活动网址，并一键导出多渠道推广链接汇总表。",
        highlights: [
          "支持填写 utm_source、utm_medium、utm_campaign、utm_content、utm_term 与 utm_id，自动保留原网址查询参数与 #锚点。",
          "投放前即时预测 Google Analytics 4 (GA4) 默认渠道分组（付费搜索、付费社交、电子邮件或未分配预警）。",
          "支持粘贴已有推广链接反向提取参数，并自动清理 fbclid、gclid 等外部点击追踪码。",
          "一键批量生成 5 大常用渠道链接，支持纯文本复制表格与导出 Excel 兼容的 CSV 文件。"
        ]
      },
      hi: {
        summary: "ब्राउज़र में मानक UTM कैंपेन ट्रैकिंग URL बनाएं, Google Analytics 4 (GA4) चैनल वर्गीकरण जांचें, मौजूदा लिंक से पैरामीटर निकालें और मल्टी-चैनल शीट डाउनलोड करें।",
        highlights: [
          "मौजूदा पेज पैरामीटर और #एंकर को सुरक्षित रखते हुए utm_source, utm_medium, utm_campaign, utm_content, utm_term और utm_id जोड़ता है।",
          "अभियान शुरू करने से पहले ही GA4 चैनल समूह (Paid Search, Paid Social, Email या Unassigned चेतावनी) दिखाता है।",
          "किसी भी मौजूदा ट्रैकिंग URL से फ़ील्ड निकालता है और fbclid व gclid जैसे बाहरी क्लिक ID साफ़ करता है।",
          "एक क्लिक में 5 प्रमुख चैनलों का सेट बनाकर सादे टेक्स्ट या CSV फ़ाइल में एक्सपोर्ट करता है।"
        ]
      },
      es: {
        summary: "Crea enlaces de seguimiento UTM estandarizados, comprueba cómo los clasificará Google Analytics 4 (GA4), extrae campos de URLs existentes y exporta hojas de campaña multicanal.",
        highlights: [
          "Genera URLs limpias con utm_source, utm_medium, utm_campaign, utm_content, utm_term y utm_id respetando parámetros previos y anclas #sección.",
          "Predice al instante el grupo de canales predeterminado de GA4 (Paid Search, Paid Social, Email o alerta de Unassigned).",
          "Analiza enlaces UTM existentes y elimina identificadores externos innecesarios como fbclid y gclid.",
          "Crea un paquete de 5 canales en un clic con copia de tabla en texto plano y descarga en CSV."
        ]
      },
      fr: {
        summary: "Créez des URL de suivi UTM standardisées, vérifiez la classification des canaux Google Analytics 4 (GA4), analysez des liens existants et exportez vos tableaux multi-canaux.",
        highlights: [
          "Assemble utm_source, utm_medium, utm_campaign, utm_content, utm_term et utm_id tout en préservant les paramètres existants et les ancres #section.",
          "Prédit le groupe de canaux GA4 (Paid Search, Paid Social, Email ou alerte Unassigned) avant la diffusion de vos campagnes.",
          "Extrait les champs de n'importe quel lien UTM existant et nettoie automatiquement les identifiants fbclid ou gclid.",
          "Génère un jeu de 5 canaux types en un clic avec copie en texte brut et export CSV compatible tableur."
        ]
      },
      ja: {
        summary: "標準的なUTMキャンペーン計測URLをブラウザ内で作成し、GA4のチャネル分類プレビュー、既存リンクからのパラメータ抽出、複数チャネル管理表の出力に対応します。",
        highlights: [
          "既存のクエリパラメータや #アンカー位置を維持したまま、utm_source・utm_medium・utm_campaign・utm_content・utm_term・utm_id を安全に付与します。",
          "配信前に Google Analytics 4 (GA4) のデフォルトチャネル分類（有料検索・有料ソーシャル・メール・未割り当て警告）を自動判定します。",
          "既存の長い計測URLを貼り付けて各項目を逆抽出し、fbclid や gclid などの不要なクリック識別子を整理できます。",
          "主要5チャネルのリンクを一括生成し、書式なしプレーンテキストコピーや文字化けしないCSV保存が可能です。"
        ]
      },
      pt: {
        summary: "Gere URLs rastreáveis com parâmetros UTM padronizados, confira a classificação de canais do Google Analytics 4 (GA4), extraia campos de links existentes e exporte planilhas.",
        highlights: [
          "Monta URLs limpas com utm_source, utm_medium, utm_campaign, utm_content, utm_term e utm_id preservando parâmetros originais e âncoras #seção.",
          "Prevê em tempo real o grupo de canais do GA4 (Paid Search, Paid Social, Email ou aviso de Unassigned).",
          "Extrai parâmetros de qualquer link rastreado existente e remove códigos externos como fbclid e gclid.",
          "Gera um pacote pronto para 5 canais em um clique com cópia em texto simples e download em CSV."
        ]
      },
      de: {
        summary: "Erstellen Sie standardisierte UTM-Tracking-URLs, prüfen Sie vorab die Google-Analytics-4-Kanalzuordnung, lesen Sie bestehende Links aus und exportieren Sie Kampagnenlisten.",
        highlights: [
          "Kombiniert utm_source, utm_medium, utm_campaign, utm_content, utm_term und utm_id unter Erhalt bestehender Parameter und #Abschnitts-Anker.",
          "Zeigt sofort die erwartete GA4-Standardkanalgruppe (Paid Search, Paid Social, Email oder Unassigned-Warnung) vor Kampagnenstart.",
          "Zerlegt bestehende Kampagnen-URLs in einzelne Felder und entfernt auf Wunsch Klick-IDs wie fbclid und gclid.",
          "Erzeugt per Klick ein 5-Kanal-Set zum Kopieren als reiner Text oder als Tabellen-CSV-Datei."
        ]
      }
    },
    en: `# UTM Link Builder & Campaign URL Parser Guide

## Overview

The **[UTM Link Builder & Campaign URL Parser](./utmBuilder/)** helps marketers, online store owners, newsletter writers, and creators build clean, consistent campaign tracking links without manual URL errors. When you share links across search ads, Instagram Reels, email newsletters, YouTube video descriptions, and partner posts, standard UTM parameters tell your analytics reports exactly which channel and creative brought converting visitors—while automatic hygiene rules and **Google Analytics 4 (GA4) channel checks** prevent messy or "Unassigned" data before you publish.

## Key Features

- **Complete 6-Field UTM Builder with Anchor & Parameter Safety**: Combines ` + "`utm_source`" + `, ` + "`utm_medium`" + `, ` + "`utm_campaign`" + `, ` + "`utm_content`" + `, ` + "`utm_term`" + `, and ` + "`utm_id`" + ` in standard order while keeping existing page parameters (such as ` + "`?category=shoes`" + `) and page anchors (such as ` + "`#deals`" + `) in the exact right position.
- **Live GA4 Channel Classification Check**: Evaluates your source, medium, and campaign name against Google Analytics 4 default channel rules and warns you immediately if a custom medium would fall into *Unassigned*.
- **Reverse UTM Link Inspector & Click-ID Cleaner**: Paste any long campaign link copied from an ad preview or social post to extract its fields for editing while automatically stripping stray external click trackers such as ` + "`fbclid`" + `, ` + "`gclid`" + `, ` + "`msclkid`" + `, and ` + "`igshid`" + `.
- **Multi-Channel Campaign Sheet & Plain-Text Export**: Save individual links or click **Generate 5-Channel Set** to produce standardized URLs for Google Ads, Naver Search, Instagram Paid, Email Newsletter, and YouTube in one step—ready to copy as plain text or download as a spreadsheet ` + "`.csv`" + `.

## Practical Real-World Examples

- **Comparing Two Instagram Reels Creatives in One Product Launch**: Suppose you run two short video hooks pointing to ` + "`https://shop-example.com/new-arrivals`" + `. Using the **Instagram Paid** preset sets ` + "`utm_source=instagram`" + ` and ` + "`utm_medium=paid_social`" + ` (so GA4 groups both cleanly under *Paid Social*), while setting ` + "`utm_campaign=spring_drop_2026`" + ` and changing ` + "`utm_content`" + ` between ` + "`reels_hook_a`" + ` and ` + "`reels_hook_b`" + ` shows which video drove more purchases.
- **Tracking Top Button vs. Footer Link in a Weekly Newsletter**: For an article at ` + "`https://shop-example.com/magazine/year-end-guide`" + `, set ` + "`utm_source=newsletter`" + `, ` + "`utm_medium=email`" + `, and ` + "`utm_campaign=weekly_digest_51`" + `. Create two rows in the campaign sheet—one with ` + "`utm_content=hero_cta_button`" + ` and another with ` + "`utm_content=bottom_text_link`" + `—to measure exact click placement performance.
- **Cleaning Up a Messy Shared Link Before Re-Sharing**: If a teammate sends you ` + "`https://shop-example.com/winter-sale?ref=home&fbclid=IwAR9x82&utm_source=FB_Ad#deals`" + `, paste it into **Inspect or Edit an Existing UTM Link**. The tool strips ` + "`fbclid`" + `, keeps ` + "`?ref=home`" + ` and ` + "`#deals`" + ` intact, normalizes uppercase and spaces, and outputs a clean link ready for your new channel.

## How to Use

1. Open the **[UTM Link Builder & Campaign URL Parser](./utmBuilder/)** and click one of the **Quick Samples** (*Search Ad Promo*, *Instagram Reels*, *Email Newsletter*, or *YouTube Creator*) to preview a complete link and GA4 badge right away.
2. Enter your **Destination Website URL** (if you omit ` + "`https://`" + `, it is added automatically) or paste an existing tracking link into the top **Extract Fields** box.
3. Click a **Channel Preset** or fill in **Traffic Source (` + "`utm_source`" + `)**, **Marketing Medium (` + "`utm_medium`" + `)**, and **Campaign Name (` + "`utm_campaign`" + `)**, plus optional ` + "`utm_content`" + `, ` + "`utm_term`" + `, and ` + "`utm_id`" + `.
4. Review the **GA4 Channel badge** and hygiene advice, then click **Copy Campaign URL**, **+ Add to List**, or **Generate 5-Channel Set** to export your tracking sheet as plain text or ` + "`.csv`" + `.

## Frequently Asked Questions

### What is the difference between utm_source and utm_medium?

Think of **utm_source** as *who* sent the visitor (the specific platform or sender, such as ` + "`google`" + `, ` + "`naver`" + `, ` + "`instagram`" + `, ` + "`youtube`" + `, or ` + "`newsletter`" + `) and **utm_medium** as *how* the link was delivered (the marketing channel type, such as ` + "`cpc`" + `, ` + "`paid_social`" + `, ` + "`social`" + `, ` + "`email`" + `, ` + "`banner`" + `, or ` + "`affiliate`" + `). Keeping these two roles distinct makes cross-channel comparisons effortless.

### Why does my campaign traffic show up as "Unassigned" in Google Analytics 4 (GA4)?

GA4 assigns traffic to default channels using strict medium naming rules. If you invent custom mediums like ` + "`utm_medium=insta_feed`" + ` or ` + "`utm_medium=kakao_event`" + `, GA4 cannot match them to a standard channel and drops those sessions into **Unassigned**. Use recognized mediums such as ` + "`cpc`" + ` (paid search), ` + "`paid_social`" + ` (paid social ads), ` + "`social`" + ` (organic social posts), ` + "`email`" + `, ` + "`video`" + `, ` + "`sms`" + `, ` + "`display`" + `, or ` + "`affiliate`" + `, and put placement details inside ` + "`utm_content`" + ` instead.

### Why should I force lowercase and replace spaces with underscores?

Analytics reports are case-sensitive: ` + "`utm_source=Instagram`" + `, ` + "`utm_source=instagram`" + `, and ` + "`utm_source=INSTAGRAM`" + ` appear as three separate rows, splitting your conversion totals. Raw spaces also turn into ` + "`%20`" + `, making links harder to read in messages. Enabling **Force lowercase values** and **Replace with ` + "`_`" + ` (underscore)** keeps every teammate's links uniform.

### Can I use UTM links on banners inside my own website?

Avoid putting UTM parameters on internal banners or navigation links within your own site. When a visitor arrives from an Instagram ad and then clicks an internal banner tagged with ` + "`utm_source=homepage_banner`" + `, the internal UTM overwrites their original Instagram attribution—making it impossible to see which external channel actually acquired the customer. Use UTMs exclusively for external traffic coming *into* your website.

## Privacy & Local Workflow

Every URL, campaign title, and exported CSV table is processed strictly inside your browser with no account login and no external transmission, keeping unreleased product launches and promotional plans completely private.`,
    ko: `# UTM 링크 빌더 & 캠페인 주소 생성기 사용 가이드

## 개요

**[UTM 링크 빌더 & 캠페인 주소 생성기](./utmBuilder/)**는 검색광고, 인스타그램·유튜브 홍보, 뉴스레터, 문자·메시지, 제휴 캠페인을 집행할 때 어떤 경로와 소재에서 실제 방문과 구매가 일어났는지 정확히 추적할 수 있도록 표준 UTM 주소를 만들어 주는 마케팅 생산성 도구입니다. 수작업으로 물음표(` + "`?`" + `)와 앰퍼샌드(` + "`&`" + `)를 이어 붙이다가 링크가 깨지거나 대소문자 혼용으로 통계가 쪼개지는 실수를 막아 주며, 배포 전에 **Google 애널리틱스 4(GA4) 예상 채널 분류**까지 미리 점검할 수 있습니다.

## 주요 기능

- **기존 파라미터·앵커 보존 6종 UTM 생성**: ` + "`utm_source`" + `(출처), ` + "`utm_medium`" + `(매체 방식), ` + "`utm_campaign`" + `(캠페인명), ` + "`utm_content`" + `(소재 구분), ` + "`utm_term`" + `(키워드·타깃), ` + "`utm_id`" + `(식별 코드)를 표준 순서로 결합하며, 원래 주소에 있던 ` + "`?ref=main`" + ` 같은 파라미터나 ` + "`#deals`" + ` 위치 이동 앵커도 깨지지 않게 보존합니다.
- **배포 전 GA4 기본 채널 분류 실시간 진단**: 입력한 출처와 매체 조합이 GA4 보고서에서 *유료 검색*, *유료 소셜*, *자연 소셜*, *이메일*, *자연 동영상* 중 어디로 집계되는지 즉시 보여 주고, *미할당(Unassigned)*으로 빠질 위험이 있는 비표준 매체명을 사전에 알려 줍니다.
- **기존 UTM 링크 역분석 및 불필요한 추적값 정리**: 이미 만들어진 긴 홍보 주소를 붙여넣으면 기본 주소와 UTM 항목을 칸별로 자동 분리해 수정할 수 있으며, SNS에서 링크를 복사할 때 따라붙는 ` + "`fbclid`" + `, ` + "`gclid`" + `, ` + "`igshid`" + ` 같은 외부 클릭 식별자를 깔끔하게 제거합니다.
- **5대 주요 채널 일괄 생성 및 관리표 내보내기**: 캠페인 하나를 여러 매체에 동시 진행할 때 클릭 한 번으로 구글·네이버 검색광고, 인스타그램 유료광고, 뉴스레터, 유튜브 설명란용 표준 링크 5종을 생성하고 서식 없는 순수 텍스트나 엑셀 호환 CSV 파일로 저장할 수 있습니다.

## 실전 활용 예시

- **인스타그램 릴스 광고 소재 A/B 테스트**: 신상품 페이지(` + "`https://shop-example.com/new-arrivals`" + `)로 연결되는 두 가지 짧은 영상 광고를 집행할 때 **인스타그램 유료광고** 프리셋(` + "`utm_source=instagram`" + `, ` + "`utm_medium=paid_social`" + `)을 선택하고, ` + "`utm_campaign=spring_launch_2026`" + `으로 맞춘 뒤 ` + "`utm_content`" + `만 각각 ` + "`reels_hook_a`" + `와 ` + "`reels_hook_b`" + `로 나누어 목록에 담으면 어떤 영상 도입부가 전환율이 높은지 한눈에 비교할 수 있습니다.
- **뉴스레터 상단 버튼 vs 하단 텍스트 링크 비교**: 주간 뉴스레터에서 같은 기획전 주소를 넣더라도 상단 메인 버튼에는 ` + "`utm_content=top_cta_button`" + `, 본문 하단 안내 문구에는 ` + "`utm_content=bottom_text_link`" + `를 부여하면 독자들이 어느 위치에서 가장 많이 클릭하는지 정확히 파악됩니다.
- **지저분하게 복사된 기존 홍보 링크 정리**: 메신저나 광고 미리보기에서 복사한 ` + "`https://shop-example.com/winter-sale?ref=home&fbclid=IwAR9x82&utm_source=Insta_Feed#deals`" + ` 주소를 상단 **항목 추출** 칸에 붙여넣으면 ` + "`fbclid`" + `는 자동 제거되고 ` + "`?ref=home`" + `과 ` + "`#deals`" + `는 안전하게 유지된 채 소문자·밑줄 규칙이 적용된 깨끗한 주소로 다시 뽑을 수 있습니다.

## 사용 방법

1. **[UTM 링크 빌더 & 캠페인 주소 생성기](./utmBuilder/)** 상단의 **빠른 샘플 체험**(*검색광고 프로모션*, *인스타그램·릴스 광고*, *뉴스레터·이메일 발송*, *유튜브·크리에이터 협업*) 버튼을 눌러 완성 주소와 GA4 채널 분류 배지를 먼저 확인해 보세요.
2. **도착 웹페이지 주소**를 입력하거나(` + "`https://`" + `를 생략해도 자동으로 보완됩니다), 기존에 쓰던 홍보 링크가 있다면 상단 분석 칸에 붙여넣고 **항목 추출**을 누릅니다.
3. **자주 쓰는 채널 프리셋**을 고르거나 **유입 출처(` + "`utm_source`" + `)**, **마케팅 매체 방식(` + "`utm_medium`" + `)**, **캠페인 이름(` + "`utm_campaign`" + `)** 및 필요한 선택 항목(` + "`utm_content`" + `, ` + "`utm_term`" + `, ` + "`utm_id`" + `)을 입력합니다.
4. 하단 결과 카드에서 **예상 GA4 분류**와 안내 메시지를 확인한 뒤 **캠페인 주소 복사**, **+ 목록에 담기**, 또는 **5대 주요 채널 일괄 생성**을 눌러 엑셀·시트용 표 데이터(텍스트 또는 CSV)로 내보냅니다.

## 자주 묻는 질문

### utm_source(출처)와 utm_medium(매체 방식)은 어떻게 구분해서 적나요?

**utm_source**에는 방문자를 보내 준 **구체적인 플랫폼·발송 주체**(` + "`google`" + `, ` + "`naver`" + `, ` + "`instagram`" + `, ` + "`youtube`" + `, ` + "`newsletter`" + `)를 적고, **utm_medium**에는 방문이 일어난 **마케팅 전달 방식**(` + "`cpc`" + `, ` + "`paid_social`" + `, ` + "`social`" + `, ` + "`email`" + `, ` + "`banner`" + `, ` + "`sms`" + `, ` + "`affiliate`" + `)을 적습니다. 두 항목에 똑같은 단어를 넣기보다 '어디서 + 어떤 방식으로'의 조합을 유지해야 채널별 효율 비교가 정확해집니다.

### GA4 보고서에서 광고 유입이 자꾸 '미할당(Unassigned)'으로 잡히는 이유는 무엇인가요?

GA4는 정해진 표준 매체 규칙에 따라 채널 그룹을 자동 분류합니다. 만약 ` + "`utm_medium=insta_ad`" + `나 ` + "`utm_medium=event_banner_1`" + `처럼 임의의 이름을 매체 칸에 적으면 GA4가 어떤 채널인지 판별하지 못해 **미할당(Unassigned)**으로 분류합니다. 매체 칸에는 ` + "`cpc`" + `(검색 클릭 광고), ` + "`paid_social`" + `(유료 SNS 광고), ` + "`social`" + `(프로필·자연 SNS), ` + "`email`" + `, ` + "`video`" + `, ` + "`banner`" + `, ` + "`sms`" + ` 같은 표준값을 쓰고, 세부 지면이나 배너 번호는 ` + "`utm_content`" + ` 칸에 적으세요.

### 왜 영문 소문자 통일과 밑줄(_) 변환을 켜 두는 것이 좋나요?

통계 도구는 대소문자를 서로 다른 글자로 인식합니다. 담당자마다 ` + "`Instagram`" + `, ` + "`instagram`" + `, ` + "`INSTAGRAM`" + `으로 다르게 적으면 같은 채널 성과가 세 줄로 쪼개져 합산하기 번거로워집니다. 또한 띄어쓰기를 그대로 두면 주소창에서 ` + "`%20`" + `으로 길어지므로, **영문 소문자로 자동 통일**과 **밑줄(` + "`_`" + `)로 자동 변환** 옵션을 켜 두면 팀 전체의 명명 규칙을 손쉽게 통일할 수 있습니다.

### 쇼핑몰·홈페이지 내부 메인 배너에도 UTM 링크를 걸어도 되나요?

자사 웹사이트 **내부에서 내부로 이동하는 배너나 메뉴에는 UTM을 걸지 않는 것**이 원칙입니다. 예를 들어 인스타그램 광고를 보고 들어온 고객이 메인 화면의 내부 기획전 배너(UTM이 붙은 링크)를 클릭하면, 최초 유입 공로였던 인스타그램 기록이 끊기고 '내부 배너 유입'으로 덮어써져 실제 광고 성과를 놓치게 됩니다. UTM은 항상 외부 채널에서 내 사이트로 들어오는 링크에만 사용하세요.

## 개인정보 및 안심 사용

입력하는 모든 도착 페이지 주소, 출시 전 프로모션 캠페인 이름, 일괄 생성한 링크 관리표는 사용자의 브라우저 안에서만 즉시 만들어지며 외부로 전송되거나 저장되지 않습니다.`
  },

  privacyMasker: {
    toolSummary: "Automatically detect and mask phone numbers, emails, national IDs, payment cards, bank accounts, IP addresses, and custom names in your browser before sharing documents or pasting into AI chats.",
    highlights: [
      "Detects domestic and international phone numbers, email addresses, resident/SSN IDs, Luhn-checked payment cards, bank accounts, and IPv4/IPv6 addresses automatically.",
      "Offers three masking styles: Partial Mask (010-****-5678), numbered AI Safe Tags ([EMAIL_1], [PHONE_1]), and Full Hide (********).",
      "Supports custom comma-separated names, company titles, and street addresses alongside four mask symbols (*, •, █, X).",
      "Generates a live detection audit table with plain-text export and 100% browser-only privacy."
    ],
    seoI18n: {
      zh: {
        summary: "在浏览器内自动识别并遮蔽电话号码、电子邮箱、身份证件号、银行卡、银行账号、IP 地址及自定义姓名，安全用于文档外发与 AI 提问。",
        highlights: [
          "自动识别国内外手机号、座机、电子邮箱、证件号码、信用卡/借记卡号、银行账户及 IPv4/IPv6 地址。",
          "提供三种脱敏模式：部分遮蔽（010-****-5678）、AI 安全编号标签（[EMAIL_1]、[PHONE_1]）与完全隐藏。",
          "支持按逗号添加自定义姓名、公司名或地址关键词，并可切换星号、圆点、方块或 X 符号。",
          "实时生成脱敏统计汇总表，支持一键纯文本复制与 TXT 下载，全程不向外部传输任何内容。"
        ]
      },
      hi: {
        summary: "दस्तावेज़ साझा करने या AI चैट में पेस्ट करने से पहले फ़ोन नंबर, ईमेल, पहचान संख्या, भुगतान कार्ड, बैंक खाते, IP पते और नाम तुरंत ब्राउज़र में मास्क करें।",
        highlights: [
          "फ़ोन व मोबाइल नंबर, ईमेल पते, पहचान/SSN नंबर, भुगतान कार्ड, बैंक खाते और IPv4/IPv6 पतों की स्वचालित पहचान करता है।",
          "तीन मास्किंग मोड उपलब्ध हैं: आंशिक मास्क (010-****-5678), क्रमांकित AI सुरक्षित टैग ([EMAIL_1]) और पूर्ण छिपाव।",
          "अल्पविराम से अलग करके कस्टम नाम, कंपनी या पते जोड़ने और 4 मास्क चिह्न (*, •, █, X) चुनने की सुविधा देता है।",
          "पहचाने गए आइटम की सारांश तालिका को सादे टेक्स्ट में कॉपी या .txt फ़ाइल में डाउनलोड करें।"
        ]
      },
      es: {
        summary: "Detecta y enmascara automáticamente teléfonos, correos, documentos de identidad, tarjetas, cuentas bancarias, direcciones IP y nombres propios en tu navegador antes de compartir textos o usar IA.",
        highlights: [
          "Reconoce números telefónicos nacionales e internacionales, correos, ID/SSN, tarjetas bancarias, cuentas y direcciones IPv4/IPv6.",
          "Tres estilos disponibles: Enmascarado parcial (010-****-5678), Etiquetas numeradas para IA ([EMAIL_1]) y Ocultación total.",
          "Permite añadir nombres, empresas o calles personalizadas separadas por comas con 4 símbolos (*, •, █, X).",
          "Genera una tabla resumen de auditoría lista para copiar en texto plano sin enviar ningún dato al exterior."
        ]
      },
      fr: {
        summary: "Détectez et masquez automatiquement numéros de téléphone, e-mails, identifiants nationaux, cartes, comptes bancaires, adresses IP et noms directement dans votre navigateur avant partage ou prompts IA.",
        highlights: [
          "Identifie téléphones nationaux et internationaux, e-mails, numéros d'identité/SSN, cartes bancaires, comptes et adresses IPv4/IPv6.",
          "Trois modes au choix : Masquage partiel (010-****-5678), Balises numérotées pour IA ([EMAIL_1]) et Masquage complet.",
          "Ajoutez vos propres noms, sociétés ou adresses séparés par des virgules et choisissez parmi 4 symboles (*, •, █, X).",
          "Tableau récapitulatif en temps réel copiable en texte brut, sans aucun transfert externe."
        ]
      },
      ja: {
        summary: "文書共有やAIチャットへの貼り付け前に、電話番号・メール・個人識別番号・カード番号・口座番号・IPアドレス・指定氏名をブラウザ内で自動検出して安全に伏せ字化します。",
        highlights: [
          "国内外の電話番号・携帯番号、メールアドレス、識別番号、カード番号、口座番号、IPv4/IPv6アドレスを自動判別します。",
          "一部伏せ字（010-****-5678）、文脈を保つAI用安全タグ（[EMAIL_1]・[PHONE_1]）、完全伏せ字の3モードに対応。",
          "カンマ区切りで氏名・社名・住所などの固有名詞を追加でき、4種類の伏せ字記号（*, •, █, X）を選べます。",
          "検出項目の集計表をプレーンテキストでコピーまたはTXT保存でき、外部へのデータ送信は一切ありません。"
        ]
      },
      pt: {
        summary: "Detecte e oculte automaticamente telefones, e-mails, documentos de identidade, cartões, contas bancárias, endereços IP e nomes no seu navegador antes de compartilhar documentos ou usar IA.",
        highlights: [
          "Reconhece telefones locais e internacionais, e-mails, registros de identidade, cartões, contas bancárias e IPs (IPv4/IPv6).",
          "Três modos práticos: Mascaramento parcial (010-****-5678), Tags numeradas para IA ([EMAIL_1]) e Ocultação total.",
          "Permite incluir nomes, empresas e endereços personalizados por vírgula com 4 opções de símbolo (*, •, █, X).",
          "Cria uma tabela de conferência copiável em texto simples com total privacidade no navegador."
        ]
      },
      de: {
        summary: "Erkennen und maskieren Sie Telefonnummern, E-Mails, Ausweisnummern, Zahlungskarten, Bankkonten, IP-Adressen und Eigennamen direkt im Browser vor dem Teilen oder für KI-Prompts.",
        highlights: [
          "Erkennt automatisch nationale und internationale Rufnummern, E-Mails, Ausweis-/ID-Nummern, Karten, Bankkonten sowie IPv4/IPv6-Adressen.",
          "Drei Modi: Teilmaskierung (010-****-5678), nummerierte KI-Platzhalter ([EMAIL_1], [PHONE_1]) und vollständige Schwärzung.",
          "Eigene Namen, Firmen oder Adressen lassen sich kommagetrennt ergänzen – inklusive 4 Maskensymbolen (*, •, █, X).",
          "Erstellt eine Live-Prüftabelle zum Kopieren als reiner Text ohne jegliche Datenübertragung nach außen."
        ]
      }
    },
    en: `# Personal Data & PII Masker Guide

## Overview

The **[Personal Data & PII Masker](./privacyMasker/)** automatically detects and redacts sensitive personal information—including phone numbers, email addresses, national ID numbers, credit and debit cards, bank account numbers, IP addresses, and custom names—directly inside your browser. Whether you are cleaning up customer support transcripts before pasting them into an AI assistant, sharing e-commerce refund sheets with partners, or publishing anonymized case studies, you can sanitize text in a single click without sending confidential records anywhere outside your device.

## Key Features

- **Multi-Category Personal Data Detection**: Automatically recognizes mobile and landline phone numbers (domestic and international formats), email addresses, resident registration and SSN numbers, payment card numbers (with checksum verification to avoid false matches on dates or order numbers), bank accounts, and IPv4/IPv6 network addresses.
- **Three Practical Redaction Modes**: Switch instantly between **Partial Mask** (` + "`010-****-5678`" + `, ` + "`ja******@example.com`" + `) for human verification, **AI Safe Tags** (` + "`[EMAIL_1]`" + `, ` + "`[PHONE_1]`" + `) that keep entity relationships intact for AI summarization, and **Full Hide** (` + "`********`" + ` / ` + "`████████`" + `) for strict public redaction.
- **Custom Name, Company & Address Filtering**: Add comma-separated people, client names, or street addresses so unstructured proper nouns are redacted alongside structured contact numbers.
- **Safe Audit Summary Table & Plain-Text Export**: Review total masked counts by category, inspect every masked item in a clean summary table (with original values hidden by default to prevent accidental exposure in screenshots), and copy plain text or download a ` + "`.txt`" + ` file.

## Practical Real-World Examples

- **Sanitizing Meeting Notes & Support Threads Before AI Prompts**: Suppose you want an AI chat assistant to summarize a long client email thread where ` + "`daniel.park@horizonretail.co`" + ` appears four times and ` + "`support.lead@ourteam.io`" + ` appears twice. Using **AI Safe Tags**, every instance of Daniel's email becomes ` + "`[EMAIL_1]`" + ` and your team's email becomes ` + "`[EMAIL_2]`" + `. The AI still understands who requested what, while zero real contact details leave your browser.
- **Sharing E-Commerce Order & Refund Logs Safely**: When forwarding a refund checklist containing ` + "`Phone: 010-3456-7890`" + `, ` + "`Card: 4532-8910-2345-6789`" + `, and ` + "`Account: 110-482-930124`" + ` to an external logistics partner, **Partial Mask** transforms them into ` + "`010-****-7890`" + `, ` + "`4532-****-****-6789`" + `, and ` + "`110-***-****24`" + `—leaving just enough trailing digits to match an order without exposing full credentials.
- **Redacting HR & Onboarding Checklists**: Before archiving sample payroll forms containing ` + "`920815-1234567`" + ` or ` + "`123-45-6789`" + `, partial masking converts them to industry-standard ` + "`920815-1******`" + ` and ` + "`***-**-6789`" + `, or **Full Hide** with the ` + "`█`" + ` block symbol blackens every character completely.

## How to Use

1. Open the **[Personal Data & PII Masker](./privacyMasker/)** and click one of the **Quick Samples** (*Order & Support Note*, *AI Prompt Cleanup*, *Applicant & Payroll*, or *Access & Payment Record*) to preview each masking style right away.
2. Choose your **Masking Style** (*Partial Mask*, *AI Safe Tags*, or *Full Hide*) and pick a **Mask Symbol** (` + "`*`" + `, ` + "`•`" + `, ` + "`█`" + `, or ` + "`X`" + `).
3. Check or uncheck the data categories you want to target, and optionally enter **Custom Names / Keywords** separated by commas (for example, ` + "`Jane Doe, Acme Corp, Suite 1402`" + `).
4. Paste your text into **Original Text**—the **Masked Result** and **Detected & Masked Items Summary** update immediately as you type. Click **Copy Masked Text**, **Download .txt**, or **Copy Table (Text)** when finished.

## Frequently Asked Questions

### Which masking mode should I choose before pasting text into an AI chat tool?

Choose **AI Safe Tags** (` + "`[EMAIL_1]`" + `, ` + "`[PHONE_1]`" + `, ` + "`[CUSTOM_1]`" + `). Unlike asterisks—which make every person and email look identical—numbered tags preserve who spoke to whom across multi-person conversations while removing 100% of the actual personal identifiers.

### Will order dates like 2026-12-18 or short order numbers get masked by mistake?

No. The detection engine checks calendar rules, prefix patterns, digit counts, and payment card checksums so normal dates (` + "`2026-12-18`" + `), timestamps (` + "`09:14:22`" + `), and short ticket numbers (` + "`#2026-8841`" + `) remain untouched while genuine phone numbers, IDs, cards, and bank accounts are masked accurately.

### How can I mask people's names, company names, or street addresses?

Because names and street addresses vary freely across languages, enter them in the **Custom Names / Keywords to Mask** box separated by commas (for example, ` + "`Jane Doe, Horizon Retail, 742 Evergreen Ave`" + `). Every matching occurrence is masked automatically in your chosen style.

### Why are original values hidden by default in the summary table at the bottom?

Hiding original values by default ensures you can safely take a screenshot of the audit summary or click **Copy Table (Text)** for compliance logs without accidentally pasting unmasked personal information into a spreadsheet or team chat. If you want to double-check a match on your screen, toggle **Show original values** at any time.

## Privacy & Safe Document Handling

All detection and redaction happen strictly inside your browser memory with no account login, no external requests, and no stored history—making it safe for confidential customer service, HR, legal, and business workflows.`,
    ko: `# 개인정보 마스킹 · 가리기 도구 사용 가이드

## 개요

**[개인정보 마스킹 · 가리기 도구](./privacyMasker/)**는 고객 상담 내역, 주문·환불 메모, 회의록, 인사 서류, 접속 기록 속에 포함된 전화번호, 이메일 주소, 주민등록번호, 카드번호, 계좌번호, IP 주소, 지정 이름·주소 키워드를 자동으로 찾아 안전하게 가려 주는 비식별화 웹 도구입니다. 생성형 AI에게 업무 문서를 요약·번역시키기 전이나 외부 협력사·블로그·사내 메신저에 자료를 공유하기 전에 민감한 정보를 클릭 한 번으로 깔끔하게 보호할 수 있습니다.

## 주요 기능

- **6대 핵심 개인정보 + 사용자 지정 단어 자동 감지**: 휴대폰·일반전화·대표번호·해외 전화번호, 이메일 주소, 주민등록번호·외국인등록번호, 신용·체크카드 번호, 은행 계좌번호, IPv4/IPv6 주소는 물론 쉼표로 입력한 고객명·회사명·상세주소까지 한 번에 찾아냅니다.
- **실무 목적별 3가지 마스킹 방식 지원**: 본인 확인용 끝자리를 남기는 **부분 가리기**(` + "`010-••••-7890`" + `, ` + "`920815-1••••••`" + `), AI 프롬프트 입력 시 대화 맥락을 유지하는 **AI 안전 태그**(` + "`[EMAIL_1]`" + `, ` + "`[PHONE_1]`" + `), 모든 글자를 빈틈없이 덮는 **전체 가리기**(` + "`████████`" + `)를 즉시 전환할 수 있습니다.
- **일반 날짜·주문번호 오탐 방지 설계**: 단순 숫자 나열이 아니라 번호 체계와 자릿수, 카드 검증 규칙을 함께 확인하므로 ` + "`2026-12-18`" + ` 같은 날짜나 ` + "`#2026-8841`" + ` 같은 짧은 주문번호는 건드리지 않고 실제 개인정보만 정확히 가립니다.
- **감지 내역 요약표 및 서식 없는 순수 텍스트 복사**: 항목별 마스킹 건수를 실시간 카운트로 보여주고, 하단 요약표를 엑셀·노션·점검 대장에 바로 붙여넣을 수 있도록 서식 없는 순수 텍스트 복사와 TXT 파일 저장을 지원합니다.

## 실전 활용 예시

- **생성형 AI에 회의록·고객 문의 요약 맡기기 전**: 거래처 담당자 이메일(` + "`seoyeon.kim@hanbitretail.co.kr`" + `)과 자사 담당자 이메일(` + "`sales.team@ourcompany.kr`" + `)이 여러 번 등장하는 메일 타래를 **AI 안전 태그** 모드로 변환하면 각각 ` + "`[EMAIL_1]`" + `, ` + "`[EMAIL_2]`" + `로 일관되게 치환됩니다. 실제 개인정보는 전혀 노출하지 않으면서도 누가 누구에게 무엇을 요청했는지 AI가 맥락을 정확하게 파악할 수 있습니다.
- **쇼핑몰 CS · 환불 내역 외부 공유**: 택배사나 정산 담당자에게 ` + "`010-3456-7890`" + `, ` + "`110-482-930124`" + `, ` + "`4532-8910-2345-6789`" + `가 적힌 메모를 전달할 때 **부분 가리기**를 선택하면 ` + "`010-****-7890`" + `, ` + "`110-***-****24`" + `, ` + "`4532-****-****-6789`" + `로 변환되어 대조 작업에 필요한 최소 식별 자리만 남기고 안전하게 전달할 수 있습니다.
- **블로그 후기·강의 자료·사례집 발간**: 실제 상담 사례나 시스템 점검 기록을 캡처·게시할 때 **전체 가리기**와 블록 기호(` + "`█`" + `)를 선택하면 문서 인쇄물에서 검은 마커로 칠한 것처럼 모든 민감 정보가 깔끔하게 비식별화됩니다.

## 사용 방법

1. **[개인정보 마스킹 · 가리기 도구](./privacyMasker/)** 상단의 **빠른 샘플 체험**(*고객 주문·CS 상담*, *AI 질문용 비식별화*, *인사·급여 서류 점검*, *접속·결제 기록*) 버튼을 눌러 방식별 변환 결과를 먼저 확인해 보세요.
2. 용도에 맞춰 **마스킹 방식**(*부분 가리기*, *AI 안전 태그*, *전체 가리기*)과 **가림 기호**(` + "`*`" + `, ` + "`•`" + `, ` + "`█`" + `, ` + "`X`" + `)를 선택합니다.
3. 자동 감지할 항목 체크박스를 확인하고, 함께 가리고 싶은 성명·회사명·주소 키워드가 있다면 **추가로 가릴 이름 · 회사명 · 주소 키워드** 입력칸에 쉼표(\`,\`)로 구분해 적습니다.
4. **원본 텍스트** 칸에 문서를 붙여넣으면 오른쪽 **마스킹 결과**와 하단 요약표가 실시간으로 완성됩니다. **마스킹 결과 복사** 또는 **TXT 파일 저장** 버튼을 눌러 바로 활용하세요.

## 자주 묻는 질문

### AI 챗봇에 업무 문서를 붙여넣을 때는 어떤 마스킹 방식이 가장 좋나요?

**AI 안전 태그 (` + "`[EMAIL_1]`" + `, ` + "`[PHONE_1]`" + `, ` + "`[CUSTOM_1]`" + `)** 방식을 추천합니다. 모든 이름과 연락처를 똑같은 별표(` + "`****`" + `)로만 덮으면 여러 명이 등장하는 대화록이나 거래 내역에서 인물을 구분하기 어렵지만, 번호가 붙은 태그 방식은 동일 인물·동일 연락처에 같은 번호를 부여해 요약·분석 품질을 그대로 유지해 줍니다.

### 문서 안의 날짜(2026-12-18)나 시간, 금액까지 잘못 가려지지는 않나요?

잘못 가려지지 않습니다. 전화번호 국번 체계, 주민등록번호 월·일 유효성, 카드번호 검증 규칙, 계좌번호 자릿수 기준을 구분해 판별하므로 일반 날짜(` + "`2026-12-18`" + `), 시각(` + "`09:14:22`" + `), 일반 금액이나 짧은 접수번호는 원본 그대로 보존됩니다.

### 사람 이름이나 아파트 동·호수, 회사명도 한꺼번에 가릴 수 있나요?

네, 가능합니다. **추가로 가릴 이름 · 회사명 · 주소 키워드** 칸에 ` + "`홍길동, 한빛커머스, 테헤란로 152`" + `처럼 쉼표로 구분해 입력하면 본문 전체에서 해당 단어를 모두 찾아 부분 가리기(` + "`홍*동`" + `), AI 태그(` + "`[CUSTOM_1]`" + `), 전체 가리기(` + "`***`" + `) 중 선택한 방식으로 즉시 변환합니다.

### 하단 요약표에서 원본 값이 기본적으로 숨겨져 있는 이유는 무엇인가요?

마스킹 작업 후 화면을 바로 캡처하거나 **표 데이터 복사** 버튼을 눌러 메신저·엑셀에 붙여넣을 때 실수로 원본 개인정보가 함께 유출되는 것을 막기 위한 안전장치입니다. 화면에서 원본과 변환 결과를 나란히 대조하고 싶을 때만 **표에 원본 값 표시** 체크박스를 켜서 확인하세요.

## 개인정보 및 안심 사용

입력하거나 붙여넣은 모든 문서 내용과 개인정보는 사용자의 브라우저 안에서만 즉시 변환되며 외부로 전송되거나 별도로 저장되지 않으므로 민감한 고객 상담 및 사내 문서 작업에도 안심하고 사용할 수 있습니다.`
  },

  colorContrastChecker: {
    toolSummary: "Verify WCAG 2.1 AA and AAA contrast ratios between text and background colors, auto-fix low-contrast pairs in one click, preview live readability, and build a 50–900 accessible color palette.",
    highlights: [
      "Evaluates exact WCAG 2.1 contrast ratios (1:1 to 21:1) against Normal Text AA (4.5:1), AAA (7.0:1), Large Text (3.0:1), and UI Components & Icons (3.0:1).",
      "Provides one-click Auto-Fix suggestions that preserve your original hue and saturation while meeting AA or AAA readability targets.",
      "Includes a live headline, body copy, badge, and button readability preview plus harmonious companion colors.",
      "Generates a 10-step tint and shade scale (50–900) with contrast ratios against white, dark, and your chosen background."
    ],
    seoI18n: {
      zh: {
        summary: "实时检测文字与背景配色的 WCAG 2.1 AA/AAA 对比度，一键自动修正低对比度颜色，并生成 50–900 十级无障碍调色板。",
        highlights: [
          "精准计算 1:1 至 21:1 对比度，同步判定常规正文 AA (4.5:1)、AAA (7.0:1)、大字号标题与界面按钮图标 (3.0:1) 标准。",
          "智能保持原有色相与饱和度，一键微调文字或背景亮度即可达到无障碍阅读要求。",
          "内置标题、正文、徽章与按钮实时预览，以及互补色、邻近色与三角色搭配推荐。",
          "自动生成 50–900 十级明暗色阶及对比度参考表，支持纯文本一键复制。"
        ]
      },
      hi: {
        summary: "टेक्स्ट और बैकग्राउंड रंगों के बीच WCAG 2.1 AA और AAA कंट्रास्ट अनुपात जांचें, कम कंट्रास्ट को एक क्लिक में सुधारें और 50–900 शेड पैलेट बनाएं।",
        highlights: [
          "सामान्य टेक्स्ट AA (4.5:1), AAA (7.0:1), बड़े शीर्षक (3.0:1) और बटन/आइकन (3.0:1) मानकों की सटीक जांच करता है।",
          "मूल रंग टोन बनाए रखते हुए AA या AAA पठनीयता पूरी करने के लिए वन-क्लिक ऑटो-फ़िक्स सुझाव देता है।",
          "शीर्षक, पैराग्राफ, बैज और बटन का लाइव पठनीयता प्रीव्यू और मेल खाते रंग दिखाता है।",
          "सफ़ेद, गहरे और वर्तमान बैकग्राउंड के साथ कंट्रास्ट तालिका सहित 50–900 का 10-चरणीय पैलेट बनाता है।"
        ]
      },
      es: {
        summary: "Comprueba la relación de contraste WCAG 2.1 AA y AAA entre texto y fondo, corrige combinaciones de bajo contraste en un clic y genera una paleta accesible 50–900.",
        highlights: [
          "Evalúa al instante el contraste exacto (1:1 a 21:1) para texto normal AA (4.5:1), AAA (7.0:1), titulares grandes (3.0:1) e iconos o botones (3.0:1).",
          "Ofrece sugerencias automáticas en un clic que conservan el matiz original mientras alcanzan los niveles AA o AAA.",
          "Incluye vista previa en vivo de titulares, párrafos y botones junto con armonías complementarias, análogas y triádicas.",
          "Genera una escala de 10 tonos (50–900) con tabla de contraste lista para copiar en texto plano."
        ]
      },
      fr: {
        summary: "Vérifiez le ratio de contraste WCAG 2.1 AA et AAA entre le texte et l'arrière-plan, corrigez les couleurs faibles en un clic et générez une palette accessible 50–900.",
        highlights: [
          "Calcule le ratio exact (1:1 à 21:1) pour le texte courant AA (4.5:1), AAA (7.0:1), les grands titres (3.0:1) et les boutons ou icônes (3.0:1).",
          "Propose des corrections automatiques en un clic qui préservent la teinte d'origine tout en validant AA ou AAA.",
          "Affiche un aperçu en direct des titres, paragraphes et boutons ainsi que 5 harmonies chromatiques.",
          "Génère une gamme de 10 nuances (50–900) avec tableau de contraste copiable en texte brut."
        ]
      },
      ja: {
        summary: "文字色と背景色のWCAG 2.1 AA/AAAコントラスト比を即座に判定し、低コントラスト配色のワンクリック自動補正と50〜900の10段階パレット生成を行えます。",
        highlights: [
          "通常テキストAA (4.5:1)・AAA (7.0:1)・見出し大文字 (3.0:1)・ボタンやアイコン (3.0:1) の合否をリアルタイム判定します。",
          "元の色味（色相・彩度）を保ったまま基準をクリアする最も近い色へワンクリックで自動補正できます。",
          "見出し・本文・バッジ・ボタンの視認性プレビューと補色・類似色・トライアド配色を同時に確認できます。",
          "白・濃色・現在の背景とのコントラスト比一覧付きの10段階（50〜900）パレットを生成し、プレーンテキストでコピーできます。"
        ]
      },
      pt: {
        summary: "Verifique a taxa de contraste WCAG 2.1 AA e AAA entre texto e fundo, corrija combinações fracas em um clique e gere uma paleta acessível de 50 a 900.",
        highlights: [
          "Avalia a taxa exata (1:1 a 21:1) para texto normal AA (4.5:1), AAA (7.0:1), títulos grandes (3.0:1) e botões ou ícones (3.0:1).",
          "Sugere ajustes automáticos em um clique mantendo o matiz original para atingir AA ou AAA.",
          "Inclui pré-visualização ao vivo de títulos, parágrafos e botões, além de harmonias complementares e análogas.",
          "Gera uma escala de 10 tons (50–900) com tabela de contraste pronta para cópia em texto simples."
        ]
      },
      de: {
        summary: "Prüfen Sie das WCAG-2.1-Kontrastverhältnis (AA und AAA) zwischen Text und Hintergrund, korrigieren Sie schwache Kontraste per Klick und erstellen Sie eine 50–900-Farbpalette.",
        highlights: [
          "Berechnet das exakte Kontrastverhältnis (1:1 bis 21:1) für Fließtext AA (4.5:1), AAA (7.0:1), große Überschriften (3.0:1) sowie Buttons und Icons (3.0:1).",
          "Ein-Klick-Autokorrektur findet den nächstgelegenen barrierefreien Farbton bei gleichem Farbcharakter.",
          "Bietet eine Live-Lesbarkeitsvorschau für Überschriften, Text und Buttons sowie harmonische Begleitfarben.",
          "Erstellt eine 10-stufige Farbpalette (50–900) inklusive Kontrasttabelle zum Kopieren als reiner Text."
        ]
      }
    },
    en: `# Color Contrast & Palette Checker Guide

## Overview

The **[Color Contrast & Palette Checker](./colorContrastChecker/)** measures readability between any text (or icon) color and background color according to international **WCAG 2.1 accessibility standards**. Designers, marketers, presentation creators, and content editors can verify AA and AAA pass status in real time, fix low-contrast brand colors with a single click, and generate a complete 10-step (` + "`50`" + ` to ` + "`900`" + `) tint and shade palette.

## Key Features

- **Real-Time WCAG 2.1 AA & AAA Evaluation**: Calculates relative luminance and exact contrast ratio from ` + "`1.00 : 1`" + ` to ` + "`21.00 : 1`" + ` across five practical benchmarks—Normal Text AA (` + "`4.5:1`" + `), Normal Text AAA (` + "`7.0:1`" + `), Large Text AA (` + "`3.0:1`" + `), Large Text AAA (` + "`4.5:1`" + `), and UI Components & Icons (` + "`3.0:1`" + `).
- **One-Click Smart Auto-Fix**: Preserves your original color hue and saturation while finding the closest lightness level on either the text or background that satisfies ` + "`4.5:1`" + ` (AA) or ` + "`7.0:1`" + ` (AAA).
- **Live Readability Preview & Lightness Sliders**: Scrub foreground or background lightness smoothly and preview how badges, headlines, body paragraphs, filled buttons, and outline buttons look together before finalizing your layout.
- **Color Harmonies & 50–900 Shade Scale**: Generates Complementary, Analogous, and Triadic companion colors alongside a 10-step tint and shade scale (` + "`50–900`" + `) complete with recommended text colors and plain-text table export.

## Practical Real-World Examples

- **Fixing Muted Caption Text on Light Cards**: Suppose a clean card uses a soft slate caption ` + "`#94A3B8`" + ` on an off-white surface ` + "`#F8FAFC`" + `. Its contrast is only ` + "`2.45 : 1`" + `, making small text washed out on mobile screens. Clicking **Fix Text for AA** darkens the slate along the exact same cool-blue hue to ` + "`#607591`" + ` (` + "`4.51 : 1`" + `), keeping the subtle aesthetic while passing body-copy readability.
- **Choosing White vs. Dark Text on Brand Buttons**: A bright emerald badge background ` + "`#ECFDF5`" + ` paired with deep forest text ` + "`#065F46`" + ` achieves ` + "`7.29 : 1`" + ` (AAA Pass), whereas placing white text on a mid-tone green often drops below ` + "`3.0 : 1`" + `.
- **Comfortable Dark Mode Interfaces**: Instead of harsh pure white on pitch black (` + "`21.00 : 1`" + `, which can cause halation glare in dark rooms), pairing soft ice text ` + "`#F8FAFC`" + ` with deep navy ` + "`#0F172A`" + ` delivers a crisp, comfortable ` + "`17.06 : 1`" + ` AAA rating.

## How to Use

1. Open the **[Color Contrast & Palette Checker](./colorContrastChecker/)** and click one of the **Quick Samples** (such as *Brand Blue*, *Dark Mode*, or *Low Contrast*) to explore live results immediately.
2. Pick or type your **Text / Icon Color** and **Background Color** in HEX (` + "`#1D4ED8`" + ` or ` + "`#36F`" + `), RGB (` + "`rgb(29, 78, 216)`" + `), or HSL (` + "`hsl(224, 76%, 48%)`" + `).
3. Check the **Contrast Ratio** hero box and the five pass/fail badges. If any target fails, click one of the **Smart Accessible Color Suggestions** to auto-adjust text or background lightness.
4. Scroll down to copy companion harmony swatches, the **50–900 HEX list**, or the **Palette Contrast Reference Table** as clean plain text for your design guide or slide deck.

## Frequently Asked Questions

### What is the difference between WCAG AA (4.5:1) and AAA (7.0:1)?

**WCAG AA (4.5:1)** is the standard requirement for everyday websites, mobile apps, e-commerce product pages, and public digital documents so people with moderate vision loss or glare on outdoor screens can read comfortably. **WCAG AAA (7.0:1)** is the enhanced level recommended for long-form articles, healthcare or financial notices, and reading-heavy interfaces.

### Why do large headlines and icons only require a 3.0:1 contrast ratio?

Wider strokes and larger letterforms are significantly easier for the human eye to distinguish. Under WCAG guidelines, text that is at least **18pt (24px)** regular weight—or **14pt (about 18.66px) bold**—along with button borders, form outlines, and meaningful icons passes AA at **3.0:1** or higher.

### Why does white text sometimes fail contrast checks on vibrant orange, yellow, or lime buttons?

Human eyes perceive yellow and green wavelengths as much brighter than blue or purple at the same saturation. Because bright orange, amber, and lime backgrounds already have high relative luminance, pure white text lacks luminance separation; switching the button label to deep charcoal (` + "`#111827`" + `) or darkening the button shade to step ` + "`700`" + ` solves the issue immediately.

### How do I use the 50–900 tint and shade palette in real projects?

Light steps (` + "`50`" + ` and ` + "`100`" + `) work best for subtle callout backgrounds and hover highlights, mid-tones (` + "`500`" + ` and ` + "`600`" + `) work well for primary brand accents and borders, and dark steps (` + "`700`" + ` through ` + "`900`" + `) provide accessible text colors that harmonize naturally with the lighter surfaces.

## Privacy & Instant Design Workflow

All color conversions, contrast evaluations, and palette tables are generated directly inside your browser with no account sign-up and no external data transfer.`,
    ko: `# 색상 명도 대비 검사기 & 팔레트 생성기 사용 가이드

## 개요

**[색상 명도 대비 검사기 & 팔레트 생성기](./colorContrastChecker/)**는 글자색(또는 아이콘 색상)과 배경색 사이의 밝기 차이를 국제 웹 접근성 및 한국형 웹 콘텐츠 접근성 지침(KWCAG) 기준에 맞춰 즉시 측정해 주는 배색·가독성 점검 도구입니다. 상세페이지, 카드뉴스, 프레젠테이션 발표 자료, 웹사이트 및 모바일 화면을 디자인할 때 명도 대비 미달 색상을 클릭 한 번으로 자동 보정하고, 기준 색상에서 파생된 10단계(` + "`50~900`" + `) 명암 팔레트까지 한 화면에서 완성할 수 있습니다.

## 주요 기능

- **WCAG AA · AAA 5종 가독성 기준 실시간 판정**: 글자색과 배경색의 상대 휘도를 계산해 ` + "`1.00 : 1`" + `부터 ` + "`21.00 : 1`" + `까지의 정확한 명도 대비율을 산출하고, 일반 본문(AA ` + "`4.5:1`" + ` / AAA ` + "`7.0:1`" + `), 큰 글자·제목(AA ` + "`3.0:1`" + ` / AAA ` + "`4.5:1`" + `), 버튼·테두리·아이콘(AA ` + "`3.0:1`" + `) 통과 여부를 한눈에 보여줍니다.
- **색감을 유지하는 원클릭 자동 보정**: 대비율이 기준에 못 미칠 때 원래 브랜드 색상의 색조와 채도는 그대로 유지하면서 밝기만 미세 조정해 AA(` + "`4.5:1`" + `) 또는 AAA(` + "`7.0:1`" + `)를 통과하는 가장 가까운 글자색·배경색을 즉시 제안합니다.
- **실제 화면 가독성 미리보기 및 밝기 슬라이더**: 배지, 큰 제목, 본문 문단, 채움 버튼, 테두리 버튼이 실제 화면에서 얼마나 또렷하게 읽히는지 실시간으로 확인하고 밝기 슬라이더로 직관적인 미세 조정이 가능합니다.
- **조화 배색 추천 및 10단계(50~900) 팔레트 표 복사**: 보색·유사색·삼각 배색 추천과 함께 ` + "`50`" + `부터 ` + "`900`" + `까지 10단계 명암 팔레트 및 흰색·먹색·현재 배경 대비표를 생성하며, 서식 없는 순수 텍스트로 깔끔하게 복사할 수 있습니다.

## 실전 활용 예시

- **흐릿한 보조 설명 문구 보정하기**: 밝은 회백색 카드 배경(` + "`#F8FAFC`" + `) 위에 연한 회청색 보조 문구(` + "`#94A3B8`" + `)를 올리면 대비율이 ` + "`2.45 : 1`" + `에 그쳐 스마트폰 야외 화면이나 빔프로젝터에서 글자가 흐릿하게 보입니다. 이때 **글자색 AA 보정** 버튼을 누르면 같은 차분한 블루그레이 톤을 유지한 ` + "`#607591`" + `(` + "`4.51 : 1`" + `)로 자동 조정되어 디자인 분위기와 가독성을 동시에 살릴 수 있습니다.
- **강조 배지 및 쇼핑몰 상세페이지 포인트 배색**: 연한 에메랄드 민트 배경(` + "`#ECFDF5`" + `)에 진한 딥그린 글자(` + "`#065F46`" + `)를 조합하면 ` + "`7.29 : 1`" + `(AAA 최우수 통과)의 선명한 대비를 확보해 할인 혜택이나 핵심 안내 배지를 눈에 띄게 전달할 수 있습니다.
- **눈이 편안한 다크 모드 화면 구성**: 완전한 순수 검정(` + "`#000000`" + `) 위에 순수 흰색(` + "`#FFFFFF`" + `)을 쓰면 대비가 ` + "`21.00 : 1`" + `로 지나치게 강해 어두운 곳에서 눈부심(번짐 현상)이 생길 수 있습니다. 짙은 네이비 배경(` + "`#0F172A`" + `)과 부드러운 밝은 회백색 글자(` + "`#F8FAFC`" + `)를 조합하면 ` + "`17.06 : 1`" + `로 AAA 기준을 넉넉히 통과하면서도 훨씬 고급스럽고 편안한 화면을 만들 수 있습니다.

## 사용 방법

1. **[색상 명도 대비 검사기 & 팔레트 생성기](./colorContrastChecker/)** 상단의 **빠른 샘플 체험** 버튼(*브랜드 블루*, *다크 모드*, *저대비 예시* 등)을 눌러 실제 판정 결과와 미리보기 변화를 먼저 체험해 보세요.
2. 컬러 피커로 색상을 고르거나 **글자 · 아이콘 색상**과 **배경 색상** 입력칸에 HEX(` + "`#1D4ED8`" + `, ` + "`#36F`" + `), RGB(` + "`rgb(29, 78, 216)`" + `), HSL 코드를 입력합니다.
3. 가운데 **명도 대비율** 점수와 항목별 통과/미달 배지를 확인하고, 기준 미달 항목이 있다면 **기준 충족 색상 원클릭 자동 보정** 버튼을 눌러 즉시 해결합니다.
4. 하단에서 어울리는 조화 배색과 **10단계 명암 팔레트(50~900)** 색상을 클릭해 복사하거나 **표 데이터 복사** 버튼으로 엑셀·노션·디자인 가이드 문서에 붙여넣으세요.

## 자주 묻는 질문

### 일반 본문 기준인 4.5:1(AA)과 7.0:1(AAA) 중 어느 기준을 맞춰야 하나요?

일반적인 웹사이트, 모바일 앱, 쇼핑몰 상세페이지, 공공기관 및 기업 디지털 문서의 표준 본문 가독성 기준은 **4.5 : 1 이상(AA)** 입니다. 전자책, 뉴스 기사, 약관·금융 안내문처럼 긴 글을 오래 읽어야 하거나 저시력·고령층 배려가 특히 중요한 화면이라면 **7.0 : 1 이상(AAA)** 을 권장합니다.

### 큰 제목이나 버튼·아이콘은 왜 3.0:1 이상이면 통과인가요?

글자 크기가 크고 획이 굵을수록 사람의 눈이 형태를 훨씬 쉽게 구별할 수 있기 때문입니다. 국제 기준상 일반 굵기 **18pt(24px) 이상**이거나 굵은 글씨(Bold) **14pt(약 18.7px) 이상**인 제목, 그리고 버튼 외곽선·입력창 테두리·차트 막대·아이콘 같은 시각 요소는 **3.0 : 1 이상**이면 AA 기준을 충족합니다.

### 주황색·노란색·연두색 버튼 위에 흰색 글자를 쓰면 왜 잘 안 보이나요?

사람의 눈은 같은 채도라도 파란색이나 보라색보다 노란색·연두색·밝은 주황색을 훨씬 밝게 인식합니다. 배경 자체가 이미 밝은 상태로 계산되기 때문에 흰색 글자를 올리면 명도 차이가 부족해집니다. 이럴 때는 버튼 배경을 팔레트의 ` + "`700~800`" + ` 단계로 한 톤 깊게 낮추거나, 글자색을 진한 먹색(` + "`#111827`" + `)으로 바꾸면 가독성이 즉시 살아납니다.

### 50부터 900까지의 10단계 팔레트는 실무에서 어떻게 나누어 쓰나요?

가장 밝은 ` + "`50~100`" + ` 단계는 알림 박스나 카드 배경색으로, ` + "`200~300`" + ` 단계는 구분선과 선택 강조 테두리로, 중심이 되는 ` + "`500~600`" + ` 단계는 대표 브랜드 강조색으로, 어두운 ` + "`700~900`" + ` 단계는 밝은 배경 위에 올리는 제목·본문 글자색으로 활용하면 전체 화면에 통일감 있고 안정적인 배색 체계를 구축할 수 있습니다.

## 개인정보 및 안심 사용

입력하거나 선택한 모든 브랜드 색상 코드와 팔레트 정보는 사용자의 브라우저 안에서만 즉시 계산되며 외부로 전송되거나 저장되지 않으므로 미공개 디자인 시안 작업에도 안심하고 활용할 수 있습니다.`
  },

  severancePayCalculator: {
    toolSummary: "Calculate statutory 30-day average wage severance pay or custom tenure-multiplier packages from service dates, final 3-month wages, annual bonus, leave payout, and estimated tax.",
    highlights: [
      "Computes exact service days, 3-month calendar days, daily average wage, and ordinary daily wage floor adjustments automatically.",
      "Supports both Statutory 30-Day Average Wage mode and Custom Weeks/Months-per-Year severance package simulations.",
      "Generates a multi-year tenure projection table with one-click plain-text copying for retirement and career planning."
    ],
    en: `# Severance Pay & Gratuity Calculator Guide

## Overview

The **[Severance Pay & Gratuity Calculator](./severancePayCalculator/)** helps employees, job changers, and HR planners estimate end-of-service lump-sum payouts before resignation, retirement, or severance negotiation. Depending on your employment system or company policy, you can switch between the **30-Day Average Wage (Statutory)** method and a **Tenure Multiplier (Global / Package)** formula measured in weeks or months of pay per year of service.

## Key Features

- **Exact Calendar Day & 3-Month Window Calculation**: Enter your hire date and separation date (the day after your final workday) to compute exact total service days and the exact calendar days (89 to 92 days) in your final three months automatically.
- **Bonus, Leave Payout & Ordinary Wage Floor**: Add one-quarter (3/12) of your annual bonus and unused annual leave payout into the three-month wage base, and optionally enter your daily ordinary wage so the higher daily rate is applied automatically.
- **Custom Severance Package Simulator**: Model corporate layoff or voluntary retirement packages such as two weeks of salary per year of service or one month per year plus additional fixed base months.
- **After-Tax Estimate & Tenure Projection Table**: Preview estimated net payout after withholding or zero-tax pension account rollover, compare projected severance from 1 to 20 years of tenure, and copy clean plain-text summaries.

## How to Use

1. Open the **[Severance Pay & Gratuity Calculator](./severancePayCalculator/)** and choose **30-Day Average Wage (Statutory)** or **Tenure Multiplier (Global / Package)**.
2. Set your **Start Date** and **Separation Date**, or click a **Quick Tenure** button (1, 2, 3, 5, or 10 years).
3. Enter your **Monthly Pre-Tax Salary** (or switch to **Exact 3-Month Total** if your recent monthly payslips varied), along with any **Annual Bonus** and **Annual Unused Leave Payout**.
4. Adjust the **Estimated Severance Tax Rate (%)**—or select **0%** if rolling the payout directly into a tax-deferred retirement account—and review your gross payout, net payout, and multi-year projection table.

## Frequently Asked Questions

### Why does the exact separation month slightly change the daily average wage?

Daily average wage divides your three-month total earnings by the actual number of calendar days in those three months (between 89 and 92 days). Separating right after a shorter three-month calendar window yields a slightly higher daily average wage for the same monthly salary.

### When is the daily ordinary wage used instead of the daily average wage?

If unpaid leave, reduced hours, or lower recent earnings cause your three-month daily average wage to drop below your regular contractual daily ordinary wage, labor standards protect you by applying the higher daily ordinary wage as the calculation floor.

## Privacy & Instant Calculation

All employment dates, salary figures, and severance simulations remain completely private inside your browser with no sign-up or external transmission.`,
    ko: `# 퇴직금·평균임금 계산기 사용 가이드

## 개요

**[퇴직금·평균임금 계산기](./severancePayCalculator/)**는 퇴사·이직·정년퇴직·희망퇴직을 앞두고 입사일과 퇴직일, 최근 3개월 급여, 연간 상여금, 연차수당을 바탕으로 1일 평균임금과 세전·세후 예상 퇴직금을 한눈에 확인하는 급여·노무 계산 도구입니다. 법정 30일분 평균임금 방식은 물론 근속연수별 지급 배수와 추가 위로금을 더하는 희망퇴직·해외 퇴직 패키지 방식까지 함께 비교할 수 있습니다.

## 주요 기능

- **재직일수 및 퇴직 전 3개월 일수 자동 산정**: 입사일과 퇴직일(마지막 근무일 다음날)을 선택하거나 1년·2년·3년·5년·10년 빠른 선택 버튼을 누르면 총 재직일수와 퇴직 직전 3개월 역력 일수(89~92일)를 정확하게 계산합니다.
- **상여금·연차수당 3/12 반영 및 통상임금 보정**: 연간 상여금 총액과 전년도 미사용 연차수당의 3/12을 3개월 임금 총액에 자동 합산하며, 1일 평균임금이 1일 통상임금보다 낮을 때 통상임금을 우선 적용하는 보정 기준까지 지원합니다.
- **근속연수 배수 · 희망퇴직 위로금 시뮬레이션**: 근속 1년당 N개월 또는 N주 급여에 추가 고정 위로금 개월 수를 더하는 별도 모드를 제공해 명예·희망퇴직 조건이나 외국계 기업 퇴직 패키지를 손쉽게 시뮬레이션할 수 있습니다.
- **세후 실수령 추정 및 근속연수별 비교표 복사**: 개인형 퇴직연금(IRP) 과세이연(0%) 또는 예상 퇴직소득세율을 반영한 세후 수령액을 확인하고, 1년~20년 근속 시 퇴직금 비교표를 서식 없는 순수 텍스트로 복사할 수 있습니다.

## 사용 방법

1. **[퇴직금·평균임금 계산기](./severancePayCalculator/)** 상단에서 **평균임금 기준 법정 퇴직금** 또는 **근속연수 배수 · 희망퇴직 계산** 탭을 선택합니다.
2. **입사일**과 **퇴직일(마지막 근무일 다음날)**을 지정하거나 근속기간 빠른 선택 버튼을 누릅니다.
3. **세전 월 급여**(또는 최근 3개월 급여가 달랐다면 **최근 3개월 급여 합계 직접 입력**)와 **연간 상여금**, **연차수당**을 입력합니다.
4. 필요 시 **1일 통상임금**과 **예상 세금·공제율(%)**을 조정한 뒤 상단 요약 카드와 하단 근속연수별 비교표를 확인하세요.

## 자주 묻는 질문

### 퇴직일은 마지막 출근일로 입력하나요, 그다음 날로 입력하나요?

퇴직금 산정 시 퇴직일은 사직의 효력이 발생하는 **마지막 근무일 다음날**을 기준으로 입력합니다. 예를 들어 12월 31일까지 근무하고 퇴사한다면 퇴직일은 다음 해 1월 1일이 됩니다.

### 세전 월급이 같은데도 퇴사 시점에 따라 퇴직금이 조금씩 달라지는 이유는 무엇인가요?

1일 평균임금은 퇴직 직전 3개월 동안 받은 임금 총액을 그 기간의 실제 달력 일수(89일~92일)로 나누어 계산합니다. 따라서 2월이 포함된 3개월 구간처럼 총 일수가 적을수록 1일 평균임금이 소폭 높아질 수 있습니다.

## 개인정보 및 안심 계산

입력한 입사일, 급여, 상여금, 퇴직금 정보는 사용자의 브라우저 안에서만 즉시 계산되며 외부로 전송되거나 저장되지 않으므로 안심하고 퇴직 자금 계획을 세울 수 있습니다.`
  },

  stockAverageCalculator: {
    toolSummary: "Calculate your new average cost basis across multiple additional purchases, estimate break-even sell price after fees, and find the exact shares needed to reach a target average.",
    highlights: [
      "Supports multi-lot averaging down or averaging up simulations with real-time weight breakdown.",
      "Calculates fee-adjusted break-even price, expected net profit, and return percentage at your target sell price.",
      "Includes a Target Average Finder mode to reverse-calculate the exact shares and capital needed."
    ],
    en: `# Stock Average & Target Price Calculator Guide

## Overview

The **[Stock Average & Target Price Calculator](./stockAverageCalculator/)** helps investors evaluate how additional purchases change their average buy price before placing an order. Whether you are averaging down during a market pullback or adding to a winning position, you can verify your new cost basis, break-even threshold, and expected return in seconds.

## Key Features

- **Multi-Lot Averaging Simulator**: Enter your current holding and add up to ten planned purchase lots to see the resulting average price, total shares, and capital allocation weight for every entry.
- **Break-Even & Profit Estimate**: Include selling fees and transaction taxes to calculate your true break-even price alongside expected net profit and return at any target sell price.
- **Target Average Finder**: Switch to reverse mode when you already have a target average price in mind to discover how many shares and how much additional budget you need at the current market price.
- **One-Click Copy & Table Export**: Copy a formatted calculation summary or copy the purchase breakdown table as clean plain text for your investment journal or spreadsheet.

## How to Use

1. Open the **[Stock Average & Target Price Calculator](./stockAverageCalculator/)** and choose **Average Down & Profit** or **Target Average Finder**.
2. Enter your **Current Average Price** and **Current Shares / Quantity**.
3. Fill in one or more **Additional Purchases**, adjust your **Target Sell Price** and **Sell Fee & Tax Rate (%)**, and review the updated metrics immediately.
4. In **Target Average Finder** mode, enter your **Planned Buy Price** and **Desired Target Average Price**, then click **Apply to Simulator** if you want to test profit scenarios.

## Frequently Asked Questions

### How is the new average buy price calculated?

The calculator multiplies each purchase price by its share quantity to find total invested capital, then divides that total by the combined share count across your existing holding and all new purchases.

### Why is the break-even price slightly higher than the average price?

Selling commissions and transaction taxes reduce your final proceeds when closing a position, so the break-even price adjusts upward to cover the fee rate you selected.

## Privacy & Instant Calculation

All portfolio numbers stay strictly inside your browser session with zero external transmission or account sign-up required.`,
    ko: `# 주식 물타기·평단가 계산기 사용 가이드

## 개요

**[주식 물타기·평단가 계산기](./stockAverageCalculator/)**는 보유 중인 주식이나 상장지수펀드(ETF)를 추가 매수하기 전에 새로운 평균 단가와 손익분기점, 예상 수익률을 미리 계산해 볼 수 있는 투자 계산 도구입니다. 하락장에서 비중을 늘리는 물타기뿐만 아니라 상승장에서 비중을 더하는 불타기 시나리오도 한 화면에서 손쉽게 비교할 수 있습니다.

## 주요 기능

- **다회차 추가 매수 시뮬레이션**: 현재 보유 수량과 평단가에 최대 10회차까지 분할 매수 계획을 추가해 최종 평단가와 회차별 자금 비중을 실시간으로 확인합니다.
- **수수료·세금 반영 손익분기 매도가 계산**: 매도 수수료와 거래세를 반영해 실제 손실이 나지 않는 최소 매도가와 목표 매도가 기준 예상 순손익·수익률을 함께 산출합니다.
- **목표 평단가 역산 모드**: 원하는 목표 평단가와 추가 매수 예정 단가를 입력하면 몇 주를 얼마만큼 더 매수해야 하는지 즉시 역산하고, 결과를 시뮬레이터로 바로 넘겨 수익 시나리오를 이어서 확인할 수 있습니다.
- **요약 및 표 데이터 간편 복사**: 계산 요약 또는 회차별 매수 내역 표를 서식 없는 순수 텍스트로 복사해 매매일지나 가계부에 바로 붙여넣을 수 있습니다.

## 사용 방법

1. **[주식 물타기·평단가 계산기](./stockAverageCalculator/)** 상단에서 **물타기 · 수익률 계산** 또는 **목표 평단가 역산** 모드를 선택합니다.
2. **현재 평균 단가**와 **보유 수량**을 입력합니다.
3. **추가 매수 계획**의 단가와 수량을 입력하고, 필요 시 **+ 추가 매수 회차 추가** 버튼으로 분할 매수 계획을 더 넣습니다.
4. **목표 매도 단가**와 **매도 수수료·세금 합계(%)**를 조정해 예상 최종 평단가와 순손익을 확인하세요.

## 자주 묻는 질문

### 정수 주수로 매수할 때는 평단가가 조금 달라지나요?

네. 목표 평단가 역산 결과에서는 소수점 단위 이론 수량과 함께 실제 주식 거래에 바로 쓸 수 있는 정수 올림 수량 및 그에 따른 실제 예상 평단가도 함께 보여줍니다.

### 입력한 보유 종목 정보는 안전하게 보호되나요?

네. 모든 계산은 사용자의 브라우저 안에서만 즉시 처리되므로 투자 금액이나 보유 수량 정보가 외부로 저장되거나 전송되지 않습니다.

## 개인정보 및 안심 계산

회원가입 없이 국내외 주식, 가상자산, 원자재 등 단가와 수량으로 관리하는 모든 투자 계획에 자유롭게 활용해 보세요.`
  },

  salaryCalculator: {
    toolSummary: "Estimate monthly take-home pay, income tax, and social insurance deductions from annual or monthly pre-tax salary with non-taxable allowance and dependent support.",
    highlights: [
      "Supports both Annual Salary and Monthly Salary input modes with automatic conversion.",
      "Includes Korea Standard deduction mode (National Pension, Health, Long-Term Care, Employment, Income & Local Tax) and Custom Rate mode.",
      "Accounts for monthly non-taxable allowances and dependent count, with one-click summary copying."
    ],
    en: `# Net Salary & Take-Home Pay Calculator Guide

## Overview

The **[Net Salary & Take-Home Pay Calculator](./salaryCalculator/)** estimates how much money actually lands in your bank account each month after income taxes and mandatory insurance contributions. Whether you are evaluating a new job offer, negotiating an annual salary, or checking monthly payslip deductions, you can see your net pay and full breakdown immediately.

## Key Features

- **Annual & Monthly Modes**: Switch seamlessly between entering an annual salary package or a monthly base salary without manually dividing or multiplying by twelve.
- **Standard & Custom Deduction Presets**: Use the **Korea Standard** preset to calculate National Pension, Health Insurance, Long-Term Care, Employment Insurance, progressive Income Tax, and Local Income Tax—or switch to **Custom Tax & Insurance (%)** for any country or contract type.
- **Non-Taxable Allowance & Dependents**: Subtract monthly tax-free allowances (such as meal stipends) and include your dependent count before estimating income tax.
- **Clear Deduction Breakdown**: View Monthly Take-Home Pay, Total Monthly Deductions, Annual Take-Home Pay, and Effective Deduction Rate alongside every line item.

## How to Use

1. Open the **[Net Salary & Take-Home Pay Calculator](./salaryCalculator/)** and choose **Annual Salary** or **Monthly Salary**.
2. Select **Korea Standard** or **Custom Tax & Insurance (%)**.
3. Enter your pre-tax salary, monthly non-taxable allowance, and number of dependents (including yourself).
4. Review your estimated monthly take-home pay and click **Copy Summary** if you want to save or share the breakdown.

## Frequently Asked Questions

### Why does a higher non-taxable allowance increase take-home pay?

Non-taxable allowances such as meal or childcare stipends are excluded from taxable income and social insurance calculation bases, reducing monthly deductions and raising net pay.

### Is my salary information stored anywhere?

No. Every calculation happens strictly inside your browser session, so your compensation details stay completely private.

## Privacy & Instant Calculation

You can compare multiple salary offers safely with zero sign-up or external data transmission.`,
    ko: `# 연봉·월급 실수령액 계산기 사용 가이드

## 개요

**[연봉·월급 실수령액 계산기](./salaryCalculator/)**는 이직·연봉 협상·취업 준비 시 세전 연봉이나 월급에서 4대보험과 소득세를 공제한 뒤 실제로 통장에 들어오는 월 실수령액을 빠르게 확인하는 급여 계산 도구입니다. 비과세 식대 수당과 부양가족 수까지 반영해 현실적인 수령액을 가늠할 수 있습니다.

## 주요 기능

- **연봉 기준 / 월급 기준 양방향 전환**: 세전 연봉을 입력하거나 월 급여를 입력하면 상호 자동 환산되어 편리하게 비교할 수 있습니다.
- **한국 4대보험·근로소득세 및 직접 입력 모드**: 국민연금, 건강보험, 장기요양보험, 고용보험, 근로소득세, 지방소득세를 한 번에 산출하며, 프리랜서나 해외 급여처럼 공제율을 직접 입력해 계산하는 모드도 지원합니다.
- **비과세 수당 및 부양가족 반영**: 월 비과세 수당(식대 등)과 본인 포함 부양가족 수에 따른 공제 차이를 즉시 확인할 수 있습니다.
- **월 공제 상세 내역 및 결과 복사**: 실효 공제율과 항목별 월 공제 금액을 정리해 보여주며 버튼 한 번으로 결과를 복사할 수 있습니다.

## 사용 방법

1. **[연봉·월급 실수령액 계산기](./salaryCalculator/)** 상단에서 **연봉 기준** 또는 **월급 기준**을 선택합니다.
2. 공제 기준(**한국 4대보험·근로소득세 기준** 또는 **공제율 직접 입력**)을 고릅니다.
3. 세전 금액, 월 비과세 수당, 부양가족 수를 입력하면 월 실수령액과 공제 상세 내역이 즉시 표시됩니다.
4. 필요 시 **계산 결과 복사** 버튼을 눌러 연봉 비교 메모에 붙여넣으세요.

## 자주 묻는 질문

### 비과세 수당을 넣으면 왜 실수령액이 올라가나요?

식대 등 비과세 항목은 세금과 4대보험 산정 기준에서 제외되므로, 같은 세전 연봉이라도 비과세 수당이 포함되면 공제액이 줄어들어 월 실수령액이 늘어납니다.

### 입력한 연봉 정보가 외부로 저장되나요?

아니요. 모든 계산은 브라우저 안에서만 처리되므로 연봉이나 급여 정보가 외부로 전송되지 않습니다.

## 개인정보 및 안심 계산

회원가입 없이 연봉 협상 시뮬레이션과 급여 명세 확인에 자유롭게 활용해 보세요.`
  },

  profitMarginCalculator: {
    toolSummary: "Calculate unit net profit, net margin rate, break-even ROAS, and required monthly sales volume across Smart Store, Coupang, delivery apps, Amazon, and Shopify.",
    highlights: [
      "One-click platform fee presets for Smart Store, Coupang, Delivery Apps, Amazon, and Shopify, plus custom fee editing.",
      "Computes unit net profit, net margin percentage, break-even ROAS, and estimated net VAT together in real time.",
      "Shows the exact monthly unit sales needed to reach your monthly net profit goal."
    ],
    en: `# Profit Margin & ROAS Calculator Guide

## Overview

The **[Profit Margin & ROAS Calculator](./profitMarginCalculator/)** helps online sellers, marketplace merchants, and small business owners verify whether a product actually leaves a healthy profit after every deduction. Instead of guessing from simple markup numbers, you can factor in product cost, marketplace commissions, payment gateway fees, shipping and packaging costs, ad spend per order, and value-added tax in one screen.

## Key Features

- **One-Click Platform Presets**: Switch instantly between Smart Store, Coupang, Delivery App, Amazon, Shopify, or Custom fee structures without looking up commission tables manually.
- **Break-Even ROAS & Ad Efficiency**: Compare your current advertising ROAS against the break-even ROAS threshold so you know the exact return on ad spend required before losing money on an order.
- **Monthly Income Goal Planner**: Enter your desired monthly net profit to see how many units you need to sell each month and the projected monthly revenue required.
- **Detailed Unit Breakdown**: Inspect platform commission amount, payment fee amount, estimated net VAT, and total unit cost side by side, and copy a clean summary with one click.

## How to Use

1. Open the **[Profit Margin & ROAS Calculator](./profitMarginCalculator/)** and pick a platform preset (or select **Custom** to type your own fee percentages).
2. Enter your **Selling Price**, **Product Cost**, **Shipping & Packaging**, and **Ad Cost per Unit**.
3. Adjust the **VAT Rate (%)** and your **Target Monthly Net Profit**.
4. Review the four headline cards—**Net Profit per Unit**, **Net Margin (%)**, **Break-Even ROAS**, and **Required Monthly Sales**—and click **Copy Summary** to save the figures.

## Frequently Asked Questions

### What does Break-Even ROAS mean?

Break-even ROAS is the minimum return on ad spend needed so that your profit before ads covers your ad spend. For example, if your break-even ROAS is 250%, any campaign running above 250% generates net profit, while anything below 250% loses money per order.

### How is VAT handled in the calculation?

The calculator estimates net VAT on your remaining value-added margin after deductible costs, helping you avoid overstating take-home profit when comparing selling prices.

## Privacy & Instant Calculation

All pricing, margin, and sales-goal numbers stay strictly in your browser—your supplier costs and ad metrics are never sent to any external server.`,
    ko: `# 마진·수수료·ROAS 계산기 사용 가이드

## 개요

**[마진·수수료·ROAS 계산기](./profitMarginCalculator/)**는 스마트스토어·쿠팡·배달앱·자사몰을 운영하는 이커머스 셀러와 소상공인이 상품 판매 시 실제로 남는 순수익을 한눈에 파악할 수 있도록 만든 수익성 분석 도구입니다. 판매가에서 매입원가만 빼고 마진을 계산했다가 수수료와 광고비 때문에 적자를 보는 일을 막아줍니다.

## 주요 기능

- **원클릭 플랫폼 수수료 프리셋**: 스마트스토어, 쿠팡, 배달앱, Amazon, Shopify 프리셋을 한 번만 누르면 플랫폼 수수료와 결제 수수료가 자동 입력되며, 직접 입력도 지원합니다.
- **개당 순수익·마진율·손익분기 ROAS 즉시 계산**: 판매가, 매입원가, 배송·포장비, 개당 광고비, 부가세를 모두 반영해 개당 순수익과 순마진율, 광고 집행 시 손해를 보지 않는 최소 ROAS 기준을 계산합니다.
- **목표 월 순수익 달성 판매량 역산**: 원하는 월 순수익 목표를 입력하면 매달 몇 개를 판매해야 하는지와 예상 월 매출 규모를 바로 확인할 수 있습니다.
- **개당 비용 상세 내역 및 요약 복사**: 플랫폼·결제 수수료 금액과 예상 납부 부가세, 개당 총 비용을 정리해 보여주고 버튼 한 번으로 결과를 복사할 수 있습니다.

## 사용 방법

1. **[마진·수수료·ROAS 계산기](./profitMarginCalculator/)** 상단에서 판매 중인 마켓(스마트스토어, 쿠팡, 배달앱 등) 프리셋을 선택합니다.
2. **판매가**, **매입원가**, **배송·포장비**, **개당 광고비**, **부가세율(%)**을 입력합니다.
3. **목표 월 순수익**을 입력하면 상단 카드에 개당 순수익, 순마진율, 손익분기 ROAS, 필요 판매량이 즉시 표시됩니다.
4. **결과 요약 복사** 버튼을 눌러 상품 기획 시트나 메모장에 바로 붙여넣으세요.

## 자주 묻는 질문

### 손익분기 ROAS는 어떻게 활용하나요?

손익분기 ROAS는 광고비를 뺀 나머지 마진으로 광고비를 겨우 충당하는 기준점입니다. 예를 들어 손익분기 ROAS가 300%로 나온다면 실제 광고 효율(ROAS)이 300%보다 높아야 순수익이 남고, 그보다 낮으면 팔수록 손해가 발생합니다.

### 입력한 원가나 마진 정보가 외부로 저장되나요?

아니요. 모든 수익 계산은 사용자의 브라우저 안에서만 즉시 처리되므로 매입원가와 수수료 조건이 외부로 전송되거나 저장되지 않습니다.

## 개인정보 및 안심 계산

회원가입이나 로그인 없이 바로 사용할 수 있으며 민감한 사업 원가 데이터를 안전하게 비공개로 계산할 수 있습니다.`
  },

  compoundInterestCalculator: {
    toolSummary: "Simulate compound interest growth with initial capital, recurring monthly deposits, monthly or annual compounding, interest tax deductions, and a year-by-year table.",
    highlights: [
      "Calculates Total Principal, Pre-Tax Interest, After-Tax Interest, and Final After-Tax Amount simultaneously.",
      "Supports both monthly and annual compounding frequencies plus quick interest tax presets (0%, 9.9%, 15.4%, 20%).",
      "Visualizes principal vs. interest share and generates a copyable year-by-year asset growth table."
    ],
    en: `# Compound Interest Calculator Guide

## Overview

The **[Compound Interest Calculator](./compoundInterestCalculator/)** models how your savings, fixed deposits, or long-term investments grow over time when returns compound alongside regular monthly contributions. By including interest income tax right inside the projection, you see the real take-home balance rather than an inflated pre-tax estimate.

## Key Features

- **Lump Sum + Monthly Deposits**: Combine a starting principal with steady monthly contributions to simulate savings plans, index funds, or retirement accounts.
- **Monthly vs. Annual Compounding**: Toggle between monthly compounding and annual compounding to match how different financial products credit returns.
- **After-Tax Return Breakdown**: Apply standard, preferential, or tax-free rates (with quick buttons for 0%, 9.9%, 15.4%, and 20%) to compare pre-tax interest against net after-tax interest.
- **Year-by-Year Growth Table**: Inspect cumulative principal, pre-tax interest, after-tax interest, and final balance for every year, and copy the table data cleanly into spreadsheets.

## How to Use

1. Open the **[Compound Interest Calculator](./compoundInterestCalculator/)** and enter your **Initial Investment** and **Monthly Contribution**.
2. Set the expected **Annual Return Rate (%)** and **Investment Period (Years)**.
3. Choose **Monthly** or **Annually** for compounding frequency and pick or enter the **Interest Tax Rate (%)**.
4. Review the four summary cards, the principal-vs-interest bar, and the yearly growth table below.

## Frequently Asked Questions

### How much difference does monthly vs. annual compounding make?

Monthly compounding credits returns 12 times per year instead of once per year, so interest starts earning interest sooner. Over multi-year horizons, monthly compounding produces a higher final balance at the same nominal annual rate.

### Why include an interest tax rate?

Savings accounts, bonds, and taxable investment accounts deduct tax on earned interest. Including the tax rate helps you plan realistic post-tax financial goals.

## Privacy & Instant Calculation

All portfolio assumptions and savings targets remain completely private inside your browser with zero external data transmission.`,
    ko: `# 복리·적금·투자 수익 계산기 사용 가이드

## 개요

**[복리·적금·투자 수익 계산기](./compoundInterestCalculator/)**는 초기 투자금과 매월 꾸준한 적립식 납입금이 시간이 지남에 따라 복리로 얼마나 불어나는지 시뮬레이션해 주는 금융 계산기입니다. 세전 이자뿐만 아니라 이자소득세를 제외한 실제 세후 수령액과 연도별 자산 성장 추이를 한 화면에서 확인할 수 있습니다.

## 주요 기능

- **거치식 + 적립식 동시 계산**: 초기 목돈 투자와 매월 추가 납입액을 함께 입력해 예·적금, 연금, 장기 투자 계획을 현실적으로 시뮬레이션합니다.
- **월 복리 / 연 복리 주기 선택**: 금융 상품 구조에 맞게 월 복리와 연 복리를 자유롭게 전환해 수익 차이를 비교할 수 있습니다.
- **세전·세후 이자 자동 비교**: 비과세(0%), 세금우대(9.9%), 일반과세(15.4%), 20% 빠른 세율 버튼과 직접 입력으로 실제 손에 쥐는 세후 수익을 확인합니다.
- **원금·수익 비중 막대 및 연도별 표**: 납입원금과 세후 이자 비중을 직관적인 그래프로 보여주고, 연차별 누적 원금·이자·평가금액 표를 순수 텍스트로 복사할 수 있습니다.

## 사용 방법

1. **[복리·적금·투자 수익 계산기](./compoundInterestCalculator/)**에서 **초기 투자금**과 **매월 추가 납입액**을 입력합니다.
2. 예상 **연 수익률(%)**과 **투자 기간(년)**을 설정합니다.
3. **복리 주기**(월 복리 또는 연 복리)를 고르고 **이자소득세(%)**를 선택합니다.
4. 상단 4개 결과 카드와 하단 연도별 성장 요약 표를 확인하고 필요 시 **요약 복사** 또는 **표 데이터 복사**를 활용합니다.

## 자주 묻는 질문

### 월 복리와 연 복리는 결과가 얼마나 다른가요?

같은 연 수익률이라도 월 복리는 매달 발생한 이자가 원금에 합산되어 다음 달 이자를 낳기 때문에 투자 기간이 길어질수록 연 복리보다 최종 수령액이 커집니다.

### 이자소득세 15.4%는 무엇인가요?

일반 예금·적금이나 과세 계좌에서 이자·배당 소득이 발생할 때 원천징수되는 표준 세율(소득세 14% + 지방소득세 1.4%)입니다. 비과세나 절세 계좌를 계산할 때는 0% 또는 9.9% 버튼을 선택하면 됩니다.

## 개인정보 및 안심 계산

입력하신 자산 규모와 투자 계획은 브라우저 외부로 전송되지 않으므로 안심하고 시뮬레이션할 수 있습니다.`
  },

  vatTaxCalculator: {
    toolSummary: "Calculate VAT and gross totals forward from supply price, or reverse-extract net supply price and tax from tax-inclusive amounts with country presets and one-click copy.",
    highlights: [
      "Bidirectional calculation: Supply Price → Total (Add VAT) and Total (incl. VAT) → Reverse Supply Price & VAT.",
      "Quick country tax rate buttons for Korea (10%), Japan (10%), US (8%), UK/Europe (20%), plus Custom rate input.",
      "Includes whole-number or 2-decimal rounding and individual one-click copy buttons for every result value."
    ],
    en: `# VAT & Sales Tax Calculator Guide

## Overview

The **[VAT & Sales Tax Calculator](./vatTaxCalculator/)** gives freelancers, store owners, accountants, and shoppers an instant way to compute value-added tax or sales tax in both directions. Whether you need to quote a tax-inclusive price from a net service fee or break down a receipt total into supply price and VAT for an invoice, all three figures update as you type.

## Key Features

- **Two-Way Calculation**: Switch effortlessly between **Supply Price → Total (Add VAT)** and **Total (incl. VAT) → Reverse Calculate**, or click **Swap Direction** at any time.
- **Quick Regional Tax Presets**: Apply common tax rates—Korea 10%, Japan 10%, US 8%, or UK/Europe 20%—with a single click, or enter any custom percentage.
- **Invoice-Friendly Rounding**: Choose **Whole Numbers** (ensuring Supply Price + VAT equals Total exactly when reverse-calculating) or **2 Decimal Places** for dollar/euro invoices.
- **One-Click Copy**: Copy the Supply Price, VAT Amount, or Total individually with each card's Copy button, or copy all three lines together with **Copy All Results**.

## How to Use

1. Open the **[VAT & Sales Tax Calculator](./vatTaxCalculator/)** and select either **Add VAT** or **Reverse Calculate** mode.
2. Click a regional preset button or type your own **Tax Rate (%)**.
3. Enter the **Supply Price** or **Total Amount** and choose your preferred **Rounding** format.
4. Click **Copy** on any result box or **Copy All Results** to paste directly into invoices, quotes, or spreadsheets.

## Frequently Asked Questions

### How does reverse VAT calculation work?

When a total price already includes a 10% VAT, the tax is not 10% of the total—it is 10/110 of the total. The calculator divides the total by \`1 + (Tax Rate / 100)\` to recover the exact supply price, then subtracts that from the total to give the VAT amount.

### Why does whole-number rounding guarantee Supply Price + VAT = Total?

For tax invoices in whole-unit currencies, rounding supply price and VAT separately can sometimes cause a 1-unit mismatch. This tool sets VAT as \`Total - Rounded Supply Price\` in reverse mode so your invoice totals always reconcile cleanly.

## Privacy & Instant Calculation

All invoice amounts and tax calculations stay strictly on your device with zero external transmission.`,
    ko: `# 부가세·VAT 역산 계산기 사용 가이드

## 개요

**[부가세·VAT 역산 계산기](./vatTaxCalculator/)**는 세금계산서 발행, 견적서 작성, 영수증 정산, 쇼핑몰 가격 책정 시 공급가액과 부가세(VAT)를 빠르고 정확하게 계산해 주는 도구입니다. 공급가액에서 부가세를 더하는 정산 계산은 물론, 부가세 포함 합계 금액에서 공급가액과 세액을 분리하는 역산 계산까지 양방향으로 즉시 처리합니다.

## 주요 기능

- **양방향 실시간 계산**: **공급가액 → 합계 (부가세 추가)**와 **합계(VAT 포함) → 공급가액·부가세 역산** 두 모드를 지원하며 **계산 방향 전환** 버튼으로 바로 바꿀 수 있습니다.
- **국가별 빠른 세율 버튼**: 한국 10%, 일본 10%, 미국 8%, 영국·유럽 20% 세율을 클릭 한 번으로 적용하거나 원하는 세율을 직접 입력할 수 있습니다.
- **정확한 단수(반올림) 처리**: 정수 단위(원 단위 반올림) 선택 시 역산 모드에서도 **공급가액 + 부가세 = 합계 금액**이 1원 오차 없이 딱 맞아 세금계산서 작성에 바로 쓸 수 있습니다.
- **결과 원클릭 복사**: 공급가액, 부가세, 합계 금액 각각의 개별 복사 버튼과 세 항목을 한 번에 복사하는 **전체 결과 복사** 버튼을 제공합니다.

## 사용 방법

1. **[부가세·VAT 역산 계산기](./vatTaxCalculator/)** 상단에서 계산 방향(**부가세 추가** 또는 **역산**)을 선택합니다.
2. 빠른 세율 버튼(예: 한국 10%)을 누르거나 원하는 **세율(%)**을 입력합니다.
3. 금액 입력창에 **공급가액** 또는 **합계 금액**을 입력합니다.
4. 계산된 **공급가액**, **부가세**, **합계 금액** 카드의 **복사** 버튼이나 **전체 결과 복사** 버튼을 눌러 바로 사용하세요.

## 자주 묻는 질문

### 부가세 포함 금액에서 10%를 빼면 역산 금액과 왜 다른가요?

합계 금액(110,000원)에는 공급가액(100,000원)과 그 10%인 부가세(10,000원)가 합쳐져 있으므로, 합계에서 단순 10%(11,000원)를 빼면 공급가액이 적게 계산됩니다. 정확한 역산은 합계 금액을 \`1 + 세율(0.1)\`인 \`1.1\`로 나누어 공급가액을 구하는 방식입니다.

### 소수점이 있는 외화 정산도 가능한가요?

네. **반올림 단위**를 **소수점 둘째 자리**로 변경하면 달러·유로 등 소수점 단위 금액도 정확히 계산됩니다.

## 개인정보 및 안심 계산

입력한 거래 금액과 세금 내역은 외부로 저장되거나 전송되지 않고 화면에서 즉시 계산됩니다.`
  },

  barcodeGen: {
    toolSummary: "Create 1D retail or logistics barcodes (CODE128, EAN, UPC, CODE39, ITF14) and customizable QR codes locally in your browser with instant PNG and SVG export.",
    highlights: [
      "Supports 16 linear barcode formats including CODE128 (auto/A/B/C), EAN-13, EAN-8, UPC, CODE39, ITF-14, MSI, and Pharmacode, plus GS1 FNC1 (\\F) input.",
      "Customizable QR codes with adjustable pixel size (100–500px), quiet-zone margin, four error-correction levels (L/M/Q/H), and optional multi-line label text.",
      "Instant vector SVG and crisp PNG downloads or direct clipboard image copy with zero server uploads."
    ],
    en: `# Barcode & QR Code Generator Guide

## Overview

The **[Barcode & QR Code Generator](./barcodeGen/)** lets you create standard 1D linear barcodes and 2D QR codes directly inside your browser. Whether you are preparing product packaging labels, warehouse inventory tags, or scannable URL links, you can preview every change in real time and export lossless SVG or high-resolution PNG files.

## Key Features & Supported Formats

- **Linear Barcodes**: CODE128 (auto, A, B, C), EAN-13, EAN-8, UPC, CODE39, ITF-14, ITF, MSI (MSI10, MSI11, MSI1010, MSI1110), and Pharmacode.
- **GS1 FNC1 Support**: Enter \`\\F\` in supported CODE128 strings (for example, \`01088012345600161713052510ABC123\\F21123456789\`) to encode GS1-128 field separators.
- **QR Code Customization**: Configure output dimensions (100px to 500px), margin, error correction (L 7%, M 15%, Q 25%, H 30%), foreground/background colors, and optional top/bottom caption text.
- **Flexible Export**: Save as scalable **SVG** for print design, download **PNG** for documents, or copy the image directly to your clipboard.

## How to Use

1. Open the **[Barcode & QR Code Generator](./barcodeGen/)** and choose either the **Barcode** or **QR Code** tab.
2. Enter your payload (such as a GTIN/EAN number, SKU, or website URL) or click **Sample** to load a valid example.
3. Adjust bar width, height, margins, colors, or font styling until the live preview matches your label layout.
4. Click **Save PNG**, **Save SVG**, or **Copy Image**.

## Frequently Asked Questions

### Which format should I choose for printing?

Choose **SVG** when placing barcodes into vector design tools (Illustrator, Figma, InDesign) or printing sharp labels at any DPI. Choose **PNG** when pasting into Word, Google Docs, or spreadsheets.

### Which QR error-correction level is best?

Use **M (15%)** for general digital links and flyers. Select **Q (25%)** or **H (30%)** if the QR code will be printed small, placed on textured packaging, or exposed to wear.

## Privacy & Local Processing

All barcode and QR rendering runs 100% locally in your browser using JavaScript libraries, so internal SKUs, serial numbers, and private URLs never leave your device.`,
    ko: `# 바코드 / QR코드 생성기 사용 가이드

## 개요

**[바코드 / QR코드 생성기](./barcodeGen/)**는 별도 프로그램 설치 없이 웹 브라우저에서 1D 바코드와 2D QR코드를 즉시 생성하고 PNG·SVG 파일로 저장할 수 있는 무료 유틸리티입니다. 쇼핑몰 상품 라벨, 물류 재고 스티커, 명함·포스터용 URL QR코드 제작까지 실시간 미리보기를 보며 손쉽게 작업할 수 있습니다.

## 주요 기능 및 지원 규격

- **16가지 1D 바코드 지원**: CODE128 (auto/A/B/C), EAN-13, EAN-8, UPC, CODE39, ITF-14, ITF, MSI 계열, Pharmacode를 지원합니다.
- **GS1 FNC1 구분자 지원**: 물류·유통 바코드에서 \`\\F\`를 입력해 FNC1 제어 문자를 손쉽게 삽입할 수 있습니다.
- **QR코드 세부 설정**: 크기(100~500px), 여백, 오류 복원 등급(L 7%, M 15%, Q 25%, H 30%), 전경/배경 색상, 상·하단 안내 문구 추가까지 지원합니다.
- **다양한 내보내기**: 인쇄용 벡터 **SVG**, 문서 첨부용 **PNG** 다운로드 및 클립보드 이미지 복사를 지원합니다.

## 사용 방법

1. **[바코드 / QR코드 생성기](./barcodeGen/)** 상단에서 **바코드** 또는 **QR코드** 탭을 선택합니다.
2. 데이터 입력창에 상품 번호, 코드 문자열 또는 URL을 입력합니다 (형식이 헷갈릴 때는 **예시 입력** 버튼을 누르세요).
3. 막대 두께, 높이, 여백, 색상, 글꼴 옵션을 조절합니다.
4. **PNG 저장**, **SVG 저장** 또는 **이미지 복사**를 클릭해 활용합니다.

## 자주 묻는 질문

### 인쇄용 라벨에는 PNG와 SVG 중 무엇이 좋은가요?

확대·축소 시 깨짐이 없는 **SVG** 포맷을 권장합니다. 워드, 엑셀 등 일반 오피스 문서에 바로 붙이려면 **PNG**가 편리합니다.

### QR코드 오류 복원 등급은 어떤 걸 선택해야 하나요?

일반 화면 표시나 깨끗한 인쇄물에는 **M(15%)**이 적당하며, 작은 크기나 야외 부착용 스티커에는 **Q(25%)** 또는 **H(30%)**를 권장합니다.

## 보안 및 로컬 처리

모든 바코드·QR 생성 연산은 브라우저 내부 JavaScript로만 실행되며 입력한 코드나 URL이 외부 서버로 전송되지 않습니다.`
  },

  imageToPdf: {
    toolSummary: "Merge PNG, JPG, WebP, and GIF images into one PDF document locally in your browser with custom page size, orientation, margin, and drag-and-drop ordering.",
    highlights: [
      "Supports multiple image uploads (PNG, JPG, WebP, GIF) with interactive reordering before export.",
      "Page sizing options include A4 (210 × 297mm), US Letter (216 × 279mm), and Fit to Image.",
      "Configurable page orientation (Auto, Portrait, Landscape), margins (0mm, 8mm, 15mm), and custom output filename."
    ],
    en: `# Image to PDF Converter Guide

## Overview

The **[Image to PDF Converter](./imageToPdf/)** combines multiple PNG, JPG, WebP, or GIF images into a single clean PDF file right inside your browser. It is ideal for bundling scanned receipts, ID photos, design mockups, or lecture slides without uploading sensitive files to third-party servers.

## Key Features

- **Drag-and-Drop Multi-File Queue**: Add several images at once and reorder them so every page appears in the exact sequence you want.
- **Flexible Page Layouts**: Choose **A4 (210 × 297mm)**, **Letter (216 × 279mm)**, or **Fit to Image** to match each photo's exact dimensions.
- **Smart Orientation & Margins**: Use **Auto (Image Ratio)** to automatically orient portrait and landscape photos per page, or lock Portrait/Landscape with 0mm, 8mm, or 15mm margins.
- **Custom File Naming**: Set your output PDF filename before downloading.

## How to Use

1. Open the **[Image to PDF Converter](./imageToPdf/)** and drop images onto the upload zone (or click to browse files).
2. Reorder images or click **+ Add Images** if you need to append more pages.
3. Select **Page Size**, **Orientation**, **Margin**, and **File Name**.
4. Click **Download PDF** to generate and save your document locally.

## Frequently Asked Questions

### Will my photos or scanned documents be uploaded to a server?

No. PDF generation is handled entirely in your browser via client-side JavaScript (\`jsPDF\`). Your images stay on your device.

### Which setting prevents awkward white borders around mixed photos?

Select **Fit to Image** as the page size and **None (0mm)** as the margin so every PDF page adapts to each image's aspect ratio.

## Privacy & Local Processing

Because conversion runs 100% locally, even large batches of personal documents or confidential screenshots convert quickly with zero upload wait time.`,
    ko: `# 이미지 → PDF 변환기 사용 가이드

## 개요

**[이미지 → PDF 변환기](./imageToPdf/)**는 여러 장의 PNG, JPG, WebP, GIF 이미지를 서버 업로드 없이 브라우저에서 즉시 하나의 PDF 문서로 묶어주는 도구입니다. 영수증 증빙 자료, 스캔 문서, 포트폴리오 이미지, 강의 캡처본을 깔끔하게 정리할 때 유용합니다.

## 주요 기능

- **다중 업로드 및 순서 변경**: 여러 이미지를 한 번에 끌어다 놓고 원하는 페이지 순서대로 재배치할 수 있습니다.
- **용지 크기 선택**: **A4 (210 × 297mm)**, **Letter (216 × 279mm)**, 또는 **이미지 크기에 맞춤** 옵션을 제공합니다.
- **방향 및 여백 제어**: 이미지 비율에 맞춰 세로/가로를 자동 전환하는 **자동(이미지 비율)** 모드와 여백(0mm / 8mm / 15mm) 설정이 가능합니다.
- **파일명 지정**: 다운로드 전 저장될 PDF 파일 이름을 직접 지정할 수 있습니다.

## 사용 방법

1. **[이미지 → PDF 변환기](./imageToPdf/)** 페이지에서 이미지를 드래그하거나 클릭해 선택합니다.
2. **+ 이미지 추가**로 사진을 보충하고 페이지 순서를 확인합니다.
3. 용지 크기, 용지 방향, 여백, 저장 파일명을 설정합니다.
4. **PDF 다운로드** 버튼을 눌러 즉시 저장합니다.

## 자주 묻는 질문

### 스캔한 신분증이나 계약서를 변환해도 안전한가요?

네. 모든 PDF 합성은 브라우저 내부 JavaScript(\`jsPDF\`)에서 처리되므로 이미지 파일이 외부 서버로 전송되거나 저장되지 않습니다.

### 가로 사진과 세로 사진이 섞여 있을 때는 어떻게 설정하나요?

용지 방향을 **자동 (이미지 비율)**로 두거나 용지 크기를 **이미지 크기에 맞춤**으로 선택하면 사진이 잘리지 않고 자연스럽게 배치됩니다.

## 보안 및 로컬 처리

네트워크 업로드 대기 시간 없이 브라우저 메모리에서 즉시 PDF를 생성하므로 빠르고 안전합니다.`
  },

  jsonFormatter: {
    toolSummary: "Beautify, minify, and validate JSON payloads locally with selectable 2-space or 4-space indentation and instant syntax error diagnostics.",
    highlights: [
      "Format (pretty-print) messy JSON with 2-space or 4-space indentation, or minify to a compact single line.",
      "Validates JSON syntax strictly using native JSON parsing and highlights exact parse errors.",
      "One-click Sample loader, Copy result button, and Clear action for fast API debugging."
    ],
    en: `# JSON Formatter & Validator Guide

## Overview

The **[JSON Formatter & Validator](./jsonFormatter/)** helps developers inspect, clean up, and debug JSON payloads instantly. Paste raw API responses, config files, or minified logs to format them cleanly, compress them for transmission, or pinpoint syntax mistakes.

## Key Features

- **Pretty Print Formatting**: Indent nested objects and arrays cleanly using either **2 spaces** or **4 spaces**.
- **Single-Line Minify**: Strip unnecessary whitespace and line breaks to shrink JSON size for HTTP bodies or environment variables.
- **Syntax Validation**: Automatically validates input and reports parsing errors when quotes, brackets, or trailing commas are invalid.
- **Quick Workflow Controls**: Includes **Sample**, **Copy**, and **Clear** buttons for rapid testing.

## How to Use

1. Open the **[JSON Formatter & Validator](./jsonFormatter/)** and paste your JSON string into the **Input JSON** box (or click **Sample**).
2. Select **Indent: 2 spaces** or **Indent: 4 spaces** from the dropdown.
3. Click **Format** to pretty-print or **Minify** to compress onto one line.
4. Check the status bar for validation feedback and click **Copy** to copy the output.

## Frequently Asked Questions

### Why does my JSON fail validation even though JavaScript accepts it?

Standard JSON requires double quotes (\`"\`) around all keys and string values, and does not allow trailing commas or comments. Use the status message to locate and fix non-standard syntax.

### Is it safe to paste API keys or production payloads?

Yes. All parsing and formatting runs locally in your browser with zero network requests.

## Privacy & Local Processing

Your JSON payloads remain strictly inside browser memory, making this tool safe for internal configuration files and staging API responses.`,
    ko: `# JSON 포맷터 사용 가이드

## 개요

**[JSON 포맷터](./jsonFormatter/)**는 한 줄로 압축되어 읽기 어려운 JSON 데이터를 보기 좋게 들여쓰기 정렬하거나, 반대로 불필요한 공백을 제거해 압축(Minify)하고 문법 오류를 즉시 검증해 주는 개발자 도구입니다.

## 주요 기능

- **가독성 정렬 (Format)**: 중첩된 객체와 배열을 **2칸** 또는 **4칸** 들여쓰기로 깔끔하게 정렬합니다.
- **한 줄 압축 (Minify)**: 환경 변수나 HTTP 요청 본문에 넣기 좋도록 공백과 줄바꿈을 모두 제거합니다.
- **문법 유효성 검사**: 따옴표 누락, 괄호 불일치, 마지막 쉼표(Trailing Comma) 같은 JSON 문법 오류를 상태 바에 즉시 표시합니다.
- **편의 기능**: **샘플 넣기**, **결과 복사**, **지우기** 버튼으로 빠른 테스트가 가능합니다.

## 사용 방법

1. **[JSON 포맷터](./jsonFormatter/)**의 입력창에 JSON 문자열을 붙여넣거나 **샘플** 버튼을 누릅니다.
2. 원하는 들여쓰기 간격(2칸 / 4칸)을 선택합니다.
3. **정렬 (Format)** 또는 **압축 (Minify)** 버튼을 클릭합니다.
4. 하단 상태 바에서 정상 여부를 확인하고 **복사** 버튼으로 결과를 가져갑니다.

## 자주 묻는 질문

### JavaScript 객체에서는 문제없는데 JSON 오류가 나는 이유는 무엇인가요?

표준 JSON은 모든 키(Key)와 문자열에 반드시 큰따옴표(\`"\`)를 써야 하며, 마지막 요소 뒤 쉼표(Trailing Comma)나 주석을 허용하지 않습니다.

### 민감한 API 응답 데이터를 붙여넣어도 괜찮나요?

네. 모든 JSON 파싱과 정렬은 브라우저 내부에서만 실행되며 서버로 전송되지 않습니다.

## 보안 및 로컬 처리

로그 데이터나 설정 파일(JSON)을 외부로 유출할 걱정 없이 안전하게 검증하고 정리할 수 있습니다.`
  },

  base64Converter: {
    toolSummary: "Encode UTF-8 text to Base64 or decode Base64 strings back to readable text safely in your browser, with full multi-byte Unicode support.",
    highlights: [
      "Properly handles UTF-8 multi-byte characters (Korean, Japanese, Chinese, emoji) without garbled output.",
      "Bidirectional conversion between plain text and Base64 strings with clear error feedback on malformed input.",
      "100% browser-based using TextEncoder/TextDecoder so tokens and strings stay private."
    ],
    en: `# Base64 Encoder & Decoder Guide

## Overview

The **[Base64 Encoder / Decoder](./base64Converter/)** converts plain text into Base64-encoded strings and decodes Base64 back into readable UTF-8 text. Unlike legacy \`btoa()\`/\`atob()\` snippets that break on non-ASCII characters, this tool safely handles multilingual text and emojis.

## Key Features

- **Full UTF-8 Compatibility**: Uses modern byte encoding (\`TextEncoder\` / \`TextDecoder\`) so Korean, Chinese, Japanese, accented European letters, and emojis encode and decode cleanly.
- **Two-Way Conversion**: Switch effortlessly between **Encode (Text → Base64)** and **Decode (Base64 → Text)**.
- **Malformed Input Detection**: Displays a clear error status if a Base64 string has invalid characters or broken padding.

## How to Use

1. Open the **[Base64 Encoder / Decoder](./base64Converter/)** and enter text or a Base64 string in the **Input** box.
2. Click **Encode (Text → Base64)** to generate Base64, or **Decode (Base64 → Text)** to restore original text.
3. Copy the result from the **Output** textarea or click **Clear** to start over.

## Frequently Asked Questions

### Why does standard JavaScript \`btoa()\` fail on Korean or emoji text?

\`btoa()\` only accepts Latin-1 (1-byte) characters and throws an error on multi-byte Unicode characters. This tool first converts text into UTF-8 bytes before Base64 encoding.

### Is Base64 encryption?

No. Base64 is an encoding format for safely transporting binary or text data across text-only channels—anyone can decode it. Never rely on Base64 alone to hide secrets.

## Privacy & Local Processing

All encoding and decoding happens locally in your browser without sending any strings to an external server.`,
    ko: `# Base64 인코더 / 디코더 사용 가이드

## 개요

**[Base64 인코더 / 디코더](./base64Converter/)**는 일반 문자열을 Base64 포맷으로 인코딩하거나 Base64 문자열을 원래 텍스트로 복원하는 도구입니다. 한글·일본어·이모지 같은 UTF-8 멀티바이트 문자도 깨짐 없이 안전하게 변환합니다.

## 주요 기능

- **완벽한 UTF-8 다국어 지원**: \`TextEncoder\` / \`TextDecoder\` 기반으로 한글 및 특수문자가 깨지지 않습니다.
- **양방향 즉시 변환**: **인코딩 (Text → Base64)**과 **디코딩 (Base64 → Text)** 버튼을 통해 즉시 변환합니다.
- **오류 진단**: 잘못된 Base64 패딩이나 허용되지 않는 문자가 포함된 경우 상태 바로 오류를 안내합니다.

## 사용 방법

1. **[Base64 인코더 / 디코더](./base64Converter/)** 입력창에 평문 또는 Base64 문자열을 붙여넣습니다.
2. 목적에 맞게 **인코딩** 또는 **디코딩** 버튼을 클릭합니다.
3. 결과창에 출력된 값을 복사해 사용합니다.

## 자주 묻는 질문

### 일반 \`btoa()\` 함수와 무엇이 다른가요?

브라우저 기본 \`btoa()\`는 1바이트 Latin-1 문자만 처리해 한글 입력 시 오류가 발생합니다. 이 도구는 문자열을 UTF-8 바이트 배열로 먼저 변환한 뒤 Base64로 인코딩해 한글을 완벽히 지원합니다.

### Base64는 암호화인가요?

아닙니다. Base64는 데이터를 텍스트로 안전하게 전송하기 위한 인코딩 방식이므로 누구나 디코딩할 수 있습니다. 보안이 필요한 데이터는 별도 암호화가 필요합니다.

## 보안 및 로컬 처리

입력한 문자열과 토큰 데이터는 브라우저 내부에서만 처리되며 외부로 전송되지 않습니다.`
  },

  textCounter: {
    toolSummary: "Count characters with spaces, characters without spaces, word count, and exact UTF-8 byte size in real time while typing.",
    highlights: [
      "Simultaneously tracks four metrics: With Spaces, Without Spaces, Words, and UTF-8 Bytes.",
      "Accurate UTF-8 byte calculation using TextEncoder (e.g., 1 byte per ASCII character, 3 bytes per Korean Hangul syllable).",
      "Zero-latency real-time updates ideal for resumes, social posts, database field limits, and SMS checks."
    ],
    en: `# Word, Character & Byte Counter Guide

## Overview

The **[Word, Character & Byte Counter](./textCounter/)** calculates character counts (both including and excluding whitespace), total word count, and exact UTF-8 byte length instantaneously as you type or paste text.

## Key Features

- **4 Real-Time Metrics**: View **With Spaces**, **No Spaces**, **Words**, and **UTF-8 Bytes** side by side.
- **Accurate UTF-8 Byte Sizing**: Uses \`TextEncoder\` to count exact bytes—essential for APIs, database \`VARCHAR\` limits, or SMS gateways where non-ASCII characters consume 2–4 bytes each.
- **Instant Updates**: Recalculates on every keystroke or paste without submitting a form.

## How to Use

1. Open the **[Word, Character & Byte Counter](./textCounter/)**.
2. Type or paste your draft into the **Input Text** field.
3. Read the live counters below the editor immediately.

## Frequently Asked Questions

### Why is the UTF-8 byte count larger than the character count?

English letters and digits use 1 byte in UTF-8, while Korean Hangul, Chinese, and Japanese characters typically use 3 bytes each, and emojis use 4 bytes.

### How are words counted?

Words are counted by splitting whitespace-separated tokens after trimming leading and trailing spaces.

## Privacy & Local Processing

All text analysis takes place locally in your browser so drafts, essays, and private messages stay on your device.`,
    ko: `# 글자수 & 바이트 계산기 사용 가이드

## 개요

**[글자수 & 바이트 계산기](./textCounter/)**는 자기소개서, 블로그 원고, SNS 게시글, DB 컬럼 길이 제한을 확인할 때 공백 포함/제외 글자수와 단어 수, 그리고 정확한 UTF-8 바이트(Byte) 크기를 실시간으로 계산해 주는 도구입니다.

## 주요 기능

- **4가지 핵심 지표 실시간 표시**: **공백 포함**, **공백 제외**, **단어 수**, **UTF-8 바이트**를 한눈에 확인합니다.
- **정확한 UTF-8 바이트 계산**: 영문·숫자(1바이트), 한글(3바이트), 이모지(4바이트) 기준을 \`TextEncoder\`로 정확히 산출합니다.
- **즉시 반영**: 입력하거나 붙여넣는 즉시 지연 없이 숫자가 갱신됩니다.

## 사용 방법

1. **[글자수 & 바이트 계산기](./textCounter/)** 페이지의 입력 영역에 텍스트를 입력하거나 붙여넣습니다.
2. 하단 통계 카드에서 공백 포함/제외 글자수, 단어 수, 바이트 수를 확인합니다.

## 자주 묻는 질문

### 글자수와 UTF-8 바이트 수가 다른 이유는 무엇인가요?

UTF-8 인코딩에서 영문과 공백은 1바이트지만 한글은 1글자당 3바이트, 일부 이모지는 4바이트를 차지하기 때문입니다.

### 자기소개서 글자수 체크에도 사용할 수 있나요?

네. 대부분의 채용 사이트가 기준으로 삼는 **공백 포함**과 **공백 제외** 글자수를 동시에 비교할 수 있어 편리합니다.

## 보안 및 로컬 처리

작성 중인 문서나 원고는 서버에 저장되거나 전송되지 않고 브라우저 내에서만 계산됩니다.`
  },

  urlEncoder: {
    toolSummary: "Safely percent-encode query strings and URLs using encodeURIComponent, or decode encoded URLs back to human-readable UTF-8 text.",
    highlights: [
      "Encodes reserved characters, spaces, and multilingual query parameters with standard percent-encoding.",
      "Decodes complex query strings back into readable text while catching invalid % sequences.",
      "Includes one-click Copy and Clear actions for debugging webhooks, redirects, and REST API URLs."
    ],
    en: `# URL Encoder & Decoder Guide

## Overview

The **[URL Encoder / Decoder](./urlEncoder/)** converts unsafe or non-ASCII characters in URLs and query parameters into valid percent-encoded strings (such as \`%20\` or UTF-8 hex sequences) and decodes encoded links back into readable text.

## Key Features

- **Standard Percent-Encoding**: Uses \`encodeURIComponent\` so spaces, ampersands (\`&\`), equals signs (\`=\`), slashes, and Unicode words are safely escaped for query parameters.
- **Clean Decoding**: Restores encoded URLs or callback parameters with \`decodeURIComponent\` and reports malformed escape sequences clearly.
- **Quick Copy & Reset**: Copy results in one click or clear both panels immediately.

## How to Use

1. Open the **[URL Encoder / Decoder](./urlEncoder/)** and paste a URL, query value, or encoded string into **Input**.
2. Click **Encode** to escape special characters or **Decode** to restore readable text.
3. Click **Copy** to copy the converted output.

## Frequently Asked Questions

### When should I encode a URL value?

Always URL-encode dynamic query parameter values—especially when they contain spaces, \`&\`, \`?\`, \`#\`, nested URLs (such as \`redirect_uri\`), or non-English characters.

### Why did decoding show an error?

A malformed \`%\` sequence (like \`%ZZ\` or a truncated \`%\` at the end of a string) cannot be decoded as valid UTF-8.

## Privacy & Local Processing

All URL encoding and decoding happens inside your browser, keeping private query tokens and internal endpoints confidential.`,
    ko: `# URL 인코더 / 디코더 사용 가이드

## 개요

**[URL 인코더 / 디코더](./urlEncoder/)**는 웹 주소(URL)나 쿼리 파라미터에 포함된 공백, 특수문자(\`&\`, \`?\`, \`=\`), 한글 등을 표준 퍼센트 인코딩(\`%XX\`)으로 변환하거나, 인코딩된 긴 주소를 읽기 쉬운 원문으로 복원하는 도구입니다.

## 주요 기능

- **표준 퍼센트 인코딩**: \`encodeURIComponent\` 기반으로 쿼리 파라미터 값에 들어가야 할 특수문자와 한글을 안전하게 변환합니다.
- **즉시 디코딩 및 오류 안내**: 인코딩된 URL을 깔끔하게 복원하며 잘못된 \`%\` 시퀀스가 있을 경우 오류를 표시합니다.
- **원클릭 복사**: 변환된 결과를 즉시 복사해 API 테스트나 리다이렉트 설정에 활용할 수 있습니다.

## 사용 방법

1. **[URL 인코더 / 디코더](./urlEncoder/)** 입력란에 변환할 문자열이나 인코딩된 URL을 넣습니다.
2. **Encode** 또는 **Decode** 버튼을 클릭합니다.
3. 출력된 결과를 확인하고 **Copy** 버튼으로 복사합니다.

## 자주 묻는 질문

### 전체 URL을 넣어야 하나요, 파라미터 값만 넣어야 하나요?

\`https://\`나 \`?\`, \`/\`까지 모두 \`%3A\`, \`%2F\`로 변환되므로, 일반적으로는 \`redirect_uri=\` 뒤에 붙는 **파라미터 값**만 인코딩할 때 가장 유용합니다. 인코딩된 전체 URL을 읽을 때는 디코딩 기능을 그대로 사용하시면 됩니다.

## 보안 및 로컬 처리

내부 테스트 URL이나 액세스 토큰이 포함된 쿼리 문자열도 외부 서버로 전송되지 않고 로컬에서만 변환됩니다.`
  },

  uuidGenerator: {
    toolSummary: "Generate bulk RFC 4122 Version 4 UUIDs using cryptographically secure randomness with options for uppercase and hyphenless formatting.",
    highlights: [
      "Generates 1 to 100 UUID v4 identifiers in one click using crypto.randomUUID / crypto.getRandomValues.",
      "Toggle Uppercase formatting and No Hyphens (32-char compact hex) dynamically.",
      "Copy all generated UUIDs as a newline-separated list directly to your clipboard."
    ],
    en: `# UUID v4 Generator Guide

## Overview

The **[UUID v4 Generator](./uuidGenerator/)** creates cryptographically random Version 4 Universally Unique Identifiers (UUIDs) directly in your browser. Use it to populate database primary keys, mock test fixtures, trace IDs, or correlation tokens in bulk.

## Key Features

- **Bulk Generation (1–100)**: Choose any count between 1 and 100 to generate a clean list of unique IDs simultaneously.
- **Cryptographically Random**: Uses the browser's Web Crypto API (\`crypto.randomUUID\` / \`crypto.getRandomValues\`) rather than weak \`Math.random()\`.
- **Flexible Formatting**: Toggle **Uppercase** (\`A–F\`) or **No Hyphens** (32-character hex strings) according to your schema requirements.

## How to Use

1. Open the **[UUID v4 Generator](./uuidGenerator/)** and set **Count** (default 5, up to 100).
2. Optionally check **Uppercase** or **No Hyphens**.
3. Click **Generate** for a fresh batch and **Copy** to copy every line at once.

## Frequently Asked Questions

### What makes UUID v4 unique?

A Version 4 UUID contains 122 random bits (with 6 fixed version/variant bits), making accidental collisions across systems astronomically unlikely.

### When should I use the "No Hyphens" option?

Some databases, URL slugs, or legacy APIs expect compact 32-character hexadecimal strings without \`-\` separators.

## Privacy & Local Processing

Every UUID is generated on your own machine using Web Crypto APIs with zero network calls.`,
    ko: `# UUID v4 생성기 사용 가이드

## 개요

**[UUID v4 생성기](./uuidGenerator/)**는 데이터베이스 기본 키(PK), 테스트용 더미 식별자, API 추적 ID 등에 쓰이는 표준 RFC 4122 버전 4 UUID를 한 번에 최대 100개까지 즉시 생성하는 도구입니다.

## 주요 기능

- **대량 일괄 생성**: 1개부터 최대 100개까지 원하는 개수만큼 한 번에 생성할 수 있습니다.
- **암호학적 난수 생성**: 단순 \`Math.random()\`이 아닌 브라우저 Web Crypto API(\`crypto.randomUUID\` / \`crypto.getRandomValues\`)를 사용합니다.
- **포맷 옵션**: **대문자(Uppercase)** 및 **하이픈(-) 제거(32자리 문자열)** 옵션을 실시간으로 적용할 수 있습니다.

## 사용 방법

1. **[UUID v4 생성기](./uuidGenerator/)**에서 생성할 **개수(Count)**를 지정합니다.
2. 필요에 따라 **대문자** 또는 **하이픈(-) 제거** 체크박스를 선택합니다.
3. **생성(Generate)**을 누른 뒤 **복사(Copy)** 버튼으로 전체 목록을 복사합니다.

## 자주 묻는 질문

### UUID v4의 충돌 가능성은 없나요?

UUID v4는 122비트의 무작위 난수로 구성되어 사실상 중복 확률이 0에 수렴하므로 분산 환경에서도 안전하게 사용할 수 있습니다.

## 보안 및 로컬 처리

생성된 식별자는 서버에 기록되지 않으며 사용자 브라우저 메모리에서만 만들어집니다.`
  },

  passwordGenerator: {
    toolSummary: "Generate strong random passwords (4–128 characters) with customizable uppercase, lowercase, numbers, and symbol sets using Web Crypto randomness.",
    highlights: [
      "Customizable password length from 4 up to 128 characters with instant strength indicator (Weak / Medium / Strong).",
      "Toggle Uppercase (A–Z), Lowercase (a–z), Numbers (0–9), and Symbols individually.",
      "Powered by crypto.getRandomValues() entirely offline inside your browser."
    ],
    en: `# Strong Password Generator Guide

## Overview

The **[Strong Password Generator](./passwordGenerator/)** creates unpredictable, high-entropy passwords locally using your browser's cryptographic random number generator (\`crypto.getRandomValues\`). Customize length and character classes to meet any website or infrastructure security policy.

## Key Features

- **Flexible Length (4–128 Characters)**: Generate standard 16-character passwords or long 32–64 character passkeys and secrets.
- **Granular Character Sets**: Independently include or exclude **A–Z**, **a–z**, **0–9**, and **Symbols** (\`!@#$%^&*()-_=+[]{};:,.<>?\`).
- **Real-Time Strength Indicator**: Automatically classifies generated passwords as Weak, Medium (10+ chars), or Strong (14+ chars).

## How to Use

1. Open the **[Strong Password Generator](./passwordGenerator/)** and set your desired **Length**.
2. Check the character classes allowed by your target service.
3. Click **Generate** until satisfied, then click **Copy** to place the password on your clipboard.

## Frequently Asked Questions

### Why is length more important than complex substitutions?

Increasing password length exponentially increases the combinations an attacker must test. Combining 16+ characters with mixed character sets provides strong protection against brute-force attacks.

### Are generated passwords ever logged or sent anywhere?

Never. Generation happens inside your browser using \`crypto.getRandomValues()\`, and nothing is transmitted over the network.

## Privacy & Local Processing

No analytics or backend storage touches your generated credentials—close the tab and nothing remains.`,
    ko: `# 강력한 비밀번호 생성기 사용 가이드

## 개요

**[강력한 비밀번호 생성기](./passwordGenerator/)**는 브라우저의 암호학적 난수 생성기(\`crypto.getRandomValues\`)를 사용해 예측 불가능한 고강도 비밀번호를 즉시 생성해 주는 보안 도구입니다.

## 주요 기능

- **자유로운 길이 설정**: 4자리부터 최대 128자리까지 원하는 길이로 생성할 수 있습니다.
- **문자 조합 제어**: 대문자(\`A-Z\`), 소문자(\`a-z\`), 숫자(\`0-9\`), 특수문자(\`!@#$...\`) 포함 여부를 개별 선택할 수 있습니다.
- **강도 표시**: 길이에 따라 Weak / Medium(10자 이상) / Strong(14자 이상) 강도 상태를 바로 확인할 수 있습니다.

## 사용 방법

1. **[강력한 비밀번호 생성기](./passwordGenerator/)**에서 원하는 **길이(Length)**를 입력합니다.
2. 사용할 문자 조합 체크박스를 선택합니다.
3. **생성(Generate)**을 누른 뒤 **복사(Copy)** 버튼으로 복사합니다.

## 자주 묻는 질문

### 안전한 비밀번호 길이는 몇 자 이상인가요?

일반 계정에는 최소 12~16자 이상, 관리자 계정이나 API 시크릿 키에는 20자 이상과 영문 대소문자·숫자·특수문자 혼합을 권장합니다.

### 생성한 비밀번호가 서버에 기록되나요?

전혀 기록되지 않습니다. 모든 난수 생성은 사용자 PC/스마트폰 브라우저 내부에서만 실행됩니다.

## 보안 및 로컬 처리

네트워크 통신 없이 오프라인에서도 동일하게 동작하므로 민감한 계정 비밀번호 생성에 안심하고 사용할 수 있습니다.`
  },

  hashGenerator: {
    toolSummary: "Compute SHA-1, SHA-256, SHA-384, and SHA-512 cryptographic digests simultaneously in real time using the browser Web Crypto API.",
    highlights: [
      "Generates SHA-1, SHA-256, SHA-384, and SHA-512 hex digests simultaneously on every keystroke.",
      "Built on native window.crypto.subtle.digest with UTF-8 encoding.",
      "Ideal for verifying checksums, testing webhook signatures, and comparing hash outputs without exposing inputs."
    ],
    en: `# SHA Hash Generator Guide

## Overview

The **[SHA Hash Generator](./hashGenerator/)** computes four standard cryptographic hash digests—**SHA-1**, **SHA-256**, **SHA-384**, and **SHA-512**—simultaneously in real time as you type or paste text.

## Key Features

- **Four Algorithms at Once**: Immediately compare 160-bit (SHA-1), 256-bit (SHA-256), 384-bit (SHA-384), and 512-bit (SHA-512) lowercase hexadecimal digests.
- **Native Web Crypto API**: Powered by \`crypto.subtle.digest\` for standards-compliant UTF-8 hashing at native speed.
- **Zero-Click Real-Time Output**: Updates all four digest boxes automatically as input changes.

## How to Use

1. Open the **[SHA Hash Generator](./hashGenerator/)**.
2. Type or paste any text string into the input textarea.
3. Copy the SHA-1, SHA-256, SHA-384, or SHA-512 hex digest directly from the output blocks.

## Frequently Asked Questions

### Which SHA algorithm should I use for modern applications?

Use **SHA-256** (or **SHA-512**) for integrity verification, webhook checks, and modern cryptographic workflows. Avoid SHA-1 for security-critical collision resistance, as it is kept primarily for legacy compatibility.

### Can a SHA hash be reversed back into the original text?

No. SHA functions are one-way cryptographic digests; identical inputs always produce the same hash, but the original text cannot be mathematically decrypted from the digest.

## Privacy & Local Processing

Because hashing executes via your browser's \`crypto.subtle\` engine, sensitive strings and test payloads never leave your computer.`,
    ko: `# SHA 해시 생성기 사용 가이드

## 개요

**[SHA 해시 생성기](./hashGenerator/)**는 입력한 텍스트의 **SHA-1**, **SHA-256**, **SHA-384**, **SHA-512** 암호화 해시값(Hex Digest)을 입력과 동시에 실시간으로 계산해 주는 도구입니다.

## 주요 기능

- **4종 해시 동시 계산**: 한 번의 입력으로 SHA-1, SHA-256, SHA-384, SHA-512 결과를 한 화면에서 비교할 수 있습니다.
- **네이티브 Web Crypto 엔진**: 브라우저 내장 \`crypto.subtle.digest\` API를 사용해 UTF-8 텍스트를 빠르고 정확하게 해싱합니다.
- **실시간 업데이트**: 별도 변환 버튼 없이 글자를 입력하는 즉시 결과가 갱신됩니다.

## 사용 방법

1. **[SHA 해시 생성기](./hashGenerator/)** 입력창에 해시값을 구할 문자열을 입력하거나 붙여넣습니다.
2. 하단에 표시된 SHA-1 / SHA-256 / SHA-384 / SHA-512 결과 박스에서 필요한 값을 복사합니다.

## 자주 묻는 질문

### 어떤 SHA 알고리즘을 선택하는 것이 좋나요?

신규 프로젝트의 데이터 무결성 검증이나 체크섬 확인에는 **SHA-256** 또는 **SHA-512** 사용을 권장합니다. SHA-1은 구형 시스템 호환 확인용으로 참고하세요.

### 생성된 해시값으로 원본 문자열을 복호화할 수 있나요?

아니요. 해시는 단방향 요약(Digest) 함수이므로 결과값만으로 원본 문자열을 역산할 수 없습니다.

## 보안 및 로컬 처리

모든 해시 연산은 로컬 브라우저 내부에서만 실행되어 테스트 데이터가 외부로 전송되지 않습니다.`
  },

  timestampConverter: {
    toolSummary: "Convert Unix timestamps (both 10-digit seconds and 13-digit milliseconds) to local date/time, UTC ISO 8601, and back instantly.",
    highlights: [
      "Automatically detects both seconds (10-digit) and milliseconds (13-digit) Unix epoch timestamps.",
      "Displays both Local Date/Time and UTC ISO 8601 output simultaneously.",
      "Bidirectional conversion from any date/time input back to epoch seconds and milliseconds, plus a Now button."
    ],
    en: `# Unix Timestamp Converter Guide

## Overview

The **[Unix Timestamp Converter](./timestampConverter/)** translates numeric Unix epoch timestamps into human-readable local and UTC dates, and converts calendar dates back into Unix timestamps in both seconds and milliseconds.

## Key Features

- **Auto Seconds/Milliseconds Detection**: Paste a 10-digit second timestamp (e.g., \`1700000000\`) or a 13-digit millisecond timestamp (e.g., \`1700000000000\`)—the converter distinguishes them automatically.
- **Dual Local & UTC View**: See your browser's local timezone alongside standard **UTC (ISO 8601)** formatting at a glance.
- **Date-to-Timestamp Lookup**: Pick any date and time down to the second or click **Now** to grab the current epoch time.

## How to Use

1. Open the **[Unix Timestamp Converter](./timestampConverter/)**.
2. Enter a numeric value in **Unix Timestamp (sec or ms)** to inspect its local and UTC dates, OR choose a date/time in **Date / Time (Local)** to obtain its epoch values.
3. Click **Now** anytime to sync to the current second.

## Frequently Asked Questions

### What is the difference between 10-digit and 13-digit timestamps?

Unix time in **seconds** (used by Linux, JWT \`exp\`/\`iat\`, and many SQL functions) is around 10 digits (\`~1.7e9\`). **Milliseconds** (used by JavaScript \`Date.now()\` and Java) have 13 digits (\`~1.7e12\`).

### Does the converter display times in UTC or my local timezone?

Both. Converting a numeric timestamp shows your browser's local date and time alongside the exact ISO-8601 UTC string (\`...Z\`), so you can compare server UTC logs with local wall-clock time right away.

### Can it handle timestamps before 1970 or far in the future?

Yes. Negative timestamps represent dates before January 1, 1970 (UTC), and larger positive timestamps convert future expiration or scheduling dates accurately.

## Privacy & Local Processing

All date math uses your browser's built-in \`Date\` engine with zero server communication.`,
    ko: `# Unix 타임스탬프 변환기 사용 가이드

## 개요

**[Unix 타임스탬프 변환기](./timestampConverter/)**는 서버 로그, JWT 토큰(\`exp\`, \`iat\`), 데이터베이스에 저장된 숫자형 Unix Epoch 시간을 사람이 읽을 수 있는 로컬 날짜/시간과 UTC ISO 8601 형식으로 즉시 변환해 주는 도구입니다.

## 주요 기능

- **초(10자리) / 밀리초(13자리) 자동 판별**: 초 단위 타임스탬프와 JavaScript 등에서 쓰는 밀리초(\`ms\`) 단위를 자동으로 구분해 변환합니다.
- **로컬 시간 + UTC 동시 확인**: 현재 브라우저 시간대 기준 시각과 표준 **UTC (ISO)** 문자열을 함께 출력합니다.
- **날짜 → 타임스탬프 역변환**: 날짜와 시각을 직접 선택하거나 **현재(Now)** 버튼을 눌러 즉시 Epoch 값을 얻을 수 있습니다.

## 사용 방법

1. **[Unix 타임스탬프 변환기](./timestampConverter/)**의 숫자 입력란에 타임스탬프를 입력하면 즉시 로컬/UTC 날짜가 표시됩니다.
2. 반대로 날짜 입력란을 변경하면 해당 시각의 초·밀리초 단위 타임스탬프가 계산됩니다.

## 자주 묻는 질문

### 10자리와 13자리 숫자는 어떤 차이가 있나요?

10자리는 **초(Seconds)** 단위(예: 만료 시각 \`exp\`, 서버 로그 시간)이며, 13자리는 **밀리초(Milliseconds)** 단위입니다. 1000을 곱하거나 나누면 서로 변환됩니다.

### UTC 기준 시간과 한국(로컬) 시간을 함께 볼 수 있나요?

네. 타임스탬프를 변환하면 내 기기의 현재 시간대 기준 날짜와 세계 표준시(UTC) 문자열을 동시에 확인할 수 있어 해외 서버 로그를 대조할 때 편리합니다.

### 1970년 이전 날짜나 아주 먼 미래 날짜도 변환되나요?

네. 1970년 1월 1일 이전 시점은 음수(-) 타임스탬프로 표시되며, 미래의 예약·만료 일시도 자릿수에 맞춰 정확하게 날짜로 바꿔 줍니다.

## 보안 및 로컬 처리

모든 날짜 계산은 사용자 브라우저 내에서 즉시 실행되며 서버로 데이터를 보내지 않습니다.`
  },

  colorConverter: {
    toolSummary: "Pick colors visually or paste HEX codes to convert cleanly between HEX, RGB, and HSL formats with a live preview swatch.",
    highlights: [
      "Synchronized native color picker, 6-digit HEX input, and live visual color swatch.",
      "Outputs standard CSS-ready HEX, rgb(r, g, b), and hsl(h, s%, l%) values simultaneously.",
      "Instant updates for UI design, CSS theme tokens, and accessibility contrast checks."
    ],
    en: `# Color Converter & Picker Guide

## Overview

The **[Color Converter & Picker](./colorConverter/)** lets designers and front-end developers convert colors effortlessly between **HEX**, **RGB**, and **HSL** formats using either a visual color picker or direct HEX entry.

## Key Features

- **Visual Color Picker & Swatch**: Pick any color interactively or type a 6-digit hex code (like \`#2563EB\`) and preview it immediately on a large swatch.
- **Simultaneous CSS Outputs**: View normalized uppercase **HEX**, **RGB** (\`rgb(r, g, b)\`), and **HSL** (\`hsl(h, s%, l%)\`) values side by side.
- **Zero Friction Workflow**: Ideal for copying CSS variables, Tailwind colors, or Figma values.

## How to Use

1. Open the **[Color Converter & Picker](./colorConverter/)**.
2. Click the color picker input or type a valid 6-digit HEX code into the text field.
3. Read and copy the converted HEX, RGB, and HSL strings below.

## Frequently Asked Questions

### When should I prefer HSL over HEX or RGB?

**HSL** (Hue, Saturation, Lightness) makes it easy to create consistent hover states, dark-mode variants, and tonal palettes simply by adjusting Lightness (\`L%\`) while keeping Hue and Saturation fixed.

### Can I enter 3-digit shorthand HEX colors like \`#f60\`?

Yes. Both standard 6-digit (\`#ff6600\`) and 3-digit shorthand (\`#f60\`) HEX codes are recognized and automatically normalized into full HEX, RGB, and HSL values.

### Why do converted HSL values sometimes differ by 1% from another design app?

HSL percentages are rounded to clean integers for CSS readability, so reverse-converting a rounded HSL value back to HEX can occasionally shift a channel by 1 step out of 255.

## Privacy & Local Processing

All color space conversions run instantly inside your browser with no external requests.`,
    ko: `# 색상 코드 변환기 사용 가이드

## 개요

**[색상 코드 변환기](./colorConverter/)**는 웹 디자인과 CSS 스타일링 시 자주 쓰는 **HEX**, **RGB**, **HSL** 색상 코드를 컬러 피커나 16진수 입력만으로 한 번에 상호 변환해 주는 도구입니다.

## 주요 기능

- **실시간 컬러 피커 & 미리보기**: 색상 선택기나 6자리 HEX 코드 입력(\`#2563EB\` 등) 시 큰 색상 견본 박스에 즉시 반영됩니다.
- **3가지 포맷 동시 출력**: 정규화된 **HEX**, **RGB** (\`rgb(r, g, b)\`), **HSL** (\`hsl(h, s%, l%)\`) 값을 바로 복사할 수 있는 형태로 보여줍니다.

## 사용 방법

1. **[색상 코드 변환기](./colorConverter/)**에서 컬러 피커를 클릭하거나 HEX 코드를 입력합니다.
2. 하단에 변환된 HEX, RGB, HSL 코드를 확인해 CSS나 디자인 툴에 붙여넣습니다.

## 자주 묻는 질문

### HEX, RGB, HSL 중 언제 HSL을 쓰면 좋은가요?

버튼 호버 색상이나 다크 모드 톤을 맞출 때 색상(Hue)과 채도(Saturation)는 고정하고 **명도(Lightness)**만 조절하면 일관된 디자인 시스템을 만들기 쉽습니다.

### \`#f60\`처럼 3자리로 줄여 쓴 HEX 코드도 변환되나요?

네. 6자리(\`#ff6600\`)와 3자리 축약형(\`#f60\`)을 모두 인식해 전체 HEX, RGB, HSL 값으로 자동 변환해 줍니다.

### 변환된 HSL 값을 다른 디자인 툴에 넣었을 때 미세하게 1 정도 차이가 날 수 있나요?

HSL 수치는 읽기 편하도록 소수점 없이 정수로 반올림해 표시하므로, 256단계 RGB로 다시 역변환할 때 반올림으로 1단계 정도 오차가 생길 수 있습니다.

## 보안 및 로컬 처리

모든 색상 변환 연산은 브라우저 내에서 즉시 처리됩니다.`
  },

  imageResizer: {
    toolSummary: "Resize image pixel dimensions with optional aspect-ratio lock and export as compressed JPEG, PNG, or WebP files locally.",
    highlights: [
      "Resize width and height in pixels with automatic Aspect Ratio Lock.",
      "Export in JPEG, PNG, or WebP with adjustable compression quality (0.1 to 1.0).",
      "Live image preview and client-side Canvas processing—no image ever uploaded."
    ],
    en: `# Image Resizer & Compressor Guide

## Overview

The **[Image Resizer & Compressor](./imageResizer/)** shrinks oversized photos and exports web-optimized **JPEG**, **PNG**, or **WebP** images directly in your browser using the HTML5 Canvas API.

## Key Features

- **Exact Pixel Resizing**: Set target **Width (px)** and **Height (px)** with **Lock Aspect Ratio** enabled by default to prevent stretching.
- **Format & Quality Control**: Convert between JPEG, PNG, and WebP while tuning compression quality from \`0.1\` to \`1.0\` (default \`0.85\`).
- **Live Preview & Instant Download**: Inspect the loaded image before downloading the resized file.

## How to Use

1. Open the **[Image Resizer & Compressor](./imageResizer/)** and select an image file.
2. Adjust **Width (px)** or **Height (px)** (the other dimension updates automatically while aspect ratio is locked).
3. Choose output format (**JPEG**, **PNG**, or **WebP**) and **Quality**, then click **Download**.

## Frequently Asked Questions

### Which format gives the smallest file size for websites?

**WebP** typically delivers 25–35% smaller file sizes than JPEG at equivalent visual quality and supports transparency like PNG.

### Does quality \`0.85\` apply to PNG exports?

Lossy quality compression affects **JPEG** and **WebP** exports. **PNG** is lossless, so reducing pixel dimensions is the primary way to shrink PNG file size.

## Privacy & Local Processing

Your images are drawn and re-encoded solely inside your browser Canvas—nothing is uploaded to any server.`,
    ko: `# 이미지 리사이저 & 압축기 사용 가이드

## 개요

**[이미지 리사이저 & 압축기](./imageResizer/)**는 웹 업로드나 블로그 포스팅 전, 용량이 큰 사진의 가로·세로 픽셀 크기를 줄이고 **JPEG**, **PNG**, **WebP** 포맷으로 압축 저장할 수 있는 브라우저 기반 도구입니다.

## 주요 기능

- **비율 고정 리사이징**: **비율 고정(Lock Aspect Ratio)** 옵션을 켜면 너비 또는 높이 중 하나만 입력해도 원본 비율에 맞춰 자동 계산됩니다.
- **포맷 변환 및 품질 조절**: JPEG, PNG, WebP 변환과 \`0.1 ~ 1.0\` 압축 품질(기본 \`0.85\`) 설정을 지원합니다.
- **즉시 미리보기 & 다운로드**: 원본 이미지를 확인한 뒤 바로 최적화된 파일을 저장할 수 있습니다.

## 사용 방법

1. **[이미지 리사이저 & 압축기](./imageResizer/)**에서 이미지 파일을 선택합니다.
2. 원하는 **너비(px)** / **높이(px)**와 **품질(Quality)**, 출력 포맷을 설정합니다.
3. **다운로드** 버튼을 클릭해 결과 파일을 저장합니다.

## 자주 묻는 질문

### 웹 최적화에는 어떤 포맷이 가장 유리한가요?

일반 사진과 웹 배너는 **WebP**로 저장하면 JPEG보다 파일 용량을 크게 줄이면서도 선명한 화질을 유지할 수 있습니다.

### PNG 선택 시 품질(0.1~1.0) 설정도 적용되나요?

PNG는 무손실 포맷이므로 품질 슬라이더는 **JPEG**와 **WebP** 압축에 적용됩니다. PNG 용량을 줄이려면 픽셀 크기를 낮추거나 WebP로 변환하는 것이 효과적입니다.

## 보안 및 로컬 처리

선택한 사진은 HTML5 Canvas를 통해 사용자 기기 메모리에서만 처리되므로 개인 사진이나 내부 자료도 안심하고 변환할 수 있습니다.`
  },

  caseConverter: {
    toolSummary: "Transform English text and variable names across UPPERCASE, lowercase, Title Case, camelCase, snake_case, and kebab-case in one click.",
    highlights: [
      "Supports six popular casing styles: UPPERCASE, lowercase, Title Case, camelCase, snake_case, and kebab-case.",
      "Bridges prose formatting (Title Case) and developer naming conventions (camelCase, snake_case, kebab-case).",
      "One-click Copy button for fast editing of headings, CSS slugs, JSON keys, and database columns."
    ],
    en: `# Text Case Converter Guide

## Overview

The **[Text Case Converter](./caseConverter/)** instantly reformats headings, URLs, and programming identifiers across six standard naming styles: **UPPERCASE**, **lowercase**, **Title Case**, **camelCase**, **snake_case**, and **kebab-case**.

## Key Features

- **Prose Casing**: Convert entire paragraphs to **UPPERCASE**, **lowercase**, or **Title Case** for titles and headings.
- **Code & Slug Casing**: Convert multi-word phrases, camelCase identifiers, or underscored names into **camelCase**, **snake_case**, or **kebab-case**.
- **Instant Copy**: Copy the transformed text directly into your editor or IDE.

## How to Use

1. Open the **[Text Case Converter](./caseConverter/)** and type or paste your text.
2. Click any of the six case buttons (**UPPERCASE**, **lowercase**, **Title Case**, **camelCase**, **snake_case**, **kebab-case**).
3. Click **Copy** to copy the updated text.

## Frequently Asked Questions

### Where is each developer case style typically used?

**camelCase** is standard for JavaScript/TypeScript variables and JSON properties, **snake_case** is common in Python and SQL database columns, and **kebab-case** is preferred for URL slugs and CSS class names.

### How does the converter split words from existing camelCase or snake_case text?

It automatically detects uppercase boundaries (such as \`userName\`), spaces, underscores (\`_\`), and hyphens (\`-\`) so you can convert directly between any two naming styles.

### What is the difference between \`Title Case\` and \`UPPERCASE\`?

\`UPPERCASE\` turns every letter into a capital letter, whereas \`Title Case\` capitalizes only the first letter of each word—ideal for article headlines and UI labels.

## Privacy & Local Processing

All string transformations happen locally in your browser without transmitting text anywhere.`,
    ko: `# 영문 대소문자 & 케이스 변환기 사용 가이드

## 개요

**[영문 대소문자 & 케이스 변환기](./caseConverter/)**는 영어 문장이나 변수명, URL 슬러그를 **UPPERCASE**, **lowercase**, **Title Case**, **camelCase**, **snake_case**, **kebab-case** 6가지 스타일로 버튼 한 번에 변환해 주는 도구입니다.

## 주요 기능

- **문서·제목 스타일**: 전체 대문자(**UPPERCASE**), 소문자(**lowercase**), 단어 첫 글자 대문자(**Title Case**) 변환을 지원합니다.
- **개발자 네이밍 컨벤션**: 변수명이나 DB 컬럼, URL 경로에 쓰는 **camelCase**, **snake_case**, **kebab-case** 변환을 지원합니다.

## 사용 방법

1. **[영문 대소문자 & 케이스 변환기](./caseConverter/)** 입력창에 변환할 영문 텍스트를 입력합니다.
2. 원하는 케이스 버튼을 누르면 입력창 내용이 즉시 변환됩니다.
3. **Copy** 버튼을 눌러 복사합니다.

## 자주 묻는 질문

### camelCase, snake_case, kebab-case는 주로 어디에 쓰나요?

**camelCase**는 웹·앱 변수명과 데이터 키에, **snake_case**는 데이터 분석 코드나 데이터베이스 컬럼명에, **kebab-case**는 웹페이지 주소(URL 슬러그)와 스타일 클래스명에 주로 사용됩니다.

### 이미 \`snake_case\`나 \`camelCase\`로 적힌 단어도 바로 다른 형식으로 바꿀 수 있나요?

네. 대문자 경계(\`userName\`), 공백, 밑줄(\`_\`), 하이픈(\`-\`)을 자동으로 구분해 주므로 기존 표기법을 지우지 않고도 곧바로 원하는 형식으로 변환할 수 있습니다.

### \`Title Case\`와 \`UPPERCASE\`는 어떻게 다른가요?

\`UPPERCASE\`는 모든 알파벳을 대문자로 바꾸고, \`Title Case\`는 각 단어의 첫 글자만 대문자로 맞춰 블로그 제목이나 버튼 문구를 정리할 때 적합합니다.

## 보안 및 로컬 처리

입력한 코드나 텍스트는 브라우저 내부에서만 처리됩니다.`
  },

  diffChecker: {
    toolSummary: "Compare two blocks of text or code line by line and highlight added (+), removed (-), and unchanged lines clearly.",
    highlights: [
      "Line-by-line comparison highlighting added lines (+ in green) and removed lines (- in red).",
      "Side-by-side Original Text and Changed Text editors for configs, SQL, JSON, or prose drafts.",
      "Runs completely client-side so proprietary source code and contracts remain private."
    ],
    en: `# Text Diff Checker Guide

## Overview

The **[Text Diff Checker](./diffChecker/)** compares two versions of text, configuration files, or source code line by line and visually highlights additions and deletions.

## Key Features

- **Color-Coded Line Diff**: Displays added lines prefixed with \`+\` in green and removed lines prefixed with \`-\` in red, alongside unchanged context lines.
- **Dual Editor Layout**: Paste **Original Text** on the left and **Changed Text** on the right for easy side-by-side inspection.
- **Fast Cleanup**: Clear both inputs and results anytime with one click.

## How to Use

1. Open the **[Text Diff Checker](./diffChecker/)**.
2. Paste the baseline version into **Original Text** and the modified version into **Changed Text**.
3. Click **Compare** to inspect every added, removed, and unchanged line below.

## Frequently Asked Questions

### Is it safe to compare proprietary code or \`.env\` config files?

Yes. Comparison uses an in-browser LCS (Longest Common Subsequence) diff algorithm—your files never leave your computer.

### How are added, removed, and unchanged lines color-coded?

Lines present only in the original text appear in red with a \`-\` prefix, lines added in the changed text appear in green with a \`+\` prefix, and identical lines stay neutral.

### Does inserting a blank line shift every line after it?

No. Because line alignment compares matching blocks across both texts, inserting or deleting lines in the middle only highlights the changed section rather than marking the rest of the file as different.

## Privacy & Local Processing

No text is uploaded or logged; all diff computation executes purely in client-side JavaScript.`,
    ko: `# 텍스트 비교기 (Diff) 사용 가이드

## 개요

**[텍스트 비교기 (Diff)](./diffChecker/)**는 두 개의 텍스트, 설정 파일, 코드 조각을 줄(Line) 단위로 비교해 추가된 줄(\`+\`)과 삭제된 줄(\`-\`)을 색상으로 한눈에 구분해 주는 도구입니다.

## 주요 기능

- **직관적인 색상 Diff 출력**: 추가된 줄은 초록색(\`+\`), 삭제된 줄은 빨간색(\`-\`), 변경 없는 줄은 기본 회색으로 구분해 보여줍니다.
- **좌우 나란한 입력창**: **원본 텍스트**와 **변경된 텍스트**를 나란히 붙여넣고 비교할 수 있습니다.

## 사용 방법

1. **[텍스트 비교기 (Diff)](./diffChecker/)** 왼쪽에 원본 텍스트, 오른쪽에 수정된 텍스트를 붙여넣습니다.
2. **비교하기(Compare)** 버튼을 클릭해 하단 결과 영역에서 변경 내역을 확인합니다.

## 자주 묻는 질문

### 회사 내부 설정 파일이나 소스 코드를 비교해도 안전한가요?

네. 모든 줄 단위 비교는 사용자 브라우저 내부 메모리에서만 실행되며 외부 서버로 내용이 전송되지 않습니다.

### 추가된 줄과 삭제된 줄은 어떻게 구분되나요?

원본에만 있던 줄은 빨간색(\`-\`), 수정본에 새로 추가된 줄은 초록색(\`+\`)으로 강조되며 변경되지 않은 줄은 기본 배경으로 표시됩니다.

### 중간에 줄이 추가되거나 빠지면 그 아래 줄이 전부 다르게 표시되나요?

아니요. 양쪽 문서의 공통 줄 흐름을 맞춰서 비교하므로, 중간에 몇 줄이 추가되거나 삭제되어도 실제 바뀐 부분만 정확히 골라내어 보여줍니다.

## 보안 및 로컬 처리

민감한 계약서 초안이나 설정 파일도 외부 유출 걱정 없이 안전하게 대조할 수 있습니다.`
  },

  regexTester: {
    toolSummary: "Test JavaScript regular expressions and flags (g, i, m) in real time with match counts and captured substring details.",
    highlights: [
      "Live pattern and flag testing (such as g, i, m) against any multi-line test string.",
      "Displays total match count, exact matched substrings, and character index positions.",
      "Instant invalid-regex syntax error reporting to speed up pattern debugging."
    ],
    en: `# Regex Tester Guide

## Overview

The **[Regex Tester](./regexTester/)** lets you write and debug JavaScript regular expressions interactively. Type a pattern, specify flags, and immediately see every matched substring and its character index against your test text.

## Key Features

- **Real-Time Matching**: Updates match counts and results on every keystroke in the pattern, flags, or test string fields.
- **Flag Support**: Test standard JavaScript regex flags such as \`g\` (global), \`i\` (case-insensitive), \`m\` (multiline), \`s\`, and \`u\`.
- **Index & Error Reporting**: Inspect the exact \`index\` of each match and catch invalid regex syntax immediately in the status bar.

## How to Use

1. Open the **[Regex Tester](./regexTester/)**.
2. Enter your pattern (without surrounding slashes) in **Regex pattern** and flags (e.g., \`gi\`) in **flags**.
3. Type or paste sample data in **Test String** to inspect all matches below.

## Frequently Asked Questions

### Should I include forward slashes \`/\` around the pattern?

No. Enter only the pattern body (for example, \`[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}\`) and place flags like \`gi\` in the separate flags box.

### Why did only one match appear?

Add the \`g\` (global) flag in the flags input to find every match in the test string instead of stopping after the first one.

## Privacy & Local Processing

Patterns and log snippets are evaluated natively by your browser's JavaScript \`RegExp\` engine with zero server calls.`,
    ko: `# 정규식 테스터 (Regex) 사용 가이드

## 개요

**[정규식 테스터 (Regex)](./regexTester/)**는 JavaScript 정규표현식 패턴과 플래그(\`g\`, \`i\`, \`m\` 등)를 입력하고 테스트 문자열에서 일치하는 부분과 인덱스 위치를 실시간으로 확인할 수 있는 도구입니다.

## 주요 기능

- **실시간 매칭 확인**: 패턴, 플래그, 테스트 문자열을 수정하는 즉시 일치 개수와 매칭된 텍스트 목록이 갱신됩니다.
- **플래그 지원**: \`g\`(전체 검색), \`i\`(대소문자 무시), \`m\`(다중 행) 등 JS 정규식 플래그를 조합해 테스트할 수 있습니다.
- **문법 오류 감지**: 잘못된 괄호나 이스케이프 등 정규식 문법 오류를 상태 바에 즉시 표시합니다.

## 사용 방법

1. **[정규식 테스터 (Regex)](./regexTester/)**의 패턴 입력칸에 슬래시(\`/\`)를 제외한 정규식 본문을 입력합니다.
2. 플래그 입력칸에 \`g\`, \`i\` 등 필요한 플래그를 입력합니다.
3. **테스트 문자열**에 샘플 텍스트를 넣어 하단 매칭 결과를 확인합니다.

## 자주 묻는 질문

### 첫 번째 결과만 나오고 나머지가 안 잡힐 때는 어떻게 하나요?

플래그(flags) 입력칸에 전역 검색 플래그인 \`g\`를 추가하면 문자열 전체에서 일치하는 모든 항목을 찾습니다.

## 보안 및 로컬 처리

모든 정규식 실행은 브라우저의 내장 \`RegExp\` 엔진으로만 처리됩니다.`
  },

  markdownPreview: {
    toolSummary: "Write Markdown on the left and view rendered HTML headings, lists, blockquotes, links, and code blocks live on the right with HTML export.",
    highlights: [
      "Split-pane Markdown editor and live rendered preview synchronized on every keystroke.",
      "Supports headings (H1–H3), bold/italic, inline code, blockquotes, ordered/unordered lists, and sanitized links.",
      "One-click Copy HTML button to grab clean generated markup for CMS or documentation."
    ],
    en: `# Markdown Live Previewer Guide

## Overview

The **[Markdown Live Previewer](./markdownPreview/)** provides a clean split-screen workspace to draft README files, documentation, or blog posts in Markdown while watching the formatted HTML update live.

## Key Features

- **Live Split Preview**: Write Markdown in the left editor and see styled headings, lists, blockquotes, code spans, and links on the right immediately.
- **Safe HTML Generation**: Automatically escapes raw HTML and sanitizes links before rendering.
- **Copy Generated HTML**: Click **Copy HTML** anytime to copy the rendered HTML markup straight to your clipboard.

## How to Use

1. Open the **[Markdown Live Previewer](./markdownPreview/)**.
2. Edit the starter Markdown or paste your own README/article draft on the left.
3. Inspect the formatted layout in the **Preview** pane and click **Copy HTML** if you need raw HTML output.

## Frequently Asked Questions

### Which Markdown syntax elements are supported?

Headings (\`#\`, \`##\`, \`###\`), bold (\`**text**\`), italic (\`*text*\`), inline code (\`\` \`code\` \`\`), blockquotes (\`>\`), ordered lists (\`1.\`), bullet lists (\`-\` / \`*\`), and links (\`[label](url)\`).

### Can I copy the rendered HTML output directly for a blog or CMS?

Yes. Click **Copy HTML** in the toolbar to copy the generated HTML markup straight to your clipboard after previewing your formatted document.

### How can I test formatting quickly without writing a draft from scratch?

Use the preloaded sample text or paste any README section into the left editor; the live preview updates immediately on every keystroke.

## Privacy & Local Processing

Your Markdown drafts stay strictly in your browser without any cloud syncing or server uploads.`,
    ko: `# 마크다운 미리보기 & HTML 변환 사용 가이드

## 개요

**[마크다운 미리보기 & HTML 변환](./markdownPreview/)**은 왼쪽 창에 마크다운(Markdown) 문서를 작성하면 오른쪽 창에 서식이 적용된 결과를 실시간으로 보여주고, 변환된 HTML 코드까지 한 번에 복사할 수 있는 에디터입니다.

## 주요 기능

- **실시간 좌우 분할 미리보기**: 제목(\`#\`), 목록, 인용문(\`>\`), 강조(\`**\`), 인라인 코드(\`\` \` \`\`), 링크 문법을 입력 즉시 렌더링합니다.
- **HTML 코드 복사**: **HTML 복사(Copy HTML)** 버튼으로 블로그나 CMS에 바로 붙여넣을 수 있는 HTML 마크업을 가져올 수 있습니다.

## 사용 방법

1. **[마크다운 미리보기 & HTML 변환](./markdownPreview/)** 왼쪽 편집창에 마크다운 텍스트를 작성하거나 붙여넣습니다.
2. 오른쪽 **미리보기** 영역에서 레이아웃을 확인합니다.
3. HTML 태그가 필요할 경우 상단 **HTML 복사** 버튼을 클릭합니다.

## 자주 묻는 질문

### 어떤 마크다운 문법을 지원하나요?

H1~H3 제목, 굵게/기울임, 인라인 코드, 인용구(\`>\`), 순서 있는/없는 목록, 하이퍼링크(\`[제목](URL)\`)를 지원합니다.

### 미리보기된 결과를 HTML 코드로 바로 복사할 수 있나요?

네. 상단의 **HTML 복사** 버튼을 누르면 오른쪽 미리보기 화면에 맞게 변환된 HTML 태그를 클립보드에 복사해 블로그나 문서 편집기에 바로 붙여넣을 수 있습니다.

### 작성한 내용이 많을 때도 지연 없이 바로 보이나요?

네. 별도 변환 버튼을 누를 필요 없이 왼쪽 입력창에 글자를 입력하거나 붙여넣는 즉시 오른쪽 미리보기 화면이 실시간으로 갱신됩니다.

## 보안 및 로컬 처리

작성 중인 글이나 README 초안은 외부 서버로 전송되지 않고 브라우저 내에서만 렌더링됩니다.`
  },

  csvJsonConverter: {
    toolSummary: "Convert CSV spreadsheets (with RFC 4180 quoted fields) into structured JSON arrays and convert JSON arrays back into downloadable CSV.",
    highlights: [
      "Bidirectional CSV → JSON and JSON → CSV conversion in one workspace.",
      "Handles quoted CSV cells containing commas and escaped double quotes cleanly.",
      "Automatically builds consistent header columns when converting arrays of JSON objects to CSV."
    ],
    en: `# CSV ↔ JSON Converter Guide

## Overview

The **[CSV ↔ JSON Converter](./csvJsonConverter/)** turns comma-separated spreadsheet exports into structured JSON object arrays—and converts JSON arrays back into clean CSV tables ready for Excel or Google Sheets.

## Key Features

- **Quoted-Field CSV Parser**: Properly parses CSV cells wrapped in quotes containing commas or escaped \`""\` quotes.
- **JSON Array to CSV**: Collects all keys across objects in a JSON array to build a unified header row and properly escaped CSV rows.
- **One-Click Copy**: Copy the resulting JSON or CSV output directly to your clipboard.

## How to Use

1. Open the **[CSV ↔ JSON Converter](./csvJsonConverter/)** and paste either CSV text or a JSON array into **Input**.
2. Click **CSV → JSON** to convert tabular text into JSON, or **JSON → CSV** to flatten an array of JSON objects into CSV.
3. Click **Copy** to export the converted result.

## Frequently Asked Questions

### What format does JSON → CSV expect?

Provide a JSON array of objects (for example, \`[{"name":"Alice","role":"Dev"},{"name":"Bob","role":"PM"}]\`). Each object becomes one CSV row.

### Does CSV → JSON use the first line as property names?

Yes. The first line of your CSV is treated as the header row, and each subsequent line becomes a JSON object mapped to those header keys.

## Privacy & Local Processing

Spreadsheet exports and customer tables are parsed 100% locally in your browser with zero server uploads.`,
    ko: `# CSV ↔ JSON 변환기 사용 가이드

## 개요

**[CSV ↔ JSON 변환기](./csvJsonConverter/)**는 엑셀이나 구글 시트에서 내보낸 CSV 데이터를 개발에 쓰기 좋은 JSON 객체 배열로 바꾸거나, 반대로 API 응답용 JSON 배열을 CSV 표 형식으로 변환해 주는 도구입니다.

## 주요 기능

- **RFC 따옴표 셀 처리**: 쉼표(\`,\`)나 큰따옴표가 포함된 CSV 셀도 깨지지 않고 정확히 파싱합니다.
- **JSON 배열 → CSV 자동 매핑**: 객체 배열의 모든 키를 수집해 헤더 행을 구성하고 값들을 안전하게 이스케이프해 CSV로 변환합니다.

## 사용 방법

1. **[CSV ↔ JSON 변환기](./csvJsonConverter/)** 입력란에 CSV 또는 JSON 배열 텍스트를 붙여넣습니다.
2. 방향에 맞춰 **CSV → JSON** 또는 **JSON → CSV** 버튼을 클릭합니다.
3. 결과창의 데이터를 **복사(Copy)**해 활용합니다.

## 자주 묻는 질문

### JSON → CSV 변환 시 어떤 JSON 구조여야 하나요?

\`[{"name":"홍길동","age":30}, ...]\` 형태의 **객체 배열(Array of Objects)** 형식이어야 각 객체의 키가 CSV의 열(Column) 이름으로 변환됩니다.

## 보안 및 로컬 처리

회원 목록, 매출 표 등 민감한 데이터도 서버 업로드 없이 브라우저 내에서만 변환됩니다.`
  },

  jwtDecoder: {
    toolSummary: "Inspect JWT Header and Payload claims locally with UTF-8 Base64Url decoding and automatic exp expiration status checks.",
    highlights: [
      "Decodes JWT Header and Payload segments immediately into formatted JSON.",
      "Supports UTF-8 Base64Url decoding so international characters in claims display properly.",
      "Automatically reads the exp claim to display local expiration time and Valid / Expired status."
    ],
    en: `# JWT Token Decoder Guide

## Overview

The **[JWT Token Decoder](./jwtDecoder/)** unpacks JSON Web Tokens (\`header.payload.signature\`) inside your browser so you can inspect claims, algorithms, and token expiration timestamps without pasting sensitive auth tokens into third-party servers.

## Key Features

- **Instant Header & Payload Inspection**: Splits Base64Url segments and pretty-prints both the JWT Header and Payload JSON.
- **UTF-8 Claim Support**: Decodes multi-byte Unicode names or claims accurately.
- **Expiration Check (\`exp\`)**: Automatically converts the numeric \`exp\` Unix timestamp into your local date/time and indicates whether the token is **Valid** or **Expired**.

## How to Use

1. Open the **[JWT Token Decoder](./jwtDecoder/)**.
2. Paste a complete JWT token into the **JWT Token** field.
3. Review the decoded **Header** and **Payload** panels and check the status bar for expiration status.

## Frequently Asked Questions

### Does decoding a JWT verify its cryptographic signature?

No. Decoding reads the Base64Url-encoded Header and Payload locally so you can debug claims. Signature verification must always happen on your backend using your secret or public key.

### Is it safe to paste real session tokens here?

Yes—unlike online tools that log tokens on a server, this decoder runs 100% locally in your browser.

## Privacy & Local Processing

Nothing is transmitted over the network; your authentication tokens remain inside local browser memory.`,
    ko: `# JWT 토큰 디코더 사용 가이드

## 개요

**[JWT 토큰 디코더](./jwtDecoder/)**는 인증에 사용되는 JSON Web Token(\`header.payload.signature\`)의 헤더(Header)와 페이로드(Payload)를 브라우저에서 즉시 디코딩하고 만료 시간(\`exp\`) 유효 여부를 확인해 주는 보안 개발자 도구입니다.

## 주요 기능

- **Header · Payload 즉시 분리**: Base64Url로 인코딩된 JWT 세그먼트를 보기 좋은 JSON 형태로 출력합니다.
- **UTF-8 클레임 지원**: 사용자 이름 등 한글·다국어 클레임 값도 깨짐 없이 디코딩합니다.
- **만료 시각(\`exp\`) 자동 판별**: \`exp\` 필드가 포함된 경우 로컬 시각으로 변환하고 현재 기준 **Valid / Expired** 여부를 표시합니다.

## 사용 방법

1. **[JWT 토큰 디코더](./jwtDecoder/)**의 **JWT 토큰** 입력란에 토큰 문자열을 붙여넣습니다.
2. 아래 **헤더(Header)**와 **페이로드(Payload)** 박스 및 상단 상태 바를 확인합니다.

## 자주 묻는 질문

### 디코딩만으로 토큰 서명이 검증되나요?

아니요. JWT의 헤더와 페이로드는 누구나 읽을 수 있는 Base64Url 인코딩이며, 실제 서명 검증은 반드시 백엔드 서버의 비밀 키/공개 키로 수행해야 합니다.

### 실제 서비스 토큰을 붙여넣어도 외부로 유출되지 않나요?

네. 모든 디코딩은 브라우저 내부에서만 동작하며 어떠한 서버 요청도 발생하지 않습니다.

## 보안 및 로컬 처리

인증 토큰이 네트워크를 통해 외부로 전송되지 않으므로 로컬 개발 및 스테이징 디버깅에 안전하게 사용할 수 있습니다.`
  },

  loremGenerator: {
    toolSummary: "Generate customizable placeholder Lorem Ipsum paragraphs or sentences with one-click clipboard copy for UI mockups and layouts.",
    highlights: [
      "Switch between Paragraph mode and Sentence mode with customizable count (1–50).",
      "Always starts with classic Lorem ipsum phrasing while cycling natural Latin sentences.",
      "One-click Copy button for fast insertion into Figma, HTML prototypes, and wireframes."
    ],
    en: `# Lorem Ipsum Generator Guide

## Overview

The **[Lorem Ipsum Generator](./loremGenerator/)** creates clean placeholder Latin copy for UI wireframes, typography tests, editorial templates, and front-end prototypes.

## Key Features

- **Paragraphs or Sentences Mode**: Generate multi-paragraph filler blocks or a precise number of individual sentences (1 to 50).
- **Consistent Layout Testing**: Ideal for checking line height, card overflow, responsive grids, and font pairing without distracting real copy.
- **Instant Copy**: Copy the full generated block to your clipboard with a single click.

## How to Use

1. Open the **[Lorem Ipsum Generator](./loremGenerator/)**.
2. Choose **Paragraphs** or **Sentences** and set the desired **Count**.
3. Click **Generate** to refresh the text, then click **Copy**.

## Frequently Asked Questions

### Why do designers use Lorem Ipsum instead of repeated dummy words?

Lorem Ipsum has a natural distribution of short and long words similar to real English prose, making typography spacing and column balance much easier to evaluate than repeating "test test test".

### Can I control how many paragraphs or sentences are generated?

Yes. Adjust the paragraph count and sentences-per-paragraph inputs to generate anything from a compact two-line card snippet to a multi-section article layout.

### Is the generated placeholder text free to use in commercial mockups?

Yes. Classical Lorem Ipsum dummy text has no copyright restrictions and is widely used in client wireframes, templates, and print prototypes.

## Privacy & Local Processing

Placeholder text is generated instantly on your device with no network calls.`,
    ko: `# Lorem Ipsum 더미 텍스트 생성기 사용 가이드

## 개요

**[Lorem Ipsum 더미 텍스트 생성기](./loremGenerator/)**는 웹 디자인, 피그마(Figma) 시안, UI 프로토타입 제작 시 레이아웃과 줄 간격, 카드 넘침 여부를 테스트하기 위한 표준 더미 텍스트를 생성해 주는 도구입니다.

## 주요 기능

- **문단 / 문장 모드 선택**: 필요한 분량에 맞춰 **문단(Paragraphs)** 또는 **문장(Sentences)** 단위로 1~50개까지 생성할 수 있습니다.
- **자연스러운 단어 분포**: 실제 문장과 비슷한 글자 길이 분포를 가져 타이포그래피와 여백 테스트에 적합합니다.

## 사용 방법

1. **[Lorem Ipsum 더미 텍스트 생성기](./loremGenerator/)**에서 문단/문장 단위와 개수를 선택합니다.
2. **생성(Generate)**을 누른 뒤 **복사(Copy)** 버튼으로 시안에 바로 붙여넣습니다.

## 자주 묻는 질문

### 왜 단순 반복 문구 대신 Lorem Ipsum을 쓰나요?

짧은 단어와 긴 단어가 실제 영문 문서와 비슷한 비율로 섞여 있어, 화면 줄 바꿈이나 컬럼 균형을 실제 서비스에 가깝게 검증할 수 있기 때문입니다.

### 생성되는 문단 수와 문장 길이를 조절할 수 있나요?

네. 원하는 문단 개수와 문단당 문장 수를 입력하고 생성 버튼을 누르면 카드 레이아웃용 짧은 글부터 긴 본문 시안까지 바로 만들어 줍니다.

### 디자인 시안이나 상업용 템플릿에 그대로 넣어도 되나요?

네. 고전 라틴어에서 유래한 더미 문구이므로 저작권 제한 없이 웹사이트 시안, 발표 자료, 인쇄물 레이아웃 테스트에 자유롭게 사용할 수 있습니다.

## 보안 및 로컬 처리

모든 텍스트 생성은 브라우저 내에서 즉시 처리됩니다.`
  },

  unitConverter: {
    toolSummary: "Convert Length, Weight, Temperature (Celsius, Fahrenheit, Kelvin), and Data Storage (B, KB, MB, GB, TB) accurately in real time.",
    highlights: [
      "Four essential unit categories: Length (m, km, cm, mm, mi, yd, ft, in), Weight (kg, g, mg, lb, oz), Temperature (C, F, K), and Data Storage (B–TB).",
      "Binary 1024-based calculation for data storage units (KB, MB, GB, TB).",
      "Instant recalculation as you change category, source unit, target unit, or input value."
    ],
    en: `# Universal Unit Converter Guide

## Overview

The **[Universal Unit Converter](./unitConverter/)** handles everyday engineering, shipping, cooking, and computing conversions across **Length**, **Weight**, **Temperature**, and **Data Storage** in one clean interface.

## Supported Categories & Units

- **Length**: \`m\`, \`km\`, \`cm\`, \`mm\`, \`mi\` (mile), \`yd\` (yard), \`ft\` (foot), \`in\` (inch).
- **Weight**: \`kg\`, \`g\`, \`mg\`, \`lb\` (pound), \`oz\` (ounce).
- **Temperature**: \`C\` (Celsius), \`F\` (Fahrenheit), \`K\` (Kelvin).
- **Data Storage**: \`B\`, \`KB\`, \`MB\`, \`GB\`, \`TB\` (using 1024 binary multiples).

## How to Use

1. Open the **[Universal Unit Converter](./unitConverter/)**.
2. Select a **Category** (Length, Weight, Temperature, or Data Storage).
3. Choose **From** and **To** units and enter your **Value** to see the result immediately.

## Frequently Asked Questions

### Does Data Storage use 1000 or 1024 per step?

Data Storage conversions use binary **1024** steps (\`1 KB = 1024 B\`, \`1 MB = 1024 KB\`, etc.), matching standard operating system memory reporting.

### Which measurement categories are included?

You can switch between **Length** (\`mm\`, \`cm\`, \`m\`, \`km\`, \`in\`, \`ft\`, \`yd\`, \`mi\`), **Weight** (\`mg\`, \`g\`, \`kg\`, \`t\`, \`oz\`, \`lb\`), **Temperature** (\`°C\`, \`°F\`, \`K\`), and **Data Storage** (\`B\`, \`KB\`, \`MB\`, \`GB\`, \`TB\`).

### How are temperature conversions handled across Celsius, Fahrenheit, and Kelvin?

Unlike linear multipliers used for length or weight, temperature formulas apply the exact offset adjustments (\`°F = °C × 9/5 + 32\` and \`K = °C + 273.15\`) automatically.

## Privacy & Local Processing

All conversions compute instantly in your browser without any server round-trips.`,
    ko: `# 만능 단위 변환기 사용 가이드

## 개요

**[만능 단위 변환기](./unitConverter/)**는 **길이**, **무게**, **온도**, **데이터 용량** 4가지 핵심 카테고리의 단위를 한 화면에서 즉시 상호 변환해 주는 실용 계산기입니다.

## 지원 단위 목록

- **길이**: \`m\`, \`km\`, \`cm\`, \`mm\`, \`mi\`(마일), \`yd\`(야드), \`ft\`(피트), \`in\`(인치)
- **무게**: \`kg\`, \`g\`, \`mg\`, \`lb\`(파운드), \`oz\`(온스)
- **온도**: \`C\`(섭씨), \`F\`(화씨), \`K\`(켈빈)
- **데이터 용량**: \`B\`, \`KB\`, \`MB\`, \`GB\`, \`TB\` (1024 이진 배수 기준)

## 사용 방법

1. **[만능 단위 변환기](./unitConverter/)**에서 **분류(Category)**를 선택합니다.
2. **변환 전(From)**과 **변환 후(To)** 단위를 고른 뒤 숫자를 입력하면 즉시 결과가 표시됩니다.

## 자주 묻는 질문

### 데이터 용량 변환은 1000 기준인가요, 1024 기준인가요?

운영체제 및 메모리 표기에서 주로 쓰는 **1024 이진 배수**(\`1 KB = 1024 B\`) 기준으로 계산됩니다.

### 어떤 단위 분류를 변환할 수 있나요?

**길이**(\`mm\`, \`cm\`, \`m\`, \`km\`, \`in\`, \`ft\`, \`yd\`, \`mi\`), **무게**(\`mg\`, \`g\`, \`kg\`, \`t\`, \`oz\`, \`lb\`), **온도**(\`°C\`, \`°F\`, \`K\`), **데이터 용량**(\`B\`, \`KB\`, \`MB\`, \`GB\`, \`TB\`) 4가지 분류를 지원합니다.

### 섭씨·화씨·켈빈 온도 변환도 정확한 공식을 쓰나요?

네. 단순 곱셈으로 계산하는 길이·무게와 달리 온도는 \`°F = °C × 9/5 + 32\`, \`K = °C + 273.15\` 공식에 따라 기준점 오프셋을 정확히 반영합니다.

## 보안 및 로컬 처리

모든 단위 계산은 사용자 브라우저에서 즉시 실행됩니다.`
  },

  bmiCalculator: {
    toolSummary: "Calculate Body Mass Index (BMI), weight category, Basal Metabolic Rate (BMR), and estimated daily maintenance calories (TDEE) in real time.",
    highlights: [
      "Computes BMI and classifies status (Underweight, Normal, Overweight, Obese).",
      "Estimates Basal Metabolic Rate (BMR) using the Mifflin-St Jeor formula based on height, weight, and age.",
      "Calculates estimated daily maintenance calories (TDEE) for light-to-moderate activity."
    ],
    en: `# BMI & Calorie Calculator Guide

## Overview

The **[BMI & Calorie Calculator](./bmiCalculator/)** estimates your **Body Mass Index (BMI)**, weight classification, **Basal Metabolic Rate (BMR)**, and daily **maintenance calories (TDEE)** from height, weight, and age.

## Key Features

- **BMI & Classification**: Calculates \`weight (kg) / (height (m))²\` and labels results as Underweight (\`< 18.5\`), Normal (\`18.5–24.9\`), Overweight (\`25–29.9\`), or Obese (\`30+\`).
- **BMR Estimate**: Computes resting energy expenditure using the standard Mifflin-St Jeor equation (\`10w + 6.25h - 5a + 5\`).
- **Maintenance Calories (TDEE)**: Estimates daily energy needs for light-to-moderate everyday activity (\`BMR × 1.45\`).

## How to Use

1. Open the **[BMI & Calorie Calculator](./bmiCalculator/)**.
2. Enter your **Height (cm)**, **Weight (kg)**, and **Age**.
3. Review your BMI score, category, BMR, and TDEE immediately.

## Frequently Asked Questions

### Is BMI a complete measure of health?

No. BMI is a quick screening metric based only on height and weight and does not distinguish between muscle mass and body fat. Use it alongside waist measurements and professional medical advice.

### How are BMR and daily maintenance calories estimated?

Basal Metabolic Rate (BMR) is calculated using the Mifflin-St Jeor equation from your height, weight, age, and sex, then multiplied by an activity factor to estimate daily maintenance calories (TDEE).

### What BMI ranges are commonly used for classification?

Standard international thresholds classify below \`18.5\` as Underweight, \`18.5–24.9\` as Normal, \`25.0–29.9\` as Overweight, and \`30.0+\` as Obese (Asian guidelines often use \`23.0\` and \`25.0\` as stricter cutoffs).

## Privacy & Local Processing

Your personal measurements are calculated strictly inside your browser and are never stored or transmitted.`,
    ko: `# BMI & 일일 칼로리 계산기 사용 가이드

## 개요

**[BMI & 일일 칼로리 계산기](./bmiCalculator/)**는 키(cm), 체중(kg), 나이를 입력하면 **체질량지수(BMI)**와 비만도 판정, **기초대사량(BMR)**, 그리고 **일일 유지 칼로리(TDEE)**를 실시간으로 산출해 주는 건강 계산기입니다.

## 주요 기능

- **BMI 및 체중 구간 판정**: \`체중(kg) ÷ 키(m)²\` 공식으로 BMI를 계산하고 Underweight / Normal / Overweight / Obese 구간을 표시합니다.
- **기초대사량 (BMR)**: Mifflin-St Jeor 공식을 활용해 하루 최소 필요 열량(kcal/일)을 계산합니다.
- **유지 칼로리 (TDEE)**: 일상 활동량 계수(\`×1.45\`)를 반영한 하루 권장 유지 칼로리를 안내합니다.

## 사용 방법

1. **[BMI & 일일 칼로리 계산기](./bmiCalculator/)**에 키, 체중, 나이를 입력합니다.
2. 입력 즉시 아래 통계 박스에서 BMI, 기초대사량, 유지 칼로리를 확인합니다.

## 자주 묻는 질문

### BMI 수치가 높으면 무조건 비만인가요?

BMI는 키와 체중만으로 계산하는 간이 지표이므로 근육량이 많은 운동선수 등은 수치가 높게 나올 수 있습니다. 참고용 지표로 활용하시기 바랍니다.

### 기초대사량(BMR)과 하루 유지 칼로리는 어떻게 계산되나요?

키, 체중, 나이, 성별을 바탕으로 널리 쓰이는 Mifflin-St Jeor 공식을 적용해 기초대사량을 구하고, 활동량 계수를 반영해 하루 권장 섭취 칼로리를 산출합니다.

### 아시아·한국 기준 BMI 판정 범위는 어떻게 되나요?

일반적으로 대한비만학회 기준에서는 \`18.5\` 미만 저체중, \`18.5~22.9\` 정상, \`23.0~24.9\` 과체중(비만 전단계), \`25.0\` 이상을 비만으로 구분하여 관리합니다.

## 보안 및 로컬 처리

입력한 신체 치수는 서버로 전송되거나 저장되지 않고 브라우저 내에서만 계산됩니다.`
  },

  percentageCalculator: {
    toolSummary: "Solve the three most common percentage problems simultaneously: X% of Y, X as a percentage of Y, and percentage change from X to Y.",
    highlights: [
      "Three live calculators on one page: 'What is X% of Y?', 'X is what % of Y?', and '% Change (X → Y)'.",
      "Handles discounts, tax margins, exam scores, and revenue growth rates instantaneously.",
      "Updates automatically as you type with clear + / - change signs."
    ],
    en: `# Percentage Calculator Guide

## Overview

The **[Percentage Calculator](./percentageCalculator/)** brings together the three everyday percentage formulas in one clean screen so you never have to remember which number goes in the numerator or denominator.

## Included Calculations

1. **What is X% of Y?**: Find a discount amount, tax, or tip (e.g., 15% of 200 = \`30\`).
2. **X is what % of Y?**: Calculate ratios, test scores, or completion progress (e.g., 45 out of 60 = \`75%\`).
3. **% Change (X → Y)**: Measure percentage increase or decrease between an old value and a new value (e.g., 100 → 125 = \`+25%\`).

## How to Use

1. Open the **[Percentage Calculator](./percentageCalculator/)**.
2. Locate the formula row that matches your question and enter your two numbers.
3. Read the calculated result instantaneously on the right.

## Frequently Asked Questions

### How is percentage change calculated?

Percentage change uses \`((Y - X) / |X|) × 100\`, showing a \`+\` sign for increases and a \`-\` sign for decreases.

### How can I quickly calculate a shopping discount or price markup?

Use the **"What is X% of Y?"** card to find the discount amount (for example, \`20%\` of \`50,000\` is \`10,000\`), or use the percentage change card to measure price increases and drops between two prices.

### What happens if the base value \`Y\` or \`X\` is zero?

Division by zero is undefined in percentage ratios and percentage change, so the calculator safely guards against \`0\` inputs instead of displaying \`NaN\` or \`Infinity\`.

## Privacy & Local Processing

Financial and business numbers stay completely private inside your browser.`,
    ko: `# 퍼센트(%) 계산기 사용 가이드

## 개요

**[퍼센트(%) 계산기](./percentageCalculator/)**는 쇼핑 할인율, 증감률, 달성률 계산 시 가장 자주 쓰이는 3가지 퍼센트 공식을 한 화면에서 동시에 계산해 주는 도구입니다.

## 제공되는 3가지 계산식

1. **Y의 X%는?**: 전체 금액에서 특정 비율(할인액, 부가세 등)이 얼마인지 계산합니다.
2. **X는 Y의 몇 %?**: 전체 중 일부가 차지하는 비중이나 목표 달성률을 계산합니다.
3. **증감률 (X → Y)**: 이전 수치에서 새로운 수치로 변했을 때 몇 % 증가 또는 감소했는지 계산합니다.

## 사용 방법

1. **[퍼센트(%) 계산기](./percentageCalculator/)**에서 원하는 계산 카드에 두 숫자를 입력합니다.
2. 입력과 동시에 하단 결과 박스에 계산 값이 표시됩니다.

## 자주 묻는 질문

### 증감률 계산에서 음수(-)가 나오면 무슨 뜻인가요?

기준값(X)보다 새로운 값(Y)이 줄어들어 감소했음을 의미합니다(예: \`100 → 80\`은 \`-20%\`).

### 쇼핑몰 할인 금액이나 인상률은 어떤 칸에 넣으면 되나요?

\`50,000원\`의 \`20%\` 할인가를 구할 때는 첫 번째 **"Y의 X%는?"** 칸을, 이전 가격 대비 인상·인하 폭을 비교할 때는 세 번째 **"증감률 (X → Y)"** 칸을 이용하면 바로 계산됩니다.

### 기준값에 0을 입력하면 어떻게 되나요?

퍼센트 비율과 증감률은 기준값으로 나누는 연산이므로, \`0\`이 입력되면 잘못된 숫자 대신 안내 상태를 유지해 오류를 방지합니다.

## 보안 및 로컬 처리

모든 계산은 사용자 기기 브라우저에서 즉시 실행됩니다.`
  },

  loanCalculator: {
    toolSummary: "Estimate monthly loan payments (EMI), total interest cost, and total repayment using standard equal-installment amortization math.",
    highlights: [
      "Calculates Monthly Payment (EMI), Total Interest, and Total Repayment in real time.",
      "Supports any principal amount, annual interest rate (including 0% interest), and term in months.",
      "Ideal for comparing mortgage, auto loan, and personal installment plans locally."
    ],
    en: `# Loan & EMI Calculator Guide

## Overview

The **[Loan & EMI Calculator](./loanCalculator/)** estimates your fixed monthly payment (**Equated Monthly Installment / EMI**), total interest paid over the life of the loan, and total repayment amount.

## Key Features

- **Standard Amortization Formula**: Computes exact monthly payments from **Principal Amount**, **Annual Interest (%)**, and **Term (Months)**.
- **0% Interest Support**: Gracefully calculates simple equal division (\`principal / months\`) when the interest rate is \`0%\`.
- **Total Cost Breakdown**: Displays Monthly Payment, Total Interest, and Total Repayment side by side to help compare loan offers.

## How to Use

1. Open the **[Loan & EMI Calculator](./loanCalculator/)**.
2. Enter your **Principal Amount**, **Annual Interest (%)**, and **Term (Months)**.
3. Review the monthly installment and total interest cost immediately.

## Frequently Asked Questions

### How does extending the loan term affect total interest?

A longer term lowers your monthly payment, but because interest accrues over more months, **Total Interest** rises significantly. Testing 24 vs. 36 vs. 60 months side by side shows the trade-off immediately.

### Which repayment method does this calculator use?

It uses **Equal Principal and Interest (Amortizing EMI)**, where your combined monthly payment stays fixed every month while the interest share gradually decreases over time.

### Can I enter \`0%\` interest for interest-free installments?

Yes. When the annual interest rate is \`0%\`, the monthly payment is computed directly as principal divided by the number of months with zero total interest.

## Privacy & Local Processing

Your loan figures and financial plans remain strictly inside your browser with zero server tracking.`,
    ko: `# 대출 이자 & 월 상환금 계산기 사용 가이드

## 개요

**[대출 이자 & 월 상환금 계산기](./loanCalculator/)**는 대출 원금, 연 이자율(%), 대출 기간(개월)을 입력하면 원리금균등상환 기준 **월 상환액(EMI)**과 **총 이자**, **총 상환액**을 즉시 계산해 주는 금융 도구입니다.

## 주요 기능

- **실시간 원리금균등 계산**: 대출 조건 숫자를 바꾸는 즉시 월 납입금과 총 이자 비용을 비교할 수 있습니다.
- **무이자(0%) 지원**: 연 이자율이 \`0%\`인 할부 조건도 정확하게 월 상환액을 계산합니다.

## 사용 방법

1. **[대출 이자 & 월 상환금 계산기](./loanCalculator/)**에 대출 원금, 연 이자율(%), 상환 개월 수를 입력합니다.
2. 하단 카드에서 월 상환액, 총 이자, 총 상환액을 확인합니다.

## 자주 묻는 질문

### 대출 기간을 늘리면 어떤 변화가 있나요?

매달 내는 월 상환액 부담은 줄어들지만, 이자가 붙는 개월 수가 늘어나므로 **총 이자**와 **총 상환액**은 크게 증가합니다.

### 이 계산기는 어떤 상환 방식을 기준으로 계산하나요?

매달 원금과 이자를 합쳐 일정한 금액을 내는 **원리금 균등 상환(EMI)** 방식 기준으로 월 상환액, 총 이자, 총 상환액을 계산합니다.

### 무이자 할부(이자율 0%)도 계산할 수 있나요?

네. 연 이자율에 \`0\`을 입력하면 총 이자는 \`0\`으로, 월 상환액은 대출 원금을 개월 수로 정확히 나눈 금액으로 계산됩니다.

## 보안 및 로컬 처리

입력한 대출 금액과 금융 조건은 서버에 기록되지 않고 로컬 브라우저에서만 계산됩니다.`
  },

  ageCalculator: {
    toolSummary: "Calculate exact international age in years, months, and days plus total elapsed days between any start/birth date and target date.",
    highlights: [
      "Outputs exact Years / Months / Days breakdown accounting for varying month lengths and leap years.",
      "Also displays exact Total Days between the two dates for D-Day and milestone tracking.",
      "Defaults target date to today while letting you pick any past or future date."
    ],
    en: `# Age & Date Difference Calculator Guide

## Overview

The **[Age & Date Difference Calculator](./ageCalculator/)** finds the exact elapsed duration in **Years / Months / Days** as well as **Total Days** between any birth date (or project start date) and a target date.

## Key Features

- **Calendar-Accurate Breakdown**: Properly borrows days from the previous calendar month when the target day is earlier than the start day, handling 28/29/30/31-day months accurately.
- **Total Days Counter**: Quickly check D-Day counts, contract durations, or milestone days.
- **Flexible Date Selection**: Automatically sets Target Date to today, or change both dates to calculate historical or future spans.

## How to Use

1. Open the **[Age & Date Difference Calculator](./ageCalculator/)**.
2. Select the **Birth Date / Start Date** and **Target Date**.
3. View both **Years / Months / Days** and **Total Days** immediately.

## Frequently Asked Questions

### Does this calculate international age (만 나이)?

Yes. Because it counts completed years, months, and days from the exact birth date up to the target date, it gives exact international age.

### Can I measure the exact days between any two dates, including future deadlines?

Yes. If you set a past or future target date, the calculator computes both the calendar breakdown (years, months, days) and the total day count between the two dates.

### How are leap years handled in day counts?

Exact calendar date arithmetic accounts for 28-, 29-, 30-, and 31-day months as well as February 29 in leap years.

## Privacy & Local Processing

Birth dates and milestone dates are processed strictly inside your browser.`,
    ko: `# 만 나이 & 날짜 차이 계산기 사용 가이드

## 개요

**[만 나이 & 날짜 차이 계산기](./ageCalculator/)**는 생년월일 또는 특정 시작일로부터 기준일까지의 정확한 **년 / 개월 / 일(만 나이)**과 **총 일수(D-Day)**를 계산해 주는 도구입니다.

## 주요 기능

- **정확한 만 나이 계산**: 윤년과 월별 일수(28~31일)를 정확히 반영해 만 나이와 남은 개월·일수를 산출합니다.
- **총 일수 계산**: 기념일, 계약 기간, 프로젝트 경과 일수 등 두 날짜 사이의 총 일수를 함께 보여줍니다.

## 사용 방법

1. **[만 나이 & 날짜 차이 계산기](./ageCalculator/)**에서 **생년월일 / 시작일**과 **기준일**(기본값: 오늘)을 선택합니다.
2. 하단 결과 박스 두 곳에서 \`년 / 개월 / 일\`과 \`총 일수\`를 확인합니다.

## 자주 묻는 질문

### 미래 날짜와의 차이도 계산할 수 있나요?

네. 시작일이 기준일보다 나중이어도 두 날짜 사이의 절대 차이를 자동으로 계산합니다.

### 한국 '만 나이' 계산에도 그대로 쓸 수 있나요?

네. 생년월일부터 기준일까지 실제로 꽉 채운 연·개월·일수를 계산하므로 법정 만 나이 확인에 정확히 맞습니다.

### 윤년(2월 29일)이나 30일/31일 달 차이도 반영되나요?

네. 달력상의 실제 월별 일수와 4년마다 돌아오는 윤년(2월 29일)까지 모두 반영해 정확한 총 일수를 계산합니다.

## 보안 및 로컬 처리

생년월일 정보는 외부 서버로 전송되지 않으며 브라우저 내에서만 계산됩니다.`
  },

  pomodoroTimer: {
    toolSummary: "Stay focused using built-in 25-minute Focus, 5-minute Short Break, and 15-minute Long Break Pomodoro timer presets.",
    highlights: [
      "One-click presets: Focus (25m), Short Break (5m), and Long Break (15m).",
      "Simple Start, Pause, and Reset controls with live MM:SS countdown display and browser tab title sync.",
      "Plays a pleasant Web Audio chime when a session reaches 00:00."
    ],
    en: `# Pomodoro Focus Timer Guide

## Overview

The **[Pomodoro Focus Timer](./pomodoroTimer/)** helps you work in structured deep-focus sprints followed by scheduled rest intervals, directly inside a lightweight browser tab.

## Key Features

- **Classic Pomodoro Presets**: Switch instantly between **Focus (25m)**, **Short Break (5m)**, and **Long Break (15m)**.
- **Tab Title Countdown**: Displays remaining \`MM:SS\` time right in your browser tab title so you can monitor progress while working in another window.
- **Built-In Completion Chime**: Generates a gentle Web Audio tone when the countdown hits \`00:00\`—no external audio files required.

## How to Use

1. Open the **[Pomodoro Focus Timer](./pomodoroTimer/)** and select **Focus (25m)** (or a break preset).
2. Click **Start** to begin counting down; use **Pause** or **Reset** anytime.
3. Take a 5-minute rest after each sprint and a 15-minute break every four cycles.

## Frequently Asked Questions

### Will the timer sound work without downloading anything?

Yes. The completion chime is synthesized directly by your browser's \`AudioContext\` API when the timer finishes.

### What are the three preset durations included?

You can switch in one click between **Focus (25m)**, **Short Break (5m)**, and **Long Break (15m)** following the classic Pomodoro rhythm.

### Can I pause and resume a session without losing remaining time?

Yes. Clicking **Pause** holds your exact remaining seconds until you press **Start** again, or you can click **Reset** anytime to restart the selected interval.

## Privacy & Local Processing

The timer runs purely on your device with no accounts, trackers, or background network requests.`,
    ko: `# 뽀모도로 집중 타이머 사용 가이드

## 개요

**[뽀모도로 집중 타이머](./pomodoroTimer/)**는 25분 집중과 5분 휴식(4회마다 15분 긴 휴식)을 반복하는 뽀모도로 시간 관리 기법을 브라우저에서 바로 실천할 수 있는 가벼운 타이머입니다.

## 주요 기능

- **3가지 원클릭 프리셋**: **집중(25분)**, **짧은 휴식(5분)**, **긴 휴식(15분)** 모드를 바로 전환할 수 있습니다.
- **브라우저 탭 제목 동기화**: 다른 창에서 작업 중이어도 탭 제목에 남은 시간(\`MM:SS\`)이 표시됩니다.
- **내장 알림음**: 타이머가 00:00에 도달하면 Web Audio API로 부드러운 종료 알림음을 울립니다.

## 사용 방법

1. **[뽀모도로 집중 타이머](./pomodoroTimer/)**에서 모드를 선택합니다(기본: 집중 25분).
2. **시작(Start)**을 눌러 집중을 시작하고 필요 시 **일시정지(Pause)** / **초기화(Reset)**를 사용합니다.

## 자주 묻는 질문

### 소리를 듣기 위해 별도 권한이나 파일이 필요한가요?

아니요. 시작 버튼을 누르면 브라우저 내장 오디오 기능이 활성화되어 종료 시 바로 알림음이 재생됩니다.

### 어떤 시간 프리셋을 제공하나요?

전통적인 포모도로 학습·업무 리듬에 맞춰 **집중(25분)**, **짧은 휴식(5분)**, **긴 휴식(15분)** 3가지 모드를 클릭 한 번으로 전환할 수 있습니다.

### 집중 도중 잠깐 일시정지했다가 이어서 진행할 수 있나요?

네. **일시정지**를 누르면 남은 시간이 그대로 유지되며, 다시 **시작**을 누르면 멈춘 시점부터 이어서 카운트다운됩니다.

## 보안 및 로컬 처리

회원가입이나 서버 연동 없이 브라우저 탭 하나로 완전히 독립 동작합니다.`
  },

  stopwatchTimer: {
    toolSummary: "Measure elapsed time down to centiseconds (0.01s) with Start, Pause, Lap split recording, and Reset controls.",
    highlights: [
      "High-precision MM:SS.cc (1/100 second) stopwatch display.",
      "Record unlimited split Lap timestamps in a clean reverse-chronological list.",
      "Uses performance-friendly Date.now() delta timing so elapsed time stays accurate."
    ],
    en: `# Stopwatch & Countdown Timer Guide

## Overview

The **[Stopwatch & Countdown Timer](./stopwatchTimer/)** tracks elapsed time down to hundredths of a second (\`MM:SS.cc\`) and logs lap splits cleanly—ideal for workouts, study drills, cooking, and benchmarking tasks.

## Key Features

- **Centisecond Precision**: Displays minutes, seconds, and centiseconds (\`00:00.00\`) based on real clock deltas (\`Date.now()\`) so it never drifts even if a frame is delayed.
- **Lap Split Logger**: Click **Lap** while running to capture numbered split entries at the top of the list.
- **Pause & Resume**: Pause anytime and resume from the exact millisecond, or click **Reset** to clear both timer and laps.

## How to Use

1. Open the **[Stopwatch & Countdown Timer](./stopwatchTimer/)** and click **Start**.
2. Click **Lap** whenever you want to record a checkpoint without stopping the clock.
3. Click **Pause** (or **Reset**) when finished.

## Frequently Asked Questions

### Does switching browser tabs make the stopwatch lose time?

No. Elapsed time is computed from the actual system clock difference between start and current time rather than counting fixed ticks, so the reading remains accurate.

### How can I record split or lap times?

Press **Lap** while the stopwatch is running to log each checkpoint with millisecond precision without stopping the main timer.

### What happens when I pause and resume?

Previously accumulated elapsed time is preserved accurately and added to the next run interval until you press **Reset**.

## Privacy & Local Processing

Runs 100% locally in your browser with zero external requests.`,
    ko: `# 스톱워치 & 카운트다운 사용 가이드

## 개요

**[스톱워치 & 카운트다운](./stopwatchTimer/)**은 운동, 스터디, 발표 연습, 작업 시간 측정 시 \`분:초.1/100초\`(\`MM:SS.cc\`) 단위로 정밀하게 시간을 측정하고 랩(Lap) 기록을 남길 수 있는 스톱워치입니다.

## 주요 기능

- **0.01초 정밀 표시**: \`Date.now()\` 실제 시각 차이를 기반으로 계산해 브라우저 부하가 걸려도 시간이 밀리지 않습니다.
- **무제한 랩(Lap) 기록**: 작동 중 **랩(Lap)** 버튼을 누르면 최신 랩 기록이 위에서부터 순서대로 쌓입니다.
- **일시정지 및 재개**: 멈췄다가 다시 이어서 측정하거나 **초기화(Reset)**로 랩 기록까지 깔끔하게 지울 수 있습니다.

## 사용 방법

1. **[스톱워치 & 카운트다운](./stopwatchTimer/)**에서 **시작(Start)** 버튼을 누릅니다.
2. 구간 기록이 필요할 때마다 **랩(Lap)**을 클릭합니다.
3. 측정을 마치면 **Pause** 또는 **Reset**을 누릅니다.

## 자주 묻는 질문

### 다른 탭을 보고 돌아와도 시간이 정확히 유지되나요?

네. 프레임 횟수가 아니라 실제 시작 시각과 현재 시각의 차이를 계산하므로 탭 전환 중에도 정확한 경과 시간이 표시됩니다.

### 구간 기록(랩 타임)은 어떻게 남기나요?

타이머가 동작 중일 때 **랩(Lap)** 버튼을 누르면 스톱워치를 멈추지 않고도 밀리초(ms) 단위로 각 구간의 경과 시간을 순서대로 기록할 수 있습니다.

### 일시정지 후 다시 시작해도 기존 기록이 이어지나요?

네. 일시정지 시점까지의 누적 시간이 정확히 저장되므로 다시 **시작**을 누르면 이어서 측정되며, **초기화**를 누를 때만 0으로 돌아갑니다.

## 보안 및 로컬 처리

모든 타이머 동작은 오프라인에서도 브라우저 내부에서 즉시 실행됩니다.`
  },

  timezoneConverter: {
    toolSummary: "Compare any reference local date and time simultaneously across 8 major world timezones including UTC, New York, London, Paris, New Delhi, Beijing, Seoul, and Tokyo.",
    highlights: [
      "Side-by-side 24-hour clock comparison for UTC, New York, London, Paris, New Delhi, Beijing/Shanghai, Seoul, and Tokyo.",
      "Automatically handles Daylight Saving Time (DST) using standard IANA timezones via Intl/toLocaleString.",
      "One-click Now button to reset to the current local date and time."
    ],
    en: `# World Timezone Converter Guide

## Overview

The **[World Timezone Converter](./timezoneConverter/)** converts any date and time across eight major global hubs—**UTC**, **New York**, **London**, **Paris**, **New Delhi**, **Beijing / Shanghai**, **Seoul**, and **Tokyo**—at a single glance.

## Key Features

- **8 Global Cities Simultaneously**: Eliminate mental offset math when scheduling international meetings or checking global release windows.
- **Automatic DST Handling**: Uses official IANA timezone identifiers (\`America/New_York\`, \`Europe/London\`, \`Asia/Seoul\`, etc.), so summer daylight saving shifts are applied accurately for the exact date you pick.
- **24-Hour Clarity**: Formats every timezone in unambiguous \`YYYY-MM-DD HH:mm\` 24-hour notation.

## How to Use

1. Open the **[World Timezone Converter](./timezoneConverter/)** (it loads with your current local time).
2. Pick any date and time in **Reference Local Time** to see what time it is across all 8 cities.
3. Click **Now** anytime to jump back to the present moment.

## Frequently Asked Questions

### Why is it better to pick a specific date rather than adding fixed hour offsets?

Regions like North America and Europe shift clocks for Daylight Saving Time on different dates, while countries like Korea and Japan do not observe DST. Picking the meeting date ensures the right offset is used.

### Which major cities and timezones are shown together?

Changing the reference time updates major global hubs simultaneously—including Seoul, Tokyo, New York, London, Paris, Berlin, Sydney, and UTC—so you can schedule international calls at a glance.

### How can I jump back to the current time quickly?

Click the **Now** button next to the reference date-time input to reset the selector to your exact current local clock.

## Privacy & Local Processing

All timezone calculations use your browser's built-in IANA timezone database locally.`,
    ko: `# 세계 시간 & 타임존 변환기 사용 가이드

## 개요

**[세계 시간 & 타임존 변환기](./timezoneConverter/)**는 기준 로컬 날짜·시각을 선택하면 **UTC**, **뉴욕**, **런던**, **파리**, **뉴델리**, **베이징/상하이**, **서울**, **도쿄** 8개 주요 타임존의 시각을 한 화면에서 동시에 보여주는 도구입니다.

## 주요 기능

- **8개 글로벌 거점 동시 비교**: 해외 미팅, 글로벌 서비스 배포, 해외 직구 오픈 시각을 한눈에 대조할 수 있습니다.
- **서머타임(DST) 자동 반영**: IANA 공식 타임존(\`America/New_York\`, \`Europe/London\` 등)을 사용해 선택한 날짜에 맞는 서머타임 시차를 자동 적용합니다.
- **명확한 24시간 표기**: 오전/오후 혼동 없이 24시간제 형식으로 표시합니다.

## 사용 방법

1. **[세계 시간 & 타임존 변환기](./timezoneConverter/)**를 열면 현재 로컬 시각 기준으로 8개 도시 시각이 즉시 표시됩니다.
2. **기준 로컬 시간** 입력란에서 원하는 회의 날짜와 시간을 바꾸면 모든 도시 카드가 즉시 업데이트됩니다.
3. 현재 시각으로 돌아가려면 **현재 시각(Now)** 버튼을 누릅니다.

## 자주 묻는 질문

### 고정 시차(+9시간 등) 계산보다 정확한가요?

네. 미국과 유럽은 매년 서머타임 시작·종료 시점에 시차가 1시간 달라지므로 날짜 기반 표준 타임존 변환을 사용하는 것이 훨씬 정확합니다.

### 어떤 도시들의 시간을 한눈에 비교할 수 있나요?

기준 날짜와 시각을 바꾸면 서울, 도쿄, 뉴욕, 런던, 파리, 베를린, 시드니, UTC 등 주요 글로벌 도시의 현지 시각을 한 화면에서 동시에 확인할 수 있습니다.

### 지금 현재 시각 기준으로 빠르게 되돌릴 수 있나요?

네. 입력창 옆의 **현재** 버튼을 누르면 내 컴퓨터의 현재 로컬 날짜와 시각으로 즉시 맞춰집니다.

## 보안 및 로컬 처리

모든 시간대 변환은 브라우저 내장 표준 \`Intl\` 타임존 엔진으로 처리됩니다.`
  },

  numberBaseConverter: {
    toolSummary: "Synchronize and convert integers live between Decimal (Base 10), Hexadecimal (Base 16), Binary (Base 2), and Octal (Base 8) using BigInt.",
    highlights: [
      "Edit any of the four fields (Decimal, Hex, Binary, Octal) to update the other three instantaneously.",
      "Powered by JavaScript BigInt for exact conversion of large 64-bit+ integers without precision loss.",
      "Clean input validation highlights invalid digits for each base."
    ],
    en: `# Number Base Converter Guide

## Overview

The **[Number Base Converter](./numberBaseConverter/)** converts integers seamlessly across **Decimal (Base 10)**, **Hexadecimal (Base 16)**, **Binary (Base 2)**, and **Octal (Base 8)**—just type into any field and the other three update immediately.

## Key Features

- **4-Way Live Sync**: No separate "From/To" dropdowns needed—edit Decimal, Hex, Binary, or Octal directly.
- **Arbitrary-Precision \`BigInt\`**: Handles large 64-bit, 128-bit, or even larger integers accurately without JavaScript's 53-bit \`Number\` rounding errors.
- **Base Validation**: Immediately catches invalid characters (such as \`2\` in Binary or \`G\` in Hex).

## How to Use

1. Open the **[Number Base Converter](./numberBaseConverter/)**.
2. Enter an integer in **Decimal**, **Hexadecimal**, **Binary**, or **Octal**.
3. Read the equivalent values in the remaining three boxes right away.

## Frequently Asked Questions

### Can I enter negative integers?

Yes. Prefix negative values with \`-\` in any base field and all four bases update accordingly.

### Why use \`BigInt\` instead of \`parseInt()\`?

Standard JavaScript \`Number\` loses precision above \`9,007,199,254,740,991\`. Using \`BigInt\` keeps every bit accurate for 64-bit flags, memory addresses, and cryptographic values.

## Privacy & Local Processing

All radix arithmetic runs inside your browser with zero external requests.`,
    ko: `# 진법 변환기 (2·8·10·16진수) 사용 가이드

## 개요

**[진법 변환기 (2·8·10·16진수)](./numberBaseConverter/)**는 **10진수(Decimal)**, **16진수(Hex)**, **2진수(Binary)**, **8진수(Octal)** 네 입력칸 중 어느 곳에 숫자를 입력하든 나머지 세 진법 값을 실시간으로 동기화해 주는 개발자 도구입니다.

## 주요 기능

- **4방향 즉시 동기화**: 입력/출력 진법을 따로 고를 필요 없이 원하는 칸에 바로 입력하면 됩니다.
- **BigInt 초정밀 연산**: 일반 JavaScript \`Number\`의 53비트 한계를 넘는 64비트 이상 큰 정수도 손실 없이 변환합니다.
- **유효성 검사**: 해당 진법에서 허용되지 않는 숫자(예: 2진수에 \`2\`) 입력 시 상태 바로 알려줍니다.

## 사용 방법

1. **[진법 변환기](./numberBaseConverter/)**에서 알고 있는 진법 칸에 숫자를 입력합니다.
2. 나머지 3개 칸에 실시간으로 변환된 값을 확인하고 복사합니다.

## 자주 묻는 질문

### 음수도 변환할 수 있나요?

네. 숫자 앞에 \`-\` 부호를 붙이면 음수 값도 4개 진법 모두에 정상 반영됩니다.

## 보안 및 로컬 처리

모든 진법 변환은 브라우저 내부 \`BigInt\` 연산으로만 처리됩니다.`
  },

  htmlEntityConverter: {
    toolSummary: "Escape HTML special characters (<, >, &, quotes) into safe HTML entities or decode entities back to plain text locally.",
    highlights: [
      "Encodes <, >, &, double quotes (\"), and single quotes (') into standard HTML entities (&lt;, &gt;, &amp;, &quot;, &#39;).",
      "Decodes named and numeric HTML entities back into readable text.",
      "Essential for embedding code snippets in HTML, preventing XSS in templates, and cleaning scraped text."
    ],
    en: `# HTML Entity Encoder & Decoder Guide

## Overview

The **[HTML Entity Encoder / Decoder](./htmlEntityConverter/)** escapes reserved HTML characters into safe entity codes (so browsers display code snippets as text instead of executing tags) and decodes entity-heavy markup back into plain text.

## Key Features

- **Complete Tag & Quote Escaping**: Converts \`<\`, \`>\`, \`&\`, \`"\`, and \`'\` into \`&lt;\`, \`&gt;\`, \`&amp;\`, \`&quot;\`, and \`&#39;\`.
- **Named & Numeric Decoding**: Restores entities such as \`&nbsp;\`, \`&copy;\`, \`&amp;\`, and numeric character references into normal characters.
- **One-Click Copy**: Quickly grab escaped snippets for blog posts, emails, or documentation.

## How to Use

1. Open the **[HTML Entity Encoder / Decoder](./htmlEntityConverter/)** and paste raw HTML or encoded text into **Input**.
2. Click **Encode** to escape HTML characters or **Decode** to unescape entities.
3. Click **Copy** to copy the result.

## Frequently Asked Questions

### Why should I encode \`<\`, \`>\`, and quotes before putting text inside HTML?

Unescaped \`<\` and \`>\` are parsed as HTML tags by the browser, which breaks code examples and can introduce Cross-Site Scripting (XSS) issues. Escaping quotes also protects HTML attribute values.

### Which characters are escaped during encoding?

The encoder converts \`<\` to \`&lt;\`, \`>\` to \`&gt;\`, \`&\` to \`&amp;\`, double quotes \`"\` to \`&quot;\`, and single quotes \`'\` to \`&#39;\`.

### Can it decode numeric entities like \`&#39;\` or \`&amp;\` back to normal text?

Yes. Switching to **Decode** converts both named entities (\`&lt;\`, \`&quot;\`, \`&nbsp;\`) and numeric entities (\`&#39;\`, \`&#x27;\`) back into readable characters.

## Privacy & Local Processing

All DOM-safe escaping and unescaping runs purely inside your browser.`,
    ko: `# HTML 엔티티 인코더 / 디코더 사용 가이드

## 개요

**[HTML 엔티티 인코더 / 디코더](./htmlEntityConverter/)**는 \`<\`, \`>\`, \`&\`, 따옴표 같은 HTML 예약 문자를 안전한 엔티티(\`&lt;\`, \`&gt;\`, \`&amp;\`, \`&quot;\`, \`&#39;\`)로 이스케이프하거나, 엔티티로 인코딩된 문자열을 원래 문자로 복원하는 도구입니다.

## 주요 기능

- **태그 및 따옴표 이스케이프**: HTML 태그가 브라우저에서 실행되지 않고 텍스트 그대로 보이도록 안전하게 치환합니다.
- **엔티티 디코딩**: \`&amp;\`, \`&nbsp;\`, \`&copy;\`, 숫자 엔티티 등을 읽기 쉬운 일반 문자열로 되돌립니다.

## 사용 방법

1. **[HTML 엔티티 인코더 / 디코더](./htmlEntityConverter/)** 입력란에 HTML 코드 또는 인코딩된 텍스트를 붙여넣습니다.
2. **인코딩(Encode)** 또는 **디코딩(Decode)** 버튼을 클릭합니다.
3. **복사(Copy)** 버튼으로 결과를 가져갑니다.

## 자주 묻는 질문

### HTML 코드 예제를 웹페이지에 표시하려면 왜 인코딩이 필요한가요?

\`<div>\` 같은 문자를 인코딩하지 않고 넣으면 브라우저가 실제 HTML 요소로 해석해 화면 레이아웃이 깨지거나 스크립트 실행 위험이 생기기 때문입니다.

### 인코딩 시 어떤 특수문자들이 변환되나요?

\`<\`(\`&lt;\`), \`>\`(\`&gt;\`), \`&\`(\`&amp;\`), 큰따옴표 \`"\`(\`&quot;\`), 작은따옴표 \`'\`(\`&#39;\`) 5가지 주요 문자를 안전한 HTML 엔티티로 변환합니다.

### 숫자형 엔티티(\`&#39;\` 등)도 원래 글자로 디코딩할 수 있나요?

네. **디코딩** 버튼을 누르면 이름 기반 엔티티(\`&lt;\`, \`&amp;\`)는 물론 숫자형 엔티티(\`&#39;\`, \`&#x27;\`)까지 원래 문자로 깔끔하게 복원됩니다.

## 보안 및 로컬 처리

모든 인코딩·디코딩은 브라우저 내에서만 실행됩니다.`
  },

  aspectRatioCalculator: {
    toolSummary: "Calculate simplified aspect ratios (such as 16:9 or 4:3) from any resolution and proportionally compute target width or height.",
    highlights: [
      "Automatically computes the GCD-simplified ratio (e.g., 1920 × 1080 → 16:9) from original dimensions.",
      "Proportionally calculates Target Height when you type Target Width, or Target Width when you type Target Height.",
      "Ideal for responsive video embeds, thumbnail sizing, UI layouts, and print cropping."
    ],
    en: `# Aspect Ratio & Resolution Calculator Guide

## Overview

The **[Aspect Ratio & Resolution Calculator](./aspectRatioCalculator/)** simplifies any pixel resolution into its lowest ratio (like \`16:9\`, \`4:3\`, or \`21:9\`) and scales target width or height proportionally without distortion.

## Key Features

- **Automatic Ratio Simplification**: Uses Greatest Common Divisor (GCD) math to turn dimensions like \`1920 × 1080\` into \`16:9\` or \`1080 × 1350\` into \`4:5\`.
- **Two-Way Proportional Scaling**: Type a new **Target Width** to calculate **Target Height** automatically—or enter a **Target Height** to solve for **Target Width**.
- **Design & Video Ready**: Handy for YouTube thumbnails, CSS \`aspect-ratio\`, responsive iframes, and print layouts.

## How to Use

1. Open the **[Aspect Ratio & Resolution Calculator](./aspectRatioCalculator/)** and enter **Original Width** and **Original Height**.
2. Check the **Simplified Ratio** card immediately.
3. Edit either **Target Width** or **Target Height** to get the exact matching pixel dimension.

## Frequently Asked Questions

### What happens if the scaled result has decimals?

Target dimensions are rounded to the nearest whole pixel (\`Math.round\`) so you get ready-to-use integer values for image editors and video encoders.

### Can I calculate target height from width and vice versa?

Yes. Editing **Target Width** automatically updates **Target Height**, and editing **Target Height** recalculates **Target Width** in real time while preserving the original ratio.

### How does the simplified ratio readout work?

Using the greatest common divisor (GCD), dimensions like \`1920 × 1080\` are automatically reduced to \`16:9\` and \`1080 × 1350\` to \`4:5\`.

## Privacy & Local Processing

All ratio math executes immediately inside your browser.`,
    ko: `# 화면 비율 & 해상도 계산기 사용 가이드

## 개요

**[화면 비율 & 해상도 계산기](./aspectRatioCalculator/)**는 원본 해상도를 입력하면 최대공약수(GCD) 기반으로 가장 단순한 화면 비율(\`16:9\`, \`4:3\`, \`4:5\` 등)을 구하고, 원하는 너비나 높이에 맞춘 비례 해상도를 즉시 계산해 주는 디자인 도구입니다.

## 주요 기능

- **기약 비율 자동 계산**: 예를 들어 \`1920 × 1080\`을 입력하면 \`16 : 9\`, \`1080 × 1350\`을 입력하면 \`4 : 5\`로 자동 단순화합니다.
- **양방향 비례 스케일링**: **대상 너비**를 수정하면 **대상 높이**가, **대상 높이**를 수정하면 **대상 너비**가 원본 비율에 맞춰 즉시 계산됩니다.

## 사용 방법

1. **[화면 비율 & 해상도 계산기](./aspectRatioCalculator/)**에 **원본 너비**와 **원본 높이**를 입력합니다.
2. 아래 **화면 비율**을 확인한 뒤 **대상 너비** 또는 **대상 높이**에 목표 픽셀 값을 입력합니다.

## 자주 묻는 질문

### 주로 어떤 작업에 유용한가요?

유튜브 썸네일/영상 리사이징, 반응형 웹 레이아웃 비율 설정, 쇼핑몰 상세 이미지 비율 유지 크기 조정에 유용합니다.

### 목표 가로와 세로 중 어느 쪽을 입력해도 자동 계산되나요?

네. 목표 너비를 입력하면 높이가 자동 계산되고, 반대로 목표 높이를 수정하면 비율에 맞는 너비가 즉시 역산됩니다.

### 단순화된 비율(\`16:9\` 등)은 어떻게 계산되나요?

입력한 원본 가로·세로 픽셀의 최대공약수로 약분하여 \`1920 × 1080\`은 \`16:9\`, \`1080 × 1350\`은 \`4:5\`처럼 가장 간단한 정수 비율로 함께 보여줍니다.

## 보안 및 로컬 처리

모든 계산은 브라우저 내부에서 즉시 실행됩니다.`
  },

  tableCopy: {
    toolSummary: "Install a zero-extension bookmarklet that highlights any HTML or ARIA table on a webpage and copies plain data only (no formatting, header rows excluded by default) as TSV, CSV, or Markdown.",
    highlights: [
      "Interactive hover picker with live row × column badge highlights standard <table> elements and ARIA role=\"table\"/\"grid\"/\"treegrid\" structures.",
      "Excludes header rows (<thead>, leading <th> rows, or ARIA columnheader rows) by default so only body data is copied, with a toggle to include headers.",
      "Copies plain text data only (text/plain TSV, CSV, or Markdown) without HTML styling for clean pasting into Excel, Google Sheets, Notion, or editors."
    ],
    en: `# Web Table Copy Bookmarklet Guide

## Overview

The **[Web Table Copy Bookmarklet](./tableCopy/)** lets you extract clean tabular data from almost any webpage without installing browser extensions. Drag the generated bookmarklet button onto your bookmarks bar once, then click it whenever you need to copy raw data rows from documentation, dashboards, wikis, or reports.

## Supported Table Types & Plain-Data Clipboard

- **HTML & Modern ARIA Grids**: Recognizes native \`<table>\` markup as well as accessible \`role="table"\`, \`role="grid"\`, and \`role="treegrid"\` layouts built with \`<div>\` elements.
- **Merged Cells & Form Controls**: Expands \`colspan\`, \`rowspan\`, and \`rowspan="0"\` placeholders cleanly into rectangular grids, and reads values from nested \`<input>\`, \`<textarea>\`, \`<select>\`, and checkbox controls.
- **No Formatting (Plain Text Only)**: Writes \`text/plain\` only (tab-separated TSV by default, or CSV / Markdown) without \`text/html\`, avoiding unwanted fonts, background colors, or borders when pasting into Excel or Google Sheets.
- **Header-Row Exclusion by Default**: Automatically strips leading \`<thead>\`, all-\`<th>\`, or \`role="columnheader"\` header rows (or the first row in multi-row \`<td>\`-only tables) so only data rows are copied—and lets you uncheck **Exclude header rows** if you ever want headers included.

## How to Install & Use

1. Open the **[Web Table Copy Bookmarklet](./tableCopy/)** page, pick your **Copy Format** (\`TSV\`, \`CSV\`, or \`Markdown\`), and choose whether to exclude header rows.
2. Drag the blue **Copy Table** button onto your browser bookmarks bar (press \`Ctrl+Shift+B\` on Windows/Linux or \`Cmd+Shift+B\` on macOS to reveal it), or expand the manual code box to paste the \`javascript:\` URL into a new bookmark.
3. Navigate to any webpage containing a table and click the saved bookmark.
4. Hover over the target table to verify the blue outline and data row × column badge, then click any cell inside it to copy immediately. Click anywhere outside a table (or press \`ESC\`) to cancel selection mode automatically.

## Frequently Asked Questions

### Why does it copy plain text instead of styled HTML?

Copying \`text/plain\` TSV (tab-separated values) lets Excel, Google Sheets, and editors split columns and rows accurately without carrying over website CSS, links, or cell colors.

### When might the bookmarklet fail on an external website?

Pages that enforce a strict \`Content-Security-Policy\` (\`script-src\` blocking inline bookmarklets) or tables embedded inside a cross-origin \`<iframe>\` prevent injected scripts from accessing their DOM for browser security reasons.

## Privacy & Local Execution

Everything runs inside your active browser tab using native DOM and Clipboard APIs—no external network requests, tracking pixels, or server relays are ever involved.`,
    ko: `# 웹페이지 표 복사 북마클릿 사용 가이드

## 개요

**[웹페이지 표 복사 북마클릿](./tableCopy/)**은 별도의 브라우저 확장 프로그램을 설치하지 않고도 웹페이지의 표에서 서식과 제목 행을 뺀 **순수 데이터만** 클릭 한 번으로 클립보드에 복사하는 경량 도구입니다. 한 번만 북마크 바에 등록해 두면 위키, 관리자 대시보드, 문서, 쇼핑몰 상세 페이지 등의 표 데이터를 즉시 복사해 엑셀·구글 시트·노션에 깔끔하게 붙여넣을 수 있습니다.

## 지원 표 구조 및 데이터 전용 복사

- **표준 HTML 표 & ARIA 그리드**: 일반 \`<table>\`은 물론 모던 웹 프레임워크에서 \`<div>\`로 만든 \`role="table"\`, \`role="grid"\`, \`role="treegrid"\` 구조까지 인식합니다.
- **셀 병합 및 입력 컨트롤 추출**: \`colspan\`, \`rowspan\`, \`rowspan="0"\` 병합 구조를 사각형 격자로 정확히 펼쳐주며, 셀 안의 \`<input>\`, \`<textarea>\`, \`<select>\`, 체크박스 값까지 함께 읽어옵니다.
- **서식 없는 순수 텍스트(text/plain) 복사**: HTML 서식(\`text/html\`)을 배제하고 기본 TSV(탭 구분), CSV, Markdown 텍스트만 저장하여 엑셀·구글 시트에 붙여넣을 때 글꼴·배경색·테두리가 딸려오지 않습니다.
- **제목 행 제외 기본 적용**: \`<thead>\`, 상단 \`<th>\` 행, \`role="columnheader"\` 행(또는 여러 행 \`<td>\` 표의 첫 행)을 자동으로 제외하고 본문 데이터만 복사합니다. 제목 행까지 필요할 때는 **제목 행 제외** 체크를 해제한 뒤 북마클릿을 생성하면 됩니다.

## 설치 및 사용 방법

1. **[웹페이지 표 복사 북마클릿](./tableCopy/)** 페이지에서 **복사 형식**(\`TSV\`, \`CSV\`, \`Markdown\`)과 **제목 행 제외** 옵션을 확인합니다.
2. 파란 **표 복사** 버튼을 브라우저 북마크 바(\`Ctrl+Shift+B\` / \`Cmd+Shift+B\`)로 드래그합니다. 드래그가 어렵다면 **수동 등록용 북마클릿 코드 보기**를 열어 \`javascript:\` URL을 복사해 새 북마크 URL에 붙여넣으세요.
3. 표를 복사하고 싶은 웹페이지에서 저장한 북마크를 클릭합니다.
4. 표 위에 마우스를 올리면 파란 테두리와 **행 × 열** 크기가 표시됩니다. 아무 셀이나 클릭하면 즉시 복사되며, 표 바깥을 클릭하거나 \`ESC\`를 누르면 선택 모드가 자동으로 취소됩니다.

## 자주 묻는 질문

### 일부 사이트에서 북마클릿이 동작하지 않는 이유는 무엇인가요?

보안 정책(CSP, Content-Security-Policy)이 매우 엄격한 사이트나 다른 도메인(cross-origin)의 \`<iframe>\` 내부에 있는 표는 브라우저 보안 정책상 북마클릿 스크립트 접근이 제한됩니다.

## 보안 및 로컬 처리

생성된 북마클릿과 데모 페이지는 100% 브라우저 내부 DOM 및 클립보드 API로만 동작하며 외부 서버로 데이터를 전송하지 않습니다.`
  }
};
