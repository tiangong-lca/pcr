---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-forestry-and-logging
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 林分固定面积样地外业调查承包服务

## 1. 范围与适用性

本 PCR 适用于在已确定的林分内，按申明的固定面积单样地或样地组设计，对立木开展有偿委托、现场实施的非破坏性调查。服务商负责作业准备和布设、外业动员、样地识别或定位、约定观测、数据校核和处理，并交付获验收的样地记录及完整性和质量证据。林地与立木的所有权仍归客户。按合同记录出入权限、数据权利和保管责任。模型产出为调查服务，清单中不列立木或林地权属转移交换。

联合国统计司的解释性说明明确将森林资源调查列为林业生产支持活动，并将园林绿化作业排除在该子类之外。本方法仅覆盖该子类中的一条调查路线。收费或按合同经营整个林业单位属于另一项服务；本方法也不覆盖林木育苗、造林、间伐、伐木和集运、单独的木材价值评估及防火。纯遥感产品、破坏性生物量取样、森林经营方案，以及碳项目审定、核查或碳信用签发不纳入前景。地图或影像仅纳入可归因于该外业设计、进场或数据核查的用量。组合服务须先拆分。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.support-services-to-forestry-and-logging |
| classification_refs | 见清单元数据和权威分类映射。 |
| covered_products | 在已确定的林分内受托开展的非破坏性固定面积样地调查，交付经确认的外业数据和质量证据 |
| excluded_products | 林业单位经营、园林绿化、林木育苗、造林、间伐、采伐和集运、单独的木材价值评估、防火、纯遥感调查、破坏性取样、森林经营方案和碳信用服务 |
| representative_product | 一个申明的固定面积样地或样地组所对应的一套获验收的外业观测和质量记录 |
| production_route | 授权并设计调查，外业动员、定位和观测，校核并核对记录，交付获验收数据并结项 |
| market_state | 在有记录的电子数据交接点，由指定客户或其授权人员验收的样地调查服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 对指定林分内一个样地或样地组提供的非破坏性固定面积现场调查承包服务 |
| How much | 在一个合同调查周期内，针对一个唯一设计单元交付的一项获验收的调查成果 |
| How well | 提供经识别的位置和观测范围、合同要求的观测值（如树木标识和直径）、按有版本的规程执行的检查记录、允许偏差记录和签字或电子验收记录 |
| How long or cycle | 一个申明的调查周期，包含动员、必要的复测、数据处理及结项 |
| reference_flow_link | `accepted_plot_inventory` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 获验收的林分固定面积样地调查服务 |
| 参考流属性 | 项数 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 项数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 合同与服务周期; 林分、场地和调查分层; 抽样框及规程版本; 单样地或样地组设计、子样地布设及面积; 按变量组划分的名义及实际观测水平面积; 代表的林分面积及覆盖情况; 调查规格、异常处理政策及实际验收记录; 进场条件和地理范围; 资源归属及服务商和接收方边界 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_plot_count | 参考产品 | 项数 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 每个合同和调查周期中的唯一设计样地或样地组编号计一项获验收服务。合并其子样地及所有检查或补测。仅在确有新合同观测及验收证据时，另计新一期调查。 |
| horizontal_plot_footprint | 各变量组的名义和实际观测范围 | 面积 | m2 | 申明水平几何设计并逐组计算名义面积。按测绘或其他有据的实测覆盖部分记录实际水平面积。申明单位、方法、遗漏及其原因。嵌套观测域分别记录，各变量组内部避免重复计面积。 |
| represented_stand_area | 目标或代表的林地范围 | 面积 | ha | 记录合格林分或分层面积，以及从样地推至相应总体的设计或估计方法。可用面积扩展因子描述森林估计值，生命周期清单仍按验收服务台账计数。 |
| logged_field_travel | 车辆行程和外购运输 | 长度 | km | 以车公里记录配对的分段里程，包括相关返程和空驶。燃油按单独核对的升数计量。保留实际外购运输数据集的原生属性，连接前记录经测量支持的换算。 |
| electrical_energy | 充电和办公室用电 | 能量 | kWh | 使用可追溯的电表读数或经核验的分时用电量。额定功率和时长本身不能证明实测耗电。兼容数据集需要换算时，1 kWh = 3.6 MJ。 |

