---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motor-vehicle-part-and-accessory-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 新制机动车被动式硬质内饰盖板代装服务

## 1. 范围与适用性

本规则适用于民用机动车专用新制被动式硬质内饰盖板模块在装车前进行有偿机械装配的回顾性生命周期评价。适用模块应是具有独立标识、完整且可直接安装的车身附件，例如装有独立安装支架的被动式中控台饰盖。客户在发料前即拥有已备妥的饰盖外壳及安装支架等全部主要部件，并在加工、首次工厂放行和实物交接期间持续拥有这些部件及装配成品。受托方在明确的车间按既有客户规格完成装配，并单独列示可识别的装配费。应用前，应从同一订单、同一配置的合同、物料清单、保管记录、放行凭证及收费单据证实上述条件。

CPC 3.0 子类 88813 应结合第 88 部门说明理解，涵盖以服务收费为基础、对其他单位拥有的物料进行的机动车零部件或附件外包制造，且服务提供方不拥有产出。本规则限定为通过实物接合得到完整车型专用车身附件的较窄路径。ISIC 第 4 版 2930 类涵盖机动车车身零部件及附件。记录成品适配车型及用途，区分装配与通用塑料加工。排除来料零件的独立成型、涂装或其他制造、通用塑料制品、自营商品销售、库存转售、仅包装或排序、完整中控台或座舱总成、仪表组合、约束装置、承载和安全系统、电机或电动控制、软件、校准、技术设计、改装、维修、整车安装和使用，以及另行提供的物流服务（`unsd-cpc3-motor-vehicle-parts-services-2025`、`unsd-isic4-motor-vehicle-parts`）。

CpK 波特霍普工厂报告记录了成品顶盖的检验、装配、包装和待发运状态，并在单独的泡沫件工序中描述了支架。本规则例示的具体支架安装配置及与之对应的客户产权和收费安排尚未得到证实。CpK 的装配服务资料说明了配合与外观检验、硬质内饰件发运及代管寄存库存的能力（`cpk-port-hope-process-2019`、`cpk-interior-assembly`）。

