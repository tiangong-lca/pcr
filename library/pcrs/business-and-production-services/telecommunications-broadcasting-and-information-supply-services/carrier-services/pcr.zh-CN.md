---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.carrier-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 电信运营商间承载服务

## 1. 范围与适用性

本PCR跨运营商和品牌覆盖电信批发承载服务：通过有线或无线设施为其他电信服务提供商发起、终接或转接国内及国际呼叫；互联、结算服务；从其他运营商本地网络或公用电话发起呼叫；专用电路；以及包括电杆附挂在内的共用设施。收费描述交易，但货币不是物理产出。ISP之间互联网流量的对等互联或转接属于互联网骨干服务，予以排除；同时排除零售固定/移动订阅、内容托管、广播节目及快递运输。官方类别边界见`unsd-cpc30-carrier`。

保留呼叫承载、专用电路容量、共享物理设施占用三个独立服务层。研究选择其中一个服务层及一个明确的年度合同；其他服务层单独报告，三者不可视为可互换单位。呼叫承载须区分发起、转接和终接段，保留电路/分组交换、有线/无线技术差异。专线承载数据不自动成为ISP间互联网转接。无直接耗电的被动电杆附挂仍有基础设施及维护负荷。本PCR不指定某品牌设备、通用每分钟耗电量或排放因子。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.carrier-services |
| classification_refs | CPC 3.0 84110 Carrier services；分类仅作语义背景，不表示映射已获批准 |
| covered_products | 运营商间呼叫发起、转接、终接；互联；专用电路；电杆附挂等共享设施占用 |
| excluded_products | ISP之间互联网骨干对等互联/转接；零售订阅；内容托管；广播节目；包裹运输 |
| representative_product | 在一个服务层内明确定义的一份年度批发承载服务合同 |
| production_route | 通过有线或无线网络进行主动交换/传输；专线容量预留；被动共享基础设施占用 |
| market_state | 按服务协议在明确分界点之间交付的运营中批发服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向其他运营商提供已声明的批发呼叫承载、专线或共享设施服务 |
| How much | 一份年度服务合同，包含实测且明确声明的物理服务组合；不得混合不同合同 |
| How well | 声明端点、技术、可用性、容量、呼叫接通/质量及适用于该服务层的保护配置 |
| How long or cycle | 明确的连续十二个月服务期；声明起止日期和中断 |
| reference_flow_link | carrier_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 年度电信运营商间承载服务合同 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 服务层；提供方/接收方网络边界；发起/转接/终接责任；端点和地理范围；有线/无线及交换技术；期间；呼叫服务已接通分钟数；专线预留带宽和电路小时；共享设施附挂数量、占用容量/空间、杆距和占用小时；服务水平协议及中断；冗余；分配模型；上游服务纳入范围 |

