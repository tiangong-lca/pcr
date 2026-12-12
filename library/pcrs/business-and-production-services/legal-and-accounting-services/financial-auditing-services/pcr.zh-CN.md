---
pcr_id: pcr.business-and-production-services.legal-and-accounting-services.financial-auditing-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 英国私人有限公司年度财务报表法定外部审计

## 1. 范围与适用性

本 PCR 适用于依据适用的英国法律及英国国际审计准则（ISAs (UK)），对一家在英国注册的私人有限公司自身年度财务报表开展的独立法定外部审计。审计报告以该公司成员为收件对象。集团子公司的单体法定审计在具有可独立识别的业务范围、签署报告和资源清单时适用。合并财务报表审计和仅为其他审计师形成集团审计意见开展的工作均超出本范围。交付物应载明针对特定报表、报告期间及财务报告编制基础的意见或适用的法定报告结果。〔来源：`unsd-cpc3-audit`、`uk-act-audit-report`、`frc-isa700`、`frc-isa705`〕

FCC Environment Developments Limited 的公开报送文件是一例针对该公司自身财务报表的法定审计，报告期截至 2025 年 12 月 31 日。面向公司成员的审计报告载明 Ernst & Young LLP 及高级法定审计师的姓名，报告日期为 2026 年 8 月 28 日。报告说明了询问、检查支持文件和董事会会议记录，以及按风险选择并测试手工会计分录等程序。报送文件另行列明董事编制报表的责任。公开副本可佐证报告及其中所述程序。工时、出行、远程工作、系统使用以及报告签署、出具和结项控制均须由实际业务记录证明。〔来源：`fcc-statutory-audit-2025`、`uk-act-audit-signature`、`uk-act-published-copy`〕

