---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-pleasure-and-leisure-equipment
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 娱乐与休闲器具经营租赁服务

## 1. 范围与适用性

本类别跨品牌及服务者覆盖无操作人员休闲器具经营租赁，包括分类明确列出的骑乘马。UN 全部分层保留，但非等价功能分属独立数据集。参考为维持的合同义务，不声称帆船、自行车、露营及骑乘一小时具有相同效用。教学、带引导操作及场地准入为独立产品。来源仅约束其声明范围；本候选提供采集规则及明确证据缺口，不提供通用数值默认。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-pleasure-and-leisure-equipment |
| classification_refs | CPC3.0:73240 |
| covered_products | 休闲自行车；滑雪板；冰鞋；滑翔机；悬挂滑翔机；水上运动器材；独木舟；帆船；其他游艇；高尔夫、场地及球拍器材；骑乘马；露营器材及跨服务者功能匹配配置 |
| excluded_products | 纯融资租赁；供应商操作的运输设备；教学/引导娱乐及门票；无关家庭用品；无关客户独立活动 |
| representative_product | 一项指定可用休闲器具配置或适配骑乘马的一小时合格租赁义务；不限品牌/型号 |
| production_route | 自有资产或外购兼容转租；交付、可用、归还、维护及不重叠生命周期责任；动物生物照料独立 |
| market_state | 在声明的容量、质量及义务条件下提供无操作人员的可复用休闲物品及活体骑乘马 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为声明休闲功能维持一项指定可用器具配置或一匹适配骑乘马的无操作人员合同可用义务 |
| How much | 一个服务项，包含恰好1 h已履行义务及声明容量；多对象包明确每项独立义务 |
| How well | 实际声明功能、尺寸、容量、状态及适配性；所需可用性排除失败/暂停义务；无通用跨分层等价 |
| How long or cycle | 每项恰好3600经过秒；采集半开[start,end)时间戳、时区及实际日历/闰日，裁剪观测窗口。日/月/年按实际经过秒换算，不能默认365/30。 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一小时合格休闲器具租赁义务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能分层及具体器具或马匹配置; 约定服务义务及实物标识; 容量、骑乘适配性及安全状态; 实际维持可用的区间及观测窗口; 运行、燃料及生物照料责任; 自有或外购转租范围; 期间、已完成或前瞻生命周期基准; 制造、成长及退役负担边界; 维护、运输及处理覆盖范围; 供应商参考单位及不确定性 |

数量支持仅证明计数，不证明本服务身份或时间换算。全部限定信息须在元数据、过程说明、参考备注或产品描述声明。Q 未知阻断归一化；零产出期间保留未归一化账及明确匹配终生归属，不能变为零负担。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| m_duty | 参考产出 | 物品数量 | Item(s) | Q 取不重复兼容维持义务区间；秒/(3600s/h)/(1h/项)，不是员工小时或动物日。同一义务替代并集只计一次。 |
| m_units | 本征投入及供应商参考 | 实际兼容属性 | kg；MJ；Item(s)；t km；车辆 km；人 km | 声明每项原单位、正 R、精确换算及实际尺寸。湿饲料、干物质与内含 N/C 不同；无通用计数到质量/时间等价。无通用资产质量或寿命。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原制造器具/设施及动物出生/成长投入，含既往分配负担凭据及实际保留未来义务 |
| starting_condition_role | 采集及上游接口，非无负担租赁交接 |
| product_classification_scope | CPC3.0:73240 |
| recursive_input_rule | 兼容外购租赁为本征服务 B，带供应商参考 R 及已核阶段范围；在该供应商边界停止递归，不添加其已含自有资产或能源 |
| upstream_dataset_requirement | 功能/配置、地域、时间、技术及原参考匹配的已展开供应商数据；精确未解身份/范围保留缺口 |
| disclosure | 报告全部选定/排除分层、所有权/生物责任、观测/已完成/前瞻期间、来源限制、待处理及未来不确定性 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | 全部租赁分层 | 跨服务者覆盖不带操作人员的经营租赁全部所列分层。明确自行车、滑雪/滑冰、滑翔/悬挂滑翔、水上器材、独木舟/帆船/机动游艇、场地/球拍/高尔夫器材、骑乘马及露营器材。实际其他配置须有具体功能卡及证据，不得假定为零。纯融资租赁、带操作人员运输、教学/门票及无关客户独立活动属于不同产品。 | unsd-cpc3-2025 |
| b_life | 生命周期及责任 | 原制造/动物成长、当前照料及未来维护/退役/处理义务互不重叠。前瞻生命周期结果将每项有证据的分配后本征未来义务 B_o/R_o*V_o 以明确标记情景纳入，缺数量/技术则列缺口。仅当前观测结果披露未覆盖未来范围。运营后续处理归产生工作账及 Q_g；耐用品/动物终生处理及前瞻维护按原始本征义务、原受益者、容量及既往/阶段过账归属，绝不将终期整笔数量除当前 Q。实际结算以版本重述或分配给原受益者的差额替换同范围情景。当前消耗卡及供应商已含阶段不得重复已结算义务。 | ghg-product-2011, lardoux-equine-2026 |
| b_bio | 骑乘马 | 马为有生命的服务提供者，绝非通用制造设备。记录动物标识、出生/成长/入役/离役/退役、全部责任照料者与服务、包含放牧的实际日粮、饮水、垫料、兽医药品/程序、蹄护理、马厩/围场、肠道排放、粪便排泄/储存/放牧去向及动物最终去向。未知前期经历或后续转移保留缺口及负担凭据；出售不自动重置负担或分配给肉。法国案例不能支持省略屠宰、重金属、寿命年、日粮默认值或比赛小时换算。 | lardoux-equine-2026 |
| b_occurrence | 条件运行 | 分别声明电动、人力/风力及实际燃烧配置。机动艇、动力滑翔、发射/牵引及露营燃料须有具体实际燃料与发动机/牵引责任。人力或纯帆配置须有不存在证据；必要发射、充电、救援待命及维修仍保留。声称完整前，实际每种电池化学、制冷剂、尾气物质、泄漏、塑料/复合废物、饲料/药品、土地/水干预及处理残留须具体卡片或未解缺口。处置/排放未知不等于填埋或零。 | unsd-cpc3-2025, ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_service | 租赁义务履行 | required | 全部数据包 | 参考产出及外购转租 | Q 个服务项 |
| p_assets | 器具制造及基础设施 | conditional | 实际自有制造资产 | 分配后的原资产本征量 | 原资产数量 |
| p_ops | 运行、清洁及维护 | required | 实际责任及发生情况 | 外购投入及直接释放 | 可归属本征量 |
| p_equine | 骑乘马生物生命周期及照料 | conditional | 骑乘马租赁 | 生物投入、阶段及直接排放 | 可归属动物阶段数量 |
| p_logistics | 交付、取回及必要参与者出行 | conditional | 实际可归属移动 | 不重复的载货、空驶及客运移动 | t km、车辆 km 或人 km |
| p_waste | 废物保管及实际处理 | conditional | 实际废物及责任 | 交运账及独立处理责任方 | 分别记录交运及已处理 kg |

### 过程：租赁义务履行 (`p_service`)

#### 输入

##### 产品流

###### 一小时合格休闲器具转租义务 (`subrental`)

外购兼容义务；相同义务片段不计自有制造.

- 选定流: 一小时合格休闲器具转租义务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: B 为外购已履行 h/(1 h/项)，不是 Q 也不是资产件数。供应商参考 R 为相同分层及期间的本征服务项；6 h 供应包 R=6 个一小时项，不能取 R=1。以 B/R 展开后仅除一次 Q。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_service`
- 来源: `unsd-cpc3-2025`, `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_subrental)
  - 上限：max(H_subrental)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 subrental
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 一小时合格休闲器具租赁义务 (`reference_service`)

仅选定功能分层.

