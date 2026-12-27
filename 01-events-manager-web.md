# 模块 1：Events Manager（Web 侧）全景解读（深度精讲 v2.0）

> **一句话大白话定位**：如果把海外效果广告系统比作一家智能外卖平台，Pixel 和 Events API 是装在餐厅后厨的“出餐传感器”，归因和算法是“智能调度大脑”，那么 **Events Manager（Web 侧）** 就是给餐厅老板看的 **「传感器安装向导 + 实时出餐测试台 + 健康体检仪 + 门店权限总闸」**。

---

## 一、全局认知：Events Manager 的四大核心区与十年三代演进

### 1.1 页面四大核心区（Web 侧）
在 TikTok Ads Manager（*Tools → Events*）或 Meta Events Manager 中，面向 Web 广告主的核心台面由 4 大模块组成：
1. **Overview（概览与漏斗）**：查看全站收到的事件总量、趋势、去重后健康度、归因转化表现及商品目录（Catalog）关联情况。
2. **Test Events（实时测试台）**：秒级回显浏览器 Pixel 与服务端 EAPI 上报（配 Payload Helper 校验 JSON 结构），用于验证参数、哈希与 `event_id` 去重。
3. **Diagnostics & EMQ（健康诊断与匹配质量）**：自动巡检缺失参数、格式错误、去重率偏低、事件量骤降、Catalog 匹配率异常，并按事件维度给出 0–10 分的 **EMQ（Event Match Quality）**。
4. **Settings & Permissions（资产配置与安全总闸）**：管理 Access Token、Event Builder 无代码规则、自定义转化（Custom Conversions）、Business Center 跨组织共享、域名黑白名单（Traffic Permissions）及隐私合规限制。

### 1.2 为什么现在的代码这么复杂？看懂 Events Manager 的十年三代演进
很多后端 RD 看代码时会困惑：“为什么系统里既有老 `pixel_code`，又有统一数据源 / `dataset_id`？为什么有那么多历史规则和双端兼容层？”——因为整个海外效果广告信号平台经历了三代剧烈演进：

| 演进代际 | 时间段 | 外部行业驱动力 | Events Manager 的核心形态 | 留给今天后端的“历史印记” |
| :--- | :--- | :--- | :--- | :--- |
| **1.0 纯前端 Pixel 时代** | 2015–2020 | 第三方 Cookie 畅通无阻，广告主只需复制一段 JS | 简单的 Pixel 代码生成器 + 基础事件计数器 | 早期按单个 Pixel ID 建表、强绑定单个广告账户 |
| **2.0 隐私风暴与双端时代** | 2021–2023 | Apple **iOS 14.5 ATT** 弹窗 + Safari ITP 击穿 Cookie | Meta 推出 **AEM（8 事件优先级 + 域名验证）**；全行业强制推 **Pixel + S2S（CAPI/EAPI）双发**、去重引擎与 **EMQ** | 引入 `event_id` 去重窗口、PII 哈希校验、Test Events 双端对照、多版本 API 并存 |
| **3.0 统一数据源与自动化合规时代** | 2024–至今 | GDPR/DMA/HIPAA 天价罚单 + 中小卖家 S2S 门槛过高 | Meta 将 Pixel/CAPI/App/Offline 统一为 **Dataset**、推 **CAPI Gateway** 与 **Health/Finance Core Setup**；Google 推 **Data Manager + Consent Mode v2**；TikTok 强化统一数据源、Guided Setup 与 Shopify/sGTM 生态 | 新老 ID 映射兼容、自动化合规降级标签跨系统联动、托管网关流量暴增 |

---

## 二、核心概念辨析：研发与业务最容易搞混的 3 个机制

### 2.1 标准事件 vs 自定义事件 vs 自定义转化（最常混淆！）

