---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-elevators-and-escalators
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 既有液压乘客电梯计划性预防维护服务

## 1. 范围与适用性

本 PCR 适用于单独约定并收费的计划性预防维护服务，服务对象是在客户现场安装的一台有唯一标识、归客户所有的既有液压乘客电梯，服务限于一个声明的期间。服务始于已授权的单台设备维护计划及其初始状态记录，涵盖符合范围的到访及配套核验、分别计量的作业与核验资源、范围内的后续工作以及可归属的残余物。合同授权代表审查应完成的工作及尚未结事项的处置情况，验收与同一设备和期间相匹配的服务记录后，服务达到交付节点。已安装设备始终归客户所有。服务方交付的是维护服务及其验收记录。

CPC 3.0 `87157` 涵盖电梯、载货升降机、自动扶梯及自动人行道的维护和修理。本 PCR 仅适用于其中较窄的一类。曳引式乘客电梯、载货升降机、自动扶梯、自动人行道和升降平台均不属于本画像。独立法定检验、重新取证及服务方为这些单列事项提供的配合，计划范围外的紧急出勤与纠正性修理，现代化改造、CPC 3.0 `54691` 安装服务、日常载客用电及建筑运行须分开。实际综合合同可能将这些活动与预防维护一并列出。使用能单独辨识的工单和资源记录确认适用性（`unsd-cpc3-elevator-maintenance-2025`、`unsd-cpc3-lift-installation`、`mobile-elevator-maintenance-2020`、`rockville-elevator-maintenance`、`surrey-lift-maintenance-2022`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.maintenance-and-repair-services-of-elevators-and-escalators |
| classification_refs | CPC 3.0 `87157`，限于一台液压乘客电梯在一个声明期间的计划性预防维护（`unsd-cpc3-elevator-maintenance-2025`） |
| covered_products | 对客户现场安装的一台有唯一标识的既有液压乘客电梯提供收费的计划性预防维护，直至授权验收对应的设备期间记录 |
| excluded_products | 其他电梯类型、独立法定检验及其配合、计划范围外的紧急修理、现代化改造、安装、日常运行、设备销售和其他建筑服务 |
| representative_product | 一台有唯一标识的既有液压乘客电梯，在已声明的到访和核验计划下完成并验收的一个设备期间 |
| production_route | 设备及计划获得授权 → 合格范围内的到访和核验记录 → 未结工作已处理或按合同获得授权处置 → 验收匹配的设备期间记录 |
| market_state | 定义明确的设备期间内已验收的合同现场服务，关联的后续工作及残余物追踪至披露的证据截止日 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在安装现场对一台有唯一标识且归客户所有的液压乘客电梯交付并验收的计划性预防维护 |
| How much | 在一个明确合同范围内，唯一且已验收的一个设备期间 |
| How well | 核对设备、日期、计划版本和应完成事项，查验依据适用合同及技术参考文件的实际核验记录、异常及处置，以及签字或等效的授权验收 |
| How long or cycle | 从期间授权开始至该期间服务记录验收；保留实际迟延完工情况，以及声明截止日前的关联作业和废物证据 |
| reference_flow_link | `accepted_elevator_maintenance` |

| 字段 | 值 |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | 液压乘客电梯一个设备期间已验收的计划性维护服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | 去标识化的设备键及安装场址; 液压乘客电梯配置与初始设备状态; 所有人和付款方; 合同范围及版本; 期间起止和应到访计划; 适用的核验记录及其状态; 授权验收角色和日期; 供料与废物保管责任; 返工及废物截止日; 计量及数据组范围 |

