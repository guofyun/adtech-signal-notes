# 模块 8：广告报表（Reporting）、受众反哺与商品目录（VSA / Catalog）

> **一句话大白话定位**：除了驱动归因（模块 6）和出价算法（模块 7），你后处理引擎炼出来的转化信号还会 **“一鱼三吃”**——同时撑起老板每天盯的 **Ads Manager 财务成绩单（Reporting）**、精准追单与扩量的 **受众人群池（Custom / Lookalike Audiences）**，以及电商增长王牌 **动态商品广告（TikTok VSA / Meta DPA）**！

---

## 一、第一吃：广告报表（Reporting）与核心商业指标链

广告主每天早上打开 Ads Manager，真正决定“今天加预算还是关计划”的就是这条漏斗财务指标链：
- **流量侧**：$\text{CPM} = \frac{\text{Spend}}{\text{Impressions}} \times 1000$，$\text{CTR} = \frac{\text{Clicks}}{\text{Impressions}}$，$\text{CPC} = \frac{\text{Spend}}{\text{Clicks}}$；
- **信号转化侧（由你直接决定！）**：
  - $\text{CVR} = \frac{\text{Attributed Conversions}}{\text{Clicks}}$
  - $\text{CPA} = \frac{\text{Spend}}{\text{Attributed Conversions}}$
  - $\text{ROAS} = \frac{\text{Attributed Revenue (USD)}}{\text{Spend}}$

> **后端研发必懂的报表工程真相**：为什么昨天看到的报表数字，今天再刷新会变大？
> 因为广告报表通常采用 **实时流（看今日分钟级趋势）+ T+1/回溯离线修正（Retroactive Upsert）**：随着 7 天/28 天归因窗口内延迟转化的陆续到达（特别是点击时间归属口径），系统会不断回刷历史天的转化数与 ROAS！

---

## 二、第二吃：受众反哺（Custom Audiences & Lookalike 相似受众）

高阶广告主绝不只拿转化信号算账，还会把它们直接变成**可复用的高价值人群资产**：
1. **Custom Audiences（自定义受众 / 再营销 Retargeting）**：
   - **精准追单**：圈出“近 7 天触发 `AddToCart` 但**未触发** `CompletePayment`”的弃购高意向人群，推限时折扣视频临门一脚；
   - **已购排除（Exclusion）**：把近 30 天已触发 `CompletePayment` 的老客排除出拉新计划，避免刚买完又推同一广告白烧预算！
2. **Lookalike Audiences（相似受众扩量）**：
   - 把“近 90 天高客单已购买家”作为种子人群（Seed），平台机器学习分析其兴趣与行为画像，在全网捞出数百万相似潜客（TikTok 分 **Narrow / Balanced / Broad** 三档，Meta 分 1%–10%）。
3. **对 Signal 后端的 2 个硬要求**：
   - **受众池覆盖度（Audience Size）直接取决于 EMQ**：匹配率从 40% 提至 85%，同等流量的再营销人群包直接翻倍！
   - **合规铁律（LDU / GDPR 禁令）**：带 `limited_data_use: true` 或欧洲未同意隐私弹窗的转化事件，**严禁写入任何 Custom Audience 或 Lookalike 种子池**！

---

## 三、第三吃：商品目录与动态商品广告（TikTok VSA / Meta DPA / Google PMax）

对于拥有几百上千个 SKU 的电商独立站，不可能给每件衣服单独拍视频配定向。**动态商品广告（TikTok VSA / Smart+ Catalog Ads、Meta DPA / Advantage+ Shopping）** 实现了电商“千人千面”自动追单：
1. 商家通过 Shopify / Feed URL 把全部商品库（`sku_id`、标题、主图、价格、库存）同步进 **Catalog Manager**；
2. 用户在独立站浏览了某件红裙子（`ViewContent` 带 `content_id: "SKU_RED_01"`）并加购未付；
3. 当用户回到 TikTok / Instagram 刷视频时，广告系统通过 `user_id` 查到他最近互动的 `content_id`，**实时 Join 商品库拿出这件红裙子的最新价格与图片**（若已售罄则自动过滤不推！），动态拼装成商品卡片精准推送！

### 三巨头全自动电商广告演进对标

