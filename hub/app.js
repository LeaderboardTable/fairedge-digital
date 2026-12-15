const API_BASE = "https://hub-api.fairedge.digital/api";
const MANIFEST_URL = "https://fairedge.digital/hub/tonconnect-manifest.json";
const PACING_ORDER = ["paused", "slow", "normal", "fast"];

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#111827");
  tg.setBackgroundColor("#111827");
}

const I18N = {
  he: {
    avail_budget: "תקציב פרסום זמין",
    topup_btn: "+ טעינת תקציב",
    kpi_new: "לידים חדשים",
    kpi_progress: "בטיפול",
    kpi_total: "סה״כ פניות",
    tab_overview: "קמפיינים",
    tab_leads: "לידים",
    tab_finance: "פיננסים",
    sec_campaigns: "קמפיינים פעילים",
    sec_stats: "ביצועים ב-14 הימים האחרונים",
    sec_finance: "היסטוריית טעינות וקבלות",
    filter_all: "כל הסטטוסים",
    status_new: "חדש",
    status_in_progress: "בטיפול",
    status_qualified: "מתאים",
    status_won: "נסגרה עסקה",
    status_lost: "לא רלוונטי",
    status_active: "פעיל",
    status_paused: "מושהה",
    status_pending: "ממתין לתשלום",
    status_completed: "זוכה",
    pacing_title: "קצב חשיפות ופרסום",
    pace_paused: "⏸ מושהה",
    pace_slow: "🐢 מואט (-30%)",
    pace_normal: "⚡ רגיל (100%)",
    pace_fast: "🚀 מואץ (+50%)",
    pace_slower: "האט קצב",
    pace_faster: "הגבר קצב",
    toast_pace_updated: "קצב הפרסום עודכן והועבר למנהל",
    modal_title: "טעינת תקציב פרסום",
    modal_amount_label: "סכום לטעינה (₪ ILS)",
    pay_ton: "💎 תשלום דרך TON Connect",
    pay_assist: "💳 אשראי / העברה בנקאית (חשבונית Morning)",
    empty_campaigns: "אין קמפיינים פעילים כרגע",
    empty_stats: "הסטטיסטיקה היומית תופיע לאחר תחילת הקמפיין",
    empty_finance: "אין תנועות כספיות עדיין",
    empty_leads: "אין לידים בסינון שנבחר",
    spent_label: "הוצאה",
    code_label: "קוד",
    no_name: "ללא שם",
    no_phone: "לא צוין טלפון",
    service_default: "פנייה כללית",
    download_receipt: "📄 הורדת קבלה (Morning)",
    refresh_done: "הנתונים עודכנו",
    lead_updated: "סטטוס הליד עודכן",
    assist_sent: "הבקשה נשלחה למנהל FairEdge Digital",
    min_amount: "יש להזין סכום של לפחות 20 ₪",
    tx_sent: "התשלום נשלח! היתרה תתעדכן תוך ~15 שניות",
    tx_cancelled: "התשלום בוטל",
    no_access: "אין הרשאת גישה",
    stats_line: (imp, clk, leads) => `חשיפות: ${imp} · קליקים: ${clk} · לידים: ${leads}`,
  },
  ru: {
    avail_budget: "Доступный рекламный бюджет",
    topup_btn: "+ Пополнить бюджет",
    kpi_new: "Новые лиды",
    kpi_progress: "В работе",
    kpi_total: "Всего заявок",
    tab_overview: "Кампании",
    tab_leads: "Лиды",
    tab_finance: "Финансы",
    sec_campaigns: "Активные кампании",
    sec_stats: "Динамика за 14 дней",
    sec_finance: "История пополнений и квитанции",
    filter_all: "Все статусы",
    status_new: "Новый",
    status_in_progress: "В работе",
    status_qualified: "Квалифицирован",
    status_won: "Сделка",
    status_lost: "Отказ",
    status_active: "Активна",
    status_paused: "Пауза",
    status_pending: "Ожидает оплаты",
    status_completed: "Зачислено",
    pacing_title: "Темп открутки рекламы",
    pace_paused: "⏸ Пауза",
    pace_slow: "🐢 Сниженный (-30%)",
    pace_normal: "⚡ Стандартный (100%)",
    pace_fast: "🚀 Ускоренный (+50%)",
    pace_slower: "Уменьшить темп",
    pace_faster: "Увеличить темп",
    toast_pace_updated: "Темп открутки обновлён, менеджер уведомлён",
    modal_title: "Пополнение рекламного бюджета",
    modal_amount_label: "Сумма пополнения (₪ ILS)",
    pay_ton: "💎 Оплатить через TON Connect",
    pay_assist: "💳 Картой / переводом (счёт Morning)",
    empty_campaigns: "Активных кампаний пока нет",
    empty_stats: "Статистика по дням появится после запуска трафика",
    empty_finance: "Финансовых операций пока нет",
    empty_leads: "Заявок по выбранному фильтру нет",
    spent_label: "Расход",
    code_label: "Код",
    no_name: "Без имени",
    no_phone: "Телефон не указан",
    service_default: "Услуга",
    download_receipt: "📄 Скачать квитанцию Morning",
    refresh_done: "Данные обновлены",
    lead_updated: "Статус лида обновлён",
    assist_sent: "Запрос отправлен менеджеру FairEdge Digital",
    min_amount: "Укажите сумму от 20 ₪",
    tx_sent: "Перевод отправлен! Баланс зачислится через ~15 сек",
    tx_cancelled: "Платёж отменён",
    no_access: "Нет доступа",
    stats_line: (imp, clk, leads) => `Показы: ${imp} · Клики: ${clk} · Лиды: ${leads}`,
  },
  en: {
    avail_budget: "Available Ad Budget",
    topup_btn: "+ Top Up Budget",
    kpi_new: "New Leads",
    kpi_progress: "In Progress",
    kpi_total: "Total Leads",
    tab_overview: "Campaigns",
    tab_leads: "Leads",
    tab_finance: "Finance",
    sec_campaigns: "Active Campaigns",
    sec_stats: "14-Day Performance",
    sec_finance: "Top-Ups & Invoices",
    filter_all: "All Statuses",
    status_new: "New",
    status_in_progress: "In Progress",
    status_qualified: "Qualified",
    status_won: "Deal Won",
    status_lost: "Lost",
    status_active: "Active",
    status_paused: "Paused",
    status_pending: "Pending",
    status_completed: "Completed",
    pacing_title: "Ad Spend Pace",
    pace_paused: "⏸ Paused",
    pace_slow: "🐢 Reduced (-30%)",
    pace_normal: "⚡ Standard (100%)",
    pace_fast: "🚀 Boosted (+50%)",
    pace_slower: "Decrease Pace",
    pace_faster: "Increase Pace",
    toast_pace_updated: "Ad pace updated & manager notified",
    modal_title: "Top Up Ad Budget",
    modal_amount_label: "Top-up amount (₪ ILS)",
    pay_ton: "💎 Pay via TON Connect",
    pay_assist: "💳 Card / Bank Transfer (Morning Invoice)",
    empty_campaigns: "No active campaigns yet",
    empty_stats: "Daily stats will appear once traffic starts",
    empty_finance: "No financial transactions yet",
    empty_leads: "No leads match the selected filter",
    spent_label: "Spent",
    code_label: "Ref",
    no_name: "Unnamed",
    no_phone: "No phone",
    service_default: "General inquiry",
    download_receipt: "📄 Download Morning Invoice",
    refresh_done: "Data refreshed",
    lead_updated: "Lead status updated",
    assist_sent: "Request sent to FairEdge Digital manager",
    min_amount: "Minimum amount is 20 ₪",
    tx_sent: "Transfer sent! Balance updates in ~15 sec",
    tx_cancelled: "Payment cancelled",
    no_access: "Access denied",
    stats_line: (imp, clk, leads) => `Impressions: ${imp} · Clicks: ${clk} · Leads: ${leads}`,
  },
};

