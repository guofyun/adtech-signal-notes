# 模块 13：全球数据隐私合规、PETs 隐私计算与数据洁净室

> **一句话定位**：在海外大厂的 Signal 团队里，**30%–40% 的高优工程 Roadmap 并非来自增长产品，而是来自法务与隐私合规（Privacy & Legal）**。这不是简单的加一个 `if (ldu)`，而是一套贯穿端侧同意协议、跨境物理隔离、TEE 机密计算、差分隐私与 DSAR 删除链路的硬核基础设施。

---

## 一、全球四大监管高压线（Signal 后端必须认识的缩写）

### 1. 欧盟 GDPR + ePrivacy + EU DMA（数字市场法）
- **GDPR & ePrivacy（Cookie Law）**：欧盟 EEA 用户访问网站，在未获得明确 Opt-in 同意前，禁止写入非必要追踪 Cookie（如 `_ttp` / `_fbp`）或把 PII 发往广告平台；网站普遍接入 **CMP（Consent Management Platform，如 OneTrust / Cookiebot）**，生成标准化的 **IAB TCF v2.2 同意字符串** 透传给后端。
- **EU DMA（Digital Markets Act，数字市场法）**：针对超大型“看门人（Gatekeeper）”平台的核心红线——未经用户明确分开授权，**严禁将平台内不同核心业务线的数据（或广告主站外回传数据与站内主 App 画像）私自合并做跨业务定向**！这是大厂在欧洲重做数据隔离与同意链路的核心驱动力。

### 2. 美国多州隐私法规与 IAB GPP（Global Privacy Platform）
- 美国没有单一联邦隐私法，而是 **加州 CCPA / CPRA** 领衔，叠加弗吉尼亚、科罗拉多、得克萨斯、康涅狄格等十余个州各自立法（Opt-out 模式为主）。
- 为避免广告主写十几套判断，IAB 推出统一协议 **GPP（Global Privacy Platform）**，广告平台同时提供 **LDU（Limited Data Use）** / **RDP（Restricted Data Processing）** 开关：命中后限制该事件用于个性化定向与自定义受众构建。

### 3. 医疗健康与敏感行业红线（HIPAA / 华盛顿州 MHMDA / Core Setup）
- 医疗问诊、处方药、心理咨询、金融信贷、成人及未成年人站点是欧美天价罚单重灾区。
- 平台被迫上线自动分类扫描与 **Core Setup / 数据限制**：自动剥离 URL 路径参数（防止把 `?diagnosis=depression` 传进来），禁用中下游细分事件优化，甚至触发全站合规拦截。

### 4. 数据本地化与跨境物理隔离（Data Residency）
- 欧盟、美国及全球其他区域的 Signal 流量必须按法定属地**在入口网关即路由至对应区域机房（Region-isolated Ingestion & Storage）**，严禁把受控区域的原始日志或用户映射表跨区复制进非授权集群！

---

## 二、PETs（隐私增强技术）与数据洁净室（Data Clean Rooms）

当明文 Cookie 消亡、跨境与跨公司交换用户明细被法律彻底封死后，行业如何既保护隐私又能算清“广告到底有没有带来真实增量”？答案是 **PETs（Privacy-Enhancing Technologies）**：

| 核心技术 | 大白话原理 | 在海外广告 Signal 里的真实应用 |
| :--- | :--- | :--- |
| **TEE（可信执行环境 / 机密计算）** | 硬件级加密“黑箱飞地”（如 AWS Nitro Enclaves / Google Confidential Space）：数据在内存中加密运算，连云厂商管理员和平台运维都看不到明文，且带硬件远程证明（Attestation）确认代码未被篡改。 | Meta / Google / TikTok 新一代 Clean Room 与隐私匹配网关：双方把加密数据送进 TEE，里面算完只吐聚合结果。 |
| **PSI（隐私集合求交）** | 密码学协议：广告主和平台各持一份用户集合，在不向对方泄露“未交集名单”的前提下，算出交集大小或加密后的交集特征。 | 受众覆盖度测算、跨平台 Reach & Frequency 去重、不暴露全量 CRM 客户名单的匹配。 |
| **Differential Privacy（差分隐私）** | 在聚合统计结果里注入经过精确数学校准的随机噪声（Laplace / Gaussian Noise），使得攻击者无法反推出“某一个特定个体是否在数据集里”。 | Apple SKAN / Google Privacy Sandbox Attribution Reporting / 洁净室查询结果防反推兜底。 |
| **Data Clean Rooms（数据洁净室）** | 综合 TEE + 最小聚合人数门槛（如每组 ≥ 50/100 人）+ 查询隐私预算（Privacy Budget）的受控分析空间。 | Google **Ads Data Hub (ADH)**、AWS Clean Rooms、Snowflake Clean Rooms、Meta Advanced Analytics：宝洁/耐克等大品牌用来做多渠道增量实验（Lift）与跨媒触达分析。 |

---

## 三、Signal 后端研发必须死守的 4 条合规工程铁律

1. **Consent Bit 全链路透传不丢标（Propagation）**：前端 CMP 解析出的 TCF/GPP 同意位或 EAPI 的 `limited_data_use` 标记，必须在网关打成强类型 Header / Protobuf 必选字段，随 Kafka 透传到后处理、归因、受众、算法训练每一个下游——**任何一个中间微服务如果漏透传了这个字段，就是高危隐私事故（P0 Privacy Incident）！**
2. **零明文 PII 落盘与日志脱敏审计**：严禁在网关 Debug 日志、死信队列（DLQ）、Error Trace 或监控报警里打印未哈希邮箱、手机号、完整 IP 或原始敏感 URL！
3. **DSAR（被遗忘权）删除与 TTL 自动过期**：欧盟/加州用户行使“删除我的个人数据（Data Subject Access Request）”权利时，必须在法定时限（如 30 天）内级联清理身份图谱映射、自定义受众 Bitmap 与离线数仓明细；所有原始日志强制配置短 TTL 自动过期。
4. **最小聚合门槛防个体反推（k-Anonymity）**：不仅是洁净室，连 Events Manager / Ads Manager 面向广告主展示的自定义受众人数（如 `< 1,000` 禁用）与细分报表，都必须严格执行最小人数门槛校验。

---

## 四、回公司对照自查清单（4 问）

1. 查一查你们的 Events API / 后处理 Protobuf 协议：用户的同意状态（TCF/GPP/LDU）是怎么表示的？在透传给下游 5 个消费方时，有没有自动化单测或校验防丢标？
2. 你们的网关报错日志（尤其是 400 Bad Request 排查日志）有没有严格的 PII 自动掩码（Redaction）机制，确保误传明文邮箱的脏请求绝不落盘进 ES / 日志库？
3. 了解下你们服务的机房部署：EU / US / Global 的 Signal 流量在接入层是如何做区域隔离与路由的？跨区调用有没有强制防火墙/合规门禁？
4. 当收到一条用户的 DSAR 删除请求（删除某 `user_id` 或哈希邮箱关联数据）时，你们负责的去重 KV、身份图谱缓存或受众表是通过哪条异步链路完成清理的？
