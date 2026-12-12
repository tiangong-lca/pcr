---
pcr_id: pcr.business-and-production-services.research-and-development-services.interdisciplinary-research-and-development-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 跨学科研究与开发服务

## 1. 范围与适用性

本 PCR 适用于受委托在既有户外公共空间开展的干预前现场研究。共同的研究问题是：不同时段、季节和地点的热环境与老年人的热感受、公共空间使用及主观社交体验有何关联。研究团队设计具有新颖性、系统性且结果存在不确定性的研究，按声明的空间位置和时间窗口将自然环境观测、工程模拟与结构化社会科学调查相结合，交付一套综合研究成果。在遵守数据保护要求的前提下，保留分析方法和足以支持复现或迁移的证据。参见 `oecd-frascati-2015` 和 `unsd-cpc3-rd-2025`。

西班牙贝阿赛因的巴伦代因片区提供了有文献记录的案例。KALELAGUN 研究团队结合了分季节问卷、附近官方气象站与调查时段匹配的实测数据及微气候模拟，并综合解释三者之间的关系。模拟给出空间上的相对估计，研究没有对行人所在位置的模拟结果进行完整的定量验证。由资助方支持的设计指南及贝阿赛因将其用于首个试点，展示了跨学科研究形成公开成果的路径。上述资料未提供 LCA 前景数量或非公开的委托方验收记录。参见 `serra-barrendain-2026`、`ehu-kalelagun-guide` 和 `beasain-barrendain-pilot-2025`。

单独委托的常规调查、缺少社会科学分析或共同研究问题的工程模拟，以及互不关联的专业报告组合，均不属于本 PCR。排除施工、常规监测、独立咨询以及无事先委托、为销售而自行开发的研发原件。观测到的关联属于基线研究。后续施工、场地长期运行、预期降温、社会结果变化和避免的环境负荷均在研究服务清单之外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.interdisciplinary-research-and-development-services |
| classification_refs | CPC 3.0 81300，涵盖跨学科研发服务中的较窄范围。 |
| covered_products | 受委托开展的干预前户外公共空间现场研究，整合物理环境研究、微气候模拟和针对老年人体验及空间使用情况的结构化研究。 |
| excluded_products | 单一学科研发、常规检测或调查、并列提供的各学科服务、独立设计咨询、施工、自行开发的研发原件及许可。 |
| representative_product | 一套经委托方验收的微气候与老年使用者基线现场研究综合成果包。 |
| production_route | 委托与共同研究方案 → 相互关联的环境观测与现场调查 → 模拟与联合分析 → 核验、交付和委托方验收。 |
| market_state | 委托成果包有验收记录，研究服务完成。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成受委托的跨学科基线现场研究并交付综合成果。 |
| How much | 1 项，即一套经委托方验收的现场研究成果包。 |
| How well | 验收版本包括环境研究与调查方法、时空关联、含已知局限的综合分析及交付清单。核对委托方约定的质量和完整性标准。 |
| How long or cycle | 从共同研究范围获批至委托方验收的一次基线研究，包括可归属的返工。记录实际日期和现场时间窗口。 |
| reference_flow_link | `accepted_campaign` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经委托方验收的跨学科公共空间基线现场研究成果包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 委托和现场研究编号、研究问题及其不确定性、干预前的场地与状态、目标人群及调查方法、观测时段和空间单元、气象站及实际所用现场仪器的来源、模型版本和验证程度、关联方法及数据匹配覆盖范围、报告版本和组成清单、质量标准及委托方验收日期、服务开始与资源核算结束日期、供应方及上游范围。 |