排除客户日常簿记、起草或编制财务报表、单独委托的会计审阅或商定程序、内部或管理审计、独立的所得税申报表编制或报送以及其他非审计工作。对被审计报表中税项余额的测试属于本审计。客户侧只纳入为支持本审计新增的工作。〔来源：`unsd-cpc3-audit`、`fcc-statutory-audit-2025`、`frc-isa700`〕

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.legal-and-accounting-services.financial-auditing-services |
| classification_refs | CPC 3.0 82210，较窄 |
| covered_products | 对一家在英国注册的私人有限公司自身年度财务报表开展独立法定外部审计，向公司成员出具报告并受控完成审计档案归整 |
| excluded_products | 合并报表集团审计、仅供集团审计使用的组成部分工作、簿记、财务报表编制、单独委托的会计审阅和商定程序、内部或管理审计以及独立的所得税申报表编制或报送 |
| representative_product | 已完成的单体年度法定外部审计，独立审计师报告已签署、注明日期并向公司成员出具 |
| production_route | 约定业务并检查独立性 → 计划与风险评估 → 取得证据并处理复核事项 → 签署和出具报告 → 归整并关闭审计档案 |
| market_state | 已就约定的年度财务报表范围出具报告，且已记录首次行政归档结项 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成一次对公司自身年度财务报表的法定外部审计，并向公司成员出具独立审计师报告 |
| How much | 每一法律实体、年度财务报告期间及声明的法定报表范围计一次已出具报告的审计 |
| How well | 按适用准则记录审计程序、复核及结论。已签署并注明日期的报告指明被审计报表及实际报告结果。出具的版本可追溯，首次审计档案归整已结项。 |
| How long or cycle | 一个声明的年度财务报告期间。纳入从业务约定和独立性检查、到签署报告出具及有记录的首次档案归整的实际可归属活动，包括发生在财务年度之外的活动。 |
| reference_flow_link | `issued_statutory_audit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已出具报告的单体法定财务报表审计 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 化名化法律实体标识及私人有限公司身份; 报告期间起止日; 单体法定报表范围; 财务报告编制基础; 适用审计准则; 审计业务及报告版本标识; 实际审计结果; 报告收件对象; 报告签署日; 报告出具日; 首次归档日; 各业务阶段工作量; 客户与审计方职责划分; 工作模式及地点; 共享工作、出行及数字服务覆盖范围 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `audit_count` | issued_statutory_audit | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 通过 cp_completion 对每一法律实体、年度期间与法定报表范围的组合键计一次。多份副本、草稿、被替代的版本、同一键下的修订、抽样项目及工时均不增加产出。按同一键计入实际可归属的替换版本工作一次，并披露数据集截点。 |
| `trip_basis` | rail_field_trip, petrol_car_field_trip | 运输周转量 | 按交换流选用 passenger-km 或 vehicle-km | 实际各行程段各计一次。铁路按该段距离和旅客人数计算。共乘车辆的行驶距离只计一次，再按实际服务的审计业务分配。各项数量应匹配同一出行方式和计量基准的上游数据集。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已约定报告期间及单体报表范围，已记录业务承接和独立性检查，并在客户既有报表及会计记录可提供时获得访问权限 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一家公司自身年度财务报表的法定外部审计，至报告出具及首次行政归档为止 |
| recursive_input_rule | 将上年度审计报告作为证据。该报告不另计本期产出，也不作为本期默认输入清单。若采用有记录的既往或共享审计工作，只按分配规则纳入能单独识别并归属本业务的工作或份额。无法分开的集团或组成部分工作不得作为独立数据集。 |
| upstream_dataset_requirement | 实际能源供给、设备制造、外部托管服务、出行和其他重要交换流须匹配适用技术、地域、单位、期间和上游覆盖范围。其他供给或运输数据集已计入的清单不重复计入。 |
| disclosure | 声明报告年度、实际活动日期、出具及归档证据、版本和意见类别、与集团和其他服务的区分、审计方与客户的贡献、工作地点和出行、数字服务供应商覆盖范围、遗漏与不确定性。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_planning` | statutory_audit | 纳入本业务的承接、独立性及条款确认、风险和重要性计划、取证请求和工作底稿环境的设置。客户原始记录及财务报表作为审计证据。纳入为本审计新增的提取、解释和传输工作。 | `frc-isa300` `fcc-statutory-audit-2025` |
| `boundary_evidence` | statutory_audit | 纳入检查与佐证、适用的抽样或其他选取方式、工作底稿、客户询问、审计专家工作、复核、跟进、可归属返工，以及审计师对最终报表与披露的评价。客户现场和远程开展的可归属工作均纳入。排除客户原有簿记及报表编制和修改、日常信息技术活动和报表后续使用。 | `fcc-statutory-audit-2025` `frc-isa530` `frc-isa230` `ghgp-product-standard` |
| `boundary_closeout` | statutory_audit | 纳入审计意见形成、最终复核和沟通、报告签署及有记录的出具、首次行政归档及档案锁定。分别记录出具和结项日期。排除首次归档后的日常法定长期保管和后续另行委托的工作。披露影响产出或清单的出具后事项，并将适用的修订追溯至原组合键。 | `frc-isa230` `frc-isa700` `frc-isa705` |
| `boundary_resources` | statutory_audit | 筛查审计方及客户的办公场所、居家、现场和托管活动中可归属的部分。实际存在时纳入用电、设备制造份额、托管工作底稿资源及可归属现场出行。其他相关资源和废物按实际单项交换流增列，包括其他出行方式、网络、耗材及有证据支持物质与介质的相关直接排放。核对供应商覆盖范围，区分有证据的未发生、经论证的省略与未知活动。 | `itu-ict-lca-2024` `ghgp-product-standard` |

## 6. 过程清单结构

将承接与计划、取证与跟进、报告与结项作为同一审计业务的各个阶段。使用阶段标识区分直接归属与共享工作。内部传递、工作底稿、意见草稿、董事会会议记录及分录金额属于审计证据或内部资料。根据实际清单及已链接的供应商覆盖范围，筛查废物流和基本流是否适用。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| statutory_audit | 执行公司单体年度法定审计并出具报告 | required | 分阶段记录实际的业务承接、计划、取证、复核、出具报告及首次归档 | foreground_production | 每声明的参考流 |

### 过程：执行公司单体年度法定审计并出具报告（`statutory_audit`）

#### 输入

##### 产品流

###### 工作场所用电（`work_electricity`）

