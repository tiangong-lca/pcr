---
pcr_id: pcr.business-and-production-services.support-services.window-cleaning-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 窗户清洁服务

## 1. 范围与适用性

本 PCR 适用于受托从地面操作纯水供水杆，对已安装的建筑外窗玻璃进行日常维护性清洁。采用服务商控制的管网供水反渗透及后续去离子工艺（RO/DI），可在作业现场或服务商基地制水。作业人员用纯水刷洗、冲洗玻璃，并按书面标准交付。联合国该分类还包括其他窗户清洁方法。北拉纳克郡合同授予公告将供水长杆列为可单独识别的多种作业方式之一。英国健康与安全执行局及窗户清洁行业协会的指南描述了从地面操作供水杆的作业，Gardiner 的操作指南记录了水箱供给纯水、刷洗与冲洗。

本模型适用于例行维护服务。应分别声明初始污损状况、首次清洁及特殊情形。开展比较应匹配作业路线、污损、玻璃几何形状、供水杆可达高度、天气、窗框清洁范围、验收标准及服务间隔。因天气取消或缩短的作业可能已产生服务负荷，而未交付任何面积。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-services.window-cleaning-services |
| classification_refs | CPC 3.0 85320，窗户清洁服务。本 PCR 建议覆盖其中的较窄范围。 |
| covered_products | 受托从地面操作纯水供水杆，对建筑已安装窗玻璃的一个外表面提供一次清洁服务。 |
| excluded_products | 内侧玻璃清洁、绳索或吊篮作业、升降平台或梯具作业、化学剥除、施工后清洁、窗户制造与安装、外墙清洗及全设施保洁。 |
| representative_product | 在一次声明的维护清洁服务中，验收合格的一个外窗玻璃表面的一平方米。 |
| production_route | 服务商控制的 RO/DI 制水、可归因的出勤调度、从地面操作供水杆刷洗及冲洗、检验和交付。 |
| market_state | 在建筑现场交付的已完成并通过验收的外窗清洁服务。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 受托从地面操作纯水供水杆，清洁已安装的建筑窗玻璃的一个外表面。 |
| How much | 实际验收合格的外侧玻璃表面一平方米。 |
| How well | 干燥玻璃的可见残留污物、斑点及条痕符合合同记录的验收标准。声明检验条件、抽检覆盖范围及实际符合情况。 |
| How long or cycle | 一次声明的计划清洁服务，包括验收之前归属于该次服务的返工。声明服务间隔和清洁前状态。 |
| reference_flow_link | accepted_glazing |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 验收合格的外窗玻璃清洁服务 |
| 参考流属性 | 面积 `93a60a56-a3c8-19da-a746-0800200c9a66` |
| 参考单位组 | 面积 `93a60a57-a3c8-18da-a746-0800200c9a66` |
| 参考单位 | m2 |
| 必需限定信息 | 场址和地理范围、计划服务及其间隔、报告日期、唯一表面编号和验收面积、清洁前污损、玻璃几何形状及可达高度、合同包含的窗框或边缘工作、地面作业方式、天气与中断、验收条件及签认、RO/DI 地点及水质读数、水流和废物流去向、出勤行程和共用负荷分配。 |