| 维度 | **标准事件（Standard Events）** | **自定义事件（Custom Events）** | **自定义转化（Custom Conversions）** |
| :--- | :--- | :--- | :--- |
| **典型例子** | `ViewContent`、`AddToCart`、`InitiateCheckout`、`CompletePayment`、`SubmitForm` | 广告主自行上报的 `VideoWatch50Pct`、`VipClicked` | 不改代码，在 EM 里配规则：`CompletePayment` 且 `value > 100` 且 `URL 包含 /vip/` |
| **算法模型认知度** | **最高**：平台跨海量广告主预训练了通用语义先验，冷启动最快 | **弱**：平台不理解名字背后的业务含义，原则上**不可直接作为出价优化目标**（常用于报表与自定义受众） | **高**：基于标准/已有事件派生，可直接用于特定高价值场景的**出价优化**与归因报表 |
| **命名/规则限制** | 平台预定义保留词 | TikTok 公开规范：≤50 字符、字母开头、仅限字母数字 `_` `-`、不可与标准事件重名 | 依赖后端动态规则引擎对流入事件做条件评估（URL / 参数 / 金额过滤） |
| **对后端的工程意味** | 强 Schema 校验、驱动标准漏斗与 Catalog 匹配 | **高基数风险点**：必须限制单 Pixel 自定义事件种类上限，防写错代码打爆 OLAP | 需要在后处理流水线里拉取规则缓存并做低延迟条件匹配 |

> **Event Builder（无代码规则）的脆弱性真相**：广告主通过可视化点选网页按钮或 URL 关键词（如 `/thank-you`）来定义事件，零代码上手极快；但一旦网站前端改版（换了按钮 CSS class 或改了结账跳转路径），规则瞬间失效且**前端毫无报错**，成为线上“事件突然归零”的头号元凶之一。

### 2.1.1 补充深化：事件激活状态机 & “创编广告时为什么选不到这个事件？”
这是运营和广告主每天高频提问的经典问题：*“我明明刚发了 `CompletePayment`，为什么建广告计划选优化目标时它是灰色的？”* 背后是 Events Manager 与广告创编页强耦合的 **事件状态机（Event Lifecycle State Machine）**：
- **`Unverified`（未验证）**：刚配好规则还没收到过正式事件（注意：**带 `test_event_code` 的测试事件通常仅验证连通性，不一定激活正式投放资格**）。
- **`Active`（活跃可用）**：近期窗口（如 7–28 天内）持续收到有效正式事件，可在 Ads Manager 创编页正常选作优化目标。
- **`Inactive`（失活/断流）**：超过阈值天数未收到新事件，系统降级提示检查埋点或网站改版。
- **`Restricted`（合规受限）**：触发医疗/金融敏感行业限制（如 Meta Core Setup），虽有数据流入但禁止用于出价优化或受众圈选。

### 2.1.2 补充深化：双端健康诊断四象限（Overlap Rate × Dedup Rate）
看懂 Events Manager Diagnostics 里双端健康的两个核心指标，排障效率翻倍：
- **双端重叠率（Overlap Rate）**：Pixel 事件与 EAPI 事件能按 `event_id` 对上号的比例；
- **去重率（Deduplication Rate）**：成功合并/去重掉的重复事件占比。

| 双端重叠率 (Overlap) | 去重率 (Dedup) | 诊断结论与根因 |
| :--- | :--- | :--- |
| **高** | **高（健康）** | ✅ 最佳状态：两端稳定并发且 `event_id` 完全一致，既抗拦截又不重复计数 |
| **高** | **低（异常）** | 🚨 经典翻车：两端都在发，但 `event_id` 不一致（随机 UUID vs 订单号）或事件名大小写不同，导致转化翻倍！ |
| **低** | **低（偏科）** | ⚠️ 某端半残：要么 Pixel 大面积被拦截/漏装，要么 EAPI 仅在部分路径触发（或发得太晚超 48h） |
| **极高（>95% 异常）** | **极高（>95%）** | 💣 致命 Bug：检查客户是否把全站所有订单的 `event_id` 硬编码成了同一个常量导致误杀！ |

### 2.2 EMQ（Event Match Quality）深潜：权重阶梯与两大反直觉真相
EMQ（0–10 分）衡量的是：**你传过来的用户匹配键，有多大把握能准确匹配到平台内真实的注册用户账号**。基于 TikTok 与 Meta 公开文档共识，匹配键存在清晰的**权重阶梯**：
1. **第一梯队（确定性高权重）**：`ttclid`（点击直连，归因置信度最高）、归一化 SHA-256 哈希后的 **邮箱（`em`）** 与 **手机号（`ph`）**。
2. **第二梯队（会话/跨端增强）**：`_ttp`（第一方浏览器 Cookie，对应 Meta `_fbp`）与 `external_id`（广告主内部用户 ID，有助于跨设备串联）。
3. **第三梯队（弱概率兜底）**：`client_ip_address` + `client_user_agent`（移动网络 NAT 或代理下极易多人撞车，单独传分数很低）。

