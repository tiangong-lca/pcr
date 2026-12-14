---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-machinery-and-equipment-without-operator-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 未另分类的其他机器设备不配操作员的经营租赁服务

## 1. 范围与适用性

本跨品牌类别涵盖不配操作员的其他工业商用机器设备经营租赁，无论是否电动，但不包括相邻设备类别。保留发动机及涡轮机、机床、采矿油田设备、起重搬运设备、投币赌博机、展览材料、专业科学测量控制仪器、住宿办公集装箱及其他工业商用设备。不同功能须分层；发电机、天平与可居住集装箱的一小时不具有可替代性。unsd-cpc3-2025 仅确立分类。每个具体数据集选择一种兼容职责分层，完整声明性能、资产及运行责任。十项资本卡是有条件的具体候选，并非穷尽目录或经验默认值。真实存在但未列出的设备、材料、残余和处理须增设原子卡并补证；不能因未列出而视为不存在。

排除金融租赁、配操作员的设备、个人家用物品、农业设备（73121）、包括施工临时工棚的建筑土木设备（73122）、非计算机办公机器及家具（73123）、计算机（73124）、电信设备（73125）及联运货运集装箱（73117）；住宿办公集装箱仍在本类。施工工棚与集装箱用途或混合合同不明时，须基于实际功能和合同职责作语义审核；外观、租期及品牌不决定分类。独立供应功能拆开，同时不重复共享负荷。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-other-machinery-and-equipment-without-operator-n-e-c |
| classification_refs | CPC 3.0 73129 |
| covered_products | 范围所列全部工业商用功能分层，包括非电动设备 |
| excluded_products | 排除金融租赁、配操作员的设备、个人家用物品、农业设备（73121）、包括施工临时工棚的建筑土木设备（73122）、非计算机办公机器及家具（73123）、计算机（73124）、电信设备（73125）及联运货运集装箱（73117）；住宿办公集装箱仍在本类。施工工棚与集装箱用途或混合合同不明时，须基于实际功能和合同职责作语义审核；外观、租期及品牌不决定分类。独立供应功能拆开，同时不重复共享负荷。 |
| representative_product | 按跨品牌功能性能限定的不配操作员设备职责；不以单一型号代表全类 |
| production_route | 自有机群或外购兼容职责；部署、维持待用、运行、维修、返还及按归属生命周期阶段退役 |
| market_state | 具有实物设备的经营租赁服务；待独立审核的候选方法 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 不配操作员的一项功能合格工业设备职责位，持续满足合同可用性 |
| How much | 一项服务明确等于一个合格职责位持续履行1个实际经过小时 |
| How well | 声明功能、能力、精度安全环境及可用验收；未使用但合格的区间仍维持合同职责 |
| How long or cycle | 本服务定义1 h=3600实际经过秒；用实际截取区间，不以计费天或工作小时替代 |
| reference_flow_link | rental_duty |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 具有明确限定条件的其他工业设备一小时已履行出租职责 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能分层; 实际设备配置及序列号; 性能能力及质量; 承诺独立职责位; 实际验收及替换覆盖; 观察时间戳及日历约定; 自有及外购职责片段; 客户及出租方运行责任; 供应方数据集边界及参考; 已完成或前瞻生命周期及原始资产剩余阶段; 实际废物处理技术及残余所有者 |

计数支持不能验证未解决的参考服务 UUID，也不意味件数和时间的物理等价。所著服务定义和 cp_duty 显式把经过秒换成小时，再换为本服务项。参考数量及每行最终值均使用同一 Q。限定信息缺失则具体数据包不完整。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_items | 参考产品 | 物品数量 | Item(s) | Q=已履行秒数/(3600 s/h)/(1 h/服务项)；使用 fulfilled_duty 和 cp_duty。一服务项是所声明的一小时职责，不是一台机器或一笔货币交易。 |
| typed_units | 所有清单行 | 各行本征属性 | 各行本征单位 | 原始换算、互斥归属本征 B、除 Q 归一化及供应展开是顺序阶段。Item(s)、h、kg、MJ、t km、vehicle km 不得默认为等价。不虚构资产质量或寿命。 |

## 5. 系统边界

出租功能是持续提供合格实物资产的使用条件。纳入资产购置制造及退役责任、部署、待用、校准、存储和闲置能力、维修翻新、维护、应归属运行及必要的增量参与者活动。无论谁付费，均纳入职责所需工作、待机、充电和暖通能源及排放，并指明采集所有者、仪表和下游接口。不能因燃料由客户提供而视其为零。单独识别客户生产系统：矿石、工件、生产进料、独立制造产出、赌博投注及奖金、参展者消费和无关办公业务都不是出租参考产出，也不自动分给租赁。当进料同时为服务耗材（如冷却液），或设备造成的损失和排放不可分时，应明确测量并分配责任运行片段，披露排除项并保留关联客户过程清单；因果未解决即为缺口。下游导入本租赁清单时，必须抑制已经纳入的相同运行、资本和处理；也可发布明确命名的出租核心部分边界加独立兼容使用情景，但不能把部分结果称为完整出租系统生命周期。

声明观察期间清单、资产已完成全寿命或前瞻全生命周期。期间观察本身不是全寿命。未来维护、替换、退役和实际处理义务须有发生时间、本征数量、受益能力证据，或明确情景和缺口；每项生命周期义务先在所有负责职责、其他用途及闲置能力之间分配，再匹配 Q。不能把全部退役负荷放入最后报告期。后续寿命及剩余责任转移需有证据，不照搬 era-equipment-2019 的首任所有者截止。用版本化重述或差额以实际替换情景，不同时相加。仅碳方法来源不能确立全部环境影响清单完整性。

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原始设备配置及供应参考、所有权、带入剩余负荷、职责承诺、期初库存及既有过账 |
| starting_condition_role | 可审计服务起始事实，不是省略上游资产或历史未过账义务的许可 |
| product_classification_scope | 按限定功能分层的完整73129类别；语义审核后排除相邻类别 |
| recursive_input_rule | 同类外购职责是一个本征外购服务投入，须有兼容供应参考及覆盖；不递归重复其机群、运行或处理 |
| upstream_dataset_requirement | 原始完整设备或具体组件建筑数据集须具原尺寸、参考量、生命周期阶段、化学、地域、技术、分配及边界；披露缺失覆盖 |
| disclosure | 自有外购片段、服务核心及客户使用接口、运行负荷、共享闲置失败能力、未来义务、残余和全部证据缺口；来源方法侧重碳，不证明完整LCA |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_duty | 合同功能职责与外购转租 | required | 所有已履行职责单位 | 互斥生命周期所有者 | 本征 B 后按 Q 服务项 |
| p_capital | 自有设备生命周期能力 | conditional | 分配自有出租资产或配套资本 | 互斥生命周期所有者 | 本征 B 后按 Q 服务项 |
| p_logistics | 交付、返还与调拨 | conditional | 服务造成的实际资产、参与者或废物移动 | 互斥生命周期所有者 | 本征 B 后按 Q 服务项 |
| p_operation | 设备能源与满足条件的运行 | conditional | 承诺职责内的出租设备运行，包括客户提供的运行投入 | 互斥生命周期所有者 | 本征 B 后按 Q 服务项 |
| p_maintenance | 待用、校准、维修与翻新 | conditional | 出租服务的待用及终生义务 | 互斥生命周期所有者 | 本征 B 后按 Q 服务项 |
| p_end | 退役与实际废物处理 | conditional | 已外运废物或应分配的终生处理义务 | 互斥生命周期所有者 | 本征 B 后按 Q 服务项 |

