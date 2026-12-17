---
pcr_id: pcr.community-social-and-personal-services.human-health-and-social-care-services.ambulance-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 救护转运服务

## 1. 范围与适用性

本PCR覆盖全部以救护方式运送患者的服务，可有或没有复苏设备及医护人员。不限于急救呼叫、某国家电话号码、品牌车队或特定道路车辆。实际计划性非紧急和紧急救护患者转运保持不同分层。实际所供功能为救护患者运输时，纳入陆、水、空方式；普通客运不因乘客患病就成为救护服务（`un-cpc-2025`；方式背景：`who-ambulance-2025`）。

区分普通出租车租车及其他客运、纯搜索救援公共安全功能和独立医院医师诊疗与救护输出。UN出租车说明明确排除救护服务，航空运输支持说明另行指引海空救援。共享航空器船舶或混合救援医疗任务，须识别实际患者运输阶段及责任，不按车辆名称把全部救援或普通客运归入。功能分类不确定时须审查。

WHO2025来源针对院前急救系统，采用更窄的人员设备操作标准。本PCR仅用其实际方式调度交接资源卫生背景，不用它覆盖CPC93194明确可有无医护设备的范围，也不施加仅紧急服务准入。本PCR不确立临床权限或本地运营合规。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.human-health-and-social-care-services.ambulance-services |
| classification_refs | CPC3.0五级：9 社区、社会及个人服务 → 93 人类健康与社会照护服务 → 931 人类健康服务 → 9319 其他人类健康服务 → 93194 救护转运服务。语义范围对应；映射接受另行治理。 |
| covered_products | 跨提供方品牌及实际陆水空方式、紧急非紧急、实际临床支持容量层级的完整救护患者运输。 |
| excluded_products | 普通客运、纯搜索救援及独立临床医院输出；调度拒运或无患者移动的现场照护不自动成为已交付患者转运单位。 |
| representative_product | 为一名已识别患者从声明起点至实际终点交接的一次实际救护转运，记录方式容量支持距离时长及交付范围结局。 |
| production_route | 请求调度 → 实际定位空驶接近 → 接送患者及所供支持 → 实际载患运输关联方式路段 → 终点交接闭合 → 归属返程调位清洗补给及备用。 |
| market_state | 已交付患者转运服务，不是车辆采购、电话、通用公里、临床治愈或接收医院入院。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 以实际救护方式在声明实际端点间运送一名患者，具有明确运输功能容量及所供临床支持范围。 |
| How much | 1项患者转运Item(s)。Q为同质方式功能支持容量需求层内唯一已交付患者转运数量，有限且为正；一项多患者任务可含多个不同患者转运。 |
| How well | 声明紧急程度目的、实际救护方式配置、患者需求、担架坐席等容量、医护复苏设备实际有无、所供照护、伴随载荷及实际结局；项数不证明跨方式或临床等价。 |
| How long or cycle | 一个具时间戳及实测载患距离时长的实际起终点患者轨迹；任务调度空驶等待返程调位清洗备用作为分别归属支持阶段保留。关联多段转运不逐段重复计数。 |
| reference_flow_link | transfer_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 救护患者转运服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 去标识患者转运任务及关联路段标识; 预期实际起终点; 接送交接闭合时间; 方式车辆配置及路线距离; 实际载患空驶返程等待备用阶段; 紧急需求结局含部分中止状态; 人员设备实际有无及临床范围; 患者人员陪同人数容量; 多患者分配; 供应商范围原生R; 燃料充电资产历史; 备用边界; 地理年份 |

应声明全部限定。计数不同患者轨迹，不计车辆任务路段电话医护或陪同。返程替代终点或中断路线保留实际交付范围结局层，不得宣传为预期完整路线。无患者移动的任务不产生已交付转运输出，但不删除响应中止闲置负荷，须留在责任运输备用池，或另行表征真正交付的非运输临床功能并避免双计。Q=0期间不能除出每转运清单，保留未归一化容量负荷账供审查。数量属性支持不是服务流身份或公里换算。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| patient_transfer | transfer_output | 物品数量 | Item(s) | 采用cp_mission；声明责任内一条唯一已交付患者轨迹为一次转运，关联路段不使Q倍增；同一限定层内Q有限且 > 0。 |
| native_dimensions | 所有清单行 | 原生数量功能及归属状态 | 原生单位 | 患者km、车辆km、发动机飞行备用小时、循环及转运Item(s)分开；保留实际原生R功能容量及原始队列已归属队列每参考流状态；无假定换算或异类驱动相加。 |
| stock_and_supply | 所有清单行 | 耗用外供及生命周期份额 | 原生单位 | 燃料充电能源采购不同于当期耗用，交流供给不同于直流电池能量，资本制造当量不同于采购报废，原生完整模块与展开组件互斥。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际运输请求患者需求预期实际端点及分配资源；车辆资产备用、燃料能源材料充注期初库存及前期分配历史。 |
| starting_condition_role | 进入所供救护患者转运功能，不产生患者或医院照护过程。 |
| product_classification_scope | 完整CPC93194救护功能，可有无医护复苏设备；实际紧急非紧急及方式容量支持分层。 |
| recursive_input_rule | 分包救护路段转运采用一项无重叠已交付阶段及实际供应商原生R，不叠加完整外购模块和重复自营燃料资产支持或重复最终患者计数。 |
| upstream_dataset_requirement | 实际燃料电力临床供给，完整车辆船舶航空器临床信息建筑制造维护寿命终结，调度基地备用清洁实际废物处理，映射运营方供应商阶段。 |
| disclosure | 实际端点交付中止状态，临床支持容量，空驶返程调位备用责任，载患及所有用户路段账，方式特定缺项供应商边界未来库存及寿命不确定性。 |

