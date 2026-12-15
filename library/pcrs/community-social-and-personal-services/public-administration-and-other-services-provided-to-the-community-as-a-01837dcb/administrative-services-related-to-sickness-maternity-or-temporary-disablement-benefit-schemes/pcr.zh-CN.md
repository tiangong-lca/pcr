---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 加州州计划失能保险申请首次实际付款

## 1. 范围与适用性

本 PCR 涵盖加州就业发展部（EDD）就一项合格州计划失能保险（DI）申请办理的首次实际执行正向福利付款。该节点在 DI 下补偿合格非职业性暂时不能工作的收入损失，孕产相关失能确认为申请人自身合格 DI 时纳入适用路径。边界始于 EDD 首次有据接收关联申请提交件或后来可关联成案的佐证材料。止于经核实按实测渠道首次实际执行福利付款，含实际完成并留下凭证所需的行政作业。排除该区间外的一般人事或法定计划活动。

EDD 2026 年 5 月 DI 基金报告表 2 列出 2024 年州计划首次给付（First Claims Paid）的实际汇总值 687,865 件，不含带薪家庭假（PFL）。2025–2027 年列为预测值。报告词汇表以邮寄首笔福利款说明该指标。该汇总值仅用于说明计划背景。研究队列的分母 N 应根据去标识化的合格原始申请及其首次核实的正额付款确定，并用实际发放记录核对队列中直接存款、借记卡入账和邮寄支票的覆盖情况。

DE 429D 等福利计算通知提供初步给付信息，资格判定与 DE 2500E 等首次支付通知是程序凭证。二者单独不能证明实际执行。将首次正向付款与原合格申请以及适用的实放直接存款、实际借记卡入款或正式发出的支票相匹配。排除排队、失败或执行前作废指令、首次执行后重付或补发、后续周期性给付、申请人私人银行操作和现金使用。福利面额不作为行政清单量。带薪家庭假、失业或永久失能福利、自愿计划、工伤赔偿及独立医疗照护分开。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-sickness-maternity-or-temporary-disablement-benefit-schemes |
| classification_refs | CPC 3.0 91310 疾病、生育或暂时失能福利计划的行政服务（较窄范围） |
| covered_products | EDD 加州州计划 DI 就一次合格非职业性暂时不能工作申请办理的一次首次实际付款 |
| excluded_products | 自愿计划及其他计划路径、独立资格裁定、周期性给付、补发更换、PFL 的育儿或照护休假、失业福利、永久失能、工伤、诊疗及私人金融操作 |
| representative_product | 合格加州州计划失能保险申请的首次实际福利付款 |
| production_route | 关联纸质或线上接收、EDD 审查证明及工资或计划凭证、资格及付款授权、首次有凭证放款或发出 |
| market_state | 公共暂时失能福利申请的已完成首次支付 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为加州一项合格暂时不能工作申请办理一笔州计划 DI 首次正向福利支付 |
| How much | 一项经核实首次实际支付的独立合格原申请，跨重试或渠道变更只计一次 |
| How well | 核实州计划 DI 项目标识、合格暂时失能原因分层、已审完整凭证、可支付资格决定及实际渠道有据的首次执行付款 |
| How long or cycle | 从 EDD 首次接收办案关联提交件至经核实的首次实际付款执行，只纳入该时点同时需要的初次留证或放款作业 |
| reference_flow_link | `first_executed_state_di_payment` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 合格加州州计划失能保险申请的首次实际福利付款 |
| 参考流属性 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | EDD 办理机关及州计划 DI; 适用时期及项目程序; 经核实非职业性暂时不能工作分层; 去标识化原始申请谱系; 关联个案首次接收及凭证; 准予付款的资格决定; 经核实的首次执行渠道和事件日期; 适用时的付款冲销或失败重试状态; 报告案组及交付方阶段覆盖 |

