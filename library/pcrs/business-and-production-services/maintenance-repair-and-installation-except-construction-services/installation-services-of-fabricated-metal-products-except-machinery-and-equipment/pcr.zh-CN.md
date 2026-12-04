---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-fabricated-metal-products-except-machinery-and-equipment
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 预制不锈钢液体储罐安装承包服务

## 1. 范围与适用性

本 PCR 适用于有独立凭据的有偿安装作业。作业对象为一台空置、完成全部制造、用于被动储存液体的地上常压不锈钢储罐。安装地点为现有工业场址内已经准备就绪的工位。服务包括实体就位和合同规定的机械连接。储罐在安装前、安装中及安装后均由客户持有所有权。安装方在约定的场内交接点临时接管储罐，完成合同作业后，在指定安装位置交回同一储罐。应以单列价款或已确认价格的工单，将实际储罐安装作业与仅针对储罐就位的首次签字验收对应起来。涉及多台储罐的合同，可在逐台满足上述条件且能分配共享作业量的情况下分别计件。

联合国统计司的解释性说明明确把预制金属储罐的安装纳入机械设备以外的金属制品安装服务。该子类还覆盖本 PCR 所述储罐路线以外的服务。将土建、工位或支承改造、罐体现场制造或焊接，以及罐体供应或产权转移划出本服务边界。机械和过程控制设备安装须单独核算，包括主动发酵、搅拌、加热或冷却设备、泵、固定管道、控制系统及工艺调试。独立货运、未完成最终验收就位的卸货或吊装、设备裸租、旧罐拆除、运行及后续维护或迁移均在范围之外。接管储罐后属于就位作业组成部分的场内搬运纳入服务。

Kinsley 的完工案例记录了装瓶前用于储液的成品罐吊装就位。Stainless Fabrication 区分了购置工厂制造的储罐和安排安装。Dow 提交的签字记录展示了对已标识储罐的就位和状况取证。Davis 完成的受托发酵罐就位，以及 AMS 完成的镀锌工艺罐吊装及其报价渠道，仅用来说明发包与作业记录。Bay County 的中标项目包含不锈钢化学品储罐安装，但属于范围更广的系统改造。公开案例可以证明相关作业、商业活动或记录形式。实际工单仍须独立满足仅针对储罐的收费、交接保管、起始状态与验收要求。

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-fabricated-metal-products-except-machinery-and-equipment |
| classification_refs | 分类见清单条目及对应的规范分类映射决定。 |
| covered_products | 对客户所有、已完成全部制造的被动不锈钢液体储罐，在已准备就绪的现有工业工位进行首次实体安装，并独立计价、验收 |
| excluded_products | 储罐销售、现场制造、土建工程、主动机械设备安装、管道和控制系统、调试、独立货运或搬运、替换时的旧罐拆除、运行及维护 |
| representative_product | 一台空置常压不锈钢储罐在既有预备支承上验收就位，并记录合同约定的机械连接界面 |
| production_route | 在场内交接点接管及查验状态，完成安装准备、场内搬运和吊装、最终就位及约定机械连接、就位检查、储罐专项验收及可归属收尾 |
| market_state | 合同安装在指定工位验收，早于工艺连接和运行。交接过程中客户连续持有储罐所有权 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 一台符合条件的客户自有储罐在指定工位完成合同安装 |
| How much | 一次已验收的储罐安装 |
| How well | 初始与最终记录对应同一储罐和工位。获授权人员依据就位检查表首次签字验收，确认最终位置、储罐状况和约定机械连接。 |
| How long or cycle | 一个工单周期，自预备场址的约定交接点接管至首次签字的储罐专项就位验收。将该工单的安装准备、返工和收尾归入同一周期。 |
| reference_flow_link | `accepted_tank_installation` |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 预制不锈钢液体储罐安装验收服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务方与客户的角色; 储罐产权及专项计价凭据; 工单及唯一储罐标识和工位; 空置且完整预制的地上常压被动不锈钢罐; 已记录的尺寸及可取得的空罐质量; 支承与规定连接状态; 接管记录及首次签字的专项就位验收; 签字人角色和交接验收日期; 就位设备与能源路线; 异常和返工; 共享负荷和废物流覆盖 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_item_count | `accepted_tank_installation` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 在声明的合格作业组内，按唯一的工单、罐体和工位组合计一次首次验收安装。对同一作业重复就位或签字不增加件数。计数前将替代工单及重复发票关联至原安装事件。储罐质量、容积、吊装次数、工时和费用仅提供背景或归属依据。 |
| resource_units | `rigging_diesel`、`site_electricity` | 按各交换实际测量的体积或能量 | L 或 kWh | 保留带日期的柴油体积和累计电表读数或等效的实际能耗记录，以及用量归属凭据。每种能源载体仅保留一个最终交换量。换算时 1 kWh = 3.6 MJ。采用燃油密度、低位热值或体积换算时，应与燃油记录和声明的单位基准一致。 |
| solid_quantity | 紧固件、保护膜和废物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按材质和去向记录实际交接状态下的净质量。使用可追溯称量记录，或以实点批次乘已核实的单件质量。称量时保留毛重和皮重。空罐质量仅作为背景限定信息，且应有与罐体标识相对应的记录。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 一台已完成制造的空置常压不锈钢罐，用于被动储液，按已计价的安装工单在场内交接点交付。最终工位及接收支承已存在且已准备就绪。 |
| starting_condition_role | 以罐体标识、产权、配置和接管状态确定安装资产及服务适用性。资产记入保管交接台账。罐体制造及到场前运输归入客户的独立储罐产品系统。 |
| product_classification_scope | 在预备工业工位有偿实施预制金属储罐的实体安装，属于机械设备以外的金属制品安装服务子类中的一条窄路线。 |
| recursive_input_rule | 分包数据集提供同一就位事件的一部分时，明确分包边界和所含过程。各项作业采用兼容分包数据清单或拆分得到的现场实际负荷之一。 |
| upstream_dataset_requirement | 燃油供应数据排除本边界内的燃烧。电力按地理位置、电压和时期匹配，物料按交付状态匹配，废物处理按已核实的接收去向匹配。声明供应、进退场、资本和处理过程中哪些已链接、哪些未纳入声明的覆盖。 |
| disclosure | 披露实体边界、保管和责任、计价范围、既有工位及支承、设备和能源路线、共享或分包负荷划分、资本及可重复使用器材核算、独立链接的作业，以及未解决的用量或去向。 |

