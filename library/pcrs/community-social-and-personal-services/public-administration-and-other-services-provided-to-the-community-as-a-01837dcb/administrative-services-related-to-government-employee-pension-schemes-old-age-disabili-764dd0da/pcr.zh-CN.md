---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 加拿大服务局老年保障基本养老金首笔支付行政

## 1. 范围与适用性

本 PCR 衡量由加拿大服务局办理，在一个新成立且合资格的老年保障（OAS）基本养老金待遇谱系中首次成功执行支付的联邦公共行政服务。该项服务属于 CPC 3.0 子类 91320。产品是首笔付款的行政交付，支付资金和受益方消费在清单范围之外。

加拿大就业及社会发展部（ESDC）部门结果报告显示，2025–26 财年基本 OAS 待遇在待遇生效首月内已支付的比例为 73.0%，这是与目标分开报告的实际指标。它说明确有支付服务，但无法给出符合本 PCR 的事件件数、各阶段资源用量，或任何个人的资格、生效日期或收讫。早期 OAS 第一阶段评估的 2016–17 财年新养老金受益人指标以待遇首月为口径；对于迟提交申请，则按收到申请起算的时段计算。两份报告仅按各自历史口径使用。相对于目标的首次支付时效不决定是否计数。迟于首月但已经成功执行的合资格基本养老金首笔支付可以纳入。

加拿大法律及加拿大服务局指引区分主动申请、免除申请要求的自动登记及另外通知的资格决定。各研究核实实际接收、资格、决定和支付路径。登记或决定函、已批准待遇、支付日程或仅有批次指令均不能证明成功执行。排除保障收入补助金（GIS）、生活津贴、缴费型加拿大养老金计划（CPP）待遇、其他养老或伤残计划、无关税务服务、后续 OAS 常规支付及首笔成功支付关口后的个案服务工作，但可单独采用后续证据核验首次尝试的有效性。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-employee-pension-schemes-old-age-disabili-764dd0da |
| classification_refs | CPC 3.0 91320，较窄范围 |
| covered_products | 加拿大服务局就一个合资格新待遇首次成功执行 OAS 基本养老金支付的行政交付。 |
| excluded_products | GIS、生活津贴、CPP、其他养老或伤残计划、定期支付、后续复核或账户服务、私人金融服务和转付金额。 |
| representative_product | 加拿大服务局经核实的合资格 OAS 基本养老金首笔支付行政。 |
| production_route | 经授权的自动登记数据接收或申请受理、实际资格与决定办理、已批准待遇的支付准备和经验证的基本养老金首笔付款执行。 |
| market_state | 新的基本养老金待遇，具有经过独立核对的首次有效付款执行。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 加拿大服务局首次成功执行的 OAS 基本养老金支付行政。 |
| How much | 1 item |
| How well | 将一个合资格新基本养老金待遇谱系、已记录决定或豁免申请，以及合资格的首笔执行支付事件匹配，确认计划分项、渠道及状态。 |
| How long or cycle | 从针对个案有记录的首次授权登记数据接收或主动申请接收开始，至在记录渠道首次有效执行支付。 |
| reference_flow_link | first_basic_oas_payment |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 加拿大服务局首次成功执行的 OAS 基本养老金支付行政 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 办理计划及适用规则时段; 去标识的新基本养老金待遇谱系; 实际登记或申请路径及转换; 资格、决定和生效起始状态; 付款分项及实际执行的支付渠道和状态; 个案组范围及各路径提供方和数据覆盖 |

