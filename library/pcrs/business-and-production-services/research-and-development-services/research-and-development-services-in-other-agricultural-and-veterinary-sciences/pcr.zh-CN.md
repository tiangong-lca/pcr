---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-agricultural-and-veterinary-sciences
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 农业肥料替代的比较环境研究

## 1. 范围与适用性

本 PCR 涵盖使用既有记录、针对声明的农业肥料替代问题开展的原创比较环境研究服务。范围为具有版本标识的研究成果制作及交付。主要贡献是在所声明研究条件下形成新的、可追溯的替代情景与参照情景比较，并说明不确定性及其解释局限。CPC 3.0 子类 81159 包含肥料及可持续农业发展的研究。本 PCR 仅覆盖所述研究路线。[来源：`unsd-cpc-fertilizer-research-2025`]

瓦赫宁根大学与研究中心畜牧研究机构于 2011 年 5 月完成了第 480 号报告，作为矿物浓缩肥试点中独立交付的环境评估。报告前言注明数据贡献者及中期报告评阅人。英文摘要和研究问题说明，研究依据试点证据比较替代及参照肥料使用的环境影响。项目区分了监测、农学和环境影响、用户经验及经济性，以及生命周期比较研究。瓦赫宁根大学与研究中心的成果目录将第 480 号报告列入 BO-12.02-006-002 项目。相关同行评议文章注明参与资助的荷兰政府部门及农业界。荷兰部长提交议会的信函将该报告确切列入试点成果，并记录荷兰试点研究资料曾提交欧盟委员会的研究机构，形成独立的传播证据。公开记录未提供最终合同验收凭证，也未提供研究团队的可归属实际运营用量。[来源：`wur-report-480-2011`、`wur-fertilizer-project-2011`、`devries-project-funding-2012`、`nl-parliament-pilot-report-2024`]

接受的研究须以独立交付物回答所声明的肥料环境问题。排除归入 CPC 81152 的作物或农场管理研究、独立工艺工程开发、归入 81300 的较广跨学科项目，以及未形成原创研究的常规数据核查或清单更新。新增田间或实验室工作、肥料生产和使用、物料操作及农场实践建议均在服务边界之外。所研究情景的数量和影响属于研究发现。前景清单计量制作该研究的实际活动。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-other-agricultural-and-veterinary-sciences |
| classification_refs | CPC 3.0 81159，范围窄于整个子类 |
| covered_products | 使用既有证据对农业肥料替代及参照情景进行的原创比较，具备版本及相匹配的接收或验收记录 |
| excluded_products | 作物或农场管理研发、工程开发、不可拆分的混合研究、常规清单核查、新试验、肥料生产或使用及咨询建议 |
| representative_product | 一项已完成并获独立接收的限定肥料替代环境影响比较研究 |
| production_route | 界定问题并准备证据 → 开展比较情景研究并考察不确定性 → 评阅、修订及交付身份明确的研究版本 |
| market_state | 已完成、具备版本标识和指定接收方接收或验收记录的研究 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用既有证据，为所声明的农业肥料替代问题交付一项原创环境比较研究 |
| How much | 一项获得独立接收或验收且涵盖所声明比较及不确定性分析的研究 |
| How well | 交付版本与研究范围、来源及比较条件、方法评阅和接收凭证相符。协议要求正式验收时须取得验收。 |
| How long or cycle | 从首次记录的可归属问题界定或证据准备，到完成评阅后交付研究并记录接收或验收 |
| reference_flow_link | `accepted_study` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已接受的比较性肥料替代研究服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 研究提供者及核定范围代号; 声明的农业肥料问题及参照情况; 数据、分析模型和交付研究的版本标识; 比较条件及不确定性; 数据提供者及复用权限; 评阅及接收或验收; 资源活动期间及场址; 供应商覆盖及分配缺口 |

