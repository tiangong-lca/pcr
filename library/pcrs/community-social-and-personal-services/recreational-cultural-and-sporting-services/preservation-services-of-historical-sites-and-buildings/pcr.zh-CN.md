---
pcr_id: pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.preservation-services-of-historical-sites-and-buildings
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 受保护历史纪念物的定时电梯登临参观服务

## 1. 范围与适用性

本 PCR 覆盖既有受保护历史纪念物的定时、经查验的公众入内运营，由电动客梯接达高处观景层。纳入实际入场处理及查验、乘梯、参观动线及观景层通行、下行和出场，以及运营方可归属的日常访问运营和维护。同一参观动线内的小型解说区随服务纳入。排除室外公共场地、特许经营、独立博物馆入场或活动、访客交通、作为独立委托产品的大修修复及新建、独立自然荒野访游。历史本体的共用维护按可归属份额计量。来源为 `unsd-96412`、`visit-plan` 和 `historic-fabric`。

美国国家公园管理局（NPS）运营的华盛顿纪念碑为代表案例。NPS 说明了独立开放的室外场地、预约或当天定时入场、查验、乘梯至观景层、楼梯或无障碍电梯连接解说层及下行。运营方公布的实际登顶访客在 2023 年及 2024 年分别约为 25 万人次；其记录证实电梯系统改造和入场查验区建设完成后，纪念碑于 2019 年 9 月恢复开放。历史总数仅为登顶的近似数，无法提供逐人出场、实用公用工程、维护量或寿命清单。建设项目计划时间、设备规格、面向公众的时长和费率不作前景数据。来源为 `admission-route`、`visit-plan`、`actual-visits`、`retrofit-scope` 和 `elevator-predesign`。

