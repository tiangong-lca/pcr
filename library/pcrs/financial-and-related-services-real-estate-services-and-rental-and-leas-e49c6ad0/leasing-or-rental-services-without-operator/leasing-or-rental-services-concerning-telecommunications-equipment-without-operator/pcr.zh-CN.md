---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-telecommunications-equipment-without-operator
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 不配操作员的电信设备出租服务

## 1. 范围与适用性

本跨供应方、跨品牌类别涵盖不配操作员的商用无线电、商用电视与电信设备，以及电话、传真机、寻呼机与蜂窝电话的非融资出租/租用。下列兼容功能层级必须分开：不能以智能手机代理发射机、路由器、传真机或基础手机。具体卡清单只是条件清单起点，不是穷尽市场的物料表。未列实际技术（含商用接收、中继、卫星或交换设备）仍属本类，需新增具体卡、兼容供应证据及身份缺口。

融资租赁、配操作员的电信/广播内容或传输、计算机出租及家庭娱乐设备出租为不同产品。捆绑的维护、交付、保险及数据服务按实际责任拆分；保险金额不是物理交换。不能自动把客户独立内容制作、一般业务生产及无关通信归入设备出租。相应地，不能仅因产品称为服务而省略实体设备、运行/充电、必要网络支持及寿命义务。

| stratum | 功能与兼容性 |
| --- | --- |
| radio | 商用无线电广播发射机. 射频功率、频段、调制、信道、天线与冷却边界 |
| television | 商用电视广播发射机. 广播制式、信道容量、射频功率、编码器与冷却边界 |
| router | 电信网络路由器. 端口数量、预留带宽、协议、冗余与网络边界 |
| telephone | 有线电话终端. 线路/接口、语音质量、电源与业务兼容性 |
| fax | 传真机. 传输制式、页面规格、打印技术与速度 |
| pager | 无线寻呼机. 接收/发送能力、频段、覆盖与信息模式 |
| feature | 蜂窝功能手机. 网络代际、支持的语音/信息功能与电池配置 |
| smartphone | 智能手机. 网络代际、操作系统支持、功能、显示屏与电池配置 |

JRC2020仅为历史智能手机材料效率证据。其样机质量、寿命、充电、流量、市场分布及回收份额均不成为本类别默认值。商用广播/网络、基础手机、寻呼与传真数量及实际处理技术需前景/供应证据；不声称已独立取得ITU L.1410原文。这些缺口限制完整性，不缩窄类别范围。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-telecommunications-equipment-without-operator |
| classification_refs | CPC 3.0:73125; un-cpc3-2025 |
| covered_products | 第1节所有功能，分别建立兼容层级 |
| excluded_products | 融资租赁；配操作员传输；计算机出租；家庭娱乐出租 |
| representative_product | 一个已履行的声明设备职责；无代表品牌或通用设备 |
| production_route | 自有或购入转租设备、配置、可用性、用户操作、返还、翻新与退役 |
| market_state | 不配操作员提供可工作配置，披露新/翻新/二手来源 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在一个兼容功能层级内已履行的一个声明合同电信设备职责的可用性，不配操作员 |
| How much | 一个服务件代表该已履行职责1 h，不是员工劳动、流量小时或机器台数 |
| How well | 指定功能/容量/接口、实体配置、维持可用性及合同响应/质量；明确独立容量 |
| How long or cycle | 每参考服务件恰为3600经过秒；观察窗W使用UTC左闭右开区间[start,end)、实际闰年/日历时间戳与裁剪端点 |
| reference_flow_link | service_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一小时已履行的不配操作员电信设备出租职责 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能层级与完整承诺职责; 容量及质量/接口规格; 设备配置及部件/化学体系边界; 职责及实体资产标识与替换历史; 自有/购入转租及供应方包含范围; 观察窗时间戳及已履行区间; 使用/充电/网络责任及实际使用模式; 资本寿命容量阶段及先前入账; 期间/完成寿命/预期情景边界; 维护与退役义务分配; 地域数据质量缺口及废物处理交接 |

参考产品UUID仍未解决；已核实数量支持仅证明计数单位，不证明服务身份或时间等价。数据包须声明所有限定信息。H为各独立承诺职责在W内裁剪后的实际可用已履行区间并集的秒数之和，再除以3600 s/h。同一承诺的替换及重叠备用区间取并集，不相加。实体设备不能履行不兼容的重叠承诺；可分割路由器需有端口/预留容量及总量限制证据。维持可用但闲置的已出租职责计数；失败、暂停、取消/未开始、不可用及返还区间不计。失败准备及闲置机队负荷仍进入完整归属总体。冲正修订原职责账，不产生负的虚构输出。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| duty_hour | 参考职责 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | H=已裁剪履行区间并集秒数之和/(3600 s/h)；Q=H/(1 h/Item(s))；必须有限Q>0。未知或零Q阻止归一化但保留原始负荷。无兼容等价证据不得合计不同层级Q。 |
| energy_conversion | 电力 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | B_MJ=3.6 B_kWh；核实流身份不规定电网、电压、供应方或因子。供应参考R须匹配。 |
| typed_units | 所有原生量 | 实际兼容属性 | 声明原生单位 | 件、h、GB、kg、m2、t km、车辆km与旅客km相异。换算均先于归属。金额、租金、折扣及资产价值不是物理量；未知换算/参考阻止展开。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 声明原始/二手自有设备及兼容购入转租的核实供应交付边界；纳入应归属上游、运行、支持及寿命义务 |
| starting_condition_role | 实体进入点，不是零负荷截断；明确先前负荷/截断规则及供应范围 |
| product_classification_scope | un-cpc3-2025 CPC3.0:73125 |
| recursive_input_rule | 同类购入转租采用固定且兼容供应服务，仅展开一次，同一时段不能递归重建并并列自有制造 |
| upstream_dataset_requirement | 正且有限、单位兼容R，原始产品尺寸/配置、来源/版本、地域/时间、分配及包含/排除使用/维护/运输/退役 |
| disclosure | 分别披露观察期间、完成寿命及预期全寿命情景；明确不确定性及未解决层级/处理/身份缺口 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_physical | 所有设备 | 按实际责任纳入原始制造/建设、更换/翻新、实际使用/充电/冷却、运输、仓储及支持。供应边界账防止重复电池、部件、电力、网络、货运或处理清单。为声明职责所需客户设备使用须归属；无关独立输出另行披露。 | ghg-product-2011 |
| b_future | 寿命义务 | 预期全寿命研究须纳入有据未来维护、更换与退役处理；无可辩护义务为缺口而非零。各原生义务先归属于所有承担责任的寿命受益者及闲置/失败容量，再除相应Q。观察期间与完成寿命版本保留各自切口；不能把全部退役压入事件期间。实际义务替换情景或核对版本差额。 | ghg-product-2011 |
| b_routes | 条件技术 | 发生与未发生均需实际记录。所写处理候选不证明任何具体工厂实施该工艺。匹配进料化学/配置、含水率、去除切口及技术残渣。替代方案须保留为新增具体卡/缺口；未知直接排放及未覆盖废水/污泥/灰渣路线不能变零或自动避免生产抵扣。 | ghg-product-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | 自有设备取得与资本归属 | conditional | 自有实体设备履行出租职责；购入旧设备保留已披露的先前负荷规则 | 实体职责生命周期阶段 | 原始实体资产与容量账 |
| subrent | 购入转租 | conditional | 第三方设备租赁履行特定职责时段 | 实体职责生命周期阶段 | 供应方租赁原生参考量 |
| operation | 可用性、配置与设备使用 | required | 所有已履行职责；明确实际用电与网络责任 | 实体职责生命周期阶段 | 已履行且兼容的职责小时H |
| logistics | 交付、返还与收集物流 | conditional | 发生实际交付、返还、维修转运或必要的增量参与者出行 | 实体职责生命周期阶段 | 载货t km与空驶车辆km分开 |
| repair | 维护、翻新与耗材 | conditional | 发生实际技术特定更换、清洁或打印消耗 | 实体职责生命周期阶段 | 原生消耗部件或材料 |
| support | 出租支持与共用设施 | required | 签约、调度、检查、仓储与应归属的业务支持 | 实体职责生命周期阶段 | 不重叠的应归属服务/资本/能量 |
| endoflife | 退役、废物交接与处理 | conditional | 产生、暂存、发运或实际处理废物；未来义务另行评估 | 实体职责生命周期阶段 | 不重叠的废物发运与实际处理账 |