| 维度 | **TikTok（VSA / Smart+ Catalog Ads）** | **Meta（Advantage+ Shopping / DPA）** | **Google（Performance Max / Merchant Center）** |
| :--- | :--- | :--- | :--- |
| **核心形态** | 短视频种草 + 底部商品卡片直达独立站或 TikTok Shop | 高度自动化 ASC 计划 + 强重定向 DPA 商品轮播 | 跨搜索/购物/YouTube/展示全渠道黑盒自动化投放 |
| **Signal 核心依赖** | `ViewContent/AddToCart/CompletePayment` + `contents.content_id`（匹配率 ≥90%） | Pixel + CAPI + 高 EMQ + Catalog `content_ids` | Google Tag + Enhanced Conversions + Merchant Center Item ID |
| **行业共同趋势** | 手动切分细碎人群包正在退场，**「高质量 Signal + 优质创意 + 干净 Catalog」** 成为全自动算法时代的新铁三角！ | 同左 | 同左 |

---

## 三之二、Review 补充：4 个真实踩坑故事 & 受众/报表底层工程架构
- **故事 1｜“实时消耗报表和月底财务账单（Billing）对不上！”**：广告主发现 Ads Manager 实时报表显示花了 `$10,042`，月底正式发票只收了 `$9,980`——因为**扣费账单（Billing）**走强一致财务流水且扣除了反作弊识别出的 **IVT（无效流量）退款**，而转化/投放分析报表走最终一致 OLAP 聚合流！
- **故事 2｜Catalog 价格与独立站落地页不一致触发大规模拒审**：商家做限时 8 折促销改了独立站价格却忘了同步刷新 Catalog Feed，平台爬虫核验发现商品卡标价 `$59`、落地页卖 `$79`，直接触发误导性价格拒审导致 VSA 停跑！
- **故事 3｜冷门高客单小店受众长期 `< 1,000` 无法投放**：出于防止反推个人隐私的要求，平台对 Custom Audience 设有最小生效人数门槛（通常约 1,000 匹配用户）。若小店 EMQ 只有 4 分，实际 2,000 个访客只匹配出 600 人，受众包永远显示“人群过小不可用”！
- **受众与报表后端 2 大硬核工程架构**：
  1. **亿级人群包存储与检索**：采用 **RoaringBitmap / 倒排索引压缩存储**，在广告召回层（<10ms）高速判断当前请求用户是否命中某个 Custom Audience（包含定向或已购排除），并支持流式增量写入与按天（如 7d/30d/180d）自动 TTL 过期淘汰！
  2. **多维 OLAP 报表预聚合（Pre-aggregation）**：面向广告主按 Campaign / Ad Group / Ad / 国家 / 年龄 / 创意多维度下钻查询，通过物化视图预聚合保证秒级响应，同时支持对过去 28 天分区做增量回溯 Upsert。

---

## 四、回公司对照自查清单（6 个下游变现衔接问题）
1. **报表回溯刷数周期**：Ads Manager 报表对历史天数据的回溯刷新（Retroactive Attribution）最长回刷多少天？实时报表与离线核对报表如何切换？
2. **受众流写入机制**：我们后处理吐出的转化事件，是通过独立 MQ Topic 喂给 Custom Audiences 实时更新人群包，还是由受众系统 T+1 扫离线数仓表？
3. **LDU 与受众物理隔离**：带 `limited_data_use: true` 或敏感行业限制（医疗/金融）的事件，在受众写入链路里是在哪一层被硬拦截的？
4. **Catalog 匹配率与 VSA 联动**：当某电商大户 Catalog 匹配率从 95% 突然掉到 30% 时，Events Manager Diagnostics 多久能发出告警？VSA 投放侧会如何降级？
5. **受众最小规模与隐私阈值**：为了防止通过极小受众包反推单个用户隐私，平台对 Custom Audience 的最小生效人数门槛（如 1,000 人）是如何与 Signal 匹配率相互影响的？
6. **Smart+ / 全自动投放对 Signal 的新要求**：随着全自动广告（Smart+ / ASC）全面普及，算法对底层 Signal（如 `value` 完整度、`content_id` 覆盖率、EAPI 渗透率）提出了哪些新的强校验或准入门槛？
