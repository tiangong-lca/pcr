---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-basic-medicine
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 基础医学研究与开发服务

## 1. 范围与适用性

本规则适用于一项受委托的比较研究，考察现有社区姑息照护在常规服务时段之外的可获得性和组织方式。独立研究服务提供方从负责委托、领导或监督有关照护服务的专业人员处收集结构化和开放式回答，比较明确划定的地区，并向指定委托方交付研究方法、结果和局限。受访人员提供研究证据，其所在机构的临床照护活动不计入服务清单。［来源 `marie-curie-ooh-study-2022`］

玛丽居里慈善机构于 2022 年 11 月出版的研究报告提供了一个历史案例。第二部分记载了伦敦国王学院西塞莉·桑德斯研究所、赫尔大学的赫尔约克医学院及剑桥大学参与的高校合作研究。玛丽居里慈善机构通过 MCSON-20-102 资助该计划，并使用交付的研究结果发表了政策评论。研究团队于 2021 年 12 月 21 日至 2022 年 6 月 1 日完成 71 次结构化访谈，覆盖英国 60 个地区。研究采用电话或视频访谈、受访者核对、结构化汇总以及开放式回答的主题分析。研究采用目的性抽样，提供对服务供给的概览。访谈次数和地区数仅描述历史证据覆盖，不能用作普查、临床实际表现或资源用量。报告和评论证明研究已经实施并被接收，公开材料未披露第二部分的正式验收节点、单独价格或运营清单。前景研究须提供自身可单独识别的范围、交付与验收证据。该报告第一部分的急诊就诊分析及报告所载的患者和公众参与工作坊不属于用作历史参照的访谈研究。［来源 `marie-curie-ooh-study-2022`、`marie-curie-ooh-commentary-2022`、`marie-curie-ooh-release-2022`］

CPC 3.0 81141 涵盖基础医学研发服务，举例包括姑息照护、全科医学和初级卫生保健。本规则范围较窄，只涵盖上述关于现有社区姑息照护的比较性访谈研究。排除实际临床和初级照护、患者检查或干预、药品、患者级记录、临床医学实验、人群流行病学及一般卫生系统研究、按 85929 独立提供的电话应答、常规人员运营及无原创研究的普通咨询或运营建议。［来源 `unsd-cpc3-basic-medicine`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-basic-medicine |
| classification_refs | CPC 3.0 81141（较窄映射） |
| covered_products | 可单独识别的受托比较研究，通过访谈负责相关服务的专业人员研究现有非工作时段社区姑息照护，并在明确证据边界下完成交付 |
| excluded_products | 实际照护、针对患者的研究程序和记录、药品、临床实验、流行病学或一般卫生系统研究、独立销售的电话应答、常规人员运营及无原创研究的咨询 |
| representative_product | 一项关于现有非工作时段社区姑息照护的比较研究，按指定覆盖范围及方法独立交付并经委托方验收 |
| production_route | 约定研究方案和证据获取方式、开展专业人员访谈并核对证据、进行主题比较及留痕移交 |
| market_state | 已交付的独立研究服务，委托方已确认工作范围并验收 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付非工作时段社区姑息照护的比较研究成果，包括证据覆盖、方法、研究结果和局限 |
| How much | 一项已完成并验收、范围明确的研究项目 |
| How well | 将约定的研究问题、案例选择与证据范围、访谈与比较方法、覆盖和局限同交付版本及委托方验收记录核对一致 |
| How long or cycle | 从首项可归属的方案设计或界定范围工作至声明截止时点前的移交验收 |
| reference_flow_kind | project |
| reference_flow_link | `accepted_study` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的非工作时段社区姑息照护比较研究 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 委托方和研究服务提供方的角色; 研究问题和约定比较范围; 非工作时段定义及观察期间; 服务场景及地区覆盖; 专业人员角色和抽样标准; 实际证据覆盖及局限; 比较方法; 交付物与验收标识; 清单时间窗口及提供方场址或区域 |

