---
pcr_id: pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-electronic-engineering
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 电子工程研究与开发服务

## 1. 范围与适用性

本 PCR 适用于外部委托的实验台研究项目，对科学光学仪器原型中的碳化硅紫外光电二极管阵列读出电子系统开展表征。该服务回答有记录的电子测量问题，例如在已声明的台架条件下，耦合读出系统能否区分探测器暗电流和测量链噪声。NASA SBIR 合同 80NSSC23CA084 记载了委托开展的实验性探测器与读出变型研究及试验验证。一项由该合同和其他项目支持的相关研究报告了受测量链噪声限制的初步探测器电流结果，并说明需要进一步对耦合读出系统开展表征。委托记录与研究报告支持该研究路线。具体项目的验收和环境清单须依据项目记录。参见 `nasa-sbir-uv-readout-2023`、`saxena-sic-uv-instrumentation-2025` 和 `un-cpc3-electronic-engineering`。

应提供研究开展时的原有技术基准、产生新电子读出知识的目标、具有创造性的研究、起始时结果的不确定性、系统性试验记录，以及可转移或可复现的研究结论等同期证据。完成并交付约定工作及证据、说明局限且得到验收的负面或未能得出定论的结果，同样适用。已定型设计的例行校准、符合性检验、验收检验或鉴定试验，以及按商业元器件已知用途进行装配或标准集成，超出本范围。参见 `oecd-frascati-2015`。

排除以发电、储电、输电、电能变换或电力驱动、电信网络或无线电链路、半导体材料或晶圆工艺开发为主要研究问题的服务。排除现场部署、电气电子设备量产或销售、现场传感服务，以及启动时没有合同或已知买方而自行开发供出售的研究原件。较大合同中的台架研究包只有在其研究范围、验收及可归属资源记录均可独立识别时才适用。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.research-and-development-services.research-and-development-services-in-electronic-engineering |
| classification_refs | CPC 3.0 81124，较窄覆盖范围 |
| covered_products | 委托开展的碳化硅紫外光电二极管阵列原型读出电子系统实验室试验开发及台架表征，并交付经接受的研究证据包 |
| excluded_products | 电力工程研发、电信网络或无线电链路工作、以材料及晶圆工艺开发为研究对象的服务、例行检验、标准集成、电子设备制造或供应、现场监测和自行开发的研究原件 |
| representative_product | 经接受的委托紫外传感器读出研发项目包 |
| production_route | 确立委托研究问题及基准 → 台架搭建与电子系统试验 → 解读证据并验收 → 记录原型去向及清单结项 |
| market_state | 指定接收方按委托条款接受的一个有版本记录的研究证据包 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付委托开展的紫外光电二极管阵列原型读出台架研究的书面研究结果 |
| How much | 一份经接受的研究项目包 |
| How well | 提供约定的配置和试验覆盖、技术基准、可追溯的运行记录与校准依据、结果及其不确定性和局限，并取得委托方对证据包的验收 |
| How long or cycle | 从委托授权启动至验收的一次实际项目周期，并在清单结项时记录由项目导致的原型处置 |
| reference_flow_link | accepted_campaign |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 经接受的委托紫外传感器读出研发项目包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品计数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 委托及项目包编号与版本；委托方；原有技术基准及未解决的电子读出问题；光学传感用途和原型变型；约定的试验覆盖和条件；实际场址和日期；结果及不确定性；验收记录；供应商和共用负荷边界；原型去向及清单截止点 |