在数据集元数据、过程说明、参考流备注或等效字段中记录必需限定信息。缺失这些信息的前景数据包，其参考流定义不完整。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| area_basis | accepted_glazing | 面积 | m² | 测量实际外露玻璃表面。按唯一标识的外侧玻璃单元或验收子区，使用可见玻璃尺寸或经核实的图纸。每次计划服务只汇总一个外表面，部分验收按实测合格范围计。排除窗框和窗台、玻璃内侧、未覆盖或无法到达的区域、等待验收的面积以及重复记录。 |
| cohort_basis | 所有清单行 | 所声明的分子属性 | 所声明的行单位 | 将实物活动和验收记录归入同一批服务。用归属于该组服务的期间活动量除以该组服务的验收总面积。分子应保留反复刷洗、补救作业及可归因的未完成出勤。待验收工作及已累积的活动量结转至结果明确时。 |
| water_and_energy_units | 水交换和电力 | 体积和能量 | L 及 kWh | 对处理进水、纯水、刷头用水、处理排水及玻璃径流分别记录体积。m³ 乘以 1000 转为 L。保留电表计量基准，仅在需要时以 3.6 MJ/kWh 将 kWh 换算为 MJ。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已安装且可到达的外窗玻璃及明确的维护服务订单。服务商制水、设备使用和出勤从记录的供应及行程条件开始。 |
| starting_condition_role | 既有玻璃为服务表面。声明的合同确定场址、服务时间及验收要求。 |
| product_classification_scope | CPC 3.0 85320 中采用纯水供水杆、从地面实施的建筑外窗玻璃维护性清洁。 |
| recursive_input_rule | 展开服务商控制的 RO/DI 和供水杆作业。将采购的进水、电力、替换件、车辆运行和已核实的废物处理连接至经查证的背景数据。纯水按上、下游之间的一项内部转移连接。 |
| upstream_dataset_requirement | 各供应商或背景连接须匹配地区、技术、报告日期、单位及边界。披露现场水源、基地电力、车辆和接收方数据、来源版本及缺口。 |
| disclosure | 纳入准备、制水和储水、专用或可归因出勤、现场布置、刷洗、冲洗、验收、返工、撤场和已核实的废物去向。披露设备和耗材负荷。排除既有玻璃的制造与安装、私人通勤、其他合同活动以及交付后再积污或后续清洁。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | pole_clean, mobilize | 从混合合同中划分纯水供水杆外窗路线。核对服务记录中的地面可达性、玻璃几何形状、合同涵盖的周边清洁范围、污损情况及天气或通行中断。 | unsd-cpc3-notes, north-lanarkshire-window-award-2021, hse-fwc-water-fed-poles, hse-window-work |
| b_water | prepare_water, pole_clean | 在制水处记录管网进水、RO/DI 纯水和浓水。分别记录启动及维护冲洗、纯水存量变化、刷头刷洗和最终冲洗用水、接触玻璃后的径流。匹配两单元过程中的纯水转移，汇总时抵销。 | unger-ro20s-manual, gardiner-wfp-operation |
| b_outlet | prepare_water, pole_clean | 按出水口和去向追踪各非产品水流。仅对已核实的管理路径连接处理数据集，并匹配接收端工艺。若直接排放，须确定实际受纳环境介质并依据适用证据表征各排放物质。将去向、体积或组成未知的情况记录为缺口。软管连接或现场排水口本身不足以证明经过处理或产生任何基本流排放。 | unger-ro20s-manual |
| b_equipment | 所有过程 | 按研究声明的资本品和取舍政策纳入可归因的设备、易损件及替换件。指明过程及将设备分配到各项作业的实测服务使用量。实际新增的每种材料、化学品、燃料、废物和基本流排放均应分别建立有证据的实物交换。 | unger-ro20s-manual, ghgp-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| prepare_water | 制取并储存纯水 | required | 服务商在现场或基地运行 RO/DI 系统 | foreground | permeate_out，单位 L |
| mobilize | 调度人员及设备 | conditional | 服务活动引起专用或共用车辆运行时 | foreground | 分配的车公里 |
| pole_clean | 清洁外窗玻璃并验收 | required | 声明的地面供水杆维护清洁路线 | foreground | accepted_glazing，1 m2 |

### 过程：制取并储存纯水（`prepare_water`）

#### 输入

##### 产品流

###### 管网供水（`mains_feed`）

实测分配批次进入服务商系统的市政管网总进水，包括可归因的启动和冲洗用水。连接实际市政供水。

- 选定流：管网供水
- 流属性/单位：体积 / L
- 数量规则：每参考流分配的总进水体积。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment_water`
- 来源：`unger-ro20s-manual`

###### RO/DI 制水电力（`ro_electricity`）

记录 RO/DI 设备的电耗，包括实际启动、制水及维护运行。向服务归属所对应的制水负荷。

- 选定流：RO/DI 制水电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流分配的制水电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_ro_power`
- 来源：`unger-ro20s-manual`

