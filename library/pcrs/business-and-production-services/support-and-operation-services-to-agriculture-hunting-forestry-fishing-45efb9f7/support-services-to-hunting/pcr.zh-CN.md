---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-hunting
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 主管机构委托的森林野生动物种群管理支持服务

## 1. 范围与适用性

本 PCR 适用于既有管理林区内，由主管机构有偿委托的野生动物种群管理支持服务的回顾性归因清单。适用条件包括服务订单，以及委托机构对同一申报林区和已结束报告期结项报告的具日期验收记录。记录应证明已按订单执行获授权的种群管理支持并通过验收。用稳定的匿名标识关联订单、工作完成情况、更正事项和验收记录。使用已结束报告期的记录并按服务归集活动数据。仅发布核实参考服务及其清单所需的信息。[来源：`pcs-fls-773077`、`fls-procurement-2023-24`]

联合国 CPC 3.0 解释说明将野生动物种群控制纳入狩猎支持服务（CPC 86132）。CPC 86131 涵盖按费用或合同运营狩猎单位。本 PCR 限于主管机构为一个林区及一个报告期委托并验收的支持服务，与 86132 的关系为较窄映射。范围排除狩猎单位运营、休闲狩猎向导、自营猎获物生产或销售、独立观察或调查服务、农业有害生物防治、林木培育和采伐、单独提供的零售商品、产品加工，以及缺乏授权或验收记录的活动。[来源：`unsd-cpc3-86132`]