一个 `item` 指一个合格的设备期间，与原生单位 `Item(s)` 一一对应。一次技术人员到访、一项核验记录或一个客户设备标识均不足以单独计为额外服务产出。披露期间长度、计划义务、设备配置和初始状态，用于判断可比性。单凭收费或通用服务报告不足以证明验收。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_accepted_period` | 参考服务产出 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每个唯一设备期间在首次有效验收时计一次。合并修订记录、改期到访、重复核验及关联整改。尚未解决、已取消或最终未通过的期间计零验收产出。 |
| `measure_test_intervals` | 已记录的核验时长和用电 | 时间和能量 | h, kWh, MJ | 将实际核验历时与人员工时分别记录，并将计量时段匹配至设备及合格活动。按需使用 1 kWh = 3.6 MJ。单凭运行时长或铭牌功率无法确定耗电量。 |
| `measure_material_state` | 范围内的领料和残余物 | 净质量与物品数量 | kg, item | 按配方或残余物状态采用实际净质量。原始数据为体积且须换算时，使用符合计量状态且有记录的产品专用密度。按零件号和状态保留数量；关联数据集需要质量时独立计量残余物质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已安装的客户自有既有液压乘客电梯、已观察的初始状态及已获授权的声明期间计划 |
| starting_condition_role | foreground_start |
| product_classification_scope | 一台既有液压乘客电梯的计划性预防维护及其合格设备期间记录的验收 |
| recursive_input_rule | 原计划工作所引起的关联整改归入发起的设备期间。符合范围的分包活动采用有证据且边界互斥的分包服务清单或其组成活动的计量负荷，避免重复。 |
| upstream_dataset_requirement | 将实际归属的电力、耗材、范围内的零件、出勤交通及配送各连接一次。纳入残余物运输和处理时，与实际后续接收方匹配。既有设备及常规建筑运行负荷由上层设备模型承接。 |
| disclosure | 声明合同工作分项、初始状态、验收范围、匹配的数据组和截止日、材料供给、实际运输和计量覆盖、共享负荷依据、待解析交换及处理路径。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_authorized_scope` | `authorize_period`, `planned_visit` | 授权时绑定既有设备、工作计划、初始状态记录、收费范围及排除项。即使同一合同列有依法单独安排的配合工作或外部法定检验服务，也应分开记录。若合同中范围内外的工作无法可靠拆分，应披露边界不确定性，并暂缓形成完整画像。 | `unsd-cpc3-elevator-maintenance-2025`, `unsd-cpc3-lift-installation`, `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `boundary_check_and_accept` | `verify_accept` | 纳入计划服务范围内应做核验的实际记录，以及关联的失败或复核记录。依据适用合同及技术参考文件的版本记录结果、异常与授权处置，并将验收与同一设备期间匹配。法定取证属于单独活动，必要时仅保留其来源作为背景证据。 | `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance`, `surrey-lift-maintenance-2022` |
| `boundary_site_energy` | `planned_visit`, `verify_accept` | 追踪授权活动及其直接相关的出勤交通、作业用电、电梯本体或便携设备核验用电。用实测拆分或有依据的归属方法剔除日常载客用电及无关场址负荷。披露计量边界及扣除基线时使用的对照基线。 | `rockville-elevator-maintenance`, `ghg-product-standard-2011` |
| `boundary_road_combustion` | `planned_visit` | 每段可归属的道路行程采用一种建模方式。直接建模时，可归属的实际燃烧燃料及有记录的可归属未燃烧损失量均关联仅含上游的燃料供应。记录燃烧产生的尾气交换，并单独追踪损失去向。采用提供方运输数据集时，核实匹配的车辆、行程活动和已覆盖的阶段，包括所覆盖的返程。数据集已包含燃料供应和车辆运行时，所覆盖分段的两项均由该数据集承担。有单独证据支持的缺项仅补计一次并记录。 | `ghg-product-standard-2011`, `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023` |
| `boundary_residual_custody` | `residual_handoff` | 追踪可归属的废物和客户财物的暂存及首次有据交接，并在上层模型中只连接一次后续处理。披露截止日，区分去向未明的释放量、已收集的废物和待处置库存。 | `epa-used-oil`, `ghg-product-standard-2011` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `authorize_period` | 设备期间授权和计划 | required | 每个候选设备期间 | 明确设备、当前状态、所有权、适用性和范围 | 每参考流 |
| `planned_visit` | 计划到访、出勤及物料使用 | required | 每项适用作业或尝试到访 | 记录可归属的交通、作业资源、耗用库存及关联整改 | 每参考流 |
| `verify_accept` | 范围内核验与记录验收 | required | 范围内全部核验及记录处置 | 关联核验历史、用电和一次授权结果 | 每参考流 |
| `residual_handoff` | 残余物库存及保管流向 | required | 每次符合范围的尝试，记录实际残余物或有据的未发生情况 | 区分实物返还、废物接收、待明确的释放及待处置库存 | 每参考流 |

现场服务始终对应同一台已安装设备。作业权限及验收作为台账事件记录，装入客户设备的零件作为服务投入，其负荷可通过单一链接纳入上层设备清单。对实际发生的每种其他配方、零件类型、供电来源、废物及有证据的直接释放分别建立物理身份明确的交换。所列条件性清单行为适用交换的示例。外部来源用于支持边界和记录要求。路线特定的数量、范围、更换频次和核验用量须来自匹配的场址记录。

### 过程：设备期间授权和计划（`authorize_period`）

记录该已安装设备的批准范围、符合范围的计划及已观察的初始状态。授权台账用于核定其后的作业及验收记录。设备仍在客户场址，本过程无设备实物交接。

### 过程：计划到访、出勤及物料使用（`planned_visit`）

#### 输入

##### 产品流

###### 计划作业使用的电网电力（`work_electricity`）

记录直接归属于计划到访作业的场址电网电力，适用时包括便携设备。明确实际电力市场、回路、时段和供应来源。与对应核验时段和上级电表读数去重。

- 选定流: 电网电力
- 流属性 / 单位: 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则: 对该电力供应，合计无重叠的计量作业用电及有依据的实测共用负荷份额。
- 数值来源模式: 前景记录（`foreground_record`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 来源规则（`source_rule`）
- 来源: `ghg-product-standard-2011`

###### 出勤交通使用的道路柴油（`road_diesel`）

直接建模柴油服务车辆路段时，记录实际道路燃料、有记录的掺混情况以及实际燃烧量和未燃烧损失量。实际使用的其他燃料或车辆牵引用电作为适用投入分列。采用提供方模型的分段按 `boundary_road_combustion` 处理。

- 选定流: 道路用柴油
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 上游供应量为可归属的实际燃烧量与有记录的可归属未燃烧损失量之和。共用数量先分配，再归一化至一个已验收设备期间。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `ghg-product-standard-2011`, `epa-direct-mobile-ghg-2023`

###### 声明范围内补加的矿物基液压油（`mineral_oil_in`）

若符合范围的到访实际耗用已识别的矿物基液压油，应记录产品、供应方、数量、库存流转及耗用量的保管责任。其他实际使用的合成油或配方单独建立产品交换。

- 选定流: 矿物基液压油
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 计量确认产品的净领用耗量，并核对未用退回和库存。
- 数值来源模式: 前景记录（`foreground_record`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 来源规则（`source_rule`）
- 来源: `rockville-elevator-maintenance`

###### 声明范围内使用的兼容新管式熔断器（`new_cartridge_fuse`）

仅在有证据表明计划范围内某次到访确实消耗该型管式熔断器时，纳入并记录型号与来源。其他零件类型分开建模。追踪关联失败尝试中消耗的零件、未用退回和供应库存的所有人。

- 选定流: 声明电梯配置使用的新管式熔断器
- 流属性 / 单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则: 按兼容零件号及实物状态统计净耗用数量。
- 数值来源模式: 前景记录（`foreground_record`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 来源规则（`source_rule`）
- 来源: `mobile-elevator-maintenance-2020`

#### 输出

##### 基本流

直接建模的燃烧路段，应根据 `cp_road_vehicle` 和下列计算规则，按纳入的路线量化适用尾气排放。纯电行程的记录可支持确认没有尾气燃烧排放。这些流卡仅适用于道路车辆的尾气排放。适用模型或实测识别出其他适用尾气物质时，为其单独建立原子流卡。仅有证据时才标记交换未发生。组分、活动量、因子适用性或实测量未知时，相应交换仍待核实。

###### 道路车辆尾气中的化石二氧化碳（`road_fossil_co2`）

纳入范围内道路行程实际燃烧燃料中的化石碳部分。

- 选定流: 排入空气的化石二氧化碳
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用匹配的化石燃料燃烧量估算化石 CO₂，披露碳来源基准。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### 道路车辆尾气中的生物源二氧化碳（`road_biogenic_co2`）

有记录证实实际燃烧的燃料含有生物源碳时纳入。

- 选定流: 排入空气的生物源二氧化碳
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用有记录的掺混组分及其实际生物源碳含量估算生物源 CO₂。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### 道路车辆尾气中的甲烷（`road_ch4`）

按实际道路车型、配置和燃料核算 CH₄，包括实际使用的生物燃料掺混油。

- 选定流: 排入空气的甲烷
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用匹配的道路车辆 CH₄ 因子及活动量，或采用有代表性的实测质量。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### 道路车辆尾气中的氧化亚氮（`road_n2o`）

按服务车辆的实际燃料与尾气控制配置核算 N₂O。

- 选定流: 排入空气的氧化亚氮
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用与实际后处理装置匹配的道路车辆 N₂O 因子及活动量，或采用有代表性的实测质量。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`

