---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-unemployment-compensation-benefit-schemes
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 加州普通州失业保险首笔给付行政服务

## 1. 范围与适用性

本 PCR 涵盖加州就业发展部（EDD）办理一件普通州失业保险（UI）申请，截至实际签发该待遇年度首个可补偿周的首笔向申请人支付的正额给付。始于 EDD 首次正式接收关联申请。纳入实际收件审查、必要通知和事实核查、首个相关周的认证、裁定、批准和签发。仅建模 EDD 及有据受托行政供方。按所选电子付款渠道核验实际放款，邮寄支票则核验实际寄出；待办理指令、资格裁定、仅打印支票或计划批次须分列。

按 ETA 9050 首个可补偿周逻辑识别参考周。首个可补偿周始终未付款时，首次实际付款可能属于续领周。加州通常要求一个无给付等待周，可与一个应付周一并认证。拒绝、申诉、延后签发、多周合批或重新开启申请均沿用原案键。裁决被推翻使参考周成为可付款周，且首笔正额给付确有实证时，将实际关联的 EDD 签发前返工计在原案。统计口径内的全额冲抵、截留等情形分列。完全冲抵或截留且未实际向申请人发放正额款项时，本 PCR 产出为零。

EDD 2026 年 5 月 UI 基金预测 PDF 第 7 页表 2 报告 2024 公历年首笔付款 1,014,774 笔。新申请和获补偿周数分列，表注 (a) 限定的是新申请。表 2 汇总及后列数值均不能确定本 PCR 更窄的正额给付群、人数、付款渠道比例或实物行政量。联邦手册定义统计规则，EDD 第 5、6 步指南描述各自版本的认证和付款选择。开展研究时按实际期间与所用渠道匹配个案记录。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-unemployment-compensation-benefit-schemes |
| classification_refs | CPC 3.0 91330 失业补偿待遇计划行政服务（较窄范围） |
| covered_products | 加州 EDD 普通州法失业保险行政，至首个可补偿周首次合格正额签发 |
| excluded_products | 联邦雇员和退役军人失业补偿、联邦扩展或灾害计划、工时共享、培训与职业服务、仅有资格处理的个案、伤残保险和带薪家事假、独立申诉裁判机构、后续给付、重发、个人银行消费及转移金额 |
| representative_product | 加州普通州失业保险首个可补偿周首笔正额给付行政服务 |
| production_route | EDD 个案接收与通知、认证和周待遇裁定、获准给付执行及同期签发凭证 |
| market_state | 普通公共失业保险首付行政在有据正额签发时完成 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 办理一件加州普通州失业保险个案，并签发首个可补偿周的首笔正额申请人给付 |
| How much | 一个独立合格且关联首次合格正额签发的申请人待遇年度个案 |
| How well | 核实州计划、待遇年度案系、适用个案凭证认定的首个可补偿周、该周首次实际发出的正额款及实际渠道的签发执行 |
| How long or cycle | 首次官方接收申请至实际首次合格签发并形成同期执行记录 |
| reference_flow_link | `first_regular_ui_payment_issue` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 加州普通州失业保险首个可补偿周首笔正额给付行政服务 |
| 参考流属性 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 加州普通州失业保险计划及个案分层; 去标识申请人待遇年度键; 关联官方初次申请及适用认证; 有据等待周与首个可补偿周状态; 关联批准及该周正额发放状态; 实际渠道和执行日期; 适用时批次、冲抵、延发或更正状态; 声明案组及申请阶段覆盖; 实际供方阶段及分配完整性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| benefit_year_first_issue | 一笔合格首付 | 独立申请人待遇年度个案数 | item | 按有据首个可补偿周首笔实际正额签发计数，每个独立合格待遇年度个案至多一件。申请接收、电子或书面认证、裁定、无给付等待周、未执行签发、未发正额款的完全冲抵及后续续领付款均不加计。 |
| linked_payment_weeks | 合批或延后签发凭证 | 关联待遇周与签发事件 | item | 采用个案认定的具体周末周期，将正额发放与该周匹配。区分采集、裁定、签发日期和支票寄发日。合批涵盖多周且包含该案真正合格首发时只产出一件。每周、每份通知、更正或电子结算条目都不单计行政产品。 |
| physical_workload_basis | 行政执行与资源 | 实际实物量及分阶段工作量 | row unit | 采用实际个案作业次数或作业时间、纸张及寄件量、场所电表或面积时间、供方工作负荷和设备阶段。净正额状态作为闸点凭证。付款额、待遇金额或申请人等待时间均非实物流或分配基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | EDD 首次正式收到发起该待遇年度个案的关联加州普通失业保险申请。 |
| starting_condition_role | 开始实际政府计划办理。申请人初始准备及雇主自身运营在所代表生产者之外，仅作为佐证来源。 |
| product_classification_scope | 属于 CPC 3.0 91330 公共行政。使用较窄的加州普通州失业保险首次签发范围。其他失业计划、福利服务（93530）、患病或暂时失能待遇（91310）和私人行政分开。 |
| recursive_input_rule | 以内部配对记录传递经核实申请卷宗和获准的首周实付指令。仅重用在有据计划及签发期间实际发生的前景过程和分立外供支持。 |
| upstream_dataset_requirement | 场所能源、实际认证与签发途径、文件介质、承运、ICT 及设备服务使用适用区域和期间。另加功能或能源前核对外供覆盖边界。 |
| disclosure | 以去标识记录披露计划、分层、实有个案闸点、日期和渠道类别、物理池及限制。发布清单不载申请人、就业、账户、地址、原始付款档案或内部系统访问数据。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| intake_and_weekly_decision | 申请接收、认证与裁定 | 纳入 EDD 实际接收及记录关联、金额和非金额条件核对、关联周认证、EDD 侧实际联系申请人或雇主、本次首发所需案件通知及裁定。不得假定所有渠道或调查均发生，排除无关雇主或家庭活动、培训与职业服务及独立申诉服务。 | eta-claimant-status, edd-ui-certify, eta-handbook-9050 |
| eligibility_and_population | 计划及申请人待遇年度分层 | 限加州普通州法失业保险。实有且有据由加州承担给付时，将州内和跨州行政分层。适用时保留新申请、追加和过渡状态，同一待遇年度不重复计。排除工时共享、联邦雇员与退役军人失业补偿、其他联邦或临时项目、伤残保险及家事假。不得把表 2 注 (a) 当成首笔付款口径。 | unsd-cpc3-2025, eta-handbook-9050, edd-ui-fund-may2026 |
| actual_release_gate | 正额签发及截止 | 纳入特定渠道 EDD 办理、有据授权供方交接及所认定周的首次电子放款或支票实际寄发。单纯批准、仅打印未寄的支票及放款前失败保持待查。同一参考周恢复或获确认且其后首次实发时仍归原案。个人银行使用、取款、发行后派送追踪、事后更正或追缴、有效签发后重发和后续待遇办理在界外。 | eta-handbook-9050, edd-ui-first-payment, eta-claimant-status |
| provider_only_resources | 界内实物支持及款项金额 | 仅按真实作业纳入有据的界内工作人员侧通信、授权支付执行、供方及办公支持。按证据建模互斥供方阶段。待遇转移、工资、税收、个人反复取款或无关基金管理不计前景实物量。 | edd-ui-fund-may2026, edd-ui-first-payment, eu-pef-2021, itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| receive_ui_claim | 普通失业保险正式收件及个案关联 | required | EDD 实际收件且关联加州普通州失业保险待遇年度申请 | 登记初始申请及经证案系并关联收件作业 | 一份关联失业保险申请案卷 |
| certify_and_determine_ui | 首个可补偿周认证与付款决定 | required | 具有经证计划、周期状态的申请及关联认证 | 核对资格、实际通知和首周处理并批准有据正额签发 | 一份获准首周实付指令案卷 |
| execute_first_ui_issue | EDD 首笔有据实际给付签发 | required | 首个可补偿周的实有渠道及已核实正额签发执行 | 核对待遇周关联、执行或收到签发凭证，区分首次放款与重复件 | 一次合格首次签发 |
| first_ui_issue_support | 实测个案办理、供方及行政办公支持 | required | 首发前或首发时真实可归属工作负荷，且阶段和边界已知 | 归属实际文档、寄发、签发、办公和 ICT 各分立实物流 | 每参考签发件可归属实物资源 |

