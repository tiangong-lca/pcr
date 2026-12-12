---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.accidental-death-and-dismemberment-insurance-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 意外死亡和伤残保险服务

## 1. 范围与适用性

本 PCR 适用于直接保险人向已参保的雇主团体实际提供、且已结束并对账的一个意外死亡和伤残专险（AD&D）报告期间。核实可单独识别的事故专属保单、独立的雇主发起方及直接保险人角色、实际风险承担和期间内有效参保的团体。共同适用同一保单范围、且可与另行投保或选购保障区分的已参保家属可以纳入。首期、续保期间或末期适用同等证据要求，均须已经观察并完成对账。计量实际履行的保障。已报告无理赔或未发生保险给付的期间仍可符合条件。理赔证据缺失须作为覆盖缺口。

美国宾夕法尼亚东区联邦地区法院在第 05-4570 号民事案中以双方共同确认的事实为背景，记载经雇佣关系生效的团体意外死亡和伤残保单、由 Prudential 提供保险资金并管理，以及实际接收和处理理赔。新墨西哥州联邦地区法院第 10-0933 号记录另行确认实际在保的团体意外险合同、独立的雇主计划管理机构，以及由法院称为 CIGNA 的北美人寿保险公司承担团体保单的保险给付。后一记录也描述了独立的补充保障参保情况，可用于佐证该独立案例的角色和服务，不能用于确定前一案例的范围。两案均未核实完整的期间对账、团体分期核对或实测服务资源。

阿拉巴马州中区联邦地区法院第 3:13-cv-234 号记录独立记载了另行签发的雇主团体意外险、实际参保、按要求缴纳保费及理赔管理方开展的实际工作，并描述了多个承保人和有效期间。该历史与前两案各自独立。付款记录、理赔决定或有争议的承保人更替无法单独证明某个已对账期间的供应方。原始材料用于佐证服务边界。具体研究须核实相互匹配的保单、保险人、在保团体及最终对账。

CPC 3.0 子类 71321 涵盖针对事故造成死亡、身体成员损失或视力丧失的保险承保。本 PCR 仅适用于其中直接承保的雇主团体事故专险。排除一般寿险（71311）、医疗、牙科及广义失能险（71322）、雇主责任、工伤、运输及旅行保险（旅行保险为 71337）、独立经纪、纯管理外包、雇主自筹给付及从其他保险人分入的再保险（71420）。综合雇主计划内独立生效的事故专险如能拆分实际服务工作，可以纳入。单列其他保障分项和补充保险。保险人前景边界排除事故、医疗和受保雇主活动。生命周期证据包不纳入个案详情、给付设计、财务条款或承保和理赔决定。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.accidental-death-and-dismemberment-insurance-services |
| classification_refs | CPC 3.0 71321 意外死亡和伤残保险服务，范围更窄 |
| covered_products | 直接保险人实际承担风险并向已参保雇主团体提供的一个已结束且对账的意外死亡和伤残专险期间 |
| excluded_products | 一般寿险、医疗、牙科、广义失能、旅行、运输、工伤、雇主责任、自筹或纯管理计划、经纪、不能拆分的补充扩展保障及再保险 |
| representative_product | 一个已对账雇主团体意外死亡和伤残专险保障期间，具备实际有效参保及风险承担证明 |
| production_route | 核实风险承保已生效及保障团体 → 管理在保状态及可归属文书联系 → 与雇主发起方对账 |
| market_state | 实际保障已经履行，具备匹配对账及明确的理赔观察状态 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 对象 | 提供实际生效的雇主团体意外死亡和伤残专险，并完成一个报告期间的对账 |
| 数量 | 同一有效保单范围、雇主发起方、直接风险承保人和已参保团体对应的一个约定已结束报告期间 |
| 质量 | 核对保单版本及风险承担、汇总在保记录、变更、报告和对账记录。记录理赔状态及相关工作截止。 |
| 时间或周期 | 确定已观察报告期间起止和时区，注明对账及跟进截止日期。纳入可归属的前期启用、已履行服务及实际对账。 |
| reference_flow_link | reconciled_group_add_interval |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已对账的直接承保雇主团体意外死亡和伤残专险保障期间 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识的雇主发起方和直接保险人角色; 保单范围及版本; 受保团体和合格参保类别; 实际汇总参保及变更; 生效日期及保险人承担风险; 已结束且不重叠的期间及时区; 匹配报告及对账; 理赔观察状态及截止; 可归属工作场址及期间; 实物清单与供应商覆盖 |

