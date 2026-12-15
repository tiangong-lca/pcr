---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-family-and-child-allowance-programmes
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 加拿大税务局办理加拿大儿童福利金首笔发放

## 1. 范围与适用性

本 PCR 适用于加拿大税务局（CRA）对一个新获批准的家庭待遇案件实际首次发放加拿大儿童福利金（CCB）的行政办理，属于 CPC 3.0 子类 91340。福利金的转移金额以及家庭收到款项后的支配在清单范围之外。

加拿大审计长办公室 2021 年报告记录了实际 CCB 付款，确认首笔付款及部分发放后基于风险开展的资格验证。报告描述合作方利用出生登记资料传输的自动福利申请、My Account 网上申请和邮寄申请，并记录 CRA 准备付款资料并发送至加拿大公共服务和采购部（PSPC），以及支票印制和寄送准备，部分情形还有人工发放。研究应核实哪些作业实际服务所研究案件，以及是否另有经证实的办理路径。

CRA 报告 2025–26 财年数字和纸质 CCB 申请分别有 85% 和 64% 在各自的服务标准内完成。该指标适用于发出结果通知及适用时付款，包括无需付款的申请结果，不能据此确定首笔发放件数、发放路径份额或实物工作量。审计报告第 4.44 段从收件描述历史时效，第 4.57 段对数字路径从处理描述时效。应分别记录实际收件、处理、授权及发放事件。服务目标或等待时长不能替代实际资源用量。

纳入为取得案件首次批准和发放所实际需要的资格核定及补充核实。首次发放后的风险验证是独立活动，即使涉及原决定。排除后续例行给付、待遇维护和追回，独立省或地区福利、常规出生登记、无关的税务记录、家庭托儿和生育收入补助。

根据加拿大《所得税法》第 122.6 条及第 122.61(1.1) 款，共同监护的两名家长若分别符合领取条件，可各自获得按其情况计算的 CCB。例如，一方已因某儿童领取福利金，监护变更可使该方的既有待遇调整，同时使另一方获得新的待遇核准。核实另一方的首笔实际有效发放后，将该案计入产出。原领取人的调整记为待遇维护。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-family-and-child-allowance-programmes |
| classification_refs | CPC 3.0 91340，较窄 |
| covered_products | CRA 办理一个新获批准 CCB 家庭案件至首次实际发放。 |
| excluded_products | 持续待遇案件及后续付款、相关独立计划、出生登记本身、报税、儿童照护和转移金额。 |
| representative_product | 有家庭待遇案件关联证据的经核实 CCB 首笔发放行政。 |
| production_route | 合作方授权传输、My Account 实际提交或实际收到纸质申请，后续完成首次批准、发放准备及按所记录渠道实际发放。 |
| market_state | 完成首笔联邦款项实际发放核对的新获批家庭待遇。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | CRA 首次实际发放 CCB 家庭待遇的行政办理。 |
| How much | 1 item |
| How well | 将一个新获批 CCB 家庭案件与有日期的首次批准和记录途径的权威有效首次发放相匹配。 |
| How long or cycle | 从实际 CCB 收件至由主管机构或支付发布方首次有效发放。 |
| reference_flow_link | first_issued_ccb |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新获批家庭案件的加拿大儿童福利金首笔发放行政 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | CCB 计划及规则时期; 经核实的合资格领取人及其新核准 CCB 待遇记录的去标识化关联; 实际收件路径及变化; 首次资格批准和首笔发放状态; 实际发布方和发放途径含批次关系; 研究个案组及提供方清单边界 |