一项完整交付的研究计一次，包括其报告、附件、版本及传播渠道。模型情景、产品数量、资助金额及文档页数各有不同计量含义，不用于研究服务计数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `study_count` | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 通过 cp_handoff 核对限定研究、评阅和接收记录或所要求验收，所有证据匹配后方计一次。 |
| `metered_energy` | preparation_electricity, modelling_electricity, delivery_electricity | 能量 | kWh | 采用实际研究工作的实测电量。使用其他能量单位时，换算须有可追溯系数。保留独立的每项研究分母。 |
| `equipment_and_services` | workstation_share, hosted_computation, external_review | 物品数量或时间 | Item(s) 或 h | 将设备寿命使用份额及界定的已交付工时与设备或供应商清单匹配。计算资源时长须有实测资源范围及容量记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 首项可归属于界定或准备独立肥料比较问题并使用既有数据的活动 |
| starting_condition_role | foreground_start |
| product_classification_scope | 原创的基于既有数据的肥料替代环境研究，直至一项获得独立接收或验收的版本完成交付 |
| recursive_input_rule | 使用可追溯的既有证据，纳入实际获取、协调和分析证据所需资源。单独获得的研究支持只计一次。模型中的生产或田间影响不进入研究服务清单。 |
| upstream_dataset_requirement | 电力和设备用实际地域及技术相匹配，外购计算、数据访问或评阅用相容活动口径及覆盖。识别缺失用量和链接。 |
| disclosure | 研究范围和比较对象、工作版本、各角色边界、期间和场址、不同的研究资源及情景用量、接收或验收状态、分配和清单缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_fertilizer_question` | 要求独立交付针对某一农业肥料替代的新环境比较，并使用既有证据。匹配各情景的共同分析依据、来源、比较边界及不确定性。将农业研究问题与作物或农场管理、设备设计、常规核验及无法拆分的跨学科交付区分。 | unsd-cpc-fertilizer-research-2025, wur-report-480-2011 |
| `boundary_previous_work` | 区分研究作者及提供者、委托人或资助者、数据所有者及生成方、评阅者和研究接收方。纳入实际获取、核查及协调既有数据的工作。将原始试点的数据生成及并行工作单独处理。使用先前证据不会将试点运营计入本研究服务。 | wur-report-480-2011, wur-fertilizer-project-2011, devries-project-funding-2012 |
| `boundary_research_inventory` | 纳入可归属的数据准备、计算比较与探索、研究结果记录、研究方评阅及修订和交付。分析结果及情景输入在执行研究的实物清单之外。仅采用实际研究侧资源记录。 | wur-report-480-2011 |
| `boundary_delivery` | 截点为完成版本交付且具备独立接收或所要求验收的记录。另行记录后续传播和研究。公开列出成果本身不能证明合同验收或替代限定范围的交付记录。 | wur-fertilizer-project-2011, nl-parliament-pilot-report-2024 |

## 6. 过程清单结构

筛查实际工作场所用能、计算、存储和通信负荷、设备制造、外购支持、会议或报告交付，以及按实际方式的可归属出行和场所公用工程、耗材、废物及排放。各重要实际活动单列一个具体交换，并匹配数据和单位。分别记录经核验不存在、范围排除和缺失用量。实验室、田间、肥料生产活动，以及比较模型中的环境负荷均在研究服务清单之外。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare | 界定肥料问题并准备既有证据 | required | 识别既有证据及工作范围 | foreground_production | 每参考流 |
| model | 开展原创比较环境研究 | required | 研究模型和探索关联所声明比较 | foreground_production | 每参考流 |
| deliver | 记录、评阅并交付完成的研究 | required | 完成版本身份明确且有匹配的接收或所要求验收 | foreground_production | 每参考流 |

### 过程：界定肥料问题并准备既有证据（`prepare`）

#### 输入

##### 产品流

###### 证据准备用交流电（`preparation_electricity`）

计量整理和核查既有研究数据的实际用电。将研究者工作位置及设备负荷与场所仪表和其他项目分配核对。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的证据准备实测电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_prepare_power`

