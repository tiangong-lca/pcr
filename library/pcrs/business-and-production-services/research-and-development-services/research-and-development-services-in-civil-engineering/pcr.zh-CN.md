---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-civil-engineering
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 受托混凝土板梁接缝受弯研究

## 1. 范围与适用性

本 PCR 适用于受托开展的结构工程研究。研究在实验室进行受控弯曲试验，探索新型混凝土板梁接缝构造在横向受弯响应方面已明确的技术不确定性。应有先于研究实施的委托依据、具备正式记录的基准或对照的试验矩阵，以及由委托方验收的成果包。成果包应保留试验方法、实测响应、有效的负面结果、与方案的偏差以及研究局限。验收针对成果完整性和约定的证据质量。研究可以得出试验构造表现不佳或假设仍无法确定的结论。

联合国统计司 CPC 3.0 子类 81121 明确包括结构工程研发。本 PCR 仅覆盖其中所界定的试验研究服务。美国佛罗里达州交通运输部与佛罗里达国际大学的项目比较了若干候选板梁接缝构造和既有构造，报告记录了试件制备、仪器布设、受控加载方案和观测到的结构响应。其试验矩阵和装置说明支持服务路线判定，未给出可通用的清单数量或验收阈值。其他土木工程研发路线应另行审查适用性。参见 `unsd-cpc3-civil-81121`、`oecd-frascati-2015`、`fdot-fiu-joint-research-2021` 和 `fdot-project-closeout-2021`。

排除独立开展且以固定标准验收的常规合格性试验、检验和认证，排除常规项目设计与验算、用于销售的预制梁制造、桥梁施工或安装，以及在没有合同或已知买方的情况下为销售而自行开发的研发原件（`unsd-cpc3-originals-81400`）。标准加载方法或常规材料表征若用于解决研究不确定性，且与试验矩阵关联，可以作为研发支撑活动纳入。即使使用相同设备，常规设计服务或仅出具是否合格的认证报告也不符合本范围。未来桥梁的建造、维护、运营、拆除和成功构造的预期环境效益均属于服务边界之外。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-civil-engineering |
| classification_refs | CPC 3.0 81121；较窄范围 |
| covered_products | 受托开展的新型混凝土板梁接缝实验室受弯研究，通过受控试验矩阵调查已明确的结构不确定性，并交付已验收的研究成果包 |
| excluded_products | 常规合格性试验、认证、常规工程设计、实际制造和施工、自行开发的研发原件及其他土木工程研究路线 |
| representative_product | 受托新型混凝土板梁接缝受弯研究服务 |
| production_route | 界定范围和设计试验 → 制备试件并布设仪器 → 实施受控弯曲试验 → 评价并交付研究证据；核算试件最终流向 |
| market_state | 按明确的委托范围完成验收，研究成果已交付委托方 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 完成一项针对已声明板梁接缝构造的受托实验室受弯研究并交付完整研究证据 |
| How much | 1 项已验收的研究服务成果包 |
| How well | 试验规程、基准、试件和试验记录、荷载和位移数据、观测到的破坏模式、分析及局限应满足委托约定的完整性和证据质量要求 |
| How long or cycle | 从受托研究启动到成果验收的一个实际研究周期，并包括对该研究产生的试件最终流向的记录 |
| reference_flow_link | campaign_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 受托板梁接缝受弯研究服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 委托与研究项目标识；结构不确定性和依据；新型构造和基准；试件构造和尺度；试验规程及经批准的变更；按处理状态划分的计划和实际试件及试验次数；地点和日期；验收凭证和成果包版本；材料供应与外包范围；试件最终流向及关联处理；有记录的研究局限 |