由主管数据保管方维护去标识化关联键，将经核实的合资格领取人与 CRA 为该领取人新核准的 CCB 待遇记录关联。CRA 记录确认属于同一待遇的儿童、重复申请和发放尝试归入同一个案。对外仅提供去标识化的个案凭证或汇总数据。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| first_issue_count | 参考产品 | 具有有效首笔发放的新获批家庭案件 | 件 | 对每组经核实的合资格领取人与其新核准的 CCB 待遇记录，首次有效发放计一次。同一待遇下的儿童、重复申请及分期或补发分项合并。共同监护时，对分别获批的领取人个案各自核实并计入首次有效发放。因死亡、监护或家庭情况变化而调整既有待遇的，记为待遇维护。重复或无效的发放尝试归入原个案对账。 |
| preparation_vs_release | CRA 批次及发布方确认 | 有日期的权威事件 | 件 | 区分批准决定、授权付款指令、确认未作废的电子发放或实际移交寄送的有效支票。付款日历、印制记录或 PSPC 收到数据本身不能验证发放。对退回指令和补发进行对账，确定最早有效事件。 |
| workload_and_physical_units | 供应商及计划前景 | 相容实际作业量和清单交换 | 按行采用件、kg、kWh、GB 或 m2 | 按路径和供方采集已完成及无产出的实际工作。将排队日历时间与实际人员作业及任何实测设备、物流和信息通信量分开。福利金额或申请服务百分比均不得用作物理驱动量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | CRA 收到授权的 CCB 合作方提交或案件实际网上或纸质申请。 |
| starting_condition_role | 仅归属专用于 CCB 且可区分的合作方传输，排除原始出生登记服务及收件前申请方活动。 |
| product_classification_scope | 家庭儿童津贴新案件的公共行政办理，止于首次经确认的发放。 |
| recursive_input_rule | 采用经核实的实际路径和下级或委托服务边界。内部案卷和部门间传递行仅供关联，不能另计市场产品。 |
| upstream_dataset_requirement | 匹配提供方地域、技术、发放和移交寄送覆盖范围及研究期间。印制、寄送或支付服务已覆盖物料和能源交换时避免重复。 |
| disclosure | 以保护隐私的数据报告案件批准凭据、规则版本、实际途径和例外、日期区分、各方角色、未解决个案及物量质量。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| partner_and_applicant_paths | 省或地区接口、网上及纸质收件 | 观察 CCB 接口获授权提交和接收验证，或实际网上提交、供方登记及纸质资料转换。仅建模可归属传输和合作方或 CRA 实际作业。在归一化前关联重复提交和路径转换。 | oag-ccb-report-4, cra-ccb-audit-response |
| approval_and_release_authority | CRA 核定及首次授权 | 纳入发放前实际需要的初次资格核查、澄清、决定、复核及计算。首次发放后的风险验证、追回及持续监测属于初始产出范围之外。证实原计入事件实际作废时应进行结果对账，之后的风险作业不纳入分子。 | oag-ccb-report-4, cra-ccb-payment |
| real_issuer_route | 实际 CRA 及 PSPC 发放或经证实的其他途径 | 将初次获批与实际指令及权威发放事件关联。实体途径按凭据纳入可归属的 PSPC 收到指令后的处理、印制及实际移交寄送作业，电子途径纳入经验证的实际电子发放作业。仅在提供方确认真实路径和所覆盖工作时纳入人工发放例外。至有效发放或实体支票交寄为止。后续投递或银行使用在前景之外，披露已相连的上游供应商覆盖。 | oag-ccb-report-4, cra-ccb-payment |
| scope_item_and_carryover | 首笔付款及失败发放记录 | 用经核实的领取人及其获批 CCB 待遇记录，将合并的分期款、补发款及发放尝试关联到原个案。共同监护申报若同时调整一方既有待遇并使另一方新获批，将前者记为待遇维护，将后者跟踪至核实首次有效发放。保留同案截至有效发放的实际准备、纠正及发放尝试。分别维护无产出和跨期待办台账，区分后续资格变化与发放错误。 | oag-ccb-report-4, cra-ccb-service-standards, canada-income-tax-act-eligible-individual, canada-income-tax-act-shared-custody-payment |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| ccb_application | CCB 合作方或申请方收件 | 必需 | 按新候选家庭案件及实际途径登记收件 | 关联实际授权提交，核验收件并保留补件 | 一个实际办理的 CCB 关联申请案件 |
| ccb_initial_approval | CCB 首次资格及付款决定 | 必需 | 确立首次批准资格及授权待遇条款所经历的作业 | 核定资格、进行实际补充核实并授权首次付款记录 | 一个关联的 CCB 首次付款批准记录 |
| ccb_issuer_handoff | 首笔付款批次准备与核对 | 必需 | 有凭证的准备及实际移交主管发布方，含经核验的内部人工途径 | 生成并核对关联的首笔付款指令，对混合批次对账 | 一个与主管发布方对应的 CCB 首笔发放指令 |
| ccb_issue | CCB 首笔实际发放 | 必需 | 依据批准案件的有效电子发放或交寄的有效支票 | 通过发放方记录核验实际发放，将首次有效发放前的任何补发归回原案 | 每组核实的领取人与新获批待遇配对计一次首发行政服务 |
| ccb_provider_support | 行政部门及发布方场所、信息通信和资本支持 | 按条件纳入 | 实际相符的实物及服务边界内使用的资源 | 测量并在全部使用方及批次范围内分配共用实物过程 | 按关联的合格 CCB 首笔发放归属交换 |

