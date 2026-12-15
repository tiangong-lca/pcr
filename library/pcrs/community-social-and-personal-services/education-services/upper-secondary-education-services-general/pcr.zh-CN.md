---
pcr_id: pcr.community-social-and-personal-services.education-services.upper-secondary-education-services-general
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 英格兰含 OCR Chemistry A 的两年制面授 A-level 课程

## 1. 范围与适用性

本 PCR 适用于英格兰高中阶段教育机构全日制面授的学术 A-level 项目，限定经记录的两年科目组合中包含 Cambridge OCR Chemistry A H432。纳入受监督的化学实验和各学员实验能力认证所需的教学及评价，以及声明科目组合的学术授课、形成性评价、安排的学习支持和终期笔试。该项目旨在为后续学术学习奠定基础。OECD 将英格兰 A-level 列为 ISCED-P 344 普通教育，可衔接高等教育，并在同一表中将 T Levels 列为 ISCED-P 354 职业教育。仅凭实验教学不能判定项目类型。

以 Hills Road Sixth Form College 为实例。Ofsted 实地观察了剑桥校区实际提供的 A-level 课程，化学是较受欢迎的学科之一。学院资料列明两年制 H432 教学与考核、科学实验室及实验技术员支持。学院 2026 年成绩公告佐证了实际结束两年学习的队列和包含化学的科目组合。应依据所研究队列适用的课程版本和实际教学、实验、考试记录确定边界。公开的教学实例及个人成绩不能代表所有学员的科目组合或队列清单。

排除普通初中、含 T Levels 在内的高中职业路径、单科补习、远程教学、独立外部考生服务或单独重考，以及无关科研和受托实验室检测。对带有既有实验记录或转入科目的学员，应记录项目边界并核对服务交付。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.upper-secondary-education-services-general` |
| classification_refs | CPC 3.0 92330，限英格兰包含 H432 Chemistry A 的学术 A-level 路径 |
| covered_products | 高中教育机构提供的包含校内授课、受监督化学实验及所声明科目组合综合考核的两年制学术 A-level |
| excluded_products | 其他教育层级、含行业实习的职业资质路径、单独考试或重考、独立补习和商业实验室服务 |
| representative_product | 向一名学员完整交付的含化学 A 的声明 A-level 路径 |
| production_route | 学术授课、教学实验室和技术支持、校园学习支持及组织终期考核 |
| market_state | 已提供的正规学术教育服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付含 OCR H432 教学、受监督的实验及终期考核的两年学术 A-level 科目组合 |
| How much | 向队列中一名独立学员提供一份经核实的完整路径 |
| How well | 记录声明科目的实际教学及参与、受监督的实验及终期考核。实验能力认证和考试成绩与交付路径计数分别记录。 |
| How long or cycle | 有记录的 Year 12、Year 13 队列周期直至终期考核和可归属收尾。含课程准备、学期假期以及有依据并已关联的延期服务。 |
| reference_flow_link | `delivered_alevel_pathway` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付的含化学 A 的学术 A-level 路径 |
| 参考流属性 | 物品数量（Number of items） `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位组（Units of items） `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 教育机构、实际校区与队列; 英格兰 A-level ISCED-P 344; 科目组合与资质颁发机构; 获批 H432 规格及考点实验安排; 交付日历与报告时段; 纳入条件与实际交付记录; 考务与外部考生的区分; 实验室资产及资源覆盖; 场址边界及共享分配; 实测与估计数据及未处理缺口。 |

计数单位“件”对应所引单位组的原生标签 Item(s)。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_pathway` | 授课、受监督实验及终期考核 | 物品数量（Number of items） | 件 | D 为两年内接受声明科目组合规定的项目组件并参加必需终期考核的独立学员数。依据关联的课堂、观察到的实验及考试记录，并核实合理便利或补足活动。一次完整交付计一条路径，与考试或实验能力认证结果无关。仅凭名额、进出门禁或拨款时数不能计入。 |
| `separate_delivery_intervals` | 教学与资源记录 | 时间 | min | 区分计划时段、实际教学和实验在场、技术员准备、预订但无人使用的时段、学习支持及考试日使用。排除同一学员同时发生的重复时段，核实重复、延期或转入活动的供方与实际日期。覆盖程度与参考数量分开报告。 |
| `reconcile_reagent_units` | 实验室实物记录 | 质量和体积 | kg 和 m3 | 化学用品及其废弃物按原始单位和物质形态分别记录。仅在需要时采用与声明浓度及条件相符的密度换算投放体积。区分整配方质量、有效成分及稀释用水，同一配方与其所含成分不能重复计入采购投入。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 英格兰高中教育机构筹备获批的学术队列、声明科目组合、Chemistry A 版本、实验支持和考核计划。 |
| starting_condition_role | 采集可归属的两年教学、实验准备和实际操作、学习支持与考核、相关场地和资产使用及核实的废物流向。 |
| product_classification_scope | 实体校园提供的含 Chemistry A H432 及其学习和实验支持的学术教育服务，归入 ISCED-P 344。 |
| recursive_input_rule | 供应方有凭证的备料、阅卷或废物处理服务只计一次。相应外购服务数据未包含的物理交换方可另行拆分。对同一学员的教育交付在负责机构边界上只计一次。 |
| upstream_dataset_requirement | 电力、供热、化学品纯度与配方、耗材、资产、承运和实际污水或危险废物去向须对应实测的物理交换。记录供应方已覆盖阶段及场址和年份。 |
| disclosure | 披露队列与科目、活动与考核覆盖、实验方式、共享场地及外部考生、采购和耗材单位、废物组成和去向、供能配置与相关资产寿命。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_academic_learning` | 科目授课、学习支持与考核 | 纳入可归属的授课、教学准备、属于声明课程的学术项目、课程学习支持及实际提供的考试。查明分科排程及实际学员参与。排除独立补习及后续高等教育。自行在家学习及学员或员工的日常通勤不属于校内项目边界。若声明课程要求由校方安排出行且有实际承运清单，纳入其中重要的交通服务。 | `ofsted-hills-2025`, `hills-chemistry`, `hills-results` |
| `bound_supervised_practical` | 校内化学实验全过程 | 纳入技术员备料、实际演示、受监督的个人或共享实验、考核支持、清洗、储存和废物管理。允许共用装置时，多个学员可分别形成观察记录，实物操作仅作为一次台位活动。以本地活动和清单确认实际物料及设备。 | `ocr-h432`, `hills-prospectus`, `hills-chemistry` |
| `bound_assessment_service` | 笔试与实验能力认证 | 计入适用的准备、监督实验、终期笔试运行、试卷和答卷、运输及外聘阅卷。实践考核包含在一次教学活动中时，实物只计一次。区分通用考试中心服务、此前获得的认证以及独立外部或重考服务。 | `ocr-h432`, `hills-separate-exams`, `hills-chemistry` |
| `bound_campus_phases` | 校园支持与设施 | 纳入可归属的教室、实验室、共享自习空间、通风供暖或制冷，以及准备、活动及适用假期期间的公用设施与设备运行。明确区域、计量期间及校园设施连接关系。相关耐用设备和建筑构件按完整寿命计入。 | `hills-financials`, `hills-study-centre`, `hills-prospectus`, `eu-pef-2021` |
| `bound_lab_release_routes` | 废物、纳管与实际直接排放 | 追踪废溶液、单独收集的受污染材料、可复用器材与清洗水实际接收路线。适用时按有记录的特性及手续归属危险废物收运及获准排水。核实的直接排放与已收集废物及下游处置分列。不得假定排入水槽或采用排放抵扣。 | `ea-waste-classification`, `ocr-h432`, `eu-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `academic_delivery` | 学术课程与学员路径 | required | | 交付声明科目组合并核对各必修项目参与。 | 1 件 |
| `chemistry_practicals` | 实验技术准备与受监督操作 | required | | 记录实际课程、测试及补做活动的计量投入与共用装置。 | 每参考流 |
| `laboratory_residues` | 器材清洗与废物交接 | required | | 记录实际分流、清洗体积及有凭证的接收去向。 | 每参考流 |
| `terminal_assessment` | 终期笔试运行 | required | | 区分符合条件的校内队列与独立考试。 | 每参考流 |
| `campus_resources` | 校园公用设施及共享学习支持 | required | | 将运行归属到教学、实验、考核和支持服务。 | 每参考流 |
| `programme_assets` | 校园及实验室设备资产 | required | | 按关联寿命建模制造、维护、更换及退出。 | 每参考流 |

