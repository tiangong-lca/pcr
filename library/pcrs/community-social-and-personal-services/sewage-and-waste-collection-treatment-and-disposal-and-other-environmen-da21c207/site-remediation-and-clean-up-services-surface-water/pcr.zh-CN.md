---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-surface-water
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 淡水河段漂浮石油机械清除服务

## 1. 范围与适用性

本规则适用于承包商在划定的一个淡水河段内，实施主管机构批准的既有漂浮石油整治阶段。服务从为该阶段调配资源开始，至已批准的阶段终点通过验收，且最后一批符合条件的回收液体完成首次有记录的授权交接为止。机械式水面收集是服务的核心作业。同一服务也可包括配套围控、加盖暂存及终点核验。

联合国统计司 CPC 3.0 子类 94412 涵盖在受污染场址实施已批准的地表水整治方案。本规则限定污染介质、污染物、收集方法和交付界点，适用范围更窄。安桥溢油档案记录了在淡水河流控制点收集漂浮石油，并分别处理沉水油及废物流，另以化学分析辅助核算回收油量。回收方案按卡拉马祖河各段规定了作业收尾和签认条件。研究场址的主管辖区、终点、核验方法及获授权的接收方由该场址适用的作业方案确定。（`unsd-cpc-3-2025`、`epa-enbridge-plan-2010`、`epa-enbridge-qa`、`epa-enbridge-fosc-2016`）

单独提供的防扩散、围控或监测（CPC 94420）、方案设计、泄漏源修复、岸土及地下水整治（94413）、底泥疏浚和交接后单独提供的运输或处置均在本服务界点外。原位燃烧、化学分散及海水应急作业也不属于本路线。服务购买方接收经验证的阶段成果。接收方依据适用的监管交接凭证接管回收液体，物料权属按该事故的书面安排确定。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-surface-water |
| classification_refs | CPC 3.0 94412，适用范围较窄。接纳决定见规范映射。 |
| covered_products | 在划定淡水河段实施经批准的现场机械收集，并经核验移交回收的漂浮石油。 |
| excluded_products | 仅提供方案设计、泄漏源修复、独立围控或监测、岸土及地下水整治、底泥疏浚、化学或热处理、海水回收和交接后的运输或处置。 |
| representative_product | 一个完成并通过验收的淡水水面收集阶段，以首次交接回收液体中经实测确认的石油含量计量。 |
| production_route | 阶段专用调运、机械式水面收集、回收液体分批暂存、现场核验、授权接收方交接。 |
| market_state | 在获批准的阶段界点向购买方交付的承包服务。含油液体通过独立的监管凭证交接。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在淡水河段内实施并完成一个明确划定的现场漂浮石油机械清除阶段。 |
| How much | 符合条件的回收液体批次在首次授权交接时，经实测确认的 1 千克石油。 |
| How well | 满足适用的经批准河段阶段终点及其核验方法，并记录验收及获授权的接收方。 |
| How long or cycle | 匹配该河段完整作业批次，从可归属的调运开始，在终点验收和最后一批液体首次授权交接两个事件均已完成时结束。 |
| reference_flow_link | accepted_removal_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 淡水水面漂浮石油机械清除服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 事故和河段编号及地图边界; 有记录的基线油类和水面状况; 淡水流量及水位背景; 经批准的方案版本及主管辖区; 终点及实际核验方法; 收集与暂存配置; 观测及交付日期; 验收和首次交接编号; 实际相态与石油计量基准; 不确定性及覆盖情况; 交接责任和监管归属 |