外业开展前申明分层、选取及替补规则、几何布局、树木纳入规则、必测变量和验收容差。以美国林务局 FIA 核心设计为例，四个固定的 24.0 英尺半径子样地组成一个样地；外围子样地中心从中央子样地中心沿规定方位水平外移 120 英尺（《国家核心外业指南》9.5 版，第 0.0 节和图 0-1）。该布设下核心树木子样地的名义面积是单个水平圆面积的四倍；微样地和可选大样地分别对应各自的观测群体。申明所用观测域，按实际观测范围计算面积。FIA 布设是附带自身规程的示例。本 PCR 也允许其他有据的固定面积设计，不设通用最小面积、抽样强度或质量容差。

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已确定的立木林分及授权开展现场固定面积调查的任务书，起点在项目规划和外业动员之前 |
| starting_condition_role | 现有林地与立木供现场观察，权属仍归客户。将其记入范围和观测台账，林木生长、森林占地和生物存量均不作为服务投入交换。 |
| product_classification_scope | 林业和伐木支持服务中的非破坏性固定面积外业调查，直至客户验收 |
| recursive_input_rule | 外购交通、调查或处理服务时，采用匹配且通过核实的分包数据集。核对其交接点、资源覆盖和实际供给范围；该数据集覆盖的活动只计一次。 |
| upstream_dataset_requirement | 燃料、交通、供电地区和电压、设备及材料应匹配实际供给。废物处理应符合接收方凭证和废物状态。按情况申明车辆使用、能源供应、设备制造和退役的重复覆盖。 |
| disclosure | 记录地点、外业和办公室服务方、数据交接、计入的外业动员与返程、耐用设备和间接服务覆盖、取舍、观测缺失、未分配负荷及重要残余物或排放缺口。 |

### 边界规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| define_inventory_scope | `field_inventory` | 按本画像归入调查服务前，核对授权合同、已确定的林分和固定面积设计。分离林业单位经营及其他支持作业。 | `unsd-cpc-3-0-explanatory-notes-2025`；`usfs-fia-national-field-guide-2025` |
| match_start_and_handoff | `field_inventory` | 计入项目准备、从出发到返程的外业行程、样地定位和非破坏性测量、核查和必要的补测、数字成果交付及与获验收作业相关的结项。以有据的验收作为服务产出界点。后续解释或经营处方另计。 | `usfs-fia-national-field-guide-2025`；`fao-forest-inventory-qa-qc` |
| record_actual_fates | `field_inventory` | 记录回收及未用物资、有凭证的原位留设标志、实际废弃物及实测或可辩护估算的直接排放。区分有意保留的标志与废物转出。记录观测到的重要场地扰动并单独查证后，再判断清单是否完整。 | `usfs-fia-national-field-guide-2025` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| field_inventory | 固定面积外业调查、数字核查和成果交付 | required | 林分已确定、设计已申明，且承包外业调查中有可匹配的获验收样地记录批次 | 一个前景服务过程，分别追溯准备和交通、现场测量、数字处理及结项阶段 | `accepted_plot_inventory` |

下列交换是该路线初始清单中的独立流。优先采用计量值及匹配的供应凭证。其他重要交换按实际使用的每种载能介质、设备或耗材、单独归集的废物和已表征的排放分别建行。保留来源、覆盖及标识缺口。外业指南未给出可转用的资源耗量或单样地数值范围。

### 过程：固定面积外业调查、数字核查和成果交付（`field_inventory`）

#### 输入

##### 产品流

###### 外业车辆用柴油（`field_diesel`）

本行涵盖专用或按因果关系分摊的柴油车辆运行用油。

