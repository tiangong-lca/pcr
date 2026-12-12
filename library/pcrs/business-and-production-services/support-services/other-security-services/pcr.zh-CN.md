---
pcr_id: pcr.business-and-production-services.support-services.other-security-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 经权威受领方确认的第三方民用行政指纹服务

## 1. 范围与适用性

适用于独立第三方为非刑事民用行政目的实际履行的一次指纹服务，由主管机构或其授权受领方确认同一原始服务事件已被有效受领。该服务由独立签约供应商提供。验收要求仅涉及归档事件。应使用供应商与受领方均可核实的匿名证明或汇总对账。环境研究使用普通资源数据及汇总活动记录。

纽约州刑事司法服务部在 RFP 2025-02 的回顾部分报告了 2024 年实际民用受领量，并说明截至该年末，约 85% 的民用受领来自既有的全州第三方服务。该资料证明服务已经运营，以及权威机构确有汇总受领。个别有效受领、更正、费用及物理资源量仍待核实。未来采购条款是另外的证据。另案中，明尼苏达州人类服务部确认 IDEMIA 是独立签约的供应商，报告了履约监督，并区分供应商服务费与行政机关的背景核查费用。该安排与纽约不同，资料未单列指纹服务本身的收费。

CPC 3.0 子类 85290 明列指纹服务。本规则限于已履约且经受领确认的第三方民用行政指纹服务。排除刑事和法证工作、独立背景核查与资格判定、其他安保服务、独立软件、开通及仅提供预约的服务。较宽服务包只有在指纹服务输出及其资源可单独验证时才纳入定量服务组。必要的普通共用支持按实际可归属份额计入。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.other-security-services |
| classification_refs | CPC 3.0 85290，限于独立供应商实际履约且经权威受领方确认的非刑事民用行政指纹服务 |
| covered_products | 一次独立交付的民用指纹服务，且同一原始事件经受领核实，并核对重复与更正 |
| excluded_products | 刑事或法证工作、资格或背景判定、独立软件、开通、仅预约的服务及不可拆分的实质性复合服务 |
| representative_product | 签约民用指纹服务商履行一次所需服务，主管受领方确认一个有效归档事件 |
| production_route | 确认可履行的合同民用服务范围 → 履行服务 → 核实受领方的接受并核对原始事件 |
| market_state | 服务已履约并获得受领，原始事件已关闭，且相关重复和更正已核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一个民用行政事件提供独立指纹服务，由主管受领方确认有效受领 |
| How much | 一次已履约且被接受的原始服务事件 |
| How well | 核实民用服务和签约供应商角色、实际履约、受领方确认同一有效归档事件，以及去重后的最终状态 |
| How long or cycle | 从为声明服务组提供可归属的服务能力起至核实受领及关闭，包括声明截止日前的适用更正 |
| reference_flow_link | accepted_civil_fingerprint_event |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一次已确认受领的原始第三方民用行政指纹服务事件 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 非刑事民用行政服务范围; 不同的签约供应商与主管受领方角色; 服务已实际履行; 同一原始事件有效受领的匿名凭证; 经核对重复、返工和取消后的最终状态; 声明的报告及关闭截止日; 服务商及供应商的资源边界和分配; 复合服务分开处理 |

