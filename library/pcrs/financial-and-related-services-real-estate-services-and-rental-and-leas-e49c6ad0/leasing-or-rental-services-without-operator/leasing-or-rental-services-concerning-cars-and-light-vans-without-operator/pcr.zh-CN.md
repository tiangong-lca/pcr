---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-cars-and-light-vans-without-operator
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 不配驾驶员的轿车和轻型厢式车租赁服务

## 1. 范围与适用性

跨品牌、供应商、车型及动力路线，涵盖轿车和轻型厢式车不配驾驶员的短期或长期租赁、租用及经营租赁。UN分类不以租期长短区分。排除带驾驶员运输、纯金融租赁、购车消费贷款、其他陆运设备及主要为货运设计的车辆租赁。轻型厢式车与货运厢式车有名称交叠时，依据原始设计用途、配置及合同履行事实逐车分类；不发明质量或吨位阈值，疑难情况待审且不重复映射。

本类别提供实体车辆的可用使用权，同时纳入与其对应的实际运行生命周期。交付的是可用性，车辆公里、载客公里或货运吨公里不能替代本参考产出。燃油、混合动力、插混、纯电、燃气和燃料电池路线分别采集，不宣称同一小时的不同配置或用途具有相等环境绩效。来源的车辆技术比较仅支持生命周期与可比性检查，不规定租赁小时或本PCR的分配公式。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-cars-and-light-vans-without-operator |
| classification_refs | CPC 3.0 73111; 提议精确语义范围 |
| covered_products | 轿车及轻型厢式车的不配驾驶员经营租赁，跨供应商及租期 |
| excluded_products | 带驾驶员运输；纯金融租赁；购车贷款；以货运为主要设计用途的车辆；其他陆运设备 |
| representative_product | 声明配置与用途层内的单车小时可用服务 |
| production_route | 资产提供、可用性履约、实际行驶、维护、退役 |
| market_state | 在约定地点、时段及配置下可使用的车辆 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 不配驾驶员的合格轿车或轻型厢式车可用使用权 |
| How much | 一辆车一小时；由实际区间计算，不以合同数代替 |
| How well | 声明车型、用途、座位或容积、动力路线、适用地域、安全与可用条件及包含服务 |
| How long or cycle | 3600经过秒；具体观测窗及UTC端点明确 |
| reference_flow_link | rental_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 不配驾驶员的轿车或轻型厢式车单车小时租赁可用服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 车辆设计功能层; 配置与容量; 动力及燃料; 服务可用及暂停条件; 供应商与客户责任; 实际使用及调车; 观测窗及时区; 资产阶段及寿命依据; 供应向量边界; 待处理及排除项 |

物品数量仅支持计数维度，不证明服务身份或时间等价。参考产品UUID待解决。每个参考对象明确包含一辆车的3600秒可用性：Q = A_s / 3600，其中A_s是逐车、逐责任合同互斥归属的合格经过秒之和。Q允许分数，未知或非正Q阻止归一化。所有限定信息必须在前景数据包中声明。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| availability_time | rental_output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q = A_s / 3600；一小时为3600经过秒；按UTC差计算，不以本地钟点、天数或账单最短租期代替；跨年闰日实际经过时长保留。 |
| native_conversion | 所有清单行 | 与各行实物相容的属性 | 各行原生单位 | 原始量先换算至行原生单位，再互斥归属为B，最后B/Q一次；电力kWh乘3.6为MJ。质量、距离和时间不能无依据互换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原始资产制造或可追溯既有资产剩余负担、期初已入账状态与实物存量 |
| starting_condition_role | 前景采集边界，不是免除上游的理由 |
| product_classification_scope | 轿车与轻型厢式车不配驾驶员的经营租赁 |
| recursive_input_rule | 外购同类转租服务采用验证的供应参考量及完整边界；不再次展开已含车辆、运行、维护或处理 |
| upstream_dataset_requirement | 匹配地域、技术、时间及原始资产规模；R为正且单位相容；缺失数据为缺口 |
| disclosure | 责任矩阵、车辆与配套设施、客户实际行驶、空闲、调车、寿命阶段、供应所含范围及排除理由 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_lifecycle | 所有过程 | 纳入车辆及电池原始制造、替换、燃料电力上游、实际运行、维护清洁、交付取回调车、非燃料排放及退役处理。租赁服务站、充电和道路设施按适用性评估，不能照搬技术比较研究的排除；任何排除须量化重要性或说明无法量化的缺口。 | ec-vehicle-lca-2020 |
| b_responsibility | operation | 按车辆、时段、活动及边界标记供应商、客户和外包责任。核心输出为可用性；配套实际用户行驶始终评估并列入本服务生命周期向量，客户购入燃料不使其消失。仅可作为独立下游模块单列且总生命周期恰好纳入一次；不得将乘客其他活动任意归给租赁。 | ec-vehicle-lca-2020 |
| b_presence | 所有清单行 | 这些卡片是已知具体候选而非完备固定清单；逐路线检查发生或有证据不发生，实际其他燃料、材料、排放、设施与服务新增各自具体卡片及协议。没有计量不等于零。 | ec-vehicle-lca-2020 |
| b_horizon | 所有过程 | 观测期间清单须与已完成全寿命或前瞻服务生命周期结果分开。期间结果保留制造剩余、存量及未来退役义务，不能标为已完成生命周期。生命周期结果须有完整寿命证据或单独标记且有证据的未来维护退役情景，并分配给全寿命全部可用性受益者。实际处理到达时替换前瞻情景并版本化核对既往分配，不能两者相加。无合理且守恒的全寿命责任规则时，不得把全部报废负担只给退役期间用户。 | ec-vehicle-lca-2020 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| asset | 车队及配套资产提供 | required | 实际适用路线 | foreground | Q |
| operation | 租赁可用性及实际运行 | required | 实际适用路线 | foreground | Q |
| maintenance | 维护、清洗及制冷剂管理 | required | 实际适用路线 | foreground | Q |
| treatment | 实际废物处理及车辆退役 | required | 实际适用路线 | foreground | Q |