使用换算系数为 1 的原生单位 Item(s)。匹配范围和期间只计一次，与参保人、卷宗、理赔联系或付款的数量无关。更正沿用原报告期间。按已核实的生效边界划分承保人更替。相同团体和承保范围的重叠期间不得重复计量，未观察期间不得年化。比较前披露时长、汇总受保情况及跟进覆盖。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_protection_interval` | reconciled_group_add_interval | 物品数量 | Item(s) | 依据 cp_interval_close 计量一个有记录的已对账报告期间，须确认实际有效风险和保险人风险承担。 |
| `measure_site_power` | activation_power, coverage_power, close_power | 能量 | kWh | 使用实际场址和时段的实测或以实物量归属的用电。关联数据需要时按 1 kWh 等于 3.6 MJ 换算，核对实测和已包含的供应范围。 |
| `measure_record_storage` | coverage_record_storage | 占用数据量与时间的乘积 | GB·h | 对适用记录按十进制占用 GB 乘以经过小时数，并汇总。核对实际涵盖的副本，区分占用、传输和容量。 |
| `measure_supplied_work` | enrollment_feed_processing, delegated_claim_contact | 物品数量 | Item(s) | 按相容的交付单位对有证据的供应商任务计数，识别实际重复的记录或账单。工作量是清单分子，保障期间另计。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 发起方和保险人具有明确定义的团体及可识别的已签发事故专险，且保险人已实际承担约定风险。 |
| starting_condition_role | 纳入首次观察的保障启用前可归属的保险人设置及核验工作。雇主用工及保单持有人独立活动仅用于确定边界。 |
| product_classification_scope | 已结束并对账的、由直接保险人承担风险的雇主团体意外死亡和伤残专险保障期间 |
| recursive_input_rule | 按期间实际工作匹配保险人和供应商。按已核实范围追溯外部记录或服务，已含资源只计一次。单独产品及再保险属于本产品边界之外。 |
| upstream_dataset_requirement | 增加单独建模的资源前，核实供应服务的工作量、区域、时间和单位，以及已含的电力、设备、网络、计算、存储和设施。 |
| disclosure | 声明保单及团体范围、角色证据、实际汇总参保、生效及观察日期、对账、理赔观察截止与状态、供应边界、分配及缺口。采用受控引用和汇总报告。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `sb_activation` | group_activation | 纳入保险人授权记录、适用团体设置及生效保障实际需要的参保信息处理。区分保险人风险承担、雇主福利计划及独立管理角色。按实际服务对象和期间归属启用。 | `unsd-cpc3-71321`, `paed-add-2006`, `nmd-add-2011` |
| `sb_active_cover` | active_cover_administration | 纳入维护团体在保记录、核对团体变更、编制保险人定期报告及已实际发生的可归属理赔联系管理工作。排除医疗、事故和司法活动。 | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013` |
| `sb_close` | interval_reconciliation | 将启用或持续保障与结束的报告期间匹配，核对变更并记录发起方与保险人的对账及明确观察截止。实际后续工作关联原保障期间，超出截止的部分另行披露。 | `almd-add-2013`, `ec-pef-2021` |
| `sb_financial_evidence` | 所有过程 | 保费及给付记录仅作为角色、实际服务或状态的可选证据。实物清单采用实际行政活动和供应工作量，独立于任何财务数额或结果。 | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013`, `ec-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| group_activation | 直接保险人启用及适用团体设置 | required | 纳入范围内参保或继续有效所需的实际工作。初始设置早于期间时，只纳入可归属份额。 | 核实保单生效、风险承担及团体参保 | 实际保障及相容的设置记录 |
| active_cover_administration | 在保管理及可归属理赔行政工作 | required | 纳入实际范围内的维护、报告和观察到的保险人侧文书处理 | 管理在保状态，记录变更及适用的理赔联系工作 | 有日期的汇总保障和活动记录 |
| interval_reconciliation | 已结束期间的对账及交接 | required | 要求期间已结束、有对账记录及声明理赔观察截止 | 确认实际履行范围并记录对账 | reconciled_group_add_interval |

实际发生且重要的用品、纸张、印刷、通信、设施、差旅、计算或废物处理应分开建模。识别实际操作方以及每项交换是否已纳入供应服务。实物量缺失、重叠不明或供应服务未核实须列为缺口。记录未纳入活动的证据。保险人为本保险另行采购的可归属管理工作可以计入清单。单独管理服务不能作为参考产品。