两份内部案卷传递按同一案系及适用版本匹配，在合并清单中抵销。视真实渠道填写条件性实物流。分别保留支票耗材和交邮、电子执行、活动和资产，不以所有途径同时发生为前提。

### 过程：普通失业保险正式收件及个案关联（`receive_ui_claim`）

#### 输入

#### 输出

##### 产品流

###### 关联普通州失业保险申请案卷 （`linked_regular_ui_claim`）

将已核待遇年度案系及实际初始收件传递一次。补充文档作为同案修订。

- 选定流：关联普通州失业保险申请案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_intake` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`eta-claimant-status`, `edd-ui-certify`

### 过程：首个可补偿周认证与付款决定（`certify_and_determine_ui`）

#### 输入

##### 产品流

###### 关联普通州失业保险申请案卷 （`received_regular_ui_claim`）

匹配收件产出的原始匿名案卷及版本，不重复计提交副本。

- 选定流：关联普通州失业保险申请案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_intake` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`eta-claimant-status`, `edd-ui-certify`

#### 输出

##### 产品流

###### 获准首个可补偿周付款指令案卷 （`authorized_first_week_instruction`）

在有据时关联管理该案首笔正额签发的适用认证、等待状态、裁定及批准。

- 选定流：获准首个可补偿周付款指令案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_cert` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_cert`
- 来源：`eta-handbook-9050`, `edd-ui-certify`

