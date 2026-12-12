---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.pension-fund-management-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 英国待遇确定型养老金资产的外部酌情管理

## 1. 范围与适用性

本 PCR 适用于已完成的一个报告期，其间外部管理人对英国待遇确定型养老金计划的已投资资产实际提供酌情管理。计划受托人按特定委托将日常投资分配决策交给外部受托管理人。管理人在报告期内实际履行委托，并交付匹配的管理报告或结项记录。受托人确认收讫并核对服务和期间后计一次。经实际审查和监督、有记录决定继续既有配置的期间可计入，无须实际交易。 [来源：`unsd-cpc3-pension-management` `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025`]

CPC 3.0 子类 71640 涵盖养老金投资在资产类别之间的分配决策，适用于采用各种决策技术的服务。本 PCR 限于外部管理人与受托人分别承担角色的一项待遇确定型委托。排除缴费确定型资产、额外自愿缴费账户、一般养老金行政管理及待遇结单、单独提供的精算或投资咨询、受托人保留的政策和监督、独立托管和市场经纪，以及仅持有资产的载体运营。雇主缴款、受益人待遇权益及投资持仓在本服务清单之外。 [来源：`unsd-cpc3-pension-management` `ds-smith-trustee-2024` `tpr-fiduciary-roles`]

DS Smith 集团养老金计划受托人 2023 和 2024 财年声明列明由 Mercer Limited 在酌情管理安排下实际管理的已投资待遇确定型资产，并记载管理人实际实施及受托人复核。声明区分 Mercer 的另一顾问角色和由受托人另聘 Barnett Waddingham 提供的独立监督，并将缴费确定型及额外自愿缴费资产分列。ADM 英国养老金计划受托人 2025 财年声明记录了另一项待遇确定型委托下的真实投资与实际酌情实施，并区分咨询服务。实际研究须取得已签署委托、匹配的主动管理履行证据、对应报告期的受托方收讫和核对，以及实物资源记录。公开声明未提供完整非公开授权、所选报告确切的接受记录或前景实物清单。 [来源：`ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025`]

## 2. 产品类别身份

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.pension-fund-management-services |
| classification_refs | CPC 3.0 71640，较窄范围 |
| covered_products | 一位外部受托管理人，在一项委托及经计划受托人确认对账的期间内，实际酌情管理已投资的英国待遇确定型养老金资产 |
| excluded_products | 受托人内部作业、缴费确定型资产及额外缴费账户、咨询、精算、成员行政管理、独立托管和经纪、无管理的资产持有、投资资金及待遇支付 |
| representative_product | 一个由受托人核对的待遇确定型养老金资产酌情管理报告期，有资产配置管理或经监测续持的证据 |
| production_route | 核实生效委托及报告期 → 实际履行分配决策或经确认的受监督续持 → 编制并交付匹配的期间记录 → 与受托人核对收讫、服务及结项 |
| market_state | 已有明确的履行证据并完成报告期的待遇确定型养老金资产外部酌情管理服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向委托方养老金计划受托人实际提供已投资的英国待遇确定型养老金资产酌情管理 |
| How much | 同一外部管理人、受托人、生效委托及待遇确定型资产范围下完成且经受托人核对的一个报告期 |
| How well | 核实有效的决策授权、实际资产分配管理或受监督续持、匹配的服务记录交付，以及受托人对作业和期间的核对。 |
| How long or cycle | 使用明示且不重叠的合同报告区间并核对结项。以实际活动发生日期关联必要的结项及修正。 |
| reference_flow_link | `accepted_management_period` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经受托人核对的一个英国待遇确定型养老金资产外部酌情管理报告期 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 编码的计划受托人和外部管理人, 已签署委托及有效授权, 待遇确定型资产范围, 声明的报告区间及实际有效期, 实际管理或经监测的续持决定, 匹配报告及受托人接受, 范围变更及修正, 概化的作业地区, 供应商和实物资源覆盖 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_management_period` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 用 cp_management_period 对有效且实际履行的委托中唯一、已交付且经受托人核对的报告期计 1 Item(s)。内部报告、交易工具、下级管理机构和修正不增加产出。 |
| `measure_effective_duration` | accepted_management_period | 时间 | d | 按不重叠的生效时段汇总实际合格日历日。记录约定区间及空档、暂停与交接日期。期间长度是参考产出特征及可比性限定信息。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 受托人对外部管理人的委托已生效，所涉待遇确定型资产在服务期开始即有投资资金，或在期间内有据纳入 |
| starting_condition_role | foreground_start |
| product_classification_scope | 在一个经受托人核对的外部委托报告期内，实际酌情管理英国待遇确定型资产 |
| recursive_input_rule | 养老金基金及已投资资产作为起始条件。追踪管理人依据委托真正履行的决策、监督、落实协调、报告及结项，并追踪已核实的直接相关外购服务实物资源。 |
| upstream_dataset_requirement | 按范围、地区和活动日期，以实物单位匹配实际办公和设备资源、数字工作量、转委托作业、耗材和处理。 |
| disclosure | 声明管理人及受托人角色、实际履行时间和结项、概化实物资源作业地区、服务与供应商覆盖，以及和托管、受托人治理及已投资资产的划分。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `include_performed_management` | 纳入可归属给管理人的酌情配置审查和决定、有据续持的监督、委托范围内的落实协调，以及管理报告编制、交付与核对。受托人自己的作业、另行委托的独立监督和咨询均在边界之外。 | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025` `tpr-fiduciary-roles` |
| `split_underlying_services` | 托管持仓及集合基金头寸用作背景。仅当管理人为特定委托采购直接相关作业且实物活动可以分离时，纳入外包活动。集合投资的其他运营、无关的基金管理、独立托管、市场经纪及受托人采购的工作均在边界之外。托管记录在相关时仅用作服务履行的独立凭据。 | `ds-smith-trustee-2024` `adm-uk-trustee-2025` `tpr-fiduciary-roles` `ghgp-product-standard` |
| `reconcile_effective_period` | 将有效时段、已履行决策或有据的受监督续持、已交付报告、受托方核对和修正链接至同一委托和期间。休眠或暂停委托、只收到建议或结项待解决均无合格产出。将实际获接受的较短期间与完整期间分列，在管理人或委托范围变化时核对重叠。同一委托和范围采用一个声明的报告周期，避免对已包含在其他计数期间内的中期报告重复计数。 | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `ghgp-product-standard` |

