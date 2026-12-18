(function () {
  "use strict";

  /* =========================================
   * 1. Pure UTM Builder, GA4 Predictor & Parser Core
   * ========================================= */

  const UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "utm_id"
  ];

  const CLICK_ID_KEYS = [
    "fbclid",
    "gclid",
    "dclid",
    "gbraid",
    "wbraid",
    "msclkid",
    "ttclid",
    "twclid",
    "li_fat_id",
    "igshid",
    "mc_eid",
    "_gl"
  ];

  const SEARCH_SOURCES = new Set([
    "google",
    "naver",
    "bing",
    "yahoo",
    "baidu",
    "duckduckgo",
    "daum",
    "yandex",
    "ecosia",
    "search"
  ]);

  const SOCIAL_SOURCES = new Set([
    "instagram",
    "ig",
    "facebook",
    "fb",
    "meta",
    "tiktok",
    "linkedin",
    "twitter",
    "x",
    "pinterest",
    "reddit",
    "threads",
    "snapchat",
    "kakao",
    "kakaotalk",
    "line",
    "wechat",
    "weibo"
  ]);

  const VIDEO_SOURCES = new Set([
    "youtube",
    "yt",
    "vimeo",
    "twitch",
    "dailymotion",
    "naver_tv"
  ]);

  const SHOPPING_SOURCES = new Set([
    "google_shopping",
    "naver_shopping",
    "coupang",
    "amazon",
    "shopify_shop",
    "smartstore"
  ]);

  function isPaidMedium(m) {
    return /^(.*cp.*|ppc|retargeting|paid.*)$/i.test(m);
  }

  function normalizeBaseUrl(rawUrl) {
    const trimmed = typeof rawUrl === "string" ? rawUrl.trim() : "";
    if (!trimmed) {
      return { ok: false, error: "empty" };
    }

    if (/^(javascript|data|vbscript|mailto|tel|file|ftp):/i.test(trimmed)) {
      return { ok: false, error: "invalid_protocol" };
    }

    if (/\s/.test(trimmed)) {
      return { ok: false, error: "invalid_url" };
    }

    const hasHttp = /^https?:\/\//i.test(trimmed);
    if (!hasHttp && /^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
      return { ok: false, error: "invalid_protocol" };
    }

    const candidate = hasHttp ? trimmed : "https://" + trimmed;
    let urlObj;
    try {
      urlObj = new URL(candidate);
    } catch {
      return { ok: false, error: "invalid_url" };
    }

    if (urlObj.protocol !== "http:" && urlObj.protocol !== "https:") {
      return { ok: false, error: "invalid_protocol" };
    }

    const host = (urlObj.hostname || "").trim();
    const isLocalhost = host === "localhost";
    const isIpv4 = /^(\d{1,3}\.){3}\d{1,3}$/.test(host);
    const isDomain =
      host.includes(".") &&
      !host.startsWith(".") &&
      !host.endsWith(".") &&
      !host.includes("..") &&
      host.split(".").every((part) => part.length > 0);

    if (!host || (!isLocalhost && !isIpv4 && !isDomain)) {
      return { ok: false, error: "invalid_url" };
    }

    return {
      ok: true,
      urlObj,
      addedHttps: !hasHttp
    };
  }

  function sanitizeUtmValue(rawVal, options) {
    if (rawVal === null || rawVal === undefined) return "";
    const opts = options && typeof options === "object" ? options : {};
    const lowercase = opts.lowercase !== false;
    const spaceMode =
      opts.spaceMode === "hyphen" || opts.spaceMode === "keep"
        ? opts.spaceMode
        : "underscore";

    let val = String(rawVal).trim().replace(/\s+/g, " ");
    if (!val) return "";

    if (lowercase) {
      val = val.toLowerCase();
    }

    if (spaceMode === "underscore") {
      val = val.replace(/\s+/g, "_");
    } else if (spaceMode === "hyphen") {
      val = val.replace(/\s+/g, "-");
    }

    return val;
  }

  function predictGa4Channel(sourceRaw, mediumRaw, campaignRaw) {
    const s = String(sourceRaw || "").trim().toLowerCase();
    const m = String(mediumRaw || "").trim().toLowerCase();
    const c = String(campaignRaw || "").trim().toLowerCase();

    if (!s || !m) {
      return "missing_required";
    }

    if (c.includes("cross-network")) {
      return "cross_network";
    }

    const isShop =
      SHOPPING_SOURCES.has(s) || /(^|[^a-df-z])shop|shopping/.test(c);
    const isSocial = SOCIAL_SOURCES.has(s);
    const isVideo = VIDEO_SOURCES.has(s);
    const isSearch = SEARCH_SOURCES.has(s);
    const isPaid = isPaidMedium(m);

    if (isPaid && isShop) {
      return "paid_shopping";
    }

    if (
      /^(paid_social|paidsocial|social_paid|social-paid)$/.test(m) ||
      (isPaid && isSocial)
    ) {
      return "paid_social";
    }

    if (/^(paid_video|paidvideo|cpv)$/.test(m) || (isPaid && isVideo)) {
      return "paid_video";
    }

    if (
      /^(paidsearch|paid_search)$/.test(m) ||
      (isPaid && (isSearch || (!isSocial && !isVideo && /^(cpc|ppc)$/.test(m))))
    ) {
      return "paid_search";
    }

    if (/^(display|banner|expandable|interstitial|cpm)$/.test(m)) {
      return "display";
    }

    if (isPaid) {
      return "paid_other";
    }

    if (
      /^(email|e-mail|e_mail|e mail|newsletter)$/.test(m) ||
      /^(email|e-mail|e_mail|newsletter)$/.test(s)
    ) {
      return "email";
    }

    if (/^affiliates?$/.test(m)) {
      return "affiliates";
    }

    if (/^(referral|app|link)$/.test(m)) {
      return "referral";
    }

    if (m === "audio") {
      return "audio";
    }

    if (s === "sms" || /^(sms|mms|message|alimtalk)$/.test(m)) {
      return "sms";
    }

    if (
      m.endsWith("push") ||
      m.includes("mobile") ||
      m.includes("notification")
    ) {
      return "mobile_push";
    }

    if (isShop) {
      return "organic_shopping";
    }

    if (
      isSocial ||
      /^(social|social-network|social-media|sm|social network|social media|organic_social)$/.test(
        m
      )
    ) {
      return "organic_social";
    }

    if (isVideo || m.includes("video")) {
      return "organic_video";
    }

    if (m === "organic") {
      return "organic_search";
    }

    return "unassigned";
  }

  function serializeCleanUrl(urlObj) {
    const clone = new URL(urlObj.toString());
    const rawSearch = clone.searchParams.toString();
    if (!rawSearch) {
      clone.search = "";
      return clone.toString();
    }
    const cleanSearch = "?" + rawSearch.replace(/\+/g, "%20");
    return (
      clone.origin +
      clone.pathname +
      cleanSearch +
      (clone.hash || "")
    );
  }

  function buildUtmUrl(input, options) {
    const data = input && typeof input === "object" ? input : {};
    const opts = options && typeof options === "object" ? options : {};
    const stripClickIds = opts.stripClickIds !== false;
    const lowercase = opts.lowercase !== false;
    const spaceMode =
      opts.spaceMode === "hyphen" || opts.spaceMode === "keep"
        ? opts.spaceMode
        : "underscore";

    const norm = normalizeBaseUrl(data.baseUrl || "");
    if (!norm.ok) {
      return {
        ok: false,
        error: norm.error,
        finalUrl: "",
        cleanBaseUrl: "",
        params: {},
        activeCount: 0,
        length: 0,
        channel: "missing_required",
        warnings: [],
        strippedClickIds: 0
      };
    }

    const baseObj = new URL(norm.urlObj.toString());
    const clickIdSet = new Set(CLICK_ID_KEYS);
    const utmKeySet = new Set(UTM_KEYS);
    let strippedClickIds = 0;

    const keysToDelete = [];
    baseObj.searchParams.forEach((_, key) => {
      const lowerKey = key.toLowerCase();
      if (utmKeySet.has(lowerKey)) {
        keysToDelete.push(key);
      } else if (stripClickIds && clickIdSet.has(lowerKey)) {
        keysToDelete.push(key);
        strippedClickIds++;
      }
    });
    keysToDelete.forEach((k) => baseObj.searchParams.delete(k));

    const cleanBaseUrl = serializeCleanUrl(baseObj);

    const finalObj = new URL(baseObj.toString());
    const params = {};
    let activeCount = 0;
    let hasUppercase = false;
    let hasSpaces = false;

    for (const key of UTM_KEYS) {
      const val = sanitizeUtmValue(data[key], { lowercase, spaceMode });
      params[key] = val;
      if (val) {
        finalObj.searchParams.set(key, val);
        activeCount++;
        if (/[A-Z]/.test(val)) hasUppercase = true;
        if (/\s/.test(val)) hasSpaces = true;
      }
    }

    const finalUrl = serializeCleanUrl(finalObj);
    const channel = predictGa4Channel(
      params.utm_source,
      params.utm_medium,
      params.utm_campaign
    );

    const warnings = [];
    if (!params.utm_source || !params.utm_medium) {
      warnings.push("missing_source_medium");
    } else {
      if (!params.utm_campaign) {
        warnings.push("missing_campaign");
      }
      if (
        params.utm_source.toLowerCase() === params.utm_medium.toLowerCase()
      ) {
        warnings.push("same_source_medium");
      }
      if (channel === "unassigned") {
        warnings.push("unassigned_channel");
      }
    }

    if (hasUppercase) {
      warnings.push("uppercase_detected");
    }
    if (hasSpaces) {
      warnings.push("spaces_detected");
    }

    return {
      ok: true,
      finalUrl,
      cleanBaseUrl,
      params,
      activeCount,
      length: finalUrl.length,
      channel,
      warnings,
      strippedClickIds,
      addedHttps: norm.addedHttps
    };
  }

  function parseUtmUrl(rawUrl, options) {
    const opts = options && typeof options === "object" ? options : {};
    const stripClickIds = opts.stripClickIds !== false;

    const norm = normalizeBaseUrl(rawUrl || "");
    if (!norm.ok) {
      return {
        ok: false,
        error: norm.error
      };
    }

    const urlObj = new URL(norm.urlObj.toString());
    const extracted = {
      utm_source: "",
      utm_medium: "",
      utm_campaign: "",
      utm_content: "",
      utm_term: "",
      utm_id: ""
    };
    const extraParams = {};
    const utmKeySet = new Set(UTM_KEYS);
    const clickIdSet = new Set(CLICK_ID_KEYS);
    const keysToRemove = [];
    let strippedClickIds = 0;
    let foundUtmCount = 0;

    urlObj.searchParams.forEach((value, key) => {
      const lowerKey = key.toLowerCase();
      if (utmKeySet.has(lowerKey)) {
        extracted[lowerKey] = value.trim();
        keysToRemove.push(key);
        if (value.trim()) foundUtmCount++;
      } else if (stripClickIds && clickIdSet.has(lowerKey)) {
        keysToRemove.push(key);
        strippedClickIds++;
      } else {
        extraParams[key] = value;
      }
    });

    keysToRemove.forEach((k) => urlObj.searchParams.delete(k));
    const cleanBaseUrl = serializeCleanUrl(urlObj);
    const channel = predictGa4Channel(
      extracted.utm_source,
      extracted.utm_medium,
      extracted.utm_campaign
    );

    return {
      ok: true,
      cleanBaseUrl,
      params: extracted,
      extraParams,
      foundUtmCount,
      strippedClickIds,
      channel
    };
  }

  function generateMultiChannelSet(baseInput, options) {
    const data = baseInput && typeof baseInput === "object" ? baseInput : {};
    const norm = normalizeBaseUrl(data.baseUrl || "");
    if (!norm.ok) {
      return { ok: false, error: norm.error, rows: [] };
    }

    const campaignName =
      String(data.utm_campaign || "").trim() || "seasonal_promo";
    const termVal = String(data.utm_term || "").trim();
    const idVal = String(data.utm_id || "").trim();

    const templates = [
      {
        utm_source: "google",
        utm_medium: "cpc",
        utm_content: "search_headline"
      },
      {
        utm_source: "naver",
        utm_medium: "cpc",
        utm_content: "search_powerlink"
      },
      {
        utm_source: "instagram",
        utm_medium: "paid_social",
        utm_content: "reels_feed_ad"
      },
      {
        utm_source: "newsletter",
        utm_medium: "email",
        utm_content: "main_cta_button"
      },
      {
        utm_source: "youtube",
        utm_medium: "video",
        utm_content: "description_pinned"
      }
    ];

    const rows = [];
    for (const tpl of templates) {
      const built = buildUtmUrl(
        {
          baseUrl: data.baseUrl,
          utm_source: tpl.utm_source,
          utm_medium: tpl.utm_medium,
          utm_campaign: campaignName,
          utm_content: tpl.utm_content,
          utm_term: termVal,
          utm_id: idVal
        },
        options
      );
      if (built.ok) {
        rows.push({
          channel: built.channel,
          utm_source: built.params.utm_source,
          utm_medium: built.params.utm_medium,
          utm_campaign: built.params.utm_campaign,
          utm_content: built.params.utm_content,
          utm_term: built.params.utm_term,
          utm_id: built.params.utm_id,
          finalUrl: built.finalUrl
        });
      }
    }

    return { ok: true, rows };
  }

  function formatBatchTableText(rows, options) {
    if (!Array.isArray(rows) || rows.length === 0) return "";
    const opts = options && typeof options === "object" ? options : {};
    const includeHeader = Boolean(opts.includeHeader);
    const headers = opts.headers || {};
    const channelLabels = opts.channelLabels || {};

    const lines = [];
    if (includeHeader) {
      lines.push(
        [
          "#",
          headers.colChannel || "GA4 Channel",
          "utm_source",
          "utm_medium",
          "utm_campaign",
          "utm_content",
          headers.colUrl || "Tracking URL"
        ].join("\t")
      );
    }

    rows.forEach((row, idx) => {
      const chText = channelLabels[row.channel] || row.channel;
      lines.push(
        [
          String(idx + 1),
          chText,
          row.utm_source || "",
          row.utm_medium || "",
          row.utm_campaign || "",
          row.utm_content || "-",
          row.finalUrl || ""
        ].join("\t")
      );
    });

    return lines.join("\n");
  }

  function escapeCsvCell(val) {
    const str = String(val ?? "");
    if (/[",\r\n]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function formatBatchTableCsv(rows, options) {
    if (!Array.isArray(rows) || rows.length === 0) return "";
    const opts = options && typeof options === "object" ? options : {};
    const channelLabels = opts.channelLabels || {};
    const headerRow = [
      "#",
      "ga4_channel",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "utm_id",
      "tracking_url"
    ];

    const lines = [headerRow.map(escapeCsvCell).join(",")];
    rows.forEach((row, idx) => {
      const chText = channelLabels[row.channel] || row.channel;
      lines.push(
        [
          String(idx + 1),
          chText,
          row.utm_source || "",
          row.utm_medium || "",
          row.utm_campaign || "",
          row.utm_content || "",
          row.utm_term || "",
          row.utm_id || "",
          row.finalUrl || ""
        ]
          .map(escapeCsvCell)
          .join(",")
      );
    });

    return lines.join("\r\n");
  }

  const UtmBuilderCore = {
    UTM_KEYS,
    CLICK_ID_KEYS,
    normalizeBaseUrl,
    sanitizeUtmValue,
    predictGa4Channel,
    buildUtmUrl,
    parseUtmUrl,
    generateMultiChannelSet,
    formatBatchTableText,
    formatBatchTableCsv
  };

  if (typeof globalThis !== "undefined") {
    globalThis.UtmBuilderCore = UtmBuilderCore;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = UtmBuilderCore;
  }

  if (typeof document === "undefined") {
    return;
  }

  /* =========================================
   * 2. 9-Language UI & Marketing Presets
   * ========================================= */

  const CHANNEL_PRESETS = {
    google_cpc: { utm_source: "google", utm_medium: "cpc" },
    naver_cpc: { utm_source: "naver", utm_medium: "cpc" },
    ig_paid: { utm_source: "instagram", utm_medium: "paid_social" },
    ig_organic: { utm_source: "instagram", utm_medium: "social" },
    email_news: { utm_source: "newsletter", utm_medium: "email" },
    yt_video: { utm_source: "youtube", utm_medium: "video" },
    kakao_msg: { utm_source: "kakao", utm_medium: "sms" },
    affiliate: { utm_source: "partner", utm_medium: "affiliate" }
  };

  const SAMPLE_DATA = {
    paidSearch: {
      baseUrl: "https://shop-example.com/winter-sale?ref=home#deals",
      utm_source: "google",
      utm_medium: "cpc",
      utm_campaign: "winter_sale_2026",
      utm_content: "headline_20off",
      utm_term: "running_shoes",
      utm_id: "cmp_101"
    },
    socialReels: {
      baseUrl: "https://shop-example.com/new-arrivals",
      utm_source: "instagram",
      utm_medium: "paid_social",
      utm_campaign: "brand_launch_q4",
      utm_content: "reels_15s_hook_a",
      utm_term: "lookbook_audience",
      utm_id: ""
    },
    newsletter: {
      baseUrl: "https://shop-example.com/magazine/year-end-guide",
      utm_source: "newsletter",
      utm_medium: "email",
      utm_campaign: "weekly_digest_51",
      utm_content: "top_cta_button",
      utm_term: "vip_members",
      utm_id: ""
    },
    creatorVideo: {
      baseUrl: "https://shop-example.com/starter-kit",
      utm_source: "youtube",
      utm_medium: "video",
      utm_campaign: "creator_collab_dec",
      utm_content: "description_pinned_link",
      utm_term: "",
      utm_id: ""
    }
  };

  const I18N = {
    en: {
      lblSamples: "Quick Samples:",
      smpPaidSearch: "Search Ad Promo",
      smpSocialReels: "Instagram Reels",
      smpNewsletter: "Email Newsletter",
      smpCreatorVideo: "YouTube Creator",
      lblParseBox: "Inspect or Edit an Existing UTM Link",
      phParseInput: "Paste any campaign URL with ?utm_source=... to extract fields",
      btnParseUrl: "Extract Fields",
      lblChannels: "Channel Presets:",
      chGoogleCpc: "Google Search Ad",
      chNaverCpc: "Naver Search Ad",
      chIgPaid: "Instagram Paid",
      chIgOrganic: "Profile / Organic Social",
      chEmail: "Newsletter / Email",
      chYoutube: "YouTube Video",
      chKakao: "Message / SMS",
      chAffiliate: "Affiliate / Partner",
      lblBaseUrl: "Destination Website URL",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "Existing page parameters and #section anchors are preserved automatically.",
      lblSource: "Traffic Source (utm_source)",
      phSource: "e.g. google, instagram, newsletter",
      hintSource: "Where visitors come from (platform, search engine, or sender).",
      lblMedium: "Marketing Medium (utm_medium)",
      phMedium: "e.g. cpc, paid_social, email, banner",
      hintMedium: "Delivery type used by GA4 to group channels (cpc, paid_social, email).",
      lblCampaign: "Campaign Name (utm_campaign)",
      phCampaign: "e.g. winter_sale_2026, brand_launch",
      hintCampaign: "Promotion, product launch, or seasonal event name.",
      lblContent: "Ad Content / Variant (utm_content)",
      phContent: "e.g. video_hook_a, header_cta",
      hintContent: "Differentiates A/B creatives, banners, or button placements.",
      lblTerm: "Keyword / Audience (utm_term)",
      phTerm: "e.g. running_shoes, vip_members",
      hintTerm: "Paid search keyword or target audience segment label.",
      lblId: "Campaign ID (utm_id)",
      phId: "e.g. cmp_2026_12",
      hintId: "Optional campaign code for ad cost matching.",
      badgeRequired: "Required",
      badgeOptional: "Optional",
      optLowercase: "Force lowercase values",
      optStripIds: "Remove external click IDs (fbclid, gclid)",
      lblSpaceMode: "Spaces:",
      spaceUnderscore: "Replace with _ (underscore)",
      spaceHyphen: "Replace with - (hyphen)",
      spaceKeep: "Keep spaces (%20)",
      lblFinalUrl: "Generated Campaign Tracking URL",
      phFinalUrl: "Enter a destination URL and UTM parameters above.",
      statUtms: "{n} UTMs",
      statChars: "{n} chars",
      ga4Prefix: "GA4: {ch}",
      btnCopyUrl: "Copy Campaign URL",
      btnAddList: "+ Add to List",
      btnBuildSet: "Generate 5-Channel Set",
      lblBatchTitle: "Saved Campaign Links Sheet",
      optIncludeHeader: "Include header row",
      btnCopyTable: "Copy Table (Text)",
      btnDownloadCsv: "Download .csv",
      btnClearList: "Clear List",
      colChannel: "GA4 Channel",
      colSourceMed: "Source / Medium",
      colCampaign: "Campaign / Content",
      colUrl: "Tracking URL",
      colAction: "Action",
      btnRowCopy: "Copy",
      btnRowDel: "Delete",
      emptyBatch: "No saved links yet. Click '+ Add to List' or 'Generate 5-Channel Set' to build a campaign sheet.",
      privacyNote: "🔒 All campaign URLs and tracking sheets are created strictly inside your browser—no links or campaign names are ever sent externally.",
      diagEmptyUrl: "Enter a destination website URL above to build your tracking link.",
      diagInvalidUrl: "Please enter a valid web address (for example, https://example.com/promo).",
      diagGood: "Ready to share! GA4 will classify this link under '{ch}' with clean, consistent parameters.",
      diagMissingReq: "Add both utm_source and utm_medium so analytics reports can attribute visitors accurately.",
      diagMissingCamp: "Tip: Adding utm_campaign helps separate this promotion from other campaigns on the same channel.",
      diagSameSrcMed: "utm_source and utm_medium are identical. Use platform name for source (instagram) and delivery type for medium (paid_social).",
      diagUnassigned: "GA4 may group medium '{med}' as Unassigned. Consider standard mediums like cpc, paid_social, social, email, video, or banner.",
      diagCaseSpace: "Tip: Mixed uppercase or raw spaces can split analytics rows. Turn on lowercase and underscore options for cleaner reports.",
      msgCopiedUrl: "Campaign URL copied to clipboard!",
      msgAddedRow: "Added link to the campaign sheet.",
      msgBuiltSet: "Generated 5 standard channel links for this campaign.",
      msgParsedOk: "Extracted UTM parameters from the pasted URL.",
      msgParsedNoUtm: "Valid URL loaded (no UTM parameters were found in that link).",
      msgParseInvalid: "Please paste a valid web URL to extract parameters.",
      msgCopiedTable: "Copied campaign table as plain text!",
      msgDownloadedCsv: "Downloaded campaign links (.csv).",
      msgEmptyCopy: "Nothing to copy yet.",
      channels: {
        missing_required: "Incomplete",
        paid_search: "Paid Search",
        paid_social: "Paid Social",
        paid_video: "Paid Video",
        paid_shopping: "Paid Shopping",
        display: "Display",
        paid_other: "Paid Other",
        organic_social: "Organic Social",
        organic_video: "Organic Video",
        organic_search: "Organic Search",
        organic_shopping: "Organic Shopping",
        email: "Email",
        affiliates: "Affiliates",
        referral: "Referral",
        sms: "SMS / Message",
        audio: "Audio",
        mobile_push: "Mobile Push",
        cross_network: "Cross-network",
        unassigned: "Unassigned (Check Medium)"
      }
    },
    zh: {
      lblSamples: "快捷示例：",
      smpPaidSearch: "搜索广告促销",
      smpSocialReels: "Instagram 短视频广告",
      smpNewsletter: "邮件周刊推广",
      smpCreatorVideo: "YouTube 博主合作",
      lblParseBox: "解析或编辑已有的 UTM 链接",
      phParseInput: "粘贴带有 ?utm_source=... 的推广网址，一键提取各字段",
      btnParseUrl: "提取参数",
      lblChannels: "常用渠道预设：",
      chGoogleCpc: "Google 搜索广告",
      chNaverCpc: "Naver 搜索广告",
      chIgPaid: "Instagram 付费社交",
      chIgOrganic: "主页 / 自然社交",
      chEmail: "邮件 / 电子报",
      chYoutube: "YouTube 视频",
      chKakao: "短信 / 消息推送",
      chAffiliate: "联盟 / 合作伙伴",
      lblBaseUrl: "目标网页网址 (URL)",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "自动保留原网址自带的查询参数与 #锚点位置。",
      lblSource: "流量来源 (utm_source)",
      phSource: "例如：google, instagram, newsletter",
      hintSource: "访客来自哪个平台、搜索引擎或发送方。",
      lblMedium: "营销媒介 (utm_medium)",
      phMedium: "例如：cpc, paid_social, email, banner",
      hintMedium: "GA4 用于自动归类渠道的投放方式（如 cpc、paid_social、email）。",
      lblCampaign: "活动名称 (utm_campaign)",
      phCampaign: "例如：winter_sale_2026, brand_launch",
      hintCampaign: "促销活动、新品发布或节日专题名称。",
      lblContent: "广告素材 / 位置 (utm_content)",
      phContent: "例如：video_hook_a, header_cta",
      hintContent: "用于区分 A/B 测试素材、横幅尺寸或按钮位置。",
      lblTerm: "搜索词 / 受众标签 (utm_term)",
      phTerm: "例如：running_shoes, vip_members",
      hintTerm: "付费搜索关键词或目标受众分组名称。",
      lblId: "活动编号 (utm_id)",
      phId: "例如：cmp_2026_12",
      hintId: "可选的广告费用匹配编号或内部活动代码。",
      badgeRequired: "必填",
      badgeOptional: "选填",
      optLowercase: "自动转为小写字母",
      optStripIds: "清除外部点击追踪码 (fbclid, gclid)",
      lblSpaceMode: "空格处理：",
      spaceUnderscore: "替换为下划线 (_)",
      spaceHyphen: "替换为连字符 (-)",
      spaceKeep: "保留空格 (%20)",
      lblFinalUrl: "生成的 UTM 推广追踪链接",
      phFinalUrl: "请在上方输入目标网址与 UTM 参数。",
      statUtms: "{n} 个参数",
      statChars: "{n} 字符",
      ga4Prefix: "GA4 归类：{ch}",
      btnCopyUrl: "复制推广链接",
      btnAddList: "+ 加入清单",
      btnBuildSet: "一键生成 5 大渠道组合",
      lblBatchTitle: "多渠道推广链接汇总表",
      optIncludeHeader: "包含表头行",
      btnCopyTable: "复制表格 (纯文本)",
      btnDownloadCsv: "下载 .csv",
      btnClearList: "清空列表",
      colChannel: "GA4 渠道分组",
      colSourceMed: "来源 / 媒介",
      colCampaign: "活动 / 素材",
      colUrl: "追踪链接",
      colAction: "操作",
      btnRowCopy: "复制",
      btnRowDel: "删除",
      emptyBatch: "列表暂无链接。点击“+ 加入清单”或“一键生成 5 大渠道组合”即可批量管理推广链接。",
      privacyNote: "🔒 所有推广链接与汇总表均在您的浏览器内直接生成，不会向外发送任何网址或活动信息。",
      diagEmptyUrl: "请在上方输入目标网页网址以生成推广追踪链接。",
      diagInvalidUrl: "请输入有效的网页地址（例如 https://example.com/promo）。",
      diagGood: "链接规范可用！GA4 将把该流量准确归类到“{ch}”。",
      diagMissingReq: "请同时填写 utm_source 与 utm_medium，确保分析报表能够准确统计来源。",
      diagMissingCamp: "提示：建议填写 utm_campaign，以便区分同一渠道下的不同推广活动。",
      diagSameSrcMed: "utm_source 与 utm_medium 相同。建议来源填平台名（如 instagram），媒介填投放方式（如 paid_social）。",
      diagUnassigned: "媒介“{med}”在 GA4 中可能被归为“未分配 (Unassigned)”。建议改用 cpc、paid_social、social、email、video 或 banner。",
      diagCaseSpace: "提示：大小写混用或保留空格容易导致报表数据分散，建议开启小写转换与下划线替换。",
      msgCopiedUrl: "推广追踪链接已复制到剪贴板！",
      msgAddedRow: "已将该链接加入下方汇总表。",
      msgBuiltSet: "已为当前活动批量生成 5 个常用渠道链接。",
      msgParsedOk: "已从粘贴的链接中提取 UTM 参数。",
      msgParsedNoUtm: "网址已加载（该链接中未包含 UTM 参数）。",
      msgParseInvalid: "请粘贴有效的网页链接。",
      msgCopiedTable: "已按纯文本格式复制推广链接表！",
      msgDownloadedCsv: "已下载推广链接表格 (.csv)。",
      msgEmptyCopy: "暂无可复制的内容。",
      channels: {
        missing_required: "待完善",
        paid_search: "付费搜索 (Paid Search)",
        paid_social: "付费社交 (Paid Social)",
        paid_video: "付费视频 (Paid Video)",
        paid_shopping: "付费购物 (Paid Shopping)",
        display: "展示广告 (Display)",
        paid_other: "其他付费 (Paid Other)",
        organic_social: "自然社交 (Organic Social)",
        organic_video: "自然视频 (Organic Video)",
        organic_search: "自然搜索 (Organic Search)",
        organic_shopping: "自然购物 (Organic Shopping)",
        email: "电子邮件 (Email)",
        affiliates: "联盟营销 (Affiliates)",
        referral: "引荐流量 (Referral)",
        sms: "短信 / 消息 (SMS)",
        audio: "音频广告 (Audio)",
        mobile_push: "移动推送 (Mobile Push)",
        cross_network: "跨网络 (Cross-network)",
        unassigned: "未分配 (请检查媒介)"
      }
    },
    hi: {
      lblSamples: "त्वरित नमूने:",
      smpPaidSearch: "सर्च विज्ञापन प्रोमो",
      smpSocialReels: "Instagram रील्स",
      smpNewsletter: "ईमेल न्यूज़लेटर",
      smpCreatorVideo: "YouTube क्रिएटर",
      lblParseBox: "मौजूदा UTM लिंक से फ़ील्ड निकालें या संपादित करें",
      phParseInput: "पैरामीटर निकालने के लिए ?utm_source=... वाला कोई भी लिंक यहाँ पेस्ट करें",
      btnParseUrl: "फ़ील्ड निकालें",
      lblChannels: "चैनल प्रीसेट:",
      chGoogleCpc: "Google सर्च विज्ञापन",
      chNaverCpc: "Naver सर्च विज्ञापन",
      chIgPaid: "Instagram पेड सोशल",
      chIgOrganic: "प्रोफ़ाइल / ऑर्गेनिक सोशल",
      chEmail: "न्यूज़लेटर / ईमेल",
      chYoutube: "YouTube वीडियो",
      chKakao: "मैसेज / SMS",
      chAffiliate: "एफिलिएट / पार्टनर",
      lblBaseUrl: "गंतव्य वेबसाइट URL",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "पेज के मौजूदा पैरामीटर और #section एंकर अपने-आप सुरक्षित रहते हैं।",
      lblSource: "ट्रैफ़िक स्रोत (utm_source)",
      phSource: "जैसे google, instagram, newsletter",
      hintSource: "विज़िटर कहाँ से आ रहे हैं (प्लेटफ़ॉर्म, सर्च इंजन या प्रेषक)।",
      lblMedium: "मार्केटिंग माध्यम (utm_medium)",
      phMedium: "जैसे cpc, paid_social, email, banner",
      hintMedium: "GA4 चैनल ग्रुपिंग के लिए माध्यम प्रकार (cpc, paid_social, email)।",
      lblCampaign: "अभियान का नाम (utm_campaign)",
      phCampaign: "जैसे winter_sale_2026, brand_launch",
      hintCampaign: "सेल, प्रोडक्ट लॉन्च या प्रमोशन का नाम।",
      lblContent: "विज्ञापन सामग्री / वेरिएंट (utm_content)",
      phContent: "जैसे video_hook_a, header_cta",
      hintContent: "A/B विज्ञापन क्रिएटिव, बैनर या बटन स्थान की पहचान के लिए।",
      lblTerm: "कीवर्ड / ऑडियंस (utm_term)",
      phTerm: "जैसे running_shoes, vip_members",
      hintTerm: "पेड सर्च कीवर्ड या लक्षित ऑडियंस समूह।",
      lblId: "अभियान आईडी (utm_id)",
      phId: "जैसे cmp_2026_12",
      hintId: "विज्ञापन लागत मिलान के लिए वैकल्पिक अभियान कोड।",
      badgeRequired: "आवश्यक",
      badgeOptional: "वैकल्पिक",
      optLowercase: "मानों को छोटे अक्षरों (lowercase) में बदलें",
      optStripIds: "बाहरी क्लिक ID हटाएं (fbclid, gclid)",
      lblSpaceMode: "स्पेस:",
      spaceUnderscore: "_ (अंडरस्कोर) से बदलें",
      spaceHyphen: "- (हाइफ़न) से बदलें",
      spaceKeep: "स्पेस रखें (%20)",
      lblFinalUrl: "जनरेट किया गया अभियान ट्रैकिंग URL",
      phFinalUrl: "ऊपर वेबसाइट URL और UTM विवरण दर्ज करें।",
      statUtms: "{n} UTM",
      statChars: "{n} अक्षर",
      ga4Prefix: "GA4: {ch}",
      btnCopyUrl: "अभियान URL कॉपी करें",
      btnAddList: "+ सूची में जोड़ें",
      btnBuildSet: "5-चैनल सेट बनाएं",
      lblBatchTitle: "सहेजी गई अभियान लिंक तालिका",
      optIncludeHeader: "हेडर पंक्ति शामिल करें",
      btnCopyTable: "तालिका कॉपी करें (टेक्स्ट)",
      btnDownloadCsv: ".csv डाउनलोड करें",
      btnClearList: "सूची साफ़ करें",
      colChannel: "GA4 चैनल",
      colSourceMed: "स्रोत / माध्यम",
      colCampaign: "अभियान / सामग्री",
      colUrl: "ट्रैकिंग URL",
      colAction: "कार्य",
      btnRowCopy: "कॉपी",
      btnRowDel: "हटाएं",
      emptyBatch: "अभी कोई लिंक सहेजा नहीं गया है। तालिका बनाने के लिए '+ सूची में जोड़ें' या '5-चैनल सेट बनाएं' दबाएं।",
      privacyNote: "🔒 सभी अभियान लिंक और तालिकाएं आपके ब्राउज़र में ही बनती हैं—कोई भी डेटा बाहर नहीं भेजा जाता।",
      diagEmptyUrl: "ट्रैकिंग लिंक बनाने के लिए ऊपर वेबसाइट का पता दर्ज करें।",
      diagInvalidUrl: "कृपया मान्य वेब पता दर्ज करें (जैसे https://example.com/promo)।",
      diagGood: "साझा करने के लिए तैयार! GA4 इस लिंक को '{ch}' चैनल में वर्गीकृत करेगा।",
      diagMissingReq: "सटीक रिपोर्टिंग के लिए कृपया utm_source और utm_medium दोनों भरें।",
      diagMissingCamp: "सुझाव: utm_campaign जोड़ने से एक ही चैनल के अलग-अलग प्रमोशन आसानी से पहचाने जा सकते हैं।",
      diagSameSrcMed: "utm_source और utm_medium एक जैसे हैं। स्रोत में प्लेटफ़ॉर्म (instagram) और माध्यम में प्रकार (paid_social) लिखें।",
      diagUnassigned: "GA4 '{med}' माध्यम को Unassigned में डाल सकता है। cpc, paid_social, social, email, video या banner का उपयोग करें।",
      diagCaseSpace: "सुझाव: बड़े अक्षर या खाली स्पेस रिपोर्ट को बाँट सकते हैं। छोटे अक्षर और अंडरस्कोर विकल्प चालू रखें।",
      msgCopiedUrl: "अभियान URL क्लिपबोर्ड पर कॉपी हो गया!",
      msgAddedRow: "लिंक को अभियान तालिका में जोड़ा गया।",
      msgBuiltSet: "इस अभियान के लिए 5 मानक चैनल लिंक बनाए गए।",
      msgParsedOk: "पेस्ट किए गए लिंक से UTM पैरामीटर निकाल लिए गए।",
      msgParsedNoUtm: "URL लोड हो गया (इस लिंक में कोई UTM पैरामीटर नहीं था)।",
      msgParseInvalid: "कृपया पैरामीटर निकालने के लिए मान्य URL पेस्ट करें।",
      msgCopiedTable: "अभियान तालिका सादे टेक्स्ट में कॉपी हो गई!",
      msgDownloadedCsv: "अभियान लिंक फ़ाइल (.csv) डाउनलोड हो गई।",
      msgEmptyCopy: "कॉपी करने के लिए अभी कुछ नहीं है।",
      channels: {
        missing_required: "अधूरा",
        paid_search: "Paid Search",
        paid_social: "Paid Social",
        paid_video: "Paid Video",
        paid_shopping: "Paid Shopping",
        display: "Display",
        paid_other: "Paid Other",
        organic_social: "Organic Social",
        organic_video: "Organic Video",
        organic_search: "Organic Search",
        organic_shopping: "Organic Shopping",
        email: "Email",
        affiliates: "Affiliates",
        referral: "Referral",
        sms: "SMS / Message",
        audio: "Audio",
        mobile_push: "Mobile Push",
        cross_network: "Cross-network",
        unassigned: "Unassigned (माध्यम जांचें)"
      }
    },
    es: {
      lblSamples: "Ejemplos rápidos:",
      smpPaidSearch: "Anuncio de Búsqueda",
      smpSocialReels: "Instagram Reels",
      smpNewsletter: "Boletín por Correo",
      smpCreatorVideo: "Creador de YouTube",
      lblParseBox: "Analizar o editar un enlace UTM existente",
      phParseInput: "Pega cualquier URL con ?utm_source=... para extraer sus campos",
      btnParseUrl: "Extraer campos",
      lblChannels: "Canales rápidos:",
      chGoogleCpc: "Google Ads Búsqueda",
      chNaverCpc: "Naver Búsqueda",
      chIgPaid: "Instagram Pago",
      chIgOrganic: "Perfil / Social Orgánico",
      chEmail: "Boletín / Email",
      chYoutube: "Video de YouTube",
      chKakao: "Mensaje / SMS",
      chAffiliate: "Afiliados / Socios",
      lblBaseUrl: "URL de la página de destino",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "Conserva automáticamente parámetros existentes y anclas #sección.",
      lblSource: "Fuente de tráfico (utm_source)",
      phSource: "ej. google, instagram, newsletter",
      hintSource: "Plataforma, buscador o remitente de origen.",
      lblMedium: "Medio de marketing (utm_medium)",
      phMedium: "ej. cpc, paid_social, email, banner",
      hintMedium: "Tipo de canal usado por GA4 para agrupar el tráfico.",
      lblCampaign: "Nombre de campaña (utm_campaign)",
      phCampaign: "ej. winter_sale_2026, brand_launch",
      hintCampaign: "Promoción, lanzamiento o campaña estacional.",
      lblContent: "Contenido / Variante (utm_content)",
      phContent: "ej. video_hook_a, header_cta",
      hintContent: "Diferencia creatividades A/B, banners o botones.",
      lblTerm: "Palabra clave / Audiencia (utm_term)",
      phTerm: "ej. running_shoes, vip_members",
      hintTerm: "Palabra clave de búsqueda o segmento de audiencia.",
      lblId: "ID de campaña (utm_id)",
      phId: "ej. cmp_2026_12",
      hintId: "Código opcional de campaña para seguimiento de costos.",
      badgeRequired: "Obligatorio",
      badgeOptional: "Opcional",
      optLowercase: "Convertir valores a minúsculas",
      optStripIds: "Quitar IDs de clic externos (fbclid, gclid)",
      lblSpaceMode: "Espacios:",
      spaceUnderscore: "Reemplazar con _ (guion bajo)",
      spaceHyphen: "Reemplazar con - (guion)",
      spaceKeep: "Mantener espacios (%20)",
      lblFinalUrl: "URL de seguimiento UTM generada",
      phFinalUrl: "Introduce arriba una URL de destino y parámetros UTM.",
      statUtms: "{n} UTMs",
      statChars: "{n} caract.",
      ga4Prefix: "GA4: {ch}",
      btnCopyUrl: "Copiar URL de campaña",
      btnAddList: "+ Añadir a la lista",
      btnBuildSet: "Crear set de 5 canales",
      lblBatchTitle: "Tabla de enlaces de campaña guardados",
      optIncludeHeader: "Incluir fila de encabezado",
      btnCopyTable: "Copiar tabla (Texto)",
      btnDownloadCsv: "Descargar .csv",
      btnClearList: "Vaciar lista",
      colChannel: "Canal GA4",
      colSourceMed: "Fuente / Medio",
      colCampaign: "Campaña / Contenido",
      colUrl: "URL de seguimiento",
      colAction: "Acción",
      btnRowCopy: "Copiar",
      btnRowDel: "Borrar",
      emptyBatch: "Aún no hay enlaces guardados. Pulsa '+ Añadir a la lista' o 'Crear set de 5 canales' para armar tu hoja.",
      privacyNote: "🔒 Todos los enlaces y tablas se generan únicamente en tu navegador; ningún dato se envía al exterior.",
      diagEmptyUrl: "Introduce una URL de destino arriba para generar tu enlace.",
      diagInvalidUrl: "Introduce una dirección web válida (por ejemplo, https://example.com/promo).",
      diagGood: "¡Listo para usar! GA4 clasificará este enlace en '{ch}' con parámetros limpios.",
      diagMissingReq: "Completa utm_source y utm_medium para atribuir correctamente las visitas.",
      diagMissingCamp: "Consejo: Añade utm_campaign para distinguir esta promoción de otras campañas.",
      diagSameSrcMed: "utm_source y utm_medium son iguales. Usa la plataforma en fuente (instagram) y el formato en medio (paid_social).",
      diagUnassigned: "GA4 podría clasificar el medio '{med}' como Unassigned. Usa medios estándar como cpc, paid_social, social, email, video o banner.",
      diagCaseSpace: "Consejo: Mezclar mayúsculas o espacios puede dividir filas en tus informes. Activa minúsculas y guion bajo.",
      msgCopiedUrl: "¡URL de campaña copiada al portapapeles!",
      msgAddedRow: "Enlace añadido a la tabla de campañas.",
      msgBuiltSet: "Se generaron 5 enlaces de canales estándar para esta campaña.",
      msgParsedOk: "Parámetros UTM extraídos de la URL pegada.",
      msgParsedNoUtm: "URL cargada correctamente (no contenía parámetros UTM).",
      msgParseInvalid: "Pega una dirección web válida para extraer sus campos.",
      msgCopiedTable: "¡Tabla de campaña copiada en texto plano!",
      msgDownloadedCsv: "Archivo de enlaces (.csv) descargado.",
      msgEmptyCopy: "Aún no hay contenido para copiar.",
      channels: {
        missing_required: "Incompleto",
        paid_search: "Paid Search",
        paid_social: "Paid Social",
        paid_video: "Paid Video",
        paid_shopping: "Paid Shopping",
        display: "Display",
        paid_other: "Paid Other",
        organic_social: "Organic Social",
        organic_video: "Organic Video",
        organic_search: "Organic Search",
        organic_shopping: "Organic Shopping",
        email: "Email",
        affiliates: "Affiliates",
        referral: "Referral",
        sms: "SMS / Mensaje",
        audio: "Audio",
        mobile_push: "Mobile Push",
        cross_network: "Cross-network",
        unassigned: "Unassigned (Revisar medio)"
      }
    },
    fr: {
      lblSamples: "Exemples rapides :",
      smpPaidSearch: "Annonce Search",
      smpSocialReels: "Instagram Reels",
      smpNewsletter: "Newsletter E-mail",
      smpCreatorVideo: "Créateur YouTube",
      lblParseBox: "Analyser ou modifier un lien UTM existant",
      phParseInput: "Collez une URL contenant ?utm_source=... pour extraire les champs",
      btnParseUrl: "Extraire",
      lblChannels: "Préréglages canaux :",
      chGoogleCpc: "Google Ads Search",
      chNaverCpc: "Naver Search",
      chIgPaid: "Instagram Sponsorisé",
      chIgOrganic: "Profil / Social Organique",
      chEmail: "Newsletter / E-mail",
      chYoutube: "Vidéo YouTube",
      chKakao: "Message / SMS",
      chAffiliate: "Affiliation / Partenaire",
      lblBaseUrl: "URL de la page de destination",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "Les paramètres existants et les ancres #section sont conservés automatiquement.",
      lblSource: "Source du trafic (utm_source)",
      phSource: "ex. google, instagram, newsletter",
      hintSource: "Plateforme, moteur de recherche ou expéditeur d'origine.",
      lblMedium: "Support marketing (utm_medium)",
      phMedium: "ex. cpc, paid_social, email, banner",
      hintMedium: "Canal utilisé par GA4 pour classer le trafic (cpc, paid_social, email).",
      lblCampaign: "Nom de campagne (utm_campaign)",
      phCampaign: "ex. winter_sale_2026, brand_launch",
      hintCampaign: "Nom de l'offre, du lancement produit ou de l'événement.",
      lblContent: "Contenu / Variante (utm_content)",
      phContent: "ex. video_hook_a, header_cta",
      hintContent: "Distingue les visuels A/B, bannières ou emplacements de bouton.",
      lblTerm: "Mot-clé / Audience (utm_term)",
      phTerm: "ex. running_shoes, vip_members",
      hintTerm: "Mot-clé acheté ou segment d'audience ciblé.",
      lblId: "ID de campagne (utm_id)",
      phId: "ex. cmp_2026_12",
      hintId: "Code optionnel pour le suivi des coûts publicitaires.",
      badgeRequired: "Requis",
      badgeOptional: "Optionnel",
      optLowercase: "Forcer en minuscules",
      optStripIds: "Supprimer les IDs de clic externes (fbclid, gclid)",
      lblSpaceMode: "Espaces :",
      spaceUnderscore: "Remplacer par _ (tiret bas)",
      spaceHyphen: "Remplacer par - (tiret)",
      spaceKeep: "Garder les espaces (%20)",
      lblFinalUrl: "URL de suivi UTM générée",
      phFinalUrl: "Saisissez une URL de destination et vos paramètres UTM ci-dessus.",
      statUtms: "{n} UTMs",
      statChars: "{n} caract.",
      ga4Prefix: "GA4 : {ch}",
      btnCopyUrl: "Copier l'URL UTM",
      btnAddList: "+ Ajouter à la liste",
      btnBuildSet: "Générer 5 canaux types",
      lblBatchTitle: "Tableau des liens de campagne enregistrés",
      optIncludeHeader: "Inclure la ligne d'en-tête",
      btnCopyTable: "Copier le tableau (Texte)",
      btnDownloadCsv: "Télécharger .csv",
      btnClearList: "Vider la liste",
      colChannel: "Canal GA4",
      colSourceMed: "Source / Support",
      colCampaign: "Campagne / Contenu",
      colUrl: "URL de suivi",
      colAction: "Action",
      btnRowCopy: "Copier",
      btnRowDel: "Suppr.",
      emptyBatch: "Aucun lien enregistré. Cliquez sur « + Ajouter à la liste » ou « Générer 5 canaux types » pour créer votre tableau.",
      privacyNote: "🔒 Toutes les URL et feuilles de campagne sont créées directement dans votre navigateur, sans aucun envoi externe.",
      diagEmptyUrl: "Saisissez une URL de destination ci-dessus pour créer votre lien.",
      diagInvalidUrl: "Veuillez saisir une adresse web valide (ex. https://example.com/promo).",
      diagGood: "Prêt à partager ! GA4 classera ce lien dans « {ch} » avec des paramètres propres.",
      diagMissingReq: "Renseignez utm_source et utm_medium pour attribuer correctement vos visiteurs.",
      diagMissingCamp: "Astuce : Ajoutez utm_campaign pour isoler cette opération des autres campagnes.",
      diagSameSrcMed: "utm_source et utm_medium sont identiques. Indiquez la plateforme en source (instagram) et le levier en support (paid_social).",
      diagUnassigned: "GA4 risque de classer le support « {med} » dans Unassigned. Privilégiez cpc, paid_social, social, email, video ou banner.",
      diagCaseSpace: "Astuce : Les majuscules ou espaces bruts fragmentent vos rapports. Activez les minuscules et le tiret bas.",
      msgCopiedUrl: "URL de campagne copiée dans le presse-papiers !",
      msgAddedRow: "Lien ajouté au tableau de campagne.",
      msgBuiltSet: "5 liens multi-canaux générés pour cette campagne.",
      msgParsedOk: "Paramètres UTM extraits de l'URL collée.",
      msgParsedNoUtm: "URL chargée (aucun paramètre UTM détecté dans ce lien).",
      msgParseInvalid: "Veuillez coller une URL web valide.",
      msgCopiedTable: "Tableau copié en texte brut !",
      msgDownloadedCsv: "Fichier de liens (.csv) téléchargé.",
      msgEmptyCopy: "Rien à copier pour le moment.",
      channels: {
        missing_required: "Incomplet",
        paid_search: "Paid Search",
        paid_social: "Paid Social",
        paid_video: "Paid Video",
        paid_shopping: "Paid Shopping",
        display: "Display",
        paid_other: "Paid Other",
        organic_social: "Organic Social",
        organic_video: "Organic Video",
        organic_search: "Organic Search",
        organic_shopping: "Organic Shopping",
        email: "Email",
        affiliates: "Affiliates",
        referral: "Referral",
        sms: "SMS / Message",
        audio: "Audio",
        mobile_push: "Mobile Push",
        cross_network: "Cross-network",
        unassigned: "Unassigned (Vérifier support)"
      }
    },
    ko: {
      lblSamples: "빠른 샘플 체험:",
      smpPaidSearch: "검색광고 프로모션",
      smpSocialReels: "인스타그램·릴스 광고",
      smpNewsletter: "뉴스레터·이메일 발송",
      smpCreatorVideo: "유튜브·크리에이터 협업",
      lblParseBox: "기존 UTM 캠페인 링크 분석 · 불러오기",
      phParseInput: "?utm_source=... 가 포함된 기존 홍보 링크를 붙여넣으면 항목별로 자동 분리합니다",
      btnParseUrl: "항목 추출",
      lblChannels: "자주 쓰는 채널 프리셋:",
      chGoogleCpc: "구글 검색광고",
      chNaverCpc: "네이버 검색광고",
      chIgPaid: "인스타그램 유료광고",
      chIgOrganic: "프로필·자연 SNS 유입",
      chEmail: "뉴스레터·이메일",
      chYoutube: "유튜브 영상 설명란",
      chKakao: "카카오·문자 메시지",
      chAffiliate: "제휴·파트너스",
      lblBaseUrl: "도착 웹페이지 주소 (Landing URL)",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "원래 주소에 들어 있던 기존 파라미터(?ref=...)와 #위치 이동 앵커도 깨지지 않고 그대로 유지됩니다.",
      lblSource: "유입 출처 (utm_source)",
      phSource: "예: google, instagram, naver, newsletter",
      hintSource: "방문자가 클릭해 들어온 플랫폼, 포털, 발송 매체 이름입니다.",
      lblMedium: "마케팅 매체 방식 (utm_medium)",
      phMedium: "예: cpc, paid_social, email, banner",
      hintMedium: "GA4가 채널 그룹을 자동 분류할 때 기준으로 삼는 광고·유입 방식입니다.",
      lblCampaign: "캠페인 이름 (utm_campaign)",
      phCampaign: "예: winter_sale_2026, brand_launch",
      hintCampaign: "기획전, 신상품 출시, 시즌 할인 등 프로모션 구분 이름입니다.",
      lblContent: "광고 소재 · 위치 구분 (utm_content)",
      phContent: "예: video_hook_a, top_cta_button",
      hintContent: "A/B 테스트용 배너 시안, 영상 훅, 버튼 위치를 구분할 때 적습니다.",
      lblTerm: "검색 키워드 · 타깃 그룹 (utm_term)",
      phTerm: "예: running_shoes, vip_members",
      hintTerm: "유료 검색 키워드나 발송 대상 고객군 메모용으로 활용합니다.",
      lblId: "캠페인 식별 번호 (utm_id)",
      phId: "예: cmp_2026_12",
      hintId: "광고비 데이터 대조나 내부 캠페인 관리 코드가 필요할 때 입력합니다.",
      badgeRequired: "필수 권장",
      badgeOptional: "선택 입력",
      optLowercase: "영문 소문자로 자동 통일",
      optStripIds: "불필요한 외부 클릭 추적값 제거 (fbclid, gclid 등)",
      lblSpaceMode: "공백 처리:",
      spaceUnderscore: "밑줄(_)로 자동 변환",
      spaceHyphen: "하이픈(-)으로 자동 변환",
      spaceKeep: "공백 유지 (%20)",
      lblFinalUrl: "완성된 UTM 캠페인 추적 주소",
      phFinalUrl: "위쪽에 도착 웹페이지 주소와 UTM 항목을 입력하면 즉시 생성됩니다.",
      statUtms: "UTM {n}개",
      statChars: "{n}자",
      ga4Prefix: "예상 GA4 분류: {ch}",
      btnCopyUrl: "캠페인 주소 복사",
      btnAddList: "+ 목록에 담기",
      btnBuildSet: "5대 주요 채널 일괄 생성",
      lblBatchTitle: "채널별 캠페인 링크 관리표",
      optIncludeHeader: "제목 행 포함",
      btnCopyTable: "표 데이터 복사 (텍스트)",
      btnDownloadCsv: "CSV 파일 저장",
      btnClearList: "목록 비우기",
      colChannel: "GA4 채널 분류",
      colSourceMed: "출처 / 매체",
      colCampaign: "캠페인 / 소재",
      colUrl: "완성된 추적 주소",
      colAction: "관리",
      btnRowCopy: "복사",
      btnRowDel: "삭제",
      emptyBatch: "아직 담긴 링크가 없습니다. '+ 목록에 담기' 또는 '5대 주요 채널 일괄 생성'을 눌러 엑셀·시트용 캠페인 표를 만들어 보세요.",
      privacyNote: "🔒 입력한 모든 웹페이지 주소와 캠페인 기획명은 브라우저 안에서만 처리되며 외부로 전송되거나 저장되지 않습니다.",
      diagEmptyUrl: "위쪽에 도착 웹페이지 주소를 입력하면 UTM 추적 링크가 바로 생성됩니다.",
      diagInvalidUrl: "올바른 웹사이트 주소를 입력해 주세요 (예: https://example.com/promo).",
      diagGood: "바로 배포해도 좋습니다! GA4 보고서에서 '{ch}' 채널로 깔끔하게 집계됩니다.",
      diagMissingReq: "정확한 유입 경로 집계를 위해 출처(utm_source)와 매체 방식(utm_medium) 두 가지는 꼭 함께 입력해 주세요.",
      diagMissingCamp: "팁: 캠페인 이름(utm_campaign)까지 함께 적어 두면 같은 채널의 다른 홍보 건과 성과를 명확히 비교할 수 있습니다.",
      diagSameSrcMed: "출처와 매체 이름이 똑같습니다. 출처에는 플랫폼(instagram), 매체에는 집행 방식(paid_social 또는 social)으로 나누어 적는 것이 좋습니다.",
      diagUnassigned: "매체값 '{med}'은(는) GA4에서 '미할당(Unassigned)'으로 빠질 수 있습니다. cpc, paid_social, social, email, video, banner 같은 표준 매체명을 권장합니다.",
      diagCaseSpace: "팁: 대소문자가 섞이거나 띄어쓰기가 그대로 들어가면 통계 행이 쪼개질 수 있습니다. 소문자 통일과 밑줄(_) 변환 옵션을 켜 두세요.",
      msgCopiedUrl: "캠페인 추적 주소가 클립보드에 복사되었습니다!",
      msgAddedRow: "하단 캠페인 관리표에 링크를 담았습니다.",
      msgBuiltSet: "현재 캠페인 기준으로 5대 주요 채널 링크 세트를 한 번에 생성했습니다.",
      msgParsedOk: "붙여넣은 링크에서 기본 주소와 UTM 항목을 추출했습니다.",
      msgParsedNoUtm: "주소를 불러왔습니다 (해당 링크에는 기존 UTM 항목이 없습니다).",
      msgParseInvalid: "분석할 올바른 웹페이지 주소를 붙여넣어 주세요.",
      msgCopiedTable: "서식 없는 순수 텍스트로 캠페인 표 데이터를 복사했습니다!",
      msgDownloadedCsv: "캠페인 링크 목록(.csv) 파일을 저장했습니다.",
      msgEmptyCopy: "복사할 내용이 아직 없습니다.",
      channels: {
        missing_required: "필수 항목 입력 전",
        paid_search: "유료 검색 (Paid Search)",
        paid_social: "유료 소셜 (Paid Social)",
        paid_video: "유료 동영상 (Paid Video)",
        paid_shopping: "유료 쇼핑 (Paid Shopping)",
        display: "디스플레이 배너 (Display)",
        paid_other: "기타 유료광고 (Paid Other)",
        organic_social: "자연 소셜 (Organic Social)",
        organic_video: "자연 동영상 (Organic Video)",
        organic_search: "자연 검색 (Organic Search)",
        organic_shopping: "자연 쇼핑 (Organic Shopping)",
        email: "이메일 (Email)",
        affiliates: "제휴 마케팅 (Affiliates)",
        referral: "추천 유입 (Referral)",
        sms: "문자 · 메시지 (SMS)",
        audio: "오디오 광고 (Audio)",
        mobile_push: "모바일 푸시 (Mobile Push)",
        cross_network: "크로스 네트워크 (Cross-network)",
        unassigned: "미할당 주의 (매체명 확인)"
      }
    },
    ja: {
      lblSamples: "サンプル体験：",
      smpPaidSearch: "検索連動型広告",
      smpSocialReels: "Instagram リール広告",
      smpNewsletter: "メルマガ配信",
      smpCreatorVideo: "YouTube 概要欄",
      lblParseBox: "既存の UTM リンクを解析・編集する",
      phParseInput: "?utm_source=... を含む既存のキャンペーンURLを貼り付けて各項目を抽出",
      btnParseUrl: "項目を抽出",
      lblChannels: "定番チャネルプリセット：",
      chGoogleCpc: "Google 検索広告",
      chNaverCpc: "Naver 検索広告",
      chIgPaid: "Instagram 有料広告",
      chIgOrganic: "プロフィール / 自然SNS",
      chEmail: "メルマガ / メール",
      chYoutube: "YouTube 動画",
      chKakao: "メッセージ / SMS",
      chAffiliate: "アフィリエイト",
      lblBaseUrl: "リンク先 Webページ URL",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "元のURLに含まれる既存パラメータや #アンカー位置も自動で保持されます。",
      lblSource: "参照元 (utm_source)",
      phSource: "例: google, instagram, newsletter",
      hintSource: "訪問者が流入した媒体・検索エンジン・配信元の名前。",
      lblMedium: "メディア (utm_medium)",
      phMedium: "例: cpc, paid_social, email, banner",
      hintMedium: "GA4がチャネルグループを自動判定する配信手法（cpc, paid_social, email等）。",
      lblCampaign: "キャンペーン名 (utm_campaign)",
      phCampaign: "例: winter_sale_2026, brand_launch",
      hintCampaign: "セール、新商品発売、季節特集などの施策名。",
      lblContent: "広告コンテンツ / 訴求軸 (utm_content)",
      phContent: "例: video_hook_a, header_cta",
      hintContent: "A/Bテスト用のバナー案、動画パターン、ボタン位置の区別に使用。",
      lblTerm: "検索キーワード / ターゲット (utm_term)",
      phTerm: "例: running_shoes, vip_members",
      hintTerm: "有料検索キーワードや配信セグメントの記録用。",
      lblId: "キャンペーンID (utm_id)",
      phId: "例: cmp_2026_12",
      hintId: "広告費用データの紐付けや社内管理コード（任意）。",
      badgeRequired: "必須推奨",
      badgeOptional: "任意",
      optLowercase: "英字を自動で小文字に統一",
      optStripIds: "外部クリック識別子を除去 (fbclid, gclid)",
      lblSpaceMode: "空白の処理：",
      spaceUnderscore: "アンダースコア (_) に置換",
      spaceHyphen: "ハイフン (-) に置換",
      spaceKeep: "空白を維持 (%20)",
      lblFinalUrl: "生成された UTM 計測用URL",
      phFinalUrl: "上にリンク先URLとUTM項目を入力すると自動生成されます。",
      statUtms: "UTM {n}項目",
      statChars: "{n}文字",
      ga4Prefix: "GA4分類: {ch}",
      btnCopyUrl: "計測URLをコピー",
      btnAddList: "+ 一覧に追加",
      btnBuildSet: "主要5チャネル一括生成",
      lblBatchTitle: "キャンペーンリンク管理シート",
      optIncludeHeader: "見出し行を含める",
      btnCopyTable: "表をコピー (テキスト)",
      btnDownloadCsv: ".csv ダウンロード",
      btnClearList: "一覧をクリア",
      colChannel: "GA4 チャネル",
      colSourceMed: "参照元 / メディア",
      colCampaign: "キャンペーン / 素材",
      colUrl: "計測用URL",
      colAction: "操作",
      btnRowCopy: "コピー",
      btnRowDel: "削除",
      emptyBatch: "まだリンクが保存されていません。「+ 一覧に追加」または「主要5チャネル一括生成」で管理表を作成できます。",
      privacyNote: "🔒 すべてのURL生成・一覧作成はお使いのブラウザ内でのみ処理され、外部へ送信されることはありません。",
      diagEmptyUrl: "リンク先WebページのURLを入力すると、計測用リンクが生成されます。",
      diagInvalidUrl: "有効なWebアドレスを入力してください（例: https://example.com/promo）。",
      diagGood: "配信準備OK！GA4レポートでは「{ch}」に正しく分類されます。",
      diagMissingReq: "正確な流入計測のため、utm_source と utm_medium の両方を入力してください。",
      diagMissingCamp: "ヒント：utm_campaign も入力すると、同一媒体内の別施策と成果を比較しやすくなります。",
      diagSameSrcMed: "参照元とメディアが同じ値です。参照元には媒体名（instagram）、メディアには手法（paid_social）を設定してください。",
      diagUnassigned: "メディア「{med}」はGA4で Unassigned（未割り当て）になる可能性があります。cpc, paid_social, social, email, video, banner 等を推奨します。",
      diagCaseSpace: "ヒント：大文字混在や空白はレポート行が分裂する原因になります。小文字統一とアンダースコア置換の有効化を推奨します。",
      msgCopiedUrl: "計測用URLをクリップボードにコピーしました！",
      msgAddedRow: "キャンペーン管理シートにリンクを追加しました。",
      msgBuiltSet: "現在のキャンペーン名で主要5チャネル分のリンクを一括生成しました。",
      msgParsedOk: "貼り付けたURLからUTM項目を抽出しました。",
      msgParsedNoUtm: "URLを読み込みました（UTMパラメータは含まれていませんでした）。",
      msgParseInvalid: "有効なWebページのURLを貼り付けてください。",
      msgCopiedTable: "書式なしのプレーンテキストで表をコピーしました！",
      msgDownloadedCsv: "キャンペーンリンク一覧 (.csv) を保存しました。",
      msgEmptyCopy: "コピーできる内容がありません。",
      channels: {
        missing_required: "未完了",
        paid_search: "有料検索 (Paid Search)",
        paid_social: "有料ソーシャル (Paid Social)",
        paid_video: "有料動画 (Paid Video)",
        paid_shopping: "有料ショッピング (Paid Shopping)",
        display: "ディスプレイ (Display)",
        paid_other: "その他有料広告 (Paid Other)",
        organic_social: "自然ソーシャル (Organic Social)",
        organic_video: "自然動画 (Organic Video)",
        organic_search: "自然検索 (Organic Search)",
        organic_shopping: "自然ショッピング (Organic Shopping)",
        email: "メール (Email)",
        affiliates: "アフィリエイト (Affiliates)",
        referral: "参照元サイト (Referral)",
        sms: "SMS・メッセージ",
        audio: "音声広告 (Audio)",
        mobile_push: "モバイルプッシュ",
        cross_network: "クロスネットワーク",
        unassigned: "未割り当て注意 (メディア確認)"
      }
    },
    pt: {
      lblSamples: "Exemplos rápidos:",
      smpPaidSearch: "Anúncio de Pesquisa",
      smpSocialReels: "Instagram Reels",
      smpNewsletter: "Newsletter por E-mail",
      smpCreatorVideo: "Criador no YouTube",
      lblParseBox: "Analisar ou editar um link UTM existente",
      phParseInput: "Cole qualquer URL com ?utm_source=... para extrair os campos",
      btnParseUrl: "Extrair campos",
      lblChannels: "Predefinições de canal:",
      chGoogleCpc: "Google Ads Pesquisa",
      chNaverCpc: "Naver Pesquisa",
      chIgPaid: "Instagram Pago",
      chIgOrganic: "Perfil / Social Orgânico",
      chEmail: "Newsletter / E-mail",
      chYoutube: "Vídeo do YouTube",
      chKakao: "Mensagem / SMS",
      chAffiliate: "Afiliados / Parceiro",
      lblBaseUrl: "URL da página de destino",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "Parâmetros existentes e âncoras #seção são preservados automaticamente.",
      lblSource: "Origem do tráfego (utm_source)",
      phSource: "ex.: google, instagram, newsletter",
      hintSource: "Plataforma, buscador ou remetente de origem dos visitantes.",
      lblMedium: "Mídia de marketing (utm_medium)",
      phMedium: "ex.: cpc, paid_social, email, banner",
      hintMedium: "Formato usado pelo GA4 para agrupar canais (cpc, paid_social, email).",
      lblCampaign: "Nome da campanha (utm_campaign)",
      phCampaign: "ex.: winter_sale_2026, brand_launch",
      hintCampaign: "Promoção, lançamento de produto ou campanha sazonal.",
      lblContent: "Conteúdo / Variante (utm_content)",
      phContent: "ex.: video_hook_a, header_cta",
      hintContent: "Diferencia criativos A/B, banners ou posições de botão.",
      lblTerm: "Palavra-chave / Público (utm_term)",
      phTerm: "ex.: running_shoes, vip_members",
      hintTerm: "Palavra-chave patrocinada ou segmento de público.",
      lblId: "ID da campanha (utm_id)",
      phId: "ex.: cmp_2026_12",
      hintId: "Código opcional para conciliação de custos de anúncios.",
      badgeRequired: "Obrigatório",
      badgeOptional: "Opcional",
      optLowercase: "Converter valores para minúsculas",
      optStripIds: "Remover IDs de clique externos (fbclid, gclid)",
      lblSpaceMode: "Espaços:",
      spaceUnderscore: "Substituir por _ (sublinhado)",
      spaceHyphen: "Substituir por - (hífen)",
      spaceKeep: "Manter espaços (%20)",
      lblFinalUrl: "URL de rastreamento UTM gerada",
      phFinalUrl: "Digite acima a URL de destino e os parâmetros UTM.",
      statUtms: "{n} UTMs",
      statChars: "{n} caract.",
      ga4Prefix: "GA4: {ch}",
      btnCopyUrl: "Copiar URL da campanha",
      btnAddList: "+ Adicionar à lista",
      btnBuildSet: "Gerar pacote de 5 canais",
      lblBatchTitle: "Planilha de links da campanha",
      optIncludeHeader: "Incluir linha de cabeçalho",
      btnCopyTable: "Copiar tabela (Texto)",
      btnDownloadCsv: "Baixar .csv",
      btnClearList: "Limpar lista",
      colChannel: "Canal GA4",
      colSourceMed: "Origem / Mídia",
      colCampaign: "Campanha / Conteúdo",
      colUrl: "URL rastreada",
      colAction: "Ação",
      btnRowCopy: "Copiar",
      btnRowDel: "Excluir",
      emptyBatch: "Nenhum link salvo ainda. Clique em '+ Adicionar à lista' ou 'Gerar pacote de 5 canais' para montar sua tabela.",
      privacyNote: "🔒 Todos os links e tabelas são gerados exclusivamente no seu navegador, sem envio externo.",
      diagEmptyUrl: "Informe uma URL de destino acima para criar seu link rastreável.",
      diagInvalidUrl: "Digite um endereço web válido (por exemplo, https://example.com/promo).",
      diagGood: "Pronto para divulgar! O GA4 classificará este link em '{ch}' com parâmetros padronizados.",
      diagMissingReq: "Preencha utm_source e utm_medium para atribuir corretamente os acessos.",
      diagMissingCamp: "Dica: Informe utm_campaign para separar esta ação de outras campanhas no mesmo canal.",
      diagSameSrcMed: "utm_source e utm_medium são iguais. Use a plataforma na origem (instagram) e o formato na mídia (paid_social).",
      diagUnassigned: "O GA4 pode classificar a mídia '{med}' como Unassigned. Prefira cpc, paid_social, social, email, video ou banner.",
      diagCaseSpace: "Dica: Letras maiúsculas ou espaços podem dividir linhas nos relatórios. Mantenha minúsculas e sublinhado ativados.",
      msgCopiedUrl: "URL da campanha copiada!",
      msgAddedRow: "Link adicionado à planilha da campanha.",
      msgBuiltSet: "5 links de canais padrão gerados para esta campanha.",
      msgParsedOk: "Parâmetros UTM extraídos da URL colada.",
      msgParsedNoUtm: "URL carregada (nenhum parâmetro UTM encontrado nesse link).",
      msgParseInvalid: "Cole uma URL válida para extrair os campos.",
      msgCopiedTable: "Tabela copiada como texto simples!",
      msgDownloadedCsv: "Planilha de links (.csv) baixada.",
      msgEmptyCopy: "Nada para copiar ainda.",
      channels: {
        missing_required: "Incompleto",
        paid_search: "Paid Search",
        paid_social: "Paid Social",
        paid_video: "Paid Video",
        paid_shopping: "Paid Shopping",
        display: "Display",
        paid_other: "Paid Other",
        organic_social: "Organic Social",
        organic_video: "Organic Video",
        organic_search: "Organic Search",
        organic_shopping: "Organic Shopping",
        email: "Email",
        affiliates: "Affiliates",
        referral: "Referral",
        sms: "SMS / Mensagem",
        audio: "Audio",
        mobile_push: "Mobile Push",
        cross_network: "Cross-network",
        unassigned: "Unassigned (Verifique mídia)"
      }
    },
    de: {
      lblSamples: "Schnellbeispiele:",
      smpPaidSearch: "Suchanzeigen-Aktion",
      smpSocialReels: "Instagram Reels",
      smpNewsletter: "E-Mail-Newsletter",
      smpCreatorVideo: "YouTube-Creator",
      lblParseBox: "Bestehenden UTM-Link auslesen oder bearbeiten",
      phParseInput: "Kampagnen-URL mit ?utm_source=... einfügen, um Felder zu extrahieren",
      btnParseUrl: "Felder auslesen",
      lblChannels: "Kanal-Vorlagen:",
      chGoogleCpc: "Google Suchanzeige",
      chNaverCpc: "Naver Suchanzeige",
      chIgPaid: "Instagram Paid Social",
      chIgOrganic: "Profil / Organic Social",
      chEmail: "Newsletter / E-Mail",
      chYoutube: "YouTube-Video",
      chKakao: "Nachricht / SMS",
      chAffiliate: "Affiliate / Partner",
      lblBaseUrl: "Ziel-Webseiten-URL",
      phBaseUrl: "https://example.com/landing-page",
      hintBaseUrl: "Vorhandene Parameter und #Abschnitts-Anker bleiben automatisch erhalten.",
      lblSource: "Traffic-Quelle (utm_source)",
      phSource: "z. B. google, instagram, newsletter",
      hintSource: "Plattform, Suchmaschine oder Versender der Besucher.",
      lblMedium: "Marketing-Medium (utm_medium)",
      phMedium: "z. B. cpc, paid_social, email, banner",
      hintMedium: "Kanalart für die automatische GA4-Gruppierung (cpc, paid_social, email).",
      lblCampaign: "Kampagnenname (utm_campaign)",
      phCampaign: "z. B. winter_sale_2026, brand_launch",
      hintCampaign: "Name der Rabattaktion, Produkteinführung oder Kampagne.",
      lblContent: "Anzeigeninhalt / Variante (utm_content)",
      phContent: "z. B. video_hook_a, header_cta",
      hintContent: "Unterscheidet A/B-Motive, Bannergrößen oder Button-Plätze.",
      lblTerm: "Keyword / Zielgruppe (utm_term)",
      phTerm: "z. B. running_shoes, vip_members",
      hintTerm: "Gebuchtes Suchbegriff-Keyword oder Zielgruppensegment.",
      lblId: "Kampagnen-ID (utm_id)",
      phId: "z. B. cmp_2026_12",
      hintId: "Optionale Kennung für den Werbekosten-Abgleich.",
      badgeRequired: "Erforderlich",
      badgeOptional: "Optional",
      optLowercase: "Werte automatisch kleinschreiben",
      optStripIds: "Externe Klick-IDs entfernen (fbclid, gclid)",
      lblSpaceMode: "Leerzeichen:",
      spaceUnderscore: "Durch _ (Unterstrich) ersetzen",
      spaceHyphen: "Durch - (Bindestrich) ersetzen",
      spaceKeep: "Leerzeichen behalten (%20)",
      lblFinalUrl: "Generierte UTM-Tracking-URL",
      phFinalUrl: "Geben Sie oben eine Ziel-URL und UTM-Parameter ein.",
      statUtms: "{n} UTMs",
      statChars: "{n} Zeichen",
      ga4Prefix: "GA4: {ch}",
      btnCopyUrl: "Kampagnen-URL kopieren",
      btnAddList: "+ Zur Liste hinzufügen",
      btnBuildSet: "5-Kanal-Set erzeugen",
      lblBatchTitle: "Gespeicherte Kampagnen-Linkliste",
      optIncludeHeader: "Kopfzeile einschließen",
      btnCopyTable: "Tabelle kopieren (Text)",
      btnDownloadCsv: ".csv herunterladen",
      btnClearList: "Liste leeren",
      colChannel: "GA4-Kanal",
      colSourceMed: "Quelle / Medium",
      colCampaign: "Kampagne / Inhalt",
      colUrl: "Tracking-URL",
      colAction: "Aktion",
      btnRowCopy: "Kopieren",
      btnRowDel: "Löschen",
      emptyBatch: "Noch keine Links gespeichert. Klicken Sie auf „+ Zur Liste hinzufügen“ oder „5-Kanal-Set erzeugen“.",
      privacyNote: "🔒 Alle Kampagnen-Links und Tabellen werden ausschließlich in Ihrem Browser erstellt und niemals übertragen.",
      diagEmptyUrl: "Geben Sie oben eine Ziel-URL ein, um Ihren Tracking-Link zu erstellen.",
      diagInvalidUrl: "Bitte geben Sie eine gültige Webadresse ein (z. B. https://example.com/promo).",
      diagGood: "Einsatzbereit! GA4 ordnet diesen Link sauber der Gruppe „{ch}“ zu.",
      diagMissingReq: "Bitte utm_source und utm_medium ausfüllen, damit Berichte Besucher korrekt zuordnen.",
      diagMissingCamp: "Tipp: Ergänzen Sie utm_campaign, um diese Aktion von anderen Kampagnen zu trennen.",
      diagSameSrcMed: "utm_source und utm_medium sind identisch. Nutzen Sie Plattform als Quelle (instagram) und Kanalart als Medium (paid_social).",
      diagUnassigned: "GA4 könnte das Medium „{med}“ als Unassigned einstufen. Empfohlen: cpc, paid_social, social, email, video oder banner.",
      diagCaseSpace: "Tipp: Großbuchstaben oder Leerzeichen können Berichtszeilen aufspalten. Aktivieren Sie Kleinschreibung und Unterstriche.",
      msgCopiedUrl: "Kampagnen-URL in die Zwischenablage kopiert!",
      msgAddedRow: "Link zur Kampagnenliste hinzugefügt.",
      msgBuiltSet: "5 Standard-Kanallinks für diese Kampagne erzeugt.",
      msgParsedOk: "UTM-Parameter aus der eingefügten URL ausgelesen.",
      msgParsedNoUtm: "URL geladen (keine UTM-Parameter im Link enthalten).",
      msgParseInvalid: "Bitte eine gültige Web-URL zum Auslesen einfügen.",
      msgCopiedTable: "Kampagnentabelle als reiner Text kopiert!",
      msgDownloadedCsv: "Kampagnenliste (.csv) heruntergeladen.",
      msgEmptyCopy: "Noch kein Inhalt zum Kopieren vorhanden.",
      channels: {
        missing_required: "Unvollständig",
        paid_search: "Paid Search",
        paid_social: "Paid Social",
        paid_video: "Paid Video",
        paid_shopping: "Paid Shopping",
        display: "Display",
        paid_other: "Paid Other",
        organic_social: "Organic Social",
        organic_video: "Organic Video",
        organic_search: "Organic Search",
        organic_shopping: "Organic Shopping",
        email: "Email",
        affiliates: "Affiliates",
        referral: "Referral",
        sms: "SMS / Nachricht",
        audio: "Audio",
        mobile_push: "Mobile Push",
        cross_network: "Cross-network",
        unassigned: "Unassigned (Medium prüfen)"
      }
    }
  };

  /* =========================================
   * 3. Browser UI Wiring & Interactive State
   * ========================================= */

  const i18n = window.MiniToolkitI18n;
  const elBaseUrl = document.getElementById("utm-base-url");
  const elSource = document.getElementById("utm-source");
  const elMedium = document.getElementById("utm-medium");
  const elCampaign = document.getElementById("utm-campaign");
  const elContent = document.getElementById("utm-content");
  const elTerm = document.getElementById("utm-term");
  const elId = document.getElementById("utm-id");
  const elParseInput = document.getElementById("utm-parse-input");

  const elOptLower = document.getElementById("utm-opt-lowercase");
  const elOptStrip = document.getElementById("utm-opt-strip");
  const elOptSpace = document.getElementById("utm-opt-space");

  const elFinalUrl = document.getElementById("utm-final-url");
  const elGa4Badge = document.getElementById("utm-ga4-badge");
  const elStatCount = document.getElementById("utm-stat-count");
  const elStatLen = document.getElementById("utm-stat-len");
  const elDiagnosis = document.getElementById("utm-diagnosis");
  const elStatus = document.getElementById("utm-status");

  const elIncludeHeader = document.getElementById("utm-include-header");
  const elBatchBody = document.getElementById("utm-batch-body");

  let savedRows = [];
  let lastBuild = null;
  let statusTimer = null;

  function getLang() {
    return (i18n && i18n.getLang && i18n.getLang()) || "en";
  }

  function dict() {
    const lang = getLang();
    return I18N[lang] || I18N.en;
  }

  function showStatus(msg, isError) {
    if (!elStatus) return;
    elStatus.textContent = msg || "";
    elStatus.className = "status-bar " + (isError ? "status-err" : "status-ok");
    if (statusTimer) clearTimeout(statusTimer);
    if (msg) {
      statusTimer = setTimeout(() => {
        elStatus.textContent = "";
        elStatus.className = "status-bar";
      }, 3200);
    }
  }

  function copyPlainText(text, successMessage) {
    const t = dict();
    if (!text) {
      showStatus(t.msgEmptyCopy, true);
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showStatus(successMessage, false),
        () => fallbackCopy(text, successMessage)
      );
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function fallbackCopy(text, successMessage) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showStatus(successMessage, false);
    } catch {
      showStatus("Copy failed", true);
    }
    document.body.removeChild(ta);
  }

  function getCurrentOptions() {
    return {
      lowercase: elOptLower.checked,
      stripClickIds: elOptStrip.checked,
      spaceMode: elOptSpace.value || "underscore"
    };
  }

  function getCurrentInput() {
    return {
      baseUrl: elBaseUrl.value,
      utm_source: elSource.value,
      utm_medium: elMedium.value,
      utm_campaign: elCampaign.value,
      utm_content: elContent.value,
      utm_term: elTerm.value,
      utm_id: elId.value
    };
  }

  function syncActiveChannelPill() {
    const src = elSource.value.trim().toLowerCase();
    const med = elMedium.value.trim().toLowerCase();
    document.querySelectorAll("#utm-channels .cat-pill").forEach((btn) => {
      const key = btn.getAttribute("data-channel");
      const preset = CHANNEL_PRESETS[key];
      const match =
        preset && preset.utm_source === src && preset.utm_medium === med;
      btn.classList.toggle("active", Boolean(match));
    });
  }

  function updateBuilderOutput() {
    const t = dict();
    const input = getCurrentInput();
    const opts = getCurrentOptions();
    const res = buildUtmUrl(input, opts);
    lastBuild = res;

    syncActiveChannelPill();

    if (!res.ok) {
      elFinalUrl.value = "";
      const chName = t.channels.missing_required;
      elGa4Badge.textContent = t.ga4Prefix.replace("{ch}", chName);
      elGa4Badge.className = "utm-meta-pill is-warn";
      elStatCount.textContent = t.statUtms.replace("{n}", "0");
      elStatLen.textContent = t.statChars.replace("{n}", "0");

      if (res.error === "empty") {
        elDiagnosis.textContent = t.diagEmptyUrl;
        elDiagnosis.className = "utm-diagnosis";
      } else {
        elDiagnosis.textContent = t.diagInvalidUrl;
        elDiagnosis.className = "utm-diagnosis is-error";
      }
      return;
    }

    elFinalUrl.value = res.finalUrl;
    const chLabel = t.channels[res.channel] || res.channel;
    elGa4Badge.textContent = t.ga4Prefix.replace("{ch}", chLabel);
    const isWarnChannel =
      res.channel === "missing_required" || res.channel === "unassigned";
    elGa4Badge.className =
      "utm-meta-pill " + (isWarnChannel ? "is-warn" : "is-good");

    elStatCount.textContent = t.statUtms.replace(
      "{n}",
      String(res.activeCount)
    );
    elStatLen.textContent = t.statChars.replace("{n}", String(res.length));

    if (res.warnings.includes("missing_source_medium")) {
      elDiagnosis.textContent = t.diagMissingReq;
      elDiagnosis.className = "utm-diagnosis is-warn";
    } else if (res.warnings.includes("same_source_medium")) {
      elDiagnosis.textContent = t.diagSameSrcMed;
      elDiagnosis.className = "utm-diagnosis is-warn";
    } else if (res.warnings.includes("unassigned_channel")) {
      elDiagnosis.textContent = t.diagUnassigned.replace(
        "{med}",
        res.params.utm_medium
      );
      elDiagnosis.className = "utm-diagnosis is-warn";
    } else if (res.warnings.includes("missing_campaign")) {
      elDiagnosis.textContent = t.diagMissingCamp;
      elDiagnosis.className = "utm-diagnosis";
    } else if (
      res.warnings.includes("uppercase_detected") ||
      res.warnings.includes("spaces_detected")
    ) {
      elDiagnosis.textContent = t.diagCaseSpace;
      elDiagnosis.className = "utm-diagnosis is-warn";
    } else {
      elDiagnosis.textContent = t.diagGood.replace("{ch}", chLabel);
      elDiagnosis.className = "utm-diagnosis";
    }
  }

  function renderBatchTable() {
    const t = dict();
    elBatchBody.innerHTML = "";

    if (savedRows.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 6;
      td.className = "utm-empty-row";
      td.textContent = t.emptyBatch;
      tr.appendChild(td);
      elBatchBody.appendChild(tr);
      return;
    }

    savedRows.forEach((row, idx) => {
      const tr = document.createElement("tr");

      const tdIdx = document.createElement("td");
      tdIdx.textContent = String(idx + 1);

      const tdCh = document.createElement("td");
      tdCh.textContent = t.channels[row.channel] || row.channel;

      const tdSrcMed = document.createElement("td");
      tdSrcMed.textContent =
        (row.utm_source || "-") + " / " + (row.utm_medium || "-");

      const tdCamp = document.createElement("td");
      tdCamp.textContent = row.utm_content
        ? (row.utm_campaign || "-") + " · " + row.utm_content
        : row.utm_campaign || "-";

      const tdUrl = document.createElement("td");
      tdUrl.className = "utm-cell-url";
      tdUrl.textContent = row.finalUrl;

      const tdAct = document.createElement("td");
      tdAct.className = "utm-cell-actions";

      const btnCopy = document.createElement("button");
      btnCopy.type = "button";
      btnCopy.className = "utm-mini-btn";
      btnCopy.textContent = t.btnRowCopy;
      btnCopy.addEventListener("click", () => {
        copyPlainText(row.finalUrl, t.msgCopiedUrl);
      });

      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "utm-mini-btn is-del";
      btnDel.textContent = t.btnRowDel;
      btnDel.addEventListener("click", () => {
        savedRows.splice(idx, 1);
        renderBatchTable();
      });

      tdAct.appendChild(btnCopy);
      tdAct.appendChild(btnDel);

      tr.appendChild(tdIdx);
      tr.appendChild(tdCh);
      tr.appendChild(tdSrcMed);
      tr.appendChild(tdCamp);
      tr.appendChild(tdUrl);
      tr.appendChild(tdAct);
      elBatchBody.appendChild(tr);
    });
  }

  function loadSample(sampleKey) {
    const smp = SAMPLE_DATA[sampleKey];
    if (!smp) return;
    elBaseUrl.value = smp.baseUrl;
    elSource.value = smp.utm_source;
    elMedium.value = smp.utm_medium;
    elCampaign.value = smp.utm_campaign;
    elContent.value = smp.utm_content;
    elTerm.value = smp.utm_term;
    elId.value = smp.utm_id;

    document.querySelectorAll("#utm-samples .cat-pill").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-sample") === sampleKey
      );
    });

    updateBuilderOutput();
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) {
        el.textContent = t[key];
      }
    });

    elParseInput.placeholder = t.phParseInput;
    elBaseUrl.placeholder = t.phBaseUrl;
    elSource.placeholder = t.phSource;
    elMedium.placeholder = t.phMedium;
    elCampaign.placeholder = t.phCampaign;
    elContent.placeholder = t.phContent;
    elTerm.placeholder = t.phTerm;
    elId.placeholder = t.phId;
    elFinalUrl.placeholder = t.phFinalUrl;

    updateBuilderOutput();
    renderBatchTable();
  }

  // Event bindings
  document.querySelectorAll("#utm-samples .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      loadSample(btn.getAttribute("data-sample"));
    });
  });

  document.querySelectorAll("#utm-channels .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = CHANNEL_PRESETS[btn.getAttribute("data-channel")];
      if (!preset) return;
      elSource.value = preset.utm_source;
      elMedium.value = preset.utm_medium;
      document
        .querySelectorAll("#utm-samples .cat-pill")
        .forEach((p) => p.classList.remove("active"));
      updateBuilderOutput();
    });
  });

  [
    elBaseUrl,
    elSource,
    elMedium,
    elCampaign,
    elContent,
    elTerm,
    elId
  ].forEach((inputEl) => {
    inputEl.addEventListener("input", () => {
      document
        .querySelectorAll("#utm-samples .cat-pill")
        .forEach((p) => p.classList.remove("active"));
      updateBuilderOutput();
    });
  });

  [elOptLower, elOptStrip, elOptSpace].forEach((ctrl) => {
    ctrl.addEventListener("change", updateBuilderOutput);
  });

  document.getElementById("utm-parse-btn").addEventListener("click", () => {
    const t = dict();
    const raw = elParseInput.value.trim();
    const parsed = parseUtmUrl(raw, { stripClickIds: elOptStrip.checked });
    if (!parsed.ok) {
      showStatus(t.msgParseInvalid, true);
      return;
    }
    elBaseUrl.value = parsed.cleanBaseUrl;
    elSource.value = parsed.params.utm_source;
    elMedium.value = parsed.params.utm_medium;
    elCampaign.value = parsed.params.utm_campaign;
    elContent.value = parsed.params.utm_content;
    elTerm.value = parsed.params.utm_term;
    elId.value = parsed.params.utm_id;
    document
      .querySelectorAll("#utm-samples .cat-pill")
      .forEach((p) => p.classList.remove("active"));
    updateBuilderOutput();
    showStatus(
      parsed.foundUtmCount > 0 ? t.msgParsedOk : t.msgParsedNoUtm,
      false
    );
  });

  elParseInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById("utm-parse-btn").click();
    }
  });

  document.getElementById("utm-copy-btn").addEventListener("click", () => {
    const t = dict();
    if (!lastBuild || !lastBuild.ok) {
      showStatus(t.diagInvalidUrl, true);
      return;
    }
    copyPlainText(lastBuild.finalUrl, t.msgCopiedUrl);
  });

  document.getElementById("utm-add-list-btn").addEventListener("click", () => {
    const t = dict();
    if (!lastBuild || !lastBuild.ok) {
      showStatus(t.diagInvalidUrl, true);
      return;
    }
    savedRows.push({
      channel: lastBuild.channel,
      utm_source: lastBuild.params.utm_source,
      utm_medium: lastBuild.params.utm_medium,
      utm_campaign: lastBuild.params.utm_campaign,
      utm_content: lastBuild.params.utm_content,
      utm_term: lastBuild.params.utm_term,
      utm_id: lastBuild.params.utm_id,
      finalUrl: lastBuild.finalUrl
    });
    renderBatchTable();
    showStatus(t.msgAddedRow, false);
  });

  document.getElementById("utm-multi-btn").addEventListener("click", () => {
    const t = dict();
    const setRes = generateMultiChannelSet(
      getCurrentInput(),
      getCurrentOptions()
    );
    if (!setRes.ok) {
      showStatus(t.diagInvalidUrl, true);
      return;
    }
    savedRows = savedRows.concat(setRes.rows);
    renderBatchTable();
    showStatus(t.msgBuiltSet, false);
  });

  document.getElementById("utm-clear-btn").addEventListener("click", () => {
    elBaseUrl.value = "";
    elSource.value = "";
    elMedium.value = "";
    elCampaign.value = "";
    elContent.value = "";
    elTerm.value = "";
    elId.value = "";
    elParseInput.value = "";
    document
      .querySelectorAll("#utm-samples .cat-pill")
      .forEach((p) => p.classList.remove("active"));
    updateBuilderOutput();
    elBaseUrl.focus();
  });

  document.getElementById("utm-reset-btn").addEventListener("click", () => {
    elOptLower.checked = true;
    elOptStrip.checked = true;
    elOptSpace.value = "underscore";
    elParseInput.value = "";
    elIncludeHeader.checked = false;
    loadSample("paidSearch");
  });

  document
    .getElementById("utm-copy-table-btn")
    .addEventListener("click", () => {
      const t = dict();
      if (savedRows.length === 0) {
        showStatus(t.msgEmptyCopy, true);
        return;
      }
      const text = formatBatchTableText(savedRows, {
        includeHeader: elIncludeHeader.checked,
        headers: t,
        channelLabels: t.channels
      });
      copyPlainText(text, t.msgCopiedTable);
    });

  document
    .getElementById("utm-download-csv-btn")
    .addEventListener("click", () => {
      const t = dict();
      if (savedRows.length === 0) {
        showStatus(t.msgEmptyCopy, true);
        return;
      }
      const csv = formatBatchTableCsv(savedRows, {
        channelLabels: t.channels
      });
      const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "utm-campaign-links.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showStatus(t.msgDownloadedCsv, false);
    });

  document
    .getElementById("utm-clear-list-btn")
    .addEventListener("click", () => {
      savedRows = [];
      renderBatchTable();
    });

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);

  // Initialize with default sample and a pre-built 3-row preview sheet so first-time visitors experience both immediately
  loadSample("paidSearch");
  const initialSet = generateMultiChannelSet(
    SAMPLE_DATA.paidSearch,
    getCurrentOptions()
  );
  if (initialSet.ok) {
    savedRows = initialSet.rows.slice(0, 3);
  }
  applyLanguage();
})();
