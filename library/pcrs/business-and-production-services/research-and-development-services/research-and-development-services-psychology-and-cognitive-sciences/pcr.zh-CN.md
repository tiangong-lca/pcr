---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-psychology-and-cognitive-sciences
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
content_maturity: authored_methodology
---

# 非临床在线视觉搜索研究

## 1. 范围与适用性

本规则适用于有资助的原创非临床认知研究。研究团队就人类视觉搜索与记忆交付一套有据可查的研究成果。成果包包括新采集的成人浏览器任务行为记录、原创分析、已发布的研究报告及与该版本关联的研究材料。同一成果包也可包含对既有证据的计算再分析。研究机构依照资助方的研究目的开展工作，并向学术使用者发布成果。CPC 3.0 子类 81216 涵盖认知与计算心理学及其他多个心理学领域。本规则适用于其中范围更窄的在线原创研究。来源 `unsd-cpc3-81216`、`ukri-esrc-visual-search`。

实例为 Lee 和 Shanks（2023）发表于《Cognition》第 240 卷、文章号 105539 的论文《Conscious and unconscious memory and eye movements in context-guided visual search: A computational and experimental reassessment of Ramey, Yonelinas, and Henderson (2019)》。英国研究与创新署（UKRI）列明伦敦大学学院（UCL）为已结项的 ESRC 资助项目 ES/S014616/1 的牵头机构，并将该论文列入成果。论文正式发表版本致谢该项资助，报告了新开展的计算分析及两项已完成并预注册的成人志愿者在线实验。研究团队通过 Prolific 招募志愿者，在 Pavlovia 实施浏览器任务并分析新采集的行为记录。团队使用此前已发表的眼动数据开展再分析。两项新实验均未采集眼动数据。论文正式版本及关联的两个 OSF 项目共同构成一套实例成果。资助记录和 OSF 发布页面可证明资金支持及成果公开交付。声称获得合同验收时，须提供单独凭证。来源 `ukri-esrc-visual-search`、`ucl-learning-decision-lab`、`lee-shanks-visual-search-2023`、`osf-visual-search-one`、`osf-visual-search-two`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-psychology-and-cognitive-sciences |
| classification_refs | CPC 3.0 81216，心理学和认知科学研究与开发服务。本规则所指有资助的原创非临床在线视觉搜索研究范围窄于该子类。 |
| covered_products | 一套已完成的受资助研究成果，包含关于视觉搜索与记忆的原创成人浏览器行为观测及分析、已发布的研究报告和关联研究材料 |
| excluded_products | 日常教学、学习反馈或熟练度评分，身体或心理健康诊断、评估或治疗，心理干预的交付，消费者说服或营销优化，一般市场调查，单独的数据托管及已发布原创研究的许可或再利用 |
| representative_product | 一套已完成的非临床在线视觉搜索研究成果 |
| production_route | 确定受资助研究范围 → 准备并测试浏览器研究 → 招募并记录成人行为 → 分析及审核 → 发布研究结论与关联研究材料 |
| market_state | 已完成研究交付，且有可核验的正式发布版本和关联研究材料 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付含原创非临床在线视觉搜索证据和分析的研究报告或论文，以及可核对版本的关联研究材料和所属资助项目记录。 |
| How much | 一套已完成的研究成果 |
| How well | 将受资助研究范围、新采集的行为记录、已完成的分析及明确的发布版本关联至同一套成果。核查报告版本、关联材料标识及有据可查的可用性或访问条件。零结果或无定论的结果可依同一证据要求判定是否合格。 |
| How long or cycle | 从选定受资助研究的首项可归属准备工作起，至报告与其关联材料完成有据可查的发布和交付。记录日期、服务商数据保留截止点及后续修订的边界。 |
| reference_flow_link | `delivered_research_package` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的非临床在线视觉搜索研究成果包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 受资助研究及研究问题; 服务提供方及资助方角色; 成人非临床在线研究方式; 报告版本及关联材料; 完成证据及发布日期; 时间及场址覆盖; 共用资源及供应商层级的处理; 适用范围及重要清单缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| count_delivered_package | 参考产品 | 物品数量 | Item(s) | 使用 cp_release 对每项已识别的研究交付计一套。多项实验、存储库项目、预印本和正式发表版本属于同一交付时合计只计一套。清单量按每参考流记录。 |
| convert_metered_electricity | research_electricity, endpoint_electricity | 能量 | MJ | 保留原始 kWh、计量边界及时段。以可归属 kWh 乘以 3.6 换算为 MJ。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 可识别的受资助非临床视觉搜索及记忆研究问题，且资助范围内包括新采集的成人浏览器任务行为数据 |
| starting_condition_role | 资助记录和研究范围界定活动及责任方。从选定成果包的首项可归属准备工作开始核算。 |
| product_classification_scope | CPC 3.0 子类 81216 中范围较窄的受资助非临床在线研究 |
| recursive_input_rule | 用边界匹配的清单或单独有据的子项建模实际供应商服务层级。有直接测量时使用直接资源量，并核对供应商与自营环节的重叠。 |
| upstream_dataset_requirement | 将供电、硬件配置、平台交付及其他重要服务与实际技术、单位、地区、时期和范围匹配。披露供应商覆盖缺口。 |
| disclosure | 报告研究与发布边界、阶段及场址覆盖、共用资源分配驱动量、供应商层级、缺失数量和数据保留的截止点。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_research_delivery | 可归属于资助研究的工作 | 纳入研究准备和试测、外购招募、浏览器任务托管、终端可归属运行、研究计算和数据处理、再分析、审核与发布准备。将支持该成果的失败运行和返工所耗资源计入，即使相关行为结果未纳入分析。 | ukri-esrc-visual-search; lee-shanks-visual-search-2023; ghg-product-standard |
| b_prior_work | 既有证据及后续使用 | 纳入本成果获取和再分析既有证据的工作。将原始采集、日常教学、医疗服务、心理干预交付、市场研究及后续下载、再利用或实施排除在前景之外。按有凭据的发布截止点纳入研究数据保留。另行评估后续保留时予以披露。 | unsd-cpc3-81216; lee-shanks-visual-search-2023; ghg-product-standard |
| b_screen_resources | 重要辅助交换 | 筛查研究场址及参与终端用电、场所运行、硬件制造、招募、任务托管、外部计算、存储、网络传输及发布服务。实际发生时筛查实物材料、运输、设备废物、其他废物和直接排放。逐项记录额外的重要交换并说明排除依据。 | lee-shanks-visual-search-2023; ghg-product-standard |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| visual_search_research | 交付非临床在线视觉搜索研究 | required | 可核验的受资助研究、原创在线行为记录、已完成分析及相关成果发布 | 前景研究。分别追踪设计和准备、在线记录、分析和质量检查、发布和交付各阶段的资源。 | 每参考流 |