在数据集元数据、过程陈述或参考说明中记录所有限定信息。仅保留去标识化佐证信息，不能发布个人申请档案。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_first_paid_claim | 合格原申请及渠道实际执行 | 不同申请的首次实际付款 | item | 每项独立合格州计划 DI 申请计一次首次有据实际执行的正向付款。匹配收款或支付运营方接受执行或完成状态与 EDD 的实放记录，证明实际电子载入或转账；支票则要求有效票据实证获授权发出。未执行即作废或被拒收指令不计。申请延续、给付多个计费周、已执行后的补发及后续兑现或消费均不增加产出。 |
| timing_distinction | EDD 申请及支付各节点 | 确证的接收、评估与执行及实测作业 | 原始记录单位 | 区分收到、完整、待办、拒付、准付及实际付款已执行状态。匹配初始通知、首次尝试及重试，不增加产出。资格及等待节点、日历历时只作时序。资源量采用实录分立工序、介质或 ICT，不能按给付周数或基金金额推算。 |
| measure_admin_support | 实物机关、交付及供应阶段 | 互斥实物资源量及匹配作业基准 | 行单位 | 仅在 EDD 申请路径所需且实录州或联邦资料接收和工资审查时跟踪；按实际阶段计量办公室及供应方交换量、逐案打印或扫描及付款授权。证明人医疗服务、申请人个人成本及财务转付量不是行政实物量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | EDD 首次正式收到其后识别为原始申请的州计划 DI 初始申报材料且可关联同案。 |
| starting_condition_role | 开启可归属接收、申请完整性核对与凭证行政使用。关联提交前独立产生工资资料、诊疗及其他事实在界外。 |
| product_classification_scope | CPC 3.0 91310 疾病、孕产或暂时失能所得损失的公共社会保障行政。范围限 EDD 州计划 DI，经核实的非职业性暂时不能工作，含合格 DI 孕产失能情况。区别 PFL、医疗提供、永久失能、工伤赔偿及 91330 失业福利。 |
| recursive_input_rule | 把原始申请一项关联及其必要匿名凭证和授权案卷结转一次。工资核查、签署医疗证明的行政核查及获准支付是分立行政任务。排除源诊断、治疗及底层用工和工资生成。支付供应方采用实际有界服务或其互斥底层运行及资产，仅计一次。 |
| upstream_dataset_requirement | 采用真实地域表计、实录接收和通信、支付平台和外供邮寄或执行、实际介质、设备及处理，明确资源责任。选取互斥技术、地域及供应阶段。 |
| disclosure | 仅报告去标识化代号或汇总数据、办案路径及项目版本、确切机关付款边界、期间、实物供应范围、互斥寿命及不确定性。不披露个人医疗、薪资、银行卡、账户或支付凭据信息。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| linked_receipt | 首次关联行政接收 | 纳入线上或实物接收和有据扫描、完整性核查、EDD 建案及实有通知与沟通支持。声明关联纸质、数字或混合路径，不假设由申请发出到接收的固定时间。仅计 EDD 或直接受托实物文档支持。排除申请人自行准备或上游就诊。 | unsd-cpc3-2025, edd-di-benefits-and-payments, edd-di-claim-process, edd-de2501-2024, edd-document-management-2024 |
| admin_decision | 行政证据核查、福利评估及批准 | 计入 EDD 有据核实提交证据、有关工资及外来资料的实际关联与核对、区分州计划及他途径、资料不完整补充及初始准付决定。计算通知属于行政估算通信。排除诊断、临床证明制作、治疗和用工档案生产。可追踪时首次合格支付前机关内部可归属更正仍属同案。独立申诉程序单列。 | edd-di-benefits-and-payments, edd-di-claim-process, edd-de2501-2024 |
| payment_execution | 首次实际执行正向付款 | 按有据初始渠道要求付款机关或处理方实际放行并确认电子存款转送或借记卡实付款或载入事件；或由授权付款部门开具支票及发出均有证。直接存款在执行前遭拒或借记卡入款在执行前失败时，跟踪所有可归属作业，仅以首次确证改渠道执行为产出。新发未入款卡至多是准备；制卡或邮寄仅在证实为首次付款边界前的实际可归属活动时纳入。后续财务入账、兑现、支票发出后因遗失补发及后续给付不增加初始产出。 | edd-di-benefits-and-payments, edd-di-claim-process, edd-benefit-payment-options, edd-direct-deposit, edd-deposit-launch-2024 |
| separate_support | 分立界内运行和供应方贡献 | 纳入实际申请办理、通知及首次付款执行支持，以实测表分别计门户、扫描、邮件、场所、共用资产及匹配供应方角色。披露相关地域材料、公用服务、财务运营方 ICT 及分立打印或邮寄阶段。排除工资税征收、支付系统对其他项目或期间的服务、付款后留存及独立医疗或银行业务。实际给付资金是付款发生的凭证，但不作活动基准或清单交换。 | edd-di-fund-forecast-may2026, edd-benefit-payment-options, edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| receive_di_claim | 州计划 DI 关联接收、完整性核查和行政凭证受理 | required | 合格原始州计划 DI 申请关联 EDD 正式受理 | 匹配申请提交及凭证接收，关联办理路径而不披露内容 | 一份关联原始 DI 接收案卷 |
| determine_di | EDD 初始 DI 资格及可支付授权 | required | 实际关联州计划 DI 完整申请凭证 | 工资或证明行政核查、通知及获授权首次支付范围 | 一份经授权可首次支付的申请案卷 |
| execute_di_first | 合格 DI 付款首次实际执行 | required | 具机关或受托支付运营方可核实首次执行的原始准付申请 | 验证关联同一申请和实际渠道的放款或授权发出 | 一笔首次实际执行的正向 DI 申请付款 |
| first_payment_support | 界内通知、平台、支付方及实物支持 | required | 服务 EDD 接收至首次实际付款的实测活动 | 核对共用机构、渠道、供应方、设备及实际实物范围 | 每笔州计划 DI 申请首次付款的一组实测交换 |

两对内部案卷均须匹配同一合格原申请。清单条件行仅在有证实际发生时纳入。使用其他重大材料、服务、能耗或处理须分列独立原子交换并给出实测依据及互斥操作或供应阶段。

### 过程：州计划 DI 关联接收、完整性核查和行政凭证受理（`receive_di_claim`）

#### 输出

##### 产品流

###### 关联州计划 DI 接收案卷（`initial_linked_di_intake`）

交付包含实录凭证状态的完整关联原始申请接收案卷。分次提交或重复提交均联系同一原始谱系。