在数据集元数据、过程说明或参考流描述中声明限定信息。里程碑、报告草稿、复制件、试件、设备小时和加载通过次数均为活动记录。一项声明的研究只计一个已验收成果包，即使合同约定分批交付。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_campaign | 参考产品 | 数量 | item | 仅在声明研究具有一个经 cp_acceptance 核实的完整已验收成果包时，记录一项服务。已验收成果包为零时无法计算单位服务结果。 |
| campaign_basis | 所有清单行 | 数量 | item | 所有活动量以每参考流为基准。分子保留对应交换的实测单位。试验结果和重复试验会改变清单，不改变服务数量。 |
| electricity_interface | 所有电力行 | 能量 | MJ | 保留以 kWh 表示的原始计量值；在同一供电界面使用 1 kWh = 3.6 MJ。不得用荷载乘以试件位移来估算实验设施耗电量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 委托明确结构不确定性、拟交付成果和试验范围；声明既有设施、已知基准以及预先制造或已供应的试件 |
| starting_condition_role | 前景采集起点，连接上游供应与既有资产的分配使用 |
| product_classification_scope | CPC 3.0 81121 范围内对混凝土板梁接缝横向受弯响应的受控实验室研究 |
| recursive_input_rule | 在有记录的阶段和供应商边界内纳入一次采购的研究试验或复用证据的清单。若研究展开其实际工作清单，则替换重叠的采购清单。 |
| upstream_dataset_requirement | 上游数据应与供应的试件或组分、电力地区和供电点、外包活动、物流和实际废物处理路线匹配。识别已包含的资产与内含过程，并记录缺失层。 |
| disclosure | 实际委托、试验矩阵、场址和时间范围、未成功的工作、资产与共享计量分配、供应商截点、试件去向及证据缺口 |

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| include_research_cycle | 所有研究阶段 | 纳入可归属的试验设计、试件制造与养护、状态调节、仪器布设与测试、数据处理、分析及证据交付。纳入可归属于已验收研究的对照试件、有效的加载至结构破坏试验、制备淘汰件、无效或中止试验及重复试验。另行识别独立终止且未验收的研究，排除在本参考流之外。 | oecd-frascati-2015; fdot-fiu-joint-research-2021 |
| split_mixed_commission | 含非研发工作的委托 | 用范围说明、工作单、带日期的活动记录及供应商记录拆分独立常规测试、常规设计交付物、施工与认证。仅在试验矩阵或研究记录将常规支撑测量与研究相连时保留该测量。披露未能拆分的重叠及其对完整性的影响。 | oecd-frascati-2015; eu-pef-2021 |
| purchased_interfaces | 试件供应与外部实验室 | 即使部件由委托方无偿提供，也应纳入。选用有记录的部件或供应商清单，或其拆分后的实际供应与作业清单，并补计尚未包含的可归属运输。核对阶段覆盖，使供应商耗电、组分和实验室作业分别只入账一次。 | fdot-fiu-joint-research-2021; eu-pef-2021 |
| track_specimen_fate | 试件流向 | 逐一追踪试件及淘汰件和失败试验的残余物，直至留存、返还或进入实际废物处理链。将可归属运输和衔接的处理纳入研究范围，并注明交接日期。记录留存库存和未解决的处理数据，避免假设已经回收或处置。 | fdot-fiu-joint-research-2021; eu-pef-2021 |
| exclude_deployment | 未来结构应用 | 排除桥梁实际部署以及相应的生产、建造、运营和报废活动。仅当缩尺模型或足尺实验室模型属于研究试验矩阵时才分配其负担。研究清单不计入假设避免的建造、材料或维护负担。 | oecd-frascati-2015; eu-pef-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| research_and_delivery | 研究设计、评估与证据交付 | required | 所有适用的研究 | 试验设计、文件记录及参考输出 | 每参考流 |
| specimen_preparation | 试件供应与制备 | required | 所有研究与基准试件，包括淘汰件 | 可归属的供应、场址制备和物流 | 每参考流 |
| bending_trials | 受控实验室弯曲试验 | required | 可归属于该研究的全部试验 | 计量的实验室作业 | 每参考流 |
| specimen_retirement | 试件流向与残余物处理 | required | 核对所有实际试件和残余物的去向 | 库存、返还与废物流向 | 每参考流 |