- 选定流: 一小时合格休闲器具租赁义务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_service`
- 来源: `unsd-cpc3-2025`, `ghg-product-2011`

### 过程：器具制造及基础设施 (`p_assets`)

#### 输入

##### 产品流

###### 休闲自行车 (`asset_bicycle`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 休闲自行车
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 一副滑雪板 (`asset_skis`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 一副滑雪板
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 一双冰鞋 (`asset_skates`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 一双冰鞋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 滑翔机 (`asset_glider`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 滑翔机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 悬挂式滑翔机 (`asset_hangglider`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 悬挂式滑翔机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 冲浪板 (`asset_surfboard`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 冲浪板
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 水橇 (`asset_waterski`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 水橇
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_waterski)
  - 上限：max(H_asset_waterski)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_waterski
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 独木舟 (`asset_canoe`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 独木舟
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 帆船 (`asset_sailboat`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 帆船
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 机动游艇 (`asset_motorboat`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 机动游艇
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 高尔夫球杆 (`asset_golfclub`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 高尔夫球杆
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 网球拍 (`asset_racquet`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 网球拍
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 足球 (`asset_football`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 足球
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 露营帐篷 (`asset_tent`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 露营帐篷
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 睡袋 (`asset_sleepingbag`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 睡袋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_sleepingbag)
  - 上限：max(H_asset_sleepingbag)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_sleepingbag
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 骑乘马鞍 (`asset_saddle`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 骑乘马鞍
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 马厩建筑 (`asset_stable`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 马厩建筑
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 租赁仓库建筑 (`asset_depot`)

仅该具体自有资产实际存在；供应商范围及原始尺寸必须匹配.

- 选定流: 租赁仓库建筑
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: 由 cp_assets 得本征 B=N0*f_phase*d_target/C_phase；N0 为与供应商匹配的原资产数量，绝非环境向量。以 B/R 乘原资产供应商向量，再仅除一次 Q；不重复转租或已包含部件。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`

###### 机织聚酯地面防护布 (`reusable_groundsheet`)

仅实际可复用地布物料批次；未使用须有不存在证据。本卡不是修补片。