将这些信息记录在数据集元数据、过程说明、参考流备注或等效证据字段中。以该质量计量达到所声明终点的服务。参考量反映通过界点并经实测的漂浮石油。总溢油量、清除百分比或生态恢复程度须有独立证据。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| petroleum_mass | reference_product | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 采用每个唯一且获验收批次首次监管交接时各采样相的石油实测质量。分别声明含油混合液湿质量、伴随水和其他物质的计量基准。 |
| match_stage | 所有清单行 | 所声明的分子属性 | 各行声明的单位 | 所有数量匹配至同一个已完成的河段作业批次，按每 1 kg 参考流报告。保留唯一标识、原始单位和归一化前的证据。 |
| align_units | 所有清单行 | 实测质量或能量 | kg 或 MJ | 仅采用与所测物流、相及计量条件对应且有记录的密度，将升等体积单位换算为质量。以 3.6 MJ/kWh 将计量的千瓦时换算为兆焦。保留原始读数、换算过程和适用条件。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 划定淡水河段内既有漂浮石油，来源已识别或油类范围有依据，并记录初始状态、相关流量或水位、作业阶段、已批准方案及终点。 |
| starting_condition_role | 既有污染作为场址初始状态。承包商的整治作业及该阶段实际引起的交换是前景系统。 |
| product_classification_scope | 在一个淡水河段实施经批准的现场地表水整治，以机械方式清除漂浮石油。 |
| recursive_input_rule | 将有证据支持的外购配套服务按实际投入记录，并声明活动和供应方覆盖。按河段、任务和资产归并同一阶段内的工作；既有场址状态和此前独立交付的阶段以基线记录进入。 |
| upstream_dataset_requirement | 将供应的燃油、电力、耗材及外购支持连接至声明技术、地域和纳入范围的代表性背景数据。连接数据集前核对运输、燃料供应与直接作业的边界。 |
| disclosure | 声明作业及暂存范围、方案版本、权属和首次获验收的液体交接、阶段时段、实际观测条件、资源归属、库存结转、待解决的计量缺口和有独立凭证的后续处理。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_gate | reach_stage | 从按批准方案可归属于该阶段的调运开始，纳入机械收集、配套围控、暂时储存、归属的设备清洗和实际终点核验。须由指定主管机构或书面授权方确认达到批准的阶段终点，并由授权接收方签收最后一个合格的首次交接批次，方可关闭阶段。 | `unsd-cpc-3-2025`、`epa-enbridge-plan-2010`、`epa-enbridge-qa` |
| b_route | reach_stage | 适用于收集漂浮石油并保留回收液体待交接的路线，包括暂存期间的自然分层。排除所申报输出依赖岸带或底泥去除、扰动沉水油、化学或热处理，或例行交接前排水的河段。 | `epa-enbridge-fosc-2016`、`noaa-skimming-mixture` |
| b_fate | reach_stage | 同一监管方负责的船至储罐和罐间移动记入内部台账。采用向授权接收方首次有记录的移交，即使该接收方下一步只是暂时储存。依据监管交接和特性鉴定证据确定实际废物类别与接收方。进入环境介质的归属排放作为独立基本流记录。研究涉及场外运输或处置时，纳入接收方系统。 | `epa-enbridge-fosc-2016`、`noaa-skimming-mixture` |
| b_stage_duties_and_coverage | reach_stage | 仅纳入有记录且分配至获批准阶段的道路配套、作业船主辅机、回收机械和实际固定式发电，沿用既有终点和液体交接节点。分开未归属的行驶、泵送与转运及他方响应任务。使用排放方法前核实发动机源类。外购完整车船或设备作业已覆盖燃料及直接排放时，记录实际供应覆盖，对相同工况不重复列前景交换。 | `ipcc-mobile-combustion-2006` `epa-mobile-ghg` `epa-port-emission-guidance-2022` `epa-moves6-overview-2026` `epa-nonroad-ci-exhaust` `epa-stationary-ghg` `epa-ap42-industrial-engines` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| reach_stage | 阶段调运、收集、核验与首次交接 | required | 经批准的淡水河段作业阶段，且已核验终点并完成首次授权交接 | foreground | accepted_removal_service，1 kg |

### 过程：阶段调运、收集、核验与首次交接（`reach_stage`）

计量阶段内实际使用的配套和作业投入，包括近场船舶和车辆活动、必要的检查和采样以及界点前可归属的撤场。共用供应按资产保留明细记录；即使交换的数据库身份尚待确认，也须保留作业原始凭证。实际发生的其他外购服务、燃油、耗材、经采样的废物流或直接污染物，均按化学或物理身份分别列行。已量化的实际排放或废物交接在确认数据库身份前后均应保留记录。

#### 输入

##### 产品流

###### 调运用柴油（`mobilization_diesel`）

纳入批准阶段内可归属于该作业区的调入、撤场和近场支持用油。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按实际品级核对有记录行程的上游供油，并纳入归属的燃烧及有证据非燃烧损失一次。排除未用退回及其他作业燃料。仅计入完整供应服务未覆盖的部分。将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-enbridge-fosc-2016` `epa-mobile-ghg` `epa-moves6-overview-2026`

###### 清除设备用柴油（`recovery_diesel`）

纳入柴油驱动的回收与转运设备用油，包括阶段内有记录的怠速。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：用实际撇油机、泵、作业船主辅机及发电机记录核算。归属上游供油包含燃烧量和有证据的未燃烧损失，排除无关作业及全使用供应方已覆盖的数量。前景发电机自发电量作为内部能流。将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-enbridge-fosc-2016` `epa-port-emission-guidance-2022` `epa-stationary-ghg`

###### 回收与暂存所用电网电力（`staging_electricity`）

纳入泵送、暂存、设备清洗及可归属于该阶段的核验用电。

- 选定流：外购电网电力
- 流属性/单位：能量 / MJ
- 数量规则：采用分表或经验证且带时间标识的电量记录，注明供电电网及电压等级。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`epa-enbridge-fosc-2016`

###### 设备清洗供水（`cleaning_water`）

设备清洗实际使用饮用水供应时，纳入可归属于本阶段的用量。

- 选定流：饮用水
- 流属性/单位：质量 / kg
- 数量规则：记录实测用水质量，或按计量体积及有记录的密度和计量条件换算。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`epa-enbridge-fosc-2016`

###### 消耗的聚丙烯吸油垫（`polypropylene_pad`）

在收集配套控制或设备操作实际使用时，纳入聚丙烯吸油垫。

