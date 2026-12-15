---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-the-detention-or-rehabilitation-of-criminals
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 加拿大联邦监所入监后初始矫正方案首次批准及入档

## 1. 范围与适用性

本 PCR 适用于加拿大矫正署（CSC）就一次可区分的合格联邦监所入监交付一份初始矫正方案的个案行政服务。始于与初始方案案件关联、实际有据的入监。计入方案编制所用资料的汇集与核实、实际方案会商、行政评估或佐证、至首次经授权批准的起草与修订，以及将该适用版本入档，使其首次可供机构内授权使用。声明适用版本及场所、实际角色和截至首次可用的各节点时点。仅归档草稿、监督进展或安排课程不能完成该边界。

CSC 关于 2016 年 4 月至 2020 年 3 月接收评估及机构监督的公开评估报告称，在所报告案件中有 95% 的矫正方案按时完成。报告另述个案管理系统分析总体有 17,232 个刑期，入监纳入截至 2019 年 12 月。两项陈述证明初始方案确有完成并经及时性评价。不得将该比率与较广总体相乘估算合格的首次入档方案。历史观察不能证实个案批准或入档时间、作业工时或研究确切分母。

《矫正与有条件释放法》第 15.1 条区分会商编制初始方案与后续维护。所阅《专员指令》705-6 标明 2019 年 4 月 15 日生效，区分初始编制与后续更新。705-5 规定经授权审查并批准，以确认方案反映适用的辅助评估结果。仅采用适用于该个案对应版本和办理路径的批准、质量审查及初次可用凭证。排除量刑、实际羁押与监管运营、诊疗及教育服务、课程实施或监督、方案后续审查或修订、不形成新的合格初始方案案件的转所、释放以及社区监督。环境核算凭证采用去标识化活动数量与实物量，无需个人案卷或场所控制信息。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-the-detention-or-rehabilitation-of-criminals |
| classification_refs | CPC 3.0 91280 与罪犯拘禁或矫正有关的行政服务（较窄范围） |
| covered_products | 就合格联邦监所入监由 CSC 首次批准且首次入档可供机构内授权使用的一份原始初始矫正方案 |
| excluded_products | 司法量刑及决定、诊疗或教育服务、监管运营、课程或项目交付与监督、方案更新、无合格新初始方案的转所或接收、假释或释放及持续跟进 |
| representative_product | 加拿大联邦监所入监后首次批准并入档供授权使用的初始矫正方案 |
| production_route | 联邦监所关联入监及资料汇集、方案会商及可归属审查、首次批准和初次入档供机构内授权使用 |
| market_state | 已完成并首次可用的矫正行政产出 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 针对合格入监编制和批准初始机构矫正方案并首次供授权使用 |
| How much | 每次合格联邦监所入监对应的一份独立原始方案，首次批准并实际入档 |
| How well | 确认适用版本及合格入监、会商、规定初始编制和完成质量核查、适用版本批准及登记授权可用状态的个案凭证 |
| How long or cycle | 从开启合格接收办理的有据入监至首个适用版本获批准并初次入档供机构内授权使用 |
| reference_flow_link | `initial_correctional_plan_available` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 加拿大联邦监所入监后首次批准并入档供授权使用的初始矫正方案 |
| 参考流属性 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 加拿大联邦 CSC 机关及监所场地; 适用时段及制度文件; 去标识化唯一入监谱系及初始方案资格; 已证实投入凭证及会商; 适用质量审查及批准; 原始适用方案版本; 首次机构内授权可用及有日期凭证; 实际区域设施及供应方覆盖; 完成案组及明示分配边界 |

