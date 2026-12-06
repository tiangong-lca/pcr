---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-pump-compressor-tap-and-valve-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有工艺水蝶阀的电动总成首次委托装配服务

## 1. 范围与适用性

本规则适用于普通民用工艺水用途的独立蝶阀总成首次车间装配服务，装配服务单独收费。客户提供可按序列号或批次识别的全新不带执行器的蝶阀，并在主要实物投入、在制品和成品阶段持续拥有实物所有权。新制总成采用常规非联网电动执行器，经有记录的工厂功能检验后，由客户或合同授权的客户代表首次验收，随后交还客户。若协议明确执行器或其他单独记录投入的产权及其并入客户所有总成时的转移，受托方可以采购这些投入。应单列该工单的加工费，并保留发票或具有同等效力的收费和结算凭证。保管记录、基础阀采购价格和承运交接单均不足以证明所有权、加工收费或验收。

排除已使用或已装有执行器的阀门改造、大修、维修或自动化，受托方自有货物或散装零部件销售，仅加工单个部件，单独检验、单独签约的设计服务、编程及联网集成、现场安装和调试。液压与气压动力传动设备、泵、压缩机、发动机阀以及用于危险或专用安全工况的阀门均超出本路线。本方法回顾性核算实际工厂活动和环境流，不规定产品运行参数或工厂装配、检验参数。

Actuation Valve 的商业服务公开说明客户寄送已拥有的阀门，供应商提供固定报价，并交还附有工厂检验记录的装配成品。其蝶阀专页确认可装配全新阀、可选电动型以及可交付整套成品。对每个实际研究工单，仍应核实民用工艺水用途、非联网设备、单独收费、持续所有权和首次客户验收。CBE+ 的已实施案例另行佐证了实物由客户提供的阀门部件加工，其范围止于部件。