- 选定流：聚丙烯吸油垫
- 流属性/单位：质量 / kg
- 数量规则：用库存与领用记录核对材质和干态单位质量，并核对领用量、退回未用品与期末数量。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_sorbent_material`
- 来源：`epa-enbridge-fosc-2016` `epa-ncp-sorbents`

###### 本阶段使用的聚丙烯吸油围栏（`polypropylene_sorbent_boom`）

仅用于实际服务于获批准机械回收阶段且构造经过核实的单独识别聚丙烯吸油围栏。根据实际产品证据确认吸油芯与外包构造。若使用不同的复合部件，按核实的实际产品身份或有证据的组成质量基准记账。将干态投入与吸油垫、可重复使用的非吸附围油栏及收集液体分开。扣除未用退回量。共用可重复使用围栏按有记录的使用范围归属，并排除设备服务已包含的部分。

- 选定流：聚丙烯吸油围栏
- 流属性/单位：质量 / kg
- 数量规则：归属的干态聚丙烯吸油围栏千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_sorbent_material`
- 来源：`epa-enbridge-recovery-plan-approved`；`epa-enbridge-waste-plan`；`epa-ncp-sorbents`

#### 输出

##### 产品流

###### 通过验收的淡水水面石油清除服务（`accepted_removal_service`）

该产品交换用于量化已完成的阶段服务。其质量基准取自唯一且通过验收的交接批次中经实测确认的石油。

- 选定流：淡水水面漂浮石油机械清除服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：固定参考量（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`unsd-cpc-3-2025` `epa-enbridge-fosc-2016` `noaa-skimming-mixture`

##### 废物流

###### 首次授权交接的回收含油液体（`recovered_oily_liquid`）

记录实际移交给指定授权接收方的液体全量。批次石油含量是服务计量属性，液体总质量表示实际物料交接。

- 选定流：含石油的回收液体
- 流属性/单位：质量 / kg
- 数量规则：每个签收批次的湿基净质量仅计一次，包含伴随水。罐间移动记入内部台账，关联实际废物分类及接收去向。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`epa-enbridge-fosc-2016` `noaa-skimming-mixture`

###### 移交授权处置的设备清洗废水（`equipment_washwater`）

可归属于本阶段的设备清洗产生并单独收集的含油废水，在移交授权接收方时记录。

- 选定流：石油污染的设备清洗废水
- 流属性/单位：质量 / kg
- 数量规则：采用交接实测的湿基净质量，将清洗废水及所含石油纳入作业废物台账。披露剩余库存，以实际记录证明去向。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`epa-enbridge-fosc-2016`

###### 移交授权处置的废聚丙烯吸油垫（`waste_polypropylene_pad`）

废吸油垫交接时作为独立废物流记录。其中吸附的石油单独核算。

- 选定流：沾染石油的聚丙烯吸油垫
- 流属性/单位：质量 / kg
- 数量规则：采用扣除容器皮重的交接湿基净质量，并核对废垫库存、装载凭证、接收方与去向。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_sorbent_material`
- 来源：`epa-enbridge-fosc-2016` `epa-enbridge-waste-plan`

###### 单独移交的废聚丙烯吸油围栏（`waste_polypropylene_sorbent_boom`）

仅用于已核实构造的废吸油围栏确有独立授权废物移交凭证时。按扣除容器皮重的湿态净质量记录，包括附着油水。按受权移交文件的实际分类对共同管理的湿态废物去重。留存、回用和清洗后的设备仍记相应场内台账；分离的液体按实际合格的路径及交接节点计一次。仍附于围栏上的石油不进入获验收液体的服务基准。

- 选定流：石油污染的聚丙烯吸油围栏
- 流属性/单位：质量 / kg
- 数量规则：归属的单独移交湿态围栏千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_sorbent_material`
- 来源：`epa-enbridge-recovery-plan-approved`；`epa-enbridge-waste-plan`；`epa-ncp-sorbents`

##### 基本流

###### 柴油燃烧直接排放的化石二氧化碳（`diesel_carbon_dioxide`）

当所连接的数据集仅覆盖柴油供应时，核算前景系统内的柴油直接燃烧。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：采用实际相容场址测量，或按匹配源项的化石碳因子乘以核对后的实际燃烧量。与生物源燃烧及供应方覆盖对账，同一碳量只计一次。将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-enbridge-fosc-2016` `ipcc-mobile-combustion-2006` `epa-port-emission-guidance-2022` `epa-stationary-ghg`

###### 该阶段引起的大气苯排放（`benzene_to_air`）

有证据表明在范围内的回收或暂存引起苯排放时适用。

- 选定流：排入空气的苯
- 流属性/单位：质量 / kg
- 数量规则：使用阶段特定的质量测量或经独立证据支持的估算，区分本阶段贡献和事故环境背景。明确披露尚无法量化的排放。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`epa-enbridge-fosc-2016`

###### 该阶段引起的淡水苯排放（`benzene_to_freshwater`）

有证据表明该阶段引起向淡水释放且释放物含苯时适用。调运前的河流污染属于初始状态。

- 选定流：排入淡水的苯
- 流属性/单位：质量 / kg
- 数量规则：以实际逸出液体量配对有代表性的分析结果，保留不确定性，并注明受纳环境介质。 将对应阶段的数量除以 Q。
- 数值来源模式：依据实际阶段记录计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：
- 来源：`epa-enbridge-fosc-2016`

###### 作业阶段柴油设备排放的生物源二氧化碳（`stage_biogenic_co2_exhaust`）

仅用于有证据的生物源尾气部分。核实实际燃料混合比例及生物源碳基准。采用互不重叠的碳量，将化石源与生物源部分同一总二氧化碳量核对。 仅用于有独立匹配覆盖记录的前景发动机与活动类别。

- 选定流：柴油设备排向空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气生物源二氧化碳千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`；`epa-port-emission-guidance-2022`；`epa-stationary-ghg`