纳入审计方及客户场所和居家工作点可归属的用电。核对终端电表、办公场所电表和供应商清单。不同供电技术或地域分别作为独立交换流。

- 选定流：电网供电
- 流属性/单位：能量 / kWh
- 数量规则：按 cp_electricity 取得的可归属计量或计算电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 笔记本电脑制造份额（`laptop_share`）

实际使用笔记本电脑且供应商清单未包含其制造时纳入。选用对应设备的制造清单，其他设备类型设独立交换流。运行用电仅按实际电力供给计入一次。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按 cp_device 得到的可归属制造清单份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_device`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 托管审计工作底稿应用服务（`hosted_workpapers`）

由外部供应商托管受保护的审计工作底稿应用时纳入。本行对应覆盖范围有记录的单个租户月供应商清单。供应商清单采用其他单位或分列实测组成部分时，按实际单位与组成部分建立独立交换流。若为本地部署，则分别筛查其用电及设备交换流。计算份额需要充分的活动量和覆盖证据。

- 选定流：托管审计工作底稿应用服务
- 流属性/单位：租户服务时间 / tenant-month
- 数量规则：按 cp_host 得到供应商涵盖期间内可归属的租户服务份额。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_host`
- 来源：`itu-ict-lca-2024` `ghgp-product-standard`

###### 现场审计铁路客运（`rail_field_trip`）

用于为开展纳入边界的审计职责而实际乘坐铁路的行程段。经核验的数据集如要求区分技术或地域，应分列对应的铁路供给。

- 选定流：铁路旅客运输服务
- 流属性/单位：客运周转量 / passenger-km
- 数量规则：按 cp_rail 得到的可归属铁路客运周转量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_rail`
- 来源：`ghgp-product-standard` `ghgp-business-travel`

###### 现场审计汽油乘用车出行（`petrol_car_field_trip`）

用于实际乘坐汽油乘用车的行程段，采用经核验、涵盖运营及声明上游范围的车辆行驶里程清单。其他动力类型分别记录。直接建模实际燃料或用电时，分列具体交换流，并核对或替换车辆里程清单中重叠的部分。

- 选定流：汽油乘用车运输服务
- 流属性/单位：车辆行驶量 / vehicle-km
- 数量规则：按 cp_car 得到可归属的汽油乘用车行驶距离。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_car`
- 来源：`ghgp-product-standard` `ghgp-business-travel`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已出具报告的单体法定审计（`issued_statutory_audit`）

要求提供向公司成员出具的报告，并有业务记录标识相同的签署版本和结项。记录报告结果；审计范围、保留事项或无法表示意见对可比性有实质影响时，应分别归入不同的可比组。

