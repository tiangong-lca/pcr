---
schema_version: 1
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-goods-transport-motor-vehicles-without-operator
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 不配备操作人员的货物运输机动车辆租赁服务

## 1. 范围与适用性

适用于跨供应商、不配备驾驶员的货运机动车辆经营性出租，涵盖短期及长期合同、半挂车、道路货运牵引车、载货汽车、厢式货运车及主要用于货物运输的其他多用途车辆。分类明确包含半挂车，不能因其无独立动力而排除。单独部件租赁与申明兼容的牵引车—挂车组合属于不同功能分层。排除配驾驶员货运和融资租赁。租期长短不决定分类（un-cpc3-2025）。

厢式货运车可能与相邻小汽车及轻型厢式车的表述重叠。记录主要货运设计、实际配置及有据的分类决定；本 PCR 不虚构吨位阈值。边界未决个案必须披露，不能在两个类别重复产出。范围涵盖实际存在的替代动力、专用车身及冷藏功能；必需分层防止用无依据的平均货车代表它们。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-goods-transport-motor-vehicles-without-operator |
| classification_refs | CPC 3.0 73112 |
| covered_products | 第1节全部经营租赁功能，不限供应商及品牌 |
| excluded_products | 配驾驶员运输；融资租赁；纯客运车辆租赁；单独出售的无关货运服务 |
| representative_product | 同一功能分层内一个明确配置的货运车辆租赁对象 |
| production_route | 资产购置及制造份额→维护的租赁可用性→实际使用及归还→翻修或报废 |
| market_state | 适于使用且不配驾驶员的经营租赁；无需转移所有权 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 维持一个申明货运车辆或兼容组合不配备操作人员的专有可用性 |
| How much | 一个资产小时；恰为一个参考对象，不是组合中的每个部件 |
| How well | 申明合同载荷、货厢容积、车身及温控功能、连接兼容性、适行状态、动力、续航及地域通行条件；无证据不得跨分层等同 |
| How long or cycle | 一个实际经过小时（3600 s）；合同区间截取于观测窗口；另行披露生命周期分摊 |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 不配备操作人员的货物运输车辆租赁可用服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 配置及主要货运设计; 单独资产或兼容组合; 载荷及货厢容积; 车身功能及温控服务; 动力能源及续航; 可用质量及停用规则; 合同及观测窗口时区; 实际使用者运行及责任划分; 资产寿命阶段及闲置分配; 供应商范围及报废情景 |

所有限定信息必须在数据集元数据申明。一份计数 Item(s) 明确定义为 1 合格 asset*h 的同质服务切片，不是一辆实物车或一个任意合同。实物可用量 H（asset*h）转换为服务计数 Q=H/(1 asset*h/Item(s))；不足一份时按分数计数。正式计数链仅核实计数，不能核实租赁身份或时间等价。不得隐含转换工时、车辆公里或吨公里。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_hours | rental_output | 资产时间 | asset*h | H = 各参考对象合格区间并集秒数之和 / 3600（asset*h）；Q=H/(1 asset*h/Item(s))。使用半开 [start,end) UTC 时间戳并保留原时区；实际秒数处理闰年及历法边界，不设固定月或年小时。排除有记录的不可用、交付前取消及未维持可用性的未到场；维持的保留或停放可用性计入。同一对象重叠合同不得重复计数。Q 必须已知、有限且为正。 |
| usage_dimensions | p_use | 活动量 | km; t*km; h | 将里程表车辆公里、载荷吨、货厢容积、空驶公里、冷藏小时及租赁小时分列。tkm = 各区间实际载货吨数乘对应距离之和；无匹配同一对象及窗口的活动和非零有据比率，不得换算为可用性。牵引车和挂车里程不是同一运输功能的两次交付。 |
| electricity_energy | depot_electricity; vehicle_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 能量 `93a60a57-a3c8-11da-a746-0800200c9a66`；1 kWh = 3.6 MJ。匹配实际交付电表、供应地域、电压及损耗；身份本身不提供因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 资产生产及必要基础设施以及能源、材料、服务上游；期初存量带有既往记账状态 |
| starting_condition_role | 归因型服务生命周期，分别识别供应方及使用者实物活动 |
| product_classification_scope | CPC 3.0 73112 |
| recursive_input_rule | 外部租赁供应仅展开互斥购入服务；不得自递归或重复自有车队 |
| upstream_dataset_requirement | 原始参考量 R、单位、生命周期阶段、地域、技术、归属及已含组件；R 正且相容 |
| disclosure | 逐资产、使用、维修、能源及废物的清单和责任矩阵；观测量与预测未来负荷分列；逐项以研究证据论证排除 |

包括制造、购置物流、替换及翻修、维持的闲置车队、租赁支持场站与充电设施、交付、收回及调位、清洗、维护、实际使用者驾驶及冷藏、燃料和电力上游、直接尾气及非尾气排放和报废。使用者自购燃料不能抹去使用阶段负荷：应采集使用者数据或单独标识且有据的使用情景；数据缺失是明确的完整性缺口。排除无关货物制造及承租人无关业务，但不能排除实现租赁功能的车辆运行。出租车辆不等于交付运输服务产出。