### 过程：车队及配套资产提供 (`asset`)

#### 输入

##### 产品流

###### 乘用车 (`car_asset`)

必须执行的数量推导：cp_asset的原始资产等价路径：B_car_asset=N_a*f_k*d_j/C_k，单位Item(s)；这是已归属的原生资产数量，native_attribution不再分摊；n=B_car_asset/Q，仅以原始同一完整资产范围的正供应R_a展开为(n/R_a)*L_a；本卡不走H路径。

原始采集及归一化条件：每参考流


乘用车层；仅原始整车制造，供应数据已含原装电池时不得重复.

- 选定流: 乘用车
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_asset`
- 来源: `ec-vehicle-lca-2020`

###### 轻型厢式车 (`van_asset`)

必须执行的数量推导：cp_asset的原始资产等价路径：B_van_asset=N_a*f_k*d_j/C_k，单位Item(s)；这是已归属的原生资产数量，native_attribution不再分摊；n=B_van_asset/Q，仅以原始同一完整资产范围的正供应R_a展开为(n/R_a)*L_a；本卡不走H路径。

原始采集及归一化条件：每参考流


轻型厢式车层；须有分类及设计证据；仅原始制造.

- 选定流: 轻型厢式车
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_asset`
- 来源: `ec-vehicle-lca-2020`

###### 租车服务站建筑 (`depot_asset`)

必须执行的数量推导：cp_asset的原始资产等价路径：B_depot_asset=N_a*f_k*d_j/C_k，单位Item(s)；这是已归属的原生资产数量，native_attribution不再分摊；n=B_depot_asset/Q，仅以原始同一完整资产范围的正供应R_a展开为(n/R_a)*L_a；本卡不走H路径。

原始采集及归一化条件：每参考流


自有或单独建模服务站；使用原始整栋建筑向量及原始规模，不以租用面积替代供应参考量.

- 选定流: 租车服务站建筑
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_asset`
- 来源: `ec-vehicle-lca-2020`

###### 车辆充电桩 (`charger_asset`)

必须执行的数量推导：cp_asset的原始资产等价路径：B_charger_asset=N_a*f_k*d_j/C_k，单位Item(s)；这是已归属的原生资产数量，native_attribution不再分摊；n=B_charger_asset/Q，仅以原始同一完整资产范围的正供应R_a展开为(n/R_a)*L_a；本卡不走H路径。

原始采集及归一化条件：每参考流


单独拥有或建模且未含于供应服务的充电设施.

- 选定流: 车辆充电桩
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_asset`
- 来源: `ec-vehicle-lca-2020`

###### 台式计算机 (`computer_asset`)

必须执行的数量推导：cp_asset的原始资产等价路径：B_computer_asset=N_a*f_k*d_j/C_k，单位Item(s)；这是已归属的原生资产数量，native_attribution不再分摊；n=B_computer_asset/Q，仅以原始同一完整资产范围的正供应R_a展开为(n/R_a)*L_a；本卡不走H路径。

原始采集及归一化条件：每参考流


未含于其他供应向量的租赁管理设备.