###### 道路车辆尾气中的一氧化碳（`road_co`）

根据所选方法的覆盖范围，纳入行驶、启动和怠速尾气中适用的 CO。

- 选定流: 排入空气的一氧化碳
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用匹配的 CO 活动量及排放率，或采用有代表性的 CO 实测质量。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `epa-moves6-onroad-2026`

###### 道路车辆尾气中的氮氧化物（`road_nox`）

采用来源的 NOₓ 报告基准。总量已包含的一氧化氮或二氧化氮成分不另列交换。

- 选定流: 排入空气的氮氧化物（以二氧化氮计）
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用匹配的 NOₓ 活动量及排放率或实测质量。需要时记录换算为以 NO₂ 计的质量的方法。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `epa-moves6-onroad-2026`

###### 道路车辆尾气中的细颗粒物（`road_pm25`）

纳入尾气直接排放的 PM₂.₅。制动器和轮胎磨损分开记录；与更宽粒径范围的颗粒物总量或单列的尾气组分不得重叠。

- 选定流: 排入空气的空气动力学直径不超过 2.5 µm 的颗粒物
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用匹配的初级尾气 PM₂.₅ 排放率及活动量，或采用有代表性的实测质量。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `epa-moves6-onroad-2026`

###### 道路车辆尾气中的二氧化硫（`road_so2`）

根据实际燃烧燃料的硫含量及适用的道路柴油硫排放模型，或有代表性的尾气实测数据，核算适用的 SO₂。

- 选定流: 排入空气的二氧化硫
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 将匹配的燃料实际燃烧质量乘以硫质量分数、以 SO₂ 形式释放的硫比例及 SO₂ 与硫的质量比，或采用有代表性的 SO₂ 实测质量。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `epa-moves-road-fuel-2020`

###### 道路车辆尾气中的氨（`road_nh3`）