原生计数单位 Item(s) 的换算因子为 1。受领方有效受领有据，且重复或关联返工已核对后，一个原始服务事件计一次。未完成预约、取消事件、尚未解决的拒绝或重复记录输出为零。更正后原始事件获有效受领时，该原始事件计一次。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_accepted_civil_events | accepted_civil_fingerprint_event | 物品数量 | Item(s) | 使用 cp_valid_receipt 证明声明服务组中符合条件且去重的受领数量 N。计入实际履行且受领的服务，预约、收费或重复记录不计数。 |
| preserve_resource_numerators | 独立服务商及供应商资源 | 交换专用流属性 | 交换专用单位 | 保留每项可物理归属的资源或实测支持活动的单位，以其数量除以 N。费用和公开百分比不纳入资源计算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 独立供应商承担获授权民用服务并实际投入可归属的履约资源 |
| starting_condition_role | 供应商前景服务的起点，含声明服务组可归属的普通准备活动 |
| product_classification_scope | CPC 3.0 85290，限于独立履约并获受领的非刑事民用行政指纹服务 |
| recursive_input_rule | 覆盖实际使用且重要的供应商电力、通用设备及外购普通工作空间支持的上游 |
| upstream_dataset_requirement | 匹配普通资源单位、供应商责任、总体环境代表性及实测覆盖，核对已包含的设备或公用资源。 |
| disclosure | 记录匿名验收依据、汇总范围及截止日、返工和取消的处理及环境覆盖与分配 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| include_provider_activity | 实际交付及受领核对 | 纳入供应商可归属的准备、实际履约及关闭核对资源，包括可归属该服务组的实际更正作业。原始服务数量及状态只用匿名或汇总凭证。 | ny-dcjs-receipts-2024, ghg-product-standard |
| separate_authority_functions | 受领方服务边界 | 受领方确认用于证明服务。排除其独立判定、刑事或法证工作、独立审查、资格凭证或其他资格决定。独立开通、授权许可和独立软件不计入输出。 | unsd-cpc-3, ny-dcjs-receipts-2024, mn-dhs-vendor |
| separate_purchased_services | 供应商作业与复合服务 | 服务商实际使用的实测普通支持仅计一次。区分外购和自有作业，核实交付范围并按因果活动分配普通共用支持。其他重要服务无法从指纹服务拆分时暂不用于定量。 | mn-dhs-vendor, ghg-product-standard |
| screen_ordinary_resources | 服务商及供应商环境资源 | 筛查可归属的电力等公用资源、设备生产和更换、普通物料及废物和外购支持。以汇总口径匹配物理单位及适用地域。记录实测量、已核实未发生或未解决缺口。 | ghg-product-standard |

## 6. 过程清单结构

仅评价普通环境资源消耗与匿名完成凭证。实际活动属于声明的服务边界时才量化投入卡。必要时逐项增加有独立证据的重要资源交换。使用不含操作详情的供应商和服务商汇总证据。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| provide_service_capacity | 提供普通履约能力 | required | 可归属的普通资源支持已声明民用服务组 | 记录实测服务商电力及单独采购的普通支持 | 每项有效受领服务的资源 |
| deliver_civil_service | 提供约定的民用服务 | required | 外部供应商确已履行获准范围 | 归集普通设备使用及其他相关资源 | 每项有效受领服务的资源 |
| reconcile_civil_receipt | 核对获受领的民用服务 | required | 主管受领方确认符合条件的原始事件已获有效受领 | 对一次已接受的原始事件计数 | 1 项获接受的民用服务事件 |

### 过程：提供普通履约能力（`provide_service_capacity`）

#### 输入

##### 产品流

###### 民用服务办公用电（`civil_office_electricity`）

按声明的民用服务边界核算服务商汇总实测用电。拆分共用负荷，核对供应商已独立覆盖的用电。

- 选定流：民用服务使用的外购市电
- 流属性/单位：能量 / kWh
- 数量规则：可归属民用服务用电量（kWh）除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_civil_electricity`
- 来源：`ghg-product-standard`

###### 外购普通办公空间保洁（`purchased_workspace_cleaning`）

仅使用为服务商履约实际单独外购的普通保洁。拆分供应商共用作业，核对物业服务包是否已包含。

- 选定流：外购日常办公空间保洁服务
- 流属性/单位：作业人员时间 / h
- 数量规则：可归属且经核验的外购空间保洁作业时间（h）除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_workspace_cleaning`
- 来源：`ghg-product-standard`

### 过程：提供约定的民用服务（`deliver_civil_service`）

#### 输入

##### 产品流

###### 通用办公工作站设备使用服务（`general_workstation_service`）

使用汇总的可归属普通设备使用量。按有据的设备寿命使用量匹配上游设备隐含服务，避免设备运行用电同时计入设备和电力投入。

