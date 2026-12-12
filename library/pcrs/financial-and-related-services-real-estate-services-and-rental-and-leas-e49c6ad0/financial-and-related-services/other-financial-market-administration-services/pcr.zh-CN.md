---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-market-administration-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 美国新发行市政债券到期批次识别码分配

## 1. 范围与适用性

本 PCR 涵盖独立指定运营方为美国新发行市政债券系列的一个到期批次分配一个新 CUSIP 识别码，发行人或授权代理接收，发行人在获授权的发行记录中采用。发行人采用及实际发行凭证是判定分配产出资格的条件。产出为一次性的识别码分配服务。CPC 3.0 子类 71559 涵盖其他金融市场管理服务，明确排除证券托管、通过信息服务器提供的股票价格报价及金融新闻供应。该子类没有逐项列出证券识别码。本 PCR 将其用于对单个到期批次分配识别码这一较窄的管理职能，排除交易所运营、对市场或参与者的监督及证券经办。 [来源：`unsd-cpc-market-administration-2025`、`msrb-g34`]

威斯康星州《交通收入再融资债券 2025 年第 1 系列》最终官方说明书确认由 CUSIP Global Services 分配识别码，州政府已取得每个到期批次的识别码。获授权的表格按到期批次列出分配结果。州政府已发行债务记录记载，同一系列于 2025 年 3 月 11 日出售，4 月 3 日交付。说明书指出识别码可能在发行后变化，州政府和承销方均不保证识别码正确。公开记录证实实际分配、发行人采用及债券实际交付。公开凭证未披露私有确认链、分配时间、服务收费、各供应商范围或实测资源用量。 [来源：`wisconsin-2025-series1-final`、`wisconsin-2025-issue-log`]

MSRB 规则 G-34 及其补充材料明确指定分配运营方，将其角色与申请方及规则制定者区分。CUSIP Global Services 说明会向请求方出具完成确认。S&P Global 申报的资产处置文件列明，2022 年移交给 FactSet 的业务包括识别码分配与数据许可两类活动。这些记录支持区分分配、授权接收与持续数据分发，无法证实威斯康星州个案的具体请求者、软件安排、经济条款或精确时间。 [来源：`msrb-g34`、`cgs-new-identifier`、`spglobal-2022-8k`]

合格产出排除集中预留未使用识别码、后续变更或更换及续期、查询既有识别码、数据许可及转发，以及从未实际发行的项目。排除债券结构设计或承销、交易、交易所运营、清算结算、托管、受托或登记代理业务、评级、报价及市场监察或执法。保留获准且不披露真实识别码的发行、到期批次、分配代号、证据版本与办公室或供应商资源记录。省略真实证券识别码、交易与费用数值、个人联系方式和内部运行配置。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.other-financial-market-administration-services |
| classification_refs | CPC 3.0 71559，范围窄于整个子类 |
| covered_products | 对美国已实际发行的新市政债券系列的一个明确到期批次，由独立指定机构分配一个 CUSIP 识别码 |
| excluded_products | 预留或再次使用的识别码、数据许可和查询、证券托管、登记、评级、市场运行与监督、承销、交易、结算和新闻 |
| representative_product | 指定运营方分配、授权方接收且发行人在发行记录采用的一个到期批次最终新识别码 |
| production_route | 接收并核验到期批次凭证 → 分配并核验新识别码 → 送达确认并核对获授权采用和实际发行状态 |
| market_state | 已分配且与实际发行批次的发行人最终采用记录匹配 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为美国新发行市政债券系列中的一个到期批次独立分配并送达一个新 CUSIP 识别码 |
| How much | 一个已送达并采用、实际发行已证实的新到期批次识别码 |
| How well | 运营方最终分配、接收和发行人采用指向同一发行项目和到期批次。确认该识别码为该批次分配，并在计数前解决尚未关闭的差异。 |
| How long or cycle | 从实际运营方接收跟踪至初始分配送达和纠正。在声明的观察截点核实原始采用和实际发行。后续独立提供的活动超出初始分配范围。 |
| reference_flow_link | `adopted_identifier` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新市政债券到期批次识别码分配服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 美国新发行市政债券及匹配的到期批次类别; 发行人或其授权代理接收角色; 独立指定分配运营方; 发行和到期批次及分配的不披露真实识别码的范围代号; 最终分配版本及接收凭证; 实际发行和采用状态及核对截点; 资源期间和汇总地域; 工作负荷及供应商覆盖 |