###### 反渗透活性炭沉积物预滤芯（`ro_prefilter`）

记录安装的替换预滤芯及部件标识。按可追溯的实际处理水量分配已观察的更换消耗。

- 选定流：反渗透活性炭沉积物预滤芯
- 流属性/单位：件数 / item
- 数量规则：每参考流分配的更换数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_filters`
- 来源：`unger-ro20s-manual`

###### 反渗透膜元件（`ro_membrane`）

将安装的反渗透膜元件与预滤芯及去离子树脂滤芯分别记录。保留部件标识及其服务期间。

- 选定流：反渗透膜元件
- 流属性/单位：件数 / item
- 数量规则：每参考流分配的更换数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_filters`
- 来源：`unger-ro20s-manual`

###### 去离子树脂滤芯（`di_resin`）

记录安装的去离子树脂滤芯，并按照有记录的制水量分配实际更换件。

- 选定流：去离子树脂滤芯
- 流属性/单位：件数 / item
- 数量规则：每参考流分配的更换数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_filters`
- 来源：`unger-ro20s-manual`

#### 输出

##### 产品流

###### RO/DI 纯水（`permeate_out`）

记录送入服务储水系统或直接送到供水杆的合格纯水。维护水箱库存并按批次结转相关制水负荷。

- 选定流：RO/DI 纯水
- 流属性/单位：体积 / L
- 数量规则：每参考流分配的内部转移体积。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment_water`
- 来源：`unger-ro20s-manual`

##### 废物流

###### 送往管理收集系统的反渗透浓水（`managed_concentrate`）

本废物流用于实际收集或送往有记录管理接收方的例行浓水。即使共用管线，单独排出的维护冲洗水也应另计。

- 选定流：送往管理收集系统的反渗透浓水
- 流属性/单位：体积 / L
- 数量规则：每参考流分配的管理浓水体积。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment_water`
- 来源：`unger-ro20s-manual`

###### 送往管理收集系统的反渗透维护冲洗排水（`managed_ro_flush`）

维护冲洗排水具有书面管理路径时使用本废物流。分别识别实际使用的每种防护剂或其他化学品，并记录接收方对该水流的处置方式。

- 选定流：送往管理收集系统的反渗透维护冲洗排水
- 流属性/单位：体积 / L
- 数量规则：每参考流分配的管理冲洗排水体积。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_treatment_water`
- 来源：`unger-ro20s-manual`

###### 废反渗透活性炭沉积物预滤芯（`spent_ro_prefilter`）

按交付状态称量运往有记录接收方的废预滤芯。记录含水状态并匹配实际处置路径。

- 选定流：废反渗透活性炭沉积物预滤芯
- 流属性/单位：质量 / kg
- 数量规则：每参考流分配的废预滤芯质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_filters`
- 来源：`unger-ro20s-manual`

###### 废反渗透膜元件（`spent_ro_membrane`）

按交付状态称量拆除的膜元件，并与其他设备废物分别记录实际去向。

- 选定流：废反渗透膜元件
- 流属性/单位：质量 / kg
- 数量规则：每参考流分配的废膜元件质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_filters`
- 来源：`unger-ro20s-manual`

###### 废去离子树脂滤芯（`spent_di_resin`）

按交付状态称量废树脂滤芯，采用有记录的收集或再生路径。任何再利用主张均须由接收方记录查证。

- 选定流：废去离子树脂滤芯
- 流属性/单位：质量 / kg
- 数量规则：每参考流分配的废树脂滤芯质量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_filters`
- 来源：`unger-ro20s-manual`

### 过程：调度人员及设备（`mobilize`）

#### 输入

##### 产品流

###### 窗户清洁服务厢式车运行（`van_operation`）

按每种实际车型与动力类型，用一项车辆运行连接表征可归因的出勤与返程。连接经核实的车辆供应与运行模型，或者将车队运行展开，对每种实际燃料、电源及排放分别建立单项交换。同一活动仅表征一次。

- 选定流：窗户清洁服务厢式车运行
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：每参考流分配的车辆行驶距离。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_route`
- 来源：`ghgp-product-standard-2011`

