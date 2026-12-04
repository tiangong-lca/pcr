---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motorcycle-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客供新零件的摩托车金属辐条车轮首次装配服务

## 1. 范围与适用性

本方法适用于为已识别的普通民用摩托车首次装配完整的全新金属辐条道路车轮并在首次验收后交还、且单独结算装配费的车间服务。交还时，车轮是可独立识别的完整实物，具有配套轮毂、轮辋、辐条、辐条螺母及验收配置要求的其他零件。放行时不带轮胎，且未安装到车辆上。上述新主要零件在接收之前已归委托方所有，委托方在整个过程中持续拥有在制品和成品。受托方可另行提供主要零件之外的辅助耗材。

联合国 CPC 第 88 部门区分对他方所有实物投入的加工与货物销售。ISIC 第 4 版 3091 类涵盖摩托车专用零件制造，CPC 3.0 货物子类 49941 对应实物，49942 列出自行车及其他非机动脚踏车零件。英国贸易统计将摩托车道路车轮及其零件列入 87141030，摩托车新充气轮胎列入 401140。采用订单核验专用完整车轮，区分同一货物品目下的松散零件。本规则的声明产出为装配服务。

Arrow Wheels 说明了使用客户新件装成车轮并交还的服务方式，还单列摩托车车轮装配工费。GOODS 说明了使用客户摩托车零件进行收费装配的方式，其中一项针对明确车型的服务要求客户寄送轮毂、轮辋和辐条。Cognito Moto 单列装配费，并刊载了客户对一项已完成车轮作业的反馈。公开资料用于说明商业实践和实物范围。应用本方法时须取得所建模订单本身的持续产权、首次全新装配、单列费用、验收与交还及场址记录。公开记录无法给出归属数量，也无法证明所建模订单的完整凭证链。

排除自行车、归为自行车的电助力车、轻便摩托车、边车、汽车及仅用于竞赛的车轮、轮毂电机、受托方自有部件的成品销售、使用旧件或已装配过的主要零件组装、换轮辋、单独的备用辐条、单独表面处理，以及已有车轮的翻新、校正、修理、轮胎供应或安装与装车。保留实物身份及合同首次验收记录。本方法用于环境清单，不作工程、安装、操作、性能、安全或认证判定。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.motorcycle-manufacturing-services |
| classification_refs | 服务分类见清单文件，活动和实物分类见数据源。 |
| covered_products | 使用客户自有且分别接收的新摩托车轮毂、轮辋、辐条和辐条螺母，首次收费装配完整的全新金属辐条道路车轮，并在无轮胎状态下验收。 |
| excluded_products | 单独制造轮胎、轮辋、轮毂或辐条，自行车车轮、整车、修理、重装、单独表面处理及受托方自有货物供应。 |
| representative_product | 一个已识别且不带轮胎的摩托车道路车轮首次装配服务。 |
| production_route | 从接收分别识别的客供零件至车间首次装配及验收交还，包含可归属的失败作业、内部返工及残余物处置。 |
| market_state | 在确定的车间关口交付收费服务，并另行记录交还客户自有的实物车轮。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 所声明摩托车型配置的一个全新完整车轮的首次装配服务。 |
| How much | 首次验收的装配服务 1 件。 |
| How well | 按合同验收，在声明的无轮胎配置下身份明确且完整，并有实物交还记录。 |
| How long or cycle | 在已结订单群组内，从有凭证的保管接收到车间关口首次验收交还的一个周期。 |
| reference_flow_link | `wheel_assembly_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 全新金属辐条摩托车车轮首次装配服务 |
| 参考流属性 | 件数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 车间及观察时段; 民用摩托车车型系列及前后轮位置; 无轮胎成品配置和零件版本; 已归委托方所有的库存及持续产权; 单独结算的服务费; 首次验收与实物交还; 订单群组及可归属返工; 实测和共用的场址负荷边界。 |

服务产出与实物车轮交还分别发挥不同作用。在保管台账中记录实物交还并与同一作业关联；车轮净质量用于实物核对并独立披露。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_first_handover` | 服务参考流和成品车轮交接 | 件数 | item | 每个首次验收且已实物交还、可唯一识别的新车轮计一件服务。批次记录须对应已签认且不重叠的车轮件数。剔除复验事件、收费但失败的作业及验收后更换。 |
| `reconcile_components` | 发出、装入、退回、留存或废弃的零件 | 件数或质量 | item, kg | 按零件规格和物料批次保留件数。去向和实物平衡采用实测净质量，使用经校准的秤、扣除皮重并匹配同一群组。费用、零件数或质量不折算为服务件数。 |
| `measure_workshop_power` | 可归属的车间用电 | 能量 | kWh, MJ | 以每参考流的 kWh 记录实测能量。以 MJ 报告时，同一 1 kWh 按 3.6 MJ 表示，仅保留一条实物能量交换。 |

