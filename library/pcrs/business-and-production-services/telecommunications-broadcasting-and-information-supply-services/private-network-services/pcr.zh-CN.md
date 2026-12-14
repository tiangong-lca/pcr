---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.private-network-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 专用网络服务

## 1. 范围与适用性

本PCR覆盖指定点之间供一个客户专用的有线或无线电信链路供给，跨品牌、运营商与所有权模式。实际点到点、点到多点、网状及封闭用户组链路服务，可采用专用物理资源或共享基础设施上的逻辑隔离连接。实际使用的光纤、铜线、微波和专用卫星路由均应考虑；VPN或托管专网名称本身不能确立适用性。封闭用户组须代表合同约定的客户域及指定连通关系，而非仅应用成员资格。

产出必须为向客户交付的专用连接。面向电信服务提供方的运营商链路属于CPC84110的批发投入或其他产出；非专用按使用量计费传输属于84150的不同服务。单纯设备销售或租赁、无链路供给的独立网络咨询或管理，以及不负责交付本连接的原始容量经纪或转售，均不是本参考产出。最终专用网络服务可采购批发容量，无须拥有物理设施。分类边界依据 `unsd-cpc3-2025`。

参考为配置特定的年度供给，不是通用平均合同。逻辑VPN实现及客户或运营商边缘功能采用 `ietf-rfc4026-2005` 的术语，该文件为Informational，不是互联网标准，也不决定CPC分类。完整服务研究须纳入互不重叠的接入、骨干、供应、支持及必要边缘模块。仅运营商模块须明确为部分范围。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.private-network-services |
| classification_refs | CPC 3.0: 84140 |
| covered_products | 客户专用指定点链路：物理专用电路或符合条件的隔离二层/三层VPN及封闭用户组连接；有线、无线或卫星交付 |
| excluded_products | 以运营商至服务商批发链路作为最终产出；非专用按量传输；单独硬件；不交付链路的管理或咨询；未限定的通用互联网接入 |
| representative_product | 一个明确配置类别的已验收年度专用网络供给服务包 |
| production_route | 开通指定接口与连通关系；专用或逻辑隔离的接入与骨干；客户边缘功能；管理及支持；实际保护备用与供应段 |
| market_state | 向客户预留并交付的专用连接，具有实测达到的性能及声明的年度使用情景 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按声明连通矩阵在指定客户端点之间提供专用电信连接 |
| How much | 1 Item(s)：一个已配置网络服务年，不是一个端点、物理链路或VPN实例；保留端点数量与全部链路容量描述 |
| How well | 声明端点与接口集、拓扑及连通矩阵、方向承诺容量与共享、逻辑隔离、保护、地理及合同目标，并报告实际可用性、吞吐量、时延、丢包或抖动及恢复性能。无源光纤交付采用其光学与纤对规格，不虚构有源码率。 |
| How long or cycle | 一个指定连续年度区间；H_ref为其实际经过小时数。专用容量已开通时流量可以为零；预留时长与停机分别记录。 |
| reference_flow_link | private_network_package |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 年度专用网络供给服务包 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 客户专用边界；端点与接口清单；拓扑与连通矩阵；方向容量或无源链路规格；隔离；保护与备用；服务地理；年度起止与H_ref；实际和要求QoS；验收供给区间与Q_c；流量情景；容量共享与闲置分配；供应方阶段覆盖；客户边缘纳入情况；资产寿命 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_package | private_network_package | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 1 Item(s)严格代表一个声明的年度配置服务包；网络端点或VPN实例不能替代服务包数量。不同配置分别形成参考数据集。 |
| service_time | 年度供给与供应预留 | 时间 | h | H_ref为声明年度起止之间的UTC实际经过时间，含闰年及日历影响，不假定8760 h。Q_c = 相同配置c的验收已开通网络小时之和 / H_ref。每个区间将整个网络计一次，不按站点、方向或保护路径重复。 |
| capacity_basis | 共享物理资源 | 预留容量 | 每资源池一种一致资源单位 | 按实际约束资源选用方向保证码率、端口、纤对、波长或无线资源预留。显式换算单位，区分承诺与峰值或超售容量，不得相加异质容量维度。流量字节为独立负载驱动量。 |
| electricity_unit | 电力卡片 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 在记录的使用点，实测kWh *3.6 = MJ。不得从供应方未指定的流身份推断发电结构、地理、电压或损耗；应连接边界适当的供电数据集。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已为声明年度开通的指定客户网络，附资产、供应、端点及物理资源的所有权与阶段矩阵 |
| starting_condition_role | 年度预留服务能力及实际运行；既有基础设施仍承担其分配后的生命周期负荷 |
| product_classification_scope | 客户专用指定点连接；上游批发运营商电路保留供应角色，不是相同最终产出 |
| recursive_input_rule | 按有据接口、容量时间和覆盖生命周期阶段界定每个采购电路或专用网络模块。在该核实供应模块处停止递归，但保留其上游LCI；未解决的供应范围仍为完整性缺口。 |
| upstream_dataset_requirement | 匹配的电力与燃料供给、设备与土建制造、安装、运输、维护及退役；卫星路由包含已披露的载荷、发射、地面与寿命末期模块。 |
| disclosure | 声明完整客户间服务或部分运营商模块、必要边缘设备、待机与保护、建筑范围、阶段遗漏、供应重叠及分配与寿命假设 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_identity | 服务适用性 | 仅适用于实际客户专用指定点连接。共享基础设施的逻辑隔离可实现本服务，但VPN标签本身不足；应核实合同客户域、接口与实际交付。 | `unsd-cpc3-2025`; `ietf-rfc4026-2005` |
| sb_lifecycle | 整个供给系统 | 纳入应归属设备及土建制造、安装运输、年度运行、待机、管理与软件支持、修理、更换及退役。硬件和设施数据集须披露已含阶段；上游资产阶段与计量运行分开。若完整生命周期资产包含使用阶段电力或燃料，应拆分或替代其已覆盖运行清单，不能重复相加。保留网络专用基础及管道，对一般建筑建造的任何排除均须明确论证。 | `itu-l1410-2024` |
| sb_supplier | 嵌套供应方 | 每个物理段和阶段只映射一次。采购的完整运营商、卫星或专用网络模块替代其已覆盖自有资产、电力及退役；仅补有据缺失模块。没有生命周期范围的供应账单不能确立完整性。采购电路或卫星交换按供应方、接口、方向容量、保护、地理及阶段范围类别分别实例化；不同类别的未限定小时数不可相加。 | `itu-l1410-2024` |
| sb_edge | 客户与运营商接口 | 纳入选定交接界面所需的所有连接专用客户边缘设备，不论其所有权。客户应用服务器及用户业务活动不属于本连接服务，除非另行加入。仅运营商交接模块须标为部分；完整服务声明不得悄然排除必要的客户边缘电力与设备。 | `itu-l1410-2024`; `ietf-rfc4026-2005` |
| sb_atomic_extensions | 实际物理路由 | 卡片为常见具体交换，不是封闭物料表。对尚未覆盖的实际铜缆、光终端、天线、塔材、其他燃料或制冷剂、公用工程、废物、处理及基本排放种类，逐项增加具体卡。实际柴油NOx、CO和颗粒物种类须凭测量或因子证据分别纳入；UUID空白不能推断不存在。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| network_assets | 网络基础设施与安装 | required | 自有或应归属设备与土建基础设施；采购完整模块替代其已覆盖资产 | 年度连接服务模块 | 1 Item(s) |
| network_operation | 专用连接运行 | required | 实际有线或无线通路，使用采购电路时纳入 | 年度连接服务模块 | 1 Item(s) |
| customer_edge | 客户交接与边缘 | required | 供给所述客户接口需要的设备与功能；仅供应方模块须披露遗漏客户侧阶段 | 年度连接服务模块 | 1 Item(s) |
| network_management | 开通与网络管理 | required | 直接支撑客户专用连接交付的活动 | 年度连接服务模块 | 1 Item(s) |
| site_utilities | 冷却与备用公用工程 | conditional | 仅所代表路径实际使用的站点公用工程与备用技术 | 年度连接服务模块 | 1 Item(s) |
| service_delivery | 专用网络服务交付 | required | 一个固定配置类别及声明的年度服务区间 | 年度连接服务模块 | 1 Item(s) |

