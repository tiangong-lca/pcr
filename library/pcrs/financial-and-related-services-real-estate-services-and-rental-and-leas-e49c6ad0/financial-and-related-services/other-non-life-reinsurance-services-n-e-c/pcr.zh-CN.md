---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-reinsurance-services-n-e-c
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 英国原保险法律费用保障的成数再保险

## 1. 范围与适用性

本 PCR 适用于一个有据报告期内，由独立法人再保险人按有据比例承接英国原保险人直接承保的一个明确法律费用保障组合。分出人保留对原保单持有人的直接责任。在原保险与再保险合同两个层面识别独立的法律费用保障。原保险保障随另一产品一起销售时，仅在分别承保的法律费用合同及其分出可与其他风险独立识别时纳入。关联方再保险人具有独立法人地位且实际承担风险有据时亦可适用。[来源：`unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024`]

CPC 3.0 组 714 涵盖承担另一保险人原先承保风险的服务。原法律费用保险归入 71339。在本范围内按成数分出的服务比其他未另分类非寿险再保险 71439 的范围更窄。排除接收分保后再转分保、寿险、意外或健康险、车辆损失或机动车责任、运输、财产和一般责任再保险（71435），以及法律费用组合以外的援助险或其他杂项险。排除单独的法律咨询、未实际承担风险的理赔管理、原保险经营、诉讼活动及投资。[来源：`unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-uk-company-profile`]