**后端 RD 必须掌握的 2 个反直觉真相**：
- **真相 1：不同漏斗阶段的 EMQ 预期本来就不同！** `PageView` / `ViewContent` 阶段访客还没登录也没填表，通常只有 `_ttp` + IP/UA（偶尔有 `ttclid`），EMQ 落在 **4–6 分完全正常**；而 `CompletePayment` / `SubmitForm` 阶段用户刚填完邮箱和手机号，EMQ 应当冲到 **7–9+ 分**。运营拿 `PageView` 的 EMQ 5.0 来报障时，你可以直接用这个原理秒答。
- **真相 2：EMQ 高 ≠ Ads Manager 归因数一定高！** EMQ 只衡量“能不能匹配到某个 TikTok 注册用户”，不代表这个人点过你的 TikTok 广告。一个 90% 靠品牌自然搜索成交的老站，EMQ 可以高达 9.2，但归因率依然很低；反过来，EMQ 跌到 3.5 且丢了 `ttclid` 时，哪怕全是 TikTok 带来的成交也会被严重漏归因。

### 2.3 商品目录匹配率（Catalog Match Rate）——电商广告主的隐藏命门
对于投放动态商品广告（如 TikTok VSA / Meta Advantage+ Shopping）的电商客户，Events Manager 与 Catalog 的联动至关重要：
- **核心公式**：$\text{Catalog Match Rate} = \frac{\text{成功匹配到商品目录 SKU 的事件数}}{\text{该事件回传总次数}}$（TikTok 官方建议维持在 **90% 以上**）。
- **最高频翻车点（SKU vs SPU 错配）**：商品目录 Feed 里存的是 Shopify Variant ID（SKU 级），而 Pixel/EAPI 传的 `content_id` 却是 Product Group ID（SPU 级），或者多了前缀/大小写不一致，导致匹配率跌到 20%，广告系统根本不知道用户加购了哪件具体商品，无法做精准重定向（Retargeting）。此外，一个 Pixel 绑定多个分散目录也会稀释匹配率。

---

## 三、分层广告主视角：8 个真实故事（含 COD、SaaS、套利、投毒与合规）

### 故事 1｜中小 Shopify DTC（Luna 的首饰独立站）
- **痛点与困惑**：“Shopify 后台卖了 100 单，Events Manager 显示 192 个 `CompletePayment`，Ads Manager 却只报了 42 单，谁在骗我？”
- **三层漏斗真相**：192 是 Pixel + EAPI 双发但自定义结账页未对齐 `event_id` 导致的去重失败；去重正常应为 100（全站含自然/Google/老客复购）；42 才是归因窗口内归功于 TikTok 广告的订单。
- **未解难题**：小白看不懂 Diagnostics 报错，一旦怕“白烧钱”就立刻停投。

### 故事 2｜中大型品牌电商（某跨境家居技术负责人老周）
- **痛点与困惑**：法务死守 PII 合规（绝不漏明文邮箱）；黑五零点大促 Overview 半小时不动，运营误以为接口挂了；月底 TikTok(1000) + Meta(1200) + Google(800) = 3000 单，但仓库只发了 1400 单。
- **未解难题**：**多平台重复抢功与增量归因（Incrementality）**，单一平台的 Events Manager 永远无法自证“不投你这单会不会照样成交”。

### 故事 3｜线索 / 教育 / 金融 / B2B（海外留学咨询机构）
- **痛点与困惑**：`SubmitForm` 每天绿油油 500 条、单价仅 3 美元，但销售打过去一半是空号或低意向学生。
- **未解难题**：浅层表单量多质差；而 CRM 深度签约发生在 2–4 周后，频率低、易丢 `ttclid`，很难度过算法冷启动（Learning Phase）。

### 故事 4｜东南亚/中东 COD 货到付款 & SaaS 免费试用订阅制（新增行业深化）
- **COD 卖家痛点**：中东/东南亚大量用户选“货到付款”，网页下单就触发 `CompletePayment`，但 **30%–50% 的包裹送上门被拒签**！如果直接拿网页下单优化，算法会疯狂抓爱瞎下单的“低信誉羊毛党”。高阶卖家必须在物流签收 7–14 天后，用 EAPI 回传真正签收事件（`ConfirmedPurchase`）并压低拒签单权重。
- **SaaS / 订阅制痛点**：用户今天免费试用（`StartTrial`），7 天或 14 天后才自动扣款（`Subscribe`），且涉及退款、年付/月付差异，需要在 Events Manager 中配置多节点转化漏斗并回传预估 LTV（生命周期价值）。

