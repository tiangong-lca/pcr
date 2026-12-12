---
pcr_id: pcr.community-social-and-personal-services.other-services.escort-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 成人社交活动的非性陪同服务

## 1. 范围与适用性

受直接委约的成人陪同方按有偿非性陪同的约定，在指定且获准进入的社交活动现场陪同成人客户。双方约定社交角色、场所和预期时段。婚礼、家庭庆祝或招待会可纳入，条件是陪同方以约定角色实际和客户共同到场。本文件覆盖可归属的协调、提供者行程、合格现场履行及结项。即使平台不负责支付报酬或核对到场，也须分别证明陪同有偿约定和实际交付。[unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory]

联合国 CPC 3.0 解释性说明把陪同他人参加社交活动列入 97910。Rent a BFF 的婚礼服务页说明单独提供按预先约定时段的非性社交陪同，并明确拒绝使用其所称的“escort service”商业称谓。较窄的 CPC 关系以联合国说明中所描述的实际活动为依据。平台公布的条款说明预约中介和不同收款方。Pay2Party 独立说明成人非性服务、双方另约费用及直接安排情况下平台没有完结订单记录。以上资料证明所提供的实际经营路线。并无个别私有预约或其实测差旅、电力、陪同时长记录。[unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory, rentafriend-marketplace-terms]

排除性服务、无偿交往、单纯撮合或介绍、安保或保镖、医疗与家政照护、单售运输、旅游导游、线上陪伴、活动主持或表演以及活动或场地制作。会员费或预约费不能证明有偿现场陪同。保密的协议、独立现场时间记录及陪同报酬各有其证据作用。区分直接提供者、实际使用的有偿中介、准入及承运供给。[unsd-cpc-social-event-companion, rentabff-platform-terms, rentafriend-hour, rentafriend-duration, rentafriend-marketplace-terms]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.escort-services |
| classification_refs | CPC 3.0 97910 陪同服务，较窄候选范围 |
| covered_products | 在明确且获准进入的社交活动现场陪同成人客户的有偿成人非性服务 |
| excluded_products | 性服务、免费或全远程陪伴、撮合、安保、医疗或家政照护、单售运输、导游、活动组织和表演 |
| representative_product | 按约定社交陪同角色实际共同在场、获认可的一小时 |
| production_route | 直接或经中介约定有偿陪同，协调进场，根据需要出行，现场交付及确认陪同，并完成可归属的返回和结项 |
| market_state | 有偿约定下实际覆盖的陪同分钟有据且获认可，已按事项结项 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一名受约成人陪同方在双方约定且获准的社交活动现场，为一名成人客户提供经确认的实际非性陪同 |
| How much | 实际交付且获认可的一小时；有据的不足一小时交付亦可按此基准归一 |
| How well | 核双方约定角色、场所和合格活动、与客户实际共同到场及客户认可或可互证的等效期间验收。单独关联陪同报酬的约定。 |
| How long or cycle | 从实际获准开始到实际认可结束计陪同时数，扣不合格区间。清单从可归属安排及准备开始，在认可交付和须纳入的可归返回、行政或物理复位均结束后结项。 |
| reference_flow_link | fulfilled_companion_hour |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 实际交付的成人社交活动非性陪同服务 |
| 参考流属性 | 持续时间 `c0447923-0e60-4b3c-97c2-a86dddd9eea5` |
| 参考单位组 | 时间单位 `af638906-3ec7-4314-8de7-f76039f2dd01` |
| 参考单位 | h |
| 必需限定信息 | 陪同方与客户的服务角色确认, 约定的陪同报酬, 实际活动类别及获准场所, 合格到场区间及扣除休息候场, 实际验收及结项, 改期和取消, 预约渠道及供给作业, 差旅实际方式及分段归属, 单独提供的场地准入及服装要求, 清单不确定性与可比边界 |

