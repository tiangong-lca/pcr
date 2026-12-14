---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadband-internet-access-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 宽带互联网接入业务

## 1. 范围与适用性

本类别通过DSL/铜缆、有线电视网络/同轴/HFC、光纤、地面固定无线及固定卫星接入提供直接固定宽带互联网连接。保留CPC3.0分类原文：下行速率大于或等于256 kbit/s。此历史分类阈值不替换为现代监管宽带阈值，也不表示实际每时每刻吞吐量。记录用于分类的合同/配置/测量依据，并另行评估实际质量。来源：`unsd-cpc3-2025`，PDF440。

纳入实际互联网供应商组合的电子邮件、客户网页空间、简单网页设计工具、聊天、病毒防护、间谍软件防护、防火墙软件及技术支撑，即使免费。纳入声明接入包内实际远程接入/其他互联网接入、国际漫游及额外邮箱升级。漫游字样不推翻移动数据业务84133的明确排除：区分实际固定/热点/远程接入与移动订阅。静止手机/SIM本身不能证明固定互联网业务；真正固定无线业务须有实际固定端点权益/合同。区分内容生产、无关托管/计算及独立语音/电视/应用业务，除非所选组合/功能明确纳入其可归属组成。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.broadband-internet-access-services |
| classification_refs | CPC 3.0 84222; `unsd-cpc3-2025` |
| covered_products | CPC下行>=256 kbit/s的直接固定宽带互联网接入，含全部实际固定路线及上述组合/升级 |
| excluded_products | 移动数据84133；低于阈值的窄带接入；所选组合外非接入内容/通信生产 |
| representative_product | 声明同质业务质量层中、具有实际路线及组合的一个固定接入连接年 |
| production_route | 客户设备 → 实际DSL/同轴/光纤/固定无线/卫星接入 → 核心/互联 → 互联网；实际附属组合路径及供应商/自有选择 |
| market_state | 声明观测年交付的接入容量/待用能力及实际业务使用 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一个已定义连接及实际组合的直接固定宽带互联网接入，执行route_dsl/route_coax/route_fibre/route_fixed_radio/route_satellite及bundle_scope规则 |
| How much | 一个连接年；披露预留容量及观测互联网上/下行流量或明确不可得；流量额度不是交付流量；该完整已定义年度SDU按1 Item(s)计数。 |
| How well | 声明分类速率依据、实际下/上行吞吐量、时延/丢包、可用性/覆盖、共享争用、固定端点、组合/终端边界及路线组合 |
| How long or cycle | 具有UTC端点及实际经过时长的声明本地日历年；部分日合同采用逐连接同质区间并集并裁剪至该年 |
| reference_flow_link | `broadband_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 固定宽带互联网接入业务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 年度/时区/地域；连接标识及同质质量层；固定或移动业务权益；分类速率依据；路线/客户设备/核心/空间/供应商范围；组合/升级；有效区间并集；预留/闲置/中断；观测流量/协议层或不可得标记；质量；资本寿命/分配/退役 |

年度业务为主要基准。serviceyear为声明的实际日历连接核算单位，不是固定365天时长。补充每GB平均值仅允许使用可信同年/同群体/同接口流量，分母有限正且计数语义已披露。不设通用或边际千瓦时/GB因子，不在零流量时求平均，不默默填补流量。

本参考计量以一个完整已定义年度业务交付单位（SDU）为1 Item(s)。serviceyear仅为同一实体、功能画像、质量层及实际日历年度SDU的简称，不是平台通用时长单位，也不建立不同画像等效。原有D=合格实体区间/实际年度时长的全部公式和时间窗口保持不变，分数D为同一年度SDU的等效数量。计算和校验中的1 serviceyear均指同一个年度SDU，即1 Item(s)，不作固定时长转换。官方Count属性/单位组只核验计数尺度，不验证最终产品UUID或serviceyear时长身份。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `annual_basis` | broadband_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 对同一质量层q中每个独立连接e，将有效合同/预留时间戳区间取并集并与报告年度Y求交。D=各e的duration(union(intervals[e,q]) intersectY)之和/duration(Y)，时区转UTC后采用一致实际小时/秒。保留部分时长、闰年/日历变化、闲置/预留及合同有效中断；D不是实际正常运行时长。并发会话、家庭设备或重复账户记录不增加连接年。 |
| `traffic_units` | 可选流量强度 | 数据量 | GB | 1 GB=10^9字节；1字节=8比特；GiB=2^30字节。在指定订户广域网/接入接口及协议层对上/下行计数一次，保留原单位、包头/重试、复位、抽样及本地局域网/受管理/组合区别。不相加接入/核心/批发副本，不用购买额度，也不只凭IP计数宣称唯一应用有效载荷。 |
| `electricity_units` | 电力卡片 | 净热值, 低位热值 | kWh | 已核实流仅适用于实际低于1千伏的交流终端供电。原生单位MJ；1千瓦时=3.6兆焦，链接时转换一次。其他供电等级须另有核实流。电表层级及整流/充电/制冷损耗不重复。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 观测年度声明固定接入合同、在役/供应商存量及实际组合 |
| starting_condition_role | 链接实际上游生命周期数据集的前景活动边界 |
| product_classification_scope | CPC 3.0 84222 |
| recursive_input_rule | 采购同类别接入按供应商/原生单位/网段/阶段范围计入一次，不递归重建本PCR或再次增加其内含自有资产 |
| upstream_dataset_requirement | 兼容接入/转接/卫星/组合业务、电力、设备/电缆/土建制造、自有时发射、维护及实际退役/处理 |
| disclosure | 固定场所/业务权益、全部接入/核心/空间/客户设备/用户/组合边界、所有权、原生单位、生命周期阶段、闲置/分配及缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_lifecycle` | 全部路线 | 纳入可归属材料/生产、土建安装、设备/网络/客户设备使用、软件/运营商支撑、维护/运输及退役。完整采购业务须覆盖或披露其真实资本/能耗/处理及卫星制造/发射/运行/退役。既有、租赁及闲置资源不假定为零。缺失阶段阻止完整生命周期声明。 | `itu-l1410-2024` |
| `route_dsl` | DSL | DSL包括实际铜用户网段、客户DSL调制解调器及网络DSLAM/端口配置和真实回传/核心。共享固定电话及土建基础设施须有证据分配。混合光/铜路线保留各实际网段，不强制全部按光纤到户建模。 | `itu-l1410-2024` |
| `route_coax` | coax/HFC | 有线电视网络互联网包含实际电缆调制解调器、同轴/HFC节点/放大器及CMTS或其实际分布/虚拟硬件。实际存在时纳入光馈线。分离电视/语音及固定互联网份额；集成客户设备及完整CMTS/节点包不重复。CableLabs支撑角色，不强制DOCSIS版本或性能默认值。 | `cablelabs-cm-ossi-2025` |
| `route_fibre` | fibre/FTTx | 实际FTTx路径包括光配线及ONU/ONT、网络OLT或实际点到点终接，且仅在使用时纳入无源分路器。楼宇/路边光纤末段铜/以太网及有源节点保持明确。GPON是一个技术拓扑案例，不要求每个光业务都采用，也不规定分光比/速率。 | `itu-g9841-2008`; `itu-l1410-2024` |
| `route_fixed_radio` | fixed wireless | 实际固定端点无线链路包括基站/扇区、订户终端、天线/供电及回传。按固定业务权益及物理范围分类，不仅依据蜂窝芯片或静止使用。另购移动后备保留移动身份，不使固定类别变为移动84133，也不消除其负荷。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `route_satellite` | fixed satellite | 固定卫星直接互联网接入包括实际固定客户碟形天线/调制解调/供电、网关及空间链路。采用完整采购卫星生命周期，或互斥实际自有网关/航天器/发射/退役，不并计两套完整清单。轨道能耗不是虚构电网电量；轨道退役不假定为市政电子废物。区分直接互联网接入与其他目的数据链路或移动业务。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| `bundle_scope` | 全部实际组合/升级 | 纳入实际电子邮件、网页空间、简单网页设计工具、聊天、病毒/间谍软件/防火墙软件及技术支撑，不论免费收费，以及实际远程/其他互联网接入、国际漫游及额外邮箱。记录实现、账户/存储/计算及终端工作。排除重复独立业务或无关内容/应用生产。漫游标签不豁免移动84133排除。 | `unsd-cpc3-2025` |
| `route_completeness` | 实际部署及质量 | 选择实际路线/客户设备及同质质量/组合层；声明等价功能路线组合须有完整物理权重及质量披露。对每个真实遗漏杆/管道/有源以太网/远端节点/终端/化学品/燃料/废物/排放添加原子卡片。完整供应商包替换内含自有存量；缺数据不是零。直接液态排放须有独立基本流水量/污染物卡及实际受纳介质。 | `itu-l1410-2024` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `provisioning` | 订户开通及参考业务 | required | 每个选定固定宽带业务 | 链接生命周期的前景/供应商供应 | 每参考流 |
| `access_network` | 自有地面固定接入网 | conditional | 实际自有地面接入资产，替换重叠采购接入 | 链接生命周期的前景/供应商供应 | 每参考流 |
| `customer_equipment` | 客户场所及声明接收设备 | required | 实际路线特定客户设备；终端仅限声明业务功能内 | 链接生命周期的前景/供应商供应 | 每参考流 |
| `supplier_network` | 采购接入、转接及卫星供应 | conditional | 实际采购上游网络业务 | 链接生命周期的前景/供应商供应 | 每参考流 |
| `core_delivery` | 固定互联网核心网及互联 | required | 实际核心路径及外部互联网接口 | 链接生命周期的前景/供应商供应 | 每参考流 |
| `owned_space_link` | 自有固定卫星网关及空间段 | conditional | 实际自有空间/网关范围且未含于完整采购业务 | 链接生命周期的前景/供应商供应 | 每参考流 |
| `bundled_services` | 实际互联网供应商组合业务及支撑 | conditional | 实际包含或升级邮件/网页/聊天/安全/远程/支撑功能 | 链接生命周期的前景/供应商供应 | 每参考流 |
| `utilities_retirement` | 基础设施、公用工程、维护及退役 | required | 实际基础设施/公用工程及路线特定退役 | 链接生命周期的前景/供应商供应 | 每参考流 |