### 故事 5｜代理商（Agency）与多站群卖家（深圳跨境代投团队）
- **痛点与困惑**：50 个账户、20 个站点。客户把 Pixel 建在个人户下离职带不走；BC 共享解绑时因存在活跃 Campaign 被拦截；不同品类站群图省事共用一个 Pixel 导致人群模型互相污染。

### 故事 6｜套利（Search/Content Arbitrage）与联盟（Affiliate）玩家
- **非标玩法**：没有购物车和商城，买低价流量跳搜索广告 Feed 页赚 CPC 差价，或经 Voluum/RedTrack 跳联盟 Offer。直接把 `CompletePayment` 当作“用户点了高价广告”的信号容器，高频轮换几十上百个测试子域名、纯 S2S 回传动态估算 `value`。
- **对后端的启示**：看到“没有 PageView 直接爆发海量 EAPI 支付事件”“几十个随机子域名”“满屏电商 Diagnostics 告警但消耗很高”，往往是合法套利/联盟的常态，而非系统故障。

### 故事 7｜竞对 Pixel 投毒、假金额注入与“万能母 Pixel”灰产（对抗深化）
- **Case A｜竞对 Pixel 投毒（Spoofing / Poisoning）**：前端源码里 Pixel ID 公开，竞对扒码后从垃圾站狂发假 `CompletePayment` 污染受害者模型 → 靠 **Top Domains 监控 + Traffic Permissions 域名白名单（Allowlist）** 止血。
- **Case B｜假金额注入（Fake Value Injection）**：不良投手或测试脚本往 EAPI 塞入 `value = 9999999` 极端异常金额，导致报表 ROAS 飙到几千倍、VBO（价值优化）模型梯度异常 → 后端必须具备**异常金额校验与极值过滤**。
- **Case C｜“万能母 Pixel”养号倒卖灰产（Pixel Farming）**：灰产把多个高风险违规站点的转化集中喂进一个“母 Pixel”，通过 BC 共享给新广告户快速过冷启动，封一个户立刻换下一个户继承模型记忆 → 解释了为什么平台对 **跨主体 BC 共享链条与违规 Pixel 连坐熔断** 极其严格！

### 故事 8｜医疗健康与金融敏感数据红线（合规风控）
- 某海外脱发/减重问诊独立站 URL 含 `/products/hair-loss-prescription`，Pixel 默认把完整 URL 和自定义参数传给平台。Meta 在 2024–2025 年大规模启用 **Health & Wellness Data Restrictions / Core Setup**，强制剥离 URL 路径与自定义参数、封禁 `AddToCart`/`Purchase` 优化与受众能力，倒逼全行业强化敏感数据自动识别与降级。

---

## 四、产品视角：KPI、博弈与 TikTok × Meta × Google 九维对标

### 4.1 产品四大北极星 KPI 与四大设计博弈
- **四大 KPI**：① 接入转化率 & TTFV（到第一条有效事件的时间）；② 信号健康度渗透率（EAPI 双发率、EMQ 达标率、去重健康率、Catalog 匹配率）；③ 自助排障率（降低 CSM/TPM 工单成本）；④ 隐私合规防火墙拦截率。
- **四大博弈**：① 极简上手（Shopify/Event Builder）vs 专家精细可控（sGTM/Payload Helper）；② 排障透明度 vs 隐私/反作弊黑盒；③ 联调秒级爽感（Test Events）vs 统计绝对准确（Overview）；④ 资产共享便利（BC）vs 多组织严格隔离。

### 4.2 三巨头 Web 事件管理横向对标

