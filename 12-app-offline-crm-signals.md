# 模块 12：全渠道信号扩展 —— App (MMP / SKAN 4.0)、线下/CRM 与 Web2App

> **一句话定位**：你负责 Web Pixel 与 Events API，但广告主的生意并不只在浏览器里——**App 安装与内购、线下门店 POS、企业 CRM 线索成单，以及近年爆火的 Web2App（W2A）**，正在全面向 **Unified Dataset（统一信号资产）** 收拢。看懂隔壁 App 侧与 CRM 侧的规则，你才真正具备全渠道 Signal 架构视野。

---

## 一、为什么 Web 后端 RD 必须懂 App、CRM 与 Web2App？

1. **三巨头都在推“统一资产容器”**：Meta 已把 Pixel + App SDK + Offline Event Sets + Messaging 合并为 **Datasets**；TikTok Events API 2.0 通过 `event_source`（`web` / `app` / `crm` / `offline`）统一网关契约；Google 推出了 **Google Ads Data Manager**。你迟早会参与“多源统一 Schema、跨端去重与统一事件管理”的架构演进。
2. **周会与跨组排障高频术语**：隔壁 App Signal 同学常讲的 **MMP、SAN、ATT、SKAN 4.0、AdAttributionKit、Postback、Coarse Value**，如果你只懂 Web，很难听懂大盘信号迁移与跨端归因评审。
3. **Web2App（W2A）正把大量 App 预算搬进你的 Web 链路**：由于 iOS 隐私封锁与 30% 苹果税，大量海外订阅类 App（短剧、健身、AI 助手、占星、语言学习）转投 **TikTok 广告 → Web 心理测试落地页 → 网页 Stripe 支付 → 下载 App 激活**，他们用的正是你维护的 **Web Pixel + Events API**！

---

## 二、App 侧信号体系：MMP、SAN、ATT 与 SKAN 4.0 / AdAttributionKit

### 1. App 生态里的“中立裁判”：MMP（Mobile Measurement Partner）
- 与 Web 缺乏中立裁判不同，App 广告生态长期由 **AppsFlyer、Adjust、Branch、Singular** 等第三方 MMP 担任“总裁判”。
- **SAN（Self-Attributing Network，自归因网络）机制**：TikTok、Meta、Google 属于 SAN。流程是：
  1. App 集成了 MMP SDK，用户首次打开 App 或付费时，SDK 先把事件报给 MMP；
  2. MMP 通过 **SAN API** 询问各家媒体平台：“这个设备（IDFA/GAID）或点击，你最近摸过吗？”
  3. 各媒体返回自己的点击/曝光声明，MMP 按统一规则（如 Last-Click）判给唯一胜出者，再把归因结果回传（Postback）给媒体用于算法优化。

### 2. iOS 14.5 ATT 断崖与 Apple SKAdNetwork 4.0 / AdAttributionKit
- **ATT（App Tracking Transparency）**：iOS 14.5 起，App 必须弹窗请求用户授权才能读取 **IDFA**，欧美大量品类同意率仅 20%–35%，确定性设备 ID 瞬间蒸发。
- **Apple SKAN 4.0 & 新一代 AdAttributionKit** 的硬核隐私设计：
  - **不再返回设备 ID 或用户明细**，只由苹果设备系统本身向广告平台发送匿名加密 **Postback**；
  - **3 个延迟回调窗口**：Postback 1（0–2 天，带 24–48h 随机延迟）、Postback 2（3–7 天，带 24–144h 随机延迟）、Postback 3（8–35 天，带 24–144h 随机延迟）；
  - **Crowd Anonymity（人群匿名阈值）**：单条广告转化量太少时，苹果会降级回调信息——高匿名度才给 **6-bit Fine Conversion Value（0–63，可编码付费档位）** 与完整 Source ID，低量级只给 **Coarse Value（low / medium / high）** 甚至空值！
  - **对算法的巨大冲击**：没有实时单人样本、只有延迟 1–3 天的粗粒度聚合回传，倒逼广告平台建立 **SKAN 建模与概率预估体系**。
- **Android Privacy Sandbox**：Google 也在 Android 推进 Attribution Reporting API（事件级加噪 + 聚合报告）与 Topics API，总体走向与苹果类似但节奏更温和。

---

## 三、线下与 CRM 信号（Offline Conversions & Lead Gen）

### 1. 高客单 / 线索类（Lead Gen）的核心痛点：“垃圾表单诅咒”
- 汽车试驾、留学培训、医美、B2B SaaS、保险金融等行业，用户在网站上**只填姓名手机号（`SubmitForm`）**，真正掏钱签单发生在 **7–90 天后的电话销售（CRM）或线下门店（POS）**。
- **如果只把 `SubmitForm` 喂给 oCPM 算法**：算法会疯狂寻找“最爱随手填表、但一毛钱不花”的薅羊毛人群，表单单价（CPL）极低，销售团队却天天骂全是空号和无效线索！

