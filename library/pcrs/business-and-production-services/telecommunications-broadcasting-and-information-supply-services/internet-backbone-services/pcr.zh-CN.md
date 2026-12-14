---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.internet-backbone-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 互联网骨干服务

## 1. 范围与适用性

本PCR覆盖一个ISP为另一个ISP承载或交换互联网流量，包括IP转接、收费或无偿对等互联，以及实际ISP承载边界已确立的公共IXP、私有直连和远程对等互联。付款、ASN数量或一个BGP会话本身既不能定义服务，也不能决定物理负荷。免费对等互联仍使用电力、设备、互联及支持。`unsd-cpc3-2025`定义ISP间边界；`isoc-peering-overview`举例说明无偿交换，不排除收费互联或非IXP路径。

零售互联网接入、移动数据接入、客户专用私网、托管或应用交付、以及非互联网通用运营商传输均为不同最终产出。租赁光电路可作本服务投入，但不会因此成为互联网骨干产出。无须拥有物理设施，但须识别每个自有或采购段及其生命周期阶段。

主参考为一个明确限定的年度ISP服务。方向流量及容量、SLA、可达范围仍为功能描述的一部分；不能仅因均为一个服务年而平均异构合同或路径组合。每GB结果仅为同一期间的可选派生强度，且须有正值、可信、范围明确的流量；其不是另一主参考流，也不构成边际或避免影响声明。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.internet-backbone-services |
| classification_refs | CPC 3.0: 84210 |
| covered_products | 具有声明陆地、海缆、上游及互联边界的ISP间互联网转接或对等承载，可收费或无偿 |
| excluded_products | 零售或客户互联网接入；移动接入；客户专用私网最终产出；单独通用运营商电路；托管或应用 |
| representative_product | 一个限定明确的年度运营商侧ISP间骨干服务供给 |
| production_route | 公共、私有或远程互联、实际核心路由、陆地及条件海缆路径、采购上游转接容量、生命周期资产与运营支持 |
| market_state | 具有有据可达范围容量、性能及观测流量的实际已开通验收ISP间服务，不是费用或名义端口速率 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 跨声明运营商服务与规范交接计量平面，为另一个ISP提供互联网流量承载或交换 |
| How much | 1 Item(s)：一个指定年度ISP服务类别；披露实际D_AB与D_BA字节、所有交接及容量可达范围向量 |
| How well | 声明ISP角色及前缀可达策略、交接位置、地理路径组合、方向承诺及峰值容量、共享保护、合同SLA或明确尽力而为状态，并报告实际可用性、时延、丢包抖动及吞吐量 |
| How long or cycle | 一个指定连续年度；H_ref为实际UTC经过小时。验收供给预留时长与正常运行及流量活跃时长分开保留 |
| reference_flow_link | annual_backbone_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 年度ISP间互联网骨干供给服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | ISP关系角色；对等或转接及结算形式；规范交接方向映射；计量层及帧控制范围；年度H_ref与验收供给Q_c；D_AB/D_BA及流量覆盖；承诺峰值容量及保护；可达前缀范围；实际路径地理组合；要求及实际SLA或尽力而为状态；运营商侧或完整路径边界；供应阶段矩阵；资产日历寿命；闲置与可变分配 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_service | annual_backbone_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一件为一个明确限定年度服务，不是一个ASN、路由器、端口或BGP会话。可达范围、容量、SLA或路径画像实质不同时须拆分，不平均未限定数量。 |
| annual_time | 年度供给 | 时间 | h | 采用实际年度经过时间H_ref，不假定8760 h。Q_c=匹配类别c验收整体服务供给小时之和/H_ref。同一服务区间不能按交接端口或路径重复乘算。客户零流量可与已交付可用服务并存。 |
| traffic_measure | 方向参考流量 | 数据量 | octet | 固定A/B方向，每个合格传输仅有一个规范观测平面。D=D_AB+D_BA，为相异反向字节之和；不得取max(in,out)、端口速率或95分位账单。IF-MIB字节含成帧字符，不是应用有效载荷。任何比较换算前须明确实际计数器层及范围。 |
| electricity_unit | 电力卡片 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 记录使用点的kWh*3.6=MJ；流属性单位身份不确立电压、地理、供电结构或上游损耗。须另选匹配供电LCI。 |
| gb_conversion | 可选流量强度 | 数据量 | GB | 声明计量层的1GB=10^9字节，不是GiB、bit、码率或保证应用交付。D须正且有限，且与分子期间范围一致；D为零或未知时GB强度不可用，但年度资源不能删除。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一个已验收ISP间关系及年度服务配置，附物理段、交接及资源池映射 |
| starting_condition_role | 年度运营商侧承载能力及实际运行；既有资产仍贡献分配后生命周期负荷 |
| product_classification_scope | 一个ISP为另一个ISP承载互联网流量；与零售接入、私网及非互联网运营商投入区分 |
| recursive_input_rule | 在交接、可达容量时间或流量基准及生命周期阶段已知的有据供应模块停止递归上游转接，并保留上游LCI。供应范围未知为完整性缺口，不是零负荷 |
| upstream_dataset_requirement | 匹配电力燃料、陆地或海缆设备土建、部署船舶运输、维护退役；采购IP、容量或IXP模块披露覆盖物理阶段 |
| disclosure | 运营商段或完整路径、规范字节边界、实际路径组合、闲置保护、供应重叠、资产土建寿命末期范围及测量缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_isp_role | 适用性 | 核实实际ISP间承载与运行转发；相同物理功能的无偿或收费、公共或私有或远程安排均可适用。仅会话上线、ASN或账单不足。 | `unsd-cpc3-2025`; `isoc-peering-overview` |
| sb_lifecycle | 自有共享资源 | 纳入制造土建、部署运输、年度运行及待机保护、软件控制支持、修理更换及退役。非使用资产阶段与计量使用分开：完整供应资产包已含使用阶段电力燃料时应拆分或替代，不能两者相加。 | `itu-l1410-2024` |
| sb_route_supplier | 物理路径与供应模块 | 每个陆地或海缆段及阶段只映射一次。完整采购容量、转接或IXP模块替代其覆盖自有资产、电力与退役。不同供应、接口、容量、地理、保护或阶段类别须分别实例化，未限定电路小时不可相加。 | `itu-l1410-2024` |
| sb_submarine | 海缆路径 | 存在海缆时纳入实际湿段、中继器、登陆终端供电、敷设调遣及修理船舶与声明寿命末期。不预设每公里中继器数量、寿命或船舶因子。拆除回收与原位遗留为须有证据的不同情景；未知海洋阶段影响不自动为零。 | `itu-l1410-2024` |
| sb_byte_boundary | 运营商与路径拼接 | 运营商侧模块不是整个互联网路径或零售端点服务。完整路径须拼接不重叠运营商段，最终强度分母对共同传输流量只计一次。各设备可承担真实工作，但双端、核心跳点、镜像、LAG父成员或协议栈多层观测不能创造额外参考字节。 | `ietf-rfc2863-2000`; `itu-l1410-2024` |
| sb_extensions | 物理完整性 | 对未覆盖的实际光终端、其他缆管土建材料、货运、其他燃料制冷剂、处理废物及每种燃烧或其他基本排放，另设有支持的原子卡。不得虚构NOx、CO、颗粒物或海洋释放因子；实际流未表达则完整清单仍不完整。一般建筑排除须明确范围及敏感性。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| isp_handoff | ISP互联与交接 | required | 声明的公共、私有或远程互联；仅实际使用时纳入IXP投入 | 年度骨干服务模块 | 1 Item(s) |
| terrestrial_backbone | 陆地骨干传输 | required | 实际路由传输路径与采购上游模块；已覆盖自有阶段由供应模块替代 | 年度骨干服务模块 | 1 Item(s) |
| submarine_backbone | 海底骨干传输 | conditional | 仅所代表服务组合中的实际自有、应归属或采购海缆路径 | 年度骨干服务模块 | 1 Item(s) |
| network_support | 骨干控制与支持 | required | 实际路由控制、监测、软件、修理与运营支持活动 | 年度骨干服务模块 | 1 Item(s) |
| site_utilities | 冷却与备用公用工程 | conditional | 选定物理路径中实际使用的公用工程冷却备用技术 | 年度骨干服务模块 | 1 Item(s) |
| backbone_delivery | 年度骨干服务交付 | required | 一个声明的同质ISP服务类别及年度区间 | 年度骨干服务模块 | 1 Item(s) |