其他可归属且重要的交换应分别补充为单一交换行，使用相同基准并关联证据。筛查实际养护能耗、通风、夹具与试验架使用、其他组分质量、校准投入、辅助运输和过程特有排放。仅按对应路线的专属证据填写基本流，避免重复计入供应品、公用工程或处理数据中已包含的排放。实测不存在和未测量的数量应采用不同的证据。

### 过程：研究设计、评估与证据交付（`research_and_delivery`）

#### 输入

##### 产品流

###### 研究工作站用电（`research_electricity`）

在实际电网供电点计入可归属的试验设计、结果分析和交付用电。

- 选定流：电网电力
- 流属性/单位：能量 / MJ
- 数量规则：计量或分配后的项目用电，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_research_energy`
- 来源：`eu-pef-2021`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 已验收的研究服务（`campaign_service`）

委托方验收 cp_acceptance 中登记的完整研究成果包。

- 选定流：受托板梁接缝受弯研究服务
- 流属性/单位：数量 / item
- 数量规则：1 item
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_acceptance`
- 来源：`fdot-fiu-joint-research-2021`

##### 废物流

##### 基本流

### 过程：试件供应与制备（`specimen_preparation`）

#### 输入

##### 产品流

###### 外供预制试件（`precast_specimen`）

在有记录的供应截点纳入外供试验件和对照预制件，包括由委托方提供的试件。关联清单前核对供应商配合比、配筋、几何构造及已包含的生产范围。

- 选定流：预制混凝土板梁试件
- 流属性/单位：质量 / kg
- 数量规则：外供实物质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_specimen_material`
- 来源：`fdot-fiu-joint-research-2021`

###### 试件后浇用预拌混凝土（`ready_mixed_concrete`）

仅用于购买现成常规预拌混凝土并浇筑为实验室试件的情况。现场拌制时应展开各组分，并保留浇筑损耗。

- 选定流：预拌混凝土
- 流属性/单位：质量 / kg
- 数量规则：使用净质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_specimen_material`
- 来源：`fdot-fiu-joint-research-2021`

###### 外购超高性能混凝土干混料（`uhpc_premix`）

仅在接缝使用外购干混料时记录，并说明配方的供应边界。按实际单独记录拌合水以及现场另加的纤维、外加剂和其他组分。

- 选定流：超高性能混凝土干混料
- 流属性/单位：质量 / kg
- 数量规则：使用的干混料净质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_specimen_material`
- 来源：`fdot-fiu-joint-research-2021`

###### 另加钢筋（`reinforcing_bar`）

记录在制备试件时消耗的独立供应钢筋。已包含在预制试件中的钢筋在其上游核算。

- 选定流：钢筋
- 流属性/单位：质量 / kg
- 数量规则：计入产生的边角料的使用净质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_specimen_material`
- 来源：`fdot-fiu-joint-research-2021`

###### 自来水管网供水（`tap_water`）

用于计量的自来水投入拌合、湿养护或清洗的情况。在供水表或经核对的配料台账上只计量一次。其他水源使用其实际独立供应流。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：实际供水体积，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_preparation_water`
- 来源：`fdot-fiu-joint-research-2021`; `eu-pef-2021`

###### 试件制备用电（`preparation_electricity`）

纳入实际使用的本地拌合、吊运和受控养护的可归属电力。关联供应商清单中已包含的用电在供应商清单中核算。

- 选定流：电网电力
- 流属性/单位：能量 / MJ
- 数量规则：计量或分配后的项目用电，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_preparation_energy`
- 来源：`eu-pef-2021`

###### 试件公路交付（`specimen_freight`）

用于关联供应商清单中不包含的单独可归属重型卡车入场运输。记录车辆、载荷、路线，并按照关联运输数据集说明空驶里程的处理。

- 选定流：重型货车道路货运服务
- 流属性/单位：质量距离 / tkm
- 数量规则：汇总可归属货物质量与载货路线距离的乘积，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_specimen_freight`
- 来源：`eu-pef-2021`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：受控实验室弯曲试验（`bending_trials`）

#### 输入

##### 产品流

###### 加载与仪器用电（`trial_electricity`）

计量设置、试验和停机期间试验架供电及可归属的仪器和数据采集用电。计入重测、无效试验和共享系统的分配用电。

- 选定流：电网电力
- 流属性/单位：能量 / MJ
- 数量规则：计量或分配后的项目用电，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_energy`
- 来源：`fdot-fiu-joint-research-2021`; `eu-pef-2021`