CPC 3.0 96412 明确包括历史遗址、纪念物和建筑的运营、入内参观及保存服务。本方法覆盖实际的入内参观运营和可归属的日常维护。排除历史遗址及建筑之外的博物馆服务（96411）和自然保护区运营（96422）。被参观对象是历史建筑本身，包括服务于参观的内部解说设施。来源为 `unsd-96412`。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.recreational-cultural-and-sporting-services.preservation-services-of-historical-sites-and-buildings |
| classification_refs | CPC 3.0 96412，较窄。由客梯登临受保护历史纪念物的定时内部观景参观运营。 |
| covered_products | 公众入场、查验、登临、进入观景层、下行和出场，以及可归属的日常维护及通行基础设施。 |
| excluded_products | 仅室外游览、无关独立博物馆入场、独立活动、特许经营、访客交通、新建和独立委托大修修复。 |
| representative_product | 一次已经完成的华盛顿纪念碑式定时公众入内参观，以客梯登临，包括有据的无障碍通行和离场。 |
| production_route | 核对可用入场资格 → 入场及查验 → 登临、提供观景并下行 → 核对完成、中断及归属维护。 |
| market_state | 运营方已经交付一次完整公众观景参观，包括适用的免费或预约入场程序。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一人经定时及查验入内，沿运行中的公众客梯路线完成对既有受保护历史纪念物的参观。 |
| How much | 一名实际入场者到达观景层并完成所运营的返回及出场。按实际参观时段核对唯一人员，包括团体及免票入内人员。 |
| How well | 提供准入、实际可用的观景、适用的无障碍通行和已交付返回路径的证据。记录限制、中断、疏散、经批准的动线差异及真实完成情况。被实质削减或拒绝的参观列为失败。 |
| How long or cycle | 对访客从入场核查到返回及出场。按匹配运营期计量实际开放、准备、维护和中断。访客停留及电梯运行周期另行记录。 |
| reference_flow_link | `completed_monument_visit` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的定时历史纪念物入内参观 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 件数单位 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 纪念物身份及游览动线; 准入及无障碍路径; 观景及离场条件; 实际运营期及可用性; 完成人数及未完成处理; 电梯配置和工况; 电水边界; 日常维护及本体和资产分配。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `completed_person_visit` | `completed_monument_visit` | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 每个获准时段内，一人完成规定动线只计一次，与中途乘梯次数或是否付预约费无关。核对相联的入场、观景通行及出场，或在限定时段内使用有据的计数核对。分母排除重复次数、职员运行、凭据、仅室外访客、作废票、未到及未完成。 |
| `actual_circuit_energy` | `screening_electricity`; `elevator_electricity`; `interior_zone_electricity` | 能量 | kWh | 按阶段获取符合边界的回路实测 kWh，或用实测有功功率按具名有效工况时数积分。包含为适用准备状态发生的实际空梯和待机。区分总账单表和分项表。铭牌额定值、预计乘梯程时和票量不能证明用电量。 |
| `care_and_asset_units` | `care_water`; `care_wastewater`; `lift_lubricant`; `replacement_lift_hoist_rope`; `used_lift_lubricant`; `removed_lift_metal`; `routine_fabric_care`; `elevator_life_share`; `screening_facility_life_share` | 体积、质量、完成作业或分配件数 | m3; kg; item | 按立方米分别计量输入供水和实际去向的废水，按千克计量供给曳引绳、润滑剂及分拣废油或金属，按相符的实际作业件计核实的日常本体维护。耐用资产以每完成参观的件份额表达，报告真实托管、工况和独立废物接收。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 既有受保护纪念物提供定时公众室内线路，有入场和查验服务、电动客梯、观景区和返回通道。 |
| starting_condition_role | 既有历史本体是参观场所，不形成新的纪念物建造项目。归属支持路线的实际日常保存投入，以及已安装配套通行设备有据的生命周期份额。 |
| product_classification_scope | 历史纪念物定时经查验入内观景及其相应运营方活动。 |
| recursive_input_rule | 在匹配期间核对尝试、延续准备和通行停运。对运行、待机、作业和工单的实际地点投入及已分配生命周期阶段只计一次。 |
| upstream_dataset_requirement | 对接实际电力供应、适用供水及可核准废水路线、润滑剂、已核实维护、已安装通行设备及任何分列分拣废金属处理。 |
| disclosure | 声明实际计量日期、入口和无障碍动线、场地范围、开放和关闭、真实服务结果、无重叠表计和历史本体管护及资产份额。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `separate_gate_and_grounds` | `completed_monument_visit`; `screening_electricity`; `interior_zone_electricity` | 沿运营方控制动线查验实际公众观景及其后出场。仅归属与服务有因果关联的碑外订票、查验和运营方控制的实物使用，不因预约媒介变化。室外公共活动、附近通用洗手间、公共空间、特许经营、无关特殊活动和访客交通独立处理。免费定时入场和收费提前预约是同一已交付参观的交易选项。 | `unsd-96412`; `visit-plan`; `admission-route` |
| `closure_and_reopening` | `completed_monument_visit`; `elevator_electricity`; `interior_zone_electricity` | 记录实际中断、取消、疏散、临时常规维护及重新开放。计入归属运营的实测通行准备、重跑及例行清洁，包含零交付时段。大额资本项目或普遍室外运营不并入运营消耗。 | `admission-route`; `closure-schedule`; `actual-visits`; `retrofit-scope` |
| `distinguish_fabric_and_access_assets` | `routine_fabric_care`; `elevator_life_share`; `screening_facility_life_share` | 区分访客面层及共用本体日常保存、通行设备、独立的机构保存或营造活动。仅在有证明的物理功能及用户分配中纳入共同结构维护，相关情况下包括非入内的管护用途。既有本体不按新建更换资产建模，资本更新价格不当作经常性运营量。 | `historic-fabric`; `elevator-predesign`; `retrofit-scope`; `actual-visits` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `admit` | 入场权核对和入场查验 | required | 将实际预约、当天入场和查验匹配到限定参观动线。 | 入场及查验 | 每参考流 |
| `visit` | 电梯、观景区及出场 | required | 核实运行路线及真实唯一完成人员，记录不可达或中止路段。 | 已完成内部参观 | 每参考流 |
| `maintain` | 可归属维护和通行资产寿命 | required | 采集实际工况、相关日常工单、相应交换及适用的有据处置。 | 维护及耐用供给 | 每参考流 |

每条清单只表示一项独立供给、废物或参考产出，按相容边界只匹配一次实测运行或已核实供方清单。

