const API_BASE = "https://hub-api.fairedge.digital/api";
const MANIFEST_URL = "https://fairedge.digital/hub/tonconnect-manifest.json";
const PACING_ORDER = ["paused", "slow", "normal", "fast"];
const PACING_RU = { paused: "⏸ Пауза", slow: "🐢 -30%", normal: "⚡ 100%", fast: "🚀 +50%" };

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
    status_failed: "נכשל",
    pacing_title: "קצב חשיפות ופרסום",
    pace_paused: "⏸ מושהה",
    pace_slow: "🐢 מואט (-30%)",
    pace_normal: "⚡ רגיל (100%)",
    pace_fast: "🚀 מואץ (+50%)",
    pace_slower: "האט קצב",
    pace_faster: "הגבר קצב",
    toast_pace_updated: "קצב הפרסום עודכן והועבר למנהל",
    modal_title: "טעינת תקציב פרסום",
    modal_upgrade_title: "שדרוג חבילה",
    modal_renew_title: "חידוש חבילה חודשית",
    modal_amount_label: "סכום לטעינה (₪ ILS)",
    pay_ton: "💎 תשלום דרך TON Connect",
    pay_morning_title: "תשלום מאובטח דרך Morning / Grow (כולל קבלה):",
    pay_card: "💳 כרטיס אשראי",
    pay_assist: "💬 עזרה בתשלום / העברה בנקאית",
    empty_campaigns: "אין קמפיינים פעילים כרגע",
    empty_stats: "הסטטיסטיקה היומית תופיע לאחר תחילת הקמפיין",
    empty_finance: "אין תנועות כספיות עדיין",
    empty_leads: "אין לידים בסינון שנבחר",
    spent_label: "הוצאה",
    burn_label: "קצב משוער",
    per_day: "₪/יום",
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
    monthly_limit_label: "מגבלת תקציב חודשית",
    renew_btn: "🔄 חידוש חודש",
    upgrade_btn: (name, price) => `⬆️ שדרוג ל-${name} (+${price} ₪)`,
    cycle_left: (days, end) => `נותרו ${days} ימים (עד ${end})`,
    cycle_expired: "התקופה החודשית הסתיימה — מומלץ לחדש",
    btn_new_campaign: "+ קמפיין חדש",
    new_camp_label: "שם הקמפיין החדש",
    btn_create: "צור קמפיין",
    btn_cancel: "ביטול",
    camp_created: "הקמפיין נוצר בהצלחה!",
    camp_deleted: "הקמפיין הוסר",
    confirm_delete_camp: "למחוק את הקמפיין הזה?",
    reg_title: "פתיחת חשבון FairEdge Hub",
    reg_sub: "מלאו פרטים קצרים, בחרו חבילה והפעילו את הקמפיין הראשון תוך דקה.",
    reg_name_label: "שם מלא",
    reg_company_label: "שם העסק / החברה",
    reg_phone_label: "טלפון / וואטסאפ",
    reg_campaign_label: "שם הקמפיין הראשון",
    reg_plan_label: "בחירת חבילת ניהול",
    plan_basic_desc: "לתקציב פרסום עד 2,500 ₪ בחודש",
    plan_growth_desc: "לתקציב פרסום 2,500 – 6,000 ₪ בחודש",
    plan_scale_desc: "לתקציב פרסום עד 12,000 ₪ בחודש",
    reg_submit: "🚀 יצירת חשבון והפעלת קמפיין",
    reg_fill_all: "נא למלא שם, שם עסק ומספר טלפון תקין",
    reg_success: "החשבון נוצר בהצלחה! ברוכים הבאים",
    limit_reached_msg: (plan, limit) => `הגעת לתקרת התקציב של חבילת ${plan} (${limit} ₪/חודש). כדי להוסיף תקציב יש לשדרג חבילה.`,
    payment_success_toast: "✅ התשלום התקבל! היתרה והחבילה יתעדכנו תוך רגעים",
    payment_fail_toast: "התשלום לא הושלם",
    fixed_upgrade_summary: (name, price) => `שדרוג מיידי לחבילת <b>${name}</b> — לתשלום: <b>${price} ₪</b>`,
    fixed_renew_summary: (name, price) => `חידוש ניהול ל-30 יום (חבילת <b>${name}</b>) — לתשלום: <b>${price} ₪</b>`,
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
    status_completed: "Оплачено",
    status_failed: "Ошибка",
    pacing_title: "Темп открутки рекламы",
    pace_paused: "⏸ Пауза",
    pace_slow: "🐢 Сниженный (-30%)",
    pace_normal: "⚡ Стандартный (100%)",
    pace_fast: "🚀 Ускоренный (+50%)",
    pace_slower: "Уменьшить темп",
    pace_faster: "Увеличить темп",
    toast_pace_updated: "Темп открутки обновлён, менеджер уведомлён",
    modal_title: "Пополнение рекламного бюджета",
    modal_upgrade_title: "Апгрейд тарифа",
    modal_renew_title: "Продление тарифа на 30 дней",
    modal_amount_label: "Сумма пополнения (₪ ILS)",
    pay_ton: "💎 Оплатить через TON Connect",
    pay_morning_title: "Оплата через Morning / Grow (с квитанцией):",
    pay_card: "💳 Карта",
    pay_assist: "💬 Помощь с оплатой / банковский перевод",
    empty_campaigns: "Активных кампаний пока нет",
    empty_stats: "Статистика по дням появится после запуска трафика",
    empty_finance: "Финансовых операций пока нет",
    empty_leads: "Заявок по выбранному фильтру нет",
    spent_label: "Расход",
    burn_label: "Авто-темп",
    per_day: "₪/день",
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
    monthly_limit_label: "Месячный лимит бюджета",
    renew_btn: "🔄 Продлить месяц",
    upgrade_btn: (name, price) => `⬆️ Перейти на ${name} (+${price} ₪)`,
    cycle_left: (days, end) => `Осталось ${days} дн. (до ${end})`,
    cycle_expired: "Период завершён — продлите подписку",
    btn_new_campaign: "+ Кампания",
    new_camp_label: "Название новой кампании",
    btn_create: "Создать",
    btn_cancel: "Отмена",
    camp_created: "Кампания создана!",
    camp_deleted: "Кампания удалена",
    confirm_delete_camp: "Удалить эту кампанию?",
    reg_title: "Регистрация в FairEdge Hub",
    reg_sub: "Заполните данные компании, выберите тариф и запустите первую кампанию.",
    reg_name_label: "Ваше имя",
    reg_company_label: "Название компании / проекта",
    reg_phone_label: "Телефон / WhatsApp",
    reg_campaign_label: "Название первой кампании",
    reg_plan_label: "Выберите тариф",
    plan_basic_desc: "Рекламный бюджет до 2 500 ₪/мес",
    plan_growth_desc: "Рекламный бюджет 2 500 – 6 000 ₪/мес",
    plan_scale_desc: "Рекламный бюджет до 12 000 ₪/мес",
    reg_submit: "🚀 Создать кабинет и запустить кампанию",
    reg_fill_all: "Заполните имя, название компании и телефон",
    reg_success: "Кабинет создан! Добро пожаловать",
    limit_reached_msg: (plan, limit) => `Достигнут лимит бюджета тарифа ${plan} (${limit} ₪/мес). Чтобы пополнить дальше, перейдите на следующий тариф.`,
    payment_success_toast: "✅ Оплата прошла! Баланс и тариф обновятся в течение минуты",
    payment_fail_toast: "Оплата не завершена",
    fixed_upgrade_summary: (name, price) => `Переход на тариф <b>${name}</b> — к оплате: <b>${price} ₪</b>`,
    fixed_renew_summary: (name, price) => `Продление на 30 дней (тариф <b>${name}</b>) — к оплате: <b>${price} ₪</b>`,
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
    status_failed: "Failed",
    pacing_title: "Ad Spend Pace",
    pace_paused: "⏸ Paused",
    pace_slow: "🐢 Reduced (-30%)",
    pace_normal: "⚡ Standard (100%)",
    pace_fast: "🚀 Boosted (+50%)",
    pace_slower: "Decrease Pace",
    pace_faster: "Increase Pace",
    toast_pace_updated: "Ad pace updated & manager notified",
    modal_title: "Top Up Ad Budget",
    modal_upgrade_title: "Upgrade Plan",
    modal_renew_title: "Renew Monthly Plan",
    modal_amount_label: "Top-up amount (₪ ILS)",
    pay_ton: "💎 Pay via TON Connect",
    pay_morning_title: "Pay via Morning / Grow (Receipt included):",
    pay_card: "💳 Credit Card",
    pay_assist: "💬 Need help / Bank transfer",
    empty_campaigns: "No active campaigns yet",
    empty_stats: "Daily stats will appear once traffic starts",
    empty_finance: "No financial transactions yet",
    empty_leads: "No leads match the selected filter",
    spent_label: "Spent",
    burn_label: "Est. pace",
    per_day: "₪/day",
    code_label: "Ref",
    no_name: "Unnamed",
    no_phone: "No phone",
    service_default: "General inquiry",
    download_receipt: "📄 Download Morning Receipt",
    refresh_done: "Data refreshed",
    lead_updated: "Lead status updated",
    assist_sent: "Request sent to FairEdge Digital manager",
    min_amount: "Minimum amount is 20 ₪",
    tx_sent: "Transfer sent! Balance updates in ~15 sec",
    tx_cancelled: "Payment cancelled",
    no_access: "Access denied",
    monthly_limit_label: "Monthly budget limit",
    renew_btn: "🔄 Renew Plan",
    upgrade_btn: (name, price) => `⬆️ Upgrade to ${name} (+${price} ₪)`,
    cycle_left: (days, end) => `${days} days left (until ${end})`,
    cycle_expired: "Billing cycle ended — please renew",
    btn_new_campaign: "+ Campaign",
    new_camp_label: "New Campaign Name",
    btn_create: "Create",
    btn_cancel: "Cancel",
    camp_created: "Campaign created!",
    camp_deleted: "Campaign removed",
    confirm_delete_camp: "Delete this campaign?",
    reg_title: "Launch Your FairEdge Hub",
    reg_sub: "Enter your details, pick a plan, and launch your first Telegram Ads campaign.",
    reg_name_label: "Your Name",
    reg_company_label: "Company / Business Name",
    reg_phone_label: "Phone / WhatsApp",
    reg_campaign_label: "First Campaign Name",
    reg_plan_label: "Choose Your Plan",
    plan_basic_desc: "Ad budget up to 2,500 ₪/month",
    plan_growth_desc: "Ad budget 2,500 – 6,000 ₪/month",
    plan_scale_desc: "Ad budget up to 12,000 ₪/month",
    reg_submit: "🚀 Create Account & Start Campaign",
    reg_fill_all: "Please fill in your name, company name, and phone",
    reg_success: "Account created! Welcome to FairEdge Hub",
    limit_reached_msg: (plan, limit) => `Monthly budget limit reached for ${plan} (${limit} ₪/mo). Upgrade your plan to add more budget.`,
    payment_success_toast: "✅ Payment received! Updating your account...",
    payment_fail_toast: "Payment was not completed",
    fixed_upgrade_summary: (name, price) => `Upgrade to <b>${name}</b> plan — Total: <b>${price} ₪</b>`,
    fixed_renew_summary: (name, price) => `30-day renewal (<b>${name}</b> plan) — Total: <b>${price} ₪</b>`,
    stats_line: (imp, clk, leads) => `Impressions: ${imp} · Clicks: ${clk} · Leads: ${leads}`,
  },
};

