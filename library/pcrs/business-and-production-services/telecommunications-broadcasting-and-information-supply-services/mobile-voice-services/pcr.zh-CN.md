---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-voice-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 移动语音服务

## 1. 范围与适用性

本PCR覆盖跨品牌、资费与运营商的移动语音电话及其呼叫管理功能，包括蜂窝电路域语音、VoLTE/VoNR等分组语音，以及卫星电话语音。声明后可涵盖呼入、呼出、国内、国际、漫游、预付费和订阅路由。不设通用编解码器、码率、网络代际或能耗强度。分类范围依据 `unsd-cpc3-2025`；生命周期资源核算依据 `itu-l1410-2024` 所列条款。

模块化参考为至声明交接接口的一个订户侧移动接入腿。接入腿清单是部分背景服务，不是完整端到端通话足迹。端到端研究必须拼接互不重叠的接入、终接和中转模块、双方终端及任何空间段，并明确每个供应方的覆盖。捆绑的呼叫等待、转移和语音信箱分配至语音可用性及使用；转移腿按实际独立资源路径核算。独立呼叫管理或可用服务在连接时长为零时按年度订户服务报告，不得强行换成每分钟。

短信、非语音移动数据、硬件销售、客户独占专线和面向其他运营商批发的卫星设施属于不同产出，即使共用资源也如此。共享负荷必须分配，不得全部悄然计入语音。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-voice-services |
| classification_refs | CPC 3.0: 84131 |
| covered_products | 蜂窝和卫星移动语音电话；接入与呼叫管理；所有已声明计费形式 |
| excluded_products | 短信和非语音数据；终端销售；网络设施批发产出；客户专用链路 |
| representative_product | 已连接移动订户语音接入腿，保留实际年度服务画像 |
| production_route | 无线接入或卫星网关与空间段；回传；电路或分组语音核心；适用的外部终接与漫游；支持；声明的终端模块 |
| market_state | 已交付电信服务，不是手持机制造或未使用的资费额度 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过一个声明的接入腿向一个移动订户提供交互式语音电话 |
| How much | 1 min 已连接语音接入腿时长，由年度服务清单和实测流量推导；不得采用计费向上取整分钟 |
| How well | 声明承载与编解码器、覆盖与地理、接通成功率、掉话率、时延和语音质量指标及协议；等效性须有可比质量实测，不虚构最低阈值 |
| How long or cycle | 参考分钟对应的连接区间；底层服务与资源清单覆盖一个指定连续年度，包含待机与失败尝试 |
| reference_flow_link | mobile_voice_minute |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 移动语音接入服务 |
| 参考流属性 | 时间 / 持续时间 `8f403f24-ce42-5081-a667-f8af0b830254` |
| 参考单位组 | 时间单位 `6a7100d5-6bfe-5fc4-90ca-ff048fe9cf4e` |
| 参考单位 | min |
| 必需限定信息 | 年度服务期；年度订户服务数量；已连接接入腿分钟；方向；接入腿与接口定义；呼叫去重键；技术和编解码器；地理；质量指标；待机及失败尝试负荷；语音/数据分配模型；终端纳入情况；漫游、终接及空间段覆盖；上游完整性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_time | mobile_voice_minute | 时间 / 持续时间 `8f403f24-ce42-5081-a667-f8af0b830254` | min | 1 min = 60 s = 1/60 h 连接时间；时间属性的主单位为h，已核实单位组支持min。Q = 年度内核对后的订户接入腿连接秒数之和 / 60；Q必须为正。每分钟结果旁保留年度服务与订户总量。 |
| electricity_unit | 电力投入 | 净热值 | MJ | 计量kWh按3.6 MJ/kWh换成MJ。选定流为使用点供应方、电压和地理未指定的身份；应另连合格供电数据集并声明损耗，不得从流身份推断发电组合。 |
| traffic_basis | 分组语音与电路语音 | 流量与时间 | bytes; s | 分组资源份额采用可比的编码承载字节，含必要信令及开销，并记录计数器与方向。不得用通用假定码率把语音分钟换成字节。电路占用采用实测时间与容量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定运行网络和年度订户服务群体，明确自有或采购资产及交接边界 |
| starting_condition_role | 年度服务资源池，再归一至已连接接入腿分钟；不是截断上游制造的借口 |
| product_classification_scope | 移动语音与呼叫管理产出；与短信、非语音数据和批发设施产出分开 |
| recursive_input_rule | 采购的漫游、接入或终接为接口明确的供应模块。在该有据模块停止递归并保留其上游生命周期清单；同类供应模块未解决属于完整性缺口，不是零负荷。 |
| upstream_dataset_requirement | 匹配的供电、燃料、设备制造运输与处理数据集；卫星模块披露载荷、发射及地面段。记录时间、地理、分配和阶段覆盖。 |
| disclosure | 报告模块或端到端边界、终端纳入情况、设施建造取舍、排除阶段和缺失供应方数据；部分模块不得声称完整通话足迹 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_resources | 年度语音服务 | 纳入运行接入、回传与核心、信令、呼叫管理、数据中心和运营及服务支持；包含分配后的设备制造、运输、维护与退役。保留待机、失败呼叫、切换与冗余负荷，消除电表重叠。 | `itu-l1410-2024` |
| sb_modules | 蜂窝、卫星和漫游 | 选择实际无线或空间及路由路径。采购的完整接入替代该腿自有接入清单。识别每个卫星和地面段及网外接口；不得以蜂窝基站替代卫星载荷或省略上游发射。 | `itu-l1410-2024` |
| sb_extensions | 物理完整性 | 以下卡片为具体常见交换，不构成省略实际流的许可。未被有据供应包覆盖的实际光缆、天线、SIM卡、塔材、其他燃料或制冷剂、出行服务、冷却排水、设备废物及发电机排放种类（含化石CO2及NOx），均须逐项增设原子卡和协议。设施建筑建造仅可在明确范围与敏感性披露后排除。 | `itu-l1410-2024` |
| sb_endpoints | 模块拼接 | 默认接入腿止于声明互联点；terminal_use为单独报告的补充模块。端到端通话应恰好一次加入对端接入、缺失中转终接和双方终端生命周期。网内双腿服务产出为两个订户腿分钟，但仅一个通话分钟；不得把接入腿总数相加当作唯一通话或重复计算同一年度资源池。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| mobile_access | 移动无线或卫星接入 | required | 自有蜂窝接入或合同卫星接入；漫游时拜访网接入替代本模块 | 前景服务资源模块 | 1 min |
| voice_core | 语音交换与控制 | required | 实际电路交换、IMS或非交换语音路径及呼叫管理 | 前景服务资源模块 | 1 min |
| interconnection | 互联与漫游 | conditional | 声明接口内存在网外、国际或漫游服务 | 前景服务资源模块 | 1 min |
| service_support | 运行与服务支持 | required | 尚未计入核心或接入电表的实际支持活动与站点公用工程 | 前景服务资源模块 | 1 min |
| terminal_use | 订户移动终端使用 | conditional | 明确纳入终端的服务模块；排除终端模块时予以披露 | 前景服务资源模块 | 1 min |
| voice_delivery | 语音服务交付 | required | 所有被计量的订户接入腿服务输出 | 前景服务资源模块 | 1 min |