## 5. 系统边界

前景边界为一个确定的受托车间以及与清单和实物交还均匹配的订单群组。要求在首次装配前识别客户自有零件，在完工后取得真实验收和交还记录。

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 按首次装配订单分别接收并保管已识别的新摩托车轮辋、轮毂、辐条和辐条螺母，接收前其产权已归委托方。 |
| starting_condition_role | 客户自有零件的实物移交及批次追溯界定入场关口。 |
| product_classification_scope | 供已明确标识的普通民用摩托车使用且无轮胎的专用金属辐条道路车轮。 |
| recursive_input_rule | 将各类来料单独识别为实物移交。备用零件或已装配过的车轮不得递归关联至装配服务产出。 |
| upstream_dataset_requirement | 在关联的客户产品系统中，将客供零件生产、入场运输及物料损失分别核算一次，与收费装配服务分开。将车间自有且实际消耗的物料、电力和包装的适用上游供应链归入本服务。 |
| disclosure | 报告群组期间、车间及关口、来料状态、验收车轮定义、客户产权持续时间、单列费用凭证、返工与场内搬运、实际去向以及未计量交换。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_order` | 适用性及入场关口 | 关联订单、委托方库存发出记录和接收记录。要求分别接收的新主要零件、持续至完工的委托方产权，以及与零件价值分开的首次装配费用。产权或服务凭证缺失或冲突时，适用性无法判定。 | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service`; `goods-owner-wheel-service` |
| `boundary_workshop` | 前景作业 | 纳入可归属的接收、暂存、首次装配、验收检查、放行前返工及复验、场内搬运、包装、用电、耗用物料及由已结群组引起的废物管理。仅纳入有凭证的交换。其他订单、建筑扩建及车间外运输与本车间服务分开。 | `arrow-new-wheel-service`; `cognito-wheel-lacing`; `eu-pef-method` |
| `boundary_release` | 已验收服务与保管交还 | 截至首次有凭证验收并在车间关口将无轮胎完整车轮实物交还委托方或其授权接收方。按单件或不重叠批次匹配验收和实物交付，剔除待放行作业。按研究边界关联有证据的车间废物下游处理。 | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service`; `eu-pef-method` |
| `boundary_exclusions` | 其他实物或服务 | 排除旧件或曾装配的实物、重装、单独供货、装车、单独表面处理及轮胎作业。客供件上游生产和场外运输不纳入车间前景，保留与关联产品模型的实物和时间接口。 | `unsd-isic4-motorcycle`; `unsd-cpc3-motorcycle-parts`; `uk-motorcycle-road-wheel`; `arrow-new-wheel-service`; `unsd-cpc3-bicycle-parts`; `uk-motorcycle-tire` |

## 6. 过程清单结构

每行代表每件已验收服务的一项交换。除声明的服务及其对应实物交还外，按场址实际归属量除以同一已结群组服务数。条件行须有实际事件或确认未发生的凭证。公开示例无可移用范围。实际边界内其他物料交换须以有证据的独立原生行记录。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `receipt` | 接收及保管 | required | 在符合条件的订单下接收未装配的新客供件 | 实物接收及退回台账 | `wheel_assembly_service_out` |
| `assembly` | 车间首次装配 | required | 符合条件的群组内作业 | 可归属的车间转化及返工负荷 | `wheel_assembly_service_out` |
| `handback` | 验收及交还 | required | 同一批订单完成验收放行和物料去向结转 | 首次放行、实物交接及残余物去向 | `wheel_assembly_service_out` |

### 过程：接收及保管（`receipt`）

#### 输入

##### 产品流

###### 全新摩托车轮辋（`owner_rim_in`）

按实物接收记录一种独立识别的全新轮辋，将零件号和来料状态与委托方发料凭证关联。

- 选定流：全新摩托车轮辋
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`arrow-new-wheel-service`

###### 全新摩托车轮毂（`owner_hub_in`）

按规格和客户批次统计全新轮毂。轮毂须属于所声明的不带驱动电机的摩托车车轮配置。

- 选定流：全新摩托车轮毂
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`goods-owner-wheel-service`

###### 全新摩托车车轮辐条（`owner_spoke_in`）

记录单根新辐条的件数，按实际规格和来源批次分别核对。

- 选定流：全新摩托车车轮辐条
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`goods-owner-wheel-service`

###### 全新摩托车车轮辐条螺母（`owner_nipple_in`）

即使与辐条成套购入，也单独统计全新辐条螺母；仅核对实际接收数量。

- 选定流：全新摩托车车轮辐条螺母
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`goods-owner-wheel-service`

#### 输出

##### 产品流

###### 未使用的摩托车轮辋（`unused_rim_return`）

只记录实际退回委托方且可识别的未使用轮辋。

- 选定流：未使用的摩托车轮辋
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motorcycle-services`