### 过程：网络基础设施与安装（`network_assets`）

#### 输入

##### 产品流

###### 已安装光缆份额（`optical_fibre_cable`）

自有光纤路由按calc_asset依据有据使用寿命年化已装光缆长度，保留纤芯数、结构与路由长度。若供应电路已覆盖该光缆，不得另行重复计入。

- 选定流：通信光纤电缆
- 流属性/单位：长度 / m
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_optical_fibre_cable)
  - 上限：max(H_optical_fibre_cable)
  - 单位：m
  - 基准：每参考流，按 qa_matched_records 独立核对 optical_fibre_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铜质通信电缆制造份额（`copper_cable`）

仅实际自有铜线链路路由适用：按calc_asset记录电缆结构、线对数、已装长度及有据寿命。采用完整电缆产品，不能以裸铜线替代。采购电路或完整设备包已含电缆时不得重复加入。

- 选定流：铜质通信电缆
- 流属性/单位：长度 / m
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_copper_cable)
  - 上限：max(H_copper_cable)
  - 单位：m
  - 基准：每参考流，按 qa_matched_records 独立核对 copper_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光收发模块制造份额（`optical_transceiver`）

仅实际光学终接或收发路由适用：保留模块型号、数量、光接口与寿命。仅在完整路由器、光终端或供应服务包未包含时单独建模模块；物理模块与逻辑端口不能互作数量。

