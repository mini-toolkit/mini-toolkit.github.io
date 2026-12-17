(function () {
  "use strict";

  /* =========================================
   * 1. Pure Personal Data & PII Masking Core
   * ========================================= */

  const ALL_CATEGORIES = ["phone", "email", "idNumber", "card", "account", "ip", "custom"];
  const VALID_MASK_CHARS = ["*", "•", "█", "X"];
  const TAG_LABELS = {
    phone: "PHONE",
    email: "EMAIL",
    idNumber: "ID",
    card: "CARD",
    account: "ACCOUNT",
    ip: "IP",
    custom: "CUSTOM"
  };

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function parseCustomWords(rawInput) {
    if (!rawInput || typeof rawInput !== "string") return [];
    const parts = rawInput
      .split(/[,\n\r;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const seen = new Set();
    const unique = [];
    for (const word of parts) {
      const key = word.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(word);
      }
    }
    unique.sort((a, b) => [...b].length - [...a].length);
    return unique;
  }

  function isValidLuhn(digits) {
    if (!/^\d{13,19}$/.test(digits)) return false;
    if (/^(\d)\1+$/.test(digits)) return false;
    let sum = 0;
    let shouldDouble = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let d = digits.charCodeAt(i) - 48;
      if (shouldDouble) {
        d *= 2;
        if (d > 9) d -= 9;
      }
      sum += d;
      shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
  }

  function isValidKoreanBirth6(sixDigits) {
    if (!/^\d{6}$/.test(sixDigits)) return false;
    const mm = parseInt(sixDigits.slice(2, 4), 10);
    const dd = parseInt(sixDigits.slice(4, 6), 10);
    if (mm < 1 || mm > 12 || dd < 1) return false;
    const maxDays = [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return dd <= maxDays[mm];
  }

  function isDigitChar(ch) {
    return ch >= "0" && ch <= "9";
  }

  function hasCleanNumericBoundary(text, start, end) {
    const prev = start > 0 ? text[start - 1] : "";
    const next = end < text.length ? text[end] : "";
    if (isDigitChar(prev) || isDigitChar(next)) return false;
    return true;
  }

  function maskDigitsByIndex(raw, maskChar, keepIndexFn) {
    let digitIdx = 0;
    let out = "";
    for (const ch of raw) {
      if (isDigitChar(ch)) {
        out += keepIndexFn(digitIdx) ? ch : maskChar;
        digitIdx++;
      } else {
        out += ch;
      }
    }
    return out;
  }

  function formatPartialMask(raw, category, subType, maskChar) {
    const c = maskChar || "*";

    if (category === "email") {
      const atIdx = raw.indexOf("@");
      if (atIdx <= 0) return c.repeat([...raw].length);
      const local = [...raw.slice(0, atIdx)];
      const domain = raw.slice(atIdx);
      if (local.length === 1) return c + domain;
      if (local.length <= 3) return local[0] + c.repeat(local.length - 1) + domain;
      return local.slice(0, 2).join("") + c.repeat(local.length - 2) + domain;
    }

    if (category === "idNumber") {
      const totalDigits = raw.replace(/\D/g, "").length;
      if (subType === "ssn" || totalDigits === 9) {
        return maskDigitsByIndex(raw, c, (idx) => idx >= totalDigits - 4);
      }
      // Korean 13-digit RRN/FRN: keep birth 6 + first gender digit (indices 0..6), mask last 6
      return maskDigitsByIndex(raw, c, (idx) => idx < 7);
    }

    if (category === "card") {
      const totalDigits = raw.replace(/\D/g, "").length;
      return maskDigitsByIndex(raw, c, (idx) => idx < 4 || idx >= totalDigits - 4);
    }

    if (category === "phone") {
      const digitsOnly = raw.replace(/\D/g, "");
      const total = digitsOnly.length;
      if (total === 8) {
        // Representative number e.g. 1588-1234 -> 1588-**34
        return maskDigitsByIndex(raw, c, (idx) => idx < 4 || idx >= 6);
      }
      let keepPrefix = 3;
      if (raw.trim().startsWith("+")) {
        // e.g. +82-10-1234-5678 (12 digits -> keep 4), +1 (555) 234-5678 (11 digits -> keep 4)
        keepPrefix = Math.max(2, total - 8);
        if (total === 11 && digitsOnly.startsWith("1")) {
          keepPrefix = 4; // +1 + 3-digit area code
        }
      } else if (digitsOnly.startsWith("02")) {
        keepPrefix = 2;
      } else if (digitsOnly.startsWith("050") && total >= 11) {
        keepPrefix = 4;
      }
      return maskDigitsByIndex(raw, c, (idx) => idx < keepPrefix || idx >= total - 4);
    }

    if (category === "account") {
      const parts = raw.split("-");
      const firstGroupDigits = (parts[0] || "").replace(/\D/g, "").length || 3;
      const totalDigits = raw.replace(/\D/g, "").length;
      return maskDigitsByIndex(raw, c, (idx) => idx < firstGroupDigits || idx >= totalDigits - 2);
    }

    if (category === "ip") {
      if (subType === "ipv6" || raw.includes(":")) {
        const segs = raw.split(":");
        return segs
          .map((seg, idx) => {
            if (idx < 2 || seg.length === 0) return seg;
            return c.repeat(Math.min(seg.length, 4));
          })
          .join(":");
      }
      const octets = raw.split(".");
      if (octets.length === 4) {
        return `${octets[0]}.${octets[1]}.${c.repeat(3)}.${c.repeat(3)}`;
      }
      return c.repeat([...raw].length);
    }

    if (category === "custom") {
      const chars = [...raw];
      if (chars.length <= 1) return c;
      if (chars.length === 2) return chars[0] + c;
      return chars
        .map((ch, idx) => {
          if (idx === 0 || idx === chars.length - 1) return ch;
          return /\s/.test(ch) ? ch : c;
        })
        .join("");
    }

    return c.repeat([...raw].length);
  }

  function normalizeEntityKey(raw, category) {
    if (category === "email" || category === "custom" || category === "ip") {
      return category + ":" + raw.trim().toLowerCase();
    }
    return category + ":" + raw.replace(/\D/g, "");
  }

  function collectCandidates(text, enabledSet, customWords) {
    const candidates = [];

    // 1. Custom words (Priority 1)
    if (customWords.length > 0) {
      for (const word of customWords) {
        const rx = new RegExp(escapeRegExp(word), "gi");
        let m;
        while ((m = rx.exec(text)) !== null) {
          candidates.push({
            start: m.index,
            end: m.index + m[0].length,
            raw: m[0],
            category: "custom",
            subType: "word",
            priority: 1
          });
          if (m[0].length === 0) rx.lastIndex++;
        }
      }
    }

    // 2. Email addresses (Priority 2)
    if (enabledSet.has("email")) {
      const emailRx = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,24}/g;
      let m;
      while ((m = emailRx.exec(text)) !== null) {
        const prev = m.index > 0 ? text[m.index - 1] : "";
        if (/[A-Za-z0-9._%+-]/.test(prev)) continue;
        let raw = m[0].replace(/[.,;:)\]]+$/, "");
        if (!/^[^@\s]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,24}$/.test(raw)) continue;
        candidates.push({
          start: m.index,
          end: m.index + raw.length,
          raw,
          category: "email",
          subType: "email",
          priority: 2
        });
      }
    }

    // 3. Resident / National ID & SSN (Priority 3)
    if (enabledSet.has("idNumber")) {
      // Korean RRN / FRN: YYMMDD-[1-8]XXXXXX (hyphen or space required, or 13 contiguous digits with valid birth date)
      const krIdRx = /\d{6}[-\s]?[1-8]\d{6}/g;
      let m;
      while ((m = krIdRx.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        if (!hasCleanNumericBoundary(text, start, end)) continue;
        const prev = start > 0 ? text[start - 1] : "";
        const next = end < text.length ? text[end] : "";
        if (prev === "-" || next === "-") continue;
        const digits = m[0].replace(/\D/g, "");
        if (digits.length !== 13) continue;
        if (!isValidKoreanBirth6(digits.slice(0, 6))) continue;
        // Require separator for contiguous 13-digit strings ONLY if birth date is valid (already checked)
        candidates.push({
          start,
          end,
          raw: m[0],
          category: "idNumber",
          subType: "krRrn",
          priority: 3
        });
      }

      // US SSN: DDD-DD-DDDD
      const ssnRx = /(?!000|666|9\d{2})\d{3}-(?!00)\d{2}-(?!0000)\d{4}/g;
      while ((m = ssnRx.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        if (!hasCleanNumericBoundary(text, start, end)) continue;
        const prev = start > 0 ? text[start - 1] : "";
        const next = end < text.length ? text[end] : "";
        if (prev === "-" || next === "-") continue;
        candidates.push({
          start,
          end,
          raw: m[0],
          category: "idNumber",
          subType: "ssn",
          priority: 3
        });
      }
    }

    // 4. Credit & Debit Cards (Priority 4)
    if (enabledSet.has("card")) {
      const cardRx = /(?:\d{4}[-\s]\d{4}[-\s]\d{4}[-\s]\d{1,7}|\d{4}[-\s]\d{6}[-\s]\d{5}|\d{15,16})/g;
      let m;
      while ((m = cardRx.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        if (!hasCleanNumericBoundary(text, start, end)) continue;
        const prev = start > 0 ? text[start - 1] : "";
        const next = end < text.length ? text[end] : "";
        if (prev === "-" || next === "-") continue;

        const digits = m[0].replace(/\D/g, "");
        if (digits.length < 13 || digits.length > 19) continue;
        const firstDigit = digits[0];
        if (!/[2-69]/.test(firstDigit)) continue;

        const isExplicit4x4 = /^\d{4}[-\s]\d{4}[-\s]\d{4}[-\s]\d{4}$/.test(m[0]);
        const isExplicitAmex = /^3[47]\d{2}[-\s]\d{6}[-\s]\d{5}$/.test(m[0]);
        if (!isValidLuhn(digits) && !isExplicit4x4 && !isExplicitAmex) continue;

        candidates.push({
          start,
          end,
          raw: m[0],
          category: "card",
          subType: "card",
          priority: 4
        });
      }
    }

    // 5. IPv4 & IPv6 Addresses (Priority 5)
    if (enabledSet.has("ip")) {
      const ipv4Rx = /(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}/g;
      let m;
      while ((m = ipv4Rx.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        if (!hasCleanNumericBoundary(text, start, end)) continue;
        const prev = start > 0 ? text[start - 1] : "";
        const next = end < text.length ? text[end] : "";
        if (prev === "." || next === "." || prev === "v" || prev === "V") continue;
        candidates.push({
          start,
          end,
          raw: m[0],
          category: "ip",
          subType: "ipv4",
          priority: 5
        });
      }

      const ipv6Rx = /(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}(?::[0-9a-fA-F]{1,4}){0,4}/g;
      while ((m = ipv6Rx.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        const prev = start > 0 ? text[start - 1] : "";
        const next = end < text.length ? text[end] : "";
        if (/[0-9a-fA-F:]/.test(prev) || /[0-9a-fA-F:]/.test(next)) continue;
        if ((m[0].match(/:/g) || []).length < 2) continue;
        candidates.push({
          start,
          end,
          raw: m[0],
          category: "ip",
          subType: "ipv6",
          priority: 5
        });
      }
    }

    // 6. Phone Numbers (Priority 6)
    if (enabledSet.has("phone")) {
      const phonePatterns = [
        // International: +82-10-1234-5678, +1 (555) 234-5678, +44 20 7946 0958
        /\+\d{1,3}[\s.-]?\(?\d{1,4}\)?[\s.-]\d{2,4}[\s.-]\d{3,4}/g,
        // Korean Mobile: 010-1234-5678, 010.1234.5678, 010 1234 5678, 01012345678
        /01[016789](?:[-.\s]\d{3,4}[-.\s]\d{4}|\d{7,8})/g,
        // Korean Landline & VoIP: 02-1234-5678, 031-987-6543, 070-1234-5678, 0507-1234-5678
        /0(?:2|[3-6][1-5]|70|80|50\d)(?:[-.\s]\d{3,4}[-.\s]\d{4})/g,
        // Korean Representative numbers: 1588-1234, 1544-0000, 1600-1234
        /1(?:544|566|577|588|599|600|644|661|666|670|688|800|833|855|877|899)[-.\s]\d{4}/g,
        // North American / Global parenthesized or 3-3-4: (555) 234-5678, 555-234-5678
        /\([2-9]\d{2}\)[\s.-]?\d{3}[\s.-]\d{4}/g,
        /[2-9]\d{2}-\d{3}-\d{4}/g
      ];

      for (const rx of phonePatterns) {
        let m;
        while ((m = rx.exec(text)) !== null) {
          const start = m.index;
          const end = start + m[0].length;
          if (!hasCleanNumericBoundary(text, start, end)) continue;
          const prev = start > 0 ? text[start - 1] : "";
          const next = end < text.length ? text[end] : "";
          if (prev === "-" || next === "-") continue;
          const digits = m[0].replace(/\D/g, "");
          if (digits.length < 8 || digits.length > 15) continue;
          candidates.push({
            start,
            end,
            raw: m[0],
            category: "phone",
            subType: "phone",
            priority: 6
          });
        }
      }
    }

    // 7. Bank Account Numbers (Priority 7 — 3 to 4 hyphenated groups totaling 10–14 digits)
    if (enabledSet.has("account")) {
      const acctRx = /\d{2,6}(?:-\d{2,7}){2,3}/g;
      let m;
      while ((m = acctRx.exec(text)) !== null) {
        const start = m.index;
        const end = start + m[0].length;
        if (!hasCleanNumericBoundary(text, start, end)) continue;
        const prev = start > 0 ? text[start - 1] : "";
        const next = end < text.length ? text[end] : "";
        if (prev === "-" || next === "-") continue;

        const raw = m[0];
        const groups = raw.split("-");
        const digits = raw.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 14) continue;
        const hasLongGroup = groups.some((g) => g.length >= 5);
        if (!hasLongGroup && !(groups.length >= 3 && digits.length >= 11)) continue;

        candidates.push({
          start,
          end,
          raw,
          category: "account",
          subType: "account",
          priority: 7
        });
      }
    }

    return candidates;
  }

  function resolveNonOverlappingSpans(candidates) {
    const sorted = [...candidates].sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      const lenDiff = (b.end - b.start) - (a.end - a.start);
      if (lenDiff !== 0) return lenDiff;
      return a.start - b.start;
    });

    const accepted = [];
    for (const cand of sorted) {
      let overlaps = false;
      for (const acc of accepted) {
        if (cand.start < acc.end && cand.end > acc.start) {
          overlaps = true;
          break;
        }
      }
      if (!overlaps) {
        accepted.push(cand);
      }
    }

    accepted.sort((a, b) => a.start - b.start);
    return accepted;
  }

  function maskText(inputText, options) {
    const text = typeof inputText === "string" ? inputText : String(inputText ?? "");
    const opts = options && typeof options === "object" ? options : {};
    const mode = opts.mode === "tag" || opts.mode === "full" ? opts.mode : "partial";
    const maskChar = VALID_MASK_CHARS.includes(opts.maskChar) ? opts.maskChar : "*";
    const enabledCategories = Array.isArray(opts.categories)
      ? opts.categories.filter((c) => ALL_CATEGORIES.includes(c))
      : ["phone", "email", "idNumber", "card", "account", "ip"];
    const enabledSet = new Set(enabledCategories);
    const customWords = Array.isArray(opts.customWords)
      ? opts.customWords.map((w) => String(w).trim()).filter(Boolean).sort((a, b) => [...b].length - [...a].length)
      : parseCustomWords(opts.customWords || "");

    const counts = {
      total: 0,
      phone: 0,
      email: 0,
      idNumber: 0,
      card: 0,
      account: 0,
      ip: 0,
      custom: 0
    };

    if (!text) {
      return {
        originalText: "",
        maskedText: "",
        mode,
        maskChar,
        counts,
        items: [],
        summaryRows: []
      };
    }

    const candidates = collectCandidates(text, enabledSet, customWords);
    const spans = resolveNonOverlappingSpans(candidates);

    const tagIndexByCategory = {};
    const tagAssignedByKey = new Map();
    const summaryMap = new Map();
    const items = [];

    let cursor = 0;
    let out = "";

    for (const span of spans) {
      out += text.slice(cursor, span.start);

      let masked = "";
      const normKey = normalizeEntityKey(span.raw, span.category);

      if (mode === "tag") {
        if (tagAssignedByKey.has(normKey)) {
          masked = tagAssignedByKey.get(normKey);
        } else {
          const nextNum = (tagIndexByCategory[span.category] || 0) + 1;
          tagIndexByCategory[span.category] = nextNum;
          const label = TAG_LABELS[span.category] || "REDACTED";
          masked = `[${label}_${nextNum}]`;
          tagAssignedByKey.set(normKey, masked);
        }
      } else if (mode === "full") {
        masked = maskChar.repeat([...span.raw].length);
      } else {
        masked = formatPartialMask(span.raw, span.category, span.subType, maskChar);
      }

      out += masked;
      cursor = span.end;

      counts.total++;
      counts[span.category] = (counts[span.category] || 0) + 1;

      items.push({
        start: span.start,
        end: span.end,
        category: span.category,
        original: span.raw,
        masked
      });

      const summaryKey = `${span.category}::${span.raw}::${masked}`;
      if (summaryMap.has(summaryKey)) {
        summaryMap.get(summaryKey).count++;
      } else {
        summaryMap.set(summaryKey, {
          category: span.category,
          original: span.raw,
          masked,
          count: 1
        });
      }
    }

    out += text.slice(cursor);

    return {
      originalText: text,
      maskedText: out,
      mode,
      maskChar,
      counts,
      items,
      summaryRows: Array.from(summaryMap.values())
    };
  }

  function formatAuditTableText(summaryRows, options) {
    if (!Array.isArray(summaryRows) || summaryRows.length === 0) return "";
    const opts = options || {};
    const includeHeader = Boolean(opts.includeHeader);
    const showOriginal = Boolean(opts.showOriginal);
    const labels = opts.labels || {};
    const catNames = opts.categoryNames || {};

    const lines = [];
    if (includeHeader) {
      const cols = ["#", labels.colCategory || "Category", labels.colMasked || "Masked Output"];
      if (showOriginal) cols.push(labels.colOriginal || "Original Value");
      cols.push(labels.colCount || "Occurrences");
      lines.push(cols.join("\t"));
    }

    summaryRows.forEach((row, idx) => {
      const catLabel = catNames[row.category] || row.category;
      const cols = [String(idx + 1), catLabel, row.masked];
      if (showOriginal) cols.push(row.original);
      cols.push(String(row.count));
      lines.push(cols.join("\t"));
    });

    return lines.join("\n");
  }

  const PrivacyMaskerCore = {
    ALL_CATEGORIES,
    parseCustomWords,
    isValidLuhn,
    isValidKoreanBirth6,
    formatPartialMask,
    maskText,
    formatAuditTableText
  };

  if (typeof globalThis !== "undefined") {
    globalThis.PrivacyMaskerCore = PrivacyMaskerCore;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = PrivacyMaskerCore;
  }

  if (typeof document === "undefined") {
    return;
  }

  /* =========================================
   * 2. 9-Language UI & Sample Presets
   * ========================================= */

  const I18N = {
    en: {
      lblPresets: "Quick Samples:",
      sampleCs: "Order & Support Note",
      sampleAi: "AI Prompt Cleanup",
      sampleHr: "Applicant & Payroll",
      sampleLog: "Access & Payment Record",
      lblMode: "Masking Style",
      modePartial: "Partial Mask (010-****-5678)",
      modeTag: "AI Safe Tags ([EMAIL_1])",
      modeFull: "Full Hide (********)",
      lblMaskChar: "Mask Symbol",
      charAsterisk: "* Asterisk",
      charDot: "• Dot",
      charBlock: "█ Block",
      charX: "X Letter",
      lblDetectTypes: "Items to Detect & Mask",
      btnSelectAll: "Select All",
      btnSelectNone: "Uncheck All",
      typePhone: "Phone Numbers",
      typeEmail: "Email Addresses",
      typeId: "Resident / National ID",
      typeCard: "Credit & Debit Cards",
      typeAccount: "Bank Account Numbers",
      typeIp: "IP Addresses (IPv4/v6)",
      typeCustom: "Custom Keyword",
      lblCustomWords: "Custom Names / Keywords to Mask (comma-separated)",
      phCustomWords: "e.g. Jane Doe, Acme Corp, Suite 1402",
      hintPartial: "Keeps recognizable prefix/suffix digits while hiding sensitive middle characters.",
      hintTag: "Replaces identical values with numbered tags ([EMAIL_1], [PHONE_1]) so AI prompts keep context safely.",
      hintFull: "Replaces every character of each detected item with your chosen mask symbol.",
      lblInput: "Original Text",
      lblOutput: "Masked Result",
      phInput: "Paste customer messages, meeting notes, support logs, or documents here...",
      phOutput: "Masked text will appear here automatically.",
      unitChars: "{n} chars",
      unitMasked: "{n} masked",
      btnCopyResult: "Copy Masked Text",
      btnDownloadTxt: "Download .txt",
      statTotal: "Total Masked",
      statContact: "Phones & Emails",
      statFinance: "Cards & Accounts",
      statId: "IDs & IP Addresses",
      statCustom: "Custom Words",
      tableTitle: "Detected & Masked Items Summary",
      optShowOriginal: "Show original values",
      optIncludeHeader: "Include header row",
      btnCopyTable: "Copy Table (Text)",
      colCategory: "Category",
      colMasked: "Masked Output",
      colOriginal: "Original Value",
      colCount: "Occurrences",
      emptyTable: "No personal data detected yet. Paste text above or try a Quick Sample.",
      privacyNote: "🔒 Every character is processed strictly inside your browser—nothing is ever sent or saved externally.",
      msgCopiedText: "Copied masked text to clipboard!",
      msgCopiedTable: "Copied summary table as plain text!",
      msgDownloaded: "Downloaded masked-output.txt!",
      msgEmptyCopy: "Nothing to copy yet.",
      samples: {
        cs: {
          mode: "partial",
          custom: "Jane Doe, 742 Evergreen Ave",
          text: "[Order Inquiry #2026-8841]\nCustomer: Jane Doe\nPhone: +1 (555) 234-5678 / Backup: 010-3456-7890\nEmail: jane.doe@example.com\nShipping Address: 742 Evergreen Ave, Apt 4B\nRefund Account: 110-482-930124\nCard on File: 4532-8910-2345-6789\nNote: Please send the updated invoice to jane.doe@example.com before Friday."
        },
        ai: {
          mode: "tag",
          custom: "Daniel Park, Horizon Retail",
          text: "Please summarize this client call for our team wiki:\n- Contact: Daniel Park (Horizon Retail)\n- Direct Email: daniel.park@horizonretail.co / Phone: +1 (415) 890-4321\n- Follow-up sent from support.lead@ourteam.io\n- Daniel Park asked us to whitelist office IP 203.241.18.92 and send wire details for account 3333-04-8912345."
        },
        hr: {
          mode: "partial",
          custom: "Alex Carter",
          text: "Applicant Onboarding Verification\nName: Alex Carter\nNational ID / SSN: 123-45-6789 (KR Record: 920815-1234567)\nMobile: (312) 555-0194\nPersonal Email: alex.carter92@mailhost.org\nPayroll Deposit Account: 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 AUTH_LOGIN user=admin.ops@corpnet.io ip=198.51.100.44\n2026-12-18 09:15:03 PAYMENT_RETRY card=4532-8910-2345-6789 phone=010-9876-5432\n2026-12-18 09:16:10 IPV6_SESSION ip=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    ko: {
      lblPresets: "빠른 샘플 체험:",
      sampleCs: "고객 주문·CS 상담",
      sampleAi: "AI 질문용 비식별화",
      sampleHr: "인사·급여 서류 점검",
      sampleLog: "접속·결제 기록",
      lblMode: "마스킹 방식",
      modePartial: "부분 가리기 (010-****-5678)",
      modeTag: "AI 안전 태그 ([EMAIL_1])",
      modeFull: "전체 가리기 (********)",
      lblMaskChar: "가림 기호",
      charAsterisk: "* 별표",
      charDot: "• 가운데점",
      charBlock: "█ 블록",
      charX: "X 영문",
      lblDetectTypes: "자동 감지 · 마스킹 항목",
      btnSelectAll: "전체 선택",
      btnSelectNone: "전체 해제",
      typePhone: "전화 · 휴대폰 번호",
      typeEmail: "이메일 주소",
      typeId: "주민등록 · 신분증 번호",
      typeCard: "신용 · 체크카드 번호",
      typeAccount: "계좌번호",
      typeIp: "IP 주소 (IPv4/v6)",
      typeCustom: "사용자 지정 단어",
      lblCustomWords: "추가로 가릴 이름 · 회사명 · 주소 키워드 (쉼표로 구분)",
      phCustomWords: "예: 홍길동, 한빛커머스, 테헤란로 152",
      hintPartial: "앞·뒤 식별 자리는 남기고 민감한 가운데 자리를 가려 실무 확인과 개인정보 보호를 동시에 충족합니다.",
      hintTag: "동일한 이메일·연락처·이름을 [EMAIL_1], [PHONE_1]처럼 번호 태그로 치환해 AI에게 맥락을 유지한 채 안전하게 질문할 수 있습니다.",
      hintFull: "감지된 개인정보의 모든 글자를 선택한 기호로 빈틈없이 가립니다.",
      lblInput: "원본 텍스트",
      lblOutput: "마스킹 결과",
      phInput: "고객 상담 내역, 주문 정보, 회의록, 계약서 문구 등을 여기에 붙여넣으세요...",
      phOutput: "개인정보가 가려진 결과가 여기에 실시간으로 표시됩니다.",
      unitChars: "{n}자",
      unitMasked: "{n}건 마스킹됨",
      btnCopyResult: "마스킹 결과 복사",
      btnDownloadTxt: "TXT 파일 저장",
      statTotal: "총 마스킹 건수",
      statContact: "전화번호 · 이메일",
      statFinance: "카드 · 계좌번호",
      statId: "주민번호 · IP",
      statCustom: "지정 단어",
      tableTitle: "감지 및 마스킹 내역 요약표",
      optShowOriginal: "표에 원본 값 표시",
      optIncludeHeader: "제목 행 포함",
      btnCopyTable: "표 데이터 복사",
      colCategory: "항목 유형",
      colMasked: "마스킹 결과",
      colOriginal: "원본 값",
      colCount: "등장 횟수",
      emptyTable: "아직 감지된 개인정보가 없습니다. 위에 텍스트를 입력하거나 상단 빠른 샘플을 눌러보세요.",
      privacyNote: "🔒 입력한 모든 내용은 사용자의 브라우저 안에서만 즉시 처리되며 외부로 전송되거나 저장되지 않습니다.",
      msgCopiedText: "마스킹된 텍스트가 클립보드에 복사되었습니다!",
      msgCopiedTable: "요약표 데이터가 서식 없는 순수 텍스트로 복사되었습니다!",
      msgDownloaded: "masked-output.txt 파일이 다운로드되었습니다!",
      msgEmptyCopy: "복사할 내용이 없습니다.",
      samples: {
        cs: {
          mode: "partial",
          custom: "홍길동, 테헤란로 152",
          text: "[고객 교환·환불 접수 메모]\n고객명: 홍길동\n연락처: 010-3456-7890 / 보조 연락처: 02-555-1234\n이메일: gildong.hong@naver.com\n수거지 주소: 서울시 강남구 테헤란로 152 8층\n환불 계좌: 110-482-930124\n결제 카드: 4532-8910-2345-6789\n비고: 처리 완료 후 gildong.hong@naver.com 으로 안내 메일 발송 예정."
        },
        ai: {
          mode: "tag",
          custom: "김서연, 한빛리테일",
          text: "아래 거래처 미팅 메모를 핵심 안건 위주로 3줄 요약해 줘:\n- 참석자: 김서연 팀장 (한빛리테일)\n- 연락처: 010-8245-1930 / 이메일: seoyeon.kim@hanbitretail.co.kr\n- 당사 회신 메일: sales.team@ourcompany.kr\n- 요청사항: 김서연 팀장이 사무실 고정 IP 203.241.18.92 접근 허용 및 정산 계좌 3333-04-8912345 확인을 요청함."
        },
        hr: {
          mode: "partial",
          custom: "박민준",
          text: "[신규 입사자 급여·서류 확인]\n성명: 박민준\n주민등록번호: 920815-1234567\n휴대폰: 010-6420-7788\n개인 이메일: minjun.park92@daum.net\n급여 계좌번호: 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 접속계정=ops.admin@company.co.kr 접속IP=211.234.56.78\n2026-12-18 09:15:03 결제재시도 카드=4532-8910-2345-6789 연락처=010-9876-5432\n2026-12-18 09:16:10 보안세션 IPv6=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    zh: {
      lblPresets: "快捷示例：",
      sampleCs: "电商订单与客服记录",
      sampleAi: "AI 提问脱敏清洗",
      sampleHr: "人事与薪资档案",
      sampleLog: "访问与支付记录",
      lblMode: "脱敏方式",
      modePartial: "部分遮蔽 (010-****-5678)",
      modeTag: "AI 占位标签 ([EMAIL_1])",
      modeFull: "完全隐藏 (********)",
      lblMaskChar: "遮蔽符号",
      charAsterisk: "* 星号",
      charDot: "• 圆点",
      charBlock: "█ 方块",
      charX: "X 字母",
      lblDetectTypes: "自动识别与脱敏项目",
      btnSelectAll: "全选",
      btnSelectNone: "取消全选",
      typePhone: "电话与手机号码",
      typeEmail: "电子邮箱地址",
      typeId: "身份证件 / 社保号",
      typeCard: "银行卡 / 信用卡号",
      typeAccount: "银行账号",
      typeIp: "IP 地址 (IPv4/v6)",
      typeCustom: "自定义关键词",
      lblCustomWords: "额外遮蔽的姓名 / 公司 / 地址关键词（用逗号分隔）",
      phCustomWords: "例如：张伟, 星海科技, 南京西路 1266 号",
      hintPartial: "保留首尾可识别位数并隐藏中间敏感字符，兼顾业务核对与隐私合规。",
      hintTag: "将相同邮箱、电话和姓名统一替换为 [EMAIL_1]、[PHONE_1] 等标签，方便发给 AI 总结且不泄露隐私。",
      hintFull: "将识别到的敏感信息全部替换为所选遮蔽符号。",
      lblInput: "原始文本",
      lblOutput: "脱敏结果",
      phInput: "在此粘贴客服对话、订单备注、会议纪要或文档内容...",
      phOutput: "脱敏后的文本将自动实时显示在此处。",
      unitChars: "{n} 字符",
      unitMasked: "已脱敏 {n} 处",
      btnCopyResult: "复制脱敏文本",
      btnDownloadTxt: "下载 .txt",
      statTotal: "脱敏总数",
      statContact: "电话与邮箱",
      statFinance: "卡号与账号",
      statId: "证件与 IP",
      statCustom: "自定义词",
      tableTitle: "识别与脱敏项目汇总表",
      optShowOriginal: "显示原始值",
      optIncludeHeader: "包含表头行",
      btnCopyTable: "复制表格 (纯文本)",
      colCategory: "类型",
      colMasked: "脱敏结果",
      colOriginal: "原始值",
      colCount: "出现次数",
      emptyTable: "暂未识别到个人信息。请在上方粘贴文本或点击快捷示例。",
      privacyNote: "🔒 所有内容仅在您的浏览器内即时处理，绝不会向外部发送或保存任何数据。",
      msgCopiedText: "脱敏文本已复制到剪贴板！",
      msgCopiedTable: "汇总表已作为纯文本复制！",
      msgDownloaded: "已下载 masked-output.txt！",
      msgEmptyCopy: "暂无可复制的内容。",
      samples: {
        cs: {
          mode: "partial",
          custom: "张伟, 南京西路 1266 号",
          text: "【售后工单 #2026-8841】\n客户姓名：张伟\n联系电话：+86 138-2345-6789 / 备用：010-3456-7890\n电子邮箱：zhang.wei@example.com\n收件地址：上海市静安区南京西路 1266 号\n退款账户：110-482-930124\n支付卡号：4532-8910-2345-6789\n备注：处理完成后请发送确认邮件至 zhang.wei@example.com。"
        },
        ai: {
          mode: "tag",
          custom: "李娜, 星海零售",
          text: "请帮我把以下客户会议纪要整理为待办清单：\n- 对接人：李娜（星海零售）\n- 邮箱：lina@starretail.co / 电话：+1 (415) 890-4321\n- 我方跟进邮箱：support.lead@ourteam.io\n- 李娜申请将办公 IP 203.241.18.92 加入白名单，并核对结算账户 3333-04-8912345。"
        },
        hr: {
          mode: "partial",
          custom: "王明",
          text: "入职薪资核验表\n姓名：王明\n登记证件号：920815-1234567（海外社保号：123-45-6789）\n联系电话：(312) 555-0194\n个人邮箱：wang.ming92@mailhost.org\n工资卡账户：1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 登录账号=admin.ops@corpnet.io 来源IP=198.51.100.44\n2026-12-18 09:15:03 支付重试 卡号=4532-8910-2345-6789 手机=010-9876-5432\n2026-12-18 09:16:10 会话记录 IPv6=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    hi: {
      lblPresets: "त्वरित नमूने:",
      sampleCs: "ऑर्डर और सपोर्ट नोट",
      sampleAi: "AI प्रॉम्प्ट सुरक्षा",
      sampleHr: "एचआर और पेरोल विवरण",
      sampleLog: "एक्सेस और पेमेंट रिकॉर्ड",
      lblMode: "मास्किंग शैली",
      modePartial: "आंशिक मास्क (010-****-5678)",
      modeTag: "AI सुरक्षित टैग ([EMAIL_1])",
      modeFull: "पूर्ण छिपाव (********)",
      lblMaskChar: "मास्क चिह्न",
      charAsterisk: "* स्टार (*)",
      charDot: "• बिंदु (•)",
      charBlock: "█ ब्लॉक (█)",
      charX: "X अक्षर",
      lblDetectTypes: "पहचानने और छिपाने योग्य जानकारी",
      btnSelectAll: "सभी चुनें",
      btnSelectNone: "सभी हटाएं",
      typePhone: "फ़ोन और मोबाइल नंबर",
      typeEmail: "ईमेल पते",
      typeId: "पहचान संख्या (ID / SSN)",
      typeCard: "क्रेडिट व डेबिट कार्ड",
      typeAccount: "बैंक खाता संख्या",
      typeIp: "IP पते (IPv4/v6)",
      typeCustom: "कस्टम शब्द",
      lblCustomWords: "छिपाने के लिए अतिरिक्त नाम / कंपनी / पता (अल्पविराम से अलग करें)",
      phCustomWords: "उदा.: Rahul Sharma, Horizon Corp, Flat 402",
      hintPartial: "पहचान के लिए शुरुआती/अंतिम अंक रखकर बीच के संवेदनशील अक्षरों को सुरक्षित रूप से छिपाता है।",
      hintTag: "समान ईमेल व फ़ोन को [EMAIL_1], [PHONE_1] टैग में बदलता है ताकि AI चैट में संदर्भ बना रहे।",
      hintFull: "पहचाने गए प्रत्येक आइटम के सभी अक्षरों को चुने गए चिह्न से पूरी तरह ढक देता है।",
      lblInput: "मूल टेक्स्ट",
      lblOutput: "मास्क किया गया परिणाम",
      phInput: "ग्राहक संदेश, मीटिंग नोट्स, सपोर्ट विवरण या दस्तावेज़ यहाँ पेस्ट करें...",
      phOutput: "मास्क किया गया सुरक्षित टेक्स्ट यहाँ तुरंत दिखाई देगा।",
      unitChars: "{n} अक्षर",
      unitMasked: "{n} मास्क किए गए",
      btnCopyResult: "मास्क टेक्स्ट कॉपी करें",
      btnDownloadTxt: ".txt डाउनलोड करें",
      statTotal: "कुल मास्क",
      statContact: "फ़ोन और ईमेल",
      statFinance: "कार्ड और खाते",
      statId: "ID और IP पते",
      statCustom: "कस्टम शब्द",
      tableTitle: "पहचाने और मास्क किए गए आइटम की तालिका",
      optShowOriginal: "मूल मान दिखाएं",
      optIncludeHeader: "हेडर पंक्ति शामिल करें",
      btnCopyTable: "तालिका कॉपी करें (टेक्स्ट)",
      colCategory: "श्रेणी",
      colMasked: "मास्क परिणाम",
      colOriginal: "मूल मान",
      colCount: "आवृत्ति",
      emptyTable: "अभी कोई व्यक्तिगत डेटा नहीं मिला। ऊपर टेक्स्ट पेस्ट करें या त्वरित नमूना आज़माएं।",
      privacyNote: "🔒 सारा डेटा केवल आपके ब्राउज़र में ही प्रोसेस होता है—बाहर कहीं भी भेजा या सेव नहीं किया जाता।",
      msgCopiedText: "मास्क किया गया टेक्स्ट क्लिपबोर्ड पर कॉपी हो गया!",
      msgCopiedTable: "सारांश तालिका सादे टेक्स्ट में कॉपी हो गई!",
      msgDownloaded: "masked-output.txt डाउनलोड हो गया!",
      msgEmptyCopy: "कॉपी करने के लिए अभी कुछ नहीं है।",
      samples: {
        cs: {
          mode: "partial",
          custom: "Rahul Sharma, MG Road 142",
          text: "[Order Support #2026-8841]\nCustomer: Rahul Sharma\nPhone: +1 (555) 234-5678 / Alt: 010-3456-7890\nEmail: rahul.sharma@example.com\nAddress: MG Road 142, Suite 4B\nRefund Account: 110-482-930124\nCard: 4532-8910-2345-6789\nNote: Send confirmation to rahul.sharma@example.com."
        },
        ai: {
          mode: "tag",
          custom: "Priya Verma, Horizon Retail",
          text: "Summarize this client call:\n- Contact: Priya Verma (Horizon Retail)\n- Email: priya.verma@horizonretail.co / Phone: +1 (415) 890-4321\n- Follow-up by support.lead@ourteam.io\n- Priya Verma requested IP 203.241.18.92 whitelist and account 3333-04-8912345 check."
        },
        hr: {
          mode: "partial",
          custom: "Amit Patel",
          text: "Employee Verification\nName: Amit Patel\nID Record: 123-45-6789 / 920815-1234567\nPhone: (312) 555-0194\nEmail: amit.patel92@mailhost.org\nSalary Account: 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 AUTH_LOGIN user=admin.ops@corpnet.io ip=198.51.100.44\n2026-12-18 09:15:03 PAYMENT_RETRY card=4532-8910-2345-6789 phone=010-9876-5432\n2026-12-18 09:16:10 IPV6_SESSION ip=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    es: {
      lblPresets: "Ejemplos rápidos:",
      sampleCs: "Pedido y soporte",
      sampleAi: "Limpieza para IA",
      sampleHr: "RR. HH. y nómina",
      sampleLog: "Registro de acceso y pago",
      lblMode: "Estilo de enmascarado",
      modePartial: "Parcial (010-****-5678)",
      modeTag: "Etiquetas IA ([EMAIL_1])",
      modeFull: "Ocultación total (********)",
      lblMaskChar: "Símbolo de máscara",
      charAsterisk: "* Asterisco",
      charDot: "• Punto",
      charBlock: "█ Bloque",
      charX: "X Letra",
      lblDetectTypes: "Datos a detectar y ocultar",
      btnSelectAll: "Marcar todo",
      btnSelectNone: "Desmarcar todo",
      typePhone: "Números de teléfono",
      typeEmail: "Correos electrónicos",
      typeId: "Documento / ID / SSN",
      typeCard: "Tarjetas bancarias",
      typeAccount: "Cuentas bancarias",
      typeIp: "Direcciones IP (IPv4/v6)",
      typeCustom: "Palabra personalizada",
      lblCustomWords: "Nombres / empresas / direcciones adicionales a ocultar (separados por comas)",
      phCustomWords: "ej. Sofía Martínez, Grupo Norte, Calle Mayor 45",
      hintPartial: "Mantiene prefijos o últimos dígitos visibles y oculta los caracteres centrales sensibles.",
      hintTag: "Sustituye valores repetidos por etiquetas numeradas ([EMAIL_1], [PHONE_1]) ideales para prompts de IA.",
      hintFull: "Reemplaza todos los caracteres del dato detectado con el símbolo elegido.",
      lblInput: "Texto original",
      lblOutput: "Resultado enmascarado",
      phInput: "Pega aquí mensajes de clientes, notas de reuniones, tickets de soporte o documentos...",
      phOutput: "El texto protegido aparecerá aquí automáticamente.",
      unitChars: "{n} caract.",
      unitMasked: "{n} ocultados",
      btnCopyResult: "Copiar texto ocultado",
      btnDownloadTxt: "Descargar .txt",
      statTotal: "Total ocultado",
      statContact: "Teléfonos y correos",
      statFinance: "Tarjetas y cuentas",
      statId: "ID y direcciones IP",
      statCustom: "Palabras propias",
      tableTitle: "Resumen de elementos detectados y ocultados",
      optShowOriginal: "Mostrar valores originales",
      optIncludeHeader: "Incluir fila de encabezado",
      btnCopyTable: "Copiar tabla (texto)",
      colCategory: "Categoría",
      colMasked: "Resultado ocultado",
      colOriginal: "Valor original",
      colCount: "Apariciones",
      emptyTable: "Aún no se detectaron datos personales. Pega un texto arriba o prueba un ejemplo rápido.",
      privacyNote: "🔒 Todo el texto se procesa exclusivamente en tu navegador; ningún dato se envía ni se guarda fuera.",
      msgCopiedText: "¡Texto enmascarado copiado al portapapeles!",
      msgCopiedTable: "¡Tabla resumen copiada como texto plano!",
      msgDownloaded: "¡Archivo masked-output.txt descargado!",
      msgEmptyCopy: "Aún no hay contenido para copiar.",
      samples: {
        cs: {
          mode: "partial",
          custom: "Sofía Martínez, Calle Mayor 45",
          text: "[Ticket de Pedido #2026-8841]\nCliente: Sofía Martínez\nTeléfono: +1 (555) 234-5678 / Móvil: 010-3456-7890\nCorreo: sofia.martinez@example.com\nDirección: Calle Mayor 45, Piso 4B\nCuenta reembolso: 110-482-930124\nTarjeta: 4532-8910-2345-6789\nNota: Enviar factura actualizada a sofia.martinez@example.com."
        },
        ai: {
          mode: "tag",
          custom: "Carlos Ruiz, Horizon Retail",
          text: "Resume esta llamada con el cliente en 3 puntos:\n- Contacto: Carlos Ruiz (Horizon Retail)\n- Correo: carlos.ruiz@horizonretail.co / Tel: +1 (415) 890-4321\n- Seguimiento enviado por support.lead@ourteam.io\n- Carlos Ruiz pidió autorizar la IP 203.241.18.92 y confirmar la cuenta 3333-04-8912345."
        },
        hr: {
          mode: "partial",
          custom: "Lucía Gómez",
          text: "Verificación de Nómina\nNombre: Lucía Gómez\nIdentificación: 123-45-6789 / 920815-1234567\nTeléfono: (312) 555-0194\nCorreo personal: lucia.gomez92@mailhost.org\nCuenta bancaria: 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 AUTH_LOGIN user=admin.ops@corpnet.io ip=198.51.100.44\n2026-12-18 09:15:03 PAYMENT_RETRY card=4532-8910-2345-6789 phone=010-9876-5432\n2026-12-18 09:16:10 IPV6_SESSION ip=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    fr: {
      lblPresets: "Exemples rapides :",
      sampleCs: "Commande & support",
      sampleAi: "Anonymisation pour IA",
      sampleHr: "RH & fiche de paie",
      sampleLog: "Journal d'accès & paiement",
      lblMode: "Style de masquage",
      modePartial: "Masquage partiel (010-****-5678)",
      modeTag: "Balises IA ([EMAIL_1])",
      modeFull: "Masquage complet (********)",
      lblMaskChar: "Symbole de masque",
      charAsterisk: "* Astérisque",
      charDot: "• Point",
      charBlock: "█ Bloc",
      charX: "X Lettre",
      lblDetectTypes: "Éléments à détecter et masquer",
      btnSelectAll: "Tout cocher",
      btnSelectNone: "Tout décocher",
      typePhone: "Numéros de téléphone",
      typeEmail: "Adresses e-mail",
      typeId: "Numéro d'identité / SSN",
      typeCard: "Cartes bancaires",
      typeAccount: "Comptes bancaires",
      typeIp: "Adresses IP (IPv4/v6)",
      typeCustom: "Mot personnalisé",
      lblCustomWords: "Noms / entreprises / adresses supplémentaires à masquer (séparés par des virgules)",
      phCustomWords: "ex. Claire Martin, Groupe Horizon, 14 Rue de Rivoli",
      hintPartial: "Conserve le préfixe ou les derniers chiffres tout en masquant les caractères sensibles au centre.",
      hintTag: "Remplace chaque valeur identique par une balise numérotée ([EMAIL_1], [PHONE_1]) idéale pour l'IA.",
      hintFull: "Remplace tous les caractères de l'élément détecté par le symbole choisi.",
      lblInput: "Texte original",
      lblOutput: "Résultat masqué",
      phInput: "Collez ici vos messages clients, comptes rendus, tickets d'assistance ou documents...",
      phOutput: "Le texte anonymisé s'affichera ici automatiquement.",
      unitChars: "{n} caract.",
      unitMasked: "{n} masqués",
      btnCopyResult: "Copier le texte masqué",
      btnDownloadTxt: "Télécharger .txt",
      statTotal: "Total masqué",
      statContact: "Téléphones & e-mails",
      statFinance: "Cartes & comptes",
      statId: "Identifiants & IP",
      statCustom: "Mots personnalisés",
      tableTitle: "Récapitulatif des éléments détectés et masqués",
      optShowOriginal: "Afficher les valeurs originales",
      optIncludeHeader: "Inclure la ligne d'en-tête",
      btnCopyTable: "Copier le tableau (texte)",
      colCategory: "Catégorie",
      colMasked: "Résultat masqué",
      colOriginal: "Valeur originale",
      colCount: "Occurrences",
      emptyTable: "Aucune donnée personnelle détectée. Collez du texte ci-dessus ou essayez un exemple rapide.",
      privacyNote: "🔒 Tout le traitement s'effectue strictement dans votre navigateur : aucune donnée n'est transmise.",
      msgCopiedText: "Texte masqué copié dans le presse-papiers !",
      msgCopiedTable: "Tableau récapitulatif copié en texte brut !",
      msgDownloaded: "Fichier masked-output.txt téléchargé !",
      msgEmptyCopy: "Rien à copier pour le moment.",
      samples: {
        cs: {
          mode: "partial",
          custom: "Claire Martin, 14 Rue de Rivoli",
          text: "[Dossier Client #2026-8841]\nCliente : Claire Martin\nTéléphone : +1 (555) 234-5678 / Mobile : 010-3456-7890\nE-mail : claire.martin@example.com\nAdresse : 14 Rue de Rivoli, Bât B\nCompte remboursement : 110-482-930124\nCarte : 4532-8910-2345-6789\nNote : Envoyer le reçu à claire.martin@example.com."
        },
        ai: {
          mode: "tag",
          custom: "Thomas Bernard, Horizon Retail",
          text: "Résume cet échange client pour notre compte rendu :\n- Contact : Thomas Bernard (Horizon Retail)\n- E-mail : thomas.bernard@horizonretail.co / Tél : +1 (415) 890-4321\n- Suivi par support.lead@ourteam.io\n- Thomas Bernard demande d'autoriser l'IP 203.241.18.92 et de vérifier le compte 3333-04-8912345."
        },
        hr: {
          mode: "partial",
          custom: "Camille Moreau",
          text: "Vérification Dossier Paie\nNom : Camille Moreau\nIdentifiant : 123-45-6789 / 920815-1234567\nTéléphone : (312) 555-0194\nE-mail : camille.moreau92@mailhost.org\nCompte bancaire : 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 AUTH_LOGIN user=admin.ops@corpnet.io ip=198.51.100.44\n2026-12-18 09:15:03 PAYMENT_RETRY card=4532-8910-2345-6789 phone=010-9876-5432\n2026-12-18 09:16:10 IPV6_SESSION ip=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    ja: {
      lblPresets: "サンプル体験:",
      sampleCs: "注文・CS対応メモ",
      sampleAi: "AI入力用の匿名化",
      sampleHr: "人事・給与確認",
      sampleLog: "アクセス・決済記録",
      lblMode: "マスキング方式",
      modePartial: "一部伏せ字 (010-****-5678)",
      modeTag: "AI用安全タグ ([EMAIL_1])",
      modeFull: "すべて伏せ字 (********)",
      lblMaskChar: "伏せ字記号",
      charAsterisk: "* アスタリスク",
      charDot: "• 中黒ドット",
      charBlock: "█ ブロック",
      charX: "X 英字",
      lblDetectTypes: "自動検出・マスキング対象",
      btnSelectAll: "すべて選択",
      btnSelectNone: "すべて解除",
      typePhone: "電話番号・携帯番号",
      typeEmail: "メールアドレス",
      typeId: "住民・個人識別番号",
      typeCard: "クレジットカード番号",
      typeAccount: "口座番号",
      typeIp: "IPアドレス (IPv4/v6)",
      typeCustom: "指定キーワード",
      lblCustomWords: "追加で隠したい氏名・社名・住所キーワード（カンマ区切り）",
      phCustomWords: "例: 佐藤健太, 青空商事, 丸の内 1-9-1",
      hintPartial: "先頭・末尾の確認用桁を残して中央の機密部分を伏せ字にし、実務確認と個人情報保護を両立します。",
      hintTag: "同一のメールや電話番号を [EMAIL_1]・[PHONE_1] に統一置換するため、文脈を保ったままAIへ安全に入力できます。",
      hintFull: "検出された個人情報のすべての文字を選択した記号で完全に隠します。",
      lblInput: "元のテキスト",
      lblOutput: "マスキング結果",
      phInput: "カスタマーサポート履歴、注文メモ、議事録、文書などをここに貼り付けてください...",
      phOutput: "個人情報が保護されたテキストがここに自動表示されます。",
      unitChars: "{n} 文字",
      unitMasked: "{n} 件マスク済",
      btnCopyResult: "マスク結果をコピー",
      btnDownloadTxt: ".txt 保存",
      statTotal: "マスク総数",
      statContact: "電話・メール",
      statFinance: "カード・口座",
      statId: "識別番号・IP",
      statCustom: "指定ワード",
      tableTitle: "検出・マスキング項目の一覧表",
      optShowOriginal: "元の値を表示",
      optIncludeHeader: "見出し行を含める",
      btnCopyTable: "表データをコピー",
      colCategory: "項目種別",
      colMasked: "マスキング結果",
      colOriginal: "元の値",
      colCount: "出現回数",
      emptyTable: "まだ個人情報が検出されていません。上にテキストを入力するかサンプルボタンを押してください。",
      privacyNote: "🔒 入力内容はすべてお使いのブラウザ内でのみ処理され、外部へ送信・保存されることは一切ありません。",
      msgCopiedText: "マスキング済みテキストをコピーしました！",
      msgCopiedTable: "一覧表をプレーンテキストとしてコピーしました！",
      msgDownloaded: "masked-output.txt をダウンロードしました！",
      msgEmptyCopy: "コピーする内容がありません。",
      samples: {
        cs: {
          mode: "partial",
          custom: "佐藤健太, 丸の内 1-9-1",
          text: "【注文・返品受付メモ #2026-8841】\nお客様名: 佐藤健太\n電話番号: +81-90-2345-6789 / 連絡先: 010-3456-7890\nメール: kenta.sato@example.jp\n配送先: 東京都千代田区丸の内 1-9-1\n返金口座: 110-482-930124\n決済カード: 4532-8910-2345-6789\n備考: 完了後に kenta.sato@example.jp へ案内メール送信。"
        },
        ai: {
          mode: "tag",
          custom: "鈴木美咲, 青空リテール",
          text: "以下の商談メモを3つの要点に要約してください：\n- 担当者: 鈴木美咲（青空リテール）\n- メール: misaki.suzuki@aozoraretail.jp / 電話: +1 (415) 890-4321\n- 弊社担当: support.lead@ourteam.io\n- 鈴木美咲様より社内IP 203.241.18.92 の許可および口座 3333-04-8912345 の確認依頼あり。"
        },
        hr: {
          mode: "partial",
          custom: "高橋翔太",
          text: "入社手続き確認票\n氏名: 高橋翔太\n識別番号: 920815-1234567 / 123-45-6789\n電話番号: (312) 555-0194\n個人メール: shota.takahashi92@mailhost.org\n給与振込口座: 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 AUTH_LOGIN user=admin.ops@corpnet.io ip=198.51.100.44\n2026-12-18 09:15:03 PAYMENT_RETRY card=4532-8910-2345-6789 phone=010-9876-5432\n2026-12-18 09:16:10 IPV6_SESSION ip=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    pt: {
      lblPresets: "Exemplos rápidos:",
      sampleCs: "Pedido e atendimento",
      sampleAi: "Limpeza para IA",
      sampleHr: "RH e folha salarial",
      sampleLog: "Registro de acesso e pagamento",
      lblMode: "Estilo de mascaramento",
      modePartial: "Parcial (010-****-5678)",
      modeTag: "Tags para IA ([EMAIL_1])",
      modeFull: "Ocultação total (********)",
      lblMaskChar: "Símbolo da máscara",
      charAsterisk: "* Asterisco",
      charDot: "• Ponto",
      charBlock: "█ Bloco",
      charX: "X Letra",
      lblDetectTypes: "Dados para detectar e ocultar",
      btnSelectAll: "Marcar tudo",
      btnSelectNone: "Desmarcar tudo",
      typePhone: "Telefones e celulares",
      typeEmail: "Endereços de e-mail",
      typeId: "Documento / ID / SSN",
      typeCard: "Cartões de crédito/débito",
      typeAccount: "Contas bancárias",
      typeIp: "Endereços IP (IPv4/v6)",
      typeCustom: "Palavra personalizada",
      lblCustomWords: "Nomes / empresas / endereços extras para ocultar (separados por vírgula)",
      phCustomWords: "ex.: Mariana Silva, Grupo Atlântico, Av. Paulista 1000",
      hintPartial: "Mantém prefixos ou dígitos finais visíveis enquanto oculta os caracteres sensíveis do meio.",
      hintTag: "Substitui valores iguais por tags numeradas ([EMAIL_1], [PHONE_1]) mantendo o contexto em prompts de IA.",
      hintFull: "Substitui todos os caracteres do item detectado pelo símbolo selecionado.",
      lblInput: "Texto original",
      lblOutput: "Resultado mascarado",
      phInput: "Cole mensagens de clientes, atas de reunião, chamados de suporte ou documentos aqui...",
      phOutput: "O texto protegido aparecerá aqui automaticamente.",
      unitChars: "{n} caract.",
      unitMasked: "{n} ocultados",
      btnCopyResult: "Copiar texto mascarado",
      btnDownloadTxt: "Baixar .txt",
      statTotal: "Total mascarado",
      statContact: "Telefones e e-mails",
      statFinance: "Cartões e contas",
      statId: "IDs e endereços IP",
      statCustom: "Palavras próprias",
      tableTitle: "Resumo dos itens detectados e mascarados",
      optShowOriginal: "Mostrar valores originais",
      optIncludeHeader: "Incluir linha de cabeçalho",
      btnCopyTable: "Copiar tabela (texto)",
      colCategory: "Categoria",
      colMasked: "Resultado mascarado",
      colOriginal: "Valor original",
      colCount: "Ocorrências",
      emptyTable: "Nenhum dado pessoal detectado ainda. Cole um texto acima ou clique em um exemplo rápido.",
      privacyNote: "🔒 Todo o processamento acontece exclusivamente no seu navegador; nada é enviado ou salvo externamente.",
      msgCopiedText: "Texto mascarado copiado para a área de transferência!",
      msgCopiedTable: "Tabela copiada como texto simples!",
      msgDownloaded: "Arquivo masked-output.txt baixado!",
      msgEmptyCopy: "Nada para copiar ainda.",
      samples: {
        cs: {
          mode: "partial",
          custom: "Mariana Silva, Av. Paulista 1000",
          text: "[Chamado de Pedido #2026-8841]\nCliente: Mariana Silva\nTelefone: +1 (555) 234-5678 / Celular: 010-3456-7890\nE-mail: mariana.silva@example.com\nEndereço: Av. Paulista 1000, Conj. 42\nConta reembolso: 110-482-930124\nCartão: 4532-8910-2345-6789\nNota: Enviar comprovante para mariana.silva@example.com."
        },
        ai: {
          mode: "tag",
          custom: "Rafael Costa, Horizon Retail",
          text: "Resuma esta reunião com o cliente:\n- Contato: Rafael Costa (Horizon Retail)\n- E-mail: rafael.costa@horizonretail.co / Tel: +1 (415) 890-4321\n- Retorno enviado por support.lead@ourteam.io\n- Rafael Costa pediu liberação do IP 203.241.18.92 e conferência da conta 3333-04-8912345."
        },
        hr: {
          mode: "partial",
          custom: "Lucas Oliveira",
          text: "Conferência de Admissão\nNome: Lucas Oliveira\nRegistro ID: 123-45-6789 / 920815-1234567\nTelefone: (312) 555-0194\nE-mail: lucas.oliveira92@mailhost.org\nConta salário: 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 AUTH_LOGIN user=admin.ops@corpnet.io ip=198.51.100.44\n2026-12-18 09:15:03 PAYMENT_RETRY card=4532-8910-2345-6789 phone=010-9876-5432\n2026-12-18 09:16:10 IPV6_SESSION ip=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    },
    de: {
      lblPresets: "Schnellbeispiele:",
      sampleCs: "Bestellung & Support",
      sampleAi: "KI-Prompt-Anonymisierung",
      sampleHr: "Personal & Gehalt",
      sampleLog: "Zugriffs- & Zahlungsprotokoll",
      lblMode: "Maskierungsmodus",
      modePartial: "Teilmaskierung (010-****-5678)",
      modeTag: "KI-Platzhalter ([EMAIL_1])",
      modeFull: "Vollständig verbergen (********)",
      lblMaskChar: "Maskensymbol",
      charAsterisk: "* Sternchen",
      charDot: "• Punkt",
      charBlock: "█ Block",
      charX: "X Buchstabe",
      lblDetectTypes: "Zu erkennende & maskierende Daten",
      btnSelectAll: "Alle auswählen",
      btnSelectNone: "Alle abwählen",
      typePhone: "Telefon- & Mobilnummern",
      typeEmail: "E-Mail-Adressen",
      typeId: "Ausweis- / ID-Nummern",
      typeCard: "Kredit- & Debitkarten",
      typeAccount: "Bankkontonummern",
      typeIp: "IP-Adressen (IPv4/v6)",
      typeCustom: "Eigenes Stichwort",
      lblCustomWords: "Zusätzliche Namen / Firmen / Adressen maskieren (kommagetrennt)",
      phCustomWords: "z. B. Lukas Weber, Nordlicht GmbH, Hauptstraße 28",
      hintPartial: "Lässt Präfix oder Endziffern erkennbar und verbirgt sensible mittlere Zeichen.",
      hintTag: "Ersetzt gleiche Werte konsistent durch Tags ([EMAIL_1], [PHONE_1]) – ideal für KI-Prompts.",
      hintFull: "Ersetzt jedes Zeichen des erkannten Eintrags vollständig durch das gewählte Symbol.",
      lblInput: "Originaltext",
      lblOutput: "Maskiertes Ergebnis",
      phInput: "Kundennachrichten, Gesprächsnotizen, Support-Tickets oder Dokumente hier einfügen...",
      phOutput: "Der geschwärzte Text erscheint hier automatisch.",
      unitChars: "{n} Zeichen",
      unitMasked: "{n} maskiert",
      btnCopyResult: "Maskierten Text kopieren",
      btnDownloadTxt: ".txt herunterladen",
      statTotal: "Gesamt maskiert",
      statContact: "Telefon & E-Mail",
      statFinance: "Karten & Konten",
      statId: "IDs & IP-Adressen",
      statCustom: "Eigene Wörter",
      tableTitle: "Übersicht erkannter & maskierter Einträge",
      optShowOriginal: "Originalwerte anzeigen",
      optIncludeHeader: "Kopfzeile einschließen",
      btnCopyTable: "Tabelle kopieren (Text)",
      colCategory: "Kategorie",
      colMasked: "Maskiertes Ergebnis",
      colOriginal: "Originalwert",
      colCount: "Anzahl",
      emptyTable: "Noch keine personenbezogenen Daten erkannt. Text oben einfügen oder Schnellbeispiel wählen.",
      privacyNote: "🔒 Alle Zeichen werden ausschließlich lokal in Ihrem Browser verarbeitet – nichts wird übertragen.",
      msgCopiedText: "Maskierter Text in die Zwischenablage kopiert!",
      msgCopiedTable: "Übersichtstabelle als reiner Text kopiert!",
      msgDownloaded: "masked-output.txt heruntergeladen!",
      msgEmptyCopy: "Noch kein Inhalt zum Kopieren vorhanden.",
      samples: {
        cs: {
          mode: "partial",
          custom: "Lukas Weber, Hauptstraße 28",
          text: "[Support-Ticket #2026-8841]\nKunde: Lukas Weber\nTelefon: +1 (555) 234-5678 / Mobil: 010-3456-7890\nE-Mail: lukas.weber@example.com\nLieferadresse: Hauptstraße 28, Top 4\nErstattungskonto: 110-482-930124\nKarte: 4532-8910-2345-6789\nHinweis: Rechnungskopie bitte an lukas.weber@example.com senden."
        },
        ai: {
          mode: "tag",
          custom: "Hannah Fischer, Horizon Retail",
          text: "Bitte fasse dieses Kundengespräch kurz zusammen:\n- Kontakt: Hannah Fischer (Horizon Retail)\n- E-Mail: hannah.fischer@horizonretail.co / Tel.: +1 (415) 890-4321\n- Rückmeldung durch support.lead@ourteam.io\n- Hannah Fischer bat um Freigabe der Büro-IP 203.241.18.92 und Prüfung von Konto 3333-04-8912345."
        },
        hr: {
          mode: "partial",
          custom: "Jonas Becker",
          text: "Personalbogen Prüfung\nName: Jonas Becker\nID-Nummer: 123-45-6789 / 920815-1234567\nTelefon: (312) 555-0194\nE-Mail: jonas.becker92@mailhost.org\nGehaltskonto: 1002-745-890123"
        },
        log: {
          mode: "full",
          custom: "",
          text: "2026-12-18 09:14:22 AUTH_LOGIN user=admin.ops@corpnet.io ip=198.51.100.44\n2026-12-18 09:15:03 PAYMENT_RETRY card=4532-8910-2345-6789 phone=010-9876-5432\n2026-12-18 09:16:10 IPV6_SESSION ip=2001:0db8:85a3:0000:0000:8a2e:0370:7334"
        }
      }
    }
  };

  /* =========================================
   * 3. Interactive UI Controller
   * ========================================= */

  const state = {
    mode: "partial",
    maskChar: "*",
    activeSample: "cs",
    userEdited: false
  };

  const elInput = document.getElementById("pm-input");
  const elOutput = document.getElementById("pm-output");
  const elCustom = document.getElementById("pm-custom-words");
  const elInCount = document.getElementById("pm-in-count");
  const elOutCount = document.getElementById("pm-out-count");
  const elModeHint = document.getElementById("pm-mode-hint");
  const elCharGroup = document.getElementById("pm-char-group");
  const elStatus = document.getElementById("pm-status");
  const elTableBody = document.getElementById("pm-table-body");
  const elColOrig = document.getElementById("pm-col-orig");
  const elShowOriginal = document.getElementById("pm-show-original");
  const elIncludeHeader = document.getElementById("pm-include-header");

  let lastResult = null;
  let statusTimer = null;

  function getLang() {
    if (window.MiniToolkitI18n && typeof window.MiniToolkitI18n.getLang === "function") {
      return window.MiniToolkitI18n.getLang();
    }
    return "en";
  }

  function dict() {
    return I18N[getLang()] || I18N.en;
  }

  function getCategoryNames(t) {
    return {
      phone: t.typePhone,
      email: t.typeEmail,
      idNumber: t.typeId,
      card: t.typeCard,
      account: t.typeAccount,
      ip: t.typeIp,
      custom: t.typeCustom
    };
  }

  function showStatus(msg, isError) {
    if (!elStatus) return;
    elStatus.textContent = msg;
    elStatus.className = "status-bar show " + (isError ? "error" : "success");
    if (statusTimer) clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      elStatus.className = "status-bar";
    }, 2600);
  }

  function copyPlainText(text, okMsg) {
    const t = dict();
    if (!text) {
      showStatus(t.msgEmptyCopy, true);
      return;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        () => showStatus(okMsg, false),
        () => fallbackCopy(text, okMsg)
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showStatus(okMsg, false);
    } catch {
      showStatus("Copy failed", true);
    }
    document.body.removeChild(ta);
  }

  function getEnabledCategories() {
    const enabled = [];
    document.querySelectorAll("#pm-type-checks input[data-type]").forEach((chk) => {
      if (chk.checked) enabled.push(chk.getAttribute("data-type"));
    });
    return enabled;
  }

  function syncModeButtons() {
    const t = dict();
    document.querySelectorAll("#pm-mode-pills .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
    document.querySelectorAll("#pm-char-pills .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.char === state.maskChar);
    });
    if (elCharGroup) {
      elCharGroup.style.opacity = state.mode === "tag" ? "0.48" : "1";
    }
    if (elModeHint) {
      if (state.mode === "tag") elModeHint.textContent = t.hintTag;
      else if (state.mode === "full") elModeHint.textContent = t.hintFull;
      else elModeHint.textContent = t.hintPartial;
    }
  }

  function renderAuditTable(result, t) {
    const showOrig = Boolean(elShowOriginal && elShowOriginal.checked);
    if (elColOrig) {
      elColOrig.hidden = !showOrig;
    }
    elTableBody.innerHTML = "";

    if (!result || result.summaryRows.length === 0) {
      const tr = document.createElement("tr");
      tr.className = "pm-empty-row";
      const td = document.createElement("td");
      td.colSpan = showOrig ? 5 : 4;
      td.textContent = t.emptyTable;
      tr.appendChild(td);
      elTableBody.appendChild(tr);
      return;
    }

    const catNames = getCategoryNames(t);
    result.summaryRows.forEach((row, idx) => {
      const tr = document.createElement("tr");

      const tdIdx = document.createElement("td");
      tdIdx.textContent = String(idx + 1);
      tr.appendChild(tdIdx);

      const tdCat = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "pm-type-badge";
      badge.textContent = catNames[row.category] || row.category;
      tdCat.appendChild(badge);
      tr.appendChild(tdCat);

      const tdMasked = document.createElement("td");
      tdMasked.className = "pm-mono-cell";
      tdMasked.textContent = row.masked;
      tr.appendChild(tdMasked);

      if (showOrig) {
        const tdOrig = document.createElement("td");
        tdOrig.className = "pm-mono-cell";
        tdOrig.textContent = row.original;
        tr.appendChild(tdOrig);
      }

      const tdCnt = document.createElement("td");
      tdCnt.textContent = String(row.count);
      tr.appendChild(tdCnt);

      elTableBody.appendChild(tr);
    });
  }

  function runMasking() {
    const t = dict();
    const rawText = elInput.value || "";
    const enabledCategories = getEnabledCategories();
    const customWords = parseCustomWords(elCustom.value || "");

    const res = maskText(rawText, {
      mode: state.mode,
      maskChar: state.maskChar,
      categories: enabledCategories,
      customWords
    });

    lastResult = res;
    elOutput.value = res.maskedText;

    const charLen = [...rawText].length;
    elInCount.textContent = t.unitChars.replace("{n}", charLen.toLocaleString());
    elOutCount.textContent = t.unitMasked.replace("{n}", res.counts.total.toLocaleString());

    document.getElementById("pm-stat-total").textContent = res.counts.total.toLocaleString();
    document.getElementById("pm-stat-contact").textContent = (res.counts.phone + res.counts.email).toLocaleString();
    document.getElementById("pm-stat-finance").textContent = (res.counts.card + res.counts.account).toLocaleString();
    document.getElementById("pm-stat-id").textContent = (res.counts.idNumber + res.counts.ip).toLocaleString();
    document.getElementById("pm-stat-custom").textContent = res.counts.custom.toLocaleString();

    renderAuditTable(res, t);
  }

  function loadSample(sampleKey, isUserClick) {
    const t = dict();
    const sample = (t.samples && t.samples[sampleKey]) || I18N.en.samples[sampleKey];
    if (!sample) return;

    state.activeSample = sampleKey;
    if (isUserClick) state.userEdited = false;

    state.mode = sample.mode || "partial";
    elCustom.value = sample.custom || "";
    elInput.value = sample.text || "";

    document.querySelectorAll("#pm-presets .cat-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sample === sampleKey);
    });

    syncModeButtons();
    runMasking();
  }

  function applyLanguage() {
    const t = dict();
    document.querySelectorAll("[data-tool-i18n]").forEach((el) => {
      const key = el.getAttribute("data-tool-i18n");
      if (t[key]) el.textContent = t[key];
    });

    if (elCustom) elCustom.placeholder = t.phCustomWords;
    if (elInput) elInput.placeholder = t.phInput;
    if (elOutput) elOutput.placeholder = t.phOutput;

    if (!state.userEdited && state.activeSample) {
      loadSample(state.activeSample, false);
    } else {
      syncModeButtons();
      runMasking();
    }
  }

  // Event Listeners
  document.querySelectorAll("#pm-presets .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#pm-type-checks input[data-type]").forEach((chk) => {
        chk.checked = true;
      });
      loadSample(btn.dataset.sample, true);
    });
  });

  document.querySelectorAll("#pm-mode-pills .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode || "partial";
      syncModeButtons();
      runMasking();
    });
  });

  document.querySelectorAll("#pm-char-pills .cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.maskChar = btn.dataset.char || "*";
      if (state.mode === "tag") {
        state.mode = "partial";
      }
      syncModeButtons();
      runMasking();
    });
  });

  document.querySelectorAll("#pm-type-checks input[data-type]").forEach((chk) => {
    chk.addEventListener("change", runMasking);
  });

  document.getElementById("pm-select-all").addEventListener("click", () => {
    document.querySelectorAll("#pm-type-checks input[data-type]").forEach((chk) => {
      chk.checked = true;
    });
    runMasking();
  });

  document.getElementById("pm-select-none").addEventListener("click", () => {
    document.querySelectorAll("#pm-type-checks input[data-type]").forEach((chk) => {
      chk.checked = false;
    });
    runMasking();
  });

  elInput.addEventListener("input", () => {
    state.userEdited = true;
    document.querySelectorAll("#pm-presets .cat-pill").forEach((btn) => btn.classList.remove("active"));
    runMasking();
  });

  elCustom.addEventListener("input", () => {
    state.userEdited = true;
    runMasking();
  });

  elShowOriginal.addEventListener("change", () => {
    renderAuditTable(lastResult, dict());
  });

  document.getElementById("pm-copy-btn").addEventListener("click", () => {
    const t = dict();
    copyPlainText(elOutput.value, t.msgCopiedText);
  });

  document.getElementById("pm-download-btn").addEventListener("click", () => {
    const t = dict();
    const content = elOutput.value || "";
    if (!content) {
      showStatus(t.msgEmptyCopy, true);
      return;
    }
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "masked-output.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showStatus(t.msgDownloaded, false);
  });

  document.getElementById("pm-clear-btn").addEventListener("click", () => {
    state.userEdited = true;
    state.activeSample = "";
    elInput.value = "";
    elCustom.value = "";
    document.querySelectorAll("#pm-presets .cat-pill").forEach((btn) => btn.classList.remove("active"));
    runMasking();
    elInput.focus();
  });

  document.getElementById("pm-reset-btn").addEventListener("click", () => {
    state.maskChar = "*";
    elShowOriginal.checked = false;
    elIncludeHeader.checked = false;
    document.querySelectorAll("#pm-type-checks input[data-type]").forEach((chk) => {
      chk.checked = true;
    });
    loadSample("cs", false);
  });

  document.getElementById("pm-copy-table-btn").addEventListener("click", () => {
    const t = dict();
    if (!lastResult || lastResult.summaryRows.length === 0) {
      showStatus(t.msgEmptyCopy, true);
      return;
    }
    const tableText = formatAuditTableText(lastResult.summaryRows, {
      includeHeader: elIncludeHeader.checked,
      showOriginal: elShowOriginal.checked,
      labels: t,
      categoryNames: getCategoryNames(t)
    });
    copyPlainText(tableText, t.msgCopiedTable);
  });

  window.addEventListener("mini-toolkit-lang-change", applyLanguage);
  applyLanguage();
})();