## 6. 过程清单结构

按委托、报告期及管理人作业追踪资源。可计量时区分决策及监测、落实协调和交付活动。实际发生且证据和覆盖可核实的重大差旅、设备处理或外购支持分别建立原子交换。员工工时可用于分配，与设备使用及供应商工作量分列。资金、组合估值和持仓、缴款、待遇支付和融资排放属于另列的财务或资产组合边界，不进入本实物清单。只报告实测或独立证实且环境介质有据的前景基本流。对未观测活动注明数据缺口并暂不估量。

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| db_discretionary_management | 履行并核对待遇确定型养老金资产酌情管理委托 | required | 已生效的待遇确定型已投资资产委托、有据的酌情管理履行及匹配的受托人对账 | foreground_production | 每参考流 |

### 过程：履行并核对待遇确定型养老金资产酌情管理委托（`db_discretionary_management`）

#### 输入

##### 产品流

###### 管理人可归属用电（`manager_electricity`）

纳入所覆盖办公场所或受管理终端上实际计量的委托用电。核对场所电表与设备或供应商覆盖的重叠。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 cp_electricity 取得每参考流可归属的实测电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product-standard`

###### 可归属的办公终端生产（`workstation_production`）

纳入实际用于该委托的办公终端生产份额。有据的设备处理单独归属。

- 选定流：办公终端生产
- 流属性/单位：物品数量 / Item(s)
- 数量规则：由 cp_devices 取得每参考流可归属的办公终端生产当量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_devices`
- 来源：`ghgp-product-standard`

###### 委托管理使用的托管计算（`mandate_compute`）

纳入用于委托决策或报告的实际外购计算服务，须有供应商核实工作量单位及设备、能源和网络覆盖。

- 选定流：托管计算服务
- 流属性/单位：时间 / h
- 数量规则：按供应商工作量单位，由 cp_compute 取得每参考流可归属的实测托管服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_compute`
- 来源：`ghgp-product-standard`

###### 外购的委托专项作业支持（`delegated_operations`）

纳入管理人采购且有独立作业凭证、直接落实或核对该项委托的工作。只有已核实相容的过程数据和不重叠供应商覆盖时，才采用实际履行的服务小时。此行排除独立托管、经纪及集合基金的一般运营。

- 选定流：委托管理转包作业服务
- 流属性/单位：时间 / h
- 数量规则：由 cp_delegation 取得每参考流可归属且已核实的供应商作业服务小时。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_delegation`
- 来源：`ghgp-product-standard`