托莱多模具公司与克莱斯勒的研究记录了独立的仪表板项目，使用大量寄存料及部分供应商采购部件，并在主机厂整车验收后付款。对于部分定制部件合同，Motherson 向客户指定的供应商采购零件，并代表客户装配。经审计年报记载，合同净对价等于客户给出的最高采购价减去所购零件的成本。Motherson 报告其在转交装配成品前不控制成品。该报告未证实法律所有权的连续归属，也未涉及本规则所述硬质内饰盖板的具体交易。适用性和清单数量应以符合条件的生产线自身订单及场址记录为依据（`toledo-chrysler-supply-chain-2009`、`motherson-assembly-revenue-2025`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motor-vehicle-part-and-accessory-manufacturing-services |
| classification_refs | CPC 3.0 88813，限于可安装且由客户拥有的被动式机动车内饰盖板的有偿首次装配 |
| covered_products | 用客供已备妥主要零件在装车前有偿机械装配新的专用硬质饰盖模块 |
| excluded_products | 受托方自营销售、通用塑料加工或独立表面处理、未组装套件、完整座舱或中控台总成、电动或安全功能、工程设计、改装、维修和装车 |
| representative_product | 由有标识的装饰盖板和安装支架组成，按规定配置相配机械紧固件的新制被动式中控台饰盖模块 |
| production_route | 客供料分隔接收及发放、机械装配、按需开展同订单返工、配合及外观检验、首次工厂放行并交接 |
| market_state | 客户所有成品在工厂首次接受放行并交接时确认完成的有偿装配服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对一件新制机动车被动式内饰盖板模块完成代装 |
| How much | 1 件已验收的装配服务 |
| How well | 按已确认零件及图样版本放行，所需机械部件齐全，并有装配、配合与表面状态检验记录 |
| How long or cycle | 匹配订单批次内的一次工厂服务周期，自接收入库至首次验收放行及交接 |
| reference_flow_link | `trim_cover_assembly_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新制机动车被动式内饰盖板代装服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 客户和受托方角色, 合同及单列的装配费项目, 收料及加工全过程和放行时的所有权, 适配车型和零件号及图样和物料清单版本, 场址和产线, 批次日期及订单号和批号, 首次验收与交接凭据以及返工和残余物责任 |

实物件数及交接记入客户物料台账。每件首次验收的模块代表一件服务。质量、费用、零件数量、工时及返工次数不得折算为服务件数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_first_release` | 服务输出和保管交接 | 件数 | item | 用序列号或有签认且不重叠的批次数量，统计已结批次中首次验收的唯一模块。返工后验收的模块只计一次。排除待处置、未完工或判废件、对既已放行工作的更换补交，以及重复的发运或收费记录。 |
| `measure_stock_and_residuals` | 主要零件、紧固件、交接件、废物和期末库存 | 按交换使用件数或质量 | item, kg | 按零件号和版本核对件数。称量时使用经校准的设备并扣除皮重，记录实测净质量。无法逐件称量时使用同版本的匹配样本并披露不确定性。按规格保留件数，按实际分离的材料类别保留质量，用于平衡核对。 |
| `meter_line_electricity` | 装配单元及可归属的场址辅助用电 | 能量 | kWh, MJ | 记录实测 kWh，需要时按 1 kWh = 3.6 MJ 换算。识别计量层级和期间，各实物投入只计一次。场内空压站用电仅在服务该批次且未由产线电表覆盖时分配计入。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户所有、标识明确且可直接装配的饰盖外壳和安装支架验收入受托方保管，并有订单、权属和批次记录 |
| starting_condition_role | 由外部单位拥有的备妥零件进入场内装配服务前景 |
| product_classification_scope | 被动式专用饰盖成品在有记录的工厂验收及保管交接关口完成首次有偿装配 |
| recursive_input_rule | 追溯场内隔离、改流、返工和复验等流转至原批次，汇总清单时抵销内部流转。实际跨边界交接单列记录。 |
| upstream_dataset_requirement | 场址能源、受托方所有的辅助材料和可归属处理各关联一次。客户产品系统独立关联来料制造和交接后活动，按匹配批次接入本服务，并披露任一侧已关联的共用材料。 |
| disclosure | 记录实际场址及日期、配置、入厂与放行事件、能源计量、共用负荷分配、物料核对、返工、残余物去向责任及证据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_ownership_and_fee` | 合同和实物交接关口 | 核实各主要部件和装配成品始终由受托方以外的单位拥有，并将可单独识别的加工费与同一订单关联。指定材料、客户所有的模具或净额收入均不能独立证明持续的客户所有权。排除购销及替换批次。 | `unsd-cpc3-motor-vehicle-parts-services-2025`；`motherson-assembly-revenue-2025` |
| `boundary_workshop_activity` | 场址前景作业 | 纳入相匹配批次可归属的收料、暂存、装配备料、机械接合、场内搬运、检验、放行前返工、交接必要包装和残余物处理。上游成型、通用加工、独立场外配送和主机厂装车均在装配边界之外。 | `cpk-port-hope-process-2019`；`cpk-interior-assembly`；`unsd-isic4-motor-vehicle-parts` |
| `boundary_documented_release` | 首次验收的模块 | 以范围内工厂放行验收和有凭证的实物交接完成服务。客户后续确认仅在能识别同一放行批次时作为佐证。主机厂整车终检或开票不得作为第二件服务，且不会扩大本规则过程边界。 | `cpk-port-hope-process-2019`；`toledo-chrysler-supply-chain-2009` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `trim_custody` | 客供部件入库与保管 | required | 所有适用批次 | 订单、零件、批次、权属、件数与移交 | 1 件参考流 |
| `trim_assembly` | 饰盖接合与放行前返工 | required | 所有适用批次 | 装配作业、能源与辅助部件 | 1 件参考流 |
| `trim_release` | 检验、放行与残余物去向 | required | 所有适用批次 | 首次验收、保管交接及实际去向 | 1 件参考流 |

有凭证时使用清单卡所示具体交换。其他金属紧固件、独立包装材料、送处理残余物及已确认的基本流释放，应按实际流分别记录。按受托方的残余物责任范围保留运输和处理凭证。场内压缩空气属于内部公用介质。用凭证记录实际未发生的交换，并明确标注尚未核实或未计量的活动。

### 过程：客供部件入库与保管（`trim_custody`）

#### 输入

##### 产品流

###### 已备妥的硬质饰盖外壳（`cover_shell_in`）

按发料记录登记客户所有的装饰外壳、零件号及版本、批次和来料状态，并核对退回、装入成品、待处置及报废数量。

- 选定流：已备妥的硬质饰盖外壳
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cpk-interior-assembly`

