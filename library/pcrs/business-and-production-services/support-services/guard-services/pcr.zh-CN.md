---
pcr_id: pcr.business-and-production-services.support-services.guard-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 外包无武装室内展览保护服务的已验收期间

## 1. 范围与适用性

本 PCR 适用于一个已完成的外包无武装室内展览保护服务期间的环境清单。外部服务商实际提供在场保护，由接收机构按商定的管理范围确认已履行。CPC 3.0 子类 85250 涵盖由受雇人员提供的保护服务，本 PCR 覆盖其中范围较窄的室内展览保护。[来源 `unsd-cpc3-guard-services`、`house-oig-historical-guarding-2019`、`gao-contracted-guarding-2011`]

美国国会历史监督记录证实，外部无武装人员曾实际提供室内展览保护。美国政府问责局的独立审计印证，曾使用外包人员实际保护室内藏品。听证记录支持无武装范围，独立审计支持室内外包服务。两份历史记录证实服务确已发生。环境研究仍须以匹配的匿名凭证核实单个报告期间、合同范围和接收方验收。[来源 `house-oig-historical-guarding-2019`、`gao-contracted-guarding-2011`]

仅纳入有凭证的保护服务及可归属的常规资源。排除单独接待、访客筛查、武装活动、动物协助保护、机动及巡逻服务、警务、电子安防系统和咨询。合并供应其他职能时，须有证据分开后才可纳入符合范围的服务期间。清单投入采用汇总物理活动量，排除个人资料和安保作业记录。[来源 `unsd-cpc3-guard-services`、`house-oig-historical-guarding-2019`、`gao-contracted-guarding-2011`、`ghgp-product-standard`]

## 2. 产品类别标识

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.guard-services |
| classification_refs | CPC 3.0 85250，范围更窄 |
| covered_products | 已届满且通过验收的一个外包无武装室内展览保护期间 |
| excluded_products | 接待、访客筛查、武装、机动、巡逻或动物协助服务、警务、电子系统及咨询 |
| representative_product | 一个已完成且经核实的合同服务报告期间，具有接收方验收凭证 |
| production_route | 获授权服务范围 → 实际交付一个保护期间 → 确认接收并核对汇总环境数据 |
| market_state | 已届满范围内的历史或研究期实际履行及已验证的接收方验收 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 交付一个已验收的外包无武装室内展览保护报告期间 |
| How much | 记录和验收后的同一服务期间计一项 |
| How well | 按去标识合同和期间关联，将实际无武装室内展览服务及已届满边界与接收方验收记录匹配 |
| How long or cycle | 纳入验收通过的已届满报告期间及可归属准备或核对。仅声明允许披露的粗粒度汇总服务时长类别及相关报告期范围。 |
| reference_flow_link | `accepted_indoor_guarding_interval` |

| Field | Value |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的外包无武装室内展览保护期间 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 匿名服务商与接收方合同关联; 经核实的无武装室内展览服务; 已届满的粗粒度时长类别; 实际交付和接收方验收; 已厘清的混合服务边界; 无重叠及报告截止状态; 兼容的环境地理与供应商范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_accepted_guarding_interval` | accepted_indoor_guarding_interval | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按 cp_acceptance 计一个已届满且验收通过的期间，以报告期间为服务单位。重复记录、部分证明或核对条目不增加数量。排除拟提供、待厘清或重叠服务，研究提取记录排除作业详情。 |

## 5. 系统边界

### 边界概化

| Field | Value |
| --- | --- |
| declared_starting_condition | 外部保护服务商已接受约定的无武装室内展览交付范围 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一个已届满报告期间内实际交付并获验收的室内展览无武装在场保护 |
| recursive_input_rule | 将服务商、接收方及供应商可归属的物理资源份额合并至一项产出。区分其他职能、其资源及一般展览清单。 |
| upstream_dataset_requirement | 采用与实际可归属用量及可披露的地理范围相匹配的供电、普通服装、外购洗涤、运输及其他重要数据集。避免外购组合和上游清单重叠。 |
| disclosure | 披露匿名角色与资格凭证、粗粒度时长类别、验收状态、范围内环境数量、重要遗漏及资源分配。地点、作业和个人详情不纳入研究提取记录。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_delivered_guarding` | provide_contracted_indoor_guarding | 纳入可归属行政准备和实际提供的服务，确认属于外包无武装室内展览保护。要求匹配的接收方验收。排除接待、筛查、其他安保种类和展览运营。 | `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` `ghgp-product-standard` |
| `boundary_accounting_window` | provide_contracted_indoor_guarding | 边界止于已核对的届满期间。只使用相关保管方提供的匹配汇总范围和验收状态。区分未完成或排除的职能。对互不重叠的验收期间，更正及共享准备工作只计一次。 | `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` `ghgp-product-standard` |
| `boundary_ordinary_resources` | provide_contracted_indoor_guarding | 建筑用电、普通工作服、洗涤、普通工作相关出行及其他重要物理资源须有实测和关联方可归属。筛查耗材、废物和直接排放。共享空间仅按有凭证且兼容的物理因子计入。排除参观人员活动和一般展览负荷。 | `ghgp-product-standard` |
| `boundary_public_extract` | provide_contracted_indoor_guarding | 研究提取范围限于汇总环境活动、匿名验收、粗粒度已届满时长及供应商边界。原始作业及个人记录由各保管方留存于清单之外。费用和工资仅作记录背景。 | `ghgp-product-standard` |

