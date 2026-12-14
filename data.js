// Codex, Claude, Gemini & VPN Service Hub Data
// All documentation and tutorials render natively inside the app (no external Feishu redirect).

export const PRICING_PLANS = [
  {
    id: 'codex-claude',
    badge: 'AI 编程安装',
    name: 'Claude & Codex 等主流 AI 安装',
    subtitle: '主流 AI 模型一站式安装与全平台配置落地',
    models: ['Claude', 'Codex', 'Gemini', 'Grok', 'Manus', 'Grok Bot'],
    note: '市面主流 AI 模型基本均可安装落地，支持手机与电脑全平台配置（iOS / Android / Mac / Windows）。',
    price: '¥88',
    unit: '/ 套',
    tag: '最受欢迎入门项',
    featured: false,
    accent: 'dark',
    features: [
      'Claude、Codex、Gemini、Grok、Manus、Grok Bot 等主流 AI 安装与调试',
      '覆盖手机端（iPhone / 安卓）与电脑端（Mac / Windows）全平台配置',
      '终端环境、登录校验与项目目录安全权限设置',
      '内置完整《Codex 与美区 Apple ID 使用说明》'
    ]
  },
  {
    id: 'mastercard',
    badge: '支付打通专项',
    name: '虚拟卡万事达开通服务',
    subtitle: 'Mastercard 注册、开卡、充值与海外订阅绑定',
    price: '¥188',
    unit: '/ 套',
    tag: '解决绑卡与 API 扣款',
    featured: false,
    accent: 'dark',
    features: [
      '万事达（Mastercard）美元卡注册与开卡指导',
      '合规入金充值、3DS 验证与美国免税州账单配置',
      '绑定 OpenAI / Claude / Apple 账单防拒付检查',
      '安全限额与日常锁卡使用规范指导'
    ]
  },
  {
    id: 'all-in-one',
    badge: 'Full Power 推荐 · 立省 ¥58',
    name: '主流 AI 模型 + 万事达',
    subtitle: '主流 AI 安装 + 万事达卡一步到位（原价 ¥276）',
    models: ['Claude', 'Codex', 'Gemini', 'Grok', 'Manus', 'Grok Bot'],
    price: '¥218',
    unit: '/ 全套',
    tag: '全套一步到位 · 性价比最高',
    featured: true,
    accent: 'mint',
    features: [
      '包含 Claude、Codex、Gemini、Grok、Manus、Grok Bot 等主流 AI 安装与调试',
      '支持手机与电脑全平台配置，附多模型切换与实用建议',
      '包含虚拟卡万事达全流程注册、充值与海外订阅绑卡指导',
      '全程不索要密码/验证码，一对一售后答疑支持'
    ]
  },
  {
    id: 'vpn-service',
    badge: '配套网络服务',
    name: 'VPN 稳定网络服务',
    subtitle: '专为 Codex / Claude / Gemini 优化的纯净海外节点',
    price: '配套开通',
    unit: '按需咨询',
    tag: '防降智 · 防封号 · 低延迟',
    featured: false,
    accent: 'dark',
    features: [
      '支持 Mac / Windows / iPhone 全平台快速配置',
      '纯净美国/日韩等原生路线，稳定支持 AI 登录与订阅',
      '分流规则配置（国内直连不卡顿，AI 流量稳定走代理）',
      '住宅 IP（独享纯净）：真实海外家庭宽带属性，极低风控，适合 Claude / ChatGPT 账号登录与绑卡防封',
      '机场 IP（高速多线）：多地区低延迟专线节点，性价比高，满足日常代码开发与多设备流畅访问'
    ]
  },
  {
    id: 'giftcard-free',
    badge: '免费福利 · 教程专区',
    name: '美区 Apple 礼品卡充值教程',
    subtitle: '零门槛美区 App Store 余额充值与订阅指南',
    price: '免费',
    unit: '¥0 公开教程',
    tag: 'App 内免费阅读 · 持续更新',
    featured: false,
    accent: 'free',
    actionSheet: 'tutorial:giftcard',
    ctaLabel: '免费看教程',
    features: [
      '无需外币卡，手把手教你用美区礼品卡充值余额',
      '包含官方购买渠道辨别、16 位兑换码入账与防黑卡提醒',
      'App 内直接阅读，后续将持续补充你的专属图文步骤'
    ]
  }
];