按经证且获认可的合格陪同实际经过分钟除以 60。活动中按合格角色须与客户共同在场时，即使无交谈也计入。扣进场前或未与客户共同在场的自行等候、自行休息、差旅、准备、闲置预约时间及未经约定的延长。已约定且实际交付和获认可的延长计入。可单独验证合格区间且变更后的服务已结项时，允许计实际认可的部分交付；未完成原约定及时长另外留证，均不增产。取消、未获进场、未到、全部拒收及独立陪同费用全部免除的服务产出为零。未结项、未认可或未核实事项保留待解。有偿约定和实际结算或调整应独立于实际履约记录。同一陪同方重叠时段不可跨事项重复计入。[rentabff-platform-terms, pay2party-companion-directory, rentafriend-hour, rentafriend-duration]

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| measure_actual_attendance | fulfilled_companion_hour | 持续时间 | h | 经证实际合格分钟除以 60。重发与时段重叠应去重，跨日或钟表变更时保留时标偏移。 |
| measure_support_operations | coordination_grid, booking_platform_service, coordination_device | 按行列能量或件数 | 按行列 kWh 或 item | 在确定电源界面计量实电。供方服务和设备份额采用各自已核单位，预约、通信及设备范围分别保留。 |
| measure_supplied_transport | rail_passenger_trip, road_passenger_trip | 旅客运输量 | pkm | 各实际承运行程距离乘实际覆盖的陪同方旅客等量再汇总。方式、载客距离及承运方对空驶的覆盖各自记录。 |
| measure_direct_transport | vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | 按行列体积、能量、件数或质量 | 按行列 L、kWh、item 或 kg | 按实际燃油或充电量、可归寿命工况和实测或实际油品有据推导的尾气。能源及资产供给路线与运输运行对账。 |
| measure_needed_admission_and_care | companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | 按行列件数或质量 | 按行列 item 或 kg | 按件记录确证准入或必要服装可分用量。衣物护理用干重，实分流残余物用各自接收质量基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已明确成人角色和活动许可，有据的陪同有偿约定、预期时段，以及预约、差旅、准入及保障职责归属 |
| starting_condition_role | 订单或直接约定为交付创造条件并确定职责。实际陪同另有计时和验收记录。 |
| product_classification_scope | 有偿成人陪同方以严格非性角色实际参加成人客户双方约定且获准的社交活动。 |
| recursive_input_rule | 按经核提供者和承包方核设备、电力、中介、运输、陪同专用准入及相关物料直至归属使用和接收服务，同一范围只计一次。 |
| upstream_dataset_requirement | 核电源及仪表设备范围、平台层职责、涵盖运输方式能源、供方准入范围及实际使用、物料和时地匹配性。 |
| disclosure | 记约定、到场及验收、费用及付收方、结项、实际线路方式、各供方界面与处理、归属、可比性和明示的待解输入。公开数据集仅用非身份键与聚合信息。 |

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| set_eligible_presence_boundary | deliver_accompaniment, fulfilled_companion_hour, finalize_engagement | 区分实到合格经过窗口、必要往返后勤和结项边界。取得明确时段认可。须纳的返回、行政或实物复位也结束后才封闭清单；独立暂存残余物依所声明研究范围处理。 | unsd-cpc-social-event-companion, rentabff-event-scope, rentafriend-duration |
| distinguish_intermediation | arrange_engagement, coordination_grid, booking_platform_service, coordination_device | 按归属纳提供者协调及实际提供的平台层。区分目录或撮合费、预约中介、独立受酬陪同及支付处理方。每个真实供给界面只记一次信息通信层。 | rentabff-platform-terms, pay2party-companion-directory, itu-ict-service-model |
| bound_attributable_transport | provide_journey, rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | 纳入该事项必要的实际提供者行程及有证返程、改道或重走段。分离独立计划移动和共乘的可归部分。客户为陪同方安排的运输仅纳入有据的供给份额。客户其他独立出行及活动后勤排除。 | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| separate_supplied_event_and_materials | deliver_accompaniment, companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | 在模型责任范围内纳入实际必要且已证专为陪同采购的准入及专服或护理。另购服务、餐饮接待和整场制作均在外；如确有单独必需且可证可量的陪同方供给则据实单列。资产及残余追至相应实际接收方。 | rentabff-event-scope, pay2party-companion-directory, pef-physical-allocation |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `arrange_engagement` | 安排及管理陪同约定 | required | 核实实际提供者的有偿约定与协调渠道，将实做管理和已供保障资源按真实范围计入。 | 陪同方协调及实际购买的平台或直接渠道 | 每参考流 |
| `provide_journey` | 往返履约 | conditional | 纳入目的、方式、供给界面已核的必要提供者行程。步行若无实物交换，按该事实记录。 | 经核实的运输供给或直接差旅能源及资产 | 每参考流 |
| `deliver_accompaniment` | 交付认可的现场陪同 | required | 约定的成人陪同方以双方商定的社交角色在获准活动现场与客户共同在场，核实被认可的实际时段。 | 合格计时陪同服务及实际保障物料 | 每参考流 |
| `finalize_engagement` | 结项及恢复专用资源 | conditional | 计入可归属的实际活动后结项及独立服装护理或残余物处理，扣除所购服务已覆盖部分。 | 结项证明和物理上独立的下游处理 | 每参考流 |

下列卡片列出代表交换。仅按实际发生的条件采用各行，并按来源和流向确认实际单一交换。

### 过程：安排及管理陪同约定（`arrange_engagement`）

#### 输入

##### 产品流

###### 提供者协调使用的电网电力（`coordination_grid`）