- 选定流: 机织聚酯地面防护布
- 流属性/单位: 质量 / kg
- 数量规则: 条件候选：可复用地面防护布，不同于 fabric 卡不可逆消耗的聚酯修补片。cp_assets 记录原批次 N0 kg、原供应商 R kg、实物布片尺寸/材质、原容量及既往过账；将剩余份额 f_phase 与有独立证据的兼容复用剩余容量 C_phase 共同冻结。本征 B=N0*f_phase*d_target/C_phase；不重叠目标/其他/闲置穷尽 C_phase，有限且0<=d<=C。按原制造 B/R*V 展开后仅除一次匹配 Q。记录储存、转移、损伤及退役；重复铺用不是新消耗，相同 kg 绝不在 fabric 再计。无假定复用寿命/容量。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_assets`
- 来源: `ghg-product-2011`


### 过程：运行、清洁及维护 (`p_ops`)

#### 输入

##### 产品流

###### 交流电 (`electricity`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`; 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity)
  - 上限：max(H_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水 (`water`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 自来水
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碳酸钠 (`soda`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 碳酸钠
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_soda)
  - 上限：max(H_soda)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 soda
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 车用汽油 (`gasoline`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 车用汽油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gasoline)
  - 上限：max(H_gasoline)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 gasoline
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油 (`diesel`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 柴油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel)
  - 上限：max(H_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 润滑油 (`oil`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 润滑油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_oil)
  - 上限：max(H_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钢制自行车链条 (`chain`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 钢制自行车链条
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_chain)
  - 上限：max(H_chain)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 chain
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 聚酯帐篷修补布 (`fabric`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅具体修补工作不可逆嵌入的聚酯修补片。重复使用地面防护布专属 reusable_groundsheet/cp_assets，绝不进入本消耗卡。

仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 聚酯帐篷修补布
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fabric)
  - 上限：max(H_fabric)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fabric
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 环氧修补树脂 (`epoxy`)

必须执行的数量推导：将实际原始记录换算至所述本征单位，再直接归属或依据完整非负物理驱动分配一次。新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。此前已过账的消耗/损失物料不产生新制造；区分上游过账与服务归一化：仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。期初/接收/退回/期末/配对转移及每一子批次既往过账状态须对账。未用退回只扣一次，绝不再给供给信用。电力按实际可归属仪表 MJ，不套物料库存算式。兼容新供给 B/R 展开后仅除一次匹配产生/服务期 Q。实际维护若结算 maintenance_chain_obligation，相同范围从本卡排除。

原始采集及归一化条件：每声明的参考流


仅实际兼容投入；发动机燃料须有实际设备、牌号及运行责任；其他燃料/物料须另设具体卡片.

- 选定流: 环氧修补树脂
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_epoxy)
  - 上限：max(H_epoxy)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 epoxy
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钢制自行车链条 (`maintenance_chain_obligation`)

必须执行的数量推导：条件候选：指定自有自行车群体的原始本征未来更换链条义务 O0 kg；须确定实际链条规格、有证据更换计划及兼容供应商 R，而非默认寿命。将剩余 f_m 与独立论证的剩余终生受益者容量 C_m 及既往/当前阶段过账共同冻结；本征 B=O0*f_m*d_target/C_m，原 O0、R、C_m>0，有限且0<=f_m<=1及0<=d_target<=C_m；全部受益者/闲置划分 C_m。B 之和=O0*f_m；f_next=f_m-当前阶段 B 之和/O0，只扣本阶段开启后的过账。履行前以明确前瞻 B/R*V 纳入 c_expand 及原匹配 Q_g；结算后分配后实际量归实际维护义务项，替换其前瞻范围。实际更换子批次按同义务标识/范围，以版本重述或分配差额结算，不能再在 chain 卡计同 kg。已过账实物子批次不造新供给。供应商已含维护排除。计划/质量/参考/容量未知为明确缺口，不虚构零或未来默认。

原始采集及归一化条件：每声明的参考流


条件具体未来链条更换义务；与实际 chain 卡的同一已结算范围互斥。其他未来维护物料须有独立具体行。

- 选定流: 钢制自行车链条
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_maintenance_chain_obligation)
  - 上限：max(H_maintenance_chain_obligation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 maintenance_chain_obligation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


#### 输出

##### 基本流

###### 向空气排放的化石二氧化碳 (`combustion_co2`)

仅有唯一动物/发动机、事件、介质及阶段责任方的直接释放；肠道与粪便事件不重叠.

- 选定流: 向空气排放的化石二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: B 为独立计量或明确验证适用模型所得的 kg 物质释放量，归属一次；直接 B/Q，不作供应商展开。仅以实际氧化成 CO2 的碳乘44/12，先独立对账 CH4/CO/其他碳、残留及捕集；实测净尾气不再扣捕集。马匹数值模型/因子须另核原文；本规则未采用 IPCC/Vermorel 因子。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_ops`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_combustion_co2)
  - 上限：max(H_combustion_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 combustion_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：骑乘马生物生命周期及照料 (`p_equine`)

#### 输入

##### 产品流

###### 草甸干草 (`hay`)

必须执行的数量推导：对储存饲料、垫料及新马蹄铁物料，新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。在 cp_equine 对账实际干湿换算、期初/接收/退回/期末/配对转移、每一子批次既往过账及原归属凭据；未用退回只扣一次，不再给信用。已过账期初库存当前消耗不产生新供给，区分上游过账与服务归一化。仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。复用马蹄铁不能计为新钢料；实际多次使用马蹄铁分配须另有具体本征阶段行/协议或明确缺口。新供给 B/R 展开后仅除一次匹配服务/产生期 Q。

原始采集及归一化条件：每声明的参考流


实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 草甸干草
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 燕麦籽粒饲料 (`oats`)

必须执行的数量推导：对储存饲料、垫料及新马蹄铁物料，新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。在 cp_equine 对账实际干湿换算、期初/接收/退回/期末/配对转移、每一子批次既往过账及原归属凭据；未用退回只扣一次，不再给信用。已过账期初库存当前消耗不产生新供给，区分上游过账与服务归一化。仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。复用马蹄铁不能计为新钢料；实际多次使用马蹄铁分配须另有具体本征阶段行/协议或明确缺口。新供给 B/R 展开后仅除一次匹配服务/产生期 Q。

原始采集及归一化条件：每声明的参考流


实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 燕麦籽粒饲料
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 放牧鲜牧草 (`grazing`)

实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 放牧鲜牧草
- 流属性/单位: 质量 / kg
- 数量规则: B 为披露牧草切点处实际摄入且此前未过账的鲜草，依据该动物阶段实测/验证采食及含水取得；明确湿 kg、DM kg 及上游牧草生产范围。当前放牧不虚构仓库期初/退回平衡；收获保藏或储存粗饲料用独立批次卡。牧草生产负担若已过账或包含在成长/照料供应商向量中，不再计新供给；兼容原负担只保留一次。归属一次，兼容 B/R 展开后除匹配 Q；独立责任牧场粪便/土壤释放不并入草质量。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 供骑乘马饮用的水 (`drinking`)

实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 供骑乘马饮用的水
- 流属性/单位: 质量 / kg
- 数量规则: B 为实际计量或独立验证的供给动物饮用水取用量，在同一供给切点扣单独计量的未用退回，并分别对账泄漏/洒失。记录动物/照料者、仪表期间、水源及供应范围；体积换质量仅用有证据水密度。直接新鲜供水不套饲料批次库存平衡；实际储水罐须有期初/接收/期末/转移及子批次既往过账记录。此前已过账或供应商已含用水不计新供给。归属一次，兼容新供给 B/R 展开后除匹配 Q；排水及排放有独立责任方。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_drinking)
  - 上限：max(H_drinking)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 drinking
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 小麦秸秆垫料 (`straw`)

必须执行的数量推导：对储存饲料、垫料及新马蹄铁物料，新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。在 cp_equine 对账实际干湿换算、期初/接收/退回/期末/配对转移、每一子批次既往过账及原归属凭据；未用退回只扣一次，不再给信用。已过账期初库存当前消耗不产生新供给，区分上游过账与服务归一化。仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。复用马蹄铁不能计为新钢料；实际多次使用马蹄铁分配须另有具体本征阶段行/协议或明确缺口。新供给 B/R 展开后仅除一次匹配服务/产生期 Q。

原始采集及归一化条件：每声明的参考流


实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 小麦秸秆垫料
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 钢制马蹄铁 (`horseshoe`)

必须执行的数量推导：对储存饲料、垫料及新马蹄铁物料，新上游 B 仅包括此前未过账的消耗子批次质量与此前未过账的不可逆损失/弃置子批次质量。在 cp_equine 对账实际干湿换算、期初/接收/退回/期末/配对转移、每一子批次既往过账及原归属凭据；未用退回只扣一次，不再给信用。已过账期初库存当前消耗不产生新供给，区分上游过账与服务归一化。仍附库存且未归一化的既有向量，随子批次一次结转至匹配 J_inherited_total，再按 c_expand 首次除匹配 Q。已归一化的 J_inherited_per_item 仅在功能/单位/参考匹配时不再除 Q。已计入最终受益者的凭据不重复计，须保留或一致重述。结转向量不产生新制造。复用马蹄铁不能计为新钢料；实际多次使用马蹄铁分配须另有具体本征阶段行/协议或明确缺口。新供给 B/R 展开后仅除一次匹配服务/产生期 Q。

原始采集及归一化条件：每声明的参考流


实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 钢制马蹄铁
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 一匹骑乘马的兽医检查 (`vet`)

实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 一匹骑乘马的兽医检查
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: B 为实际已完成的一匹动物检查事件数。记录具体程序及供应商范围，不作事件到小时等价。供应商已含药品、马蹄铁及出行不另加。若共享则按实际受益者归属一次；兼容 B/R 展开后仅除一次 Q。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 一匹骑乘马的修蹄 (`farrier`)

实际动物、日粮、阶段及责任；其他饲料、药品及程序须另设具体卡片并计量.

- 选定流: 一匹骑乘马的修蹄
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: B 为实际已完成的一匹动物修蹄事件数。记录具体程序及供应商范围，不作事件到小时等价。供应商已含药品、马蹄铁及出行不另加。若共享则按实际受益者归属一次；兼容 B/R 展开后仅除一次 Q。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 进入活跃租赁阶段的骑乘马 (`growth`)

仅有证据归属租赁的成长义务或退役照料义务；与供应商已含或直接采集的同一阶段互斥.

- 选定流: 进入活跃租赁阶段的骑乘马
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: B=N0*f_bio*d_target/C_bio，单位为动物阶段项；f_bio 为原始生物义务守恒剩余份额，不是设备寿命。C_bio 为独立证据支持的剩余责任容量，涵盖所有服务及闲置责任。成长供应商覆盖出生/可归属母体负担至入役；退役供应商覆盖实际/前瞻退役照料至生命终结。B/R 展开一次后仅除一次 Q。历史或未来照料未知须明确缺口/情景，不得为零。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

###### 一匹骑乘马退役后终生照料 (`retirement`)

仅有证据归属租赁的成长义务或退役照料义务；与供应商已含或直接采集的同一阶段互斥.

- 选定流: 一匹骑乘马退役后终生照料
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`; 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则: B=N0*f_bio*d_target/C_bio，单位为动物阶段项；f_bio 为原始生物义务守恒剩余份额，不是设备寿命。C_bio 为独立证据支持的剩余责任容量，涵盖所有服务及闲置责任。成长供应商覆盖出生/可归属母体负担至入役；退役供应商覆盖实际/前瞻退役照料至生命终结。B/R 展开一次后仅除一次 Q。历史或未来照料未知须明确缺口/情景，不得为零。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`

#### 输出

##### 基本流

###### 向空气排放的生物源甲烷 (`enteric_ch4`)

仅有唯一动物/发动机、事件、介质及阶段责任方的直接释放；肠道与粪便事件不重叠.

- 选定流: 向空气排放的生物源甲烷
- 流属性/单位: 质量 / kg
- 数量规则: B 为指定动物及生物阶段肠道发酵排放的 kg CH4 化合物。采用独立实测肠道释放，或已独立核原文且具适用生理、实际采食及日粮数据的模型；肠道事件不含粪便事件。若结果为 kg CH4-C，须有记录的分子换算至 kg CH4，不能作 CO2 换算。排除同一成长/照料供应阶段已含肠道释放。归属一次，以匹配阶段/服务 Q 直接 B/Q；本基本流不作供应商展开。此处未核底层马匹数值模型/因子，缺数量为明确缺口，不能为零。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_enteric_ch4)
  - 上限：max(H_enteric_ch4)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 enteric_ch4
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的生物源甲烷 (`manure_ch4`)

仅有唯一动物/发动机、事件、介质及阶段责任方的直接释放；肠道与粪便事件不重叠.

- 选定流: 向空气排放的生物源甲烷
- 流属性/单位: 质量 / kg
- 数量规则: B 为记录的保管/处理切点前，圈舍、储存或牧场具体粪便事件的 kg CH4 化合物，每一阶段/事件只归属一次。采用独立实测，或已独立核原文且匹配动物排泄、挥发性固体基准、含水、储存技术及期间的模型。明确 kg CH4-C 结果须以有记录的分子换算得 kg CH4，绝不使用碳到 CO2 换算。排除肠道事件、供应商已含生物阶段及后续处理责任释放。归属一次，匹配产生期/生命周期参考下直接 B/Q，不作供应商展开。未核模型/因子范围保留缺口。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_manure_ch4)
  - 上限：max(H_manure_ch4)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 manure_ch4
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的一氧化二氮 (`manure_n2o`)

仅有唯一动物/发动机、事件、介质及阶段责任方的直接释放；肠道与粪便事件不重叠.

- 选定流: 向空气排放的一氧化二氮
- 流属性/单位: 质量 / kg
- 数量规则: B 为记录的后续切点前，具体粪便/土壤阶段排放的 kg N2O 化合物。须独立实测，或已独立核原文且具适用动物氮排泄、粪便管理、牧场沉积及直接/间接路径边界的模型。区分 kg N2O-N 与 kg N2O，仅以有记录的氮到化合物分子换算转换；不能相加两种基准或用碳到 CO2 换算。追踪前体转移及间接释放责任，避免重复沉积/淋失或供应商已含排放。归属一次，匹配产生期/生命周期参考下直接 B/Q，不作供应商展开。缺原模型/因子保留缺口。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_manure_n2o)
  - 上限：max(H_manure_n2o)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 manure_n2o
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的氨 (`manure_nh3`)

仅有唯一动物/发动机、事件、介质及阶段责任方的直接释放；肠道与粪便事件不重叠.

- 选定流: 向空气排放的氨
- 流属性/单位: 质量 / kg
- 数量规则: B 为记录的保管/处理切点前，具体粪便阶段向空气挥发的 kg NH3 化合物。采用独立实测，或已独立核原文且具氮/铵态氮基准、动物排泄、圈舍/储存/牧场条件及期间的适用模型。明确 kg NH3-N 结果须有记录的氮到 NH3 分子换算；kg N 不等于 kg NH3，不适用碳到 CO2 换算。对账粪便剩余氮及前体转移，不重复计同一氮释放；排除供应商已含阶段及处理责任释放。归属一次，匹配产生期/生命周期参考下直接 B/Q，不作供应商展开。未核数值方法/因子保留缺口。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_manure_nh3)
  - 上限：max(H_manure_nh3)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 manure_nh3
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 向空气排放的一氧化氮 (`manure_no`)

仅有唯一动物/发动机、事件、介质及阶段责任方的直接释放；肠道与粪便事件不重叠.

- 选定流: 向空气排放的一氧化氮
- 流属性/单位: 质量 / kg
- 数量规则: B 为记录的后续切点前，具体粪便阶段向空气排放的 kg NO 化合物。采用独立实测，或已独立核原文且明确氮基准、动物排泄、储存/牧场条件及期间的适用模型。明确 kg NO-N 以有记录的分子换算为 kg NO；仅未指定 NOx 或 kg N 的结果不能建立本 NO 行。不适用 CO2 碳换算。对账氮/物质及间接路径责任，排除供应商已含阶段或处理责任释放。归属一次，匹配产生期/生命周期参考下直接 B/Q，不作供应商展开。未核原数值方法/因子保留缺口。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_equine`
- 来源: `lardoux-equine-2026`, `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_manure_no)
  - 上限：max(H_manure_no)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 manure_no
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：交付、取回及必要参与者出行 (`p_logistics`)

#### 输入

##### 产品流

###### 租赁器具道路货运 (`freight`)

实际交付/取回、动物运输或必要增量参与者出行；一般独立休闲出行另行披露.

- 选定流: 租赁器具道路货运
- 流属性/单位: 货运（质量*距离） / t km
- 数量规则: B 分别为载货净吨乘载货 km、单独有证据且供应商未含的空驶车辆 km，或可归属人 km；不同单位绝不相加。声明供应商空返及燃料覆盖，已含行驶/燃料不重复。兼容 B/R 展开后仅除一次 Q。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_logistics`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_freight)
  - 上限：max(H_freight)
  - 单位：t km
  - 基准：每参考流，按 qa_matched_records 独立核对 freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 道路车辆空驶 (`empty`)

实际交付/取回、动物运输或必要增量参与者出行；一般独立休闲出行另行披露.

- 选定流: 道路车辆空驶
- 流属性/单位: 车辆距离 / vehicle km
- 数量规则: B 分别为载货净吨乘载货 km、单独有证据且供应商未含的空驶车辆 km，或可归属人 km；不同单位绝不相加。声明供应商空返及燃料覆盖，已含行驶/燃料不重复。兼容 B/R 展开后仅除一次 Q。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_logistics`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_empty)
  - 上限：max(H_empty)
  - 单位：vehicle km
  - 基准：每参考流，按 qa_matched_records 独立核对 empty
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 乘用车出行 (`passenger`)

实际交付/取回、动物运输或必要增量参与者出行；一般独立休闲出行另行披露.

- 选定流: 乘用车出行
- 流属性/单位: 旅客运输 / passenger km
- 数量规则: B 分别为载货净吨乘载货 km、单独有证据且供应商未含的空驶车辆 km，或可归属人 km；不同单位绝不相加。声明供应商空返及燃料覆盖，已含行驶/燃料不重复。兼容 B/R 展开后仅除一次 Q。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_logistics`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_passenger)
  - 上限：max(H_passenger)
  - 单位：passenger km
  - 基准：每参考流，按 qa_matched_records 独立核对 passenger
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：废物保管及实际处理 (`p_waste`)

#### 输入

##### 产品流

###### 废钢重熔处理服务 (`treatment_steel`)

作者提出的条件路线候选，并非已核实场址实践。实际处理须由设施具体证据确认本卡命名技术、精确废物化学/含水及进料切点。前瞻范围须有独立证据支持的匹配数量/技术/参考情景，并明确标记前瞻，绝不声称已完成处理；未核路线保持缺口。其他实际路线须独立具体卡片。

- 选定流: 废钢重熔处理服务
- 流属性/单位: 质量 / kg
- 数量规则: 每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_steel)
  - 上限：max(H_treatment_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚酯织物焚烧处理服务 (`treatment_fabric`)

作者提出的条件路线候选，并非已核实场址实践。实际处理须由设施具体证据确认本卡命名技术、精确废物化学/含水及进料切点。前瞻范围须有独立证据支持的匹配数量/技术/参考情景，并明确标记前瞻，绝不声称已完成处理；未核路线保持缺口。其他实际路线须独立具体卡片。

- 选定流: 废聚酯织物焚烧处理服务
- 流属性/单位: 质量 / kg
- 数量规则: 每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_fabric)
  - 上限：max(H_treatment_fabric)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_fabric
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油再生处理服务 (`treatment_oil`)