###### 作业阶段柴油设备排放的甲烷（`stage_ch4_exhaust`）

采用源项专项甲烷测量数据，或采用与实际发动机、燃料和工况匹配的活动量及因子。尾气与非燃烧释放分开。 仅用于有独立匹配覆盖记录的前景发动机与活动类别。

- 选定流：柴油设备排向空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气甲烷千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`；`epa-port-emission-guidance-2022`；`epa-stationary-ghg`

###### 作业阶段柴油设备排放的氧化亚氮（`stage_n2o_exhaust`）

采用源项专项氧化亚氮测量数据，或采用明确覆盖该发动机和工况的相容因子及活动量。MOVES 非道路结果不包含氧化亚氮。未覆盖的量保持待核。 仅用于有独立匹配覆盖记录的前景发动机与活动类别。

- 选定流：柴油设备排向空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气氧化亚氮千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-mobile-ghg`；`ipcc-mobile-combustion-2006`；`epa-moves6-overview-2026`；`epa-port-emission-guidance-2022`；`epa-stationary-ghg`

###### 作业阶段柴油设备排放的一氧化碳（`stage_co_exhaust`）

采用涵盖实际发动机控制装置、冷态或暖态及负载的物种专项尾气证据。其他一氧化碳来源另计。 仅用于有独立匹配覆盖记录的前景发动机与活动类别。

- 选定流：柴油设备排向空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气一氧化碳千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`；`epa-port-emission-guidance-2022`；`epa-ap42-industrial-engines`

###### 作业阶段柴油设备排放的以二氧化氮计的氮氧化物（`stage_nox_exhaust`）

仅用于有明确相容的二氧化氮当量质量基准的尾气氮氧化物合计值。不得据此代替单独的二氧化氮排放，也不得与同一尾气覆盖范围内的一氧化氮或二氧化氮相加。采用组分报告时，按实测或经核实的单独物种及互不重叠的范围列示。 仅用于有独立匹配覆盖记录的前景发动机与活动类别。

- 选定流：柴油设备排向空气的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气以二氧化氮计的氮氧化物千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`；`epa-port-emission-guidance-2022`；`epa-ap42-industrial-engines`

###### 作业阶段柴油设备排放的二氧化硫（`stage_so2_exhaust`）

采用二氧化硫实测值，或采用实际燃料硫含量及具有证据的硫转化和控制覆盖相匹配的方法。燃料购入量或限值不能确定二氧化硫排放量。 仅用于有独立匹配覆盖记录的前景发动机与活动类别。

- 选定流：柴油设备排向空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气二氧化硫千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`；`epa-port-emission-guidance-2022`；`epa-ap42-industrial-engines`

###### 作业阶段柴油设备排放的粒径不大于 2.5 微米的尾气颗粒物（`stage_pm25_exhaust`）

仅采用具有相容空气动力学粒径截点及可过滤或可凝结基准的实测或建模尾气 PM2.5。记录相关的后处理与再生，排除磨损和再悬浮。粒径重叠部分及已经分列的组分不得重计。 仅用于有独立匹配覆盖记录的前景发动机与活动类别。

- 选定流：柴油设备排向空气的粒径不大于 2.5 微米的尾气颗粒物
- 流属性/单位：质量 / kg
- 数量规则：归属的直接尾气粒径不大于 2.5 微米的尾气颗粒物千克数除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_stage_engine_activity`
- 来源：`epa-moves6-overview-2026`；`epa-nonroad-ci-exhaust`；`epa-port-emission-guidance-2022`；`epa-ap42-industrial-engines`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_assign | reach_stage | 依据可追溯日志直接归属专用行程燃油、收集作业、暂存、核验和撤场。对共用资产先作细分，再按可归属工时或实测负荷等有因果关系且有记录的依据分配剩余共用量。将归属本任务和其他任务的份额与原始总量核对，并披露分配不确定性。 | `epa-enbridge-fosc-2016` |
| a_attempts | reach_stage | 将本阶段所需的重复收集、无回收班次和复测纳入分子。若延期关闭，库存及相关负荷留在原作业批次，直至完成界点条件。已取消或独立进行且无合格输出的阶段，须披露其活动和合格质量为零，不计入其他阶段的归一化输出。 | `epa-enbridge-plan-2010`、`epa-enbridge-fosc-2016` |
| a_waste | recovered_oily_liquid, equipment_washwater, waste_polypropylene_pad, waste_polypropylene_sorbent_boom | 前景负荷归属于清除服务。含油液体及其他废物按有记录的监管路线移交。后续回收价值、处置效益和避免的污染损害须另作下游分析或后果型分析。 | `epa-enbridge-fosc-2016`、`noaa-skimming-mixture` |

## 8. 前景数据采集、计算与质量规则