export const PRODUCT_INTROS = {
  codex: {
    id: 'codex',
    brand: 'OpenAI',
    logo: './assets/logos/codex.png',
    secondaryLogo: './assets/logos/openai.png',
    category: 'OpenAI · 官方 AI 编程引擎',
    title: '安装 Codex',
    tagline: 'OpenAI 官方 AI 编程助手，支持 Mac 与 Windows 本地项目读写、终端协作与自动化开发。',
    highlights: [
      { label: '适用平台', value: 'macOS (Apple Silicon / Intel) & Windows' },
      { label: '登录方式', value: '使用本人 ChatGPT 账号安全登录' },
      { label: '安装收费', value: '主流 AI 安装套餐仅 ¥88（含调试，手机/电脑均支持）' }
    ],
    quickSteps: [
      '准备受支持的 Mac 或 Windows 电脑及稳定合规的 VPN 网络环境',
      '准备本人控制的邮箱、手机号与 ChatGPT 账号',
      '安装 Codex 桌面端或 CLI（npm i -g @openai/codex），用 ChatGPT 账号登录',
      '选择测试项目文件夹（首次避开含密钥/客户资料的敏感目录）',
      '遵循“先读后改”：先让 Codex 阅读项目结构，再按需授权修改与运行命令'
    ],
    command: 'npm install -g @openai/codex && codex'
  },
  claude: {
    id: 'claude',
    brand: 'Anthropic',
    logo: './assets/logos/claude.png',
    category: 'Anthropic · 官方 Claude Code',
    title: '安装 Claude',
    tagline: 'Anthropic 旗舰级 AI 编程与深度推理代理，长上下文代码理解、重构与排错能力业界顶尖。',
    highlights: [
      { label: '适用平台', value: 'macOS / Windows (原生或 WSL) / Linux' },
      { label: '登录方式', value: 'Claude Pro / Max 订阅账号或 Anthropic Console' },
      { label: '安装收费', value: '主流 AI 安装套餐仅 ¥88（含调试，手机/电脑均支持）' }
    ],
    quickSteps: [
      '确保本机已安装 Node.js 18+ 及 Git 环境，开启稳定 VPN 网络',
      '准备本人独立邮箱注册的 Claude 账号（配合美区礼品卡或万事达卡订阅）',
      '在终端执行官方安装命令安装 Claude Code CLI',
      '进入工作目录运行 claude 完成 OAuth 授权登录',
      '配置项目规则文件，开启高质量全栈代码生成与审查'
    ],
    command: 'npm install -g @anthropic-ai/claude-code && claude'
  },
  gemini: {
    id: 'gemini',
    brand: 'Google',
    logo: './assets/logos/gemini.png',
    category: 'Google · Gemini CLI & 桌面端',
    title: '安装 Gemini',
    tagline: 'Google 官方多模态大模型与 Gemini CLI，拥有超长百万级上下文，擅长全仓分析、文档整理与多模态开发。',
    highlights: [
      { label: '适用平台', value: 'macOS / Windows / Linux 全平台支持' },
      { label: '登录方式', value: '直接使用本人 Google 账号 OAuth 一键登录' },
      { label: '核心优势', value: '免费额度友好、超长上下文、深度联动 Google 生态' }
    ],
    quickSteps: [
      '准备本人长期可用的 Google 账号与稳定合规的 VPN 网络',
      '确保本机已安装 Node.js 18+ 运行环境',
      '在终端执行官方命令安装 Gemini CLI',
      '运行 gemini 命令并通过浏览器完成 Google 账号授权',
      '进入代码或文档目录，即可用自然语言读写分析整个项目'
    ],
    command: 'npm install -g @google/gemini-cli && gemini'
  },
  vpn: {
    id: 'vpn',
    brand: '网络服务',
    logo: '',
    category: '配套基础设施 · VPN 网络服务',
    title: 'VPN 网络服务配置',
    tagline: '稳定、低延迟、纯净地区的网络环境是顺畅登录与使用 Codex、Claude、Gemini 的首要前提。',
    highlights: [
      { label: '支持设备', value: 'iPhone / iPad / Mac / Windows 一键同步' },
      { label: '住宅 IP', value: '独享原生家庭宽带 IP，低风控防降智，适合高安全登录与绑卡订阅' },
      { label: '机场 IP', value: '高速多地区专线节点，高性价比、低延迟，适合日常开发与多端流畅使用' }
    ],
    quickSteps: [
      '根据你的设备组合（iPhone + Mac / 仅 Mac / 仅 Windows）选择对应客户端',
      '导入纯净美国 / 新加坡 / 日本等 AI 友好地区节点，避开高风险共享免费节点',
      '开启终端代理（HTTP/SOCKS5）与规则分流，确保 CLI 与桌面端都能正常连通',
      '固定使用同一地区节点登录 Claude 与 ChatGPT，降低频繁切换 IP 引发的风控'
    ],
    command: ''
  }
};