###### 已备妥的饰盖安装支架（`cover_retainer_in`）

登记同一模块配置单独发放的客供安装支架，并将保管记录与零件标识和物料清单核对。

- 选定流：已备妥的饰盖安装支架
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cpk-interior-assembly`

#### 输出

##### 产品流

###### 退回的未用硬质饰盖外壳（`unused_cover_shell_return`）

仅记录有签收凭证且实际退回的合格未用外壳，在厂待用数量留在库存账内。

- 选定流：退回的未用硬质饰盖外壳
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motor-vehicle-parts-services-2025`

###### 退回的未用饰盖安装支架（`unused_cover_retainer_return`）

按零件号、批次和版本登记实际退回的合格未用安装支架，并与不合格件分开记录。

- 选定流：退回的未用饰盖安装支架
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motor-vehicle-parts-services-2025`

### 过程：饰盖接合与放行前返工（`trim_assembly`）

#### 输入

##### 产品流

###### 钢制饰盖卡扣（`steel_retaining_clip_in`）

如使用钢制卡扣，每个交换只记录一个发料规格，并核对装入数量、经批准的返工领料、未用退回和废弃数量。区分客供卡扣和采购卡扣。

- 选定流：钢制饰盖卡扣
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cpk-interior-assembly`

###### 电网电力（`grid_electricity_in`）

使用匹配订单对应的装配单元及车间辅助用电量，登记电压、电力市场地域和计量边界。核对空压机用电，厂内压缩空气不另作外购投入。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

### 过程：检验、放行与残余物去向（`trim_release`）

#### 输入

##### 产品流

###### 瓦楞纸板运输箱（`corrugated_box_in`）

如工厂交接使用新运输箱，记录实际购入或发放数量。可周转搬运器具及其他材料规格应单独核算。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cpk-port-hope-process-2019`

#### 输出

##### 产品流

###### 新制机动车被动式内饰盖板代装服务（`trim_cover_assembly_service_out`）

每个唯一且完整验收的饰盖对应一件服务。将计数与同一订单的工厂交接记录及可辨识加工费项目关联。

- 选定流：新制机动车被动式内饰盖板代装服务
- 流属性/单位：件数 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motor-vehicle-parts-services-2025`

###### 已验收被动式内饰盖板模块（`accepted_cover_custody_out`）

按放行零件标识登记客户所有的实物交接。用作保管交接记录，或在关联客户模型中用作实物流转，避免重复计入商品销售及环境负荷。