参考对象是实际合同年度服务组合，不代表供应商间等规模的抽象合同。即使采用固定收费，也必须声明物理数量。通话分钟以已接通流量计，尝试呼叫、信令和失败呼叫的能耗仍计入网络负荷。电路小时和附挂小时包括预留但空闲的可用时段。可派生每接通分钟、给定带宽下每电路小时或给定几何条件下每附挂小时强度，但必须保留全部限定信息。年度服务使用和真实场景遵循`itu-l1410-2024`第7.2.2.3–7.2.2.4条。年度服务产品流UUID仍未解决。已核实的计数属性和单位组采用参考单位Item(s)，系数为1；本PCR统一用item作标准化单位别名。可计数性不表示服务流身份已确认，也不表示不同合同可比较。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| annual_reference | 参考产品 | 物品数量 | item | 一个参考流为一份明确的年度合同服务组合；所有清单数量均按每参考流计。保留独立物理分母，不得相互转换分钟、带宽小时和附挂小时。 |
| traffic_accounting | 呼叫承载及专线服务 | 时间 | min; h | 已接通秒数除以60得分钟；按实际预留小时计容量时间。声明单向/双向计数及分界点，不得将同一呼叫进出网络重复计为两份产出。 |
| electrical_conversion | electricity_lv, electricity_mv | 能量 | MJ | 按购入供电计量点记录电量，千瓦时乘3.6转换为兆焦。UPS及冷却损耗只计一次；全站电表不得再乘设施开销系数。 |
| asset_service_life | 基础设施行 | 物品数量；长度；质量 | item; m; kg | 按各类资产在役数量及有依据的使用寿命计算；年度消耗当量不表示每年实物替换。分别保留寿命及利用率不确定性。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 年度服务所依托的合同网络交接点及物理基础设施组合，包含购入能源/材料和边界独立的上游运营商服务段 |
| starting_condition_role | 在运营商交接点声明建模截面，不表示网络资产或购入转接服务没有上游负荷 |
| product_classification_scope | 上述批发承载服务；排除ISP互联网骨干服务 |
| recursive_input_rule | 同类购入呼叫转接作为交接点独立输入，链接供应商数据集并在该处终止递归，不再展开其已包含网络；不得把缺失供应商数据设为零。 |
| upstream_dataset_requirement | 地理、时间及技术匹配的能源和材料供应、资产制造/运输与寿命终止处理及合同上游转接；须有边界及分配来源 |
| disclosure | 交接点、自有/租赁资产、上游服务段、主动/被动服务层、生命周期阶段、寿命假设、开销计量边界、分配池和截断 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_lifecycle | 纳入服务应承担的网络及配套设备制造、运输、运行、维护和寿命终止，包括实际使用的交换/控制、传输、线缆/管道/电杆以及供电/冷却系统。线路使用无线接入、微波、卫星或海缆资产时必须纳入。下列微波设备及购入卫星转发器容量是明确的路线分支；为其他每项实际资产建立独立原子交换及供应商清单。 | itu-l1410-2024 |
| boundary_support | 纳入网络管理、信令、服务开通、结算/计费及可归属的软件开发、数据中心运行、办公和服务出行。购入云/数据中心服务与其组成电力不得重计。可选的数据中心建筑施工须明确披露，若重要须做敏感性分析。 | itu-l1410-2024 |
| boundary_cuts | 按质量、能源、环境重要性及累积影响评估生命周期活动及各项遗漏。数据缺失或被动运行不证明制造、维护及处置负荷可忽略。批发交接点以外的终端手机和零售活动予以排除并报告。 | itu-l1410-2024; unsd-cpc30-carrier |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| network | 承载服务运行 | required | 所有服务层，各物理交换按实际存在条件纳入 | 服务产出、供电、冷却和购入转接 | 1 item年度合同 |
| infrastructure | 网络基础设施供应及退役 | required | 应归属服务的在役资产，包括被动共用设施 | 年度化资产制造及寿命终止 | 每参考流 |
| support | 承载服务管理及维护 | required | 支持服务的开通、网络控制、计费、软件和现场作业 | 应归属的支持负荷 | 每参考流 |

### 过程：承载服务运行（`network`）

#### 输入

##### 产品流

###### 低压电网电力（`electricity_lv`）

计算规则：`normalize_service`.

仅用于低于1千伏的购入终端供电；按互不重叠的计量池记录交换、传输、冷却、UPS及待机用电。供电地理、年度、消费组合及终端交付边界须匹配实际场址；所选身份已含中压至低压变压及末端配电损耗，不得重复叠加。该身份不提供通用排放因子。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值 / MJ
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity_lv)
  - 上限：max(H_electricity_lv)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity_lv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 中压电网电力（`electricity_mv`）

计算规则：`normalize_service`.

以中压购电时纳入；不得又在electricity_lv中计入同一购电量。

- 选定流：中压交流电网电力
- 流属性/单位：能量 / MJ
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity_mv)
  - 上限：max(H_electricity_mv)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity_mv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 备用发电机燃料（`diesel`）

计算规则：`normalize_service`.

纳入备用测试及断电发电实测用量；购入燃料数据不得包含本过程已另列的燃烧清单。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel)
  - 上限：max(H_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却补水（`cooling_water`）

计算规则：`normalize_service`.

仅水冷设施纳入，保留水源及排水去向。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却制冷剂补充（`refrigerant`）

计算规则：`normalize_service`.

仅充注R410A的设备适用；其他实际制冷剂另建具体行。采购量不自动等于排放量。

- 选定流：R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`

###### 购入卫星转发器容量（`satellite_capacity`）

计算规则：`satellite_capacity_quantity`; `normalize_service`。

承载服务段使用卫星容量时必须纳入，声明轨道、波束、频段、预留带宽、可用性及保护配置。购入服务供应商清单须含应归属的卫星制造及集成、运输及发射/运载器分配、地面站/控制设施制造及运行、站点能源及寿命终止/处置假设。不得重复加入供应商已包含的地面能源/资产或购入呼叫转接。缺失发射或地面数据须明确边界不完整并继续采集。保留高空排放及再入影响覆盖局限，不得宣称已完整表征。

- 选定流：卫星转发器容量服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_satellite`
- 来源：`itu-l1410-2024`; `arcep-ict-gap-2023`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_capacity)
  - 上限：max(H_satellite_capacity)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_capacity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入上游呼叫转接（`upstream_transit`）