- 选定流：关联州计划 DI 接收案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_intake` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`edd-di-claim-process`, `edd-di-benefits-and-payments`

### 过程：EDD 初始 DI 资格及可支付授权（`determine_di`）

#### 输入

##### 产品流

###### 关联州计划 DI 接收案卷（`received_linked_di_intake`）

将同一申请人匿名的原始接收案卷匹配工资及证据评估任务。后续材料不在此步另立一案。

- 选定流：关联州计划 DI 接收案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_intake` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`edd-di-claim-process`, `edd-di-benefits-and-payments`

#### 输出

##### 产品流

###### 经授权准予首次付款的州计划 DI 案卷（`authorized_initial_di_payment`）

移交一份经核实合格的原始申请，含首次准付状态和适用路径。资格判定与实际付款放行分开。

- 选定流：经授权准予首次付款的州计划 DI 案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_determine` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_determine`
- 来源：`edd-di-claim-process`, `edd-di-benefits-and-payments`

### 过程：合格 DI 付款首次实际执行（`execute_di_first`）

#### 输入

##### 产品流

###### 经授权准予首次付款的州计划 DI 案卷（`received_authorized_initial_di_payment`）

接收同一初次付款授权和原申请代号。授权记录、计划批次或支付通知并非实际执行。

- 选定流：经授权准予首次付款的州计划 DI 案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_determine` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_determine`
- 来源：`edd-di-claim-process`, `edd-di-benefits-and-payments`

#### 输出

##### 产品流

###### 合格加州州计划失能保险申请的首次实际福利付款（`first_executed_state_di_payment`）

本独立合格原始申请经核实首次实际执行正向付款时计一次。重复首次通知、执行前重试及执行后补发均不另立产出。

- 选定流：合格加州州计划失能保险申请的首次实际福利付款
- 流属性/单位：数量 / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_execute`
- 来源：`edd-di-fund-forecast-may2026`, `edd-di-benefits-and-payments`, `edd-benefit-payment-options`

### 过程：界内通知、平台、支付方及实物支持（`first_payment_support`）

#### 输入

##### 产品流

###### DI 纸质申请记录外购扫描服务（`initial_di_scan_service`）

对实际外供扫描按实测图像或页数及关联原件和修订工作计量。识别扫描设备、电力、前端数字化及存储覆盖，防止重复 EDD 直接运行。

- 选定流：DI 纸质申请记录外购扫描服务
- 流属性/单位：数量 / 页
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-document-management-2024`, `edd-di-claim-process`, `eu-pef-2021`
- 数量范围：验收扫描件交付核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：page/page
  - 基准：将初始州计划伤残保险办件中委托的扫描的归属交付页数除以同一经开票或验收批次的正值交付总页数，分子分母使用同一页数口径。去除重发，并单独保留计费尝试次数及供应方设备边界。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### DI 作业和通知实际所用未涂布美国信纸规格办公纸（`initial_di_document_paper`）

实测机关实际所用表格及首次工作所需通知的领退和实耗张数。核实库存规格，支票底纸和邮寄介质分立。

- 选定流：DI 作业和通知实际所用未涂布美国信纸规格办公纸
- 流属性/单位：数量 / 张
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-di-claim-process`, `edd-di-benefits-and-payments`, `edd-document-management-2024`

###### DI 行政记录办公打印用黑色干墨粉（`initial_di_black_toner`）

记录实际打印及可归属墨粉消耗的证据。排除外壳，分列余存量与粉耗实量。

- 选定流：DI 行政记录办公打印用黑色干墨粉
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-document-management-2024`, `eu-pef-2021`
- 数量范围：黑白印面黑色干墨粉耗量暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：2e-05
  - 上限：0.0002
  - 单位：kg/impression
  - 基准：每个接近硒鼓额定覆盖率的普通办公黑白文本实际印面。暂按净干墨粉 60–200 g 除以 1,000–3,000 印面计算。核实所用设备净耗量和产量，排除硒鼓外壳；重印与已交付页分别记录。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

###### 有据 DI 首次付款所用未签发纸质福利支票库存（`initial_di_check_stock`）

仅在支票途径计实录空白票据张数，平衡已出具、作废及留存库存。已打印而未发出的支票不构成付款产出。

- 选定流：有据 DI 首次付款所用未签发纸质福利支票库存
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-di-benefits-and-payments`, `edd-benefit-payment-options`, `eu-pef-2021`

###### 界内必要激活支持用途供给的预付福利借记卡（`initial_payment_card_stock`）

仅当实际发卡或必要准备发生在界内且归属有据时，计分配本案的新卡库存。存量卡或其他资金账户的卡不默认新增库存。

- 选定流：界内必要激活支持用途供给的预付福利借记卡
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-benefit-payment-options`, `edd-di-benefits-and-payments`, `eu-pef-2021`

###### 界内 DI 申请通知或支票发出实际使用的未涂布纸信封（`initial_di_document_envelope`）

按工作单计机关个案通知或首次发出支票实际使用包装件数。已包含在交付邮寄服务中的信封不可重复计。