实体、电子及共享清单行须由实际路径和物量证据激活。内部记录行单列用于关联，不另计公共行政成品。

### 过程：CCB 合作方或申请方收件（`ccb_application`）

#### 输入

##### 产品流

###### 获授权的 CCB 合作方数据传输（`ccb_partner_transfer`）

仅采用实测 CCB 专用数据或相容的共享传输监测数据，排除独立出生登记。

- 选定流：获授权的 CCB 合作方数据传输
- 流属性/单位：数据量 / GB
- 数量规则：从 `cp_application` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_application`
- 来源：`oag-ccb-report-4`, `cra-ccb-audit-response`, `itu-l1410-2024`

#### 输出

##### 产品流

###### 关联初始 CCB 家庭申请（`ccb_application_record`）

将实际合作方、网上或纸质提交和纠错关联至同一案件。

- 选定流：关联初始 CCB 家庭申请
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_application` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_application`
- 来源：`oag-ccb-report-4`

### 过程：CCB 首次资格及付款决定（`ccb_initial_approval`）

#### 输入

##### 产品流

###### 关联初始 CCB 家庭申请（`linked_application_input`）

追踪实际计划收件及去标识化状态。

- 选定流：关联初始 CCB 家庭申请
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_application` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_application`
- 来源：`oag-ccb-report-4`

###### CCB 实际办理及通知用打印纸（`ccb_preissue_office_paper`）

计量实际耗用纸张。纸质申请不意味纸质通知，扫描来件不意味耗用新纸。

- 选定流：CCB 实际办理及通知用打印纸
- 流属性/单位：质量 / kg
- 数量规则：从 `cp_cra_notice` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_cra_notice`
- 来源：`oag-ccb-report-4`, `cra-ccb-payment`, `eu-pef-2021`
- 数量范围：经核实普通办公纸单张质量的暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00422
  - 上限：0.00604
  - 单位：kg/sheet
  - 基准：每整张已确认的普通未涂布复印纸。使用实际规格和纸级乘以实测可归属净耗张数；记录报废，勿将弃置纸张重复计为材料投入。 暂定换算为 0.2159 × 0.2794 m 的面积乘以 70–100 g/m²。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

#### 输出

##### 产品流

###### 获批的 CCB 初次付款记录（`ccb_initial_authorisation`）

记录首次决定及付款授权，单列后续风险验证。

- 选定流：获批的 CCB 初次付款记录
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_approval` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_approval`
- 来源：`oag-ccb-report-4`, `cra-ccb-payment`

### 过程：首笔付款批次准备与核对（`ccb_issuer_handoff`）

#### 输入

##### 产品流

###### 获批的 CCB 初次付款记录（`ccb_approval_input`）

将获批案件关联至实际批次或获授权的人工途径。

- 选定流：获批的 CCB 初次付款记录
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_approval` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_approval`
- 来源：`oag-ccb-report-4`, `cra-ccb-payment`

###### 实际付款指令的数据传输（`ccb_authority_network`）

对账发方和收方，在同一物理边界仅一次计量网络流量，排除已归入其他供应商画像的用量。