| 对标维度 | **TikTok Events Manager** | **Meta Events Manager** | **Google（Ads Data Manager + Tag + GA4）** |
| :--- | :--- | :--- | :--- |
| **核心资产抽象** | Web Pixel（绑定 EAPI，逐步统一数据源体验） | **Datasets**（彻底合并 Pixel + CAPI + App + Offline） | **Google Tag (`gtag.js`)** + Conversion Actions + **Data Manager** + GA4 |
| **无代码/规则转化** | Event Builder + Custom Conversions | Event Setup Tool + Custom Conversions | Google Tag 规则 + GTM 触发器 + GA4 事件修改 |
| **实时联调工具** | **Test Events** + **Payload Helper** + Pixel Helper | **Test Events** + Payload Helper + Pixel Helper | **Tag Assistant** + GTM Preview + **GA4 DebugView** |
| **健康诊断与匹配** | Diagnostics + **EMQ (0–10)** + Catalog Match Rate (≥90%) | Diagnostics + **EMQ (0–10)**（鼻祖，分参数覆盖明细） | **Tag Diagnostics** + Enhanced Conversions 诊断 & Uplift 预估 |
| **托管 S2S 方案** | Shopify/WooCommerce 插件 + sGTM / Stape 合作 | **CAPI Gateway**（AWS 一键云托管网关，大幅降门槛） | **Server-side GTM (sGTM)** + Google Tag Gateway |
| **域名权限防投毒** | 域名监控与访问权限控制（Allowlist / Blocklist 思路） | 高度成熟的 **Traffic Permissions（Allowlist / Blocklist）** | 域名验证 + GTM/sGTM 服务端控制 + Conversion Linker |
| **敏感行业与隐私** | LDU（Limited Data Use）+ Consent 支持 | **Data Restrictions / Core Setup**（医疗/金融最严自动封禁） | **Consent Mode v2**（未同意时无 Cookie Ping + 转化建模） |
| **跨组织共享** | **Business Center（BC）** Pixel & Partner 共享 | **Business Portfolio（BM）** Dataset 分配 | **MCC（经理账号）** 跨账号转化跟踪 |

---

## 五、研发与系统视角：领域模型（ER）、四大核心数据流与 6 大隐蔽技术坑

### 5.1 领域实体关系抽象（后端看懂权限与级联约束的关键）

```mermaid
erDiagram
    BUSINESS_CENTER ||--o{ AD_ACCOUNT : owns
    BUSINESS_CENTER ||--o{ PIXEL_DATASET : owns
    BUSINESS_CENTER }o--o{ PARTNER_BC : shares_asset_with
    PIXEL_DATASET }o--o{ AD_ACCOUNT : authorized_to
    PIXEL_DATASET ||--o{ ACCESS_TOKEN : authenticated_by
    PIXEL_DATASET ||--o{ EVENT_RULE : has_builder_or_custom_conv
    PIXEL_DATASET ||--|| TRAFFIC_PERMISSION : protected_by_allow_block_list
    PIXEL_DATASET }o--o| CATALOG : linked_for_content_id_match
    AD_ACCOUNT ||--o{ CAMPAIGN : runs
    CAMPAIGN }o--|| PIXEL_DATASET : optimizes_on
```

> **后端一眼看懂的 3 条级联强约束**：
> 1. **删除/解绑约束**：`CAMPAIGN` 正在引用 `PIXEL_DATASET` 做优化目标时，不能直接删除 Pixel 或暴力撤销 `AD_ACCOUNT` 授权，必须先校验在投计划状态；
> 2. **多 Token 共存**：`PIXEL_DATASET` 与 `ACCESS_TOKEN` 应为 1:N 关系，支持平滑轮换（生成新 Token → 广告主发版切换 → 吊销旧 Token），避免线上断流；
> 3. **状态机不止 `deleted`**：`PIXEL_DATASET` 的真实状态应覆盖 `Active / Inactive / Suspended(风控封禁) / Restricted(合规降级) / Pending Verification`。

### 5.2 四大核心数据流（为什么同一个页面上的数字总在“打架”？）
1. **① 配置控制流（OLTP 强一致）**：建 Pixel、改 Event Builder、配白名单、BC 鉴权、生 Token → 主库强一致，但同步到边缘 CDN 脚本与接入网关本地缓存存在 **秒级~分钟级延迟**。
2. **② 实时调试流（Test Events 旁路，1–5s）**：带 `test_event_code` 的事件走低延迟内存缓存/旁路通道，**短 TTL、不污染正式归因与算法模型**。
3. **③ 准实时健康诊断流（Diagnostics & EMQ，分钟~小时级）**：按 24h / 7d 滑动窗口流式聚合或抽样计算参数缺失率、去重率、EMQ 评分、Catalog 匹配率与 Top Domains。修完 Bug 后红标不会立刻消失，需等窗口滚动冲淡历史脏数据。
4. **④ 聚合统计流（Overview & OLAP，数十分钟~数小时）**：经后处理去重后落入 OLAP 数仓，并汇入下游归因系统的 Attributed Events。天然存在 **Raw vs Dedup vs Attributed** 三套口径及账户时区切换差异。

### 5.3 Events Manager 后端最容易踩的 6 个隐蔽深水坑