以初始发行时点相匹配的最终识别码计一次。一项请求可覆盖多个到期批次，分别计数的分配需有各自的最终凭证。同一分配的重新提交、多份副本和纠正版本仅计一次。提交申请、数据流中存在条目、预留或拟议到期批次数均无法证明产出完成。已发行债券张数和债券面额均不影响参考数量。 [来源：`wisconsin-2025-series1-final`、`wisconsin-2025-issue-log`、`cgs-new-identifier`]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `one_adopted_maturity` | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 通过 cp_delivery 核验一项到期批次特定的新分配及接收，并完成最终采用和实际发行的核对。 |
| `measure_operator_power` | intake_power, assignment_power, handoff_power | 能量 | kWh | 核对实测电量与实际运营方任务、期间、资源地域及共用负荷分区。 |
| `specify_compute_hours` | assignment_hosting | 时间 | h | 记录指定计算容量的实测时长，并按相同基准匹配相容供应商清单。 |
| `match_device_lifetime` | assignment_workstation | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 按实际工作站对应的运行使用量和有依据的同一设备全寿命使用总量进行制造归属，使用相容单位。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定运营方实际收到范围内新市政债券的请求记录或到期批次特定分配凭证 |
| starting_condition_role | foreground_start |
| product_classification_scope | 独立分配、核验并向接收方交付一个新市政债券到期批次识别码，发行人采用经核验 |
| recursive_input_rule | 跟踪实际请求接收、到期批次分配工作、确认及首次纠正。可归属的设施、设备、托管和其他外购资源各计一次。 |
| upstream_dataset_requirement | 匹配实际电力供应及期间、设备、供应商地域和已覆盖的基础设施及运营。记录处理、网络和存储是否捆绑。 |
| disclosure | 角色及发行范围、关联的到期批次凭证、版本、观察截点、未成功活动、实际资源期间、分配、供应商重叠和未知项 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_assigner_only` | 纳入运营方对传入记录的实际审核、分配及与声明的到期批次匹配、向授权方送达和纠正。通过发行人或代理的凭证核验接收和采用。纳入可归属至这些运营任务且活动与覆盖均有证据的独立外购工作。 | msrb-g34, cgs-new-identifier, wisconsin-2025-series1-final |
| `boundary_distinct_market_roles` | 排除 71551 交易所运营、71552 监管或监测、71542 托管、71541 受托或登记代理管理以及 71523 清算结算。排除债券发行或承销、投资决策、报价及金融新闻。将已分配识别码许可与再分发单列。 | unsd-cpc-market-administration-2025, msrb-g34, spglobal-2022-8k |
| `boundary_issuer_adoption` | 将发行人授权的原始发行版本及实际发行状态凭证用作终点资格。发行文件的独立制作、证券交付及发行人后续报告或识别码变更属于不同工作。 | wisconsin-2025-series1-final, wisconsin-2025-issue-log |
| `boundary_safe_status` | 采集获准的最少状态与版本事实。使用与印发证券识别码无关且不披露真实识别码的代号。不记录交易条款、价格、费用、联系方式、接入路径或市场敏感信息。 |  |

## 6. 过程清单结构

筛查实际现场及远程办公用电、独立供应的供热或制冷、设备制造、计算托管、存储、托管重叠、通信、材料使用、废物和场所排放。对筛查发现的重要实际资源分别增列原子交换，使用经核实单位和相匹配的上游数据。区分实证无活动、资源未计量和独立排除的工作。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| intake | 接收并核验发行与到期批次凭证 | required | 已记录运营方对声明分配队列的实际工作 | foreground_production | 每参考流 |
| assign | 分配并核验新到期批次识别码 | required | 独立分配实际发生，且匹配最终分配记录 | foreground_production | 每参考流 |
| handoff | 送达分配结果并核对采用凭证 | required | 运营方已送达版本与发行人采用及声明的发行结果匹配 | foreground_production | 每参考流 |

### 过程：接收并核验发行与到期批次凭证（`intake`）

#### 输入

##### 产品流

###### 到期批次资料接收用交流电（`intake_power`）

记录分配运营方为接收和审核声明范围内发行及到期批次资料所使用的实测场所或设备用电。共用队列待处理资源仅计可归属的份额。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测接收电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_intake_power`