计量排期、事件变更、核验及结项时实际使用的提供者设备与工作区，适用时从电源端纳入充电损耗。

- 选定流：提供者协调使用的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_coordination_power 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_coordination_power`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

###### 采购的预约中介服务（`booking_platform_service`）

仅当已证实供方相容实物范围时，以供方定义、范围内完成的一次预约保障作业为代表单位。记录实际预约、重发、取消和收付活动，分辨其中已含的数据中心、网络和终端负荷。供方单位不同，按有据独立交换及换算处理。

- 选定流：采购的预约中介服务
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_booking_support 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_booking_support`
- 来源：`rentabff-platform-terms`; `pay2party-companion-directory`; `itu-ict-service-model`

###### 协调使用的手机或计算机份额（`coordination_device`）

按一致的使用寿命工况记录实际手机或工作站的可归属制造份额。核明机型、硬件界面和维修范围，使用同一容量的私人用途进入分母。

- 选定流：协调使用的手机或计算机份额
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_coordination_device_duty 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_coordination_device_duty`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：往返履约（`provide_journey`）

#### 输入

##### 产品流

###### 采购的铁路旅客运输（`rail_passenger_trip`）

按铁路类型、路线、距离和陪同方旅客数记录实际完成的铁路行程。运输数据集已含的运营方牵引能源及车辆不再加计。

- 选定流：采购的铁路旅客运输
- 流属性/单位：旅客运输量 / pkm
- 数量规则：依据 cp_rail_leg 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_rail_leg`
- 来源：`rentafriend-travel`; `pef-physical-allocation`

###### 采购的道路旅客运输（`road_passenger_trip`）

采用实际签订的道路载客行程及匹配承运数据集。出租车或网约车空载接客及调位按经核的承运界面归属。公共汽车等不同方式各列独立交换。

- 选定流：采购的道路旅客运输
- 流属性/单位：旅客运输量 / pkm
- 数量规则：依据 cp_purchased_road_leg 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_purchased_road_leg`
- 来源：`rentafriend-travel`; `pef-physical-allocation`

###### 提供者自营乘用车耗用的汽油（`vehicle_petrol`）

依据车载实测工况及对账后的燃油记录实测或推导合格自营汽油车行程的实际耗油升数。分开油箱存量及其他行程，核明油品及混合比例。采购或报销金额不替代实际油耗。

- 选定流：提供者自营乘用车耗用的汽油
- 流属性/单位：体积 / L
- 数量规则：依据 cp_petrol_leg 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_petrol_leg`
- 来源：`rentafriend-travel`; `pef-physical-allocation`

###### 提供者自营电动乘用车充电用电（`vehicle_charge`）

按实际合格行程记可归属的充电桩端用电，并核损耗、电源及跨期荷电状态。牵引能耗已获覆盖的购入运输为独立界面。

- 选定流：提供者自营电动乘用车充电用电
- 流属性/单位：能量 / kWh
- 数量规则：依据 cp_electric_leg 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_electric_leg`
- 来源：`rentafriend-travel`; `pef-physical-allocation`

###### 提供者自营乘用车寿命份额（`provider_vehicle_share`）

仅在车辆制造及损耗未纳入已连交换时采用实际自营车辆份额。按需分开车辆型号及电池，按实际距离与相容全寿命距离归属。

- 选定流：提供者自营乘用车寿命份额
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_vehicle_service_life 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_vehicle_service_life`
- 来源：`rentafriend-travel`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

###### 提供者驾驶车辆排入空气的化石二氧化碳（`road_fossil_co2`）

自营燃烧车且已连油品或车辆数据集不含行车尾气时，记前景尾气化石二氧化碳。采用已核车型实测或按实际燃油做表征明确的碳平衡。其他重要实测尾气按实际物质及接收分区另列。

- 选定流：提供者驾驶车辆排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_direct_fossil_co2 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_direct_fossil_co2`
- 来源：`pef-physical-allocation`

### 过程：交付认可的现场陪同（`deliver_accompaniment`）

#### 输入

##### 产品流

###### 为陪同方购入的场地准入服务（`companion_venue_admission`）

仅在约定要求且准入实物界面匹配时计入为陪同交付购入并经核的对应个人准入服务。拆分客户或其他来宾进场以及另供观演，整场活动制作或全场地不能归给陪同。

- 选定流：为陪同方购入的场地准入服务
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_necessary_admission 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_necessary_admission`
- 来源：`rentabff-event-scope`; `pay2party-companion-directory`

###### 任务专用服装份额（`task_garment_share`）

按匹配的制造及使用边界纳入实需任务专服，例如有使用记录及总寿命的预留礼服。租赁服装在供给范围已核时另列。日常已用私人衣物在外，除非另有可归属新增供给或护理的证据。