- 选定流：光收发模块
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_optical_transceiver)
  - 上限：max(H_optical_transceiver)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 optical_transceiver
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 运营商边缘路由器制造份额（`provider_router`）

纳入支撑本专用网络的实际运营商路由器型号与容量份额，含保护资产；calc_asset年化制造。虚拟路由实例不是额外一整台物理路由器。

- 选定流：运营商边缘网络路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_provider_router)
  - 上限：max(H_provider_router)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 provider_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 微波无线终端制造份额（`microwave_terminal`）

仅实际地面无线链路适用：按物理设备、频率和容量计终端，双端均自有时包含两端。采用calc_asset的存量与寿命方法。

- 选定流：点对点微波无线终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_microwave_terminal)
  - 上限：max(H_microwave_terminal)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 microwave_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 卫星地面终端制造份额（`satellite_terminal`）

仅客户专用卫星路由的自有地面设备适用；声明采购卫星模块是否已排除此终端。地面终端不能代表卫星载荷制造或发射。

- 选定流：卫星地球站终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_terminal)
  - 上限：max(H_satellite_terminal)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 网络电缆管道制造份额（`concrete_duct`）

仅实际混凝土管道路由适用；按calc_asset使用实测或有证明的已装质量与寿命。存在聚合物管道、电杆、钢塔及其他土建构件时应各建原子卡。

- 选定流：预制混凝土电缆管道
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_concrete_duct)
  - 上限：max(H_concrete_duct)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 concrete_duct
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油货车设备交付运输（`equipment_freight`）

仅计选用设备供应包未覆盖的运输。保留车型、装运质量、实际距离、载重率与返程处理；采用calc_freight，安装及更换交付只归属一次。

- 选定流：柴油货车道路货运
- 流属性/单位：运输服务 / tkm
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_equipment_freight)
  - 上限：max(H_equipment_freight)
  - 单位：tkm
  - 基准：每参考流，按 qa_matched_records 独立核对 equipment_freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 电子路由器寿命末期份额（`router_retirement`）

仅路由器上游数据未含退役时适用：按同一存量及寿命基准、每台路由器有据退役质量与处理路径推导年度等效退役量。供应方完整生命周期资产包替代而非叠加本处理负荷。

- 选定流：废电子网络路由器
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_router_retirement)
  - 上限：max(H_router_retirement)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 router_retirement
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铜缆寿命末期份额（`copper_cable_retirement`）

上游电缆数据未含退役时，按相同已装长度与日历寿命基准，采用该完整电缆结构实测或有证明的每米kg推导年度等效退役质量。保留处理回收路径，不虚构长度至质量系数。

- 选定流：废铜质通信电缆
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_copper_cable_retirement)
  - 上限：max(H_copper_cable_retirement)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 copper_cable_retirement
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光收发模块寿命末期份额（`optical_transceiver_retirement`）

模块上游数据未含退役时，采用同一物理模块存量与日历寿命份额、实测或有证明的每模块质量及实际处理证据。完整设备退役包已包含模块时不得重复加入。

- 选定流：废光收发模块
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_optical_transceiver_retirement)
  - 上限：max(H_optical_transceiver_retirement)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 optical_transceiver_retirement
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 光纤电缆寿命末期份额（`fibre_cable_retirement`）

选用光缆包未含退役时，按相同日历寿命基准，使用该光缆结构实测或有证明的每米kg换算年度等效已装长度，并保留处理证据。不提供通用光缆每米质量。

- 选定流：废通信光纤电缆
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fibre_cable_retirement)
  - 上限：max(H_fibre_cable_retirement)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fibre_cable_retirement
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：专用连接运行（`network_operation`）

#### 输入

##### 产品流

###### 传输网络用电（`network_electricity`）

计量互不重叠的运营商接入、光纤或微波传输及路由负载，包含待机、保护与转换损耗。使用点流身份未指定地理、电压与供电技术；应另选合格供电LCI。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_electricity)
  - 上限：max(H_network_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 network_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购运营商电路（`carrier_circuit`）

客户服务的采购投入可为运营商至服务商的批发链路，最终产出仍为客户专用服务。逐电路或接口记录方向保证容量及预留小时；缺少这些限定信息时h量不可比较，并防止嵌套供应与自有路由重叠。

- 选定流：运营商电路预留服务
- 流属性/单位：时间 / h
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_carrier_circuit)
  - 上限：max(H_carrier_circuit)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 carrier_circuit
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 专用卫星电路容量（`satellite_capacity`）

实际专用卫星链路应记录预留容量、波束及覆盖、空间与地面交接及服务时间。供应方生命周期证据须识别轨道载荷、发射、网关与退役覆盖；不能假定容量账单已包含这些内容。

- 选定流：专用卫星电路供给服务
- 流属性/单位：时间 / h
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_capacity)
  - 上限：max(H_satellite_capacity)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_capacity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：客户交接与边缘（`customer_edge`）