### 过程：清洁外窗玻璃并验收（`pole_clean`）

#### 输入

##### 产品流

###### RO/DI 纯水（`permeate_in`）

将批次对应的纯水记账扣减与制水转移及库存台账核对。存在明确工序时分别测量刷洗和最终冲洗。两者重叠时记录合计输送量，同一累计体积只计一次。另在台账中记录实际归属的刷头以外损失。

- 选定流：RO/DI 纯水
- 流属性/单位：体积 / L
- 数量规则：每参考流分配的内部转移体积。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_brush_water`
- 来源：`gardiner-wfp-operation`, `unger-ro20s-manual`

###### 供水杆输送泵用电（`pole_pump_electricity`）

使用独立动力输送泵时纳入耗电。按声明的计量点测量其供电量或可归属的充电电量。如果已经纳入其他设备或车辆运行计量，则该电源仅计一次。

- 选定流：供水杆输送泵用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流分配的供水杆输送泵电量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_pole_power`
- 来源：`gardiner-wfp-operation`, `unger-ro20s-manual`

#### 输出

##### 产品流

###### 验收合格的外窗玻璃清洁服务（`accepted_glazing`）

采用最终验收签认及不同玻璃外表面的实测面积。返工后合格的面积保留原服务编号。

- 选定流：验收合格的外窗玻璃清洁服务
- 流属性/单位：面积 `93a60a56-a3c8-19da-a746-0800200c9a66` / m2
- 数量规则：1 m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_area`
- 来源：`hse-fwc-water-fed-poles`, `gardiner-wfp-operation`

##### 废物流

###### 送往管理收集系统的外窗清洁径流（`managed_glass_runoff`）

本废物流仅用于实际进入有记录管理收集系统或接收方的玻璃接触径流。分别追踪已观察的直接排放和未表征部分。雨水及其他场址排水应另记，除非计量并证实归属于本服务。

- 选定流：送往管理收集系统的外窗清洁径流
- 流属性/单位：体积 / L
- 数量规则：每参考流分配的管理外窗径流体积。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_runoff`
- 来源：`gardiner-wfp-operation`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | 所有过程 | 先按处理批次、行程路段或服务作业直接归集计量或观察到的活动量，再分配共用活动。将捆绑服务分别建模，保留同一活动量只归属一次的证据。 | ghgp-product-standard-2011 |
| a_water | prepare_water | 按实测交付给各同类用途的纯水体积，对同批次或确证供应条件均一的期间内共用制水投入及残余物进行分配。结转期初、期末水箱储量及相关制水负荷。记录废弃库存的去向，并将其负荷归于原先需要制水的服务。浓水按残余物处理，除非已独立证实实际有益用途及相关替代或分配规则。 | unger-ro20s-manual, ghgp-product-standard-2011 |
| a_route | mobilize | 特定场址的专用路段直接归属。将同一路线的共用载货路段和返程路段核对至一份行程总量。根据经记录、促成该路段行程的各项作业及实际表征共用程度的物理驱动量分配，如活动确受服务载荷驱动，则可用实载服务载荷。记录每项作业的驱动量、分配比例，以及对其他合理方法的敏感性。缺乏合理驱动量的路线数据视为不完整。 | ghgp-product-standard-2011 |
| a_rework | pole_clean, mobilize | 将反复刷洗、因缺陷返场和可归因的中止作业归于原计划作业或对应服务组，并在所归属的清单分子中保留其负荷。验收面积为零的作业不形成参考产出。将失败作业的负荷记入提供同一合同功能的服务组，并披露其发生频率。 | ghgp-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

