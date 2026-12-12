---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-biological-sciences
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 馆藏野猫标本比较形态学研究

## 1. 范围与适用性

本 PCR 适用于受委托开展的动物学研究，探讨馆藏野猫标本及家猫对照标本的形态学分类，与同一批个体已有的独立分类结果之间的一致性。研究须直接、无损评估馆藏标本。可查阅馆藏照片，并在约定范围内对已保存的颅骨形态进行数字化测量。研究须明确新问题、比较计划和不确定性，并向具名接收方提交可移交的证据包。在证据及其局限性符合约定时，无显著结果或无法得出结论亦可满足交付要求（oecd-frascati-2015）。

苏格兰自然遗产机构（SNH）委托牛津大学野生动物保护研究组（WildCRU）研究这一关系。第 356 号委托报告记载了标本和照片评估、接触式三维数字化仪的使用，以及利用已有分类数据进行的计算比较，其中包括 Carlos Driscoll 提供的既有分类结果。NatureScot 的保护综述将该研究与相机陷阱野外调查列为不同任务。历史委托涉及更广的材料范围，其报告证明委托关系及研究实际开展情况。被建模案例须有自己的馆藏样本组、交付验收和前景记录（snh-wildcat-356；naturescot-wildcat-review-2019）。

这一动物学问题支持CPC 3.0 的较窄映射。范围排除野外生态调查、栖息地或种群监测、常规物种鉴定或符合性判定、活体或新标本采集、制备新标本、分子实验、工业生物技术，以及许可交易或自行开发的研发原件。遗传分类标签仅作为既有对照数据输入（unsd-cpc3-2025；naturescot-wildcat-review-2019）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-biological-sciences |
| classification_refs | CPC 3.0 81111；较窄 |
| covered_products | 受委托比较馆藏野猫及对照标本的物理形态与既有独立分类数据 |
| excluded_products | 野外生态调查；常规鉴定；活体或新标本采集；新标本制备；分子实验；工业生物技术；研发原件及许可 |
| representative_product | 一份已验收的馆藏野猫标本比较研究成果包 |
| production_route | 约定研究内容并调阅馆藏；开展实体评估并按需使用馆藏照片或接触式数字化测量；对同一批个体进行匹配比较；分析、审核及验收 |
| market_state | 已由委托方或具名接收方验收的完整、版本化研究成果包 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 研究一个约定的馆藏野猫及对照样本组的形态学分类与既有独立分类之间的一致性 |
| How much | 一份已验收的完整比较研究成果包 |
| How well | 可追溯的馆藏编号和对照数据对应关系；在约定范围内的观察评分和测量；排除数量和原因；含不确定性及局限性的比较结果；接收方验收记录 |
| How long or cycle | 一项委托研究，自首次可归属的馆藏工作至首次验收交付，包含此前的无效尝试和复测 |
| reference_flow_link | research_package |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的馆藏野猫标本比较研究成果包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品计数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 委托及接收方；研究问题；馆藏、纳入的标本编号集合及标本形态；纳入及排除规则；评估路线与复测范围；对照来源、分类依据与版本及同一批个体的重合情况；方法及数据版本；不确定性与局限性；时段、场址及供应商接口；验收标准与记录；归属及上游边界 |