作者提出的条件路线候选，并非已核实场址实践。实际处理须由设施具体证据确认本卡命名技术、精确废物化学/含水及进料切点。前瞻范围须有独立证据支持的匹配数量/技术/参考情景，并明确标记前瞻，绝不声称已完成处理；未核路线保持缺口。其他实际路线须独立具体卡片。

- 选定流: 废润滑油再生处理服务
- 流属性/单位: 质量 / kg
- 数量规则: 每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_oil)
  - 上限：max(H_treatment_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洗废水好氧处理服务 (`treatment_wash`)

作者提出的条件路线候选，并非已核实场址实践。实际处理须由设施具体证据确认本卡命名技术、精确废物化学/含水及进料切点。前瞻范围须有独立证据支持的匹配数量/技术/参考情景，并明确标记前瞻，绝不声称已完成处理；未核路线保持缺口。其他实际路线须独立具体卡片。

- 选定流: 清洗废水好氧处理服务
- 流属性/单位: 质量 / kg
- 数量规则: 每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_wash)
  - 上限：max(H_treatment_wash)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_wash
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 混有小麦秸秆垫料马粪的好氧堆肥服务 (`treatment_manure`)

作者提出的条件路线候选，并非已核实场址实践。实际处理须由设施具体证据确认本卡命名技术、精确废物化学/含水及进料切点。前瞻范围须有独立证据支持的匹配数量/技术/参考情景，并明确标记前瞻，绝不声称已完成处理；未核路线保持缺口。其他实际路线须独立具体卡片。

- 选定流: 混有小麦秸秆垫料马粪的好氧堆肥服务
- 流属性/单位: 质量 / kg
- 数量规则: 每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_manure)
  - 上限：max(H_treatment_manure)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_manure
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 骑乘马尸体焚烧服务 (`treatment_carcass`)

作者提出的条件路线候选，并非已核实场址实践。实际处理须由设施具体证据确认本卡命名技术、精确废物化学/含水及进料切点。前瞻范围须有独立证据支持的匹配数量/技术/参考情景，并明确标记前瞻，绝不声称已完成处理；未核路线保持缺口。其他实际路线须独立具体卡片。

- 选定流: 骑乘马尸体焚烧服务
- 流属性/单位: 质量 / kg
- 数量规则: 每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_carcass)
  - 上限：max(H_treatment_carcass)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_carcass
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固化环氧树脂废物焚烧服务 (`treatment_resin`)

作者提出的条件路线候选，并非已核实场址实践。实际处理须由设施具体证据确认本卡命名技术、精确废物化学/含水及进料切点。前瞻范围须有独立证据支持的匹配数量/技术/参考情景，并明确标记前瞻，绝不声称已完成处理；未核路线保持缺口。其他实际路线须独立具体卡片。

- 选定流: 固化环氧树脂废物焚烧服务
- 流属性/单位: 质量 / kg
- 数量规则: 每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_resin)
  - 上限：max(H_treatment_resin)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_resin
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废钢 (`waste_steel`)

