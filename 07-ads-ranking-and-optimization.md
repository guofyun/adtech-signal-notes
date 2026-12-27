# 模块 7：转化信号如何驱动广告算法与出价优化

> **一句话大白话定位**：如果说归因系统（模块 6）是给广告主看的“考试成绩单”，那么广告排序与出价算法就是替广告主花钱的 **「自动驾驶司机」**——你后处理引擎吐出的每一条转化信号，就是实时喂给这位司机的**路况与奖惩反馈**。信号一断流或一脏，司机瞬间变成“睁眼瞎”，不是把车开进沟里（疯狂烧钱零转化），就是吓得一脚刹车停在原地（彻底拿不到量）！

---

## 一、商业化广告的灵魂公式：为什么 Signal 质量直接决定大盘收入？

在 TikTok、Meta、Google 的现代效果广告体系中，核心竞价机制是 **oCPM（Optimized Cost Per Mille，按转化优化的千次曝光竞价）**。每一次用户刷出视频广告位，后台排序引擎都会给所有候选广告算一个 **eCPM（有效千次曝光价值）**，价高者得：

- **转化数优化（Max Delivery / Cost Cap）**：
  $$\text{eCPM} = \text{Bid}_{\text{CPA}} \times \text{pCTR} \times \text{pCVR} \times 1000$$
- **价值优化（VBO / Minimum ROAS）**：
  $$\text{eCPM} = \frac{\text{pValue} \times \text{pCTR} \times \text{pCVR} \times 1000}{\text{Target ROAS}}$$

> **后端 RD 必须刻进 DNA 的一条因果链**：
> 如果你的 Signal 链路因为去重失效、EMQ 暴跌或 3 小时断流，导致喂给模型的转化样本少了 30% → 模型的 **$\text{pCVR}$ 预估值立刻系统性偏低 30%** → 广告的 **$\text{eCPM}$ 瞬间缩水 30% 竞价输给对手** → 广告拿不到曝光（掉量）→ 转化样本进一步枯竭 → **陷入“越掉量越学不会”的死亡螺旋**，直接拉低平台商业化大盘收入！

---

## 二、四大主流出价策略 & 各自对 Signal 的“脾气”

| 出价策略 | 核心业务目标 | 对 Signal 信号的最强依赖 | 典型翻车场景 |
| :--- | :--- | :--- | :--- |
| **Max Delivery（最大转化）** | 花完每日预算，尽可能多拿转化数 | 转化信号**覆盖率高、延迟低** | 线索广告主优化浅层 `SubmitForm`，算法疯狂抓“最爱乱填假号的路人” |
| **Cost Cap（成本上限 / 目标 CPA）** | 严格控制单次转化成本不超过目标值 | 极度依赖 **pCVR 校准精度** | 信号漏报 25% 导致模型以为 CPA 超标，系统主动刹车彻底停跑！ |
| **VBO · Highest Value（最高价值）** | 在预算内追求总成交金额（GMV）最大化 | 极度依赖**准确 `value` + `currency` + 极值截断** | 15,000 日元错传成 USD 或测试单 `value=999999`，直接击穿 pValue 模型！ |
| **Minimum ROAS（最低 ROAS 出价）** | 死守 ROAS 底线（如 ≥ 2.5） | 对 **金额准确度 + 延迟转化成熟期** 要求最严苛 | 前 3 天高客单订单还没回传（Conversion Delay），运营误以为不达标直接关停 |

---

## 三、冷启动“50 转化法则”与延迟转化（Conversion Delay）陷阱

### 3.1 为什么全行业都在喊“尽快跑满 50 个转化过冷启动（Learning Phase）”？
TikTok（与 Meta）公开文档均明确指出：新创建的广告组（Ad Group）需要尽快在约 7 天内积累约 **50 个目标转化事件**，算法才能收敛出稳定的受众画像与 `pCVR` 预估。
- **如果转化目标太深太稀疏（如 B2B 每月只签 5 单）**：永远过不了冷启动，只能退一步优化中层高质量事件（如 `QualifiedLead`）或依靠更高匹配率的 EAPI 把每一单宝贵样本都接回来！

### 3.2 延迟转化（Conversion Delay）——“假负样本”陷阱！
在在线学习（Online Learning）流水线里，一条曝光/点击事件产生后，算法团队需要给它拼上 Label（转化了=正样本 `1`，没转化=负样本 `0`）：
- **致命矛盾**：周一中午 12 点用户点了广告，算法 1 小时后训练模型时还没收到下单事件，于是先把它标成了 **负样本 `0`**；结果周三晚上用户才真正下单买单！
- **工程解法**：算法侧必须引入 **延迟转化校准（Delayed Feedback Modeling / Importance Weighting）**，且等真正的转化信号到达后再发一条正样本修正（Duplicate Positive）；**而 Signal 侧把 EAPI 回传延迟从“1 小时 Cron 批跑”压缩到“5 秒实时回传”，能直接大幅减轻模型的延迟偏差！**

