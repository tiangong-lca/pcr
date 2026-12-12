---
pcr_id: pcr.business-and-production-services.support-services.contract-staffing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 商业室内装修独立个体承包人配置服务

## 1. 范围与适用性

适用于用工配置机构为一个明确的商业室内装修客户寻找并派出一名独立个体承包人且已完成的一次服务。机构依照书面配置约定承担相应责任，独立于机构的客户授权并接受该工单。核实该个体确实承担并完成了约定的工作，且机构与客户已核对并关闭原始工单。依据适用司法辖区的记录核实个体的实际身份、合同责任和相关付款角色。仅凭承包人称谓、第三方付款处理或款项扣减，不能确定身份。

英国就业裁判庭案件第 4112482/2021 号记载，以 MAP Recruitment 名义经营的 FCS Recruitment Ltd 向 Linear Projects 派出一名个体承包人。裁判庭审查了客户为首次派工提供的工单表及该个体签署的机构条款。工单表将客户列为商业装修承包商，研究纳入时还须核实实际工单范围。裁判庭确认该个体实际完成首次工作，随后为同一客户开始另一个独立工单。裁判庭认定该个体为独立分包承包人，并核实两项工作均有实际付款。公开裁判文书记载 Payformance 另行处理付款，其处理费属于该项独立活动的证据。裁判文书未证实配置机构所得费用、完整的非公开客户条款或正式的客户关闭记录。裁判认定以该案受理的证据为限。首个工单说明服务路线，各项研究仍需核实自身样本的资格、完成及关闭情况。

CPC 3.0 子类 85121 涵盖在书面合同下代表他方寻找个体承包人，由配置机构承担合同约定责任的服务。本规则限于上述已完成的室内装修承包人配置。排除机构雇员临时供应（85122）、机构工资名册上的长期用工供应（85123）、临时到正式员工转换（85124）、共同雇佣（85125）、独立工资处理（82223）、长期职位招聘、仅发布招聘广告或提供市场接入，以及依据施工合同交付的装修工程。承包人实际履约证明配置已经发生，施工作为独立产品另行界定。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.contract-staffing-services |
| classification_refs | CPC 3.0 85121，限于已完成的商业室内装修独立个体承包人配置 |
| covered_products | 一次书面约定且获客户接受的配置，个体实际履约，原始机构工单与客户凭证核对后关闭 |
| excluded_products | 雇员供应、日后转正、共同雇佣、独立招聘广告或工资处理，以及承包人交付的装修施工 |
| representative_product | 机构为商业室内装修客户的书面工单匹配一名独立个体承包人，交接获批配置，并关闭实际履约工单 |
| production_route | 接收经批准的需求 → 匹配可承接人员 → 核对客户接受与个体同意记录 → 交接工单 → 核实履约并关闭原单 |
| market_state | 客户接受配置并确认约定工作已实际发生且已结束，更正和适用的对账记录可追溯至原始工单 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 用工配置机构为客户授权的一项商业室内装修工单寻找并派出一名独立个体承包人 |
| How much | 一次实际履约、经客户确认并已关闭的配置服务 |
| How well | 匹配书面条款、机构责任、独立身份、客户接受、实际履约及结束和已核对的关闭记录 |
| How long or cycle | 从可归属的授权工单寻访活动至配置机构完成最终关闭，包括截至声明截止日的相关更正 |
| reference_flow_link | fitout_contractor_placement |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一次已完成的商业室内装修独立个体承包人配置服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 分列机构、客户与个体角色; 书面配置条款及机构责任; 独立身份凭证及适用司法辖区; 脱敏的原始工单和商业室内装修类别; 客户接受及实际起止; 实际履约及已核对的关闭和适用更正; 施工与付款行政处理分列; 场所与供应商覆盖及因果分配 |