采用由数据保管人维护的去标识待遇键。前景包仅传播汇总或去标识证据，不记录姓名、个人资格详情、账户数据或转付金额。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| unique_initial_basic_payment | 参考产品 | 首次成功执行的合资格基本养老金支付件数 | item | 每个合资格新待遇谱系计一次。已排程批次、批准函、失败或取消的付款、已知退回或作废的票据和独立后续支付均不另计产出。对同一待遇谱系核对替代及重复交易，只统计最早核实有效的支付。 同一待遇在中断后重新办理或恢复，不会重新起算首笔支付。 |
| case_route_and_medium | 实物工作及支付证据 | 有记录的实际活动和支付渠道 | 阶段、记录日期和清单行规定单位 | 观测实际自动登记、申请、例外活动及不同的电子支付或支票渠道。分别记录计划起始日及实际执行，区分实际发出和个人收讫或兑付。路径或支付记录数量不能固定换算能源、纸张、人员时间或资金。 |
| normalize_measured_cohort | 实际资源和产出 | 每件首笔已完成服务的实物交换量 | 各实物清单行单位每件 | 按同一组大于零的合资格执行件数对不同实质个案量和分配量一次归一。公布的目标或实际时效占比不是产出分母或资源驱动量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 该案授权自动登记数据的有记录接收，或 OAS 基本养老金申请实际接收。 |
| starting_condition_role | 将从接收起的实际计划工作关联同一新待遇谱系。排除无关税务或民事登记数据生成及申请方接收前活动。 |
| product_classification_scope | 截至首次成功执行支付的联邦公共基本养老金个案行政。 |
| recursive_input_rule | 关联接收、决定和执行记录，实际输入才作为市场交换。获授权的邮递、银行处理、公用服务或信息通信供应使用采用一套相容供方数据集，或采用可观察的组成交换。 |
| upstream_dataset_requirement | 匹配计划时期、地理、供给技术、媒介、物理终端或服务商覆盖。燃料或电力、场所、平台、银行及邮递覆盖均只核算一次。 |
| disclosure | 记录时期、规则版本、待遇谱系和基本待遇分项、观察所得的阶段路径及支付状态、已知或未知实物方式、供方覆盖和未定数量，避免公开个人数据。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| intake_and_route | 授权自动登记和实际申请 | 纳入自动资格数据处理、实际通知或豁免申请办理与例外工作。按有记录的纸面或在线渠道纳入接收和实际申请办理。候选自动匹配或计划通知可能转为申请。若确有转换，将两项实际活动关联同一谱系，不增加产出。排除单独产生的税务记录、申请方接收前准备及一般宣传。 | oas-act-canada, service-canada-oas-apply, esdc-oas-phase1 |
| assess_and_prepare | 资格核对及已批准基本养老金支付准备 | 纳入有记录、至首笔基本养老金支付准备的提供方资格审查、复核、修正及授权工作。区分实际自动与工作人员辅助资源活动。个案中确有决定沟通才纳入。排除后续待遇管理、复议服务及无关审查。 | oas-act-canada, service-canada-oas-after-apply, esdc-oas-phase1 |
| successful_dispatch_gate | 实际首次电子支付或实体支票 | 纳入首笔有效基本养老金付款实际出具的提供方工作和委托活动。匹配适用电子支付渠道已确认的执行划付状态，或已正式发行及发出的具备经核对有效状态的支票。仅有排程或生成交易不足为证。最初失败或替代交易未构成有效付款时，保留其工作，在有证据时计首次有效尝试。执行记录不能证明私人收讫。 | oas-act-canada, service-canada-oas-receiving, esdc-results-2025-26 |
| separate_schemes_and_support | 共用支付平台、办公及供应商支持 | 将基本 OAS 与 GIS 及其他排程或合并支付资金区分。同一交易含不同分项时，只匹配一个基本养老金待遇产出，并在共享流程边界归属实际处理量。区分直接作业与已在模型内的平台或供应商覆盖。排除支付数额及受益方下游活动。 | esdc-oas-phase1, esdc-results-2025-26, eu-pef-2021, itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| enrolment_intake | 基本 OAS 授权数据或申请接收 | required | 有计划接收及实际办理路径证据 | 将初始及实际转入其他路径的工作与同一新待遇谱系链接 | 继续办理待遇的一条内部接收案卷 |
| entitlement_review | 加拿大服务局资格决定及支付准备 | required | 实际决定活动及合资格新基本养老金待遇 | 观测可核实个案办理、必要行政核对、决定及实际沟通 | 一份有记录且准备支付的有权基本养老金决定 |
| initial_payment | 基本 OAS 首次支付执行 | required | 合资格待遇谱系有已核对且实际有效的首笔基本养老金支付 | 匹配初次权限、真实支付活动及执行状态 | 一次加拿大服务局首次成功执行的 OAS 基本养老金支付行政 |
| shared_resources | 共用实物、数字及运营支持 | required | 可证明确实支撑合资格活动的机构或提供方资源 | 核算共同办公与平台资源、实物文书、设备及单列的废物 | 每件有效首笔基本养老金支付的归属实物交换 |