- 选定流：柴油
- 流属性/单位：体积 / L
- 数量规则：可归属实际柴油燃烧量加独立证实的可归属未燃烧损失（L），除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_field_travel`
- 来源：`epa-field-mobile-ghg`；`ipcc-field-mobile-combustion`

###### 外业车辆用车用汽油（`field_motor_gasoline`）

本行仅用于调查服务商控制的适用行程。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：可归属实际车用汽油燃烧量加独立证实的可归属未燃烧损失（L），除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_field_travel`
- 来源：`epa-field-mobile-ghg`；`ipcc-field-mobile-combustion`

###### 外购轻型车辆运输（`purchased_field_road_transport`）

计入独立承运方实际提供的车辆运输服务。

- 选定流：轻型道路车辆运输服务
- 流属性/单位：长度 / km
- 数量规则：按凭证车辆公里计量，并提供车型、路段及乘载记录。核实原生计量基准；外购运输清单已涵盖的燃油和车辆使用只通过该清单计入。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 现场设备充电用电网电力（`field_charging_electricity`）

将充电与外业设备及实际供电来源匹配。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：采用插座电量计读数或有依据的充电回路分摊值。即使在办公室充电，也将该份额与办公室处理负荷分开。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 数据处理用电网电力（`office_grid_electricity`）

跟踪数字化准备、核查及交付用电。

- 选定流：外购电网电力
- 流属性/单位：能量 / kWh
- 数量规则：记录项目数据准备、检查、返工处理及移交的可归属电量。分离非项目负荷及现场设备充电用电。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 耐用卫星定位接收机供给（`field_gnss_receiver`）

区分独立接收机与自带定位功能的设备。

- 选定流：卫星导航定位接收机
- 流属性/单位：项数 / Item(s)
- 数量规则：实际使用时，按同一时间基准，以有依据的设备寿命和作业占用量分摊每台耐用接收机。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 耐用外业平板设备供给（`field_tablet`）

纳入非破坏性观测实际使用的外业平板。

- 选定流：外业数据采集平板电脑
- 流属性/单位：项数 / Item(s)
- 数量规则：实际使用时，计入有据的平板设备供给分摊份额。若兼作定位设备，同一资产只计一次。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 耐用数据处理工作站供给（`office_workstation`）

办公室处理设备应使用资产及运行台账。

- 选定流：计算机工作站
- 流属性/单位：项数 / Item(s)
- 数量规则：实际使用时，仅计本作业准备、校核及发布占用且有据的寿命份额。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 一次性 AA 碱性电池（`alkaline_aa_cell`）

仅在确认供给该化学类型的一次性电池时启用本行。

- 选定流：一次性 AA 碱性电池
- 流属性/单位：项数 / Item(s)
- 数量规则：用发放量扣减已核实的未使用退回和期末库存，保持基准一致。仅适用于实际采用的该化学类型。跟踪仍在用电池的后续去向。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 样地用铝质标牌（`aluminum_plot_tag`）

安装遵循已授权的场地设计和进场条件。

- 选定流：铝质样地标牌
- 流属性/单位：项数 / Item(s)
- 数量规则：计本次新领用且原位保留或消耗的标牌，区分未用退回和回收复用标牌。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

#### 输出

##### 产品流

###### 经确认的样地调查成果（`accepted_plot_inventory`）

指定客户或其授权人员验收数据及质量记录时形成该交换。每个调查周期内，每个获验收的唯一设计样地或样地组计一项。质检文件和修订属于同一成果。

- 选定流：获验收的林分固定面积样地调查服务
- 流属性/单位：项数 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

##### 废物流

###### 废 AA 碱性电池（`spent_alkaline_aa_cell`）

采用该废弃化学类型电池实际的分类处置路线。

- 选定流：废 AA 碱性电池
- 流属性/单位：项数 / Item(s)
- 数量规则：计入归属本次调查且实际进入分类废物流的电池。与接收方凭证匹配，处理数据集需要质量时用经核实的净质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

###### 废铝质样地标牌（`discarded_aluminum_plot_tag`）

废弃标牌与经授权原位保留及后续复用分开记录。

- 选定流：废弃铝质样地标牌
- 流属性/单位：项数 / Item(s)
- 数量规则：记录废弃数量及接收去向。原位保留和可复用标牌分别留在对应台账状态。处理数据集需要质量时核实净质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