###### 未使用的摩托车轮毂（`unused_hub_return`）

记录实际退回的未使用轮毂，关联原批次的接收记录。

- 选定流：未使用的摩托车轮毂
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motorcycle-services`

###### 未使用的摩托车车轮辐条（`unused_spoke_return`）

按批次记录退回的未使用单根辐条，排除仍由车间保管的辐条。

- 选定流：未使用的摩托车车轮辐条
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motorcycle-services`

###### 未使用的摩托车车轮辐条螺母（`unused_nipple_return`）

独立记录实际退回的未使用辐条螺母，与辐条和废物移交分别记账。

- 选定流：未使用的摩托车车轮辐条螺母
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motorcycle-services`

### 过程：车间首次装配（`assembly`）

#### 输入

##### 产品流

###### 电网电力（`grid_electricity_in`）

纳入有记录且可归属的接收、装配、返工、检查、包装及车间辅助外购用电；同一负荷只使用一个计量边界。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method`

### 过程：验收及交还（`handback`）

#### 输入

##### 产品流

###### 瓦楞纤维板运输纸箱（`new_box_in`）

仅在车间关口内确已为该订单领用新纸箱时计入。记录实际存在的客供包装和重复使用包装。

- 选定流：瓦楞纤维板运输纸箱
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method`

#### 输出

##### 产品流

###### 全新金属辐条摩托车车轮首次装配服务（`wheel_assembly_service_out`）

这是与首次验收交还关联的参考产出。将具体车轮、装配结算凭证和原订单匹配。

- 选定流：全新金属辐条摩托车车轮首次装配服务
- 流属性/单位：件数 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-motorcycle-services`

###### 已验收的无轮胎金属辐条摩托车车轮（`accepted_wheel_transfer`）

将委托方自有的完工车轮记录为与服务一一对应的实物交还，另行保存其实测净质量。

- 选定流：已验收的无轮胎金属辐条摩托车车轮
- 流属性/单位：件数 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`arrow-new-wheel-service`

###### 判退的无轮胎金属辐条摩托车车轮（`rejected_wheel_return`）

仅当可区分的已装配但判退车轮作为客户财产实际交还时记录，保存原因、状态、所含零件归属及接收凭证。

- 选定流：判退的无轮胎金属辐条摩托车车轮
- 流属性/单位：件数 / item
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method`

##### 废物流

###### 废弃的完整无轮胎金属辐条摩托车车轮（`discarded_intact_wheel`）

仅在判废总成整体移交并有处理凭证时计量净质量。拆出的零件另记，已计入总成的组成件不得重复计为独立废物。

- 选定流：废弃的完整无轮胎金属辐条摩托车车轮
- 流属性/单位：质量 / kg
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method`

###### 废弃的钢质摩托车车轮辐条（`discarded_steel_spoke`）

仅用于单独收集且确已废弃的钢质辐条，保存材质和实际接收处理去向。

- 选定流：废弃的钢质摩托车车轮辐条
- 流属性/单位：质量 / kg
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method`

###### 废弃的瓦楞纤维板纸箱（`discarded_corrugated_box`）

仅计有去向记录且在车间实际废弃的瓦楞纸箱。退给客户或可重复使用的纸箱不计入该废物流。

- 选定流：废弃的瓦楞纤维板纸箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流对应的实测归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method`