应在数据集元数据或等效字段记录限定信息。经接受的一项研究仅计一次。报告、修订版、数据文件、试验、原型数量和人员工时用于提供该项目的证据或作为归属驱动因素。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | item | 采用 cp_delivery，每个经接受的项目记 1 item。范围、活动及验收使用同一项目编号。 |
| same_campaign_basis | 所有清单行 | 项目包计数 | item | 所有交换和采集结果均按每参考流记录。保留原始分子单位。 |
| energy_conversion | 电力交换行 | 低位热值 | MJ | 保留实际电力交付接口，在相同计量时段及边界，以 1 kWh = 3.6 MJ 换算计量电量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已授权的委托，识别原型初始状态、供给物项、既有数据、台架场址及设备 |
| starting_condition_role | 项目前景采集边界，关联可归属的上游供应和处理清单 |
| product_classification_scope | CPC 3.0 81124，仅限委托紫外传感器读出实验室研究项目 |
| recursive_input_rule | 对项目使用的外购研发，关联一份范围匹配的上游清单，或在模型中展开其一手记录。核对服务商与内部台账，共有环节只计一次。 |
| upstream_dataset_requirement | 实际电力市场和交付接口、所供硬件的制造与来源、可归属的设备隐含清单、供方活动范围及废物处理路线 |
| disclosure | 报告范围、场址与时段、失败及重复试验、项目和服务边界、可比性限制、原型去向及尚未解决的上游环节 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_research_campaign | 所有项目过程 | 纳入研究问题策划、台架搭建、探索性试验及重试、证据分析、验收及可归属的原型处置。用于探究项目问题的失败变型和故障调查归入本项目。对后续例行合规检验、制造和现场部署进行过程细分并予以排除。 | un-cpc3-electronic-engineering; oecd-frascati-2015; nasa-sbir-uv-readout-2023 |
| boundary_facilities | 台架及报告编制 | 纳入直接计量的仪器、工作站，以及按项目占用和设备负荷分配的实际设施支持，如通风或冷却。筛查独立计量的热、水、制冷剂泄漏及项目专用货运，并将各项实际交换分别建模。按各自计量和数据集边界识别仪器制造、运行能耗和建筑设施服务。 | ghgp-product-standard-2011 |
| boundary_prototype_supply | 原型和供应商记录 | 记录实收原型硬件及可归属的上游制造，包含所收器件内可识别的晶圆工作，或使用一份有清单依据且覆盖同一范围的供方清单。专用制造的原型即使随后报废也须保留其清单。客户提供的器件同样须有负荷及处置依据。单独对外交付的制造项目应另行核算。 | nasa-sbir-uv-readout-2023; saxena-sic-uv-instrumentation-2025; ghgp-product-standard-2011 |
| boundary_disposition | 原型结项 | 核对每件原型是留用、归还、移交还是弃置。记录项目所致废物的收集及处理路线。待定或未知的去向列为缺口。排除接收方后续运行、部署和对结果的使用，以及发生在单独产品生命周期内的报废。 | oecd-frascati-2015; epa-warm-electronics-2023; ghgp-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| bench | 台架搭建、原型集成与实验表征 | required | 所有适用项目，包括失败及重复试验 | 前景实验及可归属的设施支持 | 每参考流 |
| closeout | 分析证据、交付项目包及核对原型去向 | required | 所有适用项目，原型处置行视实际去向适用 | 资料编制、废物流转及参考产出 | 每参考流 |

外购子组件只有作为独立输入跨越已声明边界时才分开记录。针对各场址和时段，筛查条件性流卡未列出的重大实际交换。应以记录证明确实不存在的交换，并在声称完整前明确报告未知项。外购专项表征应关联一次有实测依据的供应商清单，或在对应阶段展开其明细记录。

### 过程：台架搭建、原型集成与实验表征（`bench`）

#### 输入

##### 产品流

###### 电网交流电（`bench_electricity`）

记录实际仪器、有源工装、光学试验设备及工作站使用的台架电网交付电力，以及可归属的电动房间支持份额。保留实际供电地区和交付接口。适用时另列不同的供电接口或非电力支持。

- 选定流：电网交流电
- 流属性/单位：低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：采用 cp_lab_energy 采集的可归属交付电量，每参考流。用 energy_conversion 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_lab_energy`
- 来源：`ghgp-product-standard-2011`

###### 已装联的原型读出印刷电路板（`bench_pcb`）

仅当从外部收到独立的已装联读出电路板时适用。记录实际装联配置及供货清单。对于内部电路板组装，应展开实际裸板、投用元器件和可归属组装活动，替代本外购组件交换。

- 选定流：已装联的原型读出印刷电路板
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：采用 cp_prototype 按序列号或批次记录实际接收并归属本项目的电路板数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_prototype`
- 来源：`saxena-sic-uv-instrumentation-2025`

###### 已封装的碳化硅紫外光电二极管阵列（`bench_detector`）

已封装阵列作为独立试件跨越边界时适用，包括客户供件。记录其装联状态和实际的上游制造情况。已装在实收装联板上的阵列仅在板级清单中计算。

