---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-do-it-yourself-machinery-and-equipment
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# DIY机械与设备租赁服务

## 1. 范围与适用性

本候选方法跨品牌覆盖不带操作人员的家庭及园林机械设备经营租赁（含割草机），以及业余或爱好用途（含家修工具）。联合国73父类与73270叶类界定该类别，租赁期限不决定分类。家庭园林切割、家修、业余木工/表面处理及其他纳入的业余机械保留不同功能层，不能缩成电钻类别。实际存在的手动、市电、电池和燃料路线均在范围内。实例卡不穷尽类别，也不把任何品牌作为边界。[un-cpc3-2025]

排除纯融资租赁、以另一作业服务提供的带操作人员设备、工具销售及归属73122的商用建筑/土木工程机械租赁。工具在住宅使用不自动成为DIY：记录预期功能、实际合同、提供方/操作人员角色及分类理由。单独销售的维修和客户成品建筑/园林/工件环境负担为其他产品；工具实际用能、耗材、磨损、废物和可归属运输即使由客户购买也纳入。不宣称租赁必然避免购买或产生回收抵扣。

方法范围为完整实体生命周期，明确上游资产生产、部署、客户运行、维护、退回、损失和实际寿命终结的责任。CE Delft 2019仅用于生命周期分解及出租、在场、开机和实际作业时间的区别。其10个施工样本、GWP结果、第一业主限制、维护排除、回收收益和寿命默认均不构成家用工具证据或要求。博世PSM 18 LI只是电池砂磨机结构实例，不是普遍安全、化学体系、清洁或处理规范。下述附加条件、分配台账及协议均为制作实际前景数据的作者候选要求，不代表外部批准。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-do-it-yourself-machinery-and-equipment |
| classification_refs | CPC 3.0 73270 |
| covered_products | 家庭/园林；业余/爱好机械；家修工具；手动/市电/电池/燃料功能分层 |
| excluded_products | 融资、带操作人员作业服务、工具销售、商用施工租赁73122；单独销售维修 |
| representative_product | 在一项有文件且任务兼容层内的合格工具可用服务；割草机、锯、钻或砂磨机仅为实例 |
| production_route | 资产提供；合格可用；实际使用；维护；收回；有证据完成处理与残余闭合 |
| market_state | 维护后可用、不带操作人员的租赁工具，声明附件、耗材和可用状态 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 不带操作人员的声明DIY工具功能合格可用性，实际使用另记 |
| How much | 以1个服务Item(s)表示24合格工具可用小时；作者定义报告换算，不是默认合同长度 |
| How well | 同一声明任务、材料、作业质量、尺寸/能力、附件和运行条件层；替换须证明等效 |
| How long or cycle | 实际带时间戳的合同/验收区间T；扣除停机、重叠和不合格时段；作业/闲置/失败小时分别计量 |
| reference_flow_link | diy_service |


| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 不带操作人员的DIY机械合格可用服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能层; 任务/材料/质量; 型号/配置; 不带操作人员; 附件; 动力路线; 实际区间T; 验收H; Q=H/24; 作业/闲置/失败时间; 库存历史; 地域/年份; 运输; 客户使用归属; 排除/缺口 |


计数属性/单位支持不建立服务产品UUID，服务流UUID仍未解决。12小时合同仅当全部12小时合格时产生Q=0.5，不推导12或24运行小时。不同功能分别报告。H是工具小时，不是面积平方米、孔数、板数或成品千克；这些为可选实测任务描述，须独立等效证据。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_basis | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q=H之和/24，H为实测合格工具小时，明确24小时/Item(s)。无实际记录不得从计费天、发动机小时、电池安时或产出质量换算。 |
| energy_basis | hub_electricity; user_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实际交流输入千瓦时乘3.6；仓库/客户电表不重叠，并用充电期初/末状态防重复。 |
| stock_basis | 可复用库存及耗材 | 原生数量或实测质量 | Item(s); kg | N0/R保留原单位并与结转向量V分开；千克须由校准秤实测同配置质量M并排除包装；无普遍M。 |
| route_units | 燃料、废物及货运 | 质量；货运 | kg; t*km | 保留实际密度、含水率、温度、吨=1000千克换算及供应商投入/产出分母。可用小时不能代替实体吞吐量。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 入界资产序列/配置及N0/R/历史；明确新购或二手、结转清单和前业主 |
| starting_condition_role | 清单核算界点，不是上游截断 |
| product_classification_scope | 完整CPC73270家庭/园林及业余/爱好类别；依实际角色审查相邻类别 |
| recursive_input_rule | 同类购入租赁保留独立供应商服务，具有兼容任务/时间、上游边界及精确引用；不删资产或重复展开负担 |
| upstream_dataset_requirement | 每项原生购入工具/电池/材料关联生产数据集或实测制造清单；保留要求的完整实体生命周期及已披露缺口 |
| disclosure | 实际边界、受益归属、历史、全部时段、剩余义务、供应商/展开替代及未核实化学体系/路线 |


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_full | 全部实际路线 | 纳入制造和替换、仓储公用工程、准备、实际包装、交付/退回/自提、实际客户能源/耗材、排放、维护、不可逆损失、退役和有证据处理。其他实际工具、燃料、包装、清洁剂、粉尘物种和废物路线须具体行/协议；无证据属缺口，不是零。 | un-cpc3-2025; ce-equipment-2019 |
| boundary_use | 可用性与运行 | 合格合同可用性产生H，绝不由H推断运行。用户支付/直接实体交换及过程责任附实际使用，并排除无关成品工件负担。仅提供方子集不能称完整生命周期。 | ce-equipment-2019 |
| boundary_route | 化学与处理候选 | 每卡仅在所列条件下启用。博世手册只建立一个砂磨机结构和历史分别收集说明，不建立NMC体系、氧化铝组成、普遍现行法规或实际处置。未知燃料配比、电池、涂层、污染粉尘、处理技术及废水去向须使用前的一手证据。 | bosch-psm18li-2022 |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_asset | 资产购入及结转库存 | required | 每件所提供资产、可拆电池及共享充电器 | foreground_activity | 原生台账并分配；最终每参考流 |
| p_hub | 仓储准备、退回和清洁 | required | 全部适用仓储活动，含失败/闲置期 | foreground_activity | 原生台账并分配；最终每参考流 |
| p_use | 客户实际使用和耗材 | conditional | 实测运行及实际任务；手动使用仍有资产/耗材负担 | foreground_activity | 原生台账并分配；最终每参考流 |
| p_logistics | 交付、收回和客户自提 | conditional | 全部可归属实际路段，含空返/失败行程 | foreground_activity | 原生台账并分配；最终每参考流 |
| p_retire | 退役和废物生成 | conditional | 实际退役，不是例行退回或转售复用 | foreground_activity | 原生台账并分配；最终每参考流 |
| p_treat | 已核实的下游完成处理 | conditional | 仅实际化学体系和运营者路线，保留历史Q | foreground_activity | 原生台账并分配；最终每参考流 |
| p_service | 合格服务交付 | required | 每个分别分层的服务记录 | foreground_service | 原生台账并分配；最终每参考流 |