---

## 四、3 个真实世界里“信号把算法带偏/击穿”的硬核故事
1. **故事 1｜线索广告主的“垃圾表单诅咒”**：算法是极其忠诚的执行者——你让它优化 3 美元的 `SubmitForm`，它真的全网给你找最爱随手填假表单的闲人！直到客户通过 EAPI 回传 CRM 筛过的 `QualifiedLead`，算法才掉头去找高净值真买家。
2. **故事 2｜套利玩家靠动态估算 `value` “驯化” VBO 算法**：Search Arbitrage 团队通过 EAPI 把每一次高价关键词点击的预估分成（如 `$0.05` vs `$0.85`）实时喂给 VBO 模型，几天内算法就自动学会避开低价娱乐人群、精准捕捞高价保险/金融词人群！
3. **故事 3｜Signal 断流 3 小时引发的大盘雪崩**：某次上游网关配置失误导致部分区域转化信号中断 3 小时。算法在线学习误以为“转化率暴跌至 0”，迅速压低全盘 `pCVR` 预估；即使 3 小时后网关修好了，受制于低预估拿不到流量，大盘整整花了十几个小时才爬出死亡螺旋！

---

## 四之二、Review 补充：多任务学习（MTL）、预算平滑（Pacing）与三巨头出价对标
1. **为什么产品老催广告主“别只报 `CompletePayment`，把 `ViewContent / AddToCart / InitiateCheckout` 全漏斗都报齐”？**
   - 秘密在于现代推荐/广告精排模型普遍采用 **多任务学习（Multi-Task Learning, MTL）**：最终下单（`CompletePayment`）样本天然极其稀疏（可能点击 100 次才买 1 次），而浏览、加购、发起结账的样本量是下单的 **10–50 倍**！把全漏斗信号一起喂给神经网络共享底层表征（同时预估 `pATC`、`pIC`、`pCVR`），能让稀疏的最终购买预估学得又快又稳！
2. **为什么突然加 50% 预算或改一次优化事件，跑得好好的计划立刻崩了？（Pacing & Learning Reset）**
   - 投放引擎内部有 **预算平滑控制器（Pacing / PID 算法）**，按当前预估流量匀速花钱；大幅调预算会打乱出价倍率进入更贵的新流量池，改优化目标则会直接重置冷启动（Learning Reset），重新回到 50 转化爬坡期。
3. **三巨头核心智能出价对照**：
   - **TikTok**：oCPM Max Delivery / Cost Cap / VBO (Highest Value & Minimum ROAS) + **Smart+**；
   - **Meta**：Highest Volume / Cost Per Result Goal / Value Optimization (ROAS Goal) + **Advantage+ Shopping**；
   - **Google**：Smart Bidding (**tCPA / tROAS / Maximize Conversion Value** + 独具特色的 **Conversion Value Rules** 按地区/设备动态加权估值) + **Performance Max**。

---

## 五、回公司对照自查清单（6 个算法衔接问题）
1. **算法消费流延迟 SLA**：我们后处理吐给算法在线样本流（Online Learning / Streaming Join）的端到端延迟 SLA 是多少秒？超过多少分钟会触发 P1 告警？
2. **极值金额与脏数据保护**：喂给 VBO（价值优化）模型的 `value` 字段，截断（Winsorization）和异常币种过滤是在我们 Signal 后处理做，还是算法特征工程自己做？
3. **LDU / 隐私样本隔离**：带 `limited_data_use: true` 或 GDPR 拒签的转化，是通过我们物理过滤不发给算法训练流，还是发过去由算法侧按标记剔除？
4. **断流熔断机制**：万一 Signal 上游出现大面积异常断流，算法侧有没有“自动暂停在线模型更新（Freeze Training）”的保护开关？我们如何联动告警？
5. **自定义事件 vs 标准事件的模型差异**：为什么业务上禁止直接用 Custom Event 做 oCPM 优化，而允许用标准事件派生的 Custom Conversion？从模型特征共享角度怎么理解？
6. **高优先级事件保障**：当大促流量过载需要降级保核心时，我们是否有机制优先保障 `CompletePayment` 等核心优化事件的零延迟投递，而对 `PageView` 适当限流或降级？
