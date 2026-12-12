---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-chemical-sciences
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 低密度聚乙烯表面光氧化实验室研究

## 1. 范围与适用性

本 PCR 适用于受委托或由资助任务明确界定的实验室研究服务。研究对象为已知低密度聚乙烯（LDPE）薄膜在受控光照风化下的表面化学变化，旨在探究尚未明确的关系，并借助红外光谱和有记录的对照解释所声明的表面氧化终点，例如羰基相关吸光度的变化。应明确接收方、约定的研究范围、原创性问题、新颖性、结果不确定性、计划开展的研究以及可转移的证据包（oecd-frascati-2015）。记录完整的无显著结果或未能得出结论的结果也可满足约定交付条件。

WEATHER-MIC 联合征集项目及其联盟最终报告记录了受资助的实验室风化研究，其中使用红外光谱表征低密度聚乙烯的表面氧化（weather-mic-joint-call；weather-mic-final-report-2019）。Zvekic 等独立利用时间序列红外光谱研究了低密度聚乙烯和其他聚合物的光化学变化（zvekic-ldpe-infrared-2022）。Martínez-Romo 等专门使用红外指标研究了低密度聚乙烯薄膜的光氧化（martinez-ldpe-film-2015）。本 PCR 涵盖低密度聚乙烯固体表面化学任务。数量与交付须以建模项目自身的活动及验收记录为准。

CPC 3.0 按研究主题区分研发服务。聚合物表面化学这一重点支持在符合条件的研究阶段与 81112 建立较窄的映射关系（unsd-cpc3-2025；unsd-cpc3-rd-2026）。排除常规成分、纯度检测或合规检验（8344），以地球与环境科学为主要目标的研究（81114），化工过程研发或放大（81122），面向产品性能的材料工程（81126），独立交付的跨学科研发（81300），现场环境归趋或生态毒理研究，商业制造，自行开发以供出售的研发原件（81400），以及许可（73330）。适用性取决于研究问题和约定的交付物。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-chemical-sciences |
| classification_refs | CPC 3.0 81112；较窄 |
| covered_products | 已知低密度聚乙烯薄膜表面光氧化的特定实验室研究服务 |
| excluded_products | 常规检测或认证；现场环境归趋或生态毒理；工艺放大；材料工程；商业制造；待售研发原件；许可 |
| representative_product | 一份已验收的低密度聚乙烯表面光氧化研究服务包 |
| production_route | 研究规划、试样准备、受控实验室风化、光谱测量、结果解释与首次验收交付 |
| market_state | 委托方或资助任务指定接收方按约定范围验收的一份完整服务包 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 研究一个有记录的低密度聚乙烯表面光氧化问题并交付约定的研究服务包 |
| How much | 一份完整且已验收的研究服务包 |
| How well | 约定的问题及范围；试样和对照的可追溯性；光谱及其解释；不确定性和局限；验收记录 |
| How long or cycle | 从有记录的项目起点至首次验收交付的归属研究期，包含验收前的重复工作 |
| reference_flow_link | research_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的低密度聚乙烯表面光氧化研究服务包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 项目和接收方；委托或资助任务范围；化学问题与知识缺口；低密度聚乙烯牌号、薄膜形态、添加剂披露及试样来源；风化与对照范围；表面氧化终点；光谱和解释范围；平行试验、无效运行及重复试验；报告与数据版本；验收证据及日期；时段与场址；自有和外包接口；分配及清单局限 |

