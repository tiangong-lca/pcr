---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-and-surety-insurance-services
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 信用保险和保证保险服务

## 1. 范围与适用性

本规则涵盖独立商业保证机构为一项明确的美国公共建设合同承保、签发及管理人工和材料付款保证书的服务，直至有记录的付款保证责任解除及相关索赔处理结案。承包商作为被保证人取得该保证，公共业主作为保证权利人接收保证书，符合保证条款及适用法律的人工和材料索赔人获得付款保障。历史案例为 Continental Casualty Company 就 Hart 和 Gose Street 两座桥梁的桥面维修项目，为 Hamilton Construction Co. 签发编号 30129464 的付款保证书，保证权利人为瓦拉瓦拉县，工程合同编号为 TA-7708，联邦资助编号为 BHS-Z936(002)。县委员会 2024 年 9 月 16 日的会议附件载有承包商和保证机构于 9 月 11 日签署的付款保证书。县委员会于 9 月 9 日将工程授予 Hamilton，并于 9 月 16 日一致批准签订施工合同。该保证书载明保证金额为 838,911.50 美元，表示合同保证责任限额。保费或服务费另以台账为据。已签发的保证书及县委员会对签订施工合同的批准均有记录。公共工程部门 2025 年 7 月 23 日的报告将该项目列为 2025 年完工项目。研究应另行取得实际生效日期、确切停止施工日期、正式验收、保证责任及索赔最终处置和实际服务活动的证据。[来源：`ww-payment-bond-2024`、`ww-award-minutes-2024`、`ww-execution-minutes-2024`、`ww-project-status-2025`]