##### 基本流

###### 车辆运行向大气排放的化石二氧化碳（`field_fossil_co2_air`）

本行核算实际外业出行产生的直接燃烧排放。

- 选定流：化石二氧化碳（排入大气）
- 流属性/单位：质量 / kg
- 数量规则：可归属直接化石燃料 CO2 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_field_travel`
- 来源：`epa-field-mobile-ghg`；`ipcc-field-mobile-combustion`

###### 调查车辆燃烧排放的生物源二氧化碳（`field_biogenic_co2_air`）

采用辨别碳来源的实测，或使用实际燃烧的混配燃料中经核实的生物源组分与匹配 CO2 因子。另计化石燃料 CO2，相同覆盖采用不重叠的组分质量或一个合计量，未经核实的来源保留未解决。

- 选定流：调查车辆燃烧排放的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归属的燃料来源直接生物源 CO2 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_field_travel`
- 来源：`epa-field-mobile-ghg`；`ipcc-field-mobile-combustion`

###### 调查车辆燃烧排放的甲烷（`field_ch4_air`）

采用匹配车辆或发动机、温度、燃料、控制及工况的结果。保留实测或因子的碳来源覆盖，仅在证据充分时绑定原生化石或生物源流。不仅凭掺混体积分配 CH4。

- 选定流：调查车辆燃烧排放的甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归属的直接燃烧 CH4 kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_field_travel`
- 来源：`epa-field-mobile-ghg`；`ipcc-field-mobile-combustion`

###### 调查车辆燃烧排放的氧化亚氮（`field_n2o_air`）

采用相容的实测排放或匹配车辆或发动机、燃料、控制及工况的 N2O 因子。纳入适用的启动及其他工况效应，避免与已覆盖的周期重叠。

- 选定流：调查车辆燃烧排放的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：可归属的直接燃烧 N2O kg 除以 N
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_field_travel`
- 来源：`epa-field-mobile-ghg`；`ipcc-field-mobile-combustion`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| assign_before_allocating | `field_inventory` | 将直接计量的资源归入实际作业，包括被拒绝、中止及重复工作。先按观测到的任务和路段拆分混合作业和行程，再分摊真正共用的负荷。缺少直接用油数据时，对可比的共享车辆路段按有据里程分配。共享设备、电脑或电路负荷使用适用的实际占用或分项计量作为分配依据。记录动因、总量和未解决份额。 |  |
| share_durable_provision | 耐用设备供给 | 各实际耐用资产按本作业可归属的设备使用时间除以有据的全寿命可用时间分摊，二者采用同一口径。区分采购与服务占用。确认关联设备清单是否已涵盖维护或寿命终结。单独披露重要设备供给缺口。 |  |
| one_service_no_credit | `accepted_plot_inventory` | 林分数据、质量文件和合同交接共同组成单项服务。留存立木、估计生物量及由此推导的存量或信用不进入服务交换清单。对附加服务或可独立交易的产出，先依物理过程拆分或按因果关系归属。若重要共用负荷无法拆分，则报告覆盖不完整。 | `unsd-cpc-3-0-explanatory-notes-2025`；`usfs-fia-national-field-guide-2025` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_plot_delivery | field_inventory | 调查设计面积、验收及异常证据 | 设计登记、外业案例及电子交付台账 | 合同编号；周期；场地；分层；设计单元及子样地编号；设计版本；到访和关联原案例编号；各变量组名义和实测面积；获验收文件版本；处置状态；批准人及时间 | 固定设计抽样框并保留修订记录。将外业表、空间记录、失败尝试、复测、纠正和验收文件匹配至唯一案例。独立于发票核实抽样和验收。 | Item(s)；m2；ha | 每个计划单元、到访、状态处置及交付 | 从设计授权至批次验收及结项 | 林分、分层和指定接收方 | 每个唯一合同、周期和设计单元计一项获验收服务。按组计量水平观测面积，代表的林分面积单列。 | 合同、有版本的设计、空间记录、外业表、异常台账、质量检查结果及授权签收 |
| cp_field_travel | field_inventory | 归属调查行程及直接燃烧 | 派遣、车辆、燃料、因子及服务方记录 | 作业、案例及路段，车辆或发动机编号及经核实的道路类别，车型年、当地燃料牌号或混配及碳来源、控制、距离、启动、时长及负载、存量、收货、实际燃烧、未使用损失、服务方覆盖路段和交换 | 关联行程记录及计量，实测或匹配有记录的因子来源、版本、单位和工况覆盖，按路段核实服务方覆盖。对匹配调查记录实际燃料和返程。 | km、时长、启动车次、L 及各物种 kg | 按路段、发动机区间及燃料事件 | 自准备至末次可归因返程 | 派遣地、授权进场及调查车辆行程 | 每参考流 | 核查已结案失败和复访、共用资源及独立服务方工况覆盖，保留未解决的测量及活动。 |
| cp_devices_and_data | field_inventory | 外业设备、充电和数据处理负荷 | 资产、电表及处理运行台账 | 设备与电路编号；计量日期和电量；仪表倍率；出库归还；处理版本；设备时长和寿命基准；分配动因；排除的负荷；供应者 | 按时间段取电表值或可追溯的监测负荷，与充电和数据处理任务匹配。核对共用电路及设备用时。 | kWh；h；Item(s) | 每个计量间隔、设备领用及处理运行 | 准备、复核、交接及结项 | 外业充电点、实际数据处理地点或供应方 | 核对专用及分摊用量并去除重叠时段。以独立证据支持的设备寿命计算供给份额。 | 仪表核验、原始任务日志、处理历史、资产清册及使用记录 |
| cp_material_fates | field_inventory | 耗材与残余物结项核对 | 发放、回收、库存和去向台账 | 物品、材料和作业编号；期初；收货；领用；未用退回；复用或保留物；实测净量；期末；有据的接收方；排放物质、介质及采用的因子依据 | 按材料盘点外业使用及回收物。与经授权的设计核对留设标志，并用签收凭证核实转出废物。采用直接排放量或换算因子时校验实测或因子适用性。 | Item(s)；称重时为 kg | 每次领用、退回、留设、废物转出或有记录的排放 | 从准备至结项；用可追溯库存记录衔接后续转出 | 实际作业、暂存点及第一接收方 | 每种材料及其去向采用统一单位，区分观测到的损失和未解释差异。 | 领用台账、样地标志记录、计数或称重记录、处理接收凭证及排放证据 |


### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| close_plot_cohort | 获验收的调查服务 | U = N + R + I + W + P。U 为唯一案例名册总数，含经授权的替补编号。N 为获验收数；R 为被拒绝或已结案失败且原因并非不可达的数量；I 为因不可达结案数；W 为到现场尝试前撤销数；P 为待处理数。每个编号仅有一种状态。复测更新原案例。替补应关联原案例，同一个设计位置不可同时计两个成果。最终归一化数据采用 P = 0 且 N 大于零的已结案批次。 | cp_plot_delivery | 获验收数 N 和核对后的批次结果 | `usfs-fia-national-field-guide-2025`；`fao-forest-inventory-qa-qc` |
| determine_observed_area | 水平观测范围 | 按案例及变量组取设计抽样图形的并集计算名义水平面积，取符合规程的实测部分的并集计算实际水平面积。核对实际面积与该设计名义覆盖；实际面积扣除不可达部分，且不同变量组的嵌套观测域不相加。 | cp_plot_delivery | 各变量组名义及实际观测面积与覆盖差异 | `usfs-fia-national-field-guide-2025`；`fao-field-inventory-design` |
| reconcile_resource_loads | 服务资源及废物台账 | 汇总直接活动及互不重叠的共用时段分配份额。共用时段有计量时，以期间总用量乘以该作业实测动因占同期同口径动因总量的比例，列明其他作业、排除负荷和未知份额。按期初加收货等于期末加经核实的退回、用量或去向核对实物，每项只计一次，并列出差异。 | cp_field_travel, cp_devices_and_data, cp_material_fates | 场地特定的可归属交换总量、分配及结项核对记录 |  |
| reconcile_field_fuel | field_diesel、field_motor_gasoline | 按实际牌号和计量边界，在相容体积基准上将期初存量加收货量与期末存量、未使用退回或转拨、实际燃烧量及有证据的未燃烧损失对账。上游供应仅一次计入归属的燃烧量加独立证实的可归属未燃烧损失；另记损失去向，无法解释的差额保留未解决。排除无关工况及未使用结转库存。链接经证实的油品供应，或互斥且含混配过程的组分供应。 | cp_field_travel、燃料供应和存量记录、实际燃烧量、有记录的损失及外购覆盖 | 按 N 归一化前可归属的供应和燃烧量（L） | `epa-field-mobile-ghg` |
| calculate_field_exhaust | field_fossil_co2_air、field_biogenic_co2_air、field_ch4_air、field_n2o_air | 汇总可归属的物种实测质量或不重叠的活动量 × 匹配的速率。二氧化碳采用实际燃烧燃料及经核实的化石或生物源组分和碳基准。CH4 和 N2O 将有记录的因子基准匹配车辆或发动机类别、年代、燃料、控制及实际工况。道路类别车辆采用匹配车辆公里或有依据的其他过程活动量。未铺装进场路段本身不改变车辆类别。单独核实的合格非道路类别调查行程采用匹配设备及因子基准的实耗燃油，或有支持的发动机时长及负载。分别匹配启动、怠速和行驶或采用一个经核验的组合工况。涵盖可归属的已结案失败、复访及返程，按路段和交换避免外购完整服务覆盖重复。缺依据的覆盖保留未解决，各物种归属原始质量传入按 N 归一化步骤。 | cp_field_travel、实际燃烧量、碳来源、实测或适用源因子及服务方覆盖 | 按 N 归一化前可归属的各直接排放物种 kg | `epa-field-mobile-ghg`；`ipcc-field-mobile-combustion` |
| normalize_accepted_plot | 参考流之外的物质性交换 | 各项可归属交换总量仅除以 N 一次，且准备、已完成工作、已结案失败、必要的重复作业和结项均属同一服务批次。合并可比且不重叠的批次时，用交换量总和除以唯一获验收数总和，并保留设计分层。服务画像有实质差异时分开报告。 | cp_plot_delivery, cp_field_travel, cp_devices_and_data, cp_material_fates | 每项获验收样地或样地组服务的清单 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| document_design_and_coverage | `field_inventory` | 保留设计版本、样地类型、分层、可达性、总体纳入条件、计量容差及逐一采样案例的规程验收记录。记录计划中实际观测的范围、缺口原因和偏差是否获准。 | 有版本的设计、外业及空间记录、独立或有记录的质量检查及签字或电子客户验收 |
| reconcile_resource_records | 外业和处理负荷 | 按来源和时期说明实测燃油、电量、设备和材料的覆盖，包括返程、复查、返工和可归属的失败到访。分别报告未知、删减、共用及直接计量的份额。 | 油耗及路线核对、仪表校准和日志、实际供电、资产使用、发票及分配表 |
| verify_receivers_and_releases | 材料去向及直接排放 | 核实每项重要废物转移的接收方和物料状态。将观测到的重要直接排放按具体物质、介质、数量和方法逐项计入；按经核实的燃料碳来源报告 CO2，并在匹配源项基准上报告 CH4 和 N2O，评估其他有证据的重要物种，披露缺乏依据的覆盖。无支持的数量或去向标为缺失。 | 签收凭证、物资台账、直接计量或适用因子及运输数据集覆盖 |
| establish_claim_limits | 外部来源及场地数值范围 | 技术来源仅用于支持操作和质量证据。资源范围、不确定性或覆盖度均须基于实际符合条件的场地及调查。不可因样地不可达或质检失败而推断资源耗用为零。 | 来源版本、场地观测汇总、有据的不确定性及排除项 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| check_route | `field_inventory` | 要求有据的授权调查、指定林分、申明的固定面积设计及归档验收证据。标记混合服务或缺失实际几何或观测覆盖的情况。 | `unsd-cpc-3-0-explanatory-notes-2025`；`usfs-fia-national-field-guide-2025` |
| check_unique_count_and_area | `accepted_plot_inventory` | 以完整名册核对各案例状态，检查每个设计单元或计入关联替补的位置至多一份验收记录，核查已结案批次的 N 为正。确认参考恰为一项服务。确认各变量组样地面积及代表范围分开记录，且覆盖差异有解释。 | `usfs-fia-national-field-guide-2025`；`fao-forest-inventory-qa-qc` |
| check_match_and_overlap | 外业资源与排放 | 核查场地、过程及期间覆盖一致，涵盖失败和重复的作业及因果分配，查明供应方覆盖且燃料、电力、设备、处理和排放用量无重叠。重要负荷未解决或分母不确定时报告不完整。 |  |
| check_linked_flows_and_fates | 所有重要交换 | 要求每项关联交换具有实际原生流及兼容属性与单位的证据，并申明有据的覆盖或缺口。区分场地损失、授权留设标志、退回物资和有接收凭证的废物。标记缺少依据的零值，以及无依据的碳信用、木材产品或更广泛林分足迹声明。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 面向特定林分及调查周期的前景调查服务单元过程，涵盖获验收交付及匹配的资源结项 |
| downstream_use | 在工作内容、数据质量和交接边界匹配时，作为森林相关研究的一项调查服务投入；比较须匹配设计、外业可达性、实际覆盖、质量及系统边界 |
| allowed_use | 已观察的固定面积调查路线及有据的外业与处理条件的环境核算 |
| excluded_use | 整体森林经营或林产品生命周期评价、立木碳存量足迹、碳核查或碳信用、纯遥感调查及其他林业活动 |
| required_metadata | 合同、场地、日期、设计及分层、外业规程、树木观测范围、名义和实际观测面积、代表范围、批次与交接、运输和公用工程覆盖、供应方和残余物详情、经核实的原生关联 |
| required_quality_disclosure | 方法及观测完整性、排除的作业与未知值、耐用年限或分配假设、分子覆盖的匹配情况、去向与直接排放证据及可比使用限制 |
| update_trigger | 抽样设计、验收准则、进场地理条件、供应或设备、纳入和去向变更，或实质影响已申明服务或清单的新证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [联合国统计司《产品总分类 3.0 版解释性说明》，2025 年 6 月 30 日，PDF 第 464 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=464) | 森林资源调查的归类及其与林业单位整体经营和园林绿化的区别 |
| usfs-fia-national-field-guide-2025 | official_guidance | [美国林务局《全国森林清查国家核心外业指南》9.5 版，2025 年 9 月，第 0.0–0.1、1.17、1.19 和 2.0 节](https://research.fs.usda.gov/sites/default/files/2026-04/v9-5_sep2025_fg_nfi_natl.pdf) | 固定面积样地及子样地的几何、不可达部分、外业和定位记录及质量状态 |
| fao-field-inventory-design | handbook | [联合国粮农组织《国家森林清查外业手册》模板，第 2 和 4 章](https://www.fao.org/4/ae578e/AE578E00.htm) | 有记录的抽样设计、样地记录表和野外调查的分项观测 |
| fao-forest-inventory-qa-qc | official_guidance | [联合国粮农组织《国家森林清查质量保证与质量控制》](https://www.fao.org/sustainable-forest-management/toolbox/tools/tool-detail/en/c/1661587/) | 外业采集和数据管理的质量程序及有据的独立检查 |
| epa-field-mobile-ghg | official_guidance | [美国环保署《移动燃烧源直接排放》，生物燃料、第 2–4 节，式 1–5](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | 区分实际燃烧量、碳来源、适用道路里程或其他源项专项活动量，以及上游燃料与直接燃烧。 |
| ipcc-field-mobile-combustion | method_factor | [IPCC《2006 年指南》第 2 卷第 3 章，第 3.2.1.1–3.2.1.2 及 3.3.1.1–3.3.1.4 节](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 分别提供道路及非道路燃烧活动量方法。国家级因子不能确定实际调查工况或单位范围。 |