### 过程：分配并核验新到期批次识别码（`assign`）

#### 输入

##### 产品流

###### 分配与核验用交流电（`assignment_power`）

记录执行范围内的分配、核验与获授权到期批次记录关联的实际用电。核对与查询、其他识别码或数据分发共用的工作负荷，扣除外购清单已覆盖的用电。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测分配及核验用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assignment_power`

###### 外购识别码分配应用计算托管（`assignment_hosting`）

实际供应商单独提供重要的分配工作负荷计算服务时采用。将记录小时数与单一明确的计算容量及相容供应商清单绑定。按可比基准分配共用容量并记录所覆盖用电和硬件。

- 选定流：识别码分配应用计算托管服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的实测指定计算容量小时数。
- 数值来源模式：`foreground_record`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hosting`

###### 运营方台式工作站制造（`assignment_workstation`）

达到重要程度时，计入匹配服务各阶段实际使用的台式工作站可归属制造份额。保留每台设备实测或有依据的运行使用量与全寿命使用量基准。其他设备类型达到重要程度时分别筛查。

- 选定流：台式工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的台式工作站制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_workstation`

### 过程：送达分配结果并核对采用凭证（`handoff`）

#### 输入

##### 产品流

###### 分配交付及纠正用交流电（`handoff_power`）

记录运营方交付确认、核对至截点的关联及处理分配差异的实际用电。划分后续维护及供应商服务范围之外的发行人活动。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测交付及纠正电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_handoff_power`

#### 输出

##### 产品流

###### 已分配并采用的新市政债券到期批次识别码（`adopted_identifier`）

匹配证据表明指定运营方对同一到期批次完成分配、发行人或其授权代理已接收、发行人已在发行记录中采用且截至声明截点债券实际发行时，最终的新识别码计一次。