下列每卡均为条件候选交换；数量由采集得到，不提供默认范围。卡片来源仅支持类别或具名的有限结构实例；数量及分配要求为作者协议。所选处理引用为条件实例：实际路线未知则保留待定/情景，不能报为完成。完整具体数据包须补入每项其他实际原子交换及匹配供应商/来源证据。

### 过程：资产购入及结转库存（`p_asset`）

#### 输入

##### 产品流

###### 手推滚刀割草机（`asset_manual_mower`）

手动园林切割层；保留型号、切割宽度、状态和实测配置。

- 选定流：手推滚刀割草机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：原生购入数量N0及结转剩余R；按allocation_assets分配阶段提取和残余后仅除Q一次，同一序列号不得每次租赁重新购入。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_asset`
- 来源：`un-cpc3-2025`

###### 有线电动旋转钻（`asset_corded_drill`）

有线家修钻孔层；保留工件、钻头、转矩/功率和已完成任务。

- 选定流：有线电动旋转钻
- 流属性/单位：物品数量 / Item(s)
- 数量规则：原生购入数量N0及结转剩余R；按allocation_assets分配阶段提取和残余后仅除Q一次，同一序列号不得每次租赁重新购入。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_asset`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_corded_drill)
  - 上限：max(H_asset_corded_drill)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_corded_drill
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 不含电池和充电器的无绳轨道砂磨机本体（`asset_cordless_sander`）

电池驱动家用/业余砂磨层；可拆电池和充电器另列。博世仅为结构实例。

- 选定流：不含电池和充电器的无绳轨道砂磨机本体
- 流属性/单位：物品数量 / Item(s)
- 数量规则：原生购入数量N0及结转剩余R；按allocation_assets分配阶段提取和残余后仅除Q一次，同一序列号不得每次租赁重新购入。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_asset`
- 来源：`bosch-psm18li-2022`

###### 不含燃料的四冲程汽油旋刀割草机（`asset_petrol_mower`）

燃料园林切割层；以实际发动机、刀具、燃料兼容和尾气证据为准，不把汽油或四冲程作为普遍假设。

- 选定流：不含燃料的四冲程汽油旋刀割草机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：原生购入数量N0及结转剩余R；按allocation_assets分配阶段提取和残余后仅除Q一次，同一序列号不得每次租赁重新购入。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_asset`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_asset_petrol_mower)
  - 上限：max(H_asset_petrol_mower)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 asset_petrol_mower
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 镍锰钴酸锂可充电电池包（`asset_nmc_pack`）

仅当电芯/制造商证据确认NMC化学体系；仅写锂离子不足。记录包序列号、容量、健康状态和兼容性；其他体系须另列原子行。

- 选定流：镍锰钴酸锂可充电电池包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：原生购入数量N0及结转剩余R；按allocation_assets分配阶段提取和残余后仅除Q一次，同一序列号不得每次租赁重新购入。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_asset`
- 来源：`bosch-psm18li-2022`

###### 可拆卸锂离子工具电池用交流充电器（`asset_charger`）

仅在供应/使用该充电器时；分别记录跨兼容电池包、租赁和自用受益者的共享历史。

- 选定流：可拆卸锂离子工具电池用交流充电器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：原生购入数量N0及结转剩余R；按allocation_assets分配阶段提取和残余后仅除Q一次，同一序列号不得每次租赁重新购入。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_asset`
- 来源：`bosch-psm18li-2022`

### 过程：仓储准备、退回和清洁（`p_hub`）

#### 输入

##### 产品流

###### 交流电（`hub_electricity`）

仓库照明、诊断和待机独立计量，与客户充电和运行分开。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：3.6 * 可归属仓库千瓦时 / Q；明确上游发电数据集和供电地域。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_hub_energy`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hub_electricity)
  - 上限：max(H_hub_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 hub_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水（`wash_water`）

仅在符合型号要求且实际清洗时。干式砂磨不意味着水洗；保留工具污染和水去向。

- 选定流：自来水
- 流属性/单位：质量 / kg
- 数量规则：计量体积并保留密度/温度换算，或称量可归属用水；千克 / Q。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_hub_material`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wash_water)
  - 上限：max(H_wash_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wash_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 无水碳酸钠（`carbonate_cleaner`）

作者条件性化学候选，仅当采购/SDS和设备清洁规程实际指明该物质时；不作为默认清洁剂处方。

- 选定流：无水碳酸钠
- 流属性/单位：质量 / kg
- 数量规则：库存核对后称量纯物质消耗 / Q；配方清洁剂须另定组成/产品身份及行。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_hub_material`
- 来源：`un-cpc3-2025`

###### 淬硬钢旋刀割草机刀片（`replacement_mower_blade`）

条件性维护候选，仅当实际割草机规范、供应商合金/配置和更换记录确认该刀片。区分磨刃和更换；手动滚刀及其他刀头须另列具体行。分别记录旧零件剩余负担及新零件制造。

- 选定流：淬硬钢旋刀割草机刀片
- 流属性/单位：质量 / kg
- 数量规则：实际实测新刀片原生质量及原始库存历史；耗用比例按allocation_stock，或有证据可复用能力按allocation_assets分配后仅除Q一次。不得每租赁一次重复全部更换。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_hub_blade`
- 来源：`un-cpc3-2025`

#### 输出

##### 废物流

###### 碳酸钠工具清洗废水（`wash_effluent`）

必须执行的数量推导：实测生成废水千克 / 原生成Q；按waste_events分别跟踪贮存、发运、接收和完成。

原始采集及归一化条件：每参考流


仅适用wash_water/carbonate_cleaner路线；识别污染物、实际收集和获准运营者，不假设生活污水管网或处理。

- 选定流：碳酸钠工具清洗废水
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_hub_waste`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wash_effluent)
  - 上限：max(H_wash_effluent)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wash_effluent
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废淬硬钢旋刀割草机刀片（`retired_mower_blade`）

仅当replacement_mower_blade路线实际退役匹配旧刀片。记录实测质量、污染、剩余负担和生成批次；不假设废金属回收或抵扣。

- 选定流：废淬硬钢旋刀割草机刀片
- 流属性/单位：质量 / kg
- 数量规则：实测生成废物千克 / 原生成Q；保留贮存、发运、接收和实际完成状态，并将旧零件残余仅闭合一次。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_hub_blade`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_mower_blade)
  - 上限：max(H_retired_mower_blade)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_mower_blade
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：客户实际使用和耗材（`p_use`）

#### 输入

##### 产品流

###### 交流电（`user_electricity`）