### 过程：学术课程与学员路径（`academic_delivery`）

#### 输入

##### 产品流

###### A-level 纸质学习练习册（`training_text`）

计量发给声明科目组合的学习练习册，不计退库，并区分图书馆可复用藏书。

- 选定流：A-level 纸质学习练习册
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_teaching`
- 来源：`ofsted-hills-2025`, `hills-enrolment`

###### 课堂教学用未涂布复印纸（`classroom_copy_paper`）

记录可归属科目的有日期课堂印刷，区分考试及无关活动。该质量流适用于纸厂出厂的非涂布打印纸或复印纸。若所选数据集止于纸厂且其他环节尚未计入配送，另计实际场址配送。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_teaching`
- 来源：`ofsted-hills-2025`, `hills-enrolment`

#### 输出

##### 产品流

###### 已交付的含化学 A 的学术 A-level 路径（`delivered_alevel_pathway`）

经核实声明周期内的教学、实验及终期考核参与后，每名关联学员只计一次。

- 选定流：已交付的含化学 A 的学术 A-level 路径
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`collect_pathway`
- 来源：`oecd-isced-344`, `ofsted-hills-2025`, `hills-chemistry`, `ocr-h432`

### 过程：实验技术准备与受监督操作（`chemistry_practicals`）

#### 输入

##### 产品流

###### 实验室去矿物质水（`lab_demineralized_water`）

记录实际外购或场内制备的实验纯水，区分制备损失与计量边界。

- 选定流：实验室去矿物质水
- 流属性/单位：Volume / m3
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_labwater`
- 来源：`ocr-h432`, `hills-prospectus`

###### 盐酸水溶液（`lab_hcl_solution`）

仅在采购记录确认为该溶液时采用本流，记录整溶液质量及声明配方。

- 选定流：盐酸水溶液
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_reagent`
- 来源：`ocr-h432`, `hills-chemistry`

###### 固态氢氧化钠试剂（`lab_sodium_hydroxide`）

记录凭证证实形态和用途的单列固态试剂领用量。

- 选定流：固态氢氧化钠试剂
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_reagent`
- 来源：`ocr-h432`, `hills-chemistry`

###### 乙醇分析试剂（`lab_ethanol`）

仅记录经核实的外购试剂等级和质量。变性配方需要独立的交换和数据集。

- 选定流：乙醇分析试剂
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_reagent`
- 来源：`ocr-h432`, `hills-chemistry`

###### 五水合硫酸铜试剂（`lab_copper_sulfate`）

根据库存记录核实实际水合形态与纯度，区分购入固体及自配稀溶液。