### 过程：合同功能职责与外购转租 (`p_duty`)

#### 输入

##### 产品流

###### 外购的具有明确限定条件的其他工业设备一小时出租职责 (`subrental_duty`)

必须执行的数量推导：使用 cp_subrent 及 native_attribution 采集换算具体本征量，仅一次归属 B。使用 purchased_duty；不再作资本阶段分配。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


外购职责片段须匹配功能、性能和时长；同一片段不再分配自有资产制造.

- 选定流: 外购的具有明确限定条件的其他工业设备一小时出租职责
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_subrent`
- 来源: `ghg-product-2011`

#### 输出

##### 产品流

###### 具有明确限定条件的其他工业设备一小时已履行出租职责 (`rental_duty`)

必须执行的数量推导：每个限定参考服务项产出1 Item(s)；经 fulfilled_duty 和 cp_duty 得到观察本征产出 Q。排除于 typed_final_inventory；不供应方展开。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


仅参考产出；不作供应方环境清单展开.

- 选定流: 具有明确限定条件的其他工业设备一小时已履行出租职责
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_duty`
- 来源: `ghg-product-2011`

### 过程：自有设备生命周期能力 (`p_capital`)

#### 输入

##### 产品流

###### 柴油发动机发电机组 (`diesel_generator`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


发动机与发电分层；实际额定功率、负荷周期及排放技术；CE来源仅支持样本发电机的有限生命周期能源背景，不支持本阶段方程、数量或寿命.

- 选定流: 柴油发动机发电机组
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`; `era-equipment-2019`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_generator)
  - 上限：max(H_diesel_generator)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_generator
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 工业天然气轮机 (`gas_turbine`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


涡轮机分层；实际燃料组成、功率与尾气控制.

- 选定流: 工业天然气轮机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gas_turbine)
  - 上限：max(H_gas_turbine)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 gas_turbine
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 数控金属加工车床 (`cnc_lathe`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


机床分层；加工范围、精度、主轴及冷却液系统.

- 选定流: 数控金属加工车床
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 油田钻机 (`drilling_rig`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


采矿油田分层；钻进能力、动力、附件及实际压力系统.

- 选定流: 油田钻机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_drilling_rig)
  - 上限：max(H_drilling_rig)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 drilling_rig
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铅酸蓄电池电动叉车 (`electric_forklift`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


起重搬运分层；载荷、提升高度、牵引电池化学体系及充电系统.

- 选定流: 铅酸蓄电池电动叉车
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 投币式电子赌博机 (`gambling_machine`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


投币赌博机分层；实际显示、运算和硬币处理配置.

- 选定流: 投币式电子赌博机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 可重复使用的铝制展览展示板 (`exhibition_panel`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


展览材料分层；板材尺寸、表面、连接件及防火安全性能.

- 选定流: 可重复使用的铝制展览展示板
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 专业电子精密天平 (`measurement_balance`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


专业科学测量控制分层；量程、不确定度、校准及环境.

- 选定流: 专业电子精密天平
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`

###### 配备设施的钢制办公住宿集装箱 (`office_container`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


住宿办公集装箱分层；原始尺寸、可用建筑面积、保温、暖通及内部配置；RICS仅作本集装箱实物建筑资产阶段背景，不支持通用分配方程.

- 选定流: 配备设施的钢制办公住宿集装箱
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`; `rics-wlc-2024`

###### 工业螺杆式空气压缩机 (`air_compressor`)

必须执行的数量推导：按 cp_capital 和 capital_phase：原始资产本征 B=N0*f*d/C。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。R 指完整原始资产及原尺寸；不再施加职责或行程份额。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


其他工业商用分层；压力、流量、功率、润滑油系统及空气处理.

- 选定流: 工业螺杆式空气压缩机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_air_compressor)
  - 上限：max(H_air_compressor)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 air_compressor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：交付、返还与调拨 (`p_logistics`)

#### 输入

##### 产品流

###### 卡车运输出租设备的公路货运 (`loaded_freight`)

必须执行的数量推导：使用 cp_logistics 及 native_attribution 采集换算具体本征量，仅一次归属 B。使用 transport_native 并核对供应边界。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


未被供应方包含的载货质量距离；实际载荷及行程分配.

- 选定流: 卡车运输出租设备的公路货运
- 流属性/单位: 货物运输（质量*距离） / t km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_logistics`
- 来源: `ghg-product-2011`; `era-equipment-2019`

###### 设备交付卡车空驶 (`empty_truck`)

必须执行的数量推导：使用 cp_logistics 及 native_attribution 采集换算具体本征量，仅一次归属 B。使用 transport_native 并核对供应边界。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


载货供应方服务未包含的实际正距离空驶；须匹配车辆距离数据集.

- 选定流: 设备交付卡车空驶
- 流属性/单位: 车辆距离 / vehicle km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_logistics`
- 来源: `ghg-product-2011`; `era-equipment-2019`

### 过程：设备能源与满足条件的运行 (`p_operation`)

#### 输入

##### 产品流

###### 交流电 (`operation_electricity`)

必须执行的数量推导：使用 cp_operation 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


计量工作、待机以及履行职责所需暖通或充电用电；客户与出租方仪表核对.

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_operation_electricity)
  - 上限：max(H_operation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 operation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 化石柴油 (`diesel_supply`)

必须执行的数量推导：使用 cp_fuel 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际柴油发动机路线；上游供应和直接尾气分开.

- 选定流: 化石柴油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_fuel`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_supply)
  - 上限：max(H_diesel_supply)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_supply
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 管道天然气 (`gas_supply`)

必须执行的数量推导：使用 cp_fuel 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际涡轮机或其他燃气设备路线；测量组成，不与柴油等同.