- 选定流: 台式计算机
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_asset`
- 来源: `ec-vehicle-lca-2020`

#### 输出

### 过程：租赁可用性及实际运行 (`operation`)

#### 输入

##### 产品流

###### 交流电 (`electricity`)

必须执行的数量推导：cp_operation采集并原生换算、一次互斥归属得购入产品B_electricity；已归属量绕过共享分摊。n=B_electricity/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


计量的服务站、充电、维护或管理用电；标记互斥用途与计量边界.

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_electricity)
  - 上限：max(H_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 车用汽油 (`gasoline`)

必须执行的数量推导：cp_operation采集并原生换算、一次互斥归属得购入产品B_gasoline；已归属量绕过共享分摊。n=B_gasoline/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


汽油车辆路线及实际供应；购入量不等于燃烧量.

- 选定流: 车用汽油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_gasoline)
  - 上限：max(H_gasoline)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 gasoline
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 柴油 (`diesel`)

必须执行的数量推导：cp_operation采集并原生换算、一次互斥归属得购入产品B_diesel；已归属量绕过共享分摊。n=B_diesel/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


柴油车辆路线及实际供应.

- 选定流: 柴油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel)
  - 上限：max(H_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 压缩天然气 (`cng`)

必须执行的数量推导：cp_operation采集并原生换算、一次互斥归属得购入产品B_cng；已归属量绕过共享分摊。n=B_cng/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


压缩天然气车辆路线及实际供应.

- 选定流: 压缩天然气
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cng)
  - 上限：max(H_cng)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cng
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液化石油气 (`lpg`)

必须执行的数量推导：cp_operation采集并原生换算、一次互斥归属得购入产品B_lpg；已归属量绕过共享分摊。n=B_lpg/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


液化石油气车辆路线及实际供应.

- 选定流: 液化石油气
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`

###### 压缩氢气 (`hydrogen`)

必须执行的数量推导：cp_operation采集并原生换算、一次互斥归属得购入产品B_hydrogen；已归属量绕过共享分摊。n=B_hydrogen/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


燃料电池车辆路线及实际供应.

- 选定流: 压缩氢气
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hydrogen)
  - 上限：max(H_hydrogen)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hydrogen
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铁路旅客运输服务 (`customer_rail`)

必须执行的数量推导：cp_operation采集并原生换算、一次互斥归属得购入产品B_customer_rail；已归属量绕过共享分摊。n=B_customer_rail/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


仅纳入由本次租赁导致且属于声明评价边界的客户取还车增量出行.

- 选定流: 铁路旅客运输服务
- 流属性/单位: 旅客距离 / passenger-km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`

#### 输出

##### 产品流

###### 不配驾驶员的轿车或轻型厢式车单车小时租赁可用服务 (`rental_output`)

参考产出；一辆可用车辆提供一小时经过时长的使用权，不是运输服务.

- 选定流: 不配驾驶员的轿车或轻型厢式车单车小时租赁可用服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`

##### 基本流

###### 二氧化碳，化石源 (`co2`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气.

