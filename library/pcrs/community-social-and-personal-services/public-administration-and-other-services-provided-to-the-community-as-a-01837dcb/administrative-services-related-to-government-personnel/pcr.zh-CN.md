---
pcr_id: pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-personnel
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 加拿大联邦员额冗余员工法定优先权登记首次激活

## 1. 范围与适用性

本 PCR 适用于被正式宣告员额冗余的一名加拿大联邦文职无定期任用员工，其法定优先权的优先权信息管理系统（PIMS）登记经批准首次激活的行政服务。始于原任职机构收到该特定优先权的正式员额冗余声明后开始个案办理。纳入资格确认、适用主管证明、自愿同意、关联登记准备、原任职机构验证及实际有据的激活前加拿大公共服务委员会（PSC）审查。止于经核实登记首次有凭证显示已激活。界内凭证采集事件状态及时点，不保留个人案卷内容。

PSC 说明原任职机构的法定员额冗余优先权依据《公共服务就业法》第 40 条，在其他机构的规章优先权另依《公共服务就业条例》第 5 条。合格优先权独立于 PIMS 产生，先于激活而成立，即使日期相同。本人同意授权办理登记及激活，并不授予法定优先权。正式声明、门户草稿、提交完成件或空缺岗位识别和通知均不是参考产出。同一员额冗余案件产生的两类优先权不能双计为两次首次激活。

PSC 的 CFPPSC_PIMS01 公开 CSV 在 2023–24 财年的员额冗余员工类别列出 15 笔新增优先权及 9 笔任命。PIMS 通用技术说明按优先权数统计新登记，并将其与去重人数区分。另列的公共服务总量数据集 CFPPSC_PIMS02 在结转注释中记载，部分于 3 月下旬收到的登记在新财年开始后激活。用 CSV 数值说明已报告的登记和任命活动。依据 2025 年 4 月 1 日指令核算此较窄路径的首次激活时，采用经核实的个案记录。PSC 较晚年度报告也分列人员调整后报告的员额冗余人数、登记总量和任命总量。采用个案对应版本的实际激活凭证及活动实测。排除军方或加拿大皇家骑警优先权路径、就业保险、实际任命、招聘交付、发薪及裁减编制决定。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.public-administration-and-other-services-provided-to-the-community-as-a-01837dcb.administrative-services-related-to-government-personnel |
| classification_refs | CPC 3.0 91191 政府人员相关行政服务（较窄范围） |
| covered_products | 一名合格联邦文职无定期任用员工的一份首次同意、经核实并激活的 PIMS 员额冗余法定优先权转介行政记录 |
| excluded_products | 建立员额冗余或集体编制决定、仅属规章或其他类别优先权的独立服务、重复或恢复案件、公共失业福利、私人招聘、发薪、激活后岗位匹配、任命及任命核准 |
| representative_product | PIMS 中首次激活的员额冗余法定优先权行政记录 |
| production_route | 正式员额冗余个案接收、适用主管证明及同意、登记完成、原任职机构核实和 PIMS 首次激活 |
| market_state | 首次可用的已激活 PIMS 行政记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为合格联邦文职员工编制并首次激活员额冗余法定优先权的 PIMS 行政记录 |
| How much | 每项合格且可区分的员额冗余法定优先权记录的一次经核实首次激活，以记录计而不计人数或任命 |
| How well | 核实法律优先权依据及适用时的原始截止状态、正式员额冗余通知、原任职机关职权及首份有权签署的主管证明或有据授权例外、同意及首次已激活证据 |
| How long or cycle | 从原任职机构启动有记录正式员额冗余个案至经核实的登记在 PIMS 实际首次激活 |
| reference_flow_link | `first_activated_surplus_priority_record` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | PIMS 中首次激活的员额冗余法定优先权行政记录 |
| 参考流属性 | 数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 计数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 加拿大联邦文职无定期任用及原任职机关; 适用法律权利依据及程序版本; 唯一匿名员额冗余法定优先权个案; 有效声明及法定优先权日期; 适用主管证明或获授权例外; 有据同意及实际登记路径; 原任职机构核实及 PSC 实际角色; 首次激活状态及可核实激活日期; 案组、实测场地及供应方阶段覆盖 |