- 选定流：已封装的碳化硅紫外光电二极管阵列
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：采用 cp_prototype 记录实际接收并归属本项目的独立封装阵列数量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_prototype`
- 来源：`nasa-sbir-uv-readout-2023`; `saxena-sic-uv-instrumentation-2025`

###### 数字示波器（`bench_oscilloscope`）

实际使用数字示波器且供方服务未覆盖其设备生产隐含清单时适用。依据核实的仪器预约及寿命记录归属其使用。适用时将其他仪器（含光学及数据采集设备）作为独立资产筛查。

- 选定流：数字示波器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：采用 cp_instrument 采集数据得到的仪器归属份额，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_instrument`
- 来源：`ghgp-product-standard-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：分析证据、交付项目包及核对原型去向（`closeout`）

#### 输入

##### 产品流

###### 电网交流电（`closeout_electricity`）

记录可归属的工作站分析、数据汇总和资料编制所需的电网交付电力。对重大的项目专用电动设施支持，在与台架台账不重叠时一并核算。

- 选定流：电网交流电
- 流属性/单位：低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：采用 cp_closeout_energy 采集的可归属交付电量，每参考流。用 energy_conversion 换算为 MJ。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_closeout_energy`
- 来源：`ghgp-product-standard-2011`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 经接受的委托紫外传感器读出研发项目包（`accepted_campaign`）

该参考产品为按照委托范围经接受的唯一标识版本。采用 cp_delivery 核实交付。即使试验未能区分探测器电流和读出噪声，也须保留关联证据。

- 选定流：经接受的委托紫外传感器读出研发项目包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delivery`
- 来源：`nasa-sbir-uv-readout-2023`; `oecd-frascati-2015`

##### 废物流

###### 废弃的已装联原型读出印刷电路板（`discarded_pcb`）

实际弃置时适用。记录已装联板质量和接收处理路线，包含仍装在板上的物项。留存或归还的板从废弃质量中剔除并单独核对。

- 选定流：废弃的已装联原型读出印刷电路板
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：采用 cp_disposition 采集的可追溯净质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_disposition`
- 来源：`epa-warm-electronics-2023`

###### 废弃的已封装碳化硅紫外光电二极管阵列（`discarded_detector`）

已封装阵列作为独立废物弃置且与电路板分开识别、称重时适用。识别实际去向和处理凭证。