### 过程：入场权核对和入场查验（`admit`）

#### 输入

##### 产品流

###### 纪念物入场及查验用电（`screening_electricity`）

用无重叠表计或实测负荷记录与纪念物关联的票证核验和查验，含服务待机及真实尝试。共用入口区分设备或可归属时段。预约费用不作为投入实物量。

- 选定流：纪念物入场及查验用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity_admit`
- 来源：`admission-route`; `visit-plan`; `retrofit-scope`

#### 输出

### 过程：电梯、观景区及出场（`visit`）

#### 输入

##### 产品流

###### 公众通行电梯用电（`elevator_electricity`）

实测电梯实际用电，纳入同边界的驱动、相关辅助及相应待机。计登临、下行、相关调位、无障碍运行和重跑，不以各次乘梯作参观。核实后使用适用边界实测净供电，回收电量不得二次扣除。实际外送有证明时分列。

- 选定流：公众通行电梯用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity_visit`
- 来源：`admission-route`; `elevator-predesign`; `actual-visits`

###### 纪念物访客区运行用电（`interior_zone_electricity`）

计量门厅、观景区和内部返回动线实际使用的照明或解说等访客区回路及实测必要准备。已列电梯和查验、独立室外照明及无关建筑负荷排除。若访客区环境调节为本参观必需且用电，先单独实测再并入本行。

- 选定流：纪念物访客区运行用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_electricity_visit`
- 来源：`admission-route`; `historic-fabric`; `elevator-predesign`

#### 输出

##### 产品流

###### 已完成的定时历史纪念物入内参观（`completed_monument_visit`）

按同一入场时段内实际到达观景层并完成返回和出场的访客，一人次计一项。按运营台账核对实际完成，排除出票、容量、公共场地人数或电梯运行。计数不按费用区分个人。

- 选定流：已完成的定时历史纪念物入内参观
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：`fixed_value`
- 适用范围：`generic`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_visits_visit`
- 来源：`unsd-96412`; `admission-route`; `actual-visits`

### 过程：可归属维护和通行资产寿命（`maintain`）

#### 输入

##### 产品流

###### 历史本体例行检查及表面养护服务（`routine_fabric_care`）

工单证实已完成一个明确内部分区或有据共用历史本体的检查或轻微表面维护时纳入。按任务类别和范围区分实质活动，再汇总同类服务项。记录相应实际处理面积及工时。承包清单已含下列供水或废水时只采用一套覆盖。

- 选定流：历史本体例行检查及表面养护服务
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`historic-fabric`; `closure-schedule`

###### 室内日常维护所用可饮用水（`care_water`）

仅当场地批准的有据湿式维护实际使用可饮用水，且有实测量或批次记录时单列。区分通用卫生间、室外景观、无关供水及已含于承包清单的水。缺证据如实记录，不假定湿式作业。

- 选定流：室内日常维护所用可饮用水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`historic-fabric`; `closure-schedule`

###### 电梯维护用润滑油（`lift_lubricant`）

按库存变化或实测加入量记录安装设备实际用油类型和净质量。体积按对应油品密度换算。核实维护服务未覆盖同一润滑油。旧维护资料不作现装设备实际用油证明。

- 选定流：电梯维护用润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`elevator-predesign`

###### 公众客梯设备生命周期份额（`elevator_life_share`）

使用实物已安装电梯及相符供应方生命周期覆盖，适用时分开归属具有独立寿命的部件群。用一致整寿命工况核对公众、工作人员、特殊通行及维护。整项更新工程不计为当期耗用。

- 选定流：公众客梯设备生命周期份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`elevator-predesign`; `retrofit-scope`; `actual-visits`

###### 访客入场查验设施生命周期份额（`screening_facility_life_share`）

应用相符竣工清单中的实际查验设施或可分离的入口配套。按实际面积时或其他有依据的服务容量驱动，跨寿命和用户仅归属所声明路线份额。不使用预计项目费用、旧临时设施清单或重复设备。

- 选定流：访客入场查验设施生命周期份额
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`visit-plan`; `retrofit-scope`; `actual-visits`

###### 电梯维护更换用钢丝曳引绳（`replacement_lift_hoist_rope`）