- 选定流：已出具报告的单体法定财务报表审计
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每声明的参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_completion`
- 来源：`fcc-statutory-audit-2025` `frc-isa700` `frc-isa705` `frc-isa230` `uk-act-audit-signature`

##### 废物流

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `separate_engagements` | statutory_audit | 分配前按业务组合键及阶段拆分实际活动。可归属的第三方专家工作和客户配合各计一次。其他审计或非审计服务复用程序时，按同时期记录能证明的各服务实际用量分配。识别集团层面的共享工作并核对各业务记录。排除仅供集团审计的工作，将尚不能分清的重大共享工作列入复核。 | `ghgp-product-standard` `frc-isa230` |
| `resource_allocation` | work_electricity, laptop_share, hosted_workpapers, rail_field_trip, petrol_car_field_trip | 尽可能直接归属实测活动。对共享场所、设备、供应商组成部分或行程，采用与资源和期间对应的有记录实物驱动因子。仅在工时可代表资源用量驱动或实测运行状态时使用。共享出行须按有记录的审计用途分配一次。记录覆盖总量、各对象的分配份额及排除份额。费用、工资、计费席位和财务余额不得作为实物驱动因子。 | `ghgp-product-standard` `itu-ict-lca-2024` |
| `single_output` | issued_statutory_audit | 同一键的工作底稿、必需沟通、抽样项目、报告副本和重发版本均属于同一服务。作为规定审计步骤形成的管理建议书或集团协助不计为共产品。另行委托的产出须单独建档和建立清单。 | `fcc-statutory-audit-2025` `frc-isa700` `frc-isa230` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_completion | statutory_audit | issued_statutory_audit | 业务条款及登记簿、受限底稿元数据及出具和结项日志 | 化名键、期间、编制基础和准则、阶段日期、计划与实际程序类型、适用时的项目选取记录、复核或返工状态、批准的报告版本和结果、签署人角色、收件公司成员、签署日、出具日、归档日、修订状态 | 将约定范围与报告、签署及出具凭据、带版本的归档记录交叉核对。仅记录控制元数据，限制访问审计证据。 | Item(s) | 每项业务及报告版本 | 从承接至核验首次归档，按截点追踪修订 | 审计方及客户直接配合工作 | 每声明的参考流 | 经核对的业务键、签核、出具和锁档元数据及受保护的版本定位信息 |
| cp_electricity | statutory_audit | work_electricity | 电表、供应商和活动记录 | 场所、供电方式、计量期间、实测电量或分状态实测的设备功率与运行时间、审计业务及阶段、共享驱动量合计、供应商覆盖重叠 | 核对计量增量或处于实测运行状态的时间。分开分表和场所总表数值，按适用的实物驱动因子归属有记录的共享电量。 | kWh | 每日活动及每个计量期间 | 实际活动至首次归档 | 适用的审计方、客户配合及居家工作点 | 每声明的参考流 | 电表和时间核对、供电地域及边界 |
| cp_device | statutory_audit | laptop_share | 资产登记、使用记录和制造清单 | 资产型号、业务用量和总用量、实际或有依据的预计寿命期用量、制造清单边界和不确定性 | 将设备活动追溯至资产登记表，按有记录的寿命期基准从累计使用量计算制造份额。 | Item(s) | 每项资产及使用期间 | 实际设备使用至首次归档 | 设备使用场所 | 每声明的参考流 | 仅涵盖制造的上游清单、可追溯的寿命及使用基准 |
| cp_host | statutory_audit | hosted_workpapers | 供应商清单及受保护工作空间活动元数据 | 供应商及租户标识、托管地区、期间、适用组成部分及单位、业务计算或存储活动及总量、基础设施和备份覆盖范围 | 将实际组成部分活动与供应商声明的租户期清单关联。核查运行用电、设备、处理、存储和备份的位置及覆盖范围，分别保留不同组成部分的份额。 | tenant-month | 每个供应商统计期间 | 实际涵盖的工作空间使用至首次归档 | 供应商地区及涵盖的工作空间 | 每声明的参考流 | 覆盖范围说明及可归属活动和总活动的核对 |
| cp_rail | statutory_audit | rail_field_trip | 车票、行程单及工作日志 | 唯一行程段、日期、铁路方式与路线、实际段距离、旅客人数、审计用途和共享分配凭据 | 核对购票行程、实际乘坐行程及现场工作记录，每一实际旅客行程段只计一次。 | passenger-km | 每行程段 | 实际审计现场工作 | 实际行程 | 每声明的参考流 | 出行记录、车票或路线证据及工作日志 |
| cp_car | statutory_audit | petrol_car_field_trip | 车辆和里程日志及工作日志 | 唯一行程段、日期、车辆动力类型、实际距离、乘车人员、审计用途及共享分配凭据 | 将每段实际车辆里程追溯至现场工作。归属前记录拼车情况并剔除重复申报的里程。 | vehicle-km | 每行程段 | 实际审计现场工作 | 实际行程 | 每声明的参考流 | 里程凭据、车辆类型和分配记录 |

### 计算规则

| rule_id | applies_to | formula_or_rule | inputs | output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_outputs` | issued_statutory_audit | 符合条件的签署报告已出具且首次档案归整有据时，对唯一组合键计一次。修订报告与原键核对，仍只计一次产出。 | cp_completion | 已完成并出具报告的审计正整数计数 | `frc-isa700` `uk-act-audit-signature` `frc-isa230` |
| `attribute_resources` | work_electricity, laptop_share, hosted_workpapers | 将不重叠的共享资源合计乘以同一组成部分和期间内该业务对应的驱动份额，再加上可直接归属数量。笔记本电脑按寿命期工作量份额分配制造清单。要求总量为正且经过核对，披露寿命期用量的任何外推。 | cp_electricity, cp_device, cp_host, 实测资源量及驱动量合计 | 可归属至业务组合键的资源数量 | `itu-ict-lca-2024` `ghgp-product-standard` |
| `attribute_trips` | rail_field_trip, petrol_car_field_trip | 对实际铁路行程段，将段距离乘纳入的旅客人数并乘可归属份额。对每段乘用车出行，将实际车辆行驶距离乘一次业务份额。分别按匹配的方式和单位求和。 | cp_rail, cp_car, 行程段距离及有记录的份额 | 可归属至业务组合键的出行量 | `ghgp-product-standard` `ghgp-business-travel` |
| `normalize_engagements` | all inventory rows | 单项审计使用各交换流可归属总量。有意汇总多个审计的数据集须先证明服务范围及资源覆盖可比，再将各匹配交换流合计除以符合条件的唯一审计正计数。声明范围、工作量和报告结果构成，禁止以费用、抽样项目数或审计工时归一化。 | cp_completion, 可归属数量, 范围与报告结果记录 | 每声明的参考流的数量 | `ghgp-product-standard` |

