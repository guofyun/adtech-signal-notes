# 模块 9：海外效果广告完整生命周期全景图

> **一句话大白话定位**：前面 8 个模块我们把你所在的 Signal 及其紧邻上下游拆成了精密零件；现在把镜头拉到最高空——跟着**一条 $89 连衣裙订单的 24 小时完整生命周期**，一口气串通海外效果广告从“建计划 → 竞价排序 → 曝光点击 → 站外采集 → Signal 精炼 → 归因记功 → 报表受众 → 算法飞轮回流”的 **8 大核心子系统**，彻底看清你在整台百亿美元商业化引擎中的战略坐标！

---

## 一、8 大核心子系统完整闭环（一条 $89 订单的 24 小时奇幻漂流）

1. **Stage 1｜投放创编与资产绑定（Ads Creation & Assets）**
   - 广告主在 Ads Manager 创建三层结构：**Campaign（营销目标，如网站转化）→ Ad Group（选定 Pixel、优化事件 `CompletePayment`、出价策略 VBO/Cost Cap、日预算、归因窗口 7d CTA + 1d VTA、定向/Smart+）→ Ad（短视频素材 + 落地页 URL + 商品目录卡片）**。
   - *与你的连接*：这里选中的 Pixel 是否 `Active`、BC 授权是否合法、是否命中合规限制，全部强依赖 **Events Manager（模块 1）**。

2. **Stage 2｜在线投放与实时竞价（Ads Serving: 召回 → 排序 → 竞价 → 平滑）**
   - 用户打开 TikTok 刷信息流，毫秒级（通常 <100ms）触发一次广告请求：
     - **召回（Retrieval）**：从百万级在投广告池按基础定向/兴趣/自定义受众初筛出几千条；
     - **粗排 / 精排（Ranking）**：深度神经网络实时预测该用户看到这条广告的 **`pCTR`（点击率）**、**`pCVR`（转化率）** 与 **`pValue`（预计客单价）**；
     - **竞价与预算平滑（Auction & Pacing）**：算出最终 `eCPM`，叠加预算平滑因子（防上午 9 点就把全天预算烧光），价高者胜出下发给客户端！
   - *与你的连接*：精排里的 `pCVR / pValue` 准不准，100% 取决于你昨天和今天喂进去的 Signal 信号质量（模块 7）！

3. **Stage 3｜曝光、点击、计费与反作弊（Delivery, Billing & Click ID）**
   - 客户端播放视频并上报 **曝光（Impression）** → 触发 oCPM 实时扣费（Billing，同时由反作弊系统滤除机器人无效流量）；
   - 用户观看超过 6 秒记录 **EVTA** 触点；用户心动点击“Shop Now”按钮 → 系统实时生成全局唯一点击标识 **`ttclid`** 拼接在落地页 URL 后面跳转，并把本次点击/曝光写入 **归因倒排索引（Touchpoint Index）**。

4. **Stage 4｜站外浏览与端侧采集（Storefront, Pixel & Upstream Ecosystem）**
   - 用户进入独立站（Shopify / 自研站），落地页 JS（TikTok Pixel / Shopify Web Pixel / sGTM）捕获 `?ttclid=` 并写第一方 Cookie **`_ttp`**（期间要与 Safari ITP、AdBlocker、GDPR 弹窗斗智斗勇，模块 4 & 5）；
   - 晚上用户决定下单支付 $89，商家订单系统生成唯一订单号 `event_id = "ORD_8901"`，浏览器 Pixel 与服务端 Events API 并发回传！

5. **Stage 5｜信号接入与精炼厂（你的核心自留地：模块 1 + 2 + 3）**
   - 接入网关毫秒级鉴权、限流、校验并吐出 `log_id`，异步入 MQ；
   - Signal 后处理引擎完成 **清洗折算（FX → USD / 极值截断 / Bad Hash 剔除）→ 5 分钟互补合并 & 48 小时去重 → Identity Graph 跨端匹配 & Catalog 关联 & Custom Conversion 派生 → LDU/域名白名单合规过滤 → 旁路喂给 Diagnostics/EMQ**，然后向 5 大下游契约分发！