- 选定流：任务专用服装份额
- 流属性/单位：物品数量 / item
- 数量规则：依据 cp_special_garment 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_special_garment`
- 来源：`rentabff-event-scope`; `pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

###### 实际交付的成人社交活动非性陪同服务（`fulfilled_companion_hour`）

以一小时属于有偿约定且实际交付并获认可的现场陪同为参考。将合格经过分钟换算为小时，区分计划、候场、自行休息和已核交付区间。

- 选定流：实际交付的成人社交活动非性陪同服务
- 流属性/单位：持续时间 / h
- 数量规则：1 h
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_actual_attendance`
- 来源：`unsd-cpc-social-event-companion`; `rentabff-event-scope`; `rentabff-platform-terms`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

### 过程：结项及恢复专用资源（`finalize_engagement`）

#### 输入

##### 产品流

###### 合格使用产生的采购服装洗衣服务（`task_garment_laundering`）

按匹配的水洗承包服务用干织物质量及交接记录计量。不同护理路线或自行清洗时，另建实际过程并列实物交换。已随租赁服装采购的洗涤不得重复入账。

- 选定流：合格使用产生的采购服装洗衣服务
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_garment_care 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_garment_care`
- 来源：`pef-physical-allocation`

##### 废物流

该过程组若有实测交换，须逐一按实际流记录。

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

#### 输出

##### 产品流

该过程组若有实测交换，须逐一按实际流记录。

##### 废物流

###### 分摊的报废协调电子设备（`retired_coordination_device`）

仅在未随上游设备、维修或回收服务覆盖时记实际报废设备的可归属质量及经核接收路线。另记复用、暂存和分开处理。

- 选定流：分摊的报废协调电子设备
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_coordination_eol 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_coordination_eol`
- 来源：`itu-ict-service-model`; `pef-physical-allocation`

###### 分摊的报废任务专用织物（`discarded_task_garment`）

在声明的可归资产边界内且供方未含处置时，分列实际报废专服织物及去向。认定废物前记录修补、复用或暂存。

- 选定流：分摊的报废任务专用织物
- 流属性/单位：质量 / kg
- 数量规则：依据 cp_garment_eol 得到每参考流的可归属量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_garment_eol`
- 来源：`pef-physical-allocation`

##### 基本流

该过程组若有实测交换，须逐一按实际流记录。

## 7. 分配与多功能性

| rule_id | 适用对象 | 规则 | 证据 | source_ids |
| --- | --- | --- | --- | --- |
| assign_coordination_layers | arrange_engagement, coordination_grid, booking_platform_service, coordination_device | 优先拆分专用会话及实测设备或电路。共用信息通信或保障资源服务多项活动时，仅将净余量按物理证据分给全部实际受益活动，例如经证可反映实容量或能源的相容设备活动时长、数据传输量或预留算力。已核平台供方范围优先，重叠的推算层不另计。 | 与实测相符的实际活动、供给、用量，设备运行或闲置范围、中介界面、全部使用分母 | rentabff-platform-terms, pay2party-companion-directory, itu-ict-service-model, pef-physical-allocation |
| assign_shared_mobility | provide_journey, rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | 优先拆分实际行程段、可直接归属的改道、各购运方式及自营车辆。余下多目的车辆行程按有据的出行目的和座位占用或人公里分配，所用运输服务必须物理相容；把该共用路段全部受益方计入分母。独立私人行程及与陪同因果无关的绕行另记。分担车费的约定仅为支付责任证据。 | 实际路线和活动、载客和空驶公里、乘客数量、动力类型及已核行程目的、全用途移动 | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| assign_shared_admission_and_care | companion_venue_admission, task_garment_share, task_garment_laundering | 优先用实际专供陪同方准入及必要服装或护理。无法直接拆分时，按与实测活动准入或服装供给对应的单位和界面归属实际用量。不得让陪同承担无关来宾、客户使用或整场活动。 | 已使用准入或分开许可证、实际服装及使用履历、供方界面、共用人及干重记录 | rentabff-event-scope, pay2party-companion-directory, pef-physical-allocation |
| assign_retried_or_failed_engagements | arrange_engagement, provide_journey, deliver_accompaniment, finalize_engagement, fulfilled_companion_hour | 分别留存失败预约、拒绝进场、未到、退付及重排所涉实际实物活动。已验证属同一已结交付事项的重做，及有证服务于该事项或相容批次的常规共用负荷，按其实际联系计入。隔离无关失败事项，预约或计费时间不加产出。 | 对应的约定及版本、退付、到场、缺席、路线和实结项及实物联系 | rentabff-platform-terms, pay2party-companion-directory, pef-physical-allocation |
| assign_actual_asset_life | coordination_device, provider_vehicle_share, task_garment_share, retired_coordination_device, discarded_task_garment | 以同一实物资产、相容损耗为准，使用有据的归属等效使用量及为正的全寿命使用量。寿命不同的部件或上游已含部分分界处理。独立且实证的报废负荷按相应资产份额分配。 | 资产标识、活动工况、同基准车辆公里或实穿次数、全寿命维修记录及实交接 | itu-ict-service-model, pef-physical-allocation |

