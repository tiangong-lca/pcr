---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.data-transmission-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 数据传输服务

## 1. 范围与适用性

本PCR跨供应商和品牌，覆盖按使用付费、专为高效数据传输设计的有线或无线设施及服务接入。CPC3.0 84150的精确定义及专用链路排除见`unsd-cpc30-data-transmission`印刷页438；同页84133的交叉引用明确把固定位置按使用付费的卫星数据传输归入84150。覆盖路线可采用共享有线分组/非IP数据设施、固定地面无线/微波接入及固定场址卫星设施，不限于公共互联网。

排除84140下指定点之间供客户专用的有线或无线链路，包括符合该条件的逻辑私有链路。私有链路不能仅因按量计费而并入本类别。客户自有或专属固定卫星地球终端属于设备，其本身不证明通信链路为专用。保留实际合同服务边界、按使用收费及共享设施与专用链路权利。84133移动数据接入方案、842下普通互联网接入/骨干以及数据中心托管是不同参考服务；内部承载其流量不表示其完整客户产品属于84150。技术名称、每GB账单或共享物理骨干本身不足以建立适用性。

归一前明确一个交接点/协议/服务水平/容量/路线一致的服务层。年度服务使用结果必须保留，包含可用容量、零使用接入、空闲电力、失败传输、重试、信令、冗余及资产生命周期负荷。每交付GB结果是补充的年度平均服务因子，不代表每GB具有相同边际影响或完整单次交易足迹。本PCR不指定通用每GB耗电量、开销比例、延迟、可用性或丢失阈值。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.data-transmission-services |
| classification_refs | CPC3.0 84150 Data transmission services；语义背景不构成映射接受 |
| covered_products | 高效数据传输设施的按量接入：符合范围的共享有线非IP/IP数据传输、固定无线/微波及固定位置按使用付费卫星数据传输 |
| excluded_products | 客户专用指定点链路，包括符合条件的逻辑私有链路；移动数据接入方案；普通互联网接入/骨干；独立参考服务的托管/存储/应用处理 |
| representative_product | 固定交接点按量数据服务，报告年度运行，并按明确接口、质量及使用场景补充表达为一个已交付十进制GB服务包 |
| production_route | 所需客户驻地设备经有线/固定无线/卫星接入、传输/控制/核心网及供应商段，至明确的接收服务端口 |
| market_state | 具有实测接收交接点受理及明确服务权利的在运营按使用收费传输服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 采用符合范围的按量传输服务，在指定服务交接接口间交付客户服务数据单元 |
| How much | 补充交换参考：一个服务包，在一致接口/报头/质量场景下交付1十进制GB已受理服务数据单元字节；独立保留完整年度服务结果 |
| How well | 明确服务端口及协议层、数据受理标准、方向/扇出、容量/吞吐、延迟/抖动、丢失/完整性、可用性及保护配置；不同服务水平/接口场景不混合 |
| How long or cycle | 在声明服务水平内交付；清单和流量来自一个代表性的连续十二个月服务使用期，披露实际日期、容量小时及跨入/跨出在制 |
| reference_flow_link | data_delivery |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已交付十进制1GB数据传输服务包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 按使用收费及非专用服务适用性；源/目的端口及地理；有线/固定无线/固定卫星路线；协议及计量层；精确SDU/报头/填充/压缩/加密计数规则；接收受理及去重键；方向及接收方/扇出规则；GB/字节/比特约定；流量和失败/重试场景；日历期间；年度可用容量及预留小时；服务水平、延迟/抖动/丢失/完整性及中断；保护/冗余；供应商段/CPE边界；资产寿命及分配 |

此处item计数一个固定1GB交付服务包，不是信息量属性，也不表示任意物品等于一个GB。计数属性/单位组身份已核实，精确服务产品流UUID仍未解决。1GB =10^9个八位字节（octet），GiB =2^30字节，不得默认为GB（`nist-binary-prefixes`）。

ITU-T L.1410第7.2.2.3–7.2.2.4条在适用时规定年度网络/服务使用，并允许补充特定单位。本PCR保留该年度功能：即使零交付，也报告当年明确的设施/服务人群、可用容量时间、服务水平/流量场景及完整归属年度清单Q_year。本PCR另选1GB服务包交流交换量，ITU并未直接规定1GB是通用功能单位。D_oct为相同年度内目标服务层实测唯一受理SDU字节数，D_GB=D_oct/10^9。D_GB为正时，补充每包数量为Q_year/D_GB。零交付时保留年度服务功能报告，并将每GB清单标为不可用/不确定，绝不把资源负荷变为零或声称已成功归一至1GB。