1. **配置下发“脑裂”与浏览器长尾缓存**：广告主在 UI 删了一条 Event Builder 规则，但 CDN 节点或终端浏览器缓存旧版 JS 长达数小时，导致“已删除的事件还在源源不断上报”。
2. **高基数维度爆炸（High Cardinality）**：广告主写 Bug 把 `order_id` 或随机 UUID 拼进 `event_name`（如 `Purchase_984721`），或把带随机 query 参数的完整 URL 塞进统计维度，瞬间把 OLAP/ClickHouse 与诊断看板打爆 → 后端必须对**单 Pixel 自定义事件种类数、参数 Key 数、URL 归一化（去 Query String）**做硬上限截断！
3. **空串/占位符“假哈希”污染（Bad Hash Blocklist）**：广告主把空串 `""`、`null`、`N/A`、`00000000` 做了 SHA-256（例如空串 SHA-256 为 `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`），常规 64 位十六进制正则校验完全放行，实际匹配率为 0 → 必须在校验层维护**已知无效哈希黑名单**！
4. **生产大流量误带 `test_event_code` 打爆调试旁路**：大客户上线忘删代码里的 `test_event_code`，几千 QPS 生产流量瞬间灌进 Test Events 轻量化缓存 → 必须对单个 `test_event_code` 做独立限流与熔断，防止影响全局租户调试。
5. **多租户大促“吵闹邻居”（Noisy Neighbor）与时区/夏令时（DST）漂移**：黑五头部品牌 QPS 暴涨 10x 需靠分片限流与诊断抽样降级保主链路（归因/算法永远优先于看板）；同时 UTC 小时表按广告账户时区与夏令时重新拼天，是每日对账偏差的隐蔽元凶。
6. **合规降级（Data Restrictions）的跨系统级联一致性**：当风控给某敏感医疗/金融 Pixel 打上降级标签时，**Events Manager UI、接入网关、后处理清洗、受众圈选、广告创编**五端必须一致感知，否则会出现“后台锁了开关，但线上仍在拿敏感参数跑广告”的高危合规漏洞。

---

## 六、实战排障决策树 & 回公司自查清单（8 问深化版）

### 高频症状 5 秒定界口诀
- **Test Events 看不到** → 查前端/HTTP 返回码 → 查 `test_event_code` 过期/拼写 → 查域名白名单与 staging 域名。
- **Overview 突然翻倍** → 查双端 `event_id` 去重率 → 查重复装了插件+GTM / SPA 刷新重发 → 查 Top Domains 是否被投毒。
- **EM 远大于 Ads Manager** → 先确认全站 vs 归因正常差异 → 对齐时区与点击/转化时间口径 → 查 EMQ 是否过低。
- **EMQ 骤降 / 报红** → 查近 72h 建站插件/GTM/Consent 变更 → 抽样真实 Payload → 排查空串哈希 `e3b0c442...` 或代理固定 IP。
- **Catalog 匹配率暴跌** → 导出不匹配 `content_id` 样本 → 核对 SKU vs SPU 错配、前缀/大小写差异与多目录分散绑定。

### 回公司对照自查清单（8 个精准问题）
1. **四条链路映射**：在我负责的 EM Web 后端里，配置管理、Test Events、Diagnostics/EMQ、Overview 分别对应哪几个微服务、MQ Topic 和存储表？SLA 和延迟预期分别是多少？
2. **口径与去重位置**：Overview 的 `Total Events` 是去重前还是去重后？去重失败率的分母分子在哪里算？
3. **规则评估与缓存**：Event Builder 与 Custom Conversions 的规则分别在端侧还是服务端后处理执行？配置修改后最大生效延迟是多久？
4. **高基数与防打爆保护**：我们对单 Pixel 的自定义事件数量、单 `test_event_code` 的 QPS、异常金额 `value` 极值以及无效 SHA-256 黑名单，目前各自设了什么硬限制？
5. **Catalog 匹配链路**：Events Manager / Diagnostics 里的 `content_id` 目录匹配率是在哪个任务里和 Catalog 数据做 Join 的？延迟多久？
6. **BC 多级权限与级联校验**：跨 BC / Partner 共享 Pixel 时鉴权层校验哪些权限位？停用/解绑 Pixel 时如何联动校验在投 Campaign？
7. **合规降级联动**：敏感行业限制或 LDU 标记在哪些环节生效（网关、后处理、受众、创编）？是否有统一的状态源？
8. **端到端查数模板**：给定一个真实的 `pixel_id + event_id`（或 `test_event_code`），整理出从网关 → 后处理 → Diagnostics → Overview 最快的查日志/查表命令。