### 过程：交付非临床在线视觉搜索研究（`visual_search_research`）

采用同一个研究成果包标识核对阶段台账、研究范围、供应商用量和发布记录。仅保留环境定量记录及授权使用的汇总活动数据。项目拨款和志愿者报酬属于财务记录。按适用采集协议核定实物资源量和外购服务活动量。

#### 输入

##### 产品流

###### 研究工作场址用电（`research_electricity`）

将研究工作场址用电归至准备、分析和发布。识别电表已覆盖的计算机、显示器、制冷及本地服务器。

- 选定流：低压交流电
- 流属性/单位：能量 / MJ
- 数量规则：将可归属的计量电量由 kWh 换算为 MJ。由相应共用电量池扣除已直接归属的专用用电。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_power`
- 来源：`ghg-product-standard`

###### 参与终端用电（`endpoint_electricity`）

核算因参与研究而发生的设备用电，包括符合归属条件的未完成会话。与研究场址及平台用电分开核算。

- 选定流：低压交流电
- 流属性/单位：能量 / MJ
- 数量规则：使用可归属的实测 kWh，或将有据可查的运行功率 kW 乘以对应设备类别的可归属小时数。将 kWh 换算为 MJ 并披露估算依据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoints`
- 来源：`lee-shanks-visual-search-2023`; `ghg-product-standard`

###### 实际使用笔记本电脑的制造分摊（`laptop_manufacture`）

