---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-text-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 移动短信服务

## 1. 范围与适用性

本PCR跨运营商、品牌及支持短信的无线代际，覆盖通过蜂窝电话、移动电话、智能手机及类似具备短信能力的移动设备接入SMS并发送、接收文本。包括移动发起（MO）及移动终接（MT）短信，按接收、发送或双向收费的服务，以及按条、预购条数限额、按时间及不限量接入方案。单段/拼接文本、不同编码、网内/网间及漫游路径是场景变体，分别保留交付、分段及资源记录。官方范围依据CPC3.0子类84132（`unsd-cpc30-mobile-text`，印刷页437）。

不得把“文本”扩展为所有消息应用。84132官方注释明确列SMS；MMS明确列于相邻的固定电话注释，而非84132。因此本PCR排除MMS正文、上传/下载的图像/音频/视频附件、RCS、即时通信/OTT应用及其通用移动数据服务。通过SMS承载的通知仅计实际SMS承载部分，不把其指向的MMS负载并入本类别。实际编码在SMS内的对象按SMS用户数据/分段字段记录，不推定为MMS附件。银行提醒/广告通知应用与独立划界的SMS传输区分；通知应用服务列于84190（印刷页439）。固定地点SMS接入属于固定电话边界。语音、专线、专门遥测及批发运营商设施不属于本零售移动SMS参考产品。

一条用户逻辑消息、一个编码SMS传输单元、一次尝试交付及一条计费短信是不同数量。服务中心确认不证明接收设备已收到；设备收到不证明人已阅读。负荷清单保留失败尝试、重试、重复抑制、过期、存储转发时间及交付状态信令。这些区别依据`etsi-sms-23040`第2.1.1、3.1及9.2.3.24.1条；本PCR不指定通用每条字符数或每条耗电量。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.mobile-text-services |
| classification_refs | CPC3.0 84132 Mobile text services；分类背景不表示映射已接受 |
| covered_products | 发送/接收移动SMS文本的接入；MO/MT；接收/发送收费；按量、条数限额及按时间/不限量方案；实际拼接及编码文本变体 |
| excluded_products | MMS正文及附件；RCS/OTT消息及通用移动数据；移动语音；固定地点SMS接入；通知应用/活动服务；专线；专门遥测；批发运营商设施 |
| representative_product | 一个当量年度SMS移动账户，声明接入质量、网络/终端配置及实际SMS使用场景 |
| production_route | 移动设备经支持SMS的接入/控制/核心网、SMS服务中心/存储转发、互联/漫游至目的端点；披露实际电路、分组/IMS或卫星SMS路线 |
| market_state | 按明确移动账户权益提供的在运营SMS接入及使用；资费不定义物理产出 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向移动账户提供短信收发可用性，并把已声明实际短信流量传输至规定的交付端点 |
| How much | 一个当量年度SMS账户服务，分别声明逻辑消息、传输分段、尝试及已确认交付结果 |
| How well | 明确覆盖、承载、服务可用性、交付证据端点、延迟/过期政策、编码及拼接支持；不暗示保证人类阅读 |
| How long or cycle | 明确的连续十二个月日历服务期；保留实际账户可用小时和日历小时 |
| reference_flow_link | mobile_sms_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 年度移动SMS接入及使用服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 账户权益及资费类型；研究年及实际小时；SMS账户可用小时；接入覆盖及服务水平；设备类型与发起/接收端点边界；SMS承载及网络拓扑；MO/MT和网内/网间/漫游组合；编码及拼接方案；逻辑消息及分段定义；尝试、受理、交付、失败、过期及未知数量；去重键；确认端点；延迟/有效期政策；SMS与MMS/OTT排除；网络/终端/支持分配驱动；供应商边界 |

年度服务使用及真实流量场景依据`itu-l1410-2024`第7.2.2.3–7.2.2.4条。H为所声明十二个月的实际日历小时，A为各研究账户所声明SMS权益可用小时的并集之和，分别保留仅MO、仅MT及同时可用小时。当量账户年U = A / H。在一致的方案/服务水平/设备/路线层内计算，并报告实测使用场景；不得因价格相同而视不同账户年为等效。即使账户未发送或接收短信，仍承担接入、待机、资产及支持份额。可选每完成吞吐比采用相匹配的同年资源事件及完成事件窗口、实测正分母和明确证据类别；并非完整消息/队列足迹，不能替代接入供给基准。