CPC 3.0 子类 71336 涵盖对债务人无力偿债导致的过度信用损失，以及对合同当事人不履约或未履行合同财务义务的承保服务。本规则的范围较窄，仅覆盖指定公共工程及其正式批准变更所涉人工和材料的付款保证服务。同一会议附件中有单独签署的履约保证书，其编号同为 30129464，保证金额也相同，功能为保障县方免受施工合同不履行的影响。应同时按保证书类型和编号识别文件。排除投标及履约保证、债务人无力偿付风险保险、贸易信用保险、更广泛的财务担保或贷款担保、独立经纪及再保险，以及施工或代为完成工程。[来源：`unsd-cpc3-surety`、`ww-payment-bond-2024`、`ww-performance-bond-2024`]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.financial-and-related-services.credit-and-surety-insurance-services |
| classification_refs | CPC 3.0 71336（较窄范围） |
| covered_products | 由独立保证机构就指定的美国公共建设合同签发的人工和材料付款保证及可归属的服务直至有据结案 |
| excluded_products | 投标及履约保证、偿债能力及贸易信用保险、更广泛的贷款或财务担保、独立经纪或再保险，以及被保证的施工活动 |
| representative_product | 一项有效签发的付款保证服务，涵盖能力及风险审查，以及结案前的管理 |
| production_route | 申请受理、承保决定、签署与提交、变更及状态跟踪，以及实际发生的索赔处理和结案 |
| market_state | 已交付给指定合同的有效保证书，责任解除及索赔状态已有记录且完成核对 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为指定的美国公共建设合同承保、签发及管理一项人工和材料付款保证 |
| How much | 一项有效签发且已跟踪至有据结案的付款保证 |
| How well | 核对已签署保证书和交付记录，识别覆盖的工程与付款义务，并核对适用的索赔通知和诉讼期限及重大未结事项 |
| How long or cycle | 自首次可归属的申请承保工作起，至有记录的保证责任解除及所有相关索赔处理结案止 |
| reference_flow_link | `payment_bond_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已签发的美国公共建设人工和材料付款保证服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 保证机构、被保证人和公共业主保证权利人, 适用司法管辖区和索赔人资格, 指定公共工程合同及覆盖的人工和材料, 原始付款保证书识别键、版本及生效日期, 币种和保证金额区间, 覆盖的变更及关联的保证书, 停止施工日期、正式验收及适用的索赔通知和诉讼时间节点, 索赔状态、结案状态及证据截止时点, 运营及供应商所在地 |

该单位组的原生参考单位为 `Item(s)`，模型单位为件。每项付款保证计一件。承担责任的各方和受到保障的各受益人均不另行计数。同一项义务的批单、更正、副本或延续改变证据或工作量，均不增加参考项数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_payment_bond` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | 件 | 经 cp_bond 及 cp_close 核实后，按 bond_count 对唯一付款保证计一件。同号的配套履约保证书不计入。 |
| `quantity_basis` | 运营交换 | 实际观测的物理量或供应商活动量属性 | 有记录的单位 | 采用实际物理量或有记录的供应商活动量。按用途在运营或财务证据中保留时间、货币、责任和风险描述。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 保证机构或其受托供应商对承包商就具体且符合条件的公共建设合同提交的申请，开始进行可归属的风险审查。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 保证机构为明确的美国公共建设合同签发和管理人工和材料付款保证书的活动 |
| recursive_input_rule | 凭供应商活动证据将为履行保证服务采购的外部服务纳入一次。被保证人的基础施工合同、材料及工资用于描述受保证的义务。 |
| upstream_dataset_requirement | 运营资源及相关下游废物处理的数据须与实际地点、年份、技术、材料等级和供应商边界相匹配。 |
| disclosure | 声明受理及后续跟踪截止时点、运营及供应商所在地、签发与未成功案件的构成、责任解除和索赔处置、共用处理、缺失的清单信息及不确定性。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_underwriting` | 纳入申请受理、资格和承包商信用及履约能力审查、指定合同及义务审查，以及保证机构的决策和审批工作。符合该业务路径且实际处理过的拒绝和撤回申请应计入群组的可归属工作。以实际工作和证据为准，并记录与其他保证书共用的工作。美国小企业管理局计划的规则说明了承保审查的一般事项，不能证明其曾参与瓦拉瓦拉县案例，也不能提供本案具体事实。 | unsd-cpc3-surety; sba-surety-servicing; ww-payment-bond-2024 |
| `boundary_issue` | 纳入保证书签署、签署权限核查、发送或提交、有效条款记录，以及影响付款义务的获准变更管理。即使在同一文件包提交，付款与履约保证也应分案。承包商的投标与施工、县方采购及施工监督、供应商的生产及交付均在保证服务边界之外。 | ww-payment-bond-2024; ww-performance-bond-2024; ww-execution-minutes-2024 |
| `boundary_tail` | 按适用于合同的实际条款和法律执行。记录承包商停止施工的日期、有关的正式验收、适用通知及索赔或诉讼期限、未结程序以及有据可查的责任解除。华盛顿州案例的付款保证书以被保证人停止施工后一年为诉讼期限，并以适用法律为准。RCW 39.08.030(1)(a) 涉及完工且经正式验收后 30 天内提交书面索赔通知。RCW 39.08.065 还可能要求供应商提前通知。分别记录这些时间节点，不能用中标、签署保证书或批准签订施工合同的日期推定。 | ww-payment-bond-2024; wa-contractors-bond-2024; ww-project-status-2025 |
| `boundary_claims` | 有索赔时，纳入归属本项付款保证的收件、义务范围及资格调查、决定、往来沟通、争议处理、和解管理和结案。将归属于该项付款索赔的追偿或补偿管理纳入至保证机构结案。外聘律师按有证据的服务量计一次。核查实际处置结果，例如终止、驳回、和解或付款。在费城的另一案中，分包商就公共建设合同提出付款保证索赔，保证机构请求法院强制仲裁，法院同意该请求。该案展示了一种可能的服务清单路径。瓦拉瓦拉合同的索赔、付款或结案以该合同自身的记录为据。 | ww-payment-bond-2024; wa-contractors-bond-2024; goldner-payment-claim-2023 |
| `boundary_resources` | 筛查办公室和远程工作的用能、设施、制冷剂泄漏、用水、自有信息设备、外包托管、网络、用纸、邮寄、必要出行、废弃物和外购专业服务。纳入实际重大的可归属运营及上游活动，每行一项具体交换。将保费、服务费、保证金额、担保品、赔款划转及补偿或追偿现金作为财务记录，纳入管理这些交易所消耗的资源。 | ghgp-product; ww-payment-bond-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| underwriting | 申请筛查及承保审查 | required | 跟踪符合该业务路径且实际处理的全部申请的实质风险审查和决策工作 | foreground_production | 每参考流 |
| issue | 付款保证书签署及提交 | required | 分别跟踪付款保证书的签署、交付及生效，区分配套保证书 | foreground_production | 每参考流 |
| service | 付款保证的管理及结案 | required | 跟踪变更、状态、适用期限和经核对的结案 | foreground_production | 每参考流 |
| claims | 付款保证索赔处理 | conditional | 声明群组记录显示有重大的索赔处理活动时纳入 | foreground_production | 每参考流 |
| support | 供应运营资源及管理废物 | required | 跟踪实际场址与供应商的资源和废物，避免重复计入 | foreground_production | 每参考流 |

### 过程：申请筛查及承保审查（`underwriting`）

以 cp_casework 记录可辨识的受理、业务路径、审查、决定及人员工作量，核对付款和履约保证共用的申请。

### 过程：付款保证书签署及提交（`issue`）

以 cp_bond 核实签署、生效义务及交付。按实际交付的保证书归集签发工作。

### 过程：付款保证的管理及结案（`service`）

以 cp_close 跟踪变更、法律时间节点及有据结案。发生可归属索赔工作时，用 cp_claims 核对索赔台账。

#### 输出

##### 产品流

###### 已签发并完成管理的付款保证（`payment_bond_service`）

参考输出表示一项有效签发且有结案证据的付款保证。无索赔和有索赔两种情形均须满足结案条件，计数相同。

- 选定流：已签发的美国公共建设人工和材料付款保证服务
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_bond`
- 来源：`ww-payment-bond-2024`; `ww-execution-minutes-2024`