在数据集元数据、过程或参考流说明中完整声明限定信息。核算证据只用匿名或安全汇总事件信息，不展示个人文档。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| valid_first_activation | 资格、登记及激活节点 | 独立合格的首次激活员额冗余法定优先权登记 | item | 具有相匹配同意、主管证明或授权例外、有效优先权及核实凭证的合格版本首次进入已激活时计一次。匹配特定优先权谱系，不能以个人档案或年度登记数替代。更换表格、续期、变更主管或主导类别、重复通知、空缺岗位识别或后续任命不计。 |
| measure_actual_casework | 资格及激活作业、人员及支持 | 逐阶段实际行政作业和实物量 | 原始记录单位 | 分开法律起点、实际登记、核实及首次激活。保留原任职机构、共享平台及 PSC 支持和合格通知实际分阶段办理及实测作业时间和材料。法定或程序等待天数不等于实测活动，也不以件数推定。 |
| measure_physical_resources | 共用系统、场所运营、材料及资产作业 | 匹配的直接实物量及共用物理基础 | 行单位 | 按阶段采用实测任务工时、占用面积时长、供应方算力或存储、表计、实际介质单位及完整寿命量。关联供应方、活动或地点及区间，不复制个人凭证。共享季度登记总量不是实物分母。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原任职机构首次收到合格无定期任用文职工作人员有据正式员额冗余声明，并由此进入界定的法定优先权记录办理。 |
| starting_condition_role | 开启可区分的适用个案办理。仅计后续接收、核实及可追踪记录办理。编制规划及在先确立员额冗余与法律状态的决定边界分立。 |
| product_classification_scope | CPC 3.0 91191 公共部门人事管理和公务员制度实施。所选产出是正式宣布员额冗余后在 PIMS 办理的原始法定优先权行政，区别公共失业社会保障、外部劳动力市场监管、雇员薪酬和人力服务供应。 |
| recursive_input_rule | 以实录作业将同一匿名优先权和初始核实案卷结转一次。实际机关及受托活动按分阶段供应方证据或互斥前景交换建模。一般任用、薪资或法律记录制作不计；有证界内直接行政使用可计。 |
| upstream_dataset_requirement | 以实际供应方和实际来源地域采用相容电力、场所、信息通信平台及支持、文件介质、设备及实际处理数据集。区分原任职机构及 PSC 角色责任与量化互斥支持。 |
| disclosure | 只提供适于环境核算的安全汇总数量或去标识化事件代号、案件阶段及实物量。报告各来源版本适用性及个案路径，区分激活前文档办理和随后规定的转送。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| formal_surplus_intake | 法律状态及开始个案办理 | 纳入有据接收已有正式声明、核对合格的文职无定期任用及原任职机构法定优先权，及该服务实际发出的逐案优先权书面通知。排除宣布岗位冗余本身、人员压减、申诉及非政府就业监督。兼有军方、皇家骑警或其他类别优先权时不混入。 | unsd-cpc3-2025, canada-psea-section-40, canada-pser-section-5, psc-priority-administration-2025, psc-surplus-priority-guide |
| consented_registration | 主管及合格登记路径 | 纳入适用登记前主管证明或实际有据的授权例外、个案同意办理、机关负责完整登记时的支持，或当事人完成一部分时的关联门户提交。仅据状态凭证核实激活前同意和经授权办理状态。不同意时自行转介属 PIMS 界外；放弃或取消的初始登记可归属行政作业仍须在服务系列核对。 | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, psc-general-priority-guide, psc-priority-program-changes-2018 |
| validation_and_gate | 原任职机构及有据 PSC 激活前角色 | 纳入原任职机构经证实际核实、修订和批准至首次激活状态。PSC 咨询或激活前例外工作仅在直接服务该产出且单独有据时计入。PSC 就后续任命核准要求的权利证明在激活产出界外。指令按登记后计算证明文档转送期限，而员额冗余指南按激活后计算。保持来源措辞分立，采用适用权威版本及实际时点，不以截止日期或转送当作产出。只纳入实际发生的节点前准备或转送，节点后转送另在界外记录。 | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, psc-general-priority-guide |
| support_division | 实录平台、实物及其他共享支持 | 仅纳入原任职机构和 PSC 至首次激活的实际办案和门户处理及可归属行政支持。实际首次激活状态确认与正式匹配、空缺机会通知、后续续期和任命分立。供应方覆盖重叠时不重复数据中心、办公设施、文件递送及原设备阶段。独立下游用人工作、法律状态及薪资或安置产出在界外。 | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| qualify_surplus | 正式员额冗余个案接收及资格确认 | required | 合格现有声明及已标识的员额冗余法定优先权个案 | 关联法律有效状态及合格任用与独立原任职机构记录 | 一份经核实的员额冗余法定优先权接收案卷 |
| prepare_registration | 主管证明、同意及 PIMS 登记准备 | required | 实际原任职机构办理或关联门户部分登记路径 | 取得适用主管证明及合适关联同意凭证，核对提交版本 | 一份关联且已获同意的员额冗余法定优先权登记材料 |
| validate_activation | 核实、批准及首次确认激活 | required | 合格且核实并同意的登记有实际首次激活记录 | 核实关联记录及实际批准；归属任何可追踪 PSC 激活前作业 | 一份首次激活的员额冗余法定优先权行政记录 |
| case_support | 原任职机构及 PSC 运营和供应支持 | required | 可归属首次激活边界的实录支持 | 跨角色核对实物场所、数字、材料、资产及交通阶段 | 每笔首次激活记录的一组实测交换 |

两对内部案卷交接追溯同一合格初次登记路径。仅在实证实际发生且重要时采用清单行。其他重大实录材料、能源、设备、服务或处理须分别作为原子交换，并采用实测用量及互斥供应阶段。

### 过程：正式员额冗余个案接收及资格确认（`qualify_surplus`）

#### 输出

##### 产品流

###### 经核实的员额冗余法定优先权接收案卷（`formal_surplus_intake`）

移交关联已有正式声明、适用优先权和原任职机构核验的匿名案卷。较早的编制审议是上游事实，非此服务产出。

- 选定流：经核实的员额冗余法定优先权接收案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_eligibility` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_eligibility`
- 来源：`canada-psea-section-40`, `psc-priority-administration-2025`, `psc-surplus-priority-guide`

### 过程：主管证明、同意及 PIMS 登记准备（`prepare_registration`）

#### 输入

##### 产品流

###### 经核实的员额冗余法定优先权接收案卷（`received_surplus_intake`）

接收登记路径下同一有代号声明及合格记录。需补正或未同意案件关联原件，不增加接收产出。