### 过程：开展原创比较环境研究（`model`）

#### 输入

##### 产品流

###### 比较建模用交流电（`modelling_electricity`）

记录研究提供者运行本地模型和开展分析的实际用电。记录共用仪表分配，区分托管计算及其供应商用电。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测建模电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_model_power`

###### 研究工作站制造份额（`workstation_share`）

实际使用工作站时，按各阶段可归属用量和同一配置有依据的寿命使用量分配一次制造负荷。运行用电计入相应阶段。

- 选定流：台式研究工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流可归属的工作站制造份额。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_workstation`

###### 托管模型计算（`hosted_computation`）

实际使用时记录为研究交付的远程计算服务。工作负载时长应与已记录的资源配置、利用情况及供应商地域相匹配。声明已包含在服务中的电力、设备和网络，避免重复核算。

- 选定流：托管计算服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的供应商计算资源小时。
- 数值来源模式：`foreground_record`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_hosted_compute`

### 过程：记录、评阅并交付完成的研究（`deliver`）

#### 输入

##### 产品流

###### 报告编制用交流电（`delivery_electricity`）

计量研究解释、撰写、回应评阅和传送完成版本所需的实际用电。核对同一仪表此前阶段的分配和独立提供服务的重叠。

- 选定流：交流电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的报告和交付实测电量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_delivery_power`

###### 外购研究方法评阅（`external_review`）

仅纳入为该研究实际交付且可归属的外购方法评阅。接收方或出版者独立执行的评阅提供单独证据。没有采购及范围记录时，不计入研究提供者的外购清单。