用于研究工作或浏览器任务的笔记本电脑制造影响达到重要性时予以核算。分别保留相关设备配置的清单，并将台式机、显示器和其他设备作为不同交换予以筛查。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：以匹配的笔记本电脑数量乘以可归属使用量与有记录或有据估算的寿命期总使用量之比，采用同一驱动量。对无重叠的份额求和。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_equipment`
- 来源：`ghg-product-standard`

###### 外购在线研究招募（`online_recruitment`）

能与实际服务事件匹配时，建模外购在线招募活动。识别供应商已覆盖的筛选、安排或管理活动。

- 选定流：在线研究招募服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按选定的供应商活动单位，对有凭证的范围内招募事件计数。志愿者报酬保留为财务证据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_recruitment`
- 来源：`lee-shanks-visual-search-2023`; `ghg-product-standard`

###### 研究平台交付（`browser_task_hosting`）

记录实验平台交付的浏览器研究运行服务。区分平台覆盖的供应商层级和单独供应的活动。

- 选定流：浏览器实验托管服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：供应商活动单位为单次运行时，对实际范围内运行计数，并记录测试、完成和未完成状态。核对供应商覆盖范围，并单独保留有凭证的其他供应商单位。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_task_host`
- 来源：`lee-shanks-visual-search-2023`; `ghg-product-standard`

###### 单独外购的研究计算（`hosted_analysis`）

用于支持分析或再分析且单独计量的 CPU 执行服务。其他实际计算类型达到重要性时分别建模。本地计算运行归于研究场址用电。

- 选定流：托管 CPU 计算服务
- 流属性/单位：CPU 时间 / vCPU h
- 数量规则：累加供应商报告的可归属 vCPU 小时。匹配配置并区分计算服务已涵盖的环节。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_compute`
- 来源：`lee-shanks-visual-search-2023`; `ghg-product-standard`

###### 单独供应的研究存储（`research_storage`）

在发布截止点前，纳入可归属且达到重要性的单独托管研究数据和材料。识别既有供应商清单已覆盖的数据、备份及运行时段。

- 选定流：托管研究数据存储服务
- 流属性/单位：数据存储时长 / GB h
- 数量规则：每个范围内时段将可归属存储 GB 乘以经过的小时数，按时段求和。记录供应商涵盖的数据复制及备份。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：基于采集计算（`calculated_from_collection`）
- 采集协议：`cp_storage`
- 来源：`lee-shanks-visual-search-2023`; `ghg-product-standard`

###### 可单独归属的数据传输（`network_transfer`）

对可单独识别且有凭据、可归属且达到重要性的研究交付数据传输建模，包括截止点前的发布。