6. **Stage 6｜归因裁决（Attribution Engine：模块 6）**
   - 归因引擎拿着你的标准转化事件，按 `ttclid` 或 `resolved_user_id` 回溯查询历史 28 天触点索引，校验 BC 授权并按 CTA > EVTA > VTA 裁决胜出广告，将这笔 $89 记回广告点击当天的 Cohort 功劳簿。

7. **Stage 7｜财务报表、受众与目录反哺（Reporting, Audiences & VSA：模块 8）**
   - Ads Manager 报表更新 CPA / ROAS（支持未来 7–28 天回溯刷新）；同时这笔转化写入“30 天已购排除受众”和“高客单 Lookalike 种子池”，并更新该用户对 `SKU_DRESS_01` 的商品交互状态。

8. **Stage 8｜模型在线回流（Online Learning Flywheel：模块 7）**
   - 归因正样本（`Label = 1, value = $89`）毫秒/分钟级流回在线训练集群，更新 `pCVR / pValue` 权重——**下一秒，竞价引擎就能以更准的 `eCPM` 去全网精准寻找下一个像她一样的 $89 连衣裙买家！整个商业化飞轮完成闭环！**

---

## 二、TikTok × Meta × Google 商业化全链路共同底座与基因差异

| 维度 | **TikTok Ads** | **Meta Ads** | **Google Ads** |
| :--- | :--- | :--- | :--- |
| **流量场景基因** | 全屏沉浸短视频兴趣激发（强种草、强 EVTA 6s、强爆发力） | 社交关系链 + Reels/Feed 双轮驱动（强实名图谱、强再营销） | 主动搜索意图（Search/Shopping，强 Last-Click）+ YouTube 种草 |
| **竞价与算法心脏** | oCPM + VBO / Min ROAS + Smart+ 自动化 | oCPM + Value Optimization + Advantage+ Shopping (ASC) | Smart Bidding (tCPA / tROAS) + Performance Max (PMax) |
| **共同的底层生命线** | **无一例外：三巨头的 AI 自动化投放都已进入“极度饥渴高质量第一方 Signal（S2S + 强 PII + 干净目录 + 合规）”的时代！** | 同左 | 同左 |

---

## 三、Review 补充：计费（Billing）强一致边界 & 爆款计划起量实操视角
1. **为什么计费（Billing）和转化归因走完全不同的一致性级别？**
   - 广告主按曝光/点击付真金白银（oCPM 依然是按曝光扣费！），因此 **Billing 扣费系统**必须走金融级强一致流水、防重扣防漏扣，并与 **IVT（Invalid Traffic，无效机器人流量）反作弊系统**联动做自动退款；而站外转化归因允许分钟~天级的最终一致回溯刷新。
2. **广告主投手视角：一个爆款计划如何从 0 做到日耗 $100,000？**
   - **第 1–3 天（测试与过冷启动）**：确保 Pixel+EAPI 双开且 EMQ ≥ 7.5，用 Max Delivery 快速攒够 50 个 `CompletePayment` 跑通模型；
   - **第 4–14 天（控本放量）**：稳定后切 Cost Cap 或 VBO Minimum ROAS，开启“30 天已购排除”与 VSA 动态商品重定向，同时持续上新短视频素材对抗创意疲劳（Creative Fatigue）；
   - **稳定大盘期**：跑通 Lift 增量实验向老板证明真实 ROI，进入季度 MMM 长期预算池。

## 四、回公司全局自查清单（4 问）
1. **整机架构定位**：把公司内部 **创编 → 投放 Serving → 计费 Billing → Signal 接入与后处理 → 归因 Attribution → 报表 Reporting → 算法训练** 7 大团队的接口人与核心协作边界画在一页纸上。
2. **计费 vs 归因隔离**：确认当 Signal 侧发生异常抖动时，是否完全不影响上游曝光扣费（Billing）的强一致准确性？
3. **创意疲劳 vs 信号异常区分**：广告主反馈“跑得挺好的计划突然掉量”时，如何快速区分是投放素材自然疲劳，还是我们 Signal 侧 EMQ/去重/断流导致的掉量？
4. **个人成长纵深规划**：围绕你目前负责的 EM Web / EAPI / 后处理，挑一个最想深入拓展的紧邻方向（上游生态、下游归因，还是算法特征侧），定下未来 1 个季度的跨团队学习目标。