在数据集元数据或等效记录中声明上述限定信息。一次踏勘、一份问卷、一次模拟、一章报告、一份文件副本或一次提交均不构成额外的一套验收成果。按项比较前，将暴露覆盖范围、研究问题和约定核验要求有实质差异的服务归入不同配置。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | accepted_campaign | 物品数量 | item | 1 项为一套完整验收的现场研究成果包。item 为公共参考单位 Item(s) 的显示别名，换算系数为 1。使用 cp_acceptance 核对委托、成果包和验收记录。 |
| energy_conversion | field_electricity; analysis_electricity | 能量 | kWh | 使用计量时段的能耗。仅对有证据的负荷和时段，按时间积分功率记录。保留原始单位，需换算时使用 1 kWh = 3.6 MJ。 |
| travel_basis | field_car; field_rail | 运输活动量 | 按清单行声明使用 vehicle-km 或 passenger-km | 小客车按每个车辆行程段计入一次实际可归属的车辆距离。铁路按实际乘客距离记录。匹配上游数据集及乘员分配方式。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已委托的基线现场研究，已约定范围、共同研究问题、既有公共场地、场地配置档案、现场准入条件和委托方验收标准。 |
| starting_condition_role | 用于归集方案设计、现场研究、分析与交付的起始记录。既有公共空间是研究对象。 |
| product_classification_scope | CPC 3.0 81300 中较窄的受委托跨学科研发服务。 |
| recursive_input_rule | 通过供应方交付接口表示外购的研发工作，并显式链接一次上游数据。直接盘查供应方活动时，核对范围并去除重叠的汇总投入。 |
| upstream_dataset_requirement | 对电力、外购运输、耗材、废物处理、可归属设备份额及适用的供应方服务分别链接范围和单位相容的数据集，披露缺失的重大链接。 |
| disclosure | 说明委托与验收证据、供应方范围、研究地点与基线日期、上游覆盖、主观反馈与实测和模拟数据的区别，以及验收时点的归集终止边界。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_research | 整个现场研究 | 从研究方案设计纳入至有文件证明的验收，包括踏勘与招募、环境证据获取、调查准备与采集、关联分析、模拟、核验、成果包制作与交付。计入可归属的未成功踏勘和重复运行。 | oecd-frascati-2015; serra-barrendain-2026; ghgp-product-standard-2011 |
| boundary_existing_site | 既有场地和观测 | 将既有构筑物、植被、使用者原有活动和背景气象视为基线条件。纳入项目现场活动及属于服务范围且有证据的调查参与者新增出行。适用时计入本项目临时设备的拆除及其废物。 | serra-barrendain-2026; ghgp-product-standard-2011 |
| boundary_gate | accepted_campaign | 归集至基线成果包验收。排除后续实施与施工、后续独立研究和委托方使用，以及预计的环境、社会收益和避免的负荷。 | ehu-kalelagun-guide; beasain-barrendain-pilot-2025; ghgp-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| field | 委托、共同研究方案与现场证据 | required | 所有适用的现场研究 | 设计并取得可在时间和空间上关联的环境证据和结构化社会科学证据。 | 每参考流 |
| analysis | 工程模拟与综合分析 | required | 所有适用的现场研究 | 处理证据、比较模型和调查结果，并说明差异及不确定性。 | 每参考流 |
| acceptance | 成果包制作与委托方验收 | required | 所有适用的现场研究 | 核验综合成果、保留证据，并取得一套完整成果包的验收记录。 | 每参考流 |

### 过程：委托、共同研究方案与现场证据（`field`）

#### 输入

##### 产品流

###### 现场用电（`field_electricity`）

实际发生时，纳入项目控制的数据记录、仪器充电及其他现场操作的用电。公共气象站的观测数据用于溯源，不将气象站的全部电力归属于本研究。

- 选定流：现场设备供电点的电力
- 流属性/单位：能量 / kWh
- 数量规则：按现场研究标记归集现场电表或充电记录中互不重叠的用电时段并求和。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_field_power`
- 来源：`ghgp-product-standard-2011`

###### 现场小客车运输（`field_car`）

当小客车出行由现场工作或受委托踏勘引起，且服务为外购或有相容的运输数据集时纳入。

- 选定流：小客车运输服务
- 流属性/单位：运输活动量 / vehicle-km
- 数量规则：按唯一车辆行程段核对线路和距离，适用时计入本研究返程，并对共享行程段使用可归属份额。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard-2011`

###### 现场铁路客运（`field_rail`）

使用铁路时，纳入可归属的研究人员行程及本研究额外要求参与者到场的行程。

- 选定流：铁路客运服务
- 流属性/单位：运输活动量 / passenger-km
- 数量规则：按归属份额对记录的铁路行程逐人汇总实际乘坐距离。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_travel`
- 来源：`ghgp-product-standard-2011`

###### 调查表用纸（`field_paper`）

实际打印调查表时计入耗用纸张，包括试打和可归属的损耗。

- 选定流：非涂布印刷纸
- 流属性/单位：质量 / kg
- 数量规则：按纸张规格核对发放量和可用退回量。称重或按纸张面积与定量将张数换算为质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_consumables`
- 来源：`ghgp-product-standard-2011`

###### 现场一次电池（`field_alkaline_cell`）