function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[m]));
}

function nativeConfirm(message, onConfirm) {
  if (tg && typeof tg.showConfirm === "function") {
    try {
      tg.showConfirm(message, (ok) => { if (ok) onConfirm(); });
      return;
    } catch (_e) {}
  }
  if (window.confirm(message)) onConfirm();
}

window.copyText = function (text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(`Скопировано: ${text}`)).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
};

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); showToast(`Скопировано: ${text}`); } catch (_e) {}
  document.body.removeChild(ta);
}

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
let lastLeadsItems = null;
let selectedRegTariff = "basic";
let modalMode = "budget_topup";
let isPaymentBusy = false;

// Состояние админ-панели
let isAdminUser = false;
let isAdminViewOpen = false;
let isAdminBusy = false;
let adminOverviewData = null;
let adminFilter = "all";
const openAdminClientIds = new Set();
const campStatCurrency = {}; // campId -> 'TON' | 'ILS'

function t(key) {
  return I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
}

function rebuildLeadFilterOptions() {
  const sel = document.getElementById("lead-status-filter");
  if (!sel) return;
  const currentVal = sel.value || "";
  const opts = [
    ["", t("filter_all")],
    ["new", t("status_new")],
    ["in_progress", t("status_in_progress")],
    ["qualified", t("status_qualified")],
    ["won", t("status_won")],
    ["lost", t("status_lost")],
  ];
  sel.innerHTML = opts.map(([v, label]) => `<option value="${v}">${esc(label)}</option>`).join("");
  sel.value = currentVal;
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

  rebuildLeadFilterOptions();

  if (rerender && lastDashboardData) {
    renderClientHeader(lastDashboardData.client);
    renderCampaigns(lastDashboardData.campaigns || []);
    renderDailyStats(lastDashboardData.daily_stats || []);
    renderTransactions(lastDashboardData.transactions || []);
    if (lastLeadsItems !== null) renderLeads(lastLeadsItems);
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
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { el.style.display = "none"; }, 3800);
}

async function apiRequest(path, options = {}) {
  const initData = tg?.initData || "";
  const headers = {
    "Content-Type": "application/json",
    "X-Telegram-Init-Data": initData,
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers, cache: "no-store" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = typeof data.detail === "string" ? data.detail : (data.detail?.message || `API Error (${res.status})`);
    const err = new Error(detail);
    err.status = res.status;
    err.data = data.detail;
    throw err;
  }
  return data;
}

function encodeCommentPayloadBase64(comment) {
  const textBytes = new TextEncoder().encode(comment);
  const dataLen = 4 + textBytes.length;
  const cellBytes = new Uint8Array(2 + dataLen);
  cellBytes[0] = 0x00;
  cellBytes[1] = dataLen * 2;
  cellBytes.set(textBytes, 6);

  const header = new Uint8Array([
    0xb5, 0xee, 0x9c, 0x72, 0x41, 0x01, 0x01, 0x01, 0x00, cellBytes.length, 0x00,
  ]);
  const body = new Uint8Array(header.length + cellBytes.length);
  body.set(header, 0);
  body.set(cellBytes, header.length);

  let crc = 0xffffffff;
  for (let i = 0; i < body.length; i++) {
    crc ^= body[i];
    for (let j = 0; j < 8; j++) crc = (crc & 1) ? (0x82f63b78 ^ (crc >>> 1)) : (crc >>> 1);
  }
  crc = (crc ^ 0xffffffff) >>> 0;

  const full = new Uint8Array(body.length + 4);
  full.set(body, 0);
  full[body.length] = crc & 0xff;
  full[body.length + 1] = (crc >>> 8) & 0xff;
  full[body.length + 2] = (crc >>> 16) & 0xff;
  full[body.length + 3] = (crc >>> 24) & 0xff;

  let binary = "";
  for (let i = 0; i < full.length; i++) binary += String.fromCharCode(full[i]);
  return btoa(binary);
}