实际插座/充电器输入，含充电损失、待机、失败任务和吸尘；不得用铭牌安时/电压或租期代替实测电量。用户支付电费仍属使用实体负担。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：3.6 * 可归属实测千瓦时 / Q；充电能量平衡须计期初/末电池状态及跨租赁充电。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_energy`
- 来源：`bosch-psm18li-2022`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_user_electricity)
  - 上限：max(H_user_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 user_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### E10无铅汽油（`petrol_e10`）

必须执行的数量推导：原生台账分开记录外部新购F_new、继承实体库存H_stock及未入账剩余R_stock/向量、已入账份额A_hist、未用退回U及可用期末K。H_stock不是服务小时H，也不是重新购买。按fuel_stock_balance将实际燃烧C和不可逆损失S的未入账份额连同其上游负担仅入账一次，A_supply/Q；不得把S从上游供应量扣掉。原生购入F_new仅为库存增加，不再与已分配A_supply叠加。燃烧C另用于实际碳/物种排放，溢出不算燃烧。

原始采集及归一化条件：每参考流


仅当实际四冲程型号和燃料记录证实E10牌号。其他汽油配比、柴油、烷基化燃料或二冲程混合油须分别识别并补卡及证据。

- 选定流：E10无铅汽油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_fuel`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_petrol_e10)
  - 上限：max(H_petrol_e10)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 petrol_e10
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 矿物油基四冲程发动机润滑油（`engine_oil`）

必须执行的数量推导：原生台账区分新购F_new、继承H_stock/R_stock、未用可复用退回U、可用期末瓶内K_bottle、可用期末油底壳K_sump、排出废油W_drain、燃烧B和泄漏L。按fuel_stock_balance与allocation_stock将实际耗尽/废弃部分的未入账上游份额A_supply仅除Q一次；可复用退回/油底壳结转其未入账剩余，已入账份额不重复制造。废油W_drain是生成废物，不是未用退库，收集/再精炼不得抵扣原始润滑油供应。实际B/L另追踪物种/去向，未知保留缺口。

原始采集及归一化条件：每参考流


仅当实际发动机规范和SDS确认此产品。二冲程混合油、合成油和链条润滑油是不同交换，不得隐式替换。

- 选定流：矿物油基四冲程发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_fuel`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_engine_oil)
  - 上限：max(H_engine_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 engine_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 纸基氧化铝磨料砂纸（`abrasive_paper`）

仅当供应商资料/SDS确认纸基与氧化铝时采用此作者组成候选。博世仅支持可更换砂纸结构，不支持此组成。记录粒度、面积和工件。

- 选定流：纸基氧化铝磨料砂纸
- 流属性/单位：质量 / kg
- 数量规则：称量发放砂纸及可回收期末砂纸库存；不可逆磨损和废弃未用质量保留上游负担，原始库存仅分配一次后除Q。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_consumable`
- 来源：`bosch-psm18li-2022`

###### 高碳钢手锯锯条（`steel_saw_blade`）

手动家修/业余切割实例；合金、锯条几何和可复用/耗用状态须供应商及领退证据。其他切削件逐项补卡。

- 选定流：高碳钢手锯锯条
- 流属性/单位：质量 / kg
- 数量规则：实测锯条质量乘耗用比例，并保留可复用剩余和历史；磨损/废弃材料质量除Q，不任设单机重量。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_consumable`
- 来源：`un-cpc3-2025`

#### 输出

##### 废物流

###### 已捕集的E10废汽油溢出物（`recovered_petrol_spill`）

仅当实际E10溢出被捕集且作为废汽油移交时；可重新使用的未用回收汽油属于U/K库存转移，不列此废物。保留实测捕集质量、化学身份/污染、生成Q和处理事件。未回收溢出单独记录S_unresolved及地点/时间/去向不确定性，不擅自当作燃烧二氧化碳；查明各实际物种/受体或受污染固体后逐项补原子行。

- 选定流：已捕集的E10废汽油溢出物
- 流属性/单位：质量 / kg
- 数量规则：实测S_recovered废汽油千克 / 原生成Q；S=S_recovered+S_unresolved，分别保留处理完成和未知去向状态。未入账上游损失已由petrol_e10计入，不能在此再制造或给予收集抵扣。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_fuel`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_petrol_spill)
  - 上限：max(H_recovered_petrol_spill)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_petrol_spill
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废纸基氧化铝砂纸（`spent_abrasive`）

仅在abrasive_paper使用/不可逆废弃后。路线选择前表征附着涂层/木材/金属污染。

- 选定流：废纸基氧化铝砂纸
- 流属性/单位：质量 / kg
- 数量规则：称量生成废砂纸并保留来源批次/污染；生成千克除原生成Q，不假设等于采购质量。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_waste`
- 来源：`bosch-psm18li-2022`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_abrasive)
  - 上限：max(H_spent_abrasive)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_abrasive
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废弃高碳钢手锯锯条（`spent_blade`）

仅在锯条实际退役时；磨刃或退回可复用库存不等于处置。

- 选定流：废弃高碳钢手锯锯条
- 流属性/单位：质量 / kg
- 数量规则：称量退役锯条千克 / 原生成Q；可复用材料流转另记。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_waste`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_blade)
  - 上限：max(H_spent_blade)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_blade
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 已捕集的未处理木材砂磨粉尘（`wood_dust`）

仅当确认未处理木材且无油漆/胶黏剂/防腐剂污染。经处理工件须另行表征废物流，不假设为洁净木材或填埋。

- 选定流：已捕集的未处理木材砂磨粉尘
- 流属性/单位：质量 / kg
- 数量规则：实测捕集干质量、含水率修正和工件损失闭合 / 原生成Q；与未捕集排放区分。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_waste`
- 来源：`bosch-psm18li-2022`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wood_dust)
  - 上限：max(H_wood_dust)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wood_dust
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 已收集的割草草屑（`grass_clippings`）

仅当收集草屑且移出属于租赁研究边界；就地碎草覆盖是另记路线，不等于堆肥抵扣。

- 选定流：已收集的割草草屑
- 流属性/单位：质量 / kg
- 数量规则：称量实际湿质量，记录含水率和去向；生成千克除原生成Q；保留园艺服务边界归属。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_waste`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_grass_clippings)
  - 上限：max(H_grass_clippings)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 grass_clippings
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物油基发动机润滑油（`used_oil`）

仅为engine_oil实际排放/回收；燃烧或泄漏油另属损失/排放。实际化学污染及运营者证据决定路线。