### 过程：直接保险人启用及适用团体设置 (`group_activation`)

#### 输入

##### 产品流

###### 团体启用用电 (`activation_power`)

纳入保险人合同和团体启用实际使用且已确认的场址供电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总实际归属期间工作的实测或以实物量归属的用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_activation_power`
- 来源：`ec-pef-2021`

###### 托管团体参保批次处理 (`enrollment_feed_processing`)

纳入为适用保单及团体单独供应的参保信息批次处理。

- 选定流：托管团体参保批次处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按供应商相容的处理单位统计适用的已执行批次。已核实重处理只作为工作量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_enrollment_feed`
- 来源：`ec-pef-2021`

### 过程：在保管理及可归属理赔行政工作 (`active_cover_administration`)

#### 输入

##### 产品流

###### 团体在保管理用电 (`coverage_power`)

纳入在保管理、报告及可归属保险人侧行政联系的已确认供电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：汇总适用工作的实测电量，剔除供应商或场所范围重叠。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_coverage_power`
- 来源：`ec-pef-2021`

###### 托管在保记录存储 (`coverage_record_storage`)

纳入处理服务以外单独供应的实际适用存储。

- 选定流：托管对象存储服务
- 流属性/单位：占用数据量与时间的乘积 / GB·h
- 数量规则：汇总相容占用量与时间乘积，供应商已包含的副本只计一次。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_coverage_record_storage`
- 来源：`ec-pef-2021`

###### 受托保险人侧理赔文书联系 (`delegated_claim_contact`)

纳入已完成且单独供应、可归属保险人对本团体实际职责的文书联系工作。

- 选定流：受托意外死亡和伤残保险理赔文书联系服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按匹配供应商单位对已完成且有记录的联系计数。使用受控标识剔除保险人重复记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delegated_contact`
- 来源：`ec-pef-2021`

### 过程：已结束期间的对账及交接 (`interval_reconciliation`)

#### 输入

##### 产品流

###### 团体保障期间对账用电 (`close_power`)

纳入实际期间对账及向发起方交接的已核实供电。

- 选定流：低压电力
- 流属性/单位：能量 / kWh
- 数量规则：核对设备、前序阶段和采购服务的重叠后，汇总可归属实测用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_close_power`
- 来源：`ec-pef-2021`

###### 可归属的保障对账工作站 (`close_workstation`)

纳入保险人对账工作实际使用且处于既有供应范围之外的工作站制造份额。

- 选定流：台式工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：设备台数乘以适用活动时长，再除以有证据且为正的寿命期活动时长。另列运行用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：依采集资料计算（`calculated_from_collection`）
- 采集协议：`cp_close_workstation`
- 来源：`ec-pef-2021`

#### 输出

##### 产品流

###### 已对账的团体事故专险保障期间 (`reconciled_group_add_interval`)

约定保障、实际参保和保险人承担风险证据与对账匹配时，计一个已结束的报告期间。