- 选定流：废弃的已封装碳化硅紫外光电二极管阵列
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：采用 cp_disposition 采集的可追溯净质量，每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：按参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_disposition`
- 来源：`epa-warm-electronics-2023`

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocation_subdivide | 专用及共有项目投入 | 直接归属专用设备运行、原型采购及项目专用的供应商活动。分配共有负荷前，优先使用电表、设备预约记录及供方明细细分过程。失败的迭代归入从实验中获取证据的项目。 | ghgp-product-standard-2011 |
| allocation_shared | 房间负荷和可重复使用的设备 | 仅分配未与其他记录重叠的房间或共用设备运行清单份额。可行时选用实测设备负荷贡献；无独立计量的可变负荷采用负荷加权的占用时数，对有证据证明稳定的房间基荷采用受调节台位的面积时数。核对其他用户和闲置产能。可重复使用设备的隐含清单按项目占用的运行及搭建时数除以同口径且有依据的全寿命时数分配。记录依据并对不确定驱动量做敏感性分析；重大份额缺乏依据时，完整性仍待确认。 | ghgp-product-standard-2011 |
| allocation_outputs | 交付证据及实物 | 不可分割的报告、数据和解释组成一项服务产出。记录附随原型的权利和去向。若硬件作为具有价值的独立产品交付，细分其生产过程并论证任何剩余的因果分配；无法闭合份额时予以标记。废弃电路板按实际路线处理，排除假设避免的器件制造、未来节约量及再生材料替代收益。 | oecd-frascati-2015; ghgp-product-standard-2011; epa-warm-electronics-2023 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_lab_energy | bench | 台架用电和房间支持 | 电表及设施台账 | 电表编号和边界；起止读数；时间戳；设备状态；项目及房间预约；无关负荷与空闲负荷；供电地理范围及接口 | 获取台架负荷对应的插座电表或回路分时数据，含搭建和失败试验。在同一时段核对设施电表并剔除已计入的插座用电。 | kWh | 每次运行及对应电表时段 | 委托项目授权启动至最后一次台架活动 | 每一实验室及独立计量设施区域 | 每参考流 | 电表校准、时段对齐、设施汇总量和因果分配依据 |
| cp_prototype | bench | 外购或客户供给的试件 | 采购、制造与库存台账 | 物料编号；版本；序列号或批次；数量；供货配置；供方范围及场址；归属项目；留存或转移 | 将收货及制造记录与试件编号和项目用途关联。通过供应商清单核对单独制造的试件、购入的已装联板及另购器件。 | item | 每批收货、制造或转移 | 项目采购至台架工作结束 | 每个实验室和范围内供应商 | 每参考流 | 物项级对账、供方物料清单或有记录的供应清单 |
| cp_instrument | bench | 可重复使用的数字示波器 | 资产及预约记录 | 仪器资产编号和配置；搭建及使用时数；同口径有依据的全寿命时数；设备生产清单；其他项目使用情况 | 关联已校准仪器的预约和运行记录，利用维护和利用率记录核实寿命基准。运行能耗在实际接口另行采集。 | item | 每次预约搭建或运行；全寿命基准在结项时核实 | 项目台架工作及有记录的服役周期 | 实际使用的每件实验室资产 | 每参考流 | 资产台账、运行记录、寿命依据及分配比例敏感性 |
| cp_closeout_energy | closeout | 分析及编制报告用电 | 电表及工作负载台账 | 工作站编号；计量边界；起止读数；时间戳；归属项目的分析与报告工作；共用负荷驱动量 | 获取专用计量时段，或用有实测依据的功率及利用率关联设备和工作负载记录。通过同一台账筛查相关设施支持，并核对与台架用电重叠的部分。 | kWh | 每个可归属的工作负载时段 | 证据分析至验收及原型处置结项 | 每个报告编制场址 | 每参考流 | 计量记录、工作负载对应关系、来源及去重核对 |
| cp_delivery | closeout | 经接受的研究项目包 | 委托及验收记录 | 项目编号；委托范围；技术基准；版本；约定试验及偏差；数据和结果；不确定性；允许的排除；接收方和验收日期 | 将项目委托与运行清单及唯一经接受的最终项目包关联。经正式接受的无效应或未得定论的结果连同其局限一并保留。 | item | 验收时一次 | 同一授权项目 | 受托执行方和接收方 | 每参考流 | 版本化项目包清单及委托方验收记录 |
| cp_disposition | closeout | 废弃原型 | 库存与外运处置台账 | 试件编号；最终去向；分别称重的废物流；净质量和日期；接收方和目的地；运输及实际处理依据 | 将弃置物项与库存及废物接收凭证核对，并分别追踪留存与归还物项。按物流使用实测净质量并保留运输处理记录。 | kg | 每次转移及最终对账 | 项目结项及有证据的废弃物路线 | 每个实验室及接收处理链 | 每参考流 | 经校准的秤或与批次对应的称重凭证、外运单及接收依据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_campaign_energy | bench_electricity, closeout_electricity | 对覆盖时段内可归属的实测用电和无重叠的分配用电求和，再乘 3.6 MJ/kWh。对各阶段的直接计量时段和设施用电份额分别去重。 | cp_lab_energy; cp_closeout_energy | 每参考流的 MJ | ghgp-product-standard-2011 |
| calculate_room_share | bench_electricity, closeout_electricity | 剔除已计入的直接计量负荷。将相关共用实测负荷按项目所占且有依据的负荷加权占用时数分摊可变负荷，或按受调节台位的面积时数分摊稳定房间基荷。匹配核算时段并披露闲置量及无法核实的份额。 | cp_lab_energy; cp_closeout_energy; 设施及预约记录 | 每参考流可归属的设施电力 | ghgp-product-standard-2011 |
| calculate_instrument_share | bench_oscilloscope | 将项目合格的搭建和预约使用时数除以同口径有依据的全寿命时数，再将所得份额用于仪器生产清单。核对共用记录并披露寿命估算的不确定性。 | cp_instrument | 每参考流的仪器件数份额 | ghgp-product-standard-2011 |
| calculate_waste_stream | discarded_pcb, discarded_detector | 按废物流及实际路线汇总已匹配的弃置物项净质量。已安装的探测器应计入电路板废物质量，拆下后作为独立废物称重的情形除外。为各个计量废物流关联一次收集及处理。 | cp_disposition; cp_prototype | 每项废物流每参考流的 kg | epa-warm-electronics-2023; ghgp-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_research_evidence | 所有项目 | 建立初始委托范围和五项研发判据的证据。向接收方接受的版本核对试验条件、技术基准、重复或失败的运行、性能结果及其不确定性。 | 委托、试验计划、运行日志、校准记录、数据及验收 |
| dq_inventory_reconciliation | 设施、设备、采购活动和废物 | 声称完整前须核对场址、时段、物项及废物流转边界。缺失的供方环节、设施份额、设备寿命或废物处理路径须列为未知，直到获得证据。供应及处理数据集应有记录证明其地理及技术代表性。 | 有边界的计量和采购台账、设备使用率、供方范围、接收证据、缺口及敏感性记录 |
| dq_no_defaults | 所有交换 | 使用实际记录或有依据的估算，并明确区分。项目合同金额、电子系统性能声明及研究工时本身均不能作为清单因子。 | 数据来源、适用性及估算登记 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_eligibility | 参考产品 | 要求确认委托方、项目初始的性能不确定性、五项研发判据的证据、界定的台架工作和一份经接受且有版本记录的证据包。排除不含研究问题的例行检测；无法提供验收依据时暂缓。 | un-cpc3-electronic-engineering; oecd-frascati-2015 |
| validate_denominator | 参考流及所有交换 | 对照委托项目和验收记录，核对项目包编号及 1 item 数量。每项清单以同一个经接受的项目为分母，覆盖有记录的搭建、失败及成功的工作和结项。 | ghgp-product-standard-2011 |
| validate_shared_and_discard | 设施、设备和原型记录 | 检查计量及供方分配是否重叠、设备时间单位是否一致、寿命是否有依据，并核对各试件去向。确认废物交换与实际物流、净质量和处理路线一致，排除假设的避免影响。缺乏依据时受影响的清单记为不确定。 | ghgp-product-standard-2011; epa-warm-electronics-2023 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每个经接受的委托紫外传感器读出台架研究项目包的服务清单 |
| downstream_use | 可比受托实验室工作的研究供应与项目清单 |
| allowed_use | 仅比较研究问题、范围、试验覆盖、原型责任、验收条件和清单边界等同的项目 |
| excluded_use | 独立电子产品、例行检测、现场监测、器件性能认证、下游节约预测 |
| required_metadata | 委托、版本及验收、场址和日期、基准和研究不确定性、配置、运行覆盖、材料和设施归属、供应商覆盖、原型去向及处理路线 |
| required_quality_disclosure | 实测与估算活动、未测或排除过程、证据质量、不确定性、分配敏感性、覆盖及可比性限制 |
| update_trigger | 实验路线、设施、范围和验收、外购原型责任或处置路线发生实质变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-electronic-engineering | official_guidance | [联合国统计司《CPC 3.0 版解释性说明》，2025 年 6 月 30 日](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf)，印刷页 405（81123 和 81124），及子类 81400 | 区分电子仪器及光电系统研发、相邻的电气工程研发与自行开发的原件。 |
| oecd-frascati-2015 | handbook | [OECD《弗拉斯卡蒂手册 2015》](https://doi.org/10.1787/9789264239012-en)，第 2.5–2.20、2.47–2.50 和 2.112–2.113 段 | 研发判据、原型和研究报告，以及例行检测与后续生产的区分。 |
| nasa-sbir-uv-readout-2023 | official_guidance | [NASA SBIR 第二阶段：用于紫外光谱应用的集成碳化硅光电二极管阵列，合同 80NSSC23CA084](https://www.sbir.gov/awards/204321) | 委托开展实验性读出评估的原始授予记录及拟开展工作。未提供项目验收或清单数量。 |
| saxena-sic-uv-instrumentation-2025 | literature | [Saxena 等，面向宜居世界天文台潜在应用的创新碳化硅紫外仪器开发](https://doi.org/10.1117/1.JATIS.11.4.042225)，第 5 节、图 6–7 及致谢 | 为电路板相关集成、初步测量限制和计划开展的耦合读出试验提供一手技术证据。相关工作得到含所引合同在内的多个项目支持。未提供合同验收或生命周期清单。 |
| ghgp-product-standard-2011 | standard | [《温室气体核算体系 产品生命周期核算与报告标准》](https://ghgprotocol.org/product-standard)，第 6–9、11 章 | 分析单位、边界、一手数据、过程细分、物理分配以及从归因型清单中排除避免影响。 |
| epa-warm-electronics-2023 | official_guidance | [美国环保署 WARM 第 16 版电子产品章节](https://www.epa.gov/system/files/documents/2023-12/warm_electronics_v16_dec.pdf)，第 1 章 | 可区分的电路板废物及处理路线依据。本清单的范围不包括 WARM 情景因子和抵扣量。 |