- 选定流：五水合硫酸铜试剂
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_reagent`
- 来源：`ocr-h432`, `hills-chemistry`

###### 纤维素实验滤纸（`lab_filter_paper`）

称量发放的干滤纸，或按数量及核实的包装净重或单件质量换算，区分结存与消耗。

- 选定流：纤维素实验滤纸
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_reagent`
- 来源：`ocr-h432`, `hills-prospectus`

###### 一次性丁腈实验手套（`lab_nitrile_glove`）

以有凭证的产品单件质量将实际领用手套换算为净重，分别采集使用和弃置。

- 选定流：一次性丁腈实验手套
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_reagent`
- 来源：`ocr-h432`, `hills-prospectus`

###### 化学实验台设备用电网电力（`lab_bench_electricity`）

纳入经核实的仪器、加热、准备及恢复负荷，与上一级校园表计对账。

- 选定流：化学实验台设备用电网电力
- 流属性/单位：Energy / kWh
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_lab_power`
- 来源：`ocr-h432`, `hills-prospectus`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：将分配给化学实验台的电网用电除以电网供电的实验室分区实测总电量，分列实验台、排风机和其余末端用电之前。统一期间、场址、能源和计量基准。要求可分配总量为正，并在声明的测量不确定度内核对分列用量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 实验室局部排风设施用电网电力（`lab_exhaust_electricity`）

仅在实际存在且可从区域总用电拆出的局部排风设施时，单独记录份额。

- 选定流：实验室局部排风设施用电网电力
- 流属性/单位：Energy / kWh
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_lab_power`
- 来源：`hills-prospectus`, `dfe-estate`, `eu-pef-2021`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：将分配给局部排风设备的电网用电除以分出局部排风前的同一实验室电网分区电表读数。统一期间、场址、能源和计量基准。要求可分配总量为正，并在声明的测量不确定度内核对分列用量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：器材清洗与废物交接（`laboratory_residues`）

#### 输入

##### 产品流

###### 实验器材洗涤用饮用自来水（`wash_tap_water`）

采用专用表计或现场观察的洗涤体积，区分供水和通过系统的排水。

- 选定流：实验器材洗涤用饮用自来水
- 流属性/单位：Volume / m3
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_labwater`
- 来源：`ea-waste-classification`, `ocr-h432`

###### 液体实验室玻璃器皿洗涤剂（`wash_lab_detergent`）

识别实际投加的配方，使用有记录的配方净质量。

- 选定流：液体实验室玻璃器皿洗涤剂
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_reagent`
- 来源：`ea-waste-classification`, `ocr-h432`

#### 输出

##### 废物流

###### 废弃的含铜教学水溶液（`waste_copper_solution`）

计量已识别含铜水溶液废物质量，记录表征及接收路线。

- 选定流：废弃的含铜教学水溶液
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_lab_waste`
- 来源：`ea-waste-classification`, `ocr-h432`

###### 废弃的乙醇教学溶剂液（`waste_ethanol_solution`）

将确定的溶剂废物流链接到经核实的承运方或处置路线，申报组成及实际接收信息。

- 选定流：废弃的乙醇教学溶剂液
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_lab_waste`
- 来源：`ea-waste-classification`, `ocr-h432`

###### 实验玻璃器皿清洗后排入获准下水道的废水（`watery_lab_discharge`）

仅适用于有去向和许可凭证的排水，送废物处置方的清洗废水另行计量。

- 选定流：实验玻璃器皿清洗后排入获准下水道的废水
- 流属性/单位：Volume / m3
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_labwater`
- 来源：`ea-waste-classification`, `ocr-h432`

###### 废弃的化学实验用丁腈手套（`used_lab_glove`）

选用处置数据前按实际收运记录核实污染情况及废物分类。

- 选定流：废弃的化学实验用丁腈手套
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_lab_waste`
- 来源：`ea-waste-classification`, `ocr-h432`

###### 废弃硼硅实验玻璃（`broken_lab_glass`）

称量记录的破损玻璃并确认废物特性与处置。可回用器材到实际退出前留在内部。

- 选定流：废弃硼硅实验玻璃
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_lab_waste`
- 来源：`ea-waste-classification`, `ocr-h432`

### 过程：终期笔试运行（`terminal_assessment`）

#### 输入

##### 产品流

###### 用于笔试试卷和答卷的未涂布纸（`written_exam_paper`）

按考生类型和场次归属有记录的印刷和答卷用纸质量，保留合理便利所需副本。该质量流适用于纸厂出厂的非涂布打印纸或复印纸。若所选数据集止于纸厂且其他环节尚未计入配送，另计实际场址配送。

- 选定流：复印纸 `55cda1f2-ac5d-4505-af3a-58d6eec9a409`
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_exam`
- 来源：`hills-separate-exams`, `ocr-h432`

###### 聚乙烯答卷封套（`exam_script_envelope`）

仅在确证采用一次性聚乙烯封套时记录。另行核算实际替代包装或供应方范围。

- 选定流：聚乙烯答卷封套
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_exam`
- 来源：`hills-separate-exams`, `ocr-h432`

###### 考试答卷公路承运服务（`exam_script_carriage`）

适用时按真实路线、质量和承运范围核算发运答卷，拆分合并寄件并避免与阅卷服务已含的运输重复。

- 选定流：考试答卷公路承运服务
- 流属性/单位：Transport service / tkm
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_exam`
- 来源：`hills-separate-exams`, `ocr-h432`

#### 输出

##### 废物流

###### 考务产生的保密废纸（`exam_archive_paper`）

记录留存期限届满后实际处理且归属该队列的废弃副本。

- 选定流：考务产生的保密废纸
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_exam`
- 来源：`hills-separate-exams`, `ocr-h432`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg
  - 基准：将单独收集的输出质量除以相同物理基准下独立记录的进入同一考试存档批次保管流程的纸量，核对留存和转移的纸张千克数。检查分母为正，核对其他去向和相关库存变动。剔除外来物，适用时按相同含水状态比较。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