- 选定流：废矿物油基发动机润滑油
- 流属性/单位：质量 / kg
- 数量规则：按资产/事件排油称量W_drain并除原生成Q；与新购、继承、瓶内/油底壳余量、未用退库、燃烧及泄漏分别闭合。W_drain不得从原油上游耗用/损失份额扣掉；实际处理与待定事件另记。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_waste`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_used_oil)
  - 上限：max(H_used_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 used_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 化石二氧化碳，排入空气（`co2_fossil`）

仅为确认燃烧路线实际氧化的化石碳；生物源二氧化碳另列。

- 选定流：化石二氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：实测排放或活动量乘物种专属因子并记录负荷/减排/不确定性；千克除Q。仅co2_fossil可用实测已氧化化石碳乘44/12；本PCR不提供因子。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_emissions`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2_fossil)
  - 上限：max(H_co2_fossil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2_fossil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化碳，排入空气（`carbon_monoxide`）

仅为按发动机、负荷、时间实测/模型计算且有认可来源的CO，不能从CO2公式推估。

- 选定流：一氧化碳，排入空气
- 流属性/单位：质量 / kg
- 数量规则：实测排放或活动量乘物种专属因子并记录负荷/减排/不确定性；千克除Q。仅co2_fossil可用实测已氧化化石碳乘44/12；本PCR不提供因子。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_emissions`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_carbon_monoxide)
  - 上限：max(H_carbon_monoxide)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 carbon_monoxide
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 二氧化氮，排入空气（`nitrogen_dioxide`）

仅为独立解析的NO2；未经物种换算证据不得将总NOx改名为NO2。

- 选定流：二氧化氮，排入空气
- 流属性/单位：质量 / kg
- 数量规则：实测排放或活动量乘物种专属因子并记录负荷/减排/不确定性；千克除Q。仅co2_fossil可用实测已氧化化石碳乘44/12；本PCR不提供因子。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_emissions`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nitrogen_dioxide)
  - 上限：max(H_nitrogen_dioxide)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nitrogen_dioxide
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 小于2.5微米颗粒物，排入空气（`pm25`）

仅为实际砂磨或燃烧的物种/粒径专属实测或有文件模型；不同来源保留独立过程标记记录。

- 选定流：小于2.5微米颗粒物，排入空气
- 流属性/单位：质量 / kg
- 数量规则：实测排放或活动量乘物种专属因子并记录负荷/减排/不确定性；千克除Q。仅co2_fossil可用实测已氧化化石碳乘44/12；本PCR不提供因子。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_use_emissions`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm25)
  - 上限：max(H_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：交付、收回和客户自提（`p_logistics`）

#### 输入

##### 产品流

###### 柴油轻型商用厢式车道路货运（`delivery_freight`）

必须执行的数量推导：logistics_modes模式A：供应商每吨公里边界已核实包含匹配空返负担，仅按实际载货吨*公里分配其完整引用，再除Q一次，空返不另加。模式B：供应商明确仅含载货路段，同样吨公里仅计载货，实际空返由empty_van_operation按车辆公里另计。空载吨*公里=0不能代替空返负担。记录所有任务（含失败、合载、客户自提）的实际因果份额并使份额闭合；未核实边界为缺口。

原始采集及归一化条件：每参考流


仅适用实际供应商采用该方式的货运。记录载货/空返、质量/体积限制和交付失败；客户自提须实际车辆活动，不能默认此厢式车。

- 选定流：柴油轻型商用厢式车道路货运
- 流属性/单位：货物运输（质量乘距离） / t*km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_logistics`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_delivery_freight)
  - 上限：max(H_delivery_freight)
  - 单位：t*km
  - 基准：每参考流，按 qa_matched_records 独立核对 delivery_freight
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油轻型商用厢式车空载运行服务（`empty_van_operation`）

仅在logistics_modes模式B且实际匹配供应商原生参考为每空载车辆公里时。记录实际车型、距离、空返/失败重定位、所含燃料/排放/车辆制造维护及边界。若供应商已含空返（模式A）不启用。若无匹配车辆公里数据集，保留缺口，或建立涵盖实测燃料、各物种排放、车辆制造/维护份额的完整展开子清单；展开替代此服务，不能叠加。不得从零载货质量推断零排放。

- 选定流：柴油轻型商用厢式车空载运行服务
- 流属性/单位：距离 / km
- 数量规则：原生实际空载车辆公里d_empty乘有文件全部任务因果份额w（sum w=1），各归属组除其Q一次；采用原生单位为km、含相应空载运行边界的供应商数据集。失败/闲置相关行程保留可归属负担但不产生Q；外组受益者保留其份额。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_logistics`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_empty_van_operation)
  - 上限：max(H_empty_van_operation)
  - 单位：km
  - 基准：每参考流，按 qa_matched_records 独立核对 empty_van_operation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：退役和废物生成（`p_retire`）

#### 输出

##### 废物流

###### 废NMC锂离子工具电池包（`retired_battery`）

仅在对应资产确认实际退役时；识别序列号、实测质量、污染、移除组件和所有权。跨业主转售属继续服务，不自动等于寿命终结。

- 选定流：废NMC锂离子工具电池包
- 流属性/单位：质量 / kg
- 数量规则：实测实际生成废物千克除生成受益者Q；核对历史N0/R及上游向量，不再次制造。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retire`
- 来源：`bosch-psm18li-2022`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_battery)
  - 上限：max(H_retired_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 不含电池的废无绳轨道砂磨机本体（`retired_sander`）

仅在对应资产确认实际退役时；识别序列号、实测质量、污染、移除组件和所有权。跨业主转售属继续服务，不自动等于寿命终结。

- 选定流：不含电池的废无绳轨道砂磨机本体
- 流属性/单位：质量 / kg
- 数量规则：实测实际生成废物千克除生成受益者Q；核对历史N0/R及上游向量，不再次制造。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retire`
- 来源：`bosch-psm18li-2022`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_sander)
  - 上限：max(H_retired_sander)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_sander
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废手推滚刀割草机（`retired_manual`）

仅在对应资产确认实际退役时；识别序列号、实测质量、污染、移除组件和所有权。跨业主转售属继续服务，不自动等于寿命终结。

- 选定流：废手推滚刀割草机
- 流属性/单位：质量 / kg
- 数量规则：实测实际生成废物千克除生成受益者Q；核对历史N0/R及上游向量，不再次制造。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retire`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_manual)
  - 上限：max(H_retired_manual)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_manual
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废有线电动旋转钻（`retired_corded`）

仅在对应资产确认实际退役时；识别序列号、实测质量、污染、移除组件和所有权。跨业主转售属继续服务，不自动等于寿命终结。

- 选定流：废有线电动旋转钻
- 流属性/单位：质量 / kg
- 数量规则：实测实际生成废物千克除生成受益者Q；核对历史N0/R及上游向量，不再次制造。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retire`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_corded)
  - 上限：max(H_retired_corded)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_corded
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 已排空燃料的废四冲程汽油割草机（`retired_fuelled`）

仅在对应资产确认实际退役时；识别序列号、实测质量、污染、移除组件和所有权。跨业主转售属继续服务，不自动等于寿命终结。

- 选定流：已排空燃料的废四冲程汽油割草机
- 流属性/单位：质量 / kg
- 数量规则：实测实际生成废物千克除生成受益者Q；核对历史N0/R及上游向量，不再次制造。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retire`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_fuelled)
  - 上限：max(H_retired_fuelled)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_fuelled
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废交流锂离子工具电池充电器（`retired_charger`）

仅在对应资产确认实际退役时；识别序列号、实测质量、污染、移除组件和所有权。跨业主转售属继续服务，不自动等于寿命终结。