在数据集元数据、过程、参考流说明或等效字段中声明所有限定信息。用去标识化证据，不纳入案卷正文或个人标识。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_initial_plan | 经核实入监及首次授权方案状态 | 获批且首次可用的不同初始方案数量 | item | 同一首次适用版本的批准及实际入档凭证均经核验并匹配一次合格独立入监时，计一份方案。两事件分开时采用较后时点。转所、再入监对已存方案的审查、副本、会议、分发事件和后续变更不增加初始产出。 |
| measure_planning_workload | 资料汇集、会商、佐证、审查和可归属信息通信作业 | 匹配实测的实际作业、物理资源和有界支持 | 原始记录单位 | 分开实际共用或直接作业及物料、日历历时和规定截止时间。按匿名入监代号、工作包、阶段及所属单位记录实录个案工作，把部分完成或未产出的案卷纳入资源核对但不增方案数。不得从报告及时率或入监人数推定资源用量。 |
| measure_physical_basis | 介质、会商、场所服务和设备 | 匹配边界后的每项交换实际实物量 | 行单位 | 采用相容面积时长、能量或水量、介质件数或质量、实测数字与服务活动及独立处理凭证。把个案行政空间与共同监管运营区分，分立供应覆盖。记录耗用物料、存量和废物路径，不记录个人详情。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 为编制初始 CSC 方案的合格入监首次有记录接收进入联邦监所。 |
| starting_condition_role | 界定接收案件并启动方案相关行政计量。来源记录早于入监时，只计界内接收或办理既有材料的作业。 |
| product_classification_scope | CPC 3.0 91280 明确涵盖与监管或矫正有关的公共矫正行政。此服务在监管或项目交付前截止。司法及量刑决定、诊疗及教育各自分立。 |
| recursive_input_rule | 匹配原始接收凭证与批准前方案案卷各结转一次。已有诊疗、教育、法律或纪律文件仅计入方案案卷中直接实录的行政接收、会商或资料使用。委托活动按所评估的供应范围或互斥作业仅归属一次。 |
| upstream_dataset_requirement | 采用地域相符的实物场所、会商支持、办公材料、通信、设备和确证外供服务、维护及处理。按实际上授权方案活动归属份额，并区分矫正机构总体及其他机关和供应方。 |
| disclosure | 报告路径及适用文件、脱敏案件产出及各阶段时点、供应方与地理范围、用于资源归属的工作人员和支持活动记录、未测交换及不确定性。公开清单不采集个人数据、底层评估内容或安全控制。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| reception_initial_scope | 合格入监及个案资料 | 联邦首次入监记录只纳入其开启关联方案案件的部分，计入实际请求取得所需经授权记录的行政办理及界内证据核实。司法或量刑、监管决定与条件、实际监管运营及临床或教学过程产出均在界外。现场采集仅限匿名流程凭证与实物量。 | unsd-cpc3-2025, canada-ccra-section-15-1, csc-case-management-evaluation, csc-directive-705-6 |
| planning_consultation | CSC 实际初始方案编制及贡献 | 纳入与方案当事人及经授权团队实际发生的方案会商、行政证据协调与评估、个案编稿及批准前修改。仅当实际授权且在界内交付时，计入外供行政口译。诊疗、教育或独立管控的实质评估及其他服务，仅计其产出的实际行政采集、接收和使用。不要构建或披露个人评估内容、诊断或监督细节。 | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| approval_and_handoff | 首次适用批准及可用入档 | 纳入适用个案版本下有凭证的原始方案批准及质量审查、首次批准前必要问题修正及首次入档使授权使用者可使用适用方案。各事件分开时核对生效方案版本及首次正式可用。无需无关签批或课程、转介结果及释放凭证。副本仅当属于完成初始行政交付的留证部分时纳入。 | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| exclude_and_allocate_support | 机构场所、设备及供应方角色 | 仅纳入实际可归属的编制及入档任务，以及有据对应的场所、人员活动、供应方和资产寿命使用。排除周边羁押、安全、场所内非本案区域、课程实施和跟踪、诊疗、教育及首次可用后方案维护。用完整实物使用及作业池、互斥阶段和完整有效寿命处理共享资源。 | unsd-cpc3-2025, canada-ccra-section-15-1, csc-case-management-evaluation, csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| record_intake | 初始方案个案接收及授权证据汇集 | required | 合格联邦入监接收且关联初始方案案件 | 建立一项独立脱敏记录并核实授权证据及前置条件 | 一份关联初始接收方案案卷 |
| plan_consult | 初始矫正方案编制、会商和资料评估 | required | 与合格接收关联的实录个案方案活动 | 记录实际会商、证据使用、逐案编稿及批准前修订 | 一份供初始方案审查的筹备案卷 |
| approve_plan | 初始方案批准及质量审查 | required | 初始案卷及适用批准权限凭证 | 核实指定现行方案版本的经授权质量审查及首次批准 | 一份首次获批的初始方案案卷 |
| file_plan | 已获批准方案首次供机构授权使用 | required | 获批准适用的初始方案及首次获准开放凭证 | 记录机构内部授权入档及首次可用至有据完成 | 一份经核实获批且首次可用的初始矫正方案 |
| plan_support | 个案可归属办公、外供和资产支持 | required | 服务初始方案批准边界的实测资源 | 跨实际用户池核对关联方案编制、办公与数字资源、区域供应方、设备及处理 | 每份合格方案的一组可归属实物交换 |

三对案卷交接只纳入同一可追踪初始案件。实物流仅用实证用量，实际有其他重要介质、能源、设备、后勤、废水、物料或处理时，增列具体独立原子流及相应归属量，不归入监所背景运营。

### 过程：初始方案个案接收及授权证据汇集（`record_intake`）

#### 输出

##### 产品流

###### 关联初始接收方案案卷（`initial_intake_planning_dossier`）

移交以匿名合格入监标识的一份独立初始方案案卷。仅附审查所需的经核实行政凭证状态。