function showOnboardingScreen() {
  document.getElementById("main-app").classList.add("hidden");
  document.getElementById("admin-view").classList.add("hidden");
  document.getElementById("wallet-bar").classList.add("hidden");
  document.getElementById("onboarding-view").classList.remove("hidden");

  const u = tg?.initDataUnsafe?.user;
  const nameInput = document.getElementById("reg-fullname");
  if (u && !nameInput.value) {
    nameInput.value = [u.first_name, u.last_name].filter(Boolean).join(" ");
  }
}

function showMainApp() {
  document.getElementById("onboarding-view").classList.add("hidden");
  if (isAdminViewOpen) {
    document.getElementById("main-app").classList.add("hidden");
    document.getElementById("wallet-bar").classList.add("hidden");
    document.getElementById("admin-view").classList.remove("hidden");
  } else {
    document.getElementById("admin-view").classList.add("hidden");
    document.getElementById("main-app").classList.remove("hidden");
    document.getElementById("wallet-bar").classList.remove("hidden");
  }
}

function renderClientHeader(cl) {
  document.getElementById("company-name").textContent = cl.company_name;
  document.getElementById("balance-ils").textContent = `${Number(cl.balance_ils || 0).toFixed(2)} ₪`;
  document.getElementById("plan-badge").textContent = `${cl.tariff_name || "Basic"} · ${Number(cl.tariff_price_ils || 1200).toFixed(0)} ₪`;

  const cycleEl = document.getElementById("cycle-info");
  if (cl.days_left <= 0) {
    cycleEl.textContent = t("cycle_expired");
    cycleEl.style.color = "#f87171";
  } else {
    cycleEl.textContent = I18N[currentLang].cycle_left(cl.days_left, (cl.cycle_end || "—").slice(0, 10));
    cycleEl.style.color = "#cbd5e1";
  }

  const added = Number(cl.monthly_budget_added_ils || 0);
  const limit = Number(cl.monthly_budget_limit_ils || 2500);
  const pct = limit > 0 ? Math.min(100, Math.round((added / limit) * 100)) : 0;
  document.getElementById("limit-text").textContent = `${added.toFixed(0)} / ${limit.toFixed(0)} ₪`;
  document.getElementById("limit-fill").style.width = `${pct}%`;

  const upgBtn = document.getElementById("upgrade-plan-btn");
  if (cl.next_tariff && cl.upgrade_price_ils > 0) {
    upgBtn.textContent = I18N[currentLang].upgrade_btn(cl.next_tariff_name, cl.upgrade_price_ils);
    upgBtn.classList.remove("hidden");
  } else {
    upgBtn.classList.add("hidden");
  }
}

async function loadDashboard() {
  try {
    const data = await apiRequest("/me/dashboard");
    isAdminUser = Boolean(data.is_admin);
    const admBtn = document.getElementById("admin-toggle-btn");
    if (isAdminUser) {
      admBtn.classList.remove("hidden");
    } else {
      admBtn.classList.add("hidden");
      isAdminViewOpen = false;
    }

    showMainApp();
    lastDashboardData = data;
    renderClientHeader(data.client);

    const summary = data.leads_summary || {};
    const total = Object.values(summary).reduce((a, b) => a + b, 0);
    document.getElementById("kpi-new").textContent = summary.new || 0;
    document.getElementById("kpi-progress").textContent = summary.in_progress || 0;
    document.getElementById("kpi-total").textContent = total;

    renderCampaigns(data.campaigns || []);
    renderDailyStats(data.daily_stats || []);
    renderTransactions(data.transactions || []);
  } catch (err) {
    if (err.status === 403) {
      showOnboardingScreen();
      return;
    }
    document.getElementById("company-name").textContent = t("no_access");
    showToast(err.message);
  }
}

/* ==================== АДМИН-ПАНЕЛЬ ==================== */

document.getElementById("admin-toggle-btn").addEventListener("click", async () => {
  if (!isAdminUser) return;
  isAdminViewOpen = !isAdminViewOpen;
  const btn = document.getElementById("admin-toggle-btn");
  btn.textContent = isAdminViewOpen ? "👤 Клиент" : "🛠 Админ";
  btn.classList.toggle("active", isAdminViewOpen);
  showMainApp();
  if (isAdminViewOpen) {
    await loadAdminOverview();
  } else {
    await loadDashboard();
  }
});

async function loadAdminOverview() {
  try {
    const data = await apiRequest("/admin/overview");
    adminOverviewData = data;
    const s = data.summary || {};
    document.getElementById("adm-kpi-clients").textContent = s.clients_count ?? 0;
    document.getElementById("adm-kpi-balance").textContent = `${Number(s.total_balance_ils || 0).toFixed(0)} ₪`;
    document.getElementById("adm-kpi-leads").textContent = `${s.leads_today ?? 0} / ${s.leads_total ?? 0}`;
    document.getElementById("adm-kpi-ton").textContent = s.ton_rate_ils ? `${Number(s.ton_rate_ils).toFixed(2)} ₪` : "н/д";
    renderAdminClients();
  } catch (err) {
    showToast(err.message);
  }
}

function getFilteredAdminClients() {
  const list = adminOverviewData?.clients || [];
  const q = (document.getElementById("adm-search-input").value || "").trim().toLowerCase();

  return list.filter((c) => {
    if (adminFilter === "new" && Number(c.balance_ils) > 0) return false;
    if (adminFilter === "low") {
      const burnSum = (c.campaigns || []).reduce((acc, x) => acc + Number(x.estimated_daily_burn || 0), 0);
      const isLow = Number(c.balance_ils) < Math.max(150, burnSum * 2);
      if (!isLow) return false;
    }
    if (adminFilter === "expiring" && Number(c.days_left) > 5) return false;

    if (!q) return true;
    const hay = [
      c.id, c.company_name, c.full_name, c.phone, c.telegram_id, c.username,
      ...(c.campaigns || []).map((x) => `${x.title} ${x.api_ingest_token}`),
    ].join(" ").toLowerCase();
    return hay.includes(q);
  });
}