- 选定流：废交流锂离子工具电池充电器
- 流属性/单位：质量 / kg
- 数量规则：实测实际生成废物千克除生成受益者Q；核对历史N0/R及上游向量，不再次制造。
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retire`
- 来源：`bosch-psm18li-2022`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_charger)
  - 上限：max(H_retired_charger)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_charger
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：已核实的下游完成处理（`p_treat`）

#### 输入

##### 产品流

###### 废NMC锂离子工具电池湿法冶金回收（`treatment_battery`）

必须执行的数量推导：按waste_events，以实际完成且对应废物千克除原生成Q。采用每千克接收投入的供应商引用及边界/收率证据，或将其原生过程展开一次，二者不可并用。

原始采集及归一化条件：每参考流


仅当NMC体系及运营者湿法路线均确认且有完成回执；手册分别收集要求不能证明此路线。

- 选定流：废NMC锂离子工具电池湿法冶金回收
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treat`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_battery)
  - 上限：max(H_treatment_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废矿物油基发动机润滑油再精炼（`treatment_oil`）

必须执行的数量推导：按waste_events，以实际完成且对应废物千克除原生成Q。采用每千克接收投入的供应商引用及边界/收率证据，或将其原生过程展开一次，二者不可并用。

原始采集及归一化条件：每参考流


仅在运营者接受该废油化学组成且再精炼完成时，保留实际收率/残渣；能源回收另属路线。

- 选定流：废矿物油基发动机润滑油再精炼
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treat`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_oil)
  - 上限：max(H_treatment_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废纸基氧化铝砂纸焚烧（`treatment_abrasive`）

必须执行的数量推导：按waste_events，以实际完成且对应废物千克除原生成Q。采用每千克接收投入的供应商引用及边界/收率证据，或将其原生过程展开一次，二者不可并用。

原始采集及归一化条件：每参考流


仅在接受特定污染废物且有焚烧完成证据时；不得由纸含量推断焚烧、能源抵扣或无害灰渣。

- 选定流：废纸基氧化铝砂纸焚烧
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treat`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_abrasive)
  - 上限：max(H_treatment_abrasive)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_abrasive
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废高碳钢手锯锯条材料回收（`treatment_steel`）

必须执行的数量推导：按waste_events，以实际完成且对应废物千克除原生成Q。采用每千克接收投入的供应商引用及边界/收率证据，或将其原生过程展开一次，二者不可并用。

原始采集及归一化条件：每参考流


仅当实际运营者确认金属回收且有污染/收率证据；收集点接收不等于回收完成。

- 选定流：废高碳钢手锯锯条材料回收
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treat`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_steel)
  - 上限：max(H_treatment_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 已捕集未处理木材砂磨粉尘堆肥（`treatment_wood`）

必须执行的数量推导：按waste_events，以实际完成且对应废物千克除原生成Q。采用每千克接收投入的供应商引用及边界/收率证据，或将其原生过程展开一次，二者不可并用。

原始采集及归一化条件：每参考流


仅当洁净未处理工件确认且运营者接受/过程完成；不得仅据木材身份自动指定路线。

- 选定流：已捕集未处理木材砂磨粉尘堆肥
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treat`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_wood)
  - 上限：max(H_treatment_wood)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_wood
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 已收集割草草屑堆肥（`treatment_grass`）

必须执行的数量推导：按waste_events，以实际完成且对应废物千克除原生成Q。采用每千克接收投入的供应商引用及边界/收率证据，或将其原生过程展开一次，二者不可并用。

原始采集及归一化条件：每参考流


仅当分别收集草屑且有实际运营者堆肥证据；就地覆盖、贮存和转运为不同状态。

- 选定流：已收集割草草屑堆肥
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treat`
- 来源：`un-cpc3-2025`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treatment_grass)
  - 上限：max(H_treatment_grass)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treatment_grass
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：合格服务交付（`p_service`）

#### 输出

##### 产品流

###### 不带操作人员的DIY机械合格可用服务（`diy_service`）

必须执行的数量推导：1 Item(s)参考流=24合格工具可用小时。Q=验收合格工具小时H之和/24小时；记录任意实际合同期限。失败/不可用小时不产生Q，但保留其可归属负担。

原始采集及归一化条件：每参考流


仅同一功能/质量/任务兼容层；时间约定为作者定义，不是联合国规定租期或运行时间默认值。

- 选定流：不带操作人员的DIY机械合格可用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值 (`fixed_value`)
- 适用范围：路线特定 (`route_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：方法公式 (`method_formula`)
- 采集协议：`cp_service`
- 来源：`un-cpc3-2025`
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
| allocation_native | 所有清单行 | 原生购入量N0（Item(s)/千克）、剩余R、供应商引用与展开环境向量V分别保留。先分原生量再用已识别兼容数据集展开V，或分配已有展开向量并保留守恒历史；二者不得相加。各可归属数量/向量仅除Q一次。展开前记录供应商边界缺失。 |  |
| allocation_assets | 工具、电池、充电器、可复用零件 | 每序列/功能组记录原始N0、原始有证据能力L0、已入账原生份额A_hist、R=N0-sum(A_hist)、阶段能力/历史及剩余能力L。阶段提取A=R_before*d/L_before，0<=d<=L_before，消耗对应能力d。d包含成功、失败、闲置、维护及非租赁自用全部受益者消耗的能力，并明确归属。同组闲置/失败间接量分配至该组已交付H，不算服务；其他业主/非租赁用户保留自身份额。Q=0时结转/识别可归属负担而不除零。修订只改变剩余L及未来费率，守恒R/V，不重置历史份额。退役时通过版本化更正将剩余R/V仅一次分给有文件的寿命期受益者，不隐匿残余或虚构未来服务。每阶段须以原单位闭合N0=sum(已入账A)+R。 |  |
| allocation_stock | 既有库存、耗材及组件更换 | 原始库存数量/隐含向量与已入账份额分开结转。复用仅转移剩余负担；消耗或不可逆废弃未用库存将其未入账剩余仅入账一次。F_new为实际外部新供给，H_stock/R_stock为继承实体/未入账负担，不是再次购买。未用可复用U/K结转剩余；排出废油W_drain或捕集废汽油为废物，不是未用退库，不能抵扣原物料制造。燃烧/使用、溢出/泄漏、废物和未来可用库存分别记量。新替换件另有N0/R；移除组件不能消去残余或再次计制造。历史负担/能力未知时报告精确缺口和有界情景，不置零。 |  |
| allocation_events | 当期作业与耐久义务 | 当期清洁、充电、实际使用和处理属于实际生成服务池；不得仅因资产耐久就获取寿命期份额。真正独立且有证据的耐久维护或寿命处理义务须自有原生L0/R、原始数量、历史、剩余能力及匹配受益台账；不得复用工具寿命。 |  |
| allocation_waste | 生成至完成处理 | 生成、贮存、发运、接收、实际完成及待定/情景为不同事件。每废物批跨期间/业主保留生成责任及原Q。发运/接收不等于处理完成。实际处理替代对应情景或入账一次版本化差量；不得将实际和已入账完整情景叠加。旧贮存废物当期处理用旧Q，不用当期服务Q。不自动给予避免生产或回收抵扣：实体共产品/外输须明确有证据分配/替代研究。 |  |


## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_asset | p_asset | asset_* | 前景原始记录 | 序列；配置；N0；购入日期；BOM边界；M；L0；A_hist；R；L；业主；V；阶段d；修订；残余 | 供应商制造清单加可追溯校准配置称重、领退、资产历史和能力证据；分离所含电池/充电器 交付前必须执行的推导及核对：按allocation_assets/stock/native分配后仅除Q一次；保留原生/向量平衡 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kg; h | 每事件及期末核对 | 全部业主与完整历史及当期报告区间 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_hub_energy | p_hub | hub_electricity | 前景原始记录 | 电表；时间戳；期初/末千瓦时；仓储面积/活动；组；间接量分配；Q | 校准分表并与场址账单核对；分离客户充电器 交付前必须执行的推导及核对：按有文件因果活动分配实际仓库间接量，再3.6*千瓦时/Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh; MJ | 每事件及期末核对 | 完整报告区间含闲置/失败 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_hub_material | p_hub | wash_water; carbonate_cleaner | 前景原始记录 | row_id；批次；SDS；兼容性；水体积/密度；化学纯度/质量；库存；H；Q | 分行称重/流量计、采购和清洁日志；每化学品独立 交付前必须执行的推导及核对：按实际密度换算体积；各化学品/水质量归属匹配服务池后除Q 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; m3 | 每事件及期末核对 | 每次清洗与库存区间 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_hub_waste | p_hub | wash_effluent | 前景原始记录 | 批次；千克；化学组成；污染物；生成Q；贮存；发运；接收；完成；运营者 | 废水流量/质量记录及有保管链样品；不假设下水道路线 交付前必须执行的推导及核对：waste_events：生成质量/原Q；按实际完成质量另记处理 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每事件及期末核对 | 生成至实际闭合含后续期间 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_use_energy | p_use | user_electricity | 前景原始记录 | 工具/电池/充电器序列；插座千瓦时；时间戳；荷电状态；作业/闲置/失败；吸尘；用户；H；Q | 匹配插座/充电器电表及客户日志；跨租赁用实测兼容包能量修正荷电状态；无安时换千瓦时默认 交付前必须执行的推导及核对：含损失实测交流输入归属匹配服务；乘3.6并仅除Q一次 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kWh; MJ; h | 每事件及期末核对 | 每实际使用、充电及待机区间 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_use_fuel | p_use | petrol_e10; engine_oil; recovered_petrol_spill | 前景原始记录 | row_id；发动机；牌号/SDS；化石比例；密度/温度；F_new；H_stock（非服务H）；A_hist；R_stock及向量；C；S_recovered；S_unresolved；U；K_bottle；K_sump；W_drain；B；L；溢出批次/受体/未知去向；原Q；废物事件 | 分行称重/校准液位、采购/继承/领退和排油日志、原始库存负担链、溢出捕集/现场记录；分别记录新供给、实际使用及废物流，不把退库与废油混同 交付前必须执行的推导及核对：按fuel_stock_balance闭合实体库存及独立未入账负担；上游A_supply含不可逆损失且仅除Q一次；C/B仅供实际燃烧排放；W_drain及捕集废汽油按原Q；未知溢出/泄漏去向保持缺口 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; L | 每事件及期末核对 | 每领用/使用/排油/溢出及完整库存历史 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、采购/继承原件、序列/批次链接及实体/负担/事件闭合 |
| cp_use_consumable | p_use | abrasive_paper; steel_saw_blade | 前景原始记录 | row_id；供应商；组成；粒度/几何；批次；原始质量/向量；已入账份额；领/退/磨损/废弃；工件；Q | 校准单件/批次称重、材料规范及领退/磨损记录；计数仅可配同配置实测单质量 交付前必须执行的推导及核对：allocation_stock后仅除Q一次；保留剩余可复用库存及不可逆废弃未用部分 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s) | 每事件及期末核对 | 每次使用及完整批次历史 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_use_waste | p_use | spent_abrasive; spent_blade; wood_dust; grass_clippings; used_oil | 前景原始记录 | row_id；批次；资产；生成千克；含水率；污染物；Q_origin；期初末贮存；发运；接收；完成 | 分行称重和采样、客户退回/地磅凭证；采集工件损失及吸尘、排油、草屑收集 交付前必须执行的推导及核对：按waste_events逐批核对；生成量/原生成Q；不合并不兼容废物分母 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每事件及期末核对 | 每生成事件至闭合 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_use_emissions | p_use | co2_fossil; carbon_monoxide; nitrogen_dioxide; pm25 | 前景原始记录 | row_id；物种；来源；发动机/工件；作业/负荷；捕集/减排；实测千克或因子/版本/单位；化石碳；不确定性；Q | 物种解析实测或独立核实匹配模型；仅CO2可用实测化石碳氧化平衡 交付前必须执行的推导及核对：实际排放总量/Q；物种因子分别；CO、NO2、颗粒物及其他非CO2不得套CO2公式 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; kg/activity | 每事件及期末核对 | 每实际使用/负荷条件及完整区间 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_logistics | p_logistics | delivery_freight; empty_van_operation | 前景原始记录 | 路段/起终/实际车型；loaded_tkm；d_empty车辆公里；模式A/B/展开；供应商原生单位/空返覆盖/制造维护/燃料排放边界；合载限制；全部任务因果份额w；失败/闲置/自提；Q；替代引用ID | 发运/里程表/实际轨迹及供应商原始边界文件；独立验证空返是否内含；记录所有任务/受益者，不以空载质量计空返 交付前必须执行的推导及核对：logistics_modes：模式A完整含空返tkm/Q；模式B仅载货tkm/Q加独立实际空返d_empty*w/Q（sum w=1）；完整展开替代所覆盖引用；按任务/边界互斥，不重复能源 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; t*km; km (vehicle-km) | 每事件及期末核对 | 全部去程/回程/失败路段 | 实际提供方/客户/业主/运营者 | 每参考流 | 原始边界/原生单位、路线/份额闭合及替代不重叠证据 |
| cp_retire | p_retire | retired_* | 前景原始记录 | row_id；序列；业主/历史；N0；A_hist；R；V；实际质量；移除组件；退役原因；生成批次；Q_origin | 实体退役检查、校准分离组件称重及库存台账，区分转售与不可修复损失 交付前必须执行的推导及核对：按allocation_assets闭合残余；生成废物千克/原Q；电池与工具移除质量不重叠 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s) | 每事件及期末核对 | 实际退役及全部受益历史 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_treat | p_treat | treatment_* | 前景原始记录 | 具体废物批/化学组成；运营者；技术；许可/地域/日期；发运/接收/完成千克；产出/残渣/收率；原Q；情景版本；实际差量 | 匹配保管链、运营者实际过程完成回执及数据集边界/单位；仅收集者接收不足 交付前必须执行的推导及核对：waste_events：对应完成投入千克/原Q；替代情景/差量仅一次；供应商引用或完整展开仅一次 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每事件及期末核对 | 跨期间从生成至实际完成 | 实际提供方/客户/业主/运营者 | 每参考流 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |
| cp_hub_blade | p_hub | replacement_mower_blade; retired_mower_blade | 前景原始记录 | row_id；工具/零件序列；合金/配置；供应商；原始千克/向量；历史；新/移除质量；磨刃/更换；残余；生成批次；原Q；废物状态 | 校准分离零件称重、实际工单、供应商规范及序列库存/退役台账；事件回执 交付前必须执行的推导及核对：原生替换库存及旧件残余守恒；分配量仅除Q一次；生成废物除原Q，处理仅按实际完成 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg | 每次干预及期末核对 | 完整零件历史至最终废物处理完成 | 实际仓储及运营者 | 每参考流 | 校准、供应商/工单原件、序列/批次匹配及质量/事件闭合 |
| cp_service | p_service | diy_service | 前景原始记录 | 合同；工具序列；功能/任务/质量层；T；起终；重叠；停机；验收H；实际作业/闲置/失败；全部受益者；Q | 带时间戳领退及验收/可用性日志，关联客户和资产；实际使用另测 | h; Item(s) | 每事件及期末核对 | 完整报告区间及兼容组 | 实际提供方/客户/业主/运营者 | H=无重叠验收工具小时之和；Q=H/24；输出1 Item(s)参考；Q=0无合格每服务结果 | 校准、原始凭证、序列/批次链接、遗漏与不确定性 |


### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_quantity | diy_service | H=验收且无重叠合格工具小时之和；Q=H/24；任意合同期限T为实测而非规定；仅比较兼容层。 | H; T; cp_service | Q |  |
| normalize_once | 所有清单行 | q_service=A_attributable/Q；A_attributable为已分配至原生成服务池的原生或展开量，不是再次购入资产制造；Q>0。供应商引用展开前保留原生分母。 | A_attributable; Q; cp_service | q_service |  |
| asset_phase | asset_* | R=N0-sum(A_hist)；A_phase=R_before*d/L_before；R_after=R_before-A_phase；L_after=L_before-d。未来能力修订仅前瞻改变L_after，保留R_after；退役将R_after仅入账一次。 | N0; A_hist; R; d; L; cp_asset | A_phase; R_after; L_after |  |
| electricity_conversion | hub_electricity; user_electricity | E_MJ=3.6*E_kWh；q_service=可归属E_MJ/Q，保留实测交流输入、充电损失及使用/仓储独立归属。 | E_kWh; Q; cp_hub_energy; cp_use_energy | MJ/Item(s) |  |
| waste_events | 全部生成废物与处理行 | 逐批：期初贮存+生成=期末贮存+发运+有记录库内损失；发运=接收+在途；接收=完成+接收方待处理，保持同批及同区间或累计事件范围。处理内部另列质量平衡残渣/产出。q_generated=生成/Q_origin；q_completed=完成/Q_origin；旧废物保留历史Q。实际对应量替代情景或仅入账一次差量（实际-前情景）。贮存/接收不等于完成，待定不等于零。 | 批次事件; Q_origin; cp_hub_waste; cp_use_waste; cp_retire; cp_treat | 分别记录产生量／处理完成量的单位服务强度，并披露待处理量 |  |
| co2_carbon | co2_fossil | CO2_fossil=已氧化化石碳千克*44/12，仅有实测含碳量、化石比例和不完全氧化证据时采用；CO、CH4及剩余碳另列。CO/NO2/颗粒物用物种专属实测/活动因子，绝不用此碳转CO2公式。 | 已氧化化石碳; cp_use_emissions | kg CO2_fossil |  |
| fuel_stock_balance | petrol_e10; engine_oil; recovered_petrol_spill; used_oil | 逐物料实体闭合：H_stock+F_new=C+S+K+U（汽油）；H_stock+F_new=K_bottle+K_sump+U+W_drain+B+L（油）。S=S_recovered+S_unresolved，溢出/泄漏不等于燃烧。独立负担闭合：R_before+新购未入账负担=A_supply+R_after；A_supply仅为本期耗尽/不可逆废弃部分的未入账上游份额，含S及W_drain，不含可复用U/K或此前已入账份额。新购原生F_new和继承H_stock是记录层，不与已分配A_supply再叠加。废油/废汽油处理按废物事件另记，不抵扣原供应；若库存已曾分配服务份额，保留A_hist并只转移剩余R，未知不得假设为全新或零。 | F_new; H_stock; A_hist; R_stock; C; S; K; U; W_drain; B; L; cp_use_fuel | 分离的实体库存、上游份额及废物/未明去向 |  |
| logistics_modes | delivery_freight; empty_van_operation | 按任务与边界选择互斥模式：A=已核实含空返的供应商tkm引用；B=明确仅载货供应商tkm，加实际空载服务d_empty*w（原生km），sum w=1。二者对应各原生成Q仅除一次；完整实测车辆子清单替代其覆盖的载货/空返引用，不能叠加；无匹配边界/单位则缺口。合载/失败/闲置/外组受益的因果份额须有文件并闭合。 | loaded_tkm; d_empty; w; Q; 供应方边界; cp_logistics | 互斥供应商tkm及空载车辆公里强度 |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 合成闭合示例（非观测值、非默认）

服务/能源：合成兼容组在任意实际合同期限T中交付H=36合格工具小时，故Q=1.5 Item(s)。实测交流输入0.72千瓦时，含分别识别的作业0.50、闲置0.10、失败0.04及充电损失0.08千瓦时，合计0.72。实际运行时间另测。q=0.72*3.6/1.5=1.728兆焦/Item(s)；不得再次除分母或将36小时当发动机小时。

资产台账：合成N0=2个相同工具，L0=200能力小时。历史提取50小时入账0.5个，剩R=1.5、L=150。当期阶段耗30小时（20合格租赁、5失败、5闲置），入账1.5*30/150=0.3个，剩R=1.2、L=120。H=20给Q=5/6；当期资产强度0.3/(5/6)=0.36个/Item(s)，含失败/闲置间接量。历史0.5不重入。未来将剩余能力L=120修订至L=60小时而R仍1.2；修订后总寿命能力为140=历史50+本期30+剩余60，140不是剩余能力。下一10小时入账0.2，剩R=1.0、L=50。退役残余1.0仅一次分给有文件寿命受益者。闭合0.5+0.3+0.2+1.0=2；前瞻下调60小时能力后，原始能力闭合200=50+30+10+退役未用50+前瞻下调60，修订总能力140中修订时剩60、下一10小时后剩50，不虚构60小时已交付服务或消去负担。这些数值不规定工具寿命。

废物事件台账：一种合成废物流有历史贮存5千克和当期生成10千克；15=期末7+发运8。历史发运3加当期5；历史期末2加当期5=7。发运8=接收6+在途2（历史1、当期1）。接收6=完成4+待处理2；历史接收2=完成1+待处理1；当期接收4=完成3+待处理1。当期Q=2.5给生成10/2.5=4千克/Item(s)，当期实际完成处理3/2.5=1.2千克/Item(s)。历史完成1用历史Q=4，得0.25千克/历史Item(s)，不能进入当期1.2。待处理2、在途2及贮存7保持显式。如果相同当期3千克的情景处理已入账，应替代或仅入有证据差量一次。不得用全部处理4/2.5。