前景数据集须记录所有限定信息。将版本明确的报告、编有索引的数据和光谱、结果解释及不确定性披露合并计数。单项测量、论文、文件、时长、资助金额和试样质量均不可作为参考数量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | research_service | 物品数量 | 件 | 使用 cp_acceptance 将一份已验收的服务包计为一件。中间版本及验收前的修订计入同一服务包。 |
| same_reference | 所有清单行 | 声明的服务包数量 | 件 | 按每参考流汇总数量。各交换的分子量保留其声明单位。 |
| meter_unit | 各电力行 | 能量 | MJ | 保留 kWh 电表读数，对同一供电接口按 1 kWh = 3.6 MJ 转换一次。保留电表和时段标识。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 对已知低密度聚乙烯薄膜开始开展归属研究时，有记录的任务范围和明确的接收方；记录既有知识和已有试样 |
| starting_condition_role | 连接上游供给和处理的前景实验室研究服务 |
| product_classification_scope | CPC 3.0 81112 内的实验室表面光氧化化学研究 |
| recursive_input_rule | 单独采购的服务采用范围明确的供应商清单。逐项展开外购服务时，使用细分生产清单替换该服务清单。 |
| upstream_dataset_requirement | 匹配试样形态和牌号、场址与供电接口、公用工程及耗材质量、设备和服务商范围、运输路线及处理去向 |
| disclosure | 声明实际对照与重复试验、场址与时间截止点、留存试样、供应商边界、排除项及未解释残余。识别缺失的上游和处理连接。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| study_route | 所有过程 | 纳入规划、试样准备、受控风化与对照、光谱测量、解释、质量复核和首次验收交付。该工作产生的废物即使在验收后收尾和处理，所需资源也须归属该服务。纳入归属该项目的校准、背景测量、无效或取消的运行及验收前的重复工作。将每项运行连接到其试样或对照和项目。 | weather-mic-final-report-2019; zvekic-ldpe-infrared-2022; oecd-frascati-2015 |
| supply_route | 前景和供应商 | 从摇篮到交付的结果须连接上游材料及公用工程供应、相关设备设施、实际运输和有记录的废物处理。匹配各实际载体、牌号及供应接口。服务交付止于首次验收。此截止点之外的后续客户使用、发表和许可不在范围内。 | eu-pef-2021; unsd-cpc3-2025 |
| waste_route | 留存试样与废物 | 核对已准备、拆分、消耗、移交、留存和废弃的低密度聚乙烯。分别记录各废物流数量和处理方式，并连接技术系统内的处理活动。仅在排放点有具体物质、环境介质和数量证据时，增列相应的直接基本流。光谱变化本身不能确定排放量。 | eu-pef-2021; weather-mic-final-report-2019 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| preparation | 研究规划与试样准备 | required | 所有服务；明确范围并追溯低密度聚乙烯试样 | 前景研究 | 每参考流 |
| exposure | 受控风化与对照 | required | 实际研究批次，使用内部或服务商接口 | 前景研究 | 每参考流 |
| spectroscopy | 光谱测量与测量复核 | required | 实际实验室测量；区分内部和外购作业 | 前景研究 | 每参考流 |
| delivery | 结果解释与验收交付 | required | 一份完成的服务包，含应归属的计算与复核 | 前景研究 | 每参考流 |
| closeout | 物料核对与废物处理 | required | 所有服务；记录实际废物处理和试样留存 | 前景研究 | 每参考流 |

### 过程：研究规划与试样准备（`preparation`）

#### 输入

##### 产品流

###### 未风化低密度聚乙烯薄膜（`ldpe_film`）

领用薄膜用于研究试样或对照。匹配实际薄膜牌号、供应商和批次，并核对库存净领用量。

- 选定流：未风化低密度聚乙烯薄膜
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：采用 cp_material 计量应归属的薄膜净领用量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material`
- 来源：weather-mic-final-report-2019; martinez-ldpe-film-2015

###### 实验室交流电（`preparation_power`）

在声明的供电接口纳入可归属的规划、试样准备及共用设施负载。

- 选定流：实验室交流电
- 流属性/单位：能量 / MJ
- 数量规则：通过 cp_energy 使用已核对的电表及阶段日志。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy`
- 来源：eu-pef-2021

###### 用于接触试样器具冲洗的去离子水（`rinse_water`）

仅在使用该供应等级的水时纳入。识别现场制水清单中已包含的上游进水。

- 选定流：用于接触试样器具冲洗的去离子水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：采用 cp_material 记录领用质量，或依据记录的密度和状态换算实测体积。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material`
- 来源：eu-pef-2021

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：受控风化与对照（`exposure`）

#### 输入

##### 产品流

###### 实验室交流电（`weathering_power`）

纳入风化箱及可归属的环境控制负载。通过批次实测电量及有依据的装载份额核对共用或并行运行。

- 选定流：实验室交流电
- 流属性/单位：能量 / MJ
- 数量规则：采用 cp_energy 计量归属的运行、启动和待机时段。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy`
- 来源：eu-pef-2021; weather-mic-final-report-2019

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：光谱测量与测量复核（`spectroscopy`）

#### 输入

##### 产品流

###### 实验室交流电（`spectroscopy_power`）

纳入内部仪器及其直接相关工作站负载，包括背景测量、检查、无效扫描和重复测量。