### 过程：付款保证索赔处理（`claims`）

使用 cp_claims 将通知、审定、专业服务及和解或其他处置与原始付款保证书关联。区分归属于履约违约或补救的工作。

#### 输入

##### 产品流

###### 付款索赔外购法律办案服务（`claim_counsel`）

外部律师承担付款索赔工作时，采用实际计费工时。核对供应商服务覆盖范围，排除无关案件和资金划转。

- 选定流：付款保证索赔外聘法律办案服务
- 流属性/单位：服务时长 / h
- 数量规则：每参考流可归属的有记录工时，单位 h。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_counsel`
- 来源：`goldner-payment-claim-2023`; `ghgp-product`

### 过程：供应运营资源及管理废物（`support`）

以下各卡指出应核查的运营环节。如发现其他重大交换，应按具体流、数量、单位和协议逐项入账。区分设备外购或制造、持续使用、再使用和实际报废。出现直接燃烧排放或制冷剂逸散时按物质拆分。

#### 输入

##### 产品流
###### 办公场址购入电网电力（`office_electricity`）

采用实际场址和期间的购入计量电量或售电账单用量。区分供应商服务已含用电的托管系统。

- 选定流：保证机构办公场址购入的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的记录用量，单位 kWh。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_electricity`
- 来源：`ghgp-product`

###### 办公场址自来水供应（`office_water`）

在观察到可归属用水时，采用适用场址的供水体积。

- 选定流：保证机构办公场址接收的自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流可归属的记录用量，单位 m3。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_water`
- 来源：`ghgp-product`

###### 办公复印纸消耗（`office_paper`）

将实际消耗与耗材领用记录核对。仅可按实测或已核实的纸张面积及克重将张数换算为质量。

- 选定流：非涂布办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的记录用量，单位 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_paper`
- 来源：`ghgp-product`

###### 采购的托管虚拟机计算（`hosted_compute`）

实际采购该服务且按此单位计量时，采用计量的虚拟 CPU 小时。供应商清单已含的设备和用电只计一次。

- 选定流：托管虚拟机计算服务
- 流属性/单位：计算时长 / vCPU-hour
- 数量规则：每参考流可归属的记录用量，单位 vCPU-hour。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_compute`
- 来源：`ghgp-product`

###### 外购国内信函投递（`postal_letter`）

统计签发或管理实际寄发的信函，并记录投递服务等级。信函增加工作量，付款保证计数不变。

- 选定流：国内邮政信函投递服务
- 流属性/单位：物品数量 / 件
- 数量规则：每参考流可归属的记录用量，单位 件。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_post`
- 来源：`ghgp-product`