## 7. 分配与共同产品处理

仅分配所声明车间边界内有凭证的转化负荷。产量、物料去向和车间资源消耗均采用同一已结订单群组。

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_workshop_load` | 专属及共用车间负荷 | 优先按匹配订单或计量支路拆分。以有记录的物理驱动量分配共用实测负荷，例如有负荷证据的同时段实际占用。将各使用方、待机和未归属量与上级电表核对，并披露未分配份额。仅凭服务费或零件价格比例不足以分配。 | `eu-pef-method` |
| `allocate_corrections` | 失败作业、返工及重复检查 | 将可归属的放行前作业、复验、物料耗用和残余物纳入群组分子。返工后验收的车轮只计一次。验收未通过的作业计零件服务，但保留其可归属负荷。全部失败的群组无法单独归一化。 | `arrow-new-wheel-service`; `goods-owner-wheel-service`; `eu-pef-method` |
| `keep_custody_separate` | 客户自有车轮与物料 | 保留一件服务产出及其产权连续的实物交还。以保管台账追踪客供物料和单独管理的残余物。客户产品模型只关联一次实物交还，不因单独记录实物而重复分配服务负荷。 | `unsd-cpc3-motorcycle-services`; `eu-pef-method` |
| `document_actual_fates` | 再用、退回及废物 | 区分退回委托方的未用财产、以委托方财产退回的判退车轮、留存物料及有记录的处置或回收。按真实材质、责任方和去向，每次实际移交只入账一次。只有取得处理凭证方可主张回收结果，服务和客户产品系统之间不得重复计益。 | `eu-pef-method` |

## 8. 前景数据采集、计算与质量规则

合同、发料、车间记录、首次验收和保管交接使用同一订单标识。按同一场址、可比车轮配置和关口组织群组。采用有日期的库存截点，尚未结清的存货与作业不得计入放行数量。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_title_and_fee` | `receipt` | 范围、客户产权及装配费 | 订单、产权及结算记录 | 订单、委托方和受托方、发料及加工期间的所有者、产出产权、车型系列、前后轮位置、配置与版本、购买与发料记录、服务费项目及结算 | 查阅同一作业的合同及对应发料和开票凭证，核验实物投入、在制品和完工车轮的所有者。 | 记录 | 每订单及产权事件 | 从收料之前至交还并确认结算 | 已确认的车间受托方及委托方 | 仅合并逐一符合条件的订单 | 签署条款或等效受控记录、经核验的产权时间及费用项目 |
| `cp_physical_custody` | `receipt` | 零件件数和物料净质量 | 保管及称量台账 | 零件与批号、型号和版本、期初、接收、内部发放、装入、回用、退回、废弃及期末数量、净质量、皮重及秤 | 按实际零件及批次点数。用校准设备称量实物净重，将装入和移交实物、判退件与期末状态匹配。 | item, kg | 每次移动及每个库存截点 | 同一已结群组从期初至结转 | 确定车间的收料及装配区 | 按零件、群组及有凭证的材质平衡，净质量与件数分列 | 批次标签、交易记录、秤校准、皮重及平衡明细 |
| `cp_site_resources` | `assembly` | 车间用电与耗材 | 计量、活动及物料领用记录 | 时间、仪表及支路、订单、运行与待机时段、可归属份额、载能介质或物料身份、用量与单位、实际消耗存货与包装 | 记录直接增量和实耗。按有记录的物理关系归属共用量，并与总表或库存总量核对。 | kWh, MJ, item, kg | 可归属计量时段及每次领用 | 同一群组及场址辅助负荷时段 | 车间、有关设备及共用能耗支路 | 对每个独立交换分别汇总直接量和有效分配量 | 供电与仪表记录、计量校准、活动及领用包装记录、未归属份额 |
| `cp_actual_fates` | `handback` | 返工和实物去向 | 事件、库存及去向记录 | 订单和车轮标识、返工、所耗资源、状态、残余物材质、净质量、责任方、去向、退回或废物接收记录 | 将连续事件关联至唯一作业，保留实际批次并核验相互排斥的最终去向。 | 记录, item, kg | 每次尝试及每次对外移交 | 同一群组至保管移交和有凭证的下游去向 | 所列车间及记录的接收方 | 按材质与去向将可归属事件一次纳入分子，并标记去向未决事项 | 作业与返工记录、校准称量、签认退回及处理凭证 |
| `cp_first_accepted` | `handback` | 已验收服务与实物移交 | 放行和交还登记 | 订单及单轮标识或签认批次与件数、明确的无轮胎配置、验收决定和日期、放行、收货方、保管移交与计费关系、实测车轮净质量 | 以产权和收费凭证交叉核对首次验收与实际交还，去重计件，另行测量并保存对应净质量。 | item, kg | 每个唯一车轮或签认的不重叠批次 | 同时核实验收和实物交还的已结时段 | 确定的车间关口 | 每个已验收车轮仅计一次，实测净质量单独留证 | 受控放行记录、委托方或授权接收人签收凭证、秤校准和订单对应关系 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_count` | `wheel_assembly_service_out` | N 为符合条件订单中配置完整全新、首次验收并已交还的去重车轮数量。要求 N > 0。放行前返工后首次验收的车轮计一件。 | `cp_title_and_fee`, `cp_first_accepted`, `cp_actual_fates` | 验收服务件数 N | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service` |
| `calc_component_closure` | 客户所有实物 | 按零件类型和批号核对，期初保管加外部接收应等于装入验收交还件的零件、装入判退车轮的退回零件、松散件退回、有凭证的废弃及期末保管量之和。对其他有证据的移交单列并解释差异。在零件账中抵销内部移转，总成内零件只计一次。按已识别材质以去皮实测量和有记录的不确定性核对净质量。 | `cp_physical_custody`, `cp_first_accepted`, `cp_actual_fates` | 已闭合或差异已说明的零件及净质量台账 | `goods-owner-wheel-service`; `eu-pef-method` |
| `calc_exchange_per_service` | 实际观察的车间交换 | 各原子交换的群组归属总量除以同一个正值 N。直接量与有证据的分配量只合计一次。群组保留可归属的验收前失败及返工。将重要未计量活动列为清单缺口。 | `cp_site_resources`, `cp_physical_custody`, `cp_actual_fates`, `cp_first_accepted` | 每参考流各交换的有记录数量 | `eu-pef-method` |
| `calc_energy_units` | `grid_electricity_in` | 归属 kWh 除以同一个 N。以 MJ 表示时将 kWh 结果乘以 3.6，并保留原始读数和转换关系。 | `cp_site_resources`, `cp_first_accepted` | 每参考流 kWh 或其等效的每参考流 MJ | `eu-pef-method` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_same_order` | 适用性及首次完工 | 证明主要零件全新、同一订单的投入及产出持续归委托方所有、单独结算服务费及完整车轮首次验收交还。公开例证不得当作建模订单凭证。 | 签认可追溯订单条款、委托方发料、首次验收及交还、匹配的结算凭证 |
| `dq_matched_numerator` | 件数、场址资源与库存 | 匹配研究场址、群组日期、车轮配置、存货截点及负荷时段。披露仪表不确定性，并按有记录的容差核对物料差异与分配缺口。 | 放行对应关系、点数及净质量、校准、时间与计量记录 |
| `dq_observed_fates` | 退回、耗材、废物与排放 | 将实际去向及处理与已确认未发生、未计量或未知事项分开。声明原生交换关联前须独立核验流标识。保存所有背景数据的来源质量及不确定性。 | 退回及处理凭证、实测交换台账、未发生或缺口凭证、流核验和背景数据说明 |

## 9. 校验规则

用所建模群组的证据完成检查。记录已执行检查、缺失或冲突的凭证，以及据此可确定的环境清单完整程度。

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | 合同及完整实物 | 核验同一订单的专用无轮胎摩托车车轮身份、未组装且由客户预先拥有的新主要零件、至验收交还的持续产权及单独结算装配费。证据缺失时适用性无法判定，明确属于维修、曾装配实物或货物销售时不适用。 | `unsd-cpc3-motorcycle-services`; `unsd-isic4-motorcycle`; `unsd-cpc3-motorcycle-parts`; `uk-motorcycle-road-wheel`; `arrow-new-wheel-service`; `unsd-cpc3-bicycle-parts`; `uk-motorcycle-tire` |
| `validate_denominator` | 参考件及群组 | 核验 1 件参考量关联唯一服务产出，且与实物移交分开。自不同放行及交还凭证复算首次验收正值件数，核对各实测分子的时段与配置，确认未完工、失败或放行后作业不增加验收数。 | `unsd-cpc3-motorcycle-services`; `arrow-new-wheel-service`; `goods-owner-wheel-service` |
| `validate_reconciliation` | 物料、能耗及去向 | 按零件批号复核保管平衡，净质量另核。按记录的容差核对归属用电、共用份额及总表读数。核对退回、判退总成、废弃及期末库存，防止重复计益和交换。零值须有凭证，去向未知或重大未闭合差异须披露。 | `goods-owner-wheel-service`; `eu-pef-method` |
| `validate_linkage` | 完整性及数据集使用 | 记录未解析的原生标识，在原生使用前证实相容关联。披露遗漏或未计量的重要性。不得解释为完整车轮或摩托车足迹、合规结果或性能声明。 | `unsd-cpc3-motorcycle-services`; `eu-pef-method` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 场址特定的回顾性关口到关口装配服务清单，以首次验收的一个不带轮胎的摩托车车轮为基准。 |
| downstream_use | 将交付服务一次关联至匹配的客户自有车轮产品系统，另列适用的上游零件生产、场外物流、装车、使用及终结阶段。 |
| allowed_use | 对符合条件订单开展环境清单核算，以及限于等效车轮配置、场址边界、验收状态和证据质量的比较。 |
| excluded_use | 已售货物或整车足迹、车轮重装、安装或维修、通用产品或场址代理、技术指导，以及性能、安全、合规或认证声明。 |
| required_metadata | 客户产权及独立装配费证据、来料与车轮成品状态、适配车型系列及前后轮位置、配置和零件版本、场址与日期、首次放行及实物交还记录、分子和分母核对。 |
| required_quality_disclosure | 来源局限、完整性、实测用电、共用负荷驱动量与未归属份额、返工及实际去向、清单和原生标识缺口、背景代理选择及不确定性。 |
| update_trigger | 订单产权、收费模式、部件状态、车轮配置、验收关口、车间、清单数量级、分配依据或去向路径发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-motorcycle-services` | official_guidance | [联合国 CPC 3.0 解释性注释，2025 年 6 月 30 日，第 473、484 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484) | 他方所有权及制造服务按服务费归类的依据。 |
| `unsd-isic4-motorcycle` | official_guidance | [联合国 ISIC 第 4 版 3091 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3091) | 摩托车专用零件制造及与自行车活动的区分。 |
| `unsd-cpc3-motorcycle-parts` | official_guidance | [联合国 CPC 3.0 子类 49941](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49941) | 实物摩托车零件品类，与制造服务相区别。 |
| `uk-motorcycle-road-wheel` | official_guidance | [英国税务及海关总署道路车轮货物说明，87141030](https://www.uktradeinfo.com/commodities/87141030) | 摩托车道路车轮及其部件的独立货物分类说明。 |
| `unsd-cpc3-bicycle-parts` | official_guidance | [联合国 CPC 3.0 子类 49942](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/49942) | 自行车及其他非机动脚踏车零件的相邻实物分类。 |
| `uk-motorcycle-tire` | official_guidance | [英国税务及海关总署摩托车充气轮胎货物说明，401140](https://www.uktradeinfo.com/commodities/401140) | 摩托车轮胎为独立于道路车轮的货物。 |
| `arrow-new-wheel-service` | extension_guidance | [Arrow Wheels 的客供新零件与摩托车车轮装配服务](https://www.arrow-wheels.com/) | 明示全新装配、客户供件、交还及独立摩托车车轮工费，区分维修。 |
| `goods-owner-wheel-service` | extension_guidance | [GOODS 车轮服务问答](https://www.goods-co.net/en/pages/faq) | 客户提供摩托车轮毂、轮辋和辐条、单列收费及客供模式实例。 |
| `cognito-wheel-lacing` | extension_guidance | [Cognito Moto 车轮服务及客户完工反馈](https://cognitomoto.com/collections/all/products/wheel-lacing) | 单列商业装配服务、客户供件及客户报告的完成作业。该反馈未证明全部新件或持续产权。 |
| `eu-pef-method` | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件 I](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | 过程拆分、按物理相关性分配、证据质量和废物核算。 |