- 选定流：实验室交流电
- 流属性/单位：能量 / MJ
- 数量规则：采用 cp_energy 计量并核对仪器使用时段的电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy`
- 来源：zvekic-ldpe-infrared-2022; eu-pef-2021

###### 外购低密度聚乙烯试样衰减全反射傅里叶变换红外测量服务（`external_atr_measurement`）

仅在外购且服务方交付测量数据包时纳入。识别实际交付内容与已包含的服务方资源。

- 选定流：外购低密度聚乙烯试样衰减全反射傅里叶变换红外测量服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：采用 cp_supplier 记录已验收且范围明确的服务方测量包数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_supplier`
- 来源：zvekic-ldpe-infrared-2022; eu-pef-2021

###### 纤维素实验室仪器擦拭布（`cellulose_wipe`）

仅在仪器维护确实用到该材质时纳入。分别记录其他实际耗材。

- 选定流：纤维素实验室仪器擦拭布
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：采用 cp_material 记录可归属的净领用干质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_material`
- 来源：eu-pef-2021

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：结果解释与验收交付（`delivery`）

#### 输入

##### 产品流

###### 实验室交流电（`delivery_power`）

纳入结果解释、复核、数据打包和首次交付的归属电量；共用仪器工作站的同一时段仅分配一次。

- 选定流：实验室交流电
- 流属性/单位：能量 / MJ
- 数量规则：通过 cp_energy 使用工作站和支持设施的归属电量记录。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy`
- 来源：eu-pef-2021

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收的低密度聚乙烯表面光氧化研究服务包（`research_service`）

该产品流包含指定接收方所验收的约定版本报告和证据集。

- 选定流：已验收的低密度聚乙烯表面光氧化研究服务包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：oecd-frascati-2015; unsd-cpc3-2025

##### 废物流

##### 基本流

### 过程：物料核对与废物处理（`closeout`）

#### 输入

##### 产品流

###### 实验室交流电（`closeout_power`）

如发生收尾试样及废物处理，纳入可归属的实际用电。区分已经归属研究的早期运行时段及废物接收方已纳入的用电。