计算规则：`normalize_service`.

仅以已接通分钟记录外购服务段并声明各交接点，保留供应商边界。

- 选定流：批发电话呼叫转接服务
- 流属性/单位：时间 / min
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_service`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 交付年度服务（`carrier_service`）

唯一定量参考产出为恰好1 item年度合同；实际分钟、容量时间或占用时间是限定记录，不是可互换共产品。

- 选定流：年度电信运营商间承载服务合同
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_service`
- 来源：`itu-l1410-2024`

##### 废物流

###### 冷却排污水（`cooling_effluent`）

计算规则：`normalize_service`.

排至处理设施时记录实测排污水及处理供应商，不得视为基本水排放。

- 选定流：冷却塔排污废水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_effluent)
  - 上限：max(H_cooling_effluent)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_effluent
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 发电机二氧化碳（`generator_co2`）

计算规则：`normalize_service`; `combustion_species`.

仅针对发电机柴油进行物种特定燃烧计算；不在此重复列电网发电排放。

- 选定流：化石二氧化碳，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_generator_co2)
  - 上限：max(H_generator_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 generator_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 发电机氮氧化物（`generator_nox`）

计算规则：`normalize_service`; `combustion_species`.

采用发动机及负载匹配的氮氧化物实测值或有记录因子，保留以二氧化氮计的基准。

- 选定流：氮氧化物，以二氧化氮计，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`

###### 发电机细颗粒物（`generator_pm`）

计算规则：`normalize_service`; `combustion_species`.

与氮氧化物及二氧化碳分列，采用发动机/治理措施匹配的因子或实测值。

- 选定流：小于2.5微米颗粒物，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_generator_pm)
  - 上限：max(H_generator_pm)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 generator_pm
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 二氟甲烷泄漏（`r32_air`）

计算规则：`normalize_service`; `leakage_species`.

按实测R410A泄漏及有记录的实际组分比例计算物种质量；不得把二氧化碳当量作为基本质量流。

- 选定流：二氟甲烷（HFC-32），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r32_air)
  - 上限：max(H_r32_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r32_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 五氟乙烷泄漏（`r125_air`）

计算规则：`normalize_service`; `leakage_species`.

根据同一已核实泄漏平衡，与HFC-32分开计算。

- 选定流：五氟乙烷（HFC-125），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`

### 过程：网络基础设施供应及退役（`infrastructure`）

#### 输入

##### 产品流

###### 交换设备制造当量（`switch_asset`）

计算规则：`normalize_service`; `asset_consumption`.

纳入交换路线资产；供应商制造/运输清单须排除使用电力。

- 选定流：电信网络交换机
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_switch_asset)
  - 上限：max(H_switch_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 switch_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 微波收发设备制造当量（`microwave_asset`）

计算规则：`asset_consumption`; `normalize_service`。

微波路线必须纳入，记录无线频率、容量、保护配置、塔架/天线支撑及自有场址电力。采用仅含制造/运输的供应商设备数据，未包含的天线/塔架资产另计。

- 选定流：点对点微波无线收发机
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_microwave_asset)
  - 上限：max(H_microwave_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 microwave_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光缆制造当量（`fibre_asset`）

计算规则：`normalize_service`; `asset_consumption`.

纳入实际使用的线路长度、光缆规格及共享程度；暗纤或专线保留容量预留负荷。

- 选定流：光纤电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 木制电杆制造当量（`pole_asset`）

计算规则：`normalize_service`; `asset_consumption`.

仅木杆附挂适用，纳入应分摊的电杆供应及维护；混凝土杆或钢杆须另建具体流，不得以木杆代替。

- 选定流：防腐木制公用电杆
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 备用电池制造当量（`battery_asset`）

计算规则：`normalize_service`; `asset_consumption`.

仅铅酸备用储能适用，区分其他电池化学体系及更换寿命。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 退役交换机（`waste_switch`）

计算规则：`normalize_service`; `asset_consumption`.

采用与年度资产消耗相对应的预期寿命终止质量，或独立论证的稳态退役模型，不得两者并用。

- 选定流：废电信网络交换机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_switch)
  - 上限：max(H_waste_switch)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役微波收发机（`waste_microwave`）