以符合条件的研究项目计数，包含验收前的约定修订。访谈、参与者、场址、主题、报告副本和政策沟通的数量仅描述范围或活动。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `study_count` | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 使用 cp_acceptance 对每项独立界定范围、符合条件且已验收的研究计一次，将修订或汇报关联至同一项目。 |
| `exchange_units` | 前景资源 | 物理属性或有记录的供应商活动 | 有证据的单位 | 保留场址实测能源和供应商活动的单位，采用实际场址及服务边界的记录。资助、费用和发票保留在财务证据链中，另行保留其中有证据支持的用量字段。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 研究服务提供方对具有约定社区姑息照护问题的明确委托开展可归属的范围界定或方案设计，将最早可归责的工作与具体研究项目匹配。 |
| starting_condition_role | foreground_start |
| product_classification_scope | 通过专业人员访谈比较非工作时段社区姑息照护的可获得性和组织方式 |
| recursive_input_rule | 将单独供应的研究支持按实际采购功能及已知上游边界作为明确输入计入一次。已完成的研究项目为唯一参考产出。 |
| upstream_dataset_requirement | 为实证存在的电力、设备使用及上游生产、数字服务以及其他实质性活动匹配地域与时间相容的输入，适用时计入单独管理的研究废物。另加电力、设备或网络负荷前核查供应商边界。 |
| disclosure | 声明项目范围和截止点、场址或供应商区域、归属方法和供应商覆盖、缺失资源数量和范围局限。仅披露去标识化的覆盖和活动信息。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `boundary_fieldwork` | 纳入范围内实际发生的方案设计与修订、获取许可和排期、专业人员访谈、转录、证据核对和相关返工。历史报告第二部分的访谈对象具有委托、服务领导或相当的职责，其临床服务和所讨论的个人事项仅作背景。 | marie-curie-ooh-study-2022 |
| `boundary_synthesis` | 纳入证据整理、开放式回答编码、地区层面观察核对、比较综合和报告质量复核。纳入移交验收前可归属的传输、按接收方要求开展的修订及获准结项工作。排除另行委托的实施以及接收方在移交后的政策、沟通和临床活动。 | marie-curie-ooh-study-2022; marie-curie-ooh-commentary-2022 |
| `boundary_resources` | 纳入各参与研究机构和外部研究供应商的可归属活动。筛查工作场所和研究终端、采购的数字会话和任务算力、转录、存储与必要留存、设备、网络传输、实际差旅、纸张、废物及其他实质性场址交换。以相容记录或背景数据将项目引起的共享服务、留存或处置义务各计一次。 | ghgp-product |

## 6. 过程清单结构

筛查各过程实际存在的资源路径。资源卡列出有证据时应计量的具体交换。其他实质性交换须分别制卡，注明各自的实物或活动分子、采集点、边界和证据。以证据确认缺席的路径，对未知的实质性数量保留未解决状态。加入独立交换前，核查购入服务已包含哪些设施、网络、算力、设备和处理负荷。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| design | 界定证据范围和访谈方案 | required | 记录实际约定的项目工作及可归属变更 | foreground_production | 每参考流 |
| fieldwork | 获取并核查专业人员访谈证据 | required | 核对同一项目中尝试获取、实际完成和已核查的证据 | foreground_production | 每参考流 |
| synthesis | 比较观察结果并交付经确认的研究 | required | 跟踪编码、比较、已记录的局限、复核及验收版本 | foreground_production | 每参考流 |
| support | 提供可归属的运营资源 | required | 将实际资源交换匹配至项目活动、场址或供应商 | foreground_production | 每参考流 |

### 过程：界定证据范围和访谈方案（`design`）

在 cp_activity 记录可归属的设计、证据选择和获取工作，包括仅为处理方案变更而开展的工作。

### 过程：获取并核查专业人员访谈证据（`fieldwork`）

用 cp_activity 界定实际访谈、核对、转录和协调工作。保留去标识化的覆盖信息，区分已完成证据、尝试及返工。

### 过程：比较观察结果并交付经确认的研究（`synthesis`）

#### 输出

##### 产品流

###### 已验收的比较研究（`accepted_study`）

核查范围可单独识别的研究成果和委托方对该版本的验收。