- 选定流：实际付款指令的数据传输
- 流属性/单位：数据量 / GB
- 数量规则：从 `cp_batch` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_batch`
- 来源：`oag-ccb-report-4`, `itu-l1410-2024`

#### 输出

##### 产品流

###### 经核对传给发放方的 CCB 付款指令（`ccb_issuer_instruction`）

追踪成功和失败的移交。指令被接收不能证明实际发放。仅对有据确认达到此阶段的每个独立权威案件链计一项移交签发方的初始指令链。对修订件、重复上传及重发去重。保留未形成最终产出的独立案件；阶段标识不限制队列按最终产出归一后的总量。

- 选定流：经核对传给发放方的 CCB 付款指令
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_batch` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_batch`
- 来源：`oag-ccb-report-4`

### 过程：CCB 首笔实际发放（`ccb_issue`）

#### 输入

##### 产品流

###### 经核对传给发放方的 CCB 付款指令（`ccb_issue_instruction_input`）

即使在混合批次也应核验原获批记录和发放方关系。

- 选定流：经核对传给发放方的 CCB 付款指令
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_batch` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_batch`
- 来源：`oag-ccb-report-4`

###### 空白政府支票用纸（`ccb_paper_cheque_stock`）

记录耗用或报废的支票用纸，排除实际印制服务已覆盖物料。

- 选定流：空白政府支票用纸
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_issue_media` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_issue_media`
- 来源：`oag-ccb-report-4`, `eu-pef-2021`

###### CCB 支票发放用信封（`ccb_issue_envelope`）

统计耗用的信封，记录已观察到的实际材料规格。

- 选定流：CCB 支票发放用信封
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_issue_media` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_issue_media`
- 来源：`oag-ccb-report-4`, `eu-pef-2021`

###### 政府支付票据印制服务（`ccb_print_service`）

相符供应商清单替代内部印制交换时使用实际印制件，避免与电力、物料及设备重叠。

- 选定流：政府支付票据印制服务
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_issue_media` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_issue_media`
- 来源：`oag-ccb-report-4`, `eu-pef-2021`
- 数量范围：供应商印制品交付核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：item/item
  - 基准：以可归属的已验收印制品件数除以同一印制批次、同一物件定义和供应商交付点的正值已验收总件数。保留其他作业及重复件或废品。仅在供应商数据代替相应内部印制环节时使用。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 邮寄接收及交寄准备服务（`ccb_postal_handoff`）

采用已核验交寄件数及截至交寄的服务画像。不能分离末端投递的画像应保留未解决。

- 选定流：邮寄接收及交寄准备服务
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_issue_media` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_issue_media`
- 来源：`oag-ccb-report-4`, `eu-pef-2021`

###### 政府电子付款执行服务（`ccb_electronic_execution`）

记录实证电子处理事件含尝试。排除转移资金和随后家庭银行业务。

- 选定流：政府电子付款执行服务
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_release` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_release`
- 来源：`oag-ccb-report-4`, `cra-ccb-payment`, `itu-l1410-2024`

#### 输出

##### 产品流

###### 新获批家庭案件的加拿大儿童福利金首笔发放行政（`first_issued_ccb`）

每案计一次经核实有效首次发放。必须具有发放主管方及实际途径证据。

- 选定流：新获批家庭案件的加拿大儿童福利金首笔发放行政
- 流属性/单位：数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_release`
- 来源：`oag-ccb-report-4`, `cra-ccb-payment`

##### 废物流

###### 分类收集的废办公用纸（`ccb_rejected_print_waste`）

使用实测废品质量和有凭证处置途径，不推定处置。

- 选定流：分类收集的废办公用纸
- 流属性/单位：质量 / kg
- 数量规则：从 `cp_issue_media` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_issue_media`
- 来源：`oag-ccb-report-4`, `eu-pef-2021`
- 数量范围：经核实普通办公纸单张质量的暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00422
  - 上限：0.00604
  - 单位：kg/sheet
  - 基准：以有记录的弃置流中已识别普通办公纸的干燥整张等效量计。混合纸级、含水变化、附加物或其他物料应去皮称重，另行核实接收路径。 暂定换算为 0.2159 × 0.2794 m 的面积乘以 70–100 g/m²。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

### 过程：行政部门及发布方场所、信息通信和资本支持（`ccb_provider_support`）

#### 输入

##### 产品流

###### 行政与印制作业场所电网用电（`ccb_facility_electricity`）

采用实际办公或印制计量范围，与托管和捆绑印制画像对账。

- 选定流：行政与印制作业场所电网用电
- 流属性/单位：能量 / kWh
- 数量规则：从 `cp_operations` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_operations`
- 来源：`oag-ccb-report-4`, `eu-pef-2021`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：以归属于范围内加拿大儿童福利金办件及不重叠的印制作业的余量电量（kWh），除以覆盖有记录作业及所有相容用户的办公或印制电表的正值余量电量（kWh）。先扣除同一上级表计、同一时段已直接归属的全部用电。按实测占用面积小时或机器作业量分配共用电表负荷，纳入无专用电表的印制作业。保留其他相容份额及未归属电量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 福利处理的数据中心电网用电（`ccb_host_grid_electricity`）