- 选定流：新市政债券到期批次识别码分配服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_delivery`
- 来源：`wisconsin-2025-series1-final`, `wisconsin-2025-issue-log`, `cgs-new-identifier`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocate_maturity_work` | 尽量细分整个发行项目的工作、到期批次特定工作和无关数据分发或持续支持。共用资源采用相同实测资源窗口内可观察的因果驱动量，例如可归属的处理分钟数或可比容量小时数。同一发行项目的批量工作仅计一次。实际驱动量不同的到期批次不得假定工作量相同。 | ghg-product-standard-2011, wisconsin-2025-series1-final, spglobal-2022-8k |
| `retain_unsuccessful_work` | 保留与共同分配分组存在因果关联的实际放弃、重复、无法匹配或已纠正工作及未成功送达负荷。区分独立额外活动。仅完成的合格分配进入分母。无经核验产出的分组保留实际资源用量，不作归一化。 | ghg-product-standard-2011 |
| `reconcile_resource_coverage` | 保持现场、供应商和设备生命周期覆盖互不重叠。按实际发生工作归属，禁止使用债务金额、单份债券张数、费用、宣传的处理容量或已交付文件数作为代理量。 | ghg-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_intake_power` | intake | intake_power | 电表或账单及接收工作负荷记录 | 实际用能、资源期间、队列范围、直接及共用驱动量总量 | 将计量电量匹配至实际审核及工作期间，并划定互不重叠的待处理电量份额 | kWh | 每个实际计量报告期间 | 声明批次或统计分组的接收及审核 | 运营方工作场所或设备地域 | 每参考流 | 电表或账单及与覆盖场所和期间核对的工作负荷 |
| `cp_assignment_power` | assign | assignment_power | 电表或账单及分配工作负荷记录 | 电量、期间、实测资源范围、相关任务份额及共用驱动量总数 | 将电量匹配至经核实的分配活动，扣除其他服务或供应商实际资源覆盖的重叠 | kWh | 每个计量期间 | 实际分配及核验工作 | 覆盖的运营方设备或场所 | 每参考流 | 实测电量及相匹配的分配工作负荷和覆盖 |
| `cp_hosting` | assign | assignment_hosting | 供应商用量及清单范围 | 观测容量类别及小时数、期间、任务角色、已覆盖用电和硬件 | 将实际容量小时匹配至基准相同的供应商数据及实测分配工作量比例 | h | 每个供应商用量期间 | 范围内工作及纠正活动的可归属用量 | 经核验的汇总托管地域 | 每参考流 | 供应商资源记录与范围、单位匹配 |
| `cp_workstation` | assign | assignment_workstation | 工作站台账及可归属使用记录 | 设备种类、有记录的生命周期、实测可归属设备使用量及有依据的全寿命使用总量 | 各阶段可归属设备使用仅核对一次，匹配实际制造清单 | Item(s) | 每个期间内的每台适用设备 | 每台纳入工作站各可归属阶段 | 设备资产范围及涵盖的运营方使用 | 每参考流 | 设备凭证、可比使用单位和有记录的寿命假设 |
| `cp_handoff_power` | handoff | handoff_power | 电表或账单及确认工作负荷记录 | 电量、期间、分配的确认及纠正用量、供应商重叠 | 将实际确认、返工及闭合活动与用电核对，扣除已归属资源份额 | kWh | 每个计量期间 | 初始送达及纠正至截点 | 运营方或可归属的实际服务运营范围 | 每参考流 | 实物用电记录及已分开的任务覆盖 |
| `cp_delivery` | handoff | adopted_identifier | 已匹配的运营方分配、接收方收讫及官方发行记录 | 独立指定、无真实识别码的发行与到期批次代号、分配及接收版本、发行人采用版本、发行确认、截点及异常状态 | 将运营方指定及实际最终分配与授权接收方的收讫或同版本的有记录采用匹配。核验发行人原始采用及独立证明实际发行的凭证。计数前解决数量及版本差异。 | Item(s) | 每个合格独立到期批次识别码一次 | 实际接收至初始分配和发行的声明截点 | 指定运营方及发行人或获授权代理 | 每参考流 | 关联的最终分配与授权采用、相匹配的发行人发行记录和重复核验 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted_assignments` | adopted_identifier | 截点内能够关联到期批次、运营方确认、授权接收、发行人采用及实际发行的独立最终分配计一次。发行前替换和重复确认归入原核算项。单列未解决或放弃情形。 | cp_delivery | 以 Item(s) 计的已接受分配数 | wisconsin-2025-series1-final, wisconsin-2025-issue-log, cgs-new-identifier |
| `normalize_shared_resources` | intake_power, assignment_power, assignment_hosting, assignment_workstation, handoff_power | 汇总实际直接归属负荷及共用份额，共用份额为实测共用量乘以相应可观察驱动量的可归属比例。每台实际工作站的制造分配为其可归属用量除以有依据的全寿命使用总量。经核验的已接受分配数为正时，各相容分组用量除以该数。 | cp_intake_power, cp_assignment_power, cp_hosting, cp_workstation, cp_handoff_power, cp_delivery | 每参考流适用分子单位的用量 | ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_version_chain` | adopted_identifier | 核实一个获授权到期批次和跨实际分配、接收、原始发行人采用及发行状态的同一最终版本。披露中断、变更、争议或缺失环节。 | 无真实识别码的关联指定、运营方及授权接收方或发行人凭证和发行人最终发行记录 |
| `quality_work_and_overlap` | 所有清单行 | 匹配资源期间及设备和工作负荷边界。按实际记录核对重要未知用量或上游重叠，区分排除和未成功情况。 | 电表、供应商、设备和分配记录或声明的证据局限 |
| `quality_minimum_disclosure` | 所有清单行 | 保留必要角色及状态凭证和实测汇总资源。移除真实识别码、联系方式、财务数值、接入或内部配置详情。 | 数据范围及披露审核 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_initial_designation` | 核验独立指定运营方、符合条件的美国新市政债发行及声明到期批次对应的一个原始最终新识别码。排除数据查询和预留、未发行证券及后续维护。 | unsd-cpc-market-administration-2025, msrb-g34, cgs-new-identifier |
| `validate_receipt_and_actual_issue` | 要求匹配送达和采用凭证，采用见发行人原始授权披露或等效的原始发行记录，并要求截至截点的实际发行状态。不得从公开采用或出售记录推断未披露工作、费用或确认时间。 | wisconsin-2025-series1-final, wisconsin-2025-issue-log |
| `validate_quantity_boundary` | 核实资源分子和分配分母分别记录，共用及失败活动经过核对，并避免重复计入独立供应的下游过程。 | ghg-product-standard-2011 |
| `validate_missing_evidence` | 披露不可得的重要用量和交换、缺乏支持的来源边界及任何不可得使用或采用凭证。核验披露不含实际识别码及财务或私有运营数值。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已采用的美国新市政债券到期批次识别码分配单元过程或关联前景清单 |
| downstream_use | 对可比的初始独立识别码分配建立环境模型 |
| allowed_use | 可比的新市政债发行及到期批次范围、独立指定角色、经核验接收及原始采用、实物证据及分配 |
| excluded_use | 证券出售或交易执行、持续识别码分发、金融建议、监管评估、价格信息、托管和结算 |
| required_metadata | 范围和指定依据、原始分配和采用凭证版本、发行状态、观察截点、分组计数及资源范围和地域 |
| required_quality_disclosure | 未成功与纠正工作、供应商覆盖、实际用量及不确定性、不可得证据及地域或期间限度 |
| update_trigger | 实际分配、接收方或指定角色、到期批次范围、分配或证据周期，或资源边界变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-market-administration-2025 | official_guidance | [联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=391)，第 390 至 391 页，71541 至 71559 | 其他市场管理子类及运行、监督和托管边界 |
| wisconsin-2025-series1-final | official_guidance | [威斯康星州《交通收入再融资债券 2025 年第 1 系列》最终官方说明书](https://doa.wi.gov/DEBFCapitalFinance/2025/TRB_2025_1_FOS.pdf#page=18)，PDF 第 2 至 3 页及第 18 页（印刷页第 13 页） | 具名的实际分配方、州政府对各到期批次的接收及采用，原始版本的授权依据，无正确性保证 |
| wisconsin-2025-issue-log | official_guidance | [威斯康星州行政部门《近期已发行债务的发行文件》](https://doa.wi.gov/Pages/StateFinances/OfferingDocumentsForRecentlyIssuedObligations.aspx)，交通收入债券中的 2025 年第 1 系列 | 实际出售和交付日期及匹配的最终说明书 |
| msrb-g34 | official_guidance | [MSRB 规则 G-34](https://www.msrb.org/Rules-and-Interpretations/MSRB-Rules/General/Rule-G-34)，第 (a)(i) 段和补充材料 .01 | 独立指定分配角色及与申请和监督职能的分离 |
| cgs-new-identifier | official_guidance | [CUSIP Global Services《申请新识别码》](https://www.us-east-1.cusip.com/apply/index.html)，新识别码概览及常见问题的确认规则 | 分配新识别码且向请求方通知完成，不证实历史个案的特定确认 |
| spglobal-2022-8k | literature | [S&P Global Inc. 2022 年 3 月 1 日 8-K 申报](https://www.sec.gov/Archives/edgar/data/64040/000119312522061429/d276979d8k.htm)，第 2.01 项 | 历史业务处置及识别码分配和数据许可的区分 |
| ghg-product-standard-2011 | standard | [WRI 和 WBCSD《产品生命周期核算和报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65)，第 9 章表 9.1 至 9.2 | 细分及资源因果归属 |