### 2. 解法：CRM Events API / Offline Conversions 深度回传
- 广告主把 **Salesforce / HubSpot / 自研 CRM** 打通 **Events API（`event_source: crm` / Meta CAPI for CRM / Google Offline Conversion Import）**：
  - 站内留资时，记录平台生成的 **`lead_id`**（如 Instant Form 线索 ID）或 **`ttclid` + 哈希邮箱/手机号** 写入 CRM；
  - 当销售把该线索推进到 **`QualifiedLead`（有效意向）**、**`Schedule`（到店/演示）** 或 **`ConvertedLead / Purchase`（最终成单）** 时，CRM 服务端异步回传给广告平台；
  - **时间窗差异**：Web 常规回传窗口常为 7 天，而 CRM / Offline 通常需要更长的回溯窗（如 28–90 天），且由于缺乏浏览器 Cookie，**100% 依赖 `lead_id` / `ttclid` / 强 PII（邮箱+手机号）做确定性匹配**！

---

## 四、近年海外增长爆款架构：Web2App（W2A）

- **典型路径**：用户在 TikTok 刷到短剧/健身/AI 工具广告 → 点击跳入 **Web 漏斗落地页**（做几道个性化测评题提升投入感）→ 在网页端直接用 **Stripe / Apple Pay / PayPal 购买月度订阅** → 支付成功后展示专属激活码或 Deep Link 引导去 App Store 下载并自动登录。
- **为什么 W2A 让广告主疯狂追捧？**
  1. **绕开 30% 苹果/谷歌应用商店抽成**（Web 支付手续费仅 ~2.9%）；
  2. **绕开 iOS ATT 与 SKAN 4.0 黑盒**：全程发生在浏览器 + 广告主自家支付服务端，可以直接用你负责的 **Web Pixel + Events API** 拿 `ttclid` + 哈希邮箱 + 精确客单价，**秒级回传喂给 VBO 价值优化模型**！
- **后端研发关注点**：
  - Web 端已通过 EAPI 报了 `Subscribe / CompletePayment`，用户下载 App 后 App SDK / MMP **绝不能再重复报同一笔付费事件**，否则全渠道报表与算法 ROAS 直接翻倍虚高！

---

## 五、全渠道信号对比总表

| 信号渠道 | 核心匹配键 | 典型延迟 | 归因裁判方 | 最大工程与业务挑战 |
| :--- | :--- | :--- | :--- | :--- |
| **Web（Pixel + EAPI）** | `ttclid` / `_ttp` / 哈希邮箱手机 / IP+UA | 秒级～分钟级 | 平台自归因（缺乏中立裁判） | Safari ITP、沙箱隔离、双端 5m 合并 + 48h 去重 |
| **App + MMP（非 SKAN）** | IDFA / GAID / Click ID | 秒级～分钟级 | MMP（AppsFlyer/Adjust 等）+ SAN | iOS ATT 同意率低、跨平台去重与点击作弊（Click Flooding） |
| **iOS SKAN 4.0 / AAK** | 苹果加密 Postback（无用户 ID） | 24h～35 天随机延迟 | 苹果操作系统本身 | 人群匿名阈值丢字段、6-bit 有限编码、模型延迟学习 |
| **Offline / CRM** | `lead_id` / `ttclid` / 哈希邮箱手机 | 数天～90 天 | 平台回溯匹配（CRM 触发） | 销售周期超 7 天窗口、线索垃圾率高、批量上传格式脏 |
| **Web2App（W2A）** | Web `ttclid` + 邮箱 + App User ID | 秒级（Web 支付） | Web 自归因 + App 激活串联 | Web 支付与 App 内购事件严防跨渠道重复计费/归因 |

---

## 六、回公司对照自查清单（4 问）

1. 查一查你们当前的 Events API / Dataset 体系里，`web`、`app`、`crm`、`offline` 是共用同一套接入网关与后处理集群，还是物理隔离的独立流水线？
2. 当同一个广告主同时投 Web2App（既有 Web Pixel/EAPI 又有 App MMP）时，下游归因或报表层面是如何防止同一笔订阅既算 Web 又算 App 的？
3. 你们的 CRM / Offline 回传支持的最大回溯时间窗是多少天（7 天、28 天还是 90 天）？它和 Web 7 天窗口在后处理里是否是按 `event_source` 区分校验的？
4. 了解下隔壁 App Signal 组同学：目前大盘 iOS 流量里 SKAN 4.0 / AdAttributionKit 占比多高？他们是如何把粗粒度 Coarse Value 喂给精排模型的？