苏格兰公共合同平台的授标信息证明了该支持服务的采购形式。苏格兰林业与土地管理机构的采购报告记载了实物产出的独立下游接收和拒收。研究应获取其自身的主管机构验收、付费范围、权属与交接凭证及实测资源记录。公开授标信息和汇总报告支持判断服务类型与可能的交接类别。投入产出数量、典型消耗率和分配份额须有匹配的现场证据。[来源：`pcs-fls-773077`、`fls-procurement-2023-24`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-hunting |
| classification_refs | CPC 3.0 86132（较窄映射） |
| covered_products | 委托机构有偿授权并验收、对应一个明确管理林区及一个已结束报告期的森林野生动物种群管理支持服务 |
| excluded_products | 狩猎单位整体运营、向导、自营商品生产销售、独立观察、农业有害生物防治、林木培育与采伐、单独零售商品、二次加工及不符合条件的活动 |
| representative_product | 林区主管机构委托并验收的一个林区报告期的森林野生动物种群管理支持服务 |
| production_route | 比对已授权的付费订单、已完成的服务及汇总资源记录，再核实委托机构具日期的结项验收 |
| market_state | 主管机构已正式验收结项的有偿服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为既有管理林区交付主管机构付费订单规定的种群管理支持。 |
| How much | 一个已申报林区及一个已结束报告期对应的一项已验收服务。面积是范围限定信息。 |
| How well | 主管机构以签署记录或具有同等可审计性的状态确认结项验收，注明日期，且与订单、林区、报告期、应交付成果及异常事项处理情况相符。 |
| How long or cycle | 一个已结束的合同报告期，包括首次合格结项验收前可归属的更正，并将资源记录核对至同一服务项。 |
| reference_flow_link | accepted_block_period |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个林区报告期的已验收森林野生动物种群管理支持服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 匿名订单及林区报告期编号; 授权范围和付费依据; 核实的管理面积及其单位; 已结束的报告窗口; 主管机构验收编号和状态; 可比批组及关闭规则; 返工与未成功事项处置; 汇总工时及共用资源依据; 交接责任与实际去向; 数据缺口 |

一个原生单位 `Item(s)` 对应一个已验收林区报告期的服务。发票、结项修订、单次到场、面积单位和实物产出均不增加服务数量。商业及作业敏感标识留存在受控研究记录中。数据集采用匿名引用和汇总描述。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_item_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每项符合条件且与林区报告期一致的服务，在首次合格验收时计一次。将不同订单编号下的修订与分开开具的发票核对至同一服务。已关闭批组的验收数须为正。重发或更正同一服务不另计。 |
| `area_period_match` | 申报服务范围 | 面积 | ha | 将管理面积和报告期与主管机构验收范围核对。记录原始单位，具证据的 m2 数值除以 10,000 后换算为 ha。将这些数据作为范围限定信息。 |
| `travel_fuel_basis` | 出行与直接燃料 | 长度和体积 | km 和 L | 按匹配的资产和核算期汇总实测行驶距离与实际燃料量。扣除经核实的退回量。配发与消耗期间不一致时核对库存。按燃料类型分列数量，并披露任何按实测距离进行的分配。 |
| `utility_basis` | 可归属的电力 | 能量 | kWh | 采用计量的 kWh 或经核对的分表份额。换算为 MJ 时将匹配的 kWh 乘以 3.6。同一供电记录只计一次。 |
| `custody_basis` | 实物交接台账 | 质量 | kg | 有接收记录时使用其中的实测净质量。发出与接收使用相同物料口径。独立记录的件数仍以件数保留，并披露缺失质量。区分实测数量与无法取得的数量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有偿支持服务订单明确既有管理林区和报告期，并有委托机构的授权凭证。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 从主管机构委托开展一个指定管理林区报告期的种群管理支持，到结项报告通过合格验收。 |
| recursive_input_rule | 将既有林区及其管理历史作为背景。明确区分外购支持服务的实际提供方边界，并使用已验证的提供方数据或透明前景数据归入对应份额，每项仅计一次。 |
| upstream_dataset_requirement | 将可归属的燃料和公用事业供应、外购运输或辅助服务、耐用品使用份额和适用的废物服务，与核实的区域数据集或有透明记录的替代数据关联。 |
| disclosure | 披露匿名林区报告期、主管机构和服务提供方角色、批组关闭情况、实际汇总资源用量、交接及去向、替代数据范围、遗漏和不确定性。 |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `ordered_service_gate` | block_period_support | 纳入承包方可归属的订单管理、现场服务资源总量、有偿分包支持、必需的结项记录及验收前必要更正。以主管机构验收结项报告为结束节点。纳入同一已关闭可比批组中未成功订单的可归属投入与处置。 | pcs-fls-773077; ghgp-product-standard |
| `account_transport_once` | block_period_support | 纳入截至声明交接节点可归属的自营出行及服务相关转运。使用实际出行、燃料或外购运输记录，并明确相应建模边界。将纳入研究的下游运输或处理单列为关联过程，说明其实际提供方和边界。 | ghgp-product-standard; fls-procurement-2023-24 |
| `existing_assets` | block_period_support | 如计入共用车辆和行政用耐用品的生产负荷，应按实测使用量和有文档支持的寿命基准核算可归属份额。披露排除项及其重要性。既有林区、现存生物存量及无关的森林基础设施位于本服务清单边界之外。 | ghgp-product-standard |
| `custody_and_fate` | block_period_support | 按实际交接路径记录责任和实测汇总数量。区分留存、合格实物接收、拒收和确认的废物去向。对未解决交接或去向登记证据缺口。将纳入研究的前景边界外接收或处理连接至适用提供方。 | fls-procurement-2023-24; ghgp-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| block_period_support | 森林野生动物种群管理支持与结项 | required | 可比批组已关闭，具备匹配的付费订单、核实的汇总活动记录，且主管机构验收的林区报告期数量为正 | foreground_production | 每参考流 |

### 过程：森林野生动物种群管理支持与结项（`block_period_support`）

每张条件适用卡仅表示一项有匹配实际记录支持的交换。对申报边界内观察到的其他已核实投入、产品、废物流或直接排放逐项建立原子交换。将行驶距离和耐用品使用量作为计算依据。实物交接单独汇总记录。仅在流身份、方向、权属和实际去向均有证据时建立独立实物交换。证据核验失败或缺失应与确认不存在的情况分开报告。[来源：`fls-procurement-2023-24`、`ghgp-product-standard`]

#### 输入

##### 产品流

###### 服务提供方消耗的车用柴油（`road_diesel`）

自营出行有经核实的车用柴油消耗时使用此行。共用燃料按实测使用量或经记录证明的匹配车辆燃料消费份额归属。

- 选定流：车用柴油
- 流属性/单位：体积 / L
- 数量规则：可归属的实际燃烧柴油升数加经独立核实的边界内柴油损失升数，除以已验收的林区报告期数量。仅衔接尚未计入的燃料供给环节。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghgp-product-standard`

###### 服务提供方消耗的车用汽油（`road_petrol`）

自营出行有经核实的车用汽油消耗时使用此行。归属前核对采购、余额和退回量。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：可归属的实际燃烧汽油升数加经独立核实的边界内汽油损失升数，除以已验收的林区报告期数量。仅衔接尚未计入的燃料供给环节。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghgp-product-standard`

###### 外购电网电力（`grid_electricity`）

已登记服务消耗外购电网电力时使用此行。其他供应单独列行，并按电表计量周期核对共用电力。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的计量电量以 kWh 计，共用时与账单核对，再除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收的森林野生动物种群管理支持服务（`accepted_block_period`）

同一付费订单、管理林区和已结束报告期首次获得主管机构有记录的验收时计一项。实物交接记录在交接台账中。

- 选定流：一个林区报告期的已验收森林野生动物种群管理支持服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-86132`、`pcs-fls-773077`
- 数量范围：每参考流的申报服务项数
  - 范围角色：允许范围（`allowed_range`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`ghgp-product-standard`

##### 废物流

仅对有证据表明在前景边界移交时已被确认为废物的明确物流建立独立废物交换。将实测数量及责任与接收记录匹配，或披露仍待确认的去向。

##### 基本流

###### 排入空气的化石源二氧化碳（`fossil_co2_air`）

仅对有记录的前景燃烧应用此行，并使用经核实且匹配的直接排放因子或实测结果。提供方模型纳入的燃烧和燃料生产负荷保留在对应提供方边界内。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：实测或采用已核实的燃料专用排放因子算得可归属的直接化石源二氧化碳质量，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-ghg`

###### 排入空气的生物源二氧化碳（`biogenic_co2_air`）

须有实际掺混燃料中生物源碳及道路燃料燃烧量的佐证。与化石源二氧化碳分列。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的生物源二氧化碳质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-ghg`

###### 排入空气的甲烷（`tailpipe_methane_air`）

采用发动机尾气实测量，或以车型、车型年份和燃料相匹配的单位里程因子计算。保留选择原生流所需的碳来源依据。

- 选定流：排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的甲烷质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-ghg`

###### 排入空气的氧化亚氮（`tailpipe_n2o_air`）

采用发动机尾气实测量，或使用与实际车辆、燃料和排放控制系统匹配的道路行驶里程因子。

- 选定流：排入空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的氧化亚氮质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-ghg`

###### 排入空气的一氧化碳（`tailpipe_co_air`）

按照实际道路发动机尾气边界核算，仅在来源或实测区分时分别核算启动、行驶和怠速。

- 选定流：排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的一氧化碳质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eea-road-exhaust`

###### 排入空气的以二氧化氮计的氮氧化物（`tailpipe_nox_air`）

因子或实测必须统一到以二氧化氮计的 kg 口径。避免再计总量已包含的分项。

- 选定流：排入空气的以二氧化氮计的氮氧化物
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的以二氧化氮计的氮氧化物质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eea-road-exhaust`

###### 排入空气的一次细颗粒物 PM2.5（`tailpipe_pm25_air`）

采用实测或模型确定的尾气一次 PM2.5 粒径组分。此流不含轮胎磨损、制动磨损和道路再悬浮扬尘。

- 选定流：排入空气的一次细颗粒物 PM2.5
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的一次细颗粒物 PM2.5质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eea-road-exhaust`

###### 排入空气的二氧化硫（`tailpipe_so2_air`）

采用实测尾气量，或使用与已记录的燃料硫含量和道路工况匹配的计算依据。

- 选定流：排入空气的二氧化硫
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的二氧化硫质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eea-road-exhaust`

###### 排入空气的氨（`tailpipe_nh3_air`）

采用尾气实测量，或使用与实际车辆、后处理装置和工况相符的排放因子。

- 选定流：排入空气的氨
- 流属性/单位：质量 / kg
- 数量规则：可归属的自营道路发动机实际排入空气的氨质量 kg，除以已验收的林区报告期数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：`eea-road-exhaust`

## 7. 分配与共产品处理

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_first` | 共用出行、能源和耐用品使用 | 优先直接归集已记录的用量。对无法拆分的共用量，在完整资源边界内选择因果动因，例如能耗相近时的实测车程、分表电量或已记录的资产使用小时数。说明动因如何反映消耗，并在分母核对中保留全部使用者，包括研究范围外的工作。 | ghgp-product-standard |
| `cohort_burden` | 返工与未成功事项 | 批组分子纳入已登记的初次工作、更正和未成功事项处置的全部可归属资源。分母仅为符合条件且已验收的不同林区报告期数量。解释存在实质差异的未完成工作，披露登记数与结果，使验收筛选可查。 | ghgp-product-standard |
| `custody_and_coproduct` | 有凭证的实物产出 | 依据主管机构权属、接收凭证及实际用途或废物去向判定实物交接类别。仅发生保管移交的实物应与所研究的服务产出区分。实物如作为有用途的共产品独立交付，应单独计量并尽量细分资源。对剩余的共同负荷，论证实际物理因果关系并检验敏感性。重大共同负荷份额未解决时，将数据集标为不能用于比较性复用。不得假设市场份额分配，也不得计入产品替代、生物多样性、碳或森林生长抵扣。 | fls-procurement-2023-24; ghgp-product-standard |

## 8. 前景数据采集、计算与质量规则

同期源记录应在研究自身的访问控制下可查，记录摘录采用匿名关联键。下列协议用于支持申报计量和校验的现场台账。公开证据未提供可比已验收林区报告期的可靠清单数量范围。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_closure | block_period_support | 订单资格与服务计数 | 订单、付费范围记录及签署或正式授权的结项登记 | 匿名订单及林区报告期标识、授权范围、核实的面积与单位、报告区间、验收状态、验收编号及修订处置 | 将主管机构订单及付费范围与正式结项记录匹配。核对服务项并去除重复的结项版本。 | Item(s)、ha | 每项已登记服务 | 包括最终处置及可归属更正在内的已关闭批组 | 匿名管理林区及委托机构 | 每个符合条件且与订单匹配的独立林区报告期计一项验收服务 | 独立主管机构记录、订单关联及查重记录 |
| cp_travel_fuel | block_period_support | 汇总的自营道路出行、燃料及外购运输 | 里程表、车辆和油箱台账、掺混凭证、提供方边界及尾气实测报告或因子 | 匿名服务、车辆及核算期匹配键，道路工况与里程、车型、车型年份、排放控制技术、燃料牌号和掺混比例、购入、期初期末量、退回、调拨、损失、实际燃烧量、实测物种及方法或因子单位 | 将燃料体积和去向单独核对。记录代表性行程的尾气实测量，或逐物种和工况匹配因子基准。只保留匿名的批组汇总。 | km、L、kg 及因子标示单位 | 每个匹配的车辆、油箱或提供方核算期 | 包含可归属的初次工作、复作及未成功事项 | 符合条件的自营道路作业及有凭证的供应商环节 | 根据整项资源的匹配总量开展细分及归属；各路段、燃料、污染物和提供方环节不重叠 | 油箱或发票台账、车辆与工况凭证、因子范围及量纲核对、完整覆盖或缺口登记 |
| cp_utilities_assets | block_period_support | 公用事业与耐用品资源核算 | 仪表及账单、使用台账及资产寿命记录 | 服务标识、资源标识、供给及计量期间、kWh、符合条件的使用小时和总使用小时、实测或有证据的寿命、提供方覆盖范围 | 将分表或有依据的使用份额与同一计费期匹配。将有凭证的耐用品使用和寿命与提供方边界关联。 | kWh 和 h | 每个相关计量及使用期 | 已登记工作和可归属的结项及更正 | 提供方控制的设施、耐用品及可识别的第三方服务 | 按资源归属用量，将已分配及排除的使用者核对至合计值 | 仪表或账单匹配、使用台账、寿命证据及不确定性和排除项 |
| cp_custody | block_period_support | 实物交接和去向的实际汇总 | 发出及验收台账、库存核对和接收凭证 | 匿名订单和交接标识、物料身份、发出方及接收方责任、实测净质量或记录件数、接收、拒收、留存量及核实去向 | 用匿名标识匹配汇总发出量与接收记录。根据证据，将延迟或拒收的移交物料核对至留存或已确认的后续去向。 | kg 或记录件数，分别保留 | 每次可归属的交接或库存核对 | 符合条件的批组截至清单截止日，另行标明之后核实的去向 | 主管机构、承包方及首个有记录的接收方 | 按物料身份、单位和报告期核对数量，将未解决事项保留为开放项 | 核实的接收记录、权属条款、数量口径及未解决差异台账 |
| cp_cohort_use | block_period_support | 汇总工时、未成功工作与完整性 | 独立完工登记、承包方汇总及台账核对 | 匿名服务标识、状态、记录期间、汇总工时、异常或返工归属、最终处置、证据缺口及来源修订 | 将承包方汇总工时及最终处置与主管机构结项登记和资源台账交叉核对。 | h 及按状态统计的事项数 | 每项已登记服务及批组关闭时 | 完整的已登记批组，包括未成功和更正工作 | 指定的匿名林区报告期批组及可归属的提供方范围 | 各最终处置互斥，返工资源消耗只计一次 | 主管机构登记、匹配的资源台账及差异记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_accepted | accepted_block_period | N 为与授权订单核对一致、符合条件且已关闭验收的不同林区报告期数量。要求 N > 0。同一服务的更正或重复验收不改变 N。 | cp_order_closure; cp_cohort_use | 批组已验收服务数量 N | unsd-cpc3-86132; pcs-fls-773077 |
| allocate_measured_use | 共用出行、电力与耐用品 | 优先直接归集用量。对共用量，在同一记录边界内用匹配的共用总量乘以符合条件的动因量与总动因量之比。计入耐用品生产时，将资产生产清单乘以同口径的可归属使用量与经核实寿命使用量之比。分母须为正，汇总前核对各份额。 | cp_travel_fuel; cp_utilities_assets; cp_cohort_use | 各资源可归属的用量及有依据的耐用品清单份额 | ghgp-product-standard |
| average_cohort_inventory | 非参考流交换 | 将每项可归属的资源、排放或符合条件的产出总量除以 N。按流身份、单位及去向分别保留分子。纳入可归属的未成功工作和返工，且不增加 N。保留数量或去向未解决状态。 | count_accepted; allocate_measured_use; cp_cohort_use; cp_custody | 匹配批组中每参考流的数量 | ghgp-product-standard |
| reconcile_custody | 实物交接台账 | 对同一物料身份和单位，将期初留存量加有凭证的增加量，与期末留存量加互不重叠的已确认转出量核对。将拒收记录匹配到留存或其他已确认去向。记录未核平差额、单位不一致和待定去向。 | cp_custody; cp_order_closure | 已核平交接台账或明确的差异 | fls-procurement-2023-24; ghgp-product-standard |
| derive_fossil_co2 | fossil_co2_air | 采用实测化石源二氧化碳，或将可归属的实际燃烧道路燃料量乘以相应的化石源碳排放因子。使用兼容单位，分别核算化石源和生物源碳后除以 N。披露掺混比例缺口。 | cp_travel_fuel; reconcile_road_fuel; count_accepted | 每个已验收林区报告期的化石源二氧化碳 kg | epa-mobile-ghg |
| reconcile_road_fuel | road_diesel; road_petrol | 将期初库存加购入和调入量，扣除期末库存、退回和调出量，并与实际燃烧量加有独立凭证的边界内损失核对。按匹配核算期总量分配。按已核实的环境去向或处理方式记录损失。账面差异不能认定为燃烧或损失。外购运输数据已覆盖的同一路段资源环节只计一次。 | cp_travel_fuel; allocate_measured_use | 各燃料供给量与实际燃烧量 L，及已核实或待核实去向 | epa-mobile-ghg; ghgp-product-standard |
| calculate_road_exhaust | biogenic_co2_air; tailpipe_methane_air; tailpipe_n2o_air; tailpipe_co_air; tailpipe_nox_air; tailpipe_pm25_air; tailpipe_so2_air; tailpipe_nh3_air | 逐物种采用因子规定的活动量并乘以相符的因子，或直接采用已核实的排放质量。例如，适用的尾气因子 g/km 乘以可归属道路里程 km 再除以 1,000，得到 kg。加总互不重叠的来源后除以 N。排除重复的启动、行驶或怠速结果、运输过程已包含的排放，以及总量与分项的重叠。不匹配或未覆盖的重大排放记录为证据缺口。 | cp_travel_fuel; reconcile_road_fuel; count_accepted | 各物种每个已验收林区报告期的 kg，注明质量口径 | epa-mobile-ghg; eea-road-exhaust |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_authority_acceptance | 服务资格和分母 | 要求匿名订单、林区和报告期匹配，委托有效，验收具日期，且结项状态明确。 | 主管机构授权订单及结项登记、付费范围及查重记录 |
| dq_cohort_reconciliation | 采集、共用资源和返工 | 将已关闭批组及全部最终处置与归属投入核对。核查时间一致性、代表性、共用份额、完整性、缺失值、可能的重复计数及记录版本变化。 | 独立登记、匹配账单和资产台账、计算表及质量记录 |
| dq_custody | 实物移交和共产品 | 核对数量并确认实际责任与去向。标识缺失或过时的接收记录、期间差异及未解决的共同负荷。 | 发出及接收记录、库存核对及明确的差异表 |
| dq_inventory_fitness | 提供方数据、直接排放及下游使用 | 检查各数据集或因子的技术、地域、时间、单位及边界。披露替代数据选择、不确定性、遗漏及未核实的交换身份。 | 提供方或因子引用、单位检查、来源版本及数据质量评价 |

## 9. 校验规则

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_gate` | 合格参考服务 | 核实付费授权及首次结项验收对应同一匿名林区报告期。拒绝重复、未关闭、未验收、未授权及范围不符的服务声明。不完整记录标为待解决，且属于已登记批组的相关可归属负荷予以保留。 | unsd-cpc3-86132; pcs-fls-773077 |
| `validate_quantity_basis` | 参考流和前景清单 | 确认参考流为一项计数且匹配的批组分母为正。核实原始单位、数量汇总、直接及共用资源、未成功事项归属及仪表或燃料核对。使用前解决单位不匹配及重复计数。 | ghgp-product-standard |
| `validate_actual_fates` | 保管与交接 | 每项匹配的移交应有明确独立的实物身份及兼容单位。审查责任、确认接收、拒收、留存、实际去向和未解决缺口。重大未知去向或共同负荷应在比较性复用前提交复核。 | fls-procurement-2023-24; ghgp-product-standard |
| `validate_reuse` | 数据集适用性 | 核查拟采用场景的支持类型、面积和报告期范围、验收依据、覆盖情况及重大资源边界是否匹配。指出替代数据或遗漏的贡献，并核查发布描述只披露汇总证据。 | pcs-fls-773077; ghgp-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 针对具体场址、对应一个已验收林区报告期的森林野生动物种群管理支持前景服务过程 |
| downstream_use | 仅在服务、范围和证据质量明确匹配时用作次级数据集，并核实待解决的身份与提供方关联 |
| allowed_use | 对已完成的委托支持开展回顾性归因清单建模，采用匹配的验收批组并披露边界 |
| excluded_use | 现场活动规划、绩效或生态结果估算、不同类服务的比较性声明、狩猎单位运营、猎获物商品生产和下游加工表征 |
| required_metadata | 匿名林区报告期及订单类别、已验收范围、面积与已结束期间、批组计数、提供方和主管机构角色、边界节点、记录溯源、方法及提供方边界 |
| required_quality_disclosure | 时间、地域及服务代表性、不完整记录、返工、净资源用量与分配依据、实际和待确认去向、排除的资源、替代数据及待解决的交换身份 |
| update_trigger | 服务或验收范围、记录关联口径、资源或提供方覆盖、交接安排、共产品分类或实测数据质量出现重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-86132 | official_guidance | 联合国统计司，《中央产品分类 3.0 版解释说明》，2025 年 6 月 30 日，第 464 页，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分主管机构委托的种群管理支持和按费用运营狩猎单位 |
| pcs-fls-773077 | official_guidance | 苏格兰公共合同平台，苏格兰林业与土地管理机构授标 773077，https://www.publiccontractsscotland.gov.uk/Contracts/Contracts_View.aspx?id=773077 | 证明森林野生动物管理服务单独采购并授标 |
| fls-procurement-2023-24 | official_guidance | 苏格兰林业与土地管理机构，《2023–24 年度采购报告》，附录 2 的采购管理与接收证据，https://forestryandland.gov.scot/media/xdwcaiuc/fls-annual-procurement-report-2023-24.pdf | 合同服务监督与有记录的实物接收和拒收 |
| ghgp-product-standard | standard | 世界资源研究所与世界可持续发展工商理事会，《温室气体核算体系产品生命周期核算与报告标准》，第 6 至 10 章，https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 分析单位、匹配的过程边界、证据质量和因果分配的核算依据 |
| epa-mobile-ghg | official_guidance | 美国环保署，《移动燃烧源直接排放》，2023 年 12 月，第 2–4 节，https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf | 区分燃烧与购入，核算碳来源及适用的道路甲烷和氧化亚氮。指南不能单独证明当地的车型和因子。 |
| eea-road-exhaust | official_guidance | EMEP/EEA《大气污染物排放清单指南》，第 1.A.3.b.i–iv 章，https://www.eea.europa.eu/en/analysis/publications/emep-eea-guidebook-2023/part-b-sectoral-guidance-chapters/ | 识别道路尾气物种及匹配燃料、控制和工况。实测或模型基准须适合相关区域及年份。 |