## 6. 过程清单结构

针对同一已交付服务，各方常规资源仅归属一次。筛查重要能源、其他耗材、废物和直接排放，有凭证时纳入常规支持活动。区分合同服务资源及场所一般展览清单。环境记录仅保留可安全披露的汇总值，作业和个人信息由保管方留存。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| provide_contracted_indoor_guarding | 提供并核对外包室内展览保护服务期间 | required | 同一已届满期间的实际外包无武装室内展览保护服务及匹配的匿名验收 | foreground_production | 每声明的参考流 |

### 过程：提供并核对外包室内展览保护服务期间（`provide_contracted_indoor_guarding`）

#### 输入

##### 产品流

###### 可归属建筑用电（`guarding_building_electricity`）

仅计入提供范围内服务所用的可归属实测电量。以不识别地点的环境汇总核实建筑及供应商边界。排除一般展览负荷和另行建模的电量。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 确定的可归属实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 普通工作上衣制造份额（`guarding_ordinary_work_shirt`）

仅在实际为该项服务供应普通工作服，且制造份额可按有凭证测量分配时计入。匹配实际纺织产品类别。材质或产品范围不同的普通衣物达到重要性时分开建模。

- 选定流：普通纺织工作上衣
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：由 cp_clothing 确定的普通衣物制造可归属份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_clothing`
- 来源：`ghgp-product-standard`

###### 普通工作服洗涤（`guarding_ordinary_laundry`）

仅在实际提供可归属的普通衣物洗涤，且清单与每 kg 处理纺织品兼容时使用。另行计入投入前核实用水、电力、耗材和运输范围。

- 选定流：外购普通纺织品洗涤服务
- 流属性/单位：接受服务的纺织品质量 / kg
- 数量规则：由 cp_laundry 确定的实测可归属洗涤纺织品质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_laundry`
- 来源：`ghgp-product-standard`

###### 普通工作相关客运（`guarding_passenger_transport`）

采用实际外购普通工作出行的汇总数据，须可归属到研究服务交付，并与一般通勤分开。使用匿名运输方式类别和兼容服务清单。排除安保作业移动，研究中不保留逐次出行或地点信息。

- 选定流：外购普通客运服务
- 流属性/单位：客运活动量 / person-km
- 数量规则：由 cp_transport 确定的可归属汇总客运活动量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：`ghgp-product-standard`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已交付且验收的合同服务期间（`accepted_indoor_guarding_interval`）

以匹配的匿名服务商及接收方记录和粗粒度时长范围，计一个已届满且验收的外包无武装室内保护期间。