实际发动机及尾气控制配置适用时纳入 NH₃，包括有证据表明选择性催化还原系统发生的氨逃逸。

- 选定流: 排入空气的氨
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用与实际控制装置及工况匹配的 NH₃ 排放率及活动量，或采用有代表性的实测质量。
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 路线特定（`route_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集数据计算（`calculated_from_collection`）
- 采集协议: `cp_road_vehicle`
- 来源: `epa-moves6-onroad-2026`

### 过程：范围内核验与记录验收（`verify_accept`）

#### 输入

##### 产品流

###### 范围内核验使用的电网电力（`test_electricity`）

将适用核验时段与电梯或外部仪器匹配，包括可归属的重复核验和核验专用待机。与已记录的作业用电时段去重。日常载客运行或范围外核验共用同一回路时，应采用实测拆分或与回路及活动匹配的有据背景基线。若无法拆分，则受影响的用电估计不完整。

- 选定流: 电网电力
- 流属性 / 单位: 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则: 按已识别的电网电力来源合计实测且可归属的核验用电，仅在适用时扣除有独立证据的背景用电。
- 数值来源模式: 前景记录（`foreground_record`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 来源规则（`source_rule`）
- 来源: `rockville-elevator-maintenance`, `ghg-product-standard-2011`

#### 输出

##### 产品流

###### 已验收的液压乘客电梯计划性维护服务（`accepted_elevator_maintenance`）

一台设备的一个期间，仅在符合范围的记录首次取得有效授权验收时计一次。更新报告或发生关联整改时沿用原服务键。电梯仍安装在原场址且归客户所有。

- 选定流: 液压乘客电梯一个设备期间已验收的计划性维护服务
- 流属性 / 单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / item
- 数量规则: 1 item
- 数值来源模式: 固定值（`fixed_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 来源规则（`source_rule`）
- 来源: `unsd-cpc3-elevator-maintenance-2025`, `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance`

### 过程：残余物库存及保管流向（`residual_handoff`）

#### 输出

##### 废物流

###### 收集后交予接收方的使用后矿物基液压油（`used_mineral_oil_waste`）

在实际场址收集且被划为此类废物流时，记录转移净质量、库存变动、来源设备期间、接收方及已确认的去向。设备内原有的油可能单独进入残余物台账，无需与补加新油的投入量对应。其他介质中捕集的油及有证据的直接释放分别建立物理身份明确的记录。

- 选定流: 废矿物基液压油
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 使用扣除皮重的转移净质量，与来源批次及交接凭据匹配。
- 数值来源模式: 前景记录（`foreground_record`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 来源规则（`source_rule`）
- 来源: `rockville-elevator-maintenance`, `epa-used-oil`

###### 交予废物接收方的废弃管式熔断器（`cartridge_fuse_waste`）

首次接收记录证实属于废物时，纳入范围内工作产生的废弃熔断器。拆下零件、拒用的未使用更换件、作为客户财物退回的零件及待处置库存分别记录。废物类别或接收方不同时，分列记录并核实适用身份。