仅实际独立称重的保管交运；粪便排泄、储存、放牧沉积及交运不同.

- 选定流: 废钢
- 流属性/单位: 质量 / kg
- 数量规则: B 为保管票据中的实际交运质量；仅以 B/Q 列废物账。期初+产生+接收=期末+交运+独立有证据的释放/内部转移，转移标识匹配。对账不再调整实测交运，交运绝不证明已处理。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_steel)
  - 上限：max(H_waste_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废聚酯织物 (`waste_fabric`)

仅实际独立称重的保管交运；粪便排泄、储存、放牧沉积及交运不同.

- 选定流: 废聚酯织物
- 流属性/单位: 质量 / kg
- 数量规则: B 为保管票据中的实际交运质量；仅以 B/Q 列废物账。期初+产生+接收=期末+交运+独立有证据的释放/内部转移，转移标识匹配。对账不再调整实测交运，交运绝不证明已处理。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fabric)
  - 上限：max(H_waste_fabric)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fabric
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油 (`waste_oil`)

仅实际独立称重的保管交运；粪便排泄、储存、放牧沉积及交运不同.

- 选定流: 废润滑油
- 流属性/单位: 质量 / kg
- 数量规则: B 为保管票据中的实际交运质量；仅以 B/Q 列废物账。期初+产生+接收=期末+交运+独立有证据的释放/内部转移，转移标识匹配。对账不再调整实测交运，交运绝不证明已处理。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_oil)
  - 上限：max(H_waste_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洗废水 (`waste_wash`)

仅实际独立称重的保管交运；粪便排泄、储存、放牧沉积及交运不同.

- 选定流: 清洗废水
- 流属性/单位: 质量 / kg
- 数量规则: B 为保管票据中的实际交运质量；仅以 B/Q 列废物账。期初+产生+接收=期末+交运+独立有证据的释放/内部转移，转移标识匹配。对账不再调整实测交运，交运绝不证明已处理。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wash)
  - 上限：max(H_waste_wash)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wash
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 混有小麦秸秆垫料的马粪 (`waste_manure`)

仅实际独立称重的保管交运；粪便排泄、储存、放牧沉积及交运不同.

- 选定流: 混有小麦秸秆垫料的马粪
- 流属性/单位: 质量 / kg
- 数量规则: B 为保管票据中的实际交运质量；仅以 B/Q 列废物账。期初+产生+接收=期末+交运+独立有证据的释放/内部转移，转移标识匹配。对账不再调整实测交运，交运绝不证明已处理。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_manure)
  - 上限：max(H_waste_manure)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_manure
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 骑乘马尸体 (`waste_carcass`)

仅实际独立称重的保管交运；粪便排泄、储存、放牧沉积及交运不同.

- 选定流: 骑乘马尸体
- 流属性/单位: 质量 / kg
- 数量规则: B 为保管票据中的实际交运质量；仅以 B/Q 列废物账。期初+产生+接收=期末+交运+独立有证据的释放/内部转移，转移标识匹配。对账不再调整实测交运，交运绝不证明已处理。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_carcass)
  - 上限：max(H_waste_carcass)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_carcass
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固化环氧树脂废物 (`waste_resin`)

仅实际独立称重的保管交运；粪便排泄、储存、放牧沉积及交运不同.