- 选定流：比较研究方法评阅服务
- 流属性/单位：时间 / h
- 数量规则：每参考流可归属的外购评阅工时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_review`

#### 输出

##### 产品流

###### 已接受的比较性肥料替代研究服务（`accepted_study`）

研究范围、版本及实际交付能与指定接收方的独立接收记录或所要求的验收决定匹配时，计一项已完成并评阅的研究包。中期评阅及公开引用分别只提供各自范围的证据。

- 选定流：已接受的比较性肥料替代研究服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_handoff`
- 来源：`wur-report-480-2011`, `nl-parliament-pilot-report-2024`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `allocation_task_direct` | 将可直接归属的实测资源分配给本研究。区分先前的数据生成及其他项目工作。共用资源应记录其他产出，并在总量核对中保留各自份额。 | ghg-product-standard-2011, wur-fertilizer-project-2011 |
| `allocation_supported_drivers` | 先拆分共同活动，再用有证据的因果驱动量分配剩余共用资源，例如实际记录的设备使用量、实测计算用量或有记录的工作场所占用。实测总量、驱动总量和研究份额的期间须相同。核对供应商范围重叠。 | ghg-product-standard-2011 |
| `allocation_study_count` | 同一限定研究产出及其相关版本计一次已接受的研究服务。不能用研究情景量、资助金额、模型估算的节省量或较广项目成本分配研究资源。明确保留未解决的重要份额。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_prepare_power` | prepare | preparation_electricity | 仪表、用电及任务记录 | 场址、供电、仪表、期间、实测电量、使用驱动及总量 | 将可归属准备工作与实测或账单电量核对 | kWh | 每个测量或账单期间 | 证据准备期间 | 提供者实际工作地点 | 每参考流 | 仪表或账单、计费范围及相符的任务用量记录 |
| `cp_model_power` | model | modelling_electricity | 本地仪表及工作负载记录 | 场址、供电、仪表、期间、kWh、限定用量及总用量、服务重叠 | 匹配本地模型活动和实测负荷，拆分共用仪表量 | kWh | 每个测量或账单期间 | 实际模型研究期间 | 提供者本地计算范围 | 每参考流 | 仪表或账单、活动记录及相容的场址供电 |
| `cp_workstation` | model | workstation_share | 资产及设备使用记录 | 设备配置、活动时长、可归属及寿命使用量口径 | 匹配不同研究阶段实际使用量并与同一设备有依据的寿命使用量核对 | Item(s) | 每台研究设备 | 可归属期间全程 | 经核验的设备及位置 | 每参考流 | 资产记录、实际使用证据及相容的供应清单 |
| `cp_hosted_compute` | model | hosted_computation | 供应商工作负载和服务记录 | 供应商地域及范围、容量、实际资源小时、使用量及覆盖 | 使用供应商的计算配置核对工作负载并消除服务包重叠 | h | 每个测量工作负载期间 | 实际模型研究期间 | 已识别的供应商计算场址 | 每参考流 | 供应商资源记录及相容的工作负载清单 |
| `cp_delivery_power` | deliver | delivery_electricity | 仪表、账单及活动记录 | 工作场址、供电、计量期间、kWh、研究归属份额和活动总量 | 匹配报告及交付活动与实际用电，核对其他已分配仪表份额 | kWh | 每个测量或账单期间 | 报告编制至交付确认 | 提供者实际工作地点 | 每参考流 | 账单或仪表、供电范围和活动分配证据 |
| `cp_review` | deliver | external_review | 委托工作及交付台账 | 提供者角色、研究版本、可归属工时、范围及重叠 | 将完成的评阅工作与交付研究匹配，区分独立执行的评阅 | h | 每项已交付任务 | 评阅至交付 | 外购评阅服务提供者场址 | 每参考流 | 脱敏工作记录和相容供应商活动清单 |
| `cp_handoff` | deliver | accepted_study | 核定研究范围、版本及交付记录 | 提供者、接收方和范围代号、数据和模型标识、研究版本、评阅证据、交付日期及接收或验收状态 | 核对限定问题及研究与已完成版本、评阅和核验后的接收方凭证相符。按约定要求正式验收。 | Item(s) | 每项符合条件的完成研究一次 | 限定工作准备至完成及交付有记录 | 研究提供者和指定接收方的记录 | 每参考流 | 可追溯范围及数据角色、已评阅版本、可核验接收或规定的验收证明 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_study` | accepted_study | 满足 cp_handoff 时计一项完成研究。同一研究的多个情景或报告不增加参考数量。 | cp_handoff | 单位为 Item(s) 的已确认服务产出 |  |
| `attribute_research_use` | preparation_electricity, modelling_electricity, workstation_share, hosted_computation, delivery_electricity, external_review | 合计单独计量活动及有依据的份额。共用资源实测总量乘以可归属使用量占对应总用量的比例。按有支持的设备寿命总使用量进行设备制造分配。除以同范围内接受研究的数量。 | cp_prepare_power, cp_model_power, cp_workstation, cp_hosted_compute, cp_delivery_power, cp_review, cp_handoff | 每参考流的交换量，保持记录所用实物或供应商单位 | ghg-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_research_scope` | accepted_study | 核实独立的肥料替代问题、既有证据、实际比较及局限、独立接收或所要求验收。匹配范围与版本，并在访问控制下保留机密数据。 | 有版本的研究范围和产出、评估及接收记录 |
| `quality_model_provenance` | accepted_study | 研究记录须声明来源、比较对象身份、模型及数据版本、情景边界及不确定性。模型研究发现与研究资源用量分开保留。 | 数据来源、分析模型登记、已评阅的研究及所声明的局限 |
| `quality_coverage` | 所有清单行 | 核实实际资源及供应商边界、适用性、地域、时间和单位。区分缺乏资料及实证无活动。披露估计及缺少的上游链接。 | 计量及分配记录、供应商范围及可核验的单位或覆盖文件 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_narrow_scope` | 核实为所声明农业肥料替代开展了使用既有数据的原创比较环境研究。新增试验、设备开发、合并的研究计划、作物管理服务及常规核查不作为合格产出。 | unsd-cpc-fertilizer-research-2025, wur-report-480-2011 |
| `validate_handoff` | 核查提供者、声明研究、模型及最终版本标识、评阅证据和接收方记录共同支持一项已完成服务。按协议要求核实正式验收。接收、公开传播和合同验收的证据作用不同。 | wur-fertilizer-project-2011, nl-parliament-pilot-report-2024 |
| `validate_distinct_inventory` | 核实前景分子为可归属的实际研究活动，按一项研究归一化。排除被研究产品数量、情景结果及全项目用量。共用资源分配应与可追溯总量及相容上游清单核对。 | ghg-product-standard-2011 |
| `validate_completeness` | 将缺失数据、供应商及研究范围覆盖与零交换分别报告。重要归属、数量或上游链接不可得时，研究足迹视为不完整。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已完成的肥料替代比较环境研究服务的单元过程或关联前景模型 |
| downstream_use | 对研究范围相当的原创研究交付进行清单建模 |
| allowed_use | 研究问题、既有数据方法、模型范围、评阅及交付阶段相当，且研究运营和供应地域可比 |
| excluded_use | 肥料产品环境结论、肥料制备及施用决策、整个试点足迹，以及向农场管理或技术实施转用研究方法 |
| required_metadata | 参考限定信息、研究及提供者范围、版本、接收方证据、工作期间、运营及地理覆盖、共用活动归属 |
| required_quality_disclosure | 来源、数据和模型证据、供应商边界、实际资源覆盖、分配不确定性及尚未解决的完整性缺口 |
| update_trigger | 实际问题、比较对象、既有数据范围、模型边界、工作流程、接收方验收或资源和供应商证据发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-fertilizer-research-2025 | official_guidance | [联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日版](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=408)，第 407–408、410 页，子类 81152、81159 及 81300 | 肥料与可持续农业研究及邻近学科和跨学科边界 |
| wur-report-480-2011 | literature | [J. W. de Vries、P. Hoeksma 和 C. M. Groenestein，瓦赫宁根大学与研究中心畜牧研究机构第 480 号报告，2011 年 5 月](https://edepot.wur.nl/177151#page=11)，PDF 第 5 页前言、第 11 页摘要及第 17–18 页研究背景和问题 | 使用试点证据完成的比较、独立研究范围、提供者及贡献者、中期评阅 |
| wur-fertilizer-project-2011 | official_guidance | [瓦赫宁根大学与研究中心，BO-12.02-006-002 项目成果目录](https://research.wur.nl/en/projects/onderzoek-mineralenconcentraat-bo-1202-006-002/publications/)，2011 年第 480 号报告条目 | 项目与确切完成报告的关联及独立的其他产出 |
| devries-project-funding-2012 | literature | [J. W. de Vries、C. M. Groenestein 和 I. J. M. de Boer，《环境管理杂志》2012 年，DOI 10.1016/j.jenvman.2012.02.032](https://edepot.wur.nl/211021)，致谢 | 作者描述荷兰政府部门及农业界参与资助项目。该文章独立于第 480 号报告。 |
| nl-parliament-pilot-report-2024 | official_guidance | [荷兰议会文件 33 037 第 534 号，部长信函，2024 年 4 月 24 日](https://zoek.officielebekendmakingen.nl/kst-33037-534.html)，欧盟联合研究中心研究小节及附录中的第 480 号报告条目 | 政府独立引用确切完成研究，并记录试点资料提供。公开记录未提供最终合同验收凭证。 |
| ghg-product-standard-2011 | standard | [世界资源研究所与世界可持续发展工商理事会，《产品生命周期核算与报告标准》，2011 年](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf#page=65)，第 9 章，表 9.1–9.2 | 拆分共享活动并按物理因果关系分配 |