在前景数据集中记录必需限定信息。报告、所列证据和验收记录合计为一份成果包。单件标本、照片评分、文件、复测和项目费用均不能作为参考数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | research_package | 物品数量 | Item(s) | 用 cp_acceptance 计数一份已验收成果包。中间版本和验收前修改均计入同一成果包。 |
| reference_basis | 全部清单行 | 声明的服务成果包数量 | Item(s) | 按参考流汇总，保留每项交换量的原声明单位。 |
| electricity_conversion | 各电力行 | 能量 | MJ | 保留账单或实测的 kWh，按同一用电供应接口仅换算一次，1 kWh = 3.6 MJ。 |
| specimen_linkage | 比较样本组 | 不重复的个体数 | Item(s) | 观察记录与对照索引使用同一个体标识。复测、多部位、缺失的评估方式和分析排除项与个体数分开记录。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 有约定研究问题和具名接收方，已有标本由指定馆藏保管，且约定样本组存在独立的既有对照数据源 |
| starting_condition_role | 利用既有馆藏和数据的前景委托研究 |
| product_classification_scope | CPC 3.0 81111 中的原创比较动物学研究 |
| recursive_input_rule | 外部提供馆藏调阅、数字化或数据访问时，使用具有明确边界的供应商清单。展开供应商过程后，以展开清单替代相应采购服务及重叠清单行。 |
| upstream_dataset_requirement | 匹配电力接口、实际馆藏服务与设备服务、计算所在地，以及案例中有证据支持的可归属运输、材料及废物处理。来源记录与建模输入分开。 |
| disclosure | 记录既有馆藏和数据截止点、馆藏和供应商边界、实际工作路线、匹配及排除个体、分配，以及供应商与验收证据缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| archive_entry | 馆藏标本与照片 | 纳入项目引起的目录查询、调阅、搬运、状态检查、有证据的运输和归还。使用约定样本组中既有的皮张、颅骨及馆藏照片。既有馆藏的历史采集和制备发生在声明起点之前。核对本项目的实物交接，单独记录可归属的馆藏变动或废物处理。 | snh-wildcat-356; eu-pef-2021 |
| assess_and_match | 形态评估与比较 | 纳入实际直接评分、有记录的馆藏照片查阅、约定范围内的接触式数字化测量、数据匹配、分析、审核和首次验收交付。纳入评估后判为不可用的材料，以及为交付实施的复测和修改。仅在有项目证据时，按不同材料供应、承运方式或废物流分别记录交换。仅查阅馆藏照片不能证明现场重新拍摄或使用了光学仪器。 | snh-wildcat-356; eu-pef-2021 |
| comparator_boundary | 外部分类数据 | 依据馆藏编号或经核实的对照表关联已有分类数据，记录来源及收到的版本。纳入可归属的档案提取、授权的数据导出、交付、传输、工作存储和分析。对照分类作为数据输入。产生既有分类的独立历史研究在本服务起点之前。记录供应商新发生的准备工作及其边界。遗传样品制取或分析、野外调查和后续管理均超出本 PCR 范围。 | snh-wildcat-356; naturescot-wildcat-review-2019; eu-pef-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| archive | 馆藏调阅与实物交接 | required | 受委托调阅、开展状态检查，并核对研究样本组和独立对照数据 | 前景研究 | 每参考流 |
| assessment | 实体形态评估 | required | 直接评估馆藏标本；采用照片查阅或接触式数字化测量时留存记录 | 前景研究 | 每参考流 |
| delivery | 同批个体比较、审核及交付 | required | 样本组匹配、比较、质量审核和验收交付 | 前景研究 | 每参考流 |

### 过程：馆藏调阅与实物交接（`archive`）

#### 输入

##### 产品流

###### 馆藏场址交流电（`archive_power`）

分配实际场址有记录的目录检索、调阅及归还时段用电。若馆藏服务已包含供电，核对供应商清单所含电量。

- 选定流：馆藏场址交流电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_archive_energy 分配馆藏场址实测时段用电，并与上级电表核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_archive_energy`
- 来源：snh-wildcat-356; eu-pef-2021

###### 馆藏野猫对照分类数据版本（`comparator_release`）

按提供方及版本登记项目收到的资料版本。该信息交换说明数据访问的交付，活动数据及供应商清单须另行取证。

- 选定流：馆藏野猫对照分类数据版本
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：按 cp_comparator 对约定样本组收到的每个不同版本计数一次。将子集和重复导出关联至其原版本。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_comparator`
- 来源：snh-wildcat-356

### 过程：实体形态评估（`assessment`）

#### 输入

##### 产品流

###### 评估场址交流电（`assessment_power`）

登记实际评分工作站时段、已记录数字化仪运行及复测应归属的用电。区分设备运行用电与房间共享供电。

- 选定流：评估场址交流电
- 流属性/单位：能量 / MJ
- 数量规则：按 cp_assessment_energy 记录互不重叠的供电时段，或记录共享实测时段内有依据的份额。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_assessment_energy`
- 来源：snh-wildcat-356; eu-pef-2021

###### 接触式数字化仪资本设备使用（`digitizer_use`）

委托范围采用接触式路线时，纳入实际测量馆藏颅骨所用的设备。须匹配经核实的设备及使用小时清单，并保持运行用电可追溯。

- 选定流：接触式数字化仪资本设备使用
- 流属性/单位：时间 / h
- 数量规则：按 cp_digitizer 汇总可归属的仪器小时数，包括应归属的设备设置、检查及复测。可用时关联兼容的设备使用清单。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_digitizer`
- 来源：snh-wildcat-356; eu-pef-2021