- 选定流：已验收的外包无武装室内展览保护期间
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_acceptance`
- 来源：`unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_guarding_resources` | provide_contracted_indoor_guarding | 按记录的服务范围区分实际保护、共用管理及其他外供职能。能够直接归属时优先使用实测常规环境资源。同一份额只计一次，更广的展览或相关合同分别处理。 | `ghgp-product-standard` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` |
| `allocate_ordinary_resource_shares` | provide_contracted_indoor_guarding | 对同一组成部分及实际观察期间，采用有凭证的汇总物理因子，如场所计量用量或经验证的普通洗涤质量份额。总量须经核对、完整且为正，归属份额不得超出总量。仅采用可安全披露的使用汇总证据。合同费用和人员数量不用于物理分配。 | `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | provide_contracted_indoor_guarding | accepted_indoor_guarding_interval | 匿名服务商及接收方状态证明 | 不识别主体的期间关联、覆盖服务类型、外包交付、粗粒度已届满时长类别、接收方验收、组合排除项及无重叠确认、核对截止状态 | 采用保管方对实际范围内外包保护、已届满核算期间和匹配验收的证明。匹配粗粒度报告边界，并核实保管方记录中的范围差异已解决。研究仅使用汇总或匿名状态。 | Item(s) | 各已验收且无重叠的报告期间 | 已届满报告范围至核对 | 仅匿名服务商与接收方角色 | 每声明的参考流 | 匹配的核准范围、实际履行及验收证明 |
| cp_electricity | provide_contracted_indoor_guarding | guarding_building_electricity | 汇总计量及分配说明 | 可披露的供电区域、观察汇总 kWh、匹配资源边界、核对的归属及总资源测量值、供应重叠 | 采用相关活动的汇总计量供电。核实期间及范围相容，并确认归属份额有物理凭证。核对用电覆盖重复，仅提取汇总测量值。 | kWh | 各相容汇总计量期间 | 实际观察且在范围内的普通能源可归属用量 | 适于匿名报告的环境供电地理范围 | 每声明的参考流 | 汇总计量说明、纳入及总范围确认和供应商边界 |
| cp_clothing | provide_contracted_indoor_guarding | guarding_ordinary_work_shirt | 普通服装及使用汇总记录 | 普通纺织品类别、实际使用汇总及有凭证的终身使用份额、制造清单范围 | 将纺织品匹配相容制造数据集，使用有记录的汇总使用量及兼容的终身使用总量。区分服装处理与单独供应的服务。 | Item(s) | 各普通衣物类别和相容使用期间 | 实际观察且可归属到验收服务的使用 | 匿名纺织品及供应区域 | 每声明的参考流 | 兼容产品及有凭证的普通使用份额和制造范围 |
| cp_laundry | provide_contracted_indoor_guarding | guarding_ordinary_laundry | 普通洗涤汇总记录和供应商清单 | 实际观察的合格纺织品质量、供应商兼容单位和所含用水、电力、耗材及运输、适用时的共享负荷份额 | 将实际服务质量匹配兼容的供应商清单。共享洗涤负荷采用有凭证的物理分配，并筛查其他重要资源重叠。 | kg | 各兼容的汇总洗涤报告窗口 | 范围内实际观察的普通纺织品洗涤 | 不识别主体的供应商边界及大区 | 每声明的参考流 | 汇总质量说明及供应商范围或重叠凭证 |
| cp_transport | provide_contracted_indoor_guarding | guarding_passenger_transport | 普通运输活动汇总及上游凭证 | 兼容的普通出行方式类别、汇总可归属 person-km、地理数据集类别和供应商范围 | 采用可归属且不识别个体的客运距离汇总及兼容服务清单。核实范围并排除普通通勤、可识别个人的出行数据和安保作业移动。 | person-km | 各兼容的汇总服务报告窗口 | 实际纳入范围的普通工作相关出行汇总 | 兼容的粗粒度汇总运输地理范围 | 每声明的参考流 | 经授权活动汇总、服务单位及边界匹配 |

### 计算规则

| rule_id | applies_to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `reconcile_accepted_guarding_output` | accepted_indoor_guarding_interval | 每个已届满、已验收及去重的合格服务期间计一项。匹配同一期间的实际交付、已厘清的服务范围和接收方验收。排除不完整、拟提供或待厘清的范围及重叠记录。 | cp_acceptance | 以 Item(s) 表示的已验收服务期间数 | `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` |
| `attribute_ordinary_guarding_resources` | all input rows | 按交换流加总实际直接归属量及兼容共享份额。各共享量等于有记录的资源池量乘以合格物理因子量，再除以经核对的正因子总量。仅使用汇总实物量并避免供应商重复覆盖。 | cp_electricity、cp_clothing、cp_laundry、cp_transport 及匹配物理分配凭证 | 各兼容交换流的可归属数量 | `ghgp-product-standard` |
| `normalize_guarding_inventory` | all inventory rows | 单个期间按声明参考流报告各可归属数量。只对可比期间汇总无重叠范围的同类数量，再除以去重验收期间正数。不同粗粒度时长类别分别保留，披露缺失活动。 | cp_acceptance 及范围内汇总活动 | 每声明参考流的数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_guarding_acceptance` | accepted_indoor_guarding_interval | 核实已届满服务的验收及范围凭证，保护所有可识别信息或作业数据。验收或时长证据缺失时保留为待解决，不计为产出。 | cp_acceptance 各方匹配的匿名证明 |
| `quality_ordinary_resources` | all inventory rows | 匹配物理或外购服务单位、相容期间及供应商范围，披露重要缺口。区分有凭证未发生、有依据排除和数据不可得。排除以服务费、人员或访客数量推算。 | 汇总实物测量、边界凭证及匹配供应商清单 |
| `quality_comparable_guarding_scope` | provide_contracted_indoor_guarding | 比较相容的已届满时长类别、纳入常规活动、外包及环境资源边界。披露差异时保护匿名性，资源范围不同时明确比较限制。 | 无识别详情的可比粗粒度期间及供应商元数据 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_guarding_service` | provide_contracted_indoor_guarding | 核实单独有证据的外包无武装室内展览保护服务。排除筛查、仅接待、武装、动物协助、巡逻或机动服务、警务、电子监控系统、咨询以及无法分开的组合服务产出。 | `unsd-cpc3-guard-services` `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` |
| `validate_guarding_interval` | accepted_indoor_guarding_interval | 唯一匹配且已届满并验收的服务期间恰计 1 Item(s)，须有粗粒度时长类别。排除重复、待解决或未来期间。研究字段排除地点及作业记录。 | `house-oig-historical-guarding-2019` `gao-contracted-guarding-2011` `ghgp-product-standard` |
| `validate_guarding_inventory` | all inventory rows | 核实明确的物理分子单位、正且去重的验收期间分母及相容物理因子。排除重复资源及货币替代量，仅保留匿名、汇总的环境凭证。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 一个已验收外包无武装室内展览保护期间的服务清单 |
| downstream_use | background_dataset |
| allowed_use | 采用可安全披露的汇总测量值，对可比且已验收的外包保护服务做环境建模 |
| excluded_use | 安保作业、评估或人员配置设计、程序、其他排除服务、场所识别或个人记录 |
| required_metadata | 参考范围、匿名保管与验收、粗粒度时长类别、环境和供应商边界及物理分配 |
| required_quality_disclosure | 证据与可比性限制、资源与地理汇总、重要覆盖缺口和无重叠核验 |
| update_trigger | 验收服务范围、时长类别、相关资源覆盖或供应商及分配边界变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-guard-services | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，子类 85250，第 448 页。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=448 | 由受雇人员提供保护服务及保护服务的分类范围。 |
| house-oig-historical-guarding-2019 | literature | 美国众议院监督听证会，监察长陈述，2019 年 9 月 18 日，CHRG-116hhrg38520，PDF 第 28 页，印刷第 24 页，提取文本第 814–815 行。https://www.govinfo.gov/content/pkg/CHRG-116hhrg38520/pdf/CHRG-116hhrg38520.pdf#page=28 | 历史上实际履行的外包无武装室内展览保护职能凭证。本 PCR 仅采用服务发生和类型信息。 |
| gao-contracted-guarding-2011 | literature | 美国政府问责局，GAO-11-601，PDF 第 28 页，印刷第 24 页，PDF 提取文本第 1219–1222 行。https://www.gao.gov/assets/gao-11-601.pdf#page=28 | 独立历史凭证印证室内藏品外包保护实际发生。听证记录确认无武装子类。研究所需期间验收与环境数量须另行取证。 |
| ghgp-product-standard | standard | WRI 和 WBCSD，《产品生命周期核算与报告标准》，第 6–9 章。https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、活动边界、物理数据和兼容分配。案例资源数量与范围须另行取得。 |