纳入实际任务调度定位、转运附属患者接触支持、运输终点交接、归属空返调位、清洁补给及备用。交接后接收医院诊疗为独立服务，除非明确扩展路径纳入其实际无重叠供应商贡献。独立医师非运输照护及纯救援不得悄然改称患者转运。实际医护陪同资源可归属，但不形成额外患者输出。

完整外购救护阶段包含其声明车辆能源人员临床支持阶段，只有模块之外才展开自营组件。车辆或服务数据集已含的自有临床设备不得再制造一次。现场产氧对相同kg替代外购气体，须采用实际生产资源。自营道路船舶直升机固定翼保持实际燃料充电维护及实体飞行发动机循环记录，普通汽车或一般客运因子不等同方式匹配救护清单。

不论移动等待均评估实际站点调度系统、清洁临床设备及制冷。不得因没有完成任务就把空驶发动机怠速备用中止呼叫备份设备未用容量设零。适用数据未知保持明确。声称完整前，须为实际未列燃料材料药品气体能源供给起降港口等服务维护组件通信存储托管投入废物及基本污染物逐项增加，不提供通用临床运输数量或排放因子。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_scope | 救护运输功能 | 采用UN完整类别及实际功能证据，不用WHO急救系统运营建议缩窄统计类别。 | un-cpc-2025; who-ambulance-2025 |
| b_phases | 任务及接收接口 | 保留实际调度接触运输交接备用责任，接收方临床输出保持区别。 | who-ambulance-2025; ghg-product-2011 |
| b_lifecycle | 全部组件 | 实际耗用供给及无重叠原生模块寿命历史，不重复完整运输和自营阶段。 | ghg-product-2011; who-waste-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_transport | 实际患者运输及车队运营 | required | 每次实际救护转运，各方式燃料资产行仅发生时 | 患者转运无重叠贡献 | 1 Item(s) |
| p_care | 实际转运相关临床支持 | conditional | 实际医疗支持供给设备备用，本PCR不要求所有转运均包含 | 患者转运无重叠贡献 | 1 Item(s) |
| p_support | 调度站点卫生及制冷支持 | conditional | 实际归属支持阶段及完整系统期间 | 患者转运无重叠贡献 | 1 Item(s) |
| p_waste | 分类下游废物处理 | conditional | 责任内实际产生废物废水 | 患者转运无重叠贡献 | 1 Item(s) |

以下最小条件示例不是通用车队设备规定或完整物料表。逐方式任务确认实际发生或有据不发生，补充各实际遗漏原子交换。身份未解决不允许用集合标签替代具体交换。

### 过程：实际患者运输及车队运营（`p_transport`）

#### 输入

##### 产品流

###### 柴油（`diesel`）

道路或水上救护实际燃用该燃料时；保留牌号密度热值及油箱储存耗用库存，不按全部采购。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；道路或水上救护实际燃用该燃料时；保留牌号密度热值及油箱储存耗用库存，不按全部采购。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`

###### 车用汽油（`gasoline`）

仅实际匹配道路水上推进燃料；航空汽油为不同产品；无通用每转运升数。

- 选定流：车用汽油
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；仅实际匹配道路水上推进燃料；航空汽油为不同产品；无通用每转运升数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`

###### 航空涡轮煤油（`jet_kerosene`）

仅实际匹配规格的涡轮航空燃料；实测库存耗用及实际飞行地面阶段。

- 选定流：航空涡轮煤油
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；仅实际匹配规格的涡轮航空燃料；实测库存耗用及实际飞行地面阶段。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`

###### 航空汽油（`avgas`）

仅实际活塞航空器使用该产品时；与车用汽油及涡轮煤油分开。

- 选定流：航空汽油
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；仅实际活塞航空器使用该产品时；与车用汽油及涡轮煤油分开。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`

###### 电力，交流电（低压，<1千伏终端供电）（`propulsion_electricity`）

仅已核实匹配的交流充电供给归属实际车队耗用；追踪未用储能、充电损失及外送能量；不是直流牵引能量。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ；能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：实际归属原生队列数量 / Q；仅已核实匹配的交流充电供给归属实际车队耗用；追踪未用储能、充电损失及外送能量；不是直流牵引能量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`

###### 道路救护车辆（`road_vehicle`）

实际自营道路资产；保留制造商配置原生参考及完整寿命分配历史，不按每患者一辆新车。

- 选定流：道路救护车辆
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；实际自营道路资产；保留制造商配置原生参考及完整寿命分配历史，不按每患者一辆新车。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 救护摩托艇（`water_vehicle`）

仅实际匹配水上资产；其他实际船型须另列原子卡并匹配供应商。

- 选定流：救护摩托艇
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；仅实际匹配水上资产；其他实际船型须另列原子卡并匹配供应商。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 空中救护直升机（`helicopter`）

实际自营旋翼资产，匹配容量设备及生命周期参考；不得用普通道路车辆代理。

- 选定流：空中救护直升机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；实际自营旋翼资产，匹配容量设备及生命周期参考；不得用普通道路车辆代理。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 固定翼空中救护航空器（`fixed_wing`）

实际自营固定翼资产；保留配置载荷容量寿命驱动及覆盖阶段。

- 选定流：固定翼空中救护航空器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；实际自营固定翼资产；保留配置载荷容量寿命驱动及覆盖阶段。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 分包救护患者转运服务（`subcontract`）

实际外购完整转运或有界路段模块；核实原生任务患者容量临床范围及R，剔除相同自营燃料资产支持阶段。

- 选定流：分包救护患者转运服务
- 流属性/单位：原生服务项数 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；实际外购完整转运或有界路段模块；核实原生任务患者容量临床范围及R，剔除相同自营燃料资产支持阶段。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_mission`
- 来源：`ghg-product-2011`

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然取用资源，应另列。