- 选定流: 管道天然气
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_fuel`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gas_supply)
  - 上限：max(H_gas_supply)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 gas_supply
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 饮用自来水 (`water_supply`)

必须执行的数量推导：使用 cp_operation 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


办公住宿或设备职责实际所需卫生或冷却用水；排除无关的入住者生产活动.

- 选定流: 饮用自来水
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_supply)
  - 上限：max(H_water_supply)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_supply
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 住宿集装箱生活卫生废水 (`domestic_wastewater`)

必须执行的数量推导：使用 cp_waste_operation：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


出租职责所需用水产生的实际湿生活污水；生产工艺废水须按具体化学组成另设卡片.

- 选定流: 住宿集装箱生活卫生废水
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_operation：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_operation`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_domestic_wastewater)
  - 上限：max(H_domestic_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 domestic_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 排入空气的化石二氧化碳 (`co2_air`)

必须执行的数量推导：通过 cp_fuel 采集互斥直接基本流本征 kg；共享时仅一次 native_attribution 得 E。typed_final_inventory 仅一次 E/Q，不供应展开；去除供应方已包含释放。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


仅直接化石燃烧尾气；独立核对氧化为二氧化碳的碳及捕集碳.

- 选定流: 排入空气的化石二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_fuel`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2_air)
  - 上限：max(H_co2_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的甲烷 (`ch4_air`)

必须执行的数量推导：通过 cp_fuel 采集互斥直接基本流本征 kg；共享时仅一次 native_attribution 得 E。typed_final_inventory 仅一次 E/Q，不供应展开；去除供应方已包含释放。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际测量或有证据的未燃甲烷，包括燃气系统损失.

- 选定流: 排入空气的甲烷
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_fuel`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ch4_air)
  - 上限：max(H_ch4_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ch4_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排入空气的氮氧化物 (`nox_air`)

必须执行的数量推导：通过 cp_fuel 采集互斥直接基本流本征 kg；共享时仅一次 native_attribution 得 E。typed_final_inventory 仅一次 E/Q，不供应展开；去除供应方已包含释放。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际发动机或涡轮机尾气；声明与选定流一致的物种及报告基准.

- 选定流: 排入空气的氮氧化物
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_fuel`
- 来源: `ghg-product-2011`

### 过程：待用、校准、维修与翻新 (`p_maintenance`)

#### 输入

##### 产品流

###### 矿物润滑油 (`lubricant_supply`)

必须执行的数量推导：使用 cp_materials 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际特定牌号发动机、液压或压缩机润滑油；其他牌号另设卡片.

- 选定流: 矿物润滑油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`

###### 矿物油金属加工乳化液 (`cutting_emulsion_supply`)

必须执行的数量推导：使用 cp_materials 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际机床冷却液及其浓度；明确已配液与浓缩液的实测换算.

- 选定流: 矿物油金属加工乳化液
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`

###### 碳化钨切削刀片 (`carbide_insert`)

必须执行的数量推导：使用 cp_materials 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际出租职责包含的刀具；声明钴粘结相和牌号.

- 选定流: 碳化钨切削刀片
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`

###### 富液式铅酸牵引蓄电池 (`lead_battery_supply`)

必须执行的数量推导：使用 cp_materials 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


特定铅酸叉车的替换电池；固定电池包、电解液及外壳边界；替代化学体系须另建链条.

- 选定流: 富液式铅酸牵引蓄电池
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_materials`
- 来源: `ghg-product-2011`

###### HFC-134a 制冷剂 (`r134a_supply`)

必须执行的数量推导：使用 cp_refrigerant 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


仅实际 R134a 办公集装箱暖通或工业冷却回路；其他制冷剂须有具体卡片.

- 选定流: HFC-134a 制冷剂
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_refrigerant`
- 来源: `ghg-product-2011`

###### 交流电 (`readiness_electricity`)

必须执行的数量推导：使用 cp_readiness 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


计量场站待用、维修、校准及存储用电，且未被设备或服务数据集包含.

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ; 单位组 `93a60a57-a3c8-11da-a746-0800200c9a66`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_readiness`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_readiness_electricity)
  - 上限：max(H_readiness_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 readiness_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 电子精密天平校准服务 (`balance_calibration`)

必须执行的数量推导：使用 cp_calibration 及 native_attribution 采集换算具体本征量，仅一次归属 B。 q=B/Q 后仅一次 supplier_expansion I=(q/R)*v；不再除或重复分配。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际外购且已验收的特定量程不确定度校准；供应方覆盖范围内的技术人员交通、能源和标准器制造不再并列.

- 选定流: 电子精密天平校准服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 单位组：单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159`
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_calibration`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_balance_calibration)
  - 上限：max(H_balance_calibration)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 balance_calibration
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废矿物润滑油 (`waste_oil`)

必须执行的数量推导：使用 cp_waste_maintenance：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


废油实际外运且有水分、卤素、固体检测；不假定处理完成.

- 选定流: 废矿物润滑油
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_maintenance：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_maintenance`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_oil)
  - 上限：max(H_waste_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废含水矿物油机加工乳化液 (`waste_emulsion`)

必须执行的数量推导：使用 cp_waste_maintenance：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


外运湿液；油含量另测，不作为第二次外运相加.

- 选定流: 废含水矿物油机加工乳化液
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_maintenance：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_maintenance`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_emulsion)
  - 上限：max(H_waste_emulsion)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_emulsion
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废富液式铅酸牵引蓄电池 (`waste_lead_battery`)

必须执行的数量推导：使用 cp_waste_maintenance：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际拆下电池包，匹配电解液及外壳切分；不是锂离子废电池替代物.

- 选定流: 废富液式铅酸牵引蓄电池
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_maintenance：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_maintenance`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_lead_battery)
  - 上限：max(H_waste_lead_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_lead_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 基本流

###### 排入空气的 HFC-134a (`r134a_air`)

必须执行的数量推导：通过 cp_refrigerant 采集互斥直接基本流本征 kg；共享时仅一次 native_attribution 得 E。typed_final_inventory 仅一次 E/Q，不供应展开；去除供应方已包含释放。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


为独立证实的未用、已装及已回收气体空气释放指定唯一所有者.

- 选定流: 排入空气的 HFC-134a
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_refrigerant`
- 来源: `ghg-product-2011`

### 过程：退役与实际废物处理 (`p_end`)

#### 输入

##### 产品流

###### 废矿物润滑油再精炼处理服务 (`treat_oil`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：废油实际再精炼；明确脱水蒸馏路线及接收水分卤素切分；供应方边界封闭油性底渣及废水，否则增设具体残余卡片.

- 选定流: 废矿物润滑油再精炼处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_oil)
  - 上限：max(H_treat_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废含水矿物油乳化液物化分离处理服务 (`treat_emulsion`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：匹配湿进料破乳及油水分离；含油污泥与处理水排放须有实际下游所有者及化学组成；不自动抵扣所含油.

- 选定流: 废含水矿物油乳化液物化分离处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_emulsion)
  - 上限：max(H_treat_emulsion)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_emulsion
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 富液式铅酸电池湿法冶金回收处理服务 (`treat_lead_battery`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：路线须接收匹配铅、硫酸和外壳边界；记录拆解、中和及含铅残余所有权；其他实际路线另设卡片.

- 选定流: 富液式铅酸电池湿法冶金回收处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_lead_battery)
  - 上限：max(H_treat_lead_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_lead_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收 HFC-134a 高温销毁处理服务 (`treat_r134a`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：含卤进料适用高温销毁及制冷剂检测；销毁性能、洗涤废水和盐由唯一所有者纳入；回收再用不是销毁.

- 选定流: 回收 HFC-134a 高温销毁处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_r134a)
  - 上限：max(H_treat_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 去污染印刷电路板机械拆解回收处理服务 (`treat_pcb`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：干燥去污染电路板及机械分选；封闭下游金属、含溴树脂细粉和粉尘所有权；不假定贵金属产率.

- 选定流: 去污染印刷电路板机械拆解回收处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_pcb)
  - 上限：max(H_treat_pcb)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_pcb
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洁钢制集装箱壳体机械回收处理服务 (`treat_steel`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：危险物移除后干燥清洁钢壳切割分选；不在进料中的渣、粉尘、保温和涂层残余须另有所有者及实际路线；不抵扣假定原生钢.

- 选定流: 清洁钢制集装箱壳体机械回收处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_steel)
  - 上限：max(H_treat_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 生活卫生废水好氧活性污泥处理服务 (`treat_domestic_water`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：生活污水路线，接收实测湿进料及兼容有机营养负荷；处理水排放、污泥、曝气排放及下游污泥去向仅覆盖一次；不替代工业废水.

- 选定流: 生活卫生废水好氧活性污泥处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_domestic_water)
  - 上限：max(H_treat_domestic_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_domestic_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洁废铝制展览板机械回收处理服务 (`treat_aluminium_panel`)

必须执行的数量推导：使用 cp_treatment：B=实际已处理兼容本征 kg，仅一次归属负责生命周期受益者。q=B/Q 后仅一次 supplier_expansion I=(q/R)*v。外运本身不是 B；待处理情景独立保留并由实际替换。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


所著有条件技术候选，实际路线发生情况仍未解决。仅在独立核实实际设施、兼容进料、处理完成及残余所有者后适用：干燥清洁铝进料及切割分选路线，明确涂层、连接件及复合污染切分；粉尘和非金属残余由一方有证负责下游；不假定重熔产率或原生铝抵扣.

- 选定流: 清洁废铝制展览板机械回收处理服务
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_aluminium_panel)
  - 上限：max(H_treat_aluminium_panel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_aluminium_panel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 送往销毁的废 HFC-134a 制冷剂 (`waste_r134a`)

必须执行的数量推导：使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


有条件的路线兼容非空气捕集 R134a 废物，来自未用、暂存、装机或回收账；cp_waste_end 按原事件编号分别记录产生、暂存及唯一实测外运；不兼容污染组分另设具体行.

- 选定流: 送往销毁的废 HFC-134a 制冷剂
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_end`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r134a)
  - 上限：max(H_waste_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 去污染的废电子印刷电路板 (`waste_pcb`)

必须执行的数量推导：使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际测量控制或赌博机电路板，电池及液体已另行记录移除.

- 选定流: 去污染的废电子印刷电路板
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_end`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_pcb)
  - 上限：max(H_waste_pcb)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_pcb
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洁的废钢制住宿集装箱壳体 (`waste_steel`)

必须执行的数量推导：使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际干燥清空壳体，保温层、危险涂层、配件及液体另行处理.

- 选定流: 清洁的废钢制住宿集装箱壳体
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_end`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_steel)
  - 上限：max(H_waste_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 清洁的废铝制展览板 (`waste_aluminium_panel`)

必须执行的数量推导：使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。

原始采集及归一化条件：每参考流；一项合格1 h职责服务，采用匹配观察 Q


实际分离铝板，已记录织物、连接件、涂层及阻燃成分切分；其他组分另设卡片.

- 选定流: 清洁的废铝制展览板
- 流属性/单位: 质量 / kg
- 数量规则: 使用 cp_waste_end：本征实测外运 kg，必要时标记已分配终生义务。仅保留外运暂存产生账；不供应展开或虚构排放。实际处理归具体处理行。
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准：每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste_end`
- 来源: `ghg-product-2011`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_aluminium_panel)
  - 上限：max(H_waste_aluminium_panel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_aluminium_panel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocation_hierarchy | 全部已归属租赁交换 | 优先细分实测直接过程；不可避免的共享本征池使用因果物理驱动及包括失败闲置的完整受益者。货币、租金和资产价不是通用物理分配因子。例外非物理方法须说明并作敏感性分析，不能默用。 | ghg-product-2011 |
| duty_and_asset_exclusivity | 全部已归属租赁交换 | 同一实物资产不能履行不兼容的同时承诺。同一承诺职责的替换覆盖取并集，每时刻最多一份产出，但保留重叠待用资产负荷。真正独立且兼容的多职责位仅在实物能力有证据时分别计数。同一服务片段的自有资本与外购转租互斥；混合职责用原编号拆分。 | ghg-product-2011 |
| one_fate_and_no_credit | 全部已归属租赁交换 | 外运、暂存、处理及回收产品产出各有所有者和切分。每项下游处理与残余展开仅由一方负责。不因假设避免机器生产、回收、回收物、能源外送或租金节省自动扣减。独立声明的比较情景须有证反事实、兼容功能及独立审核。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_duty | p_duty | 参考职责 | 合同、替换及验收日志 | 合同及职责编号；分层；所需性能；资产序列号；起止时间戳；UTC 偏移；停机；替换区间；实际验收；独立职责位数量；观察端点 | 逐一核对合同、资产验收及可用记录；检查冲突；同一职责替换覆盖取区间并集；按观察窗口截取左闭右开区间 | s; h; Item(s) | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | Q=各独立已履行职责秒数之和/(3600 s/h)/(1 h/服务项)；失败、取消、暂停及不兼容区间不产出但保留负荷；已承诺且保持合格的未使用能力计入产出 | 合同范围、性能验收、同步时钟及同一资产无不兼容同时使用 |
| cp_subrent | p_duty | 外购职责 | 供应方服务及边界凭证 | 供应方职责编号；本征外购小时 H；所选本征一小时服务项时长 t0=1 h/项；供应方向量每包时长 tR；包数 K；按兼容一小时项计的供应方参考 R；功能限定；接收片段；供应方运行资本物流处理覆盖；重叠 | 读取供应合同和数据集参考；核对外购服务、服务职责及保留闲置失败采购；识别自有资本与外购互斥片段 交付前必须执行的推导及核对：所选本征服务数量 H/t0 始终为一小时项；K=H/tR 是独立采购包数，不能作为所选本征 B。若 v 表示一包，则 R=tR/t0 个兼容一小时项；先在完整接收者间分配本征 H/t0 一次，再 B/Q/R 展开。不作自有资本分配。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | h; Item(s) | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 供应方原始参考、采购凭证、片段核对及边界重叠矩阵 |
| cp_capital | p_capital | 资产生命周期份额 | 序列化资产及阶段台账 | 资产序列及配置；原始 N0 及单位；原始尺寸质量；供应方 R；阶段初剩余比例 f；先前过账；剩余日历能力 C；全部受益者及闲置驱动 d；停机；退役；未来义务；转移接收方；义务编号及实物范围；原始本征终生 L0 及单位；数量情景版本；全部历史义务过账 Pprev 及受益编号；本阶段过账 Pcur；守恒剩余 Lrem；原始完整责任能力 Co0；全部历史当前未来及闲置受益者；责任驱动维度及因果依据；剩余阶段能力 Corem；原及修订责任端点；剩余转移所有者 | 核对完整原始资产和供应参考；需要换算时实测原始尺寸质量；每次修订同时冻结剩余比例及剩余能力；用时间戳互斥职责位推导能力 独立论证每项义务责任驱动及受益群体；同时冻结 Lrem 与 Corem，区别于资产资本 C；实测实际与前瞻义务分别记账。 交付前必须执行的推导及核对：B_j=N0*f*d_j/C；C=全部有限非负受益者及闲置驱动之和；d_j<=C；阶段退役剩余=N0*f-本阶段 B 之和，不从阶段初值再扣全历史过账；全历史过账加已转移及剩余量守恒至 N0 义务分配使用 future_obligations 及独立 L0/Pprev/Lrem/Corem 台账；不能把原始终生 L0 配剩余分母。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kg; h | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 原始设备数据集、实测参考尺寸、阶段版本、日历能力证据及完整守恒核对 |
| cp_logistics | p_logistics | 载货及空驶 | 称重行程与车辆日志 | 行程路段编号；车型；正距离；载荷质量；全部载荷；空驶状态；供应方返空覆盖；直接燃料仪表重叠；目标归属 | 将外运交接、里程表或定位及校准称重关联；检查供应方载货空驶边界；每段只能选供应服务或直接车辆运行之一 交付前必须执行的推导及核对：载货本征 t km=(载荷 kg/1000)*km；空驶本征 vehicle km=实际空驶 km；多客户路段以包括失败和闲置移动的完整受益者分配一次；不能把 km 与 t km 相加 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; km; t km; vehicle km | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 全路段核对、供应方参考、载荷与空驶证据；不重复供应方已包含的返空 |
| cp_operation | p_operation | 职责所需公用工程 | 分表及负荷状态记录 | 仪表编号；起止读数；单位；区间秒数；负荷状态；待机充电暖通范围；客户或出租方所有者；全部受益者；供应方包含范围 | 读取校准仪表及职责负荷日志；细分客户生产与职责所需运行；即使发票和仪表并存也仅记录一次相同能源 交付前必须执行的推导及核对：本征电量 MJ=kWh*3.6；本征水量为实测 kg；B=直接本征数量或共享池乘一次合理份额；明确待机及闲置池 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh; MJ; kg; h | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 仪表校准、负荷曲线、责任及供应边界矩阵 |
| cp_fuel | p_operation | 燃料库存及尾气 | 燃料批次、组成及排放台账 | 燃料牌号；期初末批次及先前过账状态；接收；未用退回；燃烧质量；损失废物质量；碳分数；CH4、CO及其他碳；氧化成 CO2 的碳；捕集 kgC 或 kgCO2；实测净尾气 | 称重或校准体积计量并实测密度；核对批次状态和实际燃烧；直接测物种或采用技术兼容且有证据的物种因子 交付前必须执行的推导及核对：供应过账包括此前未过账的消耗及不可逆损失废弃质量；从净供应扣除的未用退库不再获额外抵扣；CO2gross=C_oxidized_to_CO2*44/12，CO2net=CO2gross-captured_CO2，捕集 kgC 乘44/12；已测净尾气不再扣捕集 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; kgC; kgCO2 | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 批次守恒、氧化物种捕集证据；不能同时假定完全氧化又另加含碳尾气 |
| cp_materials | p_maintenance | 服务耗材及替换 | 具体批次及组件工单 | 牌号化学体系；质量；批次初值及已过账比例；领用；未用退回；已消耗子批；不可逆损失；期末未过账批次；替换件序列；供应方组成范围；义务编号及实物范围；原始本征终生 L0 及单位；数量情景版本；全部历史义务过账 Pprev 及受益编号；本阶段过账 Pcur；守恒剩余 Lrem；原始完整责任能力 Co0；全部历史当前未来及闲置受益者；责任驱动维度及因果依据；剩余阶段能力 Corem；原及修订责任端点；剩余转移所有者 | 将工单与合格资产对应，称量实际使用和损失批次；核对子批及未用转移；确认不重复原供应方已包含的替换 独立论证每项义务责任驱动及受益群体；同时冻结 Lrem 与 Corem，区别于资产资本 C；实测实际与前瞻义务分别记账。 交付前必须执行的推导及核对：B 仅一次纳入新过账的使用及不可逆损失废弃量，直接归属或共享工单分配一次；已过账内部再用不是新供应；未来替换按生命周期能力分配 义务分配使用 future_obligations 及独立 L0/Pprev/Lrem/Corem 台账；不能把原始终生 L0 配剩余分母。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 具体化学体系牌号、库存状态、工单及原制造边界 |
| cp_refrigerant | p_maintenance | R134a 库存、设备及回收 | 四套关联气体质量台账 | 气体批次及事件编号；kg；未用库 U0/U1、外部接收、退库、向暂存总领用、U_air 及 U_nonair；暂存 S0/S1、实际装入、退库、S_air 及 S_nonair；装机 I0/I1、库存充注、直接外部充注、回收再用、带气设备转入转出、回收、I_air 及 I_nonair 移除；回收库 V0/V1、回收接收、其他接收、再用、外部外运 V_dispatch、V_air 及其他非空气移除 V_other_nonair；逐事件起终点、先前过账状态、配对编号、废物或转移所有者及关联 cp_waste_end 事件；非空气暂存或外运标志 | 钢瓶扣皮重并计设备充注；每项内部转移按事件编号配对。未用库与暂存损失须实物区分。每账独立计量空气和非空气移除。路线兼容废气由 p_end/waste_r134a 按 cp_waste_end 唯一负责；入废物库为废物产生，不是外运。回收气直接外运 V_dispatch 复用同一首要交接事件，不形成第二笔废物外运。其他非空气移除 V_other_nonair 不含 V_dispatch。不兼容混合物、吸附剂或含油废物须另有原子废物和路线卡，解决前为缺口。带气设备转移不是气体制造或废物。 交付前必须执行的推导及核对：U0+外部接收+退库=U1+总领用+U_air+U_nonair；S0+总领用=S1+退库+实际装入+S_air+S_nonair；I0+库存充注+直接外部充注+回收再用+带气转入=I1+回收+带气转出+I_air+I_nonair；V0+回收+其他接收=V1+再用+V_dispatch+V_air+V_other_nonair。每项流出事件在原账仅占一个出口项，目的账仅记配对流入。只有 r134a_air 逐一且仅一次过账 U_air+S_air+I_air+V_air。cp_waste_end 负责兼容非空气废物的产生暂存及首要实测外运，不能再用气体平衡重复调整。未解释差额为缺口，不能假定排气。新上游供应仅过账此前未过账实际充注和不可逆未用暂存损失废弃；已过账再用及带气设备转移不计新供应。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 配对交接、皮重、独立空气证据、充注切分及账间无重复释放 |
| cp_readiness | p_maintenance | 待用电力 | 场站分表及工时记录 | 仪表读数；kWh；待用维修校准区间；全部工单、失败及闲置能力；供应方包含范围 | 读取校准场站分表；细分直接工单，并用全部活动上的因果物理驱动分配剩余池 交付前必须执行的推导及核对：kWh*3.6 转本征 MJ；直接量不分配；正共享池以完整有限非负驱动分配一次得 B，再 q=B/Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh; MJ; h | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 仪表校准、工单日志及完整驱动闲置核对 |
| cp_calibration | p_maintenance | 外购天平校准 | 校准验收证书 | 资产序列；量程；不确定度；验收校准次数；供应方 R 及边界；受益客户职责；义务编号及实物范围；原始本征终生 L0 及单位；数量情景版本；全部历史义务过账 Pprev 及受益编号；本阶段过账 Pcur；守恒剩余 Lrem；原始完整责任能力 Co0；全部历史当前未来及闲置受益者；责任驱动维度及因果依据；剩余阶段能力 Corem；原及修订责任端点；剩余转移所有者 | 将已验收供应服务与资产及合格记录匹配；剥离供应方已包含交通、标准器和公用工程 独立论证每项义务责任驱动及受益群体；同时冻结 Lrem 与 Corem，区别于资产资本 C；实测实际与前瞻义务分别记账。 交付前必须执行的推导及核对：本征 B=验收校准次数，仅一次分配全部负责生命周期受益者；不能把未来全部校准负荷放入当前职责 义务分配使用 future_obligations 及独立 L0/Pprev/Lrem/Corem 台账；不能把原始终生 L0 配剩余分母。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s) | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 验收证书、供应方原始参考及区间受益证据 |
| cp_waste_operation | p_operation | 废物外运台账 | 具体称重交接及暂存记录 | 废物身份化学体系；湿质量；干或所含质量；暂存初末；产生质量；外运编号日期接收方；移除项；尚未处理标记；生命周期受益标签 | 独立计量外运并核对称重交接和化学体系；核对产生暂存但不再次调整已测外运；记录内部转移不是排放 交付前必须执行的推导及核对：暂存初+产生-外运=暂存末，并另证其他转移；外运量仅作台账，不供应方展开；已分配终生外运义务与实际期间交接分别保留 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 外运凭证独立于处理完成；检测及交接切分 |
| cp_waste_maintenance | p_maintenance | 废物外运台账 | 具体称重交接及暂存记录 | 废物身份化学体系；湿质量；干或所含质量；暂存初末；产生质量；外运编号日期接收方；移除项；尚未处理标记；生命周期受益标签 | 独立计量外运并核对称重交接和化学体系；核对产生暂存但不再次调整已测外运；记录内部转移不是排放 交付前必须执行的推导及核对：暂存初+产生-外运=暂存末，并另证其他转移；外运量仅作台账，不供应方展开；已分配终生外运义务与实际期间交接分别保留 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 外运凭证独立于处理完成；检测及交接切分 |
| cp_waste_end | p_end | 废物外运台账 | 具体称重交接及暂存记录 | 废物身份化学体系；湿质量；干或所含质量；暂存初末；产生质量；外运编号日期接收方；移除项；尚未处理标记；生命周期受益标签 | 独立计量外运并核对称重交接和化学体系；核对产生暂存但不再次调整已测外运；记录内部转移不是排放 交付前必须执行的推导及核对：暂存初+产生-外运=暂存末，并另证其他转移；外运量仅作台账，不供应方展开；已分配终生外运义务与实际期间交接分别保留 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 外运凭证独立于处理完成；检测及交接切分 |
| cp_treatment | p_end | 有责任的实际处理 | 具体路线设施接收及完成记录 | 处理编号；关联外运；接收及实际处理本征质量；日期；技术；进料湿度化学；移除切分；供应方 R；残余及下游所有者；供应方已含去向；先前情景版本；生命周期能力受益者；义务编号及实物范围；原始本征终生 L0 及单位；数量情景版本；全部历史义务过账 Pprev 及受益编号；本阶段过账 Pcur；守恒剩余 Lrem；原始完整责任能力 Co0；全部历史当前未来及闲置受益者；责任驱动维度及因果依据；剩余阶段能力 Corem；原及修订责任端点；剩余转移所有者 | 读取实际设施路线及完成证据，不能仅凭回收商名称；逐卡匹配进料与供应方边界；为未覆盖具体残余增设流并封闭下游 独立论证每项义务责任驱动及受益群体；同时冻结 Lrem 与 Corem，区别于资产资本 C；实测实际与前瞻义务分别记账。 交付前必须执行的推导及核对：B_t=实际兼容处理量且仅一次归属职责或生命周期受益者；外运不是处理质量；未完成为缺口或独立标记前瞻情景，用实际或版本差额替换而不重复 义务分配使用 future_obligations 及独立 L0/Pprev/Lrem/Corem 台账；不能把原始终生 L0 配剩余分母。 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 逐事件并核对观察窗口 | 声明的窗口及完整义务阶段 | 全部实物场址、供应方及职责受益方 | 每参考流 | 处理路线、进料检测、完成及全部残余所有者封闭；不自动给回收抵扣 |

### 计算规则

以下方程是所著核算及守恒定义。温室气体引用仅支持功能、边界与分配原则；CE仅提供样本发电机及物流背景，RICS仅支持集装箱特定阶段背景。这些来源均不确立通用资本义务方程、普遍数量或路线实际发生。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| fulfilled_duty | rental_duty | 逐独立兼容职责位，把包括替换机的合格已验收资产区间取并集，扣停机暂停并截取至窗口左闭右开区间。Q=(已履行秒数之和)/(3600 s/h)/(1 h/服务项)。月年用实际日历端点、闰年及时钟偏移，不能固定30或365天。归一化需 Q 为正且有限。 | fulfilled_seconds; cp_duty | Q 服务项 | ghg-product-2011 |
| native_attribution | 全部非参考本征交换 | 先将原始值转成该行本征单位。直接或已归属 B 不再分配。正共享本征池 A 使用 B=A*d/D，全部受益者、失败作业及闲置能力都纳入有限非负 d，D=sum d>0，目标 d<=D。证实零池跳过除法。驱动缺失或正池不明则未解决。B 不是环境向量。 | native_pool; beneficiary_driver; all_drivers | 应归属本征 B | ghg-product-2011 |
| capital_phase | diesel_generator, gas_turbine, cnc_lathe, drilling_rig, electric_forklift, gambling_machine, exhibition_panel, measurement_balance, office_container, air_compressor | 此为所著守恒方案；温室气体原则不规定这一详细阶段公式。CE样机证据或RICS建筑资产阶段均不确立此通用方程。对已核实自有原始完整资产，B_j=N0*f*d_j/C，单位为原始资产本征 Item(s)，N0>0，f 属于[0,1]，C>0 且均有限，d_j>=0。同时冻结 f 和 C；C 是所有剩余受益者和闲置职责能力小时之和，含失败维护能力，受实际资产能力约束。若驱动为额定能力时间，全部受益者统一维度。每阶段仅从自身初值 N0*f 扣本阶段分配。修订须重述全历史或守恒剩余比例，不恢复已分配负荷。供应方 R 是原始资产参考数量，不能为出租面积、已分配件数或环境向量；保留原始实物尺寸质量。 | N0; f; d_j; C; cp_capital | 资产本征 B_j 及阶段剩余 | ghg-product-2011 |
| purchased_duty | subrental_duty | 所选本征一小时服务项 t0=1 h/项。实际供给 H 小时转成 N=H/t0 项；直接归属 B=N，共享采购用完整接收者驱动分配一次。若供应方向量 v 表示一包 tR 小时，则参考 R=tR/t0 个兼容一小时项。K=H/tR 包数仅为采购元数据，不是本征 B；不能用 K 替代 B 或再次除时长。t0、tR、R 均需正有限。保留未用失败采购，对同一服务片段抑制自有资本。 | H; t0; tR; supplier_R; cp_subrent | 外购服务本征 B |  |
| transport_native | loaded_freight, empty_truck | 载货路段计算 t km=(实测载荷 kg/1000)*距离 km。实际未包含空驶采用 vehicle km=空驶距离 km，而不是零 t km。由供应方返空覆盖决定路径；供应服务与直接燃料排放路径互斥。仅分配行程一次，不再次分配已归属 t km。 | payload_kg; distance_km; empty_km; cp_logistics | 互斥运输本征 B | era-equipment-2019 |
| supplier_expansion | 外购产品及实际处理行 | 选定先归一化后展开路径：q_j=B_j/Q，然后 I_j=(q_j/R_j)*v_j。R_j>0，且是与该行本征单位配置相同的供应方向量参考，v_j 是每 R_j 的环境向量。此展开只包含一次归一化和一次供应展开，之后不再 normalize_once。供应方已包含组件、能源、直接流、物流及残余处理须从并行前景过账中去重。 | B_j; Q; R_j; v_j | 每参考服务项的 I_j | ghg-product-2011 |
| typed_final_inventory | 所有清单行 | I=外购产品 I_j 之和+独立负责的实际处理 I_t 之和+E/Q+H_total/Q+H_normalized。E 为互斥直接采集基本流质量，不供应方展开。H_total 是应归属但未归一化的已展开向量；H_normalized 已按完全相同限定参考服务项归一化，不再除。继承基准不明则阻止使用。废物外运仅为交接台账。参考 rental_duty 不进入环境求和。待处理情景独立保留并由实际替换，不与实际相加。 | purchased_I; treatment_I; E; H_total; H_normalized; Q | 每限定参考服务项的 I | ghg-product-2011 |
| future_obligations | 生命周期职责及处理 | 每项独立编号的本征义务具有原始终生总量 L0_o、原始完整责任能力 Co0_o 和独立论证的因果驱动群体，包括历史、当前、未来及闲置受益者。若重述全部历史，应对每个受益者使用同版本 L0_o 和 Co0_o，并替换旧过账。否则同时冻结阶段初 Lrem_o=L0_o-sum Pprev_o 及 Corem_o=全部剩余责任驱动之和，Lrem_o>=0、Corem_o>0，驱动有限非负。仅一次分配 B_o,j=Lrem_o*d_o,j/Corem_o；Pprev_o 包含每项更早的义务分配，不是资产资本过账。下阶段 Lrem_next=Lrem_o-sum Pcur_o；不能重复扣 Pprev，也不能把 L0 配 Corem。本阶段分配加未分配或转移剩余守恒至 Lrem，全历史分配加剩余或转移量守恒至 L0。能力及职责端点须独立取证，不默用资本 C。若实物总量 L0 变化，须版本化重述全部责任历史，或显式核对有证总量差额与历史分配；不能默默恢复负荷或出现负剩余量。实测实际、前瞻义务及缺口分开标记；实际仅替换匹配情景版本，不相加。已分配本征 B_o,j 仅除匹配 Q 一次。 | L0_o; Pprev_o; Pcur_o; Lrem_o; Co0_o; Corem_o; d_o_j; Q; cp_capital; cp_materials; cp_calibration; cp_treatment | 已分配未来本征义务及披露不确定性 | ghg-product-2011 |
| fuel_and_gas | diesel_supply, gas_supply, co2_air, ch4_air, nox_air, r134a_supply, r134a_air | 先按 cp_fuel 和 cp_refrigerant 在本征 kg 执行库存及物种平衡，再分配。燃烧量、净供应量及非排放废物不同。直接 CO2 用实际氧化成 CO2 的碳乘44/12；CH4、CO、残余碳及捕集碳独立核对。R134a 总领用不是实际装入；三账内部转移逐一配对。未解释差额为缺口。 | cp_fuel; cp_refrigerant | 本征供应及直接排放 B |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_trace | 参考及全部选定行 | 未证 UUID 留空并逐字段列未解决；计数支持仅确立可计数参考，不确立设备或出租身份。独立核实服务单位定义。 | 官方原始双语记录及参考链证据；实际服务合同 |
| complete_scope | 全部功能分层及供应方 | 所有真实未列出投入、废物、排放、处理残余或其他技术都需具体卡片，解决前保留证据缺口。不能无合理不确定性说明就用零或其他分层代替。 | 完整物料、化学、仪表、工单、供应及残余对照；不存在证据 |
| temporal_integrity | 职责及资产生命周期 | 报告时间戳、日历截取、阶段及原始供应方尺寸；区分实际观察、已完成寿命及前瞻义务，包括闲置失败作业。 | 区间并集、实物冲突检查、阶段剩余账及版本化情景替换 |
| stock_and_fate | 燃料、材料、制冷剂及废物 | 保留已过账未过账批次状态、三套制冷剂账、独立空气证据、实际外运及实际处理切分。核实路线化学及每个残余所有者。 | 配对转移、批次守恒、检测、交接及处理证据 |

### 维度及守恒算术示例

以下仅为算术示例，不是经验默认值：一项12 h承诺职责，原机覆盖[0,7 h)，替换机[5,12 h)，但已证停机[9,10 h)；并集为11 h，Q=39600 s/(3600 s/h)/(1 h/服务项)=11项，而不是14项。同一资产又被第二客户在[3,4 h)声明不兼容职责时，不能同时供给两份产出。N0=2项原始资产，历史已分配0.8项，故阶段 f=0.6。修订后剩余日历能力为30天*24 h/天*2独立资产位=1440职责位小时；目标240、其他已服务600及闲置失败600，守恒 C=1440。B_target=2*0.6*240/1440=0.2资产项；其他0.5、闲置0.5，阶段合计1.2。若目标已过账0.2、其他0.1后退役，剩余=1.2-0.2-0.1=0.9，不能再扣历史0.8。完整原资产供应方 R 仍为1项及其原质量尺寸，不是240 h或出租局部。2.5 t载荷移动37 km为92.5 t km；未包含的实际19 km返空在单独兼容行计19 vehicle km。若载货供应方已包含返空，则有证不另计空驶。外购 H=14 h 所选一小时职责，本征 B=14个一小时项，之后才考虑分配。每两小时包的供应方向量 v 有 tR=2 h/包、K=7包及 R=2个兼容一小时项。Q=11参考项时，q=14/11，I=((14/11)/2)*v=7/11*v；不能以包数 K 替代 B 后再除 R。不用自有资本公式。具体本征电量 B=45 MJ、Q=11项、供应方 R=3 MJ，I=(45/11)/3*v=15/11*v，不再分配或除。直接排放2.2 kg则 E/Q=0.2 kg/项，不供应展开。燃料期初8 kg已过账、12 kg未过账，其中未过账5 kg燃烧、1 kg不可逆废弃，则新增供应过账6 kg而不是20 kg，剩余未过账6 kg保持状态。这些检查仅检验维度及守恒。 独立本征义务示例（不是资产资本 C）：特定处理义务 L0=60 kg，原责任 Co0=600 h，历史受益者200 h已过账20 kg。修订保留 Lrem=40 kg，有证剩余责任为25个排定日*20 h/日=Corem 500 h。目标100、其他300、闲置100 h分别分得8、24、8 kg，守恒40 kg，加历史20=60。若本阶段实际过账目标8、其他6 kg，下阶段初值为40-8-6=26 kg，不能为60或6 kg。独立证实的下一剩余能力300 h，目标60、其他180、闲置60，得到5.2、15.6、5.2 kg；历史20+本阶段14+剩余26=60。首目标 Q=100个一小时项，处理供应 R=2 kg，I=(8/100)/2*v=0.04*v。之后实际完成处理替换匹配前瞻过账，不能再加60 kg。含正空气及非空气量的气体交接示例，均为kg：未用库 U0=10、接收4、退库1、总领用6、Uair0.1、Unonair0.2，得 U1=8.7；暂存 S0=0.5+领用6= S1 0.2+退库1+实际装入5+Sair0.1+Snonair0.2。装机 I0=7+库存5+直接1+再用0.5+带气转入2=I1 11+回收3+带气转出1+Iair0.2+Inonair0.3。回收库 V0=1+回收3=V1 1.7+再用0.5+外运1.5+Vair0.1+其他非空气0.2。领用、退库、装入、回收及再用编号在相应账之间配对。唯一空气行过账0.5 kg。非空气移除0.2+0.2+0.3+0.2=0.9 kg进入兼容废物暂存；另1.5 kg回收外运按同一交接编号分类后立即外运。废物初0.4+产生(0.9+1.5)-首要实测外运1.5=末1.3 kg。不能将产生2.4 kg计为外运，也不能把外运1.5再次扣为其他非空气损失。不兼容移除物须另设原子卡并保留缺口。

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_coverage | 具体前景数据包 | 要求声明 UN 兼容分层及完整功能限定；其他分层保留在范围内并显式列证据缺口。阻止不兼容职责比较及工棚集装箱分类未解决时的使用。 | ghg-product-2011 |
| measurement_completeness | 具体前景数据包 | 要求正有限 Q 及供应方 R、本征单位兼容、完整采集链接及资本能力守恒。Q 未知或为零不代表零负荷。有限检查器不支持的代数保留人工审核及已执行跳过覆盖，不推断语义通过。 | ghg-product-2011 |
| identity_and_boundary | 具体前景数据包 | 采用 UUID 前须核实实际身份。参考服务及选定候选未解决则阻止最终身份声明。检查供应方、继承向量基准、自有外购职责片段、客户运行、未来义务及唯一负责的下游残余。原子卡本身不确立全部来源及影响完整性。 | ghg-product-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 作为下游产品或服务LCA的限定设备出租服务投入，保留明确观察、已完成寿命或前瞻边界，并抑制已包含的客户运行 |
| allowed_use | 独立适用性审核后用于相同限定职责、参考时长、性能及所声明运行生命周期边界 |
| excluded_use | 自动跨分层替代、仅凭分类批准、融资或配操作员服务、未审核全部影响声明、重复客户运行或自动避免生产回收抵扣 |
| required_metadata | 功能分层; 实际设备配置及序列号; 性能能力及质量; 承诺独立职责位; 实际验收及替换覆盖; 观察时间戳及日历约定; 自有及外购职责片段; 客户及出租方运行责任; 供应方数据集边界及参考; 已完成或前瞻生命周期及原始资产剩余阶段; 实际废物处理技术及残余所有者 |
| required_quality_disclosure | 候选状态；全部身份、来源、技术及残余缺口；原始资产供应 R 及阶段；准确 Q 及共享驱动；实际及情景义务；供应方包含范围和客户接口 |
| update_trigger | 职责、设备功能配置、运行所有权、来源参考、生命周期能力、未来义务、实际处理或已验证身份变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF396–400. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 上级73、731及完整73129纳入排除；相邻73117、73121至25及732范围。仅分类，不提供生命周期数量。 |
| ghg-product-2011 | standard | GHG Protocol, Product Life Cycle Accounting and Reporting Standard (2011), PDF29–32,37–40,64–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅功能、参考流、过程图边界及分配原则。温室气体范围；不证明全部环境影响，不提供资产寿命或来源强制的本PCR方程。 |
| era-equipment-2019 | literature | ERA / Climate Neutral Group / SGS Search / CE Delft, Research report Carbon footprint of construction equipment (2019), PDF1–8,14–15. https://cedelft.eu/wp-content/uploads/sites/2/2021/03/CE_Delft_2S35_Carbon-footprint-of-construction-equipment-report.pdf | 十种选定机器的有限设备生命周期、能源、利用及载货空驶物流背景。仅碳、欧洲案例、首技术寿命且省维护；不是完整73129数量寿命或抵扣。未采用数值默认。 |
| rics-wlc-2024 | standard | RICS, Whole life carbon assessment for the built environment, 2nd edition September2023, Version3 August2024, PDF27–30 (printed19–22). https://www.rics.org/content/dam/ricsglobal/documents/standards/Whole_life_carbon_assessment_PS_Sept23.pdf | 仅用于住宿办公集装箱实物的制造安装、维护替换、运行退役阶段区分。建筑资产碳方法；不改变分类，不采英国研究期默认，不规定其他设备，也不自动给D模块抵扣。 |