采用同一河段阶段编号、独立活动和批次编号以及完整服务时段采集分子观测值和有签章的界点凭证。测量记录应可审计且设备经过校准。作业跨报告截点时，按作业批次保留实物库存与可归属负荷结转。单相样品或非均质批次中的便利样本仅代表已采的相或部分。尽可能取得有依据的全批次代表样，否则对富油相、水相及乳化相分别采样和定量。分析方法目标和分析物覆盖须与实际石油相适配，并处理基质干扰、非石油来源的烃、空白和定量限。保留不确定性；若无法证实石油质量，则暂缓归一化。所引案例支持区分石油、含油水与其他物流，终点、比例、资源投入、直接排放及后续处理均采用实际场址证据。案例数据不足以给出可移用的数量范围。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stage_gate | reach_stage | 河段、终点与合格完成状态 | 批准方案、检查与验收台账 | 河段编号和地图边界；初始漂浮石油及水况；适用方案及版本和批准终点；观测结果及方法；主管机构或授权方及签章；时间；偏差；批次及接收方编号 | 核对方案批准及适用的许可条件，将带时空标识的观测、方案规定的检测及实际获授权的终点签章与河段和监管交接台账关联 | 阶段、带日期的事件 | 基线、每次要求的核验和每项界点事件 | 从首次可归属调运至验收及最后一批液体首次交接完成 | 所声明淡水河段及其指定暂存和交接点 | 一个合格作业批次，涵盖所有唯一的首次交接液体批次 | 批准方案、检查和偏差记录、签发的验收凭证及首个接收方记录 |
| cp_liquid_mass | reach_stage | 液体全量、各相组成和验收石油量 | 交接、储罐和分析记录 | 唯一批次、罐及相态编号；时间；毛重与皮重，或实测条件下的体积和密度；各相质量或比例；实测石油及水的质量分数；固体或有记录的其他组分；方法、不确定性和监管归属 | 将校准称重或体积与密度测量配对至可追溯的代表性样品及记录明确的相覆盖；将签收的转移联单和实际首次交接与储罐移动和样品交接记录核对 | kg、kg/kg、m3、kg/m3 | 每个收集批次、储罐库存截点、相关相态样本及每次首次交接 | 最初收集至最终首次交接，包括报告截点库存结转 | 与河段关联的回收罐和接收交接点 | 每个获验收首次交接批次各相合格石油质量仅汇总一次，液体湿质量与水另行保留 | 校准和现场记录、含检出限与不确定性的实验室报告、签认的净质量、转移联单和样品转交记录 |
| cp_resources | reach_stage | 投入、配套及归属的设备使用 | 资产、仪表、库存及行程记录 | 任务、班次和资产编号；实际作业和怠速时间；燃油品级及读数；行程范围；购电量及供电电网；清洗用水量；吸油垫干态库存及退回量；外购支持范围；分配依据 | 尽可能计量用量，核对库存变动、使用日志、到货与发票；归一化前核实供应方和直接作业的覆盖 | kg、kWh、MJ、h | 每次行程及每班，报告截点核对库存 | 可归属的调运及配套活动直至阶段完成，包括撤场和重复作业 | 所声明河段、近场暂存点和已识别的服务相关行程 | 按交换和作业批次汇总归属的未归一化数量，再除以合格石油质量 | 仪表或库存记录、匹配的调度日志、发票、资产工况与分配核对记录 |
| cp_fates | reach_stage | 剩余库存、废物交接及直接排放 | 废物、平衡与事件台账 | 物流及批次编号；期初期末湿质量及组成；唯一转移记录；清洗废水、吸油垫与样品；接收方及处理状态；泄漏或损失；排放物质、介质、数量和方法 | 将毛重与皮重或经校准的体积估算及采样组成与库存和转移台账核对；关联实际去向，将实测或有方法支持的直接排放与平衡差额分开保留 | kg、带日期的事件 | 每次物料监管交接、库存截点和有记录的排放 | 自首次收集至首次交接并覆盖匹配的作业时段 | 前景暂存罐、操作设施、授权交接点和实际排放点 | 按物流核对库存移动与交接，保留各环境排放及尚未解释的差额 | 交接凭证、库存台账、授权接收证明、事件报告及方法证据 |
| cp_stage_engine_activity | reach_stage | 柴油供应、实际燃烧及设备工况与尾气 | 油料核对、发动机与行程记录、源项测试或模型及供应方清单 | 设备、权属和合同工况、车辆类别或船舶与主辅机编号、功率与型号年份、排放级别及控制、品级和掺混、适用的碳和硫含量、燃料表计和库存退回、损失和去向、启动与怠速或负载及工时、发动机做功或行驶距离、工况及河段编号、模型或测量基准及覆盖 | 直接记录归属的行程、作业船运行及发动机工况，或采用有证据的分摊。核对供油与实际燃烧量，单列燃料换算、其他作业及全使用覆盖。 | L、kg、h、km、kWh | 每次行程、班次、源项观测区间及库存截点 | 全部归属调运、回收、核验及范围内撤场活动 | 道路区段、河段作业船及配套设备与实际陆上设备 | 每 1 kg 参考流 | 设备及功率资料、校准表计、燃料品级及有记录的源项方法相容性和供应方覆盖 |
| cp_stage_sorbent_material | reach_stage | 实际干态吸油物料供应及单独移交废物 | 产品规格、领用和退回记录、已签收交接联单 | 吸油材类型和产品标识、芯体与外包组成、干态净质量、领用与未用退回、回用与共用工时或部署及负荷、湿态净重与皮重、作业或河段、首次独立监管移交、接收方、处理路径、任何回收的油水与库存变动 | 将供应及使用质量与整体湿态移交废物分开追踪。追踪回用围栏及独立收集液体的实际去向。按批准的分类关联拆分或混合批次，同一物量仅录入一次。 | kg | 每次领用、回用、库存截点及实际废物交付 | 同一批准阶段直至既有验收及移交节点 | 回收设备、近场暂存和有记录的固体废物交付点 | 每 1 kg 参考流 | 生产或供应商规格、作业原始记录、称重及签收的独立移交证据、期初与期末数量核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_lot_petroleum | accepted_removal_service, recovered_oily_liquid | 对批次 j，先扣除计量容器的皮重。以 m_jk 表示各相 k 的湿基实测质量，f_jk 表示该相石油实测质量分数，P_j 为各相 m_jk × f_jk 之和。仅在全批次有代表性时，将全批合并视为一相。各相质量之和与独立测量的湿基总质量核对，并用分开实测的水分数核查水与其他组分。按实际计量基准评估不确定性。 | cp_liquid_mass; cp_fates | 各验收批次的石油质量、湿基总质量、水质量及其不确定性，质量以 kg 计 | `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| calc_stock_reconcile | reach_stage | 分别核对湿基总质量、石油和水，且差额应在有依据的测量不确定性内。期初库存 + 实测收集量 + 有凭证的阶段加入量 = 已签收首次交接量 + 其他有凭证的去向 + 期末库存 + 单独量化的损失。汇总时抵销配对的内部移动。独立废吸油垫、废吸油围栏和清洗废水中的石油排除在已签收回收液体的分母外，记录流入这些物流的移动，并与环境损失分别核算。查明未闭合差额，保留差额及声明的不确定性。 | cp_liquid_mass; cp_fates | 按介质与组分核对的库存、交接及实测损失 | `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| stage_fuel_supply_burn_and_exhaust | 阶段移动及固定柴油设备 | 按实际品级和设备对账。将期初可用库存、收货及转入与期末库存、未用退回及转出、经核实燃烧和非燃烧损失核对。将燃烧量和损失归属合格工况，扣除无关作业。仅在相容换算时使用核实的品级专用密度或热值。仅上游燃料投入为可归属实际燃烧量及有证据未燃烧损失，同一量计一次。单列损失实际收容、废物移交或环境去向。加注、领用或表计数量只有在排除或定量扣除未用退回、排液、旁通或回流和其他非燃烧用途后方可作为实际燃烧量。未解释余额作为缺口。按源项和物种使用有效尾气质量实测，或将配对因子乘相容活动量。燃料因子仅采用实际燃烧量；做功因子采用有证据的发动机做功，或按要求用功率乘实际或经证明的负载及工时；距离及工况因子采用相容道路中的实际区段、启动及怠速。区分作业船主辅机、移动非道路设备及固定发电机或泵。核实实际设备类别、年份、规格、排放控制及适用的硫或碳基准。匹配时段与掺混，并用不重叠碳量分列化石或证实为生物源的二氧化碳。全使用供方覆盖与前景工况不重叠。 | 工况与燃料台账、相配品级与设备记录、源项实测或因子、方法相容的工况和换算、已知非燃烧去向及可核查供应方范围 | 未归一化的归属燃料投入、实际燃烧或其他相容活动量、分源项及物种的尾气排放千克数及缺口 | `ipcc-mobile-combustion-2006` `epa-mobile-ghg` `epa-port-emission-guidance-2022` `epa-moves6-overview-2026` `epa-nonroad-ci-exhaust` `epa-stationary-ghg` `epa-ap42-industrial-engines` |
| stage_sorbent_and_containment_fates | 吸油物料投入及实际净废物移交 | 按实际材质、干态质量、新领用、可用库存、未用退回及有凭证消耗追踪各垫或围栏。可重复使用的设备仅按其实际覆盖作业或有记录使用期归属一次。记录实际耗损或实测废物移交，扣除容器皮重后的湿质量不能用作干态物料量。对已核实的独立移交分开列废围栏。抵销配对的内部调动，同一实物首次单独对外交接仅记录一次。范围内回收的液体单独追踪，受污染吸油材及清洗废水排除在 Q 之外。不得依据净吸附量或未解释量推定环境释放。 | 干态库存和工况台账、产品构造、实际湿态皮重及接收记录、相匹配的作业阶段编号 | 未归一化的归属干态供给或分摊量，及按实际身份独立转交的湿态废物质量 | `epa-enbridge-recovery-plan-approved` `epa-enbridge-waste-plan` `epa-ncp-sorbents` |
| calc_service_basis | 所有清单行 | Q 为同一已完成并获验收河段作业阶段中所有唯一且符合要求的首次交接批次 P_j 之和。仅计入可追溯至本阶段的物料，共用设备中的既有物料或其他河段物料须分开，暂缓纳入来源无法厘清的批次。对于未经调整的台账，归属量按期初结转和本期实测数量扣减期末结转及其他任务份额，仅调整一次。对于源项规则已核对的原始分子，直接采用，不再调整。Q 经实测支持且大于零时，每项交换以核对后的归属分子除以 Q 一次。接收方更正或退回、拒收时，先更正原批次结果，再计入后续符合条件的交接。 | cp_stage_gate; cp_liquid_mass; cp_resources; cp_fates | 每 1 kg 参考流对应的交换数量 | `epa-enbridge-plan-2010` `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| calc_direct_emissions | 阶段非燃烧释放与柴油源整合 | 仅量化有证据的阶段实际可归属物料释放。对空气采用源项实测质量，或配对同一阶段的已验证净通量或相容浓度与排出气体体积，分开事故背景。对淡水用实际归属的逸出量与该逸出液相匹配的代表性组分分析。将实测化合物浓度与相配质量或体积相乘并完成适用换算。不以整批液体石油含量、重叠烃类合计量、环境浓度、初始河流污染或受控存留量代替。其他已识别物种须有实际证据支持并定量后方可单列。发动机采用上述源项专项规则给出的原始排放及供应方覆盖。保留未获支持的数量、检出限和事故基线区别。 | cp_resources; cp_fates | 按物质和受纳介质区分的可归属污染物质量、供应方覆盖与已披露缺口 | `epa-enbridge-fosc-2016` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_gate | accepted_removal_service | 主管机构批准的终点须适用于本河段和阶段，指定主体签认结果与实际职责。每个计入的液体批次均须关联唯一的授权首次接收及负有责任的接收方。 | 批准方案及地理资料、时间关联的检查或检测、界点签章与签收台账 |
| q_sampling | accepted_removal_service, recovered_oily_liquid | 对实际存在的游离油相、水相和乳化相证明代表性覆盖，并采用与实际石油相适配的分析、可追溯的单位或密度及足以证明合格石油质量大于零的不确定性证据。 | 独立重量和相态证据、采样方案及转交记录、分析结果、报告限与平衡核对 |
| q_coverage | 所有清单行 | 分子与分母须来自同一完整作业批次，并覆盖重复作业、库存结转、残余物流去向、直接作业与外购支持。每项重要的缺失或未解决交换均应可识别，使用前说明其重要性。 | 作业批次和仪表记录、初始与期末库存、供应方边界核查、监管交接和不确定性记录 |
| q_comparability | accepted_removal_service | 比较服务时须匹配河段与初始状态类别、石油、水文条件、终点绩效、证据质量和下游边界覆盖。声明影响这些维度的路线变化。 | 河段地图、基线观测、阶段验收、实验室检测范围与去向凭证 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_gate | accepted_removal_service | 要求有批准方案、带日期且位置相符的核验、授权方对阶段的验收及可追溯的首次液体交接签收凭证。若任一界点条件待确认或已分配的作业批次仍未关闭，暂缓报告结果。 | `unsd-cpc-3-2025`、`epa-enbridge-plan-2010`、`epa-enbridge-qa` |
| v_denominator | accepted_removal_service, recovered_oily_liquid | 按同一石油基准，用河段归属明确且唯一的批次重算 Q。核对相覆盖、质量分数、净重、分析限、不确定性、独立核对的水与石油平衡，以及重复或冲销的交易。拒绝采用含油液体总质量、初始溢油申报体积和假定清除比例作为基准。 | `epa-enbridge-fosc-2016`、`noaa-skimming-mixture` |
| v_inventory | 所有清单行 | 核查分子归属及供应方覆盖，在对应环境介质保留实际直接排放。首次监管交接、环境排放和后续处置分别记录。披露计量缺口及按所声明不确定性可接纳剩余差额的依据，否则暂缓受影响结果。 | `epa-enbridge-fosc-2016`、`noaa-skimming-mixture` |
| v_identity | accepted_removal_service | 连接数据库交换前验证原生服务流、实际流属性及单位组关联，并另行核验场址要求和适用性。 | `unsd-cpc-3-2025` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | 将阶段特定服务清单纳入后续处理另有凭证的整治评价。 |
| allowed_use | 涵盖已通过终点验收并完成首次液体交接的一个合格淡水河段阶段，以组分可追溯的石油实测质量归一化。 |
| excluded_use | 全事故溢油平衡、清除率、生态恢复、沉水油或土壤整治、通用石油回收数据、未匹配终点的跨路线比较及授权处理证明。 |
| required_metadata | 河段、石油和水体背景、范围与主管辖区、获批准终点和核验结果、日期、设备及暂存条件、签认的监管交接、石油和水的计量基准及清单归属。 |
| required_quality_disclosure | 各相代表性和不确定性、验收批次覆盖、可冲销交接和库存结转、实际物流去向、缺失数据、关联流兼容性及下游排除范围。 |
| update_trigger | 方案、阶段终点、河段或石油类型、收集或监管交接路线、分相采样或质量计量基准、共用支持的分配发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [联合国统计司《产品总分类》第 3.0 版解释性说明，2025 年 6 月 30 日，第 516 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) | 支持获批的现场地表水整治范围，并界定相邻的土壤和地下水、围控和监测服务。 |
| epa-enbridge-plan-2010 | official_guidance | [美国环保署安桥行政档案《石油回收与围控方案》，AR-0008，第 5 节及第 6.3–6.5 节](https://archive.epa.gov/region5/enbridgespill/ar/web/pdf/enbridge-ar-0008.pdf)，及 [2010 年 8 月最终获批作业方案](https://www.epa.gov/enbridge-spill-michigan/final-approved-enbridge-work-plans-august-2010) | 淡水事故的分河段终点、签认和作业记录，以及独立的废物运输和处置方案。 |
| epa-enbridge-qa | official_guidance | [美国环保署安桥应急问答，河流系统与围控](https://archive.epa.gov/region5/enbridgespill/web/html/qanda.html) | 河流控制点的浮油收集，以及与保护性围控或沉水油围控的区分。 |
| epa-enbridge-fosc-2016 | official_guidance | [美国环保署《安桥 6B 管线溢油联邦现场协调员报告》，2016 年，第 5.1.4–5.1.5 节及第 5.10.1–5.10.3 节](https://www.epa.gov/sites/default/files/2016-04/documents/enbridge-fosc-report-20160407-241pp.pdf) | 淡水事故实际机械回收、暂存与废物流，及用分析证据配合实测废物数量估算回收石油。 |
| noaa-skimming-mixture | official_guidance | [美国国家海洋和大气管理局应急与恢复办公室《清理溢油作业产生的废物需要做什么？》](https://response.restoration.noaa.gov/node/1312) | 机械撇油同时收集油和水，据此分别核算石油与混合液；场址用量与淡水适用性另行确定。 |
| ipcc-mobile-combustion-2006 | official_guidance | [IPCC《2006 年国家温室气体清单指南》第 2 卷第 3 章第 3.2.1 和 3.3.1 节](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 按实际源项及活动基准给出道路和非道路温室气体方法。本 PCR 不选用默认因子。 |
| epa-mobile-ghg | official_guidance | [美国环保署，《移动燃烧源直接排放》，第 2.1–2.4 节及第 4 节](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 道路及非道路二氧化碳、甲烷和氧化亚氮方法、生物源碳与实测活动，以及燃料购入与燃烧量对账。 |
| epa-moves6-overview-2026 | method_factor | [美国环保署，《MOVES6 概述》，EPA-420-R-26-005，表 1-1、第 3.1–3.3 和 4.1 节](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf) | 说明各模型的污染物与排放源覆盖，区分行驶、启动和怠速。非道路氧化亚氮须采用其他相容证据。不移用示例地区或车队的排放率。 |
| epa-nonroad-ci-exhaust | method_factor | [美国环保署，《MOVES3.0.2 非道路压燃式发动机尾气和曲轴箱排放因子》，第 2 节及第 4–6 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | 说明非道路发动机功率、年份、控制装置、适用污染物及活动基准。须证实因子适用性及版本方可使用。 |
| epa-port-emission-guidance-2022 | method_factor | [美国环保署《港口排放清单指南》，第 4.2–4.6、6 和 7 节](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1014J1S.TXT) | 区分溢油响应作业船及船上主机辅机与其他移动源。使用实际设备规格、控制与工况，核实方法适用性。不选用车船队平均值。 |
| epa-ap42-industrial-engines | method_factor | [美国环保署《AP-42》第 3.3、3.4 节，工业柴油机与大型固定式柴油机](https://www.epa.gov/air-emissions-factors-and-quantification/ap-42-fifth-edition-volume-i-chapter-3-stationary-0) | 用于核查实际固定式柴油发电机或泵的源项方法。在使用前核实发动机规格、控制、工况与污染物基准。因子粒径不相容时使用粒径专项证据。 |
| epa-stationary-ghg | official_guidance | [美国环保署《固定燃烧源直接排放》，第 1–2 节](https://www.epa.gov/sites/default/files/2020-12/documents/stationaryemissions.pdf) | 说明源测量及基于燃料的燃料碳、固定源甲烷与氧化亚氮核算。固定源适用性与移动源方法分别判断。 |
| epa-enbridge-recovery-plan-approved | official_guidance | [美国环保署批准的《安桥溢油回收与围控计划》，2010 年 8 月，第 6.2–6.5 节](https://www.epa.gov/sites/default/files/2016-06/documents/enbridge_final_oilrecovcontain_20100819.pdf) | 记载吸油围栏与围控及回收设备的分工、检查和更换。不确定其他场址的实际聚合物等级或使用情况。 |
| epa-enbridge-waste-plan | official_guidance | [安桥 6B 管线《废物处理、运输及处置计划》，废物表征及固体废物管理部分](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1016WAV.txt) | 将受污染的围栏、垫和吸附材料列为潜在管理固体废物流。采用本河段阶段的实际移交、路径及废物表征。 |
| epa-ncp-sorbents | official_guidance | [美国环保署《国家应急计划》J 分部产品指导，第 5 章](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101AQ0I.TXT) | 将聚丙烯列为可能的吸油材料之一。核实实际构造，不凭用途或废物类型推定聚合物。 |