###### 已消耗的办公用纸（`office_paper`）

纳入实际用于委托记录或交付的纸张。未使用的一般采购不计入归属量。

- 选定流：办公用纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流可归属的已使用纸张质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghgp-product-standard`

#### 输出

##### 产品流

###### 已获接受的待遇确定型资产管理报告期（`accepted_management_period`）

对已签署委托范围内实际履行管理且与受托人结项记录对应的每个唯一时期计一次。将报告各版及例外处理关联至该时期。

- 选定流：经受托人核对的一个英国待遇确定型养老金资产外部酌情管理报告期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_management_period`
- 来源：`unsd-cpc3-pension-management` `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025`

##### 废物流

###### 单独收集的办公废纸（`office_paper_waste`）

纳入已单独移交且经核实处理覆盖的办公废纸。其他实际废物流及其途径另行记录。

- 选定流：单独收集的办公废纸
- 流属性/单位：质量 / kg
- 数量规则：由 cp_materials 取得每参考流可归属的办公废纸质量。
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
| `subdivide_mandate_work` | 优先将直接实测的作业和交换归属本委托。细分其他委托、咨询、缴费确定型管理、受托人作业和单独采购服务。使用有记录的因果驱动量分配剩余共用资源，例如实际工时、设备使用时间、实测工作量或面积乘使用时间。核对直接和已分配份额，并披露剩余量。 | `ds-smith-trustee-2024` `tpr-fiduciary-roles` `ghgp-product-standard` |
| `deduplicate_supplier_coverage` | 追踪管理人、关联机构或其他供应商实际承担的直接相关作业，以及各自清单已覆盖的设备、用电、计算和人员活动。不得将同一作业同时作为直接实测交换和外购支持计入。将交付、监督和对账作为一项服务的各环节，在分配前识别独立交付的产出。 | `ds-smith-trustee-2024` `adm-uk-trustee-2025` `ghgp-product-standard` |
| `match_cohort_and_driver` | 按报告间隔、实际服务时长、有效范围和供应商覆盖匹配资源与产出批次。以原报告期和实际活动日期关联结项及修正资源，各计一次。未完成时期的作业单列并保留追溯关系至结项。管理资产、投资流、业绩、费用、供款及投资相关排放均不作为实物分配依据。 | `ghgp-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_management_period | db_discretionary_management | accepted_management_period | 已签署委托、管理活动及受托人结项记录 | 编码受托人及管理人、获准的待遇确定型范围、实际起止、授权及投资状态、实际有效或暂停时段、决策或受监督续持指标、已交付报告版本、收讫、受托人对账及修正 | 将生效委托及已投资的待遇确定型资产范围与实际管理工作和交付记录匹配。取得受托人对服务对账的确认，并分列有效和未纳入时段。环境数据集不含授权细节、持仓及成员资料。 | Item(s) | 各报告期结项和后续修正 | 声明报告区间、实际有效时段及分列日期的结项活动 | 英国待遇确定型计划及有据的服务地区 | 每参考流 | 已签署委托、去标识化作业和决策状态记录、交付及相匹配的受托人对账 |
| cp_electricity | db_discretionary_management | manager_electricity | 耗电及作业记录 | 电网地区和电压、期间、实测 kWh、终端分表覆盖、专用负荷及匹配的资源池驱动量 | 匹配电表读数及相关活动。分配共用资源前区分分表计量负荷及供应商覆盖。 | kWh | 各读数或分配期 | 实际纳入作业及有日期的结项活动 | 纳入的办公及远程作业地区 | 每参考流 | 计量数据、作业记录及覆盖核对 |
| cp_devices | db_discretionary_management | workstation_production | 设备资产及使用记录 | 设备类别、合格使用量及匹配的寿命内总使用量、生产边界、有据的设备寿命及实际处理覆盖 | 匹配实际设备的生产和使用记录。仅归属纳入范围的寿命内份额。单列末端处理并避免供应商设备重复。 | Item(s) | 各设备和分配期 | 纳入范围的设备使用期和有据的设备寿命 | 纳入的设备供应及使用地区 | 每参考流 | 资产及利用量记录、寿命证据、匹配边界和设备份额核对 |
| cp_compute | db_discretionary_management | mandate_compute | 供应商工作量及边界记录 | 服务地区、实际工作量及匹配总量、明确的服务小时单位、能源、硬件及网络覆盖 | 将所管理的实际工作量与供应商记录及已核实的背景单位相匹配。不得用服务可用时段推算服务小时。核查和直接交换的覆盖重叠。 | h | 各供应商报告期 | 实际纳入范围的计算和带日期的结项 | 纳入的供应商及运营地区 | 每参考流 | 已定义供应商单位及匹配的用量、日期、范围和重叠证据 |
| cp_delegation | db_discretionary_management | delegated_operations | 外购委托支持的覆盖和活动记录 | 编码的供应商及作业范围、范围内实际服务小时及适用时经核实的共用工作量、实物边界及作业完成情况 | 匹配已采购的委托专项任务及交付记录，核实不重叠的供应商覆盖及各项活动相容的实物单位。排除独立托管和集合投资基金的日常运营。 | h | 各完成的作业和供应商报告间隔 | 实际转包作业和已核实的结项活动期 | 纳入的管理人及供应商服务地区 | 每参考流 | 匹配的采购及作业交付记录、实际工作量证据和重叠核对 |
| cp_materials | db_discretionary_management | office_paper, office_paper_waste | 耗材领用及单独废物移交记录 | 纸张品种、实际使用、有据的质量、分开移交数量及处理途径 | 将实际领用及使用匹配至本委托，采用实测或已核实的单位质量，并核对废物处理及转移记录。 | kg | 各领用或废物移交期 | 实际用料、移交及处理期 | 纳入的工作场所和处理地区 | 每参考流 | 耗材记录、计量或换算依据及移交处理证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_reconciled_periods` | accepted_management_period | 同一受托人、外部管理人、生效委托、待遇确定型资产范围和不重叠的已接受报告期组合计一次。核实有效时间为正，并有实际配置管理或经审查的续持决定。要求匹配结项有受托人核对记录。仅计划、无实质作业、未交付或未完成对账均计零。汇总合格日历日并消除重叠。部分期间与完整报告期分列。 | cp_management_period | 单位为 Item(s) 的合格报告期数量及单位为 d 的实际有效时长 | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025` |
| `assign_physical_exchanges` | manager_electricity, workstation_production, mandate_compute, delegated_operations, office_paper, office_paper_waste | 将可直接归属的数量与剩余资源池分配量相加。以合格驱动量实测值除以匹配且为正的驱动量总量，再乘以剩余资源池数量得到分配量。设备生产使用合格使用量占有据寿命内总使用量的份额。核对资源池及覆盖，确保同一作业和实际数量只计一次。 | cp_electricity, cp_devices, cp_compute, cp_delegation, cp_materials | 按各自单位计量的可归属活动数量 | `ghgp-product-standard` |
| `normalize_per_accepted_period` | 所有清单行 | 将范围内可归属的数量除以同一资源总体、明确可比的时长和委托范围内为正的已接受报告期数。一个已接受报告期及其可归属资源直接采用实测总量。汇总结果分列不足整期、范围变化和空档。 | cp_management_period、可归属活动量 | 以各自单位计量的每参考流实物交换 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_active_mandate` | accepted_management_period | 确立编码的管理人和受托人、实际委托授权及合格已投资待遇确定型资产范围。要求实际履行、带日期的交付及受托人对对应期间的确认。无交易的期间须有实际审查和经确认的续持决定。 | cp_management_period、已签署授权范围、作业记录、相关独立确认及对账 |
| `quality_attributable_resources` | 所有清单行 | 核实地区、期间及覆盖相符，使用相容的原始活动单位。区分有据未使用和不可得的实测。披露重大缺口、模型边界、重叠及分配敏感性。 | cp_electricity、cp_devices、cp_compute、cp_delegation 及 cp_materials |
| `quality_timing_and_scope` | 所有清单行 | 保留编码的期间、作业及供应商关联与实际有效时长。追踪范围变更、延迟结项及修正，省略成员资料、精确持仓、投资策略、价值或设施身份。 | cp_management_period 及带日期的运营和供应商记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_delegated_management` | 核实外部管理人基于有效委托，对英国待遇确定型已投资资产范围实际履行酌情配置管理。排除受托人治理、单独咨询、成员行政管理、无决策的持有、托管和其他独立服务。 | `unsd-cpc3-pension-management` `ds-smith-trustee-2024` `adm-uk-trustee-2025` `tpr-fiduciary-roles` |
| `validate_period_close` | 核实 1 Item(s) 对应一个唯一、不重叠的合格报告期，具有正的有效时长、匹配记录、已收讫交付件及受托人确认对账。对无交易期查证实际审查及有记录的续持决定。按实际情况排除待完成、重复、暂停及无管理活动的时段或报告期。 | `ds-smith-trustee-2023` `ds-smith-trustee-2024` `adm-uk-trustee-2025` |
| `validate_operating_inventory` | 要求与资源覆盖相符的正分母及相容的实物单位。核实各方分配和供应商覆盖不重叠，明确计量缺口，并排除作为实物数量使用的投资资金、待遇支付、组合排放及财务代理量。 | `ghgp-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 英国待遇确定型养老金资产一个经核对委托报告期的外部酌情管理服务 |
| downstream_use | 当待遇确定型资产范围、外部服务方角色、时长和实物覆盖可比时，作为运营服务投入。 |
| allowed_use | 有实物证据、实际履行且经受托人接受对账的委托报告期 |
| excluded_use | 整个养老金计划及投资组合足迹、咨询、成员行政管理、独立托管、受托人治理及货币代理量 |
| required_metadata | 编码的受托人和外部管理人、有效的待遇确定型受托范围、报告期及实际有效时段、实际管理工作或受监督续持、报告和结项状态、作业地区、供应商和实物覆盖 |
| required_quality_disclosure | 有效时长及排除项、适用时无交易证据、报告及修正时间、边界和分配、供应商重叠、数据缺口及敏感性 |
| update_trigger | 申报的委托范围、有效期、提供商或参与供应商、作业交付方式、分配驱动量或重要实测作业变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-pension-management | official_guidance | 联合国统计司，《CPC 3.0 解释性说明》，2025 年 6 月 30 日，第 393–394 页，子类 71640、71690 及 71702。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=393 | 养老金投资配置决策管理与行政管理、咨询和无管理的资产归集区分。 |
| ds-smith-trustee-2023 | literature | DS Smith 集团养老金计划受托人，截至 2023 年 4 月 30 日年度实施声明，第 1 节第 1–2 页及第 6 节第 8–9 页。 https://www.dssmith.com/contentassets/a08edd37be584cfa8d9675fb20cbc3ac/ds-smith_implementation-statement-30-april-2023-vff.pdf#page=1 | 实际已投资的待遇确定型资产、具名受托管理人、受托人复核与独立区分的咨询及缴费确定型角色。无匹配的非公开合同或实物数量。 |
| ds-smith-trustee-2024 | literature | DS Smith 集团养老金计划受托人，截至 2024 年 4 月 30 日年度实施声明，第 1 节第 1–2 页及第 6 节第 9–10 页。 https://www.dssmith.com/contentassets/a08edd37be584cfa8d9675fb20cbc3ac/ds-smith---implementation-statement.pdf#page=1 | 另一年度的待遇确定型委托履行及受托人复核报告，区分咨询、独立监督和下层资产管理角色。未提供研究所选服务结项或实物数量。 |
| adm-uk-trustee-2025 | literature | ADM 英国养老金计划受托人，截至 2025 年 3 月 31 日年度参与政策实施声明，第 1 及第 3 节，PDF 第 1、4 页。 https://be.v3.aptiaoneview.co.uk/resources/files/ADM%20UK%20Pension%20Plan%20Implementation%20Statement%202025.pdf#page=4 | 另一项英国待遇确定型资产委托的实际资产投资及酌情管理，和同一提供商的咨询区分。无研究所需的匹配条款、接受或实物清单。 |
| tpr-fiduciary-roles | official_guidance | 英国养老金监管机构，《Tender for fiduciary management services》，受托管理委托下的投资服务、监督及委托各节。 https://www.thepensionsregulator.gov.uk/en/document-library/scheme-management-detailed-guidance/funding-and-investment-detailed-guidance/tender-and-set-objectives-for-investment-service-providers/tender-for-fiduciary-management-services | 区分受委托的决策、咨询和受托人保留的监督。特定委托范围、履行及实物资源须有研究证据。 |
| ghgp-product-standard | standard | 世界资源研究所及世界可持续发展工商理事会，《产品生命周期核算与报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 分析单位、系统边界、数据质量及实物归属。无个案对应实物数量。 |