#### 输出

##### 产品流

###### 救护患者转运服务（`transfer_output`）

声明方式功能容量临床支持层内的一条实际患者轨迹，记录实际端点结局。

- 选定流：救护患者转运服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：通用（`generic`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_mission`
- 来源：`un-cpc-2025`；`ghg-product-2011`

##### 废物流

##### 基本流

###### 向空气排放的化石源二氧化碳（`combustion_co2`）

按车辆方式阶段实际自营燃料燃烧；匹配碳或因子及原生燃料基准；不再叠加外购模块已含排放。

- 选定流：向空气排放的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；按车辆方式阶段实际自营燃料燃烧；匹配碳或因子及原生燃料基准；不再叠加外购模块已含排放。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：`ghg-product-2011`

### 过程：实际转运相关临床支持（`p_care`）

#### 输入

##### 产品流

###### 医用氧气（`oxygen`）

仅实际供给临床支持时；记录物质质量或匹配气体体积温压组成；气瓶及现场产气范围不重叠。

- 选定流：医用氧气
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；仅实际供给临床支持时；记录物质质量或匹配气体体积温压组成；气瓶及现场产气范围不重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 一次性丁腈检查手套（`glove`）

实际照护卫生使用时；按单只计数及有据单只净质量，不按双。

- 选定流：一次性丁腈检查手套
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；实际照护卫生使用时；按单只计数及有据单只净质量，不按双。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 可重复使用患者转运担架（`stretcher`）

实际临床运输资产，含归属备用；车辆模块已含制造维护时不重复。

- 选定流：可重复使用患者转运担架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；实际临床运输资产，含归属备用；车辆模块已含制造维护时不重复。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_care`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 便携式除颤仪（`defibrillator`）

仅实际所供或备用设备；记录实际能力及寿命使用备用，不假定每次转运都使用。

- 选定流：便携式除颤仪
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；仅实际所供或备用设备；记录实际能力及寿命使用备用，不假定每次转运都使用。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_care`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然取用资源，应另列。

#### 输出

##### 产品流

无独立最终患者转运输出，贡献只归属transfer_output一次。

##### 废物流

##### 基本流

### 过程：调度站点卫生及制冷支持（`p_support`）

#### 输入

##### 产品流

###### 电力，交流电（低压，<1千伏终端供电）（`support_electricity`）

实际匹配站点调度临床支持交流需求及备用；与推进充电及供应商已含能源不重叠。

- 选定流：电力，交流电（低压，<1千伏终端供电） `0e7a3092-5262-5f04-9ed7-a97cb9806b75`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ；能量 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：实际归属原生队列数量 / Q；实际匹配站点调度临床支持交流需求及备用；与推进充电及供应商已含能源不重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 语音电信服务（`voice`）

实际通话协调服务，保留接通秒及供应商原生范围；不同无线电数据路径另记。

- 选定流：语音电信服务
- 流属性/单位：通话时长 / min
- 数量规则：实际归属原生队列数量 / Q；实际通话协调服务，保留接通秒及供应商原生范围；不同无线电数据路径另记。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 调度计算机工作站（`workstation`）

实际调度记录资产；核对全寿命份额备份备用及供应商已含设备重叠。

- 选定流：调度计算机工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：实际归属原生队列数量 / Q；实际调度记录资产；核对全寿命份额备份备用及供应商已含设备重叠。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets_support`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 市政饮用水（`water`）

实际清洁卫生支持供给；计量体积及过程责任。

- 选定流：市政饮用水
- 流属性/单位：体积 / m3
- 数量规则：实际归属原生队列数量 / Q；实际清洁卫生支持供给；计量体积及过程责任。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 次氯酸钠消毒液（`hypochlorite`）

仅实际该制剂及耗用量；浓度密度及稀释用水分开；不规定临床清洁浓度。

- 选定流：次氯酸钠消毒液
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；仅实际该制剂及耗用量；浓度密度及稀释用水分开；不规定临床清洁浓度。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_materials_support`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### 救护站空间使用服务（`building`）

实际站点调度车库责任；实测面积时间及匹配全寿命供应商R，不是整个接收医院。

- 选定流：救护站空间使用服务
- 流属性/单位：面积时间 / m2 year
- 数量规则：实际归属原生队列数量 / Q；实际站点调度车库责任；实测面积时间及匹配全寿命供应商R，不是整个接收医院。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`ghg-product-2011`; `who-ambulance-2025`

###### R134a制冷剂（`r134a_input`）

仅实际匹配制冷系统；采用外供耗用批次而非全部采购；其他制冷剂须不同清单行。

- 选定流：R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；仅实际匹配制冷系统；采用外供耗用批次而非全部采购；其他制冷剂须不同清单行。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`ghg-product-2011`; `epa-fugitive-2020`

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然取用资源，应另列。

#### 输出

##### 产品流

无独立最终患者转运输出，贡献只归属transfer_output一次。

##### 废物流

##### 基本流

###### 向空气排放的R134a（`r134a_air`）

来自独立储存加安装充注平衡的实际核实大气释放；回收非销毁，补充量非排放因子。

- 选定流：向空气排放的R134a
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；来自独立储存加安装充注平衡的实际核实大气释放；回收非销毁，补充量非排放因子。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling`
- 来源：`ghg-product-2011`; `epa-fugitive-2020`