每卡将原生应归属量B与已展开环境向量I分开。原始记录先换算、归属一次、B/Q一次，再展开兼容供应方一次；选择Q后展开顺序。不能反解供应向量来构造资本件数。每卡按其确切技术条件适用；增补实际未列具体输入/输出及身份、范围证据缺口。本广泛类别尚无已确立经验数值范围；重要流范围证据保留未解决，不虚构默认值。

### 过程：自有设备取得与资本归属（`assets`）

#### 输入

##### 产品流

###### asset_radio 商用无线电广播发射机 (`asset_radio`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明射频功率、频段、调制、信道、天线与冷却边界。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：商用无线电广播发射机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_radio)
  - 上限：max(H_asset_radio)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_radio
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### asset_television 商用电视广播发射机 (`asset_television`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明广播制式、信道容量、射频功率、编码器与冷却边界。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：商用电视广播发射机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_television)
  - 上限：max(H_asset_television)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_television
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### asset_router 电信网络路由器 (`asset_router`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明端口数量、预留带宽、协议、冗余与网络边界。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：电信网络路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_router)
  - 上限：max(H_asset_router)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### asset_telephone 有线电话终端 (`asset_telephone`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明线路/接口、语音质量、电源与业务兼容性。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：有线电话终端
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_telephone)
  - 上限：max(H_asset_telephone)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_telephone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### asset_fax 传真机 (`asset_fax`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明传输制式、页面规格、打印技术与速度。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：传真机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_fax)
  - 上限：max(H_asset_fax)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_fax
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### asset_pager 无线寻呼机 (`asset_pager`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明接收/发送能力、频段、覆盖与信息模式。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：无线寻呼机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_pager)
  - 上限：max(H_asset_pager)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_pager
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### asset_feature 蜂窝功能手机 (`asset_feature`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明网络代际、支持的语音/信息功能与电池配置。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：蜂窝功能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_feature)
  - 上限：max(H_asset_feature)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_feature
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### asset_smartphone 智能手机 (`asset_smartphone`)

必须执行的数量推导：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


本实际层级发生时适用。声明网络代际、操作系统支持、功能、显示屏与电池配置。不同配置需独立具体卡片与供应数据集，不能套用智能手机清单。

- 选定流：智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：原生原始资产件数N0乘守恒阶段剩余比例r及目标容量驱动d/C得到B；B只除以匹配Q一次，并展开兼容的原始整机供应向量一次。供应方已包含的电池、包装、制造与运输不重复增加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_smartphone)
  - 上限：max(H_asset_smartphone)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_smartphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：购入转租（`subrent`）

#### 输入

##### 产品流

###### subrent_radio 商用无线电广播发射机不配操作员出租服务 (`subrent_radio`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：商用无线电广播发射机不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

###### subrent_television 商用电视广播发射机不配操作员出租服务 (`subrent_television`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：商用电视广播发射机不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

###### subrent_router 电信网络路由器不配操作员出租服务 (`subrent_router`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：电信网络路由器不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

###### subrent_telephone 有线电话终端不配操作员出租服务 (`subrent_telephone`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：有线电话终端不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

###### subrent_fax 传真机不配操作员出租服务 (`subrent_fax`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：传真机不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

###### subrent_pager 无线寻呼机不配操作员出租服务 (`subrent_pager`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：无线寻呼机不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

###### subrent_feature 蜂窝功能手机不配操作员出租服务 (`subrent_feature`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：蜂窝功能手机不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

###### subrent_smartphone 智能手机不配操作员出租服务 (`subrent_smartphone`)

必须执行的数量推导：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


购入指定配置且履行特定时段的转租时适用；合同核实供应方责任。