内部记录交换追踪个案进展，不构成额外市场服务。只有案卷或组记录确定真实用量和适当技术或服务时方可采用实物卡片。其他有实测的重大交换应逐项记录。

### 过程：基本 OAS 授权数据或申请接收（`enrolment_intake`）

#### 输出

##### 产品流

###### 关联 OAS 接收记录（`linked_oas_intake_record`）

按同一案号转交继续办理待遇的接收记录和任何有凭证的早期尝试或路径转换。

- 选定流：关联 OAS 接收记录
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_intake` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`oas-act-canada`, `service-canada-oas-apply`, `esdc-oas-phase1`

### 过程：加拿大服务局资格决定及支付准备（`entitlement_review`）

#### 输入

##### 产品流

###### 关联 OAS 接收记录（`decision_intake_input`）

将内部记录及实际前期活动关联同一决定，不另计市场服务。

- 选定流：关联 OAS 接收记录
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_intake` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_intake`
- 来源：`oas-act-canada`, `service-canada-oas-apply`, `esdc-oas-phase1`

###### 未涂布办公复印纸（`actual_notice_copy_paper`）

计量范围内通知和记录所用实际纸张。区分复印纸、支票票据纸和供方足迹已代表的纸张。对经核实以 kg 计量的未涂布复印纸使用所列工厂端供应流。需要时仅计一次工厂边界后的配送。其他纸级单独记录。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：质量 / kg
- 数量规则：由 `cp_mail` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_mail`
- 来源：`service-canada-oas-after-apply`, `eu-pef-2021`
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

###### 有权批准的基本 OAS 待遇决定记录（`basic_oas_decision_record`）

完成资格办理后转交经授权的首笔付款准备记录。仅凭决定不能证明支付完成。

- 选定流：有权批准的基本 OAS 待遇决定记录
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_decision` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_decision`
- 来源：`oas-act-canada`, `service-canada-oas-after-apply`

### 过程：基本 OAS 首次支付执行（`initial_payment`）

#### 输入

##### 产品流

###### 有权批准的基本 OAS 待遇决定记录（`first_payment_decision_input`）

将原始授权与实际划付匹配，区分排程、尝试、失败及有效执行。

- 选定流：有权批准的基本 OAS 待遇决定记录
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_decision` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_decision`
- 来源：`oas-act-canada`, `service-canada-oas-receiving`

###### 电子资金划拨处理服务（`actual_transfer_processing`）

仅适用于有记录的实际处理。根据匹配供方范围计量归属用量，不采用划付金额及重计完整供方数据集已含的组成。

- 选定流：电子资金划拨处理服务
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_payment` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_payment`
- 来源：`service-canada-oas-receiving`, `eu-pef-2021`

###### 纸质支票票据（`actual_paper_cheque_form`）

仅在采用实体支票时记录实际票据。区分有效及废弃票据，匹配其供给数据集，避免重复用纸核算。

- 选定流：纸质支票票据
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_mail` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_mail`
- 来源：`service-canada-oas-receiving`, `eu-pef-2021`

#### 输出

##### 产品流

###### 加拿大服务局首次成功执行的 OAS 基本养老金支付行政（`first_basic_oas_payment`）

每个新待遇谱系统计一次经核实首笔已执行的基本养老金支付行政。先核对暂记、重复及撤回状态。

