/* ==========================================================================
   AdTech Signal Handbook — Shared Interactive UI & Fun Enhancement Engine
   100% Offline, Classic Script (file:/// friendly), Zero External Calls
   ========================================================================== */
(function () {
  if (window.__ADTECH_FUN_INIT__) return;
  window.__ADTECH_FUN_INIT__ = true;

  var PROFILE_KEY = 'em_fun_profile_v1';
  var SOUND_KEY = 'em_fun_sound_v1';

  var CHECKLIST_KEYS = [
    { key: 'em_mod1_checklist_v2', total: 8 },
    { key: 'em_mod2_checklist_v1', total: 8 },
    { key: 'em_mod3_checklist_v1', total: 8 },
    { key: 'em_mod4_checklist_v1', total: 6 },
    { key: 'em_mod5_checklist_v1', total: 6 },
    { key: 'em_mod6_checklist_v1', total: 6 },
    { key: 'em_mod7_checklist_v1', total: 6 },
    { key: 'em_mod8_checklist_v1', total: 6 },
    { key: 'em_mod9_checklist_v1', total: 4 },
    { key: 'em_mod10_checklist_v1', total: 4 },
    { key: 'em_mod11_checklist_v1', total: 4 },
    { key: 'em_mod12_checklist_v1', total: 4 },
    { key: 'em_mod13_checklist_v1', total: 4 },
    { key: 'em_mod14_checklist_v1', total: 4 }
  ];

  var MODULES = [
    { id: '01', label: 'M1', phase: 1, title: '模块 1 · Events Manager（Web 侧）全景解读', file: './01-events-manager-web.html' },
    { id: '02', label: 'M2', phase: 1, title: '模块 2 · Events API（S2S 服务端回传）深度拆解', file: './02-events-api.html' },
    { id: '03', label: 'M3', phase: 1, title: '模块 3 · Signal 回传后的“后处理”核心引擎', file: './03-signal-post-processing.html' },
    { id: '04', label: 'M4', phase: 2, title: '模块 4 · TikTok Pixel 浏览器端原理与信号衰减', file: './04-pixel-and-signal-loss.html' },
    { id: '05', label: 'M5', phase: 2, title: '模块 5 · 上游生态与第三方集成（Shopify/sGTM/Tracker）', file: './05-upstream-ecosystem-integrations.html' },
    { id: '06', label: 'M6', phase: 3, title: '模块 6 · 归因系统（Attribution）与跨平台“罗生门”', file: './06-attribution-and-discrepancy.html' },
    { id: '07', label: 'M7', phase: 3, title: '模块 7 · 转化信号如何驱动广告算法与出价优化', file: './07-ads-ranking-and-optimization.html' },
    { id: '08', label: 'M8', phase: 3, title: '模块 8 · 广告报表、受众反哺与商品目录（VSA）', file: './08-reporting-audiences-catalog.html' },
    { id: '09', label: 'M9', phase: 4, title: '模块 9 · 海外效果广告完整生命周期全景图', file: './09-full-ads-lifecycle.html' },
    { id: '10', label: 'M10', phase: 4, title: '模块 10 · 非常规玩家与对抗图谱总专题', file: './10-arbitrage-fraud-and-edge-cases.html' },
    { id: '11', label: 'M11', phase: 4, title: '模块 11 · 行业终局未解难题 & 全链路排障总手册', file: './11-unsolved-problems-and-troubleshooting.html' },
    { id: '12', label: 'M12', phase: 5, title: '模块 12 · 全渠道信号扩展（App / SKAN 4.0 / CRM / Web2App）', file: './12-app-offline-crm-signals.html' },
    { id: '13', label: 'M13', phase: 5, title: '模块 13 · 全球数据隐私合规、PETs 隐私计算与数据洁净室', file: './13-privacy-pets-and-clean-rooms.html' },
    { id: '14', label: 'M14', phase: 5, title: '模块 14 · Signal 平台工程演进、AI 新范式与 RD 架构成长', file: './14-signal-engineering-ai-and-career.html' }
  ];

  var QUICK_TOOLS = [
    { title: '🏠 返回总控主页 & 精炼厂分拣小游戏', sub: '含实时信号流画布、37词词典、66项总进度与小游戏', tag: '总控台', href: './index.html' },
    { title: '🎓 全系列 10 题实战自测（即时评分与解析）', sub: '检验四阶段核心概念与 On-call 定界能力', tag: '互动工具', href: './11-unsolved-problems-and-troubleshooting.html#sec-quiz' },
    { title: '🚨 8 场景 On-call 极速排障控制台', sub: '拿 Key → L1~L5 定界 → 直接复制专业群回复', tag: '互动工具', href: './11-unsolved-problems-and-troubleshooting.html#sec-console' },
    { title: '🧪 EMQ 匹配质量动态估算器', sub: '自由组合 ttclid / _ttp / Email / Phone 实时看 EMQ 涨跌', tag: '互动工具', href: './01-events-manager-web.html#sec-emq-sim' },
    { title: '📊 三层事件漏斗（总上报 vs 去重后 vs 归因）模拟器', sub: '直观体验去重率与归因转化折损', tag: '互动工具', href: './01-events-manager-web.html#sec-funnel' },
    { title: '🩺 Events API Payload 体检仪', sub: '一键体检 6 类真实线上 Payload 翻车报文', tag: '互动工具', href: './02-events-api.html#sec-inspector' },
    { title: '🧭 EAPI 5 大接入方案选型器', sub: '按客户类型与研发能力推荐最佳接入路径', tag: '互动工具', href: './02-events-api.html#sec-selector' },
    { title: '⚙️ 后处理 6 步“信号精炼厂”变身步进器', sub: '观察 1 条原始脏报文如何蜕变为标准下游信号', tag: '互动工具', href: './03-signal-post-processing.html#sec-stepper' },
    { title: '⏱️ 5min 合并 + 48h 去重时间轴模拟器', sub: '拖动延迟滑块看 Pixel 与 EAPI 是合并、去重还是漏判', tag: '互动工具', href: './03-signal-post-processing.html#sec-dedup-sim' },
    { title: '🛡️ 浏览器信号生存模拟器（ITP / LTP / AdBlocker）', sub: '对比纯 Pixel 与自有域 sGTM + EAPI 存活率', tag: '互动工具', href: './04-pixel-and-signal-loss.html#sec-surv-sim' },
    { title: '🕵️ 上游诡异脏数据破案仪（Shopify / sGTM / Tracker）', sub: '输入怪异线上症状，秒查上游生态元凶', tag: '互动工具', href: './05-upstream-ecosystem-integrations.html#sec-detective' },
    { title: '🎭 五大后台归因“罗生门”交互模拟器', sub: '同 1 笔订单为何在 TikTok/Meta/Google/GA4/ERP 各不相同', tag: '互动工具', href: './06-attribution-and-discrepancy.html#sec-sim' },
    { title: '⚡ eCPM 信号冲击计算器（oCPM / VBO）', sub: '模拟 Signal 断流 30% 如何引发竞价掉量死亡螺旋', tag: '互动工具', href: './07-ads-ranking-and-optimization.html#sec-sim' },
    { title: '💎 Signal 提效与 ROAS 杠杆计算器', sub: '量化 EMQ 与 Catalog 匹配率提升对放量效率的拉动', tag: '互动工具', href: './08-reporting-audiences-catalog.html#sec-roas-sim' },
    { title: '👗 $89 连衣裙 24 小时全链路漂流记步进器', sub: '从曝光竞价到归因模型回流 8 大子系统串联', tag: '互动工具', href: './09-full-ads-lifecycle.html#sec-journey' },
    { title: '🔍 后端“奇怪校验代码”真实对抗动机反查器', sub: '看懂为什么代码里写满域名白名单、母 Pixel 限制与金额截断', tag: '互动工具', href: './10-arbitrage-fraud-and-edge-cases.html#sec-decoder' },
    { title: '🔀 全渠道信号形态对比器（Web / MMP / SKAN / CRM / W2A）', sub: '一眼对标五大渠道的匹配键、延迟、归因裁判与工程坑', tag: '互动工具', href: './12-app-offline-crm-signals.html#sec-sim' },
    { title: '⚖️ 全球隐私合规与信号路由裁决模拟器', sub: '组合属地×同意状态×行业，秒查机房隔离、LDU与Core Setup动作', tag: '互动工具', href: './13-privacy-pets-and-clean-rooms.html#sec-sim' },
    { title: '🧭 Signal 后端 PRD 需求评审“避坑雷达”检查器', sub: '5 类经典 PM 需求一键生成 Tech Lead 级灵魂追问', tag: '互动工具', href: './14-signal-engineering-ai-and-career.html#sec-radar' }
  ];

  var QUICK_TERMS = [
    { title: 'EMQ (Event Match Quality)', sub: '0–10 分匹配把握度；PageView 5 分正常，支付页冲 7.5+', tag: '术语 · M1', href: './01-events-manager-web.html#sec-emq-sim' },
    { title: 'ttclid / fbc / gclid (Click ID)', sub: '广告点击落地页携带的唯一点击标识，确定性匹配权重最高', tag: '术语 · M2', href: './02-events-api.html#sec-engineering' },
    { title: '_ttp / _fbp (第一方浏览器 Cookie)', sub: 'Pixel JS 在广告主自家域名下写入的第一方会话 Cookie', tag: '术语 · M2', href: './02-events-api.html#sec-engineering' },
    { title: '5min 合并 + 48h 去重 (Deduplication)', sub: '先到先留，5 分钟内互补参数，48 小时内严格去重', tag: '术语 · M3', href: './03-signal-post-processing.html#sec-dedup-sim' },
    { title: 'LDU (Limited Data Use)', sub: '应对加州 CCPA/CPRA，禁用于个性化定向与受众', tag: '术语 · M2', href: './02-events-api.html#sec-protocol' },
    { title: 'Core Setup / Data Restrictions', sub: '医疗/金融敏感行业自动剥离 URL 参数与限制优化', tag: '术语 · M1', href: './01-events-manager-web.html#sec-advertiser' },
    { title: 'Consent Mode v2', sub: 'Google 欧盟同意信号：拒绝 Cookie 时改发匿名 Ping + 建模补齐', tag: '术语 · M1', href: './01-events-manager-web.html#sec-product' },
    { title: 'Catalog Match Rate (目录匹配率)', sub: 'content_id 与商品目录 SKU 精确匹配比例（建议 ≥90%）', tag: '术语 · M1', href: './01-events-manager-web.html#sec-catalog' },
    { title: 'Custom Conversions (自定义转化)', sub: '不改代码基于事件+规则动态派生高价值优化目标', tag: '术语 · M1', href: './01-events-manager-web.html#sec-concepts' },
    { title: 'Bad Hash Blocklist (空串假哈希)', sub: 'SHA-256("") = e3b0c442... 骗过格式校验但匹配为 0', tag: '术语 · M1', href: './01-events-manager-web.html#sec-pitfalls' },
    { title: 'Winsorization (极值金额截断)', sub: '保留转化计数同时封顶 value=999999 防 VBO 梯度爆炸', tag: '术语 · M3', href: './03-signal-post-processing.html#sec-identity' },
    { title: 'Traffic Permissions (域名白名单)', sub: '仅授权域名可向 Pixel 发事件，粉碎竞对信号投毒', tag: '术语 · M1', href: './01-events-manager-web.html#sec-advertiser' },
    { title: 'Partial Success (批处理部分成功)', sub: '1,000 条 Batch 错 1 条只拒 1 条，放行其余 999 条', tag: '术语 · M2', href: './02-events-api.html#sec-product' },
    { title: 'Conversion Adjustments (转化调整)', sub: '按 transaction_id 事后撤回退货单或修改转化金额', tag: '术语 · M2', href: './02-events-api.html#sec-product' },
    { title: 'Identity Graph (身份图谱)', sub: '缝合 Click ID / Cookie / 哈希邮箱手机实现跨设备归因', tag: '术语 · M3', href: './03-signal-post-processing.html#sec-identity' },
    { title: 'Shadow Traffic Diff (影子双跑)', sub: '1% 线上流量旁路比对输出差异，后处理发布必备防线', tag: '术语 · M3', href: './03-signal-post-processing.html#sec-distributed' },
    { title: 'Safari ITP (7天/24小时上限)', sub: '限制前端 JS 写入的第一方 Cookie 寿命至 7d / 24h', tag: '术语 · M4', href: './04-pixel-and-signal-loss.html#sec-itp' },
    { title: 'iOS 17+ Link Tracking Protection (LTP)', sub: 'Safari 隐私浏览与邮件自动切除 URL 点击参数', tag: '术语 · M4', href: './04-pixel-and-signal-loss.html#sec-killers' },
    { title: 'Double-Hashing (二次哈希惨案)', sub: '手动+模板重复 SHA-256 两次，长度仍 64 位但匹配归零', tag: '术语 · M4', href: './04-pixel-and-signal-loss.html#sec-stories' },
    { title: 'Subdomain Cookie 作用域陷阱', sub: 'www.brand.com 与 checkout.brand.com 跨子域断链', tag: '术语 · M4', href: './04-pixel-and-signal-loss.html#sec-backend' },
    { title: 'Shopify Web Pixels Sandbox', sub: '沙箱隔离禁读 DOM，老脚本读 URL 变 /wpm@.../sandbox/', tag: '术语 · M5', href: './05-upstream-ecosystem-integrations.html#sec-shopify' },
    { title: 'Express Checkout (Shop Pay / Apple Pay)', sub: '商品页一键支付跳页漏单，需 Cart Attributes + Webhook 兜底', tag: '术语 · M5', href: './05-upstream-ecosystem-integrations.html#sec-defense' },
    { title: 'Server-side GTM (sGTM / Stape)', sub: '自有子域云容器分流三巨头 + HTTP Set-Cookie 绕过 ITP', tag: '术语 · M5', href: './05-upstream-ecosystem-integrations.html#sec-sgtm' },
    { title: 'S2S Postback (Voluum / RedTrack)', sub: '套利/联盟靠追踪器维护 clickid ↔ ttclid 纯服务端回调', tag: '术语 · M5', href: './05-upstream-ecosystem-integrations.html#sec-tracker' },
    { title: 'CTA / EVTA (≥6s) / VTA 归因', sub: '点击/深看/曝光归因；TikTok 按互动日回溯，GA4 按转化日', tag: '术语 · M6', href: './06-attribution-and-discrepancy.html#sec-types' },
    { title: 'Click Flooding / 归因劫持与撤回 (-1/+1)', sub: '伪造点击抢 Last-Click；高优点击迟到触发 -1/+1 重算', tag: '术语 · M6', href: './06-attribution-and-discrepancy.html#sec-engine' },
    { title: 'Incrementality Lift & MMM (Meridian / Robyn)', sub: '破除围墙花园重复抢功的因果增量实验与宏观归因', tag: '术语 · M6', href: './06-attribution-and-discrepancy.html#sec-trifecta' },
    { title: 'oCPM / eCPM 灵魂竞价公式', sub: 'eCPM = Bid × pCTR × pCVR × 1000；断流触发掉量螺旋', tag: '术语 · M7', href: './07-ads-ranking-and-optimization.html#sec-ecpm' },
    { title: 'MTL (多任务学习) & PID Pacing', sub: '浅层事件助推精排稀疏正样本 & 预算平滑控速防重置', tag: '术语 · M7', href: './07-ads-ranking-and-optimization.html#sec-stories' },
    { title: 'VBO (价值优化) & Conversion Delay', sub: '专捕高客单鲸鱼买家；延迟转化导致假负样本陷阱', tag: '术语 · M7', href: './07-ads-ranking-and-optimization.html#sec-delay' },
    { title: 'RoaringBitmap 受众 & Billing IVT 退款', sub: '<1,000 人隐私禁投门槛 & T+1 无效点击自动退款', tag: '术语 · M8', href: './08-reporting-audiences-catalog.html#sec-benchmark' },
    { title: 'VSA / ASC / PMax (全自动电商新铁三角)', sub: 'AI 自动投放时代：高质量 Signal + 创意 + 干净目录', tag: '术语 · M8', href: './08-reporting-audiences-catalog.html#sec-benchmark' },
    { title: 'Ads Serving (召回 / 排序 / 竞价 / Pacing)', sub: '毫秒级在线投放引擎四段式骨架，全靠 Signal 喂权重', tag: '术语 · M9', href: './09-full-ads-lifecycle.html#sec-flywheel' },
    { title: 'Pixel Farming (万能母 Pixel 灰产)', sub: '多黑站合养 1 个母 Pixel 跨 BC 共享洗白冷启动', tag: '术语 · M10', href: './10-arbitrage-fraud-and-edge-cases.html#sec-decoder' },
    { title: 'Cloaking (斗篷审核对抗)', sub: '审核展示白页、真实用户 302 跳黑页，造成 Referrer 割裂', tag: '术语 · M10', href: './10-arbitrage-fraud-and-edge-cases.html#sec-table' },
    { title: 'False Positive (风控误杀权衡)', sub: '黑五 20x 爆单限流/保健品误判医疗，防误杀合法大客', tag: '术语 · M10', href: './10-arbitrage-fraud-and-edge-cases.html#sec-fp' },
    { title: '5 层端到端定界漏斗 (L1–L5 SOP)', sub: '拿 pixel_id + event_id + log_id 15 分钟精准定责', tag: '术语 · M11', href: './11-unsolved-problems-and-troubleshooting.html#sec-5layer' },
    { title: 'MMP & SAN (App 归因中立裁判)', sub: 'AppsFlyer / Adjust 居中判功并向自归因媒体发 Postback', tag: '术语 · M12', href: './12-app-offline-crm-signals.html#sec-mmp-skan' },
    { title: 'SKAN 4.0 / Apple AdAttributionKit', sub: '无个人 ID 匿名延迟 Postback + 人群匿名阈值降级', tag: '术语 · M12', href: './12-app-offline-crm-signals.html#sec-mmp-skan' },
    { title: 'Web2App (W2A 订阅增长架构)', sub: '网页测评+Stripe扣款省30%苹果税，直连 Web EAPI 绕开 SKAN', tag: '术语 · M12', href: './12-app-offline-crm-signals.html#sec-w2a' },
    { title: 'CRM / Offline 长窗线索回传', sub: '靠 lead_id/哈希 PII 回传 QualifiedLead，打破垃圾表单诅咒', tag: '术语 · M12', href: './12-app-offline-crm-signals.html#sec-offline-crm' },
    { title: 'EU DMA & IAB TCF v2.2 / GPP', sub: '欧洲数字市场法跨服务隔离红线与全球统一同意字符串协议', tag: '术语 · M13', href: './13-privacy-pets-and-clean-rooms.html#sec-regs' },
    { title: 'TEE 机密计算 & PSI 隐私求交', sub: '硬件加密飞地 + 密码学集合求交，实现数据“可用不可见”', tag: '术语 · M13', href: './13-privacy-pets-and-clean-rooms.html#sec-pets' },
    { title: 'Differential Privacy & Data Clean Rooms', sub: '差分隐私加噪 + k-匿名门槛的数据洁净室（ADH / Snowflake）', tag: '术语 · M13', href: './13-privacy-pets-and-clean-rooms.html#sec-pets' },
    { title: 'DSAR 被遗忘权 & Data Residency', sub: '用户删除请求级联清理 + EU/US/Global 物理机房隔离', tag: '术语 · M13', href: './13-privacy-pets-and-clean-rooms.html#sec-backend' },
    { title: '多租户四车道优先级隔离', sub: 'Test Events / 支付快车道 / 浅层浏览 / 影子验证物理隔离防打爆', tag: '术语 · M14', href: './14-signal-engineering-ai-and-career.html#sec-arch' },
    { title: 'pLTV (预测终身价值合成信号)', sub: '首单第 5 分钟用 ML 预测 90 天 LTV 经 EAPI 回传喂 VBO', tag: '术语 · M14', href: './14-signal-engineering-ai-and-career.html#sec-ai' }
  ];

  var RANKS = [
    { lv: 1, min: 0, name: 'Signal 萌新', icon: '🌱' },
    { lv: 2, min: 150, name: 'Pixel 巡检员', icon: '📡' },
    { lv: 3, min: 350, name: 'EAPI 拆包手', icon: '📦' },
    { lv: 4, min: 600, name: '精炼厂值班长', icon: '⚙️' },
    { lv: 5, min: 900, name: '归因大侦探', icon: '🕵️' },
    { lv: 6, min: 1250, name: 'On-call 定界专家', icon: '🛡️' },
    { lv: 7, min: 1650, name: 'Signal 架构宗师', icon: '🏆' }
  ];

  var BADGES = [
    { id: 'first_step', icon: '🌱', title: '初探信号塔', desc: '访问任意 1 个学习模块' },
    { id: 'phase1_done', icon: '🛡️', title: '自留地守卫者', desc: '完整读完阶段一（M1–M3）' },
    { id: 'phase2_done', icon: '🕵️', title: '上游破案官', desc: '完整读完阶段二（M4–M5）' },
    { id: 'phase3_done', icon: '📈', title: '商业化懂王', desc: '完整读完阶段三（M6–M8）' },
    { id: 'all_visited', icon: '🏆', title: '全链路通关', desc: '全部 14 个模块均已打卡访问' },
    { id: 'action_hero', icon: '✅', title: '落地行动派', desc: '勾选 ≥ 10 项回公司自查清单' },
    { id: 'lab_rat', icon: '🧪', title: '实验狂人', desc: '在 ≥ 3 个模块体验过互动模拟器' },
    { id: 'quiz_master', icon: '🎓', title: '考场战神', desc: '10 题实战自测取得 ≥ 80 分' },
    { id: 'night_owl', icon: '🌙', title: '深夜 On-call 人', desc: '切换体验过深色护眼模式' },
    { id: 'signal_lucky', icon: '⚡', title: '0 报错玄学家', desc: '抽过 On-call 护身符或触发信号彩蛋' }
  ];

  var FORTUNES = [
    { grade: '上上签 · 零报警之神', title: '今日接口全绿，延迟稳如直线', yi: '开 1% Shadow Diff 灰度验证新规则；顺手补一条 drop_reason 埋点', ji: '周五下午 5 点裸改 48h 去重窗口', tip: '硬核冷知识：空串 "" 的 SHA-256 永远是 e3b0c44298fc1c149afbf4c8996fb924...，记得放进 Bad Hash 黑名单！' },
    { grade: '大吉 · EMQ 满格', title: '匹配率飙红，算法夸你喂得好', yi: '帮大客排查 sGTM 自有域 HTTP Set-Cookie 续命', ji: '把 PageView 的 5.1 EMQ 当 P1 故障排查', tip: '硬核冷知识：PageView 用户还没留资，EMQ 4.5–6 分完全正常；真正要冲 7.5+ 的是 CompletePayment！' },
    { grade: '大吉 · 一眼定界', title: '群里刚 @ 你，10 分钟拿出铁证', yi: '先要 pixel_id + event_id + log_id 三件套再开口', ji: '没看日志就顺嘴猜“可能是下游归因挂了”', tip: '硬核冷知识：EAPI 返回 200 OK 但看板为 0，头号嫌疑犯是生产忘删 test_event_code，全流进了测试旁路！' },
    { grade: '中吉 · 稳如老狗', title: '黑五 20x 洪峰优雅扛过', yi: '检查核心大客限流白名单梯度与降级预案', ji: '直接给高客单测试单 value=9999999 放行喂给 VBO', tip: '硬核冷知识：极值金额推荐做 Winsorization 封顶截断而非整条丢弃——既保住转化正样本，又护住模型不梯度爆炸！' },
    { grade: '上签 · 防坑大师', title: '提前抓出客户 Double-Hashing 惨案', yi: '用测试邮箱原文比对客户传来的 64 位哈希值', ji: '看到 64 位十六进制就以为 PII 一定没问题', tip: '硬核冷知识：前端手动 SHA-256 一次、GTM 模板又自动 SHA-256 一次，长度依然 64 位，但匹配率直接归零！' },
    { grade: '大吉 · 沙箱克星', title: '一眼识破 Shopify /wpm@ 幽灵 URL', yi: '引导客户升级官方 Web Pixels API 读 event.context.document.location', ji: '怀疑黑客把客户网站路径改成了 /sandbox/modern/', tip: '硬核冷知识：Shopify Checkout Extensibility 把追踪代码关在沙箱里，老代码读 window.location 会暴露沙箱内部路径！' },
    { grade: '上上签 · 归因清醒者', title: '老板再也不拿 GA4 拷打 TikTok 报表了', yi: '用“点击日回溯 vs 转化日 + EVTA”三句话讲清口径差', ji: '把 TikTok + Meta + Google 三平台归因数直接相加对标 ERP', tip: '硬核冷知识：三巨头各自按自家归因窗抢功，总和经常是仓库实际发货数的 1.8–2.5 倍，看真相得靠 Lift 与 MMM！' },
    { grade: '中吉 · 合并窗守护者', title: 'Pixel 与 EAPI 完美互补不互杀', yi: '提醒客户别每小时整点 Cron 批跑 EAPI，改成秒级异步队列', ji: '让 EAPI 晚 1 小时到达导致白白错过 5 分钟合并窗', tip: '硬核冷知识：TikTok 5 分钟内同 event_id 互补合并参数，5 分钟~48 小时严格去重丢弃！' },
    { grade: '大吉 · 漏单捕手', title: '揪出 Apple Pay / Shop Pay 一键结账盲区', yi: '给欧美独立站配 Cart Attributes 透传 + Webhook 服务端兜底', ji: '以为所有买单都会乖乖经过 Thank You 页面', tip: '硬核冷知识：欧美独立站 30%–50% 订单走 Express Checkout 一键浮层，根本不触发常规结账页 Pixel！' },
    { grade: '上签 · 隐私合规盾', title: 'LDU 与 Core Setup 红线滴水不漏', yi: '确认加州 LDU 标记已透传至下游受众与定向模块', ji: '在医疗/金融客户 URL 参数里明文携带病症或身份证号', tip: '硬核冷知识：Meta Health & Wellness 的 Core Setup 一旦触发，会直接剥离 URL 路径并封禁中下游转化优化！' },
    { grade: '大吉 · 模型伯乐', title: '浅层事件全报齐，MTL 精排起飞', yi: '让客户把 ViewContent / AddToCart / InitiateCheckout 全漏斗报齐', ji: '觉得“只要报了 CompletePayment 就万事大吉”', tip: '硬核冷知识：精排模型靠多任务学习（MTL）共享底座，高频浅层事件量是下单的 10–50 倍，能帮模型极速过冷启动！' },
    { grade: '中吉 · 冷静控盘', title: '避开 PID Pacing 冷启动重置坑', yi: '扩量时每次调预算温和控制在 20%–30% 以内', ji: '刚跑顺就半夜手痒把预算猛翻 3 倍', tip: '硬核冷知识：大幅突改预算或优化目标会打乱 PID 控速与探索分布，极易触发 Learning Phase 重置导致 CPA 飙升！' },
    { grade: '上上签 · 跨子域神探', title: '一眼发现 Cookie 域名少了那个点', yi: '检查 Set-Cookie 的 Domain 是否写成了 .brand.com', ji: '把 Cookie 绑死在 www.brand.com 导致跳 checkout 子域丢 _ttp', tip: '硬核冷知识：www.brand.com 下写的 Cookie 默认不会发给 checkout.brand.com，必须显式设为根域 .brand.com！' },
    { grade: '大吉 · 反作弊火眼', title: '精准拦截母 Pixel 灰产且零误杀大客', yi: '给高风险跨主体 BC 共享上分级预警而非一刀切封禁', ji: '不看置信度直接封掉大客大促 20x 爆单流量', tip: '硬核冷知识：风控最难的不是抓黑产，而是平衡 False Positive——误杀一个合规大品牌 2 小时可能损失百万消耗！' }
  ];

  // --- Profile State Helpers ---
  function loadProfile() {
    var def = { visited: {}, read: {}, badges: {}, tools: {}, bonusXp: 0, quizBest: 0, gameBest: 0, draws: 0 };
    try {
      var raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
      return {
        visited: raw.visited || {},
        read: raw.read || {},
        badges: raw.badges || {},
        tools: raw.tools || {},
        bonusXp: Number(raw.bonusXp || 0),
        quizBest: Number(raw.quizBest || 0),
        gameBest: Number(raw.gameBest || 0),
        draws: Number(raw.draws || 0)
      };
    } catch (e) {
      return def;
    }
  }

  function saveProfile(p) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
  }

  function countChecklistDone() {
    var total = 0;
    CHECKLIST_KEYS.forEach(function (item) {
      try {
        var obj = JSON.parse(localStorage.getItem(item.key) || '{}');
        Object.keys(obj).forEach(function (k) { if (obj[k]) total++; });
      } catch (e) {}
    });
    return total;
  }

  function computeXp(p) {
    var visitedCount = Object.keys(p.visited).filter(function (k) { return p.visited[k]; }).length;
    var readCount = Object.keys(p.read).filter(function (k) { return p.read[k]; }).length;
    var toolCount = Object.keys(p.tools).filter(function (k) { return p.tools[k]; }).length;
    var checkCount = countChecklistDone();
    return visitedCount * 40 + readCount * 60 + checkCount * 25 + toolCount * 15 + (p.bonusXp || 0);
  }

  function getRank(xp) {
    var cur = RANKS[0];
    var next = RANKS[1] || null;
    for (var i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    return { cur: cur, next: next };
  }

  // --- Soft Web Audio Synth (100% Offline, zero external files) ---
  var audioCtx = null;
  function isSoundOn() {
    var v = localStorage.getItem(SOUND_KEY);
    return v === null ? true : v === 'on';
  }
  function setSoundOn(on) {
    try { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); } catch (e) {}
  }
  function playTone(freq, dur, type, vol, delay) {
    if (!isSoundOn()) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime + (delay || 0);
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol || 0.06, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) {}
  }
  function playSound(kind) {
    if (!isSoundOn()) return;
    if (kind === 'pop') {
      playTone(540, 0.08, 'triangle', 0.055, 0);
      playTone(760, 0.09, 'sine', 0.045, 0.045);
    } else if (kind === 'tick') {
      playTone(620, 0.045, 'sine', 0.035, 0);
    } else if (kind === 'success') {
      playTone(523.25, 0.11, 'triangle', 0.055, 0);
      playTone(659.25, 0.11, 'triangle', 0.055, 0.07);
      playTone(783.99, 0.18, 'sine', 0.06, 0.14);
    } else if (kind === 'levelup') {
      playTone(523.25, 0.12, 'triangle', 0.06, 0);
      playTone(659.25, 0.12, 'triangle', 0.06, 0.08);
      playTone(783.99, 0.12, 'triangle', 0.06, 0.16);
      playTone(1046.5, 0.28, 'sine', 0.07, 0.24);
    } else if (kind === 'error') {
      playTone(260, 0.12, 'sawtooth', 0.035, 0);
      playTone(210, 0.16, 'sawtooth', 0.035, 0.09);
    }
  }

  // --- Confetti Engine ---
  var confettiCanvas = null;
  var confettiParticles = [];
  var confettiRaf = null;
  function ensureConfettiCanvas() {
    if (confettiCanvas) return confettiCanvas;
    confettiCanvas = document.createElement('canvas');
    confettiCanvas.className = 'fun-confetti-canvas';
    document.body.appendChild(confettiCanvas);
    return confettiCanvas;
  }
  function celebrate(cx, cy, count) {
    var c = ensureConfettiCanvas();
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    var originX = typeof cx === 'number' ? cx : window.innerWidth / 2;
    var originY = typeof cy === 'number' ? cy : window.innerHeight * 0.35;
    var colors = ['#2563eb', '#0d9488', '#7c3aed', '#f59e0b', '#e11d48', '#10b981', '#38bdf8'];
    var n = count || 58;
    for (var i = 0; i < n; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 3.5 + Math.random() * 7.5;
      confettiParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 3.5,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.28,
        color: colors[i % colors.length],
        life: 65 + Math.random() * 35
      });
    }
    if (!confettiRaf) tickConfetti();
  }
  function tickConfetti() {
    var c = ensureConfettiCanvas();
    var ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    for (var i = confettiParticles.length - 1; i >= 0; i--) {
      var p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.18;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= 1;
      if (p.life <= 0 || p.y > c.height + 20) {
        confettiParticles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life / 24);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      ctx.restore();
    }
    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(tickConfetti);
    } else {
      ctx.clearRect(0, 0, c.width, c.height);
      confettiRaf = null;
    }
  }

  // --- Toast & Floating XP ---
  var toastStack = null;
  function showToast(title, sub, isBadge) {
    if (!toastStack) {
      toastStack = document.createElement('div');
      toastStack.className = 'fun-toast-stack';
      document.body.appendChild(toastStack);
    }
    var el = document.createElement('div');
    el.className = 'fun-toast' + (isBadge ? ' badge' : '');
    el.innerHTML = '<div style="font-weight:800;margin-bottom:2px;">' + title + '</div>' +
      (sub ? '<div style="font-size:0.78rem;color:var(--text-secondary);">' + sub + '</div>' : '');
    toastStack.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    }, 3400);
  }

  function floatXp(text, x, y) {
    var el = document.createElement('div');
    el.className = 'fun-xp-float';
    el.textContent = text;
    el.style.left = (typeof x === 'number' ? x : window.innerWidth / 2) + 'px';
    el.style.top = (typeof y === 'number' ? y : 90) + 'px';
    document.body.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1000);
  }

  // --- Profile Evaluation & Badge Unlock ---
  var rankBtnEl = null;
  function evaluateAndSync(silent) {
    var p = loadProfile();
    var unlockedNew = [];
    function grant(id) {
      if (!p.badges[id]) {
        p.badges[id] = true;
        var b = BADGES.filter(function (x) { return x.id === id; })[0];
        if (b) unlockedNew.push(b);
      }
    }
    var visitedIds = Object.keys(p.visited).filter(function (k) { return p.visited[k]; });
    var readIds = Object.keys(p.read).filter(function (k) { return p.read[k]; });
    if (visitedIds.length >= 1) grant('first_step');
    if (p.read['01'] && p.read['02'] && p.read['03']) grant('phase1_done');
    if (p.read['04'] && p.read['05']) grant('phase2_done');
    if (p.read['06'] && p.read['07'] && p.read['08']) grant('phase3_done');
    if (visitedIds.length >= 14) grant('all_visited');
    if (countChecklistDone() >= 10) grant('action_hero');
    if (Object.keys(p.tools).length >= 3) grant('lab_rat');
    if (p.quizBest >= 80) grant('quiz_master');
    if (p.draws >= 1) grant('signal_lucky');

    saveProfile(p);

    var xp = computeXp(p);
    var rk = getRank(xp);
    if (rankBtnEl) {
      rankBtnEl.innerHTML = rk.cur.icon + ' Lv.' + rk.cur.lv + ' · ' + xp + ' XP';
      rankBtnEl.title = rk.cur.name + '（点击查看成就徽章与学习档案）';
    }

    if (!silent && unlockedNew.length > 0) {
      playSound('levelup');
      celebrate(window.innerWidth - 140, 90, 50);
      unlockedNew.forEach(function (b) {
        showToast('🏅 解锁新成就：' + b.icon + ' ' + b.title, b.desc, true);
      });
    }
    return { profile: p, xp: xp, rank: rk, readCount: readIds.length, visitedCount: visitedIds.length };
  }

  function unlockBadge(id) {
    var p = loadProfile();
    if (p.badges[id]) return false;
    p.badges[id] = true;
    saveProfile(p);
    var b = BADGES.filter(function (x) { return x.id === id; })[0];
    if (b) {
      playSound('levelup');
      celebrate(window.innerWidth / 2, window.innerHeight * 0.3, 55);
      showToast('🏅 解锁新成就：' + b.icon + ' ' + b.title, b.desc, true);
    }
    evaluateAndSync(true);
    return true;
  }

  function addBonusXp(amount, reason, x, y) {
    var p = loadProfile();
    var beforeLv = getRank(computeXp(p)).cur.lv;
    p.bonusXp = (p.bonusXp || 0) + amount;
    saveProfile(p);
    var after = evaluateAndSync(false);
    floatXp('+' + amount + ' XP', x, y);
    if (after.rank.cur.lv > beforeLv) {
      playSound('levelup');
      celebrate(window.innerWidth / 2, window.innerHeight * 0.28, 80);
      showToast('🎉 职级晋升：' + after.rank.cur.icon + ' Lv.' + after.rank.cur.lv + ' ' + after.rank.cur.name, reason || '继续加油向 Signal 架构宗师迈进！', true);
    }
  }

  // --- Detect Current Module ---
  function getCurrentModuleId() {
    var path = decodeURIComponent(window.location.pathname || '');
    var m = path.match(/\/(\d{2})-[^/]+\.html$/i) || path.match(/(\d{2})-[^/\\]+\.html$/i);
    return m ? m[1] : null;
  }

  // --- Build Reading Progress Bar ---
  function initProgressBar() {
    var bar = document.createElement('div');
    bar.className = 'fun-progress-bar';
    document.body.appendChild(bar);
    var modId = getCurrentModuleId();
    var markedRead = false;

    function onScroll() {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + '%';
      var metaPct = document.querySelector('.fun-read-pct');
      var metaFill = document.querySelector('.fun-read-bar-fill');
      if (metaPct) metaPct.textContent = Math.round(pct) + '%';
      if (metaFill) metaFill.style.width = pct.toFixed(1) + '%';

      if (modId && !markedRead && pct >= 88) {
        markedRead = true;
        var p = loadProfile();
        if (!p.read[modId]) {
          p.read[modId] = true;
          saveProfile(p);
          playSound('success');
          floatXp('+60 XP · 读完本篇', window.innerWidth - 150, window.innerHeight - 90);
          showToast('📖 模块 ' + parseInt(modId, 10) + ' 通关打卡！', '已记录“读完本篇”印章，获得 +60 XP', false);
          evaluateAndSync(false);
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Build Command Palette (Ctrl/Cmd+K) ---
  var cmdOverlay = null;
  var cmdInput = null;
  var cmdList = null;
  var cmdItems = [];
  var cmdActiveIdx = 0;

  function getAllCmdEntries() {
    var entries = [];
    QUICK_TOOLS.forEach(function (t) { entries.push(t); });
    MODULES.forEach(function (m) {
      entries.push({ title: m.title, sub: '阶段 ' + m.phase + ' 核心文档（双击或回车直达）', tag: m.label, href: m.file });
    });
    QUICK_TERMS.forEach(function (t) { entries.push(t); });
    return entries;
  }

  function openCmdPalette() {
    if (!cmdOverlay) {
      cmdOverlay = document.createElement('div');
      cmdOverlay.className = 'fun-overlay';
      cmdOverlay.innerHTML =
        '<div class="fun-modal">' +
          '<div class="fun-cmd-input-wrap">' +
            '<span style="font-size:1.1rem;">🔎</span>' +
            '<input class="fun-cmd-input" type="text" placeholder="速查任意模块、互动工具或术语（如：EMQ、去重、自测、On-call、ITP、MTL...）" />' +
            '<button type="button" class="fun-close-btn" aria-label="关闭">✕</button>' +
          '</div>' +
          '<div class="fun-cmd-list"></div>' +
          '<div class="fun-cmd-foot"><span>↑↓ 选择 · Enter 跳转 · Esc 关闭 · [ / ] 切换上下模块</span><span>全站 14 模块 × 19 工具 × 47 高频术语（80 个直达入口）</span></div>' +
        '</div>';
      document.body.appendChild(cmdOverlay);
      cmdInput = cmdOverlay.querySelector('.fun-cmd-input');
      cmdList = cmdOverlay.querySelector('.fun-cmd-list');
      cmdOverlay.querySelector('.fun-close-btn').addEventListener('click', closeCmdPalette);
      cmdOverlay.addEventListener('click', function (e) { if (e.target === cmdOverlay) closeCmdPalette(); });
      cmdInput.addEventListener('input', renderCmdList);
      cmdInput.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); cmdActiveIdx = Math.min(cmdItems.length - 1, cmdActiveIdx + 1); highlightCmd(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); cmdActiveIdx = Math.max(0, cmdActiveIdx - 1); highlightCmd(); }
        else if (e.key === 'Enter' && cmdItems[cmdActiveIdx]) { e.preventDefault(); window.location.href = cmdItems[cmdActiveIdx].href; closeCmdPalette(); }
        else if (e.key === 'Escape') { closeCmdPalette(); }
      });
    }
    cmdOverlay.classList.add('open');
    cmdInput.value = '';
    cmdActiveIdx = 0;
    renderCmdList();
    setTimeout(function () { cmdInput.focus(); }, 20);
    playSound('tick');
  }

  function closeCmdPalette() {
    if (cmdOverlay) cmdOverlay.classList.remove('open');
  }

  function renderCmdList() {
    var kw = (cmdInput.value || '').trim().toLowerCase();
    var all = getAllCmdEntries();
    cmdItems = all.filter(function (it) {
      if (!kw) return true;
      return (it.title + ' ' + it.sub + ' ' + it.tag).toLowerCase().indexOf(kw) !== -1;
    }).slice(0, 18);
    cmdActiveIdx = 0;
    if (cmdItems.length === 0) {
      cmdList.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:0.86rem;">没有搜到匹配项，换个词试试（如 EMQ / ITP / 自测 / 控制台）</div>';
      return;
    }
    cmdList.innerHTML = cmdItems.map(function (it, idx) {
      return '<a class="fun-cmd-item' + (idx === 0 ? ' active' : '') + '" href="' + it.href + '" data-idx="' + idx + '">' +
        '<div class="fun-cmd-item-main"><span class="fun-cmd-item-title">' + it.title + '</span><span class="fun-cmd-item-sub">' + it.sub + '</span></div>' +
        '<span class="fun-cmd-tag">' + it.tag + '</span>' +
      '</a>';
    }).join('');
    Array.from(cmdList.querySelectorAll('.fun-cmd-item')).forEach(function (a) {
      a.addEventListener('mouseenter', function () { cmdActiveIdx = parseInt(a.getAttribute('data-idx'), 10); highlightCmd(); });
    });
  }

  function highlightCmd() {
    Array.from(cmdList.querySelectorAll('.fun-cmd-item')).forEach(function (el, i) {
      el.classList.toggle('active', i === cmdActiveIdx);
      if (i === cmdActiveIdx) el.scrollIntoView({ block: 'nearest' });
    });
  }

  // --- Build RPG Profile & Achievements Modal ---
  var profileOverlay = null;
  function openProfileModal() {
    var st = evaluateAndSync(true);
    var p = st.profile;
    var xp = st.xp;
    var rk = st.rank;
    var checkDone = countChecklistDone();
    var pct = rk.next ? Math.min(100, Math.round(((xp - rk.cur.min) / (rk.next.min - rk.cur.min)) * 100)) : 100;
    var nextText = rk.next ? ('距下一级「' + rk.next.name + '」还差 ' + (rk.next.min - xp) + ' XP') : '已登顶最高职级！';

    if (!profileOverlay) {
      profileOverlay = document.createElement('div');
      profileOverlay.className = 'fun-overlay';
      profileOverlay.addEventListener('click', function (e) { if (e.target === profileOverlay) profileOverlay.classList.remove('open'); });
      document.body.appendChild(profileOverlay);
    }

    var stampsHtml = MODULES.map(function (m) {
      var cls = p.read[m.id] ? 'read' : (p.visited[m.id] ? 'visited' : '');
      var icon = p.read[m.id] ? '✓' : (p.visited[m.id] ? '•' : '');
      return '<a class="fun-stamp-cell ' + cls + '" href="' + m.file + '" title="' + m.title + '">' + m.label + (icon ? ' ' + icon : '') + '</a>';
    }).join('');

    var unlockedCount = BADGES.filter(function (b) { return p.badges[b.id]; }).length;
    var badgesHtml = BADGES.map(function (b) {
      var ok = Boolean(p.badges[b.id]);
      return '<div class="fun-badge-card ' + (ok ? 'unlocked' : 'locked') + '">' +
        '<div class="fun-badge-icon">' + b.icon + '</div>' +
        '<div><div class="fun-badge-title">' + b.title + (ok ? ' <span style="color:var(--emerald);font-size:0.72rem;">已解锁</span>' : '') + '</div>' +
        '<div class="fun-badge-desc">' + b.desc + '</div></div>' +
      '</div>';
    }).join('');

    profileOverlay.innerHTML =
      '<div class="fun-modal">' +
        '<div class="fun-modal-head">' +
          '<h3 class="fun-modal-title">🏅 Signal 工程师成长档案</h3>' +
          '<button type="button" class="fun-close-btn" aria-label="关闭">✕</button>' +
        '</div>' +
        '<div class="fun-modal-body">' +
          '<div class="fun-rank-banner">' +
            '<div class="fun-rank-top">' +
              '<div class="fun-rank-name">' + rk.cur.icon + ' Lv.' + rk.cur.lv + ' ' + rk.cur.name + '</div>' +
              '<div style="font-weight:800;font-size:0.95rem;color:#38bdf8;">' + xp + ' XP</div>' +
            '</div>' +
            '<div class="fun-xp-track"><div class="fun-xp-fill" style="width:' + pct + '%;"></div></div>' +
            '<div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#cbd5e1;flex-wrap:wrap;gap:6px;">' +
              '<span>' + nextText + '</span>' +
              '<span>自查 ' + checkDone + '/78 · 测验最高 ' + (p.quizBest || 0) + ' 分 · 小游戏最高 ' + (p.gameBest || 0) + ' 分</span>' +
            '</div>' +
          '</div>' +
          '<div style="font-size:0.84rem;font-weight:800;margin-bottom:4px;">📍 14 模块探索印章（蓝=已访问，绿=读完 88%+）</div>' +
          '<div class="fun-stamp-row">' + stampsHtml + '</div>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">' +
            '<span style="font-size:0.84rem;font-weight:800;">🏆 成就徽章（' + unlockedCount + ' / ' + BADGES.length + '）</span>' +
            '<button type="button" class="fun-pill" data-action="draw-fortune">🎲 抽今日 On-call 护身符</button>' +
          '</div>' +
          '<div class="fun-badge-grid">' + badgesHtml + '</div>' +
        '</div>' +
      '</div>';

    profileOverlay.querySelector('.fun-close-btn').addEventListener('click', function () { profileOverlay.classList.remove('open'); });
    profileOverlay.querySelector('[data-action="draw-fortune"]').addEventListener('click', function () {
      profileOverlay.classList.remove('open');
      openFortuneModal();
    });
    profileOverlay.classList.add('open');
    playSound('pop');
  }

  // --- On-call Fortune Modal (usable from ANY page) ---
  var fortuneOverlay = null;
  function pickRandomFortune(excludeIdx) {
    var idx = Math.floor(Math.random() * FORTUNES.length);
    if (FORTUNES.length > 1 && idx === excludeIdx) idx = (idx + 1) % FORTUNES.length;
    return { idx: idx, item: FORTUNES[idx] };
  }

  function openFortuneModal() {
    if (!fortuneOverlay) {
      fortuneOverlay = document.createElement('div');
      fortuneOverlay.className = 'fun-overlay';
      fortuneOverlay.addEventListener('click', function (e) { if (e.target === fortuneOverlay) fortuneOverlay.classList.remove('open'); });
      document.body.appendChild(fortuneOverlay);
    }
    var curIdx = -1;
    function renderDraw(animate) {
      var pick = pickRandomFortune(curIdx);
      curIdx = pick.idx;
      var f = pick.item;
      var p = loadProfile();
      p.draws = (p.draws || 0) + 1;
      saveProfile(p);
      evaluateAndSync(false);

      fortuneOverlay.innerHTML =
        '<div class="fun-modal" style="max-width:540px;">' +
          '<div class="fun-modal-head">' +
            '<h3 class="fun-modal-title">🎰 今日 Signal On-call 护身符</h3>' +
            '<button type="button" class="fun-close-btn" aria-label="关闭">✕</button>' +
          '</div>' +
          '<div class="fun-modal-body">' +
            '<div class="fun-fortune-card">' +
              '<div class="fun-fortune-grade">' + f.grade + '</div>' +
              '<div style="font-size:1.12rem;font-weight:900;margin-bottom:4px;">' + f.title + '</div>' +
              '<div class="fun-fortune-yi-ji">' +
                '<div class="fun-fortune-box"><strong style="color:var(--emerald);">✅ 今日宜</strong><div style="margin-top:4px;">' + f.yi + '</div></div>' +
                '<div class="fun-fortune-box"><strong style="color:var(--rose);">🚫 今日忌</strong><div style="margin-top:4px;">' + f.ji + '</div></div>' +
              '</div>' +
              '<div class="fun-fortune-tip">💡 ' + f.tip + '</div>' +
              '<div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap;">' +
                '<button type="button" class="fun-pill" data-act="again">🎲 再抽一签</button>' +
                '<button type="button" class="fun-pill" data-act="copy">📋 复制签文</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      fortuneOverlay.querySelector('.fun-close-btn').addEventListener('click', function () { fortuneOverlay.classList.remove('open'); });
      fortuneOverlay.querySelector('[data-act="again"]').addEventListener('click', function () { playSound('pop'); renderDraw(true); });
      fortuneOverlay.querySelector('[data-act="copy"]').addEventListener('click', function (ev) {
        var txt = '【' + f.grade + '】' + f.title + '｜宜：' + f.yi + '｜忌：' + f.ji + '｜' + f.tip;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(function () {});
        }
        ev.currentTarget.textContent = '✅ 已复制！';
        playSound('success');
      });
      if (animate) celebrate(window.innerWidth / 2, window.innerHeight * 0.35, 32);
    }

    fortuneOverlay.classList.add('open');
    playSound('success');
    renderDraw(true);
  }

  // --- SVG Lightbox Viewer (Zero Listener Leak + Safe Cloned Defs IDs) ---
  var lbOverlay = null;
  var lbState = { scale: 1, tx: 0, ty: 0, dragging: false, sx: 0, sy: 0, canvas: null, resetBtn: null };
  var lbSeq = 0;
  var lbGlobalBound = false;

  function applyLbTransform() {
    if (!lbState.canvas) return;
    lbState.canvas.style.transform = 'translate(' + lbState.tx + 'px, ' + lbState.ty + 'px) scale(' + lbState.scale.toFixed(2) + ')';
    if (lbState.resetBtn) lbState.resetBtn.textContent = Math.round(lbState.scale * 100) + '%';
  }

  function cloneSvgWithSafeIds(svgEl) {
    lbSeq++;
    var prefix = 'lb' + lbSeq + '_';
    var clone = svgEl.cloneNode(true);
    var idMap = {};
    Array.from(clone.querySelectorAll('[id]')).forEach(function (el) {
      var oldId = el.getAttribute('id');
      if (oldId) {
        var newId = prefix + oldId;
        idMap[oldId] = newId;
        el.setAttribute('id', newId);
      }
    });
    if (Object.keys(idMap).length > 0) {
      Array.from(clone.querySelectorAll('*')).forEach(function (el) {
        Array.from(el.attributes).forEach(function (attr) {
          var val = attr.value;
          if (val.indexOf('url(#') !== -1) {
            var replaced = val.replace(/url\(#([^)]+)\)/g, function (full, id) {
              return idMap[id] ? ('url(#' + idMap[id] + ')') : full;
            });
            if (replaced !== val) el.setAttribute(attr.name, replaced);
          } else if ((attr.name === 'href' || attr.name === 'xlink:href') && val.charAt(0) === '#') {
            var refId = val.slice(1);
            if (idMap[refId]) el.setAttribute(attr.name, '#' + idMap[refId]);
          }
        });
      });
    }
    return clone;
  }

  function initSvgLightbox() {
    var boxes = Array.from(document.querySelectorAll('.diagram-box'));
    boxes.forEach(function (box) {
      var svg = box.querySelector('svg');
      if (!svg) return;
      box.classList.add('fun-zoomable');
      var hint = document.createElement('span');
      hint.className = 'fun-zoom-hint';
      hint.textContent = '🔍 点击放大检视';
      box.appendChild(hint);

      box.addEventListener('click', function () {
        openSvgLightbox(svg, (box.querySelector('.diagram-caption') || {}).textContent || '架构图放大检视');
      });
    });
  }

  function openSvgLightbox(svgEl, caption) {
    if (!lbOverlay) {
      lbOverlay = document.createElement('div');
      lbOverlay.className = 'fun-overlay';
      lbOverlay.addEventListener('click', function (e) { if (e.target === lbOverlay) lbOverlay.classList.remove('open'); });
      document.body.appendChild(lbOverlay);
    }
    if (!lbGlobalBound) {
      lbGlobalBound = true;
      window.addEventListener('mousemove', function (e) {
        if (!lbState.dragging) return;
        lbState.tx = e.clientX - lbState.sx;
        lbState.ty = e.clientY - lbState.sy;
        applyLbTransform();
      });
      window.addEventListener('mouseup', function () { lbState.dragging = false; });
    }

    lbState.scale = 1; lbState.tx = 0; lbState.ty = 0; lbState.dragging = false;

    lbOverlay.innerHTML =
      '<div class="fun-modal fun-lightbox-modal">' +
        '<div class="fun-modal-head">' +
          '<h3 class="fun-modal-title" style="font-size:0.94rem;">🖼️ ' + caption + '</h3>' +
          '<div style="display:flex;align-items:center;gap:6px;">' +
            '<button type="button" class="fun-pill" data-z="out">－</button>' +
            '<button type="button" class="fun-pill" data-z="reset">100%</button>' +
            '<button type="button" class="fun-pill" data-z="in">＋</button>' +
            '<button type="button" class="fun-close-btn" aria-label="关闭">✕</button>' +
          '</div>' +
        '</div>' +
        '<div class="fun-lightbox-stage"><div class="fun-lightbox-canvas"></div></div>' +
        '<div class="fun-lightbox-foot"><span>滚轮/双指缩放 · 拖拽平移 · 双击复位</span><span>按 Esc 或点空白处关闭</span></div>' +
      '</div>';

    var stage = lbOverlay.querySelector('.fun-lightbox-stage');
    lbState.canvas = lbOverlay.querySelector('.fun-lightbox-canvas');
    lbState.resetBtn = lbOverlay.querySelector('[data-z="reset"]');
    lbState.canvas.appendChild(cloneSvgWithSafeIds(svgEl));
    applyLbTransform();

    lbOverlay.querySelector('[data-z="in"]').addEventListener('click', function () { lbState.scale = Math.min(2.8, lbState.scale + 0.25); applyLbTransform(); });
    lbOverlay.querySelector('[data-z="out"]').addEventListener('click', function () { lbState.scale = Math.max(0.5, lbState.scale - 0.25); applyLbTransform(); });
    lbState.resetBtn.addEventListener('click', function () { lbState.scale = 1; lbState.tx = 0; lbState.ty = 0; applyLbTransform(); });
    lbOverlay.querySelector('.fun-close-btn').addEventListener('click', function () { lbOverlay.classList.remove('open'); });

    stage.addEventListener('dblclick', function () { lbState.scale = 1; lbState.tx = 0; lbState.ty = 0; applyLbTransform(); playSound('tick'); });
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      lbState.scale = Math.min(2.8, Math.max(0.5, lbState.scale + (e.deltaY < 0 ? 0.14 : -0.14)));
      applyLbTransform();
    }, { passive: false });
    stage.addEventListener('mousedown', function (e) { lbState.dragging = true; lbState.sx = e.clientX - lbState.tx; lbState.sy = e.clientY - lbState.ty; });

    // Full touch support: 1-finger pan + 2-finger pinch-to-zoom + double-tap reset
    var tMode = null, tStartX = 0, tStartY = 0, tPinchDist = 0, tPinchScale = 1, lastTap = 0;
    function touchDist(ts) {
      var dx = ts[0].clientX - ts[1].clientX;
      var dy = ts[0].clientY - ts[1].clientY;
      return Math.sqrt(dx * dx + dy * dy) || 1;
    }
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) {
        var now = Date.now();
        if (now - lastTap < 280) {
          lbState.scale = 1; lbState.tx = 0; lbState.ty = 0; applyLbTransform(); playSound('tick');
          lastTap = 0; tMode = null; return;
        }
        lastTap = now;
        tMode = 'pan';
        tStartX = e.touches[0].clientX - lbState.tx;
        tStartY = e.touches[0].clientY - lbState.ty;
      } else if (e.touches.length === 2) {
        tMode = 'pinch';
        tPinchDist = touchDist(e.touches);
        tPinchScale = lbState.scale;
      }
    }, { passive: true });
    stage.addEventListener('touchmove', function (e) {
      if (tMode === 'pan' && e.touches.length === 1) {
        e.preventDefault();
        lbState.tx = e.touches[0].clientX - tStartX;
        lbState.ty = e.touches[0].clientY - tStartY;
        applyLbTransform();
      } else if (tMode === 'pinch' && e.touches.length === 2) {
        e.preventDefault();
        var ratio = touchDist(e.touches) / tPinchDist;
        lbState.scale = Math.min(3.0, Math.max(0.6, tPinchScale * ratio));
        applyLbTransform();
      }
    }, { passive: false });
    stage.addEventListener('touchend', function (e) {
      if (e.touches.length === 0) tMode = null;
    }, { passive: true });

    lbOverlay.classList.add('open');
    playSound('tick');
  }

  // --- Inject Topbar HUD & Floating Dock ---
  function initTopbarHud() {
    var themeBtn = document.getElementById('themeToggle');
    if (!themeBtn || !themeBtn.parentNode) return;

    var cmdBtn = document.createElement('button');
    cmdBtn.type = 'button';
    cmdBtn.className = 'fun-pill';
    cmdBtn.innerHTML = '🔎 速查 <span class="fun-kbd">Ctrl K</span>';
    cmdBtn.addEventListener('click', openCmdPalette);

    rankBtnEl = document.createElement('button');
    rankBtnEl.type = 'button';
    rankBtnEl.className = 'fun-pill fun-pill-rank';
    rankBtnEl.addEventListener('click', openProfileModal);

    var soundBtn = document.createElement('button');
    soundBtn.type = 'button';
    soundBtn.className = 'fun-pill';
    function syncSoundBtn() {
      var on = isSoundOn();
      soundBtn.textContent = on ? '🔊' : '🔇';
      soundBtn.title = on ? '交互音效已开启（点击静音）' : '交互音效已静音（点击开启）';
    }
    syncSoundBtn();
    soundBtn.addEventListener('click', function () {
      var next = !isSoundOn();
      setSoundOn(next);
      syncSoundBtn();
      if (next) playSound('pop');
    });

    var wrap = document.createElement('div');
    wrap.className = 'fun-hud-group';
    wrap.appendChild(cmdBtn);
    wrap.appendChild(rankBtnEl);
    wrap.appendChild(soundBtn);
    themeBtn.parentNode.insertBefore(wrap, themeBtn);

    // Dark-mode badge trigger
    themeBtn.addEventListener('click', function () {
      playSound('tick');
      setTimeout(function () {
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
          unlockBadge('night_owl');
        }
      }, 60);
    });
  }

  var tocSheetOverlay = null;
  function openMobileTocSheet() {
    var sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    var links = Array.from(sidebar.querySelectorAll('a[href^="#"]'));
    if (!links.length) return;
    if (!tocSheetOverlay) {
      tocSheetOverlay = document.createElement('div');
      tocSheetOverlay.className = 'fun-overlay sheet-mode';
      tocSheetOverlay.addEventListener('click', function (e) { if (e.target === tocSheetOverlay) tocSheetOverlay.classList.remove('open'); });
      document.body.appendChild(tocSheetOverlay);
    }
    var listHtml = links.map(function (a) {
      var active = a.classList.contains('fun-toc-active') ? ' active' : '';
      return '<a class="fun-sheet-link' + active + '" href="' + a.getAttribute('href') + '"><span>' + a.textContent + '</span><span>→</span></a>';
    }).join('');

    tocSheetOverlay.innerHTML =
      '<div class="fun-modal fun-sheet-modal">' +
        '<div class="fun-modal-head">' +
          '<h3 class="fun-modal-title">📑 本篇章节快速跳转</h3>' +
          '<button type="button" class="fun-close-btn" aria-label="关闭">✕</button>' +
        '</div>' +
        '<div class="fun-modal-body"><div class="fun-sheet-list">' + listHtml + '</div></div>' +
      '</div>';

    tocSheetOverlay.querySelector('.fun-close-btn').addEventListener('click', function () { tocSheetOverlay.classList.remove('open'); });
    Array.from(tocSheetOverlay.querySelectorAll('.fun-sheet-link')).forEach(function (item) {
      item.addEventListener('click', function () { tocSheetOverlay.classList.remove('open'); playSound('tick'); });
    });
    tocSheetOverlay.classList.add('open');
    playSound('tick');
  }

  function initFloatingDock() {
    var dock = document.createElement('div');
    dock.className = 'fun-dock';

    if (document.querySelector('.sidebar')) {
      var tocBtn = document.createElement('button');
      tocBtn.type = 'button';
      tocBtn.className = 'fun-dock-btn fun-dock-toc';
      tocBtn.innerHTML = '📑 目录';
      tocBtn.addEventListener('click', openMobileTocSheet);
      dock.appendChild(tocBtn);
    }

    var drawBtn = document.createElement('button');
    drawBtn.type = 'button';
    drawBtn.className = 'fun-dock-btn';
    drawBtn.innerHTML = '🎲 抽签';
    drawBtn.title = '抽今日 On-call 护身符';
    drawBtn.addEventListener('click', openFortuneModal);

    var topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'fun-dock-btn fun-dock-top';
    topBtn.innerHTML = '↑ 顶部';
    topBtn.addEventListener('click', function () {
      playSound('tick');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    dock.appendChild(drawBtn);
    dock.appendChild(topBtn);
    document.body.appendChild(dock);

    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('visible', window.scrollY > 340);
    }, { passive: true });
  }

  // --- Spotlight Glow & Refreshable Stamps on Cards ---
  function refreshCardStamps() {
    var p = loadProfile();
    Array.from(document.querySelectorAll('.mod-card')).forEach(function (card) {
      var href = card.getAttribute('href') || '';
      var m = href.match(/(\d{2})-/);
      if (!m) return;
      var id = m[1];
      var old = card.querySelector('.fun-card-stamp');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var badge = card.querySelector('.badge');
      if (badge && (p.read[id] || p.visited[id])) {
        var st = document.createElement('span');
        st.className = 'fun-card-stamp ' + (p.read[id] ? 'read' : 'visited');
        st.textContent = p.read[id] ? '✓ 已读完' : '👀 已探索';
        badge.parentNode.insertBefore(st, badge.nextSibling);
      }
    });
  }

  function initCardSpotlight() {
    var cards = Array.from(document.querySelectorAll('.mod-card'));
    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
    refreshCardStamps();
  }

  // --- Sidebar Reading Time, Live Progress & Scroll-Spy (All 11 Modules) ---
  function initSidebarScrollSpy() {
    var sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    // 1. Estimated reading time card
    var mainEl = document.querySelector('main') || document.body;
    var textLen = ((mainEl.textContent || '').replace(/\s+/g, '')).length;
    var mins = Math.max(3, Math.round(textLen / 460));
    var metaBox = document.createElement('div');
    metaBox.className = 'fun-read-meta';
    metaBox.innerHTML =
      '<div class="fun-read-meta-top"><span>⏱️ 预计精读 ' + mins + ' 分钟</span><span class="fun-read-pct" style="color:var(--primary);">0%</span></div>' +
      '<div class="fun-read-bar"><div class="fun-read-bar-fill"></div></div>';
    sidebar.insertBefore(metaBox, sidebar.firstChild);

    // 2. Mobile collapsible TOC toggle (collapsed by default on <=1060px so Hero is above the fold!)
    var tocLinks = Array.from(sidebar.querySelectorAll('a[href^="#"]'));
    var toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'fun-toc-toggle';
    function syncTocToggleLabel() {
      var collapsed = sidebar.classList.contains('fun-toc-collapsed');
      toggleBtn.innerHTML = '<span>📑 本篇目录（' + tocLinks.length + ' 节）</span><span>' + (collapsed ? '点击展开 ▾' : '收起 ▴') + '</span>';
    }
    sidebar.classList.add('fun-toc-collapsed');
    syncTocToggleLabel();
    toggleBtn.addEventListener('click', function () {
      sidebar.classList.toggle('fun-toc-collapsed');
      syncTocToggleLabel();
      playSound('tick');
    });
    sidebar.insertBefore(toggleBtn, metaBox.nextSibling);
    tocLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.innerWidth <= 1060) {
          sidebar.classList.add('fun-toc-collapsed');
          syncTocToggleLabel();
        }
      });
    });

    // 3. Scroll-spy on sidebar section anchors
    var pairs = [];
    tocLinks.forEach(function (a) {
      var id = (a.getAttribute('href') || '').slice(1);
      var sec = id ? document.getElementById(id) : null;
      if (sec) pairs.push({ link: a, el: sec });
    });
    if (!pairs.length) return;

    function updateActiveToc() {
      var topOffset = 130;
      var current = pairs[0];
      for (var i = 0; i < pairs.length; i++) {
        var rect = pairs[i].el.getBoundingClientRect();
        if (rect.top <= topOffset) current = pairs[i];
      }
      pairs.forEach(function (pr) { pr.link.classList.toggle('fun-toc-active', pr === current); });
    }
    window.addEventListener('scroll', updateActiveToc, { passive: true });
    updateActiveToc();
  }

  // --- Mobile Horizontal Scroll Hint above Wide Tables ---
  function initMobileTableHints() {
    Array.from(document.querySelectorAll('.table-wrap')).forEach(function (tw) {
      if (tw.previousElementSibling && tw.previousElementSibling.classList && tw.previousElementSibling.classList.contains('fun-table-hint')) return;
      var hint = document.createElement('div');
      hint.className = 'fun-table-hint';
      hint.textContent = '👆 左右滑动可查看完整表格';
      tw.parentNode.insertBefore(hint, tw);
    });
  }

  // --- One-Click Copy Button on <pre> Code Blocks ---
  function initCodeCopyButtons() {
    Array.from(document.querySelectorAll('pre')).forEach(function (pre) {
      if (pre.parentNode && pre.parentNode.classList && pre.parentNode.classList.contains('fun-pre-wrap')) return;
      var wrap = document.createElement('div');
      wrap.className = 'fun-pre-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fun-copy-code';
      btn.textContent = '📋 复制';
      btn.addEventListener('click', function () {
        var txt = pre.textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(function () {});
        }
        btn.textContent = '✅ 已复制';
        playSound('pop');
        setTimeout(function () { btn.textContent = '📋 复制'; }, 1600);
      });
      wrap.appendChild(btn);
    });
  }

  // --- Checklist, Simulator & Quiz Hooks ---
  function initInteractionHooks() {
    var modId = getCurrentModuleId();

    // 1. Checklist checkboxes
    var checkInputs = Array.from(document.querySelectorAll('#checklist .check-item input'));
    checkInputs.forEach(function (inp) {
      inp.addEventListener('change', function () {
        var item = inp.closest('.check-item');
        if (inp.checked) {
          playSound('pop');
          if (item) {
            item.classList.remove('fun-pop');
            void item.offsetWidth;
            item.classList.add('fun-pop');
            var rect = item.getBoundingClientRect();
            floatXp('+25 XP', rect.left + 90, rect.top + 8);
          }
          var allChecked = checkInputs.every(function (x) { return x.checked; });
          if (allChecked) {
            playSound('levelup');
            celebrate(window.innerWidth / 2, window.innerHeight * 0.4, 70);
            showToast('🎉 本模块自查清单全部完成！', '太强了！已同步计入全站 66 项总进度', true);
          } else if (countChecklistDone() % 5 === 0) {
            celebrate(window.innerWidth / 2, window.innerHeight * 0.45, 34);
          }
        } else {
          playSound('tick');
        }
        evaluateAndSync(false);
      });
    });

    // 2. Simulator tool interaction tracker
    if (modId) {
      var simSelectors = '.sim-box, .sim-grid, .console-box, .quiz-box, .step-controls, .triage-tabs, .story-tabs, input[type="range"]';
      var tracked = false;
      document.addEventListener('click', function (e) {
        if (tracked) return;
        if (e.target && e.target.closest && e.target.closest(simSelectors)) {
          tracked = true;
          var p = loadProfile();
          if (!p.tools[modId]) {
            p.tools[modId] = true;
            saveProfile(p);
            floatXp('+15 XP · 互动实验', e.clientX, e.clientY);
            evaluateAndSync(false);
          }
        }
      });
    }

    // 3. Quiz completion observer on Module 11
    var quizMeta = document.getElementById('quizMeta');
    if (quizMeta && window.MutationObserver) {
      var obs = new MutationObserver(function () {
        var txt = quizMeta.textContent || '';
        var m = txt.match(/最终得分：(\d+)\s*\/\s*100/);
        if (m) {
          var score = parseInt(m[1], 10);
          var p = loadProfile();
          var prevBest = p.quizBest || 0;
          if (score > prevBest) {
            p.quizBest = score;
            saveProfile(p);
          }
          if (score >= 80) {
            playSound('levelup');
            celebrate(window.innerWidth / 2, window.innerHeight * 0.32, 95);
            if (prevBest < 80) addBonusXp(score === 100 ? 220 : 140, '10 题实战自测高分通关！', window.innerWidth / 2, 140);
          } else {
            playSound('pop');
          }
          evaluateAndSync(false);
        }
      });
      obs.observe(quizMeta, { childList: true, characterData: true, subtree: true });
    }
  }

  // --- Global Keyboard Shortcuts (Ctrl/Cmd+K, Lightbox Zoom, [ / ] Nav & Konami Code) ---
  function isTypingTarget(el) {
    if (!el) return false;
    var tag = (el.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function hasOpenModal() {
    return Boolean(
      (cmdOverlay && cmdOverlay.classList.contains('open')) ||
      (profileOverlay && profileOverlay.classList.contains('open')) ||
      (fortuneOverlay && fortuneOverlay.classList.contains('open')) ||
      (lbOverlay && lbOverlay.classList.contains('open')) ||
      (tocSheetOverlay && tocSheetOverlay.classList.contains('open'))
    );
  }

  function initKeyboard() {
    var konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    var kPos = 0;

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdOverlay && cmdOverlay.classList.contains('open')) closeCmdPalette();
        else openCmdPalette();
        return;
      }
      if (e.key === 'Escape') {
        closeCmdPalette();
        if (profileOverlay) profileOverlay.classList.remove('open');
        if (fortuneOverlay) fortuneOverlay.classList.remove('open');
        if (lbOverlay) lbOverlay.classList.remove('open');
        if (tocSheetOverlay) tocSheetOverlay.classList.remove('open');
        return;
      }
      // SVG Lightbox zoom shortcuts
      if (lbOverlay && lbOverlay.classList.contains('open')) {
        if (e.key === '+' || e.key === '=') { lbState.scale = Math.min(2.8, lbState.scale + 0.25); applyLbTransform(); return; }
        if (e.key === '-' || e.key === '_') { lbState.scale = Math.max(0.5, lbState.scale - 0.25); applyLbTransform(); return; }
        if (e.key === '0') { lbState.scale = 1; lbState.tx = 0; lbState.ty = 0; applyLbTransform(); return; }
      }
      // Module prev/next navigation with [ and ]
      if (!isTypingTarget(e.target) && !hasOpenModal() && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var modId = getCurrentModuleId();
        if (modId && (e.key === '[' || e.key === ']')) {
          var idx = parseInt(modId, 10) - 1;
          var nextIdx = e.key === '[' ? idx - 1 : idx + 1;
          if (MODULES[nextIdx]) {
            window.location.href = MODULES[nextIdx].file;
            return;
          }
        }
      }

      if (isTypingTarget(e.target)) return;
      var expected = konami[kPos];
      if (e.key === expected || e.key.toLowerCase() === expected) {
        kPos++;
        if (kPos === konami.length) {
          kPos = 0;
          unlockBadge('signal_lucky');
          addBonusXp(100, '触发隐藏 Konami Signal 彩蛋！');
          celebrate(window.innerWidth / 2, window.innerHeight * 0.35, 110);
        }
      } else {
        kPos = 0;
      }
    });
  }

  // --- Mark Current Module Visited ---
  function recordVisit() {
    var modId = getCurrentModuleId();
    if (!modId) {
      evaluateAndSync(true);
      return;
    }
    var p = loadProfile();
    var isFirst = !p.visited[modId];
    if (isFirst) {
      p.visited[modId] = true;
      saveProfile(p);
    }
    evaluateAndSync(!isFirst);
    if (isFirst) {
      setTimeout(function () {
        showToast('📡 首次进入模块 ' + parseInt(modId, 10), '探索打卡成功 +40 XP，读完页面可再获 +60 XP！', false);
      }, 450);
    }
  }

  // Expose Public API
  window.AdTechFun = {
    FORTUNES: FORTUNES,
    celebrate: celebrate,
    playSound: playSound,
    floatXp: floatXp,
    showToast: showToast,
    unlockBadge: unlockBadge,
    addBonusXp: addBonusXp,
    openFortune: openFortuneModal,
    openCmd: openCmdPalette,
    openProfile: openProfileModal,
    hasOpenModal: hasOpenModal,
    refreshProfile: function () { refreshCardStamps(); return evaluateAndSync(true); },
    recordGameScore: function (score) {
      var p = loadProfile();
      var improved = score > (p.gameBest || 0);
      if (improved) {
        p.gameBest = score;
        saveProfile(p);
      }
      if (score >= 100) unlockBadge('signal_lucky');
      evaluateAndSync(false);
      return { best: p.gameBest, improved: improved };
    }
  };

  // Boot on DOM Ready + Live bfcache / cross-tab sync
  function boot() {
    initProgressBar();
    initTopbarHud();
    initFloatingDock();
    initSvgLightbox();
    initCardSpotlight();
    initSidebarScrollSpy();
    initMobileTableHints();
    initCodeCopyButtons();
    initInteractionHooks();
    initKeyboard();
    recordVisit();

    window.addEventListener('pageshow', function () {
      refreshCardStamps();
      evaluateAndSync(true);
    });
    window.addEventListener('storage', function () {
      refreshCardStamps();
      evaluateAndSync(true);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