function detectInitialLang() {
  const saved = localStorage.getItem("fe_hub_lang");
  if (saved && I18N[saved]) return saved;
  const tgCode = (tg?.initDataUnsafe?.user?.language_code || "").toLowerCase();
  if (tgCode.startsWith("he") || tgCode.startsWith("iw")) return "he";
  if (tgCode.startsWith("ru")) return "ru";
  return "en";
}

let currentLang = detectInitialLang();
let lastDashboardData = null;

function t(key) {
  return I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
}

function applyLanguage(lang, rerender = true) {
  currentLang = I18N[lang] ? lang : "en";
  localStorage.setItem("fe_hub_lang", currentLang);

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "he" ? "rtl" : "ltr";

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (typeof I18N[currentLang][key] === "string") {
      el.textContent = I18N[currentLang][key];
    }
  });

  if (rerender && lastDashboardData) {
    renderCampaigns(lastDashboardData.campaigns || []);
    renderDailyStats(lastDashboardData.daily_stats || []);
    renderTransactions(lastDashboardData.transactions || []);
    if (document.getElementById("tab-leads").classList.contains("active")) {
      loadLeads();
    }
  }
}

const tonConnectUI = new TON_CONNECT_UI.TonConnectUI({
  manifestUrl: MANIFEST_URL,
  buttonRootId: "ton-connect-btn",
});

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.style.display = "block";
  setTimeout(() => {
    el.style.display = "none";
  }, 3500);
}