- 选定流：加拿大服务局首次成功执行的 OAS 基本养老金支付行政
- 流属性/单位：数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_payment`
- 来源：`oas-act-canada`, `service-canada-oas-receiving`, `esdc-results-2025-26`

### 过程：共用实物、数字及运营支持（`shared_resources`）

#### 输入

##### 产品流

###### 纸质信封（`scoped_letter_envelope`）

记录有证据的范围内决定通知或支票实际使用信封。排除邮递数据集已包含的制造。

- 选定流：纸质信封
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_mail` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_mail`
- 来源：`service-canada-oas-after-apply`, `service-canada-oas-receiving`, `eu-pef-2021`

###### 信函邮递服务（`documented_letter_dispatch`）

采用有记录的实际信函发出数量，匹配实际服务、印刷品和运输覆盖。仅有自动登记无法证实具体信函发出。

- 选定流：信函邮递服务
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_mail` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_mail`
- 来源：`service-canada-oas-after-apply`, `service-canada-oas-receiving`, `eu-pef-2021`

###### 行政办公室电网电力（`oas_office_grid_electricity`）

采用直接计量或按实物归属的实际办公用电，核对其他计划用途以及任何签约场所或终端覆盖。

- 选定流：行政办公室电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 `cp_premises` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_premises`
- 来源：`eu-pef-2021`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：按实测覆盖办公工作归属于基本老年保障金受理及办件的用电的归属量（kWh），除以为基本老年保障金及其他用户服务的共用办公电表的正值计量余量（kWh）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 办公运营用饮用自来水（`oas_office_water`）

采用实际作业关联的经核实办公用水。共享时采用相容已观测驱动量并排除与设施数据集的重叠。

- 选定流：办公运营用饮用自来水
- 流属性/单位：体积 / m3
- 数量规则：由 `cp_premises` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_premises`
- 来源：`eu-pef-2021`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m3/m3
  - 基准：归属于合格基本老年保障金办公工作的饮用水的归属量（m3），除以覆盖有关办公场所的共用饮用水表的正值计量余量（m3）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 数据中心电网电力（`oas_processing_host_energy`）

按相容全用户驱动量计量或分配实际受理、案件办理和支付作业的托管用电。排除完整托管服务数据集已涵盖的电力。

- 选定流：数据中心电网电力
- 流属性/单位：能量 / kWh
- 数量规则：由 `cp_digital` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：`itu-l1410-2024`, `eu-pef-2021`
- 数量范围：归属用量与上级表计余量核对
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：从有记录的资源池归属于基本老年保障金受理、办件或首次支付的主机用电的归属量（kWh），除以覆盖实际老年保障金和其他工作负荷的共用主机电表的正值计量余量（kWh）。先扣除同一上级表计、同一时段已单独归属的用量。保留其他相容份额及未归属用量，并在计量不确定性内闭合余量平衡。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`itu-l1410-2024`

###### 分组数据传输服务（`oas_measured_network_service`）

计量实际汇总的个案关联传输。采用匹配网络数据集或组成交换之一，并排除与平台及付款供方覆盖的重叠。

- 选定流：分组数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：由 `cp_digital` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：`itu-l1410-2024`, `eu-pef-2021`

###### 笔记本电脑（`oas_notebook_asset`）

按兼容个案及全寿命服务小时归属实际使用端点。与适用供给范围核对制造、替换及退役。

- 选定流：笔记本电脑
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_assets` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`, `eu-pef-2021`

###### 办公建筑（`oas_premises_asset`）

以个案及全寿命相容面积时分配行政建筑非运营清单。排除已有范围内租赁数据集包含的建筑资本。

- 选定流：办公建筑
- 流属性/单位：面积 / m2
- 数量规则：由 `cp_assets` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`eu-pef-2021`

###### 机架式计算服务器（`oas_server_capital`）

仅在相关供方范围及相容全寿命服务时有记录时纳入实际可归属服务器。排除托管平台或支付服务已经包括的资本。

- 选定流：机架式计算服务器
- 流属性/单位：数量 / 件
- 数量规则：由 `cp_assets` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`, `eu-pef-2021`

#### 输出

##### 废物流

###### 分拣出的废办公纸（`oas_waste_office_paper`）

计量范围内实际废纸并匹配已知处理。区分归档记录、邮递票据及后续日常文书销毁。