- 选定流：网络数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：按匹配的覆盖范围和传输方向累加可归属传输 GB。扣除平台、托管或发布供应商已覆盖的传输。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_network`
- 来源：`ghg-product-standard`

#### 输出

##### 产品流

###### 已完成的非临床在线视觉搜索研究成果包（`delivered_research_package`）

服务商有据可查的研究交付由已发布结论及关联研究材料组成。共同完成同一研究交付的所有关联发布合计一套。

- 选定流：已完成的非临床在线视觉搜索研究成果包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：产品特定（`product_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_release`
- 来源：`ukri-esrc-visual-search`; `lee-shanks-visual-search-2023`; `osf-visual-search-one`; `osf-visual-search-two`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_direct | 成果包专属工作与资源 | 将有凭证的资源直接归至该成果包，包括相关试测、返工及未完成的会话。报告、研究代码和研究材料共同组成一项交付。如与无关研究或独立交付的研究服务共用资源，单独识别其资源份额。 | lee-shanks-visual-search-2023; ghg-product-standard |
| a_shared | 共用材料、设备及供应商活动 | 先按成果包、任务、供应商及计量边界细分，再分配共用资源池的剩余部分。采用与消耗相关的实测驱动量，例如设备运行小时数、可比 CPU 小时数或可归属的存储量与时长。分子和分母所用的地区、期间、单位及所含负荷须一致。将分配量及未解决的活动与原资源池核对。 | ghg-product-standard |
| a_pending | 放弃、未发布或独立工作 | 将确属其他研究或未发布成果的资源保留在相应项目记录中。纳入为选定成果提供支持的失败尝试。进行中的工作在满足资格要求前不计产出。独立活动及共用资源仍无法厘清时，记录重要缺口，暂缓提供完整值。 | ghg-product-standard; ukri-esrc-visual-search |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_release | visual_search_research | 已完成研究成果包 | 资助、研究和发布登记 | 成果包标识、提供方及资助方、范围、研究记录、报告版本和发布日期、关联材料标识及版本或具日期快照、访问条件及指定接收方或公开渠道 | 将资助范围、证明原创行为研究及分析的记录、研究报告及关联材料与同一次有据可查的交付匹配。保留公开标识或获授权的交付凭证。 | Item(s) | 每项成果包及关联发布 | 从首项可归属工作至有凭证的发布 | 提供方、资助方及发布渠道 | 每参考流 | 资助记录、活动和分析完成确认、发布通知或出版记录及关联存档 |
| cp_activity | visual_search_research | 阶段归属 | 工作及供应商活动台账 | 成果包、阶段、日期、场址地区、供应商、实测驱动量及单位、完成状态、测试、重运行、相关失败、直接及共用活动 | 将有记录的研究及交付工作归至各阶段与责任方。分配共用记录前核对时期及重叠范围。保留对应观测虽被排除但仍支持成果的资源活动。 | h | 每项任务或账期 | 准备至有凭证的发布，含范围内返工 | 研究工作场址和供应商服务地区 | 每参考流 | 工作日志、供应商活动、计量覆盖及核对后的项目台账 |
| cp_power | visual_search_research | 研究场址用电 | 电表及设备使用记录 | 电表边界、地区、电压、时段、kWh、覆盖负荷、直接用量及剩余驱动量 | 将场址读数与项目使用匹配。优先采用专用计量，并记录共用负荷及其可计量驱动量。 | kWh | 每个计量时段 | 准备至有凭证的发布 | 实际研究工作场址 | 每参考流 | 原始读数、覆盖负荷及归属和剩余用量的核对 |
| cp_endpoints | visual_search_research | 参与终端用电 | 获授权的汇总会话和设备用电记录 | 设备类别、地区、时段、任务相关设备小时数、功率 kW 或电量 kWh、汇总状态和覆盖 | 对获授权的会话活动汇总可归属设备使用量，纳入有用量凭据的未完成运行。使用实测电量或与设备类别匹配且有依据的运行功率。公开记录排除个人读数及标识。 | kWh | 每个覆盖的会话时段或设备样本 | 试测及研究记录，含相关重运行 | 实际研究终端所在地区 | 每参考流 | 汇总使用量、计量或设备功率来源、覆盖及不确定性记录 |
| cp_equipment | visual_search_research | 笔记本电脑制造分摊 | 硬件及使用台账 | 设备配置、设备数、可归属使用量、以相同驱动量计的寿命期总使用量、供应商覆盖 | 匹配实际使用的设备类型及其制造清单。以有凭据的寿命期使用量计算份额，并将用电分开核算。 | Item(s) | 每种配置及使用间隔 | 成果包活动及记录的整个设备使用寿命 | 研究工作场址和成人终端所在地，按地区汇总 | 每参考流 | 资产数量或有代表性的汇总记录、使用量及寿命假设记录 |
| cp_recruitment | visual_search_research | 在线招募供应商 | 供应商事件或订单记录 | 研究标识、供应商、实际事件及活动单位、地区、时段、状态以及重复或失败事件的核对记录 | 按合同范围核对场址记录和供应商事件总量。识别重叠活动并单独保留报酬记录。 | Item(s) | 每项事件或供应商时段 | 范围内试测及正式招募 | 实际招募服务地区 | 每参考流 | 供应商说明或用量导出记录及有凭据的活动单位定义 |
| cp_task_host | visual_search_research | 浏览器任务托管 | 平台用量汇总 | 研究标识、供应商、地区、单位、按状态分组的覆盖运行次数、期间、涵盖的计算、存储及传输 | 核对平台用量和研究汇总记录。仅在托管活动单位确为单次运行时对运行计数。确认平台组成并界定各项独立购买环节。 | Item(s) | 每个供应商计量时段或账期 | 范围内试测和研究运行至最后一次托管任务使用 | 实际托管服务地区 | 每参考流 | 供应商用量、所含层级凭证及成果范围核对 |
| cp_compute | visual_search_research | 托管 CPU 分析 | 供应商计算计量记录 | 作业类别、工作阶段、服务地区及配置、供应商单位、可归属 vCPU 小时及所含层级 | 汇总实测分析用量，纳入有凭据的项目专属重试。按已纳入直接清单的能源、硬件、存储及数据传输核对供应商边界。 | vCPU h | 每次运行或每个计量时段 | 范围内的准备、分析和发布工作 | 实际计算服务地区 | 每参考流 | 用量导出、计算配置及供应商服务范围 |
| cp_storage | visual_search_research | 单独托管存储 | 存储用量记录 | 成果包、可归属 GB、经过的小时数、存储地区、冗余及供应商覆盖 | 对发布截止点前可归属的存储时段汇总按时长计算的用量。添加单独清单前识别所选服务中的复制和备份。 | GB h | 每个计量时段 | 至有凭证发布为止的可归属存储 | 实际存储服务地区 | 每参考流 | 存储计量或供应商账单及有记录的服务边界 |
| cp_network | visual_search_research | 单独的网络传输 | 计量传输活动 | 来源及目的地区、传输方向、活动及单位、字节数、供应商覆盖和相关时段 | 将计量的供应商传输量与成果包匹配。添加单独的数据传输前，核对研究平台、托管方及发布渠道已涵盖的传输量。 | GB | 每个计量时段 | 准备至有凭证的发布 | 实际网络服务地区 | 每参考流 | 供应商或项目用量及重叠核对 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_deliveries | delivered_research_package | 对具有完成凭证及可识别发布版本的合格成果包计一套。使用同一个成果包标识关联报告、材料和同次交付的其他成果。 | cp_release | 合格成果包数量，单位 Item(s) | ukri-esrc-visual-search; lee-shanks-visual-search-2023 |
| calc_shared | research_electricity, endpoint_electricity, laptop_manufacture, online_recruitment, browser_task_hosting, hosted_analysis, research_storage, network_transfer | 将直接归属量与共用剩余量乘以成果包可归属的实测驱动份额所得的数量相加。从共用总量扣减专用数量和相应驱动量后计算剩余份额。采用核对后为正的驱动总量，并报告未解决的余额。 | cp_activity; cp_power; cp_endpoints; cp_equipment; cp_recruitment; cp_task_host; cp_compute; cp_storage; cp_network | 按适用交换单位表达的可归属量 | ghg-product-standard |
| calc_electricity | research_electricity, endpoint_electricity | 在匹配的场址和时段边界汇总以 kWh 表达的可归属电量。按设备功率和研究用时估算终端用电时，将有依据的 kW 乘以各计量设备类别的可归属小时数得到 kWh。将可归属 kWh 乘以 3.6 换算为 MJ。 | cp_power; cp_endpoints | 以 MJ 表达的可归属电量 | ghg-product-standard |
| calc_package_basis | 所有清单行 | 采用一致的单位和边界，按一套可识别的已交付成果对每项交换汇总。计算提供方的代表性均值时，采用有记录且可比的已完成成果包，将每项可归属交换总量除以独立的已完成包数。计数为零、尚有未解决的重要结转或范围不可比较时，无法计算均值。 | cp_release; cp_activity; 可归属交换量 | 每参考流的数量 | ghg-product-standard |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_release | 资格及发布 | 核对资助范围、实际开展的原创成人非临床行为研究、分析以及确切发布版本和关联材料。公开发布与合同验收分别举证。 | 资助及项目记录、已发布报告或交付凭证及关联材料标识 |
| dq_coverage | 清单覆盖 | 识别重要场址、终端、供应商层级、项目阶段、时期和单位。区分实测为零、有据的不适用、有据的估算和未知数量。 | 范围矩阵、供应商覆盖、计量或有据的估算及未解决的缺口记录 |
| dq_allocation | 共用及重复工作 | 提供归属、驱动量、余额、修订、相关失败测试及重复计入核查的凭据。分别界定既有研究的原始采集和本研究成果的后续使用。 | 研究及阶段台账、项目资源池及分配核对记录 |
| dq_privacy | 公开清单证据 | 前景数据包仅保留公开标识及获授权的汇总 LCA 记录。通过访问受控的原始记录核实来源，去除个人任务、健康、地址及身份信息。 | 数据访问条件、汇总摘录及有记录的披露检查 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | 服务与证据 | 核实受资助的原创视觉搜索研究使用了新采集的成人非临床浏览器行为证据。将研究工作与常规评分或教学、身体或心理健康评估、营销、干预及一般调查服务区分。核查再利用的数据及既有采集活动是否按边界处理。 | unsd-cpc3-81216; ukri-esrc-visual-search; lee-shanks-visual-search-2023 |
| v_count | 参考流 | 对有记录、已发布且具有关联研究材料的每套成果计一。资助、拟开展的研究、招募事件、任务运行、单独存档或资助项目结项本身不足以证明产出。 | ukri-esrc-visual-search; lee-shanks-visual-search-2023; osf-visual-search-one; osf-visual-search-two |
| v_quantities | 清单及发布 | 核实每项重要交换的可追溯期间、地区、供应层级、实物单位和采集记录。要求分配驱动有依据，并核对组合服务、设备和场址用电及传输层级。禁止用资助金额、志愿者报酬、人数或反应速度替代资源活动量。不得随 LCA 证据发布个人层面的记录。 | lee-shanks-visual-search-2023; ghg-product-standard |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 按一套已交付的非临床在线视觉搜索研究成果计的前景服务单元过程 |
| downstream_use | 研究确需该项已交付成果、且边界及产出基准匹配时，链接为可归属的研究服务输入 |
| allowed_use | 具有独立数量记录、供应商边界及发布凭证的可比受资助成人在线行为研究环境清单 |
| excluded_use | 个人层面报告、临床决策、心理干预设计或实施、消费者定向、证明研究有效性、整个资助项目足迹声明或研究结论的下游应用 |
| required_metadata | 成果包及发布版本、关联材料、资助方及提供方角色、活动阶段及时段、场址和供应商范围、排除的既有及下游活动和保留截止点 |
| required_quality_disclosure | 所有重要交换的完整性、采集证据及不确定性、无依据数量、供应商边界缺口、归一化基准与分配核对及地理或时间代表性 |
| update_trigger | 研究路线、数字服务或基础设施、产出或材料、清单边界、分配依据或重要覆盖的变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-81216 | official_guidance | [联合国统计司 CPC 3.0 解释性说明，2025 年 6 月 30 日，印刷页码 409，81216](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=409) | 权威上位子类及其认知与计算心理学范围 |
| ukri-esrc-visual-search | official_guidance | [英国研究与创新署 Gateway to Research，ES/S014616/1](https://gtr.ukri.org/project/A95256F9-C24A-40B9-B127-04A299E244E1)，项目状态、牵头机构、研究主题及 Publications 中的 Lee（2023） | 实际资助关系、项目结项及所报告成果 |
| ucl-learning-decision-lab | official_guidance | [UCL 学习与决策实验室](https://www.ucl.ac.uk/brain-sciences/pals/research/experimental-psychology/research/research-labs/learning-decision-making-lab)，研究介绍和成员 | 实验室对团队行为和计算研究的第一手说明 |
| lee-shanks-visual-search-2023 | literature | [Lee 和 Shanks（2023），Cognition 240，105539，DOI 10.1016/j.cognition.2023.105539，正式发表版](https://discovery.ucl.ac.uk/id/eprint/10175416/1/1-s2.0-S0010027723001737-main.pdf)，第 2、7 至 8 节及第 15 页“数据可用性”“致谢” | 新采集在线行为记录、招募、研究托管、既有数据再分析、实际成果及明确的资助说明。未提供项目环境数量。 |
| osf-visual-search-one | dataset | [OSF 8nfqj，Context-guided visual search](https://osf.io/8nfqj/)，公开项目元数据和顶层目录 | 实验一相关材料及模拟脚本的发布。LCA 证据仅保留公开标识和元数据。 |
| osf-visual-search-two | dataset | [OSF eyrhd，Context-guided visual search – 2 single-item recognition tests – smaller targets](https://osf.io/eyrhd/)，公开项目元数据和顶层目录 | 实验二相关材料的发布。LCA 证据仅保留公开标识和元数据。 |
| ghg-product-standard | standard | [温室气体核算体系《产品生命周期核算与报告标准》](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)，第 7 至 9 章 | 核算边界、采集与数据质量及按物理关系分配的原则 |