## 8. 前景数据采集、计算和质量规则

用不含身份的事项键关联受保护约定、报酬、实际到场、实物后勤、供方和验收记录。分别记计划与实际时间。实测没有、范围外及缺失须区分披露。汇总前保留期间及场所界面。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_coordination_power` | `arrange_engagement` | 提供者协调使用的电网电力 | 设备和电路日志 | 电表及电源、会话时标、功率或累计kWh、补充充电份额、共用或专用负荷、直联或平台作业 | 实读或按实测功率和各作业时段积分；分离充电、他用和分摊工作区负荷。 | kWh | 每时段或代表性实测批 | 从安排至结项联系 | 仅提供者设备及电源 | 每参考流 | 校验读数、设备空间不重叠及实活动匹配或有据无荷载 |
| `cp_booking_support` | `arrange_engagement` | 采购的预约中介服务 | 合同、作业及供方界面记录 | 订单及去重键、操作类型、重试及取消、实物范围、用量和供方单位、重叠层 | 对账已完成或实耗保障活动与相容供方覆盖；物理关系可证时分列归属空闲及未成功作业。 | item | 每一已供事项及覆盖批 | 从请求至可归结项作业 | 采购平台界面，仅经核层 | 每参考流 | 供方界面与实物量，经核与本机及网络记录不重复 |
| `cp_coordination_device_duty` | `arrange_engagement` | 协调使用的手机或计算机份额 | 设备及寿命工况记录 | 机型、维修、活动使用或预留时长、分用途、实寿命或有据代表寿命、充电边界 | 采用实工况及同基准全寿命，分母应有非服务共用；必要时按工况校正。 | item | 按设备及工况或寿命变动复核 | 实际或可证且为正的可比寿命 | 提供者协调的明确设备及所有等效用途 | 每参考流 | 责任方及维修范围、全寿命和归属记录 |
| `cp_rail_leg` | `provide_journey` | 采购的铁路旅客运输 | 路线与运营方记录 | 实上下车、区段距离、等级或铁路技术、实乘陪同人数及覆盖范围 | 以实际记录或已使用车票配区段及实测或运营方距离，乘实际覆盖的陪同方人数。 | pkm | 每一实际铁路段 | 相关去程、返程或相关重走 | 实际铁路承运方；拆分他种方式 | 每参考流 | 已用或互证行程、里程源及服务界面 |
| `cp_purchased_road_leg` | `provide_journey` | 采购的道路旅客运输 | 实行程及供方记录 | 行程键、实际乘行路线、乘员归属、有客及空驶里程边界、车辆技术、服务类及付款方 | 据实乘行段算人公里；核清归属调度空驶、车辆和牵引是否已在承运范围。 | pkm | 每承运方及行程段 | 研究边界内从实请求至完成行程段 | 外购道路承运，不与直接用车实测重叠 | 每参考流 | 行程证据、承运清单界面、对账人公里和车辆范围 |
| `cp_petrol_leg` | `provide_journey` | 提供者自营乘用车耗用的汽油 | 燃油及车辆工况记录 | 实耗升数及品类、分行程里程、耗油读数或相符油箱平衡、乘员与目的、供油覆盖 | 采用车载实耗或实际线路及工况支持的油箱记录对账，拆分可归段及未用燃油。 | L | 各自营汽油车行程或实测批 | 相符运行与存量时窗 | 实际自营车辆、油箱及实乘者 | 每参考流 | 升数实测来源、用途与乘员、实际油品及分开的外购运输 |
| `cp_electric_leg` | `provide_journey` | 提供者自营电动乘用车充电用电 | 实测充电和工况记录 | 桩点、电网kWh、损耗、实路线和运行、期初期末荷电和共用范围 | 按实测桩端输入、蓄电使用及分路线耗电归属，调和充电期及留存电量。 | kWh | 每影响充电时段和行程 | 荷电平衡的充电与行程批 | 实际电源、桩及自营车辆 | 每参考流 | 表读或供方kWh、行车记录、范围及存量对账 |
| `cp_vehicle_service_life` | `provide_journey` | 提供者自营乘用车寿命份额 | 资产及全用途行驶记录 | 车型、制造界面、行程车辆公里和份额、全寿命车辆公里、电池及维护覆盖 | 将可归同基准车程除以实证或有据代表全车寿命；界面支持时拆分更换件。 | item | 每一单核车辆及合格运行期 | 已识别车辆全寿命正基准 | 自营车辆及不重叠资产部件 | 每参考流 | 实际里程和界面、行驶及用途归属、寿命依据 |
| `cp_direct_fossil_co2` | `provide_journey` | 提供者驾驶车辆排入空气的化石二氧化碳 | 尾气实测或油品表征记录 | 适用行程及油品、耗量及实测或有据化石碳、氧化及数据界面、分区 | 采用验证过的前景尾气或与实际燃油匹配且有据的碳平衡，配相应区段及共用工况归属。 | kg | 各燃烧工况批 | 仅实营区段 | 直排空气尾气，不重叠外购运输或既有使用阶段 | 每参考流 | 验证实测或实际油品特定表征、分开化石及其他来源 |
| `cp_necessary_admission` | `deliver_accompaniment` | 为陪同方购入的场地准入服务 | 约定、准入及供方范围记录 | 责任、实用陪同方门票或证件、场地类、明确的服务界面、其他进场与服务 | 核专为陪同方提供的真实准入及对应供方分配界面。无法从组合中分离实物供给时保留界面缺口。 | item | 每实际要求的准入 | 合格事项实际获准进场期 | 仅陪同方购入准入及经核归属界面 | 每参考流 | 实用进场证明、其他进场及供方责任，不以整场活动替代 |
| `cp_special_garment` | `deliver_accompaniment` | 任务专用服装份额 | 服装实际领用及寿命记录 | 明确材质、发还及实穿、专项要求、已核全寿命穿用及他用、租赁和维护界面 | 按有据专服必要使用占同基准实际或有据全寿命各用途比例；存在实际租用服务时另记。 | item | 每次领用或实穿及每件服装 | 实际穿用及相符寿命 | 仅归任务服装，核供方界面 | 每参考流 | 采购或领用、状况与维修使用历史、供方记录 |
| `cp_actual_attendance` | `deliver_accompaniment` | 实际交付的成人社交活动非性陪同服务 | 约定及独立到场验收记录 | 匿名事项与陪同键、获准场所、约定角色、时标及扣除与延长、有偿条款、含实际验收的至少两项互证、结项 | 同一陪同及事项的合格时段合并重叠并扣排除时间，实际分钟除60；附各原因保留已结且实际接受的部分交付记录。 | h | 每次起止和改变的时段 | 实际获准开始至认可结束；独立核结项 | 声明社交活动上实际陪同客户的有偿陪同方 | 每参考流 | 获准场所、范围验收、互证、事项对账及个人资料保护 |
| `cp_garment_care` | `finalize_engagement` | 合格使用产生的采购服装洗衣服务 | 洗衣质量及交接记录 | 物品键、实际干重、护理工艺、供方发收、采购范围内洗剂能源、他用及停用 | 干称或采用已验证干等量；仅分归属护理及一次实际相容供方服务。 | kg | 每实际洗涤及归还批 | 领用或送洗至护理归还 | 外包水洗供方，排除租用已含范围 | 每参考流 | 实际干重及交接、供方工艺及界面 |
| `cp_coordination_eol` | `finalize_engagement` | 分摊的报废协调电子设备 | 设备称重与交接记录 | 设备键、实称净重、再用、暂存、接收处理、资产覆盖和归属 | 以实际净重核接收证明或有据留存，独立报废负荷按相容资产的同一可归份额。 | kg | 每实际去向及相容用途 | 至已核交接或明确留存状态 | 报告废实物及实际接收方 | 每参考流 | 皮重、设备匹配、保密交接及不重复处理 |
| `cp_garment_eol` | `finalize_engagement` | 分摊的报废任务专用织物 | 织物称重及接收记录 | 实际物品及材质、质量、状况及再用、接收方、供方和资产范围 | 实测可拆弃料质量，寿命共用按记录的合格穿用份额，在认列废物前明确再用或归还。 | kg | 每实际弃置或可证继续使用 | 至已核接收或报告留存份额 | 独立服装残余及真实接收方 | 每参考流 | 经核材质及净量；状态、接收及供方范围对账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calculate_eligible_hours | fulfilled_companion_hour, deliver_accompaniment, finalize_engagement | 对各唯一已结事项，令 m 为扣除排除区间后实际交付且获认可的合格共同在场区间并集经过分钟数。按陪同方消解跨事项时间重叠。在选定已结且可比的事项批中汇总 m 并除以 60 得 H。符合条件的实证部分交付及延长纳入；缺席、被拒、无证、履约验收未决或仅收费的事项无合格时数。H 须有限且为正。 | 带偏移时间、约定角色、原定及改定时段、合格共同在场和验收、直接有偿条款、结项 | 已验证实际交付陪同总小时 H；无 H 或 H 为零时不产归一结果 | unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory, rentafriend-duration |
| normalize_by_actual_time | 所有清单行 | 各交换的实测直接归属量与有物理支撑的共用份额之和，除以同批次 H。关联重做及可归准备留在界面内。无接续联系的失败事项或未决负荷保留独立清单。归属量与产出在同一已结声明范围内且 H 为正才可归一。 | 实际可追数量、有证份额及同期间同范围完整合格 H | 每实际交付小时的实物清单 | pef-physical-allocation |
| calculate_matched_coordination | coordination_grid, booking_platform_service, coordination_device | 从电表量取或对实测活动和待机功率按可归实际秒数积分并据单位换算。共用表量或供方负荷先扣有据且不重叠的直接量，再乘合格驱动量与同窗全用户正驱动量之比。平台保障件须有供方给定范围与已测用量。付款金额和推定作业量不能提供实物量。 | 电表或功率记录、时标、充电、共用直接工况、平台作业和分层界面、可得供方量 | 经核不重叠实电及购买界面；无法支持的间接负荷保留待解 | rentabff-platform-terms, itu-ict-service-model, pef-physical-allocation |
| calculate_legs_and_energy | rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, road_fossil_co2 | 按各购运方式归集实际公里乘覆盖的陪同方等效旅客数，不换作自营车辆公里。自有或自营行程用可得实能耗及对账后油箱或荷电平衡，计算直接量加共用实物份额。核供给、牵引范围，只在其他供方未覆盖时连直接尾气。推算须独立核研究车辆实际油耗、化石碳表征及氧化情况。 | 实际提供者行程、物理距离及载客、实汽油或充电、油品与尾气表征、供给界面 | 独立的购运人公里、实际可归 L 或 kWh 及适用时另列前景尾气 | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| calculate_matched_asset_and_residual_share | coordination_device, provider_vehicle_share, task_garment_share, retired_coordination_device, discarded_task_garment, task_garment_laundering | 用已归相容实际设备工况、车辆距离或衣物穿用次数除以包括全部用途的有据正全寿命使用量。资产件数及另列实测经核适用的报废量或处理用相同相容份额，之后以 H 归一。独立实护理采用经验证衣物干重，追实际残余或再用交接，不重复归计同一物料。 | 相容合格及总工况、已核资产和部件、实干重、独立供方和残余界面及 H | 每实际核实交付小时的设备份额、采购洗涤及独立已记录实接收质量 | itu-ict-service-model, pef-physical-allocation |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_paid_and_actual_presence | fulfilled_companion_hour | 已订有偿条款、可独立互证的实际共同在场及验收各自留证。明列获认可的部分或改期到场。不公开姓名、行踪史或个人识别信息。 | 匿名关联约定角色和场所、实际时段、经核验收及报酬证据 |
| quality_transport_and_responsibility | rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, road_fossil_co2 | 供方数据须匹配实际方式、行程及提供者责任。分辨载客率、车辆公里与人公里，核燃油、充电、排放及承运边界。 | 实耗或互证路线、验证实测或供方数据、职责及来源界面 |
| quality_booking_layers | coordination_grid, booking_platform_service, coordination_device | 区分直接协调和采购的信息通信层，使用有测用量及互不重叠的电表或数据集。披露未匹配的服务归属。不得将公开费用或最短时长推为资源负荷。 | 对账会话、交易及供方界面，覆盖全用途的有证物理驱动量 |
| quality_support_and_waste | companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | 追实用场地准入、专用供给、用途及寿命、干衣护理及接收，区分客户或第三方供应的实物与其各自独立服务。 | 实用准入、实物分供及交接、寿命及待决状态 |

## 9. 验证规则

| rule_id | applies_to | 规则 | source_ids |
| --- | --- | --- | --- |
| verify_actual_h_and_paid_scope | fulfilled_companion_hour, deliver_accompaniment, finalize_engagement | 核合格成人现场社交角色、直接报酬条款及实际获认可时数的证据，必要时用时标偏移。平台预约、最低计费、差旅、取消和独立候场均不计产出。保留部分、改定交付及重做关联。在交付及必需后勤复位均完毕时结清清单。 | unsd-cpc-social-event-companion, rentabff-event-scope, rentabff-platform-terms, pay2party-companion-directory, rentafriend-hour, rentafriend-duration |
| verify_disjoint_platform_and_devices | arrange_engagement, booking_platform_service, coordination_grid, coordination_device | 核纳入的实物供给和设备界面、实际交易与用量及匹配的所有用途物理分母。独立采购方、中介和陪同付款不可产生实物量或重复服务层。 | rentabff-platform-terms, pay2party-companion-directory, itu-ict-service-model, pef-physical-allocation |
| verify_actual_journeys | provide_journey, rail_passenger_trip, road_passenger_trip, vehicle_petrol, vehicle_charge, provider_vehicle_share, road_fossil_co2 | 审方式、实际方向及重走依据、实距和耗量、乘员及目的归属、相容上游界面。预约距离、费用、在场时长推断或报销单价单独不足以实证活动。使用阶段未覆盖的直接尾气必须独立表征。 | rentafriend-travel, pay2party-companion-directory, pef-physical-allocation |
| verify_actual_support_and_receiving | companion_venue_admission, task_garment_share, task_garment_laundering, retired_coordination_device, discarded_task_garment | 核实用活动准入及相容供方归属界面、实际用途、寿命及各独立残余实际交接及接收处理。区分继续使用、回收、暂存及报废去向。 | rentabff-event-scope, pay2party-companion-directory, itu-ict-service-model, pef-physical-allocation |
| verify_comparable_results | 结果 | 仅比较相容的社交角色、实到范围、活动和准入界面、提供者出行、预约保障、其他任务及方法覆盖。一小时为共同量纲，不能据其证不同活动、后勤或职责环境等价。 | unsd-cpc-social-event-companion, rentabff-event-scope, rentafriend-travel, pef-physical-allocation |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每实际交付一小时成人有偿、非性、现场社交陪同的提供者前景活动 |
| downstream_use | 按声明角色、活动、差旅界面及匹配上游资源用作该陪同服务贡献 |
| allowed_use | 可比实际经证陪同及获认可时长，供方覆盖及不同职责已核 |
| excluded_use | 仅有偿预约或最低时长、更宽商业服务、无偿或远程陪伴、活动制作、场地运营、撮合及独立无关服务 |
| required_metadata | 有偿条款、提供者与中介角色、不含个人身份的活动和时段范围、实际验收、提供者行程及分配、分开供给、复位及结项 |
| required_quality_disclosure | 有证小时数、覆盖缺口、差旅工作、信息通信及寿命份额、采购责任、部分与失败事项处理、互证与隐私范围 |
| update_trigger | 责任、合格社交角色或验收变化，不同实测差旅、场地、渠道和保障工作、更优证据或重大覆盖变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-social-event-companion | official_guidance | 联合国统计司《CPC 3.0 解释性说明》，2025 年 6 月 30 日，PDF 第 533–534 页（97910 及 97990）。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 97910 的实际社交活动陪同功能，和相邻婚介及其他范围外事项分开。 |
| rentabff-event-scope | literature | Rent a BFF 婚礼陪同服务页，预期时段及严格非性段落。https://www.rentabff.com/en/louer-un-ami-mariage | 实售社交陪同、计划时段与商业称谓界限。不证明个别预约实履。 |
| rentabff-platform-terms | literature | Rent a BFF 总条款，留存所示 2026 年 11 月 28 日更新英语版，第 4 及 10 节。https://www.rentabff.com/cgv | 请求及接受、分别核陪同报酬和预约费、中介角色。无约束英语版仅作流程证据，不作法律认定或实测量证明。 |
| pay2party-companion-directory | literature | Pay2Party 常见问题，社交活动、时段、费用及评论和直接安排段落。https://pay2party.com/faq | 成人非性职责与直接约定；差旅和准入另约；平台完成记录的范围。 |
| rentafriend-travel | literature | RentAFriend 保障页，陪同者愿意出行的最大距离。https://support.rentafriend.com/article/361-is-there-a-maximum-distance-a-friend-can-travel | 实出行及费用逐单约定，不移植通用方式、距离或费用。 |
| rentafriend-hour | literature | RentAFriend 保障页，陪同每小时费。https://support.rentafriend.com/article/319-how-much-do-friends-cost-per-hour | 陪同报酬可变或免除。页面不能证明实际服务或实测资源。 |
| rentafriend-duration | literature | RentAFriend 保障页，陪同可约最长时长，双方约定及记录。https://support.rentafriend.com/article/362-whats-the-maximum-time-i-can-rent-a-friend-for | 约定及最低时长和实际获认可时长分开。 |
| rentafriend-marketplace-terms | literature | RentAFriend 平台条款，第 7 节 市场及服务限制。https://rentafriend.com/terms-and-conditions | 独立支撑非性服务与平台职能有别，不假设履约或活动价格。 |
| itu-ict-service-model | method_factor | ITU-T L.1410（11/2024），第 7.3.3.9 节，PDF 第 59 页、印刷第 47 页。https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 信息通信层及设备实物范围和有据分配，不移植按预约计的默认因子。 |
| pef-physical-allocation | method_factor | 欧盟委员会建议（EU）2021/2279 修编版，附件 I 第 4.5 节，PDF 第 87–88 页。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 拆分和基于有据实际物理关系的共用运行、后勤及资产分配。 |