仅在项目耗用该类电池时记录。其他实际使用的化学体系和尺寸分别列行。

- 选定流：AA 型碱性一次电池
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：按发放及退回记录统计耗用的 AA 型碱性电池，包括可归属的无效现场访问。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_consumables`
- 来源：`ghgp-product-standard-2011`

###### 可归属的现场记录仪（`field_logger`）

部署项目控制的记录仪时纳入上游设备份额。用电与设备制造分别核算。

- 选定流：便携式温度数据记录仪
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：按照声明的设备范围，用有记录的本研究记录仪使用小时数除以有证据的记录仪可服役小时数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_field_equipment`
- 来源：`ghgp-product-standard-2011`

#### 输出

##### 废物流

###### 废弃调查表纸张（`field_paper_waste`）

记录本研究废弃并进入有记录的处理途径的调查表纸张。留存的证据材料不计为废弃。

- 选定流：废非涂布印刷纸
- 流属性/单位：质量 / kg
- 数量规则：汇总在现场分类和交接记录中经称量的净质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghgp-product-standard-2011`

###### 废现场一次电池（`field_alkaline_waste`）

单独记录废 AA 型碱性电池，使用实际交接或贮存状态和处理途径。

- 选定流：废 AA 型碱性一次电池
- 流属性/单位：质量 / kg
- 数量规则：用实测净质量或实测批次平均单节质量及分类废物记录核对退回的废电池。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：`ghgp-product-standard-2011`

### 过程：工程模拟与综合分析（`analysis`）

#### 输入

##### 产品流

###### 场内分析用电（`analysis_electricity`）

纳入模拟、调查数据处理、综合分析和交付准备的计算及直接可归属的辅助用电。若同一表计覆盖成果包的最后处理，在本行记录该用电。

- 选定流：分析设备供电点的电力
- 流属性/单位：能量 / kWh
- 数量规则：按声明的计量边界，汇总完成、失败和重复任务的直接计量电量及按物理依据分摊的电量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_compute`
- 来源：`ghgp-product-standard-2011`

###### 外购云计算（`analysis_cloud_cpu`）

实际使用外包 CPU 实例时纳入，记录实际实例类型及供应方服务区域，并将供应方涵盖的电力和设备计入上游服务范围。

- 选定流：虚拟 CPU 计算服务
- 流属性/单位：计算活动量 / vCPU-hour
- 数量规则：按实际任务和账单记录汇总专用及可归属的供应方 vCPU 小时。缺少可计量的供应方证据时不得直接换算成用电量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_cloud`
- 来源：`ghgp-product-standard-2011`

###### 可归属的分析工作站（`analysis_workstation`）

当项目控制的台式计算机工作站用于分析时，纳入上游制造份额。重大实际设备用量按具体设备另列。

- 选定流：台式计算机工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：在相容的设备范围内，计算有记录的现场研究相关工作负载占有证据的工作站可服役时间的比例。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_analysis_equipment`
- 来源：`ghgp-product-standard-2011`

### 过程：成果包制作与委托方验收（`acceptance`）

#### 输出

##### 产品流

###### 经委托方验收的跨学科公共空间基线现场研究成果包（`accepted_campaign`）

仅在委托方验收记录确认现场证据、模拟、结构化调查分析和综合解释属于同一委托范围及版本时，计入这一联合成果包。

- 选定流：经委托方验收的跨学科公共空间基线现场研究成果包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 item
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：`unsd-cpc3-rd-2025`；`serra-barrendain-2026`

每行仅记录一个原子交换。清单中的现场用电、出行方式、耗材、废物和计算设备按实际发生情况纳入。实际发生的其他重大交换分别列成具体行，例如其他出行方式、云计算加速器使用时间或供应方服务。在参与者、现场组、分析组、分包方和面向委托方的出版环节之间核查资源并去重。记录有证据支持的未发生项，披露未解决的覆盖缺口。