### 边界规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| qualify_separable_scope | tank_placement | 将已计价的工单或发票条目与已标识的储罐，以及独立采购方或其代理人验收对应。核实客户产权和专项储罐安装义务。发票与其他工作合并时，需有可识别的计价条目且能按作业拆分负荷。 | `unsd-cpc3-notes-2025`; `sfi-shop-tank-installation`; `bay-county-21-60-award` |
| set_placement_gates | tank_placement | 自场内交接点有凭据地接管成品罐起算。纳入可归属的准备、场内搬运、吊装设备运行、对既有界面的规定机械连接、就位检查、首次签字验收前的重复作业及附带清理和器材回收。签字后的工单专项收尾仍归入同一事件。 | `kinsley-aseptic-tank-setting`; `egle-dow-tank-certification`; `ams-kvk-tank-placement` |
| segregate_other_work | tank_placement | 分开核算场外货运和人员或器材进退场、既有建筑和支承的供应、罐体制造或改造、土建、工艺连接、调试、运行和后续维护。披露独立建模的进退场或废物运输。排除作业共用凭据或供应商时，须能审计其拆分。 | `unsd-cpc3-notes-2025`; `bay-county-21-60-award`; `davis-tank-placement` |
| distinguish_material_custody | tank_placement | 客户原有储罐的接管及交回记入保管台账。服务方新增且随罐留存的永久配件作为安装投入，其负荷只向已安装系统传递一次。按来源和去向区分预供配件、退回的可重复使用器材及防护包装。依据实际责任和接收点归集服务产生的废物处理。 | `egle-dow-tank-certification`; `ghgp-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tank_placement | 被动不锈钢储罐场内就位、验收及收尾 | required | 单列计价的储罐专项服务、场内交接的空置成品罐、预备工位及首次签字就位验收 | 门到门服务，按工单记录接管、准备、就位、连接、返工、验收及残余物去向 | `accepted_tank_installation` |

下列清单列出合格工单中的具体交换。发生其他已证实的材料或燃油使用、废弃物或单项排放时，按原子交换增列。分别保留储罐及可复用器材的保管、设备使用和开票记录。对自有或租用设备，记录资产、使用时段、使用寿命或供应方分配凭据，以及已有的资本覆盖。根据研究声明的资本核算方法，可归属份额仅计一次，并披露覆盖或省略的范围。公开案例未提供可迁移的用量范围及设备负载默认值。采集实际数量，记录缺口。缺失记录属于未知。仅在有证据证明未发生时，使用零值或 `not_applicable`。

### 过程：被动不锈钢储罐场内就位、验收及收尾（`tank_placement`）

#### 输入

##### 产品流

###### 场内吊装设备用柴油（`rigging_diesel`）

记录已识别非道路吊装工况的归属燃油净供给。核对实际等级及混合组成、包括怠速和重复作业在内的边界内燃烧量及独立证实的可归属非燃烧净损失。未用库存、退回、其他工单和外部运输不计入。实际损失与尾气分别追溯。

- 选定流：非道路用柴油
- 流属性/单位：体积 / L
- 数量规则：该群组内可归属的燃烧升数加已独立对账的非燃烧净损失升数之和除以 N。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_rigging_fuel_balance`
- 来源：`ams-kvk-tank-placement`；`epa-mobile-combustion-2023`