- 选定流：关联初始接收方案案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_intake` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-case-management-evaluation`

### 过程：初始矫正方案编制、会商和资料评估（`plan_consult`）

#### 输入

##### 产品流

###### 关联初始接收方案案卷（`received_intake_planning_dossier`）

按初次接收参与个案方案编制匹配同一入监案卷。一般记录获取和复制证据不新增案卷交接。

- 选定流：关联初始接收方案案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_intake` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-case-management-evaluation`

#### 输出

##### 产品流

###### 备妥的初始矫正方案审查案卷（`case_preapproval_plan_dossier`）

有据编制及会商后，移交一份关联个案方案审查材料。早期草稿继续关联同一初始版本谱系。仅对有据确认达到此阶段的每个独立权威案件链计一项初始计划待审资料包。对修订件、重复上传及重发去重。保留未形成最终产出的独立案件；阶段标识不限制队列按最终产出归一后的总量。

- 选定流：备妥的初始矫正方案审查案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_consult` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_consult`
- 来源：`canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-directive-705-5`, `csc-case-management-evaluation`

### 过程：初始方案批准及质量审查（`approve_plan`）

#### 输入

##### 产品流

###### 备妥的初始矫正方案审查案卷（`received_preapproval_plan_dossier`）

接收同一备妥案卷进入授权质量审查。同阶段重复核查与不同产出分开。

- 选定流：备妥的初始矫正方案审查案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_consult` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_consult`
- 来源：`canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-directive-705-5`

#### 输出

##### 产品流

###### 首次批准的初始矫正方案案卷（`approved_first_plan_dossier`）

移交适用初始版本及有日期的批准者角色凭证，用于首次授权入档。单有内部批准不能证实可用。

- 选定流：首次批准的初始矫正方案案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_approve` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_approve`
- 来源：`csc-directive-705-6`, `csc-directive-705-5`

### 过程：已获批准方案首次供机构授权使用（`file_plan`）

#### 输入

##### 产品流

###### 首次批准的初始矫正方案案卷（`received_approved_first_plan_dossier`）

接收首次批准的适用版本并核对正式入档和授权可用记录。后续修订谱系分列。

- 选定流：首次批准的初始矫正方案案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_approve` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_approve`
- 来源：`csc-directive-705-6`, `csc-directive-705-5`

#### 输出

##### 产品流

###### 加拿大联邦监所入监后首次批准并入档供授权使用的初始矫正方案（`initial_correctional_plan_available`）

就合格独立入监交付一份首次授权且实际入档的初始矫正方案。核实批准及首次可用匹配同一适用版本。

- 选定流：加拿大联邦监所入监后首次批准并入档供授权使用的初始矫正方案
- 流属性/单位：数量 / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_file`
- 来源：`canada-ccra-section-15-1`, `csc-directive-705-6`, `csc-directive-705-5`, `csc-case-management-evaluation`

### 过程：个案可归属办公、外供和资产支持（`plan_support`）

#### 输入

##### 产品流

###### 机关委托的初始方案会商口译（`commissioned_intake_interpretation`）

纳入实际交付且可归属初始方案会商的口译时间。适用时分列服务、方式和实物差旅。不保留对话或身份信息。

- 选定流：机关委托的初始方案会商口译
- 流属性/单位：时长 / min
- 数量规则：按 `cp_meeting` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_meeting`
- 来源：`canada-ccra-section-15-1`, `csc-directive-705-6`, `eu-pef-2021`

###### 实际初始方案会商外供会议室服务（`plan_external_room_occupation`）

仅当实际外采且关联个案会商或授权审查时使用。记录实际房间面积和占用时长，内含能耗、资本或处理阶段与自有场所清单分开。

- 选定流：实际初始方案会商外供会议室服务
- 流属性/单位：面积时间 / m²·h
- 数量规则：按 `cp_meeting` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_meeting`
- 来源：`csc-directive-705-6`, `csc-sustainable-development-report`, `eu-pef-2021`
- 数量范围：外购场地占用归属校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m²·h/m²·h
  - 基准：归属于合格初始计划咨询或复核的实际外购面积小时，除以同一共用场地合同扣除排除时段及直接归属部分后的正值面积小时。各方须使用同口径面积；并行使用时按不重叠时段或独立空间份额划分。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 初始方案办理办公空间所用电网电力（`initial_plan_office_grid_electricity`）

按正确地域电力范围分配有记录办公活动的实测电网电量。排除羁押生活设施及监所运营，另核直接计量会场或外购托管资源。

- 选定流：初始方案办理办公空间所用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_site` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_site`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：按合格使用面积小时或实测用量归属于初始计划编制的办公用电的归属量（kWh），除以单独划定且剔除羁押住宿和无关服务的办件办公室电表的正值计量余量（kWh）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 个案办理办公空间所用表计市政饮用水（`initial_plan_office_water`）

归属确证为办公服务用的实际供水体积。要求场址实录全体使用者基础及水类，区分监管区域或供方共同耗用。

- 选定流：个案办理办公空间所用表计市政饮用水
- 流属性/单位：体积 / m³
- 数量规则：按 `cp_site` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_site`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m³/m³
  - 基准：归属于初始计划编制的办公饮用水的归属量（m³），除以单独核实且不含羁押区域的办公饮用水表的正值计量余量（m³）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 初始方案办理用未涂布 A4 办公纸（`plan_a4_working_paper`）