SDU定义固定在声明的客户侧服务接入点及协议层。按明确报头规则计SDU内部字节，D_oct排除低层成帧、填充、纠错及控制开销，但保留其资源负荷。无证据不得把IP/帧总量称为应用唯一负载。在接收交接点对同一SDU的供应商重传副本去重；客户重新提交、压缩/重构及应用重复需明确层级关联，不能采用通用换算。真正不同的双向交付分别计数，不能把同一交付单元在入口和出口各计一次。扇出须声明是否按各目标接收方计交付；对同一接收方的重复不是额外交付。不兼容定义分开报告。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_package_count | 参考产品 | 物品数量 | item | 一个产出item恰为明确的1GB交付服务包，全部交换按每参考流计。服务包数由已受理字节推导，不由价格、标称链路速率或假设的信息量属性UUID推导。 |
| decimal_data | 交付台账 | 数据量 | octet; GB | D_GB=D_oct/1000000000。一个octet为8比特；GiB采用1073741824字节，须明确换算。保留计数器单位、溢出/重置及比特/字节区别。 |
| delivery_boundary | 数据交付 | 数据量 | octet | 源/接收端核对须明确服务层、SDU及报头规则、方向/接收方和唯一受理。尝试、线上、计费、确认及已交付字节分别保留；传输确认本身不证明更高应用层受理。 |
| sdu_reference_boundary | 交付台账及data_delivery | 数据量 | octet | SDU定义固定在声明的客户侧服务接入点及协议层。按明确报头规则计SDU内部字节，D_oct排除低层成帧、填充、纠错及控制开销，但保留其资源负荷。无证据不得把IP/帧总量称为应用唯一负载。在接收交接点对同一SDU的供应商重传副本去重；客户重新提交、压缩/重构及应用重复需明确层级关联，不能采用通用换算。真正不同的双向交付分别计数，不能把同一交付单元在入口和出口各计一次。扇出须声明是否按各目标接收方计交付；对同一接收方的重复不是额外交付。不兼容定义分开报告。 |
| electrical_units | 购入电力 | 能量 | MJ | 实测千瓦时乘3.6转换为兆焦。全站、UPS、冷却及CPE供电损耗只计一次，不重复已含于购入电力的配电/变压损耗。 |
| electricity_lv_identity | network_electricity_lv, cpe_electricity, support_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 已核实的能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`采用兆焦1及千瓦时3.6，不验证中压流。 |
| asset_calendar | 网络及CPE资产 | 物品数量；长度；质量；体积 | item; m; kg; m3 | 年度当量采用有依据的总日历寿命及安装/退役日期。为服务持有的闲置、待机、关机及维修日均纳入。按需采用实测千克/件、千克/米或千克/立方米，千克存量不再乘质量因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确且符合范围的按量服务及年度容量/使用场景，位于规定客户侧端口间，包含所需CPE及独立供应商传输段 |
| starting_condition_role | 声明传输交接点及年度供给；设备及购入供应商服务保留上游生命周期 |
| product_classification_scope | 84150按使用收费高效数据传输，包括固定场址按量卫星；排除客户专用链路及不同移动/互联网参考服务 |
| recursive_input_rule | 各购入同类服务段在其交接点、协议层/参考单位及生命周期边界记录；链接供应商数据并于该边界终止递归，不重复加入已含节点、电力、终端或制造/寿命终止 |
| upstream_dataset_requirement | 匹配的电力/材料供应、网络/CPE制造及运输、处理，以及供应商传输/可用性清单，具有精确参考单位及边界核对 |
| disclosure | 服务权利及资费类型；客户端口/协议层；SDU计数；目标流量/服务水平/容量场景；实际路线和共享资源；所需CPE所有权/包范围；供应商段；年度及零交付报告；分配、遗漏及身份缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_network | 纳入双端服务端口所需CPE，以及全部可归属接入、有线/固定无线/微波回传、交换/路由/控制、供电/冷却、配套基础设施、制造、运输、运行、维护和寿命终止。实际其他硬件/材料/化学品/排放分别作为原子交换。完整结果止于声明的服务端口；端口外下游应用计算机或内容处理另行披露，不得暗示已覆盖。 | itu-l1410-2024 |
| boundary_satellite | 使用卫星时纳入固定地球终端及应归属空间、发射、地面段生命周期、场站/控制电力和处置，采用一致供应商/容量/寿命分配。专属固定客户终端本身不使通信服务成为专用链路。供应商已含终端/地面电力不再加入。高空排放/再入及其他缺失影响覆盖保持明确。 | unsd-cpc30-data-transmission; arcep-ict-gap-2023 |
| boundary_availability | 纳入年度空闲、可用/预留共享设施容量、中断/测试、失败交付、重试、控制、纠错、填充及保护资源。它们不能因不属于交付字节而变为零。一个完整全包供应商清单与独立可用小时基线加可变传输清单区分，绝不相加重叠基线。 | itu-l1410-2024 |
| boundary_support | 纳入应归属开通、网络管理、软件、计费、办公及现场出行；购入托管/出行采用完整声明边界，不重复自有场址能源/资产。按质量、能源、环境重要性和累积效应综合评价截断；租赁/既有设备及缺测不证明零负荷。披露土建/建筑范围，包括可选数据中心建筑排除及敏感性。 | itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| network | 按量数据接入及传输 | required | 所有符合范围路线；交换按实际存在纳入 | 年度传输、可用性及补充交付产出 | 1 item1GB服务包 |
| assets | 网络基础设施供应及退役 | required | 完整供应商服务之外的自有/租赁资产 | 日历寿命制造/运输及寿命终止当量 | 每参考流 |
| cpe | 固定交接点设备 | required | 明确源/接收端口所需设备 | CPE生命周期及电力 | 每参考流 |
| support | 服务管理及维护 | required | 应归属开通/软件/计费/现场工作 | 支持负荷 | 每参考流 |

### 过程：按量数据接入及传输（`network`）

#### 输入

##### 产品流

###### 低压网络电力（`network_electricity_lv`）

计算规则：`normalize_delivery`。仅实际地理/年度/消费组合匹配的低于1千伏终端供电适用，已含中压至低压及末端配电损耗不得再加。传输、接入/控制、冷却/UPS及空闲计量池分开。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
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
  - 下限：min(H_network_electricity_lv)
  - 上限：max(H_network_electricity_lv)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 network_electricity_lv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 中压网络电力（`network_electricity_mv`）

计算规则：`normalize_delivery`。实际中压购电时保留自有变压边界，同一购电不得在低压行重计，身份仍未解决。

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
  - 下限：min(H_network_electricity_mv)
  - 上限：max(H_network_electricity_mv)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 network_electricity_mv
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 备用柴油（`backup_diesel`）

计算规则：`normalize_delivery`。纳入备用测试及中断运行，上游燃料供应排除另行建模的现场燃烧。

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
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却补水（`cooling_water`）

计算规则：`water_balance`; `normalize_delivery`。实际水冷设施适用，按共同水质量基准核对液体输入及存量。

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

###### R410A补充（`r410a_input`）

计算规则：`normalize_delivery`。仅R410A系统适用，本行只计独立购入的散装补充制冷剂。完整设备清单已含工厂预充不得再次作为散装补充输入，但所含质量仍是库存边界外部带入。其他实际制冷剂另列化学特定流，采购不自动等于释放。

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

###### 购入地面数据段（`upstream_data`）

计算规则：`normalize_delivery`。采用供应商精确接收单位层/报头/服务水平定义，仅按实测跨层核对换算，已含上游失败/空闲/资产阶段不重计。

- 选定流：交付十进制1GB的数据传输段服务
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`

###### 购入固定位置卫星数据（`satellite_data`）