## 2. 产品类别识别

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-pump-compressor-tap-and-valve-manufacturing-services |
| classification_refs | CPC 3.0 子类 88763，其他泵、压缩机、龙头和阀门制造服务。第 88 分部明确投入所有权、产出所有权及按加工费计价的条件。ISIC 第 4 修订版 2813 类涵盖工业龙头和阀门，排除液压传动设备。此装配服务范围窄于该子类。 |
| covered_products | 以客户自有且未装执行器的全新蝶阀为主要实物投入，首次在工厂装配一种声明构型的普通民用工艺水用非联网电动蝶阀，单独收取服务费，至首次有记录的所有者验收。 |
| excluded_products | 受托方自有的整阀商品、零散执行器销售、更广子类中的其他泵和阀、第 88762 子类流体动力设备制造服务、旧阀服务、单独销售的工厂检验和下游安装。 |
| representative_product | 一套民用工艺水电动蝶阀成品包对应的首次验收委托装配服务。 |
| production_route | 领用符合条件的基础阀和分别追踪的组件，在受托车间装配，记录工厂功能检验，在所有者首次验收时放行。 |
| market_state | 全新装配成品在工厂门通过验收，放行待所有者提取，或继续为其保管。 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 将客户自有的全新不带执行器蝶阀首次在工厂委托装配成适用于民用工艺水用途的独立非联网电动总成。 |
| How much | 1 件已验收装配服务，以一套具有唯一标识的合格成品阀门总成计。 |
| How well | 已声明的成品构型符合工单，并有与其成品标识关联的工厂功能检验和首次所有者验收。 |
| How long or cycle | 从有记录的领用到首次所有者验收的一个加工周期，包括应归属的放行前返工和复检。 |
| reference_flow_link | `accepted_assembly_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | 已验收客户自有工艺水电动蝶阀的首次有偿装配服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | 工单及单独加工费记录; 基础阀、在制品和成品产权; 受托场址及队列起止日期; 全新基础阀标识及批次和成品总成标识; 声明的阀门构型与普通民用工艺水用途; 执行器类型及非联网状态; 工厂检验依据和唯一首次所有者验收标识; 保管或放行状态; 公用工程分配与试验介质去向; 上游实物交接接口 |

在数据集元数据、关联工单与验收记录或参考交换注释中声明各项限定信息。声明的参考对象为装配服务，客户所有的已验收总成通过单独交换和台账记录其实体交还。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `meas_accept_count` | 首次验收的装配服务 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 在同一队列内按唯一成品总成标识仅统计一次首次所有者验收。将一个基础阀标识与成品、各次作业和一个验收标识核对。已验收件数不包括未验收检验件、拒收件、重复检验或发运记录以及未领用库存和在制品库存条目。 |
| `meas_electricity` | 装配和检验购入电力 | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留原始电表单位，记录换算关系 1 kWh = 3.6 MJ。归一化前披露计量增量、区间及采用的分配。 |
| `meas_water` | 工厂实际试验用水交接及存量 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | m3 | 按同一体积基准记录期初和期末存量、外部补水及实际离开边界的水量。读数单位为 L 时除以 1000 L/m3。内部循环通量单独记录。 |
| `meas_residual_mass` | 实际进入废物处理的固体 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 针对实际废物流记录可追溯的皮重和净重，保留现场称量依据及可归属的工单范围。质量计量与件数对账分开。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 向工厂工单发放已记录标识和所有权的客户自有全新不带执行器蝶阀，所需新发放组件独立追踪。 |
| starting_condition_role | 转换服务的起始实物投入和相应保管接口。收货及未领用的客户库存不计入生产数量。 |
| product_classification_scope | 一种普通民用工艺水构型的非联网电动蝶阀，覆盖首次委托车间装配和已记录的功能检验，止于首次所有者验收。 |
| recursive_input_rule | 止于领用状态的基础阀和另行取得的投入。所有可归属的验收前作业及台架水内循环均留在受托方边界内，并保留母件标识。 |
| upstream_dataset_requirement | 按实际交付状态连接受托方投入与公用工程，并仅连接一次实际废物处理。在整阀产品模型中，按领用状态连接基础阀和客户提供的其他部件的上游生产一次，包括其消耗和损失份额。在整阀模型中另行记录工厂门外物流。 |
| disclosure | 声明服务和实物接口、所有权与收费依据、配对队列与验收门、计量和分配、厂门外活动、各去向的水量平衡、实际残余去向、覆盖及未知项。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `bound_order` | 工单纳入条件 | 将签署工单与可归属收费凭证关联到同一成品的实物领用、在制品和首次所有者验收。核实整个服务期内基础阀及总成的法定所有权。所有权、收费或验收依据未落实时，该工单暂不纳入合格队列。 | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service` |
| `bound_gate` | 工厂前景过程 | 纳入内部搬运、装配和相关检验、放行前返工与复检，以及厂门内公用工程、耗材和至交接点的厂内残余处理。止于首次所有者验收且可交还的时点。外部运输、验收后施加的包装、现场调试、使用及报废均在服务边界之外。 | `actuation-valve-owner-service`, `actuation-valve-butterfly` |
| `bound_owner_interface` | 实物连接 | 按状态与所有权分别以毛流记录客户发放和实物交还。在服务足迹中将客户投入列为实物接口，其上游产品负荷在整阀足迹中以相应上游清单衔接，包括损失份额，每项加工和受托方采购投入均只计一次。 | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service`, `cbeplus-valve-component-custody` |
| `bound_actual_exchanges` | 实际资源和前景排放 | 筛查采购、公用工程、单项耗材及去向。独立记录每项跨越场址边界的交换，按证据补充具体燃料、气体、洗涤剂、包装材料及直接排放。区分有证据的缺失、正向观察及未知。按污染物及受纳介质识别直接排放，不从废物转移或回用水推定排放。 | `actuation-valve-butterfly` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `first_butterfly_assembly` | 电动蝶阀工厂首次装配与验收 | required | 同一受托场址及构型的合规工单，有偿加工凭证齐备 | 领用至首次所有者验收，包括可归属返工和检验资源 | 1 item 已验收装配服务 |

### 过程：电动蝶阀工厂首次装配与验收（`first_butterfly_assembly`）

以单一场址、单一声明构型和固定报告时段界定队列。纳入该时段内首次获所有者验收的工单，以及同一时段内相同范围中最终拒收并结单的工单。已结工单带入此前实测的活动量，尚未结单的工单及其活动保留在在制账内，已在更早时段验收的成品即使本期提货也予以排除。各分子与此队列配对并依第 8 节计算。以零建模时须有该流未发生的证据。

#### 输入

##### 产品流


###### 客户领用的全新不带执行器蝶阀（`issued_bare_butterfly_valve`）

将每件领用实物和其所有者关联至库存及工单标识，并另记未用退件。

- 选定流：客户领用的全新不带执行器蝶阀
- 流属性/单位：物品数量 / item
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-owner-service

###### 全新非联网电动阀门执行器（`issued_electric_actuator`）

记录执行器标识和发放方，包括替换件。区分受托方采购与客户发放，以便上游核算。

- 选定流：全新非联网电动阀门执行器
- 流属性/单位：物品数量 / item
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

###### 阀门执行器安装支架（`issued_mounting_bracket`）

使用单独领用的支架时记录其用量。单独领用的各类紧固件分别筛查并另列流。

- 选定流：阀门执行器安装支架
- 流属性/单位：物品数量 / item
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

###### 阀门执行器传动联接件（`issued_drive_coupling`）

按批次记录独立领用的联接件。已随发放部件核算的内置联接件不再计入。

- 选定流：阀门执行器传动联接件
- 流属性/单位：物品数量 / item
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

###### 外购电网电力（`purchased_electricity`）

归属装配和检验的实际电量，包括符合条件的重复场次。保留电网地区、计量来源和时段。

- 选定流：外购电网电力
- 流属性/单位：净热值 / MJ
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

###### 工厂检验用公用系统供应的新水（`fresh_test_water`）

实际用水时，只核算供水表或经佐证储槽台账记录的外部补水。其他来源另行列明。

- 选定流：工厂检验用公用系统供应的新水
- 流属性/单位：体积 / m3
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收客户自有工艺水电动蝶阀的首次有偿装配服务（`accepted_assembly_service`）

完整合格成品首次获所有者验收时计入该服务。后续检验或保管交接均不增加数量。

- 选定流：已验收客户自有工艺水电动蝶阀的首次有偿装配服务
- 流属性/单位：物品数量 / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-division88-88763, actuation-valve-owner-service, actuation-valve-butterfly

###### 已验收工艺水电动蝶阀总成（`accepted_valve_transfer`）

统计放行给所有者或有记录地为其保管的已验收成品，与首次验收关联，并只记录一次实物交接。

- 选定流：已验收工艺水电动蝶阀总成
- 流属性/单位：物品数量 / item
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-owner-service, actuation-valve-butterfly

###### 退回的未用全新不带执行器蝶阀（`returned_unused_base_valve`）

记录已领用但未用即退的库存。其他未用组件单独记录，与工单无关的库存不纳入队列。

- 选定流：退回的未用全新不带执行器蝶阀
- 流属性/单位：物品数量 / item
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-owner-service

###### 退还所有者的拒收电动蝶阀总成（`returned_rejected_valve_package`）

统计已退还所有者的可识别拒收总成。隔离件在处置前仍为库存，拒收退回不计合格装配服务。

- 选定流：退还所有者的拒收电动蝶阀总成
- 流属性/单位：物品数量 / item
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-owner-service

##### 废物流

###### 废弃的不带执行器蝶阀（`discarded_bare_butterfly_valve`）

记录实测净质量及实际处理方式。暂存或可退回库存排除。其他废弃组件和整套废弃总成分别列流。

- 选定流：废弃的不带执行器蝶阀
- 流属性/单位：质量 / kg
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-owner-service, cbeplus-valve-component-custody

###### 转入污水管网处理的阀门检验废水（`inspection_wastewater_sewer`）

去向为污水管网处理系统时报告实际交接体积，外部处理交接不计作直接排放。

- 选定流：转入污水管网处理的阀门检验废水
- 流属性/单位：体积 / m3
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

###### 收集后外运处理的阀门检验废水（`inspection_wastewater_offsite`）

使用交接凭证所载实际收集量，保留去向证据，并避免将同一体积再计入污水管网。

- 选定流：收集后外运处理的阀门检验废水
- 流属性/单位：体积 / m3
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

##### 基本流

###### 试验用水蒸发进入空气的水蒸气（`test_water_vapor_air`）

仅记录有证据的空气蒸发损失，保留测量或估算方法及不确定性。以记录的源水密度换算液态等效体积。仅有平衡差额不足以证明蒸发。

- 选定流：试验用水蒸发进入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：配对已结队列归属的交换总量除以 N。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：actuation-valve-butterfly

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `alloc_direct` | 工单专用批次与公用工程读数 | 按工单分拆过程，将独立计量电力、领用件、可识别的检验场次和残余直接归属。加工费用于判定服务是否适用；共用环境量不得按其分配。 | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service` |
| `alloc_shared` | 台架或车间共用量 | 共用电力按经电表或测量取得的平均负荷加权设备实际运行时间分配。共用试验补水按计量取水量或有实测佐证的单次用水需求分配。分配池包括同一计量区间内包括其他工单在内的全部使用场次。反复循环的水量不能作为外部补水的分配依据。将所分配的量与实际总表读数核对，无法单列的重要份额应披露。 | `actuation-valve-butterfly` |
| `alloc_rework` | 失败作业、库存与实物退回 | 纳入合格已结队列内各工单在验收前实际发生的失败作业及替换组件，包括相同工艺路线和报告范围内最终被拒收的已结工单。后者只有在后续首次通过验收时才计一个合格件。未结库存及其数量单列，待结单后处理。分别追踪未用退料、拒收退件与废弃残余。 | `actuation-valve-owner-service`, `cbeplus-valve-component-custody` |
| `alloc_transfer` | 客户所有总成与废物 | 将客户实物退回按保管交接记录，不分派共产品份额。分别记录实际回收或处置的废弃物，披露研究中有证据的外部回收处理方式，不套用默认回收抵扣。处理负荷只核算一次。 | `unsd-cpc3-division88-88763`, `cbeplus-valve-component-custody` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_accept` | `first_butterfly_assembly` | 计数与适用性 | 工单和验收登记 | 工单及加工费编号；领用和放行产权方；基础阀和成品标识；检验与作业编号；结果；验收编号、时间和签字人；放行或暂存状态 | 关联已签工单、发票或收费证据、收领用单、工厂检验和所有者或其授权代表验收。以工单和库存记录核实新件、非联网及民用工艺水用途。 | item | 每个工单、检验与放行事件 | 所声明首次验收队列及队列内已结拒收工单，从领用到结单 | 一个受托工厂和声明构型 | 每个成品标识只纳入首次合格放行。N 仅统计唯一的已验收总成。 | 与同一序列号或序列号与批号链关联的授权、协议及检验报告 |
| `cp_custody` | `first_butterfly_assembly` | 实物、库存与残余 | 领用、库存与交接台账 | 批次；部件与所有者；领用量；作业标识；新增或替换件；验收或拒收；期初与期末在制品；退回或丢弃量和接收方；称量时记录皮重与净质量 | 关联领料单与分项物料清单至工单。分别记录验收、未启用或未使用、暂存、拒收及丢弃状态。用收货或处理凭证核对交接。 | item 和 kg 分别建账 | 每次转移和报告期末 | 相同已结队列并单列未结余额 | 同一车间与实物交接点 | 按物品和所有者对账，将配对队列总量除以 N，保留原始量和各自单位。 | 部件标识、废物称量的校准证据、匹配的交接凭证及去向 |
| `cp_electricity` | `first_butterfly_assembly` | 装配及检验用电 | 电表及设备活动台账 | 表号和计量区间；读数与单位；设备及工单或场次；活动时长；实测负荷；分配池内全部用户 | 优先分表计量。若共表，则读取现场电表和实测设备负荷，并关联活动记录。 | kWh 和 MJ | 每个工单、场次或共表区间 | 归属于配对队列的计量区间，包括重复检验 | 同一场址和声明的计量边界 | 直接及分配所得的特定工单增量合计、换算成 MJ，再除以 N。 | 校准、计量边界及分配总和对账 |
| `cp_media` | `first_butterfly_assembly` | 检验新水、回用与损失 | 试验介质台账和处理记录 | 介质；来源；检验场次；期初与期末储量；补水；循环量；实际入污水管网及其他转移量；记录的蒸发或夹带；接收方与日期 | 使用水表或可追溯储槽读数记录实际介质并核查体积平衡。测量各去向或说明估算依据。无水检验独立记录，其他介质各列为单独的流。 | m3 | 每次检验场次及储槽或水表区间 | 可归属该队列的检验场次及相应储槽平衡 | 实际台架储槽和厂内对外交接点 | 分别汇总同一队列的补水和去向净量，各除以 N。内部循环单列。 | 水表校准或储槽记录、水量平衡、交接及排放或外运凭证 |
| `cp_fates` | `first_butterfly_assembly` | 补充交换与残余 | 耗材、废物和排放台账 | 流身份；批次或排放测量方法；工单或分配池；数量和单位；受纳介质或处理地；所有权和取证状态 | 核对实际领用及场址记录，按项量化各类适用的材料、排放和残余。 | 每项流实际测量单位 | 每次领用或残余转移；直接排放按报告计量区间 | 同一队列，共用量按对应区间配对 | 车间、厂内介质流向与外部处理接口 | 按流和去向分别汇总所归属数量，再除以 N。 | 匹配凭证或测量结果、接收方、受纳介质及明确的证据缺口 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_first_accept` | `accepted_assembly_service` | N = 配对队列中具有首次合格放行的唯一成品标识数。每参考流设为 1 item。N 为零时停止归一化。 | 工单、领用基础阀标识、成品标识、所有作业标识、首次验收簿、队列边界与结单记录 | N 和首次验收追溯链 | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service`, `actuation-valve-butterfly` |
| `calc_normalize` | 非参考清单交换 | 各交换以配对已结工单的归属总量除以 N。除验收单外，同时计入本队列实际失败作业和已结拒收工单。分子排除无关生产和结转未结工单库存。 | 毛领用量与实物交接总量；公用工程份额；实际处理与排放量；N | 每 1 item 参考流的相互独立的原单位交换量 | `actuation-valve-owner-service` |
| `calc_shared` | 共用电力或补水 | 分配量 = 分配池实测总量乘以工单活动权重再除以同区间全部用户权重之和。用电采用实测负荷加权时间，用水按计量取水量或经佐证的单场次用水需求。跨区间汇总份额后除以 N。 | 水电表读数；同段所有本队列及其他用户、相应权重和记录区间；N | 每 1 item 的实测电力或补水归属量 | `actuation-valve-butterfly` |
| `calc_water_balance` | 试验用水平衡 | 期初水量加外部补水等于期末水量加进入污水管网量、转交外部处理量、测量或估算的空气损失、出厂实物夹带和其他有证据的单列去向。用计量和估算不确定性校核有符号差额。循环水留在边界内。重要未解释差额存在时不能声称水清单完整。 | 配对储槽读数；计量补水；按去向证明的转移和损失；不确定性 | 净补水量、实际各去向总量、未闭合余额及残余状态 | `actuation-valve-butterfly` |
| `calc_custody_balance` | 组件领用、验收总成及残余 | 按组件和所有者核对期初库存加新收货是否等于验收总成所含、退回、丢弃与期末库存中的组件数量。替换件与被替换件分别计数，在制品结转单列。 | 所有者与组件标识；库存与领用记录；首次验收与拒收；替换和废弃记录 | 特定组件对账及关联出厂件数 | `actuation-valve-owner-service`, `cbeplus-valve-component-custody` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_gate` | 工单适用性 | 核对主要投入领用至首次所有者验收的同一标识链。证明新件状态、指定的民用工艺水用途及独立电动总成，核实产权及单独收费。 | 已签工单及收费条目，收领用凭证，工厂检验及所有者授权验收记录 |
| `dq_cohort` | 出厂计数与交换量分子 | 记录日期、场址、单一声明构型、验收数、返工与拒收、实际结转和配对公用工程。提供原始与核对读数，以及实测、估算、有证据不存在或未知的状态。 | 工单簿、计量设备及原始单位、分配台账和期初期末库存 |
| `dq_fates` | 试验介质、丢弃件与直接排放 | 识别各适用去向的接收方和受纳介质，核对水量和实物平衡。区分外运废物处理、直接基本流排放及净外部供水。 | 水表和储槽记录、废物交接凭证、有不确定性的实测或推导的直接排放和经佐证的去向 |
| `dq_ranges` | 解读和代表性 | 研究获得数据时发布实测覆盖与不确定性。公开工艺路线证据不足以支持电、水、拒收率或其他数量的数值默认值或代表性范围，应保留场址实测，并区分缺项与零值。 | 配对工单级实测、采样时段及样本量、生产覆盖范围和不确定性评估 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `val_scope` | 服务适用性 | 产权、单独收费、新件状态、完工状态或首次所有者验收无法举证者，以及不符合声明的民用工艺水范围者，不能认定为合格装配服务。 | `unsd-cpc3-division88-88763`, `unsd-isic4-2813`, `actuation-valve-butterfly` |
| `val_reference` | 服务产出 | 校验所关联服务流为 1 item，N 为正数且按首次验收追溯信息去重。排除重复事件，保持实物交还单独关联。 | `actuation-valve-owner-service`, `actuation-valve-butterfly` |
| `val_balances` | 实测清单 | 将分配电量与共用电表核对，按所有者与组件核对实物，并在声明不确定性内平衡试验用水的转移和储量。调查尚未解释的重要差额，结论须保留清单不完整状态。 | `actuation-valve-butterfly`, `cbeplus-valve-component-custody` |
| `val_downstream` | 数据集复用 | 核实收货及产出状态、单一场址覆盖和参考对象与单位的兼容性。生成关联数据集前核验各交换身份及其流属性和单位。检查完整整阀模型有无重复核算受托方投入、处理以及客户提供投入的上游生产。 | `unsd-cpc3-division88-88763`, `actuation-valve-owner-service` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 作为合格整阀模型的前景装配服务，或在披露场址、构型和时间范围后作为二手服务清单。 |
| allowed_use | 对配对的全新独立非联网民用工艺水电动蝶阀装配活动做回顾性清单核算，关联实物接口与首次验收。 |
| excluded_use | 单独代表整阀供应、产品合规或安全认证、运行设计、其他阀门类型或工况、现场使用，以及未经验证的原生数据集关联。 |
| required_metadata | 场址、报告期、队列、工单和加工费记录、所有权链、构型与用途、领用与成品标识、首次验收及数量、试验介质去向和上游及废物处理边界。 |
| required_quality_disclosure | 原单位、计量及场址覆盖、直接与共用分配、不确定性、排除班次或活动、库存与返工、适用及未发生交换、未解析身份和无证据数值范围。 |
| update_trigger | 基础阀、执行方式、公用工程或试验介质、废物处置路径、产权或收费条款、验收门或场址发生重大改变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-division88-88763 | official_guidance | [联合国统计司 CPC 3.0 解释性说明（2025 年 6 月 30 日）](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，印刷页 473 和 482 | 第 88 分部对实物投入和产出所有权及加工费计价依据、第 88763 子类与第 88762 子类的区别。 |
| unsd-isic4-2813 | official_guidance | [联合国统计司 ISIC 第 4 修订版 2813 类解释性说明](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2813) | 工业龙头和阀门的分类，及液压传动设备和内燃机进排气阀等排除项。 |
| actuation-valve-owner-service | extension_guidance | [Actuation Valve 客户供阀装配服务](https://www.actuation.co.uk/send-us-your-valve-we-will-actuate-it-for-you/) | 服务方公开说明接管客户已拥有的基础阀，提供固定报价，在车间装配和检验并记录，交还装配成品。 |
| actuation-valve-butterfly | extension_guidance | [Actuation Valve 客户供蝶阀装配服务](https://www.actuation.co.uk/free-issue-butterfly-valves/) | 服务方公开说明可使用全新客户来件，采用电动执行器并检验成品包。该资料未提供现场交换量或认定必须用水检验。 |
| cbeplus-valve-component-custody | extension_guidance | [CBE+ 阀门行业关断部件制造案例](https://cbeplus.com/projects/case-study-manufacturing-shut-off-components-for-the-valve-industry/) | 已完成的客户供铸件加工，佐证实物保管和部件追溯，范围限于单个部件。 |
