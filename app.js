import {
  FEISHU_GUIDE,
  PRICING_PLANS,
  PRODUCT_INTROS,
  TUTORIALS
} from './data.js';

const STORAGE_KEY = 'codex_claude_hub_checklist_v1';

const state = {
  activeTab: 'start',
  selectedDevice: 'iphone-mac',
  checkedMap: loadChecklistState()
};

function loadChecklistState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveChecklistState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.checkedMap));
  } catch {
    // ignore
  }
}

// ==========================================================================
// Render Pricing Stack (收费栏)
// ==========================================================================
function renderPricing() {
  const container = document.getElementById('pricingStack');
  if (!container) return;

  container.innerHTML = PRICING_PLANS.map((plan) => {
    const cardClass =
      plan.accent === 'mint'
        ? 'pricing-card--mint'
        : plan.accent === 'free'
          ? 'pricing-card--free'
          : 'pricing-card--dark';
    const sheetSpec = plan.actionSheet || `plan:${plan.id}`;
    const ctaText = plan.ctaLabel || (plan.price === '配套开通' ? '查看详情' : '选择此项目');

    const modelsMarkup =
      Array.isArray(plan.models) && plan.models.length
        ? `<div class="pricing-models-row" aria-label="支持的主流 AI 模型">
            ${plan.models.map((m) => `<span class="pricing-model-chip">${m}</span>`).join('')}
          </div>`
        : '';

    const noteMarkup = plan.note
      ? `<div class="pricing-note-box">
           <span class="pricing-note-dot" aria-hidden="true">✦</span>
           <span>${plan.note}</span>
         </div>`
      : '';

    return `
      <article class="pricing-card ${cardClass}" data-sheet="${sheetSpec}" tabindex="0" role="button" aria-label="${plan.name}">
        <div class="pricing-top">
          <div>
            <span class="pricing-badge">${plan.badge}</span>
            <h3 class="pricing-name">${plan.name}</h3>
            <p class="pricing-sub">${plan.subtitle}</p>
          </div>
          <div class="pricing-price-box">
            <span class="pricing-price">${plan.price}</span>
            <span class="pricing-unit">${plan.unit}</span>
          </div>
        </div>
        ${modelsMarkup}
        <ul class="pricing-features">
          ${plan.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
        ${noteMarkup}
        <div class="pricing-cta-row">
          <span class="pricing-tag">${plan.tag}</span>
          <button class="pricing-btn" type="button">${ctaText}</button>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================================================
// Render Full In-App Usage Guide (No External Feishu Redirect)
// ==========================================================================
function buildInAppGuideHTML(prefix = 'inline') {
  const activeRoute =
    FEISHU_GUIDE.deviceRoutes.find((r) => r.id === state.selectedDevice) ||
    FEISHU_GUIDE.deviceRoutes[0];

  return `
    <div class="doc-block-card doc-block-card--mint">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <span style="font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;background:#09090b;color:#f2e400;">App 内置完整版</span>
        <span style="font-size:11.5px;font-weight:700;opacity:0.75;">站内直接阅读 · 无需跳转</span>
      </div>
      <h3 class="doc-block-title" style="font-size:20px;margin-bottom:4px;">${FEISHU_GUIDE.title}</h3>
      <p style="margin:0;font-size:13px;opacity:0.76;">${FEISHU_GUIDE.subtitle}</p>
      <div style="display:flex;align-items:center;gap:12px;margin-top:12px;padding-top:10px;border-top:1px solid rgba(0,0,0,0.08);">
        <img src="./assets/logos/codex.png" alt="Codex" style="width:28px;height:28px;border-radius:7px;object-fit:contain;" />
        <img src="./assets/logos/openai.png" alt="OpenAI" style="width:24px;height:24px;object-fit:contain;" />
        <img src="./assets/logos/claude.png" alt="Claude" style="width:24px;height:24px;object-fit:contain;" />
        <img src="./assets/logos/gemini.png" alt="Gemini" style="width:24px;height:24px;object-fit:contain;" />
      </div>
    </div>

    <div class="doc-block-card">
      <div class="doc-callout"><strong>✅ 先记住：</strong>${FEISHU_GUIDE.keyReminder}</div>
    </div>

    <div class="doc-block-card">
      <h4 class="doc-block-title">🧭 一、这份说明书怎么用</h4>
      <ol class="step-list">
        ${FEISHU_GUIDE.howToUse
          .map((item, idx) => `<li><span class="step-num">${idx + 1}</span><span>${item}</span></li>`)
          .join('')}
      </ol>
    </div>

    <div class="doc-block-card">
      <h4 class="doc-block-title">🗂️ 二、四类账号先分清</h4>
      <table class="doc-table">
        <thead>
          <tr><th>名称</th><th>主要用途</th></tr>
        </thead>
        <tbody>
          ${FEISHU_GUIDE.fourAccounts
            .map((row) => `<tr><td>${row.name}</td><td>${row.role}</td></tr>`)
            .join('')}
        </tbody>
      </table>
    </div>

    <div class="doc-block-card">
      <h4 class="doc-block-title">💻 三、按设备选择路线</h4>
      <div class="device-pills" data-device-group="${prefix}">
        ${FEISHU_GUIDE.deviceRoutes
          .map(
            (r) => `
            <button type="button" class="device-pill-btn ${r.id === state.selectedDevice ? 'active' : ''}" data-device-id="${r.id}">
              ${r.device}
            </button>`
          )
          .join('')}
      </div>
      <div class="device-advice-box" data-device-advice="${prefix}">
        <strong>${activeRoute.device}：</strong>${activeRoute.advice}
      </div>
    </div>

    <div class="doc-block-card">
      <h4 class="doc-block-title">🛠️ 四、Codex 使用流程</h4>
      <ol class="step-list">
        ${FEISHU_GUIDE.codexFlow
          .map((item, idx) => `<li><span class="step-num">${String.fromCharCode(97 + idx)}</span><span>${item}</span></li>`)
          .join('')}
      </ol>
      <div class="doc-callout doc-callout--warn" style="margin-top:14px;">
        <strong>🔐 安全原则：</strong>${FEISHU_GUIDE.securityPrinciple}
      </div>
    </div>

    <div class="doc-block-card">
      <h4 class="doc-block-title">🍎 五、Apple ID 与 Google 账号使用流程</h4>
      <ol class="step-list">
        ${FEISHU_GUIDE.appleGoogleFlow
          .map((item, idx) => `<li><span class="step-num">${String.fromCharCode(102 + idx)}</span><span>${item}</span></li>`)
          .join('')}
      </ol>
    </div>

    <div class="doc-block-card">
      <h4 class="doc-block-title">✅ 六、完成前自检（可勾选保存）</h4>
      <div class="checklist-items">
        ${FEISHU_GUIDE.checklist
          .map((item, idx) => {
            const checked = !!state.checkedMap[idx];
            return `
              <label class="check-row ${checked ? 'checked' : ''}">
                <input type="checkbox" data-check-idx="${idx}" ${checked ? 'checked' : ''} />
                <span>${item}</span>
              </label>
            `;
          })
          .join('')}
      </div>
      <p style="margin:12px 0 0;font-size:12px;line-height:1.5;color:rgba(235,235,245,0.55);">
        📌 ${FEISHU_GUIDE.versionNote}
      </p>
    </div>

    <div class="doc-block-card">
      <h4 class="doc-block-title">📚 App 内其他配套教程直达</h4>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button class="hig-secondary-btn" type="button" data-sheet="tutorial:giftcard">🎁 美区礼品卡充值教程（免费） →</button>
        <button class="hig-secondary-btn" type="button" data-sheet="tutorial:mastercard">💳 万事达卡注册充值教程（¥188 专项） →</button>
        <button class="hig-secondary-btn" type="button" data-sheet="tutorial:payment">🛡️ AI 订阅支付教程与防拒付说明 →</button>
        <button class="hig-secondary-btn" type="button" data-sheet="product:vpn">🌐 VPN 稳定网络服务配置指南 →</button>
      </div>
    </div>
  `;
}

function renderInlineDocs() {
  const container = document.getElementById('docsInlineContainer');
  if (!container) return;
  container.innerHTML = buildInAppGuideHTML('inline');
}

// ==========================================================================
// Segmented Control & Dock Navigation
// ==========================================================================
function setActiveTab(tab) {
  state.activeTab = tab;
  const seg = document.querySelector('.segmented-control');
  const tabStart = document.getElementById('tabStart');
  const tabRecent = document.getElementById('tabRecent');
  const panelMain = document.getElementById('panelMain');
  const panelDocs = document.getElementById('panelDocs');

  seg.setAttribute('data-active', tab);
  const isStart = tab === 'start';

  tabStart.classList.toggle('active', isStart);
  tabStart.setAttribute('aria-selected', String(isStart));
  tabRecent.classList.toggle('active', !isStart);
  tabRecent.setAttribute('aria-selected', String(!isStart));

  panelMain.classList.toggle('active', isStart);
  panelDocs.classList.toggle('active', !isStart);

  document.getElementById('appScroll').scrollTo({ top: 0, behavior: 'smooth' });
}

function setActiveDock(name) {
  document.querySelectorAll('.dock-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.dock === name);
  });
}

// ==========================================================================
// Apple HIG Bottom Sheet System (100% In-App)
// ==========================================================================
const overlay = document.getElementById('sheetOverlay');
const sheetKicker = document.getElementById('sheetKicker');
const sheetTitle = document.getElementById('sheetTitle');
const sheetBody = document.getElementById('sheetBody');

function openSheet(kicker, title, html) {
  sheetKicker.textContent = kicker;
  sheetTitle.textContent = title;
  sheetBody.innerHTML = html;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
}

function closeSheet() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
}

function openProductSheet(productKey) {
  const prod = PRODUCT_INTROS[productKey];
  if (!prod) return;

  const logoBanner = prod.logo
    ? `<div style="display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,0.06);">
         <img src="${prod.logo}" alt="${prod.brand}" style="width:44px;height:44px;border-radius:12px;object-fit:contain;background:#fff;padding:4px;" />
         ${prod.secondaryLogo ? `<img src="${prod.secondaryLogo}" alt="OpenAI" style="width:32px;height:32px;object-fit:contain;filter:invert(1);" />` : ''}
         <span style="font-size:13px;color:rgba(235,235,245,0.82);line-height:1.45;">${prod.tagline}</span>
       </div>`
    : `<p class="sheet-summary">${prod.tagline}</p>`;

  const html = `
    ${logoBanner}

    <div class="sheet-card">
      <h4>核心参数与环境要求</h4>
      <table class="doc-table">
        <tbody>
          ${prod.highlights
            .map((h) => `<tr><td>${h.label}</td><td>${h.value}</td></tr>`)
            .join('')}
        </tbody>
      </table>
    </div>

    ${
      prod.command
        ? `<div class="sheet-card">
      <h4>常用配置 / 安装命令</h4>
      <div class="code-box">
        <code>${prod.command}</code>
        <button class="copy-cmd-btn" type="button" data-copy="${prod.command}">复制</button>
      </div>
    </div>`
        : ''
    }

    <div class="sheet-card">
      <h4>标准落地流程</h4>
      <ol class="step-list">
        ${prod.quickSteps
          .map((s, i) => `<li><span class="step-num">${i + 1}</span><span>${s}</span></li>`)
          .join('')}
      </ol>
    </div>

    <button class="hig-primary-btn" type="button" data-jump-pricing="true">查看收费栏与组合套餐</button>
  `;

  openSheet(prod.category, prod.title, html);
}

function openTutorialSheet(tutorialKey) {
  const tut = TUTORIALS[tutorialKey];
  if (!tut) return;

  const html = `
    <p class="sheet-summary">${tut.summary}</p>
    ${tut.sections
      .map(
        (sec) => `
        <div class="sheet-card">
          <h4>${sec.heading}</h4>
          <ol class="step-list">
            ${sec.items
              .map((item, idx) => `<li><span class="step-num">${idx + 1}</span><span>${item}</span></li>`)
              .join('')}
          </ol>
        </div>
      `
      )
      .join('')}
    <button class="hig-secondary-btn" type="button" data-sheet="feishu">在 App 内继续阅读《完整使用说明》 →</button>
  `;

  openSheet(tut.badge, tut.title, html);
}

function openFeishuSheet() {
  openSheet('App 内置说明书 · 全文直读', FEISHU_GUIDE.title, buildInAppGuideHTML('sheet'));
}

function openPlanSheet(planId) {
  const plan = PRICING_PLANS.find((p) => p.id === planId) || PRICING_PLANS[2];

  const sheetModelsMarkup =
    Array.isArray(plan.models) && plan.models.length
      ? `<div class="sheet-models-row">
          ${plan.models.map((m) => `<span class="sheet-model-chip">${m}</span>`).join('')}
        </div>`
      : '';

  const sheetNoteMarkup = plan.note
    ? `<div class="doc-callout" style="background:rgba(242,228,0,0.12);border-color:rgba(242,228,0,0.34);color:#fff9c2;">
        <strong>✨ 全平台支持说明：</strong>${plan.note}
      </div>`
    : '';

  const html = `
    <div class="sheet-card" style="background:linear-gradient(145deg,#eef6f1,#c4e1d1);color:#09090b;">
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
        <span style="font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px;background:#09090b;color:#f2e400;">${plan.badge}</span>
        <span style="font-size:30px;font-weight:800;font-variant-numeric:tabular-nums;">${plan.price}<small style="font-size:12px;font-weight:600;opacity:0.7;"> ${plan.unit}</small></span>
      </div>
      <h4 style="color:#09090b;margin-bottom:4px;">${plan.name}</h4>
      <p style="margin:0;font-size:13px;opacity:0.72;">${plan.subtitle}</p>
      ${sheetModelsMarkup}
    </div>

    ${sheetNoteMarkup}

    <div class="sheet-card">
      <h4>服务包含内容</h4>
      <ol class="step-list">
        ${plan.features
          .map((f, i) => `<li><span class="step-num">${i + 1}</span><span>${f}</span></li>`)
          .join('')}
      </ol>
    </div>

    <div class="doc-callout" style="background:rgba(7,193,96,0.14);border-color:rgba(7,193,96,0.36);color:#d7ffe8;">
      <strong>💬 微信支付提示：</strong>选择你要购买的项目，请在微信上转账支付；确认好你选择的项目后，再跟你的导师说。
    </div>

    <div class="sheet-card" style="display:flex;align-items:center;gap:14px;">
      <div style="width:92px;height:92px;border-radius:14px;background:#fff;padding:5px;flex-shrink:0;">
        <img src="./assets/wechat-qr.jpg" alt="导师微信二维码" style="width:100%;height:100%;object-fit:contain;border-radius:8px;display:block;" />
      </div>
      <div>
        <div style="font-size:11px;font-weight:700;color:#4be38f;margin-bottom:3px;">扫码添加导师微信</div>
        <div style="font-size:14px;font-weight:700;color:#fff;margin-bottom:4px;">微信转账支付后告知导师</div>
        <div style="font-size:12px;color:rgba(235,235,245,0.68);line-height:1.45;">长按或扫一扫添加，发送所选项目与设备型号即可快速安排。</div>
      </div>
    </div>

    <div class="doc-callout doc-callout--warn">
      <strong>🔐 安全承诺：</strong>全程采用屏幕指导或标准文档交付，<strong>绝不索要您的账号密码、短信验证码或支付密码</strong>。
    </div>

    <button class="hig-primary-btn" type="button" data-copy="导师你好，我已确认选择【${plan.name}（${plan.price}）】，准备在微信转账支付，我的设备是：手机 / Mac / Windows">
      复制项目确认信息发给导师
    </button>
  `;

  openSheet('收费栏 · 服务详情', plan.name, html);
}

function openQuickActionSheet() {
  const html = `
    <p class="sheet-summary">快捷直达核心收费项目与 App 内置说明教程：</p>
    <div style="display:flex;flex-direction:column;gap:10px;">
      <button class="hig-primary-btn" type="button" data-sheet="plan:all-in-one">✨ ¥218 全套组合（主流 AI 模型 + 万事达）</button>
      <button class="hig-secondary-btn" type="button" data-sheet="plan:codex-claude">⚡ ¥88 主流 AI 模型安装（Claude / Codex / Gemini 等）</button>
      <button class="hig-secondary-btn" type="button" data-sheet="plan:mastercard">💳 ¥188 虚拟卡万事达开通服务</button>
      <button class="hig-secondary-btn" type="button" data-sheet="product:vpn">🌐 VPN 稳定网络服务配置</button>
      <button class="hig-secondary-btn" type="button" data-sheet="tutorial:giftcard">🎁 免费阅读：美区礼品卡充值教程</button>
      <button class="hig-secondary-btn" type="button" data-sheet="feishu">📘 App 内直读：完整使用说明（6大章节）</button>
    </div>
  `;
  openSheet('快捷入口 · Quick Actions', '立即开始配置', html);
}

// ==========================================================================
// Toast Helper
// ==========================================================================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('higToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function openWeChatQRSheet() {
  const html = `
    <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;">
      <div style="width:248px;height:248px;border-radius:24px;background:#ffffff;padding:12px;box-shadow:0 18px 40px rgba(0,0,0,0.45);">
        <img src="./assets/wechat-qr.jpg" alt="导师专属微信二维码" style="width:100%;height:100%;object-fit:contain;border-radius:14px;display:block;" />
      </div>
      <div class="doc-callout" style="background:rgba(7,193,96,0.16);border-color:rgba(7,193,96,0.42);color:#d7ffe8;text-align:left;width:100%;">
        <strong>💬 办理步骤：</strong>长按识别或使用微信扫一扫添加导师，选择你要购买的项目并在微信转账支付；确认好项目后，直接告知导师即可一对一安排配置。
      </div>
      <button class="hig-primary-btn" type="button" data-jump-pricing="true">返回查看所有收费项目</button>
    </div>
  `;
  openSheet('导师专属微信 · 长按扫码', '添加导师微信办理', html);
}

// ==========================================================================
// Event Wiring
// ==========================================================================
function handleSheetTrigger(spec) {
  if (!spec) return;
  if (spec === 'feishu') {
    openFeishuSheet();
  } else if (spec === 'wechat-qr') {
    openWeChatQRSheet();
  } else if (spec.startsWith('product:')) {
    openProductSheet(spec.split(':')[1]);
  } else if (spec.startsWith('tutorial:')) {
    openTutorialSheet(spec.split(':')[1]);
  } else if (spec.startsWith('plan:')) {
    openPlanSheet(spec.split(':')[1]);
  }
}

document.addEventListener('click', (e) => {
  const copyBtn = e.target.closest('[data-copy]');
  if (copyBtn) {
    const text = copyBtn.getAttribute('data-copy');
    navigator.clipboard?.writeText(text).then(
      () => showToast('已复制到剪贴板 ✓'),
      () => showToast('请手动复制该内容')
    );
    return;
  }

  if (e.target.closest('[data-jump-pricing]')) {
    closeSheet();
    setActiveTab('start');
    setActiveDock('pricing');
    setTimeout(() => {
      document.getElementById('sectionPricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return;
  }

  const devBtn = e.target.closest('[data-device-id]');
  if (devBtn) {
    state.selectedDevice = devBtn.getAttribute('data-device-id');
    const route = FEISHU_GUIDE.deviceRoutes.find((r) => r.id === state.selectedDevice);
    document.querySelectorAll('[data-device-id]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-device-id') === state.selectedDevice);
    });
    document.querySelectorAll('[data-device-advice]').forEach((box) => {
      box.innerHTML = `<strong>${route.device}：</strong>${route.advice}`;
    });
    return;
  }

  const trigger = e.target.closest('[data-sheet]');
  if (trigger) {
    handleSheetTrigger(trigger.getAttribute('data-sheet'));
    return;
  }
});

document.addEventListener('change', (e) => {
  const cb = e.target.closest('input[data-check-idx]');
  if (!cb) return;
  const idx = cb.getAttribute('data-check-idx');
  state.checkedMap[idx] = cb.checked;
  saveChecklistState();

  document.querySelectorAll(`input[data-check-idx="${idx}"]`).forEach((el) => {
    el.checked = cb.checked;
    el.closest('.check-row')?.classList.toggle('checked', cb.checked);
  });

  const doneCount = Object.values(state.checkedMap).filter(Boolean).length;
  showToast(`完成前自检进度：${doneCount} / ${FEISHU_GUIDE.checklist.length}`);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) {
    closeSheet();
  }
  if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.hasAttribute('data-sheet')) {
    e.preventDefault();
    handleSheetTrigger(document.activeElement.getAttribute('data-sheet'));
  }
});

document.getElementById('tabStart').addEventListener('click', () => {
  setActiveTab('start');
  setActiveDock('home');
});

document.getElementById('tabRecent').addEventListener('click', () => {
  setActiveTab('recent');
  setActiveDock('docs');
});

document.getElementById('openInlineDocsBanner')?.addEventListener('click', () => {
  setActiveTab('recent');
  setActiveDock('docs');
});

document.getElementById('fullPowerBtn').addEventListener('click', () => {
  setActiveTab('start');
  setActiveDock('pricing');
  document.getElementById('sectionPricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.getElementById('brandHomeBtn').addEventListener('click', () => {
  setActiveTab('start');
  setActiveDock('home');
  document.getElementById('appScroll').scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.dock-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.dock;
    setActiveDock(target);
    if (target === 'home') {
      setActiveTab('start');
    } else if (target === 'pricing') {
      setActiveTab('start');
      setTimeout(() => {
        document.getElementById('sectionPricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else if (target === 'docs') {
      setActiveTab('recent');
    } else if (target === 'tutorials') {
      setActiveTab('start');
      setTimeout(() => {
        document.getElementById('sectionGuides')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  });
});

document.getElementById('dockFab').addEventListener('click', openQuickActionSheet);
document.getElementById('sheetCloseBtn').addEventListener('click', closeSheet);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeSheet();
});

// Initialize
renderPricing();
renderInlineDocs();
setActiveTab('start');

// ==========================================================================
// Luxury Apple-Grade Opening Reveal Sequence + Auto 5s Confetti (高级开场 + 5秒礼花)
// ==========================================================================
function runOpeningSequence() {
  const splash = document.getElementById('openingSplash');
  const shell = document.getElementById('appShell');

  setTimeout(() => {
    splash?.classList.add('done');
    shell?.classList.add('ui-ready');
    // Launch crisp 5-second celebratory confetti right as main UI opens
    setTimeout(() => {
      launchGrandConfetti(5000);
    }, 180);
  }, 1520);
}
runOpeningSequence();

// ==========================================================================
// Celebratory Fireworks & Confetti Engine (礼花彩蛋粒子引擎)
// ==========================================================================
const confettiCanvas = document.getElementById('confettiCanvas');
const ctx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
const CONFETTI_COLORS = [
  '#FFE600',
  '#FF4D6D',
  '#38BDF8',
  '#A3E635',
  '#FF9F1C',
  '#C084FC',
  '#34D399',
  '#FFFFFF',
  '#FDE047'
];

let particles = [];
let confettiAnimId = null;
let gentleRainActive = false;
let rainFrameCounter = 0;
let stopRainTimer = null;
let hardFadeTimer = null;
let fadeOutMode = false;

function resizeConfettiCanvas() {
  if (!confettiCanvas) return;
  const shell = document.getElementById('appShell');
  const rect = shell.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = rect.width * dpr;
  confettiCanvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener('resize', resizeConfettiCanvas);

function spawnBurst(originX, originY, count = 65, spread = Math.PI * 2, baseAngle = -Math.PI / 2, speedMin = 4.5, speedMax = 12) {
  for (let i = 0; i < count; i++) {
    const angle = baseAngle + (Math.random() - 0.5) * spread;
    const speed = speedMin + Math.random() * (speedMax - speedMin);
    const kindRand = Math.random();
    const kind = kindRand < 0.52 ? 'rect' : kindRand < 0.8 ? 'ribbon' : 'spark';

    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (kind === 'spark' ? 1.5 : 0.8),
      size: kind === 'spark' ? 2.5 + Math.random() * 2.8 : 5 + Math.random() * 6,
      length: 9 + Math.random() * 10,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.24,
      tilt: Math.random() * Math.PI,
      tiltSpeed: 0.08 + Math.random() * 0.14,
      gravity: kind === 'spark' ? 0.16 : 0.11 + Math.random() * 0.06,
      drag: kind === 'spark' ? 0.96 : 0.982,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.05 + Math.random() * 0.07,
      alpha: 1,
      decay: kind === 'spark' ? 0.014 + Math.random() * 0.01 : 0.0045 + Math.random() * 0.003,
      kind
    });
  }
}

function spawnTopRain(count = 4) {
  if (!confettiCanvas) return;
  const w = confettiCanvas.clientWidth || 430;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: -14,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.8 + Math.random() * 2.2,
      size: 5 + Math.random() * 5,
      length: 10 + Math.random() * 7,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.16,
      tilt: Math.random() * Math.PI,
      tiltSpeed: 0.06 + Math.random() * 0.1,
      gravity: 0.025,
      drag: 0.992,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.06 + Math.random() * 0.05,
      alpha: 1,
      decay: 0.0032,
      kind: Math.random() < 0.65 ? 'rect' : 'ribbon'
    });
  }
}

function renderConfettiLoop() {
  if (!ctx || !confettiCanvas) return;
  const w = confettiCanvas.clientWidth || 430;
  const h = confettiCanvas.clientHeight || 820;

  ctx.clearRect(0, 0, w, h);

  if (gentleRainActive) {
    rainFrameCounter++;
    if (rainFrameCounter % 5 === 0 && particles.length < 180) {
      spawnTopRain(2);
    }
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vx *= p.drag;
    p.vy = p.vy * p.drag + p.gravity;
    p.wobble += p.wobbleSpeed;
    p.x += p.vx + Math.sin(p.wobble) * 0.7;
    p.y += p.vy;
    p.rotation += p.rotSpeed;
    p.tilt += p.tiltSpeed;
    p.alpha -= fadeOutMode ? p.decay * 3.8 : p.decay;

    if (p.alpha <= 0 || p.y > h + 40) {
      particles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);

    if (p.kind === 'spark') {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'ribbon') {
      const scaleY = Math.cos(p.tilt);
      ctx.scale(1, Math.max(0.22, Math.abs(scaleY)));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.length / 2, -p.size / 3, p.length, p.size * 0.55);
    } else {
      const scaleX = Math.cos(p.tilt);
      ctx.scale(Math.max(0.18, Math.abs(scaleX)), 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.35);
    }
    ctx.restore();
  }

  if (particles.length > 0 || gentleRainActive) {
    confettiAnimId = requestAnimationFrame(renderConfettiLoop);
  } else {
    confettiAnimId = null;
  }
}

function launchGrandConfetti(durationMs = 5000) {
  resizeConfettiCanvas();
  clearTimeout(stopRainTimer);
  clearTimeout(hardFadeTimer);
  fadeOutMode = false;

  const w = confettiCanvas.clientWidth || 430;
  const h = confettiCanvas.clientHeight || 820;

  // Dual party poppers from left & right + upper center firework blooms
  spawnBurst(w * 0.14, h * 0.78, 52, 1.15, -Math.PI * 0.34, 7.5, 14.5);
  spawnBurst(w * 0.86, h * 0.78, 52, 1.15, -Math.PI * 0.66, 7.5, 14.5);

  setTimeout(() => {
    spawnBurst(w * 0.5, h * 0.28, 70, Math.PI * 2, 0, 3.5, 10.5);
  }, 220);

  setTimeout(() => {
    spawnBurst(w * 0.28, h * 0.36, 42, Math.PI * 2, 0, 3.0, 9.0);
    spawnBurst(w * 0.74, h * 0.34, 42, Math.PI * 2, 0, 3.0, 9.0);
  }, 480);

  gentleRainActive = true;
  if (!confettiAnimId) {
    confettiAnimId = requestAnimationFrame(renderConfettiLoop);
  }

  // Stop spawning new confetti at ~62% of duration so ribbons settle cleanly by ~5s
  stopRainTimer = setTimeout(() => {
    gentleRainActive = false;
  }, Math.max(1200, durationMs - 1900));

  // Gently accelerate fade-out near 4.4s so the canvas finishes cleanly around 5s
  hardFadeTimer = setTimeout(() => {
    fadeOutMode = true;
  }, Math.max(2000, durationMs - 650));
}

function stopConfetti() {
  clearTimeout(stopRainTimer);
  clearTimeout(hardFadeTimer);
  gentleRainActive = false;
  fadeOutMode = false;
  particles = [];
  if (confettiAnimId) {
    cancelAnimationFrame(confettiAnimId);
    confettiAnimId = null;
  }
  if (ctx && confettiCanvas) {
    ctx.clearRect(0, 0, confettiCanvas.clientWidth, confettiCanvas.clientHeight);
  }
}

// ==========================================================================
// Easter Egg Modal Wiring (点击链接弹出彩蛋界面 -> 点进彩蛋触发礼花)
// ==========================================================================
const easterModalOverlay = document.getElementById('easterModalOverlay');
const easterModalTitle = document.getElementById('easterModalTitle');
const easterModalDesc = document.getElementById('easterModalDesc');
const triggerConfettiBtn = document.getElementById('triggerConfettiBtn');
const easterSubActions = document.getElementById('easterSubActions');

function openEasterModal() {
  easterModalOverlay?.classList.add('open');
  easterModalOverlay?.setAttribute('aria-hidden', 'false');
}

function closeEasterModal() {
  easterModalOverlay?.classList.remove('open');
  easterModalOverlay?.setAttribute('aria-hidden', 'true');
}

document.getElementById('easterEggLink')?.addEventListener('click', openEasterModal);
document.getElementById('easterModalClose')?.addEventListener('click', closeEasterModal);
easterModalOverlay?.addEventListener('click', (e) => {
  if (e.target === easterModalOverlay) closeEasterModal();
});

triggerConfettiBtn?.addEventListener('click', () => {
  launchGrandConfetti(5000);
  easterModalTitle.textContent = '礼花已绽放 🎉';
  easterModalDesc.textContent = '璀璨礼花将持续飘落约 5 秒后自然收尾！你也可以随时再放一轮。';
  triggerConfettiBtn.style.display = 'none';
  easterSubActions.style.display = 'grid';
  showToast('🎉 5 秒璀璨礼花已点亮！');
});

document.getElementById('burstMoreConfettiBtn')?.addEventListener('click', () => {
  launchGrandConfetti(5000);
  showToast('🎆 再放一轮 5 秒礼花！');
});

document.getElementById('keepAndReturnBtn')?.addEventListener('click', () => {
  closeEasterModal();
  showToast('✨ 带着礼花继续逛吧');
});

document.getElementById('stopConfettiBtn')?.addEventListener('click', () => {
  stopConfetti();
  triggerConfettiBtn.style.display = '';
  easterSubActions.style.display = 'none';
  easterModalTitle.textContent = '发现一个惊喜彩蛋';
  easterModalDesc.textContent = '恭喜触发隐藏界面彩蛋！点击下方按钮，点亮满屏璀璨礼花与缤纷彩带飘落。';
  closeEasterModal();
  showToast('已收起礼花');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && easterModalOverlay?.classList.contains('open')) {
    closeEasterModal();
  }
});