### 过程：分类下游废物处理（`p_waste`）

#### 输入

##### 产品流

##### 废物流

声明核心路径无直接废物投入。

##### 基本流

如实际从自然取用资源，应另列。

#### 输出

##### 产品流

无独立最终患者转运输出，贡献只归属transfer_output一次。

##### 废物流

###### 使用后血液污染丁腈手套废物（`infectious_gloves`）

实际分类感染性废物有净质量及处理路线；其他实体废物流须另列卡片。

- 选定流：使用后血液污染丁腈手套废物
- 流属性/单位：质量 / kg
- 数量规则：实际归属原生队列数量 / Q；实际分类感染性废物有净质量及处理路线；其他实体废物流须另列卡片。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

###### 送处理的救护车辆清洗废水（`wastewater`）

实际送处理废水有体积水质及去向；直接污染物须逐项基本流。

- 选定流：送处理的救护车辆清洗废水
- 流属性/单位：体积 / m3
- 数量规则：实际归属原生队列数量 / Q；实际送处理废水有体积水质及去向；直接污染物须逐项基本流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：`ghg-product-2011`; `who-waste-2024`

##### 基本流

## 7. 分配与共产品处理

先直接归属观察到的患者专用供给及独占任务阶段，尽可能拆分表计资产任务。已归属量不再分份额。单一原生单位未分配池B：A_j = B × w_j/W，权重有限非负，W = sum(w_j)有限正。全部患者其他服务空驶调位调度备用中止任务损失须与完整池核对。逐燃料充电共用车辆阶段临床支持负荷调度容量备用分别验证物理关系，不默认按患者站数均分或用收入（`ghg-product-2011`）。