###### 实际非道路吊装设备使用的尿素水溶液（`rigging_scr_urea_solution_in`）

仅用于实际承担本边界内吊装或就位的已识别设备，在选择性催化还原系统运行且有凭证证实单独供给尾气处理液的情形。核实实际产品组成、状态和实测用量。留存、退回、损失及独立证实的排放按实际去向核算。增加交换前与供应方数据集核对。

- 选定流：非道路尾气后处理用尿素水溶液
- 流属性/单位：质量 / kg
- 数量规则：单独供给且归属于合格作业的实际净实测 kg 除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_rigging_fuel_balance`
- 来源：`manitowoc-carrydeck-def`；`ghgp-product-standard-2011`

###### 场址外购电力（`site_electricity`）

记录由场址电网供电的安装设备、专用作业照明或电动工具实际用电。此行排除无关工厂用电及已记录场内燃油所发的电。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：匹配电表或可追溯充电记录中的可归属电量除以验收件数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`kinsley-aseptic-tank-setting`


###### 永久性不锈钢机械锚栓（`stainless_anchor`）

记录为储罐连接界面领用的、经证实的不锈钢机械锚栓。通过安装物料核对，确认随储罐留存的锚栓及可归属损耗。既有支承及预供配件沿用原产品核算。

- 选定流：不锈钢机械锚栓
- 流属性/单位：质量 / kg
- 数量规则：匹配作业组耗用的服务方供应锚栓净质量除以验收件数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`egle-dow-tank-certification`


###### 作业领用聚乙烯保护膜（`polyethylene_protection`）

在材质得到核实后，记录为临时防护而实际耗用的服务方供应聚乙烯膜。随储罐进场的运输包装膜归入有记录的上游包装领用。

- 选定流：聚乙烯保护膜
- 流属性/单位：质量 / kg
- 数量规则：作业领用量扣除未用退料后的保护膜净质量除以验收件数。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`ghgp-product-standard-2011`


##### 废物流

##### 基本流

#### 输出

##### 产品流


###### 已验收储罐安装服务（`accepted_tank_installation`）

完成并记录实体就位后的首次签字验收构成服务产出。将签字记录与储罐及安装工位对应，并确认验收前的异常已处置。

- 选定流：预制不锈钢液体储罐安装验收服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`kinsley-aseptic-tank-setting`; `egle-dow-tank-certification`


##### 废物流


###### 废聚乙烯保护膜（`waste_polyethylene_film`）

区分由本工单处理的随罐到场废膜与服务方领用后产生的废膜。按批记录来源、净质量、跨期留存及处理去向。

- 选定流：废聚乙烯保护膜
- 流属性/单位：质量 / kg
- 数量规则：按验收件数分摊有凭据的、交付指定废物接收方的净质量。暂存量单独追踪至去向核实。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`ghgp-product-standard-2011`


###### 废不锈钢锚栓（`waste_stainless_anchor`）

安装返工产生废弃不锈钢锚栓时，将其与未用库存、可退回继续使用的配件及取消或重新设计的连接区分。

- 选定流：废不锈钢锚栓
- 流属性/单位：质量 / kg
- 数量规则：按验收件数分摊交由有凭据的接收去向的实测或有文件证明的净质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`ghgp-product-standard-2011`


##### 基本流


###### 场内柴油燃烧排放的化石二氧化碳（`diesel_fossil_co2`）

仅报告场内实际燃烧柴油向空气排放的化石二氧化碳。核对燃油组成，仅采用一种直接排放核算方法。

- 选定流：化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：基于场内实际燃料燃烧的已核实化石组分，使用相容组分因子或独立实测并有证据的化石碳划分，所得质量除以 N。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`epa-ghg-hub-2025`


###### 实际吊装用燃油燃烧产生的生物源二氧化碳（`diesel_biogenic_co2`）

仅用于本边界内非道路设备实际燃料燃烧中经核实的生物源碳。依据供货记录核实混合比例及来源，采用相容碳质量计算或经核实的实测二氧化碳划分。化石和生物量分别记录，并与同一燃烧总量核对。

- 选定流：生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的燃烧生物源二氧化碳质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_releases`
- 来源：`epa-mobile-combustion-2023`；`epa-ghg-hub-2025`