计数属性及单位组身份已核实；item为该组参考单位Item(s)的标准化别名，系数为1。年度SMS服务产品流UUID仍未解决；可计数性不表示服务流身份已确认。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_supply_basis | 参考产品及所有清单行 | 物品数量 | item | 一个参考流为一个当量年度SMS账户服务，全部交换按每参考流报告。按实际账户可用性建立接入分母，不用购买短信限额或销售收入替代。 |
| sms_counting | SMS使用记录 | 物品数量 | item | 分别保留逻辑消息、唯一分段传输、逐跳尝试、重试及计费单位计数。一条拼接逻辑消息可需多个传输单元。完整且去重、由目的端点确认的分段集合与应用确认逻辑重组分开报告，二者均不证明人类阅读。 |
| encoding_units | 文本/分段元数据 | 数据量 | octet; character | 记录实际编码、编码后字节数、用户数据头和分段数。不得用统一160字符除数推断分段，也不得按文本长度推算附件流量。计费单位换算须采用实际资费规则并核对。 |
| electrical_units | 购入电力行 | 能量 | MJ | 电量千瓦时乘3.6得兆焦。全站、冷却及UPS/充电器损耗只计一次；已含配电损耗的购入终端电力身份不得重复叠加相同损耗。 |
| electricity_lv_identity | network_electricity_lv, terminal_electricity, support_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 采用已核实的能量单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`；兆焦系数1，千瓦时系数3.6。本身份规则不验证中压流。 |
| asset_units | 资产输入及退役 | 物品数量；长度；体积；质量 | item; m; m3; kg | 按各资产日历寿命及安装/退役日期计算年度实物消耗当量，包括为服务持有期间的闲置、关机及维修。件数乘实测千克/件、光缆米数乘千克/米、混凝土立方米乘千克/立方米换算质量；原以千克采集的资产保持千克，不再乘质量因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确的年度移动SMS账户可用性、实际SMS网络路径及相关发起/接收设备，包含购入能源、资产及独立划界的互联/漫游输入 |
| starting_condition_role | 描述服务供给及网络交接点，不构成设备、终端或上游SMS传输零负荷起点 |
| product_classification_scope | 84132下零售移动SMS接入及文本传输，采用上述明确排除 |
| recursive_input_rule | 购入同类别SMS传输在明确交接点记录并链接供应商数据集，明确其已含节点/端点/生命周期阶段。在供应商边界终止递归，不再展开并重复计入已含资源。 |
| upstream_dataset_requirement | 匹配的电力/材料供应、设备/终端制造及运输、处理、供应商SMS/漫游段；记录交付、分配及寿命范围 |
| disclosure | 发起与接收范围；自有/租赁/云资源；接入可用性；缓存及重试；实际承载/路线；嵌入或独立建模的设备/网络部件；上游段覆盖；分配、截断及身份/数据缺口 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_complete | 纳入可归属的发起与接收终端制造、运输、使用及寿命终止，未已包含的SIM/充电设备，以及无线接入、回传、信令/控制、SMS服务中心、存储、互联/漫游、供电/冷却和配套基础设施。这是完整服务边界。仅含运营商网络的切片须单独标为部分边界，不得呈现为完整参考服务。 | itu-l1410-2024 |
| boundary_devices | 按声明场景纳入短信编辑、发送、接收及观测到的阅读/显示活动，以及应归属的可用/待机。不得从交付确认推断阅读时间。应用发起短信时纳入SMS网关及承载；生成通知的银行/广告应用不属于本SMS服务。非移动短消息实体纳入其SMS接口/网关，但排除下游通知应用。供应商段和端点记录必须划分上述活动，避免重叠。 | itu-l1410-2024; etsi-sms-23040; unsd-cpc30-mobile-text |
| boundary_routes | 纳入全部实际地面、IP/IMS/Wi-Fi辅助或卫星SMS资源。供应商SMS服务须披露自身接入/核心网/端点范围。卫星供给包含应归属空间、发射和地面段、寿命/容量分配及处置假设；缺失或未表征的高空排放/再入影响保持明确。 | itu-l1410-2024; arcep-ict-gap-2023 |
| boundary_omissions | 筛查制造、运输、运行、软件开发、耗材、办公及现场出行的完整性，每项实际重要物理交换作为独立原子行纳入。按质量、能源、环境重要性及累积效应综合评估截断。缺测、低流量、既有/租赁资产和无直接排放不证明上游负荷为零。建筑/土建范围及可选数据中心建筑排除须披露并按重要性做敏感性分析。 | itu-l1410-2024 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| network | SMS接入及网络运行 | required | 全部服务；各交换按实际路线存在条件纳入 | 接入可用性、传输、存储转发及产出 | 1 item年度SMS账户服务 |
| assets | 网络资产供应及退役 | required | 供应商服务数据集之外的实际自有/租赁接入、核心网及场址资产 | 年度化制造、运输及寿命终止 | 每参考流 |
| endpoints | SMS端点设备及充电 | required | 按完整路线声明的相关移动发起/接收设备及SMS网关 | 终端生命周期及归属电量 | 每参考流 |
| support | 服务开通及支持 | required | 应归属SMS的管理、软件、计费、办公及现场维护 | 支持服务和能源 | 每参考流 |

### 过程：SMS接入及网络运行（`network`）

#### 输入

##### 产品流

###### 低压网络电力（`network_electricity_lv`）

计算规则：`normalize_sms`。

仅用于地理、年度及消费组合匹配的低于1千伏购入终端电力。身份已含中压至低压变压及末端配电损耗，不得重复叠加。按互不重叠电表池纳入SMS无线/控制/服务中心/存储、冷却、UPS及待机。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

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

计算规则：`normalize_sms`。

以中压购电时保留供电边界及自有转换损耗；不得又把同一采购作为低压电力计入。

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

计算规则：`normalize_sms`。

纳入实际备用测试及断电运行。上游燃料供应排除另行建模的现场燃烧。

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

计算规则：`normalize_sms`。

仅水冷场址适用，记录购入补水及排放去向；不存在须有场址证据。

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

计算规则：`normalize_sms`。

仅R410A系统使用本行；其他实际制冷剂须另列具体化学流。采购量不自动等于泄漏质量。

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

###### 购入SMS传输段（`upstream_sms`）

计算规则：`normalize_sms`。

按声明跳段及受理/交付端点记录实际互联/漫游传输单元；核对供应商计费单位、失败尝试及已含基础设施。不得把一个分段视为一条拼接逻辑消息。

- 选定流：单传输单元SMS传输服务
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`

###### 购入卫星SMS传输（`satellite_sms`）

计算规则：`normalize_sms`。

仅实际支持卫星SMS时适用，不推定所有卫星设备均支持。供应商范围含应归属空间/发射/地面制造、运行及处置，披露寿命/容量分配和影响缺口。本段与upstream_sms及自有端点设备边界分开。