### 过程：校园公用设施及共享学习支持（`campus_resources`）

#### 输入

##### 产品流

###### 教学与学习共用空间的电网电力（`campus_residual_electricity`）

在归属余量前，将电网购电与实验室独立负荷、共用设备及现场发电对账。

- 选定流：教学与学习共用空间的电网电力
- 流属性/单位：Energy / kWh
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`hills-financials`, `hills-study-centre`
- 数量范围：实测总量平衡校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kWh/kWh
  - 基准：将归属公共空间的电网用电除以电网购入总量扣除化学实验室及其他独立使用方可核对的直接电网用电后的电量。统一期间、场址、能源和计量基准。要求可分配总量为正，并在声明的测量不确定度内核对分列用量。
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`eu-pef-2021`

###### 校区空间供暖用管道天然气（`site_pipeline_gas`）

采用确认的气体体积，或说明计量单位换算至体积的依据和实际供暖区域边界。按供应过程声明的条件使用管道交接体积。在作体积、质量或能量换算前，记录一致的温度、压力、组分、热值和密度。

- 选定流：天然气，气态 `4f19ca0e-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：Volume / m3
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`hills-financials`, `eu-pef-2021`

###### 校区共用服务用饮用自来水（`campus_service_water`）

对账计费供水、从共用总量中扣出的实验室用水和当地可归属卫生用水。

- 选定流：校区共用服务用饮用自来水
- 流属性/单位：Volume / m3
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`hills-financials`, `hills-study-centre`

#### 输出

##### 产品流

###### 由校园外送至电网的电力（`site_export_electricity`）

仅在单独计量且跨越系统边界时记录外送电，不得从共用实际购电中扣除外送电。

- 选定流：由校园外送至电网的电力
- 流属性/单位：Energy / kWh
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`hills-financials`, `hills-study-centre`

##### 废物流

###### 纳入市政下水道的卫生污水（`common_sewer_effluent`）

采用核实的共用卫生排水去向，区分实验工艺排水和废化学品收运。

- 选定流：纳入市政下水道的卫生污水
- 流属性/单位：Volume / m3
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`hills-study-centre`, `eu-pef-2021`

##### 基本流

###### 固定式天然气燃烧排入空气的化石二氧化碳（`campus_co2`）

根据实际燃烧和匹配数据确定该直接排放物，区分燃气上游与购电。排放记录仅标明进入空气而未细分时，使用本行流；有更具体的受纳空气分区记录时，选择与该研究分区相符的流。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：Mass / kg
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_site`
- 来源：`hills-financials`, `eu-pef-2021`
- 数量范围：IPCC 固定源天然气排放因子筛选
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：54300
  - 上限：58300
  - 单位：kg/TJ
  - 基准：每 TJ 归属的化石天然气实际在商业或机构固定燃烧设备中燃烧时的 CO2 千克数，按低位热值计。按同一参比条件下供应商低位热值换算匹配的结算体积。限于本设备和燃料路线，有核实的当地因子或实测时优先使用。
  - 基准类型：燃料清单（`fuel_inventory`）
  - 证据类型：外部来源（`external_source`）
  - 来源：`ipcc-energy-combustion-2006`

### 过程：校园及实验室设备资产（`programme_assets`）

#### 输入

##### 产品流

###### 硼硅玻璃实验滴定管（`science_burette`）

按可核实的反复使用归属制造及退役，清洗投入留在实验室运行过程中。

- 选定流：硼硅玻璃实验滴定管
- 流属性/单位：Number of items / Item(s)
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`ocr-h432`, `hills-prospectus`

###### 电子实验数据采集器（`science_data_logger`）

登记已识别仪器容量，按化学及其他实验用途分配全寿命使用。

- 选定流：电子实验数据采集器
- 流属性/单位：Number of items / Item(s)
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`ocr-h432`, `hills-prospectus`

###### 管道外排型实验室通风柜（`science_extraction_unit`）

仅在实际装置类型经确认时采用。分别记录结构寿命、维护和用电，避免供应方范围重复。

- 选定流：管道外排型实验室通风柜
- 流属性/单位：Number of items / Item(s)
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`dfe-estate`, `hills-prospectus`, `eu-pef-2021`

###### 共享学习空间用空气源热泵（`site_heat_pump`）

追踪经识别热泵的制造和替换，按观察与预测的寿命使用份额归属受益方。

- 选定流：共享学习空间用空气源热泵
- 流属性/单位：Number of items / Item(s)
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`hills-study-centre`, `eu-pef-2021`

###### 学习建筑用双层中空玻璃组件（`module_glazing`）

采用实际材料及资产凭证。将单列的构件数量与任何外购模块建筑数据所含部分对账。

- 选定流：学习建筑用双层中空玻璃组件
- 流属性/单位：Area / m2
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`hills-study-centre`, `eu-pef-2021`


###### 共享学习中心屋顶光伏组件（`study_rooftop_pv_module`）

核实设备资料、寿命及现场发电边界后，按实际安装的组件型号建模。供应方数据未包含且有重要影响时，逆变器及支架作为独立资产计量。

- 选定流：共享学习中心屋顶光伏组件
- 流属性/单位：Number of items / Item(s)
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`hills-study-centre`, `eu-pef-2021`

#### 输出

##### 废物流

###### 报废的电子实验数据采集器（`discarded_logger`）