function renderAdminClients() {
  const container = document.getElementById("adm-clients-list");
  const clients = getFilteredAdminClients();
  const tonRate = adminOverviewData?.summary?.ton_rate_ils || null;

  if (!clients.length) {
    container.innerHTML = `<div class="card empty-state">Клиентов по фильтру не найдено</div>`;
    return;
  }

  container.innerHTML = clients.map((cl) => {
    const isOpen = openAdminClientIds.has(cl.id);
    const isNew = Number(cl.balance_ils) <= 0;
    const isExp = Number(cl.days_left) <= 3;

    const campsHtml = (cl.campaigns || []).length
      ? cl.campaigns.map((cp) => {
          const mode = PACING_ORDER.includes(cp.pacing_mode) ? cp.pacing_mode : "normal";
          const idx = PACING_ORDER.indexOf(mode);
          const curr = campStatCurrency[cp.id] || "TON";
          return `
            <div class="adm-camp-box">
              <div class="card-row" style="margin-bottom:8px;">
                <div>
                  <div class="card-title">#${cp.id} ${esc(cp.title)}</div>
                  <div class="card-sub">
                    Расход: <b>${Number(cp.budget_spent_ils || 0).toFixed(1)} ₪</b> · Авто-темп: <b>${Number(cp.estimated_daily_burn || 0).toFixed(1)} ₪/д</b>
                  </div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="copyText('${esc(cp.api_ingest_token)}')">📋 Токен</button>
              </div>

              <!-- Темп: ползунок + быстрые кнопки -->
              <div style="margin-bottom:10px;">
                <div style="display:flex; justify-content:space-between; font-size:11px; color:#94a3b8;">
                  <span>Темп открутки</span>
                  <b style="color:#34d399;">${PACING_RU[mode]}</b>
                </div>
                <input type="range" min="0" max="3" step="1" value="${idx}" class="adm-slider"
                       onchange="admSetPacingByIndex(${cp.id}, this.value)" />
                <div class="pacing-pills">
                  <button type="button" class="pace-pill ${mode === "paused" ? "active" : ""}" onclick="admSetPacing(${cp.id}, 'paused')">⏸</button>
                  <button type="button" class="pace-pill ${mode === "slow" ? "active" : ""}" onclick="admSetPacing(${cp.id}, 'slow')">-30%</button>
                  <button type="button" class="pace-pill ${mode === "normal" ? "active" : ""}" onclick="admSetPacing(${cp.id}, 'normal')">100%</button>
                  <button type="button" class="pace-pill ${mode === "fast" ? "active" : ""}" onclick="admSetPacing(${cp.id}, 'fast')">+50%</button>
                </div>
              </div>

              <!-- Ввод расхода за вчера (/add_stat) с переключателем TON / ₪ -->
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span style="font-size:11px; color:#cbd5e1; font-weight:600;">Расход за день</span>
                <div class="curr-toggle">
                  <button type="button" id="adm-curr-ton-${cp.id}" class="curr-btn ${curr === "TON" ? "active" : ""}" onclick="admSetCampCurr(${cp.id}, 'TON')">TON</button>
                  <button type="button" id="adm-curr-ils-${cp.id}" class="curr-btn ${curr === "ILS" ? "active" : ""}" onclick="admSetCampCurr(${cp.id}, 'ILS')">₪</button>
                </div>
              </div>
              <div class="adm-row-3">
                <input type="number" step="0.01" min="0" id="adm-spend-${cp.id}" class="form-input"
                       placeholder="${curr === "TON" ? "TON" : "₪"}"
                       oninput="admUpdateConvHint(${cp.id})" />
                <input type="number" min="0" id="adm-imps-${cp.id}" class="form-input" placeholder="Показы" />
                <input type="number" min="0" id="adm-clicks-${cp.id}" class="form-input" placeholder="Клики" />
              </div>
              <div class="adm-conv-hint" id="adm-conv-${cp.id}">
                ${curr === "TON" && tonRate ? `Курс: 1 TON ≈ ${tonRate.toFixed(2)} ₪` : "Ввод напрямую в шекелях (₪)"}
              </div>
              <button type="button" class="btn btn-outline-emerald btn-sm btn-full" onclick="admSubmitStat(${cp.id})">
                📉 Списать расход и пересчитать темп
              </button>
            </div>
          `;
        }).join("")
      : `<div class="card-sub" style="margin-bottom:8px;">Кампаний пока нет</div>`;

    const dangerCampsHtml = (cl.campaigns || []).map((cp) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:6px 0; border-bottom:1px solid rgba(255,255,255,0.06);">
        <span style="font-size:12px; color:#e2e8f0;">#${cp.id} ${esc(cp.title)}</span>
        <button type="button" class="btn-danger-ghost" onclick="admDeleteCampaign(${cp.id})">Удалить кампанию</button>
      </div>
    `).join("");

    return `
      <div class="adm-client-card">
        <div class="adm-client-head" onclick="admToggleClient(${cl.id})">
          <div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <b>#${cl.id} ${esc(cl.company_name)}</b>
              ${isNew ? '<span class="adm-badge-new">Новый</span>' : ""}
              ${isExp ? '<span class="adm-badge-warn">Продлить</span>' : ""}
            </div>
            <div class="card-sub">
              ${esc(cl.full_name)} · ${esc(cl.tariff_name)} (${cl.days_left} дн.) · Лиды: ${cl.leads_new}/${cl.leads_total}
            </div>
          </div>
          <div style="text-align:right; white-space:nowrap;">
            <div style="font-weight:700; color:${Number(cl.balance_ils) > 0 ? "#34d399" : "#f87171"};">${Number(cl.balance_ils).toFixed(1)} ₪</div>
            <div style="font-size:11px; color:#94a3b8;">${isOpen ? "▲ свернуть" : "▼ открыть"}</div>
          </div>
        </div>

        ${isOpen ? `
          <div class="adm-client-body">
            <div class="card-sub" style="margin-top:10px; line-height:1.5;">
              TG ID: <code>${cl.telegram_id}</code> ${cl.username ? `(@${esc(cl.username)})` : ""} · Тел: <code>${esc(cl.phone || "—")}</code><br/>
              Лимит месяца: <b>${cl.monthly_budget_added_ils} / ${cl.monthly_budget_limit_ils} ₪</b> · До: <b>${esc((cl.cycle_end || "—").slice(0, 10))}</b>
            </div>

            <!-- Блок 1: Кампании и расход -->
            <div class="adm-subblock">
              <div class="adm-sub-title">
                <span>Кампании (${(cl.campaigns || []).length})</span>
                <button type="button" class="btn btn-outline-emerald btn-sm" onclick="admToggleNewCamp(${cl.id})">+ Кампания</button>
              </div>
              <div id="adm-newcamp-box-${cl.id}" class="hidden" style="margin-bottom:10px;">
                <div style="display:flex; gap:6px;">
                  <input type="text" id="adm-newcamp-title-${cl.id}" class="form-input" placeholder="Название новой кампании" />
                  <button type="button" class="btn btn-primary btn-sm" onclick="admCreateCampaign(${cl.id})">OK</button>
                </div>
              </div>
              ${campsHtml}
            </div>

            <!-- Блок 2: Баланс (/topup) -->
            <div class="adm-subblock">
              <div class="adm-sub-title"><span>Баланс (пополнение / корректировка)</span></div>
              <div class="presets" style="margin-bottom:8px;">
                <button type="button" class="preset-btn" onclick="admSetTopupVal(${cl.id}, 500)">+500 ₪</button>
                <button type="button" class="preset-btn" onclick="admSetTopupVal(${cl.id}, 1000)">+1000 ₪</button>
                <button type="button" class="preset-btn" onclick="admSetTopupVal(${cl.id}, 1500)">+1500 ₪</button>
              </div>
              <div style="display:flex; gap:6px;">
                <input type="number" step="0.01" id="adm-topup-${cl.id}" class="form-input" placeholder="Сумма ₪ (можно с минусом)" />
                <button type="button" class="btn btn-primary btn-sm" onclick="admSubmitTopup(${cl.id})">Применить</button>
              </div>
              <div class="adm-check-row">
                <label><input type="checkbox" id="adm-topup-notify-${cl.id}" checked /> Уведомить клиента</label>
                <label><input type="checkbox" id="adm-topup-limit-${cl.id}" checked /> В лимит месяца</label>
              </div>
            </div>

            <!-- Блок 3: Тариф и продление (/set_plan) -->
            <div class="adm-subblock">
              <div class="adm-sub-title"><span>Тариф и продление (в т.ч. со скидкой)</span></div>
              <div class="adm-row-2">
                <select id="adm-plan-sel-${cl.id}" class="form-input">
                  <option value="basic" ${cl.tariff === "basic" ? "selected" : ""}>Basic (1200 ₪ / до 2500)</option>
                  <option value="growth" ${cl.tariff === "growth" ? "selected" : ""}>Growth (1600 ₪ / до 6000)</option>
                  <option value="scale" ${cl.tariff === "scale" ? "selected" : ""}>Scale (2100 ₪ / до 12000)</option>
                </select>
                <input type="number" min="0" step="10" id="adm-plan-paid-${cl.id}" class="form-input" placeholder="Оплачено ₪ (в Excel)" />
              </div>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" onclick="admSubmitPlan(${cl.id}, false)">Сменить тариф</button>
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;" onclick="admSubmitPlan(${cl.id}, true)">🔄 Продлить +30 дн.</button>
              </div>
            </div>

            <!-- Блок 4: Аккуратная опасная зона (скрыта по умолчанию) -->
            <details class="danger-zone">
              <summary><span>⚙️ Редактирование и удаление</span><span>▾</span></summary>
              <div class="danger-zone-inner">
                <div style="margin:10px 0;">
                  <div class="form-label">Изменить контакты / Telegram ID клиента</div>
                  <div class="adm-row-2">
                    <input type="number" id="adm-edit-tg-${cl.id}" class="form-input" value="${cl.telegram_id}" placeholder="Telegram ID" />
                    <input type="text" id="adm-edit-phone-${cl.id}" class="form-input" value="${esc(cl.phone || "")}" placeholder="Телефон" />
                  </div>
                  <div class="adm-row-2">
                    <input type="text" id="adm-edit-name-${cl.id}" class="form-input" value="${esc(cl.full_name)}" placeholder="Имя" />
                    <input type="text" id="adm-edit-comp-${cl.id}" class="form-input" value="${esc(cl.company_name)}" placeholder="Компания" />
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm btn-full" onclick="admSaveClientInfo(${cl.id})">💾 Сохранить данные клиента</button>
                </div>

                ${dangerCampsHtml ? `<div style="margin:12px 0;"><div class="form-label" style="color:#fca5a5;">Удаление кампаний</div>${dangerCampsHtml}</div>` : ""}

                ${!cl.is_self_admin ? `
                  <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(248,113,113,0.2);">
                    <div class="form-label" style="color:#fca5a5;">Удалить клиента полностью (введите ID <b>${cl.id}</b> для разблокировки)</div>
                    <div style="display:flex; gap:6px;">
                      <input type="number" id="adm-del-confirm-${cl.id}" class="form-input" placeholder="Введите ${cl.id}" />
                      <button type="button" class="btn-danger-ghost" style="white-space:nowrap;" onclick="admDeleteClient(${cl.id})">🗑 Удалить</button>
                    </div>
                  </div>
                ` : ""}
              </div>
            </details>
          </div>
        ` : ""}
      </div>
    `;
  }).join("");
}

window.admToggleClient = function (clientId) {
  if (openAdminClientIds.has(clientId)) openAdminClientIds.delete(clientId);
  else openAdminClientIds.add(clientId);
  renderAdminClients();
};

window.admSetCampCurr = function (campId, curr) {
  campStatCurrency[campId] = curr;
  const btnTon = document.getElementById(`adm-curr-ton-${campId}`);
  const btnIls = document.getElementById(`adm-curr-ils-${campId}`);
  const inp = document.getElementById(`adm-spend-${campId}`);
  if (btnTon) btnTon.classList.toggle("active", curr === "TON");
  if (btnIls) btnIls.classList.toggle("active", curr === "ILS");
  if (inp) inp.placeholder = curr === "TON" ? "TON" : "₪";
  window.admUpdateConvHint(campId);
};

window.admUpdateConvHint = function (campId) {
  const hintEl = document.getElementById(`adm-conv-${campId}`);
  const val = Number(document.getElementById(`adm-spend-${campId}`)?.value || 0);
  const curr = campStatCurrency[campId] || "TON";
  const rate = adminOverviewData?.summary?.ton_rate_ils;
  if (!hintEl) return;
  if (curr === "TON") {
    if (rate && val > 0) hintEl.textContent = `${val} TON × ${rate.toFixed(2)} ≈ ${(val * rate).toFixed(2)} ₪`;
    else if (rate) hintEl.textContent = `Курс: 1 TON ≈ ${rate.toFixed(2)} ₪`;
    else hintEl.textContent = "Курс загрузится при отправке (или переключите на ₪)";
  } else {
    hintEl.textContent = val > 0 ? `Будет списано: ${val.toFixed(2)} ₪` : "Ввод напрямую в шекелях (₪)";
  }
};

window.admSetPacingByIndex = function (campId, idx) {
  const mode = PACING_ORDER[Number(idx)];
  if (mode) window.admSetPacing(campId, mode);
};

window.admSetPacing = async function (campId, mode) {
  try {
    const res = await apiRequest(`/admin/campaigns/${campId}/pacing`, {
      method: "PATCH",
      body: JSON.stringify({ pacing_mode: mode }),
    });
    showToast(`Темп: ${PACING_RU[mode]} (${res.estimated_daily_burn} ₪/д)`);
    await loadAdminOverview();
  } catch (err) {
    showToast(err.message);
  }
};

window.admSubmitStat = async function (campId) {
  if (isAdminBusy) return;
  const spend = Number(document.getElementById(`adm-spend-${campId}`)?.value || 0);
  const imps = Number(document.getElementById(`adm-imps-${campId}`)?.value || 0);
  const clicks = Number(document.getElementById(`adm-clicks-${campId}`)?.value || 0);
  const curr = campStatCurrency[campId] || "TON";
  if (spend <= 0 && imps <= 0 && clicks <= 0) {
    showToast("Введите расход, показы или клики");
    return;
  }
  isAdminBusy = true;
  try {
    const res = await apiRequest(`/admin/campaigns/${campId}/stat`, {
      method: "POST",
      body: JSON.stringify({ spend_amount: spend, currency: curr, impressions: imps, clicks }),
    });
    showToast(`Списано ${res.spend_ils} ₪ · Новый темп: ${res.estimated_daily_burn} ₪/д`);
    await loadAdminOverview();
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
  }
};

window.admToggleNewCamp = function (clientId) {
  const box = document.getElementById(`adm-newcamp-box-${clientId}`);
  if (box) box.classList.toggle("hidden");
};

window.admCreateCampaign = async function (clientId) {
  if (isAdminBusy) return;
  const input = document.getElementById(`adm-newcamp-title-${clientId}`);
  const title = (input?.value || "").trim();
  if (title.length < 2) { showToast("Введите название кампании"); return; }
  isAdminBusy = true;
  try {
    const res = await apiRequest(`/admin/clients/${clientId}/campaigns`, {
      method: "POST",
      body: JSON.stringify({ title, platform: "telegram" }),
    });
    showToast(`Кампания #${res.id} создана (${res.api_ingest_token})`);
    await loadAdminOverview();
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
  }
};

window.admDeleteCampaign = function (campId) {
  const allCamps = (adminOverviewData?.clients || []).flatMap((c) => c.campaigns || []);
  const camp = allCamps.find((x) => x.id === campId);
  const title = camp ? camp.title : `#${campId}`;
  nativeConfirm(`Точно удалить кампанию #${campId} «${title}»? Статистика по ней будет удалена.`, async () => {
    try {
      await apiRequest(`/admin/campaigns/${campId}`, { method: "DELETE" });
      showToast(`Кампания #${campId} удалена`);
      await loadAdminOverview();
    } catch (err) {
      showToast(err.message);
    }
  });
};

window.admSetTopupVal = function (clientId, amount) {
  const el = document.getElementById(`adm-topup-${clientId}`);
  if (el) el.value = amount;
};

window.admSubmitTopup = async function (clientId) {
  if (isAdminBusy) return;
  const amount = Number(document.getElementById(`adm-topup-${clientId}`)?.value || 0);
  if (!amount) { showToast("Укажите сумму"); return; }
  const notify_client = Boolean(document.getElementById(`adm-topup-notify-${clientId}`)?.checked);
  const count_in_limit = Boolean(document.getElementById(`adm-topup-limit-${clientId}`)?.checked);
  isAdminBusy = true;
  try {
    await apiRequest(`/admin/clients/${clientId}/topup`, {
      method: "POST",
      body: JSON.stringify({ amount_ils: amount, notify_client, count_in_limit }),
    });
    showToast(`Баланс обновлён (${amount > 0 ? "+" : ""}${amount} ₪)`);
    await loadAdminOverview();
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
  }
};

window.admSubmitPlan = async function (clientId, renew) {
  if (isAdminBusy) return;
  const tariff = document.getElementById(`adm-plan-sel-${clientId}`)?.value || "basic";
  const paidRaw = document.getElementById(`adm-plan-paid-${clientId}`)?.value;
  const paid_amount_ils = paidRaw ? Number(paidRaw) : null;
  isAdminBusy = true;
  try {
    const res = await apiRequest(`/admin/clients/${clientId}/plan`, {
      method: "POST",
      body: JSON.stringify({ tariff, renew, paid_amount_ils }),
    });
    showToast(renew ? `Продлено до ${res.cycle_end} (${tariff.toUpperCase()})` : `Тариф изменён на ${tariff.toUpperCase()}`);
    await loadAdminOverview();
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
  }
};

window.admSaveClientInfo = async function (clientId) {
  if (isAdminBusy) return;
  const telegram_id = Number(document.getElementById(`adm-edit-tg-${clientId}`)?.value || 0);
  const phone = (document.getElementById(`adm-edit-phone-${clientId}`)?.value || "").trim();
  const full_name = (document.getElementById(`adm-edit-name-${clientId}`)?.value || "").trim();
  const company_name = (document.getElementById(`adm-edit-comp-${clientId}`)?.value || "").trim();
  if (!telegram_id || full_name.length < 2 || company_name.length < 2) {
    showToast("Проверьте Telegram ID, имя и компанию");
    return;
  }
  isAdminBusy = true;
  try {
    await apiRequest(`/admin/clients/${clientId}`, {
      method: "PATCH",
      body: JSON.stringify({ telegram_id, phone, full_name, company_name }),
    });
    showToast("Данные клиента сохранены");
    await loadAdminOverview();
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
  }
};

window.admDeleteClient = function (clientId) {
  const typed = (document.getElementById(`adm-del-confirm-${clientId}`)?.value || "").trim();
  if (typed !== String(clientId)) {
    showToast(`Для защиты введите число ${clientId} в поле подтверждения`);
    return;
  }
  const cl = (adminOverviewData?.clients || []).find((x) => x.id === clientId);
  const companyName = cl ? cl.company_name : `#${clientId}`;
  nativeConfirm(`Удалить клиента #${clientId} «${companyName}» и ВСЕ его кампании, лиды и транзакции?`, async () => {
    try {
      await apiRequest(`/admin/clients/${clientId}`, { method: "DELETE" });
      openAdminClientIds.delete(clientId);
      showToast(`Клиент #${clientId} удалён`);
      await loadAdminOverview();
    } catch (err) {
      showToast(err.message);
    }
  });
};

document.getElementById("adm-open-add-client").addEventListener("click", () => {
  document.getElementById("adm-add-client-box").classList.toggle("hidden");
});
document.getElementById("adm-close-add-client").addEventListener("click", () => {
  document.getElementById("adm-add-client-box").classList.add("hidden");
});
document.getElementById("adm-submit-add-client").addEventListener("click", async () => {
  if (isAdminBusy) return;
  const telegram_id = Number(document.getElementById("adm-new-tgid").value || 0);
  const full_name = document.getElementById("adm-new-name").value.trim();
  const company_name = document.getElementById("adm-new-company").value.trim();
  const phone = document.getElementById("adm-new-phone").value.trim() || null;
  const tariff = document.getElementById("adm-new-tariff").value;
  if (!telegram_id || full_name.length < 2 || company_name.length < 2) {
    showToast("Заполните Telegram ID, имя и компанию");
    return;
  }
  isAdminBusy = true;
  try {
    const res = await apiRequest("/admin/clients", {
      method: "POST",
      body: JSON.stringify({ telegram_id, full_name, company_name, phone, tariff }),
    });
    document.getElementById("adm-add-client-box").classList.add("hidden");
    document.getElementById("adm-new-tgid").value = "";
    document.getElementById("adm-new-name").value = "";
    document.getElementById("adm-new-company").value = "";
    document.getElementById("adm-new-phone").value = "";
    openAdminClientIds.add(res.client_id);
    showToast(`Клиент #${res.client_id} добавлен`);
    await loadAdminOverview();
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
  }
});

async function admExportExcel(period) {
  if (isAdminBusy) return;
  isAdminBusy = true;
  try {
    const res = await apiRequest("/admin/export-excel", {
      method: "POST",
      body: JSON.stringify({ period }),
    });
    showToast(`📊 Файл ${res.filename} отправлен вам в бот`);
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
  }
}

document.getElementById("adm-export-cur").addEventListener("click", () => admExportExcel("current"));
document.getElementById("adm-export-prev").addEventListener("click", () => admExportExcel("previous"));
document.getElementById("adm-refresh-btn").addEventListener("click", async () => {
  await loadAdminOverview();
  showToast("Админ-панель обновлена");
});
document.getElementById("adm-search-input").addEventListener("input", renderAdminClients);
document.querySelectorAll(".adm-filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".adm-filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    adminFilter = btn.dataset.filter;
    renderAdminClients();
  });
});