实测纸质稿件及首次授权记录实际领用和消耗。分列保留凭证纸张和废弃纸张。电子办理不预设耗纸。

- 选定流：初始方案办理用未涂布 A4 办公纸
- 流属性/单位：数量 / 张
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`csc-directive-705-6`, `csc-sustainable-development-report`, `eu-pef-2021`

###### 初始方案办公打印用黑色干墨粉（`plan_black_dry_toner`）

核实实际打印路径和可归属消耗墨粉质量，排除墨盒外壳及未用存量。方案数不用于推定印量。

- 选定流：初始方案办公打印用黑色干墨粉
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`
- 数量范围：黑白印面黑色干墨粉耗量暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：2e-05
  - 上限：0.0002
  - 单位：kg/impression
  - 基准：每个接近硒鼓额定覆盖率的普通办公黑白文本实际印面。暂按净干墨粉 60–200 g 除以 1,000–3,000 印面计算。核实所用设备净耗量和产量，排除硒鼓外壳；重印与已交付页分别记录。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

###### 实录初始方案办理的外供固定网语音通话（`initial_plan_office_voice`）

仅采集获授权办理或个案方案语音联系的次数和实测通话时长，以匿名事件代号与案件阶段相联。不记录电话号码和通话内容。

- 选定流：实录初始方案办理的外供固定网语音通话
- 流属性/单位：时长 / min
- 数量规则：按 `cp_ict` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`csc-directive-705-6`, `itu-l1410-2024`

###### 初始方案库及办案活动托管虚拟算力（`initial_plan_compute`）

仅在实际采用该交付方式时计量托管作业。声明是否包括供应方用电及硬件阶段，避免与本地或通信核算重复。

- 选定流：初始方案库及办案活动托管虚拟算力
- 流属性/单位：算力时间 / vCPU·h
- 数量规则：按 `cp_ict` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`csc-case-management-evaluation`, `itu-l1410-2024`
- 数量范围：托管计算工作负荷核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：vCPU·h/vCPU·h
  - 基准：以初始矫正计划工作负荷记录的 vCPU·h 除以同一供应商计费资源池和时段中独立记录的正值全用户 vCPU·h，统一采用执行量或预留量定义。排除另行计量的资源池，并核对其他工作负荷及未归属余量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`itu-l1410-2024`

###### 截至方案首次可用的案卷托管存储服务（`initial_plan_storage`）

实测界内时段的存储数据量和存储时长。后续方案维护、无关平台内容及任何独立传输服务另计。

- 选定流：截至方案首次可用的案卷托管存储服务
- 流属性/单位：存储时间 / GB·h
- 数量规则：按 `cp_ict` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`csc-case-management-evaluation`, `itu-l1410-2024`

###### 远程初始方案会商外供数据传输服务（`initial_plan_video_transfer`）

实际远程视频会商具独立供应且重要时，只记录该案可归属的传输数据量。划分供应方实时会议、托管留存及本地设备运行，保持互斥。

- 选定流：远程初始方案会商外供数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：按 `cp_ict` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`csc-directive-705-6`, `itu-l1410-2024`

###### 办理初始方案使用的办公笔记本电脑（`initial_plan_casework_laptop`）

采用实测界内设备作业量及全体使用者完整物理有效寿命分母，归属制造及其他互斥资产阶段。

- 选定流：办理初始方案使用的办公笔记本电脑
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`, `itu-l1410-2024`

###### 初始方案纸质记录实际使用的办公激光打印机（`initial_plan_office_printer`）

按完整寿命内相容打印面次或工作时长分配实际所用打印机经核实份额。运行仅在未被供应覆盖时另计。

- 选定流：初始方案纸质记录实际使用的办公激光打印机
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`, `itu-l1410-2024`

###### 机构初始方案作业所用办公装修（`initial_plan_office_fitout`）

按有效寿命面积时长分配实际行政办公装修的实物份额。监所整体、不动产资产数据集与外供会场阶段保持互斥。

- 选定流：机构初始方案作业所用办公装修
- 流属性/单位：面积 / m²
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`

#### 输出

##### 废物流