多患者路段只有一次车辆移动而有多条患者轨迹，医护陪同不是额外患者。按有记录实际使用载荷时间或其他已证明物理驱动归属共同容量支持，保持全部受益对象总量。与后续任务共享空返只归属一次，不向两方各收全额。备用按实际能力容量覆盖及责任归属，不因低工作量删除，也不变成虚构已完成患者。陆水空及支持需求层分开。仅无法建立合理物理关系时采用披露的经济分配敏感性。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_pool | 全部共享阶段 | 仅未分配原生池分份额，所有用户责任及实际物理驱动保留空驶备用中止资源。 | ghg-product-2011; who-ambulance-2025 |
| a_semantics | 患者任务及模块 | 即使项维度相同，患者数任务数原生距离时间模块仍语义不同，须实际桥接并剔除重复阶段。 | un-cpc-2025; ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_mission | p_transport | 实际患者转运功能 | 调度轨迹交接账 | 去标识患者任务及路段标识，预期实际端点，请求调度接送载患出发交接闭合时间，紧急非紧急目的，实际方式车辆临床支持容量，逐段患者医护陪同占用，实际载患空驶返程调位距离时长，等待发动机开机备用中止及结局，提供方供应商阶段责任原生R | 核对实际调度GPS里程表飞行船舶日志及交接，去重患者关联路段，区分交付部分无运输范围及整任务支持 | Item(s) | 每任务路段患者 | 完整实际转运链及归属支持期间 | 全部方式提供方及任务受益对象 | 每参考流 | 唯一轨迹实际端点时间载荷，无患者km任务捷径，保留无运输负荷 |
| cp_operation | p_transport | 燃料充电及直接燃烧 | 油箱能源及路段测量 | 燃料产品牌号车辆阶段，储存及车载油箱期初末kg外部收货互斥未用退回转移、体积密度温度低位热值含湿化石碳氧化或适用因子捕集，实际交流表计充电批次损失、校准可用电池状态及交流当量未用期初末能源外送，直流交流计量点有据换算，数量状态及受益备用分配  摩尔质量数值单位及来源或适用因子原生单位； 逐牌号记录实际燃烧量及互斥的泄漏、溢洒、放空等非燃烧损耗和去向，注明计量点、期间与证据。 | 核对完整储存车载耗用及实际路线静止使用，内部加油不算新采购，匹配充电损失电池库存变化，未知桥接残差须审查 | kg；MJ；原生单位 | 逐供给充电及匹配运营期 | 完整任务备用期及可追溯耗用批次 | 全部实际车队阶段及受益对象 | 每参考流 | 耗用非收货，无升每公里默认，交流直流库存损失区别，全阶段闭合 |
| cp_materials | p_care | oxygen; glove | 批次照护清洁记录 | 任务受照护者阶段，实际产品制剂浓度，未用批次期初收货期末互斥未用退回转移，计数单件净质量毛皮重，液体体积同产品密度，氧气瓶系统质量或体积绝压温度相态含湿组成密度，实际供给使用弃置数量，供应商R容器现场产气范围，原始已归属每参考流状态 | 从库存及实际使用推导耗用原生产品量，供给有效成分包装废物分开，不由能力推定标准临床数量。仅采集 p_care 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | 原生单位 | 逐领用使用及库存期 | 同实际任务支持期 | 实际临床卫生责任 | 每参考流 | 批次闭合密度气体条件，无剂量权限声称 |
| cp_materials_support | p_support | hypochlorite | 批次照护清洁记录 | 任务受照护者阶段，实际产品制剂浓度，未用批次期初收货期末互斥未用退回转移，计数单件净质量毛皮重，液体体积同产品密度，氧气瓶系统质量或体积绝压温度相态含湿组成密度，实际供给使用弃置数量，供应商R容器现场产气范围，原始已归属每参考流状态 | 从库存及实际使用推导耗用原生产品量，供给有效成分包装废物分开，不由能力推定标准临床数量。仅采集 p_support 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | 原生单位 | 逐领用使用及库存期 | 同实际任务支持期 | 实际临床卫生责任 | 每参考流 | 批次闭合密度气体条件，无剂量权限声称 |
| cp_assets | p_transport | road_vehicle; water_vehicle; helicopter; fixed_wing | 实体及分配历史 | 资产标识配置容量，实际供应商R单位功能阶段，采购在用期初本期报废分开，制造维护更换寿命终结范围，逐组件有据同单位队列寿命驱动如km发动机飞行小时循环或服务备用小时，所有用户期间累计剩余份额，闲置备份提前报废责任，原生服务或展开生命周期路径 | 匹配实际方式配置，由有据寿命历史及无重叠受益对象推导制造当量，不加异类驱动单位，完整模块组件阶段不重复。仅采集 p_transport 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s)；原生驱动单位 | 每资产事件及分配期 | 实际全寿命或带核对的披露情景 | 全部用户方式及提供方供应商阶段 | 每参考流 | 有限正寿命R累计守恒，不按每转运一台新车设备 |
| cp_assets_care | p_care | stretcher; defibrillator | 实体及分配历史 | 资产标识配置容量，实际供应商R单位功能阶段，采购在用期初本期报废分开，制造维护更换寿命终结范围，逐组件有据同单位队列寿命驱动如km发动机飞行小时循环或服务备用小时，所有用户期间累计剩余份额，闲置备份提前报废责任，原生服务或展开生命周期路径 | 匹配实际方式配置，由有据寿命历史及无重叠受益对象推导制造当量，不加异类驱动单位，完整模块组件阶段不重复。仅采集 p_care 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s)；原生驱动单位 | 每资产事件及分配期 | 实际全寿命或带核对的披露情景 | 全部用户方式及提供方供应商阶段 | 每参考流 | 有限正寿命R累计守恒，不按每转运一台新车设备 |
| cp_assets_support | p_support | workstation | 实体及分配历史 | 资产标识配置容量，实际供应商R单位功能阶段，采购在用期初本期报废分开，制造维护更换寿命终结范围，逐组件有据同单位队列寿命驱动如km发动机飞行小时循环或服务备用小时，所有用户期间累计剩余份额，闲置备份提前报废责任，原生服务或展开生命周期路径 | 匹配实际方式配置，由有据寿命历史及无重叠受益对象推导制造当量，不加异类驱动单位，完整模块组件阶段不重复。仅采集 p_support 适用字段。以原始记录标识关联跨过程台账，每笔数量只计一次。 | Item(s)；原生驱动单位 | 每资产事件及分配期 | 实际全寿命或带核对的披露情景 | 全部用户方式及提供方供应商阶段 | 每参考流 | 有限正寿命R累计守恒，不按每转运一台新车设备 |
| cp_support | p_support | 站点调度公用工程语音 | 表计范围供应商记录 | 实际交流kWh计量点期间，归属备用及充电重叠，水m3，语音接通秒原生供应商范围，区域m2起止秒供应商年约定全寿命面积时间，实际R单位功能容量阶段，原始已归属每参考流状态及全部用户物理驱动 | 分表拆分站点调度维护区，追溯原生R全寿命边界并防重复自有设备推进公用工程 | 原生单位 | 表计间隔及实际服务期 | 完整实际备用支持及寿命后续 | 全部实际支持受益对象含低无需求 | 每参考流 | 空驶备用不记零，有限正原生参考，全部用户闭合 |
| cp_cooling | p_support | 实际制冷剂耗用释放 | 外供批次储存安装充注账 | 物质系统期间，含回收气的实际储存S_open/S_close，实际安装C_open/C_close并另记额定容量，P_new采购及T_in设备其他充注，互斥外部O_return/O_export/O_other及核实边界内D_inside，内部回收再充注，未用外供来源B_ext_open/B_ext_close/U_return/U_transfer_out，实际领用损失受益对象，初装制造商重叠 | 闭合完整实际储存充注平衡及独立外供批次耗用，无有据桥接不得将额定容量当实际充注，缺失负或无法解释残差审查 | kg | 每次补充回收安装及期间 | 同系统及匹配患者支持受益对象 | 仅实际R134a，其他气体另列 | 每参考流 | 保留未来库存，内部回收非新采购，无补充量因子或默认GWP |
| cp_waste | p_waste | 各分类废物废水 | 称量及实际处理接收 | 任务区域材料危害毛皮净kg或m3，实际持有方日期去向处理R原生范围，接收设施重叠，废水水质及直接排放区别，数量状态 | 分类称量核对运输处理接收，接收方已含处理不再加，直接基本污染物分开 | kg；m3 | 每次收集排放 | 实际队列含归属下游后续 | 全部实际责任内路径 | 每参考流 | 实际路线危害，无笼统废物比例，未知不记零 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_state | 所有清单行 | 仅原始共享原生池B：A_j = B × w_j/W，w_j有限且 >= 0，W = sum(w_j)有限且 > 0，sum(A_j)=B。直接或已归属A不再分份额。队列总量I=A/Q仅一次，Q有限正；已每参考流I不再除。异类单位分开，字面transfer_output=1 Item(s)。 | B; w_j; W; A; Q; cp_mission | 每参考流原生数量 | ghg-product-2011 |
| calc_formulation | glove; hypochlorite | 液体制剂：m_form_kg = V_L × rho_kg_per_L，或先用V_L = n × v_container_L。计数干产品：m_form_kg = n × m_unit_kg；也可直接称毛重减皮重。采用实际制剂及批次的密度、装量或单件质量，保留明确单位换算及供应商证据；n和V_L为有限非负值，密度及单件质量为有限正值。有效成分换算为m_active_kg = c × m_form_kg，其中有据质量分数0 <= c <= 1；反向m_form_kg = m_active_kg / c要求c > 0且为同一制剂。体积浓度须有其有量纲桥接，不得假定为质量分数。排除容器包装质量。在同一提供方库存边界，m_consumed = stock_open + receipts_including_transfers_in - stock_close - returns_and_transfers_out；外部收发类别互不重叠。其已含给药及弃置制剂，应核对这些组件而不再次叠加废弃量。由给药加弃置记录重建仅可作为替代完整路线，不作为额外投入。全部库存及转移项采用同一制剂kg。所得归属kg只除以Q一次。 | cp_materials; cp_materials_support; n; V_L; rho_kg_per_L; v_container_L; m_unit_kg; c | 每参考流制剂或产品kg | ghg-product-2011 |
| calc_gas_volume | oxygen | m_species_kg = V_m3 × rho_kg_per_m3(T_K, P_abs, composition)，气体密度须对应相同实际或声明参考温度、绝对压力、相态、含湿量及组成。若采用混合气密度，须再乘有据物质质量分数。记录体积单位换算、密度来源及表计参考条件；T_K、P_abs和密度为有限正值，体积及分数为有限非负值，各分数与完整混合物核对。不得将标准体积密度用于未校正实际体积，也不得将液体制剂密度用于气体体积。归属kg仅除以Q一次。 | cp_materials; 体积; 温度; 绝对压力; 组成; 密度 | 每参考流物质kg | ghg-product-2011 |
| calc_building | building | A_service_m2year = sum(area_m2 × elapsed_seconds / seconds_per_supplier_year)，覆盖互不重叠的明确诊疗支持区域及期间，含归属备用。面积及时长为有限非负值；seconds_per_supplier_year为有限正的供应商声明时间约定。同一面积时间维度的供应商参考R_m2year须为有限正值，并覆盖按有据全寿命服务分母分摊的明确建筑建造、维护及寿命终结。缩放 = A_service_m2year / R_m2year；服务数量只除以Q一次。不得逐年收取完整建筑建造负荷。按一栋建筑、一年或其他维度引用的供应商数据，须先有单独证实的面积及寿命桥接。记录并剔除已在其他处计量的供应商内含公用工程。 | cp_support; 区域面积; 时间戳; seconds_per_supplier_year; R_m2year; 全寿命面积时间分母 | 每参考流m2 year；无量纲供应商缩放 | ghg-product-2011 |
| calc_combustion | combustion_co2 | 仅使用 calc_fuel 核对后的实际燃烧量，m_fuel_kg = burned_kg，E_fuel_MJ 仅表示对应燃烧能量。库存净耗量不得直接代入燃烧因子。逐燃料选一种有据路线。碳路线：按能量计量燃料时，m_fuel_kg = E_fuel_MJ / NCV_MJ_per_kg，采用匹配低位热值及含湿基准；按质量计量时直接采用实测燃料质量。m_CO2_kg = m_fuel_kg × c_fossil_C_kg_per_kg × oxidation_fraction × (molar_mass_CO2 / molar_mass_C)。也可采用已验证适用的EF_kgCO2_per_MJ × E_fuel_MJ，或EF_kgCO2_per_kg × m_fuel_kg，保持原生基准匹配。替代路线不得相加。燃料量及因子为有限非负值，NCV及摩尔质量为有限正值，两摩尔质量采用相同质量每摩尔单位，化石碳与氧化分数位于零至一。保留组成或因子来源、技术、地理年份、捕集边界及不确定性；不提供默认碳分数或因子。碳路线所得生成CO2减去核实捕集外运或滞留CO2，才得到大气释放；若因子已含捕集净释放，不得再次扣减。捕集去向及负或无法解释平衡须核对。生物源CO2另列，并避免上游供应商燃烧重复。实际自营燃烧kg池分配后只除以Q一次。 | cp_operation; 实际燃烧燃料质量或对应能量; NCV; 化石碳; 氧化; 摩尔质量或适用因子 | 每参考流化石源CO2 kg | ghg-product-2011 |
| calc_r134a | r134a_input; r134a_air | 对储存S及安装系统充注C采用同一闭合边界及期间，全部以kg记录。E_R134a = S_open + C_open + P_new + T_in - S_close - C_close - O_return - O_export - O_other - D_inside。P_new为外购游离制冷剂；T_in为其他外部流入，含随设备入场的充注量。外部流出O_return、O_export及O_other为互斥发运类别；回收外运只计一次。D_inside仅为边界内已核实销毁或转化；外运后在外部销毁的气体只列一次外部流出，不得再次扣减D_inside。储存向设备补充及设备回收至场内储存均为内部转移，既不是P_new也不是外部流出。新安装充注留在C_close；场内保留回收气留在S_close。安装、更换及退役采用相同条款记录。全部质量为有限非负值；缺项、负残差或任何无法解释的残差须审查，不得截为零或仅从补充量推断泄漏。仅将已核对且有佐证的大气释放一次分配给明确受益对象后除以Q。对独立r134a_input上游数量，采用外供来源批次耗用桥接：B_ext_used_kg = B_ext_open_kg + P_new_kg - B_ext_close_kg - U_return_kg - U_transfer_out_kg。B_ext_open和B_ext_close为可供未来领用的未使用外供批次库存，与内部回收制冷剂分别识别。U_return及U_transfer_out为互不重叠的未用退回及外转，不得已在B_ext_close中重复扣除。内部回收与再充注不形成新采购，绝不计入P_new。按批次标识及库存流动与实体S+C账核对，但不得用此耗用桥接替代释放平衡。仅将所得本期外供耗用（含归属损失）分配给同系统、同期间的受益对象，再只除以Q一次；仍在库的采购量归属未来耗用，不归本期患者转运队列。缺失、负或无法解释的批次残差须审查。设备或建筑供应商清单已含初装充注制造负荷时，本投入剔除该重叠上游负荷，同时保留完整实体批次及S+C数量账；若初装制造单独建模，按有据资本寿命只分配一次。 | cp_cooling; S_open; C_open; P_new; T_in; S_close; C_close; 互斥外部流出; D_inside; 资产及维护账  B_ext_open_kg; P_new_kg; B_ext_close_kg; U_return_kg; U_transfer_out_kg | 分别为每参考流外供耗用kg与核实大气释放kg | ghg-product-2011; epa-fugitive-2020 |
| calc_distance | transfer_output | Q计唯一患者转运标识，不计路段或车辆任务。实际路段l距离d_l km、患者占用n_l时，vehicle_km = sum(全部d_l)，loaded_vehicle_km = sum(n_l>0的d_l)，empty_vehicle_km = sum(n_l=0的d_l)，patient_km = sum(n_l × d_l)，按各实际患者轨迹计算。医护陪同不计n_l。记录各患者上下客路段实际端点，陆水空路线度量及时长循环保持分开。患者km车辆km和Q为描述或经实际桥接的原生供应商基准，不作通用换算。 | cp_mission; 实际d_l; n_l; 患者路段关联 | 分开的患者km车辆km及转运数 | ghg-product-2011 |
| calc_fuel | diesel; gasoline; jet_kerosene; avgas | 逐匹配燃料牌号，耗用kg = 外供来源未用储存车载期初总kg + 外部收货kg - 未用储存车载期末总kg - 互斥未用退回外转kg。内部油箱加注不是新收货。液体体积换算kg = volume_L × 有据同燃料density_kg_per_L，标明温度且密度有限正。保留方式阶段牌号全部车载站点库存及静止怠速，不按距离推定耗用。缺失负或无法解释残差审查而不记零。实际耗用只归属一次，再按数量状态处理。 同牌号、同期间、同边界内，consumed_kg = burned_kg + noncombustion_loss_kg。供应负担按全部耗用量计。按实测燃烧量或经核实的耗用量扣除有据的互斥非燃烧损耗求 burned_kg，已在燃烧端计量时不再扣减。泄漏、溢洒及放空按实际回收、处理或释放去向另记一次。各项须有限非负，证据不足或不闭合时暂停推算并复核。 | cp_operation; 库存; 体积; 密度; 外部流; 实际燃烧量; 非燃烧损耗及去向 | 每参考流燃料kg | ghg-product-2011 |
| calc_energy | propulsion_electricity; support_electricity | 实测匹配交流kWh ×3.6 = MJ。支持电力为具自身归属的实际直接或共享交流耗用。推进保留未耗储能的可追溯上游交流当量能源库存：consumed_AC_equivalent = opening_AC_equivalent_stock + actual_AC_charging_receipts - closing_unused_AC_equivalent_stock - disjoint_external_energy_transfers。其为归属上游交流当量会计库存，不是实体电池MJ，随关联充电批次携带有据实际充电损失。仅有直流读数时，须先匹配可用电池期初末状态及有据充电损失换算桥接，才能选择交流流；不假定单位效率或kWh每公里。未知换算及负或无法解释残差审查。未来未用充电不全属本期转运耗用。剔除充电支持重叠，仅队列数量归一化一次。 | cp_operation; cp_support; 交流表计; 匹配充电损失库存记录 | 每参考流分开的耗用MJ | ghg-product-2011 |
| calc_assets | road_vehicle; water_vehicle; helicopter; fixed_wing; stretcher; defibrillator; workstation | 逐实际资产a及组件，f_a = u_a_cohort / u_a_lifetime，采用同一经验证驱动定义单位，寿命有限正、队列驱动有限非负。制造当量项数量 = f_a × 1项实体资产，这不假定供应商R=1。向量缩放前匹配方式配置及实际供应商原生R。有据时驱动可为km发动机飞行小时循环或服务备用时间，但不加异类单位定义。实体采购在用期初资产报废与制造当量分开。完整制造维护寿命终结或互斥阶段只分一次，保留所有用户期间累计剩余份额、备用更换提前报废责任。 制造当量项分数是已归属队列量。除以Q可得每次转运项数量，或先按匹配R缩放队列供应清单，再对该清单除以Q一次。已按每次转运计量的投入走每参考流路径，不再除。 | cp_assets; cp_assets_care; cp_assets_support; 资产标识; 实际u_a_cohort及u_a_lifetime; 原生R | 每参考流制造当量项分数 | ghg-product-2011 |
| calc_supplier | subcontract; all actual supplier components | 要求实际有限正R_native，匹配原生数量单位及功能患者任务容量临床范围生命周期阶段。相同项维度不使一次车辆任务等于一次患者转运。队列路径：供应商向量 × A_native/R_native，再仅 /Q一次。已每参考流路径：向量 × I_native/R_native，不再 /Q。两路径互斥。供应商车辆km患者km时间量仅由实际兼容任务路段记录推出，不按通用载客比换算。完整外购模块与重复自营燃料资产人员临床支持阶段互斥。 | cp_mission; cp_assets; cp_assets_care; cp_assets_support; cp_support; 实际原生R范围 | 语义原生匹配供应商无量纲乘数 | ghg-product-2011 |
| calc_voice | voice | 实际接通分钟 = 秒/60，时间有限非负，采用实际匹配供应商分钟R及责任，通话数不是Q，时长不推出通用无线电数据设备能耗。 | cp_support; 实际秒数; 原生R | 每参考流min | ghg-product-2011 |