#### 输出

##### 废物流

###### 单独收集的办公废纸（`waste_paper`）

使用实际分类废纸流的质量和已核实的处理路径。

- 选定流：废办公复印纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的记录用量，单位 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste_paper`
- 来源：`ghgp-product`

###### 报废台式计算机（`discarded_computer`）

将实际处置交接与设备使用及已观察的下游路径关联。持续使用或有据再利用应与废弃量分列。

- 选定流：报废台式计算机
- 流属性/单位：质量 / kg
- 数量规则：每参考流可归属的记录用量，单位 kg。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_computer`
- 来源：`ghgp-product`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `assign_direct` | 先将有记录的任务及能追溯的资源消耗直接分配给付款保证。仅涉及履约保证的评估、签发、违约处理和工程完工工作归入履约保证路径。匹配付款与履约保证书识别键，防止共用案件工作重复归属。 | ww-payment-bond-2024; ww-performance-bond-2024; ghgp-product |
| `assign_shared` | 对配套保证、其他保证书或其他业务共同使用且无法拆分的工作，采用有证据的因果活动量分配，如按保证书区分的处理分钟数或实测应用使用量。场址分配对应实际工位占用时长或设备负荷，供应商分配对应实测或有记录的用量。各资源池采用适用活动驱动量除以同一池全部使用方的驱动量。核对分配合计，对有证据且显著不同的驱动量报告敏感性，并明确未解决的资源池。 | ghgp-product |
| `reconcile_boundary` | 专门采购的供应商活动只计一次。剔除外购服务已覆盖的电力、硬件、运输或废物处理。在财务账中保留打包保费、费用、担保品和索赔证据。收款和保证金额均不作为资源分配驱动量或共产品。 | ww-payment-bond-2024; ghgp-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_casework | underwriting | 可归属的服务工作 | 受理台账及任务记录 | 原始案件键、合同、已尝试路径、申请日期、决定、配套保证、任务类型、状态、人员用时、场址、供应商及活动日期 | 跨受理、签发、管理及索赔关联合同案件与任务记录。区分付款保证的直接工作、其他产品工作和共用任务。核对开展过工作但未签发的申请。 | min | 每项任务及报告截止时点 | 受理区间并跟踪至截止时点 | 保证机构及受托方运营场址 | 每参考流 | 经签署或受控的案件记录及可审核的工时证据 |
| cp_bond | service | payment_bond_service | 签发登记、签署保证书及交付记录 | 保证机构、被保证人、公共业主、合同和付款保证书组成的原始键，版本、范围、保证金额及币种、签署和生效日期、交付及变更、单列配套保证、结案关联 | 将已签署保证书及授权记录与保证机构签发台账和交付记录相匹配，再以原始付款键连接 cp_close。对延续同一义务的修改和补正按版本保留。 | 件 | 签发时一次及每次重大变更 | 受理至有据责任解除 | 保证机构及保证权利人记录 | 每参考流 | 获准查阅的原件、带版本的台账及交付证据 |
| cp_close | service | 责任解除及索赔期限证据 | 合同及结案证据、法律时间节点和保证机构状态记录 | 原始付款键、停止施工日期、适用法律及条款、正式验收、适用通知及提交和诉讼期限、日期及状态、责任解除或免除及证据截止时点 | 将实证日期与原始记录相匹配，确定对具体保证书和索赔人适用的期限。核实有记录的期满或责任解除，核对最终索赔台账并跟踪后续更正。 | 事件 | 每项重大节点及截止时点 | 有效签发至最终结案 | 保证机构、保证权利人和获准查阅的案件记录 | 每参考流 | 经核实的验收及停止施工证据、带版本的结案及索赔核对记录 |
| cp_claims | claims | 有条件的付款索赔工作 | 通知、索赔台账、决定和处置记录 | 原始付款键、化名索赔键、类型、日期、覆盖工程和通知的证据、内部工时、专业服务、状态、处置及适用的和解或追偿台账 | 将通知和调查核对至实际处置，包括拒赔案件。跟踪重大的有条件任务至最终结案。财务收支与工作量分列。 | 事件或任务分钟 | 每份通知、任务、决定及处置 | 已发生索赔及跟踪至结案 | 保证机构及专业人员场址 | 每参考流 | 索赔台账及获准查阅的决定、发票和结案凭证 |
| cp_counsel | claims | claim_counsel | 供应商分项计费及法律委托 | 索赔键、任务、工作日期、服务工时、地点和排除项 | 按供应商服务范围核对实际付款保证任务及计费工时。区分其他代理事项和现金划转。 | h | 每项任务及计费期间 | 实际索赔至结案 | 实际法律服务场址 | 每参考流 | 相匹配的委托和分项活动记录 |
| cp_electricity | support | office_electricity | 电表、出租方或供应商账单 | 场址、期间、购电量 kWh、计量边界及适用驱动量 | 将购电量匹配至实际场址及工作期间，排除供应商服务已纳入的负荷。 | kWh | 每计量或账单期间 | 群组实际活动期间 | 实际办公室或远程工作场址 | 每参考流 | 电表读数或账单及可证实的分配 |
| cp_water | support | office_water | 建筑水表或供水方账单 | 场址、期间、供水量、驱动量与实际供水区域 | 将供水量与用水记录或对实际场址及工作的有据物理分配匹配。 | m3 | 每计量或账单期间 | 群组实际活动期间 | 实际供水场址 | 每参考流 | 供水计量或账单及驱动量证据 |
| cp_paper | support | office_paper | 消耗记录或领用及库存核对记录 | 场址、期间、规格、数量，必要时记录纸张面积及克重 | 匹配实际消耗或核对库存变动。需要时按实际规格换算质量。 | kg | 每次领用或库存核对期间 | 群组实际活动期间 | 实际办公使用场址 | 每参考流 | 用量及规格证据 |
| cp_compute | support | hosted_compute | 供应商合同及工作负载计量 | 服务、环境、区域、用量期间、虚拟 CPU 小时及覆盖活动 | 将计量资源与保证业务工作负载相匹配，并核实已纳入设备及电力。 | vCPU-hour | 每个计量期间 | 群组实际活动期间 | 实际供应商区域 | 每参考流 | 合同、用量记录和相容服务清单 |
| cp_post | support | postal_letter | 寄发及承运方台账 | 寄发场址、案件或批次键、日期、信函数量及服务等级 | 统计实际符合条件的寄件，并以关联信函记录分配共用邮寄批次。 | 件 | 每次寄发 | 实际签发、管理和索赔活动 | 实际寄发场址及承运方区域 | 每参考流 | 寄发及承运方记录 |
| cp_waste_paper | support | waste_paper | 分类废物重量和交接记录 | 场址、质量、收集日期、分类和处理路径 | 将分类移交质量与场址及群组相匹配，并核实下游去向。 | kg | 每次交接 | 群组活动及实际处理滞后 | 实际废物交接场址 | 每参考流 | 实测重量和处理证据 |
| cp_computer | support | discarded_computer | 设备清册和处置交接记录 | 资产键、设备类别、使用寿命及使用、日期、质量和处理路径 | 将实际报废交接与资产履历关联，按可证实的使用情况分配。转供再利用应单独记录。 | kg | 每次退役 | 实际使用寿命及报废交接 | 实际设备及交接场址 | 每参考流 | 资产履历、实测或有证明的质量及已核实处置 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `bond_count` | payment_bond_service | 按所声明区间内的首次实质性审查界定受理群组。D 为在声明截止时点前已核实生效、交付并结案，且符合本规则的不同原始付款保证数。对同一义务的副本、修订及替换文书保留原始付款键。不计未签发、自始无效、重复、仅履约保证或未解决的案件。重大已签发业务的结案无法核实时，保留暂定活动数据，并暂缓出具完整结果。D 必须大于零。 | cp_casework; cp_bond; cp_close; cp_claims | D 件付款保证 | ww-payment-bond-2024; ww-performance-bond-2024; wa-contractors-bond-2024 |
| `shared_pool` | 共用运营资源 | 对各有据资源池，以纳入的目标活动驱动量除以该池、场址及期间内匹配的总驱动量，乘以该池实测或有供应商证据的用量。核实分配覆盖整个资源池，包括归属于其他保证书及业务路径的工作。 | cp_casework; cp_counsel; cp_electricity; cp_water; cp_compute | 各物理或供应商服务交换的可归属量 | ghgp-product |
| `cohort_inventory` | 运营及供应商交换 | 将每项交换有据的直接总量与可归属的共用量相加，再除以相同的正值 D。纳入已处理付款保证路径中被拒绝或撤回的申请工作，记录未结或重开案件截至该时点的工作。后续证据改变计数或显著改变分子时，应延展或更正原群组。在资源总量中单独标明有条件的索赔工作并披露实际索赔构成。 | cp_casework; cp_bond; cp_close; cp_claims; shared_pool | 每个参考项的各交换量 | ghgp-product; ww-payment-bond-2024 |