- 选定流: 二氧化碳，化石源
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_co2；清单为E_co2/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co2)
  - 上限：max(H_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 甲烷 (`ch4`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气.

- 选定流: 甲烷
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_ch4；清单为E_ch4/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ch4)
  - 上限：max(H_ch4)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ch4
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化二氮 (`n2o`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气.

- 选定流: 一氧化二氮
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_n2o；清单为E_n2o/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_n2o)
  - 上限：max(H_n2o)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 n2o
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 一氧化碳 (`co`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气.

- 选定流: 一氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_co；清单为E_co/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_co)
  - 上限：max(H_co)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 co
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 氮氧化物 (`nox`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气. 本行以 kg NO2 当量计，仅采用一种报告路径。

- 选定流: 氮氧化物
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_nox；清单为E_nox/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_nox)
  - 上限：max(H_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 尾气颗粒物，小于2.5微米，排入空气 (`pm25`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气.

- 选定流: 尾气颗粒物，小于2.5微米，排入空气
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_pm25；清单为E_pm25/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pm25)
  - 上限：max(H_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 轮胎磨损颗粒物，排入空气 (`tyre_air`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气.

- 选定流: 轮胎磨损颗粒物，排入空气
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_tyre_air；清单为E_tyre_air/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_tyre_air)
  - 上限：max(H_tyre_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 tyre_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制动磨损颗粒物，排入空气 (`brake_air`)

尾气行仅含尾气，轮胎及制动行是互斥的非尾气质量，不能作为总颗粒物估算的重复子集。按路线和环境介质实测或有证据建模的排放；仅凭证据确认不发生；不得重复加入供应数据已含尾气.

- 选定流: 制动磨损颗粒物，排入空气
- 流属性/单位: 质量 / kg
- 数量规则: cp_operation采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_brake_air；清单为E_brake_air/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_operation`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_brake_air)
  - 上限：max(H_brake_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 brake_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：维护、清洗及制冷剂管理 (`maintenance`)

#### 输入

##### 产品流

###### 自来水 (`water`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_water；已归属量绕过共享分摊。n=B_water/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


车辆或服务站实际清洗用水.

- 选定流: 自来水
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water)
  - 上限：max(H_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 烷基苯磺酸钠清洗剂 (`detergent`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_detergent；已归属量绕过共享分摊。n=B_detergent/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


仅在实际配方匹配时；其他化学品须新建具体卡片.

- 选定流: 烷基苯磺酸钠清洗剂
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`

###### 乘用车充气轮胎 (`tyre`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_tyre；已归属量绕过共享分摊。n=B_tyre/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


与车辆匹配的实际替换轮胎；不用于不兼容的厢式车轮胎.

- 选定流: 乘用车充气轮胎
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`

###### 轻型厢式车充气轮胎 (`van_tyre`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_van_tyre；已归属量绕过共享分摊。n=B_van_tyre/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


实际匹配的厢式车替换轮胎.

- 选定流: 轻型厢式车充气轮胎
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`

###### 发动机润滑油 (`lubricant`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_lubricant；已归属量绕过共享分摊。n=B_lubricant/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


适用发动机的实际替换润滑油.

- 选定流: 发动机润滑油
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`

###### 锂离子动力电池 (`battery`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_battery；已归属量绕过共享分摊。n=B_battery/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


仅替换电池，明确化学体系及容量；不重复原装电池.

- 选定流: 锂离子动力电池
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`

###### 1,1,1,2-四氟乙烷 (`r134a`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_r134a；已归属量绕过共享分摊。n=B_r134a/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


实际外购R134a气体；库存与设备内充注量分开.

- 选定流: 1,1,1,2-四氟乙烷
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`

###### 2,3,3,3-四氟丙烯 (`r1234yf`)

必须执行的数量推导：cp_maintenance采集并原生换算、一次互斥归属得购入产品B_r1234yf；已归属量绕过共享分摊。n=B_r1234yf/Q；仅在互斥P集中按supplier_expansion以(n/R_p)*L_p展开一次，供应已含范围不另记。

原始采集及归一化条件：每参考流


实际外购R1234yf气体.

- 选定流: 2,3,3,3-四氟丙烯
- 流属性/单位: 质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`

#### 输出

##### 废物流

###### 废充气轮胎 (`waste_tyre`)

已识别废物流的实际外运；产生、暂存、外运和处理量分开.

- 选定流: 废充气轮胎
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance按本行实测外运、原生换算及一次互斥归属得D_waste_tyre；清单为D_waste_tyre/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tyre)
  - 上限：max(H_waste_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废发动机润滑油 (`waste_oil`)

已识别废物流的实际外运；产生、暂存、外运和处理量分开.

- 选定流: 废发动机润滑油
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance按本行实测外运、原生换算及一次互斥归属得D_waste_oil；清单为D_waste_oil/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_oil)
  - 上限：max(H_waste_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废锂离子动力电池 (`waste_battery`)

已识别废物流的实际外运；产生、暂存、外运和处理量分开.

- 选定流: 废锂离子动力电池
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance按本行实测外运、原生换算及一次互斥归属得D_waste_battery；清单为D_waste_battery/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_battery)
  - 上限：max(H_waste_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 车辆清洗废水 (`wastewater`)

已识别废物流的实际外运；产生、暂存、外运和处理量分开.

- 选定流: 车辆清洗废水
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance按本行实测外运、原生换算及一次互斥归属得D_wastewater；清单为D_wastewater/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wastewater)
  - 上限：max(H_wastewater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交外部处理的回收R134a (`waste_r134a`)

已识别废物流的实际外运；产生、暂存、外运和处理量分开.

- 选定流: 交外部处理的回收R134a
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance按本行实测外运、原生换算及一次互斥归属得D_waste_r134a；清单为D_waste_r134a/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r134a)
  - 上限：max(H_waste_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交外部处理的回收R1234yf (`waste_r1234yf`)

已识别废物流的实际外运；产生、暂存、外运和处理量分开.

- 选定流: 交外部处理的回收R1234yf
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance按本行实测外运、原生换算及一次互斥归属得D_waste_r1234yf；清单为D_waste_r1234yf/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r1234yf)
  - 上限：max(H_waste_r1234yf)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r1234yf
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 1,1,1,2-四氟乙烷，排入空气 (`leak134a`)

按refrigerant_balance记录设备内、未用库存或回收库存边界有证据的物种空气释放；回收、配对转移、非空气去向和未解释差额不是空气排放。

- 选定流: 1,1,1,2-四氟乙烷，排入空气
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_leak134a；清单为E_leak134a/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_leak134a)
  - 上限：max(H_leak134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 leak134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 2,3,3,3-四氟丙烯，排入空气 (`leak1234yf`)

按refrigerant_balance记录设备内、未用库存或回收库存边界有证据的物种空气释放；回收、配对转移、非空气去向和未解释差额不是空气排放。

- 选定流: 2,3,3,3-四氟丙烯，排入空气
- 流属性/单位: 质量 / kg
- 数量规则: cp_maintenance采集或有证据计算本行直接基本流，经原生换算及一次互斥归属得E_leak1234yf；清单为E_leak1234yf/Q，不作供应展开，也不再记入P、T或H。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_maintenance`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_leak1234yf)
  - 上限：max(H_leak1234yf)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 leak1234yf
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：实际废物处理及车辆退役 (`treatment`)

#### 输入

##### 产品流

###### 废充气轮胎机械造粒服务 (`treat_tyre`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 废充气轮胎机械造粒服务
- 流属性/单位: 质量 / kg
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_tyre，仅一次互斥归属；n=T_treat_tyre/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_tyre)
  - 上限：max(H_treat_tyre)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_tyre
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废润滑油再精炼服务 (`treat_oil`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 废润滑油再精炼服务
- 流属性/单位: 质量 / kg
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_oil，仅一次互斥归属；n=T_treat_oil/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_oil)
  - 上限：max(H_treat_oil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_oil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废锂离子动力电池湿法冶金回收服务 (`treat_battery`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 废锂离子动力电池湿法冶金回收服务
- 流属性/单位: 质量 / kg
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_battery，仅一次互斥归属；n=T_treat_battery/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_battery)
  - 上限：max(H_treat_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 车辆清洗废水好氧生物处理服务 (`treat_water`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 车辆清洗废水好氧生物处理服务
- 流属性/单位: 质量 / kg
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_water，仅一次互斥归属；n=T_treat_water/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_water)
  - 上限：max(H_treat_water)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收R134a销毁服务 (`treat_r134a`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 回收R134a销毁服务
- 流属性/单位: 质量 / kg
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_r134a，仅一次互斥归属；n=T_treat_r134a/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_r134a)
  - 上限：max(H_treat_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收R1234yf销毁服务 (`treat_r1234yf`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 回收R1234yf销毁服务
- 流属性/单位: 质量 / kg
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_r1234yf，仅一次互斥归属；n=T_treat_r1234yf/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_r1234yf)
  - 上限：max(H_treat_r1234yf)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_r1234yf
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废乘用车拆解服务 (`treat_car`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 报废乘用车拆解服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_car，仅一次互斥归属；n=T_treat_car/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_car)
  - 上限：max(H_treat_car)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_car
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废轻型厢式车拆解服务 (`treat_van`)

仅记录按已识别路线实际处理的量；供应向量已含处理不再计本行；待处理量另列可替换情景.

本卡是该具体技术路线的条件候选；须以实际处理合同、完成证书、技术说明及匹配供应向量证明废物品种、路线、处理边界及原生计量相同。替代路线须另建具体卡片；未知路线列为缺口，不排除本类别服务。无自动替代或回收抵扣。供应范围必须证明下游残余的各自种类、数量、去向和实际处理覆盖；拆解、造粒或回收本身不证明残余已完成处理。未含的后续残余另加具体外运/处理卡片且阶段互斥；缺证据则保留缺口或单独标记情景，到达实际证据时替换，不能相加。

- 选定流: 报废轻型厢式车拆解服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: cp_treatment采集本行路线匹配的实际处理原生量T_treat_van，仅一次互斥归属；n=T_treat_van/Q，以正且单位相容的R_t展开(n/R_t)*L_t一次。仅本卡拥有该处理阶段；不得同时由废物外运、上游供应或另一处理卡片展开。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_treat_van)
  - 上限：max(H_treat_van)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 treat_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 报废乘用车 (`retired_car`)

车辆实际报废外运；继续使用的二手出售不是废物，也不是避免生产抵扣.

本卡按具体车辆、退役决定、实测项数、交接日期及接收方联单记录实际车辆废物外运。记录外运D不要求处理完成证明，D也不是实际处理T。后续处理完成、技术路线及残余闭合仅在各自互斥的处理卡片核对；下游待处理保留为缺口或单独标记的可替换情景。

- 选定流: 报废乘用车
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: cp_treatment按本行实测外运、原生换算及一次互斥归属得D_retired_car；清单为D_retired_car/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_car)
  - 上限：max(H_retired_car)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_car
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废轻型厢式车 (`retired_van`)

车辆实际报废外运；继续使用的二手出售不是废物，也不是避免生产抵扣.

本卡按具体车辆、退役决定、实测项数、交接日期及接收方联单记录实际车辆废物外运。记录外运D不要求处理完成证明，D也不是实际处理T。后续处理完成、技术路线及残余闭合仅在各自互斥的处理卡片核对；下游待处理保留为缺口或单独标记的可替换情景。

- 选定流: 报废轻型厢式车
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: cp_treatment按本行实测外运、原生换算及一次互斥归属得D_retired_van；清单为D_retired_van/Q，仅作废物交接清单，不作供应展开。D不是处理量；实际处理另由互斥T卡片记账。
- 数值来源模式: `foreground_record`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `collected_record`
- 采集协议: `cp_treatment`
- 来源: `ec-vehicle-lca-2020`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_van)
  - 上限：max(H_retired_van)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_van
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_drivers | 所有过程 | 共享池p必须已知、有限且非负；p=0时直接B_j=0，即使D未知也不除法。p>0时，全部受益者、失败及空闲的驱动已知、完整、有限且非负，D=sum(d_all)必须正且有限，0<=d_j<=D，才计算B_j=p*d_j/D。正池D=0、缺失驱动、负值或非有限输入阻断并列缺口，不赋零。直接或已归属量不再分摊。价格、租金或保险额不是默认物理驱动。 |  |
| a_assets | asset | 所有五项资产卡仅采用原生原始资产等价路径。N_a是供应向量覆盖的原始完整资产数量(Item(s))，L_a是每正有限相容R_a项原始资产的制造向量。阶段起点残余比例f_k在[0,1]，来自原始数量减已记历史等价数量的对账；C_k为与残余同时冻结的正有限剩余可提供容量。原始计量导出全部受益及空闲的非负有限d_j且sum(d_j)<=C_k。B_aj=N_a*f_k*d_j/C_k为已归属原生Item(s)，不能再乘共享份额；(B_aj/Q)/R_a*L_a才是展开向量。阶段末f_close=f_k-sum_j(B_aj)/N_a，仅减本阶段已记量；另以N_a减全部历史及本阶段量对账，不能把历史再从f_k扣一次。寿命修订保留此残余并同步冻结新C，或版本化全量重述。提前退役的非负剩余依守恒责任规则记入最终受益层。 | ec-vehicle-lca-2020 |
| a_idle | operation | Q只计合同实际维持的可用权利，客户未行驶但权利仍可用的时间计入。未出租车队的空闲不是Q；其负担保留为独立空闲层并按完整车队期间的因果规则进入所报告服务，或仅在补充的全车队对账中明确未分配，该对账不是完整归一化服务结果，不能删除。完整归一化服务结果须按有证据的完整因果驱动分配适用空闲池。取消、失败或暂停时段不产生Q但保留资源负担。 |  |
| a_resale | treatment | 二手出售转移剩余负担及后续使用责任；不得把卖价当产出或将整车制造再次计为新车；无证据不授予替代新车或回收抵扣。回收方法及供应所含边界明确且仅计一次。 | ec-vehicle-lca-2020 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_asset | asset | 资产提供 | 原始资产等价数量及阶段台账 | 资产ID与原始完整配置；N_a；供应R_a与L_a范围；历史已记原生等价数量；阶段f_k及C_k；各受益及空闲原始秒与容量 | 核对采购制造及历史已记状态；从原始时长容量导出d_j；同步冻结残余与容量并分别核对本阶段及全历史 交付前必须执行的推导及核对：只产出B_aj=N_a*f_k*d_j/C_k项原生已归属等价数量；不产出向量H；f_close=f_k-sum(B_aj)/N_a，历史不重复扣；按supplier_expansion展开一次 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); s; h | 每次变化及期末 | 全历史、当前阶段及观测窗分别标识 | 全部车队及配套资产 | 每参考流 | 原始供应规模、正有限N/R/C、残余[0,1]及原始驱动与历史对账 |
| cp_operation | operation | 可用性、能源及排放 | 车辆合同区间及活动计量记录 | 车辆及合同ID；UTC起止；可用/暂停；替换关系；里程；驾驶用途；燃料期初期末及已记状态；采购转移损耗；充电电量；排放及碳组分 NO、NO2 的分项质量或 NOx 汇总量、原始报告基准、单位、覆盖区间及换算证据。 | 逐车核对合同、交接与故障记录；实测表计及油箱；客户与供应商活动互斥；原始发票不能代替燃烧量 交付前必须执行的推导及核对：同车同权利重叠区间取并集，替代车不重复计权利；A_s为互斥合格秒，Q=A_s/3600；资源先原生换算再归属B；同一里程不再乘占用份额 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 NOx 按 NO2 当量质量报告。仅对相同边界的 NO 和 NO2，千克 NO2 当量 = 千克 NO × 46/30 + 千克 NO2；若原始 NOx 以氮质量给出，则乘 46/14。比值来自名义摩尔质量。已按 NO2 当量报告的量直接采用，排除 N2O。 | s; km; kg; kWh; MJ; passenger-km | 逐事件、计量周期及期末 | 观测窗裁剪并追踪跨窗库存 | 租赁车辆、服务站及对应客户活动 | 每参考流 | 合同履约；里程及能源平衡；客户责任及缺失记录 |
| cp_maintenance | maintenance | 材料、废物及泄漏 | 维修清洗及制冷剂质量台账 | 车辆ID；零件/化学品品种；实测质量；批次已记状态；库存及设备充注期初期末；购入、转移、回收、外运、泄漏；废物产生/暂存/外运 逐物种非空气退出／转化；带气设备气量转入／转出；各边界独立空气释放证据；未解释差额及不确定性 | 核对具体维修作业及发票、称重、充注及回收记录，库存、设备和回收气分别平衡 按refrigerant_balance处理；调查差额而非直接记为空气释放，保留配对转移标识及有独立证据的互斥去向。 交付前必须执行的推导及核对：新供给上游按消耗及不可逆未用损失记账，已记回收/内部转移不再制造；净供给扣未用退回后不得再次抵扣；废物外运实测为主，库存平衡只核对 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s) | 逐作业及期末 | 观测窗及跨窗存量 | 实际车辆及维修承包商 | 每参考流 | 工单；批次负担状态；三套质量边界及废物联单 |
| cp_treatment | treatment | 实际下游处理 | 具体路线、完成处理及残余台账 | 废物/车辆ID；外运D与实际处理T数量日期；具体技术；供应R_t、L_t及已含阶段；各残余种类质量去向与处理完成量；未处理量及情景ID；二手转让剩余责任 | 逐批核对完成证书、技术说明及供应边界；从原生kg或整车项计实际T，不能用外运D代替；逐残余追溯后续处理 交付前必须执行的推导及核对：T按具体阶段互斥归属；仅匹配技术和供应R才展开，已含阶段不再记；未含残余另具体卡片，未知列缺口；待处理情景由实际替换不相加，无自动抵扣 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; Item(s) | 每批及期末 | 处理日期、观测窗和生命周期情景分别标识 | 处理商、后续残余接收方及退役车队 | 每参考流 | 处理完成与路线证明、原生量、正相容R、残余质量去向闭合及双计排查 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| availability_denominator | rental_output | Q=A_s/3600；A_s按cp_operation合格秒并集与责任互斥计算；Q>0且有限才归一化。 | A_s; cp_operation | Q |  |
| native_attribution | 所有清单行 | 原始量先按有证据的原生单位换算，再按a_drivers条件一次互斥归属；分别得到产品B、处理T、基本流E或外运D。直接或已归属量绕过共享分摊，资产B_aj已含d/C不再分摊；共享池已知有限非负，零池绕过D，正池须完整非负有限驱动及正有限D。继承H是已展开向量，既不当原生B也不再展开。 | cp_asset; cp_operation; cp_maintenance; cp_treatment | B; T; E; D; H |  |
| supplier_expansion | 所有清单行 | 仅选择归一化后展开：n_p=B_p/Q、n_t=T_t/Q。I=Σ_P(n_p/R_p)L_p+Σ_T(n_t/R_t)L_t+E/Q+H/Q；P与T为互斥产品和实际处理阶段，供应R正有限且单位相容。所有五项资产仅原生等价B_aj进入P，H不得重复这些资产。E为直接基本流而非供应产品；D仅外运清单，不在向量和式，不展开；H为继承已展开向量，只除Q。参考产出排除；不得回填I为B或再次除Q。L_a只含原始制造，原始完整规模与R_a匹配。 | B; T; Q; R; L; E; H | I |  |
| fuel_carbon | co2 | 对每种燃料分别计算：期初+采购+外部转入=期末+燃烧+未用退回+转出+不可逆损失。原生上游B为归属本服务且此前未记负担的已消耗燃料及不可逆损失，不是全部采购；已记负担的期初或转入批次不再制造。先区分净供给、燃烧、损失及残存；期初批次保留已入账状态。若用碳平衡，CO2=(C_oxidized_to_CO2-C_captured_from_that_CO2)*44/12；其他CH4、CO及残碳分别平衡，不得默认为完全氧化。实测净排气不再减捕集；生物源碳另具体卡片及来源。 | cp_operation | kg CO2 |  |
| refrigerant_balance | leak134a; leak1234yf | 按物种及固定采集区间分别核对未用库存、设备内和回收库存三个边界。每个边界：期初+外部／配对流入=期末+外部／配对流出+有证据空气释放+其他有证据非空气退出或转化+未解释差额。充注、回收和复用转移仅配对一次；带气设备转入／转出携带实测气量，不是空气排放。设备内候选差额=期初充注+实际注入+带气设备转入-期末充注-回收-带气设备转出-其他有证据非空气退出／转化。该差额不自动等于泄漏：只有边界完整相容、有独立物种泄漏证据、其他去向已核算或有证据证明不存在且测量不确定性已核对，才可作为空气释放估算。否则将未解释差额保留为manual_review，不记为空气排放或零。仅将三个边界中互斥的有证据空气释放合计一次进入leak134a/leak1234yf。新供应只记先前未记账且已消耗／损失的子批次数量；未用余量保留负担状态。采购和配对内部转移不是泄漏，也不重新制造已记账气体。 | cp_maintenance | leakage_kg |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

以下虚构非单位算例仅检验维度与守恒，不是经验默认值：A_s=5400秒给出Q=1.5。7.2MJ已归属产品为4.8MJ/参考流；R=2MJ、L为该2MJ供应向量，展开2.4L。资产原始N_a=2项，供应R_a=2项且L_a=100向量单位；历史已记原生0.4项，对应20向量单位，阶段f_k=0.8。原始剩余容量为两项资产各5小时，C_k=10资产小时；本阶段目标3、其他2、空闲1资产小时，B依次为0.48、0.32、0.16项，对应24、16、8向量单位。f_close=0.8-(0.48+0.32+0.16)/2=0.32，剩余0.64项、32向量单位和4资产小时；全历史对账2-0.4-0.96=0.64项，不再从f_k扣0.4。目标按Q展开为(0.48/1.5)/2*100=16向量单位/参考流。若阶段修订，0.32残余与新剩余容量一起冻结。另有直接排放E=0.6kg时仅E/Q=0.4kg；废轮胎外运D=12kg只记8kg/参考流外运，实际机械造粒T=9kg、供应R_t=3kg时仅(9/1.5)/3=2L_t进入向量；3kg待处理不再展开，最终证据替换其情景。p=0且D未知直接B=0，不除法；p=6而全部驱动为0导致D=0时阻断，不给零结果。设备制冷剂期初2kg、充入0.4kg、期末1.9kg、回收0.3kg且无设备转移，候选差额为0.2kg。只有独立证据支持空气释放0.2kg且其他去向有证据证明不存在，才闭合为泄漏；回收不是排放。若相反有证据表明0.2kg为非空气去向，空气释放为0kg；若去向未知，则保留0.2kg未解释差额，不推定为空气释放。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 所有清单行 | 每行特定身份及相容单位；未解决UUID与支持链明确，不能据此声称可发布 | 直读身份原件及实际物料证明 |
| dq_complete | 所有过程 | 实际路线全清单、零活动与待处理仍可追踪，供应包含范围逐项互斥 | 活动、边界及质量平衡 |
| dq_fit | rental_output | 功能层、配置、责任和时空完整；比较只在相容层或明确情景内 | 合同、设计、地区及时间记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_q | rental_output | Q未知、非正或无限时阻断；输出1 Item(s)必须正好对应声明的单车3600秒。无故障记录不自动证明可用。 |  |
| v_inventory | 所有清单行 | 逐行按流类型核对：P为购入产品B/Q后展开一次；T为实际处理T/Q后展开一次且阶段互斥；E为直接基本流E/Q，不展开；D为废物外运D/Q，仅交接台账，不展开；H为继承已展开向量H/Q，不再展开；参考产出不进入和式。核对协议、单位、发生证据、原始量及一次归属；资产等价数量、燃料碳、制冷剂、供应所含及残余处理守恒不得双计。 |  |
| v_scope | 所有过程 | 报告未解决身份、分类、客户实际行驶、未评估资产及设施、处理路线及残余覆盖缺口。共享池已知有限非负；正池驱动完整有限非负且D>0有限、d_j<=D；不满足则阻断，零池绕过D。资产N_a>0、R_a>0、C_k>0且有限，f_k在[0,1]及全部驱动总和不超C_k；未知或非法均阻断。自动检查未覆盖的代数人工审核，不宣称完整通过。 | ec-vehicle-lca-2020 |
| verify_nox_basis | nox | 拒绝将 NOx 总量与同一排放的分项相加。物种组成或质量口径不明且无法换算时保留缺口。 | ec-vehicle-lca-2020 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 已声明功能层的单车小时租赁服务生命周期 |
| allowed_use | 按匹配配置、责任、实际用途及供应边界使用；保存原始引用量 |
| excluded_use | 未经功能比对的交通方式排名；金融租赁；将小时当车辆公里；科学或翻译审批声明 |
| required_metadata | 全部限定信息、Q、资产阶段、原始供应R、车辆实际使用、空闲、排除、版本及原始来源 |
| required_quality_disclosure | 身份与测量缺口、人工审核范围、用户运行模块、未处理量、已含边界及情景不确定性 |
| update_trigger | 车型、用途、动力、责任、寿命、供应或处理证据改变 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-2025 | official_guidance | UNSD, CPC Version 3.0 explanatory notes, 30 June 2025, PDF pp.396–399. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 仅分类范围、父类与排除；不是环境系数。 |
| ec-vehicle-lca-2020 | literature | European Commission; Ricardo, ifeu, E4tech. Determining the environmental impacts of conventional and alternatively fuelled vehicles through LCA. Final report issue 3, 13 July 2020, PDF pp.69–72 and302–305 (printed26–29 and259–262). https://climate.ec.europa.eu/document/download/799b37ba-7d91-484a-97e2-f0cb36dd57f0_en?filename=2020_study_main_report_en.pdf | 车辆制造、维护、使用能源/排放及退役的生命周期逻辑、功能可比性及研究局限；不采纳数值默认值、基础设施统一排除、回收抵扣或租赁时间等价。Q、分摊、库存及向量公式是本PCR显式前景核算规则。 |