- 选定流：单传输单元卫星SMS传输服务
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`; `arcep-ict-gap-2023`

###### 预留地面SMS接入（`reserved_sms_access`）

计算规则：normalize_sms。

购入地面SMS接入/容量保持可用时纳入，包括零消息期间。记录预留起止、MO/MT能力、网关/交接点、承诺SMS吞吐/容量、延迟/服务水平及保护配置，不同配置分开。拆分供应商数据时，本行仅含可用性基线，逐传输行仅含独立可变传输负荷。完整全包供应商数据仅采用一次，不重复加入预留或逐条基线；仅每交付单位因子不能证明零使用预留供给负荷。

- 选定流：预留地面SMS传输容量服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`

###### 预留卫星SMS接入（`reserved_satellite_sms_access`）

计算规则：normalize_sms。

实际预留卫星SMS可用性即使零传输也须纳入。声明轨道/波束、频段/带宽或合同SMS吞吐、方向权益、交接点、服务水平、冗余及小时。供应商清单覆盖独立归属的空间/发射/地面生命周期基线。完整全包卫星服务已含该基线时不得重复加入，可变传输服务单独划界。

- 选定流：预留卫星SMS传输容量服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_upstream`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 年度SMS服务产出（`mobile_sms_service`）

参考产出为恰好一个当量年度账户服务。逻辑消息、分段及尝试描述其使用场景，不是可互换共产品产出。

- 选定流：年度移动SMS接入及使用服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 采集协议：`cp_access`
- 来源：`itu-l1410-2024`

###### 回收R410A作为产品外运（`recovered_r410a_product`）

计算规则：normalize_sms。

仅实际回收R410A在分类和接收方认可已核实后作为可再用产品外运时适用。回收到场内库存不是本输出。产品外运与废物处理路线分开，释放平衡中只作为外部质量扣除一次，不自动给予避免生产抵扣。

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
  - 下限：min(H_recovered_r410a_product)
  - 上限：max(H_recovered_r410a_product)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r410a_product
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 回收R410A作为废物外运（`waste_r410a`）

计算规则：normalize_sms。

仅回收R410A实际作为废物外运去再生/销毁时适用。记录实际千克及接收处理方。内部回收/充注不是外部输出。外运量在现场释放平衡中扣除一次，后续处理排放属于处理数据，不计现场空气释放。与可再用产品外运路线分开。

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

计算规则：`normalize_sms`。

记录实际送处理的废水，与蒸发水分开。不得把处理转移视为基本排放。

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

###### 冷却水蒸发（`cooling_water_vapour`）

计算规则：water_balance; normalize_sms。

记录实际蒸发至空气的水，与排污和液滴漂水分开。仅存量及全部非蒸气项有实测或依据时，才可推导纯水质量平衡；未知残差不能自动称为蒸发。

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
  - 下限：min(H_cooling_water_vapour)
  - 上限：max(H_cooling_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却水液滴漂移（`cooling_water_drift`）

计算规则：water_balance; normalize_sms。

实际存在且可测的液态漂水予以纳入，与蒸气及送处理废水分开。本卡仅为水质量，漂水携带的重要化学物质各自另列具体排放行。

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
  - 下限：min(H_cooling_water_drift)
  - 上限：max(H_cooling_water_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油二氧化碳（`diesel_co2`）

计算规则：`combustion_species`; `normalize_sms`。

采用实际机组燃料及有记录且匹配的燃烧因子；不在此重复列电网发电排放。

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

计算规则：`combustion_species`; `normalize_sms`。

采用实测或发动机/负载/控制措施特定因子，保留以二氧化氮计的质量约定。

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

计算规则：`combustion_species`; `normalize_sms`。

按实际机组治理配置，与氮氧化物及二氧化碳分开记录细颗粒物。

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

计算规则：`refrigerant_release`; `normalize_sms`。

根据已核实的整体边界释放量及实际组成计算物种质量，保留化学物种质量而非二氧化碳当量。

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

计算规则：`refrigerant_release`; `normalize_sms`。

根据已核实的整体边界释放量及实际组成计算物种质量，保留化学物种质量而非二氧化碳当量。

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

### 过程：网络资产供应及退役（`assets`）

#### 输入

##### 产品流

###### 蜂窝无线基站制造当量（`radio_station_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

用于实际SMS无线线路；声明无线代际及容量。制造数据排除另列电力、塔架及基础。