## 7. 分配与联产品处理

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| allocate_joint_service | 所有清单行 | 将专用工作及可归属的返工归入综合现场研究。环境数据集、调查证据、模拟和报告各部分共同构成一次交付。若与另一项独立签约成果共用资源，优先细分工作和计量范围。 | ghgp-product-standard-2011; serra-barrendain-2026 |
| allocate_shared | 现场与分析清单 | 对与其他研究或活动共用的资源，优先按计量细分，或采用与资源池、核算期和地点相符且有证据的物理驱动因素。现场及计算用电优先使用按任务计量的能耗，其次使用具备物理依据的工作负载及持续时间。出行采用项目专用行程段或有记录的共享距离归属。耗材采用按任务记载的发放与退回净量，设备采用可服役的容量时间。将本项目、其他用途和未分配的资源份额与同一个总量核对，包括已纳入计量范围的空闲或共用辅助负荷。记录重大余量和适用限制。 | ghgp-product-standard-2011 |
| allocate_supplier | 现场与分析清单 | 使用范围已声明且相容的运输和供应方服务数据集。供应方数据含燃料、电力、制冷或设备时，避免在前景重复录入相应数量。使用真实的项目耗用证据或有依据的适用代理数据。价格份额、答卷数量或预期未来收益本身不足以作为物理驱动因素。 | ghgp-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_field_evidence | field | 匹配的环境和社会证据 | 现场记录 | 场地与位置键、时间戳与时区、气象站来源与所用仪器编号、实测变量、调查方案版本、匿名受访者或场次标识、暴露和缺失标记 | 按文件规定的地点和时间规则关联环境及调查记录，保留仪器质控和气象站空间适用性信息，保护参与者数据。 | 观测和答卷记录 | 每次现场工作 | 声明的全部窗口及缺口 | 声明的公共空间区域和匹配气象站 | 每参考流 | 现场记录、气象站数据提取日期、抽样和知情同意记录以及受保护的匹配日志 |
| cp_field_power | field | 现场用电 | 电表记录 | 电表编号、电路范围、起止读数、时段、设备清单、项目任务标签、其他负荷 | 对项目控制设备单独计量，或将充电电量日志与相同时段的供电表计核对。 | kWh | 每个计量时段或每次充电 | 完整研究周期，含安装、退场和返工 | 项目控制的现场和充电地点 | 每参考流 | 电表检查、读数、上下级表计核对和不确定性 |
| cp_travel | field | 可归属的现场出行 | 行程记录 | 行程编号、日期、目的、交通方式及车辆配置、起终点、距离及证据、人数、获益任务编号、返程段 | 以车票、出行日志或里程表核对行程。记录本研究新增的行程并对共享车辆行程段去重。 | 按交通方式使用 vehicle-km 或 passenger-km | 每个行程段 | 所有可归属出行，包括未成功访问 | 适用的现场、采集点、参与者和供应方路线 | 每参考流 | 路线凭证、交叉核对、归属记录和返程覆盖 |
| cp_consumables | field | 实际耗用的物料 | 库存发放记录 | 物料规格、发放和退回数量、项目标记、实测质量或纸张尺寸和定量、废损量 | 逐项按库存和现场记录核对发放量减可用退回量，计入试用和废损。 | 按行使用 kg 或 item | 每次发放、退回和计数 | 规划及全部现场工作 | 现场及发料点 | 每参考流 | 称量记录、库存台账、产品规格及库存核对 |
| cp_waste | field | 实际现场废物 | 废物记录 | 废物类型、实测净质量或批重及数量、贮存或转移记录、处理途径、任务编号 | 对分类后的废物流称重并核对转运记录，记录至交付边界仍暂存的数量。 | kg | 每次盘点或交接 | 从安装到已验收研究收尾 | 现场库存和废物承包商交接点 | 每参考流 | 称重或废物凭证、交接记录、未明确途径的披露 |
| cp_compute | analysis | 场内计算与成果包制作用电 | 计量和任务记录 | 电表与主机编号、电网区域、任务编号、时段、kWh 或带时间戳的功率记录、任务类型与运行时长、空闲和辅助负荷范围、重试 | 将任务时间窗口与电表读数匹配。优先采用实测电量；对共享负荷，在分配前按相同时段核对计量结果并采用负载驱动因素。 | kWh | 每项任务及计量时段 | 准备、模拟、调查数据处理、综合分析、成果包制作、核验及重做 | 项目控制的计算及核验地点 | 每参考流 | 任务日志、分时段电表记录、辅助负荷核对及敏感性证据 |
| cp_cloud | analysis | 外包 CPU 计算 | 供应方用量记录 | 供应方地点或区域、实例类型、计费时段、vCPU 数量和时长、任务编号、计费及预留时间、所提供清单的范围 | 将可归属任务与供应方实际用量和账单核对，保留上游服务范围。 | vCPU-hour | 每项任务或用量时段 | 本研究全部外包运行、重试及归属的空闲时段 | 已确定的供应方区域 | 每参考流 | 供应方用量日志、服务范围和可得的计量边界 |
| cp_field_equipment | field | 设备制造份额 | 资产和任务记录 | 资产型号和编号、供应范围、研究使用小时、可服役小时、其他用途或空置、供应方清单 | 将研究部署或计算任务日志与资产登记表关联，记录可服役容量的证据。 | item | 每次部署或每台设备的工作时段 | 项目使用期及有记录的服役寿命基准 | 声明的项目设备和场所 | 每参考流 | 部署记录、资产登记表、寿命情景的上下限 |
| cp_analysis_equipment | analysis | 设备制造份额 | 资产和任务记录 | 资产型号和编号、供应范围、研究使用小时、可服役小时、其他用途或空置、供应方清单 | 将研究部署或计算任务日志与资产登记表关联，记录可服役容量的证据。 | item | 每次部署或每台设备的工作时段 | 项目使用期及有记录的服役寿命基准 | 声明的项目设备和场所 | 每参考流 | 部署记录、资产登记表、寿命情景的上下限 |
| cp_joint_analysis | analysis | 综合分析证据 | 带版本的分析记录 | 模型版本与外部气象输入、位置和时段、关联调查记录键、对比设计、覆盖和缺失情况、验证程度、不确定性 | 保留两个学科如何共同支持分析的证据，说明气象站观测、模型估计和参与者反馈之间的差异。 | 分析记录 | 每次证据关联、模型版本和签署 | 基线至最终修订 | 研究区域、观测和计算记录 | 每参考流 | 可复现的比较、去标识化的匹配审计及模型质控 |
| cp_acceptance | acceptance | 已验收的现场研究成果包 | 验收记录 | 委托编号、研究编号、约定的验收标准、报告版本、组成部分清单、交付日期、委托方验收编号和日期 | 将验收记录与综合成果核对，确认完整性并去除临时报告、补交和重复交付记录。 | item | 每次交付及验收 | 从研究启动至委托验收 | 委托方交付接口和执行机构 | 每参考流 | 协议、验收确认及带版本的成果包清单 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_inventory | 所有清单行 | 对每个物理量，将互不重叠的各资源记录乘以有证据的研究归属份额，并在已验收的研究范围内汇总各部分。保留未取整的分子合计，纳入可归属的失败和重复尝试。本单元过程的分母是由委托方记录确定的一套验收成果包。 | cp_acceptance, cp_field_power, cp_travel, cp_consumables, cp_waste, cp_compute, cp_cloud, cp_field_equipment, cp_analysis_equipment | 每参考流的可归属交换量 | ghgp-product-standard-2011 |
| calculate_shared | 现场和分析的共用资源 | 研究归属份额等于本研究的物理驱动量除以相同资源池、时段和设备或地点的物理驱动总量。专用资源采用直接计量数量。对每项共用资源核对本研究、其他用途及未分配份额之和等于一，且每份均在零与一之间。上级表计覆盖子表时只扣除该子表一次。 | cp_field_power, cp_travel, cp_consumables, cp_compute, cp_cloud, cp_field_equipment, cp_analysis_equipment | 按研究和资源池满足守恒的数量 | ghgp-product-standard-2011 |
| calculate_paper | field_paper | 按张计量时，将同尺寸纸张发放净张数乘以记录的纸张面积（平方米）和定量（克每平方米），再将克数除以 1,000。可得时采用实测净质量。 | cp_consumables | 每参考流耗用纸张的千克数 | ghgp-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_coverage | 现场与分析证据 | 披露时间窗口、场地覆盖、实际样本与缺失情况、时区及匹配规则、气象站的空间偏移、模型假设、实测和模拟数据的区别以及样本人群限制。记录匹配排除项并保留匿名化核验证据。 | 现场和分析记录、知情同意程序及模型质控 |
| quality_inventory | 现场与分析清单 | 优先使用直接计量、活动日志及供应方一手记录的数量和日期。对重大共用资源和替代数据，报告中心值以及证据支持的高低活动量或分配情景及假设，按适用情况采用有证据的活动量下界，并从同一表计总量、行程范围、供应方用量时段或发出库存确定上界。若边界涵盖整个共用活动而非仅本研究，须披露。逐一对照总量及相容系统范围核对各情景。无法确定重大缺失数量或份额的上下界时，标记清单完整性尚未解决。禁止用通用研究数量范围填补，缺测也不得直接填零。 | 原始记录、观测时段、计量及路线精度、供应方范围、基于证据的情景边界与已核对余量 |
| quality_configuration | accepted_campaign | 保留委托与验收证据、稳定版本及隐私控制记录。说明服务声明的性能，探索性关联不能视为因果效应。 | 委托、版本清单、验收及分析证据 |