计算规则：`asset_consumption`; `normalize_service`。

微波路线按年度设备件数当量乘实测千克/件计算退役质量，链接独立处理路线。

- 选定流：废微波无线收发机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_microwave)
  - 上限：max(H_waste_microwave)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_microwave
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役光缆（`waste_cable`）

计算规则：`normalize_service`; `asset_consumption`.

保留回收取出比例、每米质量和实际寿命终止路线；未取出光缆须明确建模。

- 选定流：废光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cable)
  - 上限：max(H_waste_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役木杆（`waste_pole`）

计算规则：`normalize_service`; `asset_consumption`.

保留防腐剂及危险废物分类，不自动计回收抵扣。

- 选定流：废防腐木制电杆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_pole)
  - 上限：max(H_waste_pole)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_pole
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役铅酸蓄电池（`waste_battery`）

计算规则：`normalize_service`; `asset_consumption`.

链接合规处理及收集路线；供应商资产数据已包含的寿命终止不得重复加入。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_battery)
  - 上限：max(H_waste_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：承载服务管理及维护（`support`）

#### 输入

##### 产品流

###### 支持活动用电（`support_power`）

计算规则：`normalize_service`.

纳入未包含于网络能耗池的低压开通、结算、软件开发及办公电量。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值 / MJ
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_power)
  - 上限：max(H_support_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 维护公路出行（`field_travel`）

计算规则：`normalize_service`.

实际维护/商务出行使用此车型时纳入；使用完整运输数据集，不再另计其燃料。

- 选定流：柴油乘用车客运服务
- 流属性/单位：运输 / person-km
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_field_travel)
  - 上限：max(H_field_travel)
  - 单位：person-km
  - 基准：每参考流，按 qa_matched_records 独立核对 field_travel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入云计算（`cloud_compute`）

计算规则：`normalize_service`.

仅购入管理/计费计算适用；披露虚拟CPU、内存及供应商边界。不再计入供应商电力或硬件。