### 过程：ISP互联与交接（`isp_handoff`）

#### 输入

##### 产品流

###### 互联用电（`handoff_electricity`）

计量自有互联边界内边界接口与交换用电，包含闲置端口及保护。完整采购IXP或交叉连接模块已含电力时排除重复；使用点交流电身份须另连合格供电LCI。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_handoff_electricity)
  - 上限：max(H_handoff_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 handoff_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 边界路由器制造份额（`border_router`）

年化实际物理边界路由器存量及日历使用寿命；一个BGP会话或虚拟接口不是另一整台路由器。保留端口与保护硬件的服务或资源份额。

- 选定流：ISP边界路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采购IXP端口服务（`ixp_port`）

IXP提供转发端口或交换结构时，保留端口速率、共享、有效区间、地理及已含电力和资产。对等互联结算为零不代表基础设施负荷为零；一个采购端口本身不能确立所有对端流量。

- 选定流：互联网交换点交换端口服务
- 流属性/单位：时间 / h
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ixp_port)
  - 上限：max(H_ixp_port)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 ixp_port
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光纤交叉连接服务（`cross_connect`）

仅实际本地或远程互联交叉连接适用；声明双侧交接点、物理路径及生命周期阶段覆盖。完整连接供应模块替代其已含交叉连接，不再叠加一份。

- 选定流：光纤交叉连接服务
- 流属性/单位：时间 / h
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

### 过程：陆地骨干传输（`terrestrial_backbone`）

#### 输入

##### 产品流

###### 陆地骨干用电（`core_electricity`）

计量实际核心路由、陆地光传输及相应电源转换；核对总表与分表层级。同一分组经过其他设备时，各物理设备仍承担其实际处理工作；该工作不是额外参考流量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_core_electricity)
  - 上限：max(H_core_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 core_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 核心路由器制造份额（`core_router`）

采用型号与容量特定的物理存量、实际共享资源归属及含闲置停机保护的日历寿命。不得用虚拟路由表数量替代物理设备。

- 选定流：互联网骨干核心路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 陆地光线路终端制造份额（`land_line_terminal`）

仅所代表陆地节点实际使用完整骨干光线路终端时适用；采集物理型号数量、组件范围及自身日历寿命。其不同于可插拔光收发模块及供电设备。完整路由器、线路系统或采购传输模块已包含时以该范围替代，不能再加机框。运行功率留在相应站点电表。

- 选定流：陆地光线路终端设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_land_line_terminal)
  - 上限：max(H_land_line_terminal)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 land_line_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光收发模块制造份额（`optical_module`）

仅宿主路由器或光终端包未含实际可插拔模块时单列。保留光接口、数量及寿命；宿主电表已含模块功耗时不得再加。