- 选定流：已验收被动式内饰盖板模块
- 流属性/单位：件数 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cpk-port-hope-process-2019`

##### 废物流

###### 废弃聚丙烯硬质饰盖外壳（`rejected_cover_shell_waste`）

仅将已确认、已分离且实际废弃的聚丙烯外壳纳入本行，并记录接收方、实际去向及权属。其他聚合物分行记录。

- 选定流：废弃聚丙烯硬质饰盖外壳
- 流属性/单位：质量 / kg
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`cpk-port-hope-process-2019`

###### 废弃钢制饰盖卡扣（`rejected_steel_clip_waste`）

对分类收集的不可用钢制卡扣，使用实测净质量和实际处理凭证。可复用交接件另行记录。

- 选定流：废弃钢制饰盖卡扣
- 流属性/单位：质量 / kg
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

###### 废弃的完整被动式饰盖模块（`rejected_intact_cover_waste`）

仅在不合格完整模块未经拆分且实际送去处理时使用。其构成部件质量不得再次计作分离废物。

- 选定流：废弃的完整被动式饰盖模块
- 流属性/单位：质量 / kg
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_and_shared_loads` | 电力、场址共用辅助设施及多个订单 | 专用作业直接追溯至订单。先拆分无关生产和共用仪表的支路。余下共用实测负荷按经校准的事件读数或匹配的运行时长与实测功率等物理依据分配。仅对已证明负荷可比的作业按运行时间分配，并对所有使用方平衡核对，披露未分配份额及原因。单凭加工费比例或物品质量不能分配用电。 | `eu-pef-method-2021`；`cpk-interior-assembly` |
| `attribute_rework_and_residuals` | 返工件、不合格件及物料去向 | 匹配批次的分子包含可归属返工、重复检验及未放行判废件。返工后验收的模块在首次放行时只计一次。区分退回复用、废料回收、实际处理和去向未核实的物料，保留各移交事项的责任记录。回收或再生料声明应遵循研究既定规则，具有可追溯凭证且不重复计入收益。 | `eu-pef-method-2021`；`cpk-port-hope-process-2019` |
| `keep_customer_article_in_custody` | 购买的服务及交还的客户财产 | 以一件验收的装配服务为参考输出。客户物料和已验收模块实物记入关联的保管台账。客户产品模型仅关联该实物移交一次，不能仅因有交接记录即分配共产品负荷或重复关联上游。 | `unsd-cpc3-motor-vehicle-parts-services-2025`；`eu-pef-method-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_title` | `trim_custody` | 合同范围及所有权 | 合同与保管台账 | 合同引用、订单、费用项目、客户和受托方、各期权属、零件版本、保管事件 | 查阅签署合同，保留与同订单发料、收费和交接凭证的关联字段 | 记录 | 每订单及每次权属变更 | 首次发料前至最终交接 | 一个装配场址和一份符合条件的合同 | 逐订单追溯所有权和服务费用 | 已签署条款、物料清单、领退料记录及匹配的费用项目 |
| `cp_customer_material` | `trim_custody` | 实体物料及库存 | 零件收发存及质量台账 | 零件号、权属、批号、版本、期初、收发料、装入件、退货、判废、期末、称量设备、皮重 | 按零件及批次核对保管与生产，按实际设计与材料清点或用校准净重 | item, kg | 每次流转及期初和期末截点 | 与同一已结放行批次匹配并关联库存调整 | 已识别的入库、存储和装配场址 | 对各规格核对件数，核对可测得的相应质量 | 称量校准或点数控制依据、保管清点结果及来源记录 |
| `cp_line_power` | `trim_assembly` | 场址设备及辅助用电 | 仪表与活动台账 | 时间、仪表及上级表标识、原始单位、产线和订单号、待机和运行时段、实测功率、辅助负荷 | 记录直接用电增量，按物理依据分配共用负荷，并与上级表的实测总量守恒核对 | kWh, MJ | 每班或能区分订单的更细粒度 | 同一观测批次及相应计量时段 | 匹配产线及已识别的共用支路 | 对每参考流合计直接用电与分配的共用负荷 | 供电和仪表记录、分配依据、不确定性及未分配份额 |
| `cp_rework_and_fate` | `trim_release` | 返工及残余物移交 | 不合格事件和去向台账 | 批次或序列号、缺陷、返工、工装使用、结果、净质量、废物材质、保管责任、接收方及处理 | 追踪原状态及变更，分别将废弃物料及未用客户财产与交接或处理凭证匹配 | 记录, kg | 每次事件及每个出场批次 | 批次至确认放行，按需关联下游处理佐证 | 一个场址和可归属的接收运输方或处理方 | 保留唯一事件数量，并按每参考流区分实际去向 | 不合格台账、批准放行、移交或处理凭证及称量记录 |
| `cp_first_gate_release` | `trim_release` | 参考计数 | 首次放行和验收台账 | 唯一序列号或签认批次、明确配置、订单、验收时间、放行状态、去向、交接和收费凭证 | 将工厂首次验收放行与实物交接关联，去除重复检验、开票及运输事件 | item | 每个放行件或不重叠批次 | 起止日期匹配的已结批次 | 确定的装配场址及工厂交接处 | 统计首次验收的唯一服务件数 | 签署或受控电子验收凭证与保管交接单 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | `trim_cover_assembly_service_out` | N 为匹配订单批次中首次验收并实物交接的唯一完整模块数量。要求 N 大于零。返工后首次满足条件的模块只计一次。 | `cp_first_gate_release`, `cp_order_title`, `cp_rework_and_fate` | 验收服务件数 N | `unsd-cpc3-motor-vehicle-parts-services-2025`；`cpk-port-hope-process-2019` |
| `calc_custody_balance` | 实物保管数量与残余物平衡 | 对各已确认零件规格，将期初加外部来料与装入数量、未用外退、废弃、期末及有依据的其他转移核对。抵销内部分发与退回。将返工及换件追溯至来源批次，在接受批次前报告尚存差异。 | `cp_customer_material`, `cp_rework_and_fate`, `cp_first_gate_release` | 核对后的物料数量及尚未解决差异记录 | `cpk-interior-assembly`；`eu-pef-method-2021` |
| `calc_power_per_service` | `grid_electricity_in` | 以归属的直接及共用 kWh 之和除以匹配的验收服务件数 N。按计量上下级边界将共用负荷只计一次。仅当同一流改用 MJ 表示时将所得 kWh 乘以 3.6。 | `cp_line_power`, `cp_first_gate_release` | 每参考流 kWh 或其等效的每参考流 MJ | `eu-pef-method-2021` |
| `calc_exchange_per_service` | 实际观察到的辅助物料及残余物转移 | 将各有记录的交换归属数量除以同一个正值 N。保留各行单位、组成和去向，归属分子包含失败加工及返工。 | `cp_customer_material`, `cp_rework_and_fate`, `cp_first_gate_release` | 每参考流有记录的各原子交换量 | `eu-pef-method-2021`；`cpk-port-hope-process-2019` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_and_title` | 批次内全部订单 | 同一订单必须能证明是可安装的专用被动模块，且证明主要零件及成品产权、单列服务费及真实首次工厂放行，否则不适用。 | 合同及费用项目、发布的物料清单及适配车型、签认的批次及交接凭证 |
| `dq_time_and_site_match` | 参考计数和清单 | 对齐订单、日期、场址、产线、版本、库存边界及仪表计量。明确偏差、校准读数、采用的场址容差和任何未解决期间。 | 台账对应关系、带日期的放行记录、称量和仪表记录 |
| `dq_fates_and_gaps` | 退回、残余物、辅助作业及数据缺口 | 核实各实际物料及去向。解释未发生事项、未计量作业、不确定性及所用背景代理。公开案例无可用于本服务的归属默认量。 | 退回和废物凭证、采集台账、代理元数据及质量评价 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_gate_and_fee` | 适用性 | 核验单一有凭证的专用配置、外部单位对主要零件与成品的产权、与订单关联的独立费用，以及完整模块的首次放行。产权或放行凭证缺失或矛盾时，按本规则作无法判定处理。 | `unsd-cpc3-motor-vehicle-parts-services-2025`；`unsd-isic4-motor-vehicle-parts`；`cpk-port-hope-process-2019` |
| `validate_service_denominator` | 功能单位及过程参考 | 验证唯一正值数值参考为 1 件，并连至唯一服务输出行。以工厂交接证据复算验收数，核对各分子使用同一批次，确认判废、另行开票或后续装车的部件未额外形成服务件数。 | `cpk-interior-assembly`；`toledo-chrysler-supply-chain-2009` |
| `validate_custody_and_meter_balance` | 清单、质量及凭证 | 核对零件批次、去向及关联的完整产品模型，检验物料和计量分配在有记录的测量容差内闭合，解决或披露不匹配事件。拒绝负交换量或无依据的收益，明确披露实质性缺项。 | `cpk-port-hope-process-2019`；`eu-pef-method-2021` |
| `validate_claims_and_native_links` | 报告数据集与机器可读关联 | 报告哪些校验有实际证据，哪些仍不完整。原生数据集关联须使用经独立核实且相容的服务及交换标识。区分实际范围、数量、公开工序例证以及安全或性能声明。 | `unsd-isic4-motor-vehicle-parts`；`eu-pef-method-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 工厂关口每件首次验收的被动式饰盖模块所对应的场址特定装配服务前景 |
| downstream_use | 与客户产品系统的匹配批次关联一次，产品系统自行关联物料生产及下游阶段 |
| allowed_use | 回顾性服务清单及在饰盖规格、范围和关口等效条件下的一致性比较 |
| excluded_use | 完整产品足迹、受托方自有部件销售、改装、整车边界、技术操作指南、性能或安全认证，以及以外部代理件数填充的情景 |
| required_metadata | 法定所有者及装配费凭证、适配与实物定义、图样和物料清单版本、场址、时段、放行及交接记录、计量边界、分配及实际残余物去向 |
| required_quality_disclosure | 缺失的原生标识、已确认未发生事项、清单及计量缺口、质量与不确定性、凭证限制及处理假设 |
| update_trigger | 所有权或收费结构、适配车型、模块规格、装配技术、放行关口、计量、材料或处理路径发生改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-motor-vehicle-parts-services-2025` | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，第 473、484 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484) | 制造服务分类、实物投入与产出所有权及服务收费 |
| `unsd-isic4-motor-vehicle-parts` | official_guidance | [联合国统计司 ISIC 第 4 版 2930 类说明](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2930) | 机动车专用零部件和车身附件的活动边界，排除通用塑料加工及维修 |
| `cpk-port-hope-process-2019` | literature | [RWDI 为 CpK 编制的 2018 年 NPRI/GHG 报告，2019 年，附录 C1，PDF 第 34 页，步骤 4.1a、5.1a](https://cpkip.com/wp-content/uploads/2019/07/190528-CpK-Port-Hope-NPRI-GHG-Report_2018-RWDI-1901947.pdf#page=34) | 顶盖检验、装配及待发运状态，以及过程残余物分类。支架安装配置和商业条款尚未得到证实。 |
| `cpk-interior-assembly` | literature | [CpK 内饰产品公司装配资料，装配能力及出厂物流](https://cpkip.com/vehicle-interior-products/sequenced-assembly/) | 装配检验、代管寄存物料能力及内饰模块发运的直接说明 |
| `toledo-chrysler-supply-chain-2009` | literature | [Vonderembse 和 Dobrzykowski，克莱斯勒托莱多供应商园，2009 年，第 13—15 页，全文存档](https://www.jeepgladiatorforum.com/forum/attachments/autosupplychaincase10_30_09-final-pdf.88643/) | 独立具名的仪表板项目，佐证实际寄存料、零件装配、交付接受及后续付款 |
| `motherson-assembly-revenue-2025` | literature | [Samvardhana Motherson 汽车系统集团 2024—25 财年年报，印刷页码第 74—75 页](https://www.motherson.com/storage/annual-report/2024-25/SAMIL-Subsidiaries/Samvardhana_Motherson_Automotive_Systems_Group_BV_Annual_Report.pdf#page=75) | Motherson 自行采购客户指定供应商的零件并装配，以及相应合同的净对价与转交前的控制情况 |
| `eu-pef-method-2021` | method_factor | [欧盟委员会建议（EU）2021/2279 附件 I，产品环境足迹方法](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | 清单质量、实物拆分与分配及生命末端核算框架 |