/* ==================== КЛИЕНТСКИЙ КАБИНЕТ ==================== */

function renderCampaigns(campaigns) {
  const container = document.getElementById("campaigns-list");
  if (!campaigns.length) {
    container.innerHTML = `<div class="card empty-state">${esc(t("empty_campaigns"))}</div>`;
    return;
  }

  container.innerHTML = campaigns.map((c) => {
    const alloc = Number(c.budget_allocated_ils || 0);
    const spent = Number(c.budget_spent_ils || 0);
    const burn = Number(c.estimated_daily_burn || 0);
    const pct = alloc > 0 ? Math.min(100, Math.round((spent / alloc) * 100)) : 0;
    const mode = PACING_ORDER.includes(c.pacing_mode) ? c.pacing_mode : "normal";
    const idx = PACING_ORDER.indexOf(mode);

    return `
      <div class="card">
        <div class="card-row">
          <div>
            <div class="card-title">${esc(c.title)}</div>
            <div class="card-sub">
              ${esc(t("spent_label"))}: ${spent.toFixed(2)} ₪ ${alloc > 0 ? `/ ${alloc.toFixed(0)} ₪` : ""}
              ${burn > 0 ? ` · ${esc(t("burn_label"))}: ~${burn.toFixed(1)} ${esc(t("per_day"))}` : ""}
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="status-pill status-${esc(c.status)}">${esc(t("status_" + c.status))}</span>
            <button type="button" class="btn-danger-ghost" onclick="deleteCampaign(${c.id})" title="Delete">🗑</button>
          </div>
        </div>
        ${alloc > 0 ? `<div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>` : ""}

        <div class="pacing-box">
          <div class="pacing-header">
            <span class="pacing-label">${esc(t("pacing_title"))}</span>
            <span class="pacing-current">${esc(t("pace_" + mode))}</span>
          </div>
          <div class="pacing-controls">
            <button type="button" class="pace-step-btn" onclick="stepPacing(${c.id}, '${mode}', -1)" ${idx <= 0 ? "disabled" : ""}>
              − ${esc(t("pace_slower"))}
            </button>
            <button type="button" class="pace-step-btn boost" onclick="stepPacing(${c.id}, '${mode}', 1)" ${idx >= PACING_ORDER.length - 1 ? "disabled" : ""}>
              + ${esc(t("pace_faster"))}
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
  if (nextIdx >= 0 && nextIdx < PACING_ORDER.length) window.setCampaignPacing(campaignId, PACING_ORDER[nextIdx]);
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

window.deleteCampaign = function (campaignId) {
  nativeConfirm(t("confirm_delete_camp"), async () => {
    try {
      await apiRequest(`/me/campaigns/${campaignId}`, { method: "DELETE" });
      showToast(t("camp_deleted"));
      loadDashboard();
    } catch (err) {
      showToast(err.message);
    }
  });
};

function renderDailyStats(stats) {
  const container = document.getElementById("stats-list");
  if (!stats.length) {
    container.innerHTML = `<div class="card empty-state">${esc(t("empty_stats"))}</div>`;
    return;
  }

  container.innerHTML = stats.slice().reverse().map((s) => `
    <div class="card">
      <div class="card-row">
        <div>
          <div class="card-title">${esc(s.stat_date)}</div>
          <div class="card-sub">${esc(I18N[currentLang].stats_line(s.impressions, s.clicks, s.leads_count))}</div>
        </div>
        <div class="card-title" style="color: var(--emerald-main); direction: ltr;">${Number(s.spend_ils).toFixed(2)} ₪</div>
      </div>
    </div>
  `).join("");
}

function renderTransactions(txs) {
  const container = document.getElementById("transactions-list");
  if (!txs.length) {
    container.innerHTML = `<div class="card empty-state">${esc(t("empty_finance"))}</div>`;
    return;
  }

  container.innerHTML = txs.map((tx) => `
    <div class="card">
      <div class="card-row">
        <div>
          <div class="card-title" style="direction:ltr; text-align:start;">+${Number(tx.amount_ils).toFixed(2)} ₪ ${tx.amount_ton ? `(${tx.amount_ton} TON)` : ""}</div>
          <div class="card-sub">${esc(tx.created_at)} ${tx.payment_memo ? `· ${esc(t("code_label"))}: ${esc(tx.payment_memo)}` : ""}</div>
          ${tx.morning_doc_url ? `<a class="doc-link" href="${esc(tx.morning_doc_url)}" target="_blank">${esc(t("download_receipt"))}</a>` : ""}
        </div>
        <span class="status-pill status-${esc(tx.status)}">${esc(t("status_" + tx.status))}</span>
      </div>
    </div>
  `).join("");
}

function renderLeads(items) {
  const container = document.getElementById("leads-list");
  if (!items || !items.length) {
    container.innerHTML = `<div class="card empty-state">${esc(t("empty_leads"))}</div>`;
    return;
  }

  container.innerHTML = items.map((l) => {
    const st = (l.status || "new").trim();
    const quizHtml = l.quiz_answers && typeof l.quiz_answers === "object"
      ? `<div class="quiz-box">${Object.entries(l.quiz_answers).map(([k, v]) => `<div><b>${esc(k)}:</b> ${esc(v)}</div>`).join("")}</div>`
      : "";
    return `
      <div class="card">
        <div class="card-row">
          <div>
            <div class="card-title">${esc(l.lead_name || t("no_name"))} ${l.lead_username ? `(@${esc(l.lead_username)})` : ""}</div>
            <div class="card-sub">📞 ${esc(l.lead_phone || t("no_phone"))} · ${esc(l.service_interest || t("service_default"))}</div>
          </div>
          <span class="status-pill status-${esc(st)}">${esc(t("status_" + st))}</span>
        </div>
        ${quizHtml}
        <div class="lead-controls">
          <select onchange="updateLeadStatus(${l.id}, this.value)">
            <option value="new" ${st === "new" ? "selected" : ""}>${esc(t("status_new"))}</option>
            <option value="in_progress" ${st === "in_progress" ? "selected" : ""}>${esc(t("status_in_progress"))}</option>
            <option value="qualified" ${st === "qualified" ? "selected" : ""}>${esc(t("status_qualified"))}</option>
            <option value="won" ${st === "won" ? "selected" : ""}>${esc(t("status_won"))}</option>
            <option value="lost" ${st === "lost" ? "selected" : ""}>${esc(t("status_lost"))}</option>
          </select>
        </div>
      </div>
    `;
  }).join("");
}

async function loadLeads() {
  const statusFilter = document.getElementById("lead-status-filter").value;
  const query = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : "";
  try {
    const data = await apiRequest(`/me/leads${query}`);
    lastLeadsItems = data.items || [];
    renderLeads(lastLeadsItems);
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
    if (lastLeadsItems) {
      const found = lastLeadsItems.find((x) => x.id === leadId);
      if (found) found.status = newStatus;
      renderLeads(lastLeadsItems);
    }
    loadDashboard();
  } catch (err) {
    showToast(err.message);
  }
};

// Саморегистрация
document.querySelectorAll(".tariff-option").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tariff-option").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedRegTariff = btn.dataset.tariff;
  });
});

document.getElementById("reg-submit-btn").addEventListener("click", async () => {
  const full_name = document.getElementById("reg-fullname").value.trim();
  const company_name = document.getElementById("reg-company").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const first_campaign_title = document.getElementById("reg-campaign").value.trim() || "Telegram Ads — Main";

  if (full_name.length < 2 || company_name.length < 2 || phone.length < 7) {
    showToast(t("reg_fill_all"));
    return;
  }

  const btn = document.getElementById("reg-submit-btn");
  btn.disabled = true;
  try {
    await apiRequest("/public/register", {
      method: "POST",
      body: JSON.stringify({ full_name, company_name, phone, tariff: selectedRegTariff, first_campaign_title }),
    });
    showToast(t("reg_success"));
    await loadDashboard();
  } catch (err) {
    showToast(err.message);
  } finally {
    btn.disabled = false;
  }
});

// Создание кампании клиентом
const createCampBox = document.getElementById("create-camp-box");
document.getElementById("open-create-camp-btn").addEventListener("click", () => createCampBox.classList.toggle("hidden"));
document.getElementById("create-camp-cancel").addEventListener("click", () => createCampBox.classList.add("hidden"));
document.getElementById("create-camp-submit").addEventListener("click", async () => {
  const title = document.getElementById("new-camp-title").value.trim();
  if (title.length < 2) return;
  const btn = document.getElementById("create-camp-submit");
  btn.disabled = true;
  try {
    await apiRequest("/me/campaigns", {
      method: "POST",
      body: JSON.stringify({ title, platform: "telegram" }),
    });
    document.getElementById("new-camp-title").value = "";
    createCampBox.classList.add("hidden");
    showToast(t("camp_created"));
    loadDashboard();
  } catch (err) {
    showToast(err.message);
  } finally {
    btn.disabled = false;
  }
});

// Языки и вкладки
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

// Модальное окно оплаты
const modal = document.getElementById("topup-modal");
const amountInput = document.getElementById("topup-amount-input");

function openPaymentModal(mode) {
  modalMode = mode;
  const cl = lastDashboardData?.client || {};
  const warnBox = document.getElementById("limit-warning-box");
  const fixedBox = document.getElementById("modal-fixed-summary");
  const amtGroup = document.getElementById("topup-amount-group");
  const tonSection = document.getElementById("ton-pay-section");
  const titleEl = document.getElementById("modal-title-el");

  warnBox.classList.add("hidden");

  if (mode === "tariff_upgrade") {
    titleEl.textContent = t("modal_upgrade_title");
    amtGroup.classList.add("hidden");
    tonSection.classList.add("hidden");
    fixedBox.innerHTML = I18N[currentLang].fixed_upgrade_summary(cl.next_tariff_name || "Growth", cl.upgrade_price_ils || 400);
    fixedBox.classList.remove("hidden");
  } else if (mode === "subscription_renew") {
    titleEl.textContent = t("modal_renew_title");
    amtGroup.classList.add("hidden");
    tonSection.classList.add("hidden");
    fixedBox.innerHTML = I18N[currentLang].fixed_renew_summary(cl.tariff_name || "Basic", cl.tariff_price_ils || 1200);
    fixedBox.classList.remove("hidden");
  } else {
    titleEl.textContent = t("modal_title");
    amtGroup.classList.remove("hidden");
    tonSection.classList.remove("hidden");
    fixedBox.classList.add("hidden");
  }

  modal.classList.add("open");
}

function showTariffLimitWarning(errData) {
  const cl = lastDashboardData?.client || {};
  const warnBox = document.getElementById("limit-warning-box");
  const planName = errData?.current_tariff_name || cl.tariff_name || "Basic";
  const limit = errData?.limit_ils || cl.monthly_budget_limit_ils || 2500;
  document.getElementById("limit-warning-text").textContent = I18N[currentLang].limit_reached_msg(planName, limit);

  const upgBtn = document.getElementById("limit-upgrade-btn");
  const nextName = errData?.next_tariff_name || cl.next_tariff_name;
  const upgPrice = errData?.upgrade_price_ils || cl.upgrade_price_ils;
  if (nextName && upgPrice) {
    upgBtn.textContent = I18N[currentLang].upgrade_btn(nextName, upgPrice);
    upgBtn.classList.remove("hidden");
  } else {
    upgBtn.classList.add("hidden");
  }
  warnBox.classList.remove("hidden");
}

document.getElementById("open-topup-btn").addEventListener("click", () => openPaymentModal("budget_topup"));
document.getElementById("renew-plan-btn").addEventListener("click", () => openPaymentModal("subscription_renew"));
document.getElementById("upgrade-plan-btn").addEventListener("click", () => openPaymentModal("tariff_upgrade"));
document.getElementById("limit-upgrade-btn").addEventListener("click", () => openPaymentModal("tariff_upgrade"));
document.getElementById("close-topup-btn").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

document.querySelectorAll(".preset-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    amountInput.value = btn.dataset.amount;
  });
});

document.getElementById("pay-ton-btn").addEventListener("click", async () => {
  if (isPaymentBusy) return;
  const amountIls = Number(amountInput.value);
  if (!amountIls || amountIls < 20) { showToast(t("min_amount")); return; }

  isPaymentBusy = true;
  try {
    if (!tonConnectUI.connected) { await tonConnectUI.openModal(); return; }
    const invoice = await apiRequest("/payments/ton/init", {
      method: "POST",
      body: JSON.stringify({ amount_ils: amountIls }),
    });

    const tx = {
      validUntil: Math.floor(Date.now() / 1000) + 600,
      messages: [{
        address: invoice.recipient_wallet,
        amount: invoice.amount_nanoton,
        payload: encodeCommentPayloadBase64(invoice.payment_memo),
      }],
    };
    await tonConnectUI.sendTransaction(tx);
    modal.classList.remove("open");
    showToast(`${t("tx_sent")} (${invoice.payment_memo})`);
    setTimeout(loadDashboard, 16000);
  } catch (err) {
    if (err.status === 402) { showTariffLimitWarning(err.data); return; }
    showToast(err.message || t("tx_cancelled"));
  } finally {
    isPaymentBusy = false;
  }
});

async function startMorningPayment(group) {
  if (isPaymentBusy) return;
  const cl = lastDashboardData?.client || {};
  const payload = { group, lang: currentLang, purpose: modalMode };

  if (modalMode === "budget_topup") {
    const amountIls = Number(amountInput.value);
    if (!amountIls || amountIls < 20) { showToast(t("min_amount")); return; }
    payload.amount_ils = amountIls;
  } else if (modalMode === "tariff_upgrade") {
    payload.target_tariff = cl.next_tariff;
  } else if (modalMode === "subscription_renew") {
    payload.target_tariff = cl.tariff;
  }

  isPaymentBusy = true;
  try {
    const res = await apiRequest("/payments/morning/form", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    modal.classList.remove("open");
    if (tg?.openLink) tg.openLink(res.url);
    else window.open(res.url, "_blank");
  } catch (err) {
    if (err.status === 402) { showTariffLimitWarning(err.data); return; }
    showToast(err.message);
  } finally {
    isPaymentBusy = false;
  }
}

document.getElementById("pay-morning-card").addEventListener("click", () => startMorningPayment(100));
document.getElementById("pay-morning-bit").addEventListener("click", () => startMorningPayment(120));
document.getElementById("pay-morning-apple").addEventListener("click", () => startMorningPayment(160));
document.getElementById("pay-morning-google").addEventListener("click", () => startMorningPayment(150));

document.getElementById("pay-assist-btn").addEventListener("click", async () => {
  if (isPaymentBusy) return;
  const amountIls = modalMode === "budget_topup" ? (Number(amountInput.value) || null) : null;
  isPaymentBusy = true;
  try {
    await apiRequest("/payments/ton/assist", {
      method: "POST",
      body: JSON.stringify({ preferred_method: "credit_card", amount_ils: amountIls, comment: `${modalMode} (${currentLang.toUpperCase()})` }),
    });
    modal.classList.remove("open");
    showToast(t("assist_sent"));
  } catch (err) {
    showToast(err.message);
  } finally {
    isAdminBusy = false;
    isPaymentBusy = false;
  }
});

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("payment") === "success") {
  setTimeout(() => showToast(t("payment_success_toast")), 600);
} else if (urlParams.get("payment") === "failure") {
  setTimeout(() => showToast(t("payment_fail_toast")), 600);
}

applyLanguage(currentLang, false);
loadDashboard();