export const FEISHU_GUIDE = {
  title: 'Codex 安装与美区 Apple ID 使用说明',
  subtitle: '📘 App 内置完整使用说明书 · 给新手看的简明版：先看路线，再按清单操作',
  keyReminder: 'Apple ID、Google 账号和 ChatGPT 账号不是同一个账号。先把账号关系分清，再安装应用；不要把密码、验证码或支付信息交给别人。',
  howToUse: [
    '先根据自己的设备选择路线：iPhone + Mac、只有 Mac、只有 Windows，或只有 iPhone。',
    '再按“准备 → 登录 → 安装 → 首次使用 → 安全检查”的顺序操作。',
    '所有章节、账号对照表、设备路线与完成前自检清单均已完整内置在本 App 内，无需跳转外部网页即可随时查阅。'
  ],
  fourAccounts: [
    { name: 'Apple ID', role: '负责 Apple 设备、App Store 和 iCloud。' },
    { name: 'Google 账号', role: '负责 Gmail、Chrome 同步，以及部分“使用 Google 登录”的服务。' },
    { name: 'ChatGPT 账号', role: '负责 ChatGPT 网页端、移动端，以及 Codex 登录。' },
    { name: '网络工具', role: '只是连接工具，不是账号，也不等于获得某个平台的地区资格。' }
  ],
  deviceRoutes: [
    {
      id: 'iphone-mac',
      device: 'iPhone + Mac',
      advice: 'Mac 安装和运行 Codex；iPhone 负责移动端账号准备和验证。'
    },
    {
      id: 'mac-only',
      device: '只有 Mac',
      advice: '直接在 Mac 上安装 Codex，登录 ChatGPT 账号，选择项目文件夹。'
    },
    {
      id: 'win-only',
      device: '只有 Windows',
      advice: '使用当前官方支持的 Windows 安装方式，登录 ChatGPT 账号后开始。'
    },
    {
      id: 'iphone-only',
      device: '只有 iPhone',
      advice: '可以完成账号和安全准备，但 Codex 桌面端仍需要受支持的 Mac 或 Windows。'
    }
  ],
  codexFlow: [
    '准备一台受支持的 Mac 或 Windows 电脑，以及稳定、合规的网络环境。',
    '准备本人控制的邮箱、手机号和 ChatGPT 账号；记住自己最初使用的登录方式。',
    '安装 Codex 后，用 ChatGPT 账号登录；不要使用共享账号或临时验证码。',
    '选择一个项目文件夹。第一次不要直接选择含有密码、密钥、客户资料的目录。',
    '先让 Codex 阅读项目结构和说明文件，再决定是否允许它修改文件或运行命令。'
  ],
  securityPrinciple: '先读后改、先小后大、先确认后授权。任何要求你提供密码、验证码、恢复码或远程控制权限的陌生人，都应立即停止。',
  appleGoogleFlow: [
    '使用本人真实、长期可用的邮箱和手机号注册或登录 Apple ID。',
    '设置独立密码和双重验证，保存恢复方式；不要把 Apple、Google、ChatGPT 设置成同一个密码。',
    '如果涉及美国地区，先确认自己具备相应资格、付款条件和地址信息；不要填写虚假资料。',
    '安装应用时核对应用名称、开发者和隐私说明；不要从陌生网页下载安装包或配置文件。',
    'Chrome 和 Google 账号单独管理；公共电脑不要保存密码、银行卡或浏览器同步信息。'
  ],
  checklist: [
    '我知道 Apple ID、Google 账号、ChatGPT 账号分别负责什么。',
    '我使用本人邮箱、手机号和恢复方式，没有使用共享账号。',
    '我没有把密码、验证码、支付信息交给第三方。',
    '我已经先阅读 Codex 的项目范围，再允许它执行修改。',
    '我已核对本 App 内置的支付与账号安全规范后再开始操作。'
  ],
  versionNote: '原生 Logo 仅用于教学识别；商标和品牌权利归各自权利人所有。产品入口、账号资格和界面会变化，本说明作为长期可复用的核心操作规范。'
};