- 选定流：已对账的直接承保雇主团体意外死亡和伤残专险保障期间
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_interval_close`
- 来源：`paed-add-2006`, `nmd-add-2011`, `almd-add-2013`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `alloc_policy_scope` | 多产品保险人或雇主计划 | 分配前按实际保单、参保团体、期间及任务细分。区分雇主一般福利工作、捆绑产品及可选扩展。启用工作只计一次，或按有记录的受益期间划分其份额。 | `paed-add-2006`, `nmd-add-2011`, `ec-pef-2021` |
| `alloc_physical_basis` | 共用设备、设施和供应投入 | 按匹配的实物驱动量分配实测共用交换，例如计量电量、实际活动小时、场所占用时长或数据占用量与时间乘积。使用相容且为正的总量并核对其他用量。保费、保障给付和理赔价值不可作为实物分配依据。 | `ec-pef-2021` |
| `alloc_claim_contact` | 受托或内部工作及对账后工作 | 将有记录的工作关联生效保险人、适用保单和原期间。核对保险人与第三方记录的重复事项。保留原产出计数，另行报告超过建模截止的工作。 | `paed-add-2006`, `almd-add-2013`, `ec-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_activation_power | group_activation | activation_power | 电表及启用工作记录 | 场址、计量范围、千瓦时、期间及已核实启用工作 | 将实际读数或实测使用份额关联启用工作，剔除共用或已计入的工作。 | kWh | 每个合格计量时段 | 实际可归属设置 | 保险人启用场址 | 每参考流 | 有日期的读数及匹配任务 |
| cp_enrollment_feed | group_activation | enrollment_feed_processing | 供应商批次用量记录 | 受控批次标识、单位、保单范围、任务版本、区域、日期及已含功能 | 匹配已交付的适用批次，识别更正、重复计费及捆绑的薪资或医疗保障管理。 | Item(s) | 每个实际执行批次 | 可归属的设置或按启用阶段处理的参保变更 | 实际托管区域 | 每参考流 | 供应商用量及执行元数据 |
| cp_coverage_power | active_cover_administration | coverage_power | 电表及任务记录 | 供电场址、千瓦时、计量范围、日期、报告工作及边界 | 将实际读数或实测用量份额关联适用管理工作并核对重叠。 | kWh | 每个纳入的计量时段 | 实际管理直至工作截止 | 保险人管理场址 | 每参考流 | 读数及关联工作记录 |
| cp_coverage_record_storage | active_cover_administration | coverage_record_storage | 供应商存储用量记录 | 范围、区域、十进制占用 GB、时长、层级及所含副本 | 将占用量和时段关联适用记录，并核对现有处理及托管覆盖。 | GB·h | 每个计量时段 | 适用工作的实际存储直至截止 | 实际托管区域 | 每参考流 | 供应商占用量及副本证据 |
| cp_delegated_contact | active_cover_administration | delegated_claim_contact | 供应商交付和活动记录 | 受控联系标识、任务、实际交付、单位、保单范围、日期、角色及覆盖 | 将委派工作和接收引用匹配到适用保险人及期间。仅使用汇总状态，不使用个人记录。 | Item(s) | 每次已交付可归属联系 | 截止前实际适用工作 | 实际供应服务场址 | 每参考流 | 委派、交付及已核实角色覆盖 |
| cp_close_power | interval_reconciliation | close_power | 电表及对账任务记录 | 供电场址、日期、计量覆盖、千瓦时、匹配工作及已含供电 | 将电量与实际对账匹配并核对重叠供应范围。 | kWh | 每个纳入的计量时段 | 实际期间对账及交接 | 保险人对账场址 | 每参考流 | 有日期的计量及对账工作范围 |
| cp_close_workstation | interval_reconciliation | close_workstation | 资产及设备使用记录 | 设备标识、配置、实际活动小时、寿命期活动小时及已含制造 | 核实使用设备及制造覆盖，按相容活动时长分配。 | Item(s) | 每台实际使用设备 | 实际对账与交接工作 | 实际设备场址 | 每参考流 | 资产、使用及寿命证据 |
| cp_interval_close | interval_reconciliation | reconciled_group_add_interval | 版本化保单、团体在保记录和匹配对账 | 受控发起方、保险人、保单及团体标识、生效和报告日期、汇总团体、对账及理赔状态 | 将已核实保障及变更与发起方和保险人的对账核对。记录实际截止和理赔状态，不含可识别数据。 | Item(s) | 每个合格期间一次 | 已结束的有效期间、经核实对账及声明工作截止 | 保险人实际场址及向发起方交接 | 每参考流 | 匹配保单、实际汇总参保、有记录支持的保障日期、对账及状态证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_interval_count` | reconciled_group_add_interval | 核实有效风险承担、团体汇总在保记录、已结束范围及匹配对账时计一次。已有报告证明零理赔的期间可以纳入。理赔状态缺失须保留为缺口。保障或对账未经核实时不计数。 | cp_interval_close 及匹配的受控证据 | 以 Item(s) 表示的已对账期间数 | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013` |
| `calc_physical_share` | 共用实物交换 | 将已核实实物量乘以有记录的可归属用量，再除以相容且为正的总用量。工作站份额采用实际相关活动小时与有记录寿命期活动小时的比值。核对分配量与源总量。 | 已核实资源量及实物使用记录 | 以各自单位表示的实物量 | `ec-pef-2021` |
| `calc_inventory_basis` | 所有清单卡 | 对相容可归属量去重并汇总，再除以经核实且为正的已对账期间数。一个合格期间分母为 1 Item(s)。保留每项交换的原单位为分子单位。 | 去重数量及合格对账期间数 | 每参考流的交换量 | `ec-pef-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_risk_roles | 团体事故保单及各方 | 核实独立的雇主及直接保险人角色、合格事故专险范围和实际风险承担。区分纯管理合同，按生效记录核对承保人更替。 | 获准的保单元数据、角色记录及风险承担证据 |
| dq_effective_group | 实际参保群体及已结束期间 | 核实汇总在保人数、生效日期、发起方和保险人的团体标识及变更。核对期初、期间变更和期末记录，不含可识别的参保信息。 | 有日期且访问受控的汇总参保和在保报告 |
| dq_close_and_status | 期间对账及工作截止 | 要求相匹配的报告和对账，记录已履行范围，区分明确报告零理赔、已记录理赔处理、未完成工作与状态未知。符合适用范围无需发生实际赔付。 | 匹配汇总报告、对账记录及状态证据 |
| dq_footprint | 清单完整性及信息处理 | 使用实际场址、工作量、供应商及数量记录。披露未核实或重复覆盖，保留汇总数量及受控引用，不含可识别的保险或医疗信息。 | 计量、供应商及资产证据与受控覆盖记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_direct_product` | 适用性 | 要求直接保险人已为在保雇主团体实际承担独立事故专险风险。核实保单范围，区分给付责任方、管理人、风险承保人及雇主。 | `unsd-cpc3-71321`, `paed-add-2006`, `nmd-add-2011` |
| `val_elapsed_close` | 参考服务 | 核对生效范围、观察到的在保团体、不重叠的报告期间、有日期的对账及理赔工作截止。理赔决定或财务交易不能替代上述匹配记录。 | `paed-add-2006`, `nmd-add-2011`, `almd-add-2013` |
| `val_claim_observation` | 理赔工作及续保 | 记录实际供应工作及状态，区分已知为零和证据缺失，并将适用后续工作关联原保险人和期间。续保或更换承保人不能独立证明期间已履行。 | `paed-add-2006`, `almd-add-2013` |
| `val_inventory` | 单位及证据 | 要求有限且非负的数量、相容单位、归一化用的经核实正数期间、无重复资源覆盖。披露缺失的重要数据及未解决的交换标识。 | `ec-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一个已对账的直接承保雇主团体意外死亡和伤残专险保障期间的生命周期清单 |
| downstream_use | 对已证实在保保障及有边界的可归属工作建模，计量保险人实物资源足迹 |
| allowed_use | 核对时长、实际汇总参保团体、保单范围、理赔观察及清单边界后比较服务 |
| excluded_use | 给付决定或保险建议、损失预测、临床结果、个人保险记录、雇主运营、底层医疗、其他保险及再保险 |
| required_metadata | 保单团体、保险人与发起方角色引用、保障范围及版本、汇总在保人群、已结束日期、对账、理赔状态及截止、场址、供应和归属边界 |
| required_quality_disclosure | 覆盖、不确定性、基线及范围变化、实物归属、实际外部服务、未知状态及未解决标识 |
| update_trigger | 保险人、保单范围、参保、报告期间、对账、理赔截止、运营场址或重要资源发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-71321 | official_guidance | [联合国统计司 CPC 3.0 释义，2025 年 6 月 30 日，PDF 第 385 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=385) | 确认意外死亡和伤残专险承保及相邻险种。 |
| paed-add-2006 | official_guidance | [美国宾夕法尼亚东区联邦地区法院，第 05-4570 号民事案，D.E. 18，第 1—2 页及脚注 1](https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_05-cv-04570/pdf/USCOURTS-paed-2_05-cv-04570-0.pdf#page=1) | 双方共同确认的事实表明团体事故险已生效，Prudential 承担保险给付并管理，且实际处理了理赔。 |
| nmd-add-2011 | official_guidance | [美国新墨西哥州联邦地区法院，第 10-0933 号民事案，D.E. 43，第 2—5 页，特别是第 3—4 页](https://www.govinfo.gov/content/pkg/USCOURTS-nmd-1_10-cv-00933/pdf/USCOURTS-nmd-1_10-cv-00933-1.pdf#page=3) | 独立佐证保险人承担给付、团体实际参保及雇主计划管理职责的区分。 |
| almd-add-2013 | official_guidance | [美国阿拉巴马州中区联邦地区法院，第 3:13-cv-234 号民事案，D.E. 44，第 3—7 及 10 页](https://www.govinfo.gov/content/pkg/USCOURTS-almd-3_13-cv-00234/pdf/USCOURTS-almd-3_13-cv-00234-0.pdf#page=3) | 记载独立雇主团体事故险、实际付费、理赔管理及历史承保人更替，对具体已结束期间的证明有限。 |
| ec-pef-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件一第 3—4 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | 支持确定功能单位、清单边界及实物分配。 |