将实验室数据采集器队列的废弃设备与退役、继续使用、维修、再用及转移记录逐一核对。只有经核实接收处理按相匹配的单台设备计量时才采用本件数交换。若接收处理按质量计量，对该批设备以匹配的废物流按 kg 核算。依据与该设备队列相符的接收方过磅单确定净接收质量，扣除皮重和单独处理的部件或附件。有记录的预期处置路线须采用相同设备规格和接收配置的凭证。按现有课程组合全寿命使用份额分配匹配的处理量，购置或资产画像未涵盖该处理时才单独计入一次。数量或接收路线缺乏证据时保留为待核。

- 选定流：报废的电子实验数据采集器
- 流属性/单位：Number of items / Item(s)
- 数量规则：每参考流可归属的实物交换量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`collect_assets`
- 来源：`ea-waste-classification`, `eu-pef-2021`

### 清单适用规则

所列各流是身份明确、以实际活动、库存和场址为条件的交换。参考实例证明了化学教学及实验设施实际存在，未提供每项试剂、配套设施、废物流或供应方的依据。其他已核实的物质、能源载体、包装、直接排放物种、公用设施和废物流向均分列。保留各项外部边界，已纳入的前景活动之间的转移不再次列入合并交换量。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `practical_event_shares` | 实验课程、准备和实验室备料 | 可以区分时，将带日期的发料、教学观察、技术员支持和设备运行直接归属实际活动。共享备料批次按实测领用量归属所有实验组及其他用途，并对账留存及废物。共享台位或演示的实物活动只计一次，每名学员的实际参与记录各自保留。 | `ocr-h432`, `hills-prospectus`, `eu-pef-2021` |
| `split_room_services` | 实验室、教室和学习空间 | 先归属已计量的分项用电和用水，再分配共享通风、供热和学习支持。选用能反映实际服务的驱动量，如设备实用时间和功率、服务区及实测风量时长，或实际使用或承诺预留的面积时长。驱动量应与实验室和校园实际使用一致，包括其他科目、考务、无关使用、准备、关闭和空闲。把分配量、直接用量和有凭证的剩余量对账到表计总量。 | `hills-financials`, `hills-study-centre`, `dfe-estate`, `eu-pef-2021` |
| `split_exam_users` | 校内考生和外部考试中心服务 | 可追溯时直接分配答卷、便利安排和寄件。取有证据的参加考试或答卷数量归属随人数变化的工作量，覆盖所有受益方。公共空间按实际预订及有物理因果的考生占用归属。外购阅卷或考务仅计一次。单独考试或此前认证结转不会形成完整路径。 | `ocr-h432`, `hills-separate-exams`, `eu-pef-2021` |
| `allocate_usable_life` | 校园建筑、实验设备、教学信息设备和家具 | 明确构件清单、经观察或预测的完整寿命，以及投运、维护、更换和退出边界。以队列实物使用量或已预留容量除以整个寿命内全部用途和时段的同类驱动量，确定份额。记录过去和未来课程、学校其他用途、再利用、闲置或留存容量及剩余。核对全寿命各份额归至完整负荷，转移后避免重复计入建设或处置。 | `hills-prospectus`, `hills-study-centre`, `eu-pef-2021` |
| `preserve_output_role` | 教学演示产出和独立供给产品 | 一般样品、已评阅答卷和学员项目属于教育活动与成果。仅在有转移凭证和独立功能时单列外送电或独立市场产出。先拆分专用活动，再按有物理依据的方式归属剩余共同负荷。不得因留存结果、回收构件或缺失数据而推定收入、材料替代或抵扣。依据已核实的实物服务数据，将现场发电资产归属现场自用和独立外送电，分别报告自用、电网购入和外送。 | `hills-chemistry`, `hills-financials`, `eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `collect_pathway` | `academic_delivery` | 完整实际交付的学术路径 | 注册、参与及考核对账 | 去标识学员键、队列及科目组合、获批的 H432 版本、学科实际教学时段、逐人的有日期实验参与和观察、合理便利、补足、退出或转入、实际终期考核参与 | 核对校方获批组件、实际课表和个人到场或其他可核实的参与凭证。门禁仅用于交叉核对，再联结实验和终期考核记录。计数前解决重叠及迟到凭证。 | 件和分钟 | 每项活动和有关时段，周期末对账 | 两个实际学年、符合条件的延期及终期考核收尾 | 负责机构及其声明的教学考核场所和符合条件的合同供方场址 | 每参考流 | 获批组合、授课及实验登记、考核证据及缺失或冲突原因 |
| `collect_teaching` | `academic_delivery` | 教学及学习库存消耗 | 物料领用和支持活动 | 服务标识、课程及活动、采购发放、退还、复印数量及单张样品重、支持活动及校园场地 | 对账采购、库存变化、已确认印刷和退库。支持及备课与符合范围的课程对应，避免部门间重复发料。 | 按材料 kg，相关活动 min | 每次领用或观察活动，学期对账 | 含准备及收尾的两年全周期 | 教学场所、图书馆、自习中心及有关行政地点 | 每参考流 | 库存记录、发料或打印日志与实际科目组合核对 |
| `collect_reagent` | `chemistry_practicals` | 实验室化学品和耗材 | 采购、库存、活动领用和校准记录 | 身份、品级和形态、溶液浓度或组成、供货净重、必要时密度、库存及自配溶液、称量或计量领用、实验活动、组别或台位、留存复用及弃置 | 将容器及订单与备料批次和实际发放数量对应。称量或采用有凭证的物理转换。对账整配方及场内水投入，不重复计入配方成分，结转库存并归属共同备料及领用。 | 各物质或配方 kg，换算前实际 mL | 每批、备料及实验周期，学期对账 | 整个队列，含已中止的备料和获批重复实验 | 化学库存、备料台及教学实验室 | 每参考流 | 标签与产品规格、经校准记录及签认备料或领用登记 |
| `collect_lab_power` | `chemistry_practicals` | 实验台和机电通风负荷 | 末端表、房间日志、设备及通风记录 | 总分表、实验模式、台位及时间和功率、通风状态与区域、设备标识、预留及非课程用途、环境控制条件 | 对应实测负荷及实际房间或台位使用时段。标识共用通风柜及通风供暖并与分表对照。缺失时记录有效运行或功率观察，并复核用量和披露估算不确定性。 | kWh 和分设备或区域时长 | 表计时段及各活动或预订 | 队列对应的筹备、活动和可归属空闲 | 实验室、备料及受影响的送风或供暖区 | 每参考流 | 校园表计拓扑、校准及对账、控制状态与实际实验组活动记录 |
| `collect_labwater` | `laboratory_residues` | 实验室供水与外运或排放水 | 水费、洗涤事件观察和排放记录 | 制备进出水、外购水、准备、清洗、生活供水、实测体积、留存物和蒸发、收集排水及获准下水口 | 用独立表计或分用途观察对账源水和用水。按实际排口或收运目的地界定排出量。明确纳管处理或配水供应数据所含边界。 | 分水类型和去向 m3 | 计量运行或代表事件及账期对账 | 两年及有关清洗或残余物处理 | 实验室供水、相关净水和收集排口及接收场址 | 每参考流 | 末端记录、水质与表计范围、排放证明及有凭证的废物单据 |
| `collect_lab_waste` | `laboratory_residues` | 有分类的固液实验室废物 | 库存、实际残余物及收运单 | 活动、容器及废物身份、净湿重和组成或分类、相关污染、库存转移及记录的最终接收方和处理 | 对各实际收集废物流使用去皮重的核实质量、组成及获准路线。建模前对账可复用库存及实际分流。无法识别的废物流不指定危险废物代码或纳管去向。仅在有凭证时单列直接排放。 | 各废物流或物种 kg | 每次积存、消耗及收运或处理响应 | 队列及归属的后续交接 | 校园实验室及具备资格的接收或排水方 | 每参考流 | 真实分类、收运或排放凭证、闭合的库存对账和不确定性 |
| `collect_exam` | `terminal_assessment` | 校内及外包考试交换 | 座位、试卷寄运与合同范围记录 | 场次、课程及外部考生身份、出勤、支持或便利、场地、监考服务、试卷及用纸称量、封装运输及路线、阅卷范围 | 联结实际考试人数及考场与打印发运记录。区分副本退库、校内和外部供应、单独考试及补考或便利，记录实际交付，外购活动只用一套范围计量。 | 纸和包装 kg、tkm 及房间或考生时间 | 各考试及寄送 | 归属队列的准备、实考、阅卷和期满处置 | 学院及外包考务或派送点 | 每参考流 | 考试登记、带日期的考场和发运日志、物料及供应方范围凭证 |
| `collect_site` | `campus_resources` | 共用设施运行及场内排放 | 公用设施账单和表计、场地使用与燃烧记录 | 表计连接时段、能源供应和位置、匹配的现场发电自用和外送、燃气和设备、水和各用途、教学和其他用户、专用空间及共用基荷 | 以实际表计日期建立队列台账。对账购入、现场发电、外送和单独计量负荷。基于真实服务时段及全部空间使用者归属共用池。对重要现场排放核实实测或匹配范围的有来源物种数据。 | kWh、燃气物理单位、m3、分物种 kg | 表计时段或账期，学期和年度对账 | 适用的完整学年、假期和关闭期间基荷 | 相关校园及准确表计覆盖 | 每参考流 | 公用设施读数、排程、供给和直接排放依据、时段与分配闭合 |
| `collect_assets` | `programme_assets` | 可归属的全寿命资本品交换 | 资产登记、工程量及预订退役记录 | 资产与构件标识、用料及范围、投运、寿命、服务面积或容量、所有阶段和受益方的归属、历史及未来用途、维修更换及退出。对实验室数据采集器队列记录设备号或批次、废弃与再用或转移状态、接收过程、处理原生单位、净接收 kg、皮重、单独处理部件及有记录的预期接收配置。 | 对账采购和留存资产及预期服务全阶段。针对构件提供的实物服务采用使用、耐用容量或有关面积时长核算。核验各使用份额闭合、范围遗漏和更换覆盖。将退役与各去向对账。经核实按台处理时用件数，按质量处理时将净接收 kg 与接收过磅单或有据预期设备规格相匹配。按现有课程组合全寿命使用份额分配，检查与购置或资产画像的重叠。数量或路线无据则保留待核。 | 资产件数、实物材料和有记录的使用驱动量。退役按实际接收处理单位采用匹配件数或净接收 kg。 | 取得、年度复核、维护、转移及退役 | 覆盖两年服务的完整实际寿命或有依据的预测寿命 | 校园及实验室，单列的外部服务及使用终止 | 每参考流 | 实物资产追踪、维护及分配凭证及适用去向。保留称重和皮重记录，或匹配的预期设备规格及处理凭证。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_completed_delivery` | 完整项目参考量 | 从实际接受所声明课程和必需受监督实验并参加终期考核的适用学员键去重计数 D。记录等效且获准的合理便利。以实际活动时段判定参与，区分拨款计划。分别对账退出、不完整交付、缺考、单独考试、后进及重考、未通过及获证。 | 关联的队列日历及实际科目、实验和考核参与记录 | 完整交付的独立路径数 D，单位为件 | `ocr-h432`, `hills-enrolment`, `hills-separate-exams`, `dfe-planned-hours` |
| `close_lab_material` | 化学品、用水与残余物记录 | 对账期初加实际入库与期末库存、实际发放和其他有凭证的转移。按活动边界对账发放物质与产生的废物或处理转移，同时考虑反应产物、有凭证的蒸发及经核实的直接排放、水和复用材料。未解决损失作为缺口。需要时，按实测体积与来源密度换算整溶液质量一次。 | 有凭证的采购、库存、发放计数或质量、供应方数据、补足、复用及废物流向 | 带有独立不确定性的实物材料或废物对账 | `ocr-h432`, `ea-waste-classification`, `eu-pef-2021` |
| `partition_shared_services` | 实验室与考场共用 | 先从相同范围总量中扣除已归属的末端负荷。余量按各受益方相容驱动量除以含留存空闲时间的全部驱动量分配。采用关联的使用事件确定每项份额，区分通风与考务用途。所有份额对账到实际总表的量仅一次。 | 时段对齐的服务总量、独立计量分项及所有课程和非课程驱动量 | 以原单位计的实验室、校园及考试归属量 | `hills-financials`, `hills-separate-exams`, `eu-pef-2021` |
| `partition_asset_phases` | 资产寿命分配 | 各校园或实验室资产阶段数量乘以队列在匹配全寿命物理驱动量中的份额。覆盖审核课程周期外的使用和阶段。检查无重复、单位一致、剩余权属有凭证且实际或预计寿命全量闭合。 | 资产及各阶段清单、完整寿命使用、维护及实际或预计更换和移除记录 | 按资产阶段及物理单位归属队列的数量 | `hills-study-centre`, `hills-prospectus`, `eu-pef-2021` |
| `normalize_academic_inventory` | 交换资源量及 D | 按声明的课程与日期边界汇总相容实物量，纳入可归属的准备、假期、取消、不完整活动以及重复活动。各物理交换量除以同一核实的正数 D。保留机构及供应方对账和科目组合子集披露，以保持可比性。 | 队列周期的归属交换量及 D | 各交换每参考流的量 | `eu-pef-2021`, `ocr-h432`, `hills-financials` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `paired_delivery_observations` | 课程与交付观察 | 分别保留实践、笔试和实际支持教学的证据，记录重叠、缺席、提前退出及符合条件的替代交付。报告去标识的队列结果，避免公开逐人标识。 | 对应的获批项目及实际记录，去标识队列台账 |
| `event_material_integrity` | 实验与路线清单 | 区分实际观察量及有记录的估算。核对材料形态、纯度或配方、单位校准、收运责任和接收路线，以及涉及化学废水或卫生污水的分流。 | 采购及处理链、实验日志、检测和校准 |
| `coincident_utility_windows` | 场址比较及负荷归属 | 采用队列时段实物计量、正确账期，以及核实的场址、区域及设施。跨期账单应按实际期间及表计范围对账，披露重要缺口和所用估算的敏感性。 | 时段台账、参考日历、校区及考场记录 |
| `effective_asset_life` | 耐用设施及实验设备 | 记录初始资产、维护、退役及所有用途分母，量化有界的寿命和更换情景，防止跨阶段或外包过程重复归属。 | 全寿命矩阵、实际状态、维护历史、供应方边界及未来使用预计 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `check_level_and_subject` | 产品范围 | 要求实际全日制面授的学术 A-level 交付、核实的 H432 实验安排和项目层级的 ISCED 344 证据。即使同一机构提供，也应排除高中职业教育和独立考务。 | `un-cpc3-2025`, `oecd-isced-344`, `hills-chemistry`, `dfe-t-levels` |
| `reject_ineligible_count` | 分母 | 拒绝缺失、零、负、非整数或非有限 D，以及未解决的重复出勤、缺失的终期和实验凭证或未关联的以往活动。预约课表、门禁、拨款、报考或通过人数和实验能力认证结果均不能替代已核实的培养路径。 | `hills-enrolment`, `dfe-planned-hours`, `ocr-h432`, `hills-separate-exams` |
| `check_waste_and_unit` | 实验投入、实测排放和废物 | 适用时要求各物质的来源浓度、形态及单位。拒绝不相容的库存计数、无法解释的负差、无依据的废物交接或假设日常纳管。各数量以有凭证的工序为条件。 | `ocr-h432`, `ea-waste-classification`, `eu-pef-2021` |
| `check_burden_reconciliation` | 场址分配及资产全寿命 | 拒绝重复或不明的受益方归属、非正数或非有限的驱动量总和、无边界的占用或寿命假设、超出零至一的份额。对账总量并区分缺失与实测零。 | `hills-financials`, `hills-study-centre`, `eu-pef-2021` |
| `check_equivalent_programme` | 可比性 | 披露科目组合、实际授课与实验组合、考核、日历、校园和采购边界。仅在能证明教育服务、资源归属及完整性等效时比较。成绩和资质应与环境结果分别说明。 | `oecd-isced-344`, `ofsted-hills-2025`, `ocr-h432`, `eu-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 适用完整 A-level 教育服务的队列清单 |
| allowed_use | 完整两年、H432 实验及考核均有凭证且运行边界可比的课程组合 |
| excluded_use | 一般学年名额或课时、单独笔试、职业教育、实验检测及教育表现评价 |
| required_metadata | 机构、队列及实际教学考核边界、科目组合与 H432 版本、参与和实验安排、物料及废物去向、校园考点的共享分配和完整资产寿命 |
| required_quality_disclosure | 实测及估计份额、观测期间及校园、重要遗漏、已记录路线限制和寿命或分配敏感性 |
| update_trigger | 学术路线、考试机构、H432 版本、实验记录规定、校园供能或废物处理、重要科目或课程调整、供应方或队列地点变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc3-2025` | official_guidance | [联合国统计司，CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), 冻结于 2025 年 6 月，PDF 第 500–502 页 | 高中普通教育及相邻层级和职业教育边界 |
| `oecd-isced-344` | official_guidance | [Stronati，OECD 第 288 号教育工作文件](https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/04/the-design-of-upper-secondary-education-across-oecd-countries_af9a439a/158101f0-en.pdf), PDF 第 95 页（印刷第 94 页）英格兰 A-Level 和 T-Levels 两行 | 英格兰 A-Level 为可衔接高等教育的 ISCED 344 普通教育，T Levels 属 ISCED 354 职业教育 |
| `ofsted-hills-2025` | official_guidance | [Ofsted，Hills Road Sixth Form College 2025 年 4 月检查](https://files.ofsted.gov.uk/v1/file/50279109), PDF 第 1–3 页 | 实地核实剑桥单校区学院、学生学术课程及化学教学 |
| `hills-chemistry` | official_guidance | [Hills Road，A-level 化学](https://www.hillsroad.ac.uk/study-with-us/a-level-subjects/chemistry), 课程及考核章节 | 实际两年制 OCR H432 含三份笔试试卷及有记录的受监督课堂实验 |
| `hills-results` | official_guidance | [Hills Road，2026 年 A-Level 成绩公告](https://www.hillsroad.ac.uk/latest-news/results-day-2026), Year 13 队列及 Shaping the future | 实际离校队列及含化学的可观察科目组合。清单不采用公开人数或成绩。 |
| `ocr-h432` | official_guidance | [Cambridge OCR，A Level Chemistry A H432](https://www.ocr.org.uk/images/171720-specification-accredited-a-level-gce-chemistry-a-h432.pdf), 3.1 版，PDF 第 17、72、96–98 页（印刷第 11、66、90–92 页） | 实验课程、独立资质考核及考点活动的个人实践证据 |
| `hills-prospectus` | official_guidance | [Hills Road 2026 年课程手册](https://cdn.hillsroad.ac.uk/files/Propsectus/Hills-Road-Prospectus-2026.pdf), PDF 第 48 页科学实验室 | 实际理工科实验室设施、数据采集器及技术员支持，不假定资源量。 |
| `hills-financials` | official_guidance | [Hills Road 2025 年报告及合并财务报表](https://cdn.hillsroad.ac.uk/files/About-us/Reports/Financial-statement-2025.pdf), PDF 第 9–10 页（印刷第 7–8 页）校园设施及 SECR | 已报告的物理能源及设施背景，集团财务期间为 13 个月。集团汇总、市场法数据及强度不能用于实验室或两年课程的实物量。 |
| `hills-study-centre` | official_guidance | [Hills Road，新学习中心启用](https://www.hillsroad.ac.uk/latest-news/new-study-centre-opens-doors), 启用和设施描述 | 实际共用设施、模块建筑、现场光伏和空气源热泵 |
| `hills-separate-exams` | official_guidance | [Hills Road，预订考试](https://www.hillsroad.ac.uk/exams-and-hire/book-an-exam), 外部考生规定和重考 | 混合考试中心范围、单订笔试及实验能力认证边界 |
| `hills-enrolment` | official_guidance | [Hills Road，如何注册](https://www.hillsroad.ac.uk/study-with-us/how-to-enrol), 学生卡及注册选择 | 实际注册与门禁凭证，区别于学员具体活动出勤 |
| `dfe-planned-hours` | official_guidance | [英国教育部，2026 至 2027 年 16–19 岁教育拨款规则](https://www.gov.uk/government/publications/advice-funding-rules-for-16-to-19-provision/advice-funding-rules-for-16-to-19-provision-2026-to-2027), 计划时数第 97–99 段及记录第 135–136 段 | 计划时数与辅助课表，区别于观测的交付计数 |
| `dfe-t-levels` | official_guidance | [英国教育部，T Levels 概览](https://www.gov.uk/government/publications/introduction-of-t-levels/introduction-of-t-levels), T Levels 及行业实习章节 | 职业教学和雇主实习与学术路径的区别 |
| `ea-waste-classification` | official_guidance | [英国环境署及环境食品与农村事务部，废物分类](https://www.gov.uk/guidance/classify-different-types-of-waste-your-legal-responsibilities), 分类及废物转移或委运章节 | 按实际活动识别废物流并核实交接，不指定实验室默认处置 |
| `dfe-estate` | official_guidance | [英国教育部，校园设施良好管理：健康与安全](https://www.gov.uk/guidance/good-estate-management-for-schools/health-and-safety), 通风及局部排风章节 | 按实际存在情况核算通风及排风边界和使用驱动量，不假定 Hills Road 配置。 |
| `eu-pef-2021` | official_guidance | [欧盟委员会建议 (EU) 2021/2279 附件 I 产品环境足迹](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), 第 3.2.1、4.4.4、4.5 节 | 功能单位、资本品相关性及细分或物理分配原则。全寿命归属和路径计数为本 PCR 方法。 |
| `ipcc-energy-combustion-2006` | method_factor | [IPCC《2006 年国家温室气体清单指南》第 2 卷《能源》](https://beta.ghg.inergy.vn/upload/others/2025/03/27/Vol%202%20-%20IPCC%202006%20-%20Energy%20-%20B%E1%BA%A3n%20%C4%91%E1%BA%A7y%20%C4%91%E1%BB%A7-ed024a64-eec2-4c39-a541-15fe744889cd.pdf)，表 2.4，印刷页 2.20–2.21 | 为明确指定的燃料及燃烧类别提供按低位热值计算的公开因子上下限。 |