- 选定流：蜂窝无线基站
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
  - 下限：min(H_radio_station_asset)
  - 上限：max(H_radio_station_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 radio_station_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### SMS服务中心服务器制造当量（`smsc_server_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

纳入短信转接/存储转发及相关存储/控制硬件；已含于完整购入服务的托管处理不在此重复加入。

- 选定流：SMS服务中心服务器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光纤电缆制造当量（`fibre_cable_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

采用实际回传/核心网线路长度、规格及共享容量。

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

###### 固定式铅酸蓄电池制造当量（`lead_battery_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

仅用于场址铅酸备用电池，年度输入千克在退役计算中保持千克。其他实际电池化学体系另列行。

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

###### 钢制电信塔架制造当量（`steel_tower_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

塔架场址且未含于其他资产清单时适用，基础边界单列。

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

###### 钢筋混凝土无线塔基础制造当量（`concrete_foundation_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

实际塔基础且在塔架包之外时适用，记录实测混凝土体积及供应商组成，基础数据中的钢筋只计一次。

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
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_concrete_foundation_asset)
  - 上限：max(H_concrete_foundation_asset)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 concrete_foundation_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 退役蜂窝无线基站（`waste_radio_station`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废蜂窝无线基站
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
  - 下限：min(H_waste_radio_station)
  - 上限：max(H_waste_radio_station)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_radio_station
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役SMS服务中心服务器（`waste_smsc_server`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废SMS服务中心服务器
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
  - 下限：min(H_waste_smsc_server)
  - 上限：max(H_waste_smsc_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_smsc_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役光纤电缆（`waste_fibre_cable`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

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

###### 退役固定式铅酸蓄电池（`waste_lead_battery`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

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

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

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

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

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

### 过程：SMS端点设备及充电（`endpoints`）

#### 输入

##### 产品流

###### 智能手机制造当量（`smartphone_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

实际智能手机端点适用，包含供应商定义的电池/部件，不得重复添加这些部件。

- 选定流：智能手机
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`

###### 移动功能手机制造当量（`feature_phone_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

实际功能手机SMS端点适用，不套用智能手机假设。

- 选定流：移动功能手机
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`

###### 平板电脑制造当量（`tablet_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

仅实际路线内具备SMS能力的主机适用，采用完整主机清单及SMS份额。

- 选定流：平板电脑
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`

###### 笔记本计算机制造当量（`laptop_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

仅实际便携SMS主机适用，保留独立制造及使用时间场景。

- 选定流：笔记本计算机
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`

###### 蜂窝SMS调制解调器制造当量（`sms_modem_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

仅独立供应且未包含于主机设备数据的硬件适用，主机仍须纳入。

- 选定流：蜂窝SMS调制解调器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`

###### 卫星电话手持机制造当量（`satellite_phone_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

仅实际手持机及服务支持SMS文本时适用；卫星网络服务与手持机制造是独立负荷。

- 选定流：卫星电话手持机
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`

###### 实体SIM卡制造当量（`sim_card_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

仅独立供应实体SIM适用；已含在设备中的嵌入式SIM制造不额外计卡。

- 选定流：实体SIM卡
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`

###### 移动设备充电器制造当量（`charger_asset`）

计算规则：`asset_equivalents`; `normalize_sms`。

仅已纳入设备销售包之外的实体充电器适用，保留其独立寿命，充电损耗在电力边界仅计一次。

- 选定流：移动设备充电器
- 流属性/单位：物品数量 / item
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_charger_asset)
  - 上限：max(H_charger_asset)
  - 单位：item
  - 基准：每参考流，按 qa_matched_records 独立核对 charger_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 端点充电电力（`terminal_electricity`）

计算规则：`normalize_sms`。

采用插座端充电实测，设备/充电器损耗仅计一次。拆分SMS活动及待机/可用性贡献；在分配记录中保留双端及全部其他功能，避免重复供应商已含端点。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`（能量 `93a60a57-a3c8-11da-a746-0800200c9a66`） / MJ
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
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

#### 输出

##### 废物流

###### 退役智能手机（`waste_smartphone`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_smartphone)
  - 上限：max(H_waste_smartphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_smartphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役移动功能手机（`waste_feature_phone`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废移动功能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_feature_phone)
  - 上限：max(H_waste_feature_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_feature_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役平板电脑（`waste_tablet`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废平板电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tablet)
  - 上限：max(H_waste_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役笔记本计算机（`waste_laptop`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废笔记本计算机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_laptop)
  - 上限：max(H_waste_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役蜂窝SMS调制解调器（`waste_sms_modem`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废蜂窝SMS调制解调器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_sms_modem)
  - 上限：max(H_waste_sms_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_sms_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役卫星电话手持机（`waste_satellite_phone`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废卫星电话手持机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_satellite_phone)
  - 上限：max(H_waste_satellite_phone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_satellite_phone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役实体SIM卡（`waste_sim_card`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废实体SIM卡
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_sim_card)
  - 上限：max(H_waste_sim_card)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_sim_card
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 退役移动设备充电器（`waste_charger`）

计算规则：`asset_equivalents`; `normalize_sms`。

按同一未分配年度资产当量及正确的件/米/立方米/千克转换计算预期寿命终止质量。声明收集/回收/保留及处理比例。不得重复添加输入资产数据已包含的处置。

- 选定流：废移动设备充电器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议计算每参考流应归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_endpoint_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_charger)
  - 上限：max(H_waste_charger)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_charger
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：服务开通及支持（`support`）

#### 输入

##### 产品流

###### 支持用电（`support_electricity`）

计算规则：`normalize_sms`。

纳入独立计量的低压计费、开通、软件及办公工作，排除全部网络/端点计量池及购入云电量。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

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

###### 现场维护出行（`support_travel`）

计算规则：`normalize_sms`。

实际采用该方式的出行适用；采用完整运输服务，不再另计其燃料或车辆生命周期。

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
  - 下限：min(H_support_travel)
  - 上限：max(H_support_travel)
  - 单位：person-km
  - 基准：每参考流，按 qa_matched_records 独立核对 support_travel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 购入SMS管理计算（`cloud_processing`）

计算规则：`normalize_sms`。