- 选定流：实验室交流电
- 流属性/单位：能量 / MJ
- 数量规则：采用 cp_energy 记录可归属的收尾负载。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy`
- 来源：eu-pef-2021

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废弃低密度聚乙烯薄膜试样（`discarded_ldpe`）

记录实际分类收集的试样废物；按已测试、留存与废弃状态核对未暴露和已暴露材料。

- 选定流：废弃低密度聚乙烯薄膜试样
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：采用 cp_waste 记录净外运质量和处理去向。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：weather-mic-final-report-2019; eu-pef-2021

###### 废纤维素仪器擦拭布（`discarded_wipes`）

在擦拭布废物流移交处理时纳入。记录污染状态及接收方废物分类。

- 选定流：废纤维素仪器擦拭布
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：通过 cp_waste 记录应归属的废弃状态净质量及处理凭证。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：eu-pef-2021

###### 收集的含低密度聚乙烯残留物的器具冲洗废水（`collected_rinse_wastewater`）

仅适用于实际收集并移交处理的该股废水。依据凭证记录实际污水管网接口或其他液体废物去向。

- 选定流：收集的含低密度聚乙烯残留物的器具冲洗废水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：采用 cp_waste 记录净移交质量，或依据记录的密度和状态换算实测体积。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：eu-pef-2021

##### 基本流

根据实际路线，为每项额外来源流或废物流新增独立标识、采集协议和基准的清单行。视实际情况筛查项目运输、包装、清洁材料、仪器替换件、通风和其他设施负载。记录各项目是否发生、实测数量或有记录的零值，以及缺少的记录。采用实际路线和实测或有记录的数量。将缺失的清单记录标记为缺口。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_and_shared | 项目及共用设备 | 优先通过实测电表和物料记录按项目或批次细分。无法拆分的共用资源按实测因果驱动量分配，例如仪器使用时段的积分负载；同时风化的试样仅在实测验证因果关系后按占用容量和时长分配。核对分配量、残余量和电表或物料总量。应纳入的资本设备采用有依据的使用寿命、项目用量及共用资产的敏感性分析。 | eu-pef-2021 |
| research_iterations | 被否决的试验、对照和验收 | 归属为已验收研究服务的重复工作、对照、无效测量及纠正工作，包括没有获得可用数据的作业。单独披露独立终止且无验收输出的研究清单，并区分该研究与已验收服务的资源。 | oecd-frascati-2015; weather-mic-final-report-2019 |
| additional_deliverables | 混合任务和留存材料 | 优先将可直接追溯的投入归属对应交付物。独立验收的工作需单独声明输出并按有依据的物理关系归属。若无法合理拆分，披露不可分割的联合清单，并标注本单项服务清单不完整。服务包内的索引光谱与报告不另分输出份额。将留存试样记为存量，并按实际记录废物处理，不自动计入回收抵扣。 | eu-pef-2021; oecd-frascati-2015 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | delivery | 参考输出 | acceptance_record | 协议或资助文件；项目；研究问题；接收方；文件和数据集版本；验收标准；签收日期；局限 | 将约定范围与版本明确的报告及证据集核对。根据签署的完成证明或接收方确认记录核实首次验收。 | 件 | 首次验收时 | 完整声明任务期 | 委托方或资助任务成果接收方以及项目场址 | 每参考流 | 约定交付物、版本清单和签署的验收证明或等效证据 |
| cp_energy | preparation; exposure; spectroscopy; delivery; closeout | 专用或共用电力 | meter_record | 场址；供电接口及电压；电表和设备标识；时段；kWh；运行状态；运行、阶段和项目；分配份额；不确定性 | 按时段读取经校准的插座电表或分表。与研究记录、受控运行安排及上一级电表核对。共用负载记录实测因果驱动量及无法解释的残余。 | kWh | 各记录时段和各次运行 | 实际项目开始至验收及相关收尾 | 所有实际受控场址及自有供电接口 | 每参考流 | 校准、时间覆盖及对电表总量的核对 |
| cp_material | preparation; spectroscopy | 单项领用材料 | weighing_record | 材料及等级；批次；来源；试样或使用标识；净质量或体积和密度；期初和期末存量；收货及退回 | 称量实际领用材料的去容器净质量，或采用经核实的移交记录。核对供应商与客户提供的材料、对照、重复试验、试样移交和剩余库存。 | kg | 各批次、领用及退回时 | 全部研究期，包含无效作业 | 实际实验室或材料供应商场址 | 每参考流 | 校准秤或经核实的记录数量、供应凭证及存量台账 |
| cp_supplier | spectroscopy | 外购衰减全反射傅里叶变换红外测量服务 | delivery_record | 服务方；交付物和版本；试样与运行标识；范围；验收；供应商数据；已纳入的供给和废物 | 查验已验收的供应商测量包及其归属清单。明确已包含的公用工程、运输、材料和处理。 | 件 | 每次范围明确的交付时 | 服务商实际工作日期 | 实际服务商设施及服务接口 | 每参考流 | 服务商记录、验收及清单范围核对 |
| cp_waste | closeout | 单项废物移交 | receiver_record | 流；材料或污染状态；日期；质量及皮重或体积及实测密度；暂存变化；接收方及处理 | 逐批称量分类废物的去容器净质量，或使用接收方记录。确认实际处理，并以试样或废物标识核对废物、留存试样和库存。即使安排在验收后外运，也需登记由本研究产生的废物。 | kg | 每批及每次移交 | 项目归属废物产生至记录的收尾 | 实际项目实验室及下游接收方 | 每参考流 | 平衡核对、发运及接收凭证、处理证据和实测或已记录数量 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| convert_electricity | preparation_power; weathering_power; spectroscopy_power; delivery_power; closeout_power | 将应归属的实测电量（kWh）乘以 3.6，得到同一供电接口的 MJ 数值。仅转换一次。 | cp_energy; 实测 kWh | MJ | eu-pef-2021 |
| sum_attributed_inventory | 所有清单行 | 核对实测分配、配置、存量和实际移交后，按独立交换汇总记录量。以一份已验收服务包表示每参考流的总量，并保留原分子单位或记录一次换算。 | cp_acceptance; cp_energy; cp_material; cp_supplier; cp_waste | 每参考流 | eu-pef-2021 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| study_trace | 实验室研究任务 | 将项目及问题绑定至每个实验系列、对照、无效运行、重复试验、光谱集和解释。记录为交付服务包提供支持的作业。 | 研究计划；试样及运行台账；cp_acceptance |
| quantity_trace | 实际资源及废物总量 | 分别披露电表覆盖、校准、缺失时段、共用负载驱动量、分配残余、供应商覆盖以及估计量或缺失量。未知量属于清单缺口。 | cp_energy; cp_material; cp_waste; cp_supplier |
| comparability | 服务描述 | 仅在化学问题、材料形态、对照和重复范围、交付物、科学证据完整性及清单边界等效时比较。单凭服务包数量不能证明等效。 | cp_acceptance; oecd-frascati-2015 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| check_scope | research_service | 验证原创实验室低密度聚乙烯表面化学问题、明确的接收方、约定范围，以及已验收的版本化报告和证据集。拒绝按运行、试样、文件或出版物计数。 | unsd-cpc3-2025; unsd-cpc3-rd-2026; oecd-frascati-2015 |
| check_units | 所有清单行 | 核实一个计数型参考产品、相符的参考基准和已关联的协议、交换单位及可追溯的一次转换。 | eu-pef-2021 |
| check_runs | 实验室作业与计量 | 核对试样、使用时段及电表台账，覆盖受控运行、无效作业、重复试验及分配的待机或辅助负载。对照内部和服务商清单，避免重复交换。 | weather-mic-final-report-2019; zvekic-ldpe-infrared-2022; eu-pef-2021 |
| check_completeness | 供应商、废物与排放 | 适用的实测交换、处理路线、供应商层级或流身份仍待解决时，数据集应标记为不完整。区分经证实的未发生、记录零值和未知。将各排放与具体环境证据关联。 | eu-pef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | 声明边界内的化学研究服务清单，附匹配的上游及处理连接 |
| excluded_use | 常规检测模板；通用化学研发基准；环境归趋结果；产品合规或优越性声明 |
| required_metadata | 项目与接收方；问题、材料和案例范围；对照及实际研究时段；报告与数据版本；验收；场址；边界和供应商；分配及废物去向 |
| required_quality_disclosure | 缺失记录、电表覆盖、供应商与处理缺口、未解决流身份、代表性及归属不确定性 |
| update_trigger | 范围、试样状态、实际路线、运行或供应商覆盖、资源分配、验收或处理发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | 联合国统计司，《中央产品分类》第 3.0 版解释性说明，2025 年 6 月 30 日，第 404 页及 81114、81122、81126、81300、81400、8344 和 73330 条目。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=404 | 化学科学研发服务的官方分类及相邻范围边界；不提供清单系数 |
| unsd-cpc3-rd-2026 | official_guidance | 联合国统计司，《中央产品分类第 3.0 版介绍》研讨会讲义，第 27 页。https://unstats.un.org/unsd/classifications/Workshops/AddisAbaba2026/Session4-Introduction-to-the-CPC-Ver-3-0.pdf#page=27 | 说明 CPC 3.0 从早期按研发阶段区分转向按研究主题区分 |
| weather-mic-joint-call | official_guidance | JPI Oceans，WEATHER-MIC（2016–2018）获批联合征集项目。https://jpi-oceans.eu/en/weather-mic-2016-2018 | 资助和联盟工作范围的一手证据；不证明采购方验收、服务清单或类别平均值 |
| weather-mic-final-report-2019 | literature | WEATHER-MIC 联盟项目最终报告，第 2–3 页及 WP1，JPI Oceans。https://jpi-oceans.eu/sites/jpi-oceans.eu/files/managed/Publications%20files/weather-mic-how-microplastic-weathering-changes-its-transport-fate-and-toxicity-in-the-marine-environment.pdf#page=2 | 记录受资助研究，包括 BMBF 项目 03F0733A/B 以及 FTIR 表征与紫外光有关的低密度聚乙烯表面氧化；仅作为化学研究任务证据 |
| zvekic-ldpe-infrared-2022 | literature | Zvekic、Richards、Tong 和 Krogh（2022），Environmental Science: Processes & Impacts 24，52–61 页。https://doi.org/10.1039/D1EM00392E | 对低密度聚乙烯及其他聚合物光化学变化的独立时间序列 ATR-FTIR 一手研究；支持范围和证据关联，不沿用数量或实验条件 |
| martinez-ldpe-film-2015 | literature | Martínez-Romo 等（2015），Journal of Spectroscopy，586514，以及 2017 年图例更正。https://doi.org/10.1155/2015/586514 与 https://doi.org/10.1155/2017/3878546 | 用红外分析研究低密度聚乙烯薄膜光氧化的一手证据。未沿用该研究的实验数量、图中数值或过程条件。 |
| oecd-frascati-2015 | handbook | 经济合作与发展组织，《弗拉斯卡蒂手册 2015》，第 2 章第 2.5–2.8 节。https://doi.org/10.1787/9789264239012-en | 区分系统性原创研究与常规检测，并为保留不确定结果的证据提供依据 |
| eu-pef-2021 | official_guidance | 欧盟委员会建议文件 (EU) 2021/2279，附件一，第 3.2.1–3.2.2、4.4.2–4.4.4、4.5 及 4.6 节。https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng | 边界、一手数量、供电接口、细分、物理分配及数据质量原则 |