- 选定流: 废管式熔断器
- 流属性 / 单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: 按来源和去向记录扣除皮重的转移净质量及相应零件数量。
- 数值来源模式: 前景记录（`foreground_record`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 来源规则（`source_rule`）
- 来源: `mobile-elevator-maintenance-2020`, `ghg-product-standard-2011`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_direct_then_shared` | 共用出勤交通、到访、回路及设备负荷 | 将独占记录直接归入适用设备和工项。拆分后，使用有记录并适用于该实测总量的物理驱动量分配余下的共用负荷，例如在具有代表性时使用与停靠点相关联的实测分段距离，或使用按负荷工况加权的设备占用时长。驱动量分母须包含该总量服务的所有活动，包括范围外的活动。核查总量守恒，披露敏感性和驱动量覆盖缺口。 | `ghg-product-standard-2011` |
| `allocate_attempts_to_origin` | 未完成的到访、重复、失败及重开的工作 | 将未完成到访、失败、改期及针对同一计划的回访中已证实的范围内资源消耗追溯至原设备期间。将最终未验收的适用工作纳入同一符合范围的已结数据组分子并单列。尚未结案期间的负荷及无关紧急工作分别保留。披露迟到记录，在正式修订验收数据窗口时重开原台账。 | `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `allocate_residual_fates` | 已验收服务和残余物 | 将负荷归于已验收的服务。明确设备所有权、客户财物返还、分类废物及期末库存。按声明的下游约定连接一次实际运输和处理。废物接收凭据只证明保管权交接，无法单独支持避免生产收益。 | `epa-used-oil`, `ghg-product-standard-2011` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_scope` | `authorize_period` | 设备期间适用性 | 合同及设备台账 | 去标识化设备键、液压乘客配置、场址、所有人、付款方、合同及版本、初始状态、期间日期、计划到访编号、所需记录及排除工项 | 匹配工作记录前，将合同计划与安装设备台账和授权范围核对 | item, 日期 | 授权及每次批准的范围修订 | 期间初始化至首次验收及授权修订 | 同一设备和安装场址 | 按原设备期间键将修订去重，并保留符合范围的义务对照表 | 已签范围文件、设备台账及计划修订记录 |
| `cp_visit` | `planned_visit` | 作业尝试和出勤交通 | 活动及交通台账 | 设备期间、工单及活动代码、到访时间、作业历时、人员工时、结果、重复活动来源、路线分段、共用停靠点、车辆能源或提供方范围 | 匹配授权工单与实际作业和车辆或提供方记录；标识未到访或失败活动及实际耗用 | h, km, kg | 每次尝试的到访及出勤路线 | 声明期间及截止日前有据关联活动 | 安装场址及可归属的交通路线 | 合计互不重叠的活动并核对所有经停活动的共用路线总量守恒 | 到访记录、路线记录、燃料证据或提供方边界和已核对的共享驱动量 |
| `cp_road_vehicle` | `planned_visit` | 直接道路燃料和尾气排放或外部运输覆盖 | 路线、车队、油箱和排放记录 | 行程及分段键、关联工单与设备期间、范围内和其他停靠点、去程及返程里程、车型和车型年、发动机及排放控制、燃料种类及掺混比例、实测燃烧量或燃料存量、补给及转移、未用退回量、已记录的非燃烧损失量及去向、体积与密度、适用时的硫含量或热值、方法所需的启动次数及怠速时间、实测质量或因子来源、版本、单位及覆盖范围、提供方边界 | 将里程表、调度或车载远程数据与到访及燃料记录匹配。核对油箱平衡和损失去向，核查因子或实测的适用性和运行工况覆盖，或核实提供方文件覆盖的分段和阶段。仅合并具可比性的车辆、燃料、控制配置及运行工况。保留返程，分配共用总量一次并核对全部份额 | km, L, kg, MJ, 启动次数, h | 每条路线、每次燃料或掺混比例变更以及每个适用监测时段 | 符合范围的已结数据组及截至截止日的关联尝试到访和回访 | 实际服务路线及车队运行地区 | 每参考流 | 行程台账、存量及采购记录、燃料规格、采样或因子文档、共享驱动量及提供方覆盖依据 |
| `cp_material` | `planned_visit` | 范围内油品和零件使用 | 供应及库存台账 | 配方、零件号、批次、供应方、所有人、付款方、领用、耗用、装入、未用退回、拒用、结余、净质量或体积与密度 | 将领料和处置与个案到访核对，采用去皮称重或专用产品换算证据，并按零件号保留数量 | kg, L, item | 每次领用、耗用、退回及处置 | 声明期间至关联整改及库存截止日 | 场址及为适用工作供料的库存 | 按产品和状态汇总，从耗用中扣除未用退回和期末库存 | 发票或客户供料记录、校准和密度证据、零件和库存核对 |
| `cp_meter` | `verify_accept` | 计划作业及核验用电 | 电表及活动时段台账 | 设备期间及活动、供应源、回路、上级表和分表、校准、时间戳、读数、实际核验历时、待机、匹配背景和共享驱动量 | 将作业及核验时段与表读差额匹配。优先采用直接或分表计量；将任何共享或基线部分与可比的实测条件核对 | kWh, MJ, h | 每个适用的作业或核验计量时段 | 所有适用的到访及核验时段，包括关联复核 | 安装场址的实际回路及相关便携设备 | 按供应源及活动汇总无重叠的作业及核验用电；将核验时长与用电量及人员工时分别记录 | 电表拓扑、计量记录、校准、活动时间戳及核对过的共享或背景读数 |
| `cp_accept` | `verify_accept` | 实际核验和已验收服务 | 核验报告和授权验收 | 工单键、设备期间、适用性、应做和实际核验及结果、参考文件及版本、异常、未结或复核事项、批准处置、验收权和日期 | 将已完成的计划服务记录和实际核验与范围及授权验收证据匹配。分别保留未验收状态和法定工作 | item, 日期 | 每次范围内核验及每次期间处置 | 声明期间至实际验收或其他最终处置，关联工作至截止日 | 授权设备期间及实际场址 | 按唯一的已验收设备期间键计数；分别保留未结、取消及失败的数量 | 关联核验报告、变更日志、验收或拒收记录和复核对照表 |
| `cp_residual` | `residual_handoff` | 残余物产生、库存和交接 | 残余物及接收台账 | 设备期间、批次、身份、状态、保管责任、期初库存、皮重、毛重、数量、当地分类或客户财物状态、接收凭据、接收路线、期末库存、释放或差异 | 将实测净量、记录日期与首次接收凭据匹配，核对共用批次并保留暂存及未核实数量 | kg, item | 每次产生、返还或交接，以及库存截止日 | 适用的到访至声明的废物保管截止日 | 实际场址、暂存点及已识别的接收点 | 核对来源批次及互斥去向；保留待处置库存和单独记录的释放 | 称重和皮重记录、保管方或接收方凭据、去向证明和库存核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accept_count` | `accepted_elevator_maintenance` | N 为声明数据组中符合范围且具有匹配的计划范围、所需核验及首次有效授权验收的唯一设备期间数量。重复记录或后续工作增加零产出。 | `cp_scope`, `cp_visit`, `cp_accept` | N 个已验收设备期间及全部已观察处置结果的核对 | `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `calc_metered_electricity` | `work_electricity`, `test_electricity` | 对每个互不重叠的时段，检查电表连续性后用期末读数减期初读数。仅在混合负荷包含相关背景用电时扣除有证据的背景负荷。独占用电及剩余实测共用负荷的分配份额各计一次。需要时按每 kWh 等于 3.6 MJ 换算。 | `cp_visit`, `cp_meter`, `cp_accept` | 按供给来源和作业、核验活动分别核对的 kWh 或 MJ，以及独立记录的实际核验时长 | `ghg-product-standard-2011` |
| `calc_road_fuel` | `road_diesel` 及其他直接建模的道路燃料 | 使用计量的实际燃烧量。采用车辆燃料平衡时，按期初存量加补给及转入量，再扣除期末存量、未用退回、转出量和单列的非燃烧损失，计算实际燃烧量。查清无法解释的存量差异。需要时用所记录条件下的燃料密度换算为 kg。燃料上游供应量为可归属的实际燃烧量加上有记录的可归属未燃烧损失量，各计一次上游供应负荷。剔除未用退回、结转存量和应归属于其他数据组的量。无法归属的量保留为待核实。按燃料计算尾气时只使用实际燃烧量。根据证据记录各项损失去向，适用时分别记入收集的废物流或向实际受纳介质直接释放的流。未核实的去向须披露。 | `cp_visit`, `cp_road_vehicle` | 按车辆及燃料或掺混种类分别记录可归属的燃料供应量和实际燃烧量，并核对未燃烧损失及其去向 | `epa-direct-mobile-ghg-2023`, `ghg-product-standard-2011` |
| `calc_road_co2` | `road_fossil_co2`, `road_biogenic_co2` | 对每种燃料或掺混组分，将实际燃烧量乘以匹配的道路燃烧 CO₂ 因子。按因子要求使用兼容的质量、体积或能量单位，并匹配密度及热值基准。也可按有记录的完全氧化方法，将实际燃料燃烧量乘以匹配的含碳量及 44/12。根据有记录的掺混成分及其碳来源，分别核算并报告化石和生物源排放。采用有代表性的 CO₂ 实测值时，先分离有证据支持的非燃烧贡献（如尿素后处理），再按碳来源拆分燃料来源的 CO₂。非燃烧贡献依据自身证据单列一次。 | `cp_road_vehicle`, `calc_road_fuel` | 尾气中的化石 CO₂ 和生物源 CO₂ 各自的 kg 数 | `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023` |
| `calc_road_non_co2` | `road_ch4`, `road_n2o` | 每种气体分别用行驶里程乘以与实际车型、车型年、燃料和排放控制技术匹配的道路车辆因子，或使用有代表性的实测质量。仅当来源明确支持某种活动量基准用于相应道路车辆时，才采用其他基准。记录启动及怠速的覆盖范围，避免与单独估算的工况重叠。 | `cp_road_vehicle` | 尾气中的 CH₄ 和 N₂O 各自的 kg 数 | `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023` |
| `calc_road_pollutants` | `road_co`, `road_nox`, `road_pm25`, `road_so2`, `road_nh3` 及其他适用的尾气物质 | 使用有代表性的实测尾气排放质量，或按污染物、车辆及互不重叠的工况分别以兼容的排放率乘以活动量后求和。将行驶距离、启动次数、怠速时长或燃烧量与所选排放率的单位及范围匹配。采用燃料硫含量法核算 SO₂ 时，将燃料燃烧质量乘以硫质量分数、适用的 SO₂ 形式释放硫比例以及 SO₂ 与硫的摩尔质量比。记录所选来源的道路车型、车型年、实际燃料、尾气控制配置、地域及工况覆盖。 | `cp_road_vehicle`, `calc_road_fuel` | 按声明质量基准计算的各适用尾气污染物 kg 数 | `epa-moves6-onroad-2026`, `epa-moves-road-fuel-2020` |
| `calc_shared_driver` | 共用道路燃料、尾气、`work_electricity`、`test_electricity` | 独占量直接归属。剩余每笔实测或计算的共用总量，乘以同一资源及时段内适用驱动量与完整驱动量总数的比值。纳入返程和涵盖的全部活动，包括范围外的停靠点。控制配置、燃料或运行工况不同时，先拆分为可比路段或工况，再应用有代表性的物理驱动量。核对各份额之和与路线或电表总量一致。驱动量分母缺失或为零时，该分配仍待确定。 | `cp_visit`, `cp_road_vehicle`, `cp_meter` | 可归属的共用数量、驱动量和守恒证据 | `ghg-product-standard-2011` |
| `calc_consumed_and_transferred` | `mineral_oil_in`, `new_cartridge_fuse`, `used_mineral_oil_waste`, `cartridge_fuse_waste` | 用期初库存加领入台账边界的量减去未用退回及期末库存求净耗用，与装入、耗用或拒用处置核对。需要时用实测体积乘以基准相符的有据密度。转移净量由毛重减皮重求得；将残余物期初库存及新增量与客户返还、废物交接、有据释放或其他已记录处置、期末库存核对。零件数量与残余物质量分别记录。 | `cp_material`, `cp_residual` | 资源净耗用量及各残余物流单独计量的去向、库存和披露的差异 | `rockville-elevator-maintenance`, `epa-used-oil` |
| `calc_normalize` | 所有可归属的清单交换 | 将每项核对后的符合范围的数据组数量除以相同场址、设备类别分组、定义期间范围及关联工作和废物截止日内的正值 N。在已结数据组分子中保留关联复核、未完成到访的可归属负荷及最终未通过期间的适用负荷。排除的工作及尚未结案的待处理负荷单列披露。 | `cp_scope`, `cp_visit`, `cp_road_vehicle`, `cp_material`, `cp_meter`, `cp_accept`, `cp_residual` | 每个参考流下各适用的单项交换量 | `unsd-cpc3-elevator-maintenance-2025`, `ghg-product-standard-2011` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_and_disposition` | 适用性及验收 | 匹配唯一参考键、已完成的计划义务、核验和授权处置。保留尝试状态、修订记录及可比期间长度、范围和设备分组。 | 设备和合同对照、作业和核验日志、授权验收证据及状态核对 |
| `dq_meter_and_time` | 能耗、人员工时与核验时长 | 核对来源可追溯性、单位、时段和电表校准。分别记录核验历时和人员工时，核对嵌套计量并考虑和常规载客运行实际重叠的情况。 | 电表记录及拓扑、仪器校准、时间戳、活动台账和背景或物理驱动量证据 |
| `dq_stock_and_receipts` | 物料及残余物去向 | 明确实际配方、兼容零件号、供应方和付款方、重量或计数基准及接收路径。核对互斥去向，说明缺失的首次接收凭据、不确定性、差异或待处置库存。 | 供应、适配及库存记录、实测量及皮重、实际废物或返还凭据及当地分类证据 |
| `dq_coverage` | 场址和数据组代表性 | 披露来源日期、作业和核验覆盖、季节及场址约束、缺失数据、有据的未发生情况以及归属不确定性。披露缺乏证据支持的数量和原生流链接。 | 数据组核对、数据覆盖记录、共用驱动量核对及书面适用性审查 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_unique_gate` | 参考流、服务范围及数据组 | 要求 N 为正值，每个计入的设备期间具有唯一、符合范围的键，匹配的范围及日期，实际应做核验证据和一次授权验收。拒绝重复申报或同一义务被重复归属、范围未清和无验收的记录。状态台账应列明未结或失败的事项及已收费的范围外工作。 | `unsd-cpc3-elevator-maintenance-2025`, `mobile-elevator-maintenance-2020`, `rockville-elevator-maintenance` |
| `validate_energy_allocation` | 电表、交通、时间及共用负荷 | 核对预期回路及市场、时段和单位的一致性及覆盖、核对后的非负读数、有记录的基线、共用总量守恒及截止日匹配。避免直接负荷与分包负荷重叠。影响较大但未量化的能耗或交通须报告为不完整。 | `ghg-product-standard-2011` |
| `validate_road_combustion` | 纳入的道路活动、燃料和尾气 | 核实关联的去程、返程及范围内回访记录、共用份额守恒、实际燃烧量与供应量的区分、有证据的损失去向，以及匹配的车队、燃料、车型年、控制配置、因子单位和工况覆盖。核查化石与生物源 CO₂ 分列及污染物流定义的兼容性。对照提供方覆盖范围与直接建模的燃料供应及尾气，避免重复。证据表明未发生时可省略相应流。活动量、燃料拆分、存量差异、损失归属或去向、适用尾气排放未核实时，披露为不完整。 | `ipcc-road-mobile-2006`, `epa-direct-mobile-ghg-2023`, `epa-moves6-onroad-2026`, `ghg-product-standard-2011` |
| `validate_material_custody` | 输入量、残余物数量和保管责任 | 核查单位、所用密度基准、耗用及保管流转平衡、首次接收证据，以及废物、返还和暂存去向的互斥性。区分核对缺口与已观察到的释放。上游资源生产和有依据的残余物处理各连接一次。 | `rockville-elevator-maintenance`, `epa-used-oil`, `ghg-product-standard-2011` |
| `validate_applicability_limits` | 数据集用途 | 说明已执行核验的覆盖范围、期间及配置可比性、未解析的原生流身份、无证据支持的数量和未核实的处理。LCA 数据验收与法定取证、准许运行、安全或使用寿命声明分别认定。 | `rockville-elevator-maintenance`, `surrey-lift-maintenance-2022` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 针对明确的单台液压乘客电梯设备期间的计划维护前景清单，适用性取决于证据和原生链接审查 |
| downstream_use | 作为已安装电梯使用寿命模型中的维护阶段，或用于同等范围的采购清单，每个合格期间关联一份维护记录 |
| allowed_use | 由匹配的活动数据支持所声明的液压乘客设备、安装场址、范围、期间长度、核验覆盖、供给和接收路线 |
| excluded_use | 独立法定检验或重新取证、运行授权、维护操作指南、电梯全寿命足迹、范围外的纠正性工作、现代化改造、安装及常规载客运行 |
| required_metadata | 功能单位限定信息、数据组日期及状态数量、去标识化场址和设备键、范围及技术参考版本、验收及后续工作、材料所有权及库存、计量和交通边界、接收凭据、原生流链接和提供方 |
| required_quality_disclosure | 相关数据组、材料、用电、运输和废物观测的覆盖及不确定性、待处置库存及未结期间、共享驱动量依据、不适用模型、未解析身份及无证据支持的定量范围。另披露核对后的供应量、实际燃烧量、未燃烧损失去向与行程覆盖、车队与因子适用性、化石和生物源区分、尾气实测或模型覆盖及缺口，以及提供方覆盖范围。 |
| update_trigger | 设备或合同范围、期间或到访义务、核验或验收证据、材料配方、供应方、燃料或电力边界、分配基准或实际废物去向变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-elevator-maintenance-2025` | `official_guidance` | 联合国统计司，[CPC 3.0 解释性说明，第 469 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=469) | 电梯维护与维修的分类范围，以及本计划性液压乘客电梯服务的较窄适用性 |
| `unsd-cpc3-lift-installation` | `official_guidance` | 联合国统计司，[CPC 3.0 子类 54691](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/54691) | 单列的安装服务范围，以及明确区分的维护范围 |
| `mobile-elevator-maintenance-2020` | `official_guidance` | 莫比尔市，[SC-018-20 电梯及自动扶梯服务和预防维护项目手册](https://www.cityofmobile.gov/bids_files/SC-018-20_SC-018-20ElevatorsandEscalatorsServiceandPM-VariousCityofMobileLocations.pdf)，工作范围第 1.4–1.5 和 4.1–5.1 节 | 计划工作、服务报告批准、后续工作、分列工项及范围内库存的实际合同示例 |
| `rockville-elevator-maintenance` | `official_guidance` | 罗克维尔市，[IFB 16-20 电梯维护和维修](https://www.rockvillemd.gov/DocumentCenter/View/38612/IFB-16-20-Elevator-Maintenance-and-Repair?bidId=)，第 3.14 和 4.2–4.12 节 | 采购方验收、液压设备维护、耗材、定期报告及单列应急与法定事项的实际合同示例 |
| `surrey-lift-maintenance-2022` | `official_guidance` | 萨里市，[1220-040-2022-089 电梯和升降平台预防维护](https://www.surrey.ca/business-economy/tenders-rfqs-rfps/elevator-and-lift-preventative-maintenance)，服务范围 | 实际采购中可区分的计划维护、核验、零件、纠正性工作及记录 |
| `epa-used-oil` | `official_guidance` | 美国环境保护局，[面向企业的废油管理常见问题](https://www.epa.gov/hw/managing-used-oil-answers-frequent-questions-businesses) | 使用后的液压油及不同接收路径的示例，实际场址分类和路线须有当地证据 |
| `ghg-product-standard-2011` | `standard` | 世界资源研究所及世界可持续发展工商理事会，[产品生命周期核算与报告标准](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf)，第 7–9 章 | 可归属的服务投入与废物、采集场址活动数据、拆分适用负荷及对共用活动采用有证据的物理分配 |
| `ipcc-road-mobile-2006` | `method_factor` | [IPCC《2006 年国家温室气体清单指南》，第 2 卷第 3 章](https://efdb.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf#page=10)，第 3.2.1.1–3.2.1.3 节 | 道路运输方法、基于燃料碳的 CO₂ 核算、生物燃料处理以及道路车辆 CH₄ 和 N₂O 方法选择 |
| `epa-direct-mobile-ghg-2023` | `official_guidance` | 美国环境保护局，[温室气体清单指南：移动燃烧源直接排放](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf)，2023 年 12 月，第 2–4 节，公式 1–4 | 道路车辆实际燃烧量对应的 CO₂、化石和生物源分列，以及道路车辆 CH₄ 和 N₂O 的里程及车型匹配因子 |
| `epa-moves6-onroad-2026` | `method_factor` | 美国环境保护局，[道路机动车排放模拟器 MOVES6 概述](https://www.epa.gov/system/files/documents/2026-10/420r26005.pdf)，EPA-420-R-26-005，2026 年 10 月，表 1-1 和第 3.1–3.4、3.11 节 | 道路车辆工况、车辆分层、污染物定义及排放率。使用有本地代表性的输入或实测资料，采用美国默认值须有适用性依据。 |
| `epa-moves-road-fuel-2020` | `method_factor` | 美国环境保护局，[MOVES3 道路车辆尾气排放的燃料影响](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1010M6C.TXT)，EPA-420-R-20-016，2020 年 11 月，第 9.4 和 9.7 节 | 道路柴油含硫量与 SO₂ 算法，包括硫酸盐分配和质量换算 |