操作公式为声明前景控制，不是临床处方、车队寿命或行业因子。原生R、适用密度、时间寿命驱动分母及Q须有限正。资产保留独立实体及分配账，累计受益对象期间份额不得超过1，实际完整寿命结账所有用户备用损失提前报废份额合计1。预测寿命为披露情景，保留剩余份额并核对；寿命未知不强设1或零。已归属每参考流量不再分份额或归一化。

EPA质量平衡指导区分储存制冷剂、取得发出和运行设备容量变化。本PCR不假定其额定满充容量等于实测安装充注，采用实际库存充注记录或有据带不确定性桥接。此处更明确的实际充注批次及边界内销毁控制为声明操作选择。不用该来源采购气体捷径、默认泄漏因子或GWP表作为清单默认值。

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_scope | 完整服务类别 | 实际救护患者运输功能方式，不按急救标签车辆外观普通乘客或纯救援，明确人员设备有无。 | un-cpc-2025; cp_mission |
| dq_patient | 患者任务账 | 唯一轨迹实际端点时间载荷，部分中止无运输状态及患者医护陪同人数区别，无公里任务等价。 | cp_mission; who-ambulance-2025 |
| dq_phases | 全部贡献 | 全部空驶返程调位调度怠速备用失败资源按责任保留，不向各患者重复分配整个池。 | cp_mission; cp_operation; ghg-product-2011 |
| dq_native | 全部清单供应商 | 实际原生量及匹配R功能容量阶段、耗用库存、交流直流计量点及寿命历史；适用方式特定投入排放未知为缺项，不是零或通用代理。 | cp_operation; cp_assets; cp_assets_care; cp_assets_support; cp_support; cp_cooling |
| dq_public | 发布数据集 | 披露地理年份方式需求支持组成、供应商代理缺项、未解决身份及不确定性；公开记录汇总敏感患者端点，保留受限实际证据。 | cp_mission; ghg-product-2011 |