采用有独立凭证的用电及全部相容计算作业，纳入无合格产出的案件。

- 选定流：福利处理的数据中心电网用电
- 流属性/单位：能量 / kWh
- 数量规则：从 `cp_host` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_host`
- 来源：`itu-l1410-2024`, `eu-pef-2021`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：按完整相容工作负荷归属于所纳入加拿大儿童福利金队列的主机用电的归属量（kWh），除以为实际福利处理工作负荷供电的已核实共用主机电表的正值计量余量（kWh）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`itu-l1410-2024`

###### 行政办公笔记本电脑（`ccb_computer_capital`）

按全使用寿命服务小时分配范围内实际资本制造。

- 选定流：行政办公笔记本电脑
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_assets` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`, `eu-pef-2021`

###### 行政办公建筑（`ccb_office_capital`）

按使用寿命内相容、有凭据的占用面积小时分配实际建筑面积。

- 选定流：行政办公建筑
- 流属性/单位：面积 / m2
- 数量规则：从 `cp_assets` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`eu-pef-2021`

###### 机构支票打印设备（`ccb_print_capital`）

用可支持的全寿命运行小时或相容印量。当捆绑印制画像包括打印设备时不再加计资产。

- 选定流：机构支票打印设备
- 流属性/单位：数量 / 件
- 数量规则：从 `cp_assets` 计算每参考流实际归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`oag-ccb-report-4`, `eu-pef-2021`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| case_before_batch_sharing | 实际收件、批准及纠错 | 先按案件键归属专用交换。独立于发放途径记录合作方传输、网上提交和纸质办理。实际重复作业归同案，已识别未成功或待办作业保留单独台账，不转入合格分子。 | oag-ccb-report-4, cra-ccb-service-standards, eu-pef-2021 |
| all_issuer_batch_uses | CRA 至发放方批次及实体交寄 | 共享生产按同一供方和时段全部相容物理活动分配。印制批次使用同类印制件数或实测设备时间。纳入例行发放、实际覆盖的其他福利、废品以及实际重发、不完整或无效作业。资金、不相容件数和日历用时不得用于分配。 | oag-ccb-report-4, eu-pef-2021 |
| shared_accommodation_and_ict | 提供方运营及场所 | 针对匹配办公空间采用实际作业或占用面积小时，托管用实测计算或传输量，印制生产采用实际作业。对账适用的跨计划与开放工作全用户及用电，与捆绑供应商边界核对。 | eu-pef-2021, itu-l1410-2024 |
| capex_multi_provider | 共享办公室、处理及印制资本 | 用全部使用方全寿命内有凭据的相容使用量，区分 CRA、PSPC 及外部资产。各画像分配一次，报告使用寿命、维修处理及缺口。 | eu-pef-2021, itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_application | ccb_application | 收件 | 路径及合作方台账 | 去标识化的领取人键与关联的 CCB 待遇记录、新案或既有待遇更新状态、主管方、实际收件及核验时间、途径、主动办理及相应流量 | 将获授权的各次提交及重复提交关联至经核实的领取人个案。共同监护的提交按领取人分别对账。分开登记本身和专用合作方传输，按途径记录实际主动办理作业。 | 按记录使用件、min 或 GB | 各收到案件和路径事件 | 收件及重复入口对账 | CRA 与可归属合作方接口 | 每参考流 | 有日期且获授权提交与案件记录关联 |
| cp_approval | ccb_initial_approval | 关联初步决定 | 有日期的首次案件决定 | 领取人与待遇的关联、首次核准或既有待遇更新状态、实际发放前复核和处理、活动分钟数、后续验证单独标记 | 核对批准授权，并将实际发放前核查与发放后活动分开。规定期限仅为背景。 | 按记录使用件或 min | 各有记录的决定及实际补充核实 | 首次资格审查至发放准备 | 实际 CRA 计划办理团队 | 每参考流 | 批准记录，历时数据和实测主动办理分开 |
| cp_batch | ccb_issuer_handoff | 批次准备及移交 | CRA 与发放方指令及批次活动 | 案件和批次键、首笔标记、实际数据传输、发收标记及处理工时 | 匹配发方与发放方的准备及指令，记录接受及无效记录。流量按实际字节数除以 1000000000 换算十进制 GB，避免重复归入同一传输。 | 按行使用件或 GB | 每次实际移交或有凭证人工准备 | 首笔待遇指令及截至发放的相关准备或纠正 | 实际参与的 CRA、PSPC 或主管发放方 | 每参考流 | CRA 与发放方的对账状态与日期 |
| cp_release | ccb_issue | 发放单位及电子处理 | 发放台账、交易状态及适用交寄记录 | 领取人与获批待遇的关联及对应批次、发放途径、实际有效发放、首笔与撤销标记、供应商活动数 | 查验主管部门已实际电子发放或有效实体支票的实际交寄。对账无效或取代尝试并保留工作用量。研究不得披露个人标识、银行记录或金额。 | 件 | 每次首次发放和纠正状态 | 从指令核对至首次验证有效发放 | 主管发放方及监管机构台账 | 每参考流 | 原始授权及权威发放或实际交寄凭证 |
| cp_cra_notice | ccb_initial_approval | 实际首笔作业用纸 | 库存和实际通知或处理活动 | 页数、实际定量和面积或实测质量、关联作业或作业量、画像边界 | 记录实际印制和处理材料，排除页数重复、申请方原件和首次发放后的通信。 | kg | 每项作业或匹配的实际库存时段 | 仅首次发放前及截至发放 | 实际 CRA 或通知供应商 | 每参考流 | 库存用量对账及供应商覆盖 |
| cp_issue_media | ccb_issue | 实体途径产品和废品 | 印制、封装和交寄记录及废品台账 | 印制及废品记录、支票和信封件数、废品质量、实际交寄事件、供应商画像覆盖 | 采集实证件数或称量废品质量。分别记录准备、实际交寄及随后运输。跟踪全部实际批次，区分印制服务已计的材料和额外清单。 | 按行使用件或 kg | 各实际发放方批次及途径计量期 | 首次印制至实际有效交寄 | PSPC 或实证发放方印制及交寄链 | 每参考流 | 实体记录及共享全使用库存对账 |
| cp_operations | ccb_provider_support | 场所运营 | 实际场所计表及使用台账 | 实测 kWh、分区、时段及实际全量占用面积小时或机器作业量 | 具备条件按分区直接计量。按相容实际场所或机器作业量分配剩余用电，纳入全部相关作业并避免再次计入供应商工作。 | kWh | 可比计量表及实际使用时段 | 关联个案组实际工作期间 | 区分 CRA、PSPC 和其他实体分区 | 每参考流 | 计表范围及全使用核对，含失败作业 |
| cp_host | ccb_provider_support | 数字运营 | 托管电力及计算用量 | 按场址实测电力、实际平台同窗任务和总计算驱动量 | 按同一服务相容用量分配平台电力，覆盖实际使用的所有福利、未产出和例行工作负荷。报告外部供应商画像与本范围分界。 | kWh | 匹配供方使用及场址计量期 | 截至首次发放的专用及共享数字作业 | 经核验托管方，独立界定网络范围 | 每参考流 | 实测托管覆盖、计算驱动及共享服务全部案件 |
| cp_assets | ccb_provider_support | 相关资本 | 提供方资产及全寿命使用台账 | 经核验资产物量、实体边界、可用寿命、案件或批次活动及相容全寿命用量 | 按同一单位测量研究任务和全寿命使用方相容的占用、印制量或设备用量，识别供应商服务已覆盖资产。 | 按行使用件或 m2 | 资产盘点周期和实际使用证据 | 完整使用寿命和研究实际作业份额 | CRA、PSPC 及其他相关资产 | 每参考流 | 物理清单、有凭证的寿命及供应商重叠核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_approved_first_issues | 具有可关联首次发放记录的合资格领取人及其获批 CCB 待遇 | 对每组领取人及其新核准的待遇记录，查明有权威凭证的最早有效发放。首次有效发放落在结算期内的计入 N。共同监护双方分别获批时，逐案核对并统计。原领取人的既有待遇变更记为待遇维护。保留官方指令、实际电子发放或支票交寄记录、操作日期和发放途径。确认某次发放作废后，按相应结算期重算，仅对经核实的最早有效发放计一次。 | cp_application、cp_approval、cp_batch 和 cp_release | 首次发放家庭案件，件 | oag-ccb-report-4, cra-ccb-payment, canada-income-tax-act-eligible-individual, canada-income-tax-act-shared-custody-payment |
| provider_batch_share | 实测混合批次或供方池 | F_case = F_pool × D_case / D_all。先分开可物理区分的电子与实体途径及分区办公或生产作业。相容 D_all 必须大于零，纳入同池无产出、例行及范围外工作。记录池中未分配或不确定物量，不按福利款或路径百分比分配。 | 相容时段的 cp_batch、cp_issue_media、cp_operations 和 cp_host | 按各自实物单位分配的实际交换 | oag-ccb-report-4, eu-pef-2021, itu-l1410-2024 |
| derive_print_mass | 计划实际纸料及废品 | 使用实际质量，或实际纸张数乘以实测每页面积 m2 和有凭据的定量 g/m2，再除以 1000。区分物料及实称废品，求和前核对供应商画像覆盖。 | cp_cra_notice 和 cp_issue_media | 限定范围内纸张质量，kg | oag-ccb-report-4, eu-pef-2021 |
| asset_service_share | 办理与发放资本 | C_case = C_asset × U_case / U_life。两类使用量基准相同，U_life 含全部实际或有证用量且大于零。分别明确实际部门或公司资产归属及印制服务清单覆盖。 | cp_assets 和匹配的资产清单 | 按资产自身单位的可归属数量 | eu-pef-2021, itu-l1410-2024 |
| closed_cohort_normalization | 已结算合格个案组 | 将合格个案组匹配供方所有直接关联及分配实物量合计，仅除以正 N 一次。N = 0 时报告实际绝对工作量，不给单位结果。明确结清或结转未发放案件及前期作业，核对供给、合格分子之外工作及未分配余额。 | 匹配 cp_application、cp_release 和可归属供应商清单 | 每件合格首笔发放的实际物量 | oag-ccb-report-4, eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| trace_first_family_issue | 资格、发放方及发放 | 核对去标识化领取人与初始待遇记录之间的关联，并与核准记录及权威发放或交寄凭证对账。共同监护时，逐一核对领取人的个案历史，区分新核准待遇与已在发放的待遇变更。按发放方记录核实日期及实际途径。 | 去标识化的领取人与待遇关联凭证、权威日期及状态记录 |
| provider_work_and_disjoint_scope | CRA、PSPC 和供应商工作或物料行 | 采用实际作业、渠道、能源及清单边界凭证。历时单列，将发放前处理与发放后风险工作区分。披露不可分离或未知交换范围，并验证分配合计。 | 批次及供方对账、场所凭证及重叠检查记录 |
| applicability_of_period_evidence | 审计及服务指标适用性 | 按真实历史或当前期间分别保留批准、发放、处理及收件时钟。仅从实测活动推得实际用量，申请时效百分比或历史汇总不能定义单位分母。 | 有版本的规则及实际过程台账 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| eligible_first_release_only | 参考产品 | 缺少可核实的合格领取人与新获批 CCB 待遇记录配对、有日期的核准或发放方首次有效发放凭证时，拒绝计为产出。共同监护时逐一核对各领取人的待遇记录。拒绝仅以儿童或家庭为键，以及将既有待遇更新、计划汇总、后续分期、重复件、发放失败或未实际发放的通知计为产出。 | canada-income-tax-act-eligible-individual, canada-income-tax-act-shared-custody-payment, oag-ccb-report-4, cra-ccb-payment |
| physical_cf_reconciliation | 全使用实物清单及供方范围 | N 不为正数、全使用分母不相容或供方记录未分开时，拒绝每件结果。拒绝重复计入清单与供应商阶段，也拒绝以金额或历时作为实物交换量。 | eu-pef-2021, itu-l1410-2024 |
| scope_and_privacy | 计划、期间及案件证据 | 初始行政清单若纳入发放后的风险验证、缺少去标识个案组或实际途径凭证，或公开个人个案细节，则予拒绝。申请服务汇总统计仅用于说明计划背景。 | oag-ccb-report-4, cra-ccb-service-standards |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在较大范围的加拿大儿童福利金研究中，将逐个待遇记录的清单作为公共行政投入，或比较资格、申请途径及发放机构覆盖相当且经核实的加拿大税务局首发案组。 |
| allowed_use | 加拿大 CRA 具体家庭新案件首次批准与发放，含实际合作办理与发放方环节。 |
| excluded_use | 其他家庭福利、全部申请处理量、后续待遇和周期、金额转移、托儿及个人收讫估算。 |
| required_metadata | 计划和日期范围、领取人与待遇之间可核对的去标识化关联、实际途径、首笔发放凭证、供方和批次范围、资产与资源覆盖。 |
| required_quality_disclosure | 来源及汇总、阶段与分支不确定性、产出与未产出案件对账、实际实物范围和未解决资产或负荷。 |
| update_trigger | 资格办理途径、发放方和发放凭证、实物产能或数据、合作方或邮寄服务界限发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| oag-ccb-report-4 | official_guidance | https://open.canada.ca/data/dataset/3425acd7-dc78-4e42-a7ef-c8e6f669e7ed/resource/c74f6f4c-abc0-409b-a5cb-7d6badae173c/download/parl_oag_202102_04_e.pdf | 第 4 号审计报告，PDF 第 9–10、12–16 和 18 页，第 4.17–4.19、4.28、4.30、4.34–4.36 段及图表 4.2，并参见第 4.43–4.47 和 4.55–4.57 段。实证申请路径、监护变更与核实、首次付款、发放后风险验证及 CRA 至 PSPC 流程。 |
| canada-income-tax-act-eligible-individual | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.6.html | 加拿大《所得税法》第 122.6 条，界定合资格个人和共同监护家长。应核实研究期适用的条款。 |
| canada-income-tax-act-shared-custody-payment | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/I-3.3/section-122.61.html | 加拿大《所得税法》第 122.61(1.1) 款，规定共同监护情况下合资格个人的 CCB 计算方式。各项核准和首次实际发放按对应领取人的待遇记录关联。 |
| cra-ccb-payment | official_guidance | https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit/payment-dates.html | 公开首笔付款、直接存款及进度查询指引。以研究期官方记录证明实际途径及适用性。 |
| cra-ccb-service-standards | official_guidance | https://www.canada.ca/en/revenue-agency/services/about-canada-revenue-agency-cra/service-standards-cra/service-standards-2025-26.html | 2025–26 财年数字和纸质福利申请标准，期限涉及发出通知及适用时付款。统计申请处理结果，包括未付款结果。 |
| cra-ccb-audit-response | official_guidance | https://www.canada.ca/en/revenue-agency/corporate/about-canada-revenue-agency-cra/transparency-proactive-disclosure-canada-revenue-agency/disclosure-briefing-binders-parliamentary-appearances/standing-committee-public-accounts-2021-05-04.html | 议会历史简报中的加拿大儿童福利金、申请合作关系及机构对审计的回应。 |
| oag-ccb-summary | official_guidance | https://www.canada.ca/en/auditor-general/our-work/audit-reports/parl-oag-202102-04-e.html | 2021 年独立审计概要、实际行政办理及首笔付款的政策意义。 |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 联合国 CPC 3.0 解释说明第 498 页，家庭和儿童津贴计划。 |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 附件一第 4.4.3、4.4.4 和 4.5 节，物流、资本品覆盖及物理分配。 |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 第 7.1.5、7.2.3.5 和 7.3.3.9 节，信息通信服务范围、计量及使用分配。 |