export const TUTORIALS = {
  payment: {
    id: 'payment',
    badge: '支付指南 · App 内阅读',
    title: 'AI 订阅支付教程',
    subtitle: 'OpenAI Plus / Codex、Claude Pro 与 Gemini 主流合规支付方案对比',
    summary: '订阅海外 AI 服务最常见的问题是国内普通银行卡无法直接扣款或触发风控。这里整理了最稳妥的支付路径与避坑要点。',
    sections: [
      {
        heading: '一、三种主流支付方案对比',
        items: [
          '方案 A：美区 Apple ID + Apple 礼品卡内购（免费教程）— 通过 iPhone/iPad 的 App Store 订阅 ChatGPT / Claude，全程走苹果官方扣款，成功率极高。',
          '方案 B：虚拟卡万事达（Mastercard）网页直付（¥188 开通指导 / 组合套餐 ¥218）— 适合需要在网页端直接订阅、购买 API 额度或无 iPhone 的用户。',
          '方案 C：本人持有的境外实体 Visa / Mastercard — 可直接绑定官方 Billing 页面使用。'
        ]
      },
      {
        heading: '二、美国免税州账单地址说明',
        items: [
          '填写美国账单地址（Billing Address）时，部分州会收取 6%~10% 的消费税。',
          '美国常见免税州：俄勒冈州（Oregon, OR）、特拉华州（Delaware, DE）、蒙大拿州（Montana, MT）、新罕布什尔州（New Hampshire, NH）、阿拉斯加州（Alaska, AK）。',
          '请确保账单地址的州、城市与邮编（ZIP Code）准确匹配，勿随意乱填。'
        ]
      },
      {
        heading: '三、避免支付被拒（Card Declined）的关键细节',
        items: [
          '网络环境纯净：支付时保持稳定美国节点，避免中途切换国家或同时开启多个代理。',
          '卡内预留缓冲余额：例如订阅 $20/月，建议卡内至少留 $22~$25（应对 $1 预授权校验）。',
          '不要短时间反复点击支付：连续失败 2 次即暂停检查，避免触发账号风控。'
        ]
      }
    ]
  },
  giftcard: {
    id: 'giftcard',
    badge: '免费教程 · 美区礼品卡',
    title: '美区礼品卡充值教程（免费）',
    subtitle: '零门槛免费教程 · 后续可随时替换为你提供的专属图文版本',
    summary: '美区 Apple 礼品卡充值教程完全免费开放！没有海外银行卡的用户，可以通过正规渠道购买美区 Apple Gift Card 充值到美区 Apple ID 余额，再用 App Store 内购安全订阅。',
    sections: [
      {
        heading: '一、购买正规美区 Apple Gift Card',
        items: [
          '正规渠道 1：通过支付宝「出境」切换至美国地区，在「折扣礼卡 / Pockyt Shop」选择「App Store & iTunes US」，支持自定义金额（如 $20 / $25）人民币直接结算。',
          '正规渠道 2：苹果美国官网（apple.com）或 Amazon US 官方自营购买电子礼品卡（Email Delivery）。',
          '重要提醒：切勿购买远低于汇率的陌生渠道“黑卡”，否则极易导致 Apple ID 被停用。'
        ]
      },
      {
        heading: '二、在 iPhone App Store 中兑换入账',
        items: [
          '打开 App Store（仅在 App Store 登录美区账号，不要在系统「设置 → iCloud」中登录陌生账号）。',
          '点击右上角头像 → 选择「兑换礼品卡或代码（Redeem Gift Card or Code）」。',
          '点击「手动输入代码」，输入 16 位「X」开头的兑换码完成兑换，余额立即生效。'
        ]
      },
      {
        heading: '三、用余额订阅并同步到电脑端',
        items: [
          '在美区 App Store 下载官方正版 ChatGPT（OpenAI）或 Claude（Anthropic PBC）。',
          '在 App 内升级 Plus / Pro，确认使用 Apple Account 余额完成支付。',
          '订阅成功后，同一账号在 Mac / Windows 网页端、Codex 与 Claude CLI 中权益自动同步。'
        ]
      }
    ]
  },
  mastercard: {
    id: 'mastercard',
    badge: '虚拟卡 · ¥188 专项 / ¥218 组合',
    title: '万事达卡注册充值教程',
    subtitle: '海外订阅与 API 扣款专用 Mastercard 注册、实名、充值与绑卡全流程',
    summary: '需要在网页端直接订阅 ChatGPT Plus / Claude Pro，或充值 OpenAI / Anthropic / Google API 额度时，一张支持 USD 结算的万事达卡（Mastercard）是最灵活的方案。',
    sections: [
      {
        heading: '一、注册与身份核验（KYC）准备',
        items: [
          '选择支持合规注册、支持 3DS 验证且可签发 AI 友好 BIN 段 Mastercard 的平台。',
          '准备本人常用邮箱（建议 Gmail / Outlook）、本人手机号及有效证件。',
          '完成账号注册与实名核验后，立即开启双重验证（2FA）保障资金安全。'
        ]
      },
      {
        heading: '二、开卡与美元余额充值',
        items: [
          '申请「Mastercard 美元卡（USD）」，优先挑选稳定支持 OpenAI / Anthropic 的卡段。',
          '核对开卡费与充值手续费明细，通过合规方式入金并划转至卡片余额（建议多预留 $3~$5）。'
        ]
      },
      {
        heading: '三、绑定账单页与日常风控维护',
        items: [
          '准确填入 16 位卡号、有效期（MM/YY）、安全码（CVV）与匹配的免税州账单地址。',
          '若弹出 3DS 校验验证码，在发卡平台 App 或注册邮箱中确认即可完成绑卡。',
          '建议设置单笔限额并在不使用时临时锁卡（Freeze），防止意外续费。需要一对一协助可直接选择 ¥188 单项或 ¥218 全套组合。'
        ]
      }
    ]
  }
};