ec-vehicle-lca-2020 支持车辆阶段图及规模功能区分，不支持租期或数值默认值。其道路、停车、充换能及制造设施省略属于该研究专属范围，本规则不采用。分别评估实际租赁设施、供应商内含组件及可归属的用户取还车出行；不设通用截断。ghg-product-2011 仅支持有边界的温室气体参考及分配原则，并非全环境影响批准。下列方程是编制者核算规则，不冒称来源规定的系数。

申明一个结果时间范围。观测期间清单覆盖窗口内采集活动、其明确分摊制造份额及实际处理责任；未履行的未来更换、维护及报废义务在观测结果之外披露，因此不能声称完整生命周期。已完成全寿命结果须有关闭的资产寿命记录及全部受益方实际可归属的更换、报废路线及质量。前瞻全生命周期结果须有支持的未来更换、使用及报废情景，注明寿命及路线假设日期、不确定性和独立预测数量标识；重要未来义务缺失时，全生命周期完整性无法确认。保持同一参考服务切片，但申明各时间范围的 Q 及责任。

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| p_fleet | 车队及资本品提供 | required | 实际可归属活动；条件行需发生或未发生证明 | foreground | 1 Item(s) = 1 asset*h |
| p_rental | 租赁可用性及维护 | required | 实际可归属活动；条件行需发生或未发生证明 | foreground | 1 Item(s) = 1 asset*h |
| p_use | 使用者实际运行及供应方移送 | required | 实际可归属活动；条件行需发生或未发生证明 | foreground | 1 Item(s) = 1 asset*h |
| p_treatment | 废物外运及所拥有的处理 | required | 实际可归属活动；条件行需发生或未发生证明 | foreground | 1 Item(s) = 1 asset*h |

卡片列出具体候选，不是通用物料清单。实际未列的配置、燃料、制冷剂、零件、外购服务、废物或排放必须新增独立原子卡片、协议及身份缺口后才能声明完整。无发生证据表示未决，不表示零。每卡采集原生 B，最多归属一次，再应用 supplier_reference 或 elementary_once；不得将已展开 I 返作 B。

### 过程：车队及资本品提供 (`p_fleet`)

#### 输入

##### 产品流

###### 载货汽车 (`asset_lorry`)

必须执行的数量推导：对有证据的原始完整资产应用 capital_phase，不假定质量；供应商生产向量排除另行记账的维护、使用和报废。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：载货汽车
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 道路货运牵引车 (`asset_tractor`)

必须执行的数量推导：对有证据的原始完整资产应用 capital_phase，不假定质量；供应商生产向量排除另行记账的维护、使用和报废。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：道路货运牵引车
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 半挂车 (`asset_trailer`)

必须执行的数量推导：对有证据的原始完整资产应用 capital_phase，不假定质量；供应商生产向量排除另行记账的维护、使用和报废。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：半挂车
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 厢式货运车 (`asset_van`)

必须执行的数量推导：对有证据的原始完整资产应用 capital_phase，不假定质量；供应商生产向量排除另行记账的维护、使用和报废。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：厢式货运车
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 货运多用途机动车 (`asset_utility`)

必须执行的数量推导：对有证据的原始完整资产应用 capital_phase，不假定质量；供应商生产向量排除另行记账的维护、使用和报废。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：货运多用途机动车
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 车辆租赁场站建筑 (`asset_depot`)

必须执行的数量推导：条件性自有资本品；按原始建筑或设备规模及原始供应商参考应用 capital_phase。不得统一排除基础设施。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：车辆租赁场站建筑
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 车辆电池充电机 (`asset_charger`)

必须执行的数量推导：条件性自有资本品；按原始建筑或设备规模及原始供应商参考应用 capital_phase。不得统一排除基础设施。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：车辆电池充电机
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 办公计算机 (`asset_computer`)