### 数据质量要求

| requirement_id | applies_to | requirement | evidence |
| --- | --- | --- | --- |
| `quality_engagement` | issued_statutory_audit | 核查从约定范围及审计阶段到报告出具、版本和首次结项的可追溯性。有资料时记录有据的选取方式及实际测试工作量，含未抽样时采用的其他风险选取。计入实际返工并列出证据缺口。不得发布客户底稿或可识别的账户记录。 | cp_completion、限制访问的底稿索引、复核日志和出具元数据 |
| `quality_resources` | all inventory rows | 匹配供应商边界、时间、技术、地域及单位。将场所、系统和出行记录与业务实际活动窗口核对。区分有证据的零使用和未知用量，披露重大缺口以及对结果的影响。 | cp_electricity、cp_device、cp_host、cp_rail、cp_car 及完整性筛查 |
| `quality_comparability` | issued_statutory_audit | 比较须基于可比的报表范围、规模和风险相关工作量、报告结果、范围变更、工作模式与地点以及纳入的实物系统。报告起止日期并计入准备、期中工作、跟进及返工。 | 约定范围、元数据、阶段记录及已披露的可比组 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | statutory_audit | 要求一家英国注册的私人有限公司及其自身年度财务报表、适用法律和准则，以及向其成员出具的独立报告。拒绝合并层面或仅供集团使用的组成部分产出及无法区分的会计、内部审计、非审计审阅或税务组合服务。 | `unsd-cpc3-audit` `uk-act-audit-report` `frc-isa700` `fcc-statutory-audit-2025` |
| `validate_count` | issued_statutory_audit | issued_statutory_audit 必须为 1 Item(s)，其实体、年度期间和法定报表范围与签署报告一致，并具有出具和首次行政归档结项记录。要求有版本、实际意见类型或无法表示意见的记录，以及适用复核的证据。草稿、未签署或未出具的工作、重复键、副本或替换版本均不得纳入计数。 | `uk-act-audit-signature` `frc-isa700` `frc-isa705` `frc-isa230` |
| `validate_inventory` | all inventory rows | 要求活动量可追溯且匹配上游单位，核对资源分配份额、重复行程、嵌套电表、供应商重复覆盖和共享审计工作，区分未知或省略的输入与已核实的未发生。存在未解决的重大用量或分配问题时，不能声称清单完整。 | `ghgp-product-standard` `itu-ict-lca-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 法定外部财务报表审计服务清单 |
| downstream_use | background_dataset |
| allowed_use | 对购买范围、工作量、工作模式、报告结果及上游覆盖均可比的英国私人有限公司单体法定审计服务建模 |
| excluded_use | 集团审计、内部审计、其他鉴证、非审计服务、以费用计算的足迹、审计质量或法律合规结论及被审计公司自身生产足迹 |
| required_metadata | 参考流限定信息、化名化审计键、适用准则、带版本的出具与结项证据、工作量及阶段范围、供应商及实物清单边界 |
| required_quality_disclosure | 相关省略、无依据或未取得的测量值、份额与分配驱动因子限制、报告变更、时间、不确定性及可比性限制 |
| update_trigger | 审计要求、报表范围或业务策略、现场工作和团队安排、数字系统或供应商覆盖范围，或归属实物资源使用发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-audit | official_guidance | 联合国统计司，CPC 3.0 解释性说明，2025 年 6 月 30 日，第 411 页、子类 82210。 https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=411 | 分类、为发表意见而检查会计记录和证据，以及排除会计审阅与管理审计。 |
| fcc-statutory-audit-2025 | literature | FCC Environment Developments Limited，截至 2025 年 12 月 31 日年度报告及财务报表，董事职责第 6 页、独立审计师报告第 7–9 页、附注 4–6 第 17 页，英国公司注册处文件。 https://find-and-update.company-information.service.gov.uk/company/10325758/filing-history/MzU0NTcwMzkzMWFkaXF6a2N4/document | 实际单体报告、收件对象、日期与签署人信息及报告所述程序。附注区分该公司独立进行的单体审计，并说明由集团内另一公司承担审计费。该文件未披露环境量值或出行记录。 |
| uk-act-audit-report | standard | 英国《2006 年公司法》第 495 条。 https://www.legislation.gov.uk/ukpga/2006/46/section/495 | 向公司成员出具法定审计报告及其所针对的年度财务报表。 |
| uk-act-audit-signature | standard | 英国《2006 年公司法》第 503 条。 https://www.legislation.gov.uk/ukpga/2006/46/section/503 | 姓名、签署及报告日期要求。 |
| uk-act-published-copy | standard | 英国《2006 年公司法》第 505 条。 https://www.legislation.gov.uk/ukpga/2006/46/section/505 | 已发布副本中列明签署人和法定要求签署的审计报告之间的区别。 |
| frc-isa300 | standard | 英国财务报告理事会，ISA (UK) 300《财务报表审计的计划工作》，第 5–12 段。 https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-300/ | 业务初步活动、审计策略、计划和记录。 |
| frc-isa530 | standard | 英国财务报告理事会，ISA (UK) 530《审计抽样》，第 6–15 段。 https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-530/ | 实际采用抽样时的工作量与记录。不规定通用样本量，也不证明 FCC 实例采用统计抽样。 |
| frc-isa230 | standard | 英国财务报告理事会，ISA (UK) 230《审计工作底稿》，第 7–16 段及相关应用材料。 https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-230/ | 可供复核的审计工作底稿、重大事项，以及报告日后的最终档案归整。 |
| frc-isa700 | standard | 英国财务报告理事会，ISA (UK) 700《对财务报表形成审计意见和出具审计报告》。采用报告期间已生效的版本，或记录准则准许的提前采用。 https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-700/ | 审计意见形成、报告内容、收件对象和出具控制。 |
| frc-isa705 | standard | 英国财务报告理事会，ISA (UK) 705《在独立审计师报告中发表非无保留意见》。 https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-705/ | 保留意见、否定意见和无法表示意见等不同报告结果的适用范围。 |
| ghgp-product-standard | standard | WRI/WBCSD，《产品生命周期核算及报告标准》，第 6–9 章。 https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 功能单位、边界、活动数据采集及以细分和记录的实物关系进行分配。该温室气体方法未提供审计专用量值。 |
| itu-ict-lca-2024 | standard | ITU-T L.1410（2024 年 11 月），第 7.2.3.5、7.3.3.9 条及附录 E。 https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 信息和通信技术设备、服务边界、共享设施及供应商清单。未提供审计专用设备、平台或工作量因子。 |
| ghgp-business-travel | method_factor | WRI/WBCSD，《范围三排放计算技术指南》第 6 类，第 81–84 页。 https://ghgprotocol.org/sites/default/files/2022-12/Chapter6.pdf | 采集行程距离、出行方式、车型及车辆或旅客距离。本文未采用默认出行数据或环境因子。 |