- 选定流：已验收的非工作时段社区姑息照护比较研究
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_acceptance`
- 来源：`marie-curie-ooh-study-2022`；`marie-curie-ooh-commentary-2022`

### 过程：提供可归属的运营资源（`support`）

#### 输入

##### 产品流

###### 外购研究场所电力（`workspace_electricity`）

将实际外购电力匹配至开展研究的场址和时段。终端耗电只计一次，可随场址计量，也可作为经核对的独立贡献。

- 选定流：供应至研究场所的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流可归属的实测 kWh。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_power`
- 来源：`ghgp-product`

###### 外购电话连接（`telephone`）

纳入可归属于访谈或研究协调的单独供应语音通话，采用服务供应商计量的接通分钟。捆绑提供的语音连接随相应视频服务计入。

- 选定流：研究项目使用的电话语音连接
- 流属性/单位：接通时长 / 通话分钟
- 数量规则：每参考流可归属的实测通话分钟。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_telephone`
- 来源：`marie-curie-ooh-study-2022`；`ghgp-product`

###### 托管视频会议服务（`video_meeting`）

适用时纳入单独供应给研究访谈的视频会话。采用供应商记录的会话分钟，并根据其计量边界核对并行会议和终端。

- 选定流：研究项目使用的托管视频会议服务
- 流属性/单位：服务时长 / 会话分钟
- 数量规则：每参考流可归属的实测会话分钟。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_video`
- 来源：`marie-curie-ooh-study-2022`；`ghgp-product`

###### 托管虚拟机算力（`hosted_compute`）

有单独供应虚拟机工作负载的证据时方可纳入。按工作负载、区域和时段采用供应商计量的 vCPU 小时，已包含的基础设施计入供应商边界。