- 选定流：光收发模块
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_optical_module)
  - 上限：max(H_optical_module)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 optical_module
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 陆地光缆制造份额（`land_fibre`）

对自有或明确应归属的陆地光纤，保留已装路由长度、光缆结构、纤芯数及日历寿命。供应波长或电路数据替代其已覆盖光缆存量及电力。

- 选定流：陆地通信光纤电缆
- 流属性/单位：长度 / m
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_land_fibre)
  - 上限：max(H_land_fibre)
  - 单位：m
  - 基准：每参考流，按 qa_matched_records 独立核对 land_fibre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 陆地混凝土管道份额（`land_duct`）

仅实际混凝土管道路由适用，采用已装质量及有据寿命。其他土建材料、电杆或塔须各设具体卡片并有实际建造安装证据。

- 选定流：预制混凝土电缆管道
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采购陆地运营商容量（`carrier_capacity`）

用于支撑IP承载的采购波长或电路，明确实际端点、方向容量、保护、小时及覆盖资产运行阶段。光传输为上游投入，本身不是ISP间互联网服务。

- 选定流：陆地光传输容量服务
- 流属性/单位：时间 / h
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 采购上游ISP转接（`upstream_transit`）

按交接、可达范围、容量、地理及实际供给小时界定上游ISP模块。供应方若按服务包或GB计量，连接本小时投入前须有功能匹配的核实换算；不得把通用转接费用乘成物理清单。

- 选定流：上游ISP互联网转接供给服务
- 流属性/单位：时间 / h
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_upstream_transit)
  - 上限：max(H_upstream_transit)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 upstream_transit
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 陆地光缆退役份额（`land_cable_waste`）

电缆上游数据未含退役时，采用该完整光缆结构实测或有证明的每米kg换算年度等效已装长度。保留实际处理及回收约定，不提供通用电缆密度。

- 选定流：废陆地通信光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_land_cable_waste)
  - 上限：max(H_land_cable_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 land_cable_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 路由器退役份额（`router_waste`）

仅制造类路由器包需要单列寿命末期时适用：采用相同日历存量及寿命基准、实测每台退役质量与型号特定处理证据，不再加第二份供应回收抵扣。

- 选定流：废电子网络路由器
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_router_waste)
  - 上限：max(H_router_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 router_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光模块退役份额（`optical_module_waste`）

单独建模时采用实测或有证明的每模块kg及相同模块日历寿命份额。完整宿主设备退役包替代本阶段，不得两种方式重复计同一模块。

- 选定流：废光收发模块
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_optical_module_waste)
  - 上限：max(H_optical_module_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 optical_module_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 陆地光线路终端退役份额（`land_line_terminal_waste`）

仅选用完整上游终端包未含退役时适用：采用型号特定实测或有证明每完整终端kg、其观测年与日历寿命比例及实际回收份额处理。内含可插拔模块不再计。未回收或原位情景须另行披露评估，不取得回收废物抵扣。

- 选定流：废陆地光线路终端设备
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_land_line_terminal_waste)
  - 上限：max(H_land_line_terminal_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 land_line_terminal_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 混凝土电缆管道退役份额（`land_duct_waste`）

仅上游管道数据未含退役时适用：已装管道存量已为kg，采用该质量、相同观测期间寿命比例及有据回收份额，不虚构件至kg系数。保留拆除处理证据；原位保留质量为不同情景，不是已收集废物。

- 选定流：废预制混凝土电缆管道
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_land_duct_waste)
  - 上限：max(H_land_duct_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 land_duct_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：海底骨干传输（`submarine_backbone`）

#### 输入

##### 产品流

###### 登陆站用电（`landing_electricity`）

自有海缆段计量登陆终端及供电设备的交流投入，含转换损耗与送至水下中继器的电力。不得把相同直流馈电另作一份外购电力投入。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_landing_electricity)
  - 上限：max(H_landing_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 landing_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 海底光缆制造份额（`submarine_cable`）

仅应归属自有湿段光缆适用：保留路径、光缆结构、近岸及深海区段、长度和日历使用寿命。采购完整海缆容量模块替代其已覆盖湿段。

- 选定流：海底通信光纤电缆
- 流属性/单位：长度 / m
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 水下光中继器制造份额（`subsea_repeater`）

纳入所代表湿段实际中继器，不设每公里默认数量。其存量、供电关系、寿命及制造退役覆盖须有供应记录。

- 选定流：海底光中继器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_subsea_repeater)
  - 上限：max(H_subsea_repeater)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 subsea_repeater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 海缆登陆光线路终端份额（`landing_line_terminal`）

仅实际承载所代表海缆服务的登陆侧光线路终端适用。记录完整物理型号、内含光模块、自身日历寿命及阶段范围，其既不是水下中继器，也不是电力馈电设备。完整登陆站或容量包已含时排除；运行用电仅在landing_electricity中计一次。

- 选定流：海缆光线路终端设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_landing_line_terminal)
  - 上限：max(H_landing_line_terminal)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 landing_line_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 海缆供电设备份额（`power_feed_unit`）

采用实际登陆侧供电设备及保护容量，按日历寿命年化；运行馈电能量计入landing_electricity。完整登陆站或供应模块已含的设备不得再计。

- 选定流：海底光缆供电设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_power_feed_unit)
  - 上限：max(H_power_feed_unit)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 power_feed_unit
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 敷缆船运行（`cable_lay_vessel`）

仅电缆包未含的部署、调遣及开通适用；保留实际船舶、航次活动小时及完整服务LCI范围。初始部署与光缆资产寿命一起年化；船舶模块已含燃料排放时不再加。