#### 输入

##### 产品流

###### 客户边缘路由器制造份额（`customer_router`）

交付声明界面所需时纳入，不论客户或供应方所有。多个同机VPN的物理路由器只计一次；客户应用工作负载与连接功能分开。

- 选定流：客户边缘网络路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_customer_router)
  - 上限：max(H_customer_router)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 customer_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 客户边缘交换机制造份额（`customer_switch`）

实际二层边缘交换机路由采用calc_asset中的型号专属寿命与端口或容量分配。交换机与路由器确实并存时为独立交换；不得给所有专用网络强加路由器。

- 选定流：客户边缘以太网交换机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_customer_switch)
  - 上限：max(H_customer_switch)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 customer_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 客户边缘用电（`edge_electricity`）

计量连接所需客户设备，包含实际隧道、加密与接入终接；纳入整个预留时段待机。若声明仅运营商模块，应明确报告遗漏的客户边缘模块，不得宣称完整站点间供给。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_edge_electricity)
  - 上限：max(H_edge_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 edge_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：开通与网络管理（`network_management`）

#### 输入

##### 产品流

###### 网络管理用电（`management_electricity`）

分配开通、监测、认证、路由控制、故障管理、软件开发、运行办公及客户支持。数据中心冷却可在此或单独公用工程电表计入，不能将总表与已含分表相加。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_management_electricity)
  - 上限：max(H_management_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 management_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 管理服务器制造份额（`management_server`）

采用实测工作负载或容量份额与使用寿命年化物理服务器存量。虚拟编排实例共享底层硬件；实例数量本身不是物理资产数量。

- 选定流：网络管理服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_management_server)
  - 上限：max(H_management_server)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 management_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油服务车维护出行（`maintenance_travel`）

仅计供应设备或支持包未覆盖的安装、维护、修理人员实际移动。保留车型、乘员数、距离与出行目的；其他方式须另建原子卡。

- 选定流：柴油服务车人员运输
- 流属性/单位：运输服务 / passenger-km
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_maintenance_travel)
  - 上限：max(H_maintenance_travel)
  - 单位：passenger-km
  - 基准：每参考流，按 qa_matched_records 独立核对 maintenance_travel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：冷却与备用公用工程（`site_utilities`）

#### 输入

##### 产品流

###### 备用发电机柴油（`backup_diesel`）

仅实际柴油发电机使用适用，含试机和停电运行；采用库存平衡，若原记录为升则用观测密度与温度换算。自产电力留在站点系统内，不得再作为外购电力计入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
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

###### 外部R134a产品到货（`r134a_charge`）

仅所代表网络实际使用R134a时适用：P_in为跨越声明设备及仓储边界的外部R134a产品到货。新料采购、再生供给和外部返还料须按匹配上游路由分别记录；返还或再用的kg不自动等于新原料生产。边界内回收复充为相抵的内部转移，不是新产品投入。随外购带充注设备进入的R134a记为I_asset，不再算一份独立采购。其他制冷剂须各建卡片及平衡。

- 选定流：1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_charge)
  - 上限：max(H_r134a_charge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_charge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却补水（`cooling_water`）

仅实际水冷或蒸发冷却系统适用；保留取水来源、补水表和排放去向。按calc_utilities核对进水、排污、蒸发与储量，不得把补水全当作耗水。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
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

###### 备用电池制造份额（`backup_battery`）

实际铅酸备用电池路由按calc_asset年化有据型号与容量存量；更换频率来自资产或服务证据。锂离子替代方案为不同原子投入。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：物品数量 / Item(s)
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_battery)
  - 上限：max(H_backup_battery)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 可用R134a向边界外退回（`r134a_product_return`）

仅实际退给供应方或其他外部系统的可用产品适用：P_out与回收废物及大气损失分开记录。其用于闭合质量平衡，不自动获得避免新原料生产抵扣。

- 选定流：可再用1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_product_return)
  - 上限：max(H_r134a_product_return)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_product_return
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 电池寿命末期份额（`spent_battery`）

若使用仅制造电池数据，采用实测每台质量及实际处理证据，按同一资产存量和寿命基准分配退役质量与处理。供应数据已覆盖完整生命周期时，省略重复前景处理负荷。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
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

仅实际送污水处理的排污水适用；计量并保留处理去向与组成。直接排放须改用相匹配的受纳介质水流与污染物基本流卡，不得给出无依据处理抵扣。

- 选定流：冷却排污水
- 流属性/单位：体积 / m3
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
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

###### 回收R134a外运再生或处理（`recovered_r134a_out`）

仅回收制冷剂离开设备及站内仓储边界、送外部再生或处理时记W_out；保留称重、去向及处理阶段。内部回收复充不是W_out，W_out也不是直接空气排放。避免与上游完整服务或资产包重复计处理。