- 选定流：智能手机不配操作员出租服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：采集购入且兼容的已履行租赁小时h_s，不用发票金额；换为原生一小时服务件h_s/(1 h/Item(s))，仅对未分配共用量分配一次，再B/Q并展开兼容供应向量一次。同一职责时段不能再计自有制造卡；核对供应方未含的物流、使用或退役。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_subrent`
- 来源：ghg-product-2011

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：可用性、配置与设备使用（`operation`）

#### 输入

##### 产品流

###### use_electricity 交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`use_electricity`)

必须执行的数量推导：按实际开机/待机/关机模式计量kWh，乘3.6 MJ/kWh；隔离供应方已含及用户独立自有活动。不重叠归属得原生B MJ，再B/Q并展开电力供应一次；无默认充电或流量系数。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际设备用电/充电、发射机冷却或配置/测试用电归属于职责时适用。纳入由声明出租功能引起的用户操作用电；披露出租方/客户责任。

JRC来源只支持本卡涉及智能手机时的历史部件/使用/系统边界区分；不验证实际NMC化学体系、当前数量、其他设备层级或实际处理接受条件。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按实际开机/待机/关机模式计量kWh，乘3.6 MJ/kWh；隔离供应方已含及用户独立自有活动。不重叠归属得原生B MJ，再B/Q并展开电力供应一次；无默认充电或流量系数。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：jrc-smartphone-2020; ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_use_electricity)
  - 上限：max(H_use_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 use_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### network_data 托管IP数据传输服务 (`network_data`)

必须执行的数量推导：实际传输字节/10^9得GB，GiB使用2^30字节；记录服务方向与区间。完整原生供应量只归属一次得B，B/Q并仅展开GB兼容供应向量，排除已计自有路由器及电力范围。纯流量数据集不能代表正预留但零流量容量；须新增具体兼容预留容量卡或明确缺口。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


网络/数据服务包含于或必须归属于声明职责时适用；超出提供功能的客户独立通信另行披露。供应方须定义预留与流量范围。

JRC来源只支持本卡涉及智能手机时的历史部件/使用/系统边界区分；不验证实际NMC化学体系、当前数量、其他设备层级或实际处理接受条件。

- 选定流：托管IP数据传输服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / GB
- 数量规则：实际传输字节/10^9得GB，GiB使用2^30字节；记录服务方向与区间。完整原生供应量只归属一次得B，B/Q并仅展开GB兼容供应向量，排除已计自有路由器及电力范围。纯流量数据集不能代表正预留但零流量容量；须新增具体兼容预留容量卡或明确缺口。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：jrc-smartphone-2020; ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_data)
  - 上限：max(H_network_data)
  - 单位：GB
  - 基准：每参考流，按 qa_matched_records 独立核对 network_data
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### service_output 一小时已履行的不配操作员电信设备出租职责 (`service_output`)

必须执行的数量推导：Q=H/(1 h/Item(s))；归一化参考输出=1 Item(s)。本输出不进入供应向量求和。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


一个兼容层级及合同职责配置的参考输出。

- 选定流：一小时已履行的不配操作员电信设备出租职责
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_operation`
- 来源：un-cpc3-2025; ghg-product-2011

##### 废物流

##### 基本流

### 过程：交付、返还与收集物流（`logistics`）

#### 输入

##### 产品流

###### loaded_freight 柴油配送厢式货车公路货运 (`loaded_freight`)

必须执行的数量推导：每段载荷kg/1000乘载货km得t km。仅未归属目标时进行用途/载荷分配一次得B；B/Q并展开兼容t km供应向量一次。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际载货设备交付/返还时适用；指定车辆、载荷、距离及供应方空返覆盖。

- 选定流：柴油配送厢式货车公路货运
- 流属性/单位：实际兼容属性；支持UUID未解决 / t km
- 数量规则：每段载荷kg/1000乘载货km得t km。仅未归属目标时进行用途/载荷分配一次得B；B/Q并展开兼容t km供应向量一次。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_loaded_freight)
  - 上限：max(H_loaded_freight)
  - 单位：t km
  - 基准：每参考流，按 qa_matched_records 独立核对 loaded_freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### empty_van 柴油配送厢式货车空驶 (`empty_van`)

必须执行的数量推导：实测空驶车辆km，共用时仅按不重叠行程用途分配一次得B车辆km；B/Q并展开车辆km兼容向量一次。不能把km加到t km，不能重复计供应方已含空驶。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际正距离空驶/调位且货运供应方未包含时适用；不能因载荷为零而消失。

- 选定流：柴油配送厢式货车空驶
- 流属性/单位：实际兼容属性；支持UUID未解决 / vehicle km
- 数量规则：实测空驶车辆km，共用时仅按不重叠行程用途分配一次得B车辆km；B/Q并展开车辆km兼容向量一次。不能把km加到t km，不能重复计供应方已含空驶。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_empty_van)
  - 上限：max(H_empty_van)
  - 单位：vehicle km
  - 基准：每参考流，按 qa_matched_records 独立核对 empty_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### participant_travel 城市电气化轨道旅客运输 (`participant_travel`)

必须执行的数量推导：实际旅客km乘有证据的增量出租用途比例一次得B；B/Q后展开兼容旅客km向量。不能对供应方旅客km再次使用车辆载客率；独立可选行程另行披露。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


以此方式发生且有证据的必要增量领取/返还参与者出行时适用；其他实际方式需具体卡。