必须执行的数量推导：条件性自有资本品；按原始建筑或设备规模及原始供应商参考应用 capital_phase。不得统一排除基础设施。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：办公计算机
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_fleet`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

### 过程：租赁可用性及维护 (`p_rental`)

#### 输入

##### 产品流

###### 交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`depot_electricity`)

必须执行的数量推导：场站及管理实测用能经单位换算后，直接归属或仅应用一次 shared_pool；排除已单列车辆充电。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_depot_electricity)
  - 上限：max(H_depot_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 depot_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水 (`wash_water`)

必须执行的数量推导：实际清洗净供水包括归属的不可逆损失；外购清洗向量已含时不得重复供给。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wash_water)
  - 上限：max(H_wash_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wash_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碳酸钠 (`wash_sodium_carbonate`)

必须执行的数量推导：条件性实际清洗化学品净供给包括不可逆未使用损失；应用 stock_lots。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：碳酸钠
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 车辆外部清洗服务 (`cleaning_service`)

必须执行的数量推导：条件性实际外购清洗；应用 supplier_reference；不重复其水、电、化学品或处理。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：车辆外部清洗服务
- 流属性/单位：清洗事件数 / wash
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cleaning_service)
  - 上限：max(H_cleaning_service)
  - 单位：wash
  - 基准：每参考流，按 qa_matched_records 独立核对 cleaning_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 公路车辆运输车交付服务 (`delivery_service`)

必须执行的数量推导：条件性供应商运输租赁车辆；实际运送车辆数及路线距离；应用 supplier_reference。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：公路车辆运输车交付服务
- 流属性/单位：被运输车辆距离 / vehicle*km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 货运车辆维修服务 (`repair_service`)

必须执行的数量推导：条件性实际外购维修；分列故障、任务及供应商范围；不重复内含零件、能耗及废物。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：货运车辆维修服务
- 流属性/单位：维修事件数 / repair
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_service)
  - 上限：max(H_repair_service)
  - 单位：repair
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 卡车轮胎 (`tyre`)

必须执行的数量推导：条件性实际替换轮胎供给及不可逆损失应用 stock_lots；排除原车所含出厂轮胎。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：卡车轮胎
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 发动机润滑油 (`lubricant`)

必须执行的数量推导：条件性实际新润滑油净供给应用 stock_lots，排除外购维修内含供给。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 1,1,1,2-四氟乙烷 (`r134a_supply`)

必须执行的数量推导：条件性 R134a 供给 B 按 refrigerant_ledger：此前未记账的直接充注或使用，加不可逆未用损失及废弃，而非全部接收量。已记账回收物不是新供给；未用子批保留记账状态。其他制冷剂需新增卡片。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：1,1,1,2-四氟乙烷
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 镍锰钴锂离子动力电池包 (`replacement_nmc_pack`)

必须执行的数量推导：条件性实际替换匹配的 NMC 电池包；排除车辆供应向量已含原装包。采集化学体系、配置及子批记账状态；应用 stock_lots。其他化学体系需独立具体卡片及来源范围。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：镍锰钴锂离子动力电池包
- 流属性/单位：物品数量 / item
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

#### 输出

##### 产品流

###### 不配备操作人员的货物运输车辆租赁可用服务 (`rental_output`)

必须执行的数量推导：参考产出恰为 1 Item(s)，明确定义为 1 合格 asset*h 的一份服务单元。Q 由 reference_hours 计得服务单元数，排除故障停用。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：不配备操作人员的货物运输车辆租赁可用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

##### 基本流

###### 1,1,1,2-四氟乙烷，排入空气 (`r134a_air`)

必须执行的数量推导：条件性 refrigerant_ledger 中排放的 R134a；回收质量不是排放；应用 elementary_once。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_rental`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_air)
  - 上限：max(H_r134a_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：使用者实际运行及供应方移送 (`p_use`)

#### 输入

##### 产品流

###### 柴油 (`diesel`)

必须执行的数量推导：条件性实际驱动、调位、冷藏或尾气处理供给应用 stock_lots；供应方与使用者数量互斥。燃烧量不同于净供给量。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel)
  - 上限：max(H_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 车用汽油 (`petrol`)

必须执行的数量推导：条件性实际驱动、调位、冷藏或尾气处理供给应用 stock_lots；供应方与使用者数量互斥。燃烧量不同于净供给量。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：车用汽油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_petrol)
  - 上限：max(H_petrol)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 petrol
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 压缩天然气 (`cng`)

必须执行的数量推导：条件性实际驱动、调位、冷藏或尾气处理供给应用 stock_lots；供应方与使用者数量互斥。燃烧量不同于净供给量。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：压缩天然气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cng)
  - 上限：max(H_cng)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cng
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液化天然气 (`lng`)

必须执行的数量推导：条件性实际驱动、调位、冷藏或尾气处理供给应用 stock_lots；供应方与使用者数量互斥。燃烧量不同于净供给量。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：液化天然气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_lng)
  - 上限：max(H_lng)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 lng
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氢燃料 (`hydrogen`)

必须执行的数量推导：条件性实际驱动、调位、冷藏或尾气处理供给应用 stock_lots；供应方与使用者数量互斥。燃烧量不同于净供给量。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：氢燃料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hydrogen)
  - 上限：max(H_hydrogen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hydrogen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 尾气处理用尿素水溶液 (`urea`)

必须执行的数量推导：条件性实际驱动、调位、冷藏或尾气处理供给应用 stock_lots；供应方与使用者数量互斥。燃烧量不同于净供给量。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：尾气处理用尿素水溶液
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`

###### 交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`vehicle_electricity`)

必须执行的数量推导：条件性充电或冷藏电量按有证据的交付电表采集；充电损耗与电池交付能量分列，不以另一效率重复记入电网用电。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_vehicle_electricity)
  - 上限：max(H_vehicle_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 vehicle_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 化石源二氧化碳，排入空气 (`co2`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：化石源二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2)
  - 上限：max(H_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 甲烷，排入空气 (`ch4`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：甲烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ch4)
  - 上限：max(H_ch4)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ch4
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化二氮，排入空气 (`n2o`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：一氧化二氮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_n2o)
  - 上限：max(H_n2o)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 n2o
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化碳，排入空气 (`co`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：一氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co)
  - 上限：max(H_co)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氮氧化物，排入空气 (`nox`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。 本行以 kg NO2 当量计，仅采用一种报告路径。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：氮氧化物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nox)
  - 上限：max(H_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 尾气颗粒物，排入空气 (`pm`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：尾气颗粒物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm)
  - 上限：max(H_pm)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 轮胎磨损颗粒，排入空气 (`tyre_wear`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：轮胎磨损颗粒，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tyre_wear)
  - 上限：max(H_tyre_wear)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 tyre_wear
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制动磨损颗粒，排入空气 (`brake_wear`)

必须执行的数量推导：条件性实测或建模运行的实际直接排放质量；应用 elementary_once，不做供应商展开。碳核算仅使用氧化成 CO2 的碳。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：制动磨损颗粒，排入空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_use`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_brake_wear)
  - 上限：max(H_brake_wear)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 brake_wear
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：废物外运及所拥有的处理 (`p_treatment`)