- 选定流：分拣出的废办公纸
- 流属性/单位：质量 / kg
- 数量规则：由 `cp_mail` 计算每参考流可归属的数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_mail`
- 来源：`eu-pef-2021`
- 数量范围：经核实普通办公纸单张质量的暂定值
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.00422
  - 上限：0.00604
  - 单位：kg/sheet
  - 基准：以有记录的弃置流中已识别普通办公纸的干燥整张等效量计。混合纸级、含水变化、附加物或其他物料应去皮称重，另行核实接收路径。 暂定换算为 0.2159 × 0.2794 m 的面积乘以 70–100 g/m²。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估计（`reasoned_estimate`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| stratify_actual_routes | 接收、决定及支付路径 | 分别识别自动接收、在线申请及纸质或人员辅助工作，例外和转换活动附于同一待遇谱系。测量提供方实际实物工作。支付渠道单独报告，因为电子接收不必然对应电子支付。 | esdc-oas-phase1, service-canada-oas-apply, service-canada-oas-receiving |
| compatible_all_use | 提供方及整体平台运营资源池 | 先直接归属已观察的专属工作量和交换，再分摊剩余池。使相容实物用量匹配全部受益方总用量，包括使用同一资源池的后续 OAS、GIS、CPP、被拒绝及延期案件、其他工作及失败或退回交易的实际工作。披露未解决和开放工作，关联的跨期工作仅结转一次。先分出具体份额，再按首笔支付件数归一。 | esdc-results-2025-26, eu-pef-2021, itu-l1410-2024 |
| split_combined_transactions | 合并发放或共用支付范围 | 即使与其他待遇或补发金额合并划付，仍分别识别基本养老金待遇。按实际供方边界有记录的物理驱动量一次归入直接及共同交易服务。不得按划拨金额分配。若无可靠拆分或匹配资源池依据，则保留未解决余额并披露。 | esdc-oas-phase1, oas-act-canada, eu-pef-2021 |
| matching_lifetime_and_suppliers | 设备、建筑及签约活动 | 可归属设备采用个案工作量占相容全寿命用量比例，办公建筑采用归属面积小时占全寿命可用面积小时比例。对有签约范围的支付、邮递或平台服务，只采用一次经核实完整边界或组成交换。记录寿命、供方覆盖及归属不确定性。 | eu-pef-2021, itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | enrolment_intake | 中间交换 | 案卷台账 | 去标识化待遇键、路径日期及状态、实际人员或系统活动 | 关联获授权的自动数据接收或实际申请收件至同一待遇谱系。逐环节记录重复渠道、转换及工作人员分钟数或可核实的相容系统用量。 | 件 | 每个实际个案事件 | 初始受理至转入审查 | 相关受理作业或系统 | 每参考流 | 路径、待遇键、时段匹配，含未完成工作 |
| cp_decision | entitlement_review | 中间交换 | 决定台账 | 基本分项、豁免或申请决定、生效待遇及实际办理工作量 | 按待遇谱系核对主管方完成的决定并采集审查、中断、去重核验的实际作业。记录可分辨的计划分项及实际使用的信函途径。 | 件 | 每次决定及实际审查的待遇谱系 | 转入审查至决定及交接首笔支付 | 决定团队及有凭证的共用处理 | 每参考流 | 实际状态、日期及分项记录关联 |
| cp_payment | initial_payment | 参考产出及可归属处理 | 已核对支付事件记录 | 待遇键、基本分项、媒介、执行日期、原件和补发状态、实际处理驱动量 | 要求经主管台账验证实际有效电子执行，或验证有效实体支票签发及实际交付寄送。按同一键核对失败、未送出、取消、退回及重发尝试。最早核验有效事件计一次，分别采集外委或自办实际用量，避免覆盖重复。 | 件 | 每个事件及队列结算或核对更新时点 | 截至有效关口或结算时仍未解决 | 加拿大服务局及实际参与的支付供应商 | 每参考流 | 经验证的分项支付及途径记录，剔除个人识别信息 |
| cp_mail | shared_resources | 实体邮寄投入及废弃物 | 物料、寄交及废弃物记录 | 实际印制材料、信封、支票用纸、寄交件数、质量及处置记录 | 关联至对应待遇谱系或办理作业，核对物料库存及称量的废弃物。单独跟踪实际寄交，仅使用真实留存且边界相符的供应商记录，或重量、距离及运输方式证据。 | 按行分别使用 kg 或件 | 逐交易或实测服务期 | 实际关联作业或批次至有效首次发出 | 实际办公室、印制或寄送供应商与废弃物处置边界 | 每参考流 | 库存核对、寄交记录及供应商范围重叠核验 |
| cp_premises | shared_resources | 办公室能源与水 | 场所计量表及使用台账 | 同窗 kWh 和 m3、有测量时记录办公室热交换及边界、全使用与合格使用的物理驱动量 | 分离相符的提供方及计表边界，按分区实测或可证实的占用面积小时及活动驱动量分配，对工作区实际使用方含未产出案件实施对账。 | 按行分别使用 kWh 或 m3 | 具有代表性的匹配计量与占用时段 | 同一时间窗共享运营中的实际个案工作 | 实际提供方的已验证场所分区 | 每参考流 | 计量表读数、场所范围及完整使用记录 |
| cp_digital | shared_resources | 托管资源及网络服务 | 物理计量或供应商用量记录 | kWh、已核实存储或计算活动、字节数及全部相容使用量 | 采集实际计量的托管用电和供应商覆盖范围。用相容的实测资源使用量分别分配，纳入全部使用方含例外。实测字节数除以 1000000000 转换为十进制 GB。使用与实际服务匹配的网络画像。 | 按行分别使用 kWh 或 GB | 与个案活动匹配的监测期 | 实际计算及传输时段 | 彼此区分的托管及网络服务供应商 | 每参考流 | 同窗监测数据、边界及途径身份、全部使用凭证 |
| cp_assets | shared_resources | 可归属的资产服务 | 资产及全寿命用量台账 | 实际资产数量、可支持的服务寿命及配套个案和总用量、供应商重叠 | 关联实际资产使用与相容的服务小时或占用面积小时，纳入全寿命所有使用方。按证据使用使用记录、维护历史或可计量能力排程。明示资产服务不确定性及捆绑清单。 | 按行分别使用件或 m2 | 全寿命和实际用量时间窗 | 资产全寿命并限定实际个案作业 | 实际提供方场所及覆盖设备 | 每参考流 | 资产与全寿命用量可追溯及排除说明 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_basic_count | 合资格基本养老金支付计数 | N 统计唯一的新基本 OAS 待遇谱系，须有权威决定或适用的豁免、有效执行的首笔基本养老金支付证据及关联路径记录。排除无效或重复尝试及任何已知作废或退回的初始支付。后续证据否定已计入的支付时，对原报告窗口核对，采用最早核实有效支付。 | cp_intake、cp_decision 和 cp_payment 中匹配的决定及执行状态和时间精度 | 经核实唯一合资格首笔支付数 N | oas-act-canada, service-canada-oas-receiving, esdc-results-2025-26 |
| remaining_pool_share | 实物或供方运营资源池 k | A_case,k = Q_k × x_case,k / X_all,k。先拆出直接交换数量和匹配活动驱动量。X 代表剩余池全部受益者观测所得的相容正用量，包括无产出或范围外个案。匹配供方和时间边界。驱动不配套或缺失时保留未确定资源池余额。 | cp_premises、cp_digital 和 cp_payment 的运营及供方总量和匹配活动份额 | 归属 kWh、GB 或实际服务数量 | eu-pef-2021, itu-l1410-2024 |
| paper_exchange | 实测纸质信函和支票 | 采用实际材料称重，或按实际张数乘已测单张面积 m2 再乘有据的克重 g/m2 除以 1000。分别计量信封和独立印制票据，并核对留存纸张、库存和收集的废物。 | cp_mail、实际印刷材料及派送证据 | 实际用纸及归属邮递交换量 | eu-pef-2021, service-canada-oas-receiving |
| case_asset_share | 相关机构资本 | C_case = C_asset × U_case / U_life。采用单位和边界相容的实测或有依据的个案用量与大于零的全寿命用量。行政服务已经覆盖的设备仅在该服务内归属。 | cp_assets 的资产实物范围和有记录的相容全寿命使用依据 | 每件研究个案的实物资产量 | eu-pef-2021, itu-l1410-2024 |
| one_time_cohort_normalization | 范围内实测资源 | 将同一合资格完成个案组的不同实际及归属实物输入、输出求和，N 大于零时除以 N 一次。N = 0 时可以报告绝对工作量。未获批准、作废或未确定活动不在合资格计数，保留继续办理个案余额。 | 关联供方及个案清单及匹配已执行个案组 | 每件合资格首笔支付行政的实物清单行单位 | esdc-results-2025-26, eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| verify_valid_component | 资格、基本养老金及初次执行 | 匹配新合资格待遇、实际路径及经核对首笔有效基本养老金支出。可靠区分同时处理的其他政府待遇和后续支付记录。不得使用公开总体指标进行个人层面的确认。 | 去标识接收、决定及支付证据，含准确分项、有日期的状态及事件关联 |
| physical_channel_evidence | 人工及数字工作和实际付款媒介 | 记录实际工作流组合及供方边界。有登记通知、付款日程、计划流程声明或准备记录均不能证明付款成功或实物用量。 | 源端办理记录或经核实的汇总活动、供方账单或不含个人数据的用量 |
| reconciled_user_pools | 运营资源与资本 | 核对同基准的全用户、路径与待遇谱系关联、各周期窗口及失败不确定工作。识别证据精度、不确定性、内含供给边界及实物用量缺口。 | 全用量核对和具有代表性资本寿命证据，含计划标记及对账 |

## 9. 验证规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| qualifying_basic_service | 参考产品 | 合格的新基本养老金待遇缺少按实际途径首次成功付款的关联凭证时，拒绝计为产出。付款含其他项目时，基本待遇仅计一次。通知、批准、无效交易、续付、重复发放或撤回但未有效重发均不得计为产出。 | oas-act-canada, service-canada-oas-after-apply, service-canada-oas-receiving |
| measured_not_monetary | 实物清单与公开背景 | 清单量缺少与实有途径匹配的供应商或过程实物凭证，或采用福利金额、价格或公布的首月服务绩效代替实物量时，拒绝该数量。公开清单排除其他计划及个人标识。 | service-canada-oas-receiving, esdc-results-2025-26, eu-pef-2021 |
| complete_use_basis | 资源池及单位足迹 | N 不为正数、实物驱动量未覆盖全体使用者，或无产出及未归属余额未经核对时，拒绝每件结果。拒绝重复计入重叠的政府和供应商阶段。 | eu-pef-2021, itu-l1410-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在较大范围的新办老年保障基本养老金研究中，将每笔付款的清单作为行政投入，或比较个案途径及供方覆盖范围相当且经核实的加拿大服务局首笔付款案组。 |
| allowed_use | 在声明的联邦及时间边界内，建模实测的新基本 OAS 待遇处理至首次有效执行。 |
| excluded_use | 待遇金额或时间建议、社会保障资格预测、周期性养老金给付、其他计划或金额转付足迹。 |
| required_metadata | 非敏感待遇谱系、计划及规则、接收路径、决定状态与支付凭证、供方及个案组范围、实际物量与供方覆盖。 |
| required_quality_disclosure | 个案路径不确定性及跨期变化、失败或未确定事件、边界内分配、资本假设、重叠或遗漏。 |
| update_trigger | 法定流程、服务交付架构、初次实际支付证据或数据、技术及实物分配规则变更。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 联合国 CPC 3.0 解释说明，第 497–498 页，91320 子类公共行政范围。 |
| oas-act-canada | standard | https://laws-lois.justice.gc.ca/eng/acts/O-9/FullText.html | 《老年保障法》第一部分第 5 和 8 条，申请豁免及开始支付。 |
| service-canada-oas-apply | official_guidance | https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/apply.html | 加拿大服务局关于自动登记及实际网上或纸质申请路径的指引。 |
| service-canada-oas-after-apply | official_guidance | https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/after-apply.html | 申请处理及决定通知内容，包括首笔付款计划日期。 |
| service-canada-oas-receiving | official_guidance | https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/while-receiving.html | 领取养老金章节，包括直接存款及支票行政途径。 |
| esdc-results-2025-26 | official_guidance | https://www.canada.ca/en/employment-social-development/corporate/reports/departmental-results/2025-2026.html | 2025–26 财年基本 OAS 待遇首月支付实际服务指标及其报告限制。 |
| esdc-oas-phase1 | official_guidance | https://www.canada.ca/en/employment-social-development/corporate/reports/evaluations/oas-program-phase-01.html | 第一阶段评估第 6.1–6.2 节及表 5，历史登记、申请及逾期申请时效口径。 |
| eu-pef-2021 | method_factor | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 附件一第 4.4.3、4.4.4 和 4.5 节，物理物流、资本及分配依据。 |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410 第 7.1.5、7.2.3.5 和 7.3.3.9 节，信息通信服务、用量及全寿命分配。 |