###### 消耗的电阻式应变片（`strain_gauge`）

计入安装于试验件或对照件后消耗的应变片，包括安装失败件。对于可重复使用的仪器，核算可归属的资产使用量，每次试验不重复计入整件耗用。

- 选定流：电阻式应变片
- 流属性/单位：数量 / item
- 数量规则：实际耗用的应变片数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_trial_material`
- 来源：`fdot-fiu-joint-research-2021`

###### 为研究矩阵采购的受弯试验（`outsourced_bending`）

仅在外部实验室提供的特定试验包含于研究矩阵时使用。核对供应商范围并计入可归属的有效和无效试验。采用覆盖全项作业的供应商数据时，以该清单替换其内含的现场清单项。

- 选定流：实验室板梁接缝弯曲试验服务
- 流属性/单位：数量 / item
- 数量规则：有记录的已执行试验次数，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_external_test`
- 来源：`fdot-fiu-joint-research-2021`; `eu-pef-2021`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：试件流向与残余物处理（`specimen_retirement`）

#### 输入

##### 产品流

###### 试验废物公路运输（`waste_freight`）

仅在关联废物处理清单未包含该项运输时，记录可归属的重型货车出场运输。纳入实际运输路线并披露空驶里程的处理。

- 选定流：重型货车道路货运服务
- 流属性/单位：质量距离 / tkm
- 数量规则：汇总可归属货物质量与载货路线距离的乘积，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste_freight`
- 来源：`eu-pef-2021`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废弃钢筋混凝土残余物（`concrete_rubble`）

破碎的钢筋混凝土以单一有记录的混合废物流送出时使用。记录交运质量和去向，内含钢材不再另计为独立回收的废钢。

- 选定流：钢筋混凝土碎块
- 流属性/单位：质量 / kg
- 数量规则：实际交运质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：`eu-pef-2021`

###### 分离的钢筋废钢（`separated_steel`）

用于独立取出的钢筋边角料，或从试件中分离并按废物移送的钢筋。分离后称量并核对接收去向。

- 选定流：钢筋废钢
- 流属性/单位：质量 / kg
- 数量规则：实际交运质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：`eu-pef-2021`

###### 送处理的混凝土清洗废水（`concrete_washwater`）

仅在清洗产生含混凝土的独立废水并送处理时使用。记录体积和实际去向的证据。若有直接排放的记录，则另行表征并建模。

- 选定流：混凝土设备清洗废水
- 流属性/单位：体积 / m3
- 数量规则：实际进入处理的体积，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：`eu-pef-2021`

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| subdivide_lab_work | 共享场址与委托作业 | 优先采用直接计量和可物理拆分的工作量。不能拆分的电力选用与设备和期间具备可验证物理关系的分配参数，例如有记录的运行时间及实测的各工况功率。将研究用量、非研究用量与未分配量一并与总表核对。对于重要的可复用设备及夹具，采用有证据的使用份额，并声明使用寿命、可比的寿命期活动量和敏感性。证据不足的份额应保留为未解决。 | eu-pef-2021 |
| keep_one_service | 试验成果和服务交付 | 将对照件、淘汰件、无效试验和重测的负担归属于使用它们的已验收研究。将同一次验收交付的数据、规程、报告和技术附件视为同一服务的组成部分。内部证据传递只计入一次。 | oecd-frascati-2015; fdot-fiu-joint-research-2021 |
| classify_test_residues | 可复用夹具、留存试件和废物 | 重复使用的试验架和夹具属于资产；暂时留存的试件列入库存。送回收的实际废物仍以有处理记录的废物交换核算。若独立试件或产品另行销售或移交使用，应确定实际功能、优先拆分其可归属工作，并在使用标准单输出画像前独立审查剩余共用负担。不得计入未来板梁应用或假设废料替代的抵扣。 | eu-pef-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | research_and_delivery | campaign_service | 委托与验收记录 | 委托和研究标识；不确定性与对照；验收要求和日期；成果包标识和版本；成果组成；范围变更 | 将签署的委托和验收文件或等效受控记录与已交付成果包相互核对 | item | 每项研究 | 启动至验收 | 委托及执行单位 | 每参考流 | 验收签名或等效审计记录 |
| cp_research_energy | research_and_delivery | research_electricity | 电表与工作量台账 | 电表编号；时间；电量读数 kWh；阶段；工单；供电点；共享用能的期间与分配参数 | 使用经校准的电表，或将电表总量与工作量和工况功率记录核对 | kWh | 每次记录的活动或计量时段 | 研究规划至交付 | 执行单位及关联计算场址 | 每参考流 | 电表校准与经核对的分配台账 |
| cp_specimen_material | specimen_preparation | precast_specimen; ready_mixed_concrete; uhpc_premix; reinforcing_bar | 发货、批次和称量记录 | 试件和批次标识；组分或部件；批号；质量 kg；领用、退回和淘汰数量；供应截点范围；构造和尺度 | 使用经校准的秤、部件称重单或配料净质量记录。关联部件编号与组分记录，去除重叠范围 | kg | 每次交货、领用、退回或淘汰 | 供应与制备至最终试件移交 | 承担制造的工厂或实验室 | 每参考流 | 校准、供应商规格、批次和退回台账 |
| cp_preparation_water | specimen_preparation | tap_water | 供水表或配料台账 | 水表和水源标识；体积起止读数；时间戳；用途；批次和核对记录 | 抄录经校准的供水表或使用经核对的体积配料台账 | m3 | 每个批次或计量时段 | 制备和清洗 | 制造和实验场址 | 每参考流 | 水表校准与用水记录核对 |
| cp_preparation_energy | specimen_preparation | preparation_electricity | 电表与运行台账 | 电表编号；kWh；时间；养护或制造设备；使用工况；重叠运行；分配参数 | 使用独立电表计量，或依据经验证的工况分配参数核对共用电表 | kWh | 每个批次或计量时段 | 制造及养护至试件移交测试 | 制造和实验场址 | 每参考流 | 电表校准、批次台账和能量核对 |
| cp_specimen_freight | specimen_preparation | specimen_freight | 货运和废物接收单 | 运输编号；载荷质量 t；起止场址；载货距离 km；车辆类别；空驶段；供应商已包含范围 | 核对称重单与承运记录。验证选用的运输数据集是否已包括空驶 | tkm | 每次运输 | 入场供应 | 供应商和实验室场址 | 每参考流 | 称重单、发运记录和运输清单边界 |
| cp_waste_freight | specimen_retirement | waste_freight | 货运和废物接收单 | 运输编号；载荷质量 t；起止场址；载货距离 km；车辆类别；空驶段；废物处理已包含范围 | 核对称重单与承运记录。验证选用的运输数据集是否已包括空驶 | tkm | 每次运输 | 可归属的废物出场运输 | 实验室和废物接收方 | 每参考流 | 称重单、发运记录和运输清单边界 |
| cp_trial_energy | bending_trials | trial_electricity | 电表与试验台账 | 试验及电表编号；电量读数 kWh；试验架和仪器供电电路；起止时间；状态和空闲时间；分配参数 | 使用校准过的分表计量可归属的设置、运行和空闲用电。汇总前核对共同供电电路 | kWh | 每次试验或计量时段 | 设置至试验工作结束 | 试验实验室 | 每参考流 | 电表记录、校准和分配台账 |
| cp_trial_material | bending_trials | strain_gauge | 领用与退回台账 | 应变片型号和领用数量；安装失败数量；退回数量；试验和试件标识 | 按应变片实际型号核对领用数量、未用退回数量与安装台账 | item | 每次领用和退回 | 设置至停机 | 试验实验室 | 每参考流 | 耗材领用台账与安装记录 |
| cp_external_test | bending_trials | outsourced_bending | 供应商工单和证据记录 | 供应商和试验编号；已尝试和已交付状态；试件编号；范围和已包含的交换；清单年份和地区 | 将供应商记录与研究试验矩阵核对。验证活动与上游边界 | item | 供应商每次试验 | 外包工作期间 | 外部实验室 | 每参考流 | 签署的范围、试验记录和供应商清单 |
| cp_waste | specimen_retirement | concrete_rubble; separated_steel; concrete_washwater | 流向及废物记录 | 试件和收集编号；日期；留存、退回或交运状态；废物流身份；固体净质量 kg 或清洗废水体积 m3；接收场址及处理方法 | 逐一用校准的称量或体积记录、交接单和接收记录核对试件或废物流向。记录混合残余物的处理方式 | 各行指定的 kg 或 m3 | 每次移交、入库或交运 | 制备与试验至最终流向确认 | 实验室与实际废物接收方 | 每参考流 | 流向台账、校准计量凭证和接收记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| sum_campaign | 所有清单行 | 在声明的研究周期内，按单一交换分别汇总可归属的实测量和分配量。在一个成果包通过验收后，以这些总量作为每参考流的量。未获得任何已验收成果包时，无法计算单位服务结果。 | 对应的项目记录；验收；阶段和供应商范围对照 | 每参考流 | eu-pef-2021 |
| convert_energy | research_electricity; preparation_electricity; trial_electricity | 将可归属的 kWh 乘以 3.6 得到 MJ。换算前以 kWh 核对各分项合计与实测总量。 | cp_research_energy; cp_preparation_energy; cp_trial_energy；分配台账 | 可归属的 MJ，每参考流 | eu-pef-2021 |
| calculate_freight | specimen_freight; waste_freight | 对每段适用运输，用分配的实际载荷吨数乘以载货路程公里数，再按交换行汇总。单独记录空驶的处理，避免关联系统数据集与计算重复计入空驶。 | cp_specimen_freight; cp_waste_freight | tkm，每参考流 | eu-pef-2021 |
| reconcile_material | precast_specimen; ready_mixed_concrete; uhpc_premix; reinforcing_bar; concrete_rubble; separated_steel | 用领用量与实测的未用退回量核对得到消耗量。将组分和试件质量与留存、退回和废弃量交叉核对，记录新增量、过程损耗、水分变化、测量不确定性和未解释的余量。 | cp_specimen_material; cp_preparation_water; cp_waste | 核对后的各交换质量，每参考流 | fdot-fiu-joint-research-2021; eu-pef-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| trace_campaign | 服务和所有试验 | 逐一识别试件和计划试验，保留实际试验状态（如读数已接受、有效结构破坏、无效、中止、延期或重测）。将制备失败和所有已实施工作与工单关联，保留范围偏差的原因和审批记录。 | 带日期的试验矩阵、试件台账、试验运行记录、偏差和验收记录 |
| verify_response | 结构响应测量 | 保留适用的荷载和位移时间序列、破坏观测、仪器位置、校准及有效基准比较的证据。报告缺失、截断或无效读数及相关不确定性和解释局限。结构响应量属于服务质量证据，按质量证据而非交换记录。 | 实验室数据文件、校准证书和试验报告 |
| qualify_background | 供应品和路线 | 核实确切的流身份、数据库属性和单位及上游的技术、地域和时间。注明供应商不完整清单、未匹配身份和未实测数量的影响范围及原因，将重要未解决缺口反映在完整性状态中。 | 接收单、供应商记录、被映射的数据集标识和范围核对表 |
| audit_shared_resources | 实验室与制备 | 按场址和期间核对各分配总量与实测总量，并记录所选分配参数、排除活动、余量及重要共享假设的敏感性。 | 总表分表核对、校准读数、运行记录和资产清单 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| validate_rd_scope | 所有应用 | 核实委托、新颖且具有实质性不确定性的研究问题、有计划并有记录的比较，以及通过已交付证据实现的可转移性或可复现性。仅有常规设计任务书或合格性试验记录不能通过适用性判定。 | unsd-cpc3-civil-81121; oecd-frascati-2015 |
| validate_reference | 参考产品及研究试验总体 | 要求恰好一项已验收的研究服务及唯一关联的成果包版本。核对计划与实际试件和试验总体，保留所有可归属的试验、淘汰和返工负担。未验收项目不能作为已完成参考流。 | oecd-frascati-2015; fdot-fiu-joint-research-2021 |
| validate_inventory | 所有清单行 | 检查共同服务基准、物理单位、一手记录、单一交换身份和实际活动完整性。证据缺失时不得声称完整，也不得以零报告。根据核对记录审查能量、质量和共用分配的重要差异。 | eu-pef-2021 |
| validate_boundaries | 供应商、废物和后续应用 | 检查供应商行与其展开交换是否重复、共享设备是否重复归属、固体废物流是否重叠、废物处理链接是否缺失，以及是否计入未来应用的抵扣。 | eu-pef-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已验收的受托板梁接缝受弯研究服务的前景清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 核对研究、路线和共享资源模式后，作为特定范围内的研发服务投入。仅在不确定性、试验设计、试件尺度和证据范围具有功能可比性时比较服务。 |
| excluded_use | 以单次试验、施工实物量或货币表示的通用服务；产品性能声明；桥梁生命周期清单；设计批准或环境效益声明 |
| required_metadata | 验收与委托标识；服务限定信息；阶段和试件及试验对照表；场址与日期；实际计量单位；供应商和废物范围；共享资源核对 |
| required_quality_disclosure | 无效和中止的工作；缺失或不公开的测量与身份；供应商数据覆盖盲区；有归属的二手数据；仪器不确定性和结果可比性 |
| update_trigger | 委托范围、成果包、试验矩阵、试件生产技术、供应商或废物处理路线或共享资源方法发生重大变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-civil-81121 | official_guidance | 联合国统计司 CPC 3.0 解释说明，2025 年 6 月 30 日版，PDF 第 405 页，子类 81121。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=405 | 明确纳入结构工程研发及较广子类的边界 |
| unsd-cpc3-originals-81400 | official_guidance | 联合国统计司 CPC 3.0 子类 81400 解释说明。https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/81400 | 自行开发的研发原件的经济产品边界 |
| oecd-frascati-2015 | official_guidance | OECD《弗拉斯卡蒂手册 2015》第 2 章，第 2.5–2.8、2.13–2.20、2.49–2.54 段及表 2.3。https://doi.org/10.1787/9789264239012-en | 研发判据、研究原型边界以及与常规试验的区别 |
| fdot-fiu-joint-research-2021 | literature | Chitty 和 Garber，《采用超高性能混凝土接缝连接的佛罗里达板梁桥》，FDOT/FIU 最终报告，2021 年 12 月，项目 BDV29-977-28 和 BDV29-977-65。技术报告说明页及第 5.4–5.12 节，印刷页 81–143。https://fdotwww.blob.core.windows.net/sitefinity/docs/default-source/research/reports/fdot-bdv29-977-65-rpt.pdf | 受托结构研究、变体与基准试验矩阵、制造试件、加载仪器、响应与破坏证据。该报告作为过程实例，不提供可通用的生命周期清单用量。 |
| fdot-project-closeout-2021 | official_guidance | FDOT 结构研究中心已完成项目名录，2021 年 12 月 31 日 FIU 板梁接缝项目条目。https://www.fdot.gov/structures/structuresresearchcenter/completedresearch.shtm | 已完成的项目和交付报告的公开记录。建模的各项研究需保留本身的验收记录。 |
| eu-pef-2021 | official_guidance | 欧盟委员会建议书 (EU) 2021/2279，附件 I 第 4.4.2–4.4.4 和 4.5–4.6 节。https://environment.ec.europa.eu/publications/recommendation-use-environmental-footprint-methods_en | 电力、货运、设备和证据边界，以及过程拆分、物理归属和数据质量原则 |