- 选定流：研究项目使用的托管虚拟机计算服务
- 流属性/单位：计算活动 / vCPU 小时
- 数量规则：每参考流有记录且可归属的 vCPU 小时。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_compute`
- 来源：`ghgp-product`

###### 外购访谈转录（`transcription`）

纳入单独外购的转录。采用实际接收的已转录音频分钟以及有证据的供应商边界。

- 选定流：研究访谈音频人工转录服务
- 流属性/单位：转录音频时长 / 音频分钟
- 数量规则：每参考流有记录且可归属的音频分钟。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_transcription`
- 来源：`marie-curie-ooh-study-2022`；`ghgp-product`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `assign_direct` | 用项目和任务记录拆分访谈研究、单独界定的分析以及同一计划下无关的工作，优先直接归属交换数量。仅计一项研究产出，必要附件、修订及移交均随该项交付计入。 | marie-curie-ooh-study-2022; ghgp-product |
| `allocate_shared` | 无法通过过程拆分明确共享用量时，采用对应同一场址或供应商、活动和时段的实测或可证实使用量。共享算力使用计量负载，自有设备使用设备使用记录，相关的共享场所用电采用可证实的占用或负载驱动因子。用项目驱动因子除以该资源池所有用户的同类驱动因子，并核对分摊份额。价格和资助单列在财务记录中。 | ghgp-product |
| `avoid_duplicate` | 汇总各交换前核对供应商边界和前景负荷。确认外供工作负载、设施用能、硬件、联网及转录已计入何处。分配显著影响结果时，对有依据的替代因子进行敏感性分析。 | ghgp-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | synthesis | accepted_study | 经批准的委托说明、交付登记和验收记录 | 项目标识、主体及角色、范围、版本、交付和验收日期、要求修订事项、覆盖和截止点 | 核对约定范围和交付版本与获授权接收方的明确验收。以原项目标识核对各版本。 | Item(s) | 每次交付及截止时 | 从范围约定到验收 | 研究服务提供方和委托方记录 | 每参考流 | 有版本的范围、移交和验收证据 |
| cp_activity | fieldwork | 研究工作量与覆盖 | 项目台账及去标识化活动记录 | 任务和项目标识、阶段、执行方、场址、范围类别、日期、活动分钟、专业角色类别、证据覆盖状态 | 按验收范围核对方案、排期、访谈、核对、综合及复核记录。记录未完成尝试和实质性修订，避免重复已记录工作。 | 任务分钟 | 每项活动 | 从首项可归属工作到验收 | 执行研究的机构和外包工作 | 每参考流 | 有版本的验收范围、汇总覆盖和经核对的工时证据 |
| cp_power | support | workspace_electricity | 电表、场址电量单据和分配因子记录 | 场址、电表和负载边界、外购 kWh、时段、因子和覆盖 | 将场址仪表或单据匹配至项目工作时段，分配已核对的共享用量。检查另计的终端和供应商负荷。 | kWh | 每计量时段 | 从首项可归属工作到验收 | 实际开展研究的场址 | 每参考流 | 计量用量和分配因子覆盖证据 |
| cp_telephone | support | telephone | 供应商用量记录和服务范围 | 假名化账号、接通通话分钟、服务地区、时段及计费或捆绑边界 | 将接通时长与可归属的研究活动核对，确认是否已计入视频服务。受保护记录以外仅保留去标识化汇总信息。 | 通话分钟 | 每用量时段 | 验收前的实际访谈和研究协调 | 实际语音供应商及有证据的供应地区 | 每参考流 | 匹配的使用量、服务范围和项目记录 |
| cp_video | support | video_meeting | 供应商会话活动导出和服务范围声明 | 项目账号标签、假名化会话标识、时长、服务区域、时段、已包含的基础设施 | 确认单独供给，核对实际供应商会话记录及其边界与研究记录是否一致。 | 会话分钟 | 每次会话 | 验收前的访谈和其他有证据的项目会议 | 实际供应视频服务的区域 | 每参考流 | 经核对的供应商活动和服务边界 |
| cp_compute | support | hosted_compute | 账号级计量及供应文档 | 假名化账号和工作负载标签、用量时段、区域、vCPU 小时及已包含的基础设施 | 采用供应商活动导出数据，将已界定的工作负载与项目核对。采用实际计量定义并披露不相容或捆绑的记录。 | vCPU 小时 | 每用量时段 | 可归属的研究计算时段 | 实际供应商平台和区域 | 每参考流 | 账号和计量核对记录及供应商边界 |
| cp_transcription | support | transcription | 供应商任务记录及交付记录 | 假名化任务标识、可归属的已转录音频分钟、交付时段、执行区域及范围 | 将已接收工作和实际音频时长匹配至独立的人工转录服务，并将重复和已记录修订关联至项目。 | 音频分钟 | 每次任务交付 | 实际外购转录时段 | 实际转录供应商开展的活动 | 每参考流 | 有记录的活动和匹配的交付范围 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_delivery` | accepted_study | 核实约定范围的比较研究在声明的截止点前已交付验收。单独的委托说明、草稿、中期汇报或公开报告不足以计数。每项符合条件的已验收项目计一次，将重复交付追溯到原项目。 | cp_acceptance; cp_activity | 每参考项对应一项核实已验收的项目 | marie-curie-ooh-study-2022; marie-curie-ooh-commentary-2022 |
| `project_attribution` | 前景清单 | 逐项交换汇总声明工作窗口内有直接记录的项目数量和相容共享资源池的项目份额。每个资源池的实物或活动数量乘以核实的项目驱动因子份额。总量归于一个已验收参考项。保留各交换的分子单位，缺失实质性交换或份额未解决时标记为不完整。 | cp_acceptance; cp_activity; cp_power; cp_telephone; cp_video; cp_compute; cp_transcription | 每项已验收研究项目按核实单位计量的交换数量 | ghgp-product |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | 可单独识别的研究及移交 | 记录约定问题、案例和时间覆盖、方法、排除范围、各方、验收版本及验收记录。历史证据数量仅保留为范围背景。 | 批准的工作说明、去标识化覆盖摘要、有版本的交付和委托记录 |
| dq_resource | 场址、供应商和资源 | 将观察到的活动和交换与执行机构、区域、时间边界和供应商边界核对。记录驱动因子、实际数量、原生单位、未解决交换身份及资源路径筛查。 | 任务记录、场址仪表、供应商活动与范围、设备记录和适用的废物交接证明 |
| dq_evidence_access | 信息与记录 | 使用受隐私保护的活动记录，汇总专业人员角色和证据覆盖情况。禁止发布可识别受访者或被研究服务机构的记录、患者记录或场址级运营薄弱点。 | 去标识化证据登记、访问受控的核对及披露审批 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `verify_scope` | 确认研究对现有非工作时段社区姑息照护开展原创比较，访谈了负有相关职责的专业人员，并明确观察期、抽样和地域覆盖。拒绝只凭相似名称采纳，禁止将报告第二部分与独立流行病学分析或实际照护合并。 | unsd-cpc3-basic-medicine; marie-curie-ooh-study-2022 |
| `verify_delivery` | 核实独立供应及委托方对指定交付版本的书面验收。按一个项目计数，核对范围修订和曾经尝试开展的工作。委托方发表的评论和公开出版物用于证明历史上的接收和使用。前景计数须有与具体范围匹配的正式验收记录。 | marie-curie-ooh-study-2022; marie-curie-ooh-commentary-2022; marie-curie-ooh-release-2022 |
| `verify_inventory` | 核查实际用能和活动单位、实测或有记录的数量、归属一致性、供应商覆盖、实质性交换身份和背景链接。实质性交换、用量或分配份额有未解决项时不出具完整结果。检查重复计量、无依据零值及货币代理值。 | ghgp-product |
| `verify_comparison` | 比较清单结果前核查研究问题、非工作时段定义、观察覆盖、专业人员和地区范围、工作量驱动因子及移交是否一致。检查发布字段是否包含受保护的运营和个人细节。 | marie-curie-ooh-study-2022; ghgp-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每项已验收非工作时段社区姑息照护比较研究从上游资源获取到移交的归因型清单 |
| downstream_use | 作为委托项目及证据范围明确匹配的研究服务输入 |
| allowed_use | 对方法和范围相符、且已核实服务与资源数据的可比独立定性研究开展生命周期评价 |
| excluded_use | 类目平均值、流行病学、临床绩效或建议、照护运营、移交后对研究结果的使用，或对被研究服务机构作出评价 |
| required_metadata | 委托方和供应商角色、范围和阶段、访谈和观察覆盖、验收版本及截止点、前景场址、供应商区域、交换单位及归属基准 |
| required_quality_disclosure | 证据和范围局限、资源覆盖、供应商重叠核查、未解决数量及链接、分配敏感性及隐私控制 |
| update_trigger | 工作范围、观察期、供应商、验收条件、研究方法、实质性清单路径或已核实交换身份变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-basic-medicine | official_guidance | [联合国统计司 CPC 3.0 释义，2025 年 6 月 30 日，第 407 页 81141–81143 及第 458 页 85929](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=407) | 姑息照护研发的纳入范围及临床医学、健康科学和电话应答的类别边界 |
| marie-curie-ooh-study-2022 | literature | [Pask 等，2022 年 Better End of Life 研究报告，封面、印刷页码第 7、11–12 页、第二部分结果及第 31 页的资助说明](https://www.mariecurie.org.uk/globalassets/media/documents/policy/beol-reports-2022/better-end-of-life-report-2022.pdf#page=11) | 已开展的专业人员访谈、覆盖、核对、分析及与独立急诊就诊分析的区分 |
| marie-curie-ooh-commentary-2022 | literature | [玛丽居里慈善机构对 2022 年报告的政策评论，印刷页码第 2 页](https://www.mariecurie.org.uk/globalassets/media/documents/policy/beol-reports-2022/better-end-of-life-commentary-2022-final.pdf#page=2) | 确认研究合作方以及资助方对已交付研究结果的实际使用 |
| marie-curie-ooh-release-2022 | literature | [玛丽居里慈善机构于 2022 年 11 月 27 日发布的公告，编辑说明中的参考文献、方法及资助小节](https://www.mariecurie.org.uk/media/press-releases/dying-people-left-in-pain-at-evenings-and-weekends-marie-curie-warns2) | 指定 2022 年研究的计划资助及编号，区分各项研究工作 |
| ghgp-product | standard | [温室气体核算体系《产品生命周期核算与报告标准》，第 7–9 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 归因边界、数据质量以及基于实物或活动的分配 |