- 选定流: 固化环氧树脂废物
- 流属性/单位: 质量 / kg
- 数量规则: B 为保管票据中的实际交运质量；仅以 B/Q 列废物账。期初+产生+接收=期末+交运+独立有证据的释放/内部转移，转移标识匹配。对账不再调整实测交运，交运绝不证明已处理。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每声明的参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_waste`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_resin)
  - 上限：max(H_waste_resin)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_resin
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 共享池 | 先拆分直接义务、资产、动物、阶段及仪表记录。已归属 B 跳过再次分配；否则 B=已换算池*d_target/sum(d_all)，纳入全部受益者、失败工作及闲置责任。正池要求完整有限非负驱动、正分母及目标上限；零池不除，未知正池保持未解。租金、售价或动物价值不能自动作物理分配因子。 | ghg-product-2011 |
| a_capital | 制造资产及可复用物料 | 每项原资产 N0 及原供应商向量/参考 R>0，须将阶段剩余份额 f（0至1）与有独立证据的剩余容量 C>0 一起冻结。B=N0*f*d/C，有限且0<=d<=C；受益者及闲置容量划分 C。原始与剩余容量/义务及既往过账须区分。阶段过账后 f_next=f-sum(B_phase)/N0，只扣阶段开启后的过账。容量修订须版本重述或开启共同冻结剩余量/容量的新阶段。退役时对账原 N0、所有既往/当前过账及剩余义务；不能将剩余负担重置至零产出退役期间。可复用 kg 布料/钢料按独立物料批次相同分配，不再按使用消耗重复入账。无默认质量或寿命。 | ghg-product-2011 |
| a_biological | 动物成长、照料及未来义务 | 当前直接采集动物照料与原始成长及退役后终生义务分账。每一生物义务采用 N0 动物阶段项、守恒剩余份额 f_bio、有独立依据的责任容量 C_bio 及不重叠 d；B=N0*f_bio*d/C_bio。容量依据全部责任服务/照料者及闲置照料间的真实分配关系和生理/活动约束，不能虚构动物日历可用容量。期间、终生及前瞻账必须匹配。前期凭据、当前阶段过账及未来未过账责任对账；无当前租赁产出的退役照料归有证据的终生责任受益者，或保留明确未解义务。无证据不得引入肉分配或比赛小时等价。 | lardoux-equine-2026, ghg-product-2011 |
| a_recycling | 共产品及回收物料 | 退回、修复、出售、粪肥施用或废物回收本身不产生避免生产信用。先拆分并记录物理关系；不可避免分配须论证并给出敏感性。明确保留回收及生物碳约定。供应商已展开或继承向量不是本征 B，不能再次进入资产分配。 | ghg-product-2011 |
| a_obligations | 延后运营及生命周期义务 | 原制造/动物成长、当前照料及未来维护/退役/处理义务互不重叠。前瞻生命周期结果将每项有证据的分配后本征未来义务 B_o/R_o*V_o 以明确标记情景纳入，缺数量/技术则列缺口。仅当前观测结果披露未覆盖未来范围。运营后续处理归产生工作账及 Q_g；耐用品/动物终生处理及前瞻维护按原始本征义务、原受益者、容量及既往/阶段过账归属，绝不将终期整笔数量除当前 Q。实际结算以版本重述或分配给原受益者的差额替换同范围情景。当前消耗卡及供应商已含阶段不得重复已结算义务。 | ghg-product-2011, lardoux-equine-2026 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | p_service | 产出及外购服务 | 义务履行、替代及供应服务记录 | 合同/义务/分层/资产/动物标识；约定容量及质量；起止时间戳；停机/取消/冲回；替代；供应商已履行 h、R 及覆盖阶段 | 以交接、维护、适配及归还记录核对合同；按窗口裁剪并合并同一义务区间。每一不兼容义务片段只关联一个实物；核验替代及供应商范围。 交付前必须执行的推导及核对：H=已履行兼容义务秒数并集之和/(3600 s/h)；Q=H/(1 h/项)>0。失败、取消或暂停义务不产生出量。维持的合同可用义务无实际使用仍计；无合同闲置不造产出。独立多资产义务分别计；替代不重复计。外购 B=供应商履行小时/(1 h/项)，独立于总 Q。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | s; h; Item(s) | 每段义务区间 | 实际时间戳窗口、时区及端点；无假定年长 | 披露范围内全部提供者、资产及受益者 | 每参考流 | 带时间交接/归还、质量与容量证据、实物冲突审计、供应商范围/参考 |
| cp_assets | p_assets | 原制造资产 | 资产及可复用物料寿命阶段账 | 资产/批次及原始尺寸；N0 和 R 单位；制造商范围；原始及剩余容量；f_phase；阶段开启；原始时间/循环驱动；全部受益者/闲置；既往及当前阶段过账；退役义务；reusable_groundsheet 原 kg 批次/R kg、原始及剩余复用容量、不重叠铺用/闲置驱动、储存/转移/损伤及物料既往/当前阶段过账 | 读取供应商原资产参考及实物凭据；计量与磨损/功能匹配的原始使用或维持义务。独立论证寿命及容量；共同冻结剩余量与剩余分母，保存每一阶段版本。对 reusable_groundsheet 称量原复用物料，识别重复铺用并核实兼容复用容量；绝不作为消耗修补布。 交付前必须执行的推导及核对：B=N0*f_phase*d_target/C_phase；直接资产仍按有证据的责任寿命分配，而非购置日产出。每项兼容本征 B 先按原供应商 R 展开，再除 Q。可复用 kg 批次守恒原制造量，独立于使用次数。reusable_groundsheet 的 B 用原本征 kg 及物料特定剩余容量，独立于制造资产件数；消耗修补布片排除于本阶段账。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kg; h; cycles | 每次购置、分配阶段、修复及退役 | 原始全寿命及每一分配阶段 | 全部资产用户、提供者及闲置责任 | 每参考流 | 原始凭据/物料尺寸、供应阶段覆盖、有限容量证据、受益者及阶段对账 |
| cp_ops | p_ops | 运行投入及释放 | 仪表、燃料/物料库存及直接释放事件账 | 资产/发动机/事件/批次标识；产品化学组成/牌号；原始仪表及单位；kWh；燃料期初/接收/退回/期末/转移/燃烧/损失 kg；已/未过账子批次；全部/目标驱动；尾气/捕集及碳介质；每一实际物料子批次期初/接收/未用退回/期末/转移/消耗/不可逆损失及已过账状态、原负担/受益者/Q 凭据；已结算维护义务标识 | 读取校准仪表并称量子批次；识别库存转移及既往过账；分别计量燃烧燃料、直接尾气及未排放损失。使用实际化学组成及发动机责任。 交付前必须执行的推导及核对：电力 MJ=3.6*kWh。燃料期初+接收=期末+退回+配对转移+燃烧+独立损失。新上游供给依未过账消耗/损失子批次质量；已过账期初后续消耗不再制造。空气、非空气损失及废物交运各有唯一事件责任方。CO2 仅用氧化为 CO2 的碳，不能默认全部燃料碳。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; kWh; MJ; h | 每段计量、库存移动及释放 | 有期初/期末库存的实际裁剪窗口 | 自有运行及披露的客户责任使用 | 每参考流 | 仪表校准、燃料分析、批次凭据、过账、实测释放/捕集及不存在证据 |
| cp_equine | p_equine | 生物阶段、照料及排放 | 动物经历、日粮、照料及粪便事件记录 | 动物/照料者/阶段标识；出生/入役/离役/退役；当前/终生/前瞻标记；动物日及服务/活动/休息；全部受益者；日粮成分湿重/干物质/含水率、投喂/拒食/采食；水/垫料；兽医/蹄护理具体程序/物料；粪便 C/N/含水及储存/放牧/交运；实测/模型物质；原模型/版本/数据；N0/f_bio/C_bio/既往/当前过账；储存物料批次/子批次标识及期初/接收/未用退回/期末/配对转移/消耗/不可逆损失湿重及 DM kg；每一子批次已过账标记、原负担及受益者/Q 凭据；鲜草/供水仪表/采食切点；原始及剩余生物义务容量 | 关联个体经历与实际照料者责任。称量投喂/拒食及垫料，计量用水，论证放牧采食及干湿换算。读取照料凭据及实际动物阶段供应范围。每项排放计算前独立核实模型原文及适用生理/日粮/储存数据，否则保留数量缺口，不借用未核因子。分别称量储存批次子批次移动，读取不可改写既往过账/归属凭据，并在实际切点计量/验证鲜草采食及供水；新鲜摄入不虚构仓库库存。 交付前必须执行的推导及核对：摄入干物质=摄入湿质量*(1-含水份额)；每种饲料及放牧分别记。当前照料本征 B 直接归属/分配一次。成长/退役后原义务独立账用 B=N0*f_bio*d/C_bio；原义务及剩余容量与既往/当前阶段对账。粪便产生、沉积、储存释放、交运及后续处理为独立事件阶段，不重复 CH4/N2O/NH3/NO。物质用 kg 物质；N2O-N 换算须明确分子因子，不能与 N2O 相加。储存期初+接收=期末+未用退回+配对转移+消耗+独立有证据不可逆损失。新供给 B=仅此前未过账消耗 kg+此前未过账不可逆损失 kg；已过账物料匹配原负担仅保留一次。放牧鲜草及新鲜供水用实测采食/仪表分支；实际储水罐用批次记录。未用退回无二次信用，复用蹄铁不再制造。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 动物阶段 Item(s); 动物 d; kg 湿重; kg DM; kg 物质; h | 每一动物日、阶段转移、日粮变更、程序及粪便事件 | 出生至最终去向责任及裁剪的当前照料；未来明确标记 | 全部责任照料者/场址，含异地成长及退役 | 每参考流 | 动物经历与转移凭据、日粮/含水检验、生物责任分配、兽医/蹄护理发票、粪便保管、原模型核验及不确定性；库存/子批次过账及原归属凭据、湿重/DM 对账、新鲜摄入/仪表证据 |
| cp_logistics | p_logistics | 运输 | 载货、空驶及客运行程记录 | 行程/路段/资产/动物/乘员标识；载货净 kg、实际载货 km、空驶车辆 km；乘员数及 km；目的份额；供应商 R/参考单位、空驶/燃料范围 | 读取路线及载荷/乘员记录；划分路段及供应商边界；独立识别必要增量出行及共享目的。 交付前必须执行的推导及核对：载货 B=(kg/1000)*km*归属；未含实际空驶 B=车辆 km*归属；客运 B=人数*km*目的份额。已归属人 km 不再除载客率。展开单位兼容供应商 B/R 后再除 Q。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | t km; vehicle km; passenger km | 每一路段 | 实际供给/归还窗口 | 全部行程受益者 | 每参考流 | 载荷票据、路线/乘员记录、目的及供应范围 |
| cp_waste | p_waste | 交运及处理 | 废物产生/储存/保管及处理接收记录 | 废物/事件/批次/保管标识；化学组成/含水；期初/产生/接收/期末/释放/转移/交运 kg；独立已处理 kg/时间/技术；供应商 R、进料切点、残留；情景/版本/替换标识；运营产生工作或耐用品/动物终生分支；产生事件/窗口/受益者标识及保留 Q_g/基准；原始本征 O0 kg 进料和 R kg、原始/剩余义务及容量、f_o/C_o/d_target/全部/闲置、既往/当前阶段过账；供应已含阶段排除；义务标识、前瞻/实际状态、结算/重述/差额及原分配凭据 | 独立称量交运，不以处理完成为前提；对账保管及内部转移。取得设施具体进料/技术/处理证据、残留覆盖及后续责任方。待定去向为明确缺口或标记情景。将储存运营废物追溯至产生工作/Q_g 账；适用终生义务时独立确定原进料及受益者容量。实际处理结算前核验原情景过账；排除供应商已含尸体/生命终结范围。前瞻范围保留有独立证据的数量/技术/参考及情景来源，不伪造实际完成凭据；仅实际分支要求完成证据。 交付前必须执行的推导及核对：每一范围内处理义务只选一个责任分支。运营废物采用实际兼容已处理进料 T（kg），一次归属原产生工作/受益者池及保留的 Q_g，含储存前期废物；已归属则不再分配。处理日期绝不以当前 Q 替代 Q_g。耐用品/动物终生退役采用原始本征义务 O0（kg进料）、守恒剩余份额 f_o 及有独立证据的剩余终生受益者容量 C_o：本征 B=O0*f_o*d_target/C_o，原 O0、R、C_o>0，有限且0<=f_o<=1及0<=d_target<=C_o，保留全部既往/当前阶段过账、其他受益者及闲置责任。共同冻结 f_o/C_o；f_next=f_o-当前阶段 B 之和/O0，不重叠剩余驱动穷尽 C_o。O0 与 R 匹配原进料化学/含水/切点，绝非已展开环境向量。B 后不再施加终生份额。前瞻处理使用有证据 O0 及明确标记的情景技术/参考，否则保留数量缺口。实际兼容处理 T 按同一义务标识/范围，以版本重述或分配差额归原受益者/Q_g，替换原情景过账，不能再加整笔 T/当前 Q。交运与实际 T 独立；待处理交运并非已处理。排除成长/退役/其他供应向量已含处理，尤其退役后照料中的尸体处理。唯一后续责任方以分配后的实际或前瞻 B/R 展开一次，再除匹配 Q_g。供应商须覆盖技术特定残留，否则逐一加具体残留卡/缺口；不自动给予回收信用。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg 湿进料; kg 实测干重; kg 物质 | 每次产生、交运、处理及情景修订 | 实际事件日期；跨窗口保留未完成处理 | 全部保管及实际处理设施 | 每参考流 | 称重票据、库存平衡、保管转移、实际设施接收及残留链；交运账仅需交运证据；原产生期/Q_g 及全部既往分配/情景/结算凭据；本征原始/剩余义务及容量证据；前瞻数量/技术/参考证据及情景来源，仅实际结算时要求实际接收凭据 |
| cp_maintenance | p_ops | 前瞻及结算链条更换 | 原链条维护义务及结算账 | 群体/链条规格及义务标识；实际/前瞻范围；原 O0 kg/R kg；原始及剩余终生容量；f_m/C_m；原始目标/全部/闲置驱动；既往/当前阶段/情景过账；实际子批次既往过账及替换 Q_g/受益者凭据；重述/差额标识；供应范围 | 读取实际工程/维护计划及计量原部件质量，独立确定范围兼容容量，共同冻结阶段剩余量及容量。允许消耗过账前，将实际子批次更换匹配原义务。 交付前必须执行的推导及核对：条件候选：指定自有自行车群体的原始本征未来更换链条义务 O0 kg；须确定实际链条规格、有证据更换计划及兼容供应商 R，而非默认寿命。将剩余 f_m 与独立论证的剩余终生受益者容量 C_m 及既往/当前阶段过账共同冻结；本征 B=O0*f_m*d_target/C_m，原 O0、R、C_m>0，有限且0<=f_m<=1及0<=d_target<=C_m；全部受益者/闲置划分 C_m。B 之和=O0*f_m；f_next=f_m-当前阶段 B 之和/O0，只扣本阶段开启后的过账。履行前以明确前瞻 B/R*V 纳入 c_expand 及原匹配 Q_g；结算后分配后实际量归实际维护义务项，替换其前瞻范围。实际更换子批次按同义务标识/范围，以版本重述或分配差额结算，不能再在 chain 卡计同 kg。已过账实物子批次不造新供给。供应商已含维护排除。计划/质量/参考/容量未知为明确缺口，不虚构零或未来默认。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; h; cycles; Item(s) | 每一义务/阶段及实际更换 | 原责任寿命、每一阶段及实际结算日期 | 全部原受益者、闲置容量及维护责任方 | 每参考流 | 实测质量、实际计划及供应范围/参考；原始/剩余容量证据；全部阶段/既往/情景过账及实际更换结算凭据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | 参考产出 | Q=[兼容已履行义务区间并集秒数之和/(3600 s/h)]/(1 h/项)。Q 须有限正值。分层独立；不任意换算动物时间、行程、比赛、船容量或帐篷人数。 | 已履行区间; 兼容性; 资产标识; 窗口 | Q [Item(s)] | ghg-product-2011 |
| c_native | 外购数量 | 原始 -> 单位换算 -> 不重复直接归属或一次完整驱动分配 -> 本征 B。新物料供给仅含此前未过账消耗子批次质量与此前未过账不可逆损失子批次质量。已过账期初消耗不再制造；兼容原负担仅结转一次。退回只扣一次，无额外信用。电力 MJ=3.6*kWh。未来维护及处理用独立原义务账/行；实际结算不能再进入消耗投入卡。 | 原始数量; 换算; 库存/过账状态; 完整驱动 | B [本征单位] | ghg-product-2011 |
| c_asset | 原资产及生物义务 | B=N0*f*d/C；N0/R 单位兼容，f 在0至1，C>0 且0<=d<=C并有限。共同冻结 f 与有独立证据的 C。不重复 d（含闲置）之和=C；B之和=N0*f。剩余 f_next=f-当前阶段 B 之和/N0。生物情形使用独立原义务及生物责任容量，绝不使用制造资产寿命假定。 | 原始本征量 N0; 原供应商 R; 剩余 f; 独立计量 C 和 d; 阶段过账 | B [原资产或动物阶段单位] | ghg-product-2011, lardoux-equine-2026 |
| c_expand | 最终分类清单 | 选用匹配产生/服务/终生受益者账 g 下的除 Q 前展开。I_g=不重叠常规实际外购产品/服务及分配后原制造/生物阶段 B_i/R_i*V_i 之和 + 分配后实际维护/处理义务本征 B_a/R_a*V_a 之和 + 明确标记且有证据的前瞻生命周期义务本征 B_o/R_o*V_o 之和 + E_direct,g + J_inherited_total,g。I_per_item,g=I_g/Q_g + J_inherited_per_item,g。常规实际项排除已归实际义务项或前瞻义务项的全部范围。前瞻生命周期义务含维护、处理及未来生物照料；实际生物阶段仍归常规实际项，供应商已含处理从其他项排除。同义务标识/范围的实际与前瞻项互斥：实际通过结算/重述，或仅过账归原受益者的差额，替换原情景。延后实际运营处理采用原产生期 Q_g；终生处理/维护采用分配后原义务 B，绝不用整笔原始已处理 T/当前 Q，也不再加终生份额。O0/R/技术/容量或历史 Q_g 缺失阻断完整归一化，不能为零。每个 R>0 且单位/范围匹配。V 和继承 J 是已展开向量，绝非本征 B。直接基本流 E 不供应商展开；J_total 仅除匹配 Q_g，J_per_item 已匹配功能/单位/参考，不再相除。参考产出及交运账排除。重叠供应阶段（含退役后照料中尸体）在求和前排除。 | 实际本征 B; 前瞻分配 B_o; 原 O0 及 f/C/d; 兼容 R/V; 原受益者及 Q_g; 既往/情景/实际结算; 直接 E; 继承 J 及基准 | I_per_item,g [每匹配 Item(s) 基本流清单] | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 每一选定行 | 从实际官方原响应确认选定流及属性/单位链；空身份保留为精确清单缺口，包括参考产出。候选路线及名称不是已核供应身份。 | 直读原响应与凭据；精确链审计 |
| dq_biology | 生物及运行模型 | 未提供肠道/粪便排放数值默认。须独立核实原始排放方法及适用动物/日粮/粪便条件，并记录相关营养/重金属流失等全影响缺口。量化不确定性，不将不完整模型称为完整 LCA。 | 原模型、原始生物记录、完整切点/介质覆盖 |
| dq_complete | 时间及实物覆盖 | 纳入失败/闲置/零产出负担及未来义务，不造产出、不重复处理。Q 未知阻断归一化。条件行须有不存在证据，其他实际投入/产出逐一增加具体行。 | 完整账对账及范围/不确定性声明 |

作者用于量纲及守恒核对的合成例，非经验默认：同一义务原资产 A 在[0,2) h、替代 B 在[2,6) h，Q=(2+4)h/(1h/项)=6项，不能计10。若 B 与[1,6)重叠，同一义务并集仍为6h；A 同时被用于不兼容承诺须拒绝。外购3h部分的本征 B=3项；供应商 R=6项、V=12kg基本流向量，展开为6kg，再/Q6=1kg/项。相同3h片段没有自有制造。

原资产 N0=2件、原有证据容量1000h，既往本征过账0.6件，剩余 f=0.7。独立计量剩余700h分为目标150h、其他450h及闲置100h；本征过账0.3+0.9+0.2=1.4件=N0*f。若阶段开启后仅过账目标150h和其他50h，当前阶段合计0.4件，f_next=0.7-0.4/2=0.5，不能为0.2。修订后原始剩余容量为5时段*100h=500h；共同冻结 f_next 和 C_next。目标100h取得2*0.5*100/500=0.2件；其他300h及闲置100h分别取得0.6及0.2件，守恒剩余1件。全历史0.6+0.4+1=2件。p_assets/cp_assets 所属 reusable_groundsheet 行的可复用机织聚酯地面防护布批次 N0=8kg、剩余 f0.75、兼容剩余500循环，125循环分得8*0.75*125/500=1.5kg，独立于资产件数；本地布不同于 fabric/cp_ops 不可逆消耗修补片。每轮不能将相同地布作为新消耗。

单独有证据的原成长义务 N0=1动物阶段项，既往0.2项、f_bio0.8，剩余责任账400h来源为4个披露期间*100责任 h，涵盖所有服务及闲置照料。目标60h、其他300h、闲置40h分得0.12+0.60+0.08=0.8项。这些是合成责任驱动小时，不是通用动物容量或比赛换算；实际生物关系须论证。同阶段供应商向量已含当前饲喂/照料不再重复。未来退役义务有独立原 N0、既往过账及责任容量，不能假定相同百分比。

新未过账燃料10kg：燃烧6kg、不可逆非空气弃置1kg、未用退回3kg，上游 B7kg。已过账期初2kg当前消耗不增新制造。交运1kg有独立保管事件且可尚待处理；直接空气释放为独立事件，不能当作该1kg弃置。燃烧6kg含实测4.2kg碳，仅独立证明氧化成 CO2 的4.0kg碳产生14.6667kgCO2；剩余0.2kg碳须对账 CH4/CO/残留/捕集，不能消失或重复。此例不提供燃烧因子。

载货200kg*30km/1000=6t km，供应商未含空返20车辆 km，须两个兼容供应商，不能合计26。3人出行10km且目标目的份额0.4，一次得到12人 km。废物期初2kg+产生9kg=期末3kg+交运7kg+独立非空气内部转移1kg；实测交运保持7kg。仅接收且实际已处理5kg可先进入产生工作/义务归属分支再展开；2kg仍待处理。不能将整笔5kg除处理日 Q，也不再次调整交运；下例展示保留参考。

修复专用合成核对（非实测默认）：treatment_steel/cp_waste 的原前瞻退役进料义务 O0=40kg，原终生受益者容量500h，既往已分配过账8kg。将 f_o=0.8 与独立保留剩余400h共同冻结，目标100h、其他250h、闲置50h。本征 B_target=40*0.8*100/400=8kg，其他20kg及闲置4kg守恒剩余32kg；既往8+32=40kg。目标保留 Q_g=100个一小时项，供应商 R=10kg兼容进料、情景 V=30kg基本流向量，目标结果8/10*30/100=0.24kg/项。之后实际退役处理50kg，处理报告窗口 Q_current=2项。原40kg至50kg整义务版本重述保留原总受益份额：既往8/40重述为10kg，目标8/40为10kg，其他20/40为25kg，闲置4/40为5kg，合计50kg。目标实际10/10*30/100=0.30kg/项替换0.24；或分配后本征差额2kg给0.06kg/项。不能加50kg/2，也不能对已分配10kg再施终生份额。全部受益者既往过账在同版本重述。本例仅展示同技术结算，不要求假定实际技术不变。若马匹退役后照料供应商已含尸体处置，匹配 treatment_carcass 条目全部排除，不能再计第二个终生处理项。

运营已处理5kg部分若完全追溯至前期产生工作且保留 Q_g=20项，原同范围前瞻处理 R=1kg、V=2kg基本流/kg，得到0.5kg/项。之后实际技术 V=3kg基本流/kg，同一5kg及 Q_g20产生0.75kg/项：替换情景，或仅过账0.25kg/项差额。处理日 Q_current=3无关。独立待处理2kg不能声称已处理，单列缺口/情景；交运仍为实测7kg。原工作归属或 Q_g 缺失阻断归一化结算，不能转嫁当前产出。

maintenance_chain_obligation/cp_maintenance 的原未来链条更换 O0=12kg，原有证据容量600h、既往已分配3kg。将 f_m=0.75 与剩余450h共同冻结，来源为3个不重叠记录的150h责任时段；目标150h、其他250h、闲置50h分得3+5+1=剩余9kg。目标 Q_g150 得到兼容供应商展开前的本征分配0.02kg/项。原义务实际更换12kg替换同范围前瞻账，不能再在 chain/cp_ops 计12kg；任何实际差异按原受益者重述/差额处理，绝不按更换日出量。此合成例不暗示任何计划或部件质量默认。

hay/cp_equine 合成批次明确实测含水份额0.2，仅限本例；原供应商参考为同组成1kg DM（1.25kg湿重），不隐含干湿等价。期初6kg DM带此前已过账上游未归一化库存向量 J_open=12kg基本流，仍附着库存，尚未计入最终服务。新接收10kg DM未过账。消耗为已过账期初4加新5kg DM；未过账不可逆损失1kg DM、未用退回新料2kg DM、期末为已过账期初2加新2kg DM，对账6+10=9+1+2+4。新上游 B=5+1=6kg DM，不能为10或总消耗9kg。期初消耗仅将4/6*J_open=8kg基本流转至匹配受益者账的继承 J_total，期末2kg DM保留4kg向量；继承8kg绝不再展开。若期初原负担已分配给最终受益者，则保留/重述原凭据，不再添加。供应商每1kg DM的 V=2kg基本流，新12kg加继承8kg=20kg，匹配 Q_g=5项，仅归一化一次得4kg/项。未用退回只从库存/净供给扣2kg一次，不能再记负2kg信用；期末未过账2kg DM保留状态。垫料采用相同子批次核算；新鲜饮水/放牧用各自实测供给/采食切点，不虚构库存。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | 参考及分层 | 拒绝缺限定信息、未知/非正 Q、无证据换算却合并非兼容分层、实物重叠、替代重复产出或无原响应却声称参考身份已核。 | unsd-cpc3-2025, ghg-product-2011 |
| v_ledger | 所有数量路径 | 独立检查原始换算、库存/既往过账、一次归属、有界完整容量、阶段守恒、生物责任、R 兼容、除 Q 前展开、直接基本流及继承向量基准。不得二次 Q/分配/展开。交运及处理需分别举证。 | ghg-product-2011 |
| v_gap | 完整性及结论 | 报告已做/跳过检查及精确未解身份/方法/活动。本候选不声称科学批准、TIDAS 验证、完整 IPCC 实施、法律合规或跨分层普适可比性。未核生物因子及未来照料阻断完整定量结果，不能作为排除理由。 | lardoux-equine-2026, ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个明确限定租赁分层的类别特定 secondary_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 用于具兼容功能、明确提供者/客户运行及生物责任、匹配期间/参考的休闲服务系统投入 |
| excluded_use | 通用跨分层比较；带操作人员活动；无限定全影响或生物数值合规声称；缺 Q 或未解完整性结果 |
| required_metadata | 全部参考限定信息、精确供应商 R/范围、原始及剩余资产/动物义务、既往/阶段过账、Q 窗口及端点、采集协议及情景状态 |
| required_quality_disclosure | 未解流/支持身份；不存在条件流；已做/跳过模型核验；全影响及未来照料不确定性；待处理及继承向量基准 |
| update_trigger | 义务/配置/动物照料、寿命/容量/义务、供应范围、燃料/化学、模型证据变化，或实际处理替换情景 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30June2025. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396–402：父73、732及73240全部纳入与邻类排除；仅分类，不提供生命周期默认。 |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard(2011). https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–32、37–40、64–65：功能/参考单位、生命周期透明度及分配原则。仅产品温室气体范围；全影响覆盖、资本/库存/区间方程为作者 PCR 采集规则，非原文数值要求。不采用通用寿命或运输默认。 |
| lardoux-equine-2026 | literature | Lardoux et al.(2026), Assessing environmental impacts of equine systems using LCA: innovative methodological framework and case study. International Journal of Life Cycle Assessment31:32. DOI10.1007/s11367-026-02613-4. https://agritrop.cirad.fr/618919/1/s11367-026-02613-4.pdf | PDF1–10、图2及表4：生物阶段、饲料/水/垫料/设施及直接排放区分。法国研究框架及骑校案例，并非通用租赁标准；不采用案例数值、自动肉分配、排除屠宰、省略重金属或比赛3h换算。此处未核底层 IPCC、EEA、Vermorel 原文；具体数值排放方法仍为缺口。 |