实际发生具名日常钢丝曳引绳更换时，用装入净质量及实际供应和处理证据。需要时记录独立于整机其余部分的组件寿命。完整设备全寿命或匹配维护清单已含更换时不另加。

- 选定流：电梯维护更换用钢丝曳引绳
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`elevator-predesign`; `retrofit-scope`

#### 输出

##### 废物流

###### 单列室内日常维护废水（`care_wastewater`）

有证实的湿式作业时，确定收集排水量、已知污染物及实际接收去向和处理。用实测接收量或核对投入水、滞留、蒸发和单独收集废物。不能假设排入污水管或废水等于供水。

- 选定流：单列室内日常维护废水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`historic-fabric`; `closure-schedule`

###### 分拣废弃的铁基金属电梯维护件（`removed_lift_metal`）

只计实际例行维护拆下、可归属且作为分列废物管理的铁或钢件。称量具名分拣份额，保存接收和最终处置证据。整机更新废物仅归有证据的资本清单。分拣不自动产生回收抵扣。

- 选定流：分拣废弃的铁基金属电梯维护件
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`elevator-predesign`; `retrofit-scope`

###### 单独收集的电梯废润滑油（`used_lift_lubricant`）

工单证实确有收集、更换移出或放油时单列废油。单独称量或用该废油密度换算实测体积，核对实际授权接收和处理。不能把设备内留存润滑或润滑脂全部假定为已收集废物。