- 选定流：经核实的员额冗余法定优先权接收案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_eligibility` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_eligibility`
- 来源：`canada-psea-section-40`, `psc-priority-administration-2025`, `psc-surplus-priority-guide`

#### 输出

##### 产品流

###### 获同意的初始 PIMS 员额冗余法定优先权登记案卷（`prepared_surplus_registration`）

经有记录同意及此前的适用主管证明或有据许可办理后，移交与案件关联的登记供核实。同案实际修订属于同一版本系列。

- 选定流：获同意的初始 PIMS 员额冗余法定优先权登记案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_register` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_register`
- 来源：`psc-priority-administration-2025`, `psc-general-priority-guide`, `psc-priority-portal-manual`

### 过程：核实、批准及首次确认激活（`validate_activation`）

#### 输入

##### 产品流

###### 获同意的初始 PIMS 员额冗余法定优先权登记案卷（`received_surplus_registration`）

接收同一已获同意案卷，含有据拟首次激活状态及核实凭证路径。接收并不代表已激活。

- 选定流：获同意的初始 PIMS 员额冗余法定优先权登记案卷
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_register` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_register`
- 来源：`psc-priority-administration-2025`, `psc-surplus-priority-guide`, `psc-priority-portal-manual`
- 数量范围：最终案卷交接完整性
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：item/case
  - 基准：每次为生效核验匹配交接计一件已获同意的最终案卷。修订与重复联系属于案件工作，不增加最终交接件数。 按案卷交接截止点的候选案件谱系逐件校验。台账确认截至该时点尚未完成最终交接时才记零。此范围用于归一化前的案件状态。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`psc-surplus-priority-guide`

#### 输出

##### 产品流

###### PIMS 中首次激活的员额冗余法定优先权行政记录（`first_activated_surplus_priority_record`）

就独立合格员额冗余法定优先权登记交付经证首次激活的记录。参考数量取决于实际首次激活状态，而不是权利开始或提交日期。

- 选定流：PIMS 中首次激活的员额冗余法定优先权行政记录
- 流属性/单位：数量 / 件
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_activate`
- 来源：`canada-psea-section-40`, `psc-priority-administration-2025`, `psc-surplus-priority-guide`, `psc-priority-portal-manual`

### 过程：原任职机构及 PSC 运营和供应支持（`case_support`）

#### 输入

##### 产品流

###### 员额冗余优先权登记支持的机关委托笔译服务（`surplus_priority_written_translation`）

仅使用本服务内逐案早期文件或说明的已验收翻译，记录实际交付字数及路径。排除文件保密正文。

- 选定流：员额冗余优先权登记支持的机关委托笔译服务
- 流属性/单位：词数 / word
- 数量规则：按 `cp_contact` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_contact`
- 来源：`psc-priority-administration-2025`, `eu-pef-2021`

###### 所需登记会商的机关委托口译服务（`surplus_priority_interpretation`）

有发生时，记录直接登记或确认支持的实测或供应分钟，不计安置及后续人事支持。

- 选定流：所需登记会商的机关委托口译服务
- 流属性/单位：时长 / min
- 数量规则：按 `cp_contact` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_contact`
- 来源：`psc-priority-administration-2025`, `eu-pef-2021`

###### 人员优先权实际办案外供会议室服务（`priority_admin_meeting_room`）

实际外采会商场所时用本服务使用的实测面积及时长。会场内含公用设施及设备与办公室及外供线上服务分开。

- 选定流：人员优先权实际办案外供会议室服务
- 流属性/单位：面积时间 / m²·h
- 数量规则：按 `cp_contact` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_contact`
- 来源：`psc-priority-administration-2025`, `psc-sustainability-2024-25`, `eu-pef-2021`

###### 实际员额冗余登记文件用未涂布 A4 办公纸（`priority_admin_a4_paper`）

按领退张数或实测质量计激活前实际信件、同意书、主管证明或授权作业记录。全电子方式不预设耗纸。

- 选定流：实际员额冗余登记文件用未涂布 A4 办公纸
- 流属性/单位：数量 / 张
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`psc-surplus-priority-guide`, `psc-priority-administration-2025`, `psc-sustainability-2024-25`, `eu-pef-2021`

###### 优先权登记办公打印所耗黑色干墨粉（`priority_admin_black_toner`）

确认发生打印时实测有边界作业所耗墨粉。核对存量，余粉及墨盒外壳不计为墨粉用量。

- 选定流：优先权登记办公打印所耗黑色干墨粉
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`

###### 有据激活前文件寄送用未涂布纸信封（`priority_admin_document_envelope`）

只计激活前机关必要递送实际耗用包装。区分凭证准备和实物载体、信件打印及运送。

- 选定流：有据激活前文件寄送用未涂布纸信封
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`psc-surplus-priority-guide`, `psc-priority-administration-2025`, `eu-pef-2021`

###### 确证激活前凭证载体递送的外购公路快递运输服务（`priority_admin_pregate_road_courier`）

仅在激活前计原任职机构或 PSC 指定纸介质实际递送。采用实测同运路段距离和载荷质量，或有据等效递送作业。后续佐证文档另列。

- 选定流：确证激活前凭证载体递送的外购公路快递运输服务
- 流属性/单位：货运周转量 / tonne-km
- 数量规则：按 `cp_dispatch` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_dispatch`
- 来源：`psc-priority-administration-2025`, `psc-surplus-priority-guide`, `eu-pef-2021`