### 过程：同批个体比较、审核及交付（`delivery`）

#### 输入

##### 产品流

###### 分析及交付用交流电（`analysis_power`）

分配实际核对、比较、审核和交付所用的计算电量，包括应归属的工作存储。标明已纳入供应商清单的处理器或存储负荷。

- 选定流：分析及交付用交流电
- 流属性/单位：能量 / MJ
- 数量规则：依据 cp_delivery_energy 将可归属作业、审核和传输电量与所记录的场址或供应商供电接口核对。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_delivery_energy`
- 来源：snh-wildcat-356; eu-pef-2021

#### 输出

##### 产品流

###### 已验收的馆藏野猫标本比较研究成果包（`research_package`）

向委托方交付版本化报告和证据索引，涵盖约定样本组、方法、比较结果及局限性。在 cp_acceptance 核实约定范围及验收后确定参考数量。

- 选定流：已验收的馆藏野猫标本比较研究成果包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：snh-wildcat-356; oecd-frascati-2015

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_assignment | 馆藏、数字化及分析 | 分配前先按项目及实测时段细分。直接归属专用的调阅、评分、数字化和分析活动。对共享计量时段，负荷相近时按实测设备时间分配，负荷不同时按观测功率对使用时间加权。共享房间的支持负荷可在有代表性时按占用面积及时间分配。将项目份额及未分配负荷与实测总量核对。 | eu-pef-2021; snh-wildcat-356 |
| shared_comparator | 档案导出、计算及工作存储 | 专属的对照数据准备工作直接归属。共享导出或计算按资源用量匹配的作业时长或实测工作量分配。对所反映资源由存储占用驱动的情况，按观测占用数据量乘占用时长分配共享存储。所用驱动量必须匹配供应商时段，披露未覆盖活动。文件数、下载次数、分类结果、项目费用和论文均不能用于分配这些负荷。 | eu-pef-2021; snh-wildcat-356 |
| one_package | 设备服务、产出及不同委托 | 核对资本设备使用及运行电力边界，避免重复计电。索引所列数据表、修改版本及研究报告归入同一已验收成果包。另行委托的服务归属于各自范围。重大共同活动无法拆分或按因果关系归属时，将剩余共同清单披露为本独立服务单位的不完整部分。 | eu-pef-2021; oecd-frascati-2015 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_archive | archive | 标本实物交接证据 | custody_record | 馆藏及编号；个体对照表；部位；状态；路线；申请和调出日期；接收、转移及归还；未匹配材料；适用时记录运输方式和距离；可归属的材料和废物数量及处理去向 | 核实调出和归还记录，并将标本部位及观察关联至个体。依据运单或接收记录核实转移和材料记录。解决未核对的交接异常或披露异常及其影响边界。 | Item(s) | 每次调出与归还 | 从项目调阅至记录归还 | 实际馆藏、评估场址及转移接口 | 每参考流 | 馆藏账簿和项目对照表 |
| cp_comparator | archive | 对照数据版本及处理证据 | delivery_record | 提供方；来源及版本；版本发布日期；覆盖范围及授权提取；标识匹配和关联结果；导出作业时长；传输量；存储占用量和时长；供应商活动及时段 | 核实对照标签在本研究开始前已存在，且独立于本次形态评分。登记接收并与同一馆藏样本组关联。核对供应商与本地的工作量并记录匹配失败。 | Item(s) | 每个版本或约定导出 | 从获取到验收交付 | 实际馆藏、供应商和接收方处理接口 | 每参考流 | 来源、版本接收证明、对照表审核及实际工作量日志 |
| cp_scoring | assessment | 标本与影像观察证据 | observation_record | 个体及部位标识；观察来源；评分标准和版本；评分者及时段；原始及复评分；不适用、未观察或不可判定项；纳入与排除原因 | 逐项关联观察、馆藏实物或影像与个体。保留原始观察、重复评估及其不一致情况。 | Item(s) | 每次评估及复评 | 评估至验收交付 | 实际评估场址 | 每参考流 | 原始评分、标本索引、影像元数据及复评记录 |
| cp_digitizer | assessment | 接触式数字化仪使用 | session_record | 仪器及场址；馆藏编号；可用评估方式；日期及可归属小时；操作检查；失败和复测时段；供应商范围；设备清单边界 | 将经过校准的仪器时段及使用时间与所评估标本核对，并标明供应商已提供的设备使用和用电。 | h | 每次记录的使用 | 全部已记录评估，含复测 | 实际评估或供应商场址 | 每参考流 | 时段记录、检查、设备覆盖与供应商边界 |
| cp_archive_energy | archive | 实测用电 | meter_record | 场址；供电与电表标识；时段；kWh；设备和活动编号；时长及负荷；共享驱动量及覆盖；供应商重叠 | 读取分表或插座电表，并依据上级电表和实际作业日志核对各阶段分配。明确披露估算和缺失覆盖。 | kWh | 每个记录时段或工作时段 | 可归属项目工作至验收，以及必要时的标本归还 | 实际馆藏及供应商场址 | 每参考流 | 读数、时间戳、校准和电表平衡 |
| cp_assessment_energy | assessment | 实测用电 | meter_record | 场址；供电与电表标识；时段；kWh；设备和活动编号；时长及负荷；共享驱动量及覆盖；供应商重叠 | 读取分表或插座电表，并依据上级电表和实际作业日志核对各阶段分配。明确披露估算和缺失覆盖。 | kWh | 每个记录时段或工作时段 | 可归属项目工作至验收，以及必要时的标本归还 | 实际评估及供应商场址 | 每参考流 | 读数、时间戳、校准和电表平衡 |
| cp_delivery_energy | delivery | 实测用电 | meter_record | 场址；供电与电表标识；时段；kWh；设备和活动编号；时长及负荷；共享驱动量及覆盖；供应商重叠 | 读取分表或插座电表，并依据上级电表和实际作业日志核对各阶段分配。明确披露估算和缺失覆盖。 | kWh | 每个记录时段或工作时段 | 可归属项目工作至验收，以及必要时的标本归还 | 实际分析、审核、交付及供应商场址 | 每参考流 | 读数、时间戳、校准和电表平衡 |
| cp_acceptance | delivery | 参考产出 | acceptance_record | 委托；接收方；新颖性及范围；样本组与排除项；评分与比较子集；报告及证据版本；一致性及不确定性；接收方签收和日期 | 按约定成果包核实报告样本组及证据索引，记录首次验收或等效的接收方书面确认。 | Item(s) | 首次验收时 | 截至首次验收交付 | 委托方或获授权的接收方及实际项目场址 | 每参考流 | 版本化档案及接收方确认 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cohort_reconciliation | 评估及对照匹配 | 报告已评估和已有独立分类的个体集合、经核实的交集及各排除或未匹配组。以有记录的匹配子集为一致性统计分母。保留排除项和复测的工作量于清单总量。 | cp_archive; cp_scoring; cp_digitizer; cp_comparator; cp_acceptance | 样本组核对及可审计的分析分母 | snh-wildcat-356 |
| attribute_and_convert | archive_power; assessment_power; analysis_power | 汇总直接归属的 kWh 以及独立实测共享时段中有证据的因果分配份额。乘 3.6 一次得到 MJ。每个电表时段或供应商数量只分配给一组清单行。 | cp_archive_energy; cp_assessment_energy; cp_delivery_energy; cp_comparator; cp_digitizer | 每参考流的 MJ | eu-pef-2021 |
| normalize_inventory | 所有清单行 | 核对样本组、实物交接、供应商和分配后，汇总各独立交换量，以一份已验收成果包按每参考流报告。保留无法核实的数量缺口。 | cp_archive; cp_comparator; cp_digitizer; cp_archive_energy; cp_assessment_energy; cp_delivery_energy; cp_acceptance | 每参考流 | eu-pef-2021 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| matched_cohort | 研究证据 | 保留总体及纳入条件的局限、馆藏编号与个体对应、关联可靠性、数据源版本、缺失及损坏标本、每种评估方式、排除项和不确定性。单独处理有歧义的匹配，说明排除项如何影响可比性。 | cp_archive; cp_scoring; cp_comparator；已验收报告及索引所列观察 |
| measured_coverage | 前景与供应商范围 | 声明电表覆盖、校准、归属驱动量、已核对的残余量、估算量、处理和供应商边界、身份缺口及未解决的已知交换。区分记录为零、已核实未发生和缺失证据。 | cp_archive_energy; cp_assessment_energy; cp_delivery_energy; cp_digitizer; cp_comparator；保管交接及供应商记录 |
| comparable_scope | 数据集复用 | 仅比较研究问题、标本集合及形态、评估方式、独立且可比的对照分类、已记录的覆盖与不确定性，以及供应商和验收边界均相当的服务。 | 约定范围、cp_acceptance 及比较台账 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| check_delivery | research_package | 核实一项原创的委托比较动物学研究、约定的馆藏样本组，以及一份具有完整证据索引且已验收的报告成果包。核查接收方的实际确认。公开发表、单独文件和单件标本观察均不足以证明验收。 | snh-wildcat-356; oecd-frascati-2015 |
| check_lineage | 标本和对照 | 核查馆藏编号与个体的对照、标本调出与归还、数据源独立性与时间、版本接收、匹配及缺失项、排除原因和证据索引。确认一致性比较针对同一批个体，披露覆盖缺口与抽样局限的影响。 | snh-wildcat-356 |
| check_resource_coverage | 清单及上游 | 核查每参考流基准、兼容的流身份、用电单位换算、同类工作量分配及互不重叠的供应商和场址边界。将适用但未知的交换、数量、分配残余和无证据的处理路线显式保留为缺口。 | eu-pef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | 用于具有匹配边界及有证据上游接口的特定馆藏比较研究服务清单 |
| excluded_use | 野外调查、常规鉴定、推断当前种群、通用动物学研究替代数据或生成原始对照数据的清单 |
| required_metadata | 委托、接收方、问题、样本组及形态、馆藏及供应商场址、对照来源及重合情况、评估范围、交付版本与验收，以及归属和实物交接边界 |
| required_quality_disclosure | 缺失交换或身份、电表及供应商覆盖、不确定的关联、样本组排除项、未解决分配及代表性局限 |
| update_trigger | 样本组、馆藏、对照数据版本、评估方式、分配、供应商清单或验收范围变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | 联合国统计司，CPC 3.0 解释说明，2025 年 6 月 30 日，第 404 页，81111 及 81114 项。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=404 | 动物学属于生物科学研究，同时区别于环境科学和工业生物技术 |
| snh-wildcat-356 | literature | Kilshaw、Drake、Macdonald 及 Kitchener，SNH 第 356 号委托报告，摘要、致谢及第 1、4、4.1.1、4.1.3、4.2 和 6 节。报告推荐引文使用 2010 年，摘要列 2009 年。https://www.nature.scot/sites/default/files/2017-07/Publication%202010%20-%20SNH%20Commissioned%20Report%20356%20-%20The%20Scottish%20wildcat%20-%20A%20comparison%20of%20genetic%20and%20pelage%20characteristics.pdf | 具名委托及已开展的评估、馆藏协助、照片查阅、接触式数字化测量、接收既有对照、统计比较和报告局限。未采用资源数量或项目验收证据。 |
| naturescot-wildcat-review-2019 | official_guidance | NatureScot，《苏格兰野猫保护状态与活动综述》，第 26 页，物种行动框架工作目标 1–2。https://www.nature.scot/sites/default/files/2019-02/Wildcat%20in%20Scotland%20-%20Review%20of%20conservation%20status%20and%20activities_1.pdf#page=26 | 委托方确认 WildCRU 的形态比较研究，并将野外调查列为另一目标 |
| oecd-frascati-2015 | handbook | OECD，《弗拉斯卡蒂手册 2015》，第 2 章，第 2.5–2.8 节。https://doi.org/10.1787/9789264239012-en | 原创、存在不确定性、系统性和可移交的研发判据 |
| eu-pef-2021 | official_guidance | 欧盟委员会建议 (EU) 2021/2279，附件 I，第 3.2、4.4–4.6 节。https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | 系统边界、实际用电供应、初级数据、细分和因果分配 |