- 选定流：城市电气化轨道旅客运输
- 流属性/单位：实际兼容属性；支持UUID未解决 / passenger km
- 数量规则：实际旅客km乘有证据的增量出租用途比例一次得B；B/Q后展开兼容旅客km向量。不能对供应方旅客km再次使用车辆载客率；独立可选行程另行披露。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_logistics`
- 来源：ghg-product-2011

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：维护、翻新与耗材（`repair`）

#### 输入

##### 产品流

###### repair_nmc_pack 智能手机镍锰钴酸锂电池组 (`repair_nmc_pack`)

必须执行的数量推导：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


仅实际核实为NMC且包括已声明电芯、外壳及保护电路的电池组；其他锂化学体系须另列供应/废物/处理卡及证据缺口。

JRC来源只支持本卡涉及智能手机时的历史部件/使用/系统边界区分；不验证实际NMC化学体系、当前数量、其他设备层级或实际处理接受条件。

- 选定流：智能手机镍锰钴酸锂电池组
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：jrc-smartphone-2020; ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_nmc_pack)
  - 上限：max(H_repair_nmc_pack)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_nmc_pack
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_lead_battery 电信备用阀控铅酸蓄电池 (`repair_lead_battery`)

必须执行的数量推导：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


仅实际固定式铅酸备用配置；核对外壳/电解液/电芯及原始资产覆盖。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：电信备用阀控铅酸蓄电池
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_lead_battery)
  - 上限：max(H_repair_lead_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_lead_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_display 智能手机LCD显示模组 (`repair_display`)

必须执行的数量推导：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


仅实际LCD显示屏更换；OLED/其他模组另列具体卡或缺口。

JRC来源只支持本卡涉及智能手机时的历史部件/使用/系统边界区分；不验证实际NMC化学体系、当前数量、其他设备层级或实际处理接受条件。

- 选定流：智能手机LCD显示模组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：jrc-smartphone-2020; ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_display)
  - 上限：max(H_repair_display)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_display
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_power_supply 电信交流转直流电源装置 (`repair_power_supply`)

必须执行的数量推导：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际更换电源装置，记录输入/输出额定值与效率。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：电信交流转直流电源装置
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_power_supply)
  - 上限：max(H_repair_power_supply)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_power_supply
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_toner 黑色电子照相碳粉 (`repair_toner`)

必须执行的数量推导：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际电子照相传真耗材；指定配方/墨粉盒范围；其他打印技术需独立卡。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：黑色电子照相碳粉
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_toner)
  - 上限：max(H_repair_toner)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_toner
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_thermal_paper 热敏传真纸 (`repair_thermal_paper`)

必须执行的数量推导：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际热敏纸传真技术；指定热敏化学成分及涂层；不能与碳粉打印互换。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：热敏传真纸
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_thermal_paper)
  - 上限：max(H_repair_thermal_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_thermal_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_cotton_wipe 单次使用棉质清洁擦拭布 (`repair_cotton_wipe`)

必须执行的数量推导：cp_repair单独采集实际干基材kg与母/子批次先前入账状态；仅对未入账消耗及不可逆损失计原生供应，未用退回不额外抵扣。独立目标量不再分摊；共用量归属一次得B，B/Q后按兼容干棉基材供应参考展开一次。乙醇溶液单独入账；基材干质量不得当作湿废物总量。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


仅在实际采用此棉质基材清洁配置时适用；声明干棉、粘结剂/涂层及供应包装范围。其他实际聚酯、聚丙烯、纤维素基材或复用布仍在类别内，须新增独立具体供应/废物/处理卡及身份缺口，不能默认为棉。供应方已包含基材则仅保留其边界记录，不重复计供应。

- 选定流：单次使用棉质清洁擦拭布
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：cp_repair单独采集实际干基材kg与母/子批次先前入账状态；仅对未入账消耗及不可逆损失计原生供应，未用退回不额外抵扣。独立目标量不再分摊；共用量归属一次得B，B/Q后按兼容干棉基材供应参考展开一次。乙醇溶液单独入账；基材干质量不得当作湿废物总量。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_cotton_wipe)
  - 上限：max(H_repair_cotton_wipe)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_cotton_wipe
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_ethanol 乙醇清洁溶液 (`repair_ethanol`)

必须执行的数量推导：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际设备清洁配方，指定乙醇质量分数、水及添加剂；未使用须有记录。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：乙醇清洁溶液
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：批次账记录期初/购入/发料/未用退回/期末及先前入账状态。先前未入账的消耗子量及不可逆未用损失/丢弃计供应，排除已入账转移，得到原生量；目标直接量跳过分摊，共用量仅分配一次得B。B/Q再展开兼容供应向量一次；未入账余料将其状态结转。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_ethanol)
  - 上限：max(H_repair_ethanol)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_ethanol
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### repair_cardboard 瓦楞纸箱 (`repair_cardboard`)

必须执行的数量推导：使用cp_reusable_packaging：原始原生干质量M0 kg乘共同冻结的剩余制造负荷比例r_box及目标兼容包装职责驱动d_box/C_box得B kg。C_box为有证据的剩余包装服务容量，包含所有受益者及失败/闲置预留；不是设备出租Q。阶段期初r_box=(M0减全部先前分配)/M0；本阶段剩余制造负荷=M0*r_box减全部本阶段分配。不得从已剩余化的阶段期初再次扣先前分配；余量结转未来；每次复用不是新购料，最终实物发运质量不再次触发整箱制造。直接特定量跳过再次分配；B/Q仅一次，再按原始整箱/批次参考R_box兼容展开一次。cp_repair的消耗批次规则不适用于此卡。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际作为周转包装的具体瓦楞纸箱；新箱、替换箱、复用与最终丢弃有不同事件标识。纸板级别、涂层及每个原始箱/同质批次干质量M0由称重记录。一次性使用仅在有证据且C_box=1时成为本法特例，不假定通用复用寿命。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：瓦楞纸箱
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：使用cp_reusable_packaging：原始原生干质量M0 kg乘共同冻结的剩余制造负荷比例r_box及目标兼容包装职责驱动d_box/C_box得B kg。C_box为有证据的剩余包装服务容量，包含所有受益者及失败/闲置预留；不是设备出租Q。阶段期初r_box=(M0减全部先前分配)/M0；本阶段剩余制造负荷=M0*r_box减全部本阶段分配。不得从已剩余化的阶段期初再次扣先前分配；余量结转未来；每次复用不是新购料，最终实物发运质量不再次触发整箱制造。直接特定量跳过再次分配；B/Q仅一次，再按原始整箱/批次参考R_box兼容展开一次。cp_repair的消耗批次规则不适用于此卡。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_reusable_packaging`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_cardboard)
  - 上限：max(H_repair_cardboard)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_cardboard
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

###### ethanol_air 排入空气的乙醇 (`ethanol_air`)

必须执行的数量推导：分离水/添加剂并核对未排入空气的擦拭物/废液发运后，实测/验证乙醇组分质量平衡得直接应归属B kg。B/Q为直接基本清单，不展开供应向量；cp_repair为唯一释放记账方。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


独立证实实际清洁挥发时适用；不能把未解释液体账差当作空气排放。