既有耗材库存：合成原始购入1.0千克库存已历史耗用并入账0.4千克当量，尚有未入账可复用0.6。本期耗用0.2并不可逆废弃未用0.1，剩可复用0.3。实体闭合1.0=前期已入账0.4+耗用0.2+未用损失0.1+剩余0.3；本期仅新入账0.3及其结转向量，除当期Q一次。不得重新制造1.0或漏掉0.1未用损失。

液体库存（合成且全部原单位闭合）：汽油历史原购2.4千克中已耗用入账0.4，继承实体H_stock=2、未入账R_before=2；新购F_new=4。实体2+4=燃烧C3+不可逆溢出S0.5+可用期末K2+未用退库U0.5。S0.5=捕集为废汽油0.2+未回收去向未明0.3；后者不假设挥发、入土或燃烧，须进一步逐物种/受体证据。未入账负担2+4=A_supply3.5+R_after2.5；完整原始量2.4+4=历史已入0.4+本期3.5+结转2.5。Q=2.5时，上游份额3.5/2.5=1.4千克供应当量/Item(s)，实际燃烧3/2.5=1.2千克/Item(s)，捕集废物0.2/2.5=0.08千克/Item(s)，去向未明0.3/2.5=0.12千克/Item(s)。不能把继承2再次购买，不能从上游份额扣0.5，也不能用溢出计算燃烧CO2。

润滑油另组：继承可用H_stock=1且未入账R_before=1，加新购F_new=1；实体2=瓶内可用K_bottle0.2+未用退库U0.1+可用油底壳K_sump0.6+排出废油W_drain0.8+实际燃烧B0.1+泄漏L0.2。此合成例尚未对结转可用部分分配服务份额，故2=本期上游A_supply1.1+结转R_after0.9，且1.1=废油0.8+燃烧0.1+泄漏0.2；若实际已分配过油底壳服务份额须沿用其A_hist/R而不重置。Q=2.5时上游0.44千克当量/Item(s)，废油0.32、燃烧0.04、泄漏0.08千克/Item(s)，余0.9千克随剩余负担保留。废油收集不扣0.8的原制造，泄漏物种/受体未知明确保留缺口。

运输（合成同一任务池Q=2.5）：实际载货0.2吨、去程30公里=6吨公里，空返30车辆公里。模式A供应商已核实在6吨公里引用中含该空返，仅报6/2.5=2.4吨公里/Item(s)，不另报空返。模式B供应商明确只含载货：报2.4吨公里/Item(s)及独立空返30/2.5=12车辆公里/Item(s)。若空返实际因果份额为任务池甲0.6、乙0.4，则原生18+12=30车辆公里，各池分别按自己的Q归一化；失败相关份额留在其归属池成本中且不产生服务。A与B不能叠加，空载质量零不删掉30车辆公里。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_identity | 全部资产/化学品 | 实际原始供应商身份、化学组成、配置和兼容性；UUID/属性/单位验证与适用性和数量证据分开。 | 直读对象、SDS、原始规范、未解决字段列表 |
| quality_coverage | 完整类别及全生命周期 | 报告功能层、手动/市电/电池/燃料、地域/年份及实际路线完整性；未观测层不能继承样本数值。 | 边界矩阵及明确一手数据缺口 |
| quality_history | 库存、作业及废物 | 原始N0/R/V和L0历史、匹配区间、Q、耐久义务和事件状态可审查。未知前业主、库存负担、燃料组成、废物实际化学/运营者路线及缺失客户运行保持缺口。 | 原始日志、平衡、回执链、敏感性和不确定性 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | 分类/身份 | 确认实际家庭/园林或业余/爱好角色、不带操作人员及完整类别覆盖。服务UUID须待核实官方服务对象匹配此语义；仅计数支持不足。 | un-cpc3-2025 |
| validate_basis | 所有清单行 | 要求无重叠合格H、兼容层、Q=H/24>0、作业/闲置/失败独立记录及一次归一化。不得从租赁天/铭牌/面积直接换运行或能源。 |  |
| validate_conservation | 资产、库存及义务 | 检查N0=已入账份额之和+R及结转V、原始L0/阶段历史、未来能力修订、全部受益者及退役残余。拒绝重复制造或漏掉不可逆未用损失。独立耐久义务须独立原生台账。 |  |
| validate_events | 废物/处理 | 要求逐批质量/事件闭合、原生成Q、实际完成证据及情景替代/差量版本。接收/发运不能变成完成；旧废物不能继承当期Q或工具寿命份额。实际路线/化学组成未知属不确定，不用通用处置代替。 |  |
| validate_physical | 原生投入、展开清单及排放 | 每项实际交换具原子本地化身份、过程自有协议、单位/换算及一手支持。供应商引用与展开替代不能重叠。CO2碳平衡不能量化其他物种。保留全部未核实UUID和来源缺口；机械检查完整不等于科学或翻译批准。 |  |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 具有实际实体生命周期和披露一手证据、分别合格的功能/时间层 |
| excluded_use | 普遍DIY设备平均；假设作业小时强度；自动租赁对购买收益；科学批准声明；未解决路线冒充完成 |
| required_metadata | 合同/功能/质量/型号/路线；H、T、Q；地域/年份；全部受益者；N0/R/V/L0历史；供应商引用；实际废物事件归属 |
| required_quality_disclosure | 未解决服务/原子UUID；缺失制造/使用/化学/运营者数据；条件实例；情景/待定；不确定性及不完整性 |
| update_trigger | 实际型号/化学改变、寿命/能力修订、新库存证据、客户使用记录、路线完成或情景更正 |


## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30 June2025, parent73/732 and73270; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅类别边界：家庭/园林、割草机、业余/爱好和家修；期限不影响分类；无生命周期量值 |
| ce-equipment-2019 | literature | ERA/CNG/SGS Search/CE Delft, Research report Carbon footprint of construction equipment,2019, PDF5–7 (printed8–13),14–15 (printed26–29); https://cedelft.eu/wp-content/uploads/sites/2/2021/03/CE_Delft_2S35_Carbon-footprint-of-construction-equipment-report.pdf | 仅生命周期分解及出租/在场/开机/作业区分。10个施工案例、仅GWP、排除维护及第一业主范围；不采用家用工具寿命/质量/因子/抵扣或自动收益 |
| bosch-psm18li-2022 | handbook | Robert Bosch Power Tools, PSM18LI original instructions,1 609 92A83L (04.07.2022), PDF12–18; https://www.bosch-diy.com/storage/en-gb/psm-18-li-100038017-original-pdf-392903-en-gb.pdf | 一个无绳干式砂磨机实例：可拆锂离子电池/充电器、可更换砂纸、按工件集尘、维护及历史分别收集。不支持NMC/氧化铝体系、实际处理或普遍/现行法规；不采用技术数值 |