###### 界内优先权办案办公室使用的电网电力（`priority_admin_grid_electricity`）

实测场址电能并归属优先权登记作业实录份额。区分当地办公场址、外供设施及信息通信资源。

- 选定流：界内优先权办案办公室使用的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按 `cp_site` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_site`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`
- 数量范围：已核对的剩余资源池份额
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：将分配的共享PIMS 生效前优先案件办公电网千瓦时除以同口径独立记录的剩余总量。先从资源量和分配动因中扣除直接归属用途。核实余额为正，场址或供应方、时期、阶段及单位相容，且核对非案件及未分配用量。单列不重叠的直接用量。零表示有记录的零份额。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`psc-sustainability-2024-25`, `eu-pef-2021`

###### 优先权办事办公室使用的表计市政饮用水（`priority_admin_tap_water`）

优先权系统办理人员实际占用共用办公室且供水影响重大时，用实测可归属水量。说明实际场所及供水区域，不重计外供会场服务。

- 选定流：优先权办事办公室使用的表计市政饮用水
- 流属性/单位：体积 / m³
- 数量规则：按 `cp_site` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_site`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`
- 数量范围：已核对的剩余资源池份额
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：m³/m³
  - 基准：将分配的共享首次生效前优先权办公室活动的饮用水体积除以同口径独立记录的剩余总量。先从资源量和分配动因中扣除直接归属用途。核实余额为正，场址或供应方、时期、阶段及单位相容，且核对非案件及未分配用量。单列不重叠的直接用量。零表示有记录的零份额。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 激活前 PIMS 及门户个案处理的虚拟算力托管服务（`pims_case_compute`）

实际托管时仅采用供方监测的界内活动及共享作业，并声明能源和资本阶段真实覆盖。平台其他阶段另列。

- 选定流：激活前 PIMS 及门户个案处理的虚拟算力托管服务
- 流属性/单位：算力时间 / vCPU·h
- 数量规则：按 `cp_platform` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_platform`
- 来源：`psc-priority-portal-manual`, `itu-l1410-2024`
- 数量范围：已核对的剩余资源池份额
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：vCPU·h/vCPU·h
  - 基准：将分配的共享同一已核实虚拟实例类型及账单期间的生效前算力，扣除直接任务，并核对闲置与未分配用量除以同口径独立记录的剩余总量。先从资源量和分配动因中扣除直接归属用途。核实余额为正，场址或供应方、时期、阶段及单位相容，且核对非案件及未分配用量。单列不重叠的直接用量。零表示有记录的零份额。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`itu-l1410-2024`

###### PIMS 激活前案卷资料的存储托管服务（`pims_case_record_storage`）

归属至首次激活时实际数据量与存储时长。单有计费期间或文件件数不证明实物用量。排除激活后维护及岗位匹配存储。

- 选定流：PIMS 激活前案卷资料的存储托管服务
- 流属性/单位：存储时间 / GB·h
- 数量规则：按 `cp_platform` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_platform`
- 来源：`psc-priority-portal-manual`, `itu-l1410-2024`

###### 优先权登记行政办理时固定网络语音服务（`priority_case_fixed_voice`）

主管证明、同意或登记核实有记录联系时，采界内实际供应方通话分钟。不保存电话号码或对话。

- 选定流：优先权登记行政办理时固定网络语音服务
- 流属性/单位：时长 / min
- 数量规则：按 `cp_platform` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_platform`
- 来源：`psc-priority-administration-2025`, `itu-l1410-2024`

###### 优先权办理使用的办公笔记本电脑（`priority_case_laptop`）

从实测使用及全体用户寿命作业量分配资产制造负荷及分别有据的全寿命阶段。服务已含同阶段时不重复计笔记本电脑。

- 选定流：优先权办理使用的办公笔记本电脑
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`, `itu-l1410-2024`

###### 界内优先权记录所用办公激光打印机（`priority_case_office_printer`）

采用实际打印面次或物理工作用时及全寿命分配制造或维护份额。区分耗电及墨粉阶段范围。

- 选定流：界内优先权记录所用办公激光打印机
- 流属性/单位：数量 / 件
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`, `itu-l1410-2024`
- 数量范围：单台资产阶段分配上限
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：item/item
  - 基准：每台核实的优先案件打印机在该独立寿命阶段的归属台数。用队列实际打印印面数或相容运行小时除以同口径且为正的全寿命所有用户打印印面数或相容运行小时。每次拆分资产或阶段均核对所有用户总量。逐台计算后再合计案件用量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`, `itu-l1410-2024`

###### 优先权办理人员所用行政办公装修（`priority_admin_fitout`）

若独立重大且有据，按全寿命面积时长分配实际装修。避免与租赁办公或采购会场服务重复。

- 选定流：优先权办理人员所用行政办公装修
- 流属性/单位：面积 / m²
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`

#### 输出

##### 废物流

###### 优先权登记有据送回收的废办公纸（`priority_admin_waste_paper`）

区分留存凭证和废纸，此行只纳入证实回收的废纸，其他或未明废纸去向另列。

- 选定流：优先权登记有据送回收的废办公纸
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_media` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_media`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`
- 数量范围：有凭证的废纸平衡
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：将优先登记工作用纸中经本交换所列且有凭证的处理路径废弃的实测质量（kg），除以独立核对且为正的同一工作对应领用纸张质量（kg）。两项均按干纸基材质量计，批次和时段须一致。计入实际使用的期初库存，扣除退回用纸，分别核对存档件、寄发件及其他处理路径。去除或校正碳粉、水分、装订材料及混杂物。仅在去向台账确认本交换所列路径的废弃质量为零时记零。其他有凭证路径的废纸按实际路径另行记录。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`psc-sustainability-2024-25`, `eu-pef-2021`