### 过程：订户开通及参考业务 (`provisioning`)

#### 输入

##### 产品流

###### 固定互联网业务开通电力 (`provisioning_electricity`)

仅实际低压供电适用；采用无重叠电表/设备记录，含活跃、待机及可归属设施损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_provisioning_electricity)
  - 上限：max(H_provisioning_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 provisioning_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 互联网接入供应商订户开通服务器 (`provisioning_server`)

实际账户、认证及技术支撑硬件，不按每个软件角色重复一台物理服务器。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：互联网接入供应商订户开通服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 固定宽带互联网接入业务 (`broadband_service`)

所声明固定互联网接入、同质质量层、实际组合及路线或有证据等质路线组合的一个连接年，不是销售流量额度。

- 选定流：固定宽带互联网接入业务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_service`
- 来源：`unsd-cpc3-2025`; `itu-l1410-2024`

##### 废物流

##### 基本流

### 过程：自有地面固定接入网 (`access_network`)

#### 输入

##### 产品流

###### 固定接入网电力 (`access_electricity`)

仅实际低压供电适用；采用无重叠电表/设备记录，含活跃、待机及可归属设施损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_access_electricity)
  - 上限：max(H_access_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 access_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 双绞铜通信电缆 (`dsl_copper`)

仅DSL/铜缆网段，实测在役长度及导体/配置范围；分离共享电话使用。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：双绞铜通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数字用户线接入复用器 (`dslam`)

实际DSLAM及在役端口/线卡配置，不在纯光纤路线强制使用。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：数字用户线接入复用器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 同轴通信电缆 (`coax_cable`)

有线电视网络/HFC接入的实际同轴网段，实际光节点及放大器另列。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：同轴通信电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`cablelabs-cm-ossi-2025`

###### 电缆调制解调器终接系统 (`cmts`)

实际CMTS/CCAP功能由有证据硬件实现；虚拟化功能共用实际服务器，不虚构额外实体设备。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：电缆调制解调器终接系统
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`cablelabs-cm-ossi-2025`

###### HFC光接入节点 (`hfc_node`)

仅实际HFC光节点，区分节点、同轴放大器及CMTS制造边界。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：HFC光接入节点
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`cablelabs-cm-ossi-2025`

###### 同轴电缆网络射频放大器 (`coax_amplifier`)

仅实际有源同轴放大器及其计量边界。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：同轴电缆网络射频放大器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`cablelabs-cm-ossi-2025`

###### 光纤接入电缆 (`access_fibre`)

实际光接入路线长度，适用时含混合路线光纤馈线。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：光纤接入电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-g9841-2008`

###### 光线路终端 (`olt`)

实际光网络侧终端及端口配置，采用PON或实际点到点结构。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：光线路终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-g9841-2008`

###### 无源光分路器 (`optical_splitter`)

仅实际无源分光网络，不在点到点以太网假定分路器。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：无源光分路器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-g9841-2008`

###### 固定无线接入基站 (`fixed_radio_base`)

实际固定业务无线基站及带宽/扇区配置，不因终端位置而将移动订阅重命名。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定无线接入基站
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定无线接入扇区天线 (`fixed_radio_antenna`)

仅实际独立天线；所选基站总成已含时排除。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定无线接入扇区天线
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 以太网接入交换机 (`ethernet_access_switch`)

仅实际有源以太网点到点/楼宇光纤接入适用，注明上联/订户端口配置；与PON OLT及已计核心交换机分开。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：以太网接入交换机
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：客户场所及声明接收设备 (`customer_equipment`)

#### 输入

##### 产品流

###### 固定互联网客户设备电力 (`cpe_electricity`)

仅实际低压供电适用；采用无重叠电表/设备记录，含活跃、待机及可归属设施损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cpe_electricity)
  - 上限：max(H_cpe_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 cpe_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### DSL客户调制解调器 (`dsl_modem`)

仅DSL路线；实际集成路由/无线局域网/语音功能不得作为独立硬件再计。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：DSL客户调制解调器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### DOCSIS电缆调制解调器 (`cable_modem`)

仅有线电视网络/HFC路线；集成客户设备或独立路由器按实际总成确定。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：DOCSIS电缆调制解调器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`cablelabs-cm-ossi-2025`

###### 光网络终端 (`ont`)

实际ONT/ONU光终接，遵循实际FTTx拓扑，不普遍假设光纤到户。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：光网络终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-g9841-2008`

###### 固定无线订户终端 (`fixed_radio_terminal`)

实际固定无线订户天线/调制解调配置；完整套件与内含天线不重复。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定无线订户终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定卫星宽带客户终端 (`satellite_cpe`)

实际固定位置卫星终端，注明碟形/其他天线、调制解调器及电源配置。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定卫星宽带客户终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_satellite_cpe)
  - 上限：max(H_satellite_cpe)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 satellite_cpe
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定宽带客户路由器 (`home_router`)

仅实际独立路由/无线局域网硬件，排除完整调制解调器/光终端/卫星客户设备已含部分。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定宽带客户路由器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 客户以太网电缆 (`customer_ethernet`)

实际单独供应/使用且未含于所选客户设备包的电缆长度。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：客户以太网电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_customer_ethernet)
  - 上限：max(H_customer_ethernet)
  - 单位：m
  - 基准：每参考流，按 qa_matched_records 独立核对 customer_ethernet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 便携式电脑互联网接收终端 (`customer_laptop`)

仅声明互联网业务功能包含实际便携式电脑时适用；分配实际固定接入使用，分离离线/移动网络工作。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：便携式电脑互联网接收终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 智能手机固定互联网接收终端 (`customer_smartphone`)

仅声明范围内实际通过本固定网关使用的手机；无线局域网使用不使互联网供应商连接变成移动84133。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：智能手机固定互联网接收终端
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：采购接入、转接及卫星供应 (`supplier_network`)

#### 输入

##### 产品流

###### 批发固定有线接入预留业务 (`purchased_fixed_access`)

指定有线本地接入网段、端点、容量及可用性；保留实际预留闲置时段；替换重叠自有接入；calc_suppliers。

- 选定流：批发固定有线接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 批发固定无线接入预留业务 (`purchased_fixed_radio`)

实际固定无线供应及声明扇区/地域/容量；不得默默替代为移动零售数据；calc_suppliers。

- 选定流：批发固定无线接入预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 固定卫星互联网链路预留业务 (`purchased_satellite`)

指定固定卫星互联网供应、频段/容量/覆盖及地面/空间生命周期；保留待机/闲置。完整供应商包排除重复自有网关/航天器/发射/退役；calc_suppliers。

- 选定流：固定卫星互联网链路预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_purchased_satellite)
  - 上限：max(H_purchased_satellite)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 purchased_satellite
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 互联网转接容量预留业务 (`transit_reservation`)

实际预留互联网转接端点/带宽/可用性，具有完整或互斥基线覆盖；calc_suppliers。

- 选定流：互联网转接容量预留业务
- 流属性/单位：预留时长 / h
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`

###### 互联网转接流量传输业务 (`transit_traffic`)

仅供应商接口/协议层实测原生GB传输。仅与预留/完整包互斥时增加变量组成；内部网络副本不相加为订户流量；calc_suppliers。

- 选定流：互联网转接流量传输业务
- 流属性/单位：数据量 / GB
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_suppliers`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_transit_traffic)
  - 上限：max(H_transit_traffic)
  - 单位：GB
  - 基准：每参考流，按 qa_matched_records 独立核对 transit_traffic
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：固定互联网核心网及互联 (`core_delivery`)

#### 输入

##### 产品流

###### 固定互联网核心网电力 (`core_electricity`)

仅实际低压供电适用；采用无重叠电表/设备记录，含活跃、待机及可归属设施损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_core_electricity)
  - 上限：max(H_core_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 core_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 互联网边缘核心路由器 (`core_router`)

实际边缘/核心硬件及在役端口容量；一台设备上的路由角色不重复。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：互联网边缘核心路由器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 宽带网络网关服务器 (`bng_server`)

实际订户会话/流量网关硬件；并发会话不产生额外连接年。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：宽带网络网关服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 互联网供应商DNS缓存服务器 (`dns_server`)

仅实际独立服务器适用，采用共享虚拟化/资源分配。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：互联网供应商DNS缓存服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光纤回传电缆 (`core_fibre`)

实际自有回传网段及实测长度，不是接入或供应商网段的第二份副本。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：光纤回传电缆
- 流属性/单位：长度 / m
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：自有固定卫星网关及空间段 (`owned_space_link`)

#### 输入

##### 产品流

###### 固定卫星互联网网关电力 (`gateway_electricity`)

仅实际低压供电适用；采用无重叠电表/设备记录，含活跃、待机及可归属设施损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gateway_electricity)
  - 上限：max(H_gateway_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 gateway_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定卫星网关天线 (`gateway_antenna`)

实际自有地面网关天线及站点边界。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定卫星网关天线
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定卫星网关调制解调器 (`gateway_modem`)

实际自有网关通信硬件，不重复终端包组成。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定卫星网关调制解调器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gateway_modem)
  - 上限：max(H_gateway_modem)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 gateway_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定宽带通信航天器 (`spacecraft`)

仅自有航天器/载荷，采用实际生产及太阳能/供电/载荷总成边界，依据证据在业务间共享。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定宽带通信航天器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spacecraft)
  - 上限：max(H_spacecraft)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 spacecraft
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 轨道载荷交付业务 (`orbital_launch`)

仅自有航天器发射：实际交付质量、轨道及有证据共乘发射分配/生命周期。完整采购空间业务替换该投入；calc_space。

- 选定流：轨道载荷交付业务
- 流属性/单位：交付载荷质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_space`
- 来源：`itu-l1410-2024`

###### 航天器退役机动业务 (`space_retirement`)

实际或明确建模且有证据的轨道退役/推进计划。不虚构地面航天器废物或自动轨道碎片收益；保留处置/排放范围及不确定性；calc_space。

- 选定流：航天器退役机动业务
- 流属性/单位：数量 / event
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_space`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_space_retirement)
  - 上限：max(H_space_retirement)
  - 单位：event
  - 基准：每参考流，按 qa_matched_records 独立核对 space_retirement
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：实际互联网供应商组合业务及支撑 (`bundled_services`)

#### 输入

##### 产品流

###### 互联网供应商组合业务处理电力 (`bundle_electricity`)

仅实际低压供电适用；采用无重叠电表/设备记录，含活跃、待机及可归属设施损耗；calc_energy。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / 能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_bundle_electricity)
  - 上限：max(H_bundle_electricity)
  - 单位：kWh
  - 基准：每参考流，按 qa_matched_records 独立核对 bundle_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 互联网供应商电子邮箱服务器 (`mail_server`)

仅实际独立邮件/额外邮箱硬件，不重复托管邮件。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：互联网供应商电子邮箱服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 互联网供应商客户网页托管服务器 (`webspace_server`)

实际客户网页空间及简单网页设计工具处理/存储硬件。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：互联网供应商客户网页托管服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 互联网供应商组合聊天服务器 (`chat_server`)

仅实际独立聊天平台硬件，或追溯其共享服务器资源。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：互联网供应商组合聊天服务器
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 互联网供应商网络安全设备 (`security_appliance`)

实际病毒/间谍软件防护/防火墙硬件；终端软件工作采用实际设备能耗/份额，不虚构额外实体设备。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：互联网供应商网络安全设备
- 流属性/单位：数量 / item
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_security_appliance)
  - 上限：max(H_security_appliance)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 security_appliance
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 托管互联网供应商电子邮箱业务 (`hosted_email`)

仅原生邮箱月供应商数据集适用，指定邮箱/存储/可用性及日历部分月约定。保留零使用邮箱基线，排除其内含自有服务器/能耗；calc_bundle_supply。

- 选定流：托管互联网供应商电子邮箱业务
- 流属性/单位：邮箱预留 / mailbox-month
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle_supply`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hosted_email)
  - 上限：max(H_hosted_email)
  - 单位：mailbox-month
  - 基准：每参考流，按 qa_matched_records 独立核对 hosted_email
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 托管客户网页存储业务 (`hosted_webspace`)