###### 场内柴油燃烧排放的甲烷（`diesel_ch4`）

采用与非道路发动机和燃油匹配的排放因子或可归属实测值，报告柴油燃烧向空气排放的甲烷。

- 选定流：甲烷
- 流属性/单位：质量 / kg
- 数量规则：实际边界内燃烧的相容活动量乘适用甲烷因子，或采用可归属实测质量，再除以 N。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`epa-ghg-hub-2025`


###### 场内柴油燃烧排放的一氧化二氮（`diesel_n2o`）

单独报告柴油燃烧向空气排放的一氧化二氮，采用与非道路发动机和燃油匹配的因子或可归属实测值。

- 选定流：一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：实际边界内燃烧的相容活动量乘适用一氧化二氮因子，或采用可归属实测质量，再除以 N。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：
- 来源：`epa-ghg-hub-2025`

###### 实际吊装燃烧排放的一氧化碳（`rigging_exhaust_co`）

仅用于实际非道路尾气中的一氧化碳已按实测或匹配发动机及工况证实的情形。只有在因子的燃油、技术和负荷基准与实际运行相容时才采用。

- 选定流：排至空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的尾气 CO 质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_releases`
- 来源：`epa-moves-nonroad-reports`

###### 实际吊装燃烧排放的一氧化氮（`rigging_exhaust_no`）

仅用于实际非道路发动机、控制及工况下实测或独立证实的一氧化氮尾气份额。NOx 汇总测量或因子本身不能确定一氧化氮质量。

- 选定流：排至空气的一氧化氮
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的尾气 NO 质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_releases`
- 来源：`epa-moves-nonroad-reports`

###### 实际吊装燃烧排放的二氧化氮（`rigging_exhaust_no2`）

仅用于实际非道路发动机、控制及工况下实测或独立证实的二氧化氮尾气份额。以二氧化氮当量表示的 NOx 总量仍须有实际组分证据。

- 选定流：排至空气的二氧化氮
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的尾气 NO₂ 质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_releases`
- 来源：`epa-moves-nonroad-reports`

###### 实际吊装燃烧排放的二氧化硫（`rigging_exhaust_so2`）

用于可归属的尾气二氧化硫实测量，或与燃烧燃料含硫量以及实际发动机和控制状态匹配的计算或模型。因子区分去向时，核对单列的留存硫或已计入一次尾气颗粒物的硫。

- 选定流：排至空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的尾气 SO₂ 质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_releases`
- 来源：`epa-moves-nonroad-reports`

###### 实际吊装尾气排放的一次 PM2.5（`rigging_exhaust_pm25`）

仅用于实际发动机和控制状态下经核实、具明确粒径基准的一次尾气 PM2.5。核对记录的颗粒物及可过滤或可凝结覆盖。该尾气组分与场地扬尘及存在重叠的颗粒物总量分别核对。