## 9. 验证规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_integration | field; analysis; acceptance | 核验共同研究问题的新颖性和不确定性、所声明的研究方案、实际的共同场地与时间关联，以及同时使用物理证据和结构化社会研究的一项成果。核实可得证据区分实测、模拟及反馈数据。单纯附加一门学科或只开展常规服务时，不适用本 PCR。 | unsd-cpc3-rd-2025; oecd-frascati-2015; serra-barrendain-2026 |
| validate_acceptance | accepted_campaign | 要求对所声明的成果包提供一项可追溯的委托方验收并核对全部必需限定信息。单项专业工作、同一验收交付的补充件、访问场次、受访者、模拟时数和文件副本均不得代替参考单位。 | serra-barrendain-2026; ehu-kalelagun-guide |
| validate_ledger | 所有清单行 | 核对一套成果包的分母、有限且非负的数量、互不重叠的任务和表计归属、资源平衡，以及相符的运输和供应方模型。仅纳入项目实际引起的资源和废物交换。披露缺失链接、余量和有依据的敏感性区间；重大缺口未解决时不得认定完整。 | ghgp-product-standard-2011 |
| validate_gate | 整个现场研究 | 研究服务清单排除后续施工、未来减排或未来社会结果。比较分析、咨询、施工或知识产权组成部分具有独立经济产出时，检查其独立记录。 | unsd-cpc3-rd-2025; beasain-barrendain-pilot-2025; ghgp-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 受委托的跨学科研究服务的前景单元过程数据集。 |
| downstream_use | 为采购配置相符的研究服务提供清单链接，并分别追溯上游数据集。 |
| allowed_use | 按已确定及验收的基线配置和有文件支持的服务边界归属清单。 |
| excluded_use | 仅按项数比较、判定干预效果、科学批准、避免的影响、独立工程或调查服务以及知识产权估值。 |
| required_metadata | 全部参考流限定信息、参与者数据保护、现场与模型证据、归属期、实际上游覆盖和验收记录。 |
| required_quality_disclosure | 数据缺口、出行方式和能源来源、证据关联局限、共用资源假设、余量、上下界及其对完整性的影响。 |
| update_trigger | 委托、研究配置、证据覆盖、模型、供应方、分配驱动因素、验收定义或边界发生实质变化时更新。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-rd-2025 | official_guidance | [联合国统计司 CPC 3.0 解释说明，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=410)，第 404、408–410 页 | 第 8 部类及第 81 大类背景；813、8130 和 81300 的学科整合要求；与专业领域研发服务及原件的相邻类别区别。 |
| oecd-frascati-2015 | official_guidance | [OECD 弗拉斯卡蒂手册 2015](https://doi.org/10.1787/9789264239012-en)，第 2 章 §§2.2–2.4、2.7–2.8 | 研发判定条件、成果的记录与可迁移性及与常规相关工作的界限。 |
| serra-barrendain-2026 | literature | [Serra 等，老年群体的户外环境舒适性、公共空间使用和主观社交体验](https://doi.org/10.3390/urbansci10090513)，§§2–4、补充资料 S1 和资助声明 | 一手现场研究方法及整合证据、模型局限、地区资助方编号。该研究未建立服务清单系数。 |
| ehu-kalelagun-guide | literature | [巴斯克大学 KALELAGUN 设计指南](https://web-argitalpena.adm.ehu.es/pdf/UAQPD256619.pdf#page=3)，卷首、CM03 | 资助方支持的联合研究成果及研究设计含义的报告示例。 |
| beasain-barrendain-pilot-2025 | official_guidance | [贝阿赛因 2025 年 9 月 26 日市政决定](https://www.beasain.eus/es/noticias-es/180-gobierno-municipal/7136-las-obras-de-reforma-de-barrendain-plaza-se-preve-que-comiencen-en-enero) | 说明指南的试点使用及后续施工的独立采购。 |
| ghgp-product-standard-2011 | standard | [WRI/WBCSD 产品生命周期核算与报告标准](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard-EReader_041613_0.pdf)，第 7–10 章 | 边界、一手活动记录、物理归属、避免重复核算与不确定性。 |