计算规则：`normalize_delivery`。仅实际按使用付费固定卫星服务适用，明确空间/发射/地面生命周期及终端交接点。供应商段与地面段及自有CPE分开。

- 选定流：交付十进制1GB的固定位置卫星数据传输服务
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`; `arcep-ict-gap-2023`

###### 预留共享数据设施接入（`reserved_data_access`）

计算规则：`normalize_delivery`。按端口、可调度容量、服务水平及保护记录实际共享设施接入/可用小时，包括零传输。这不是客户专用指定点链路。采用一个完整全包供应商清单，或本基线加独立仅含可变传输数据。

- 选定流：预留共享数据传输接入容量服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`

###### 预留固定卫星接入（`reserved_satellite_access`）

计算规则：`normalize_delivery`。记录轨道/波束、频段/带宽或吞吐、固定交接点、服务水平及预留小时，零交付也纳入独立空间/发射/地面可用性基线。全包卫星清单已含基线不得再加。

- 选定流：预留固定位置卫星数据接入容量服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`; `arcep-ict-gap-2023`

#### 输出

##### 产品流

###### 补充交付GB服务包（`data_delivery`）

恰好1item是固定补充参考，仅在实测年度交付为正时成立。基本年度服务功能结果独立保留，本固定产出绝不再次分配或相除。

- 选定流：已交付十进制1GB数据传输服务包
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_delivery`
- 来源：`itu-l1410-2024`; `nist-binary-prefixes`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：item
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收R410A外部再用（`recovered_r410a`）

计算规则：`normalize_delivery`。仅独立回收散装气体作为已核实可再用产品外运且接收方认可时适用。内部回收保留在库存边界内。留在外运设备中的气体是设备内含退出，不是第二次散装产品/废物外运。与废物外运分开，不自动抵扣避免生产。