英国分出人的 2024 年度账目单列直接承保的法律费用保险、分入再保险及其他业务。当时名为 DAS Legal Expenses Insurance Company Limited 的分出人报告，原 ERGO 合同结束并入账过渡后，与 ARAG SE 订有分出成数再保险合同。ARAG SE 的年报记录了与同一合同有关的分入再保险。英国分出人于 2025 年 1 月更名为 ARAG Legal Expenses Insurance Company Limited。所引财报证明实际履行的业务关系及各方身份。研究须另凭证据确定具体原保险法律费用组合、生效区间和份额，以及报告期核对情况。[来源：`arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` `arag-uk-company-profile`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-non-life-reinsurance-services-n-e-c |
| classification_refs | CPC 3.0 71439，较窄 |
| covered_products | 依据比例再保险合同，在可核对的有据报告期内实际承接英国独立原法律费用保障组合的风险份额 |
| excluded_products | 原保险、转分保、援助险及一般责任等其他险种、法律及诉讼服务、单独管理、仅有组合转移或提前结清，以及投资活动 |
| representative_product | 分出人与再保险人之间已匹配的一个完整报告期内，为已附着的原法律费用保障组合提供的成数保障 |
| production_route | 核实原保险资格和生效合同 → 核对附着风险与有效份额 → 证明实际承担选定期间风险 → 双方结期并核对 |
| market_state | 独立再保险人按有效合同实际提供风险承担服务，能够核实相应组合及报告期 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为一个明确的英国直接承保法律费用保障组合提供成数风险承担 |
| How much | 已核对的一期再保险报告期，对应确定的分出人、再保险人、法律费用组合及有效比例份额 |
| How well | 核实已签订条款、合格原保险附着情况、实际为正的承保时间及份额，以及双方核对后的报告期记录。合格报告期可无理赔及现金收付。 |
| How long or cycle | 一个确切再保险报告区间，声明起止边界、附着或份额变动及报告期核对结果。关联可归属后续处理并另列其发展状态。 |
| reference_flow_link | `covered_period` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一个英国原保险法律费用保障组合经核对的成数再保险报告期 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的分出人及再保险人和关联关系, 合同及补充协议索引, 原保险保障和组合定义, 地理范围及核算区间, 有据的分出份额和附着基础, 有效保单数和保单时间, 已核对的报告期及转移或清理标记, 供应商及资源覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_period_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 依据 cp_period，对同一有据组合和再保险关系的每个唯一已完成报告期计 1 Item(s)。承保的原保单、单笔交易或理赔均不单独形成产出。 |
| `measure_exposure_context` | covered_period | 时间及比例份额 | 保单日和无量纲份额 | 汇总各合格保单在报告区间内经核实的有效时间，记录有效保障保单日。区分生效份额不同的时段以及重叠或转移的风险敞口。保障敞口和合同份额作为限定信息，与参考流计数及实物分配分开。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已签订的再保险合同覆盖原先直接承保的英国法律费用保单，并有经核实的合格附着业务及生效份额 |
| starting_condition_role | foreground_start |
| product_classification_scope | 独立法人再保险人在一个已核对报告期内按比例承担明确的英国原保险独立法律费用风险 |
| recursive_input_rule | 将原保险作为声明的起始条件，仅纳入再保险人及分出人在同一合同接口发生的增量实测资源。核对供应商覆盖并确保每项实物交换只计一次。 |
| upstream_dataset_requirement | 将外购电力、设备、托管及其他支持、耗材和废物处理与有据活动、期间、地区、单位和供应商边界相匹配。 |
| disclosure | 报告合同和组合、期间及保障发展状态、假设及补充协议、各角色资源、服务时间、重叠核对、分别记录的后续工作以及实物数据缺口。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `bound_assumed_risk` | 纳入再保险人针对报告期实际进行的合同管理、敞口记录、监测及结期，包括范围内分出人新增的报告及核对工作。以实际附着保障确认服务。排除原保险、定价咨询、原保险理赔及法律服务、投资、收购和其他业务线。 | `unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `reconcile_reporting_period` | 匹配合同及补充协议、原保险合格附着风险和有效天数、生效份额及双方报告期记录。计数前解决合同重叠、缺口和变动。提前结清或收购事件不计产出，另行识别替代合同。若发生理赔或追偿，记录其状态。保障的资格不取决于理赔发生或现金结算。 | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `trace_later_treaty_work` | 通过可追溯标识将归属于同一分出风险的后续管理及追偿工作和原期间关联。另行记录资源发生时间，各交换只计一次。区分旧合同的存量清理及其他服务。披露未完整发展的业务或不可得的处理数据。 | `arag-uk-cedent-fy2024` `ghgp-product-standard` |

## 6. 过程清单结构

按活动区分再保险人的作业、分出人的增量合同作业及外购支持。记录经过计量的办公与电子作业、场所能源、设备生产、外购计算及其他支持、耗材及适用的废物或设备处理。对于有据可归属的商务出行等其他实际重大交换，分别增列原子行。实际前景排放及其受纳环境明确时记录直接排放。保费、佣金、准备金、担保、追偿及支付分别记为财务证据。实物清单保留实测能源、材料、交通或服务数量及其单位。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| legal_expense_quota_share | 提供并核对法律费用风险承担期间 | required | 匹配独立法人各方、实际比例承担、原保险保单附着及已结束报告期 | foreground_production | 每参考流 |

### 过程：提供并核对法律费用风险承担期间（`legal_expense_quota_share`）

#### 输入

##### 产品流

###### 合同作业的外购电力（`office_electricity`）

纳入专门计量的电力或可归属的办公室及远程作业用电。核对计量及供应商边界。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流应归属的实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 笔记本电脑生产份额（`laptop_production`）

设备有重大影响时，按有据的使用量分配实际设备生产。设备运行保留在电力或供应商边界内。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_devices 取得每参考流应归属的笔记本电脑生产份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_devices`
- 来源：`ghgp-product-standard`

###### 托管计算服务（`hosted_computing`）

纳入实际使用且有重大影响的托管计算，并以匹配所用资源且经过核实的供应商服务小时计量。记录基础设施、能源和网络覆盖，另行记录其他外购支持。

- 选定流：托管计算服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_supplier 取得每参考流应归属且经核实的服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`ghgp-product-standard`

###### 实际消耗的办公纸张（`office_paper`）

纳入有计量且实际用于合格再保险合同服务的纸张。

- 选定流：办公打印纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的用纸量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 经核对的实际风险承担期间（`covered_period`）

每个唯一再保险人与分出人关系、合同、法律费用组合及已核对报告期计一次。同一报告期内保留附着和份额变动。

- 选定流：一个英国原保险法律费用保障组合经核对的成数再保险报告期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_period`
- 来源：`unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

纳入单独移交且有处理记录的可归属废纸。其他实际废物流及处理另行识别。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流应归属的办公废纸量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `subdivide_party_resources` | 优先归属再保险合同的实测直接交换。区分原保险、其他合同业务和独立销售的管理服务。按各方和资源池细分共用设施、设备和作业。有因果依据时使用实测设备时间、面积与占用时间或相匹配的作业及计算用量。同期资源池总量覆盖各使用方，并披露未分配量。 | `arag-uk-cedent-fy2024` `ghgp-product-standard` |
| `separate_financial_coverage` | 将合同份额和金额作为风险和财务范围证据。按实测或有理据的因果驱动量计算实物份额。保费、理赔额、限额、投资及合同成数不用于实物数量及分配。报告、理赔或追偿不另计共产品。 | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` `ghgp-product-standard` |
| `deduplicate_support_and_tail` | 核对集团共用资源、供应商服务组合及分出人实际新增作业。有重叠的共用或供应商覆盖交换只计一次，仅分配互不重叠的有据份额。根据保障期间及实际活动日期关联可归属的后续工作，并核对当期总量。 | `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_period | legal_expense_quota_share | covered_period | 合同保障及报告期核对记录 | 编码的各方、合同条款及补充协议、原保险类别及合同标识、实际附着和终止、各生效份额区间、有效数量和天数、报告及存量业务索引、双方核对 | 匹配签订的合同、合格原保险保障、分出记录及再保险承担记录。核对期间差异，标明转移、理赔状态，并另列结算或应计情况。 | Item(s) | 各报告期与保障变动 | 选定报告期及单列日期的可归属后续作业 | 英国原保险组合及有据合同各方 | 每参考流 | 签订的条款、原保单关联凭据及匹配的报告期台账 |
| cp_electricity | legal_expense_quota_share | office_electricity | 电量表及场所使用记录 | 供电地区和电压、区间、kWh、电表层级、专用份额及资源池驱动量 | 核对专用负荷、下级计量表及供应商覆盖。按匹配的实测活动分配剩余电力。 | kWh | 各计量期间 | 实际报告期工作和单列日期的后续工作 | 纳入的办公室及远程作业地区 | 每参考流 | 电表读数、匹配活动和计量平衡 |
| cp_devices | legal_expense_quota_share | laptop_production | 资产及设备使用记录 | 设备类型、使用量和匹配总量、生产边界和使用寿命、已分配及供应商覆盖 | 核实资产和匹配的生产清单。按有据用量分配，并检查寿命内份额及供应商重叠。 | Item(s) | 各设备及分配期间 | 可归属期间和有据的设备寿命 | 纳入的设备使用及供货地区 | 每参考流 | 资产及用量台账、有据寿命和分配平衡 |
| cp_supplier | legal_expense_quota_share | hosted_computing | 供应商服务用量及覆盖 | 可归属与总服务小时、供应商地区和经核实的单位、硬件、电力及网络范围 | 将实际服务和工作量与供应商证据匹配。其他外购支持采用各自单位，核查与现场实测及其他供应商交换的重叠。 | h | 各供应商报告期 | 实际纳入服务期间 | 有关供应商及用户地区 | 每参考流 | 匹配的服务单位及覆盖定义、工作量与重叠核查 |
| cp_materials | legal_expense_quota_share | office_paper, office_paper_waste | 耗材及废物记录 | 实际纸张品种、领用、实测质量及有据废物移交与处理途径 | 将领用和转移匹配至所归属作业。采用实测或有据单位质量，并核对废物途径和既有覆盖。 | kg | 各领用或废物移交 | 实际资源消耗和处理期间 | 纳入的作业及处理地区 | 每参考流 | 使用追踪、质量依据及接收处理记录 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_unique_periods` | covered_period | 对合同、各方、法律费用组合和已完成报告期匹配且实际附着风险持续时间为正的每个唯一记录计一件。份额及天数是独立的风险敞口字段。在同报告期内细分变化条款，处理附着或来源重复。 | cp_period | 已交付且核对的报告期，单位 Item(s) | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `attribute_disjoint_work` | office_electricity, laptop_production, hosted_computing, office_paper, office_paper_waste | 将直接数量与剩余资源量的归属份额相加。剩余资源量乘以可归属实测驱动量除以匹配且为正的资源池总量。核对再保险人、分出人和供应商重叠，同一计量或后续作业仅计一次。 | cp_electricity、cp_devices、cp_supplier、cp_materials | 按各自单位计量的可归属交换量 | `ghgp-product-standard` |
| `normalize_inventory` | 所有清单行 | 将可归属交换量除以同一组合、期间长度、风险敞口及资源边界内为正的匹配报告期数。单一期采用实际总量。汇总可比期间时，报告明确分层、另行追溯的后续作业和汇总计数。 | cp_period、可归属交换量 | 每参考流按自身单位计量的交换量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_attached_cover` | covered_period | 核实合格原保险、双方角色、实际附着、生效份额、结期及双方核对的履行情况。分别记录仅属财务证据的资料、无理赔状态及任何旧合同或替代保障。 | cp_period、合同条款、原保险及核对后的报告期记录 |
| `quality_physical_scope` | 所有清单行 | 核实实际可归属数量、覆盖、分配及处理。区分有据的未发生和无法取得计量或供应商数据。披露重大数据缺口并检验分配敏感性。 | cp_electricity、cp_devices、cp_supplier、cp_materials 及不重叠资源池证据 |
| `quality_temporal_trace` | 所有清单行 | 匹配保障与资源区间，按实际活动期区分后续工作。记录发展状态及未完成的后续处理。保留追溯标识，省略保单持有人及诉讼内容。 | cp_period 及带日期并核对的资源记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_assumption` | 核实有据的原法律费用保障、独立法人各方、已签订比例再保险合同、为正的合格附着及分出人保留的直接责任。排除原保险、转分保、其他险种及未承担风险的服务。 | `unsd-cpc3-legal-expense-reinsurance` `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `validate_reference` | 核实 1 Item(s) 对应一个已完成的匹配报告期及组合。确认时长、实际附着、有效份额和双方核对。排除重复记录，分别处理提前结清、替代合同及旧业务清理。核查理赔次数及货币金额均未进入参考计数。 | `arag-uk-cedent-fy2024` `arag-se-assuming-fy2024` |
| `validate_inventory` | 要求分母为正且边界匹配，并有重大实物及外购服务交换证据、可解释的各方和供应商分配及核对的资源池总量。确认完整性前，明确报告期准确边界、数据缺口及发展状态。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 英国原法律费用保障一个已核对报告期的外购比例再保险服务 |
| downstream_use | 用于法律费用组合、时长、风险附着、资源及各方角色可比的背景服务投入 |
| allowed_use | 单一期或已声明可比多期实际交付且有据核对的法律费用成数再保险保障 |
| excluded_use | 一般再保险足迹、原保险、其他险种、单独法律服务、投资和基于货币金额的替代数据 |
| required_metadata | 编码的交易双方及关联关系、再保险合同、原保险保障和地域、期间、生效份额、敞口及核对、报告发展状态、供应商及分配 |
| required_quality_disclosure | 范围、实际证据及数据缺口、保障和存量清理时间、不重叠的资源处理、重叠核查、驱动量敏感性及排除项 |
| update_trigger | 组合资格、附着或份额、合同各方或期间、工作方式、地区、供应商或重大资源覆盖发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-legal-expense-reinsurance | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，印刷页 387–388，子类 71339、71435、71439 及组 714。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=387 | 直接法律费用保险、以承担其他保险人原始风险为特征的再保险以及其他未另分类非寿险再保险的分类。 |
| arag-uk-cedent-fy2024 | literature | ARAG Legal Expenses Insurance Company Limited，2024 财年申报审计账目，PDF 第 4 页（主要业务）、43–44 页（附注 2–3）、第 52 页（附注 20）及第 56–57、70 页（附注 31）。 https://find-and-update.company-information.service.gov.uk/company/00103274/filing-history/MzQ4MDUyMTQ1NWFkaXF6a2N4/document#page=44 | 证明与分入或其他险类区分的实际直接法律费用业务、2024 年转换期起与 ARAG SE 实际运行的成数合同、保留的直接责任及关联关系。具体组合附着、份额、期间结算及资源数据须另有研究证据。 |
| arag-se-assuming-fy2024 | literature | ARAG SE，在英国公司注册处申报的《2024 年度报告》，管理报告，PDF 第 12–13 页（印刷页 9–10），分入再保险。 https://find-and-update.company-information.service.gov.uk/company/FC039732/filing-history/MzQ3NjIwNzY0M2FkaXF6a2N4/document#page=12 | 承担方印证来自同一英国分出人的分入合同业务，无特定组合附着、分出比例、结算凭证或实体清单默认数据。 |
| arag-uk-company-profile | literature | ARAG 集团，英国业务简介，业务发展及英国现状章节。 https://www.arag.com/en/company/locations/uk/ | 收购背景以及保险与法律服务的不同角色。一般集团背景，无匹配的合同及实物数据。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、系统边界、实测资源及实物分配。无具体合同的交换数量。 |