### 过程：移动无线或卫星接入（`mobile_access`）

#### 输入

##### 产品流

###### 接入站点用电（`access_electricity`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 采用无线或卫星网关的交流电计量，纳入待机可用性、电源损耗和计量边界内实际冷却；应用 calc_energy 与 calc_normalize。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 / MJ
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_access_electricity)
  - 上限：max(H_access_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 access_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 备用发电机柴油（`diesel_fuel`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 仅纳入实际柴油发电、试机与库存平衡后的消耗；不得另把自产电力作为外购投入重复计入。应用 calc_normalize。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuels`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_fuel)
  - 上限：max(H_diesel_fuel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_fuel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 蜂窝基站制造份额（`cellular_base_station`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 自有设备的蜂窝路由：对每个有记录的型号应用 calc_asset；不得用于替代卫星路由。若寿命末期单独建模，上游只含制造和运输。

- 选定流：蜂窝基站
- 流属性/单位：物品数量 / item
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采购的卫星语音接入（`satellite_access`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 卫星路由：采集合同覆盖的网关及空间段份额活动量，应用 calc_normalize。必须披露供应方对轨道载荷制造、发射、网关运行及寿命末期的覆盖，缺失阶段应显式补足。

- 选定流：卫星语音网络接入服务
- 流属性/单位：时间 / min
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_wholesale`
- 来源：`itu-l1410-2024`

#### 输出

##### 基本流

###### 柴油化石CO2排放（`diesel_co2_air`）

实际柴油机燃烧适用。按cp_fuels采集经校准、分负荷工况的CO2质量流率及对应运行时长，含试机和启停；calc_combustion形成年度量。不得将燃料采购量当作直接CO2，亦不得虚构排放因子。

- 选定流：二氧化碳，化石，排入空气
- 流属性/单位：质量 / kg
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuels`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2_air)
  - 上限：max(H_diesel_co2_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：语音交换与控制（`voice_core`）

#### 输入

##### 产品流

###### 核心网用电（`core_electricity`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 核心交换、IMS语音处理、信令与语音信箱服务器用电；应用 calc_energy 与 calc_normalize，排除单独计量的支持能耗。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 / MJ
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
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

###### 核心语音服务器制造份额（`core_server`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 按型号和实际语音资源份额应用 calc_asset；软件开发在服务支持过程核算，不得假定已含在硬件中。

- 选定流：电信服务器
- 流属性/单位：物品数量 / item
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 回传路由器制造份额（`network_router`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 对承载语音业务的自有路由器应用 calc_asset；若外购传输已覆盖该资产，不得再按自有资产计入。

- 选定流：网络路由器
- 流属性/单位：物品数量 / item
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

### 过程：互联与漫游（`interconnection`）

#### 输入

##### 产品流

###### 采购的语音终接（`call_termination`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 合同边界包含网外终接时才纳入；核对实际连接分钟和接口。应用 calc_normalize；同一资源池自产的网内接入腿不得另作采购投入。

- 选定流：语音呼叫终接服务
- 流属性/单位：时间 / min
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_wholesale`
- 来源：`itu-l1410-2024`

###### 采购的漫游移动接入（`roaming_access`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 拜访网提供本移动接入腿时，采用其完整接入模块，归属网路由资源仅计一次；应用 calc_normalize。

- 选定流：漫游移动语音接入服务
- 流属性/单位：时间 / min
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_wholesale`
- 来源：`itu-l1410-2024`

### 过程：运行与服务支持（`service_support`）

#### 输入

##### 产品流

###### 服务支持用电（`support_electricity`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 分配后的运行中心、计费、软件开发、客服和单独计量冷却用电；应用 calc_energy 与 calc_normalize。站点总表与其分表为替代口径，不得相加。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 / MJ
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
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

###### R134a制冷剂补充（`r134a_charge`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 仅适用于实际使用R134a的设备：采集充注平衡并应用 calc_normalize；其他制冷剂须各自建立化学品专属卡片及平衡。

- 选定流：1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`

###### 采购的冷却补水（`cooling_water`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 仅适用于实际蒸发冷却或水冷系统：计量补水并记录取水来源与排水去向；应用 calc_normalize。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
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

###### 固定备用电池制造份额（`backup_battery`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 仅适用于铅酸电池路由；按容量与化学体系应用 calc_asset。锂离子替代方案须另建流卡，不得使用本身份。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：物品数量 / item
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 废铅酸蓄电池（`spent_battery`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 采集分配后的实际退役质量及有凭据的处置路径，应用 calc_normalize。若选用的完整电池生命周期包已覆盖，不得再重复计入前景处理负荷。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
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

仅纳入实际送处理的冷却排污水。采集流量与目的地，按calc_water核对补水和蒸发，处理服务不可重复。若直接排向环境，另建与实际受纳介质匹配的基本流卡和污染物卡。

- 选定流：冷却排污水
- 流属性/单位：体积 / m3
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### R134a泄漏至空气（`r134a_air`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 仅纳入实际R134a损失：calc_refrigerant的充注回收平衡给出每参考流最终量，仅做一次语音归属与Q归一；采购量不得自动全部当作排放。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`

###### 冷却水蒸发至空气（`water_evaporation`）

仅适用于实际蒸发冷却；采用冷却水量平衡和有据温度与密度换算，按calc_water确定年度蒸发质量；不得将所有补水自动视为蒸发。

- 选定流：水，排入空气
- 流属性/单位：质量 / kg
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_evaporation)
  - 上限：max(H_water_evaporation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_evaporation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：订户移动终端使用（`terminal_use`）

#### 输入

##### 产品流

###### 移动终端充电用电（`terminal_electricity`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 纳入终端模块时：采用本订户接入腿应归属的插座端充电量，含充电器损耗，再应用 calc_energy 与 calc_normalize。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 / MJ
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_terminal`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_terminal_electricity)
  - 上限：max(H_terminal_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 terminal_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 智能手机制造份额（`smartphone`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 仅适用于蜂窝智能手机路由：按实测主动语音使用份额通过 calc_terminal 分配完整终端生命周期；功能手机须另设具体卡片。

- 选定流：智能手机
- 流属性/单位：物品数量 / item
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_terminal`
- 来源：`itu-l1410-2024`

###### 卫星电话手持机制造份额（`satellite_handset`）

本原子交换仅在所述路由适用时跨越声明模块边界；保留年度实测数量与分配证据。 仅适用于卫星手持机路由：依据制造商生命周期证据及实际主动使用时间应用 calc_terminal；不得悄然以智能手机制造数据替代。

- 选定流：卫星电话手持机
- 流属性/单位：物品数量 / item
- 数量规则：年度归属的本原子交换数量除以 Q；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_terminal`
- 来源：`itu-l1410-2024`

### 过程：语音服务交付（`voice_delivery`）

#### 输出

##### 产品流

###### 交付的移动语音接入腿（`mobile_voice_minute`）

验收服务产出代表声明的订户接入腿；归一前核对年度连接时长。

- 选定流：移动语音接入服务
- 流属性/单位：时间 / min
- 数量规则：1 min
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_calls`
- 来源：`itu-l1410-2024`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：min
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| al_hierarchy | 共享运行 | 优先分离直接计量或可细分的语音过程。否则按有证明的物理使用关系划分；仅在物理分配不可行时使用经济或组织份额并说明敏感性。同一资源池的投入、产出及排放采用一致划分。不计替代出行的避免影响抵扣。 | `itu-l1410-2024` |
| al_network | 电路与分组网络 | 电路服务采用接入占用时间，分组或移动网随负载变化的资源采用实测且考虑流量的模型；负载无关的可用性负荷须另行保留：可采用有据已开通语音订户时间或保留容量等物理驱动量，并说明其与ITU主动服务时间选项的关系与敏感性，不得把它直接等同实际通话时间而丢弃零通话订户。用户终端的主动使用比例另按al_support核算。回传传输采用可比流量份额。每个资源池的语音、短信、数据及其他服务份额之和为一；只按字节建模可变功率不得丢弃待机负荷。 | `itu-l1410-2024` |
| al_support | 服务支持与终端 | 数据中心及服务提供方活动采用有据订户、用户或交易量；用户设备按主动服务时间分配，总终端使用量包含其他网络与离线活动。资产年度生命周期负荷按有据实际使用寿命及观测服务份额分配；会计折旧期不自动等于物理寿命。 | `itu-l1410-2024` |
| al_recycling | 退役与材料回收 | 保留选用上游回收约定并声明与服务清单的兼容性。若声明符合ITU L.1410，应评估其7.3.3.6的分摊；当输入LCI不能区分初级原料获取与回收时，该条允许回退100/0。不得在完整生命周期供应资产包外再加第二份回收抵扣；保留实际处理并披露方法偏离。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_calls | voice_delivery | 验收接入腿时长及年度服务 | CDR/事件与订户登记 | 订户匿名标识；呼叫/腿ID；方向；接口；应答/释放时间；失败尝试；订户活跃区间；编解码器；掉话；网络路由 | 核对交换、IMS与计费计数器；去除重复日志事件，保留不同订户腿，并另与年度唯一通话核对 | s; min; subscriber-year | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |
| cp_energy | mobile_access; voice_core; service_support | 资源池用电与分配 | 电表与网络计数器 | 电表ID及层级；kWh；站点；时间片；待机负载；流量字节；电路占用；节能状态；语音与全部业务驱动量 | 自上而下计量年度总用电，核对无重叠分表及按负荷、技术和站点分层的样本，保留未覆盖量权重 | kWh; bytes; s | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |
| cp_fuels | mobile_access | 发电机燃料与排放 | 燃料库存与排放记录 | 柴油期初、采购与期末库存；若按升记录则含密度和温度；实测或供应证明的化石碳质量分数c；未燃残余及CO、CH4和烟炱所含碳；各负荷工况经校准的化石CO2质量流率、对应运行时长及启停试机；其他排放种类的测试或因子及治理 | 库存平衡含试机；采用质量测量或可追溯体积至质量换算；附具体排放测量或因子方法，不虚构因子 | kg; h | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |
| cp_assets | mobile_access; voice_core; service_support | 基础设施生命周期份额 | 资产登记与供应LCI | 型号；数量；容量；投运/退役日期；寿命L；阶段覆盖；运输；语音分配证据；有据年度隐含份额 | 核对装机存量及更换历史；按资产声明供应方仅制造或完整生命周期范围；不设默认质量或寿命 | item; year | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |
| cp_wholesale | mobile_access; interconnection | 供应接入、终接及漫游 | 供应活动及边界记录 | 供应方；国家；拜访网/归属网；段；接口；连接分钟；资费口径；生命周期完整性；卫星载荷、发射及地面覆盖 | 互联与漫游日志核对年度供应对账单；资费金额不是物理分钟；核实与其他卡片是否重叠 | min | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |
| cp_cooling | service_support | 用水与制冷剂平衡 | 水表、维护及库存记录 | 补水体积；排污至处理的体积；直接排水去向；水蒸发质量与密度/温度换算证据；期初期末储水变化；泄漏转移；来源；R134a期初/期末充注；补充；回收质量；设备；服务份额 | 核对实际冷却技术和化学身份；使用有签署维护与回收凭据；调查负损失 | m3; kg | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |
| cp_waste | service_support | 电池退役 | 称量单与转移联单 | 废铅酸质量；化学体系；目的地；处理；资产链接；回收分配 | 按化学体系分别称量并保留合格处理记录；汇总前标记供应包重叠 | kg | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |
| cp_terminal | terminal_use | 订户端点模块 | 使用研究与充电测试 | 手持机型号；路由；插座kWh；语音主动使用时间；全部主动使用时间；寿命；参与数量；观测使用覆盖 | 按路由的代表性面板、插座端充电测试及制造商LCI；纳入充电损耗并披露代表性 | kWh; s; item; year | 事件日志或时间片；每月核对 | 声明的一个连续年度；披露采样与外推 | 声明路由内所有被代表的站点、供应方和订户 | 每声明的参考流 | 按计算规则保留年度原始总量与资源份额计算；电表校准、签署记录、计数器定义与覆盖审计 |

### 计算规则

所有观测量、年度总量及份额必须有限；负实物消耗须调查而非自动截零。Q、S、L_g、L、终端全部主动时间、分配驱动总量及任何密度换算分母必须为正且有限。若分母为零、缺失或未证实，暂停对应分钟结果并报告待审或失败，不能代入默认值；年度零使用服务照常保留报告。

协议汇总字段表达最终交换基准；归一前须保留年度原始记录。年度订户服务S为活跃订户日之和除以该声明年度的日数。Q/S报告每订户年的观测接入腿分钟。资费额度或开通容量均不得替代Q。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | 除参考服务产出以外的交换行 | 对具体原子行x，先形成原始年度量X_p，再计算X_voice = 对不重叠年度资源池p求和(X_p * a_p,voice)；A_x = X_voice / Q。每行只做一次归属与归一。calc_asset、calc_terminal、calc_refrigerant、calc_combustion、calc_water展开表达的是同一最终A_x，不再代入本式第二次分配或除以Q；mobile_voice_minute为固定1 min输出，完全不走本式。纯语音直接量取a=1；cp_calls的Q必须为正。供应分钟采用其记录的腿分钟，不假定等于本产出。Q为零的资源池保留在年度服务结果中，须并入相容的正Q语音资源池或单报可用服务，不得丢弃。 | X_p; a_p,voice; Q; cp_calls | 每声明的参考流的A_x | `itu-l1410-2024` |
| calc_energy | access_electricity; core_electricity; support_electricity; terminal_electricity | X_p = 3.6 * 实测kWh_p。用有据时间或流量驱动分配基础负荷与随负荷变化能耗；所有服务份额与计量总量核对后应用 calc_normalize。 | kWh_p; load model; cp_energy; cp_terminal | 每声明的参考流的MJ | `itu-l1410-2024` |
| calc_asset | cellular_base_station; core_server; network_router; backup_battery | 同质资产组g的年度等效制造数量 = N_g * T_g / L_g；T_g为本一年清单中所代表的服役年数，L_g为有据实际使用寿命年数。乘以已证明的语音份额并除以Q；完整生命周期负荷使用一致的存量及寿命假设分配。退役采用实际废物记录，不再加第二次寿命末期负荷。 | N_g; T_g; L_g; cp_assets; Q | 每声明的参考流的item | `itu-l1410-2024` |
| calc_refrigerant | r134a_air | 年度泄漏质量 = 期初设备充注量 + 补充量 - 回收量 - 期末设备充注量，按留存凭据修正转移；调查不平衡，分配服务份额再除以Q。制冷剂采购与直接泄漏为独立清单角色。 | cp_cooling; charge balance; Q | 每声明的参考流的kg | `itu-l1410-2024` |
| calc_combustion | diesel_co2_air | 年度化石CO2质量为各实测负荷工况CO2质量流率(kg/h)乘对应运行时长(h)的和，包含试机和启停并核实柴油的化石来源；按calc_normalize的同一资源份额归属并只除以Q一次。未测区间不得当作零，须有覆盖证据或报告缺失待审。 | cp_fuels; mass-flow rates; operating hours; Q | 每声明的参考流的kg | `itu-l1410-2024` |
| calc_water | cooling_water; cooling_blowdown; water_evaporation | 年度体积平衡V_makeup = V_blowdown + V_evap + delta_storage + V_other；各转移、泄漏或直接排放须有据。蒸发质量m_evap = V_evap * rho，rho来自声明温度与水质的有据密度。仅对相同资源池的原始年度量应用一次语音份额与Q归一；补水、排污与蒸发保持独立交换。 | cp_cooling; measured volumes; storage change; rho; Q | 每声明的参考流的m3或kg，按各行单位 | `itu-l1410-2024` |
| calc_terminal | smartphone; satellite_handset | 年度终端等效数量 = N * T/L；按cp_terminal的移动语音主动时间 / 全部相关终端主动时间归属，再除以Q。时间与寿命须实测或有据，分母保留非语音及离线使用时间。充电能耗单独计量，不得重复计入。 | N; T; L; active time; cp_terminal; Q | 每声明的参考流的item | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_annual | 所有模块 | 活动量与分母采用匹配年度和地理；披露外推、漫游国家、季节性及负荷变化。Q旁附年度订户服务与唯一通话核对。 | cp_calls; cp_energy; cp_wholesale |
| dq_identity | 每个流及供应方 | 用于生产前确认每个具体原子身份；UUID本身不是供给过程。记录单位、供应范围及未解决引用链。无匹配证据则不提供默认数值或类别通用范围。 | cp_assets; cp_wholesale; cp_terminal |
| dq_quality | 语音功能表现 | 保留编解码器与承载、应答成功率、掉话、时延及语音质量测量的协议与覆盖。仅比较接口、终端范围和质量相容的服务；资费价格不能确立等效性。 | cp_calls |
| dq_complete | 实际物理交换 | 分别报告实测、估计、缺失与不适用。条件行仅可凭路由证据判为不存在；排放因子、空间段证据或设备LCI缺失，则完整生命周期完整性未解决。 | cp_fuels; cp_assets; cp_wholesale; cp_cooling; cp_waste |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| vr_denominator | 参考产出 | 要求Q为正且有限的已连接订户腿分钟，参考产出严格为1 min。核对唯一通话与订户腿数量；Q排除计费取整、重复事件与失败时长，但保留其资源负荷。零使用年度服务不能通过每分钟归一。 | `itu-l1410-2024` |
| vr_finite | 所有计算 | Q、S、L_g、L、终端总主动使用时间和分配驱动总量须正且有限；所有年度量及分数须有限。无法证实、零或负分母必须停止相关结果并报告待审或失败，禁止默认替换。 | `itu-l1410-2024` |
| vr_balance | 每个资源池 | 所有份额须在[0,1]内且有限，各业务之和为一。核对电表、资产、供应投入和寿命末期覆盖；防止电池处理、终端充电、卫星接入及网内路径重复。 | `itu-l1410-2024` |
| vr_boundary | 适用性与完整性 | 要求具备全部限定信息、原子身份、年度数据和供应边界。未解决UUID或所需前景证据缺失必须显式保留，并阻止宣称可直接生产的完整清单。无独立范围与符合性评估，部分接入腿模块不得标为完整端到端语音或全面符合ITU。 | `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 年度移动语音服务资源清单及归一后的订户接入腿分钟；单独标识终端模块 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在更大电信产品系统中使用明确匹配的移动语音腿；披露使用情景的年度服务报告 |
| excluded_use | 无条件全球平均；以部分腿充当完整通话足迹；从平均分配推导边际排放；以计费额度充当已交付语音；避免出行抵扣 |
| required_metadata | 全部参考限定信息；S与Q；接口；语音技术；年度资源总量；分配；供应方阶段矩阵；终端与空间段纳入情况；精确上游数据集锁定 |
| required_quality_disclosure | 测量覆盖、服务质量、估计、UUID缺口、生命周期遗漏、分配与寿命敏感性及不确定性；结构检查不构成科学审批 |
| update_trigger | 网络或编解码器迁移；流量、待机或能源结构变化；漫游或卫星供应方及边界变化；订户使用或资产寿命重大变化 |

## 11. 数据源

| 来源id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF p.437, subclass84131; p.438 adjacent mobile-data exclusions. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 类别边界、蜂窝和卫星路由及呼叫管理纳入；不含定量清单因子 |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services; clauses7.2.2.4,7.2.3.4–7.2.3.5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–7.3.3.9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度服务基准、ICT服务生命周期项目、网络负载变化、物理分配及终端、网络与支持区分。PCR公式为年度清单核算实现；不声称通用能耗强度、码率、寿命或认证。 |