### 过程：EDD 首笔有据实际给付签发（`execute_first_ui_issue`）

#### 输入

##### 产品流

###### 获准首个可补偿周付款指令案卷 （`received_first_week_instruction`）

本内部输入与相同批准及参考待遇周匹配。签发前更正替代原指令，不新计个案。

- 选定流：获准首个可补偿周付款指令案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_cert` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_cert`
- 来源：`eta-handbook-9050`, `edd-ui-certify`

#### 输出

##### 产品流

###### 加州普通州失业保险首个可补偿周首笔正额给付行政服务 （`first_regular_ui_payment_issue`）

行政参考件记录 EDD 或授权供方就首个可补偿周实际发出的首次合格正额给付。每个经证待遇年度个案计一次。付款额仅作闸点凭证。

- 选定流：加州普通州失业保险首个可补偿周首笔正额给付行政服务
- 流属性/单位：数量 / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_issue`
- 来源：`eta-handbook-9050`, `edd-ui-first-payment`, `edd-ui-fund-may2026`

### 过程：实测个案办理、供方及行政办公支持（`first_ui_issue_support`）

#### 输入

##### 产品流

###### 受托直接存款签发交易 （`first_issue_direct_deposit_service`）

计量 EDD 受托直接存款签发渠道的实际交易或实测作业。仅计至约定签发节点的服务，区分签发后作业。

- 选定流：受托直接存款签发交易
- 流属性/单位：数量 / transaction
- 数量规则：按 `cp_rail` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_rail`
- 来源：`edd-ui-first-payment`, `eu-pef-2021`

###### 受托预付卡入账交易 （`first_issue_debit_credit_service`）

仅当实有首付款使用预付卡渠道且可认定关联个案入账办理时纳入。作为计划存量邮寄的卡及个人补卡另属不同事件。

- 选定流：受托预付卡入账交易
- 流属性/单位：数量 / transaction
- 数量规则：按 `cp_rail` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_rail`
- 来源：`edd-ui-first-payment`, `eu-pef-2021`

###### 申请通知用未涂布信纸规格办公纸 （`notice_office_paper`）

实录界内纸质通知和表单的领用页张、打印批次或经核可用直计。实有误印入材料平衡。

- 选定流：申请通知用未涂布信纸规格办公纸
- 流属性/单位：数量 / 张
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-ui-certify`, `eu-pef-2021`

###### 空白支票表单耗材 （`issued_check_stock`）

实测支票途径实际耗用的支票纸或互斥外供表单。作废票纸纳入材料核对，不产生已签发给付个案。

- 选定流：空白支票表单耗材
- 流属性/单位：数量 / 张
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-ui-first-payment`, `eu-pef-2021`

###### 纸质信封 （`case_postage_envelope`）

采用行政通知、EDD 提供的有据申请人回函材料或已签发支票所用实有信封。区分 EDD 供封与邮寄供方打包。

- 选定流：纸质信封
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-ui-certify`, `edd-ui-first-payment`, `eu-pef-2021`

###### 打印通知或支票的黑色干墨粉 （`admin_printer_toner`）

用实测库存变化或设备数据及可比打印作业归属实际耗用墨粉。供方已覆盖耗材不重复计。