### 数据质量要求

| requirement_id | 适用对象 | requirement | evidence |
| --- | --- | --- | --- |
| dq_bond | 签发和独立保证书 | 核实授权、签名、受保障义务及合同、生效日期、交付、配套保证、变更和原始记录版本。 | 已签署保证书、签发及交付记录、适用的公共机构记录 |
| dq_close | 结案及索赔 | 记录停止施工、适用的正式验收、法律及保证书各自规定的期限，以及实际处置。以对账证据核实无索赔结案。案件未结或尾期重大证据缺失时，标记为不完整。 | 适用保证书及法律、验收与状态记录、注明日期的索赔台账及处置记录 |
| dq_inventory | 运营资源 | 提供时间、地点、技术、数量、单位、来源、分配驱动量、场址或供应商边界和不确定性。区分有证据的未发生与未知或漏报。历史保证书无法证实运营用量、范围、保费或实测活动量。 | 实测计量、合同、工时记录、账单、任务台账及材料或废物证据 |
| dq_privacy | 承保及索赔证据 | 在获准审核的记录中使用受保护的案件和索赔人键。按适当粒度发布汇总研究数据，避免披露受限制的财务或索赔数据。 | 经批准的访问及溯源记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_instrument` | 核实指定保证机构就公共建设合同为所记录的被保证人和公共业主签发的一份有效原始人工和材料付款保证书。匹配已签署及交付的文书和获准变更。工程授标、空白样表和单独签发的履约保证书均无法通过此身份核查。 | ww-payment-bond-2024; ww-performance-bond-2024; ww-award-minutes-2024; ww-execution-minutes-2024 |
| `validate_close` | 核对停止施工、有关的正式验收、适用索赔通知和诉讼期限、任何索赔及其实际处置，以及有据的责任解除。确认无索赔或已有索赔全部结案的证据后，方可接收完整结果。其他合同的索赔通知或赔款不计入。 | ww-payment-bond-2024; wa-contractors-bond-2024; goldner-payment-claim-2023 |
| `validate_count` | 核对 D、已处理的本路径案件清单、配套保证书、变更、截止时点前的工作及后续更正。资源总量应对应同一群组。D 非正、重大结案证据缺失或分子存在重大未解决项时，结果不完整。 | ww-payment-bond-2024; ww-performance-bond-2024; ghgp-product |
| `validate_inventory` | 核查各重大资源的身份、数量、单位、来源、地理及时间范围、供应商边界和实际物理分配驱动量。排除重复计入、无证据的零值及用货币代表的资源量。 | ghgp-product |
| `validate_comparison` | 仅比较保障范围、合同及保证金额区间、适用条款、索赔构成、结案基准、有条件的尾期活动和运营技术相容的群组。比较不采用广义信用或保证业务平均值，也不计入施工环境影响。 | unsd-cpc3-surety; ww-payment-bond-2024; ghgp-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已签发且经核实结案的美国公共建设人工和材料付款保证的归因型全生命周期运营清单 |
| downstream_use | 在合同与研究边界相容时，作为经独立取证的公共建设付款保证服务输入 |
| allowed_use | 对保障范围、合同和司法辖区、规模区间、索赔构成及截止时点相匹配的保证运营建模 |
| excluded_use | 法定权利或索赔估值、资本投放、融资或承保排放、信用或保证整类平均值、施工、投标保证、履约保证、贸易信用保险或再保险 |
| required_metadata | 保证机构、被保证人及公共业主、项目及司法辖区、保障范围及有效保证书键、币种及保证金额区间、群组、D、生效日期、实际索赔及结案状态、地域和供应商边界 |
| required_quality_disclosure | 截止时点有效或尚未结案的案件、索赔路径和工作量覆盖、物理分配驱动量及敏感性、缺失的交换身份或数量与背景数据相容性 |
| update_trigger | 保证义务、文书身份、施工或法律节点、索赔处置、可用证据、运营场址或供应商及分配驱动量变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-surety | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，印刷页第 386–387 页，子类 71336](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=386) | 较广分类范围及本规则只涵盖指定合同付款保证的依据 |
| ww-payment-bond-2024 | standard | [瓦拉瓦拉县 2024 年 9 月 16 日会议议程附件，文件第 134 页](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/agendas/2024/Backup/Monday%2C%20September%2016%2C%202024%20Agenda%20Backup%20Information.pdf#page=134) | TA-7708 合同已签署的付款保证书 30129464、当事人、签署日、保障范围、保证金额及按停止施工计算的独立诉讼条款 |
| ww-performance-bond-2024 | standard | [瓦拉瓦拉县 2024 年 9 月 16 日会议议程附件，文件第 131 页](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/agendas/2024/Backup/Monday%2C%20September%2016%2C%202024%20Agenda%20Backup%20Information.pdf#page=131) | 同号同保证金额的独立签署履约保证，保障义务及诉讼条款有别 |
| ww-award-minutes-2024 | dataset | [瓦拉瓦拉县委员会 2024 年 9 月 9 日当周已签署会议纪要，第 5 页](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/Minutes/2024%20Minutes/Week%20of%20September%209%2C%202024%20-%20Signed%20Minutes.pdf#page=5) | 县方实际将工程授予 Hamilton |
| ww-execution-minutes-2024 | dataset | [瓦拉瓦拉县委员会 2024 年 9 月 16 日当周已签署会议纪要，第 5–6 页](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/Minutes/2024%20Minutes/Week%20of%20September%2016%2C%202024%20-%20Signed%20Minutes.pdf#page=5) | 9 月 16 日一致批准签订指定施工合同的动议及验证纪要的签名 |
| ww-project-status-2025 | dataset | [瓦拉瓦拉县公共工程部门 2025 年 7 月 23 日报告，7 月 28 日会议议程附件文件第 127 页](https://cms7files.revize.com/wallawallacounty/document_center/commissioners/agendas/2025/Backup/Monday%2C%20July%2028%2C%202025%20Agenda%20Backup%20Information.pdf#page=127) | 县工程报告将该项目列入 2025 年完工清单。实际停止施工、正式验收和保证责任解除需要分别取证。 |
| wa-contractors-bond-2024 | standard | [华盛顿州法典 2024 年存档版，第 39.08 章 .010、.030(1)(a) 和 .065 条](https://lawfilesext.leg.wa.gov/Law/RCWArchive/2024/RCW%20%2039%20.%2008%20%20CHAPTER.htm) | 公共工程付款保证范围、完工及正式验收关联的法定索赔通知时间节点，以及适用时独立的供应商通知 |
| sba-surety-servicing | standard | [美国联邦法规汇编 2024 年版，第 13 编第 115 部分，第 115.15(a)、115.16(b) 和 115.17 条，小企业管理局保证书担保计划](https://www.govinfo.gov/content/pkg/CFR-2024-title13-vol1/pdf/CFR-2024-title13-vol1-part115.pdf#page=8) | 该计划下对信用、能力和信誉的承保审核示例，以及付款损失与服务工作的区分 |
| goldner-payment-claim-2023 | standard | [Herman Goldner Company Inc. 诉 NORESCO, LLC 等，美国宾夕法尼亚州东区联邦地区法院案 22-5047，第 12 号文件，第 2–3、8 页](https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_22-cv-05047/pdf/USCOURTS-paed-2_22-cv-05047-0.pdf#page=2) | 另一公共建设项目实际提出的付款保证索赔及相应程序活动。裁定涉及仲裁，未认定保证赔款。 |
| ghgp-product | standard | [《温室气体核算体系产品生命周期核算与报告标准》，第 6–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 功能参考、清单边界、数据采集、物理归属和分配 |