- 选定流：界内 DI 申请通知或支票发出实际使用的未涂布纸信封
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-benefit-payment-options`, `edd-di-claim-process`, `eu-pef-2021`

###### DI 初始申请行政界内外购外寄公路邮寄服务（`initial_di_contract_mail`）

按实录公路模式实测通知或首张支票界内或节点发出可归属服务。适用时止于票据获授权发出，其后的运送及投递另列，仅当有源证实所述路径实际执行前必要阶段才可纳入该部分。

- 选定流：DI 初始申请行政界内外购外寄公路邮寄服务
- 流属性/单位：货运周转量 / tonne-km
- 数量规则：按 `cp_dispatch` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_dispatch`
- 来源：`edd-di-claim-process`, `edd-benefit-payment-options`, `eu-pef-2021`

###### 州计划 DI 首次付款的外购电子直接存款执行服务（`initial_di_deposit_execution`）

记录合格路径的实际运营方执行件数，关联失败作业另列。匹配付款台账及运营服务计量单位。排除所转资金、受益方银行活动以及首次实际执行后重付。

- 选定流：州计划 DI 首次付款的外购电子直接存款执行服务
- 流属性/单位：交易笔数 / transaction
- 数量规则：按 `cp_execute` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_execute`
- 来源：`edd-benefit-payment-options`, `edd-direct-deposit`, `edd-deposit-launch-2024`, `eu-pef-2021`

###### DI 申请首次付款的外购预付福利卡入款执行服务（`initial_di_card_funding`）

使用执行供应方关联逐案实际入款作业至首次正向载入。明确区分机关和供方支付执行、卡库存和个人使用活动。

- 选定流：DI 申请首次付款的外购预付福利卡入款执行服务
- 流属性/单位：交易笔数 / transaction
- 数量规则：按 `cp_execute` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_execute`
- 来源：`edd-di-benefits-and-payments`, `edd-benefit-payment-options`, `eu-pef-2021`

###### DI 受理澄清所委托口译服务（`initial_di_case_interpretation`）

仅纳入经授权明确关联案件且实际交付的分钟数。环境台账不含医疗对话及个人通信信息。

- 选定流：DI 受理澄清所委托口译服务
- 流属性/单位：时长 / min
- 数量规则：按 `cp_contact` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_contact`
- 来源：`edd-di-claim-process`, `eu-pef-2021`

###### DI 行政办理场所所用电网电力（`initial_di_case_site_power`）

用表计有证场址界内负荷，并按实测来源、办公室工作及时段分派相应物理份额。排除打印、邮寄、托管或付款机构服务已经覆盖的电力。

- 选定流：DI 行政办理场所所用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_site` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_site`
- 来源：`edd-document-management-2024`, `eu-pef-2021`, `itu-l1410-2024`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：已计量或单独分配的初始伤残保险场地余量电量的归属量（kWh），除以覆盖工作负荷时间段的已核实州计划伤残保险现场电表的正值计量余量（kWh）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### DI 初始申请流程托管虚拟算力时间（`initial_di_hosted_case_processing`）

仅在实证接收、审查或首次授权存在托管时记录算力。按有据覆盖分开一般办理平台负荷与供应方支付操作，不假定云交付或技术。

- 选定流：DI 初始申请流程托管虚拟算力时间
- 流属性/单位：算力时间 / vCPU·h
- 数量规则：按 `cp_ict` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`edd-di-claim-process`, `edd-document-management-2024`, `itu-l1410-2024`

###### 首次 DI 付款节点前的案卷存储托管服务（`initial_di_hosted_case_storage`）

按可追踪界内申请范围记录实测数据量和存储时长，区别长期留存及另一个供应方阶段存储。

- 选定流：首次 DI 付款节点前的案卷存储托管服务
- 流属性/单位：存储时间 / GB·h
- 数量规则：按 `cp_ict` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`edd-document-management-2024`, `itu-l1410-2024`

###### DI 有据办案联系用固定线路语音服务（`initial_di_authority_voice`）

仅实测有据首次申请核实及询问所用机关已接通时长，不存电话号码、医疗证据或连接凭据。

- 选定流：DI 有据办案联系用固定线路语音服务
- 流属性/单位：时长 / min
- 数量规则：按 `cp_contact` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_contact`
- 来源：`edd-di-claim-process`, `itu-l1410-2024`

###### 州计划 DI 办理人员使用的笔记本电脑（`initial_di_case_laptop`）

按全有效寿命纳入各业务计划和其他运营，分派实测可归属设备作业份额。保持供方 ICT 与笔记本资本或运营阶段互斥。

- 选定流：州计划 DI 办理人员使用的笔记本电脑
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`edd-document-management-2024`, `eu-pef-2021`, `itu-l1410-2024`

###### EDD 实际处理 DI 纸质记录的办公文档扫描仪（`initial_di_document_scanner`）

仅对实际自用设备，按有据页数或时间及相容完整寿命基础归属。外包扫描服务已含阶段不重计。

- 选定流：EDD 实际处理 DI 纸质记录的办公文档扫描仪
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`edd-document-management-2024`, `eu-pef-2021`

###### 首笔纸质 DI 支付所用办公打印机（`initial_di_check_printer`）

实际卡片或支票制作另有证据为外购时，此行不计该供应商打印机。其余情况以匹配的寿命内印刷产出或印面计量分配办公打印设备制造。

- 选定流：首笔纸质 DI 支付所用办公打印机
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`edd-benefit-payment-options`, `edd-document-management-2024`, `eu-pef-2021`

#### 输出

##### 废物流

###### DI 作业有据送回收的废办公纸（`initial_di_recycled_work_paper`）