仅指定存储等级/站点及实际日历月份约定的供应商原生存储数据时长，不是传输接入GB。不假定存储转流量换算；calc_bundle_supply。

- 选定流：托管客户网页存储业务
- 流属性/单位：存储数据时长 / GB-month
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle_supply`
- 来源：`itu-l1410-2024`

###### 预留虚拟机计算业务 (`reserved_compute`)

实际预留实例小时，明确虚拟处理器/内存/地域/运行时及生命周期，含闲置预留。完整托管包与互斥计算/网络组成须互斥；calc_bundle_supply。

- 选定流：预留虚拟机计算业务
- 流属性/单位：实例预留时长 / instance-h
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_bundle_supply`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：基础设施、公用工程、维护及退役 (`utilities_retirement`)

#### 输入

##### 产品流

###### 固定网络站点结构钢 (`station_steel`)

实际支撑结构净存量，不重复完整设备/结构包。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定网络站点结构钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定网络基础混凝土 (`station_concrete`)

实际站点/基础净存量及施工范围。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定网络基础混凝土
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸备用蓄电池 (`backup_battery`)

仅实际铅酸电池化学体系及实测净存量；其他体系须有不同卡片。 采用实测在役物理数量及有证据日历寿命；calc_assets。

- 选定流：固定式铅酸备用蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 轻型商用车辆运输业务 (`maintenance_transport`)