- 选定流：虚拟机计算服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cloud_compute)
  - 上限：max(H_cloud_compute)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud_compute
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_disaggregate | 优先拆分可直接计量的设备/服务段和供应商服务，仅汇总互不重叠的年度负荷。分母须包含共享该负荷池的批发、零售流量、业主自用和全部其他用户。互联结算付款不是物理共产品。 | itu-l1410-2024 |
| allocation_active | 电路交换的共享控制/接入按活动服务时间分配；分组交换资源在负载依赖有依据时按承载流量分配。必要时拆出实测负载无关电力，按服务场景支持的可用/使用时间分配。共享传输资源按承载流量分配。失败呼叫、信令及空闲负荷保留在已核对的负荷池内，不得因低产出而消失。 | itu-l1410-2024 |
| allocation_capacity | 专线按合同可用期分配专属资产及预留容量，零流量仍须分摊。共用电杆按工程依据确定的占用空间或结构容量乘占用时间分配，覆盖业主及全部租户。声明限制性物理资源，把未分配的备用基础设施按一致方法分摊至各用户。这是已声明的前景分配实施方案，不是标准提供的数值因子；须检验另一物理驱动。 | itu-l1410-2024; unsd-cpc30-carrier |
| allocation_support | 按适合实际工作的实测订阅/用户数量或交易数分配共享服务支持，计费交易与传输流量分开。无法建立合理物理关系时，披露并论证按同年同一独立负荷池收入分配的经济后备方法，展示物理驱动敏感性。不得以价格为参考产出。 | itu-l1410-2024 |
| allocation_endoflife | 记录供应商回收分配、再生含量及处理边界，采用一致分配约定，对差异重要的替代约定做敏感性分析。资产数据已包含避免初生材料收益时不得另加抵扣。声明寿命终止包含于资产输入还是另以废物处理输出建模。 | itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | network | 交付服务及购入转接 | 合同与流量计数器 | 合同标识；服务层；端点；日期；呼叫段；接通秒；失败呼叫；带宽；电路预留小时；附挂数量/空间/负载；占用小时；可用性；上游段 | 核对合同、交换计数器、预留日志及设施占用台账；比较供需双方交接记录，避免进出重复计数；汇总计算：组装每参考流实际服务组合；分别保留分钟、带宽小时及占用小时 | item; s; min; Mbit/s; h; m | 连续计数，月结 | 相同完整十二个月 | 合同使用的所有节点及设施跨段 | 每参考流 | 签署合同；计数器配置；中断及结算核对 |
| cp_energy | network | 购入电力 | 经校准电表及电费单 | 场址；电压；计量边界；时间；千瓦时；UPS输出；冷却电表；发电机输出；服务分配驱动 | 全站账单与互不重叠的网络/冷却/UPS分表核对；缺测时才采用工程模型并标记；汇总计算：用normalize_service得到每参考流归属电量；千瓦时乘3.6得兆焦 | kWh; MJ | 分时测量，月结 | 相同完整十二个月 | 自有和租赁运行场址，各供电区分开 | 每参考流 | 校准；电表层级；账单核对；缺失比例 |
| cp_fuel | network | 备用柴油及各尾气物种 | 油罐及发电机记录 | 进油；期初/期末库存；密度；质量；运行时间/负载；机型；测试/停电划分；各污染物实测/因子及单位 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对油罐质量平衡与机组运行日志；分别获取匹配发动机/负载的二氧化碳、氮氧化物、细颗粒物因子或实测值；汇总计算：将燃料及各物种归属服务负荷池，再按每参考流计 按来源核对各股净排放与同边界总量。 | kg; h; kg pollutant/kg fuel | 每次进油及运行，年度平衡 | 相同完整十二个月 | 为合同运行场址供电的机组 | 每参考流 | 库存盘点；密度证明；机组测试/因子引用及不确定性 |
| cp_cooling | network | 水、制冷剂及废水 | 冷却计量与维修记录 | 进水；排污；蒸发；制冷剂身份；期初/期末设备和库存质量；外部采购和调拨；实际外运回收质量；内部充注/回收转移；组分质量比例；处理接收方 | 分别核对水平衡及制冷剂质量平衡；回收制冷剂与排放分开，检查维修事故；汇总计算：各归属量及各释放物种按每参考流计 | m3; kg | 月度计量及每次维修 | 相同完整十二个月 | 仅纳入场址的冷却系统 | 每参考流 | 电表/水表检查；维修单；制冷剂规格；废物转移单 |
| cp_assets | infrastructure | 各资产输入及退役流 | 资产台账及供应商清单 | 类型/型号；数量/长度/质量；安装日期；剩余及总寿命；实测附挂占用/工程容量；分配驱动；适用的千克/件或千克/米质量；按千克计资产保持千克；取出比例；制造/运输/寿命终止边界；处理路线 | 调查支撑资产并与地理信息/网络拓扑核对；获取厂家物料表或资产清单及寿命依据；按明确回收假设建立退役场景；汇总计算：对各具体资产及其独立寿命终止处理应用asset_consumption和normalize_service，按每参考流计 | item; m; kg; year; h | 年度台账，逐事件更新 | 相同年度服务期；寿命单独举证 | 自有/租赁交换机、光缆跨段、电杆、电池及其他所有实际支撑资产 | 每参考流 | 资产台账；工程图；寿命依据；供应商清单边界；处理证据 |
| cp_support | support | 用电、出行及购入计算 | 工时、账单及供应商数据 | 人员/工单；开通/计费/软件任务工时；低压千瓦时；出行方式/乘员数/人公里；虚拟机小时及虚拟CPU/内存；供应商边界；分配驱动 | 将服务工单与专用/共享支持活动核对，供应商计算与自有场址电表分开；汇总计算：优先直接归属工单，再分配共享支持，按每参考流报告 | kWh; person-km; h | 月度及每次现场访问 | 相同完整十二个月 | 网管中心、办公室、现场路线及合同云供应商 | 每参考流 | 任务抽样；出行票据；云账单/配置；边界核对 |
| cp_satellite | network | 购入卫星容量 | 供应商合同、预留记录及生命周期清单 | 轨道；波束；频段；带宽；预留小时；全部共享容量时间；冗余；供应商空间/发射/地面边界；寿命假设；供应商分配及表征缺口 | 核对转发器预留、账单及供应商各段清单；采用一致带宽配置，按satellite_capacity_quantity计算合同归属服务小时，再用normalize_service仅分配一次 | h; MHz; year | 月度及合同/星座变动时 | 与服务相同十二个月 | 各购入卫星服务段及供应商，包括声明的地面交接点 | 每参考流 | 合同；预留容量日志；供应商空间/发射/地面清单及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_service | 所有清单行 | 每个独立年度负荷池p中，f_p = w_contract,p / sum(w_all_users,p)；归属量等于负荷池数量乘f_p；将各归属量汇总至1 item年度合同。本合同直接记录的f_p为1。完整负荷池全部份额之和必须为1，物理驱动不同时另立负荷池。 | 年度数量；全部用户权重；cp_service；各行协议 | 每参考流清单数量 | itu-l1410-2024 |
| service_intensities | carrier_service | 呼叫强度为年度合同清单除以接通分钟；专线强度为年度合同清单除以给定带宽下的电路小时；共用设施强度为年度合同清单除以给定几何条件下的附挂小时。仅在实测分母为正时分别报告；零流量不取消容量预留服务或其年度清单。 | cp_service；年度清单；服务层 | 带限定信息的可选强度，绝不合并跨服务层因子 | itu-l1410-2024 |
| asset_consumption | switch_asset, fibre_asset, pole_asset, battery_asset, microwave_asset, waste_switch, waste_cable, waste_pole, waste_battery, waste_microwave | 先计算未分配的年度负荷池当量，等于在役数量乘评估年内在役时间比例，再除以有依据的总使用寿命年数。按件计设备和电杆用实测千克/件换算寿命终止千克；光缆米数用实测千克/米换算；本来以千克计的电池保持千克，不得再乘千克/件。应用有记录的处理/取出比例并核对所有去向及残留材料。完成这些步骤后仅对各独立年度池应用一次normalize_service，不在asset_consumption内乘分配份额。供应商资产数据须排除另行建模的使用及寿命终止阶段。 | cp_assets；资产量；寿命；分配权重；单位质量；处理比例 | 每参考流资产输入及独立寿命终止数量 | itu-l1410-2024 |
| combustion_species | generator_co2, generator_nox, generator_pm | 年度燃料质量等于期初库存加进油，减期末库存及非发电用途调出减燃前泄漏和报废量。各物种排放分别等于燃料质量乘有记录且发动机/负载匹配的物种因子，或采用年度实测物种总量，再应用normalize_service。保留质量/体积密度换算及污染物单位。因子须针对实际发电机获取，本PCR不提供默认值。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_fuel；物种实测或因子；服务分配 | 每参考流各空气排放质量 | itu-l1410-2024 |
| leakage_species | r32_air, r125_air | 采用同时覆盖设备充注及全部场内库存的单一边界：释放量等于期初总质量加外部接收，减期末总质量及外部输出（包括实际外运的回收制冷剂）。设备与场内库存之间的回收或充注是内部转移，相互抵消，不得再次扣除。计算释放前核对外部及内部转移记录。各物种质量等于经核实且非负的释放量乘实际有记录的组分比例，再按每参考流分配。负平衡必须调查，不得强制置零。 | cp_cooling；实际组分比例；服务分配 | 每参考流HFC-32及HFC-125独立质量 | itu-l1410-2024 |
| satellite_capacity_quantity | satellite_capacity | 在已声明且固定的带宽/波束配置内汇总预留转发器小时，不同配置分开。若供应商按兆赫小时计，则声明兆赫数乘预留小时，采用匹配的供应商容量时间分母，不得把不同带宽的一小时视为相等。单位容量服务数据已含的供应商分配不得再应用；normalize_service仅分配确实仍共享的合同负荷池。 | cp_satellite；带宽；预留小时；供应商声明单位 | 每参考流在指定带宽下的购入卫星服务 | itu-l1410-2024; arcep-ict-gap-2023 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_contract | 服务 | 补齐全部限定信息，保留流量模型、拓扑及分界点；各服务层及不同服务水平/容量分别给出结果。 | cp_service; unsd-cpc30-carrier; itu-l1410-2024 |
| dq_temporal | 全部记录 | 采用具有代表性且服务/能源计数器一致的完整十二个月；注明中断、缺测及外推。资产寿命具有明确来源及敏感性。 | cp_service; cp_energy; cp_assets |
| dq_completeness | 边界 | 将能源池及全部分配份额与完整总量核对；分别筛查全部实际硬件、无线/卫星/海缆路线资产、建筑、化学品和支持活动。每项实际物理流均新增独立具体行；示例清单不允许省略实际交换。 | 电表层级；供应商边界；ITU检查清单 |
| dq_unresolved | 流身份及模型数据 | 未解决的流/属性/单位组身份阻止交付身份完整的数据包。标记模型、因子、供应商代理数据和缺失生命周期阶段的不确定性，不得编造范围或将缺失视为零。 | 直接身份读取；供应商来源及不确定性记录 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validation_service | 要求一个明确服务层、一个年度参考产出及完整物理交付/服务水平限定信息。拒绝跨服务层汇总强度、货币功能单位及进出重复计数。 | unsd-cpc30-carrier; itu-l1410-2024 |
| validation_balance | 核对电力层级、燃料库存、水/制冷剂平衡、资产寿命和寿命终止比例及全部负荷池分配份额。调查负数与零分母，保留中断/空闲/测试负荷。 | itu-l1410-2024 |
| validation_boundary | 检查各购入上游服务段、资产清单及云服务生命周期阶段是否重叠。包括被动设施在内的所有截断均须明确证据；不自动给予回收抵扣或避免排放声明。 | itu-l1410-2024 |
| validation_identity | 在发布可用清单前，直接读取数据库核实UUID身份、参考属性、单位兼容性及双语名称。明确保留未解决的服务流身份。本候选PCR及机械检查均不构成科学审批。 | itu-l1410-2024 |
| validation_numeric | 所有实测/模型数量、权重、因子、寿命、比例及强度必须为有限数。数量及权重非负，寿命、分配权重总和及可选强度分母严格为正。在役年比例、分配、取出及处理比例在0至1之间且相互核对。拒绝非数值、无穷、库存推算负释放量、单位不一致及缺失分母；调查前保留明确错误或待审状态。 | itu-l1410-2024 |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | itu-l1410-2024 |
| verify_fuel_draw | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | itu-l1410-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型年度批发承载服务清单，完整声明服务层及物理组合 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 身份及方法审查后，用于相同承载服务、路线、服务水平、期间及容量的供应链建模 |
| excluded_use | 无限定的不同合同对比；通用零售电信因子；替代ISP互联网骨干；无独立后果型/比较研究的避免出行或避免碳排放声明 |
| required_metadata | 合同服务层及物理组合；端点；技术；交换类型；服务水平；实际日期；预留/流量场景；资产寿命；上游段；电力组合和电压；分配池及驱动；来源版本 |
| required_quality_disclosure | 一手数据覆盖；身份缺口；代理数据；负载/空闲分配；寿命；可选建筑范围；全部截断；供应商与寿命终止重叠检查；不确定性及敏感性 |
| update_trigger | 端点、容量、流量组合、服务水平/冗余、资产/寿命、供电组合或分配发生重大变化；新数据期或重要证据/身份缺口解决 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-carrier | official_guidance | 联合国统计司，CPC Version 3.0，子类84110，https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/84110 | 批发承载类别涵盖呼叫、专线及共用设施；排除ISP间互联网骨干流量 |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024)，Methodology for environmental life cycle assessments of information and communication technology goods, networks and services，https://www.itu.int/rec/T-REC-L.1410-202411-I/en ；第7.2.2.3–7.2.2.4、7.2.3.4–7.2.5、7.3.1–7.3.3.9条 | 年度服务及真实流量场景；完整网络/服务边界；数据质量；网络与服务分配；寿命终止。本PCR场址特定采集/计算实施方案是声明的前景协议，并非来源提供的数值因子。 |
| arcep-ict-gap-2023 | official_guidance | ARCEP技术专家委员会，Assessment of the environmental impact of the ICT sector: methodological gap analysis，2023年4月，https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf ，卫星系统章节 | 卫星供应商边界须包括空间、发射及地面段；完整供应商清单披露各段、寿命/容量分配及未解决影响覆盖。 |