仅外部托管SMS管理/计费适用，声明实际虚拟CPU/内存配置及供应商范围。供应商硬件/电力与自有场址服务器清单分开。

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
  - 下限：min(H_cloud_processing)
  - 上限：max(H_cloud_processing)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud_processing
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_pools | 优先直接归属专用电表、资产及购入服务段。建立独立年度负荷池，分母包含全部共享语音、SMS、数据、其他服务及用户。无线、核心网、SMS中心/存储、端点、冷却和支持的驱动不同时分池。价格、购买短信限额或计费短信数本身不能建立物理资源用量。 | itu-l1410-2024 |
| allocation_access | 保留与负载无关的可用/待机负荷。共享接入/控制按实测使用时间分配，或在负载依赖重要时采用其他有依据物理驱动；拆分实测流量相关需求。专用SMS容量及有效接入即使零交付也承担负荷。不得将全网每字节因子直接套用小型控制面SMS交易。任何交易/时间/容量模型均须与实测资源需求验证。 | itu-l1410-2024 |
| allocation_sms_centres | SMS中心、转接及存储池采用实测处理占用、存储转发字节小时，或包括失败尝试、重试和报告在内的已验证交易工作量；记录各驱动为何适合该池。适当的共享传输按实际承载流量分配。声明完整分母，不确定时检验替代负载/可用性驱动。 | itu-l1410-2024 |
| allocation_terminal | 按观测活动使用时间把用户设备分配至SMS，将SMS编辑、收发及已知阅读/显示与其他应用分开。待机/可用性仅按覆盖所有支持功能且合理披露的模型拆分，不得把整台待机设备各自完整计给每项服务。发起/接收设备事件台账分开；双端均在研究人群内时，对物理设备资产去重。 | itu-l1410-2024 |
| allocation_once | 先将未分配物理记录换算为年度能源、资产当量及各污染物，在最终归一阶段仅应用一次目标SMS份额并除以当量账户年。已归属目标SMS段的购入供应商服务采用份额1，不重复供应商分配。避免重复共享支持、已含充电器/SIM、供应商云资产及上游能源/寿命终止。购入预留可用性采用一个完整全包供应商模型，或明确不重叠的可用小时基线加可变传输模型。零传输时，仅每交付单位因子不能代表合同可用供给，须取得可用性清单，不得宣称零负荷。 | itu-l1410-2024 |
| allocation_recycling_support | 记录供应商数据的再生含量、处理分配及已含抵扣，不另加上游已含的避免生产收益。支持按实测工作/交易或有依据的匹配物理驱动分配。无法建立物理分配时保留待审，或披露同一完整负荷池的经济后备方案并做敏感性分析；不得用货币作为服务产出。 | itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_access | network | 年度账户接入及产出 | 权益及网络注册记录 | 研究日期；实际日历小时H；账户标识；方向权益区间；暂停/过期/中断；账户可用小时A；方案/服务水平/覆盖；无线/设备组合 | 核对运营商权益、注册及中断日志，取重叠账户接入区间并集，不把发送与接收小时相加重复计数；计算account_years并保留方向可用性场景 | h; item | 事件变化及月结 | 相同连续十二个月 | 明确一致服务层内全部账户 | 每参考流 | 方案条款；接入日志；中断核对；账户纳入规则 |
| cp_traffic | network | 消息、传输及交付质量记录 | SMS中心及端点事件台账 | 稳定消息标识；源/目的/中心/时间上下文；MO/MT；编码；字节；用户数据头；期望及实际分段序号/数量；跳段；尝试标识；重试；受理时间；目的收到/重组证据；过期；状态时间；截止；去重规则；资费单位；期初/期末队列；跨入/跨出标识；最后必需完成事件时间 | 用端点证据核对消息/分段/尝试及计费台账，资源事件时间计数与提交队列分开；不明确、部分及未知结果保持明确；这些计数无需消息正文 | logical message; segment; attempt; octet; h | 连续事件及月度核对 | 研究年内资源事件；队列/状态跟踪截止单独声明 | 自有及购入SMS跳段，以及声明的端点确认范围 | 每参考流 | 计数器模式；可追溯标识关联；供应商状态含义；重复检查；缺失状态比例 |
| cp_energy | network | 购入网络电力 | 电表及账单 | 场址；电压；供电组合/交付；千瓦时；时间；电表层级；冷却/UPS/电池损耗边界；需求及分配驱动 | 核对全站购电及独立分表，纳入待机/测试/中断运行；千瓦时转兆焦，建立未分配年度池后仅一次应用normalize_sms | kWh; MJ | 分时电表及月账单 | 相同完整十二个月 | 全部纳入的接入、传输、核心网、SMS中心及托管地点 | 每参考流 | 校准；账单；电表层级；模型验证及缺测比例 |
| cp_fuel | network | 备用柴油及各尾气物种 | 油罐、机组及发动机记录 | 期初/期末库存；接收；外部转移；密度；燃料质量；机型/负载/小时；各物种因子/单位或实测 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 各燃料批次期初期末、外部收发、燃烧设备进料表、燃前泄漏和报废的实测质量及去向、已记供应负担。 | 核对燃料质量平衡及机组日志，取得实际发动机/负载/控制措施匹配的因子或物种实测；计算combustion_species后仅归一一次 按来源核对各股净排放与同边界总量。 | kg; h; kg pollutant/kg fuel | 每次接收/运行及年度平衡 | 相同完整十二个月 | 仅纳入自有场址机组 | 每参考流 | 油罐盘点；密度依据；匹配因子或测试报告；不确定性 |
| cp_cooling | network | 水、制冷剂及排水 | 电表/水表及维修平衡 | 期初/期末存水；补水；排污；蒸发；漂水/其他输出；实测各流密度/温度及重要水比例；系统及场内库存期初/期末制冷剂质量；外部接收/输出；内部转移；组成；回收外运废物/产品分类及接收方认可；各输出路线质量；处理路线 | 采用water_balance按共同质量基准核对水，含存量变化、实测各流密度及非蒸气输出；未知残差须调查。水与制冷剂分别核对。制冷剂采用设备充注加库存单一边界，内部充注/回收抵消。取得实际组分比例，计算refrigerant_release后仅归一一次 | m3; kg | 月度计量及每次维修 | 相同完整十二个月 | 纳入网络冷却系统 | 每参考流 | 计量检查；维修日志；外部回收收据；组分规格；处理记录 |
| cp_upstream | network | 各购入互联/漫游/卫星SMS段 | 供应商合同、跳段计数及清单 | 供应商；交接点；传输单元定义；受理/交付/失败/重试数；资费换算；预留接入小时及SMS吞吐/带宽；配置；服务水平；全包/基线边界；已含节点/端点；制造/使用/寿命终止；分配；寿命/容量；卫星空间/发射/地面范围 | 将跳段、预留容量小时配置及资费记录与供应商参考单位匹配，保留预留可用性和失败传输，而非仅成功计费。划分供应商、自有网络及端点；已归属目标的供应商数量在除账户年前采用份额1；匹配实际参考单位，供应商每交付单位清单已含失败/重试负荷时，不再额外加入失败/重试单位 | item; h; octet | 月度及拓扑/合同变化 | 相同完整十二个月 | 每个购入路线段 | 每参考流 | 供应商单位和边界；跳段核对；寿命/容量分配；明确缺口 |
| cp_assets | assets | 各网络资产输入及退役 | 网络资产台账及供应商清单 | 型号；在役件/米/立方米/千克数量；日期；总寿命；包括闲置/关机的年内服务持有日历比例；千克/件或千克/米或千克/立方米；分配驱动；收集/取出/保留；寿命终止路线；已含阶段 | 核对地理信息/拓扑及在役存量，取得寿命依据和实际质量换算；先算未分配年度asset_equivalents，再归一一次。保留制造/运输/寿命终止边界及处理场景 | item; m; m3; kg; year | 年度调查及每次更换 | 相同研究年；资产寿命证据单独注明日期 | 自有/租赁无线、SMS中心、光缆、电池、塔架、基础及全部实际配套资产 | 每参考流 | 资产台账；厂家清单；称重/图纸；寿命理由；处理/保留证据 |
| cp_endpoint_assets | endpoints | 各设备/充电器/SIM输入及退役 | 端点人群、包装范围及供应商清单 | 物理设备标识/类型；完整销售包；数量；主机/调制解调器/SIM/充电器重叠；实际寿命；包括闲置/关机的服务持有日历期；实测千克/件；SMS及全部功能驱动；发起/接收角色；寿命终止路线 | 抽样实际设备人群，包含未由上游供应商覆盖的对端设备或SMS网关；对设备及包内组件去重。先计算未分配asset_equivalents，再按观测SMS份额归一一次 | item; kg; year; h | 年度人群调查及更换事件 | 相同研究年，寿命有证据 | 相关发起/接收电话、平板、笔记本、调制解调器、卫星电话、充电器及SIM人群 | 每参考流 | 抽样设计；供应商完整设备清单及销售包；称重/寿命记录；重复审计；对端覆盖 |
| cp_terminal | endpoints | 充电与活动/待机电量 | 插座电表及设备使用抽样 | 端点/设备；插座千瓦时；充电效率边界；短信编辑/收发/显示时长；阅读状态证据；全部功能活动时长；待机时长/功率；账户可用性；对端/供应商纳入 | 按设备类型及网络状态测代表性充电与活动，不从SMS状态推导人类阅读时间。建立独立活动/待机能耗池，以涵盖全部功能且有依据的SMS份额归一一次 | kWh; MJ; h | 计量试验及重复使用抽样，月度人群加权 | 代表完整研究年、季节及设备组合 | 全部相关端点/充电器，或明确披露的对端代理 | 每参考流 | 电表校准；抽样覆盖；活动/待机核对；模型不确定性；端点边界 |
| cp_support | support | 支持电力、出行及托管计算 | 工时、账单及供应商清单 | 开通/计费/软件工时；直接/共享工作；低压千瓦时；实际出行方式/乘员数/人公里；虚拟机小时/虚拟CPU/内存；供应商范围；驱动 | 优先直接归属SMS任务；把共享支持与全部被支持服务核对；采用完整购入出行/计算数据，避免自有场址电力/硬件重复；归一一次 | kWh; person-km; h | 月度及每次现场访问 | 相同完整十二个月 | 运维中心、办公、维护出行及合同SMS支持云 | 每参考流 | 工时抽样；收据；账单/配置；完整负荷池核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| account_years | mobile_sms_service | H为明确连续十二个月的实际日历小时；先把各账户区间裁剪至研究年内取并集，每个账户可用小时介于0和H之间；A为上述账户可用小时之和；U = A / H。分别保留发送/接收可用性，不把重叠MO与MT小时相加。仅比较权益、质量及流量场景匹配的服务层。 | cp_access; H; A | U当量年度账户服务 | itu-l1410-2024; unsd-cpc30-mobile-text |
| normalize_sms | 除mobile_sms_service外的所有清单行 | 固定mobile_sms_service产出按定义保持1 item，绝不分配或除以U。其他各行在各独立年度资源池的目标份额f等于目标SMS物理驱动总量除以全部服务/用户完整驱动总量。年度参考量等于各池数量乘f之和再除U。直接归属目标记录的f=1。资产及污染物计算先产生未分配年度量，本步骤是其唯一分配及账户年归一。完整负荷池全部份额之和为1。空闲/可用性池采用有依据的可用性驱动，不用零流量。 | cp_access；U；年度原始负荷池；完整驱动；各行协议 | 每参考流清单交换 | itu-l1410-2024 |
| traffic_ledger | mobile_sms_service | 按供应商标识及源/目的/时间/拼接/序号上下文将实际传输段关联逻辑消息，不能仅按相同正文或重复使用的拼接号去重。资源事件和各尝试按实际日期/跳段计数，包含重试、报告及过期。核对期初/跨入及期末/跨出队列，保留全部年内资源事件，包括年前提交或年后完成消息的年内事件。后续跟踪/重试单独记录，不追溯混入年度资源窗口。提交队列在明确截止时单独跟踪；完整、最终未成功、待处理/部分及未知类别互斥并与队列提交量核对。服务中心收到不是目的交付。目的端完整分段集合收到与应用确认重组分开报告；阅读另需证据。 | cp_traffic；期望分段；尝试及目的状态记录 | 独立逻辑、分段、尝试、状态及证据类别计数 | etsi-sms-23040 |
| conditional_intensities | mobile_sms_service | 仅采用明确标为同年完成事件吞吐比的指标：Q_year为本PCR的年度目标归属清单：全部年内运行资源事件，以及分配给该年的资产、可用性和支持当量；N_year为同年内发生最后一个必需收到/重组事件的完成数，限定一种证据类别及端点。q_ref=Q_year/U，D_ref=N_year/U；仅N_year为正时，强度=q_ref/D_ref=Q_year/N_year。保留跨入/跨出消息及其全部年内资源事件，后续重试在本年度分子之外。本指标是年度吞吐平均值，不是完整单消息或提交队列足迹。较晚截止的提交队列结果仅作质量统计，绝不能用于除Q_year；完整队列足迹须有另行匹配的全期间资源模型。不得混合证据类别或把重试计作额外成功完成。N_year为零时保留年度接入清单，将该比值标为不可用。 | cp_traffic；Q_year；同年N_year；U；明确完成事件/证据类别 | 同年完成事件吞吐比，不是完整消息/队列足迹，也不替代接入供给 | itu-l1410-2024; etsi-sms-23040 |
| asset_equivalents | radio_station_asset, waste_radio_station, smsc_server_asset, waste_smsc_server, fibre_cable_asset, waste_fibre_cable, lead_battery_asset, waste_lead_battery, steel_tower_asset, waste_steel_tower, concrete_foundation_asset, waste_concrete_foundation, smartphone_asset, waste_smartphone, feature_phone_asset, waste_feature_phone, tablet_asset, waste_tablet, laptop_asset, waste_laptop, sms_modem_asset, waste_sms_modem, satellite_phone_asset, waste_satellite_phone, sim_card_asset, waste_sim_card, charger_asset, waste_charger | 未分配年度资产当量等于在役量乘年内在役比例，再除以有依据的总寿命年数。处理质量按件存量用实测千克/件，光缆用千克/米，基础体积用千克/立方米，千克存量不再乘质量因子。应用收集/取出/保留及处理比例并核对全部去向，然后只应用一次normalize_sms。供应商已含寿命终止时，不重复计相同废物处理。为服务持有的日历期包括闲置、待机、关机及维修日，在役比例按安装/退役日期计算，不按开机小时计算。 | cp_assets；cp_endpoint_assets；数量；寿命；换算；处理及保留比例 | 年度资产输入及独立预期寿命终止量，随后按每参考流计 | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | 燃料消耗等于期初库存加外部接收，减期末库存及非发电外部输出减燃前泄漏和报废量。各物种按实际燃料质量及有记录且匹配的因子分别计算，或采用物种实测总量；不提供通用默认因子。未分配年度物种量建立后只应用一次normalize_sms。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 各项按同一批次和质量基准互斥记录。燃烧因子仅适用于实际进入燃烧设备的燃料，按仪表核对。供应量含进料及燃前损失，已记供应负担不再计入。按实际去向另记泄漏或废物。实测排放与因子法择一。 | cp_fuel；实际密度/质量；匹配物种因子或实测 | 每参考流各燃烧排放质量 | itu-l1410-2024 |
| refrigerant_release | hfc32_air, hfc125_air | 整体边界释放量等于期初设备加库存质量加外部接收，减期末设备加库存质量及外部输出，包括实际外运的回收制冷剂。设备与场内库存之间回收/充注抵消，不再次扣除。负平衡必须调查。各物种采用实际有记录的释放组成；只应用一次normalize_sms。 | cp_cooling；边界库存；外部移动；实际组分比例 | 每参考流各制冷剂物种质量 | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, cooling_water_vapour, cooling_water_drift | 核对水质量：期初存水加外部水输入，等于期末存水、排污、蒸气、漂水及其他全部外部水输出之和。各液体体积按规定温度下实测密度换算，水质量分数与1的重要差异亦须计入；溶解化学品/固体分开。仅全部非蒸气项及存量变化均有依据时才采用蒸气残差，否则须明确实测/建模蒸发并标记缺口。拒绝负数或不平残差。先形成未分配年度各流数量，再应用一次normalize_sms。 | cp_cooling；各流体积；密度；水比例；存量；漂水/其他输出 | 每参考流独立水输入、废水、蒸气及液态漂水数量 | itu-l1410-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_access | 服务供给 | 保留年度日历/账户可用分母、零使用账户、方案/覆盖/方向权益及排除。SMS资费不证明交付物理消息量。 | cp_access; cp_traffic |
| dq_status | 消息质量 | 保留证据端点及时间戳，区分中心受理、目的分段收到、完整分段集合、应用重组、未知结果及人类阅读。报告缺失关联/状态和跟踪不完整，不将未知视为成功或失败。 | cp_traffic; etsi-sms-23040 |
| dq_coverage | 全部阶段和场址 | 核对所有服务/用户的电表及分配总量、对端设备抽样、制造/运输/寿命终止、活动/空闲能耗及供应商边界。全部实际其他设备、制冷剂、燃料、化学品、废物及排放各自作为独立原子交换纳入。 | cp_energy; cp_assets; cp_endpoint_assets; cp_terminal；供应商边界 |
| dq_representative | 全部数据 | 采用完整代表性十二个月，或披露外推、中断及缺测；保留设备组合、漫游路线、编码/分段及SMS流量组合。各模型/因子/寿命假设及敏感性有证据支持。 | 全部采集协议；itu-l1410-2024 |
| dq_identity | 全部引用流 | 未解决UUID是明确身份缺口，通用电信服务或硬件不建立年度SMS产品身份。直读身份及单位证据保存在规范内容之外，身份完整交付前重新检查全部缺失身份。 | manifest未解决流记录；已核实来源身份 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validation_scope | 要求SMS服务边界及全部参考限定信息。拒绝把MMS附件、OTT/RCS/通用数据、银行/广告应用服务或固定地点接入并入SMS参考产出。要求相关网络及端点完整覆盖，否则明确标为部分切片。 | unsd-cpc30-mobile-text; itu-l1410-2024 |
| validation_counts | 按编码、拼接、去重及实际收到端点，核对逻辑/分段/尝试/跳段计数及提交队列状态。不得把中心受理等同目的交付、全部分段收到等同已证实重组、收到等同人类阅读。计费换算与资源年事件分开。 | etsi-sms-23040 |
| validation_numeric | 全部实测/模型数量、驱动、因子、密度、寿命、比例及强度必须有限，计数/数量及权重非负。H、A、U、寿命、适用各流密度及分配驱动总量严格为正。用于体积到质量换算的每个密度必须有限且严格为正；每个水质量分数必须有限且在[0,1]内。在役、分配、取出及处理比例在0至1内且相互核对。各可选强度分母为正。未知状态、负释放、缺失驱动或单位冲突触发错误或待审，不编造零值，不除以零。 | itu-l1410-2024 |
| validation_balance | 核对电表层级、水/燃料/制冷剂平衡、资产质量/寿命/去向换算及全部物理分配池。确认最终分配/归一仅一次，不重复供应商/设备/充电器/寿命终止负荷，并保留空闲、失败、重试、过期和零使用供给负荷。 | itu-l1410-2024 |
| validation_identity | 身份完整发布前核实参考产品/流/属性/单位组身份、单位兼容性和双语正式名称。候选机械检查不构成科学审批、身份完整或发布授权。 | itu-l1410-2024 |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | itu-l1410-2024 |
| verify_fuel_draw | 不得将库存差额直接当作燃烧量。核对燃料供应、设备进料和燃前损失，差额未解释时保留缺口。 | itu-l1410-2024 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 归因型年度移动SMS接入及使用清单，声明流量、端点和交付证据场景 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 身份及方法审查后，用于相同SMS权益、可用性、网络/设备/漫游组合及流量场景建模 |
| excluded_use | 通用消息应用/MMS因子；未经调整比较不同编码、分段、收到端点或接入质量；避免出行/碳排放声明；把仅运营商切片呈现为完整服务 |
| required_metadata | 研究期H/A/U；方案/方向权益；服务可用性；MO/MT及路线；逻辑/分段/尝试/状态计数；编码/用户数据头及资费换算；交付/重组证据及截止；设备/对端范围；资产寿命；供电电压/组合；分配及供应商边界 |
| required_quality_disclosure | 一手数据及终端抽样覆盖；未知/部分结果；寿命终止及供应商重叠；空闲分配；代理/模型/因子不确定性；生命周期及身份缺口；全部截断和敏感性 |
| update_trigger | SMS技术/承载、方案、覆盖、网络/设备组合、路线/漫游、编码/分段、交付政策、供应商边界、供电组合、寿命或重要新证据/身份变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-mobile-text | official_guidance | 联合国统计司，CPC Version3.0 Explanatory Notes，2025年6月30日，印刷页437–439，https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | SMS接入、接收/发送及资费精确范围；相邻固定电话MMS、非文本数据及通知应用边界 |
| itu-l1410-2024 | standard | ITU-T Recommendation L.1410 (11/2024)，https://www.itu.int/rec/T-REC-L.1410-202411-I/en ；第7.2.2–7.2.5及7.3.1–7.3.3.9条 | 年度服务场景；产品/网络/服务及终端生命周期边界；数据质量及分配。此处场址特定协议及计算是声明的实施方案，并非来源提供的数值强度因子。 |
| etsi-sms-23040 | standard | ETSI TS123040 V18.0.0 (2024-05)，3GPP TS23.040 Release18，https://www.etsi.org/deliver/etsi_ts/123000_123099/123040/18.00.00_60/ts_123040v180000p.pdf ；第2.1.1、3.1、3.3及9.2.3.24.1条 | SMS MO/MT、报告/接收方差异、存储转发、失败及拼接传输单元语义；未采用通用字符数到消息数清单因子 |
| arcep-ict-gap-2023 | official_guidance | ARCEP/ADEME技术专家委员会，Assessment of the environmental impact of the ICT sector: methodological gap analysis，2023年4月，附录IV，https://en.arcep.fr/uploads/tx_gspublication/environment-impact-ICT-sector-methdological-gap-analysis_april2023.pdf | 条件卫星供给边界及空间/发射/地面生命周期覆盖，保留方法/影响覆盖局限 |