- 选定流：尾气排至空气的一次颗粒物 PM2.5
- 流属性/单位：质量 / kg
- 数量规则：经核实且可归属的尾气 PM2.5 质量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_direct_releases`
- 来源：`epa-moves-nonroad-reports`

尾气交换仅用于验收安装边界内的实际燃烧。若另有独立证据核实后处理产生非燃油碳或其他排放，按实际来源和计量基准单独识别后再录入。纯电工况及排除作业不计入尾气量。

## 7. 分配与共产品处理

### 分配规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_directly | tank_placement | 尽可能按工单和储罐直接归集电表时段、设备燃油、领料、分包服务及有记录的怠速或重复作业。将验收前的返工归入同一已验收事件，纠正就位后不新增服务计数。 | `ghgp-product-standard-2011` |
| share_residual_load | tank_placement | 首先按实际作业拆分共用准备或设备的负荷。无法直接拆分时，采用与资源对应的实测驱动量，例如同一用电负荷的匹配功率和运行时间，或同一设备按工况匹配的耗油量。使用时间份额前，应拆分设备和工况。针对包括范围外工单在内的全部受益作业核对驱动量及其份额。无法证明所需驱动量时，声明未解决的份额，并暂不出具完整结果。 | `ghgp-product-standard-2011` |
| retain_failed_work | tank_placement | 采用匹配期间作业组时，按相同拆分规则将同一合格交付路线中未验收、中止或失败工单的不可收回的作业负荷归入该作业组。这些作业的验收件数为零。披露相应分子贡献及异常数量。单独中止的作业或零验收件数作业组不产生归一化结果。 | `ghgp-product-standard-2011` |
| reconcile_ownership_and_fates | tank_placement | 唯一服务产出是已验收安装。客户储罐、退回库存或出租方的可复用器材、交付处理方的废物均不增加服务计件或自动产生抵扣。每件实际领用物或每一已核对的拆分部分只记录一个已验证的去向。披露研究所需的独立回收模型。 | `ghgp-product-standard-2011`; `sfi-shop-tank-installation` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_acceptance | tank_placement | 工单适用性、资产保管和验收计数 | 工单、接管检查表和验收登记 | 服务方、客户、范围及价款凭据、产权凭据、序列号或唯一罐体标识、配置、尺寸、如有则记录空罐质量、工位和既有支承、交接时间及状态、作业尝试及异常编号、验收日期、签字权限和结果 | 核对计价工单或发票、保管交接资料、与罐体标识对应的就位检查表以及首次专项签字验收。保留组内所有工单在对应期间的状态。 | item | 每个事件及每次作业尝试 | 自接管至首次验收及可归属收尾，并在数据截止时标记未完工及结转工单 | 工单和标识明确的既有工业场址、工位及场内交接点 | 每个唯一工单、储罐及工位的合格验收组合仅计一次，另外保留尝试、拒收、未完工及中止事件的数量。 | 关联价款凭据、产权或保管证据、场地检查表、首次签字验收和异常日志 |
| cp_equipment_energy | tank_placement | 场内设备使用、燃油和电力凭据 | 电表、燃油和分包作业记录 | 资产和工况、供应方、动力来源、带日期的始末读数、燃油领退存、可归属怠速时间、单列负荷、地点和供应方数据集覆盖 | 将实际计量或可追溯燃油记录与设备及工单时段核对。拆分对应的可归属充电量和供应方已纳入的用量。 | L、kWh、h | 每个相关班次或计量区间 | 包括范围内的准备、重复作业和收尾的完整匹配运行区间 | 场内交接与就位区域及相关场内设备 | 按有凭据的驱动量分配每类能源的共享区间读数，再按完全对应计数的作业组汇总可归属用量，随后归一化。 | 校准或计量精度记录、燃油或充电记录、供应方覆盖声明、区间核对 |
| cp_rigging_fuel_balance | tank_placement | 吊装燃油可归属供给、燃烧量、实测损失及尾气处理液 | 设备工况、实际来源及废物记录 | 工单和罐及设备标识、发动机与动力类型、油品等级、密度、硫含量、混合组成与碳来源、匹配油箱库存及领用量、计量燃烧量、退回及可用回收量、按去向分列的非燃烧损失、场内作业怠速及重复次数、控制状态及处理液领用、供应方边界 | 核对可归属净供应、实际燃烧及损失，排除边界外或其他工单、剩余油箱存量及可用库存。共用实测供应仅在核实物理驱动量及范围后分配，区分电动工况、共用及供应方覆盖。 | 记录的 L 或 kg、kWh 及实测工况 | 按每个来源、库存截止及匹配工况区间 | 范围匹配的启动、运行、怠速、重复及收尾阶段 | 验收安装的准备区及既有工位、实际设备和接收点 | 每参考流 | 工单及设备记录、燃料批次及计量证据、库存核对及实际损失去向、供应方覆盖 |
| cp_material_and_gear | tank_placement | 永久配件、临时防护和可复用器材 | 工单存货、设备使用及退回台账 | 物品和材质、罐体或工单标识、所有权、来源、领用和退回、毛重和皮重或单件质量、安装留存量、器材编号、使用时段、租赁归还及资本核算依据 | 用就位及收尾记录核对领用和实物状态。先分开永久新增件、一次性防护品、可复用器材和退回库存，再汇总用量。 | 固体用 kg，器材证据用 item 及 h | 每次领用、退回、使用或连接 | 匹配作业的全部领用，包括验收前重复作业及收尾 | 安装场址对应的可识别库存和器材 | 按材质计算服务方供应的净用量，逐笔核对安装留存、退回、尚存和废弃量。租赁服务、设备单列运行和分摊资本投入必须对应互不重复的覆盖。 | 领料单、称量或单件质量凭据、接收及租赁记录、供应方覆盖和资产使用日志 |
| cp_residual_fates | tank_placement | 各残余物来源和接收去向 | 废物台账、称量单和接收方记录 | 工单、材质、来源、所有权、产生与交付日期、净质量、跨期留存、去向、接收方及保管转移证明 | 以接收凭据核对场址废物和领料台账。物料仍留存时，分别记录产生和转出。 | kg | 每一废物批次或转移 | 匹配作业至收尾，追踪转移日期及留存量至核实去向 | 安装废物实际保管环节和有记录的接收点 | 按材质及去向汇总有凭据的独立转移量。核对期初与产生量、转移和期末留存，并标明上游来源的废物。 | 皮重或质量凭据、接收单据或转移联单、暂存核对及去向未知标记 |
| cp_direct_releases | tank_placement | 场内燃烧及其他排放 | 测量记录或有明确覆盖范围的因子台账 | 发动机类型、功率、型号年份及控制、设备活动与可归属燃烧量、燃油等级及混合组成、污染物形态及组分、实测质量或匹配因子来源及版本、单位、覆盖、运行状态和实际受纳介质 | 优先使用具代表性的实测质量。否则核实匹配的本地因子或模型的能源及工况基准。分物质采集，核实供应方链接清单是否已包含同一排放。 | 各物质用 kg | 每次排放或匹配设备运行区间 | 匹配运行和怠速时段，含重复作业及收尾 | 可归属的场内源和受纳介质 | 每参考流 | 实测及校准记录，或具体因子出处、基准换算及重复核查 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_first_accepted | accepted_tank_installation | N 为声明的已完成作业组内获得首次专项签字验收的合格工单、储罐和工位的唯一组合数。纠正作业、重复记录和未验收尝试均不增加件数。 | cp_order_acceptance 及适用性、异常记录 | 验收服务计数 N，单位 item | `egle-dow-tank-certification`; `kinsley-aseptic-tank-setting` |
| attribute_shared_load | 共享可归属资源 | 每项共享实测负荷的归属量等于总量乘以本作业组符合条件的实物驱动量，再除以全部受益工单相同驱动量的正数之和。核对分配份额之和与实测总量。 | cp_equipment_energy、cp_material_and_gear、拆分的工况和共享负荷驱动量 | 按交换和覆盖范围归属的 L、kWh 或 kg | `ghgp-product-standard-2011` |
| reconcile_material_fates | 配件及防护材料 | 将领用净质量与安装留存或耗用、可用退料、期末库存及有记录的废物核对，拆分来自上游与本工单领用的材料。废物产生、转移和留存分别追踪，产生量与转移量不作为两项废物负担相加。 | cp_material_and_gear 与 cp_residual_fates 的库存、连接和接收记录 | 按来源、材质及去向归属的材料耗用和废物质量 | `ghgp-product-standard-2011` |
| reconcile_rigging_fuel | rigging_diesel 与 rigging_scr_urea_solution_in | 按已识别的各能源或耗材台账，将期初库存加实际收料与期末库存、可用退回、无关分流及已实测非燃烧净损失对账。已证实的独立燃烧量与台账匹配。经实物对账后，可扣除全部已记录非燃烧分支得到燃烧量，不确定差额保留为缺口。燃料供给负荷只计实际可归属燃烧量及有凭证的可归属非燃烧净损失，另行连接实际洒漏、回收、废弃或其他损失去向。按匹配库存领用基准确定处理液净供给质量，含实际耗用及有凭证的归属净损失，排除未用存量。设备服务与独立物料投入仅计一次。 | cp_rigging_fuel_balance, cp_equipment_energy, cp_order_acceptance 与 cp_residual_fates | 场内燃烧升数、净供给及损失分别记录，处理液实际质量及未解决数量 | `epa-mobile-combustion-2023`; `manitowoc-carrydeck-def`; `ghgp-product-standard-2011` |
| derive_direct_releases | 实测或计算的直接排放 | 对各实际来源、物质及不重叠阶段，采用归属尾气实测质量，或相容的燃烧燃料量、工况时长或发动机做功乘以匹配因子。匹配负荷、启动、怠速、就位及重复作业覆盖，按相容单位只换算一次，不以额定功率单独推定做功。通过实测碳源划分或实际混合组分及各自相容因子划分化石和生物源二氧化碳，适用时核对同基准的含碳量、密度和声明单位。仅使用实测组分基准，或按核实的摩尔份额和相容的质量当量基准，结合适用摩尔质量确定 NO 与 NO₂。独立识别的其他氮氧化物分别保留，不强作两组分划分。核对硫及颗粒组分，NOx 和颗粒物总量不重复相加内含组分。直接尾气与上游燃油供给分开，避免重复引入已覆盖相同来源及阶段的供应方清单。缺少组分或时段作为缺口保留。 | reconcile_rigging_fuel、cp_equipment_energy 与 cp_direct_releases、实际燃油、发动机与工况、实测排放或兼容因子及地域 | 按受纳介质报告各物质的 kg | `epa-ghg-hub-2025`; `epa-mobile-combustion-2023`; `epa-moves-nonroad-reports`; `epa-nonroad-nox-speciation` |
| normalize_accepted_service | 整个合格作业组 | 各项可归属的交换总量，包括分配的重复作业和失败工单负荷，除以同一匹配组的 N。N 为零时无归一化结果。资源与产出使用同一工单作业组结算，未完工作结转至未来计入其验收的作业组。确定失败的工单按 `retain_failed_work` 归入匹配作业组，避免重复归属。 | N、reconcile_rigging_fuel、derive_direct_releases、匹配的直接数量和共享份额、跨期量、重复作业、异常及披露 | 每 1 item 已验收服务的每项交换量，保持各自分子单位 | `ghgp-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_verified_scope | 工单及验收 | 核实被动储罐已完成全部制造，工位既有且已预备，同一储罐由客户连续持有产权。须有可单列计价的就位作业和独立于工艺启动的储罐专项签字验收。 | 罐体标识及制造记录、工单或发票条目、作业划分记录、接管及签字验收 |
| dq_matched_attribution | 能源、材料及分母 | 使用可核实的同一作业组，完整覆盖可归属运行时段与资源直到收尾。经校准的计量、燃油体积及领料记录与同一工单和单位基准一致。披露外推、未解决作业与不兼容的供应方覆盖。 | 场址和期间列表、时间戳、计量与燃油记录、领料单、供应方覆盖信息和分配底表 |
| dq_exceptions_and_fates | 重复或失败作业、废物、可复用器材 | 记录各异常、废物转移及可复用或永久物件的状态和数量。尝试或拒收的作业不产生正产出。缺失的数量或去向须明确标记。 | 尝试记录、验收与退回单据、工单物料平衡及处理接收单 |
| dq_release_coverage | 非道路设备运行 | 提交匹配的燃油类型、工况、单位及各直接排放覆盖证据。按物质与受纳介质报告未完成的覆盖。总类因子需匹配合适的汇总流，不得改标为某个单一化学物质。 | 实测记录或适用因子记录、换算、匹配的设备日志 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_service_boundary | 工单和边界 | 无法证实合格的专项安装合同和首次签字就位记录、涉及储罐出售所致的产权变更，或无法拆分土建、主动设备安装、场外物流或调试时，判定不符合本画像。记录该项排除作业和共享数据缺口。 | `unsd-cpc3-notes-2025`; `sfi-shop-tank-installation`; `egle-dow-tank-certification` |
| validate_accepted_count | 参考数量与作业组 | 同一工单中每个唯一储罐与工位首次验收计一件服务。核对接管、重复作业、验收、失败或结转工单与分母及纳入资源是否对应。拒绝零验收数、重复验收计数，以及用罐体质量、容积、工时或费用作服务分母。 | `egle-dow-tank-certification`; `ghgp-product-standard-2011` |
| validate_atomic_exchanges | 清单及支持凭据 | 核查各项材料、能源载体、废物及排放均具有独立数量、兼容单位、有凭据的来源或去向。拒绝合并的能源或废物交换、重复链接的供应方排放、无依据的换算，以及缺失或混淆的所有权与处理证据。区分未完成覆盖、实测零值和有证据的未发生。 | `ghgp-product-standard-2011`; `epa-ghg-hub-2025`; `epa-moves-nonroad-reports` |
| validate_links_and_limits | 背景链接与适用性 | 写入原生数据库表示之前，核实流、流属性和单位的兼容性。服务流 UUID 未解决或支持属性不兼容时，即使实测计数有效，参考流的原生链接仍不完整。单独声明上游罐体、资本、进退场和下游运行的覆盖。 | `ghgp-product-standard-2011` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在工业资产或液体储存产品系统中，将安装负荷对合格已安装储罐归属一次。按研究边界另行链接储罐制造、运输、基础设施及后续系统过程。 |
| allowed_use | 适用于预制完成的地上常压被动不锈钢储罐在现有预备工业工位的安装，且罐体配置、场地通行条件、安装接口、设备组合、作业范围和地区可比。 |
| excluded_use | 产品采购或制造、一般建设、整座罐区或系统改造、主动工艺装置、压力容器、地下或现场制造的储罐、管道及控制系统安装、后续运行维护、起重设计或法规合格性判定 |
| required_metadata | 服务方及客户角色、场址与工位、期间、验收事件计数和适用条件、初始和验收配置、产权及价款凭据、实体边界、实测能源基准、纳入配件和服务、分配负荷和失败作业负荷、废物去向 |
| required_quality_disclosure | 验收记录及匹配作业组覆盖、各重要数量的出处、直接排放和废物处理完整性、缺少的交换和 UUID 链接、地理与设备代表性、共享或分包归属，以及资本、设备运输和既有场址设施的覆盖 |
| update_trigger | 储罐功能或供货状态、验收边界、工位界面或通行条件、安装设备、能源地理范围、承包职责划分、分配、废物去向或已验证流及排放凭据发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 471 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=471) | 将金属制成储罐的安装纳入本子类，并标明相邻的机械和过程控制设备安装类别。 |
| kinsley-aseptic-tank-setting | literature | [Kinsley Construction，无菌储罐吊装与就位](https://kinsleyconstruction.com/portfolio/aseptic-tank-rigging-and-setting/) | 装瓶设施内已完成的成品被动液体储罐实体就位案例。没有可迁移的单位服务用量或公开价款凭据。 |
| sfi-shop-tank-installation | literature | [Stainless Fabrication，地上储罐及工厂制造储罐安装常见问答](https://www.stainlessfab.com/faq.html) | 制造商区分成品罐供应和客户自行或委托实施的安装，管道等可属于不同作业范围。 |
| egle-dow-tank-certification | official_guidance | [密歇根州环境、大湖和能源部门，Dow Silicones 米德兰工厂储罐模块 C2，签字安装记录，第 A-8 页](https://www.michigan.gov/egle/-/media/Project/Websites/egle/Documents/Programs/MMD/Dow/Dow-Silicones/Module-C2-Tanks.pdf) | 业主签字的原始记录载有资产标识、基础就位和状况说明，用于设计证据结构，不推广案例的材质、范围或法规判据。 |
| davis-tank-placement | literature | [Davis Welding & Fabrication，不锈钢罐安装案例](https://www.davisweldandfab.com.au/portfolio-item/stainless-steel-tank-installation/) | 具名客户委托并在既有酿酒场所完成实体就位。发酵罐在本画像范围之外，仅借鉴发包、场内搬运及就位记录。 |
| ams-kvk-tank-placement | literature | [Advantage Machinery Services，KVK Koerner 罐体安装](https://www.amsrigging.com/kvk-tank-case-study) | 镀锌设施已完成的实体安装及可单独明确范围的安装报价渠道。工艺罐仅用于说明设备及活动记录。 |
| bay-county-21-60-award | official_guidance | [Bay County，不锈钢硫酸铁储罐重新招标 ITB 21-60，2021 年 9 月 21 日授标](https://www.baycountyfl.gov/bids.aspx?bidID=265) | 业主授标覆盖较宽的罐体供应、安装和系统改造合同，用以界定商业证据和须剔除的打包作业。 |
| ghgp-product-standard-2011 | standard | [世界资源研究所与世界可持续发展工商理事会，产品生命周期核算和报告标准，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 边界、可归属前景数据、完整性、共享过程拆分及实物归属。 |
| epa-ghg-hub-2025 | method_factor | [美国环保署，2025 年温室气体清单排放因子，表 2 和表 5](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | 移动燃烧二氧化碳及非道路甲烷和一氧化二氮因子的范围及单位基准示例。使用时须核实适用性。 |
| epa-mobile-combustion-2023 | official_guidance | [美国环保署，移动燃烧源直接排放指南](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf#page=5) | 第 1.3、2–4 节区分不同碳源二氧化碳、非道路活动量及实际燃烧和购入量差异，包括损失。 |
| manitowoc-carrydeck-def | handbook | [Manitowoc Shuttlelift SCD25 随车平台起重机产品指南，第 14–15 页](https://www.manitowoc.com/sites/default/files/media/divers/file/2020-09/SCD25_ProductGuide_Imperial.pdf#page=14) | 配有选择性催化还原及独立柴油尾气处理液的随车平台起重机原厂实例，不推定现场设备选择、等级、容量或耗用量。 |
| epa-nonroad-nox-speciation | official_guidance | [美国环保署，2022v2 北美排放建模平台技术支持文件](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P101HVNO.txt) | 第 3.2.3 节区分二氧化氮当量清单与实物 NO、NO₂ 及其他组分。区域模型组分比例不能作为本设备的默认拆分。 |
| epa-moves-nonroad-reports | method_factor | [美国环保署，非道路压燃发动机尾气及曲轴箱排放因子，EPA-420-R-21-021](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1013KWQ.TXT) | 第 4–9 和 11 节说明技术、工况、燃料含硫量及颗粒物粒径基准。NOx 汇总量不提供默认的 NO 或 NO₂ 组分。 |