async function apiRequest(path, options = {}) {
  const initData = tg?.initData || "";
  const headers = {
    "Content-Type": "application/json",
    "X-Telegram-Init-Data": initData,
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `API Error (${res.status})`);
  }
  return res.json();
}

function encodeCommentPayloadBase64(comment) {
  const textBytes = new TextEncoder().encode(comment);
  const dataLen = 4 + textBytes.length;
  const cellBytes = new Uint8Array(2 + dataLen);
  cellBytes[0] = 0x00;
  cellBytes[1] = dataLen * 2;
  cellBytes.set(textBytes, 6);

  const header = new Uint8Array([
    0xb5, 0xee, 0x9c, 0x72,
    0x41, 0x01, 0x01, 0x01, 0x00,
    cellBytes.length,
    0x00,
  ]);

  const body = new Uint8Array(header.length + cellBytes.length);
  body.set(header, 0);
  body.set(cellBytes, header.length);

  let crc = 0xffffffff;
  for (let i = 0; i < body.length; i++) {
    crc ^= body[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc & 1) ? (0x82f63b78 ^ (crc >>> 1)) : (crc >>> 1);
    }
  }
  crc = (crc ^ 0xffffffff) >>> 0;

  const full = new Uint8Array(body.length + 4);
  full.set(body, 0);
  full[body.length] = crc & 0xff;
  full[body.length + 1] = (crc >>> 8) & 0xff;
  full[body.length + 2] = (crc >>> 16) & 0xff;
  full[body.length + 3] = (crc >>> 24) & 0xff;

  let binary = "";
  for (let i = 0; i < full.length; i++) {
    binary += String.fromCharCode(full[i]);
  }
  return btoa(binary);
}

async function loadDashboard() {
  try {
    const data = await apiRequest("/me/dashboard");
    lastDashboardData = data;
    document.getElementById("company-name").textContent = data.client.company_name;
    document.getElementById("balance-ils").textContent = `${data.client.balance_ils.toFixed(2)} ₪`;

    const summary = data.leads_summary || {};
    const total = Object.values(summary).reduce((a, b) => a + b, 0);
    document.getElementById("kpi-new").textContent = summary.new || 0;
    document.getElementById("kpi-progress").textContent = summary.in_progress || 0;
    document.getElementById("kpi-total").textContent = total;

    renderCampaigns(data.campaigns || []);
    renderDailyStats(data.daily_stats || []);
    renderTransactions(data.transactions || []);
  } catch (err) {
    document.getElementById("company-name").textContent = t("no_access");
    showToast(err.message);
  }
}