###### 送有据电子设备处理的废办公笔记本电脑（`priority_case_laptop_waste`）

资产所属方或设备数据集未覆盖本阶段时，按实测处理或可追踪的相关寿命末端情景归属。

- 选定流：送有据电子设备处理的废办公笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：按 `cp_assets` 取得每参考流可归属量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`psc-sustainability-2024-25`, `eu-pef-2021`, `itu-l1410-2024`
- 数量范围：裸机办公笔记本质量暂估筛查
  - 范围角色：默认估计（`default_estimate`）
  - 下限：1
  - 上限：3.5
  - 单位：kg/item
  - 基准：每台带内置电池的完整优先案件办公笔记本，不含附件、运输包装及其他电子设备。普通办公便携设备筛查假定电池 0.2–0.6 kg，屏幕、机壳、电路板及其他内部件合计 0.8–2.9 kg。以实际型号或接收称重替代。其他设备类别及单独拆除的电池采用实际记录。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| alloc_role_boundaries | 直接行政活动和多用途支持 | 按实际主体、案件阶段、目的及资源分派实测原任职机构人员及有据 PSC 任务。仅归属机关服务关联门户参与及受托支持。排除受益人独立作业、日常人事任用与激活后活动及匹配。供应服务可用有边界供方清单，或按阶段区分底层直接交换与资产。避免两个机构报告的同一核实、运输或托管运营重复。 | psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual, eu-pef-2021, itu-l1410-2024 |