原生参考单位 Item(s) 的换算因子为 1。按原始授权工单与个体组合计数。同一配置下的发票、部分付款、修改和延期仍只产生一项。后续或替代工单只有独立获批、实际履约并作为单独工作关闭才计数。公开记录中的单据标识一律脱敏。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_performed_placements | fitout_contractor_placement | 物品数量 | Item(s) | 使用 cp_assignment_close 核对同一机构服务组中符合条件且去重的工单数量 N。发布、邀约、已签约但未履行的配置或后续付款均不产生额外输出。 |
| preserve_agency_units | 机构资源输入行 | 交换专用流属性 | 交换专用单位 | 保留每项交换实测分子的实际单位，将其可归属数量除以 N。相关付款与承包人工作时间仅用作商业记录的辅助核验。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已获得客户授权的一名商业室内装修独立承包人需求，以及机构为之开展的可归属寻访或人员匹配 |
| starting_condition_role | 前景配置活动起点。仅在与同一服务组存在因果关联时计入前期候选人员储备维护的相应份额 |
| product_classification_scope | CPC 3.0 85121，限于以书面工单配置一名商业室内装修独立个体承包人且已完成的服务 |
| recursive_input_rule | 覆盖已证实的办公用电、外购存储、人员可承接状态核验、机构交接出行和其他适用的重要上游投入 |
| upstream_dataset_requirement | 核对供应商功能、物理活动单位、计量或分配边界、技术、地域和时期，消除机构与供应商记录重叠 |
| disclosure | 声明服务角色、书面工单、身份凭证、验收和关闭、截止日、边界外相关作业及有实质影响的清单缺口 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| staff_actual_assignment | 配置机构作业责任 | 纳入机构实际承担的授权需求澄清、可承接个体寻访、获客户接受的工单交接、配置变更处理及履约核对。供应商仅纳入机构为此实际取得的服务。 | unsd-cpc-3, uk-tribunal-85121, ghg-product-standard |
| separate_client_and_construction | 客户使用及施工 | 排除客户工程管理与工地运营、承包人施工和工地往返、工具和材料、装修加工及物理运输。客户书面凭证用于证明配置服务。机构实际执行的独立必要交接访问才可纳入。 | uk-tribunal-85121, ghg-product-standard |
| split_payment_admin | 证据及业务记录 | 用相关关闭记录核实履约、关联调整及研究协议所需结算。计入机构自身工单对账时间。独立付款处理、资金发放和工资或财税咨询与配置服务分开，费用不可换算为资源。 | unsd-cpc-3, uk-tribunal-85121 |
| cover_material_resources | 机构及供应商活动 | 筛查实际办公用电等公用资源、设备使用与寿命、耗材与废物、数字及外购服务、出行。区分机构与供应商活动，分别保留受支持的处理方法或重大缺口。 | ghg-product-standard |

## 6. 过程清单结构

使用声明的服务组活动及覆盖期。纳入的机构过程阶段需有过程记录。相应活动已实际执行才添加具体投入，区分已核实未发生与缺少证据。下列卡片规定特定交换的计量。按第 5 节逐项评价其他重要资源。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| match_individual | 为获授权需求匹配承包人 | required | 书面配置需求及机构实际可归属作业 | 记录机构匹配活动和适用共用资源 | 每次已完成配置的资源 |
| handoff_assignment | 交付已获接受的配置工单 | required | 客户接受工单且个体同意 | 核对约定配置并记录实际交接与工单调整 | 每次已完成配置的资源 |
| close_placement | 核对履约并关闭原始工单 | required | 已核实履约、结束并对账关闭 | 计量符合条件的配置服务 | 1 次已完成配置 |

### 过程：为获授权需求匹配承包人（`match_individual`）

#### 输入

##### 产品流

###### 用工配置机构办公用电（`placement_office_electricity`）

计量机构工作池内可归属的用电。移除已由其他供应商数据集覆盖的建筑或租户负荷。

- 选定流：配置机构办公场所外购市电
- 流属性/单位：能量 / kWh
- 数量规则：可归属机构办公用电量（kWh）除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_office_energy`
- 来源：`ghg-product-standard`

###### 外购配置工单存储（`placement_record_storage`）

按批准的保留期使用实际记录容量。移除已包含在外购整体服务中的重复存储。

- 选定流：机构工单记录托管存储服务
- 流属性/单位：存储容量乘以时间 / GB-month
- 数量规则：可归属的实际存储 GB-month 除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_record_storage`
- 来源：`ghg-product-standard`

###### 外购承包人可承接状态核验（`purchased_availability_check`）

使用实际采购且经供应商核实的可承接状态核验作业。一般候选人寻访、无关筛查及付款行政处理须分开。

- 选定流：为已授权工单外购的承包人可承接状态确认服务
- 流属性/单位：作业人员时间 / h
- 数量规则：供应商经核实的可归属作业时间（h）除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_availability_check`
- 来源：`ghg-product-standard`

### 过程：交付已获接受的配置工单（`handoff_assignment`）

#### 输入

##### 产品流

###### 机构配置交接外购客运（`agency_handoff_travel`）

纳入有凭证且为执行必要的现场配置交接发生的机构出行。排除承包人往返、施工场内运输、客户出行和物理送货。

- 选定流：机构实际派工交接外购的乘用车客运
- 流属性/单位：车辆行驶活动 / vehicle-km
- 数量规则：可归属机构交接车辆行驶量（vehicle-km）除以 N
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_handoff_travel`
- 来源：`ghg-product-standard`

### 过程：核对履约并关闭原始工单（`close_placement`）

#### 输出

##### 产品流

###### 已完成商业室内装修独立个体承包人配置（`fitout_contractor_placement`）

在机构角色、书面条款、独立身份、客户接受、履约及已核对结束均获核实后关闭一项对应工单。