- 选定流：通用办公工作站设备使用服务
- 流属性/单位：设备使用时间 / equipment-h
- 数量规则：可归属通用办公工作站设备使用小时数除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_workstation_use`
- 来源：`ghg-product-standard`

### 过程：核对获受领的民用服务（`reconcile_civil_receipt`）

#### 输出

##### 产品流

###### 已受领的民用指纹服务事件（`accepted_civil_fingerprint_event`）

仅以匿名或汇总凭证核对主管受领方的有效受领及更正状态后，对已履约原始事件计一次。

- 选定流：一次已确认受领的原始第三方民用行政指纹服务事件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_valid_receipt`
- 来源：`unsd-cpc-3`, `ny-dcjs-receipts-2024`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_ordinary_resources | 直接及共用环境投入 | 分配前先拆分可归属履约资源。可直接归属时按实测量归属。共用设备、电力或普通支持按与消耗直接相关的有据设备使用或实测作业分配。归属量和剩余量与同一计量或供应商总量核对。 | ghg-product-standard |
| reconcile_accepted_and_rework | 重复、返工与取消事件 | 有因果关联时，将失败、取消和重复事件已实际发生且有据的作业分配至相关服务组，该部分作业不增加输出。计入任何有效受领前核对同一原始事件的全部关联报告。 | ny-dcjs-receipts-2024, ghg-product-standard |
| align_cohort_and_boundary | 跨期与复合活动 | 匹配资源观察期与受领服务组。将跨期工作及后续更正仅一次计入受影响组。不同供应商职能分开。费用仅用于证明商业角色。按每个已接受事件报告资源量须 N 为正数。 | mn-dhs-vendor, ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_valid_receipt | reconcile_civil_receipt | 一次已验证的原始民用服务事件 | 匿名完成与受领证明或匹配的汇总对账 | 服务商和受领方共同核实的民用范围、接受的合格总量及排除事件核对 | 按服务商和主管受领方证明，核实同一原始事件的实际交付及有效受领。采用汇总证据时须匹配范围并确认重复、取消及关联更正已核对。 | Item(s) | 各匿名的已接受事件或各已获证明的服务组 | 声明的服务及受领期间和关闭截止日 | 汇总的签约服务商和独立主管受领方角色 | per reference flow | 匹配证明或已核对且注明期间的受领总量及明确排除项 |
| cp_civil_electricity | provide_service_capacity | 服务商汇总用电 | 电表或供应商的汇总能耗记录 | 用电 kWh、汇总地域覆盖、观察期及普通资源边界 | 将实测电量追溯至受评服务。共用资源池使用 cp_resource_attribution 并与实测总量核对。 | kWh | 各汇总观察期 | 涵盖的履约及更正期间 | 服务商设施总体范围 | per reference flow | 有据的计量边界、相匹配的观测活动及总体资源对账 |
| cp_workstation_use | deliver_civil_service | 通用工作站设备使用 | 汇总普通设备使用及寿命凭证 | 可归属服务组的设备小时数及有据的汇总设备寿命使用量 | 用观测活动归属普通设备使用，核对共用设备。上游隐含覆盖匹配有据的设备寿命使用量，运行用电只计一次。 | equipment-h | 各设备汇总观察期 | 可归属服务商履约期间 | 服务商普通设备汇总边界 | per reference flow | 已核实的使用量、寿命基准及用电重叠核对 |
| cp_workspace_cleaning | provide_service_capacity | 外购普通办公空间保洁 | 供应商汇总活动记录 | 外购支持小时数及有据的服务范围 | 只将实际外购保洁小时数分配给可归属活动。核实供应商覆盖与纳入的共用支持池。 | h | 各供应商汇总量对应的期间 | 声明服务组的实际支持期间 | 普通供应商设施合并范围 | per reference flow | 供应商任务范围、已核对的实际工时及重叠核查 |
| cp_resource_attribution | provide_service_capacity | 分配共用资源的活动凭证 | 汇总观测或供应商资源记录 | 观测到的支持作业时间、可归属资源总量及分配依据 | 记录重要资源池的实测或观测活动，核对归属与剩余量。仅使用汇总的普通环境活动。 | h | 各观测资源区间 | 履约及相关关闭期间 | 受评服务商及供应商汇总范围 | per reference flow | 有据的因果驱动、相容的单位及已核对总量 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_accepted_events | accepted_civil_fingerprint_event | 核对排除及更正后，每一有效受领的合格原始事件计一次。只使用已核验总量，N 须为正数。 | cp_valid_receipt | 合格数量 N，单位 Item(s) | unsd-cpc-3, ny-dcjs-receipts-2024 |
| calc_civil_electricity | civil_office_electricity | 汇总可直接归属及按因果分配的用电，除以 N。 | cp_civil_electricity, cp_resource_attribution, N | kWh 每项已接受事件 | ghg-product-standard |
| calc_workstation_service | general_workstation_service | 汇总通用工作站设备经核实的可归属设备使用小时数，除以 N。采用寿命及用电口径相容的上游设备服务因子。 | cp_workstation_use, cp_resource_attribution, N | equipment-h 每项已接受事件 | ghg-product-standard |
| calc_workspace_cleaning | purchased_workspace_cleaning | 汇总可归属服务且有独立证据的实际外购普通办公空间保洁小时数，除以 N。 | cp_workspace_cleaning, cp_resource_attribution, N | h 每项已接受事件 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_anonymous_receipt | 范围及合格输出 | 通过匿名或汇总证据核实实际独立民用服务及有效受领。核实原始事件去重、更正结束及期间覆盖相容。 | 服务商与受领方匹配的汇总记录或匿名证明 |
| quality_supplier_scope | 服务商及供应商边界 | 核实实际外购支持的性质，并识别与自有或另外采购活动重叠的部分。将不可拆的更宽服务保留为本范围指纹服务的未解决项。 | 供应商范围证据、已验证的普通资源使用及边界对账 |
| quality_ordinary_inventory | 环境资源计量 | 核实代表性期间、物理单位、汇总地域及活动证据。披露缺少的重要量值或标识依据，必要时披露对其他可行因果分配的敏感性。 | 匿名资源测量汇总及资源池核对 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_civil_service_scope | 承包商及受领方角色 | 核实第三方实际履行的民用服务和主管受领方独立确认。排除刑事、判定、独立软件及独立开通作业。 | unsd-cpc-3, ny-dcjs-receipts-2024, mn-dhs-vendor |
| validate_valid_receipt_count | 已计数民用服务 | 要求同一原始事件实际履约及受领的匿名或汇总凭证。核对重复和更正状态，排除取消、未解决、未履约和仅预约事件。 | ny-dcjs-receipts-2024, ghg-product-standard |
| validate_material_resource_evidence | 前景及供应商量值 | 要求 N 大于零，量值物理相容且可归属。核实实际资源和供应商重叠已处理。关键资源标识、范围或数量有缺口时暂不用于定量。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查并核实证据后，以每项获接受的民用指纹原始服务为单位，匹配可比的独立合同范围、期间、普通资源消耗及总体环境地域。 |
| excluded_use | 刑事服务、独立筛查和判定、独立软件及开通、预约数量或基于费用的足迹估算 |
| required_metadata | 民用服务范围、独立角色、匿名凭证及汇总受领覆盖、截止日、环境资源范围及因果分配 |
| required_quality_disclosure | 计数完整性和去重、取消及返工的处理、不可拆分服务或共用供应商活动、未解决资源及审查状态 |
| update_trigger | 服务范围或服务商责任、确认或汇总覆盖、资源地域、外购普通投入或重要证据发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [联合国统计司《CPC 3.0 版分类说明》，2025 年 6 月 30 日，第 448 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448) | 85290 子类明确包括指纹服务 |
| ny-dcjs-receipts-2024 | official_guidance | [纽约州刑事司法服务部，RFP 2025-02，第 1.1–1.2 节，第 10–11 页](https://www.criminaljustice.ny.gov/pio/vendor/RFP%202025-02%20Final.pdf#page=11) | 既有第三方服务实际履约及主管机构报告的民用受领汇总。单项受领及资源量仍待核实。 |
| mn-dhs-vendor | official_guidance | [明尼苏达州人类服务部，IDEMIA 常见问题中的供应商协议、付款与监督](https://mn.gov/dhs/background-studies/faqs/idemia-transition/) | 明尼苏达州独立案例的签约服务履约，及供应商收费与行政机关独立服务分列 |
| ghg-product-standard | standard | [世界资源研究所及世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 清单边界、可归属物理活动和分配 |