| alloc_shared_pools | 共用机关、平台及场址资源池 | 先分割直接实录任务。各共享余量采用可证实的人员作业时间、相容个案活动、计量负荷或面积时长；按实录过程区分计算负载和存储时长。适用时纳入其他团队、其他优先权路径、未决及取消案、非案件用途与备用或闲置份额。共用实物负荷在完整相容总体内分派，重大余额量化并披露，不能假设为零、固定件数比或按收费分配。 | psc-priority-administration-2025, psc-priority-portal-manual, psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| alloc_closed_outcomes | 未同意及未激活作业；跨年完成案组 | 采用所选完整首激活案组时追踪较早合格个案及共用作业，核对同一服务系列放弃、未同意或无效案件中已结案无产出既耗资源。若采用观察期则核对期初及期末转入或转出合格作业，包括待补正和仍未激活案卷。不能将未激活案卷或重新激活计作原始参考产出，也不能丢掉其已测作业，或将未决资源重复计入两期或其他完成件。报告时间一致性，保留重大未知数量和分母为待核。 | psc-pims-data-methodology, psc-pims-2023-24, psc-priority-administration-2025, eu-pef-2021 |
| alloc_lifetime_stages | 互斥资产及供应方生命周期阶段 | 各实际设备、装修或供应基础设施按相同物理单位，用案卷有关作业量在全寿命所有用户实录或有据作业量中所占份额分配。记录制造、更换或维护及寿命末端阶段实据及互斥。体现其他单位、机构职能、并行工作量及运营备用。年度汇总量或设备合同金额不能提供有效寿命分母。 | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_eligibility | qualify_surplus | 正式员额冗余及法定优先权个案资格 | 匿名立案及资格事件台账 | 匿名案件键；机关和区域；适用程序及版本；法律开始及声明接收；已确证无定期任用；案件接收及来源记录状态；实际人员办理时间 | 从有日期状态摘要核实声明员额冗余及个案资格，关联适用法律范围及匿名谱系。跟踪撤回、未同意、不合格及待处理分支以保证实物覆盖完整。不在公开清单保留声明正文、员工身份及个人日期。 | item; task-hour | 每实录事件或经核对区间 | 原任职机关首次接收至有据资格交接 | 实际原任职机构人事或主管机关及区域 | 每参考流 | 关联声明确认、机关依据及经核实匿名接收数据 |
| cp_register | prepare_registration | 获准同意且完成的首次 PIMS 登记案卷 | 同意、主管证明及提交状态记录 | 匿名状态键、在先主管证明或有据获准 PSC 办理、机关和法律类别、知情同意凭证、实际纸质或电子路径、登记状态及更正事件、实录耗用及作业时间 | 关联实际原任职机构代办完整登记或部分门户路径及版本。核验主管证明或许可和同意的实时时点，不留个人档案。记录未同意、取消和同谱系的重复办理。仅计此公共行政委托活动内参与，并分列原任职机关、PSC 或支持供应商提供的实物。 | item; task-hour | 每实录事件或经核对区间 | 接收案卷核实至实录提交的个案版本 | 实际原任职机构或指定门户及任何受托供应方 | 每参考流 | 关联明示适用路径、匿名同意状态及核实的提交信息 |
| cp_activate | validate_activation | 有据首次激活记录及核实 | 带匿名关联的 PIMS 批准及状态事件记录 | 匿名原始法定个案键、资格和同意状态、提交与最终版本、来源参考、关联批准及实际使用的 PSC 激活前事件、实际激活时点与状态、其他变更及实物活动时序 | 采用实际批准的首次进入已激活状态。依据机构摘要及日志关联核实角色、批准与数据范围。凭证可为匿名状态记录或相关初次激活确认。之后副本或转送、岗位机会通知、主导优先权变更或任命均不计。后续确认活动如有实录另列。 | item; task-hour | 每实录事件或经核对区间 | 核实至实际首次激活 | 实际原任职机关、可归属 PSC 职能单位或门户运营方 | 每参考流 | 有时点的合格激活事件和个案角色状态对照 |
| cp_contact | case_support | 实录行政语言支持及会商资源 | 任务及参加记录、供应商交付及占用台账 | 活动代号及阶段、仅按角色记参与人、语言服务方式及交付字数或分钟、实际空间面积时长及供应阶段范围 | 确认不同的行政笔译或口译获准及接收，按目的记物理服务量及实际空间。供应方设施或服务负荷已含项不与办公场址阶段重计。不记录通信正文或个人特征。 | word; min; m²·h | 每实录事件或经核对区间 | 实际办案至首次激活 | 原任职机构或 PSC 场地及适用时政府外包支持地点 | 每参考流 | 委托验收及实录服务和场所占用 |
| cp_media | case_support | 初始办案材料、耗材及去向 | 介质库存及实录打印或包装、废弃及接收台账 | 类型、实际时序、存货领退及纸张或信封净耗、载体规格及定量、墨粉实耗、留存与废弃分列、实际接收及处理路径 | 核对材料领用、实耗、留存记录、退料及废弃。独立于运输计包装。共用领用时按实测界内活动核对比例。有凭证的回收、其他处理及未查明去向分列。电子记录不固有耗纸。 | sheet; item; kg | 每实录事件或经核对区间 | 实际介质作业至首次激活及实录所用介质后续实物去向 | 机关办公室、支持供方及废物接收方 | 每参考流 | 存量及领用凭证与分立退还、留存和废物去向台账 |
| cp_dispatch | case_support | 机关凭证或通知的有据节点前递送 | 载明因果角色的寄送及实际收讫记录 | 案件代号、事件与阶段、实寄日期及首次激活日期、实物质量或件数、实际方式、距离或供应作业、同运件及方向范围 | 核实邮寄或快递服务作为合格激活前工作实际发生。按真实供应方范围分派实物运输份额。区分准备、扫描传送及实际快递承运。比对证明转送时间与激活，之后行为单列界外。 若寄运跨越激活点，只计有独立凭证的界内实物阶段，其余在界外。 | kg; tonne-km | 每实录事件或经核对区间 | 实录首次实际激活前递送工作及互斥后续阶段 | 实际机关寄发单位及递送服务地区 | 每参考流 | 核对耗用货品及案件节点后的日期和实际运输路径凭证 |
| cp_site | case_support | 行政场所占用及当地表计资源 | 场所表计及实际使用者活动和占用 | 场所角色与地点；表计基础、办公用电和水；实际占用及工时；完整场址和非案件活动；闲置或基荷及外供场所重叠 | 用实际观察案件活动在相容期间和场址内划分办公表计及共享服务。采集所有占用人员及用途、直接实测和分配后台基荷。注明不能分配的重大负荷。将出租方或外供覆盖及场址能源市场分开。 | kWh; m³; m²·h | 每实录事件或经核对区间 | 表计区间与实录办案阶段匹配 | 已识别的原任职机构及 PSC 办公室或其他受托供应方 | 每参考流 | 场址计量记录、实际案件使用及实物全体使用者分母 |
| cp_platform | case_support | 案件行政 ICT 作业及通信 | 匿名平台或通信监测及供方阶段声明 | 阶段及匿名流程代号、角色、路径、地域能源或供方、实测算力、存储量和时长、通话服务分钟及全部活动或闲置作业、完整系统或供方交接范围 | 采用原任职机构及适用 PSC 阶段实录作业，含有据门户活动。按物理作业划分平台、数据存储及通信资源并核对全体用户及覆盖区间，排除节点后匹配及任用产出。环境记录不纳入应用配置和个体账户。 | vCPU·h; GB·h; min | 每实录事件或经核对区间 | 案卷实录作业至经证首次激活 | 实际内部数字服务或受托侧，按实际地区 | 每参考流 | 匿名且匹配的功能监测和已核资源阶段及供方范围 |
| cp_assets | case_support | 机关及供方资产使用与处理份额 | 全寿命资产及使用台账与电子废物收据 | 已核资产类型、运行、批次或工作任务、有效寿命、实录案件作业、完整作业量及闲置或储备用时、保养和置换、实际处置数量及去向 | 以资产全体用户和阶段的完整实际或有据预计物理使用为基础。分配适用制造、已建装修、运行、维护及退役阶段。核实出租方、会场及托管覆盖防止重计。 | item; m²; use-hour; kg | 每实录事件或经核对区间 | 完整有效寿命为分母，实际界内使用为分子 | 已核实资产所属方、技术或地点及处置供方 | 每参考流 | 有覆盖说明资产寿命与使用台账；纳入处理时独立确证处理 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| first_activation_count | 唯一合格首次事件 | N = 明示案组内，实际首次获同意、经原任职机构核实并激活的界内员额冗余法定优先权个案键数。同一优先权的不同路径、更新、主管变更和重新激活去重。独立的真实法定优先权新个案仅有独立证据才合格。 | 匿名声明、路径及同意、主管证明和关联确证激活时间及状态 | 合格首次激活登记件数（件） | canada-psea-section-40, psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual |
| reconcile_work_period | 逐单位在办及结案衔接 | 已结案合格服务系列量 = 匹配期初在办量 + 实测新增量 − 匹配期末待定量，另列排除或调拨作业。完成案组中实际较早阶段作业转给同一有据激活一次。共用物理池内未同意结案的作业作为无产出部分核对。 | 按实物交换匹配案件登记及期间数据、待办和结案状态 | 已核对的案组各资源类别量 | psc-pims-data-methodology, psc-priority-administration-2025, eu-pef-2021 |
| share_physical_pool | 共用场所及技术作业 | 个案分配量 = 互斥资源池量 × 匹配案件物理作业 / 使用此池的全部相容物理活动。采用相同作业单位及相容区间。保留实际非案件及各界内份额与场所预留或闲置状态，核对表计或供方总量。 | 实录物理作业、完整主体或场址池、方式及相容实用单位 | 一项经实测及核对的可归属量 | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| convert_route_and_materials | 实录运输、数字及介质单位 | 有需要时，纸张质量 kg = 用纸张数 × 实录单张面积 m² × 定量 g/m² / 1000。分开核对留档、退料及实录废弃。吨公里 = 每路段可归属运输质量 t × 具有凭证的实际界内距离。存储 GB·h = 实际范围各实测 GB 乘小时的和。同一阶段已计入时，供方交付服务和相关底层换算不能重复。 | 实录纸张及规格、货运及路线凭证、分立时间或数量监测数据 | 分别按流得到实录件数、kg、吨公里或 GB·h | psc-surplus-priority-guide, eu-pef-2021, itu-l1410-2024 |
| allocate_life_stage | 有效寿命阶段完整数量 | 分配后阶段量 = 确切互斥资产阶段总量 × 实测界内可归属使用 / 所有关联用户全寿命实物使用。采用实录或有据预计寿命活动，含保养、置换和最终处理范围。不以年度件数替换完整寿命池。 | 已证资产阶段及实际作业；有记录或有据的寿命观察量 | 一项可归属特定阶段实物交换量 | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| per_verified_activation | 各可变量清单行 | 每首次激活量 =（已核对直接服务系列资源量 + 互斥分配资源量）/ N。要求 N 为正、明确在办和结案处理且实物凭证重大项充足。参考产出固定 1 件。 | 已核对实物量、匹配角色边界及已证首次激活数 | 每笔激活登记的相容实物量 | psc-pims-data-methodology, psc-priority-administration-2025, eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_statutory_status | 法律生效、声明及完成 PIMS 状态 | 匹配个案法律依据、角色及版本、无正文凭证、登记及实际首次激活，与报告日期及公开数据件数明确区分。 | 合格原始文职案卷的匿名关联事件或状态凭证 |
| quality_disjoint_activity | 办案工作量、实际事项时段及个案或实物状态 | 记录完整可归属实际供应、用量和阶段范围。分开标记实测为零、有据估计、数据缺口或不适用。将规定佐证提交作为分立实录作业，其实际发生可在所述激活边界之外。 | 原始记录或地域计量凭证、供方声明、活动与事件关联时序证据，不含个人内容 |
| quality_inclusive_pools | 所有用途、完整寿命及未完或界外产出 | 按匹配时段、地点、共用使用量及职能校验完整性。寿命末端及维护必须范围互斥。历史登记件数、任命统计或机构绿色统计不能作数值默认。 | 互斥供方及实物核对、个案时序及寿命分母凭证 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_original_active | 法定优先权行政产出 | 对同一法定优先权核实正式员额冗余状态、适用主管证明或授权例外、本人同意及提交。按 PSC 门户手册的 Active 状态定义，依据带时间戳的 PIMS 状态记录或匹配的首次激活确认，核验原任职机构批准后登记首次进入 Active。待审批提交、已激活登记的更新、后续重新激活或任命均不得计作首次激活。 | unsd-cpc3-2025, canada-psea-section-40, psc-priority-administration-2025, psc-surplus-priority-guide, psc-priority-portal-manual |
| validate_provider_and_case | 联邦参与方、共用记录及服务阶段 | 验证两对内部案卷和一个有据首次激活。分割原任职机构、PSC 及外供的合办活动；雇主激活后行为和其他法规福利在界外。确认机关适用个案制度并在无个人案卷条件下指明待核办理节点。 | canada-psea-section-40, canada-pser-section-5, psc-priority-administration-2025, psc-surplus-priority-guide, psc-general-priority-guide |
| validate_balance_and_gaps | 实测介质及资产或托管覆盖 | 核对实物介质及时序记录、全用户及跨期池核对、独立供应方覆盖及生命周期分配。区分留存纸、实有废物和确证的分立处理。缺少重大流标识或常见用量属于候选待核项，不证明预设用量。 | psc-sustainability-2024-25, eu-pef-2021, itu-l1410-2024 |
| validate_stats_and_privacy | 案组、报告量值及凭证限定 | 核实通过受保护的去标识事件键或可安全汇总的凭证关联实录首次激活。展示在办及已结案无产出作业，避免重复归属资源。2023–24 财年 CFPPSC_PIMS01 员额冗余员工两行仅用于说明计划背景：CSV 第 52 行报告 9 笔任命，第 53 行报告 15 笔新增优先权。首次激活分母须采用经核实的事件。公开清单排除个人案卷细节。 | psc-pims-data-methodology, psc-pims-2023-24, psc-annual-report-2025-26, psc-priority-administration-2025, eu-pef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 在较大范围的生命周期研究中，将每件激活清单作为一项公共行政投入，或比较程序、地域及提供方边界相当的加拿大联邦员额冗余法定优先权案组。 |
| allowed_use | 比较时间及供应边界相似的等效原始法定优先权行政激活产出。 |
| excluded_use | 衡量法定权利、总冗余人数、岗位填补、发薪或就业保险强度、系统匹配或通用数据可用性。 |
| required_metadata | 原任职机关、适用法律及程序文件、匿名记录及节点、实际角色及路径、地域及供方范围、完整分母和寿命覆盖。 |
| required_quality_disclosure | 实录参考节点及时间、法律起点及更新、重大缺口、供方互斥及在办或结案分配、实物量状态。 |
| update_trigger | 机关适用优先权制度、正式激活凭证、实证办理技术或供方及适用已核资源数据有变。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 冻结 CPC 3.0 注释，PDF 第 494 页，91191 公共人事行政与公务员规章实施。 |
| canada-psea-section-40 | official_guidance | https://laws-lois.justice.gc.ca/eng/acts/P-33.01/section-40.html | 《公共服务就业法》第 40 条，既有副部门负责人职权范围内受适用情形及资格约束的法定优先权。 |
| canada-pser-section-5 | official_guidance | https://laws-lois.justice.gc.ca/eng/regulations/SOR-2005-334/section-5.html | 《公共服务就业条例》第 5 条，员额冗余规章优先权及权利期间与 PIMS 激活的区别。按案发日期查适用版本。 |
| psc-priority-administration-2025 | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/priority-administration-directive.html | PSC《优先权管理指令》，2025 年 4 月 1 日生效，§8.2.1 及支持注释，原任职机构主管证明、同意、激活及后续 PSC 支持或凭证。 |
| psc-surplus-priority-guide | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/public-service-commission-guide-priority-administration/public-service-commission-guide-priority-administration-part-chapter-2-surplus-employees.html | PSC《优先权管理指南》第二部第 2 章 §§2.2–2.3 及 2.9，原任职机构法定范围及他机构规章优先权、激活及佐证文档提交。 |
| psc-general-priority-guide | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/public-service-commission-guide-priority-administration/public-service-commission-guide-priority-administration-part-general-information-applicable-priority-entitlement-types.html | PSC《优先权管理指南》第一部 §§1.4.1–1.4.2，同意、主管证明及必要时登记和激活前有据 PSC 会商与影响决定。 |
| psc-priority-program-changes-2018 | official_guidance | https://www.canada.ca/en/public-service-commission/corporate/about-us/letters-heads-human-resources/priority-entitlements-program-changes.html | PSC 有关 2018 年 2 月 15 日项目变化的历史通知。独立于 2025 年版本证明员额冗余专用主管证明及隐私同意更新。历史适用性仍需个案时期记录。 |
| psc-priority-portal-manual | official_guidance | https://www.canada.ca/en/public-service-commission/services/information-priority-administration/priority-portal/priority-portal-user-manual/priority-portal-user-manual-priority-persons.html | PSC《优先权门户用户手册》，登记情景及草稿、待批准和已激活状态，初始提交与确实激活的区别。没有采用平台配置信息。 |
| psc-pims-data-methodology | official_guidance | https://www.canada.ca/content/dam/psc-cfp/documents/data-donnees/ar-ra/2016/pims-sgip/pims-sgip-documentation-eng.pdf | PSC PIMS 数据集技术说明第 1–2 页。第 1 页将通用的新登记数定义为优先权数，并列明 CFPPSC_PIMS01 为新增优先权和任命统计系列。第 2 页的 CFPPSC_PIMS02 结转注释记载跨财年激活。 |
| psc-pims-2023-24 | official_guidance | https://open.canada.ca/data/dataset/83dcf122-d050-4def-8456-d23b718c6b22/resource/91947b62-867e-43b6-9bdd-a10d3b375b8d/download/medically-released-and-surplus-employees-2023-2024.csv | PSC CFPPSC_PIMS01 原始 CSV 第 52–53 行，2023–24 财年员额冗余员工类别。两行分别报告 9 笔任命及 15 笔新增优先权。 |
| psc-annual-report-2025-26 | official_guidance | https://www.canada.ca/en/public-service-commission/services/publications/annual-reports/annual-report-2025-2026.html | PSC 2025–26 财年年度报告，具有优先权的人员。人员调整下的员额冗余人数、优先权新登记和任命属不同发布指标。 |
| psc-sustainability-2024-25 | official_guidance | https://www.canada.ca/en/public-service-commission/services/publications/2024-2025-departmental-sustainable-development-strategy-report.html | PSC 2024–25 部门可持续发展报告，目标 12，实录共享设备群及节能设备换代。机构数字不能证实逐场所或案卷数据。 |
| eu-pef-2021 | standard | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 经勘误的欧盟建议 2021/2279 附件 I §§3.2.1、4.4.3–4.4.4 及 4.5，参考单位、实物运输及资本和共享活动方法；不采用数值默认。 |
| itu-l1410-2024 | standard | https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ITU-T L.1410（2024 年 11 月）§§7.2.3.5 及 7.3.3.9，相匹配的 ICT 设备及供方阶段和分配；不假设实际系统技术或实物量。 |