- 选定流：敷缆船运行服务
- 流属性/单位：时间 / h
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cable_lay_vessel)
  - 上限：max(H_cable_lay_vessel)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cable_lay_vessel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 修缆船运行（`cable_repair_vessel`）

采用应归属的实际年度故障定位、调遣与修理航次小时。供应寿命包已含相同预期或实际维护阶段时，不得再叠加实际年度修理。

- 选定流：海缆修理船运行服务
- 流属性/单位：时间 / h
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cable_repair_vessel)
  - 上限：max(H_cable_repair_vessel)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cable_repair_vessel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购海缆容量（`subsea_capacity`）

租赁或财团容量须记录服务份额、湿段路径、登陆交接、承诺容量、时间，以及湿段、登陆站、船舶、电力、修理与寿命末期覆盖。所有权份额与可用容量份额不能自动等同。

- 选定流：海底光传输容量服务
- 流属性/单位：时间 / h
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_subsea_capacity)
  - 上限：max(H_subsea_capacity)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 subsea_capacity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 海缆寿命末期份额（`subsea_cable_waste`）

仅声明寿命末期路径中实际回收、且上游未覆盖的光缆适用。采用结构特定实测每米kg与日历寿命归属。原位遗留是须另行披露的情景，不是已回收废物，也不自动等于零环境负荷。

- 选定流：废海底通信光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_subsea_cable_waste)
  - 上限：max(H_subsea_cable_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 subsea_cable_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 海底中继器寿命末期份额（`repeater_waste`）

对供应寿命末期范围外实际回收的中继器，采用实测每件kg、实际回收处理计划及相同日历寿命基准。原位遗留设备须另评情景，不能取得回收材料抵扣。

- 选定流：废海底光中继器
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repeater_waste)
  - 上限：max(H_repeater_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repeater_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 供电设备寿命末期份额（`power_feed_waste`）

完整供应登陆设备包未含时，采用每回收单元实测或有证明质量及处理记录，并采用相同资产存量寿命分配。

- 选定流：废海缆供电设备
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_power_feed_waste)
  - 上限：max(H_power_feed_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 power_feed_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 登陆光线路终端退役份额（`landing_line_terminal_waste`）

供应终端数据未含寿命末期时，采用实测或有证明每台kg、匹配观测期间日历寿命份额及有据回收比例处理。完整登陆终端包替代本阶段，内含模块或供电设备不得重复。未回收或原位保留须明确评估，不给回收抵扣。

- 选定流：废海缆光线路终端设备
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_landing_line_terminal_waste)
  - 上限：max(H_landing_line_terminal_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 landing_line_terminal_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：骨干控制与支持（`network_support`）

#### 输入

##### 产品流

###### 骨干支持用电（`support_electricity`）

归属监测、路由控制、开通、软件开发、运行办公与支持数据中心。控制或测试流量及支持工作即使从客户承载字节指标排除，仍须承担资源负荷。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 管理服务器制造份额（`management_server`）

采用实际物理存量、工作负载或资源分配及日历寿命。虚拟路由或控制实例共享硬件，会话或实例数量不能独自创造一整台服务器投入。

- 选定流：网络管理服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 柴油服务车维护出行（`maintenance_van`）

仅供应支持包未含的实际陆地人员维护修理移动适用。保留车型、乘员、公里、目的及路径；其他出行方式须另设卡片。

- 选定流：柴油服务车人员运输
- 流属性/单位：运输服务 / passenger-km
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_maintenance_van)
  - 上限：max(H_maintenance_van)
  - 单位：passenger-km
  - 基准：每参考流，按 qa_matched_records 独立核对 maintenance_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 管理服务器退役份额（`management_server_waste`）

仅选用服务器包未含寿命末期时适用：采用每物理服务器实测或有证明kg、相同观测期间日历寿命份额及实际回收处理证据。完整服务器生命周期包替代本阶段，虚拟实例不是另一台退役服务器。未回收路径须单独披露评估。