- 选定流：打印通知或支票的黑色干墨粉
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`edd-ui-certify`, `eu-pef-2021`
- 数量范围：黑白印面黑色干墨粉耗量暂定筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：2e-05
  - 上限：0.0002
  - 单位：kg/impression
  - 基准：每个接近硒鼓额定覆盖率的普通办公黑白文本实际印面。暂按净干墨粉 60–200 g 除以 1,000–3,000 印面计算。核实所用设备净耗量和产量，排除硒鼓外壳；重印与已交付页分别记录。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

###### 实际行政函件交邮服务 （`notice_letter_dispatch`）

实测首发前个案函件或首张支票实际交邮，排除后续个案邮寄和界外追踪领取。独立服务单位与供方覆盖范围匹配。

- 选定流：实际行政函件交邮服务
- 流属性/单位：数量 / dispatch
- 数量规则：按 `cp_post` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_post`
- 来源：`edd-ui-certify`, `edd-ui-first-payment`, `eu-pef-2021`

###### 外购文档扫描服务 （`admin_record_scan`）

采用外供实际交付的个案接收或认证扫描分页。已计入其他量的内制分页排除。

- 选定流：外购文档扫描服务
- 流属性/单位：数量 / 页
- 数量规则：按 `cp_post` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_post`
- 来源：`edd-ui-certify`, `eta-claimant-status`, `eu-pef-2021`

###### 个案行政用表计电网电力 （`edd_admin_grid_electricity`）

用相关期间实有 EDD 行政表计负荷或有据实物工作负荷份额。供方打包能源不纳入办公表计份额。

- 选定流：个案行政用表计电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_facility` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`eu-pef-2021`, `itu-l1410-2024`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：归属于核实的合格申请处理工作的办公用电的归属量（kWh），除以匹配合格首发队列及其他同表用途的EDD办公电表的正值计量余量（kWh）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 实际申请及签发记录用托管算力 （`first_issue_case_hosted_compute`）

外部算力与计划或支付服务分立时建模合格阶段实测供应商算力。说明已覆盖供方硬件及能源阶段。

- 选定流：实际申请及签发记录用托管算力
- 流属性/单位：算力时间 / vCPU·h
- 数量规则：按 `cp_ict` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`eta-claimant-status`, `itu-l1410-2024`
- 数量范围：托管计算工作负荷核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：vCPU·h/vCPU·h
  - 基准：以截至 EDD 常规失业保险首次发放的办件工作记录的 vCPU·h 除以同一供应商计费资源池和时段中独立记录的正值全用户 vCPU·h，统一采用执行量或预留量定义。排除另行计量的资源池，并核对其他工作负荷及未归属余量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`itu-l1410-2024`

###### 截至签发闸点的托管个案存储 （`first_issue_case_hosted_storage`）

按界内实有占用容量及历时建模申请、认证、签发记录。其后留档不纳入。

- 选定流：截至签发闸点的托管个案存储
- 流属性/单位：存储时间 / GB·h
- 数量规则：按 `cp_ict` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`eta-claimant-status`, `itu-l1410-2024`

###### 实际个案联系使用的固定网络语音服务 （`verification_voice_service`）

按声明渠道归属核验、认证或签发前核查的实测通话。不假定使用电话，也不将其作办理历时。

- 选定流：实际个案联系使用的固定网络语音服务
- 流属性/单位：时长 / min
- 数量规则：按 `cp_ict` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_ict`
- 来源：`edd-ui-certify`, `itu-l1410-2024`

###### 实际个案办理用办公工作站 （`ui_case_office_computer`）

按有据界内工作站实物使用对比全寿命可比作业，适用时分立生产、维护和报废处理。

- 选定流：实际个案办理用办公工作站
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`eu-pef-2021`, `itu-l1410-2024`

###### 个案文档用办公激光打印机 （`ui_cases_office_printer`）

采用该案实际寿命期打印作业份额。供方已核算设备时披露。打印硬件和墨粉分开。

- 选定流：个案文档用办公激光打印机
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`eu-pef-2021`, `itu-l1410-2024`

###### 申请行政使用的办公装修 （`ui_claim_office_fitout`）

识别实有界内占用，以实测全寿命面积时间分配相关装修周期，匹配有据资产清单的阶段。

- 选定流：申请行政使用的办公装修
- 流属性/单位：面积 / m²
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`eu-pef-2021`

#### 输出

##### 废物流

###### 有据送回收的行政废纸 （`ui_case_discarded_paper_recycling`）

