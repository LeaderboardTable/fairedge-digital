const API_BASE = "https://hub-api.fairedge.digital/api";
const MANIFEST_URL = "https://fairedge.digital/hub/tonconnect-manifest.json";

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#111827");
  tg.setBackgroundColor("#111827");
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
    throw new Error(err.detail || `Ошибка API (${res.status})`);
  }
  return res.json();
}

// Формирование base64 BOC с текстовым комментарием (op=0 + UTF-8 memo) для TON Connect
function encodeCommentPayloadBase64(comment) {
  const textBytes = new TextEncoder().encode(comment);
  const dataLen = 4 + textBytes.length;
  const cellBytes = new Uint8Array(2 + dataLen);
  cellBytes[0] = 0x00;
  cellBytes[1] = dataLen * 2;
  cellBytes.set(textBytes, 6);

  const header = new Uint8Array([
    0xb5, 0xee, 0x9c, 0x72, // BOC magic
    0x41,                   // has_crc32c=1, size_bytes=1
    0x01,                   // off_bytes=1
    0x01,                   // cells=1
    0x01,                   // roots=1
    0x00,                   // absent=0
    cellBytes.length,       // tot_cells_size
    0x00,                   // root index 0
  ]);

  const body = new Uint8Array(header.length + cellBytes.length);
  body.set(header, 0);
  body.set(cellBytes, header.length);

  // CRC32-C (Castagnoli)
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

const STATUS_LABELS = {
  new: "Новый",
  in_progress: "В работе",
  qualified: "Квалифицирован",
  won: "Сделка",
  lost: "Отказ",
  active: "Активна",
  paused: "Пауза",
  pending: "Ожидает оплаты",
  completed: "Зачислено",
};

async function loadDashboard() {
  try {
    const data = await apiRequest("/me/dashboard");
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
    document.getElementById("company-name").textContent = "Нет доступа";
    showToast(err.message);
  }
}

function renderCampaigns(campaigns) {
  const container = document.getElementById("campaigns-list");
  if (!campaigns.length) {
    container.innerHTML = `<div class="card empty-state">Активных кампаний пока нет</div>`;
    return;
  }

  container.innerHTML = campaigns.map((c) => {
    const alloc = Number(c.budget_allocated_ils || 0);
    const spent = Number(c.budget_spent_ils || 0);
    const pct = alloc > 0 ? Math.min(100, Math.round((spent / alloc) * 100)) : 0;
    return `
      <div class="card">
        <div class="card-row">
          <div>
            <div class="card-title">${c.title}</div>
            <div class="card-sub">Расход: ${spent.toFixed(2)} ₪ ${alloc > 0 ? `/ ${alloc.toFixed(0)} ₪` : ""}</div>
          </div>
          <span class="status-pill status-${c.status}">${STATUS_LABELS[c.status] || c.status}</span>
        </div>
        ${alloc > 0 ? `<div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>` : ""}
      </div>
    `;
  }).join("");
}

function renderDailyStats(stats) {
  const container = document.getElementById("stats-list");
  if (!stats.length) {
    container.innerHTML = `<div class="card empty-state">Статистика по дням появится после запуска трафика</div>`;
    return;
  }

  container.innerHTML = stats.slice().reverse().map((s) => `
    <div class="card">
      <div class="card-row">
        <div>
          <div class="card-title">${s.stat_date}</div>
          <div class="card-sub">Показы: ${s.impressions} · Клики: ${s.clicks} · Лиды: ${s.leads_count}</div>
        </div>
        <div class="card-title" style="color: var(--emerald-main);">${Number(s.spend_ils).toFixed(2)} ₪</div>
      </div>
    </div>
  `).join("");
}

function renderTransactions(txs) {
  const container = document.getElementById("transactions-list");
  if (!txs.length) {
    container.innerHTML = `<div class="card empty-state">Финансовых операций пока нет</div>`;
    return;
  }

  container.innerHTML = txs.map((t) => `
    <div class="card">
      <div class="card-row">
        <div>
          <div class="card-title">+${Number(t.amount_ils).toFixed(2)} ₪ ${t.amount_ton ? `(${t.amount_ton} TON)` : ""}</div>
          <div class="card-sub">${t.created_at} ${t.payment_memo ? `· Код: ${t.payment_memo}` : ""}</div>
          ${t.morning_doc_url ? `<a class="doc-link" href="${t.morning_doc_url}" target="_blank">📄 Скачать квитанцию Morning</a>` : ""}
        </div>
        <span class="status-pill status-${t.status}">${STATUS_LABELS[t.status] || t.status}</span>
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
      container.innerHTML = `<div class="card empty-state">Заявок по выбранному фильтру нет</div>`;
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
              <div class="card-title">${l.lead_name || "Без имени"} ${l.lead_username ? `(@${l.lead_username})` : ""}</div>
              <div class="card-sub">📞 ${l.lead_phone || "Телефон не указан"} · ${l.service_interest || "Услуга"}</div>
            </div>
            <span class="status-pill status-${l.status}">${STATUS_LABELS[l.status] || l.status}</span>
          </div>
          ${quizHtml}
          <div class="lead-controls">
            <select onchange="updateLeadStatus(${l.id}, this.value)">
              <option value="new" ${l.status === "new" ? "selected" : ""}>Новый</option>
              <option value="in_progress" ${l.status === "in_progress" ? "selected" : ""}>В работе</option>
              <option value="qualified" ${l.status === "qualified" ? "selected" : ""}>Квалифицирован</option>
              <option value="won" ${l.status === "won" ? "selected" : ""}>Сделка закрыта</option>
              <option value="lost" ${l.status === "lost" ? "selected" : ""}>Отказ</option>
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
    showToast("Статус лида обновлён");
    loadDashboard();
  } catch (err) {
    showToast(err.message);
  }
};

// Переключение вкладок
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
  loadLeads();
  showToast("Данные обновлены");
});

// Модальное окно пополнения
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

// Оплата через TON Connect
document.getElementById("pay-ton-btn").addEventListener("click", async () => {
  const amountIls = Number(amountInput.value);
  if (!amountIls || amountIls < 20) {
    showToast("Укажите сумму от 20 ₪");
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
    showToast(`Перевод отправлен! Баланс зачислится через ~15 сек (${invoice.payment_memo})`);
    setTimeout(loadDashboard, 16000);
  } catch (err) {
    showToast(err.message || "Платёж отменён");
  }
});

// Запрос оплаты картой / банковским переводом
document.getElementById("pay-assist-btn").addEventListener("click", async () => {
  const amountIls = Number(amountInput.value) || null;
  try {
    await apiRequest("/payments/ton/assist", {
      method: "POST",
      body: JSON.stringify({
        preferred_method: "credit_card",
        amount_ils: amountIls,
        comment: "Запрос ссылки на оплату из Mini App",
      }),
    });
    modal.classList.remove("open");
    showToast("Запрос отправлен менеджеру FairEdge Digital");
  } catch (err) {
    showToast(err.message);
  }
});

loadDashboard();