- 选定流：排入空气的乙醇
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：分离水/添加剂并核对未排入空气的擦拭物/废液发运后，实测/验证乙醇组分质量平衡得直接应归属B kg。B/Q为直接基本清单，不展开供应向量；cp_repair为唯一释放记账方。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_repair`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ethanol_air)
  - 上限：max(H_ethanol_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ethanol_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：出租支持与共用设施（`support`）

#### 输入

##### 产品流

###### support_electricity 交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`support_electricity`)

必须执行的数量推导：计量kWh乘3.6换MJ，排除运行/供应方已含电力；完整共用驱动总体包括失败订单、非出租功能及闲置容量。仅归属一次得B，再B/Q并展开电力一次。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


其他供应方边界外实际出租管理、仓储及测试支持用电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：计量kWh乘3.6换MJ，排除运行/供应方已含电力；完整共用驱动总体包括失败订单、非出租功能及闲置容量。仅归属一次得B，再B/Q并展开电力一次。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_electricity)
  - 上限：max(H_support_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### warehouse 出租仓库建筑 (`warehouse`)

必须执行的数量推导：原始建成建筑面积A0乘冻结剩余比例r及目标面积时间/容量面积时间得B m2；供应参考使用原始A0并匹配整栋范围。B/Q后展开兼容建筑向量一次；仅资本供应未含的公用能另列。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际占用资本建筑，包括披露的结构/设备/施工及退役；无通用建筑面积寿命。

- 选定流：出租仓库建筑
- 流属性/单位：实际兼容属性；支持UUID未解决 / m2
- 数量规则：原始建成建筑面积A0乘冻结剩余比例r及目标面积时间/容量面积时间得B m2；供应参考使用原始A0并匹配整栋范围。B/Q后展开兼容建筑向量一次；仅资本供应未含的公用能另列。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：ghg-product-2011

###### cloud 托管虚拟服务器小时服务 (`cloud`)

必须执行的数量推导：用秒/(3600 s/h)采集实际配置小时；核对忙碌/闲置/预留区间及供应方电力/资产。仅未归属共用原生小时按完整驱动分配一次；B/Q并展开匹配小时供应向量一次。折扣价格不是预留证据。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际出租预约/配置/数据擦除IT支持；声明CPU/内存/存储/地域/预留可用性。

- 选定流：托管虚拟服务器小时服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / h
- 数量规则：用秒/(3600 s/h)采集实际配置小时；核对忙碌/闲置/预留区间及供应方电力/资产。仅未归属共用原生小时按完整驱动分配一次；B/Q并展开匹配小时供应向量一次。折扣价格不是预留证据。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cloud)
  - 上限：max(H_cloud)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cloud
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程：退役、废物交接与处理（`endoflife`）

#### 输入

##### 产品流

###### depollution_electricity 交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`depollution_electricity`)

必须执行的数量推导：cp_endoflife在移除前/后仪表与作业ID采集kWh，乘3.6换MJ；仅未归属共用量归属一次得B。B/Q后按匹配能量参考供应展开一次；不计已包含于任何供应方的移除或分选用电。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际由废物产生方在设备/部件交接切口之前移除电池所耗电力，独立于运行测试及下游机械分选供应方。手工作业未用电需记录；实际拆卸工具/耗材/其他处理负荷须新增具体卡或明确缺口，不假定为零。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：cp_endoflife在移除前/后仪表与作业ID采集kWh，乘3.6换MJ；仅未归属共用量归属一次得B。B/Q后按匹配能量参考供应展开一次；不计已包含于任何供应方的移除或分选用电。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_depollution_electricity)
  - 上限：max(H_depollution_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 depollution_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### treatment_device 已移除电池电信电子废物机械分选服务 (`treatment_device`)

必须执行的数量推导：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际签约机械分选线接收前景移除电池后的实测设备/线路板组合及指定含水率。此供应参考排除移除电池作业及已移除电池质量；不能再增加第二次去污染负荷。其拥有分选能量、排放及下游线路板/金属/聚合物路线。其他实际移除部件、直接释放及未覆盖残渣需具体卡或明确缺口；移除前整机不能使用此进料参考。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：已移除电池电信电子废物机械分选服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_device)
  - 上限：max(H_treatment_device)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_device
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### treatment_nmc NMC电池组湿法冶金处理服务 (`treatment_nmc`)

必须执行的数量推导：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际有资质且接收匹配NMC化学体系/电池组范围，明确放电/拆解、电解液/黑粉切口及湿进料基准；供应方覆盖废水、浸出残渣与空气，或另明实际未覆盖路线。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：NMC电池组湿法冶金处理服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_nmc)
  - 上限：max(H_treatment_nmc)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_nmc
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### treatment_lead 铅酸蓄电池再生铅冶炼服务 (`treatment_lead`)

必须执行的数量推导：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际接收铅酸进料，明确酸中和、铅捕集、炉渣/粉尘及外壳责任；无假定铅回收效率或回收抵扣。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：铅酸蓄电池再生铅冶炼服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_lead)
  - 上限：max(H_treatment_lead)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_lead
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### treatment_paper 热敏纸水力碎浆回收服务 (`treatment_paper`)

必须执行的数量推导：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


仅实际设施接收指定涂层化学组成与含水率时适用；证据指明拒收污泥与废水责任。否则需实际替代具体路线或缺口。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：热敏纸水力碎浆回收服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_paper)
  - 上限：max(H_treatment_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### treatment_wipe 乙醇污染棉质擦拭物危险废物焚烧服务 (`treatment_wipe`)

必须执行的数量推导：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际接收湿擦拭物/溶剂浓度与热值基准；核实焚烧炉、烟气治理及灰渣/处置边界，无自动能源抵扣。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：乙醇污染棉质擦拭物危险废物焚烧服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_wipe)
  - 上限：max(H_treatment_wipe)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_wipe
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### treatment_plastic 含溴ABS残渣危险废物焚烧服务 (`treatment_plastic`)

必须执行的数量推导：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际接收溴/添加剂含量、含水率及带酸气控制的热处理工艺；残渣/洗涤水/灰渣去向只归属一次。不假定机械回收可行。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：含溴ABS残渣危险废物焚烧服务
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：原生实际处理进料T kg来自接收/完成证据，不同于发运D。不重叠应归属B T及另行标记的未来义务份额先B/Q，再按匹配kg/进料供应参考展开一次。待处理是缺口或标记情景；实际结果替换情景或记版本差额，不能再次相加。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_plastic)
  - 上限：max(H_treatment_plastic)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_plastic
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### waste_device 已移除电池的废电信设备 (`waste_device`)

必须执行的数量推导：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


记录实际具体设备层级、线路板/金属/聚合物组成及移除电池切口；不能使用未记录的混合废物流。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：已移除电池的废电信设备
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_device)
  - 上限：max(H_waste_device)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_device
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### waste_nmc 废智能手机NMC电池组 (`waste_nmc`)

必须执行的数量推导：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


与供应相同的实际NMC电池组范围；明确完整/损坏状态及电解液/火灾防护。

JRC来源只支持本卡涉及智能手机时的历史部件/使用/系统边界区分；不验证实际NMC化学体系、当前数量、其他设备层级或实际处理接受条件。

- 选定流：废智能手机NMC电池组
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：jrc-smartphone-2020; ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_nmc)
  - 上限：max(H_waste_nmc)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_nmc
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### waste_lead 废电信铅酸蓄电池 (`waste_lead`)

必须执行的数量推导：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


与实际铅酸电芯/电解液/外壳范围一致；不混入锂电池。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：废电信铅酸蓄电池
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lead)
  - 上限：max(H_waste_lead)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lead
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### waste_paper 废热敏传真纸 (`waste_paper`)

必须执行的数量推导：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


披露实际热敏化学成分/涂层；独立核实路线接收条件。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：废热敏传真纸
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paper)
  - 上限：max(H_waste_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### waste_wipe 乙醇污染棉质清洁擦拭物 (`waste_wipe`)

必须执行的数量推导：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


记录实际擦拭物及滞留液体质量、乙醇组成与采样切口，与空气分开。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：乙醇污染棉质清洁擦拭物
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wipe)
  - 上限：max(H_waste_wipe)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wipe
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### waste_plastic 含溴阻燃ABS残渣 (`waste_plastic`)

必须执行的数量推导：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。

原始采集及归一化条件：每1 Item(s)参考服务；原生B/Q一次，供应展开或账本角色按本卡


实际识别分选的含溴阻燃ABS残渣，且未包含于电子废物供应处理；表征溴/添加剂。

本卡为作者制定的条件候选；所引GHG仅支持通用生命周期/边界/归属原则，不验证本具体化学体系、工艺或设施接收。实际供应方/处理方进料、技术与残渣范围证据仍待采集。

- 选定流：含溴阻燃ABS残渣
- 流属性/单位：实际兼容属性；支持UUID未解决 / kg
- 数量规则：实测交接发运D kg是废物账，不是处理服务或基本排放。按时间核对产生G+期初暂存-期末暂存-再用/其他有证据去向=D；不能再次调整实测D。未来/寿命义务先归属再匹配Q；所报D/Q不展开供应。
- 数值来源模式：`calculated_value`
- 适用范围：`technology_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_endoflife`
- 来源：ghg-product-2011
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_plastic)
  - 上限：max(H_waste_plastic)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_plastic
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_direct | 原生交换 | 优先过程细分及直接计量。已归属原生量跳过再次分摊。零共用池跳过除法；正池需有限非负完整驱动及正分母，涵盖其他服务、失败作业与闲置容量。驱动不得超证据容量。租金收入不是通用物理驱动。 | ghg-product-2011 |
| a_capital | 自有设备与建筑 | 原生原始量N0、阶段期初剩余比例r及总剩余容量C须共同冻结。阶段受益份额d_i/C有限非负，与失败/闲置预留之和至多1。B_i=N0*r*d_i/C；退役余量为N0*r减所有本阶段分配，不能只减早期阶段。寿命修订使用版本重述或守恒的新剩余阶段：从原始量仅减先前全部入账一次，并共同重新冻结剩余量与容量。无默认质量/寿命；不能以供应环境向量或目标出租尺寸替代原始原生参考。 | ghg-product-2011 |
| a_recovery | 返还再用与处理 | 返还/维修不产生第二次原始制造入账。分别记录实体再用转移、废物发运、实际处理及可售回收产品。任何共产品分配需声明兼容功能与方法；回收标签或废料收入不自动产生负负荷。情景与实际处理不能作为相加去向共存。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | assets | 本过程特定行 | 设备来源与阶段账 | 序列号、层级、N0、原始供应R/范围、先前入账、r、容量区间/端口、所有受益者驱动、退役、寿命修订 | 检查实际配置及供应来源；核对序列号账期初/取得/转移/退役；独立确立剩余实体容量及阶段历史 交付前必须执行的推导及核对：原生N0*r*d/C，阶段守恒与全历史核对分开 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s)；容量h或兼容端口h | 逐事件，期间核对 | W及独立寿命/义务版本 | 实际供应、设备与场址 | 每参考流 | 资产记录、供应切口、寿命/容量证据、所有阶段入账 |
| cp_subrent | subrent | 本过程特定行 | 购入租赁合同与履行账 | 供应方、配置、职责时段、购入h、所含资产/使用/货运/维修/处理、正R及单位 | 匹配供应接收、实际可用区间及合同承诺；与自有职责账核对取消/失败及重复 交付前必须执行的推导及核对：购入h/(1 h/Item(s))；不重叠原生归属B，不能用自有资本分配 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | h；每件1 h服务的Item(s) | 逐事件，期间核对 | W及独立寿命/义务版本 | 实际供应、设备与场址 | 每参考流 | 实际供应合同、区间证据、包含范围矩阵与R |
| cp_operation | operation | 本过程特定行 | 职责履行、能量与网络日志 | 承诺ID、资产ID、起止/时区、容量、可用/失败状态、替换区间、电表kWh、模式、字节、预留容量、供应切口 | 裁剪后合并同职责替换区间，检查实体冲突及共享端口限制；按确切区间读取校准仪表与网络计数器 交付前必须执行的推导及核对：H=并集秒/(3600 s/h)；Q=H/(1 h/Item(s))；资源先单位换算再得不重叠B；原生与供应展开量分开 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | s；h；Item(s)；kWh；MJ；bytes；GB | 逐事件，期间核对 | W及独立寿命/义务版本 | 实际供应、设备与场址 | 每参考流 | 合同、测试/故障日志、序列号/端口排程、仪表校准、计数器及供应方基准 |
| cp_logistics | logistics | 本过程特定行 | 运输分段及增量出行记录 | 行程/段ID、载货kg、载货km、空驶车辆km、方式、旅客km、用途、供应方空驶覆盖、归属状态 | 核对发运/返还称重与里程；取得实际空驶及仅必要增量参与者行程 交付前必须执行的推导及核对：载货kg/1000*载货km；空驶km与旅客km保持各自B；不再次按载荷/用途分配 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg；t km；车辆km；旅客km | 逐事件，期间核对 | W及独立寿命/义务版本 | 实际供应、设备与场址 | 每参考流 | 称重/承运分段记录、里程、客票、供应空返边界 |
| cp_repair | repair | 本过程特定行；不含repair_cardboard复用分支 | 部件批次、清洁与释放记录 | 设备/部件ID、化学体系、范围、原始单位、期初、购入、发料、未用退回、消耗、损失/丢弃、期末、先前入账状态、乙醇分数、独立实测空气及擦拭物/废液去向；干棉基材kg、溶液kg、乙醇/水/添加剂分量、湿擦拭物滞留液kg、交接前/后切口、唯一释放事件ID | 跟踪母/子批次及实际安装消耗；区分先前入账转移与新供应。在一个交接切口独立测释放及滞留未排放材料；分别称干基材及湿交接物，采样组成并独立测量交接前空气释放。交接后释放只由处理供应方承担 交付前必须执行的推导及核对：守恒各批次及入账状态；消耗加未入账不可逆损失得供应B；直接乙醇空气B不展开供应；废物去向连至endoflife，不重复释放；湿擦拭物=干棉基材+滞留未排放液，乙醇空气为独立实测；上游溶液与基材各计一次，不能把空气或已发运液体再当投入/第二次排放；复用纸箱只用cp_reusable_packaging 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg；Item(s)；组分kg | 逐事件，期间核对 | W及独立寿命/义务版本 | 实际供应、设备与场址 | 每参考流 | 维修发票/物料表、秤、化学说明、库存/再用历史、空气测法及交接计量；干/湿称重、组分与交接采样、处理范围证明 |
| cp_support | support | 本过程特定行 | 共用设施与服务记录 | 电表kWh、建筑A0、r、阶段剩余面积时间C、所有受益面积时间d、IT秒/配置、自有/供应切口及归属状态 | 分别计量支持；检查原始建筑供应范围；采集服务器配置区间及完整共用受益者，包括失败作业与闲置容量 交付前必须执行的推导及核对：先换算再分配一次得B；建筑用A0*r*d/C；服务器秒/(3600 s/h)；排除供应方已含电力/资产 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | MJ；m2；m2 h；s；h | 逐事件，期间核对 | W及独立寿命/义务版本 | 实际供应、设备与场址 | 每参考流 | 校准、建筑/容量证据、阶段入账、配置日志及供应边界 |
| cp_endoflife | endoflife | 本过程特定行 | 废物交接、实际处理与义务登记 | 物流ID、具体化学/层级、G、期初/期末暂存、发运D、处理T、时间戳、含水率、去污染切口、设施技术、残渣责任、情景版本、寿命受益者/容量；移除前整机kg、移除电池kg/化学、其他移除部件/有据损失kg、移除后设备kg、移除作业ID/电表kWh、同一交接切口、处理参考排除电池移除证明 | 独立于处理接收称量发运；读取实际处理/交接记录与设施范围；将未覆盖实际残渣映射至新具体卡/缺口；依据证据评估未来义务；在同一去电池作业切口分别称整机、移除电池及残余设备；核对作业电表与下游供应范围 交付前必须执行的推导及核对：分开发运D账与实际T供应B，核对暂存而不二次修改D；原生寿命义务先在责任用户中分配再Q；实际替换情景；整机质量=去电池设备+移除电池+其他移除部件+独立有据损失；仅去电池设备进treatment_device；移除电池进匹配独立卡；移除作业只记一次，分选供应不再去电池；湿棉擦拭物接受切口后的释放由其焚烧供应方承担；对depollution_electricity，先核实起止电表读数及任何复位/回卷，再得原生E_MJ=(meter_end_kWh减meter_start_kWh)*3.6 MJ/kWh。归属前排除移除/分选供应方已包含电力。依c_native及其完整有据驱动账仅归属此原生能量一次；已直接归属的表读数跳过再次分摊。B_MJ/Q仅归一化一次，随后按兼容且正的能量参考供应展开一次；不得再加供应方已含移除/分选用电 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | 湿进料kg；干/组分kg分开；原生义务单位；kWh；MJ | 逐事件，期间核对 | W及独立寿命/义务版本 | 实际供应、设备与场址 | 每参考流 | 交接单、实际设施接收/完成、进料/技术证据、残渣矩阵及义务版本账；同切口称重/组分、移除与分选责任矩阵；移除作业起止电表读数及时间戳、校准与复位/回卷核对、归属账引用及供应用电边界证据 |
| cp_reusable_packaging | repair | repair_cardboard原始制造负荷 | 复用纸箱原始质量与跨期容量账 | 箱/批次ID、纸板级别/涂层、原始干质量M0 kg、原始供应参考R_box及单位/所含范围、期初与取得/替换/发运日期、先前制造负荷分配、r_box、容量试验/历史、剩余C_box、各目标/其他/失败/闲置d_box、当前阶段入账、物理期末库存与损坏/退役 | 分别称量原始箱/批次干质量，按有据保护/载荷/环境要求定义兼容包装职责；用实际出入库及测试/历史核对跨期服务容量和所有受益者；保持实体质量账与制造负荷份额账分开 交付前必须执行的推导及核对：共同冻结r_box及C_box>0；原生B=M0*r_box*d_box/C_box；驱动有限非负且总和不超C_box；未分配余量M0*r_box减所有本阶段分配结转未来；寿命修订重述或守恒再冻结；B/Q一次后供应展开一次，实物丢弃不再制造入账 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg干纸箱；兼容包装职责次数或其他已证明容量单位 | 取得/每次包装职责/复用/损坏/退役，逐期间核对 | W及跨期间原始箱寿命阶段 | 实际箱、仓库与供应方 | 每参考流 | 称重/含水记录、供应R_box和边界、包装职责/受益者/闲置完整账、容量/质量证据、先前及本阶段分配和未来余量核对 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_duty | 参考职责 | 兼容层级k的H_k=sum_d duration_seconds(职责d实际可用区间并集与W交集)/(3600 s/h)；Q_k=H_k/(1 h/Item(s))。相加前检查实体/容量冲突；Q_k>0。 | 职责ID; 资产ID; 可用区间; W; 容量 | H_k h与Q_k Item(s) | ghg-product-2011 |
| c_native | 原生归属 | 先将原始x换为兼容原生N。目标直接N得B=N。正共用池N使用B=N*d_target/sum_all d，包含失败/闲置/其他受益者；驱动有限非负且0<=d_target<=sum_all d。零N跳过驱动除法；未知正分母保留未解决。 | 原始x; 换算; 归属状态; 所有驱动 | 按单位的原生应归属B | ghg-product-2011 |
| c_capital | 自有资本与义务 | 阶段B_i=N0*r*d_i/C。共同冻结r及C，C>0、N0有限正值、0<=r<=1、d_i>=0且sum d_i<=C。本阶段退役余量=N0*r-sum所有本阶段B_i。寿命修订使用守恒剩余原生比例，所有先前及本期入账恰核对一次，或版本重述。全寿命原生义务O0使用另有依据的责任容量账，涵盖过去、未来、失败及闲置容量的所有寿命受益者。保留先前义务入账，或依据版本证据重述。新阶段将剩余原生义务O_remaining=O0减先前义务入账与剩余责任容量C_O共同冻结；d_O_i表示受益者i的责任驱动；先按O_remaining*d_O_i/C_O分配再各自Q，其中所有剩余驱动完整、有限、非负且有容量上限。无证据不能以资本容量C直接替代C_O。保留观察与情景账。 | N0; r; C; 所有d_i; 先前入账; O0; 先前义务入账; C_O; d_O_i; 义务版本 | 原生B及守恒余量; 原生义务份额 | ghg-product-2011 |
| c_expand | 分类型总清单 | 对不重叠购入产品集合P及实际/情景独占处理集合T，I=sum_j∈P并T [(B_j/Q)/R_j]*I_supplier,j + sum直接e [B_e/Q] + 继承的应归属未归一化已展开I_total/Q + 继承的已归一化兼容I_norm。R_j>0、有限且与B_j/Q单位兼容。两类继承集合不重叠且标记基准；未知基准阻止使用。不能再展开继承向量、再除已归一化向量、纳入参考输出或展开废物发运D。直接e保留组分/环境区室。实际处理到达时替换情景/核对差额。 | B_j; Q; R_j; I_supplier; 直接B_e; 继承基准; 处理版本 | 每参考服务件I及完整性/缺口 | ghg-product-2011 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

以上阶段式为作者将所引功能/边界/分配原则具体化的记账规则；来源未规定其数值系数。非单位合成检查（非观测）：同一职责资产A区间[0,7200)s、替换B区间[5400,10800)s，并集H=3 h且Q=3 Item(s)，不是3.5；兼容且独立第二职责1.5 h保持独立承诺（不兼容层级保持独立分母）。资本N0=2台，先前入账0.5台，余r=0.75；修订剩余容量由实测两台各独立可用60 h得C=120台h，目标两台各15 h得d=30台h。B=2*0.75*30/120=0.375台。另一笔本阶段入账0.525台，退役余量1.5-0.375-0.525=0.6台；原始核对0.5+0.375+0.525+0.6=2。匹配目标职责Q=30时B/Q=0.0125台/Item(s)。若另有证据的剩余责任容量C_O=120台h、目标d_O=30台h，在扣除先前义务入账后的剩余原生未来处理义务O_remaining=18 kg先分配4.5 kg再Q。其不是全寿命原始义务，也不能全归退役期用户；过去用户保留先前份额或采用版本重述。

进一步量纲检查：购入且供应方已履行转租7.5 h（包括另有证据的可用备用预留）得7.5个上游一小时服务件，下游Q=3时为2.5个供应服务件/Item(s)，不再分配自有制造。备用不增加下游承诺职责Q。载货240 kg运输50 km得12 t km；单独证实且供应方未含的20空驶车辆km仍为20车辆km，不能记32 t km。目标直接18 kWh换64.8 MJ；Q=3得21.6 MJ/Item(s)，供应R=3.6 MJ则为6个供应参考。废物期初2 kg+产生9 kg-期末4 kg=发运7 kg，仅5 kg实际处理；余2 kg待处理，不是再加5或强行处理7。新未入账部件批次10 kg，消耗6、未用退回3、不可逆丢弃1，仅供应入账7 kg；3 kg未入账退回仍为库存，不能额外抵扣。

修复后的非单位合成检查（不是实测或默认寿命）：同质周转瓦楞纸箱原始干质量M0=12 kg，原始有据容量40次兼容包装职责；先前10次已分配3 kg。下一阶段共同冻结r_box=0.75与剩余C_box=30次，目标本期6次分配12*0.75*6/30=1.8 kg，其他本期9次分配2.7 kg；未来15次保留4.5 kg。3+1.8+2.7+4.5=12 kg。若本目标Q=3，则供应B/Q=0.6 kg/Item(s)。复用或最终实体12 kg发运均不再购入12 kg制造负荷；实际损坏改变寿命时保留阶段入账、守恒重冻结或版本重述，不能抹掉未来余量。

同一棉质清洁切口：干棉基材0.40 kg加溶液0.60 kg（乙醇0.42、水0.18）；独立实测交接前乙醇空气0.30 kg，湿擦拭物交接0.70 kg=棉0.40+滞留乙醇0.12+滞留水0.18。输入1.00=空气0.30+湿物0.70 kg；此合成例的其他去向均被显式设定为零而非类别默认。溶液供应仍只计0.60 kg、棉供应只计0.40 kg；焚烧供应参考为实际接收湿物0.70 kg，不再计0.30 kg空气，交接后的实际处理排放由供应向量负责一次。

同一移除电池切口：整机10.0 kg=移除NMC电池组2.0 kg+去电池设备8.0 kg；此合成例显式无其他移除物/损失。独立电池卡接收2.0 kg，机械分选供应参考仅接收8.0 kg且排除电池移除，不能接收10.0 kg或再计一次去电池。产生方实际移除用电由depollution_electricity单独计量；若实际另有工具、耗材、部件、损失或处理路线则需独立具体卡/证据缺口。原始整机供应已含电池制造时，移除不产生一笔新的电池供应。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 每个参考与卡 | 一个原子流、实际功能/配置与化学体系；核实官方UUID支持链或精确未解决字段。数量支持不证明出租身份。 | 官方原始对象、配置/物料表及精确身份缺口 |
| dq_complete | 所有层级及阶段 | 以记录说明条件未发生；核对自有/转租/使用/支持供应切口及所有未列实际行。重要流范围在兼容证据前未解决；不借用智能手机默认。 | 边界矩阵、完整性日志及范围缺口 |
| dq_time | 每个数据集版本 | 保留实际地域/时间/技术、校准测量、Q冲突检查、完整驱动总体及观察/寿命/情景区分；明确不确定性与待处理。 | 来源日期、校准原始记录、守恒阶段/义务账及交接 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | 参考与Q | 拒绝缺限定信息、不兼容合并层级、未测可用区间、重叠实体/容量冲突、重复替换输出及非有限/非正Q。Q不可用时保留全部原始负荷。 | ghg-product-2011 |
| v_stages | 原生B与I | 检查原始换算、归属状态、完整有上限驱动、冻结阶段剩余量/容量、先前/本阶段入账守恒、B/Q一次及兼容正R。核实自有/转租独占时段、供应包含切口、继承向量基准及基本/废物/输出账不展开。 | ghg-product-2011 |
| v_fate | 义务与处理 | 检查Q前寿命责任；独立实测发运与另有证据的实际处理进料。匹配化学/技术/残渣；不能推定路线未发生、把未解释残差当空气、自动抵扣或相加实际/情景去向。未知身份、不支持计量代数及未解决范围/层级/处理证据须审查并明确范围不完整，不构成方法批准。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 用于匹配职责层级与所含生命周期的合格出租服务投入；不作为通用电信性能等价 |
| allowed_use | 采用实际供应与前景记录、单位及不确定性的声明功能归属 |
| excluded_use | 无限定跨层级比较、融资租赁现金记账、无支持全寿命或全影响声明、自动回收/避免购买抵扣 |
| required_metadata | 所有参考限定信息；确切产品/来源/版本；原生供应R；阶段/义务及边界矩阵；实际地域/时间/技术 |
| required_quality_disclosure | 执行/跳过检查、未解决UUID、范围、功能层级及处理路线、测量、情景替换与范围不完整；GHG来源不建立全影响完整性 |
| update_trigger | 职责/配置/容量变化、寿命修订、化学/供应或电力/网络组合变化、处理证据或情景替换 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | United Nations Statistics Division, CPC Version3.0 Explanatory Notes, 30June2025, PDF396–400; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 7312父级与73125完整货物边界/排除；相邻73123/73124/73129/73210区分。仅分类，不支持清单数量。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, PDF29–32,37–40,64–65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅功能单位/参考流、生命周期边界/报告及细分/物理分配原则。为产品GHG标准，不支持完整多影响类别数量；此处详细阶段/分期/义务式为作者制定。不采用来源中非归属资本排除或通用寿命回退。 |
| jrc-smartphone-2020 | official_guidance | Cordella M., Alfieri F., Sanfelix J., Guidance for the Assessment of Material Efficiency: Application to Smartphones,2020, EUR30068EN JRC116106 DOI10.2760/037522, PDF1–2,14–15,18–19,107–115; https://publications.jrc.ec.europa.eu/repository/bitstream/JRC116106/jrc116106_jrc_e4c_task2_smartphones_final_publ_id.pdf | 历史智能手机功能细分及制造/使用/维修/退役/系统方面区分。其示例虚拟欧盟智能手机、GWP简化、代理部件、来源年代技术、理想回收、业务支持排除及数值寿命/质量/能量/流量/回收份额均非类别规则或实际处理证据。其他层级及具体处理技术/残渣接收需独立供应/前景证据。 |