按阶段、事件日期及关联项目/资产/群组采集实际车辆公里，包含适用回程/动员及实际载荷/路线。初始资本部署采用关联观测年日历时长/寿命因子；真实观测年度维修/维护不再摊销。退役/回收运输遵循年度等效或真实本年寿命终结模式且不重叠。区分资本替换部署与维修行程；无载荷证据不换算吨公里。采用 calc_transport_stages。

- 选定流：轻型商用车辆运输业务
- 流属性/单位：车辆里程 / vehicle-km
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_transport`
- 来源：`itu-l1410-2024`

###### 柴油 (`backup_diesel`)

仅适用于柴油备用发电站点。按 calc_maintenance 核对库存变动和已记负担，供应行计入实际发电机进料与燃前损失。燃烧核算只采用实测或经核对的实际进料。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却系统补充水 (`cooling_water`)

仅实际水冷却。流量为接收态溶液千克；守恒采用有证据水组分千克，不假定纯水或固定密度；calc_cooling。

- 选定流：冷却系统补充水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 1,1,1,2-四氟乙烷（R134a）制冷剂 (`r134a_input`)

仅实际R134a路线；外部气体采购排除预充设备已含制造。追溯全部外部充注转移；内部回收/再用不是第二次投入；calc_cooling。

- 选定流：1,1,1,2-四氟乙烷（R134a）制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 回收R134a可用制冷剂产品 (`r134a_product_return`)

仅具有质量/规格及接收方证据、作为可用产品接受的外部回收R134a。一个批次不能同时为废物；计入外部带出，不自动计避免生产收益；calc_cooling。

- 选定流：回收R134a可用制冷剂产品
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_product_return)
  - 上限：max(H_r134a_product_return)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_product_return
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 送外部废水处理的冷却排污水 (`cooling_blowdown`)

仅实际送指定外部处理供应商的废溶液转移。直接排放须有独立基本流水量/污染物及实际受纳水体/介质，不能填本废物行；calc_cooling。

- 选定流：送外部废水处理的冷却排污水
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送外部回收的废R134a制冷剂 (`r134a_waste`)

仅实际外送废R134a；内部回收及可用产品外返不是本废物；calc_cooling。

- 选定流：送外部回收的废R134a制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_waste)
  - 上限：max(H_r134a_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃互联网接入供应商订户开通服务器 (`waste_provisioning_server`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃互联网接入供应商订户开通服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_provisioning_server)
  - 上限：max(H_waste_provisioning_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_provisioning_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃双绞铜通信电缆 (`waste_dsl_copper`)

本电缆采用实测实体电缆米数 × 有证据型号/结构特定净千克/米，或互斥的直接称得批量净千克；不得将件数、路由距离或纤芯长度当作电缆米数。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃双绞铜通信电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_dsl_copper)
  - 上限：max(H_waste_dsl_copper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_dsl_copper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃数字用户线接入复用器 (`waste_dslam`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃数字用户线接入复用器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_dslam)
  - 上限：max(H_waste_dslam)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_dslam
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃同轴通信电缆 (`waste_coax_cable`)

本电缆采用实测实体电缆米数 × 有证据型号/结构特定净千克/米，或互斥的直接称得批量净千克；不得将件数、路由距离或纤芯长度当作电缆米数。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃同轴通信电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_coax_cable)
  - 上限：max(H_waste_coax_cable)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_coax_cable
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃电缆调制解调器终接系统 (`waste_cmts`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃电缆调制解调器终接系统
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cmts)
  - 上限：max(H_waste_cmts)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cmts
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃HFC光接入节点 (`waste_hfc_node`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃HFC光接入节点
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_hfc_node)
  - 上限：max(H_waste_hfc_node)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_hfc_node
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃同轴电缆网络射频放大器 (`waste_coax_amplifier`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃同轴电缆网络射频放大器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_coax_amplifier)
  - 上限：max(H_waste_coax_amplifier)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_coax_amplifier
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃光纤接入电缆 (`waste_access_fibre`)

本电缆采用实测实体电缆米数 × 有证据型号/结构特定净千克/米，或互斥的直接称得批量净千克；不得将件数、路由距离或纤芯长度当作电缆米数。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃光纤接入电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_access_fibre)
  - 上限：max(H_waste_access_fibre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_access_fibre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃光线路终端 (`waste_olt`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃光线路终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_olt)
  - 上限：max(H_waste_olt)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_olt
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃无源光分路器 (`waste_optical_splitter`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃无源光分路器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_optical_splitter)
  - 上限：max(H_waste_optical_splitter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_optical_splitter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃固定无线接入基站 (`waste_fixed_radio_base`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃固定无线接入基站
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fixed_radio_base)
  - 上限：max(H_waste_fixed_radio_base)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fixed_radio_base
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃固定无线接入扇区天线 (`waste_fixed_radio_antenna`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃固定无线接入扇区天线
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fixed_radio_antenna)
  - 上限：max(H_waste_fixed_radio_antenna)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fixed_radio_antenna
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃以太网接入交换机 (`waste_ethernet_access_switch`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃以太网接入交换机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ethernet_access_switch)
  - 上限：max(H_waste_ethernet_access_switch)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ethernet_access_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃DSL客户调制解调器 (`waste_dsl_modem`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃DSL客户调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_dsl_modem)
  - 上限：max(H_waste_dsl_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_dsl_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃DOCSIS电缆调制解调器 (`waste_cable_modem`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃DOCSIS电缆调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_cable_modem)
  - 上限：max(H_waste_cable_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_cable_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃光网络终端 (`waste_ont`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃光网络终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_ont)
  - 上限：max(H_waste_ont)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_ont
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃固定无线订户终端 (`waste_fixed_radio_terminal`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃固定无线订户终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_fixed_radio_terminal)
  - 上限：max(H_waste_fixed_radio_terminal)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_fixed_radio_terminal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃固定卫星宽带客户终端 (`waste_satellite_cpe`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃固定卫星宽带客户终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_satellite_cpe)
  - 上限：max(H_waste_satellite_cpe)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_satellite_cpe
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃固定宽带客户路由器 (`waste_home_router`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃固定宽带客户路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_home_router)
  - 上限：max(H_waste_home_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_home_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃客户以太网电缆 (`waste_customer_ethernet`)

本电缆采用实测实体电缆米数 × 有证据型号/结构特定净千克/米，或互斥的直接称得批量净千克；不得将件数、路由距离或纤芯长度当作电缆米数。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃客户以太网电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_customer_ethernet)
  - 上限：max(H_waste_customer_ethernet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_customer_ethernet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃便携式电脑互联网接收终端 (`waste_customer_laptop`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃便携式电脑互联网接收终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_customer_laptop)
  - 上限：max(H_waste_customer_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_customer_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃智能手机固定互联网接收终端 (`waste_customer_smartphone`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃智能手机固定互联网接收终端
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_customer_smartphone)
  - 上限：max(H_waste_customer_smartphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_customer_smartphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃互联网边缘核心路由器 (`waste_core_router`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃互联网边缘核心路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_core_router)
  - 上限：max(H_waste_core_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_core_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃宽带网络网关服务器 (`waste_bng_server`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃宽带网络网关服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_bng_server)
  - 上限：max(H_waste_bng_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_bng_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃互联网供应商DNS缓存服务器 (`waste_dns_server`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃互联网供应商DNS缓存服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_dns_server)
  - 上限：max(H_waste_dns_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_dns_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃光纤回传电缆 (`waste_core_fibre`)

本电缆采用实测实体电缆米数 × 有证据型号/结构特定净千克/米，或互斥的直接称得批量净千克；不得将件数、路由距离或纤芯长度当作电缆米数。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃光纤回传电缆
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_core_fibre)
  - 上限：max(H_waste_core_fibre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_core_fibre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃固定卫星网关天线 (`waste_gateway_antenna`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃固定卫星网关天线
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_gateway_antenna)
  - 上限：max(H_waste_gateway_antenna)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_gateway_antenna
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃固定卫星网关调制解调器 (`waste_gateway_modem`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃固定卫星网关调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_gateway_modem)
  - 上限：max(H_waste_gateway_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_gateway_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃互联网供应商电子邮箱服务器 (`waste_mail_server`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃互联网供应商电子邮箱服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_mail_server)
  - 上限：max(H_waste_mail_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_mail_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃互联网供应商客户网页托管服务器 (`waste_webspace_server`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃互联网供应商客户网页托管服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_webspace_server)
  - 上限：max(H_waste_webspace_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_webspace_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃互联网供应商组合聊天服务器 (`waste_chat_server`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃互联网供应商组合聊天服务器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_chat_server)
  - 上限：max(H_waste_chat_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_chat_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃互联网供应商网络安全设备 (`waste_security_appliance`)

本原生件数设备采用有凭据件数 × 实测/可追溯匹配型号/配置净千克/件，或互斥的直接称得批量净千克；不设固定默认单重。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废弃互联网供应商网络安全设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_security_appliance)
  - 上限：max(H_waste_security_appliance)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_security_appliance
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定网络结构废钢 (`waste_station_steel`)

本原生千克材料/电池存量采用直接实测净千克(或另有证据的千克质量平衡)，不进行件数换算。另一批量净称重是替代法，不是新增数量。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：固定网络结构废钢
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_station_steel)
  - 上限：max(H_waste_station_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_station_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 固定网络基础混凝土废料 (`waste_station_concrete`)

本原生千克材料/电池存量采用直接实测净千克(或另有证据的千克质量平衡)，不进行件数换算。另一批量净称重是替代法，不是新增数量。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：固定网络基础混凝土废料
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_station_concrete)
  - 上限：max(H_waste_station_concrete)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_station_concrete
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废铅酸蓄电池 (`waste_backup_battery`)

本原生千克材料/电池存量采用直接实测净千克(或另有证据的千克质量平衡)，不进行件数换算。另一批量净称重是替代法，不是新增数量。 声明采用年度等效生命周期寿命终结：存量净质量 × 观测年在役日历时长/寿命 × 有证据去向份额，或单独的真实观测年度退役事件账。未来情景不是本年事件；本年无退役不消除生命周期寿命终结。外送废物与可用回收及未回收/原位存量分别报告；排除完整供应商已含寿命终结及总成/组成重复质量。采用 calc_retirement。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_retirement`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_backup_battery)
  - 上限：max(H_waste_backup_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_backup_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 水蒸气，排入空气 (`water_vapour`)

仅实际蒸发冷却；按实测/核对平衡确定水组分质量，未知损失保留缺口；calc_cooling。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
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

###### 液态水，排入空气 (`water_drift`)

实际向指定空气介质排放的冷却飘水液滴。报告水组分千克，不是溶液总量或蒸气；各实质溶质/气溶胶污染物分别表示；calc_cooling。

- 选定流：液态水，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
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

###### 1,1,1,2-四氟乙烷（R134a），排入空气 (`r134a_leak`)

仅实际R134a路线：完整设备加储存化学库存及外部转移；仅采购不是泄漏；calc_cooling。

- 选定流：1,1,1,2-四氟乙烷（R134a），排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`epa-refrigerant-2020`

###### 化石二氧化碳，排入空气 (`fossil_co2`)

实际化石发电机二氧化碳实测或按有证据碳/氧化率推导；不设默认燃料因子；calc_carbon。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及第8节适用本行规则确定每参考流年度归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：从采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_fossil_co2)
  - 上限：max(H_fossil_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 fossil_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocation_direct | 共享路线及资源 | 优先采用专用合同/电表/资产。按有证据时长/容量分配接入待机/覆盖、端口预留及闲置基线，按有理由物理负载键分配变量/核心流量。固定电话/电视/移动及其他业务互斥。份额核对至一个资源总量；一次业务份额再除以D一次。不默认资费/收入或通用GB因子。 | `itu-l1410-2024` |
| allocation_supplier | 自有与供应清单 | 选择完整供应业务，或有凭据互斥的时长基线/流量/资产组成。保留零使用预留承诺、邮箱/存储/计算闲置及实际空间生命周期。不另加其内含本地服务器/设备电力/资本，不重复客户设备套件组成或相同网段。 | `itu-l1410-2024` |
| allocation_calendar | 资本及用户设备 | 按观测年在役日历交集/寿命年化物理存量，含关机/睡眠/闲置，不按历史年龄或活跃小时。设备活动为独立有证据份额。逐资产/群组声明寿命终结时间模式：年度等效生命周期寿命终结采用与制造相同存量/时长/寿命基准；真实本年退役账为独立日期证据，仅在明确一致的制造/群组时间核对后进入生命周期结果。不相加两种模式，不把零事件解释为零生命周期寿命终结。 | `itu-l1410-2024` |
| allocation_no_credit | 回收及环境声明 | 内部回收制冷剂不是第二次外部输出/投入。每批只按可用R134a产品或废物分类一次；不自动计避免生产、回收、避免出行或轨道碎片收益。比较须匹配功能、质量、组合、流量基准及终端/生命周期边界。 | `itu-l1410-2024` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_service` | provisioning | 连接时长、质量、路线及组合 | 合同、开通及性能日志 | 连接/场所标识；固定业务权益；质量/组合层；原下行分类速率/单位/依据；区间起止；报告时区/年度UTC边界；闲置/中断；路线/组合；实际吞吐量/时延/丢包；组合/升级；广域网流量计数/协议层/复位/重试/上/下行字节或不可得 | 将同连接同层有效合同/预留区间取并集，经UTC裁剪本地年度，保留部分时长及中断。核对实际订户广域网计数而非额度，结合校准质量抽样及组合实现 | Item(s); h; bit/s; byte; GB | 分时/日/事件、月核对 | 完整声明观测年度、已披露代表性抽样 | 全部选定连接/路线及实际自有/供应商资源 | 每参考流 | 原始日志、单位定义、校准、供应商范围、核对及缺口台账 |
| `cp_energy` | provisioning; access_network; customer_equipment; core_delivery; owned_space_link; bundled_services | 实际模式/资源用电 | 校准电表/设备日志 | 站点/设备/电表；电量；模式小时；待机/闲置；充电/整流/制冷边界；存量及份额 | 采用无重叠分时电表及代表性模式抽样，核对站点/设备层级和电网/发电机供应；铭牌功率不是实测年消耗 | kWh; h | 分时/季节/模式抽样 | 完整声明观测年度、已披露代表性抽样 | 全部选定连接/路线及实际自有/供应商资源 | 每参考流 | 原始日志、单位定义、校准、供应商范围、核对及缺口台账 |
| `cp_assets` | access_network; customer_equipment; core_delivery; owned_space_link; bundled_services; provisioning; utilities_retirement | 具体物理存量及日历寿命 | 工程/资产及供应商记录 | 资产/型号/配置/标识；净数量/质量/长度；安装/退役日期；日历寿命；观测年度在役交集；集成组成边界；实际质量/路线/份额 | 核对在役工程盘存、实际配置/物理测量及制造寿命证据，在共享套件、虚拟功能和供应商清单间对同一组成仅识别一次 | item; kg; m; calendar time | 年度存量及逐变化 | 完整声明观测年度、已披露代表性抽样 | 全部选定连接/路线及实际自有/供应商资源 | 每参考流 | 原始日志、单位定义、校准、供应商范围、核对及缺口台账 |
| `cp_suppliers` | supplier_network | 接入/转接/空间预留及流量 | 合同、供应商原始清单及结算 | 供应商/网段/端点；原生小时/GB及容量等级；实际预留UTC区间；流量协议层/上/下行；完整/基线/变量范围；硬件/能耗/制冷/发射/退役覆盖；重叠/份额 | 核对实际合同单位、预留零使用期间及供应商原始生命周期。账单不是生命周期清单；原生带宽时长单位须另有原子卡及证据，不任意换算 | h; GB | 预留/流量事件、月度 | 完整声明观测年度、已披露代表性抽样 | 全部选定连接/路线及实际自有/供应商资源 | 每参考流 | 原始日志、单位定义、校准、供应商范围、核对及缺口台账 |
| `cp_bundle_supply` | bundled_services | 托管邮箱/存储/计算 | 原生供应商合同及活动/生命周期记录 | 供应商/地域/资源；实际原生邮箱月/GB月/实例小时；账户/存储/虚拟处理器/内存等级；实际月份/部分月约定；预留/使用；所含服务器/存储/网络/运营商/能耗/制冷/制造/退役；份额 | 核实供应商原生单位及日历包条件，保留闲置/零使用基线。完整托管包替换内含本地/供应商计算/能耗/资本；混合阶段/资源须互斥。不虚构存储GB转流量或金额转容量 | mailbox-month; GB-month; instance-h | 逐预留/月/使用记录 | 完整声明观测年度、已披露代表性抽样 | 全部选定连接/路线及实际自有/供应商资源 | 每参考流 | 原始日志、单位定义、校准、供应商范围、核对及缺口台账 |
| `cp_space` | owned_space_link | 自有发射及轨道退役 | 任务、发射及退役计划 | 航天器/载荷/任务；实际交付千克/轨道；共乘发射分配依据；寿命；日历观测交集；退役事件/推进/处置范围；实测/建模状态；份额 | 采用实际任务/供应商文件；排除完整供应商包已含空间阶段。追溯明确情景不确定性及实际寿命终结路径，不假定市政处理或零排放 | kg; event; calendar time | 逐任务/计划变化 | 完整声明观测年度、已披露代表性抽样 | 全部选定连接/路线及实际自有/供应商资源 | 每参考流 | 原始日志、单位定义、校准、供应商范围、核对及缺口台账 |
| `cp_maintenance` | utilities_retirement | 观测年度备用燃料及燃烧 | 发电机计量、燃料/烟气记录 | 发电机/站点；观测日期；柴油期初/收入/期末/转出；碳/氧化证据；实测烟气质量；业务份额 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对真实观测年度发电机库存/计量及碳证据；年度使用阶段燃料不再次乘资产T/L 按来源核对各股净排放与同边界总量。  逐批核对进料和燃前损失，分别归属责任服务后再归一化。 | kg | 逐事件及年度平衡 | 完整声明观测年度 | 实际发电机站点 | 每参考流 | 燃料平衡、校准计量及碳/烟气证据 |
| `cp_retirement` | utilities_retirement | 原生单位质量桥及声明寿命终结模式 | 存量/群组台账、称重、处理计划及真实废物记录 | 资产/群组/型号/配置；原生存量/事件单位；互斥质量桥；件数及净千克/件，或实体电缆米及净千克/米，或直接原生千克，或批量净称重千克；校准/线质量证据；日期；观测年在役T及日历L；寿命终结模式；去向/回收/处理/未回收/原位份额及来源/情景；真实事件日期/质量/接收方；完整供应商阶段覆盖；业务份额 | 逐存量/事件选择一种质量桥，匹配物理配置且包装/组成仅排除一次。年度等效生命周期寿命终结保留有证据存量、T/L及未来去向情景，含未回收/原位项，不标为本年事件。保留独立日期的真实本年退役账。将真实事件用于生命周期结果前核对制造/寿命终结/群组范围，排除供应商已覆盖阶段，不相加真实及年度等效输出。未知去向是缺口，不假定回收 | kg; item; m; kg/item; kg/m; calendar time | 逐存量/事件及年度情景/群组核对 | 声明观测年度用于T/事件，另行声明寿命/情景时间范围 | 每个具体自有/已排除供应商重复的资产/群组及实际去向 | 每参考流 | 原生单位桥/校准、存量/去向证据、日期事件账、供应商排除及制造/寿命终结核对 |
| `cp_cooling` | utilities_retirement | 水组分及化学库存平衡 | 计量、组成、充注及盘存记录 | 系统/站点；全部水入口/排污/飘水/其他出口/储量；原始立方米或溶液千克；实际温度/组成/密度千克每立方米；各有证据水分数；水组分千克；空气/液态介质及溶质；设备加钢瓶化学品期初/末库存；外部收入/预充设备带入/带出；废物/可用产品批次规格及接收方；内部回收；份额 | 定义完整设备加储存边界。实测立方米按有证据温度特定且有限正密度换为溶液千克一次，再按水千克=溶液千克×有证据有限[0,1]分数换算一次。追溯全部外部化学品转移及实际内含库存；内部回收/再充注相抵，不扣两次。未知/未闭合平衡保持待审 | kg | 逐维护/转移、月度/年度平衡 | 完整声明观测年度、已披露代表性抽样 | 全部选定连接/路线及实际自有/供应商资源 | 每参考流 | 原始日志、单位定义、校准、供应商范围、核对及缺口台账 |
| `cp_transport` | utilities_retirement | 部署、真实年度维修及寿命终结运输 | 工单、项目/群组路线及里程/派车记录 | 行程/事件标识及日期；阶段；初始部署或真实维护/维修或回收；项目/资产/群组关联；含适用回程/动员的实际车辆公里；路线/载荷；物理项目分配键；关联存量/日历T/L；年度等效或真实事件寿命终结模式；去向/路线假设；供应商已含范围；份额 | 每个行程仅追溯至一个阶段及关联资产/群组；项目行程按有证据物理键拆分。区分资本替换部署与例行维修。保留完整初始生命周期或寿命终结情景里程再用匹配T/L因子，真实观测年度维修/事件里程不再摊销。回收路线采用声明寿命终结模式。不重复完整供应商或回程/动员 | vehicle-km | 逐行程及年度项目/群组核对 | 实际观测年度加明确识别非使用生命周期情景事件 | 各实际项目、资产/群组及业务路线 | 每参考流 | 日期路线/工单、阶段/群组关联、原生单位、分配/因子及供应商范围证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_service` | broadband_service | D=同质质量/组合层q内各独立连接e的duration(union(有效合同/预留区间[e,q]) intersect报告年度Y)之和/duration(Y)。采用实际本地日历边界转UTC及一种一致时长单位；保留部分期间、预留闲置及合同有效中断，不重复会话/设备，不以实际正常运行时长替代D。输出归一化为1 serviceyear。 | cp_service | 年度参考及质量/组合画像 | `itu-l1410-2024` |
| `calc_energy` | provisioning_electricity; access_electricity; cpe_electricity; core_electricity; gateway_electricity; bundle_electricity | 每个资源每参考流电量=Σ(无重叠分时电量×一次可归属份额)/D。抽样先按实际模式/群体积分实测输入功率，再应用一次份额。基线/待机/闲置及可归属损耗计入一次；电网及发电机数量互斥。 | cp_energy; cp_service | 每参考流千瓦时 | `itu-l1410-2024` |
| `calc_assets` | provisioning_server; dsl_copper; dslam; coax_cable; cmts; hfc_node; coax_amplifier; access_fibre; olt; optical_splitter; fixed_radio_base; fixed_radio_antenna; ethernet_access_switch; dsl_modem; cable_modem; ont; fixed_radio_terminal; satellite_cpe; home_router; customer_ethernet; customer_laptop; customer_smartphone; core_router; bng_server; dns_server; core_fibre; gateway_antenna; gateway_modem; spacecraft; mail_server; webspace_server; chat_server; security_appliance; station_steel; station_concrete; backup_battery | 每参考流资产投入=Σ(在役物理数量/净千克/米×观测年度交集内在役日历时长/有证据日历有效寿命×一次业务份额)/D。采用相同日历单位；在役期间关机/睡眠/闲置仍包含，不采用历史总年龄或活跃小时。核对存量变化及完整总成/组成。 | cp_assets; cp_service | 每参考流各物理资产投入 | `itu-l1410-2024` |
| `calc_suppliers` | purchased_fixed_access; purchased_fixed_radio; purchased_satellite; transit_reservation; transit_traffic | 各具体投入=实际供应商原生预留实例小时或实际原生GB×一次可归属份额/D。保留端点/容量/协议层/生命周期限定。采用完整业务，或明确互斥基线小时及变量流量，不重复供应商/自有阶段。零流量保留预留基线；其他原生单位须另有卡片及证据，不任意换算GB。 | cp_suppliers; cp_service | 每参考流各供应商原生数量 | `itu-l1410-2024` |
| `calc_bundle_supply` | hosted_email; hosted_webspace; reserved_compute | 各组合投入=该具体卡片实测实际原生邮箱月、存储GB月或指定实例小时×一次可归属份额/D。保留实际月份/部分月及容量/运行时约定和闲置基线。完整托管包替换所含自有/供应商服务器能耗/资本/冷却/网络；仅互斥组成可相加。金额、邮箱数及接入流量不是可互换原生单位。 | cp_bundle_supply; cp_service | 每参考流各原生托管数量 | `itu-l1410-2024` |
| `calc_space` | orbital_launch; space_retirement | 每参考流年化自有发射/退役投入=有证据物理发射千克或处置事件×观测年度内在役日历时长/航天器日历寿命×一次可归属份额/D。匹配单位、载荷/任务分配及实际轨道情景。不重复采购卫星业务已含阶段，不虚构市政航天器废物。 | cp_space; cp_service | 每参考流轨道交付千克或退役事件 | `itu-l1410-2024` |
| `calc_maintenance` | backup_diesel | 真实观测年度柴油消耗=期初库存+收入-期末库存-有凭据转出减燃前泄漏和报废量。每参考流供应量=(归属的年度燃料进料+归属的燃前损失)/D；真实年度运行不再次乘资产T/L。运输另由calc_transport_stages规定。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。  对 backup_diesel，将归属后的进料与归属后的燃前损失相加，再除以 D 一次。燃烧基数排除燃前损失。 | cp_maintenance; cp_service | 每参考流柴油千克 | `itu-l1410-2024` |
| `calc_retirement` | waste_provisioning_server; waste_dsl_copper; waste_dslam; waste_coax_cable; waste_cmts; waste_hfc_node; waste_coax_amplifier; waste_access_fibre; waste_olt; waste_optical_splitter; waste_fixed_radio_base; waste_fixed_radio_antenna; waste_ethernet_access_switch; waste_dsl_modem; waste_cable_modem; waste_ont; waste_fixed_radio_terminal; waste_satellite_cpe; waste_home_router; waste_customer_ethernet; waste_customer_laptop; waste_customer_smartphone; waste_core_router; waste_bng_server; waste_dns_server; waste_core_fibre; waste_gateway_antenna; waste_gateway_modem; waste_mail_server; waste_webspace_server; waste_chat_server; waste_security_appliance; waste_station_steel; waste_station_concrete; waste_backup_battery | 先仅用一种原生桥确定存量/事件净千克：实测批量净千克，或设备件数×匹配实测千克/件，或实测实体电缆米×匹配实测千克/米，或直接实测原生材料千克(含钢/混凝土/电池存量)。不相加替代桥，不替代纤芯长度/路由距离，不含包装或重复组成。年度等效生命周期模式：逐群组c及去向k，等效寿命终结千克=Σ(存量净质量_c×观测年互斥在役日历T_c/日历寿命L_c×有证据去向份额_c,k)。与年化制造采用相同存量/T/L基准，将未来处理/回收情景标为建模而非本年事件。去向份额覆盖外送废物、可用回收、未回收/原位及其他已识别结果并核对总和；仅归属于本具体废物流外送去向的份额进入本卡，并标明为建模未来去向或实测本年事件。未知/原位项不假定为已收集或无负荷。真实本年事件模式：仅使用Y内有日期实际退役千克及匹配接收方/群组；保留该独立运行账，仅在明确一致的制造/寿命终结时间核对后进入生命周期结果，否则单独披露。不相加两模式，也不因事件账为零消除生命周期寿命终结。排除供应商内含寿命终结。最后仅用一次业务份额并除以D一次。 | cp_retirement; cp_assets; cp_service | 每参考流声明寿命终结模式下各具体废物千克 | `itu-l1410-2024` |
| `calc_cooling` | cooling_water; cooling_blowdown; water_vapour; water_drift; r134a_input; r134a_waste; r134a_product_return; r134a_leak | 液态溶液千克=实测立方米×实际温度/组成下有证据密度千克/立方米，仅一次，或直接实测千克。各水组分千克=溶液千克×有证据有限[0,1]水分数，仅一次，不假定纯度。蒸发水千克=各入口水千克之和-排污水千克-液态飘水千克-其他流出水千克(含另行确定基本流类型的直接排放)-储存水组分净增加；溶质有独立材料/污染物卡。R134a损失=期初实际设备加储存库存+全部外部收入/预充带入-期末总库存-全部外部废物/产品/退货/其他带出(含充注设备)。内部回收/再充注相抵；每个外部批次只分类一次。各独立年度交换×一次份额/D。负数/未闭合平衡保持待审，不截零或采用默认泄漏/蒸发因子；水平衡为自拟守恒，EPA支撑化学库存原则。 | cp_cooling; cp_service | 每参考流各独立水/化学交换千克 | `epa-refrigerant-2020`; `itu-l1410-2024` |
| `calc_carbon` | fossil_co2 | 化石二氧化碳=柴油进料千克×有证据化石碳分数×有证据氧化率×44/12×一次份额/D，或实测可归属净化石二氧化碳/D。44/12是自拟二氧化碳/碳名义摩尔质量守恒，不是ITU默认燃料排放因子。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_maintenance; cp_service | 每参考流化石二氧化碳千克 |  |
| `calc_optional_intensity` | 可选观测流量平均值 | 观测接入GB=(经验证同接口上行字节+下行字节)/10^9，并披露计数层、包头/重试、复位及排除流量。不增加核心/转接副本或本地局域网流量。仅当同年匹配群体流量可信、在声明范围完整且有限正时：每GB平均交换=同一可归属年度交换/年度观测接入GB。报告范围及不确定性；这是含闲置基线的平均值，不是边际或通用值。流量缺失/零/不可信时，保留年度业务清单并省略每GB声明。手册固定互联网统计为较窄开放互联网子集，不是从业务清单排除实际组合/受管理活动的规则。 | cp_service; cp_suppliers | 仅可选明确标注平均值 | `itu-admin-handbook-2020`; `itu-l1410-2024` |
| `calc_transport_stages` | maintenance_transport | 逐关联项目/资产/群组区分：(1)初始资本部署运输，按有证据物理键分配完整实际项目车辆公里，再仅乘其匹配观测年T/L；(2)有日期真实观测年度维护/维修运输，直接使用Y内实际车辆公里，不第二次乘T/L；(3)退役/回收运输，年度等效寿命终结模式采用有证据寿命情景车辆公里×T/L，或真实事件模式采用有日期Y内实际回收车辆公里且不乘T/L。寿命回收情景的收集/处理去向及路线份额仅计一次，不计两次。区分资本替换部署与维修。适用载运/回程/动员路段计一次，保留原生车辆公里及各阶段/群组标注，排除供应商内含行程，最后仅用一次业务份额并除以D一次。同一群组不并计真实及等效回收。 | cp_transport; cp_assets; cp_retirement; cp_service | 每参考流分阶段车辆公里 | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| quality_function | 业务/路线及分类 | 保留实际固定权益、CPC阈值依据、质量层、组合及各真实接入/核心/空间/客户设备路径。现代宽带标签或静止设备不是充分分类证据。 | `unsd-cpc3-2025` |
| quality_year | 测量及寿命 | 覆盖完整声明年度或披露代表性抽样/缺口。核对合同区间并集、电表、资产存量、供应商原生单位及无重叠。实测/建模/不存在/缺失分别保留并附不确定性。 | `itu-l1410-2024` |
| quality_traffic | 可选每GB结果 | 保留原订户接口计数、时段/复位及上/下行语义，核对同年/群体。仅IP计数不能证明唯一应用有效载荷。不完整/不可信流量不得默默支撑GB强度或等使用量比较。 | `itu-admin-handbook-2020` |
| quality_identity | 全部引用及生命周期声明 | 仅实际官方直读身份/类型/属性/单位证据及本地完整性收据后可选UUID。未解决身份、供应商/空间缺口、未闭合物料平衡及无支撑分配保持明确；机械检查不是科学审批。 | 官方直读证据及原始研究记录 |
| quality_eol_transport | 退役及生命周期运输 | 审计各原生单位/质量桥、匹配存量/事件/群组及去向总量。建模年度等效生命周期寿命终结与实际日期Y事件分开保留；要求明确制造/寿命终结时间一致性及供应商阶段排除。运输阶段/日期/项目关联及因子须匹配资产/寿命终结模式；真实年度维修不再摊销。未知去向、未回收/原位材料及无支撑千克/米或千克/件保持披露待审缺口。 | `itu-l1410-2024` |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_function | broadband_service | 要求一个1 serviceyear输出、全部限定信息、固定业务/CPC原>=256kbit/s分类证据、实际路线/组合及同质质量范围。D采用同连接同质有效区间并集，包含预留闲置/中断且不相加会话。不得仅因组合漫游标签选入移动84133。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| validate_finite | 全部物理计算 | 原物理量有限非负；资源份额、水/碳/氧化分数有限且在[0,1]内，每个资源分配总和为一。D、实际年度时长、各日历有效寿命、密度、分配总量及所有除数必须有限严格正。缺失/非有限/零负除数或无支撑重量/单位转换须失败或明确待审，不代默认值/不报告通过。 | `itu-l1410-2024` |
| validate_accounts | 供应商/资产/公用工程/寿命终结 | 核实一次业务份额/归一、观测年资本交集、无完整/组成/供应商重复、实际客户设备及接入节点退役和匹配净质量，以及可追溯空间退役。区分水组分与溶液、飘水与蒸气、直接排放与废水转移、可用制冷剂与废物，并完整平衡化学品。负数/未闭合平衡不能通过。 | `itu-l1410-2024`; `epa-refrigerant-2020` |
| validate_intensity | 年度与每GB声明 | 年度业务为主。每GB结果要求有限正、可信同年流量及相同群体/接口/质量/组合/生命周期范围。没有观测流量表示不作每GB声明，不是虚构零能耗。报告身份及实质阶段缺口；PCR检查不是TIDAS验证、科学审批或不匹配研究可比性的证明。 | `itu-l1410-2024`; `itu-admin-handbook-2020` |
| validate_eol_transport | 质量、时间及运输阶段检查 | 拒绝电缆按件换算、默认单重/线质量、净称重与代理质量重复，以及供应商或总成寿命终结重复。寿命终结去向份额有限且在[0,1]内，总和含未回收/原位结果并核对；不假定全部存量是外送废物。要求声明年度等效或真实事件模式之一并具有一致制造/群组/时间覆盖；未来情景不标本年事件，零事件账不删除生命周期寿命终结。要求运输关联阶段/日期/项目，初始/生命周期阶段正确仅用一次T/L，真实Y维修/事件运输不第二次摊销，且不重复回收/回程/动员。缺证失败或明确待审。 | `itu-l1410-2024` |
| verify_fossil_origin | fossil_co2 | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | `itu-l1410-2024` |
| verify_fuel_draw | backup_diesel | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | `itu-l1410-2024` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型固定宽带互联网连接业务清单 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 声明年/地域中匹配固定接入业务/质量/组合及实际路线/组合，或兼容限定供应商网段 |
| excluded_use | 移动数据替代；现代阈值重定义；通用/边际千瓦时每GB；不匹配组合/流量/终端边界；无支撑完整生命周期 |
| required_metadata | 全部参考限定、实际区间分母D、分类速率依据、路线/组合/供应商所有权及原生单位、日历寿命、寿命终结原生质量桥/模式及运输阶段/因子和实际或不可得流量 |
| required_quality_disclosure | 实测/建模/抽样份额、待机/闲置、客户设备/用户/资本/空间生命周期、供应商重叠/缺口、可选GB计数、冷却分数/库存、退役质量及未解决身份 |
| update_trigger | 新年度、接入/核心/客户设备迁移、组合/供应商/原生单位或固定权益变化、质量/流量/闲置变化、资产寿命或退役变化 |

## 11. 数据源

| 来源标识 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF440. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 原256kbit/s分类阈值、完整实际组合及移动排除 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),§§7.2.2.4,7.2.3.4–7.2.3.5,7.3.2.3,7.3.3.8–7.3.3.9;AppendicesIII–IV. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度ICT业务/生命周期、固定待机/分配及客户设备/DSLAM/FTTx/CATV案例；无通用能耗/寿命因子 |
| itu-g9841-2008 | standard | ITU-T G.984.1(03/2008),§§1,3.2.5–3.2.8. https://www.itu.int/rec/dologin_pub.asp?id=T-REC-G.984.1-200803-I%21%21PDF-E&lang=e&type=items | 仅光OLT/ONU/ONT/光配线角色案例；不规定通用PON版本、分光比/速率或寿命 |
| cablelabs-cm-ossi-2025 | standard | CableLabs CM-SP-CM-OSSIv3.1-I27-250219,§1.2.2,PDF11–12. https://account.cablelabs.com/server/alfresco/1519efdc-d9ae-4d0b-a017-9a1e457bcbcb | 电缆调制解调器/CMTS/HFC及集成/独立客户设备角色；不强制DOCSIS代际或数值因子 |
| itu-admin-handbook-2020 | official_guidance | ITU Handbook for collection of administrative telecommunications/ICT data,2020R1,indicator5.17,PDF141–142. https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ITC_IND_HBK-2020-R1-PDF-E.pdf | 固定接入点上/下行流量及范围区别；其开放互联网统计不定义完整组合业务LCA或应用有效载荷唯一性 |
| epa-refrigerant-2020 | official_guidance | U.S.EPA Direct Fugitive Emissions from Refrigeration,Air Conditioning,Fire Suppression,and Industrial Gases,December2020,§§2.3,3.3. https://19january2021snapshot.epa.gov/sites/static/files/2020-12/documents/fugitiveemissions.pdf | 化学库存/转移记录原则；水组分守恒为自拟，不采用默认泄漏/全球变暖潜势因子 |