- 选定流：单独收集的电梯废润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_care`
- 来源：`elevator-predesign`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `assign_access_loads` | `screening_electricity`; `elevator_electricity`; `interior_zone_electricity` | 先直接归属不重叠回路。对实际共用的纳入电梯活动，优先按各次运行或状态实测耗电，电量不能直接拆开时，凭可核实的趟数、乘员或负荷及工况。适用无障碍增停或空梯调位归属所服务活动。区间或设施待机及共用照明，在内部参观、员工和其他所支持用途间按有证明的面积时或服务运营时间分配。明确总表的各个归因，份额合计与总表核对。 | `admission-route`; `elevator-predesign`; `visit-plan` |
| `separate_care_and_asset_shares` | `routine_fabric_care`; `care_water`; `care_wastewater`; `lift_lubricant`; `replacement_lift_hoist_rope`; `used_lift_lubricant`; `removed_lift_metal`; `elevator_life_share`; `screening_facility_life_share` | 明确范围的日常工单直接归属。本体维护与室外及管护共用时，按实有处理面积时或有理由的作业驱动分配，包括作为独立目的的纪念物长期保全。无法举证时标记份额未知并以有记录的活动做有限敏感性比较。每件实际耐用资产按可归属工况除以所有用户相容的整寿命工况，核对既往、当期和有据剩余工况，退役时合计为一。对各有据寿命阶段、单列维护及废物处置只核算一次。历史资本建造和独立大修产出不纳入。 | `historic-fabric`; `elevator-predesign`; `actual-visits`; `retrofit-scope` |
| `reconcile_failed_and_closed_intervals` | `completed_monument_visit` 及相关全部投入和废物流 | 实际运营待机、被拒绝或中断、例行关闭、测试和重跑按匹配运营组保留。关联改签及实际重访，失败尝试不计产出。如应用结案台账，未完成尝试只结转一次。在声明的代表期以正的实际完成人数归一。全闭或无产出组保留实测负担、不求每参观强度，仅在有据的因果期间及分组下结转一次。 | `admission-route`; `closure-schedule`; `actual-visits` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_visits_admit` | admit | 合格离场前的准入、开放状况、中断和拒绝入场 | 准入和开放状态台账 | 匿名访问或入场编号、实际进场时间及路线许可、开放状态、拒绝及中断入场、参观组范围 | 在入口直接记录准入和开放状态。以同一匿名参观编号关联合格离场；入场、拒绝及中断参观均不独立计为完成参观。 | item; min | 逐个预约入场时段登记实际进场及拒入，覆盖获准免票者；逐次登记核实的关闭或重开。 | 在声明运营期内覆盖每日开门准备、入场时段至班末闸口核对，包括无人入场的中断时段。 | 运营方为室内路线设置的实际验票、入场控制和安检点。 | 每参考流 | 保留带时戳的闸口及开放状态台账，采用匿名参观编号或有界时段标识；以现场观察抽查闸口计数，记录重复、计数订正及差异。 |
| `cp_visits_visit` | visit | completed_monument_visit | 合格访问完成及离场台账 | 匿名访问编号、实际合格访问服务及离场、部分或中断状态、准入记录关联、完成标准 | 按声明路线及合格准入核对观察到的访问和离场。每次合格完成仅计一次，中断等实际可归属负荷仍保留。 | item; min | 逐次记录观察到的尝试、动线结果和出场；采用批组计数时逐一核对有界参观时段。 | 从对应的安检入场至到达观景区并返回或提前离场，覆盖中断或疏散时段，后续重试关联原尝试。 | 实际开放的室内公共动线，从电梯入口经观景层和任何获准的无障碍返程路线至运营方控制的出口。 | 每参考流 | 匹配匿名入场、观景和出场记录。使用计数器时，记录抽样或人工交叉核验、覆盖范围，以及重复流转和未完成参观的差异或订正。 |
| `cp_electricity_admit` | admit | screening_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、安检用电及准入设备，区分开放和待机的实测 kWh 或实测 W 及时长、待机及供应边界 | 对安检用电及准入设备，区分开放和待机用表计差值或在相符运行时段积分实测功率，记录实际用电。按总表和时段编号与其他活动核对以闭合，仅归属一次本支路，并排除供应方清单已计负荷。 | kWh; W; h | 在入场状态切换及观察期内各计划抄表点记录，并对安检工况进行代表性实测采样。 | 与入场台账使用同一报告期，覆盖准备及开门、有人到访时段、空闲待命、可归属的例行检查及关停或临时关闭。 | 安检设施与可识别的入场设备回路；仅纳入有据可归属的场外预约负荷。 | 每参考流 | 有校准依据的回路或设备读数，注明状态、时间戳和与闸口日志对应的采样覆盖；核实边界，并按相同时段核对共用或总表读数及其他负荷。 |
| `cp_electricity_visit` | visit | elevator_electricity; interior_zone_electricity | 阶段设备表计及作业台账 | 场址、工单、供电来源和总分表编号、电梯运行及有据室内访客区负荷的实测 kWh 或实测 W 及时长，含照明、解说设备和所需就绪用电，合格的电力环境调节单独测量，另记待机及供应边界 | 电梯和有据室内访客区的用电分别用表计差值或在相符时段积分实测功率。核实照明和解说设备实际用电及可归属的就绪用电。环境调节只有使用电力、有据为参观所需且单独实测后才并入访区用电。按总表和时段编号与其他活动核对以闭合，各支路只归属一次，并排除供应方清单已计负荷。 | kWh; W; h | 各实测时段和代表性的电梯或室内区域运行工况均记录，登记停运和恢复时间。 | 覆盖载人和空载电梯行程、工作人员使用、区域运行、空闲待命及可归属的例行测试或停运，并与实际参观和关闭日志匹配。 | 具名电梯供电，以及实际服务室内访客动线且有据的照明、解说设备和就绪回路；单独标明符合条件的电力环境调节，并将共用馈线追溯至上级表计。 | 每参考流 | 校准且对时的读数、回路图、电梯工况及室内区域状态记录。披露采样覆盖和不确定性，将已分摊及其他负荷核对至同一总表供电量。 |
| `cp_care` | maintain | 实际日常工序、实物供给及分拣产出 | 维护工单、库存、凭证或接收清单 | 作业和分区、共用处理面积和时长、完成作业、投入量及密度、供水和去向、分列称量废金属或收集废弃物、处理和捆绑清单 | 匹配实际日常维护活动和技术许可，标识分别供应的耗材及去向，核实实测，并排除与承包商或生命周期清单重复。 | item; kg; m3; m2; h | 每件完成的工单及已记录排放或收集 | 同一报告期和实际作业或接收时段 | 历史访客区域、共用护理、电梯及真实接收方 | 每参考流 | 核实的工单、件数或供方称量、表计或批次记录及废物接收处置证明。 |
| `cp_assets` | maintain | 实物整寿命及配套资产归属 | 设备和已安装设施记录及维护历史 | 设备或地点编号、实装范围、清单生命周期覆盖、既往、当期及预测使用和因果份额、独立短寿命部件、退役资产和接收去向 | 识别实装资产和相互独立阶段，确认型号和实际用途。用匹配生命周期清单和按用户一致的工况分配。分别披露未来使用依据及适用实际处置。 | item; h; lift cycles; m2·h | 每个使用期、主要组件更换及退役 | 各功能的资产寿命 | 电梯、永久查验资产及适用外部接收方 | 每参考流 | 实物和供方记录、工单、确切寿命假设和处置证据。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_to_completed_visits` | `completed_monument_visit` 及全部可归属行 | 从实际入场、完成观景并返回和离场的人员核对唯一已完成参观数。辅助通行或额外乘梯不增件数。各项实际投入组除以对应的正完成人数。按结案台账保留已发生的搁置、中断和失败负担，并核对上期结转避免产出及负担重复。 | cp_visits_admit; cp_visits_visit; 可归属总量; 匹配期间和未完尝试的实际结算 | 每完成参观项的数量 | `admission-route`; `actual-visits`; `closure-schedule` |
| `derive_site_energy` | `screening_electricity`; `elevator_electricity`; `interior_zone_electricity` | 实测负荷及工况采用不重叠表计 kWh 之和，或各状态的 W × h ÷ 1,000 积分。将用电与供方对应，归一化前核对总表、专用和共用表量。对有供电毛读数者先核对独立测量的场内电量转移，或直接用一致的净供电读数、不再扣减。 | cp_electricity_admit; cp_electricity_visit; cp_visits_admit; cp_visits_visit; 物理分配描述 | 每完成参观的可归属 kWh | `elevator-predesign`; `admission-route`; `visit-plan` |
| `derive_care_exchanges` | `routine_fabric_care`; `care_water`; `care_wastewater`; `lift_lubricant`; `replacement_lift_hoist_rope`; `used_lift_lubricant`; `removed_lift_metal` | 每项具体作业按完成的同类限界单次或其归属份额计量。单列时累计实际进水立方米，并在核对液量损失及收集残液后单列已证实的排水。分别累计装入曳引绳、净用油量以及实测废金属和收集废油。体积换质量采用适用液体密度，分别核对有记录的物料平衡。工单已覆盖的投入只用相符服务清单或直接投入计一次。 | cp_care; cp_visits_admit; cp_visits_visit; 分区及任务份额 | 每完成参观的可归属作业件数、m3 或 kg | `historic-fabric`; `elevator-predesign`; `closure-schedule` |
| `calculate_access_life_share` | `elevator_life_share`; `screening_facility_life_share` | 每项已核实实装资产记录一件匹配清单，按同一基准以核算期工况除以整寿命工况，并在各相符功能间分割。乘访客动线有据份额后除以对应期间完成参观数。退役量和去向用对应生命周期覆盖或单列，只记录一次。 | cp_assets; cp_electricity_admit; cp_electricity_visit; cp_visits_admit; cp_visits_visit; 实际实装清单 | 每完成参观相容的件份额 | `retrofit-scope`; `actual-visits`; `elevator-predesign` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `admission_to_exit_ledger` | `completed_monument_visit` | 真实动线、批准准入及物理产出与前景清单必须在同一报告期可追溯。公开计数方法、动线中断、关闭运行、计数修正和不确定性，不披露访客身份。 | 定时入场、实际通行及出场记录，场地日志和匹配的访问定义 |
| `actual_scope_and_care` | 全部前景交换 | 披露日期、实装配置和表计，区分实测和分配，匹配物理责任并说明重叠剔除。记录维护授权、归因、跨功能分配和实际产生的物料的去向。设计及访客说明不作为实际环境观测，量缺口如实记录。 | 回路和资产、工单、清单、供方范围及实际环境接收记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `verify_monument_visitor_output` | `completed_monument_visit` | 拒绝以门票配额、团队预约、全园人流、计划容量、空梯及例行职工通行为产出。须有可追溯的真实历史场地限定动线的入场、观景及已交付离场。 | `unsd-96412`; `visit-plan`; `admission-route`; `actual-visits` |
| `verify_energy_and_lifecycle` | 全部投入及废物流 | 拒绝负荷或供应清单重叠、无据的供应和废弃质量或水去向、分摊无关范围。核实实际关闭及重做、合理寿命份额和资料局限。仅在动线、服务质量、配套、开放期及护理与通行活动划分可比且有声明时比较研究。 | `closure-schedule`; `historic-fabric`; `elevator-predesign`; `retrofit-scope` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 建模既有受保存历史纪念物经定时、查验、电梯登临的入内参观及运营方归属维护。 |
| allowed_use | 使用核实运营方完成计数、无重叠公用工程、维护及寿命分摊，归属建模已完成的公众室内观景参观。 |
| excluded_use | 全园、室外人次、独立博物馆、活动、零售、独立访客交通、历史建筑新建及另包大修。 |
| required_metadata | 历史场址、路线及进出证据、报告期间、无障碍替代、实际完成人数、中断、电力回路及维护和资产依据。 |
| required_quality_disclosure | 区分实测和估算、纳入及关闭期、维护和室外共用、废物去向与寿命和剩余用途不确定性。 |
| update_trigger | 受控动线、观景可达性、准入或维护范围、设备、设施、计量及分配条件发生重要变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-96412 | official_guidance | UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, p.527, 96411, 96412 and 96422. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 历史纪念物运营含入内和参观，区别历史场址以外博物馆及自然保护区服务。 |
| visit-plan | official_guidance | National Park Service, Washington Monument, Plan Your Visit, Location, Timed Entry, Security Screening and Accessibility, May 17, 2026. https://www.nps.gov/wamo/planyourvisit/index.htm | 室外独立开放。运营方定时控制入内、查验并提供至内观景层电梯。 |
| admission-route | official_guidance | National Park Service, Washington Monument, Fees & Passes, Tickets, Security screening, Touring and Closures, November 10, 2026. https://www.nps.gov/wamo/planyourvisit/fees.htm | 定时入内、独立预约收费、实际动线、无障碍及关闭时作废。参观须知的时长不是运营实测。 |
| closure-schedule | official_guidance | National Park Service, Washington Monument, Operating Hours & Seasons, July 1, 2026. https://home.nps.gov/wamo/planyourvisit/hours.htm | 例行维护关闭与开放日分开。采用对应期间的现场运行台账。 |
| actual-visits | dataset | National Park Service, VA-NAMA003-25 Request for Proposals, Section IV.B.2, Historical Visitation, printed p.11, PDF p.13. https://www.nps.gov/subjects/concessions/upload/508_VA-NAMA003-25-RFP-Privilege_Percent_Agreement.pdf | 2019 年 9 月实际复开及 2022–24 年近似登顶人次；不含逐人离场、公用工程或资产实测记录。 |
| retrofit-scope | official_guidance | National Park Service, Washington Monument Elevator Modernization, Project at a Glance and project narrative, updated April 8, 2022. https://www.nps.gov/articles/wamoelevator.htm | 区分电梯改造及查验设施。预计八月复开时间以 NPS 历史数据中的实际复开取代。 |
| elevator-predesign | handbook | CH2M HILL for National Park Service, Repair and Upgrade Washington Monument Elevator, September 2016, §2.05 and Appendix A and B, PDF pp.14, 29 and 57. https://www.nps.gov/aboutus/foia/upload/NPS-WAMO_Pre-Design-Report_Final_PUBLIC.pdf | 历史电力边界、例行维护实查和计划改造分项。不据此推断现时负荷、润滑或寿命量。 |
| historic-fabric | handbook | Washington Monument Historic Structure Report Volume I, final June 2004, §§1.1.6–1.1.7, printed p.1-8, PDF p.34. https://irma.nps.gov/DataStore/FileSource/Get/2203445?filename=JohnMilnerAssociates_2004_WashingtonMonumentandAssociatedStructuresHSRVolume1WashingtonMonument.pdf | 有日期的历史本体、室内面层、维护类别及公共纪念和游览用途。不证明当期工单或量。 |