## 9. 校验规则

要求唯一transfer_output，声明功能方式支持容量需求层内Q有限正。核对实际患者轨迹终点范围，不按电话车辆路段医护或转诊数计。不对Q=0备用期归一化，也不删除中止空驶等待负荷。患者km车辆km时长容量及转运单位分开，任何供应商基准须实际桥接。

各卡须为原子交换，核对实际外供耗用而非收货、交流供给与直流未用充电区别、正确原始已归属每参考流状态及单次分配归一化。保留完整车辆临床信息站点寿命历史及实际制冷储存充注平衡，匹配供应商R阶段，不叠加完整模块和重复自营运营，不假定接收医院输出在救护核心内。补实际未列流，保留适用数据缺失及未核实身份。目标检查通过不是临床运营合规科学或方法学批准。来源：`un-cpc-2025`；`who-ambulance-2025`；`ghg-product-2011`；`epa-fugitive-2020`；`who-waste-2024`。

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 兼容患者转运功能方式实际路线时间临床支持容量内的救护服务LCA。 |
| allowed_use | 完整任务及所有用户支持边界和语义匹配供应商参考的实际原生量，明确方式分层比较。 |
| excluded_use | 临床运营授权，按不匹配次或患者km均值排名方式，假定零空驶备用或通用载客临床需求。 |
| required_metadata | 全部限定Q、实际患者路段阶段数量、支持备用分配、供应商原生R范围、燃料充电资产历史地理年份。 |
| required_quality_disclosure | 部分中止无运输范围、不匹配方式投入、数量身份缺失、未来库存、供应商寿命临床支持及分配不确定性。 |
| update_trigger | 任务方式容量临床支持组成、路线备用、车队能源充电、供应商资产寿命制冷废物或已核实来源变化。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-2025 | official_guidance | UNSD, CPC 3.0 Explanatory Notes, 30 June 2025, PDF 359–363, 376, 506–508; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整救护类别及普通客运救援临床边界，按实际功能评估各方式适用，不提供运输强度因子。 |
| who-ambulance-2025 | official_guidance | WHO, Prehospital emergency care – operational guidance for ambulance systems (2025), ISBN 9789240114067, PDF 42–44, 51–52, 67–68, 72, 100–101, 117, 121–122, 125–126 (printed 28–30, 37–38, 53–54, 58, 86–87, 103, 107–108, 111–112); https://www.who.int/publications/i/item/9789240114067 | 仅实际陆空水救护调度临床交接卫生资源背景，急救系统人员设备标准不覆盖更广CPC范围，不采用临床剂量最低人员或实测清单率。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapters 6–9, printed 28–29, 36, 42, 62–63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 通用功能生命周期数据分配，患者车辆阶段库存充电寿命公式为声明控制，不是实证救护因子。 |
| epa-fugitive-2020 | official_guidance | US EPA, Greenhouse Gas Inventory Guidance: Direct Fugitive Emissions from Refrigeration, Air Conditioning, Fire Suppression, and Industrial Gases(December 2020), PDF 11–12, 15 (printed 8–9, 12); https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 储存制冷剂取得发出设备容量质量平衡结构，实际充注批次控制另行声明，不采用默认采购气体泄漏GWP数值。 |
| who-waste-2024 | official_guidance | WHO,Health-care waste, 24 October 2024, Types of waste and Environmental and climate impact; https://www.who.int/news-room/fact-sheets/detail/health-care-waste | 危害分类实际处理背景，不采用全球比例或医院床日率。 |