- 选定流：回收R410A制冷剂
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
  - 下限：min(H_recovered_r410a)
  - 上限：max(H_recovered_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 回收R410A废物外运（`waste_r410a`）

计算规则：`normalize_delivery`。记录实际独立外运再生/销毁的散装废气千克，现场平衡扣除一次。外运/退役设备内残余气体按设备内含退出质量跟踪，除非退出前已独立回收，否则不同时作为本散装废物。后续处理释放归独立处理数据。

- 选定流：废R410A制冷剂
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
  - 下限：min(H_waste_r410a)
  - 上限：max(H_waste_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却排污水（`cooling_blowdown`）

计算规则：`water_balance`; `normalize_delivery`。送处理废水与蒸发及漂水分开，不是直接基本水排放。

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
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 冷却蒸发（`water_vapour`）

计算规则：`water_balance`; `normalize_delivery`。独立记录该纯水释放，有依据水平衡保留存量、密度、其他输出及化学品。未知损失不自动视为蒸发。

- 选定流：水蒸气，排至空气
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
  - 下限：min(H_water_vapour)
  - 上限：max(H_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却液滴漂移（`water_drift`）

计算规则：`water_balance`; `normalize_delivery`。独立记录该纯水释放，有依据水平衡保留存量、密度、其他输出及化学品。未知损失不自动视为蒸发。

- 选定流：水滴，排至空气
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
  - 下限：min(H_water_drift)
  - 上限：max(H_water_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油二氧化碳（`diesel_co2`）

计算规则：`combustion_species`; `normalize_delivery`。采用实际机组/负载/治理措施匹配的实测或有记录物种因子及年度燃料质量，保留物种单位，不加入电网发电排放。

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
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油氮氧化物（`diesel_nox`）

计算规则：`combustion_species`; `normalize_delivery`。采用实际机组/负载/治理措施匹配的实测或有记录物种因子及年度燃料质量，保留物种单位，不加入电网发电排放。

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
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_nox)
  - 上限：max(H_diesel_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油细颗粒物（`diesel_pm25`）

计算规则：`combustion_species`; `normalize_delivery`。采用实际机组/负载/治理措施匹配的实测或有记录物种因子及年度燃料质量，保留物种单位，不加入电网发电排放。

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
  - 下限：min(H_diesel_pm25)
  - 上限：max(H_diesel_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-32释放（`hfc32_air`）

计算规则：`refrigerant_release`; `normalize_delivery`。按设备加库存边界释放及有记录的实际释放组成计算物种质量，不采用二氧化碳当量流。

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
  - 下限：min(H_hfc32_air)
  - 上限：max(H_hfc32_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc32_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-125释放（`hfc125_air`）

计算规则：`refrigerant_release`; `normalize_delivery`。按设备加库存边界释放及有记录的实际释放组成计算物种质量，不采用二氧化碳当量流。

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
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc125_air)
  - 上限：max(H_hfc125_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc125_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：网络基础设施供应及退役（`assets`）

#### 输入

##### 产品流

###### 数据网络分组路由器年度制造当量（`packet_router_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。实际接入/核心网/路由控制配置，供应商制造排除另计运行。

- 选定流：数据网络分组路由器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 铜对线缆制造当量（`copper_pair_cable_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅实际符合84150的共享设施路线适用，不是普通互联网接入或专用私有链路。记录实际在役电缆米数、对数/线径/护套及供应商/称重实测千克/米，不用导体米数替代。完整供应商段或资产总成已含线缆时排除。

- 选定流：双绞铜线通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 同轴电缆制造当量（`coaxial_cable_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅实际合格的按使用收费非专用数据服务适用，同轴接入技术本身不证明范围。记录精确电缆规格、在役米数及实测千克/米，与完整供应商/总成纳入互斥。

- 选定流：同轴数据传输电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 非IP交换机制造当量（`nonip_switch_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。实际非IP数据交换适用，声明协议、型号及实测千克/件。同一多协议设备已作为路由器计入时仅计一次并按功能共享，不虚构第二台设备或重复供应商包。

- 选定流：非IP数据网络交换机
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
  - 下限：min(H_nonip_switch_asset)
  - 上限：max(H_nonip_switch_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 nonip_switch_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光纤电缆年度制造当量（`fibre_cable_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。实际共享有线路线长度、规格及容量份额。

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

###### 点对点微波无线收发机年度制造当量（`microwave_radio_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。供应商共享微波路线，不表示客户持有专用链路，明确天线/场址包范围。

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
  - 下限：min(H_microwave_radio_asset)
  - 上限：max(H_microwave_radio_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 microwave_radio_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定无线数据接入基站年度制造当量（`fixed_radio_node_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。实际固定位置数据接入适用，声明代际及容量；无线技术名称不使服务变为移动订阅。

- 选定流：固定无线数据接入基站
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸蓄电池年度制造当量（`lead_battery_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅实际此备用化学体系适用，其他实际电池类型另列。处理换算保持千克。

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

###### 钢制电信塔架年度制造当量（`steel_tower_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅在其他供应商资产包之外时适用，混凝土基础独立划界。

- 选定流：钢制电信塔架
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
  - 下限：min(H_steel_tower_asset)
  - 上限：max(H_steel_tower_asset)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 steel_tower_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 钢筋混凝土无线塔基础年度制造当量（`concrete_foundation_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。记录实际基础体积及千克/立方米，供应商清单中钢筋只包含一次。

- 选定流：钢筋混凝土无线塔基础
- 流属性/单位：体积 / m3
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

###### 退役数据网络分组路由器（`waste_packet_router`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废数据网络分组路由器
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
  - 下限：min(H_waste_packet_router)
  - 上限：max(H_waste_packet_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_packet_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役双绞铜线通信电缆（`waste_copper_pair_cable`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅相同合格路线及同一实物资产适用。按未分配年度电缆米数乘实测千克/米，或设备件数乘实测千克/件计算寿命终止质量；保留收集、未取出材料及处理去向，不重复供应商/总成寿命终止。

- 选定流：废双绞铜线通信电缆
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
  - 下限：min(H_waste_copper_pair_cable)
  - 上限：max(H_waste_copper_pair_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_copper_pair_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役同轴数据传输电缆（`waste_coaxial_cable`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅相同合格路线及同一实物资产适用。按未分配年度电缆米数乘实测千克/米，或设备件数乘实测千克/件计算寿命终止质量；保留收集、未取出材料及处理去向，不重复供应商/总成寿命终止。

- 选定流：废同轴数据传输电缆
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
  - 下限：min(H_waste_coaxial_cable)
  - 上限：max(H_waste_coaxial_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_coaxial_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役非IP数据网络交换机（`waste_nonip_switch`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅相同合格路线及同一实物资产适用。按未分配年度电缆米数乘实测千克/米，或设备件数乘实测千克/件计算寿命终止质量；保留收集、未取出材料及处理去向，不重复供应商/总成寿命终止。

- 选定流：废非IP数据网络交换机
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
  - 下限：min(H_waste_nonip_switch)
  - 上限：max(H_waste_nonip_switch)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_nonip_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役光纤电缆（`waste_fibre_cable`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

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
  - 下限：min(H_waste_fibre_cable)
  - 上限：max(H_waste_fibre_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fibre_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役点对点微波无线收发机（`waste_microwave_radio`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废点对点微波无线收发机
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
  - 下限：min(H_waste_microwave_radio)
  - 上限：max(H_waste_microwave_radio)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_microwave_radio
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役固定无线数据接入基站（`waste_fixed_radio_node`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废固定无线数据接入基站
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
  - 下限：min(H_waste_fixed_radio_node)
  - 上限：max(H_waste_fixed_radio_node)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fixed_radio_node
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役固定式铅酸蓄电池（`waste_lead_battery`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废固定式铅酸蓄电池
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
  - 下限：min(H_waste_lead_battery)
  - 上限：max(H_waste_lead_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lead_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役钢制电信塔架（`waste_steel_tower`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废钢制电信塔架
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
  - 下限：min(H_waste_steel_tower)
  - 上限：max(H_waste_steel_tower)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_steel_tower
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役钢筋混凝土无线塔基础（`waste_concrete_foundation`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废钢筋混凝土无线塔基础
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
  - 下限：min(H_waste_concrete_foundation)
  - 上限：max(H_waste_concrete_foundation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_concrete_foundation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：固定交接点设备（`cpe`）

#### 输入

##### 产品流

###### 固定交接点客户驻地路由器年度制造当量（`cpe_router_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。纳入双端实际完整CPE，集成调制解调器/电源与独立设备分开。

- 选定流：固定交接点客户驻地路由器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cpe_router_asset)
  - 上限：max(H_cpe_router_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 cpe_router_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铜对终接设备制造当量（`copper_modem_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅明确的合格84150服务实际使用此铜对终接时适用，不是所有DSL/互联网/专用链路产品均属本类。记录完整型号配置、实际数量及实测千克/件。其他CPE总成或供应商服务已含调制解调器时排除。

- 选定流：铜对数据终接调制解调器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`

###### 同轴终接设备制造当量（`coaxial_modem_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。实际合格按量共享设施数据服务的同轴终接适用。声明完整型号配置及实测千克/件，普通互联网接入或专用链路参考服务仍排除。集成/供应商已含硬件不再加入。

- 选定流：同轴数据终接调制解调器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`

###### 光网络终端年度制造当量（`optical_terminal_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。仅独立提供且未含于其他完整CPE数据的光终端适用。

- 选定流：光网络终端
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`

###### 固定无线数据调制解调器年度制造当量（`fixed_radio_modem_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。实际固定位置端点调制解调器，记录无线配置，排除已含于完整CPE包的模块。

- 选定流：固定无线数据调制解调器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fixed_radio_modem_asset)
  - 上限：max(H_fixed_radio_modem_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 fixed_radio_modem_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定卫星地球终端年度制造当量（`satellite_terminal_asset`）

计算规则：`asset_equivalents`; `normalize_delivery`。按供应商定义把实际固定天线/射频/调制解调终端作为一个完整设备产品纳入，不重复其已含组件或供应商已含终端生命周期。

- 选定流：固定卫星地球终端
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`; `arcep-ict-gap-2023`

###### 固定CPE电力（`cpe_electricity`）

计算规则：`normalize_delivery`。采用双端完整插座/输入电力实测，包含调制解调器/终端空闲及一次电源损耗，与供应商已含地面/CPE电力分开。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_power`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cpe_electricity)
  - 上限：max(H_cpe_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 cpe_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 退役固定交接点客户驻地路由器（`waste_cpe_router`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废固定交接点客户驻地路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cpe_router)
  - 上限：max(H_waste_cpe_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cpe_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役铜对数据终接调制解调器（`waste_copper_modem`）

计算规则：`asset_equivalents`; `normalize_delivery`。相同且独立纳入的合格终接设备采用年度件数当量乘实测千克/件及有记录收集/处理比例。集成/供应商已含设备及寿命终止路线保持互斥。

- 选定流：废铜对数据终接调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_copper_modem)
  - 上限：max(H_waste_copper_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_copper_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役同轴数据终接调制解调器（`waste_coaxial_modem`）

计算规则：`asset_equivalents`; `normalize_delivery`。相同且独立纳入的合格终接设备采用年度件数当量乘实测千克/件及有记录收集/处理比例。集成/供应商已含设备及寿命终止路线保持互斥。

- 选定流：废同轴数据终接调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_coaxial_modem)
  - 上限：max(H_waste_coaxial_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_coaxial_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役光网络终端（`waste_optical_terminal`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废光网络终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_optical_terminal)
  - 上限：max(H_waste_optical_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_optical_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役固定无线数据调制解调器（`waste_fixed_radio_modem`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废固定无线数据调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fixed_radio_modem)
  - 上限：max(H_waste_fixed_radio_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fixed_radio_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役固定卫星地球终端（`waste_satellite_terminal`）

计算规则：`asset_equivalents`; `normalize_delivery`。采用同一未分配年度当量及正确件/米/立方米/千克转换形成预期寿命终止质量，核对处理、收集及保留材料，不重复供应商寿命终止。

- 选定流：废固定卫星地球终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cpe_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_satellite_terminal)
  - 上限：max(H_waste_satellite_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_satellite_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：服务管理及维护（`support`）

#### 输入

##### 产品流

###### 支持电力（`support_electricity`）

计算规则：`normalize_delivery`。仅网络/CPE及购入计算池之外的独立低压办公/软件/开通/计费电力。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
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
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 现场维护出行（`field_travel`）

计算规则：`normalize_delivery`。采用实际此方式出行及完整运输数据，不再重复燃料/车辆生命周期。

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

###### 购入管理计算（`cloud_management`）

计算规则：`normalize_delivery`。实际外部托管网管/开通/计费计算适用，声明虚拟CPU/内存、可用性及供应商能源/硬件范围。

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
  - 下限：min(H_cloud_management)
  - 上限：max(H_cloud_management)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud_management
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_direct | 优先直接归属专用实测资源，再建立独立年度负荷池，分母包含全部共享服务/用户及非目标流量。接入/控制、传输、CPE、冷却和支持驱动不同时分池。不得仅按价格或标称宣传吞吐分配。 | itu-l1410-2024 |
| allocation_load_idle | 流量敏感共享传输按实测承载流量或已验证资源负载模型分配。拆分负载无关的可用/空闲池，按有依据的接入/容量时间或其他合理物理驱动在全部共享服务间分配。纳入拥塞、失败工作、重试、保护及有效预留。用电力/资源实测验证驱动，不假定线性通用每GB耗电关系。 | itu-l1410-2024 |
| allocation_cpe | 按物理服务用途及完整功能/用户分配所需CPE；单服务专属CPE即使零交付也可具有份额1。共享待机/制造不能分别完整计给每项服务。供应商已含CPE及电力从重复前景池中排除。 | itu-l1410-2024 |
| allocation_supplier | 核对各供应商段原生单位、协议层、接收标准、报头规则、期间及生命周期边界。采用一个全包供应商清单，或独立预留基线与仅含可变传输的输入。仅每交付单位因子不能建立零使用预留负荷。供应商单位清单已含失败/重试时不再加入相同数量。换算/基线证据缺失须待审，不能置零。 | itu-l1410-2024 |
| allocation_once | 先计算未分配年度物理、资产及污染物数量，仅应用一次目标服务份额形成年度Q_year，再除以相同服务层正D_GB。已直接归属目标的供应商记录采用份额1。固定data_delivery产出为1item，绝不再次分配/相除。年度及交付GB结果采用同一负荷池模型。 | itu-l1410-2024 |
| allocation_support_recovery | 支持按实际工作/时间/交易或其他已验证匹配物理驱动归属；有理由的经济后备方法须完整同年负荷池及敏感性。记录供应商回收/处理约定及实物回收制冷剂外运，不自动抵扣避免生产或重复寿命终止。重要替代回收/分配方案仍须独立审查。 | itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_delivery | network | 年度功能及已受理交付 | 合同、源及接收端口台账 | 服务权利；资费；源/目的端口；协议/层；SDU/报头规则；压缩/加密；唯一单元/方向/接收方/偏移；提供/线上/尝试/受理/计费字节；重复/重试/控制；时间戳；损坏/丢失/延迟/抖动；期初/期末队列；预留/容量/服务水平/中断 | 建立适用性及一致场景，核对同层源/目的受理、计数器重置和计费；按接收方对同单元副本去重，与真实双向/扇出分开。记录年度容量/使用功能及全部年内资源/交付事件，包含跨入/跨出工作；后续跟踪分开 | octet; bit; GB; h; rate; time | 连续计数及月结 | 相同完整连续十二个月；较晚队列截止单独注明日期 | 全部明确目标端口/流量，含共享年度供给的零使用客户 | 每参考流 | 合同及拓扑；计数模式；端点受理轨迹；已验证层/单位换算；质量及未知数据覆盖 |
| cp_energy | network | 网络电力 | 校准电表及账单 | 场址；电压；供电交付/组合；千瓦时；电表层级；接入/核心网/传输/冷却/UPS/空闲边界；分配驱动 | 将购入及分表总量核对为独立年度原始池，保留待机/中断/测试。千瓦时转兆焦，各应用一次annual_allocation及normalize_delivery；缺失电表仅按经验证模型和不确定性建模 | kWh; MJ | 分时计量及月账单 | 相同完整十二个月 | 全部自有/租赁纳入传输及控制场址 | 每参考流 | 校准；账单；层级核对；模型验证及缺测比例 |
| cp_fuel | network | 备用柴油及各空气物种 | 燃料存量及机组记录 | 期初/期末存量；外部接收/输出；密度；质量；发动机/负载/控制/小时；各物种实测或因子/单位 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对质量消耗及运行日志，取得实际发动机/负载/治理措施匹配实测或因子；在唯一分配及归一前计算combustion_species 按来源核对各股净排放与同边界总量。 | kg; h; kg pollutant/kg fuel | 每次接收/运行及年度平衡 | 相同完整十二个月 | 仅纳入自有场址备用机组 | 每参考流 | 存量盘点；燃料密度；匹配发动机证据；因子来源及不确定性 |
| cp_cooling | network | 水/制冷剂输入、释放及外运 | 计量、存量及维修记录 | 期初/期末存水；输入/排污/蒸气/漂水/其他输出；密度/温度/水比例；设备加库存制冷剂存量；外部散装接收/输出；新/预充设备带入充注量；离开设备残余充注量；散装与设备内含核对；内部转移；完整释放物种分数；回收产品/废物分类及接收方；处理路线 | 按存量及实际水比例核对water_balance。制冷剂设备加库存为单边界，内部回收/充注抵消，仅外部转移跨界。取得有限完整释放组成及独立散装产品/废物与设备内含输出质量，不把工厂充注重复为散装补充，再各分配/归一一次 | m3; kg | 月度计量及每次维修/外运 | 相同完整十二个月 | 纳入网络冷却系统 | 每参考流 | 校准计量；水平衡；维修单；组分证据；转移及废物处理记录 |
| cp_upstream | network | 购入传输及预留可用性 | 供应商合同、计数及生命周期数据 | 供应商及交接点；原生单位/协议层/报头/受理；传输字节及失败/重试状态；预留小时；共享容量/服务水平；资费；全包或可变/基线范围；自有/供应商CPE；制造/运行/寿命终止；卫星轨道/波束/频段/空间发射地面寿命容量范围 | 按实际实测跨层/GB换算核对供应商原生量与目标单位，不用通用开销比例。完整全包与拆分基线/可变模式互斥。零传输也采集预留可用性。已归属目标的供应商原始量在最终除目标D_GB前采用份额1 | item; GB; octet; h; capacity | 月度及合同/拓扑变化 | 相同完整十二个月 | 各独立地面/固定卫星供应商段及声明设备 | 每参考流 | 供应商参考定义；年度/基线清单；计量单位桥接；交接点及已含阶段图；证据缺口 |
| cp_assets | assets | 各网络资产及寿命终止路线 | 拓扑/地理信息、资产台账及供应商清单 | 型号；标称在役件/米/千克/立方米数量；安装/退役日期；日历寿命；闲置/关机/维修持有；千克/件、千克/米、千克/立方米；共享驱动；收集/处理/保留；已含阶段 | 调查实际支撑硬件及土建，核对包范围及日期，举证寿命和质量换算；先形成未分配年度asset_equivalents再各分配归一一次，仅上游未含时独立建模预期寿命终止 | item; m; kg; m3; year | 年度调查及更换事件 | 相同研究年；寿命证据单独注明日期 | 实际分组/非IP交换、光缆/铜对/同轴、固定无线/微波、备用及场址配套资产 | 每参考流 | 资产台账；供应商完整包及清单；称重/图纸；寿命/退役依据；处理/保留路线 |
| cp_cpe_assets | cpe | 所需固定CPE及寿命终止 | 端点库存及供应商包数据 | 端口/设备标识；路由器/铜对/同轴/光/无线/卫星终端型号；完整包及组件重叠；数量；日历持有/寿命；千克/件；功能/用户；供应商纳入；寿命终止路线 | 核对双端及实际客户/供应商所有权，完整所需设备及集成部件只纳入一次。采用未分配日历asset_equivalents、物理服务份额及唯一归一；无依据对端范围保持缺口 | item; kg; year; h | 年度库存及变更 | 相同完整研究年，寿命有依据 | 供应商服务未含的源/接收固定CPE及地球终端 | 每参考流 | 端口库存；设备包；称重/寿命记录；重叠审计；供应商及寿命终止边界 |
| cp_cpe_power | cpe | CPE及终端电力 | 输入/插座电力实测 | 设备/端口；插座千瓦时；实际配置；流量及空闲状态/小时；电源边界；全部支持用户/功能；供应商纳入 | 按代表状态测完整路由器/调制解调器/地球终端输入电力，零流量保留待机，电源损耗只计一次。核对全部功能及供应商重叠，先形成年度原始池再各分配归一一次 | kWh; MJ; h | 计量试验及分时/月度人群加权 | 代表相同完整年度及状态组合 | 双端服务交接点所需CPE | 每参考流 | 电表校准；状态抽样；年度外推；待机/负载核对及不确定性 |
| cp_support | support | 支持电力/出行/计算 | 工时、账单及供应商清单 | 工单；管理/软件/计费工时；低压千瓦时；出行方式/人公里；虚拟机小时/虚拟CPU/内存；供应商边界；全部服务驱动 | 优先直接归属目标工作，核对全部被支持服务的共享工作，完整购入出行/云资源与自有场址能源及设备分开。建立年度池后分配再归一一次 | kWh; person-km; h | 月度及每次现场访问 | 相同完整十二个月 | 运维中心、办公、现场路线及外部管理计算 | 每参考流 | 工时抽样；收据；账单/配置；全池及边界核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| delivered_data | data_delivery | 按明确接收端口/协议层及同年受理时间戳，从唯一受理目标SDU形成D_oct。按已验证标识/偏移对各方向/目标接收方只计一次，重试、重复、低层开销、损坏、计费及计数器重置分别核对。D_GB=D_oct/1000000000。记录GiB须先按1073741824字节/GiB转换后再除10^9。未知交付或层级桥接不能从标称速率推测。 | cp_delivery；受理SDU字节；层/报头/接收方定义 | 同年D_oct及D_GB，附质量和完整性场景 | nist-binary-prefixes; itu-l1410-2024 |
| annual_allocation | 除data_delivery外的所有清单行 | 各独立年度资源池f为目标服务层物理驱动总量除以全部服务/用户完整驱动总量。年度原始量乘f形成目标年度清单Q_year。直接归属目标记录f=1，完整池全部份额之和为1。按有依据驱动拆分流量敏感及可用/空闲资源，不能因零交付而使预留或失败工作负荷消失。资产/污染物方法先产生原始未分配量。 | 完整年度原始池；全部共享用户/服务；已验证驱动；相关协议 | 除交付GB前的年度服务功能清单Q_year | itu-l1410-2024 |
| normalize_delivery | 除data_delivery外的所有清单行 | 固定data_delivery产出保持1item。其他交换每1GB服务包补充数量为Q_year/D_GB，采用annual_allocation已形成的Q_year，并要求有限且为正的同场景D_GB，本规则不再次应用分配份额。保留必须的完整年度设施/容量/服务水平/使用结果及Q_year，即使零交付；此时每GB归一仍不可用/不确定，不能置零或成功通过。 | Q_year；cp_delivery；正D_GB；annual_allocation结果 | 每参考流补充年度平均交换 | itu-l1410-2024; nist-binary-prefixes |
| period_quality | data_delivery | 年度平均交付GB因子采用同年资源归属及接收完成事件。保留期初/跨入及期末/跨出传输队列、其全部年内资源使用，以及独立后续重试/跟踪。不得用较晚截止的提交队列成功量除年度Q_year并称完整传输足迹。质量按协议/服务水平/方向/路线分层；仅兼容定义按实测量加权汇总。 | cp_delivery；年度资源事件；受理/完成时间；队列；服务水平指标 | 年度质量/吞吐背景，区别于完整队列研究 | itu-l1410-2024 |
| asset_equivalents | packet_router_asset, copper_pair_cable_asset, coaxial_cable_asset, nonip_switch_asset, fibre_cable_asset, microwave_radio_asset, fixed_radio_node_asset, lead_battery_asset, steel_tower_asset, concrete_foundation_asset, waste_packet_router, waste_copper_pair_cable, waste_coaxial_cable, waste_nonip_switch, waste_fibre_cable, waste_microwave_radio, waste_fixed_radio_node, waste_lead_battery, waste_steel_tower, waste_concrete_foundation, cpe_router_asset, copper_modem_asset, coaxial_modem_asset, optical_terminal_asset, fixed_radio_modem_asset, satellite_terminal_asset, waste_cpe_router, waste_copper_modem, waste_coaxial_modem, waste_optical_terminal, waste_fixed_radio_modem, waste_satellite_terminal | 原始年度资产当量等于标称在役量乘研究日历年内为服务持有比例，再除有依据总寿命年数。含闲置/关机/维修持有，不按开机小时。寿命终止千克按实测千克/件、千克/米或千克/立方米，千克存量保持千克。核对收集/处理/保留比例；上游已含寿命终止不再加。应用一次annual_allocation后再一次normalize_delivery。 | cp_assets；cp_cpe_assets；日期；日历寿命；数量；实测质量换算；寿命终止比例 | 原始年度资产及独立预期寿命终止量，再形成年度/每包结果 | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | 燃料消耗质量等于期初存量加外部接收，减期末存量及非发电外部输出减燃前泄漏和报废量。体积记录采用实际密度。各污染物按实测总量或发动机/负载/控制匹配因子及原始燃料质量计算，不提供默认因子。随后annual_allocation及normalize_delivery各一次。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_fuel；燃料质量/密度；各物种实测/因子 | 各年度及每包燃烧物种质量 | itu-l1410-2024 |
| refrigerant_release | hfc32_air, hfc125_air | 设备及场内库存构成单一边界。原始释放等于期初设备/库存质量加外部散装接收和新进入/预充设备所含制冷剂，减期末设备/库存质量、外部散装输出和离开边界设备所含制冷剂。各输入/输出类别互斥，包含实际外运回收散装产品/废物。整机清单已含工厂预充在本物理平衡中计入，但不重复作为散装补充输入；带充设备退出不再重复计为独立回收气体外运。内部充注/回收抵消，不再次扣除。负平衡须调查。按实际有记录释放组成推导各物种，再各分配归一一次。全部组分质量分数有限、非负、位于[0,1]，完整释放混合物在有记录的测量/舍入不确定性内合计为1；实际其他组分另列具体流，不把未知缺失份额重新归一给已知物种。 | cp_cooling；存量；外部移动；实际组成 | 各年度及每包释放质量 | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | 期初存水加外部水输入，等于期末存水、排污、蒸气、液态漂水及全部其他水输出之和。液体体积按规定温度实测密度换算，水质量比例与1的重要差异须计入，化学品/固体分开。蒸气残差要求全部非蒸气/存量项有依据，否则须明确实测/建模并保留缺口。先形成原始年度各流量，再各分配归一一次。 | cp_cooling；体积；密度；水比例；存量；全部水去向 | 独立年度及每包水、废水、蒸气和漂水 | itu-l1410-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| annual_function | 年度服务功能报告 | 明确按量设施/服务人群、地理、非专用服务权利、配置及运行/服务水平/可用性场景的实际一年；保留ITU-L.1410在适用时的基本年度服务使用功能，1GB包是作者另选的补充交换参考，不是ITU强制通用单位。 | cp_delivery；全部资源协议；itu-l1410-2024 |
| annual_supply | 年度服务功能报告 | 可用/预留容量小时、标称及实际吞吐、零使用客户、空闲/保护/测试/中断状态及供给限制 | cp_delivery；全部资源协议；itu-l1410-2024 |
| annual_activity_quality | 年度服务功能报告 | 同期提供/受理/计费数据、尝试/重传/控制开销、丢失/完整性/延迟/抖动、层/方向/扇出及期初/期末工作 | cp_delivery；全部资源协议；itu-l1410-2024 |
| annual_inventory | 年度服务功能报告 | 按资源/资产/生命周期阶段列完整年度归属Q_year，含零交付负荷，并位于除D_GB之前 | cp_delivery；全部资源协议；itu-l1410-2024 |
| supplemental_conversion | 年度服务功能报告 | 仅兼容场景给出实际正D_GB及Q_year/D_GB；D_GB=0时保留年度结果并明确不提供每GB因子 | cp_delivery；全部资源协议；itu-l1410-2024 |
| dq_applicability | 服务 | 建立按使用收费高效传输及实际固定/共享服务权利，价格、IP技术、专属终端或GB账单本身不足。保留排除及供应商段来源。 | cp_delivery；合同；unsd-cpc30-data-transmission |
| dq_data | 计量 | 接收受理、层/报头规则及去重可追溯；保留提供/线上/尝试/唯一受理/计费量和GB/GiB。未知交付/层换算明确披露，并阻止已验证交付GB因子。 | cp_delivery；计数及单位桥接；nist-binary-prefixes |
| dq_annual | 功能和期间 | 保留完整年度设施/容量/流量/服务水平结果、零使用全部年度资源及跨入/跨出工作的年内事件。披露外推、缺口和期间不一致；不同场景分开。 | 年度服务功能报告；全部协议 |
| dq_lifecycle | 全部阶段 | 核对设备/CPE包与供应商节点/电力/制造/寿命终止、收集/处理去向，以及实际全部其他化学品/废物/排放原子行。寿命/模型/因子有可追溯依据和敏感性。 | cp_assets; cp_cpe_assets; cp_upstream；生命周期/边界记录 |
| dq_identity | 全部身份 | 精确参考服务及其余语义流UUID在直接核实前保持未解决，通用电信/托管流不能替代固定1GB服务包。计数/能量支持不建立服务适用性或科学审批。 | manifest身份缺口；规范内容外的直读证据 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validation_scope | 要求完整适用性及参考限定信息。拒绝客户专用指定点链路、移动接入、普通互联网/托管参考产品及不同服务水平/层混合。适用时核实固定卫星范围及实际CPE/空间/发射/地面边界。 | unsd-cpc30-data-transmission; itu-l1410-2024; arcep-ict-gap-2023 |
| validation_delivery | 按明确SDU/层/报头/方向/接收方核对发送/接收及供应商计数，保留重试、失败、控制、队列边界及计费区别。拒绝入口加出口重复计数、无依据应用有效负载声明及暗中GB/GiB或比特/字节换算。 | nist-binary-prefixes; itu-l1410-2024 |
| validation_supply | 要求基本年度服务功能报告及Q_year，包含可用性、空闲及零使用负荷。每包归一要求实际同场景D_GB>0，零/未知交付不能通过为可用1GB清单。固定产出为1item，不参与自身分配/相除。 | itu-l1410-2024 |
| validation_numeric | 全部数量、计数差、驱动、因子、密度、寿命、比例及指标必须有限。数量及权重非负。日历期、寿命、体积质量换算密度及适用完整驱动总量严格为正。在役/分配/取出/处理/水比例位于[0,1]并核对。释放混合物物种分数有限且非负，在有记录的测量/舍入不确定性内合计为1，缺失组分保留待审缺口，绝不暗中重新归一。仅计算每GB结果时要求D_GB>0，保留零交付年度报告。负燃料/制冷剂/水残差、缺失分母或单位不兼容须错误/待审，绝不编造零值。 | itu-l1410-2024; nist-binary-prefixes |
| validation_overlap | 核对年度池、供应商全包/拆分模式、日历资产换算、CPE纳入、水/制冷剂平衡及一次分配加一次归一。不重复供应商能源、已含设备/组件、处理或自动避免生产抵扣。 | itu-l1410-2024 |
| validation_identity | 身份完整交付前核实精确流/属性/单位组身份、单位及正式双语显示。候选机械通过不建立科学审批、完整清单身份或发布授权。 | itu-l1410-2024 |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | itu-l1410-2024 |
| verify_fuel_draw | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | itu-l1410-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型年度按量数据传输服务结果，加兼容的补充交付1GB服务包因子，附完整容量/服务水平/接口/使用场景 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 身份及方法审查后，适用于相同合格服务权利、交接点/层/报头、质量、路线/CPE及年度容量/流量场景 |
| excluded_use | 通用互联网/移动数据或私有链路因子；把年度吞吐比称为边际影响或完整交易/队列足迹；不同服务水平/层混合；零/未知交付每GB结果；避免碳排放声明 |
| required_metadata | 年度服务功能报告及Q_year；D_oct/D_GB及换算；端口/层/报头/压缩/去重/方向/扇出；资费及非专用权利；固定/地面/卫星路线；CPE和供应商范围；服务水平/可用性/质量；资产日历寿命；电压/组合；分配 |
| required_quality_disclosure | 一手计量/接收数据覆盖；层/受理及模型不确定性；零使用/空闲和失败工作核算；供应商/CPE/寿命终止重叠；缺失阶段及身份；截断、外推及敏感性 |
| update_trigger | 服务权利/资费、协议/交接点/质量/容量、流量/失败/重试场景、路线/卫星/CPE、设备寿命、供电组合、供应商边界、重要证据或已核实身份变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-data-transmission | official_guidance | 联合国统计司CPC Version3.0 Explanatory Notes，2025年6月30日，印刷438页84133/84140/84150，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 按使用收费有线/无线数据设施；固定卫星交叉引用；客户专用链路及移动数据区别 |
| itu-l1410-2024 | standard | ITU-T L.1410 (11/2024)，https://www.itu.int/rec/T-REC-L.1410-202411-I/en ；第7.2.2.3–7.2.2.4、7.2.3–7.2.5、7.3.1–7.3.3.9条 | 年度服务功能及允许的特定补充单位；网络/CPE生命周期、分配及质量。固定1GB参考及场址协议是作者实施方案，不是标准强制通用因子。 |
| nist-binary-prefixes | official_guidance | NIST，Definitions of the SI units: The binary prefixes，https://pml.nist.gov/cuu/Units/binary.html | 十进制GB10^9字节、八位字节、二进制GiB2^30字节，不规定资源强度 |
| arcep-ict-gap-2023 | official_guidance | ARCEP/ADEME技术专家委员会，Assessment of the environmental impact of the ICT sector: methodological gap analysis，2023年4月，附录IV，https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf | 条件卫星生命周期空间/发射/地面边界及方法/影响覆盖缺口 |