区分留存文档、实际废弃及接收处理。只有有据纸张回收才采用此流；其他或待核废物单列。

- 选定流：DI 作业有据送回收的废办公纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-document-management-2024`, `eu-pef-2021`
- 数量范围：经核实普通办公纸单张质量的暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00422
  - 上限：0.00604
  - 单位：kg/sheet
  - 基准：以有记录的弃置流中已识别普通办公纸的干燥整张等效量计。混合纸级、含水变化、附加物或其他物料应去皮称重，另行核实接收路径。 暂定换算为 0.2159 × 0.2794 m 的面积乘以 70–100 g/m²。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

###### 交付有据电子产品处理的废办公笔记本电脑（`initial_di_laptop_retirement`）

将每台退役笔记本电脑或已计件的同类批次与核实的电子设备处理路径关联。记录交付至接收处理边界的硬件净质量（kg），扣除包装皮重。计入交付时装在设备上的部件，另行处理的附件或部件分别记录。按有记录的资产办件使用份额仅分配一次相容净质量。若采用单独声明的前瞻情景，须为同一设备配置的净质量提供证据，并匹配有据的接收路径。明确保留质量或路径的未决项。

- 选定流：交付有据电子产品处理的废办公笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`edd-document-management-2024`, `eu-pef-2021`, `itu-l1410-2024`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| assign_operator_work | 直接及供应方办案作业 | 按合格个案用途及各阶段归属实测 EDD 与受托支付、印刷、递送或 ICT 作业。EDD 和伙伴方重复记录的同项机关活动去重。实际执行付款外供清单与互斥实物阶段择一相容计量。排除福利金额、个人账户及下游用款。仅计经签署证明的行政接收及复核，独立诊疗无负荷归入。 | edd-di-benefits-and-payments, edd-di-claim-process, edd-benefit-payment-options, eu-pef-2021, itu-l1410-2024 |
| whole_shared_resources | 场地、文档管理和支付共用资源 | 先明确可直接归属任务、实测表计和已知服务产出。共享余量采用实测人员作业、面积时长、作业确证相容时的扫描页数或吞吐、实录邮件载荷、处理方作业量及实测供方服务监测。匹配期间、供方边界及全部用户，含他计划、无产出分支、续付及备用用量或可计闲置份额。最终总量排除非 DI 及节点后份额。统计总量、基金金额、等待期及全部福利申报数不能单独作相容物理分母。 | edd-di-fund-forecast-may2026, edd-di-claim-process, edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |
| cohort_and_carryover | 跨期待办、拒付及支付重试案件 | 即使拒付、撤回、取消的个案及失败尝试，也追踪合格服务系列实际 EDD 行政活动。分支没有完成首次实际付款时产出为零。对首次执行案组转入早先关联实录工作及实物归属量。若改用观察区间，以一致单位核对期初和期末在办量、执行前失败及无产出结果，仅在结案系列留一次可归属无产出工作。重大资源未实测或无正数首次给付件数时不得求归一化结果。 | edd-di-fund-forecast-may2026, edd-di-claim-process, edd-direct-deposit, eu-pef-2021 |
| allocated_lifecycle | 全寿命资产及范围分立的运营商服务 | 对相应全寿命阶段负荷采用实际设备时长或有记录相容扫描或打印吞吐，分母为完整有效寿命，覆盖所有共享项目或用户。供方基础设施或空间阶段必要时，采用有据、可相比的全寿命容量或占用时长。分开制造、置换、维护、能源及寿命末端，并明确核对供方阶段覆盖。 | edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | receive_di_claim | 关联原申请接收及行政凭证 | 匿名申请及提交或凭证接收台账 | 案件键、项目、初次接收渠道和日期、字段完备及医疗证明收到状态、同案谱系、无产出结局及作业量 | 采用匿名时序与实际收件或 SDI Online 有据事件。匹配案卷所需在先凭证、重复或补件及待办事项。跟踪实测 EDD 阶段工时或实物作业和无产出分支，不复制私有文档。 | item; task-hour | 每个实录个案事件或经核对区间 | 最早有据接收至匹配完整受理移交 | EDD 接收点、授权提交处理场地及供应方 | 每参考流 | 实际材料收讫状态与匿名关联和完整性证明 |
| cp_determine | determine_di | 州计划初始评估及正向支付授权 | 匿名申请状态、行政决定及首付授权 | 范围或案件键、州计划标志及原因适用类别、完整性、工资及证明核查状态、EDD 办理模式、日期及作业时长、若发生的 DE 429D 或 DE 2500E 节点及判定或准付状态 | 核对实际计算通知和核查，不以估算金额或通知当作执行。仅行政工作记录工作人员时间、要求的凭证及服务支持。确证拒付、重复、待定和准付申请状态。不导出工资金额、临床正文或有身份详情的资格记录。 | item; task-hour | 每个实录个案事件或经核对区间 | 完整关联受理至首次准付批准或无产出分支 | EDD 有权资格审查及受托行政支持 | 每参考流 | 有日期的匿名状态和文档匹配，确证初次付款准备态 |
| cp_execute | execute_di_first | 准付批准、实录尝试及首次执行付款 | EDD 放行、付款运营方状态及支票发出核对 | 案件键及准付版本；渠道；初次指令及状态；执行确认或发出；暂缓、作废及失败重试标记；确证首次结果日期；付款方、供应方及作业量；正款标志之外无需福利金额 | 将逐案正款放行与渠道核对及认可执行凭证相匹配，或核实有效原支票开具及发出。首次实际执行前重试与改渠道属同案分立实物工作。后续结算、消费、调整及重复发出不计初始产出。有记录的批处理可计量。将各实际渠道及改用渠道的事件关联至同一原始申请键，跨渠道只计其首次经核实的正额付款。 | item; transaction; task-hour | 每个实录个案事件或经核对区间 | 初次准付准备至有据首次正款执行 | EDD 付款机关、授权支付运营方或已核实支票发出单位 | 每参考流 | 实际支付状态、有据入款或接受执行或发出记录及唯一申请关联 |
| cp_media | first_payment_support | 申请介质、实物支票或卡库存及数字化 | 实物库存台账、扫描或打印及实处记录 | 实录交付页数或扫描次数、纸张或库存量及规格、实际支票或卡发行、作废和留存、干粉、包装及废弃质量、处理去向及供应方覆盖 | 记录实物路线及供应商实量。将初始办公纸、支票和卡专项库存及已处理或留存介质分立核对。换卡或一般库存不能自动纳入。回收实有去向须独立于废弃确证。文档服务已含物料或设备时只计一次。 | page; sheet; item; kg | 每个实录个案事件或经核对区间 | 实际界内供给、耗用及其分立物料处置 | EDD 和受托文档编制或递送供应方及相应接收方 | 每参考流 | 逐批库存平衡、页数、实录路径及接收凭证 |
| cp_dispatch | first_payment_support | 实录的界内机关文件运输及移交 | 匿名出具机构发出、实运及供应方范围 | 实际起讫区域、付款或通知类型、发出及运程时间、方式、距离、荷载、共享负荷、覆盖阶段及其他用户 | 发出作为支付节点时，将实际付款机关移交及此前实测运输与后续承运分开。仅计有据节点前通知或实际为执行所需指定个案递送，逐阶段留证，排除申请人领取或随后兑现。按模式、段落和完整供应池区分物理路线。 | kg; km; tonne-km | 每个实录个案事件或经核对区间 | 实录运输及已证节点时序 | 实际付款机关及供应方运行地区 | 每参考流 | 实录工作批次路线或移交、实测载荷及日期佐证 |
| cp_contact | first_payment_support | 可归属机关或供应方联系作业 | 匿名实际联系及供应方验收记录 | 角色、联系类型和方式、实际用时或订购口译方式、日期及受理或凭证核实节点、供应阶段重叠 | 把实际逐案澄清作业与申请人一般联系、医疗及后续服务分开。电话平台若已含外供行政或口译作业，仅计互斥实物交换，不保留个人识别数据。 | min; task-hour | 每个实录个案事件或经核对区间 | 实际至付款执行的办案联系时段 | 实际 EDD 或受托运营方通信地域 | 每参考流 | 验收的相应角色服务记录及实测联系作业 |
| cp_site | first_payment_support | 计量的 DI 行政场所份额 | 各场址公用设施及物理空间或作业量实测 | 位置、场所角色和范围、电量区间、专用或共用面积及时长、其他运营者和项目、实测表计或分配结果、闲置或基荷 | 核对实测场址总负荷和有据专用量。采用实测全体用户工作空间占用或匹配时段负荷划分 DI 支持。核实适用电网及完整期间。不计供方已含公用设施或不关联场所职能。 | kWh; m²·h | 每个实录个案事件或经核对区间 | 匹配实表计及实际作业期间 | 实际 EDD 个案场所及适用供应方场地 | 每参考流 | 计量及可核对完整有关占用的物理基础 |
| cp_ict | first_payment_support | 界内托管及案卷资料存储流程 | 服务清单及实录案卷作业或活动监测 | 机关或转介角色、授权供应方及实际地域或技术范围、实测运算及存储时长、共用平台阶段含活动及空闲使用和所有服务项目、支付供应方分立范围 | 确证实录本地工作或外供托管，按相容实际作业量分配实录活动。将外供支付、扫描或电话服务与平台和记录存量分开。后续申请维护、下游支付及访问细节在界外。匹配地域数据集和阶段。 | vCPU·h; GB·h; page | 每个实录个案事件或经核对区间 | 实录首次申请办理及首次付款办理区间 | 实际 EDD 办理场所及供方实有运行地域 | 每参考流 | 直接采集或供方确认作业量与完整共享物理范围 |
| cp_assets | first_payment_support | 互斥全寿命办公、文档设备与处理 | 设备运行、维护、所属方及处理记录 | 按类型标识资产、实测使用、有效寿命及完整使用量、其他目的使用及闲置份额、制造或所属方和实际处理或适用情景 | 将各独立寿命阶段有实证的实际设备活动按全体用户及有关寿命分配。匹配设备运行方、场地和外购阶段的实物单位和覆盖。首次给付件数不能替代全寿命实物量。供应方采购清单已含的资产不重复纳入。退役笔记本电脑须记录设备配置或批次及件数、附有皮重测量的净质量（kg），以及相应处理接收凭证；采用已声明情景时，保留可追溯的设备配置与接收路径证据。 | item; use-hour; kg | 每个实录个案事件或经核对区间 | 实际关联使用；有据全寿命用于资本品分配 | 实录资产所有方、供应者和处理者地区 | 每参考流 | 资产使用、完整寿命基准、换代及处理覆盖对照 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_first_paid_count | 合格州计划失能原申请 | N 为研究队列的分母。对每个合格原始申请，若首次经核实的州计划 DI 正额付款纳入声明的研究队列，则计一次。将实际直接存款、借记卡入账或有效支票实际交寄凭证关联至原始申请键。计数前将重复记录、改用渠道、未执行的指令、续付及重发归入原始申请核对。 | 关联去标识化原始申请、机关决定及按实际途径取得的首次执行或有效支票交寄凭证 | 合格首次给付数量（件） | edd-di-fund-forecast-may2026, edd-di-claim-process, edd-di-benefits-and-payments, edd-benefit-payment-options |
| reconcile_claim_periods | 案件关联在办作业及结案组 | 对观察期各实物量：合格结案系列总量 = 匹配期初待办 + 实测新增 − 核实期末待办，明列修正及排除。按完成案组，将前期个案资源份额与同一次首次执行关联一次，将已结案无产出工作归属相应实物系列。在办或作废指令不增加 N。 | 实测资源及日期、在办或结案状态、付款及拒付或重试台账 | 结案资源范围及有据转入和结转量 | edd-di-claim-process, edd-di-fund-forecast-may2026, eu-pef-2021 |
| share_measured_drivers | 共用机关及供方交换 | 分配量 = 已核对资源池量 × 采用实物动因的案件实际作业量 / 区间内全部相容用户作业量。计入已分配或明确记录的基荷与闲置负荷，分列未归属余额。匹配资源来源及区间，独立分列无关申请人服务和后续阶段作业份额。 | 活动、物理人员或空间或扫描或平台数据及实际全用户实物池 | 分配后实物运营或服务阶段量 | edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |
| convert_physical_amounts | 介质、运输及电子存储 | 实录用纸需换算时，kg = 张数 × 单张面积 m² × 实测定量 g/m² / 1000。核对质量及件数与合格领用、留存、废损、退回及处理。界内可物理归属的公路路段吨公里 = 实际载重 t × 实录路程 km。存储 GB·h 采用相容界内作业实际 GB 乘存储小时。采购服务及直接行不得对同一运送或存储量重复计。 | 实际介质记录、源规格及实测实物总量或作业量 | 各交换及单位的相容实测量 | edd-di-claim-process, edd-benefit-payment-options, eu-pef-2021, itu-l1410-2024 |
| share_whole_life | 全寿命实物资产阶段归属 | 归属阶段量 = 互斥阶段总量 × 可归属节点内活动 / 同单位全寿命实物活动。采用实际或有据预计完整有效寿命，适用时纳入设备全部用途、其他计划、闲置或作业量。区分供方提供的资本及处置范围与实际直接能源或处理。 | 确证资产阶段单位及完整寿命吞吐及利用量 | 一项分配的互斥实物阶段量 | edd-document-management-2024, eu-pef-2021, itu-l1410-2024 |
| per_first_paid_claim | 全部非固定量清单交换 | 每申请首次付款清单量 =（已结案服务系列直接实测量 + 互斥分配量）/ N。要求完整实物覆盖且 N > 0。参考产出为 1 件，实际转付金额从不作清单量。 | 实录直接运行资料，分配份额和经证首次合格执行 | 每笔合格首次执行的实物投入或产出量 | edd-di-fund-forecast-may2026, edd-di-claim-process, eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_prove_execution | 实际首次州计划付款 | 将去标识化原始州计划申请、渠道特定批准及确证执行或付款事件相匹配。区分估算或转送状态、失败或作废及后来支付或终止日期。研究凭证不存确切私人付款资料。 | 等效独立放款或发出凭证及合格原始申请历史 |
| quality_real_suppliers | 实录 EDD、运营方及实物资源范围 | 展示机关与供应方实物范围及实证技术。分列实际日期、观察或估计状态、实测零、实际不适用及待核。核对实录页面、放行、卡片或库存记录和分立实物处理。 | 机关和供应商阶段凭证、打印或卡和支票追踪及实物使用台账 |
| quality_no_forecast | 公开报告件数与实测案组、共用场地及不确定性 | 将表 2 的 2024 年计划实绩与标记预测列及个案活动分开。不得从估计或相关计划总量分派供应作业或环境量。明示特定实物流身份、全部用户及资产完整有效寿命缺口。 | 精确原始资料、独立匿名案件指标及完整用途使用凭证 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_reference_execution | 合格初始州计划 DI 付款事件 | 要求核实州计划及合格非职业性暂时不能工作范围、原始关联正向资格状态与首次实际付款。排除单列重发或自动续付、PFL、永久失能、失业福利、工伤赔偿及诊疗。仅计行政事件，私人领款价值和工资替代金额不计入清单。 | unsd-cpc3-2025, edd-di-fund-forecast-may2026, edd-di-claim-process, edd-de2501-2024 |
| validate_claim_and_route | 内部交接、医疗凭证及交付角色 | 核查两对关联内部案卷，将付款方台账或支票交寄凭证关联至原始申请及其首次经核实的正额付款。EDD 列出直接存款、借记卡及邮寄支票渠道，并说明存款失败可能改用借记卡或支票。将未执行指令、替代渠道尝试及补发与同一申请对账。首次有效发放经核实后，拒绝再次计件。医疗证据仅用于核实行政范围和凭证状态。 | edd-di-claim-process, edd-benefit-payment-options, edd-direct-deposit |
| validate_physical_accounting | 匹配原子量、全寿命资源和实录结案池 | 核查实录介质和路线容量、完整共用实物池及分立库存和处理，核对实录在办、被拒或换发及首次已付结案的资源跨期连续。物理基础重大未测时不能宣称合格逐案结果。保留待核流和范围，不能用常见默认值。 | edd-document-management-2024, edd-di-fund-forecast-may2026, eu-pef-2021, itu-l1410-2024 |
| validate_period_and_privacy | 凭证版本、案组与保密 | 按适用规则期间核实 DI 研究队列的实际支付渠道及各提供方职责。分母 N 须与合格原始申请键及各实际渠道首次正额付款的权威执行凭证对账。表 2 的实际及预测数据仅用于说明计划背景。受益人档案、病情叙述、薪资或银行账号数据及访问或交易凭据均不刊载于清单。 | edd-di-fund-forecast-may2026, edd-di-benefits-and-payments, edd-benefit-payment-options, edd-deposit-launch-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在同一 EDD 州计划失能保险程序的较大范围研究中，将逐案清单作为行政投入，或比较途径、对象及支付机构覆盖范围相当的首次付款案组。 |
| allowed_use | 按相容描述、供应方及执行边界比较等效经证初次付款行政服务。 |
| excluded_use | 保险基金财务表现、给付金额、持续福利交付、临床成效、就业损失、永久失能及后续私人金融服务。 |
| required_metadata | 机关及州计划角色、程序期间、经核合格申请和事件及实际支付路径、场地地域及供应阶段、实物状态及寿命或案组分配。 |
| required_quality_disclosure | 凭证及时序或来源限定、未测与不相关实物类别分列、处理及供方截止、共用量分母影响。 |
| update_trigger | DI 或支付运营、官方计划规则或可用性、实物托管或打印和供应边界出现重大变化，或新增核实案卷凭证。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 冻结 CPC 3.0 注释，PDF 第 497–498 页。91310 涵盖疾病、孕产或暂时失能所得损失的公共福利行政。 |
| edd-di-fund-forecast-may2026 | official_guidance | https://edd.ca.gov/siteassets/files/unemployment/pdf/may-2026-di-fund-forecast.pdf | EDD 2026 年 5 月 DI 基金报告，PDF 第 6 页表 2 及注（1），第 9 页词汇表。计划背景包括 2024 年州计划首次给付实际汇总值 687,865 件（不含 PFL）及 2025–2027 年预测值。词汇表以邮寄首笔付款说明该指标。研究队列及付款渠道的覆盖情况依据实际发放记录核实。 |
| edd-di-benefits-and-payments | official_guidance | https://edd.ca.gov/en/disability/faqs-benefits-payments | EDD DI 福利与支付问答，首次福利支付、支付选项及计算通知。常规办理描述的历时不是实测工作用时。 |
| edd-di-claim-process | official_guidance | https://edd.ca.gov/en/disability/DI_Claim_Process/ | EDD DI 申请步骤、初始提交、证明、资格、首次电子福利支付通知及续付。接收、准付及实际首次执行分立。 |
| edd-benefit-payment-options | official_guidance | https://edd.ca.gov/en/about_edd/your-benefit-payment-options/ | EDD 福利支付选项，含直接存款、借记卡和邮寄支票。观察实际途径、参与方、出具，以及付款方或运营方的首次事件。无默认渠道及运输量。 |
| edd-direct-deposit | official_guidance | https://edd.ca.gov/directdeposit | EDD 直接存款指南，存款未成功及改用借记卡或邮寄支票，与后续余额或账号使用分立。 |
| edd-de2501-2024 | official_guidance | https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de2501.pdf | EDD DE 2501 第 82 修订版（2024 年 10 月），原 PDF 第 3 页，支付方式、分开初次给付及持续支付和独立工伤赔偿。未采用个人资料或实际个案申请表。 |
| edd-document-management-2024 | official_guidance | https://edd.ca.gov/en/newsroom/benefitting-californians/2024/edd-is-modernizing-document-management-to-improve-service-delivery/ | EDD 文档管理 2024 年公告，文档和信息管理中心实录多项目邮件、扫描及事务业务。汇总数据和计划的数字化不能证明逐案方式或用量。 |
| edd-deposit-launch-2024 | official_guidance | https://edd.ca.gov/en/about_edd/archived-news-releases-2024/news-24-23/ | EDD 2024 年 6 月 17 日直接存款公告包含 DI。按日期证实选项可用，不证明任何 2024 个案采用直接存款。 |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 经勘误的欧盟建议 2021/2279 附件 I §§3.2.1、4.4.3–4.4.4 及 4.5，功能单位、交通、资本品及实物分配。不采用原件强度值。 |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410（2024 年 11 月），§§7.2.3.5 及 7.3.3.9，ICT 设备及服务互斥使用及供方阶段，不预设 DI 采用特定配置。 |