- 选定流：一次已完成的商业室内装修独立个体承包人配置服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：现场特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_assignment_close`
- 来源：`unsd-cpc-3`, `uk-tribunal-85121`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_agency_service | 机构匹配及配置支持 | 先将可追溯的设备使用、存储、外购服务和交接作业匹配授权工单。先细分场所、任务与供应商使用，再按已证实的份额分配共用池。以记录的设备运行与计量、存储占用时间或实测机构任务时间为驱动，前提是该驱动确实导致资源使用。将已分配和剩余量与原始总量核对。 | ghg-product-standard |
| manage_attempts_and_revisions | 中止、变更或替代工单 | 纳入与受评服务组有因果关联的实际匹配失败、未开工交接和更正作业。未履约与取消工单输出为零。变更、争议或重复关闭与原始标识只核对一次。替代工单关联原单，但仅当其独立获批、实际履约并关闭才单独计数。 | uk-tribunal-85121, ghg-product-standard |
| align_resource_and_output_period | 已完成服务组及共用供应商 | 声明资源观察和关闭截止日。按期初及期末未完成作业记录衔接跨期工单资源，防止重复。按实际车辆路段和活动分配共用出行。用独立物理记录拆分其他机构服务输出和供应商服务。承包人工时、费率、付款和机构费用均不得用于分配机构资源。公布强度须满足 N 大于零。 | ghg-product-standard |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assignment_close | close_placement | 已接受并关闭的承包人配置 | 机构条款、客户工单及关闭文件、实际履约凭证 | 脱敏原始工单及各方标识、角色及独立身份凭证、约定范围、客户接受、实际起止、履约、结果、必要对账及关联更正 | 匹配机构和客户记录及个体同意。向客户核对各方角色、实际履约及对账关闭。按工单约定对照相关结算。按原始工单和个体去重。 | Item(s) | 每项工单及变更 | 从授权至对账关闭及声明截止日 | 配置机构、个体及独立客户，在公开研究数据中脱敏 | per reference flow | 书面条款及可追溯的客户接受、履约和关闭凭证 |
| cp_office_energy | match_individual | 机构用电 | 公用电表和设备使用记录 | 地域、供电类型、边界、区间、kWh、设备运行、适用工作池 | 追溯直接计量用量，或将物理分配后的实测用量与匹配电表核对。用 cp_agency_work 将计量活动关联机构作业。 | kWh | 每个观察计量区间 | 从匹配到可归属的关闭工作 | 机构实际办公场所及由机构控制的工作设备 | per reference flow | 电表边界与活动日志可核对，记录剩余用量 |
| cp_record_storage | match_individual | 供应商工单记录存储 | 供应商实测资源报告 | 供应商地域、脱敏记录分组、占用容量、时长、GB 口径、保留及服务范围 | 汇总供应商核实的期间内可归属存储容量与时间，核对共用存储和数字服务包。 | GB-month | 各适用供应商区间 | 可归属于工单边界的记录保留期 | 实际供应商账号及服务地域 | per reference flow | 实际用量导出和供应商覆盖凭证 |
| cp_availability_check | match_individual | 实际单独外购可承接状态支持 | 工单需求及供应商活动记录 | 脱敏需求、实际核验、供应商角色、区间、作业时间 | 将实际作业时间匹配已批准需求，筛查与机构内部、其他外购核验及工资处理的重复。 | h | 每次实际支持活动 | 匹配及开工前可承接状态核验 | 实际供应商服务功能及地域 | per reference flow | 已核实的任务及用量记录，且服务边界明确 |
| cp_handoff_travel | handoff_assignment | 实际外购机构客运 | 行程及机构交接记录 | 方式、实际路段距离、脱敏交接目的、行程时段、其他事项的份额及供应商覆盖 | 将单独外购机构客运的实际车辆行驶量匹配已执行的交接。按记录的目的及出行活动分配共用路段。 | vehicle-km | 各实际行程路段 | 授权交接及相关作业变更 | 实际运输供应商及运营地域 | per reference flow | 可相互核验的行程记录和机构活动记录 |
| cp_agency_work | match_individual | 可因果归属机构资源的活动 | 工单日志、任务或设备记录 | 脱敏工单或工作池标识、机构角色、实际任务及阶段、设备运行、记录的机构作业时间和例外 | 按观察到的任务及地点拆分匹配、交接和关闭资源。将实际未成功作业关联至有据工作池，匹配资源期间并识别剩余用量。 | h | 每条活动记录或有记录的代表性观察 | 从匹配到关闭及相关变更 | 机构实际办事场所和适用的特定外购支持 | per reference flow | 观测驱动、相应边界及电表或供应商实际总量 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_placement_count | fitout_contractor_placement | 每个经批准、接受、实际履约并关闭的去重配置计一项，且 N 须为正数。 | cp_assignment_close | 数量 N，单位 Item(s) | unsd-cpc-3, uk-tribunal-85121 |
| calc_office_electricity | placement_office_electricity | 汇总计量或按因果归属的机构用电量并除以 N。 | cp_office_energy, cp_agency_work, N | kWh 每次配置 | ghg-product-standard |
| calc_record_storage | placement_record_storage | 按统一 GB-month 汇总可归属的供应商实际存储用量并除以 N。 | cp_record_storage, cp_agency_work, N | GB-month 每次配置 | ghg-product-standard |
| calc_availability_check | purchased_availability_check | 汇总独立且已核实的供应商实际可承接状态核验时间并除以 N。 | cp_availability_check, cp_assignment_close, N | h 每次配置 | ghg-product-standard |
| calc_handoff_travel | agency_handoff_travel | 汇总可归属的实际外购机构交接车辆行驶量并除以 N。 | cp_handoff_travel, cp_agency_work, N | vehicle-km 每次配置 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_role_independence | 合同及实际履约 | 按同期记录核实实际角色及个体独立身份。记录是否由另一家供应商处理付款及由谁承担相应业务责任。 | 可以脱敏关联的机构凭证、客户凭证和已核对的个体工单 |
| quality_closed_placement | 服务组及截止日 | 向客户或其正式授权代表核实履约和关闭。区分正常结束、变更、取消及争议记录，并按原始工单核对适用的调整。 | 客户接受及实际结束记录、匹配的履约和关闭凭证、注明日期的更正日志 |
| quality_physical_attribution | 前景及供应商覆盖 | 匹配地域、时段、实际计量活动和功能单位与实际服务及资源边界。披露估计、缺少的重要量值或交换标识，以及对有证据支持的合理替代分配的敏感性。 | 资源电表或经供应商核实的用量、观察到的任务、分配核对及缺口记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_role_boundary | 承包人配置与相邻服务 | 要求独立客户、承担书面配置义务的机构及实际独立的个体。排除雇员供应、转正、施工承包和独立工资行政处理。 | unsd-cpc-3, uk-tribunal-85121 |
| validate_count_and_close | 输出 | 核实一项原始授权且获客户接受的工单，须有实际履约、结束及匹配的关闭凭证。取消、未履约和未结事项不计数，变更与原单核对。 | uk-tribunal-85121, ghg-product-standard |
| validate_agency_inventory | 资源交换 | 要求 N 大于零、活动单位相容、分配有来源支持。与供应商或场所总量核对，并包含无完成输出的可归属作业。重要量值、范围或交换标识待核实则暂不作定量用途。 | ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 经科学审查并核实研究资料后，以每次已完成配置用于可比的商业室内装修独立个体承包人配置，匹配机构义务、配置安排、供应商覆盖、时段及地域。 |
| excluded_use | 承包人工时、人员通勤、机构雇员岗位、装修产品或施工、工资行政处理、工资或雇佣建议及机构费用或承包人付款估算 |
| required_metadata | 脱敏且匹配的角色、书面工单及实际时长、独立性及客户凭证、范围及截止日、机构场所及供应商数据、物理归属及排除活动 |
| required_quality_disclosure | 完成及关闭凭证、取消及变更的处理、实测资源及分配、供应商活动重叠、缺口及候选方法科学审查状态 |
| update_trigger | 配置义务或工单类型、独立身份凭证、关闭协议、共用容量分配、外购服务、场所或重要清单更正发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3 | official_guidance | [联合国统计司《CPC 3.0 版分类说明》，2025 年 6 月 30 日，第 446–447 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=446) | 85121 子类、机构雇员和临时转正边界、共同雇佣及工资处理交叉参照 |
| uk-tribunal-85121 | literature | [英国就业裁判庭第 4112482/2021 号，事实认定，PDF 第 5–9 页，第 13 及 19–32 段](https://assets.publishing.service.gov.uk/media/63dbb67ae90e075d9e6926d3/Mr_M_Diop_v_FCS_Recruitment_Limited_-_4112482.2021_-_Final.pdf#page=5)，[论证与处理，PDF 第 15–16 页，第 42–45 段](https://assets.publishing.service.gov.uk/media/63dbb67ae90e075d9e6926d3/Mr_M_Diop_v_FCS_Recruitment_Limited_-_4112482.2021_-_Final.pdf#page=15) | 首次实际派工、独立的第二工单及第三方付款处理、独立承包人认定和实际支付给承包人的款项。非公开机构费用与正式客户关闭凭证仍待核。 |
| ghg-product-standard | standard | [世界资源研究所及世界可持续发展工商理事会《产品生命周期核算与报告标准》，2011 年，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 清单边界、活动数据质量及因果分配 |