原始记录保留未归一化数量。汇总规则表明最终报告基准，采集阶段只记录原始分子，不再次除以面积。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_treatment_water | prepare_water | 制水及库存 | 批次计量及库存台账 | 批次及出水口编号、供水方、场址、处理配置、进水、合格纯水、浓水、启动排水、维护冲洗排水、损失、转移、期初及期末库存与设备存水、工况阶段、溶解性固体测值及去向 | 制水操作人读取各实际接口的经校准仪表或经核实的定时体积记录，核对水箱读数并查验出水路径及接收记录。 | L | 每批次及每次水箱转移 | 完整报告期及库存结转 | 声明的制水地点及水箱 | 每参考流 | 校准、水箱台账、水质读数、出水或接收方凭证 |
| cp_ro_power | prepare_water | 制水设备用电 | 设备及供电计量记录 | 制水设备、电源、计量边界、读数、必要时长、工况模式、对应批次 | 电力数据保管人计量制水设备耗电。使用实测共用回路时，按已测得的可归因运行时段和负载核对总量。 | kWh | 每次制水批次 | 匹配对应制水批次的报告期间及结转库存所属批次 | 制水场址 | 每参考流 | 仪表记录及供电凭证 |
| cp_pole_power | pole_clean | 供水杆输送泵用电 | 设备及充电计量记录 | 泵及电源、计量边界、读数、必要时长、充电事件、对应服务 | 班组长单独计量独立供水泵的供电或可归属充电量，记录计量点并与车辆或其他设备用电核对。 | kWh | 每次泵运行或充电事件 | 同一服务组，必要时含充电结转 | 服务建筑及车辆电源接口 | 每参考流 | 仪表、充电及供电凭证 |
| cp_filters | prepare_water | 滤芯及膜元件更换和处置 | 维护、采购及接收方记录 | 部件及配置、更换数量、安装及拆除日期、服务水量、交付状态质量、含水状态、接收去向及废物转移编号 | 维护数据保管人核对更换单据、采购凭证、制水量及已核实的废物称量。服务期间跨越研究日期时更新设备存量记录。 | item; kg | 每次更换及废物交运 | 报告期及实测服务寿命 | 声明的制水场址及接收方 | 每参考流 | 部件清单、发票、称量及接收方凭证 |
| cp_route | mobilize | 可归因厢式车行程 | 调度和车辆记录 | 车型与动力、行程及路段编号、里程表或定位距离、服务及返程地点、专用或共用状态、载荷或其他记录的驱动量、分配比例、中止与返工作业点 | 调度负责人将里程表或定位路段与作业记录关联，核对包括基地返程在内的距离，查证分配驱动量并保留车辆数据连接证据。 | vehicle-km | 每个路段 | 完整服务组，包括相关返程及中止作业点 | 同一服务网络及车辆供应地理范围 | 每参考流 | 行程台账、车辆记录和核对后的分配表 |
| cp_brush_water | pole_clean | 供水杆供水及用水 | 现场计量与批次转移记录 | 服务和批次编号、刷洗和冲洗水量或有记录的合计供水量、重复用水、软管或库存损失、退回体积、留存水量、水质观测、泵配置 | 班组长测量或查验水箱、出水口流量和时长。分工序观测时分别记录。将场址用量、实际损失和剩余库存与批次出库及退回记录核对。 | L | 每次服务及返工 | 同一服务组和相关库存结转 | 声明的服务建筑及关联基地 | 每参考流 | 现场计量台账、制水及作业记录 |
| cp_runoff | pole_clean | 玻璃接触径流 | 径流和下游去向记录 | 服务编号、天气、收集或接收区、实测量或估算方法、各独立水流、去向、接收方、实际表征或未知份额 | 场址作业人员检查实际接收路径，测量已收集径流或记录经验证的估算，记录其他观察到的去向并核实接收凭证。对未测量排放记录不确定性。 | L | 每次服务的径流观察 | 同一服务组且涵盖实际天气条件 | 已清洁玻璃、受影响的排水路径及接收方 | 每参考流 | 径流计量、场址去向及接收方确认 |
| cp_area | pole_clean | 验收合格的外侧玻璃表面面积 | 窗户清单与验收记录 | 场址、计划服务及玻璃单元编号、可见尺寸、已验收独立子区、玻璃几何形状、天气、清洁前状态、窗框范围、可达高度、质量结果、未完成尝试、返工、验收日期及签认人员 | 测绘人核实外露玻璃尺寸，指定验收人员检查后记录结论。将修正及中断作业关联至原服务，并记录最终排除项。 | m² | 每次计划服务，直至结果确定 | 声明的完整服务组，含零产出记录 | 声明建筑中的唯一玻璃外表面 | 每参考流 | 经核实的图纸或测绘记录、检验及验收签认 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_area | accepted_glazing | 按每次计划服务汇总实测、唯一且验收合格的外侧玻璃单元或互不重叠的验收子区。在声明的服务组内合计为 A。归一化前要求 A 有限且大于零。返工后验收只在原计划服务下计一次。 | cp_area | A，单位 m² |  |
| calc_exchange | 所有清单行 | 汇总每项交换归属于对应服务组的活动量，计入适用的期初结转和返工，扣除期末结转。将归属分子除以 A。保留分子单位、原始总量和分配比例。 | A、服务和批次记录、已归属的交换数量 | 每参考流的交换数量 | ghgp-product-standard-2011 |
| calc_water | prepare_water, pole_clean | 核对进水和设备期初存水与产出的纯水、浓水、分别计量的不合格出水或维护排水、已计量损失和设备期末存水之间的平衡。储存与使用环节须核对期初库存与转入纯水合计，以及刷洗用水、最终冲洗用水、已计量的刷头以外损失、向其他作业交付的纯水和期末库存。即使不同操作共用一个端口，每份排水量也只能分配到一个出水项。将建筑上形成的径流与刷头供水分开记录。记录计量不确定度以及尚未解释的平衡差。用管网总进水表示购入的水量。仅在已查证实际去向及可回流水量时，才依据水量平衡估计净耗水。 | cp_treatment_water、cp_brush_water、cp_runoff | 制水和用水平衡，单位 L | unger-ro20s-manual, gardiner-wfp-operation |
| calc_route | van_operation | 汇总专用路段车公里和各共用路段的分配份额，包括返回基地的路段。各路段归属所有作业的份额合计为一。使车辆供应与运行边界匹配所选运输模型。 | cp_route | 已分配车公里 | ghgp-product-standard-2011 |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| q_acceptance | accepted_glazing | 保留有日期的窗户清单，内容包括唯一场址、服务和表面编号、尺寸、验收子区、排除项。记录清洁前污损、是否首次清洁、干燥后检验方法和时间、缺陷、补救作业、天气中止及最终验收。无法全面目检时应说明抽检设计。 | 标注的测绘记录、检验和合同验收签认 |
| q_water | prepare_water, pole_clean | 采用经校准的体积读数或在实际工况下经验证的流量与时间测量。声明所供纯水的水质测量方法和读数。量化平衡不确定度并调查不闭合量。技术文档支持可采用的工艺配置。实际体积及废物流去向由现场记录建立。 | 计量与校准记录、处理批次及库存台账、排放或接收证据 |
| q_comparability | 所有过程 | 匹配比较范围并说明服务间隔、验收清洁度、污损及可达高度、窗框工作、天气、制水和供水、行程分配密度及残余物去向的差异。披露时间覆盖范围和全部缺口，包括对行程或水流去向不确定性敏感的结果。 | 同等服务范围和质量对照表、数据完整性及敏感性记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | accepted_glazing | 要求有限且为正的玻璃验收面积、书面验收记录以及唯一的外表面与服务编号。合同标称面积及返工或重复刷洗产生的重复面积均不得作为分母。报告零产出的服务及其负荷，追加面积为零。 |  |
| v_scope | 所有过程 | 要求限定在声明采用 RO/DI 的供水杆服务范围内，并分离排除项目。核实出勤活动量、水批次、现场记录及验收签认均与同一报告服务组对应。 | unsd-cpc3-notes, hse-fwc-water-fed-poles, north-lanarkshire-window-award-2021 |
| v_water | prepare_water, pole_clean | 要求分别提供制水与用水平衡以及记录的接收路径。调查无法解释的平衡差、未经核实的处理、缺乏依据的基本流排放及纯水、浓水、冲洗排水或径流的重复计量。影响完整性的未知情况须保持待解决状态。 | unger-ro20s-manual, gardiner-wfp-operation |
| v_allocation | 所有过程 | 将每项共用活动总量核对到对应的批次或行程原始总量，确保分配量无重复。核实资源或废物数据提供方与工艺、场地、车辆或接收方相符。连接数据前核实所选车辆运行数据集覆盖模型边界。 | ghgp-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 等效地面纯水供水杆 RO/DI 工况下一次服务交付的一平方米经核实外窗玻璃清洁。 |
| allowed_use | 对同等合同服务建模，并按等效验收面积及独立声明的清洁频次换算。 |
| excluded_use | CPC 全类别通用替代、其他作业方式或水处理路线、全建筑保洁、窗户制造，或者未经范围核对的不同质量标准或服务间隔结果。 |
| required_metadata | 必需限定信息、场址构成、研究期间、服务量及不确定度、原始数据覆盖、水量平衡和接收路径、车辆运行数据连接、设备政策及分配。 |
| required_quality_disclosure | 声明假设、排除项目、未解决的交换和数据缺口，并说明中止服务及补救工作的覆盖程度。 |
| update_trigger | 合同验收变动、场址或可达高度变化、服务方法或频次改变、制水或废物去向变更、车队或路线改变，或取得新的代表性记录。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes | official_guidance | United Nations Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, p. 449, subclasses 85320 and 85330. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分窗户清洁和一般保洁，并为较窄的地面外窗清洁作业范围提供分类依据。 |
| north-lanarkshire-window-award-2021 | official_guidance | North Lanarkshire Council, Provision of Window and Glazing Cleaning 2022–2025, award NLC-CPT-21-020, section II. https://www.publiccontractsscotland.gov.uk/search/show/search_view.aspx?ID=OCT431033 | 实际合同范围，并证实供水杆与其他作业方式可分别识别。 |
| hse-fwc-water-fed-poles | extension_guidance | HSE, Federation of Window Cleaners and dorsaVi, Window Cleaning with Water-Fed Poles, sections 1–3. https://f-w-c.co.uk/wp-content/uploads/2023/11/HSE-Window-Cleaners-Best-Practice-Guide.pdf | 所覆盖路线的地面布置、设备定位、刷洗动作及撤场。 |
| hse-window-work | official_guidance | UK Health and Safety Executive, Working at height whilst window cleaning, planning and equipment selection. https://www.hse.gov.uk/cleaning/topics/window-cleaning.htm | 影响服务可比性的地面可达性、作业高度、现场条件及不利天气差异。 |
| gardiner-wfp-operation | handbook | Gardiner Pole Systems, How to clean windows with a WFP system, 17 December 2019. https://gardinerpolesystems.co.uk/blog/how-to-clean-windows-with-a-wfp-system/ | 水箱纯水供给、刷洗及后续冲洗，并说明作业方法、窗框工作及污损导致的差异。 |
| unger-ro20s-manual | handbook | Unger HydroPower RO20S Instruction Manual, §§3.2.6, 4.1–4.4, 5.4 and 7.2–7.3. https://usa.ungerglobal.com/wp-content/uploads/22842_HydroPower-RO20S-Manual-EN_0523.pdf | 证实例示设备的进水、纯水、浓水接口、电力、膜冲洗及不同替换件。实际数量和去向由现场记录确定。 |
| ghgp-product-standard-2011 | standard | WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, 2011, chs. 7–9. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 为可归因过程、前景数据及按细分过程或合理物理关系进行分配提供通用方法依据。无本类别的专用因子。 |