function renderCampaigns(campaigns) {
  const container = document.getElementById("campaigns-list");
  if (!campaigns.length) {
    container.innerHTML = `<div class="card empty-state">${t("empty_campaigns")}</div>`;
    return;
  }

  container.innerHTML = campaigns.map((c) => {
    const alloc = Number(c.budget_allocated_ils || 0);
    const spent = Number(c.budget_spent_ils || 0);
    const pct = alloc > 0 ? Math.min(100, Math.round((spent / alloc) * 100)) : 0;
    const mode = PACING_ORDER.includes(c.pacing_mode) ? c.pacing_mode : "normal";
    const idx = PACING_ORDER.indexOf(mode);

    return `
      <div class="card">
        <div class="card-row">
          <div>
            <div class="card-title">${c.title}</div>
            <div class="card-sub">${t("spent_label")}: ${spent.toFixed(2)} ₪ ${alloc > 0 ? `/ ${alloc.toFixed(0)} ₪` : ""}</div>
          </div>
          <span class="status-pill status-${c.status}">${t("status_" + c.status)}</span>
        </div>
        ${alloc > 0 ? `<div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>` : ""}

        <div class="pacing-box">
          <div class="pacing-header">
            <span class="pacing-label">${t("pacing_title")}</span>
            <span class="pacing-current">${t("pace_" + mode)}</span>
          </div>
          <div class="pacing-controls">
            <button type="button" class="pace-step-btn" onclick="stepPacing(${c.id}, '${mode}', -1)" ${idx <= 0 ? "disabled" : ""}>
              − ${t("pace_slower")}
            </button>
            <button type="button" class="pace-step-btn boost" onclick="stepPacing(${c.id}, '${mode}', 1)" ${idx >= PACING_ORDER.length - 1 ? "disabled" : ""}>
              + ${t("pace_faster")}
            </button>
          </div>
          <div class="pacing-pills">
            <button type="button" class="pace-pill ${mode === "paused" ? "active" : ""}" onclick="setCampaignPacing(${c.id}, 'paused')">⏸</button>
            <button type="button" class="pace-pill ${mode === "slow" ? "active" : ""}" onclick="setCampaignPacing(${c.id}, 'slow')">-30%</button>
            <button type="button" class="pace-pill ${mode === "normal" ? "active" : ""}" onclick="setCampaignPacing(${c.id}, 'normal')">100%</button>
            <button type="button" class="pace-pill ${mode === "fast" ? "active" : ""}" onclick="setCampaignPacing(${c.id}, 'fast')">+50%</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

window.stepPacing = function (campaignId, currentMode, delta) {
  const idx = PACING_ORDER.indexOf(currentMode);
  const nextIdx = idx + delta;
  if (nextIdx >= 0 && nextIdx < PACING_ORDER.length) {
    window.setCampaignPacing(campaignId, PACING_ORDER[nextIdx]);
  }
};

window.setCampaignPacing = async function (campaignId, newMode) {
  try {
    await apiRequest(`/me/campaigns/${campaignId}/pacing`, {
      method: "PATCH",
      body: JSON.stringify({ pacing_mode: newMode }),
    });
    showToast(t("toast_pace_updated"));
    loadDashboard();
  } catch (err) {
    showToast(err.message);
  }
};

function renderDailyStats(stats) {
  const container = document.getElementById("stats-list");
  if (!stats.length) {
    container.innerHTML = `<div class="card empty-state">${t("empty_stats")}</div>`;
    return;
  }

  container.innerHTML = stats.slice().reverse().map((s) => `
    <div class="card">
      <div class="card-row">
        <div>
          <div class="card-title">${s.stat_date}</div>
          <div class="card-sub">${I18N[currentLang].stats_line(s.impressions, s.clicks, s.leads_count)}</div>
        </div>
        <div class="card-title" style="color: var(--emerald-main); direction: ltr;">${Number(s.spend_ils).toFixed(2)} ₪</div>
      </div>
    </div>
  `).join("");
}

function renderTransactions(txs) {
  const container = document.getElementById("transactions-list");
  if (!txs.length) {
    container.innerHTML = `<div class="card empty-state">${t("empty_finance")}</div>`;
    return;
  }

  container.innerHTML = txs.map((tx) => `
    <div class="card">
      <div class="card-row">
        <div>
          <div class="card-title" style="direction:ltr; text-align:start;">+${Number(tx.amount_ils).toFixed(2)} ₪ ${tx.amount_ton ? `(${tx.amount_ton} TON)` : ""}</div>
          <div class="card-sub">${tx.created_at} ${tx.payment_memo ? `· ${t("code_label")}: ${tx.payment_memo}` : ""}</div>
          ${tx.morning_doc_url ? `<a class="doc-link" href="${tx.morning_doc_url}" target="_blank">${t("download_receipt")}</a>` : ""}
        </div>
        <span class="status-pill status-${tx.status}">${t("status_" + tx.status)}</span>
      </div>
    </div>
  `).join("");
}

async function loadLeads() {
  const statusFilter = document.getElementById("lead-status-filter").value;
  const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : "";
  const container = document.getElementById("leads-list");

  try {
    const data = await apiRequest(`/me/leads${query}`);
    const items = data.items || [];
    if (!items.length) {
      container.innerHTML = `<div class="card empty-state">${t("empty_leads")}</div>`;
      return;
    }

    container.innerHTML = items.map((l) => {
      const quizHtml = l.quiz_answers
        ? `<div class="quiz-box">${Object.entries(l.quiz_answers).map(([k, v]) => `<div><b>${k}:</b> ${v}</div>`).join("")}</div>`
        : "";
      return `
        <div class="card">
          <div class="card-row">
            <div>
              <div class="card-title">${l.lead_name || t("no_name")} ${l.lead_username ? `(@${l.lead_username})` : ""}</div>
              <div class="card-sub">📞 ${l.lead_phone || t("no_phone")} · ${l.service_interest || t("service_default")}</div>
            </div>
            <span class="status-pill status-${l.status}">${t("status_" + l.status)}</span>
          </div>
          ${quizHtml}
          <div class="lead-controls">
            <select onchange="updateLeadStatus(${l.id}, this.value)">
              <option value="new" ${l.status === "new" ? "selected" : ""}>${t("status_new")}</option>
              <option value="in_progress" ${l.status === "in_progress" ? "selected" : ""}>${t("status_in_progress")}</option>
              <option value="qualified" ${l.status === "qualified" ? "selected" : ""}>${t("status_qualified")}</option>
              <option value="won" ${l.status === "won" ? "selected" : ""}>${t("status_won")}</option>
              <option value="lost" ${l.status === "lost" ? "selected" : ""}>${t("status_lost")}</option>
            </select>
          </div>
        </div>
      `;
    }).join("");
  } catch (err) {
    showToast(err.message);
  }
}

window.updateLeadStatus = async function (leadId, newStatus) {
  try {
    await apiRequest(`/me/leads/${leadId}`, {
      method: "PATCH",
      body: JSON.stringify({ status: newStatus }),
    });
    showToast(t("lead_updated"));
    loadDashboard();
  } catch (err) {
    showToast(err.message);
  }
};

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    if (btn.dataset.tab === "leads") loadLeads();
  });
});

document.getElementById("lead-status-filter").addEventListener("change", loadLeads);
document.getElementById("refresh-btn").addEventListener("click", () => {
  loadDashboard();
  if (document.getElementById("tab-leads").classList.contains("active")) loadLeads();
  showToast(t("refresh_done"));
});

const modal = document.getElementById("topup-modal");
const amountInput = document.getElementById("topup-amount-input");

document.getElementById("open-topup-btn").addEventListener("click", () => modal.classList.add("open"));
document.getElementById("close-topup-btn").addEventListener("click", () => modal.classList.remove("open"));

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    amountInput.value = btn.dataset.amount;
  });
});

document.getElementById("pay-ton-btn").addEventListener("click", async () => {
  const amountIls = Number(amountInput.value);
  if (!amountIls || amountIls < 20) {
    showToast(t("min_amount"));
    return;
  }

  try {
    if (!tonConnectUI.connected) {
      await tonConnectUI.openModal();
      return;
    }

    const invoice = await apiRequest("/payments/ton/init", {
      method: "POST",
      body: JSON.stringify({ amount_ils: amountIls }),
    });

    const tx = {
      validUntil: Math.floor(Date.now() / 1000) + 600,
      messages: [
        {
          address: invoice.recipient_wallet,
          amount: invoice.amount_nanoton,
          payload: encodeCommentPayloadBase64(invoice.payment_memo),
        },
      ],
    };

    await tonConnectUI.sendTransaction(tx);
    modal.classList.remove("open");
    showToast(`${t("tx_sent")} (${invoice.payment_memo})`);
    setTimeout(loadDashboard, 16000);
  } catch (err) {
    showToast(err.message || t("tx_cancelled"));
  }
});

document.getElementById("pay-assist-btn").addEventListener("click", async () => {
  const amountIls = Number(amountInput.value) || null;
  try {
    await apiRequest("/payments/ton/assist", {
      method: "POST",
      body: JSON.stringify({
        preferred_method: "credit_card",
        amount_ils: amountIls,
        comment: `Payment assist (${currentLang.toUpperCase()})`,
      }),
    });
    modal.classList.remove("open");
    showToast(t("assist_sent"));
  } catch (err) {
    showToast(err.message);
  }
});

applyLanguage(currentLang, false);
loadDashboard();