#### 输入

##### 产品流

###### 已预分离车辆清洗废水的好氧生物处理 (`treat_wastewater`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：已预分离车辆清洗废水的好氧生物处理
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_wastewater)
  - 上限：max(H_treat_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废发动机润滑油再精炼 (`treat_oil`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废发动机润滑油再精炼
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_oil)
  - 上限：max(H_treat_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废旧卡车轮胎机械制粒 (`treat_tyre`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废旧卡车轮胎机械制粒
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_tyre)
  - 上限：max(H_treat_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收 R134a 高温热销毁 (`treat_refrigerant`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：回收 R134a 高温热销毁
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_refrigerant)
  - 上限：max(H_treat_refrigerant)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_refrigerant
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废镍锰钴锂离子动力电池包机械预处理及湿法冶金回收 (`treat_battery`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废镍锰钴锂离子动力电池包机械预处理及湿法冶金回收
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_battery)
  - 上限：max(H_treat_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废载货汽车去污染及机械拆解 (`treat_lorry`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废载货汽车去污染及机械拆解
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_lorry)
  - 上限：max(H_treat_lorry)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_lorry
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废道路货运牵引车去污染及机械拆解 (`treat_tractor`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废道路货运牵引车去污染及机械拆解
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_tractor)
  - 上限：max(H_treat_tractor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_tractor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废半挂车去污染及机械拆解 (`treat_trailer`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废半挂车去污染及机械拆解
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_trailer)
  - 上限：max(H_treat_trailer)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_trailer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废厢式货运车去污染及机械拆解 (`treat_van`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废厢式货运车去污染及机械拆解
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_van)
  - 上限：max(H_treat_van)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废货运多用途机动车去污染及机械拆解 (`treat_utility`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废货运多用途机动车去污染及机械拆解
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_utility)
  - 上限：max(H_treat_utility)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_utility
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃未用 R134a 高温热销毁 (`treat_unused_refrigerant`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废弃未用 R134a 高温热销毁
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_unused_refrigerant)
  - 上限：max(H_treat_unused_refrigerant)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_unused_refrigerant
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含油车辆清洗污泥高温危险废物焚烧 (`treat_wash_sludge`)

必须执行的数量推导：条件性实际处理的原生废物质量须匹配具体命名路线、配置及收据。先按 lifecycle_horizon 归属，再仅应用一次 supplier_reference。供应商范围需列明去污染、内含组件、能源、排放及全部所产残余和后续处理阶段；排除已另记项目。路线或化学体系不匹配时新增具体卡片或披露缺口，不能用本卡选择。待处理外运保持缺口或标识情景，实际到达时替换；不自动回收抵扣。 取得归属后的原生 B，再由 supplier_reference 一次生成最终清单向量。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：含油车辆清洗污泥高温危险废物焚烧
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_wash_sludge)
  - 上限：max(H_treat_wash_sludge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_wash_sludge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 已预分离车辆清洗废水 (`waste_wastewater`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：已预分离车辆清洗废水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wastewater)
  - 上限：max(H_waste_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废发动机润滑油 (`waste_oil`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_oil)
  - 上限：max(H_waste_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废旧卡车轮胎 (`waste_tyre`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废旧卡车轮胎
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tyre)
  - 上限：max(H_waste_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 待处理回收 R134a (`waste_refrigerant`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：待处理回收 R134a
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_refrigerant)
  - 上限：max(H_waste_refrigerant)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_refrigerant
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废镍锰钴锂离子动力电池包 (`waste_battery`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废镍锰钴锂离子动力电池包
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_battery)
  - 上限：max(H_waste_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废载货汽车 (`waste_lorry`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废载货汽车
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lorry)
  - 上限：max(H_waste_lorry)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lorry
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废道路货运牵引车 (`waste_tractor`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废道路货运牵引车
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tractor)
  - 上限：max(H_waste_tractor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tractor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废半挂车 (`waste_trailer`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废半挂车
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_trailer)
  - 上限：max(H_waste_trailer)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_trailer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废厢式货运车 (`waste_van`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废厢式货运车
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_van)
  - 上限：max(H_waste_van)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废货运多用途机动车 (`waste_utility`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：报废货运多用途机动车
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_utility)
  - 上限：max(H_waste_utility)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_utility
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃未用 R134a (`waste_unused_refrigerant`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：废弃未用 R134a
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_unused_refrigerant)
  - 上限：max(H_waste_unused_refrigerant)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_unused_refrigerant
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含油车辆清洗污泥 (`waste_wash_sludge`)

必须执行的数量推导：条件性 waste_ledger 中实际称重外运；质量平衡仅核对，不再次调整实测外运。外运不是处理证明。 以外运量/Q 报告废物台账；下游展开仅有一个处理所有者。

原始采集及归一化条件：每参考流


仅按该交换的实际过程边界及互斥记账所有者记录。

- 选定流：含油车辆清洗污泥
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：前景记录 (`foreground_record`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：采集记录 (`collected_record`)
- 采集协议：`cp_treatment`
- 来源：`ec-vehicle-lca-2020`; `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_wash_sludge)
  - 上限：max(H_waste_wash_sludge)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_wash_sludge
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

处理卡片为条件性具体路线，不是可互换的技术选择器。NMC 电池卡仅适用于有据的该化学体系及电池包边界；其他锂电化学体系、铅酸电池及实际替代的油、轮胎、废水、车辆路线需新增具体卡片或披露缺口，但不缩小租赁类别。整车拆解应记录电池包、流体及轮胎是否仍包含于供应商整车质量和范围；移除并另有处理归属时，应从原范围扣去相应组件并各展开一次。供应商须闭合质量平衡至回收产品、排放、处理残余及实际下游残余处理。未内含的污泥、油、电解液、烟气净化残余或其他实际残余需独立化学或实物具体卡片及处理收据，不能假定首道处理使残余消失。供应商内含残余处理不再记账。

## 7. 分配与共产品处理

优先细分车辆、合同、维护任务及旅程直接数据。shared_pool 仅适用于真正共享的原生池：B_target = B_pool*d_target/D，D 为全部互斥受益方驱动之和，包括失败工作、其他服务及闲置能力。直接或已归属 B 跳过此份额。B_pool=0 时跳过除法；正池要求驱动已知、有限、非负，D>0 且 0<=d_target<=D；未知池不能归零。租金、押金、车辆价值、额定载荷及发票总额不是通用实物分配驱动。驱动应匹配机制，对有争议替代方案保留敏感性分析（ghg-product-2011）。

capital_phase 使用原生数量，绝不对环境向量求逆。N0>0 为实测原始资产数量，采用与供应商相容的原生单位；r_p 为阶段 p 开始时无量纲的原始剩余份额。共同冻结 r_p 及有据的剩余能力 C_p。r_p = 1 − 全部既往原生等价记账之和/N0，且0<=r_p<=1。采集最终受益方有限非负原始驱动 d_j，记 B_j=N0*r_p*d_j/C_p，单位保持原生资产单位；C_p 必须正且有限，互斥的受益方、闲置及失败驱动总和不超过 C_p。所有可归属闲置能力具有一个最终受益方。新阶段前，从 r_p 扣除当前阶段每项 B_j/N0，并共同冻结新残余份额及剩余能力；或版本化重述相关数据集。不能将任意供应商向量返转为 B。原生 B 仅输入 supplier_reference 一次；继承的已展开向量走互斥继承路径。制造残余的报废责任按 lifecycle_horizon 在终身受益方间核对，不丢弃也不自动全记最后一期。

独立半挂车、牵引车和兼容组合的参考对象不同。组合中各部件负荷仅分配一次给组合产出；同一区间不得另加独立可用产出。附带保险或保修采购作为有定义参考及新增原子卡片的实际服务评估，不能记为保险车辆价值或重复替换车辆。报废供应商分配及抵扣须有公开一致方法和供应商证据；不得自动给予转售或回收抵扣。

对可归属且维持的闲置车队，d_target 在同一冻结阶段驱动中纳入有据的保留能力贡献及已占用使用；每个小时或能力部分仅有一个最终受益方。另行披露不可归属闲置的关闭台账，保留其完整负荷，不生成零产出强度。声明全车队服务结果时不得丢弃闲置负荷。

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_fleet | p_fleet | 资本品 | 原始资产及阶段能力台账 | 资产标识；原始原生 N0 及单位；供应商 R 及向量范围；寿命起点；阶段标识；全部既往原生 B 记账；剩余无量纲份额；冻结剩余能力；原始经过时间或实测磨损；闲置、停用及其他受益方；报废 | 核对采购、序列及配置记录与原始供应商数据集及有日期的能力修订审批；先采集原始驱动区间再求份额。 交付前必须执行的推导及核对：capital_phase；保留原始原生 N0 及供应商分母；按终身责任核对报废残余，不能仅归报废当期Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | item; h; km; kg | 逐事件及完整报告窗口 | 完整窗口、期初期末存量及相关资产寿命阶段 | 车队及资本品提供 | 每参考流 | 序列台账；供应商边界；阶段核对；有限能力证据 |
| cp_rental | p_rental | 租赁及维护 | 合同可用性及维护记录 | 参考对象标识；部件标识；UTC 起止；时区；停用；验收就绪；窗口；取消；维持的保留；电表；化学品及水数量；清洗及维修事件；轮胎及润滑油批次；R134a 的U、E、R期初接收期末；配对转移标识；带液设备转入转出；子批质量及既往记账状态；分列空气和非排放损失及废弃；责任；共享原始驱动 | 合并同对象区间并核对交付、归还及维护日志；采集电表及存货批次；核查供应商清洗、维修范围；可归属时取得用户取还车出行证据。 交付前必须执行的推导及核对：reference_hours；stock_lots；refrigerant_ledger；仅对共享原生量应用 shared_pool 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | s; asset*h; Item(s); MJ; kg; item; wash; repair; vehicle*km | 逐事件及完整报告窗口 | 完整窗口、期初期末存量及相关资产寿命阶段 | 租赁可用性及维护 | 每参考流 | 合同；交接状态；停用证据；校准；存货记账历史；收据 |
| cp_use | p_use | 运行 | 匹配车辆的实际能源及使用记录 | 车辆及部件标识；使用者或供应方责任；里程起止；旅程目的；距离；实载载荷；空载区间；冷藏小时；充电表；燃料期初、接收、退回、期末；损失；燃烧量；记账历史；排放方法；氧化碳；CH4、CO 及其他碳；捕集 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 NO、NO2 的分项质量或 NOx 汇总量、原始报告基准、单位、覆盖区间及换算证据。 | 将用户燃料、电表及车联网记录匹配同一车辆窗口；分列交付、归还、调位、客户驾驶及冷藏；不可得时采用单独标识且有据的情景并披露缺口。 交付前必须执行的推导及核对：usage_dimensions；stock_lots；carbon_balance；elementary_once；不重复供应方与使用者归属 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 按来源核对各股净排放与同边界总量。 NOx 按 NO2 当量质量报告。仅对相同边界的 NO 和 NO2，千克 NO2 当量 = 千克 NO × 46/30 + 千克 NO2；若原始 NOx 以氮质量给出，则乘 46/14。比值来自名义摩尔质量。已按 NO2 当量报告的量直接采用，排除 N2O。 | km; t; t*km; h; kg; MJ | 逐事件及完整报告窗口 | 完整窗口、期初期末存量及相关资产寿命阶段 | 使用者实际运行及供应方移送 | 每参考流 | 里程核对；载荷记录；能源收据；因子推导及碳平衡 |
| cp_treatment | p_treatment | 废物及处理 | 分废物流外运及处理记录 | 废物流及资产标识；结果时间范围；终身义务标识及受益方驱动；既往预测及实际记账；化学体系；具体处理路线；供应商残余及后续处理边界；产生量；期初储存；实测外运；期末储存；实际处理量；处理日期及路线；供应商 R；接收及处理收据；情景替换标识；已内含处理 | 分别称量外运、产生及处理；核对转运、接收及处理单据，每批指定一个下游展开所有者。 交付前必须执行的推导及核对：waste_ledger；lifecycle_horizon；supplier_reference 仅用于所拥有的实际处理或独立替换情景 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件及完整报告窗口 | 完整窗口、期初期末存量及相关资产寿命阶段 | 废物外运及所拥有的处理 | 每参考流 | 称重单；联单；处理证明；归属及范围矩阵 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| reference_hours | rental_output | H = 各参考对象合格区间并集截取于窗口后的秒数之和/3600（asset*h）；Q=H/(1 asset*h/Item(s))；一个组合仅计一次；Q>0 且有限；未知或零 Q 阻止归一化。 | cp_rental; 区间; 窗口 | Q Item(s) | ghg-product-2011; ec-vehicle-lca-2020 |
| shared_pool | 所有清单行 | 仅对共享原生 B 使用 B_target = B_pool*d_target/sum d_all；零池及直接 B 跳过；分母包括全部受益方、闲置及失败，且正且有限。 | cp_fleet; cp_rental; cp_use; cp_treatment; 原生池; 驱动 | 归属后原生 B | ghg-product-2011; ec-vehicle-lca-2020 |
| capital_phase | asset_lorry; asset_tractor; asset_trailer; asset_van; asset_utility; asset_depot; asset_charger; asset_computer | N0>0 为原始原生数量；共同冻结 r_p=1−sum 既往 B/N0 及正且有限的 C_p，0<=r_p<=1。B_j=N0*r_p*d_j/C_p；全部原始 d_j 有限非负且 sum d_j<=C_p。新阶段 r_next=r_p−sum 当前阶段 B_j/N0，同时冻结 C_next。B_j 仅经 supplier_reference 展开一次；不对 V 求逆也不将 I 返作 B。 | cp_fleet; 原始原生 N0; 阶段份额; 原始驱动; 能力 | B 原始资产等价量 | ghg-product-2011; ec-vehicle-lca-2020 |
| stock_lots | wash_water; wash_sodium_carbonate; tyre; lubricant; diesel; petrol; cng; lng; hydrogen; urea; replacement_nmc_pack | 期初+接收=使用+不可逆未使用损失+未使用退回+期末+转出−转入（同一边界配对）。供给 B 仅记此前未记账子批的消耗或不可逆损失质量；已记账期初批及内部转移保留历史而非新制造。净接收扣除未使用退回仅一次，不再抵扣。燃烧量不含泄漏、废物及期末存量。 | cp_rental; cp_use; 子批质量; 既往记账 | B 原生供给; 独立燃烧质量 | ghg-product-2011; ec-vehicle-lca-2020 |
| refrigerant_ledger | r134a_supply; r134a_air; waste_refrigerant; treat_refrigerant; waste_unused_refrigerant; treat_unused_refrigerant | 使用三个质量边界：U 未用外部库存、E 在用设备、R 回收储存。U期初+外部接收+配对U转入=U期末+U向E充注+未用退回+配对U转出+U空气排放+U非排放不可逆损失或废弃。E期初+直接外部充注+U向E充注+R向E充注+带液设备转入=E期末+E向R回收+E空气排放+E非排放处置+带液设备转出。R期初+E向R回收+外部回收物接收+配对R转入=R期末+R向E充注+R实际外运+配对R转出+R空气排放+R非排放损失。内部配对携带子批身份及既往上游记账，不是新制造或空气排放。供给 B 仅记可归属且此前未记账子批的直接充注、消耗或不可逆损失及废弃，包括未用损失；部分未用存货保持未记账，未用退回只扣一次。此前已记账的回收物不是新原生供给。实际外购再生处理须有另行限定范围的具体卡片。空气排放仅按证据取 U、E、R 三者之和；非排放外运进入 waste_ledger，实际处理与待处理分列。无法解释的残余是缺口，不能推定排放。 | cp_rental; U E R 子批台账; 既往记账; 配对转移; 空气及处置证据 | B 外部供给; 直接排放 kg | ghg-product-2011; ec-vehicle-lca-2020 |
| carbon_balance | diesel; petrol; cng; lng; urea; co2; ch4; co | 实际氧化成 CO2 的碳给出 CO2_before_capture=kgC_CO2*44/12；独立核对燃料碳至 CO2、CH4、CO、其他碳、残余及捕集。捕集若以 kgC 表达，先乘44/12再扣 kgCO2；实测净尾气不再次扣捕集。完全氧化需证据，不得默默同时添加其他含碳尾气。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_use; 实际氧化碳; 实测尾气; 捕集 | 按物质区分直接排放 kg | ghg-product-2011; ec-vehicle-lca-2020 |
| waste_ledger | waste_wastewater; treat_wastewater; waste_oil; treat_oil; waste_tyre; treat_tyre; waste_refrigerant; treat_refrigerant; waste_battery; treat_battery; waste_lorry; treat_lorry; waste_tractor; treat_tractor; waste_trailer; treat_trailer; waste_van; treat_van; waste_utility; treat_utility; waste_unused_refrigerant; treat_unused_refrigerant; waste_wash_sludge; treat_wash_sludge | 同一废物边界：产生量=外运+期末储存−期初储存−转入+转出。实测外运为主，不再以该平衡再次调整。T_actual 来自处理证明而非外运。待处理质量保留明确缺口或情景；lifecycle_horizon 归属终身义务责任。实际替换对应情景，不与之叠加。 | cp_treatment; 外运; 储存; 处理 | 外运台账; 实际处理 B | ghg-product-2011; ec-vehicle-lca-2020 |
| supplier_reference | asset_lorry; asset_tractor; asset_trailer; asset_van; asset_utility; asset_depot; asset_charger; asset_computer; depot_electricity; wash_water; wash_sodium_carbonate; cleaning_service; delivery_service; repair_service; tyre; lubricant; r134a_supply; diesel; petrol; cng; lng; hydrogen; urea; vehicle_electricity; treat_wastewater; treat_oil; treat_tyre; treat_refrigerant; treat_battery; treat_lorry; treat_tractor; treat_trailer; treat_van; treat_utility; treat_unused_refrigerant; treat_wash_sludge; replacement_nmc_pack | 换算及互斥归属后 I_i=(B_i/R_i)*V_i/Q；R_i>0、有限且与 B_i 单位相容，V_i 为原始 R_i 的供应向量。完整资产向量保留原始完整资产规模。不再归一化或重复份额。 | 原生 B; 供应商 R; 供应商 V; Q | 每份申明服务单元（1 asset*h）的最终向量 I_i | ghg-product-2011; ec-vehicle-lca-2020 |
| elementary_once | co2; ch4; n2o; co; nox; pm; tyre_wear; brake_wear; r134a_air | I_e=E_e/Q，其中直接基本流质量 E_e 已归属一次；不得附加产品供应商展开。 | cp_rental; cp_use; 归属 E; Q | 归一化直接基本流 I_e | ghg-product-2011; ec-vehicle-lca-2020 |
| inventory_sum | 所有清单行 | I_total = 互斥外购产品展开之和+所拥有实际处理展开之和+直接 E/Q 之和+继承的已展开归一化向量。每个继承向量保留参考及窗口映射，不再供应商展开；仅尚未归一化时归一化一次。排除参考产出；废物外运台账不是第二次处理展开；待处理情景保留标识且可被替换。仅汇总一个申明时间范围；已完成或前瞻全生命周期总量须满足 lifecycle_horizon 完整性，实际报废在各匹配 Q 之前归属终身受益方，不能仅归报废窗口。 | cp_fleet; cp_rental; cp_use; cp_treatment; I_i; I_e; 继承向量 | 每份申明服务单元（1 asset*h）的 I_total | ghg-product-2011; ec-vehicle-lca-2020 |
| lifecycle_horizon | 所有清单行 | 观测期间、已完成全寿命和前瞻全寿命结果保持区分。终身报废或更换义务原生量 T，采用冻结终身责任 w_j=d_life,j/D_life，D_life 为全部互斥实际或有据预测受益方、闲置及失败驱动之和，D_life>0 且有限、0<=w_j<=1、sum w_j=1；B_j=T*w_j。终身驱动及处理台账保留全部既往阶段记账，不再应用制造份额。本规则仅产出原生 B_j 及匹配受益方 Q_j 映射；仅 supplier_reference 执行一次 B_j/R*V/Q_j 并产出向量。本规则不产出向量，也不重新应用制造份额。期间结果仅纳入目标窗口受益方份额；既往窗口受益方通过版本化核对，不能借用当前 Q。不自动仅归给报废当期 Q。当前无产出的责任保持未归一化义务台账，直至有据匹配受益方。预测与随后实际共用同一义务标识：用实际替换并重述既往预测记账，或以版本化实际减预测差额校正并核对终身受益方；不能两者叠加。完整生命周期要求全部重要义务有支持且最终残余责任关闭。 | cp_fleet; cp_rental; cp_treatment; 时间范围; 终身驱动; 义务标识; 既往实际及预测记账 | 各时间范围原生 B 及 Q 映射 | ghg-product-2011; ec-vehicle-lca-2020 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

以下为合成检查，并非观测值：重叠 [0,3 h)、[2,5 h) 扣停用[3,3.5 h)，H=4.5 asset*h、Q=4.5 Item(s)。90 MJ 共享池原始目标18、其他27、闲置15 h，B=27 MJ，即6 MJ/Item(s)。资本 N0=3 item，既往 B=0.9 item，r=0.7；冻结 C=18+12+30=60 h，目标 B=0.63、其他0.42 item。新 r=0.7−(0.63+0.42)/3=0.35，C_next=8+6+6=20 h，目标 B=0.42 item。供应商 R=2 item、V=100环境单位、Q=4.5 Item(s)，最终 I=(0.42/2)*100/4.5=4.6667单位/Item(s)，仅一次。不对向量求逆。制冷剂U未记账期初10+接收4=充注6+空气损失0.25+非排放溢失0.75+废弃0.5+未用退回1+期末5.5 kg；新供给 B=7.5 kg，而非14。E已记账期初8+U充注6+R充注2=期末12+回收3+空气1 kg。R已记账期初4+回收3=充注2+处理外运1+期末4 kg；回收充注2不是新制造。空气总1.25、非排放未用处置1.25及回收外运1分别保留。终身实际报废 T=24 kg，原始受益方驱动12、18、闲置6 h，权重1/3、1/2、1/6，B=8、12、4 kg。首受益方 Q=2 Item(s)、R=4 kg、V=20单位，I=20单位/Item(s)，不能把24 kg仅除报废当期Q。预测 T=21 时份额7、10.5、3.5 kg；实际应替换它，或同义务标识仅校正差额1、1.5、0.5 kg。实测废物外运7 kg，产生8及库存增加1，外运仍7；实际处理5，剩2待处理。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_scope | 全部类别及各分层 | 覆盖全部叶级功能或披露未获支持分层；无虚构厢式车阈值；明确组合及不重复产出 | 分类设计证据；兼容性及合同矩阵 |
| dq_denominator | rental_output | Q 已知、正且有限，反映实际维持可用性；停用、取消、闲置及截取可审计 | 时间戳并集及验收记录 |
| dq_inventory | 每行 | 发生或未发生、具体身份、原生数量、单一所有者及供应商范围；补实际未列原子流 | 电表；存货、燃料、制冷剂、碳及废物平衡；供应商参考 |
| dq_lifecycle | p_fleet; p_treatment | 保存资本负荷及能力阶段守恒；预测报废与实际处理分列；不自动回收抵扣 | 阶段残余台账及处理证明 |
| dq_use | p_use | 无论付款方均保留使用者实物活动；不可得观测保留标识情景或缺口而非零 | 匹配使用者、操作方记录及敏感性披露 |
| dq_identity | 全部 UUID 字段 | 未决身份阻止最终互操作身份声称；需正式对象及完整参考链 | 原始对象及收据完整性核验 |

## 9. 校验规则

拒绝 Q 未知或非正、区间或组合重复、参考分层不兼容、实际流未识别、责任缺失、驱动负或无界、供应商阶段重复、碳、制冷剂或存货不平衡、无依据零值或截断的数据包。记录已执行、跳过及未决发现；有限检查器 manual_review 不是方法批准。核查双语解析章节及字段，不能仅比标识。每个 cp_* 引用必须解析至所属过程的协议。

缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。

拒绝将 NOx 总量与同一排放的分项相加。物种组成或质量口径不明且无法换算时保留缺口。

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 必须标识观测期间、已完成全寿命或前瞻全寿命时间范围的归因型货运车辆租赁清单 |
| downstream_use | secondary_dataset; background_dataset；保留申明时间范围及实际或预测标识 |
| allowed_use | 申明配置及可用性分层，披露实际及使用情景边界 |
| excluded_use | 配驾驶员货运服务；金融；自动吨公里转换；无条件跨车队比较；仅凭观测期间数据声称完整生命周期 |
| required_metadata | 全部参考限定信息；原始资产及供应商 R；结果时间范围；归属、阶段及终身义务记账历史；Q 及窗口；使用及具体处理、化学体系与残余路线 |
| required_quality_disclosure | 来源、地域、时间代表性，未决身份、缺失使用者活动、情景范围、排除、不确定性及审查状态 |
| update_trigger | 新增配置或动力；使用及责任改变；能力或寿命修订；实际处理替换情景；供应商或身份修正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD CPC Version 3.0 explanatory notes, 30 June2025; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | PDF396–398：第73类租期及金融规则、7311上位和73112纳入及排除；相邻73111重叠 |
| ec-vehicle-lca-2020 | literature | European Commission, Ricardo/ifeu/E4tech, Determining the environmental impacts of conventional and alternatively fuelled vehicles through LCA, Final report issue3,13July2020; https://climate.ec.europa.eu/document/download/799b37ba-7d91-484a-97e2-f0cb36dd57f0_en?filename=2020_study_main_report_en.pdf | PDF69–72、302–305（印刷26–29、259–262），图A35：有界生命周期阶段及规模、功能、载荷区分；不采用租赁参考、默认数值、设施排除或抵扣 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | PDF29–31、33、38、44、64–65：功能、数量、期间、服务参考、生命周期披露及分配层级；仅温室气体范围，不提供租赁系数或全影响认证 |