###### 初始方案作业产生并有据送回收的废办公用纸（`plan_office_paper_recycling`）

区分留存行政文件及废弃纸张。仅在去向有据为回收时计此回收交换。其他废纸或去向不明的数量及去向另外记录。

- 选定流：初始方案作业产生并有据送回收的废办公用纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`
- 数量范围：经核实普通办公纸单张质量的暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00436
  - 上限：0.00624
  - 单位：kg/sheet
  - 基准：以有记录的弃置流中已识别普通办公纸的干燥整张等效量计。混合纸级、含水变化、附加物或其他物料应去皮称重，另行核实接收路径。 暂定换算为 0.210 × 0.297 m 的面积乘以 70–100 g/m²。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

###### 交付有据电子设备处理的废笔记本电脑（`initial_plan_retired_laptop`）

将每台退役笔记本电脑或已计件的同类批次与核实的电子设备处理路径关联。记录交付至接收处理边界的硬件净质量（kg），扣除包装皮重。计入交付时装在设备上的部件，另行处理的附件或部件分别记录。按有记录的资产办件使用份额仅分配一次相容净质量。若采用单独声明的前瞻情景，须为同一设备配置的净质量提供证据，并匹配有据的接收路径。明确保留质量或路径的未决项。

- 选定流：交付有据电子设备处理的废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`csc-sustainable-development-report`, `eu-pef-2021`, `itu-l1410-2024`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_scope_work | 可区分 CSC 机关行政和受托供应工作 | 实际界内接收、初始编制、会商及批准作业，按参与单位及供应方直接归属一次。排除源法律、诊疗或教育资料的制作及课程项目或住宿实际运行。获授权机关或受托服务参与多种用途时按已核实参与工时、实测供方负荷或交付服务量划分不同工作段。保持供应报告总量与底层覆盖互斥。 | canada-ccra-section-15-1, csc-directive-705-6, csc-case-management-evaluation, eu-pef-2021 |
| alloc_joint_physical | 全场址及共享作业 | 分派共用池前先分开独立计量或专用活动。各共用场地、服务及信息通信池采相关实测面积时长、设备或 CPU 作业量、活动时长、表计体积或类似有证完整实物动因。经核对分母纳入所有占用人、单位及活动与闲置负荷用途；扣除专用非方案活动或将其另列分配份额，不作为方案负荷。全所床位占用、入监人数及登记个案数不能提供合格共用资源分母。 | csc-case-management-evaluation, csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| alloc_no_output | 跨案组、时段及无产出组的作业 | 按所有适用产出状态计量实耗：已获批入档、尚待处理、完成前初始作业被替换，以及被拒或取消。无产出作业不新增首次可用件数，相关共用负荷仍留在对应行政服务系列。采用明确完整的首次可用案组时追踪较早个案及其分配阶段。区间核算调和待定期初及期末作业，杜绝重计。缺量或部分实测不得丢弃或默作零。零产出或有重大未核对区间仅报实物总量及缺口，无每方案结果。 | csc-case-management-evaluation, canada-ccra-section-15-1, eu-pef-2021 |
| alloc_lifetime | 互斥全寿命设备、装修及 ICT 阶段 | 按资产相匹配的物理动因计算 CSC 界内量和完整实证或有据有效寿命分母。纳入其他办公、案卷、服务和占用者作业，明确活动及闲置或替换假设。保持制造、置换、维护及实测运营或寿命末端边界互斥。供应方打包清单已含设备、托管或处理阶段时，内部活动避免再次计入。 | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | record_intake | 关联入监接收及授权初始方案案卷 | 匿名入监及接收证据登记 | 随机事件代号、场地所在区域、案卷谱系与适用版本、关联接收路径、带时点接收及资料凭证状态、受保护记录办理作业量 | 采用随机分配的案卷代号，或汇总已核实的个案关联及活动。不导出个人案卷内容。判别真正新的合格初始方案，跟踪未完成、重复或仅修订产出。关联所需、有效、未获取及迟到证据状态，不传输其内容。 | item; task-hour | 每个界内实录事件或核对的报告区间 | 经核实合格入监至界内方案案卷交接 | CSC 联邦监所接收单位及授权档案办理单位 | 每参考流 | 有日期接收及匿名新案关联、带版本状态的收到证据 |
| cp_consult | plan_consult | 实际会商、佐证及初始编制工作 | 去标识化方案作业及会商台账 | 接收代号及凭证类别、凭证接收状态、事件时间和方式、活动类型、角色用时及外供支持资格、版本和修正状态 | 计入实际方案编稿及与当事人和团队会商，不计课程交付。按实录任务核对相关行政评估和已有证据接收。按实录人员或使用区分资料收集及口译或共享场所。临床或教育决定及报告为界外产出。 | item; task-hour; min | 每个界内实录事件或核对的报告区间 | 关联接收案卷收讫至适用草案可送批 | 获授权 CSC 个案行政岗位及有据受托支持 | 每参考流 | 有日期去标识化会商活动、证实凭证使用及草案谱系 |
| cp_approve | approve_plan | 适用质量审查及初始批准 | 行政方案审查及批准台账 | 匿名案卷代号及匹配版本、适用途径、获授权角色、审查类型和时间、收到证据和修正状态、初始批准时点 | 按适用版本核实不同已经完成的授权核查和初始批准。实测办理和处理时间，不以截止期当办理时长、不保留审议内容。核对批准前修订稿件，区分后续方案维护。 | item; task-hour | 每个界内实录事件或核对的报告区间 | 初始稿审查至原始实际批准 | 适用批准机关及质量审查参与方 | 每参考流 | 版本及批准核实和去标识化阶段时点 |
| cp_file | file_plan | 核实首份已入档且首次实际可用的初始方案 | 正式适用方案批准及入档可用事件元数据 | 案件代号、初始获批版本标识及时点、首次授权可用凭证或状态、入档介质及独立案件数 | 匹配经授权批准、首次正式可用及确切个案版本。步骤分开时记录较后事件。核实机构内部可用，无需保存凭据或方案正文。确认草稿上传、更正更新、重复件、转介或已关联初始案件的转所不新增产出。 | item | 每个界内实录事件或核对的报告区间 | 首次批准至实际首次入档可用 | 经授权 CSC 接收与档案办理职能 | 每参考流 | 匿名批准和实际首次入档事件及时间戳的独立凭证关联 |
| cp_meeting | plan_support | 获授权初始方案会商场所及语言支持 | 实录参加、供应时长及会议空间凭证 | 作业代号、实际现场或远程方式、机关参加用时、外供口译分钟、房间面积和占用时长、供应覆盖区间 | 实测实际关联方案编制或批准会议及外供协助，不载对话或个人标识。按其他作业、时长及用户、场所设施及占用核对份额。外供会场内含运营与办公表计及其他外置服务分开。 | task-hour; min; m²·h | 每个界内实录事件或核对的报告区间 | 经核实界内会商与活动用时 | 实际获授权会商场所及有记录的供应边界 | 每参考流 | 核对会场预约及实际使用时长或供应验收 |
| cp_site | plan_support | 行政场址电力及市政用水 | 场址公用设施及行政占用或作业台账 | 表计区间、电量及供水类型和体积、所有实测混合用户和区域、使用时间及实物量、建筑和公用设施边界含监所无关用量 | 按相匹配的时段区分专用办公或表计会场使用及共用楼宇资源池。报告完整有关使用基础及与其他使用者及监管运营划分方法。仅在供源及可归属使用确证时计办公用水。不能分开的重大负荷标待核。 | kWh; m³; m²·h | 每个界内实录事件或核对的报告区间 | 匹配实物报告及行政使用区间 | 相关 CSC 办公地点或实际受托供应方场所，按相容数据地区 | 每参考流 | 表计和占用与实录 CSC 活动及阶段覆盖核对 |
| cp_media | plan_support | 实际办案文件载体及办公废物 | 领退料台账、实际用料或打印记录及外送处理 | 实际路径、物料及留存版本；纸张数、定量和面积或实测重量、粉耗、重复用量、留存与废弃区分、实际接收方和去向 | 核对全部实际领用和耗用介质、退还库存、留存记录及实物废弃类别。仅对有据处理报告相应处理，其他处置去向或待核缺口另列。区分印制与介质量，不记录方案内容。 | sheet; kg | 每个界内实录事件或核对的报告区间 | 编制及首次可用期间的实际介质和采集 | 授权办公打印及介质作业和实录废物接收方 | 每参考流 | 介质记录及实物存量与废物路径凭证 |
| cp_ict | plan_support | 分立实录办案处理、数据留存及通信服务 | 脱敏办理交易监测及通信或供应方边界记录 | 阶段与作业代号、实际计算时长、存储量及时长、传输数据量和固定通话分钟、供应阶段和区域、实物层面所有用户和闲置或活动负荷 | 采用汇总作业量或时间，核实路径及增量或共用资源。核对所有现有用户及闲置容量，并以互斥供方或场址数据集划分案卷存储及实录通信。公开凭证和环境模型排除存储个人详情及所有控制架构。 | vCPU·h; GB·h; GB; min | 每个界内实录事件或核对的报告区间 | 已实录的关联 ICT 使用和存储至首次授权可用 | 实际内部办公场所或指定区域受托供应方 | 每参考流 | 互斥供应方阶段声明及审计作业和池总量 |
| cp_assets | plan_support | 办公设备及场所完整寿命使用 | 附使用及处理记录的资产登记 | 资产类型、所属方、制造、有效寿命、案件及全部使用与闲置、其他作业、置换与维护、处理及质量与阶段限制 | 采用全体使用者和完整寿命内可追踪的实际设备作业量或适当空间占用。核对所有权及外购 ICT 或场所阶段是否已计。按实录或有据实际资产寿命与处置假设仅计一次制造、使用阶段、更换、维护及处理。退役笔记本电脑须记录设备配置或批次及件数、附有皮重测量的净质量（kg），以及相应处理接收凭证；采用已声明情景时，保留可追溯的设备配置与接收路径证据。 | item; m²; m²·h; use-hour; kg | 每个界内实录事件或核对的报告区间 | 分子为界内实际使用量，分母为有据完整有效寿命 | 实录办公资产持有方、设备供应方及接收处理阶段 | 每参考流 | 资产使用、实录或有据有效寿命用量记录及处理溯源 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_plan_count | 首次获批并入档方案组 | N = 已声明案组内，具有初始获批同一版本且首次供授权使用的不同合格入监代号数。两项事件分开时采用实际较后事件。未赶上截止期本身不改变资格。后续修订版本不能增加 N。 | 匿名关联接收、批准与正式首次可用事件 | 合格初始方案数量（件） | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| calc_cohort_bridge | 结案系列实物量及在办结转 | 各物理单位的合格结案服务系列量 = 已核实关联期初在办量 + 实测新发生量 − 已核实案件关联期末在办量，明示各调整及分列排除项。按同一谱系联接恢复的合格作业及后期数据。完成组不重计追踪结案前直接和分配作业。 | 期间及贡献方台账、入监关联及各产出和相容实测单位 | 匹配实物量，区分无产出、未完成及已完成作业 | csc-case-management-evaluation, eu-pef-2021 |
| calc_pool_share | 行政空间、托管系统及外供 | 归属交换量 = 互斥实物池总量 × 经证案件范围物理活动 / 各相容用途完整物理活动。匹配来源、地点、工作类型及区间。记录基荷份额并与完整池核对余额。 | 场所公用设施表计、实测活动、实际会场和供方使用及分母数据 | 按交换及单位确定的一项归属实物量 | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| calc_compatible_units | 物料、数字、会商和设备实物量 | 以实领净纸张核对办案耗用及退回、留存库存与实录处理路径。需换算时质量 kg = 张数 × 已核单张面积 m² × 有据定量 g/m² / 1000，按 kg 分配后不再换算。时间加权存储量 GB·h 取各实录期间实际 GB 与占用小时乘积之和。面积时间采用实际面积及时长。 | 介质尺寸和质量、资产占用及供方资源数据量和占用时间记录 | 具有一次换算基准的有据原子行实物单位 | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| calc_full_lifecycle | 已证资产阶段量 | 所分配阶段量 = 完整阶段量 × 经核实的界内方案活动 / 资产全寿命物理使用总量。分子分母采用同一资产归属单位，纳入各竞争用户及时段。记录此前使用、损坏或置换凭证，单独分配处理时追踪实际接收处理。 | 全寿命物理活动、经核阶段资源池、相关界内使用量和范围明细 | 资产相关交换的分立完整寿命阶段份额 | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| calc_per_initial_plan | 各非固定清单数量 | 每份方案的参考数量 =（直接工作资源量已核对值 + 互斥分配资源量）/ N。纳入对应结案系列已归属无产出的作业，在办工作仅经有据匹配衔接处理。要求 N 为正及实物分母已核对且无重大缺失。 | 匹配实测、共享活动及确证首次获批可用方案件数 | 每份合格初始方案的一项独立实物交换 | csc-case-management-evaluation, eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_initial_case | 合格实际初始 CSC 产出 | 提供适用版本证据将唯一匿名入监关联会商、批准和初始入档及授权可用。说明未解决时点或版本冲突。后续获批版本单列、不增初始产出。 | 已核对的各阶段正式记录状态、时间戳及供应方和案组 |
| quality_consumption | 各实录路径及供应阶段实物交换 | 匹配实录场所及行政范围、实际案卷作业及区域技术。逐项报告重要行的实测、估计、零、不适用或待核状态。机构废物或能源报告及评估及时率不能当案卷工时或每方案强度来源。 | 原始领耗或有边界的服务记录，含可归属地点、时序及所用介质 |
| quality_pool_and_privacy | 完整互斥实物基准及证据保护 | 确认全场地或用户及全寿命分母、无产出和在办个案以及供方阶段覆盖和互斥。研究产出仅保留匿名事件代号或汇总证据，不涉及临床或安全数据及在押人员个人案卷。 | 无个人或场所安保详情的表计及全用户和完整生命周期记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_initial_output | 身份及截止凭证 | 核实一次独立 CSC 联邦入监接收及首次获批入档的初始矫正方案。匹配实际适用版本及首次授权可用。排除只审查的再次入监、无合格初始方案的转所、诊疗、初始编制后决定及法院命令作为产出。 | unsd-cpc3-2025, canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5 |
| validate_planning_and_route | 实际个案编制、批准及授权行政使用 | 核实三对案卷交接、同案实际会商及任何辅助证据使用、角色划分及适用版本下关联批准和首次入档。独立评估及项目实际交付不能作独立前景活动。报告实测量及其重要证据和单位限定。 | canada-ccra-section-15-1, csc-directive-705-6, csc-directive-705-5, csc-case-management-evaluation |
| validate_actual_exchanges | 实测交换行、场址边界及供方核算 | 核对逐条原子实物量、材料平衡和处理路径、有边界行政场所资源、实际办理技术及分立供方。研究资格认定保留流标识或物理量程待核项，不得编造未实测体积或案件身份。 | csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |
| validate_alloc_and_data | 跨期案组、全寿命使用及公开证据 | 按相容单位核实已纳入未完成及无产出工作、跨期连续、全用户实物池及寿命活动。实物覆盖不完整时归一化负荷标待核。仅披露与 LCA 有关的去标识化或汇总凭证，不披露在押人员资料或监管运营详情。 | csc-case-management-evaluation, csc-sustainable-development-report, eu-pef-2021, itu-l1410-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 发布后用作 `secondary_dataset`，代表加拿大联邦监所系统首次批准并入档的一份合格初始矫正方案。 |
| downstream_use | 在下游矫正服务生命周期评价中，以一份已批准并入档的初始方案为单位计入行政投入。核对研究中已纳入的办公室和评估资源。 |
| allowed_use | 仅用于加拿大矫正署职责、适用制度版本、监所条件、实物运营范围相符，且有凭证表明获批初始方案首次入档可用的同类入监后个案。 |
| excluded_use | 监所级羁押模型、再犯、成效、进展监督、诊疗、教育或项目活动强度，及后续司法或释放职能。 |
| required_metadata | CSC 范围、机关个案适用版本及地理、去标识化产出节点、凭证及角色路径覆盖、资源采集、供应阶段和跨期分配。 |
| required_quality_disclosure | 重要活动缺失或无法取得、数量及实录使用真实状态、全用户及寿命分配不确定性及明确处理和记录限制。 |
| update_trigger | 法律、指令、行政批准或入档实践、资源及服务交付系统变更或新核实实物量与方法。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 冻结联合国统计司 CPC 3.0 注释第 496–497 页，91280 公共矫正行政及相邻 91270、91290。 |
| canada-ccra-section-15-1 | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/C-44.6/section-15.1.html | 联邦《矫正与有条件释放法》§15.1(1) 和 (2)，机构在接收后会商编制的责任及分立持续维护。采用整合版本，不能据以假定适用于全部历史入监。 |
| csc-directive-705-6 | official_guidance | https://www.canada.ca/en/correctional-service/corporate/acts-regulations-policy/commissioners-directives/705-6.html | 所阅 CSC 705-6 号专员指令标明 2019 年 4 月 15 日生效。初始编制、会商、质量控制及第 7–8 段的首办及后续更新之责。不采用保安或个人案卷流程。 |
| csc-directive-705-5 | official_guidance | https://www.canada.ca/en/correctional-service/corporate/acts-regulations-policy/commissioners-directives/705-5.html | 所阅 CSC 705-5 号专员指令标明 2017 年 1 月 23 日生效，职责第 3 段。证明授权审查和批准时按要求纳入辅助评估结果，不提供诊疗单元用量。 |
| csc-case-management-evaluation | official_guidance | https://www.canada.ca/en/correctional-service/corporate/transparency/evaluation-reports/evaluation-offender-case-management.html | CSC《个案管理评估》，评估范围、方法及矫正方案编制。报告所列案件中，初始矫正方案按时完成的比例为 95%。评估另行报告补充评估结果并说明较广的分析总体。依据个案记录核实首次入档凭证和实测活动量。 |
| csc-sustainable-development-report | official_guidance | https://www.canada.ca/en/correctional-service/corporate/transparency/reporting/sustainable-development-strategy/2024-2025.html | CSC 2024–25 部门可持续发展报告，目标 12、13，实证监所废物审计和不动产运营资源报告。仅用于佐证资源类别。 |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 经勘误的欧盟建议 2021/2279 附件 I §§3.2.1、4.4.4 及 4.5，采用通用服务单位、资本品及物理分配方法，不采用数值。 |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410（2024 年 11 月）§§7.2.3.5 及 7.3.3.9，信息通信货品和供方服务分配，无 CSC 专用系统或单位用量假设。 |