- 选定流：废网络管理服务器
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_management_server_waste)
  - 上限：max(H_management_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 management_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：冷却与备用公用工程（`site_utilities`）

#### 输入

##### 产品流

###### 备用发电机柴油（`backup_diesel`）

通过质量库存平衡纳入试机、停电与待机支持实际燃料；升至质量换算须有实测密度和温度。不得把内部发电另当一份采购投入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外部R134a产品到货（`r134a_receipt`）

仅实际R134a系统适用：P_in为所代表设备及相应站内新料回收料仓储接收的外部产品，新料、再生及返还路由分别记录。内部回收复充相抵，不是新生产；外购设备带入充注记I_asset，不再算独立到货。

- 选定流：1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`

###### 冷却补水（`cooling_water`）

仅实际水冷或蒸发系统适用：保留原生补水m3及其来源状态。每个含水入口、排污、蒸气、液态飘水、其他转移及储量，采用该流有据温度组成对应密度与水质量分数，统一至水组分质量平衡。其他水源须独立原子身份，不能相加不同状态原始体积。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铅酸备用电池份额（`backup_battery`）

仅实际铅酸路由适用；保留型号容量、存量、更换历史及含闲置保护的日历使用寿命。其他化学体系须另设卡片及供应LCI。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 可用R134a产品对外退回（`r134a_return`）

P_out记录实际对外输出或退回的可用产品，与回收废物及空气损失分开。该量用于闭合平衡，不自动产生避免新料生产抵扣。

- 选定流：可再用1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_return)
  - 上限：max(H_r134a_return)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_return
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 铅酸电池退役份额（`spent_battery`）

上游生命周期数据未含时，采用相同日历存量寿命份额、实测电池质量及实际合格处理回收路径。不得重复完整电池包寿命末期阶段。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_battery)
  - 上限：max(H_spent_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的冷却排污水（`cooling_blowdown`）

计量实际排污水原生m3，记录其自身温度、组成、密度及水质量分数并送有据处理。其水组分质量仅用于平衡，原生交换不能换算两遍。直接排水须另用匹配受纳介质及污染物卡；收集后送处理的飘水不是空气排放。

- 选定流：冷却排污水
- 流属性/单位：体积 / m3
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收R134a外运（`recovered_r134a`）

W_out为离开设备仓储边界送外部再生或处理的回收废物，须有称重与去向。其不是内部回收或直接空气排放，避免与完整供应包处理重叠。

- 选定流：回收1,1,1,2-四氟乙烷制冷剂废物
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r134a)
  - 上限：max(H_recovered_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 柴油化石CO2排入空气（`diesel_co2`）

按匹配实际发电机运行小时积分经校准工况特定CO2 kg/h，含试机启停及化石来源。测试负载覆盖缺失不等于零因子；其他实际燃烧种类须另设有证据卡片。

- 选定流：二氧化碳，化石，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a损失至空气（`r134a_air`）

按calc_utilities闭合所代表设备及相应站内仓储完整质量平衡，外部产品、废物及带充注设备移动只记一次。采购或内部回收本身不等于空气损失。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_air)
  - 上限：max(H_r134a_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却水蒸发至空气（`water_evaporation`）

记录水蒸气组分kg，不是湿空气或混合排气总质量。仅在液态飘水、转移、储量等全部其他水质量项有支持时，才可按平衡推导；否则蒸气量仍未解决。清单kg不再换算，不得将未解释体积残差或全部补水当作蒸发。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_evaporation)
  - 上限：max(H_water_evaporation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_evaporation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液态冷却飘水进入空气（`water_liquid_drift`）

仅液滴实际离开冷却系统进入空气时适用：基本流量为水组分kg W_drift，由液滴溶液实测质量乘有据水质量分数，或仅一次体积密度桥接取得。蒸气为独立交换；盐及其他夹带种类须各设卡。内部捕集返回不是空气产出；实际进入其他介质时须另设匹配基本流。

- 选定流：水，液态气溶胶，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明年度服务最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_liquid_drift)
  - 上限：max(H_water_liquid_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_liquid_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：年度骨干服务交付（`backbone_delivery`）

#### 输出

##### 产品流

###### 年度ISP间互联网骨干服务（`annual_backbone_service`）

一个实际已验收年度运营商侧服务，声明ISP角色、交接、可达范围、容量保护、SLA及方向流量情景。部分运营商段不能变成整个端到端互联网旅程。

- 选定流：年度ISP间互联网骨干供给服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_service`
- 来源：`itu-l1410-2024`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| al_physical | 共同资源池 | 优先分离直接计量服务过程。否则逐实际资源池使用有据物理预留或使用关系。无偿对等互联仍承担物理负荷，不能仅按收入给其零负荷。组织或经济回退须论证及敏感性，不得虚构平均分摊。 | `itu-l1410-2024` |
| al_baseline | 闲置与保护容量 | 保留基础可用性、已开通闲置端口、必要未用容量、停机支持及保护备机资产。按有证明的预留或可用容量时间，或可比活跃端口资源承诺，在所有共享服务间分配，包括零流量对端。仅名义端口速率或财团所有权不能证明共享核心容量份额。 | `itu-l1410-2024` |
| al_work | 随负荷变化处理 | 对已证明随负荷变化增量，按物理设备或段采用可比实际处理流量工作。一个承载分组在不同路由器可合理重复产生工作；同设备或层的重复遥测不可以。资源工作驱动量与去重交接参考流量D分开。 | `itu-l1410-2024` |
| al_support | 运营支持 | 路由控制、监测、软件、办公与冷却按实测服务工作量、有效服务端口承诺或其他有支持物理驱动归属。基础与可变资源池须核对计量总资源；不得将避免成本、出行或时延收益作环境产出抵扣。 | `itu-l1410-2024` |
| al_assets | 资产与回收阶段 | 资产已含非使用生命周期阶段采用一致在役日历寿命与服务份额年化。保留上游回收约定；声明一致性前须评估ITU7.3.3.6，包括输入LCI无法区分初级获取回收时的100/0回退。完整供应模块外不再加重复退役或回收抵扣。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | backbone_delivery | 年度ISP服务与验收 | 运行约定、开通及质量记录 | ISP角色关系；ASN及实际服务范围；收费无偿对等或转接；可达前缀策略；交接映射；地理路径组合；容量端口保护；SLA或尽力而为；年度UTC起止；验收整体服务区间；停机质量记录 | 核对开通验收、实际数据平面能力及运行关系；免费互联无须有收费账单。拆分实质不同画像并保留不符合或开通失败资源 | h; Item(s); agreed QoS units | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |
| cp_traffic | isp_handoff; terrestrial_backbone; submarine_backbone | 方向交接流量及资源工作 | 计数器、接口映射与范围明确流记录 | A/B方向；规范接口对端段映射；设备端口身份生命周期；计数器对象位宽层及成帧；原始时间戳及收发值；ifCounterDiscontinuityTime；sysUpTime；速率上界及轮询间隔；LAG子接口协议栈镜像层级；逐对端范围；控制测试错误及范围外划分；采样权重缺口；逐资源工作 | 可用时采集已核实64位计数器；双侧观测作为替代QA核对，不相加成产出。证明层范围、不连续处理及任何采样外推。共享IXP端口总量须先有支持的互斥对端划分，才能宣称对端特定D | octet; bit/s; s | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |
| cp_capacity | isp_handoff; terrestrial_backbone; submarine_backbone; network_support | 资源预留与分配 | 端口电路路径及负荷记录 | 物理资源池；所有共享服务；方向承诺及峰值超售资源；可用保护容量；端口日历时长；供应所有权份额；路径工作；基础可变关系 | 以一致单位把服务承诺及实际路径工作映射物理瓶颈；测量负荷关系，不假定全部能耗与字节成正比，或所有所有权份额均等于可用容量份额 | resource-specific units; h; octet | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |
| cp_energy | isp_handoff; terrestrial_backbone; submarine_backbone; network_support | 电力及功率状态 | 电表及状态负载测试 | 电表层级；插座端kWh；物理设备站点段；交直流边界损耗；基础可变模型；闲置停机保护状态；冷却覆盖；期间；全部服务驱动 | 以代表性地理技术负荷分层核对年度总表及不重叠分表；保留馈电待机及覆盖缺口，不把已含直流产出再作采购交流投入 | kWh; h | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |
| cp_assets | isp_handoff; terrestrial_backbone; submarine_backbone; network_support; site_utilities | 资产存量及生命周期 | 登记、供应LCI及退役计划记录 | 资产型号及内含组件；按不重叠有日期时间片的物理数量长度kg存量；观测UTC起止与H_ref；每资产含闲置关机停机保护的在役持有起止；T_g,s交集而非年龄；日历寿命及年桥接；非使用阶段范围；实测证明每米每件kg；kg存量直接使用；回收份额及回收原位计划；回收约定；物理时间片份额 | 核对存量更换及供应阶段覆盖；测量具体电缆设备质量换算与实际服务分配。不按流量活跃通电小时缩减制造，也不虚构电缆密度寿命 | Item(s); m; kg; year | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |
| cp_supplier | isp_handoff; terrestrial_backbone; submarine_backbone | 采购IXP转接容量 | 供应服务活动及阶段矩阵 | 供应方及ISP运营商角色；接口路径；服务单位换算；方向可达容量保护；实际小时；地理；自有采购划分；湿陆登陆船舶电力修理寿命末期覆盖；重叠 | 将每个供应模块匹配物理功能及期间；不同限定服务分别实例化。须证明至其实际单位的换算；付款或未限定电信标签不能确立生命周期完整性 | h; supplier reference units | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |
| cp_transport | submarine_backbone; network_support | 船舶及维护出行 | 航次活动及派工记录 | 船车；初始部署或观测年修理支持阶段；对应电缆资产包或互斥项目份额；初始航次小时；资产观测交集T_g,s及L_g；路径调遣返程；观测运行h或乘员km；服务LCI范围；供应重叠；时间片服务份额 | 采用实际船舶活动或陆地出行记录及完整供应服务范围。区分寿命初始部署与实际年度修理，纳入适用返程调遣，避免燃料船体资本重复 | h; passenger-km; year | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |
| cp_utilities | site_utilities | 燃料制冷剂水及排放 | 库存计量维护及排放记录 | 柴油库存使用密度；校准CO2 kg/h及观测h；化石来源；R134a设备仓储B0/B1、来源特定P_in、可用P_out、废物W_out、设备充注I_asset/O_asset及内部回收；每个水流来源去向相态及原生m3或kg；其温度组成、密度rho_i及水质量分数f_water,i；蒸气水kg；液态飘水溶液质量与水kg及夹带溶质；期初期末水组分储量；全部水转移 | 用有签署回收处理与校准负荷覆盖证据核对声明设备仓储及水平衡边界；缺失区间因子不能用零替代 | kg; kg/h; h; m3; kg/m3; kg/kg; temperature | 事件时间片采集；每月核对 | 同一声明连续年度；采样外推显式 | 所有所代表物理路径供应方及共享服务 | 每声明的参考流 | 归一前保留年度原始量、计数器有效性缺口、校准测量、供应边界、全部分母及归属寿命计算 |

### 计算规则

类别c固定ISP角色可达范围、交接、容量保护、地理路径组合、年度区间及SLA实际画像。实质变化须拆分，不平均异构服务。验收供给依据实际开通或保持就绪服务，而非仅收费，也不限于正常运行或流量活跃小时。零流量不能删除已交付可用服务负荷；开通失败或未验收不产生服务产出，但其实测资源仍留在有据交付池或单独失败服务报告。

全部数量份额须有限，负物理消耗须调查。H_ref、Q_c、日历寿命L、适用资源驱动总量及换算分母须正且有限。仅GB强度要求D为正，年度服务不要求。未知或重置流量区间仍为缺失，或以有证据及不确定性的模型透明表示，不能静默置零。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | annual_backbone_service | H_ref=实际年度经过小时；Q_c=匹配类别c验收整体服务小时之和/H_ref，跨端口方向位置保护路径去重。主产出=1 Item(s)，不是Q_c；保留要求实际性能及全部年度资源。 | cp_service; accepted service hours; H_ref | Q_c | `itu-l1410-2024` |
| calc_traffic | 年度交接流量D | 仅接口计数器身份经核实未变且不连续时间和运行时间序列有效时接受差分。ifCounterDiscontinuityTime变化，或sysUpTime重置不一致，均使该区间差分失效。回绕修正须有位宽、无重置及证明唯一回绕数的物理速率轮询上界，不得负差自动加2^64。以一致层映射合格ISP数据、成帧及控制测试错误范围外划分。共享端口或流采样须有支持的互斥对端范围及外推权重。每次真实交接传输逐方向只计一次；实际重传数据副本保留，但重复遥测、双端副本及父成员层去重。D=D_AB+D_BA，不取最大值或95分位。即使控制测试流量从D排除，其资源仍留清单；范围无法分离则D不可用。 | cp_traffic; scoped counters; width; rate/poll bounds; direction map | D_AB；D_BA；D；覆盖与缺失区间 | `ietf-rfc2863-2000` |
| calc_attribution | 所有非参考产出交换行 | 按不重叠物理池形成原始年度X_p。纯本服务份额为1，共享基础可变量采用有证明服务权重。X_c=归属原始年度量之和；A_x=X_c/Q_c。每个原子交换仅归属相除一次。下述资产能量运输公用工程公式是同一最终A_x展开，不是额外分配归一轮次。固定参考产出排除。 | X_p; service weights; Q_c; cp_capacity | 每声明的参考流的A_x | `itu-l1410-2024` |
| calc_energy | handoff_electricity; core_electricity; landing_electricity; support_electricity | MJ=3.6*计量kWh。逐不重叠池时间片，w_c=r_c/sum(r_all)按可比有证预留承诺分配实测基础量，v_c=d_c/sum(d_all)按实际资源工作分配有证明可变负荷。X_c=直接量+sum(B_p*w_c+V_p*v_c)；A=X_c/Q_c。B+V及全部服务份额须核对总计量能耗。总工作为零不允许除零或删除计量负荷，须保留为有支持可用性基线，或报告归属未解决。 | cp_energy; cp_capacity; r_c; d_c; Q_c | 每声明的参考流的MJ | `itu-l1410-2024` |
| calc_assets | 资产制造及单独退役卡 | 每个物理资产或组按库存变化拆成互不重叠时间片s。T_g,s仅为声明观测年、该资产为本服务在役或持有区间、以及时间片s三者交集实际时长除以H_ref，不是历史总年龄。交集内闲置、关机、停机及保护备机时间仍保留。每物理资产时间片不重叠，合计至多一个观测年。L_g采用同一有据参考日历年约定（有据寿命实际小时/H_ref，使用日期或声明日历桥接，不默认8760 h）。原始年度等效制造=sum_s(stock_g,s*T_g,s/L_g)。回收电缆kg仅对长度存量应用一次实测kg_per_m_g；按件设备仅应用一次实测kg_per_item_g；已为kg的管道存量保持kg，不再换算。单列退役行采用相同观测期间比例及有据回收份额f_rec,g，位于[0,1]；保留或原位材料不是回收废物。对应时间片服务权重及Q_c仅应用一次。完整供应阶段替代单独卡。 | cp_assets; observation bounds; asset held/service bounds; disjoint slices; stock_g,s; T_g,s; H_ref; L_g; kg_per_m_g; kg_per_item_g; f_rec,g; Q_c | 每声明的参考流的行单位量 | `itu-l1410-2024` |
| calc_transport | cable_lay_vessel; cable_repair_vessel; maintenance_van | 每个初始敷设调遣航次仅映射一次至其电缆资产包或互斥项目份额。其原始观测年服务小时=sum_s(初始部署小时_g*T_g,s/L_g)，采用与calc_assets及退役相同的资产观测交集、不重叠时间片和年约定，不用历史总年龄，也不逐中继器重复整航次。实际年度修理支持仅用观测年内实测活动，或passenger-km=sum(人数*实际km)，含适用调遣返程及乘员分配。实际年度修理与已含寿命维护阶段须避免重复选择。采用匹配完整船车服务LCI或有支持燃料资产排放模块；物理时间片份额及Q_c仅应用一次。 | cp_transport; cp_assets; initial deployment hours_g; T_g,s; L_g; observation-year repair/support; actual passenger-km; Q_c | 每声明的参考流的h或passenger-km | `itu-l1410-2024` |
| calc_utilities | backup_diesel; r134a_receipt; r134a_return; recovered_r134a; r134a_air; diesel_co2; cooling_water; cooling_blowdown; water_evaporation; water_liquid_drift | 柴油使用采用质量库存平衡；年度化石CO2 kg=sum(校准负载特定kg/h*匹配h)，含试机启停。R134a边界为所代表网络设备及相应站内新料回收料仓储：E=B0+P_in+I_asset-B1-P_out-W_out-O_asset。B0/B1为设备仓储库存和；P_in为分新料再生返还路由外部产品；P_out为可用产品外出；W_out为回收废物外运；I_asset/O_asset为设备进出带充注。内部回收复充相抵，不是新生产；外购设备已含充注不再计独立到货。每外出kg仅一类别，已抽出充注不再计O_asset。负残差须调查。水采用共同水组分kg平衡：W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage。每个液体体积流i分别采用W_i=V_i*rho_i*f_water,i，rho_i为其自身有据温度组成密度，正且有限，f_water,i为有限且位于[0,1]的水质量分数。原生液体质量采用W_i=m_i*f_water,i；原生蒸气或飘水水组分kg已是W_i。期初期末储量须按各自条件先算水质量，再取delta_W_storage。不能相加不同状态原始m3后给残差乘一个密度，也不能把全部未测损失分给蒸气。投入排污保留原生m3，基本水流保留各自kg；每个适用m3至kg桥接仅作一次平衡或有支持产出计算，已换算量不得再换。实际夹带溶质各设独立种类。逐原始年度行归属后只除以Q_c一次。 | cp_utilities; B0; B1; P_in; P_out; W_out; I_asset; O_asset; stream_i native V_i/m_i; temperature/composition; rho_i; f_water,i; water stocks; Q_c | 每声明的参考流的kg或m3，按行 | `itu-l1410-2024` |
| calc_per_gb | 可选同期间强度 | 对匹配年度已归属资源X_c及可信同期间范围流量D>0：G=D/10^9；J_x=X_c/G。等价J_x=A_x/((D/Q_c)/10^9)，使用每参考服务流量。已归一A_x不能不经Q_c修正就除以年度D。保留D_AB/D_BA、层成帧、覆盖、地理可达范围及SLA；D为零或未知时J不可用，但年度A_x仍保留。 | X_c; A_x; D; Q_c; cp_traffic | 按指标标明的可选行单位/GB | `ietf-rfc2863-2000`; `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_identity | 服务及原子身份 | 生产使用前核实实际ISP角色及每个产品供应身份。通用电信软件发行、付款或单独技术数量支持均不能确立骨干服务身份或生命周期完整性。 | cp_service; cp_supplier |
| dq_counter | 流量与派生GB | 保留实际计数器定义、层成帧、方向交接映射、重置运行时间证明、速率轮询界限、对端划分及采样缺失区间。IF字节不自动是IP或应用字节；范围不可用须保留不可用。 | cp_traffic; ietf-rfc2863-2000 |
| dq_temporal | 资源流量匹配 | 资源与分母匹配年度期间、服务群体、路径地理及工作负载。披露功率状态、季节性、采样外推及不确定性；实测年度平均不是边际因子。 | cp_energy; cp_capacity; cp_traffic |
| dq_lifecycle | 陆地海缆完整性 | 按实际日历寿命及质量换算披露制造土建、敷设运输、运行修理及寿命末期覆盖。海洋登陆船舶或供应阶段缺失须待审或标部分边界，不得假定零值或全球每GB系数。 | cp_assets; cp_transport; cp_supplier |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| vr_reference | 年度服务 | 要求全部ISP可达交接容量SLA路径限定信息、验收实际供给、正且有限H_ref/Q_c及严格1 Item(s)产出。免费互联不能因无收费账单而被拒绝；仅ASN、会话或费用不能创造产出。 | `unsd-cpc3-2025`; `isoc-peering-overview`; `itu-l1410-2024` |
| vr_traffic | 计数器有效性与去重 | 拒绝身份不明、重置不连续或回绕无支持的区间差分。核实相异A/B流量、每传输一个观测平面及对端层范围；不得相加双端核心跳点重复、取max(in,out)或用95分位替代。不同设备真实工作留在资源分配中。 | `ietf-rfc2863-2000` |
| vr_allocation | 共享物理池 | 每个不重叠池时间片的全部共享服务份额须有限、位于[0,1]且和为一。核对基础可变能耗及闲置保护；零价格或零流量服务保留有证基础份额。分母不得混单位或使用无证端口所有权捷径。 | `itu-l1410-2024` |
| vr_finite_stages | 计算与生命周期 | 使用的各分母寿命换算密度须正且有限，数量有限，负物理量须调查；水质量分数与回收份额须有限且位于[0,1]。核实不重叠观测资产持有交集而非历史年龄，并用逐流水状态的共同水质量平衡；原生m3或kg不得换算两遍。归属及Q_c归一只做一次；GB由匹配年度X_c与D或正确归一流量派生。检查自有采购及使用非使用阶段、缆船寿命、退役及制冷剂水平衡的重叠遗漏。 | `itu-l1410-2024` |
| vr_claims | 范围及解释 | 未核实参考供应身份及所需证据须显式保留。部分ISP段不是整个互联网用户旅程；平均GB强度不是边际影响或避免互联收益。结构检查不确立科学审批、计数器符合性或完整ITU一致性。 | `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 年度限定ISP间骨干服务清单，可选同期间方向流量强度；运营商侧范围明确 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 更大ICT系统中匹配的ISP承载段；以不重叠模块及一个最终传输流量分母拼接完整路径 |
| excluded_use | 默认零售接入应用交付；未限定全球每GB因子；异构SLA可达路径比较；账单费率流量；边际或避免影响 |
| required_metadata | 全部参考限定信息；H_ref/Q_c；年度资源及D_AB/D_BA；计量层成帧控制范围与缺口；容量路径工作；供应段阶段矩阵；资产日历寿命；换算退役情景；精确上游数据集锁定 |
| required_quality_disclosure | 计数器重置回绕对端范围证明、缺失模型流量、基础分配、寿命及海洋阶段不确定性、供应UUID缺口、完整部分状态；分母无支持则GB指标不可用 |
| update_trigger | 互联ISP角色可达范围或容量SLA变化；路径地理海缆供应重大变化；计数器层固件或拓扑变化；负荷闲置功率寿命冷却变化 |

## 11. 数据源

| 来源id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, original PDF439 subclass84210 and adjacent8422;84110 exclusion onPDF436. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | ISP间互联网流量承载与零售接入通用运营商边界；不含环境因子 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services;7.2.2.4,7.2.3.4–5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度ICT服务、网络资产生命周期、闲置及传输服务分配层级。前景预留工作、船舶及公用工程公式实现声明边界；不采用通用寿命距离或每GB系数。 |
| ietf-rfc2863-2000 | standard | IETF RFC2863, The Interfaces Group MIB,June2000, section3.1.6 and objects ifHCInOctets/ifHCOutOctets/ifCounterDiscontinuityTime, printed pp.40–41,44–45. https://www.rfc-editor.org/rfc/rfc2863.txt | 接口字节成帧语义及不连续上下文；实际计数器符合性、速率轮询证明、对端范围及有效载荷换算须有前景证据 |
| isoc-peering-overview | official_guidance | Internet Society, Peering: Building an Affordable and Reliable Internet, Peering/IXP FAQs, retained current webpage. https://www.internetsociety.org/our-work/connectivity/peering/ | 无偿交换及IXP或其他设施的物理虚拟互联；概述不排除收费互联、不决定CPC分类，也不提供LCA系数 |