采用有据交回收接收方的实际废纸。留存纸、其他处理废纸及去向未决分列，未知处置不得归为回收。

- 选定流：有据送回收的行政废纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`eu-pef-2021`
- 数量范围：经核实普通办公纸单张质量的暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00422
  - 上限：0.00604
  - 单位：kg/sheet
  - 基准：以有记录的弃置流中已识别普通办公纸的干燥整张等效量计。混合纸级、含水变化、附加物或其他物料应去皮称重，另行核实接收路径。 暂定换算为 0.2159 × 0.2794 m 的面积乘以 70–100 g/m²。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

###### 有据送电子废物处理的报废办公工作站 （`ui_case_retired_office_workstation`）

实际报废硬件实测质量仅在该资产处理边界未由外供环节覆盖时归属。

- 选定流：有据送电子废物处理的报废办公工作站
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_assets` 取得每参考流的可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`eu-pef-2021`, `itu-l1410-2024`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_case_and_route | 关联个案作业及授权交接 | 按 EDD 接收、周审查、签发与受托供方角色细分真实范围。有据时直接归属实际作业时长、实交文档、经证交易事件及实际介质耗用。两方同时报告的通话、印件、交邮或供方执行只计一次。物理特点不同时分开纸质、电子与电话途径案组。 | eta-claimant-status, edd-ui-certify, edd-ui-first-payment, eu-pef-2021 |
| physical_pool_causal_shares | 共享行政与供方资源 | 从分立匹配的物理池分配场地、文件、通信及 ICT。池分母包含全部用途，包括其他计划、渠道、待办案，以及具有实物归属凭证的空闲基础负荷。使用有因果关系且可比的活动作业负荷、实测能源或占用面积时间。等价交易因子须证实可比；支付款额、申请人收款历时和待遇金额不是分配因子。 | eu-pef-2021, itu-l1410-2024 |
| no_output_casework_and_bridge | 合格对象、个案版本及跨期衔接 | 采集 EDD 或其受托服务方在同一服务范围内实际办理的无付款结案工作，包括申请被拒、放弃、作废、款项全额冲抵或因其他原因未付款的案件。将可比的无产出办理工作归入有据的同一服务群体，参考件数只按合格的首次实际正额签发计量。仍未办结或未裁定作业留在在办衔接，直至办结或合格确认。迟发首笔仅归属一次前期可追溯作业，保留原待遇年度键及实际签发期间。 | eta-handbook-9050, edd-ui-fund-may2026, eu-pef-2021 |
| asset_and_provider_life | 全用量资产及已披露 ICT 服务 | 每一纳入资产阶段均用实测案用量除以相容全寿命用量，覆盖非失业保险、其他待遇阶段、空闲等全部用户及活动。记录实际处置或有据保持未知的决定。缺少因果物理因子时不以融资或资产价值、共同开放时长替补。设备、场所及供方范围内各分立制造、替换、维护和报废仅计一次。 | eu-pef-2021, itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | receive_ui_claim | 正式申请收件及案系关联 | 去标识收件与个案台账 | 待遇年度键、计划和州责任分层、实有接收渠道及日、签署或接收记录类别、版本、有缺或重复提交、实际作业或用时 | 匹配原始接收及关联续领、恢复和过渡。区分无产出案及实际行政作业。实测 EDD 侧可归属工作。 | item; task-hour | 每个有据事件或可比观察区间 | 首次正式接收至经证案卷移交 | EDD 或实际受托收件服务 | 每参考流 | 官方接收、案系凭证及实测作业 |
| cp_cert | certify_and_determine_ui | 首个关联认证及付款决定 | 认证、资格与授权及个案作业台账 | 待遇年度及周键、实有渠道及日、等待状态、金额和非金额核对、冲抵或拒绝及恢复状态、通知、批准和有据实际作业时长 | 以案证和适用规则确定首个可补偿周。分开合并认证中的应付及不付周。独立外部申诉决定和 EDD 实测签发前返工分立。 | item; task-hour; sheet; min | 每个有据事件或可比观察区间 | 经证接收至适用原付款批准或修订 | EDD 认证与裁定角色及实有确定的合作方 | 每参考流 | 可追溯首周裁定、作业及适用批准 |
| cp_issue | execute_first_ui_issue | 首次实际向申请人正额签发 | 匿名签发台账及实有渠道执行记录 | 待遇年度及周键、获批版本、合付分行、向申请人实际支付正额状态、获准途径及签发日、放款前拒绝或作废、重复及重发状态 | 匹配实际电子放款或支票寄发和获准首周。多周合付时计原始合格首个事件。前次尝试未签发时仅计首个经证实际签发，保留可归属前段作业。个案凭证全部匿名。 | item; task-hour | 每个有据事件或可比观察区间 | 批准至实际合格首发 | EDD 及截至放款的授权签发供方角色 | 每参考流 | 个案、待遇周、签发匹配，实有渠道及去重凭证 |
| cp_rail | first_ui_issue_support | 受托付款执行作业 | 匿名供方执行及范围台账 | 已执行渠道、可归属服务及交易、阶段覆盖、完整供方批次和共享物理池 | 各适用途径采用可证执行交易或实测阶段作业。区分供方服务与公办作业、后续个人业务和未实际执行授权。 | transaction; task-hour | 每个有据事件或可比观察区间 | 实际途径作业至首次执行签发 | 仅 EDD 授权签发服务 | 每参考流 | 实际途径及供方记录，核对重叠与批次范围 |
| cp_media | first_ui_issue_support | 表单、支票纸、信封及材料处置 | 实际材料库存、制作、使用及去向台账 | 纸类、实际张件或实测克重质量、支票票纸、信封、墨粉、留存和未用介质、废弃质量及去向和供方阶段 | 核对实物库存、领用、坏印、留存件及废纸。有据实际外送回收时才计回收；其他废纸和未知去向分开。不按每份认证或付款推定打印。 | sheet; item; kg | 每个有据事件或可比观察区间 | 实有界内耗用及分立可归属处理 | EDD 或另有凭证的印制、履约或处置供方 | 每参考流 | 实际数量、核对及可追溯去向 |
| cp_post | first_ui_issue_support | 实有个案函件、首张支票寄出和扫描 | 交邮和文档服务验收记录 | 实交函件或支票事件、实交扫描页、可归属个案文档类别、服务范围及所含耗材 | 每次交邮或交付文档服务只核对一次 EDD 与供方记录。通知及首张支票交邮限涵盖窗口。排除后续收件、申请人差旅及重复或例行界外邮寄。 | dispatch; page | 每个有据事件或可比观察区间 | 界内准备至实际首发 | EDD、实有承运收件或扫描供方范围 | 每参考流 | 经证交邮或实交页及互斥供方边界 |
| cp_facility | first_ui_issue_support | 行政用电及场占 | 表计及所有用户物理作业记录 | 实有 kWh、场所角色区域期、实测占用面积及时间或合适作业量、完整相关和其他使用及基础负荷 | 有据时按表计角色细分。按相容期间及物理因果分配所有使用与空闲基础负荷，避免通过场地或 ICT 再核同一用电。 | kWh; m²·h; task-hour | 每个有据事件或可比观察区间 | 匹配的表计或有据使用区间 | 实有 EDD 及分立实证行政场所 | 每参考流 | 完整物理作业量及已知供方能源覆盖 |
| cp_ict | first_ui_issue_support | 托管行政及实有通信 | 实测政府或供方负荷记录 | 实测算力小时、占用 GB 及历时、通话分钟、计划角色及期间、完整供方使用和打包能源硬件 | 归属实际分立作业并与相容全用户基准对比。不推定具体安装系统或案均用量。打包电力和硬件不再重复核算。 | vCPU·h; GB·h; min | 每个有据事件或可比观察区间 | 至首发的活动或占用 | 实际地区的 EDD 与获准供方阶段 | 每参考流 | 匹配作业负荷及有据服务范围 |
| cp_assets | first_ui_issue_support | 工作站、打印机、装修及最终处理 | 资产类别、实物使用及报废凭证 | 资产件数或面积、可归属使用或打印量或面积时间、全寿命及所有共用者、实有制造替换和处理覆盖、实录报废重量和去向 | 按设备或建筑阶段使用相容全寿命实物作业量。纳入有据分立替换或处置，防止重复供方或场所数据集中的阶段。未知用量或处置留待核。 | item; m²; kg; use-hour; m²·h | 每个有据事件或可比观察区间 | 实有界内使用及用于分配的完整寿命基准 | EDD 或独立披露资产方 | 每参考流 | 可比全寿命工作量、阶段及处理凭证 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| count_qualified_cases | 独立待遇年度合格首发产出 | N = 声明签发案组中，首个可补偿周首次实际向申请人正额签发且经证的独立合格待遇年度案键件数。同一案归并通知、认证、待遇周分项和签发寄付。日期更早的续领付款、等待周认定、全额冲抵、重复或失败尝试均不给参考件。不得由表 2 推出 N。 | 经证计划及案键、首周记录、授权实际签发凭证 | 合格原始签发件数 | eta-handbook-9050, edd-ui-fund-may2026, edd-ui-first-payment |
| case_cohort_bridge | 期间实物行政量 | 在相容活动范围内逐单位计算：合格闭合案组作业 = 期初在办可归属作业 + 当期实际可归属作业 − 期末在办可归属作业。EDD 或受托服务方办理同一服务范围内无产出结案所耗用的实物量计入该队列分子。将可追溯前段作业只移转一次至其后原合格办结。说明缺口，不分配无关作业或重用已归属量。 | 实物资源、期初期末在办案系及终止状态 | 分单位核对的计划相关量 | eta-handbook-9050, eu-pef-2021 |
| physical_share | 独立共享场所或供方池 | 归属量 = 池总量 × 可归属实测个案作业量 / 该池全部合格及其他使用者的相容作业总量。阶段及空闲基础负荷另有核对凭证。存储为互斥区间实测占用 GB × 界内小时的总和。已验证纸种的千克质量 = 实测张数 × 实证每张平方米面积 × 每平方米克重 / 1000。 | 完整实测池、实际因子单位、匹配地区期间及材料尺寸 | 相容的归属实物流量 | eu-pef-2021, itu-l1410-2024 |
| media_balance_no_double_issue | 印制领用、未用存货及废弃介质 | 匹配介质与期间，未用期初存货 + 实际外部入库 = 未用期末存货 + 净领用 + 披露差额。净领用归为留存、寄出、在用或废弃，避免重复。仅在未用退回件先前已领用且实物退回库存时扣减领用。另记处置路径。实物付款表单和计划款额分立。 | 相同计量基准下的库存与实际耗用介质，含实录废物 | 实物清单及披露材料差额 | edd-ui-certify, edd-ui-first-payment, eu-pef-2021 |
| full_use_stage_share | 制造、装修及处理阶段 | 资产阶段归属量 = 分立阶段量 × 个案实有使用量 / 全寿命相容实物总用量。声明的资产或供方阶段涵盖所有所有人用量，适用时含界外阶段和空闲服务。寿命范围或阶段重叠未解决时不予归一化。 | 实有资产阶段与物理可比全寿命用量 | 无重叠阶段分配量 | eu-pef-2021, itu-l1410-2024 |
| normalize_per_first_issue | 每待遇年度产出实物资源 | 逐一实物流计算每产出量 = （直接核对行政量 + 无重叠分配行政量）/ N。要求 N > 0 和实质物理池完整，识别排除阶段及残余缺口。参考数量固定一件，转移金额仅作受保护的个案凭证。 | 经证正 N 和完整相容的界内单位总量 | 每合格个案一套相容行政清单 | eta-handbook-9050, eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_case_and_week | 完整个案键、首周及签发证据 | 留存原始及版本化给付资格决定、首个可补偿周、有据授权正额实际发放及首个界内事件。拒绝维持或首周关联不成立时，报告的首次实际付款周可能是续领。晚交表单、重新开启和已忽略重复渠道仍按同一待遇年度键核对。 | 匿名案、周、签发链及适用计划分层 |
| quality_physical_measurements | 实物和作业途径 | 分列实有用量、场所渠道和期间、供方范围、实测值、有据零和待核量。官方原件提供可选渠道及汇总数，不确定默认清单量或全渠道比率。不以转移价值或申请人等待历时代替实测工时。 | 可比资源、供方及全用户物理作业记录 |
| quality_full_scope | 研究案组及报告对应 | 逐实物或阶段声明实有行政范围、首个合格案组及个案衔接。表 2 汇总和 ETA 9050 规则按其定义使用。凭证采用抽象索引和脱敏类别，保护个人及原始财务记录。 | 范围核对、外部原件版本及去标识资料来源 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_earliest_compensable_positive | 首个可补偿周和首次实付周 | 核实普通州计划范围、首个可补偿周确有授权正额申请人签发及独立待遇年度键。等待周记载或拒绝未获改判可先于普通续领付款，仍无首个可补偿周签发。不纳入零净额截留或冲抵、无产出案、普通后续给付行政或重发。 | eta-handbook-9050, edd-ui-certify, edd-ui-first-payment |
| validate_release_and_branch | 实有付款渠道和执行凭证 | 将两处内部行政记录与获准的首个可补偿周以及 EDD 或其授权签发方出具的实有渠道正额发放凭证匹配。电子渠道须有已执行发放状态，支票渠道须有实际交寄凭证。仍待执行的指令、被拒交易、仅打印而未寄的支票和重复发放均不得作为已完成签发。跟踪单独委托的活动，后续清算及申请人银行业务列在界外。 | eta-handbook-9050, eta-claimant-status, edd-ui-first-payment |
| validate_public_stats_limits | 实绩及预测统计范围 | 核对 2026 年 5 月表 2 原年份与行：2024 公历年首笔付款 1,014,774 笔，注 (a) 随新申请行。不以该数归一化，也不以后列标预测栏、监管报告数、申请人数、认证数、已补偿周数或支付金额替代。 | edd-ui-fund-may2026, eta-handbook-9050 |
| validate_atomic_and_full_life | 实物量、介质、分摊与无产出作业 | 核查原子单位、存货处置和阶段可归属耗用、池覆盖、寿命分母及已办或在办量与 N 的关系。按实测流与供方范围核查，披露候选身份缺口、州内渠道差异，给付金额及闸点后活动不入清单。 | eu-pef-2021, itu-l1410-2024, edd-ui-first-payment |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在较大范围的加州普通州失业保险研究中，将逐案清单作为公共行政投入，或比较首个可补偿周规则、期间、渠道和签发方范围相当的首次付款案组。 |
| allowed_use | 按相容实有个案范围及逐周签发和供方实证使用 |
| excluded_use | 整个失业保险计划统计、其他待遇计划、培训、个人银行活动或资金转移和后续消费的环境影响 |
| required_metadata | 适用加州计划和个案分层、有据申请—待遇周—首发关联、实际给付渠道、范围及期间、资产与其他供方边界 |
| required_quality_disclosure | 说明排除及无产出状态处理、原子实物数据及供方范围完整性、独立案键与凭证留存、未知非默认实物量 |
| update_trigger | 计划边界、认证验收、首周统计或付款闸点定义、有据主要物理供给途径或重要个案证据发生实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 冻结联合国 CPC 3.0 原 PDF 第 498 页，91330 及排除福利服务。 |
| edd-ui-fund-may2026 | official_guidance | https://edd.ca.gov/siteassets/files/unemployment/pdf/2026-may-ui-fund-forecast.pdf | EDD 2026 年 5 月 UI 基金预测 PDF 第 7 页表 2，2024 公历年实际首笔付款及其他分列事项和注释。不推导逐案或渠道量。 |
| eta-handbook-9050 | official_guidance | https://www.dol.gov/sites/dolgov/files/ETA/handbooks/2017/ETHand401_5th.pdf | 美国劳工部《失业保险报告手册 401》2017 年 7 月，ETA 9050 D–E 节，原 PDF 第 230–232 页（印刷 V-1-228–230）。首个可补偿周、较广口径和实付周区别。 |
| eta-claimant-status | official_guidance | https://www.dol.gov/agencies/eta/ui-modernization/customer-experience/claims-status/implement/claimant-friendly-tool | ETA 官方申请人友好状态实施指南。区分跨角色及系统的初始申请办理与实际周付款状态；仅支持一般文档。 |
| edd-ui-certify | official_guidance | https://edd.ca.gov/en/unemployment/step-5-certify-for-benefits/ | EDD 第 5 步认证指南：申请在认证之前，适用时可在网上、电话或邮寄办理。无具体个案所选渠道的实测。 |
| edd-ui-first-payment | official_guidance | https://edd.ca.gov/en/unemployment/step-6-receive-your-first-payment/ | EDD 第 6 步等待周、待办状态及支付选择。来源快照中的无给付等待周及可选支付方式，不断定个案实有渠道。 |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 欧盟建议 2021/2279 更正版附件 I 第 3.2.1、4.4.4、4.5 节，相容服务分母、资本货品和物理分配。无数值重用。 |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 2024 年 11 月第 7.2.3.5 和 7.3.3.9 节，ICT 寿命与服务供方边界。不规定 EDD 硬件，无数值重用。 |