- 选定流：回收1,1,1,2-四氟乙烷制冷剂废物
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r134a_out)
  - 上限：max(H_recovered_r134a_out)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r134a_out
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 柴油燃烧化石CO2（`diesel_co2_air`）

依据calc_utilities采用按发电机负荷工况校准的CO2质量流率及对应运行小时，包含试机与启停，并保留化石燃料来源证明。测量覆盖缺失不等于零排放因子。其他实际燃烧排放种类须分别建具体卡片。

- 选定流：二氧化碳，化石，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2_air)
  - 上限：max(H_diesel_co2_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a泄漏至空气（`r134a_air`）

实际R134a系统按calc_utilities闭合所代表设备及站内新料、回收料仓储的完整平衡。内部转移相抵；外部产品到货及退回、回收废物外运、随设备进出所带充注为独立项。采购量本身不等于排放。仅做一次归属与归一。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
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

###### 冷却水蒸发（`water_evaporation`）

仅实际蒸发适用；核对计量补水、排污、储量变化及其他转移，再用声明温度下有据水密度换算蒸发体积。不得假定全部补水蒸发。

- 选定流：水，排入空气
- 流属性/单位：质量 / kg
- 数量规则：声明的年度配置服务包最终应归属交换数量；每声明的参考流。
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

### 过程：专用网络服务交付（`service_delivery`）

#### 输出

##### 产品流

###### 交付的年度专用网络服务包（`private_network_package`）

参考产出为一个已验收年度服务包，明确端点集、连通矩阵、容量、地理、预留时长与声明的实际质量；不是一条未限定链路或普通订阅。

- 选定流：年度专用网络供给服务包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
| al_direct | 共享资源 | 尽可能用直接电表或细分避免分配。客户专用资源直接归属，包括未使用的预留时间与保护设备。否则按资源池使用有证明的物理关系；组织或经济回退须有论证和敏感性，不得任意平均。 | `itu-l1410-2024` |
| al_capacity | 预留与闲置能力 | 对每个共享物理瓶颈，区分实测基础可用负荷与随负载变化的使用。基础负荷及必要未占用、空余或保护容量，采用能解释专用服务承诺的有据预留资源或时间驱动量分配。纳入共享该资源池及保护路径的所有客户或业务。零流量预留合同仍应承担基础份额，不能用纯流量分配将其消除。 | `itu-l1410-2024` |
| al_traffic | 随负载变化资源 | 对已证明随负荷变化的增量采用可比实测流量或处理需求。基础与可变资源池互不重叠，并与相同计量总量核对；端口、纤对、带宽和字节不得混入同一分母。说明节能状态、拥塞及超售；承诺峰值带宽不是已证明预留容量。 | `itu-l1410-2024` |
| al_support | 管理与边缘活动 | 共享管理及冷却采用实际服务专属开通、支持工作负载、活跃订阅或适当预留资源。同机CPE及服务器硬件按功能只分配一次。客户应用另计；本服务清单不抵扣避免出行或生产率收益。 | `itu-l1410-2024` |
| al_lifecycle | 资产寿命与回收 | 同一资产已纳入生命周期阶段采用一致有据使用寿命与服务份额。保留选用的回收约定；声明ITU一致性时须评估7.3.3.6，包括输入LCI无法区分初级获取与回收时的100/0回退。不得在完整生命周期供应包外再加回收抵扣或退役负荷。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | service_delivery | 年度配置及验收 | 合同、开通及性能日志 | 客户域；合同与配置ID；端点接口；连通矩阵；方向承诺及峰值容量；物理或逻辑隔离；保护；地理；UTC起止；验收供给区间；停机维护；实际QoS；配置变化 | 将客户验收与开通及独立性能计数器核对；拆分不同配置，去重拓扑与路径记录并保留实际达到的服务质量 | h; Item(s); agreed QoS units | 时间片或事件记录；每月核对 | 同一声明连续年度；注明采样与外推 | 共享资源池所代表的所有站点、路径、供应方与客户类别 | 每声明的参考流 | 归一前保留年度原始总量、分子分母群体、校准、供应阶段证明及分配寿命计算 |
| cp_capacity | network_operation; network_management | 共享资源承诺 | 资源预留与工作负载记录 | 资源池及物理设备；拓扑路径；所有客户或业务承诺；方向保证资源；可用、空余及保护容量；时间片；流量字节及处理负载；拥塞超售；驱动单位 | 把逻辑网络映射至实际瓶颈与不重叠物理资源池；核实预留资源及全部分母群体，不从费用或VPN数量推断容量 | resource-specific units; h; bytes | 时间片或事件记录；每月核对 | 同一声明连续年度；注明采样与外推 | 共享资源池所代表的所有站点、路径、供应方与客户类别 | 每声明的参考流 | 归一前保留年度原始总量、分子分母群体、校准、供应阶段证明及分配寿命计算 |
| cp_energy | network_operation; customer_edge; network_management | 电力及闲置负载模型 | 电表及设备负载测试 | 电表层级；kWh；设备站点；时间区间；基础与随负荷变化读数；待机保护；损耗；冷却覆盖；实际客户流量与承诺驱动量 | 采用年度总表并核对不重叠分表与代表性负载测试；保留零流量待机，并把节能状态与时间及流量关联 | kWh; h | 时间片或事件记录；每月核对 | 同一声明连续年度；注明采样与外推 | 共享资源池所代表的所有站点、路径、供应方与客户类别 | 每声明的参考流 | 归一前保留年度原始总量、分子分母群体、校准、供应阶段证明及分配寿命计算 |
| cp_assets | network_assets; customer_edge; network_management; site_utilities | 已装资产及生命周期证据 | 资产登记、供应LCI与退役记录 | 型号；数量、长度或质量；安装退役；日历使用寿命；含闲置停机保护的在役日历代表时长；结构容量；制造运输安装退役覆盖；实测或有证明的完整电缆每米kg及设备模块每台kg；处理；回收约定；分配驱动 | 核对物理存量、更换及供应阶段范围。测量已装或退役数量或保留证明值；不得虚构单机质量或寿命。共享寿命或退役证据缺失须保留未解决 | Item(s); m; kg; year | 时间片或事件记录；每月核对 | 同一声明连续年度；注明采样与外推 | 共享资源池所代表的所有站点、路径、供应方与客户类别 | 每声明的参考流 | 归一前保留年度原始总量、分子分母群体、校准、供应阶段证明及分配寿命计算 |
| cp_supplier | network_operation | 采购运营商或卫星模块 | 供应合同、活动及生命周期记录 | 供应方；接口段；客户或服务商角色；预留容量；电路小时；拓扑地理；端点设备；上游子模块；制造发射运行维护寿命末期覆盖；重叠 | 核对供应电路预留小时与已交付网络，并取得段与阶段矩阵；拒绝把仅有价格或未限定电信数据集当作完整物理模块 | h; capacity units | 时间片或事件记录；每月核对 | 同一声明连续年度；注明采样与外推 | 共享资源池所代表的所有站点、路径、供应方与客户类别 | 每声明的参考流 | 归一前保留年度原始总量、分子分母群体、校准、供应阶段证明及分配寿命计算 |
| cp_transport | network_assets; network_management | 交付与维护移动 | 货运及服务出行日志 | 行程资产；车辆燃料；货物kg；路由km；乘员数；装载及空返；目的；供应阶段重叠；资产寿命归属 | 采用提单与派工或出行记录及实测质量距离；按适用情况一次归属初始、更换资产生命周期或实际年度支持 | kg; km; tkm; passenger-km | 时间片或事件记录；每月核对 | 同一声明连续年度；注明采样与外推 | 共享资源池所代表的所有站点、路径、供应方与客户类别 | 每声明的参考流 | 归一前保留年度原始总量、分子分母群体、校准、供应阶段证明及分配寿命计算 |
| cp_utilities | site_utilities | 燃料、冷却、用水及排放 | 电表水表、库存、维护与排气测量 | 柴油库存采购使用；实测体积密度温度；发电机负载小时；校准CO2 kg/h；化石来源；R134a期初期末设备、新料仓储和回收料仓储总质量B0/B1；按新料、再生或返还路由的外部产品到货P_in；可用产品外退P_out；回收废物外运W_out；设备带入带出充注I_asset/O_asset；内部回收复充转移日志；补水排污；直接排放；储量变化；水蒸发及密度；处理去向 | 核对实际技术专属平衡；校准测量覆盖待机试机及故障；保留有签署的制冷剂回收与水处理凭据 | kg; kg/h; h; m3 | 时间片或事件记录；每月核对 | 同一声明连续年度；注明采样与外推 | 共享资源池所代表的所有站点、路径、供应方与客户类别 | 每声明的参考流 | 归一前保留年度原始总量、分子分母群体、校准、供应阶段证明及分配寿命计算 |

### 计算规则

配置类别c固定端点集、连通矩阵、方向容量或无源链路规格、地理、保护、时长及要求与实际达到的质量画像。配置变化及不符合服务画像应拆分，不得把异构合同平均成一个服务包。验收供给小时表示实际交付或保留的专用连接，不能只凭付款。其采用已验收的计划预留区间，而非仅流量活跃或正常运行小时；停机应作为该已交付服务画像中的实际性能信息保留。未验收或完全失败的开通不能创造产出；其实测负荷须保留在有据共同交付资源池，或另报开通失败清单，不能为了改善已交付服务包结果而删除。上述汇总字段表示最终交换基准，年度原始记录仍须保留。

全部数量与份额必须有限；负物理平衡须调查。H_ref、Q_c、资产寿命L、每项分配驱动总量及任何密度或乘员换算分母，在使用时须为正且有限。预留服务允许零流量，但分配分母缺失或为零、或没有验收供给时，须另报或待审，不能虚构默认值或除零。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_service | private_network_package | H_ref = 所述年度区间实际经过小时。Q_c = 相同配置c的验收已开通小时之和 / H_ref。跨站点、路径、VPN实例及保护去重网络区间；另行保留实际可用性与不符合画像。参考产出=1 Item(s)，不是Q_c单位。 | cp_service; accepted intervals; H_ref | Q_c | `itu-l1410-2024` |
| calc_attribution | 所有非参考产出交换行 | 先形成原始年度数量X_p。纯客户专用资源池份额为1，共享资源池采用有据w_p,c。对每个原子行x，X_c = sum(X_p*w_p,c)；A_x = X_c/Q_c。仅归属和相除一次。calc_asset、calc_freight及calc_utilities是形成同一最终A_x的展开式，不得额外计算一轮。固定private_network_package产出排除在外。 | X_p; w_p,c; Q_c; cp_capacity | 每声明的参考流的A_x | `itu-l1410-2024` |
| calc_energy | network_electricity; edge_electricity; management_electricity | 年度MJ=3.6*计量kWh。对不重叠资源池及时间片，基础份额w_c=r_c/sum(r_all)，r为可比预留资源驱动；随负载变化份额v_c=d_c/sum(d_all)，d为可比实测需求。归属能耗=直接能耗+sum(基础负荷*w_c+可变负荷*v_c)，再只除以Q_c一次。所有客户业务的基础及可变之和应等于计量总量。总需求为零时不得相除：实际可用性负荷保留为基础负荷，或标记模型未解决，不得丢弃计量能耗。 | cp_energy; cp_capacity; r_c; d_c; Q_c | 每声明的参考流的MJ | `itu-l1410-2024` |
| calc_asset | optical_fibre_cable; copper_cable; optical_transceiver; copper_cable_retirement; optical_transceiver_retirement; fibre_cable_retirement; provider_router; microwave_terminal; satellite_terminal; concrete_duct; router_retirement; customer_router; customer_switch; management_server; backup_battery; spent_battery | 同质组g原始年度等效资产量=stock_g*T_g/L_g，stock采用各行单位，T_g为本年度清单代表的在役日历年数，包含闲置、停机及保护备机待机，不能按通电或流量活跃小时缩减制造。L_g为有据日历使用寿命年数。按台计退役质量采用N_g*T_g/L_g*m_EOL,g及实测或有证明的每台质量；电缆采用stock_length,g*T_g/L_g*kg_per_m,g，系数须由对应完整电缆结构证据支持。N_g为物理资产数量，m_EOL,g为其每件实测或有证明的退役kg，kg_per_m,g为对应完整电缆每米kg。保持相同日历寿命及阶段基准。应用其服务份额并只除以Q_c一次。完整生命周期供应资产数据替代其已覆盖的单独制造运输退役阶段。 | cp_assets; stock_g; stock_length,g; N_g; T_g; L_g; m_EOL,g; kg_per_m,g; Q_c | 每声明的参考流的行单位数量 | `itu-l1410-2024` |
| calc_freight | equipment_freight; maintenance_travel | 货运tkm=sum(装运kg/1000 *实际km*应归属行程份额)；人员passenger-km=sum(所代表人数*实际km)，明确服务车辆乘员与空返处理。初始及更换交付与其资产寿命一起年化；实际年度修理出行不再折摊。客户物理份额及Q_c归一仅做一次，不得另加运输服务已包含燃料及排放。 | cp_transport; cp_assets; Q_c | 每声明的参考流的tkm或passenger-km | `itu-l1410-2024` |
| calc_utilities | backup_diesel; r134a_charge; r134a_product_return; recovered_r134a_out; cooling_water; cooling_blowdown; diesel_co2_air; r134a_air; water_evaporation | 柴油使用采用质量库存平衡；年度CO2 kg=sum(校准的工况专属kg/h*对应h)，含试机启停及有据化石来源。R134a边界包括所代表网络设备全部充注及其站内新料和回收料仓储。B0/B1为这些库存的期初期末之和；P_in为外部产品到货，P_out为可用产品对外输出或退回，W_out为外送再生处理的回收废物，I_asset/O_asset为随设备进出所带充注。年度空气损失E=B0+P_in+I_asset-B1-P_out-W_out-O_asset。每个对外输出kg只能属于一个输出类别。设备出界前已抽出的制冷剂在实际外运前为内部转移，不再计入O_asset。内部回收复充须记录但相抵，不是新生产投入。外购设备包已覆盖的充注作为I_asset跟踪，不再计独立制冷剂生产。保留外部到货来源类别及返还料上游覆盖。负残差或边界缺失须调查，不能静默截零或把采购等同泄漏。水量平衡V_makeup=V_blowdown+V_evap+delta_storage+V_other；蒸发kg=V_evap*有据密度。水的不同去向及制冷剂采购与排放分别记录。原始年度量归属客户后只除以Q_c一次；测量区间缺失不等于零。 | cp_utilities; cp_capacity; B0; B1; P_in; P_out; W_out; I_asset; O_asset; density; Q_c | 每声明的参考流的kg或m3，按原子行 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_configuration | 参考等效性 | 保持端点、拓扑、容量、地理、保护与QoS各类别独立。每合同、每站点或每Mbit/s结果只有在完整服务功能与边界相匹配时才可比较。 | cp_service; cp_capacity |
| dq_year | 年度投入与产出 | 电表、预留、验收、供应与资产组采用匹配的年度地理及客户群体。披露外推、零流量、峰值与平均工作负载及样本代表性。 | cp_service; cp_energy; cp_supplier |
| dq_physical | 清单与身份 | 生产使用前核实每个原子流与供应阶段覆盖。保留原始量、可用及保护容量、寿命、平衡与不确定性。无匹配证据则不提供通用默认容量、能耗强度、寿命、质量阈值或排放因子。 | cp_assets; cp_utilities; cp_supplier |
| dq_missing | 完整性 | 区分实测、计算、估计、不存在与缺失。若声称完整服务却缺供应载荷发射、客户边缘设备、待机能耗、退役或排放，须修复或明确为部分数据集边界。 | cp_assets; cp_energy; cp_supplier; cp_utilities |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| vr_service | 参考服务 | 要求全部配置限定信息、实际专用指定点交付及验收供给区间。H_ref与Q_c必须为正且有限，参考产出严格为1 Item(s)。开通失败、单凭付款以及重复站点、路径或实例计数均不能创造产出。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_resources | 共享资源平衡 | 每个不重叠资源池及时间片的所有共享业务客户分配份额须有限、位于[0,1]且和为一。即使客户流量为零，正计量基础、闲置及保护负荷仍需分配；容量或流量分母维度一致且有据。 | `itu-l1410-2024` |
| vr_finite | 计算 | 使用时各分母、寿命及换算支持须正且有限；投入及总量须有限，调查物理负值。驱动总量为零或缺失、寿命未经证实须待审或失败，不得代入常数。归属及归一仅做一次，固定产出排除在投入公式外。 | `itu-l1410-2024` |
| vr_stages | 生命周期与供应完整性 | 检查资产、段、阶段映射、必要客户边缘、卫星载荷发射、制造运输退役及公用工程平衡的遗漏与重叠。完整采购模块不得再叠加其已覆盖自有清单；物理参考或供应身份未解决须显式保留。 | `itu-l1410-2024` |
| vr_claims | 使用与比较 | 不得将仅运营商交接模块标为完整专用网络、平均异构配置、从分配平均值推断边际影响，或由结构验证推断科学审批与ITU符合性。生产使用前审核未核实产品身份与证据。 | `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 年度客户专用连接资源清单，归一至一个完整声明的配置服务包；部分模块明确标记 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 更大ICT产品系统中相匹配的客户网络连接服务；仅经完整配置、边界与性能等效性评估后比较 |
| excluded_use | 未限定的全球专用网络平均；仅按站点、合同或带宽比较异构服务；通用互联网流量；单独管理咨询；边际或避免影响 |
| required_metadata | 全部参考限定信息；客户与运营商交接；配置类别；H_ref与Q_c；年度活动流量；预留与保护资源；实际QoS；供应阶段矩阵；资产寿命；分配；上游数据集锁定 |
| required_quality_disclosure | 原始数据覆盖、外推、零流量基础负荷、容量模型、寿命与回收敏感性、UUID及证据缺口、完整或部分生命周期状态 |
| update_trigger | 端点、拓扑、容量、QoS或保护变化；新地理或供应路径；负载、闲置功率或资产寿命重大变化；重大软件或网络迁移 |

## 11. 数据源

| 来源id | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025, PDF p.438 subclass84140 and adjacent84150; p.43684110. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 客户专用指定点链路范围及批发、按量边界；不含生命周期系数 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024), Methodology for environmental life cycle assessments of information and communication technology goods, networks and services; clauses7.2.2.4,7.2.3.4–5,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度服务及资产生命周期核算、固定接入闲置负荷、物理分配层级及服务和客户边缘范围。预留模型为本PCR明确披露的物理核算实现，不是通用系数或全文符合性声明。 |
| ietf-rfc4026-2005 | official_guidance | IETF/RFC Editor, RFC4026, Provider Provisioned Virtual Private Network(VPN) Terminology,March2005, Informational, sections4–5. https://www.rfc-editor.org/rfc/rfc4026.txt | 共享运营商资源上的逻辑隔离、二层及三层点或多点VPN架构、CE/PE交接；仅术语，不是现行协议背书或CPC裁定 |
