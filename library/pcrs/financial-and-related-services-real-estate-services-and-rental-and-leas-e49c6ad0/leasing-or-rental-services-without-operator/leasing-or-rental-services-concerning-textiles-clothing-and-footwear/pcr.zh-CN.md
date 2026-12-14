---
pcr_id: pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-textiles-clothing-and-footwear
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 纺织品、服装及鞋类租赁服务

## 1. 范围与适用性

本 PCR 覆盖跨品牌无操作人员纺织品、服装、鞋及相关配件经营租赁。以功能、尺码/合身、材料、状态、清洁验收及事件时长分层；礼服、戏服、首饰、帽子、假发和鞋类保持可见。各资产卡为具体可采集候选，不将类别缩为棉服。清洁及修补是出租服务所需的内含过程时纳入；单独售卖清洁及制服供应不成为本参考产出。

下列守恒账本与采集规则是本 PCR 的作者提出方法，需实测、适用性与科学审查；历史文献仅支持限定的分类及过程逻辑，不给通用寿命、清洁配方、年租次或改善率。实际鞋类与非纺配件清洁/消毒方法、供应方数据及终端路径未获现场证据时，必须披露缺项，不能将候选卡当经验结论。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0.leasing-or-rental-services-without-operator.leasing-or-rental-services-concerning-textiles-clothing-and-footwear |
| classification_refs | CPC 3.0:73260 |
| covered_products | 跨品牌纺织品、服装、礼服、戏服、鞋及相关首饰、帽子、假发经营租赁 |
| excluded_products | 家用纺织品租赁73250；含定期清洁的制服供应97130；单独水洗/干洗；销售、金融租赁及表演服务 |
| representative_product | 一个声明功能层、尺码/合身、状态及 D 时长的单件物品或一双鞋的完成租赁事件；不设默认材料/寿命 |
| production_route | 原始资产制造/取得→经营库存/试穿→交付使用/归还→实际清洁/修补→再出租或报废→有证据处理 |
| market_state | 保持出租方所有权或经营责任的可穿用/使用物品；明确事件与清洁状态 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 提供声明功能、尺码/合身、状态和清洁验收的单件物品或一双鞋的租赁使用 |
| How much | 1 个已完成且合格的单件租赁事件；一双鞋为一个明确完整资产 |
| How well | 按合同验收功能/合身/状况/清洁；不得比较功能不等效物品；失败与替换责任另记 |
| How long or cycle | 声明实际事件起止及 D 小时/天；D 为限定信息而非隐含乘数，不设默认时长或寿命 |
| reference_flow_link | rental_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 满足限定条件的纺织品、服装或鞋类租赁事件 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 功能层；单件/一双及套装构成；材料/BOM；尺码/合身；状况和清洁验收；D起止；所有权/经营责任；Q期间；清洁/修补/运输及处理边界；资产/阶段历史与未来容量；观测/情景范围 |

必需限定信息必须在具体数据包声明。计数属性/单位组已核实，但服务流 UUID 未解决；计数支持不能替代服务身份或证明任意事件等效。套装应分物品建账并声明功能组合，不能把多件物品未说明地折为一件。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_service | 参考产品 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Q 为同一功能层与 D 的已完成合格事件数；仅通过实测批次/物品记录建立清洁桥接，kg 或天不能通兑事件。 |
| m_energy | operation_electricity; clean_electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1 kWh=3.6 MJ；电表量分配后转换；属性名称不证明供方、电压或发电组合。 |
| m_native | 所有清单行 | 清单行特定原生流属性 | 清单行原生单位 | 保留原生 B 与供应方 R 的单位/状态；kg、m3、Item(s)、tkm、vehicle-km、人千米不能互换，浓度/密度/焓/质量换算须实测适用基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原始资产制造/材料及供应方原始参考，连同继承库存已记账/剩余负荷凭证 |
| starting_condition_role | 上游接口和历史守恒入口，不是免负荷清洁交接 |
| product_classification_scope | CPC 3.0:73260 |
| recursive_input_rule | 同类别原生服务以明确 R 和 V 阶段覆盖截断递归；其包含资产和能源不重复展开 |
| upstream_dataset_requirement | 匹配功能、材料/部件、技术、地域、时间及原生参考/阶段；缺少或不兼容数据明确未决 |
| disclosure | 报告功能层、合同责任、资产/阶段历史、实际清洁/修补和交通、处理状态、观测及未来情景、缺项与不确定性 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_scope | 全部租赁功能层 | 纳入跨品牌无操作人员经营租赁/出租的纺织品、服装、礼服、戏服、鞋及相关首饰、帽子和假发。家用纺织品属73250；含定期清洁的制服供应属97130；单独水洗/干洗是独立产品。纯金融、所有权销售及入场/表演服务不属于此租赁产出。时长不决定 CPC 分类。 | unsd-cpc3-2025 |
| b_full_life | 生命周期接口 | 纳入原始制造的纤维/材料/部件/组装及入场运输，已归属库存/储存/试穿，实际清洁/干燥/熨烫和重复作业，修补、配送与服务引起的取还出行，损失和报废，以及实际或独立标记的前瞻处理。完整购入资产使用兼容上游数据集，不再加其包含的纤维或工厂能源。鞋类皮革分配、胶黏剂 VOC 及混合材料去向保留明确上游敏感性/缺项。设施及支撑设备须有证据支持的原生贡献，否则量化/披露范围缺项。 | jrc-textiles-2017, jrc-footwear-2015 |
| b_routes | 条件路径与类别覆盖 | 清单卡为原子示例，不是类别限制或通用配方。每种实际材料、化学品、燃料、制冷剂、涂层、配件部件、基本物种及废物分别建立卡片。水洗、溶剂及鞋/配件路径仅依据实际材料兼容经营者/技术/SDS证据选择。新增锅炉或燃烧须逐种燃料和物种特定烟气依据；不得推断二氧化碳当量交换。未知化学性质、清洁/消毒效力或接收路径是缺项，不能作零或默认填埋。 | jrc-textiles-2017, jrc-footwear-2015, epa-ap42-dryclean |
| b_supplier | 同类别递归及供应方投入 | 购入等效租赁或清洁为原生服务投入，须有其明确参考 R 与经核实向量 V 阶段覆盖；在该供应方边界停止递归，并从前景展开排除其内含资产/能源/处理。明确检查互补遗漏阶段。计数属性只支持可计数基准，不代表租赁产品身份。 |  |
| b_horizon | 观测与前瞻义务 | 观测与前瞻结果分别报告。未来修补/报废/处理情景保留原生数量/参考、原受益者、假设日期及不确定性。不含未来义务的期间观测不能称为完整前瞻生命周期。后续实际数据替换同范围情景或仅一次记入版本化差额；不得默增第二份负荷。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_assets | 原始出租资产及支撑设备 | required | 自有/承担负荷资产；按实际材料/配置建立卡片 | 前景归属及供应方接口 | 寿命原生资产贡献；所有受益者 |
| p_operation | 限定租赁经营 | required | 每个报告租赁功能层 | 前景归属及供应方接口 | Q 个已完成合格单件租赁事件 |
| p_clean | 实际物品清洁与周转 | conditional | 观测到的水洗、干洗或鞋类/配件过程及重复作业 | 前景归属及供应方接口 | 实际批次对应原产生事件 |
| p_repair | 实际修补与恢复 | conditional | 观测到的具体部件修补/更换 | 前景归属及供应方接口 | 实际修补工单归属受益者 |
| p_transport | 配送、包装及取还出行 | conditional | 观测到的服务相关运输与包装 | 前景归属及供应方接口 | 与 Q 关联的货运及实际出行 |
| p_end | 报废及经核实处理完成 | required | 始终需要废物账本；仅有完成证据才确认实际处理 | 前景归属及供应方接口 | 原产生队列 Q_g 或独立寿命义务 |

所有卡片已按每参考流列示最终基准，但采集须保留原生总量、分配责任及供应方参考；按第8节展开并仅归一化一次。具体过程不存在需有发生/不发生证据；未知不能填 not_applicable。其他实际物品/材料/技术必须扩展为各自原子卡及所属协议。

### 过程：原始出租资产及支撑设备（`p_assets`）

#### 输入

##### 产品流

###### 棉机织礼服（`asset_cotton_dress`）

必须执行的数量推导：按 asset_phase 得到原生数量 B_asset，执行 expand_native 后用 normalize_once 归一化，另保留原生 B_asset/Q 每参考流；原始 N0 为购入物品数，并非租赁事件数。

原始采集及归一化条件：每参考流


仅在使用这一确切材料/配置时适用。一件明确完整的礼服计为一个资产；套装须逐件记录构成，不得默折为一件。不设纺织品含量阈值，不替换材料。

- 选定流：棉机织礼服
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：`jrc-textiles-2017`

###### 聚酯针织戏服（`asset_polyester_costume`）

必须执行的数量推导：按 asset_phase 得到原生数量 B_asset，执行 expand_native 后用 normalize_once 归一化，另保留原生 B_asset/Q 每参考流；原始 N0 为购入物品数，并非租赁事件数。

原始采集及归一化条件：每参考流


仅在使用这一确切材料/配置时适用。一件明确完整的戏服单件计为一个资产；套装须逐件记录构成，不得默折为一件。不设纺织品含量阈值，不替换材料。

- 选定流：聚酯针织戏服
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：`jrc-textiles-2017`

###### 皮革鞋面橡胶外底鞋（一双）（`asset_leather_shoes`）

必须执行的数量推导：按 asset_phase 得到原生数量 B_asset，执行 expand_native 后用 normalize_once 归一化，另保留原生 B_asset/Q 每参考流；原始 N0 为购入物品数，并非租赁事件数。

原始采集及归一化条件：每参考流


仅在使用这一确切材料/配置时适用。一双匹配鞋（明确两只鞋的构成）计为一个资产；其他套装须逐件记录构成，不得默折为一件。不设纺织品含量阈值，不替换材料。

- 选定流：皮革鞋面橡胶外底鞋（一双）
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：`jrc-footwear-2015`

###### 黄铜装饰项链（`asset_brass_necklace`）

必须执行的数量推导：按 asset_phase 得到原生数量 B_asset，执行 expand_native 后用 normalize_once 归一化，另保留原生 B_asset/Q 每参考流；原始 N0 为购入物品数，并非租赁事件数。

原始采集及归一化条件：每参考流


仅在使用这一确切材料/配置时适用。一件明确完整的项链计为一个资产；套装须逐件记录构成，不得默折为一件。不设纺织品含量阈值，不替换材料。

- 选定流：黄铜装饰项链
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 聚丙烯腈纤维假发（`asset_acrylic_wig`）

必须执行的数量推导：按 asset_phase 得到原生数量 B_asset，执行 expand_native 后用 normalize_once 归一化，另保留原生 B_asset/Q 每参考流；原始 N0 为购入物品数，并非租赁事件数。

原始采集及归一化条件：每参考流


仅在使用这一确切材料/配置时适用。一件明确完整的假发计为一个资产；套装须逐件记录构成，不得默折为一件。不设纺织品含量阈值，不替换材料。

- 选定流：聚丙烯腈纤维假发
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 羊毛毡帽（`asset_wool_hat`）

必须执行的数量推导：按 asset_phase 得到原生数量 B_asset，执行 expand_native 后用 normalize_once 归一化，另保留原生 B_asset/Q 每参考流；原始 N0 为购入物品数，并非租赁事件数。

原始采集及归一化条件：每参考流


仅在使用这一确切材料/配置时适用。一件明确完整的帽子计为一个资产；套装须逐件记录构成，不得默折为一件。不设纺织品含量阈值，不替换材料。

- 选定流：羊毛毡帽
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 工业电动水洗机（`asset_washer`）

必须执行的数量推导：对实际洗衣机清单按 asset_phase 得到原生数量 B_asset，执行 expand_native 后用 normalize_once 归一化，另保留原生 B_asset/Q 每参考流。

原始采集及归一化条件：每参考流


仅对自有或独立承担负荷的设备；出租服装与设备的容量分别核算。

- 选定流：工业电动水洗机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：`jrc-textiles-2017`

#### 输出

### 过程：限定租赁经营（`p_operation`）

#### 输入

##### 产品流

###### 交流电（`operation_electricity`）

必须执行的数量推导：已归属计量千瓦时 * 3.6；使用 pool_share 后执行 normalize_once。

原始采集及归一化条件：每参考流


门店、预订、试穿与责任库存储用电；与清洁分表互斥，避免重叠。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_operation`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_operation_electricity)
  - 上限：max(H_operation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 operation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 产品流

###### 满足限定条件的纺织品、服装或鞋类租赁事件（`rental_service`）

必须执行的数量推导：每参考流 1 Item(s)；观测期间完成且合格的单件租赁事件为 Q。

原始采集及归一化条件：每参考流


一个明确功能层和事件时长 D；不跨层合并，不把未说明构成的整套计作一件。

- 选定流：满足限定条件的纺织品、服装或鞋类租赁事件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_operation`
- 来源：`unsd-cpc3-2025`, `ghg-product-2011`

### 过程：实际物品清洁与周转（`p_clean`）

#### 输入

##### 产品流

###### 交流电（`clean_electricity`）

必须执行的数量推导：已归属批次电量千瓦时 * 3.6；执行 cleaning_bridge 后执行 normalize_once。

原始采集及归一化条件：每参考流


实际水洗、干燥、熨烫、溶剂回收或配件/鞋类设备；纳入失败与重复批次。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`jrc-textiles-2017`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_clean_electricity)
  - 上限：max(H_clean_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 clean_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 自来水（`clean_water`）

必须执行的数量推导：已归属计量水体积；执行 cleaning_bridge 后执行 normalize_once。

原始采集及归一化条件：每参考流


实际湿式清洗或干洗冷却耗水；不能假定每种物品都适合水洗。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`jrc-textiles-2017`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_clean_water)
  - 上限：max(H_clean_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 clean_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外购饱和蒸汽（`clean_steam`）

必须执行的数量推导：供应方计量焓减去回流冷凝水焓，保留实测状态基准；执行 cleaning_bridge 后执行 normalize_once。

原始采集及归一化条件：每参考流


仅实际外购蒸汽；此边界内不重复计入供汽锅炉燃料/烟气。

- 选定流：外购饱和蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`jrc-textiles-2017`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_clean_steam)
  - 上限：max(H_clean_steam)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 clean_steam
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 碳酸钠（`clean_sodium_carbonate`）

必须执行的数量推导：按 consumable_stock 核对浓度与库存的实测新鲜化学品净消耗；执行 cleaning_bridge 后执行 normalize_once。

原始采集及归一化条件：每参考流


仅在配方/SDS及批次加料确认此化学物质时适用；这是候选组分，并非强制配方。

- 选定流：碳酸钠
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`

###### 直链烷基苯磺酸钠（`clean_surfactant`）

必须执行的数量推导：按 consumable_stock 核对浓度与库存的实测新鲜化学品净消耗；执行 cleaning_bridge 后执行 normalize_once。

原始采集及归一化条件：每参考流


仅在配方/SDS及批次加料确认此化学物质时适用；这是候选组分，并非强制配方。

- 选定流：直链烷基苯磺酸钠
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`

###### 四氯乙烯（`clean_pce`）

必须执行的数量推导：按 consumable_stock 核对浓度与库存的实测新鲜化学品净消耗；执行 cleaning_bridge 后执行 normalize_once。

原始采集及归一化条件：每参考流


仅对经营者确认的四氯乙烯干洗路径，需实际设备与溶剂账本。历史 EPA 图不证明目前采用或法律许可。

- 选定流：四氯乙烯
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`epa-ap42-dryclean`

###### 乙醇（`clean_ethanol`）

必须执行的数量推导：按 consumable_stock 核对浓度与库存的实测新鲜化学品净消耗；执行 cleaning_bridge 后执行 normalize_once。

原始采集及归一化条件：每参考流


仅在实际鞋类/配件协议和 SDS 证明使用乙醇时适用；不主张消毒效力或通用配方。

- 选定流：乙醇
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`

#### 输出

##### 废物流

###### 废水洗浴液（`wet_effluent`）

必须执行的数量推导：实测产生体积及独立污染物检测；waste_link 保留产生时 Q_g。

原始采集及归一化条件：每参考流


实际水相排出；确认污水管网/场内接收者及转移质量；处理完成另立账本。

- 选定流：废水洗浴液
- 流属性/单位：体积 / m3
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`jrc-textiles-2017`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_wet_effluent)
  - 上限：max(H_wet_effluent)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 wet_effluent
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含四氯乙烯蒸馏残渣（`pce_residue`）

必须执行的数量推导：称量产生残渣及其中四氯乙烯质量分数、库存和外运数量；使用 waste_link。

原始采集及归一化条件：每参考流


仅实际溶剂蒸馏路径；不能由残渣名称推断焚烧。

- 选定流：含四氯乙烯蒸馏残渣
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`epa-ap42-dryclean`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pce_residue)
  - 上限：max(H_pce_residue)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pce_residue
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废四氯乙烯溶剂滤芯（`pce_filter`）

必须执行的数量推导：称量含残留溶剂废滤芯，另列干滤芯质量；使用 waste_link。

原始采集及归一化条件：每参考流


仅实际更换滤芯时适用，与蒸馏残渣分开。

- 选定流：废四氯乙烯溶剂滤芯
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`epa-ap42-dryclean`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pce_filter)
  - 上限：max(H_pce_filter)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pce_filter
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 四氯乙烯，空气（`pce_air`）

必须执行的数量推导：按 solvent_balance 使用物种特定的实测排气/逸散四氯乙烯质量或经核实溶剂衡算；不得套用二氧化碳因子。

原始采集及归一化条件：每参考流


仅实际四氯乙烯排放；溶剂缺口保留明确缺项，不能自动全作空气排放。

- 选定流：四氯乙烯，空气
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_clean`
- 来源：`epa-ap42-dryclean`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pce_air)
  - 上限：max(H_pce_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pce_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：实际修补与恢复（`p_repair`）

#### 输入

##### 产品流

###### 聚酯缝纫线（`repair_thread`）

必须执行的数量推导：按 consumable_stock 核对实际净消耗，归属修补工单后执行 normalize_once。

原始采集及归一化条件：每参考流


仅对实际匹配修补及 SDS/部件身份；其他金属、毛发纤维、胶黏剂和涂层须另立具体卡片。

- 选定流：聚酯缝纫线
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_repair`
- 来源：`jrc-textiles-2017`

###### 硫化橡胶鞋外底（`repair_outsole`）

必须执行的数量推导：按 consumable_stock 核对实际净消耗，归属修补工单后执行 normalize_once。

原始采集及归一化条件：每参考流


仅对实际匹配修补及 SDS/部件身份；其他金属、毛发纤维、胶黏剂和涂层须另立具体卡片。

- 选定流：硫化橡胶鞋外底
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_repair`
- 来源：`jrc-footwear-2015`

###### 水性聚氨酯鞋用胶黏剂（`repair_adhesive`）

必须执行的数量推导：按 consumable_stock 核对实际净消耗，归属修补工单后执行 normalize_once。

原始采集及归一化条件：每参考流


仅对实际匹配修补及 SDS/部件身份；其他金属、毛发纤维、胶黏剂和涂层须另立具体卡片。

- 选定流：水性聚氨酯鞋用胶黏剂
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_repair`
- 来源：`jrc-footwear-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_repair_adhesive)
  - 上限：max(H_repair_adhesive)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 repair_adhesive
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

### 过程：配送、包装及取还出行（`p_transport`）

#### 输入

##### 产品流

###### 公路货物运输服务（`road_freight`）

必须执行的数量推导：仅载货包装货物吨数 * 实际载货段千米；transport_bridge 核实供应方覆盖并分配原生吨千米，再执行 expand_native 和 normalize_once。

原始采集及归一化条件：每参考流


仅实际载货取货/交付/退回货运。使用已核实装载率及空驶覆盖的供应方吨千米参考；若覆盖已含空驶/回程，不得对同范围另加空驶行。覆盖未知保留缺项；车辆千米不能加进吨千米。

- 选定流：公路货物运输服务
- 流属性/单位：货物运输（质量×距离） / tkm
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`

###### 公路货运车辆空驶作业服务（`empty_vehicle_operation`）

必须执行的数量推导：按 transport_bridge，以实测空驶距离及完整因果工单份额得到 B_ev=e_ev*s_target，单位 vehicle-km；按 B_ev/R_ev*V_ev 展开，再用匹配 Q 执行 normalize_once。不得将 B_ev 加入吨千米。

原始采集及归一化条件：每参考流


仅适用于有独立证据且未被任何已选供应方吨千米数据集或其他实际车队清单覆盖的空驶段。按实际车型、动力系统、地域和运行状态匹配原生车辆千米参考 R_ev 及环境交换向量 V_ev。匹配或供应方边界未知时保留缺项；不能因载货质量为零而将空驶负荷作零。

- 选定流：公路货运车辆空驶作业服务
- 流属性/单位：车辆行驶距离 / vehicle-km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`

###### 乘用车客运服务（`customer_travel`）

必须执行的数量推导：观测归属的人千米；明确出行目的及份额；执行 normalize_once。

原始采集及归一化条件：每参考流


仅按声明研究边界纳入因服务引起的取还出行；未知方式/距离为缺项。

- 选定流：乘用车客运服务
- 流属性/单位：旅客运输（人数×距离） / passenger-km
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`

###### 低密度聚乙烯服装罩（`pack_cover`）

必须执行的数量推导：按 consumable_stock 计量消耗/损失材料；可重复使用批次改按 asset_phase，以原始千克及独立容量核算。

原始采集及归一化条件：每参考流


仅实际材料；同批可重复使用物的购入份额与不可逆消耗不能重叠。

- 选定流：低密度聚乙烯服装罩
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`

###### 瓦楞纸板运输箱（`pack_box`）

必须执行的数量推导：按 consumable_stock 计量消耗/损失材料；可重复使用批次改按 asset_phase，以原始千克及独立容量核算。

原始采集及归一化条件：每参考流


仅实际材料；同批可重复使用物的购入份额与不可逆消耗不能重叠。

- 选定流：瓦楞纸板运输箱
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`

#### 输出

### 过程：报废及经核实处理完成（`p_end`）

#### 输入

##### 产品流

###### 市政污水处理服务（`aqueous_treatment`）

必须执行的数量推导：按 treatment_completion 记录实际完成且匹配废水体积，再除原始产生时 Q_g；待处理体积另列。

原始采集及归一化条件：每参考流


仅确认市政接收及处理完成且供应方覆盖兼容时适用；不是所有废水的默认路径。

- 选定流：市政污水处理服务
- 流属性/单位：体积 / m3
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_aqueous_treatment)
  - 上限：max(H_aqueous_treatment)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 aqueous_treatment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 含四氯乙烯蒸馏残渣危险废物焚烧服务（`pce_incineration`）

必须执行的数量推导：按 treatment_completion 记录实际完成残渣质量和原 Q_g；当期经营处理不能自动获得寿命份额。

原始采集及归一化条件：每参考流


仅经营者转移联单、化学性质和完成证明支持这一确切许可技术时适用；回收/其他技术另立原子卡。

- 选定流：含四氯乙烯蒸馏残渣危险废物焚烧服务
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_pce_incineration)
  - 上限：max(H_pce_incineration)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 pce_incineration
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 报废棉机织礼服（`retired_cotton_dress`）

必须执行的数量推导：计量与原始资产历史关联的实际报废质量；使用 waste_link；处理与制造剩余负荷互斥。

原始采集及归一化条件：每参考流


仅实际不可逆报废；转售/再用是带负荷凭证的产品状态转移，不能自动作废物或抵扣。

- 选定流：报废棉机织礼服
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 来源：`jrc-textiles-2017`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_cotton_dress)
  - 上限：max(H_retired_cotton_dress)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_cotton_dress
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废聚酯针织戏服（`retired_polyester_costume`）

必须执行的数量推导：计量与原始资产历史关联的实际报废质量；使用 waste_link；处理与制造剩余负荷互斥。

原始采集及归一化条件：每参考流


仅实际不可逆报废；转售/再用是带负荷凭证的产品状态转移，不能自动作废物或抵扣。

- 选定流：报废聚酯针织戏服
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 来源：`jrc-textiles-2017`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_polyester_costume)
  - 上限：max(H_retired_polyester_costume)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_polyester_costume
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废皮革鞋面橡胶外底鞋（一双）（`retired_leather_shoes`）

必须执行的数量推导：计量与原始资产历史关联的实际报废质量；使用 waste_link；处理与制造剩余负荷互斥。

原始采集及归一化条件：每参考流


仅实际不可逆报废；转售/再用是带负荷凭证的产品状态转移，不能自动作废物或抵扣。

- 选定流：报废皮革鞋面橡胶外底鞋（一双）
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 来源：`jrc-footwear-2015`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_leather_shoes)
  - 上限：max(H_retired_leather_shoes)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_leather_shoes
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废黄铜装饰项链（`retired_brass_necklace`）

必须执行的数量推导：计量与原始资产历史关联的实际报废质量；使用 waste_link；处理与制造剩余负荷互斥。

原始采集及归一化条件：每参考流


仅实际不可逆报废；转售/再用是带负荷凭证的产品状态转移，不能自动作废物或抵扣。

- 选定流：报废黄铜装饰项链
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_brass_necklace)
  - 上限：max(H_retired_brass_necklace)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_brass_necklace
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废聚丙烯腈纤维假发（`retired_acrylic_wig`）

必须执行的数量推导：计量与原始资产历史关联的实际报废质量；使用 waste_link；处理与制造剩余负荷互斥。

原始采集及归一化条件：每参考流


仅实际不可逆报废；转售/再用是带负荷凭证的产品状态转移，不能自动作废物或抵扣。

- 选定流：报废聚丙烯腈纤维假发
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_acrylic_wig)
  - 上限：max(H_retired_acrylic_wig)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_acrylic_wig
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报废羊毛毡帽（`retired_wool_hat`）

必须执行的数量推导：计量与原始资产历史关联的实际报废质量；使用 waste_link；处理与制造剩余负荷互斥。

原始采集及归一化条件：每参考流


仅实际不可逆报废；转售/再用是带负荷凭证的产品状态转移，不能自动作废物或抵扣。

- 选定流：报废羊毛毡帽
- 流属性/单位：质量 / kg
- 数量规则：每参考流的已推导原生交换数量
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_end`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_retired_wool_hat)
  - 上限：max(H_retired_wool_hat)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 retired_wool_hat
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

以下守恒细化是作者提出的前景账本；GHG来源仅支持细分与有依据分配原则，不声称外部标准给出本阶段公式。

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 共享原生池 | 优先直接按资产/工单/仪表细分。对不可避免的正原生池 T，以 B=T*d_target/sum(d_all) 分配；责任须完整、有限、非负、兼容，分母为正，含其他顾客、失败作业及闲置责任。已归属 B 不再分配。零池绕过除法；正池容量未知即未解决。租金或服装价格不能自动作分配因子。 | ghg-product-2011 |
| a_asset | 每个可重复资产及材料批次 | 保留原生原始购入 N0 及供应方参考 R>0。阶段开始固定剩余比例 f∈[0,1] 及有依据的剩余责任容量 C>0；阶段责任在全部受益功能层及闲置/失败责任间划分 C。先按 B=N0*f*d/C 分配再展开。阶段记账后剩余原生义务为 N0*f-sum(B_phase)；下一阶段仅固定该余量和新论证的 C。历史记账不回收；改变寿命不能重新产生 N0。报废时以历史、当期及剩余责任核对全部原始 N0；剩余量经有依据的责任受益者分配，否则保留明确未决责任，不能除以当期零产出或删除。 |  |
| a_consumables | 消耗或损失的既有库存 | 新鲜消耗采用期初+新鲜收货+未用调入-期末-退回-未用调出，含实测过程损失，与可重复资产份额互斥。对已记账继承库存，将原生物理领用与尚未记账的结转向量区分，不再购入/制造一次。分别记录历史已记账部分、结转原生/向量基准及不可逆未用损失；损失的未用结转负荷归责任受益者或保留未决，不能丢弃。内部溶剂回收属循环，不是新鲜购入或避免生产抵扣。 按 consumable_stock 逐批核对。未用调拨与收货、退回、耗用和损失互斥，内部调拨相抵，原记账历史和剩余制造负担随批次转给接收方一次。 |  |
| a_treatment | 经营废物及独立耐用义务 | 产生、储存、外运、接收及完成为不同状态。经营废物处理属于原产生队列 Q_g，包括早期储存废物；不能仅因存在处理服务就按资产寿命分配。只有独立证实的寿命义务才有原生原始 L0/参考 R_o 及 obligation_phase 下独立剩余比例/容量/历史，含全部寿命受益者；不能把报废总量除末期 Q。实际完成仅替换匹配情景一次，或记入可审计且保留受益者的版本化差额。 |  |
| a_vector | 原生量与展开量 | 份额作用于各自单位的原生量。对兼容供应方参考 R，仅按 B/R*V 展开。V 是每 R 的展开环境交换向量，不是原生质量/资产数，也不是影响得分；不能再对 V 作资产分摊或重复加供应方内含基本交换。汇总互斥已归属向量后仅除匹配 Q 一次。共产品/再生方法须明确范围及敏感性；归还、修补、转售或外运废物不自动获得避免生产收益。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

采集结果交付约定：数量规则声明在参考流基准上的最终原生交换数量。流卡的必须执行数量推导及协议采集方法仍为规范要求，包含全部计算规则引用、换算、归属、库存平衡、原生量与展开向量区分及匹配Q。汇总规则标识交付结果基准，不声称原始观测已归一。供应展开得到独立环境清单向量，不得把它作为同一原生交换的实体分子重复记账。计量基准检查只核对已声明的最终基准，不证明所保留推导的算术、经验输入、适用性或科学批准。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_assets | p_assets | 原生资产贡献 | 资产清单及负荷账本 | asset_id；配置/材料/部件；供应方原始参考 R 及原生单位；N0；原始容量；阶段期初剩余比例 f 和容量 C；所有受益者阶段责任 d；历史及本阶段记账；剩余义务；设备尺寸；参考向量 V 阶段覆盖 | 计数验收资产或以经校准记录称量材料批次；将发票/BOM关联供应方数据集；按跟踪状况、修补及服务历史独立论证剩余合格事件容量。建筑、洗衣/干衣/干洗设备及门店设施须独立原生清单和容量，不得使用名义机器质量。 交付前必须执行的推导及核对：asset_phase 分配原生 B；执行 expand_native 后执行 normalize_once；不重复制造 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); kg; 事件等效责任量 | 购入、每次阶段变更及报废 | 完整资产历史及剩余范围 | 所有持有人、场址及受益功能层 | 每参考流 | 资产清单、历史分配凭证、容量、阶段签字、供应方 R/V 边界 |
| cp_operation | p_operation | 参考产出及经营用电 | 已完成合同、验收及电表账本 | 功能层；单件/一双身份；尺码/合身程度；材料；状态和清洁验收；D 事件起止；Q；取消/失败/替换/闲置记录；电表千瓦时；全部场址服务责任 | 将签字交接/归还和验收与预订及库存核对，仅计完成的功能事件；经营与清洁分表；保留试穿失败及闲置责任。 交付前必须执行的推导及核对：同一功能层和 D 内的 Q；对完整原生电量池执行 pool_share；3.6 MJ/kWh；执行 normalize_once 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | Item(s); 声明 D 的 h; kWh | 每个事件及计量区间 | 一个声明的代表性观测期间及关联历史 | 出租场址及责任顾客 | 每参考流 | 合同、状态/合身验收、仪表校准及 Q 核对 |
| cp_clean | p_clean | 各已命名公用工程、化学品、废物及四氯乙烯排放 | 批次、SDS、溶剂及排放账本 | batch_id；过程技术；article_ids 及原始事件 Q_g；干纺织品千克及称量状态；千瓦时；水立方米；蒸汽兆焦/状态/冷凝水；chemical_id/SDS/浓度；期初/流入/流出/期末库存千克；内部溶剂回收千克；排气、废水、滤芯、残渣及物品残留中的四氯乙烯；排放介质；废物产生/储存/外运；重复及失败批次 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 使用批次/过程线分表、校准秤及实际经营者/SDS路径记录；化学品衡算含库存残留与损失。用采样或含不确定性的闭合核实物种特定空气质量。鞋/首饰/假发方法须有材料兼容经营证据；不假定处理效力。 交付前必须执行的推导及核对：consumable_stock、cleaning_bridge、solvent_balance 和 waste_link；仅分配后执行 normalize_once 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; m3; MJ; kWh; 事件对应关系 | 每批及每个库存期间 | 服务观测事件的全部批次，含后续完成及历史结转 | 自营及受托清洁线 | 每参考流 | SDS/批次票据、分表、称量不确定性、实验室检测、供应方边界及原 Q_g |
| cp_repair | p_repair | 缝纫线、外底及胶黏剂；其他实际材料 | 修补工单及部件库存 | asset_id；work_order；部件/材料/SDS；前后状态；新鲜、回收、施用、损失及留存千克；公用工程；受影响受益者；供应方覆盖 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 称量实际施用及损失材料，核对领用/退回；独立检查修补结果与新增未来容量；未在电表包含的实际能源另立卡。 交付前必须执行的推导及核对：直接工单或 pool_share；consumable_stock；normalize_once；前瞻修订资产容量守恒剩余负荷 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; 实测修补责任量 | 每次修补 | 服务目标及其他受益者的全部修补 | 自营/受托作坊 | 每参考流 | 修补票据、SDS、称量及前后检查 |
| cp_transport | p_transport | 货运、乘客出行、罩及箱 | 行程、货运及包装库存 | 货运单及 leg_id；资产/事件关联及匹配 Q；载货包装货物吨及载货段千米；独立实测空驶段 e_ev（vehicle-km）；实际车型/动力系统；供应方 R_tkm/V_tkm 及确切空驶/装载率覆盖；R_ev/V_ev 原生参考及覆盖；因果关联工单、失败/闲置责任及份额；备选已展开实际空驶段清单及其单位/阶段覆盖；方式；乘员；出行目的；全部货物；包装材料千克；期初库存及历史记账；重复使用剩余容量 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 称量每个载货货运单并记录每个载货/空驶段。选择互斥空驶范围前，检查供应方吨千米参考及其实际空返/装载率边界。单独建模空驶段时，计量车辆千米并证明其调度/回程与全部因果工单的联系，含失败/取消及有责任闲置工单；用路线/调度证据论证同单位责任权重。调查顾客方式/距离并归属目的；称量包装领用/归还/损失。无默认距离、乘员数或空驶份额。 交付前必须执行的推导及核对：transport_bridge；对互斥可重复批次使用 consumable_stock 或 asset_phase；normalize_once 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | tkm; vehicle-km; passenger-km; kg | 每行程及领用/退回 | 观测交付/归还期间及继承库存历史 | 全部承运者、顾客及共享货运 | 每参考流 | 称重、承运路线/因子范围、调查及库存核对 |
| cp_end | p_end | 每项报废物及实际处理服务 | 产生至完成废物账本及原始义务凭证 | waste_id；原子化学/材料；asset/batch/原产生队列 Q_g；产生、期初/期末储存、外运、接收及完成千克或立方米；经营者/技术/日期；供应方参考 R_t 及向量 V_t；scenario_id；历史记账；任何独立原始寿命义务 L0 及阶段历史/容量 | 称量报废材料并保管流转凭证及经营者实际完成记录；按污染/混合材料核对路径兼容性。缺完成证据保留待处理或明确模型情景。延后处置仍追踪原队列。 交付前必须执行的推导及核对：waste_link 及 treatment_completion；原 Q_g；独立耐用义务采用 obligation_phase；实际仅替换情景一次 按本推导及流卡必须执行的推导完成后，才交付每声明参考流的行特定原生交换数量，保留全部范围、原始／历史Q及供应边界条件。原始批次总量、已归属原生交换与供应／结转展开向量分开。各结果仅按匹配相容Q归一一次；已归一结果不得再次除Q。数量未知或Q<=0时保留负担及覆盖缺口；本交付基准不将未知置零，也不产生新增供应展开。 | kg; m3; 原生处理单位 | 每次产生、转移、完成及核对 | 原产生期间直至最终完成 | 全部储存者、收集者及最终经营者 | 每参考流 | 检测、重量、外运/接收/完成日期、经营者技术证据及原受益者账本 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| pool_share | 共享原生行 | B=T*d_target/sum(d_all)；仅细分后采用；完整兼容责任含闲置/失败责任；直接归属行绕过分配。 | T; d_target; d_all; 归属协议 | B | ghg-product-2011 |
| asset_phase | 资产行及互斥重复使用千克批次 | B_asset=N0*f*d/C；N0 与 R 保持原始原生单位；C 为阶段期初剩余容量，d 为匹配受益责任；remaining=N0*f-sum(B_phase)。阶段修订守恒此余量，不重置购入，也不再减阶段前记账。 | N0; f; C; d; R; cp_assets | native B_asset |  |
| consumable_stock | 化学品、修补及包装行 | 新库存原生耗用=期初+新鲜收货+未用调入-期末-退回-未用调出；分配实际施用及不可逆损失，不按溶剂总循环量。继承库存分别结转已记账和未记账向量部分：仅一次确认未记账已用/损失份额，不再新制造。按同一浓度/状态核对期初+新鲜收货+未用调入=期末+未用调出+施用+不可逆损失+退回。 在同一批次、计量状态和期间内，收货、退回与未用调拨互斥。完整调拨不计耗用或损失，接收方承接原数量、已记账历史及未记制造负担。控制边界内的调拨相抵。 | 库存及浓度记录; cp_clean; cp_repair; cp_transport | 分别记录原生耗用量及结转的归属向量 |  |
| cleaning_bridge | 全部 p_clean 输入输出 | 展开前按实测且响应过程的责任，将原生批次总量归实际服装/鞋/配件事件。干纺织品千克、鞋双数、时间及事件数是不同度量；任何转换须有含状态/质量的实际批次-物品-事件记录，并含全部重复/失败作业。同质功能层实测质量可支持批内分配，不能作通用千克至事件换算。 | 批次总量; 实际物品／事件义务; cp_clean; Q_g | 已归属的批次原生数量 | jrc-textiles-2017 |
| solvent_balance | clean_pce、pce_residue、pce_filter、pce_air | 四氯乙烯期初+新鲜投入=期末+物品残留/转移四氯乙烯+废水四氯乙烯+残渣四氯乙烯+滤芯四氯乙烯+空气四氯乙烯+其他已确认出口。内部回收在边界内相消。保留不确定性及未闭合缺口；空气质量须由物种/介质测量或独立核实模型建立。历史排放因子及全部投入蒸发假设不是默认值。 | 物种分析; 库存质量kg; cp_clean | 按互斥环境介质分别记录的PCE质量（kg） | epa-ap42-dryclean |
| transport_bridge | road_freight; empty_vehicle_operation; customer_travel | 载货货运 B_tkm=sum(载货包装货物吨*载货段千米)；匹配供应方 R_tkm 及已核实 V_tkm 装载率/空返覆盖。供应方内含空驶不能再加。互斥且有证据的空驶段另用实测 e_ev（vehicle-km）及 s_j=d_j/sum(d_all)，其中有限非负同单位责任须按调度/路线因果论证，含每项关联工单及失败/闲置责任；对有限正值 e_ev，要求 sum(d_all)>0 且 sum(s_j)=1；实测 e_ev=0 时绕过除法，未知正责任仍为缺项。B_ev,j=e_ev*s_j 保持车辆千米，仅按匹配空驶车辆参考 B_ev,j/R_ev*V_ev 展开。也可按相同份额分配完整已展开实际空驶段清单，不再供应方展开；两种备选互斥，且每种实测燃料/物种须具体卡片。载货吨千米、空驶车辆千米及人千米互斥，逐个已归属向量关联受益事件队列，并仅除其匹配 Q 一次。不得把责任或车辆千米加进吨千米；缺因果关联或供应方范围是缺项，不是零或默认份额。 | loaded_tonnes; loaded_km; e_ev; d_all; R_tkm; V_tkm; R_ev; V_ev; V_actual_empty; Q; cp_transport | 互斥原生 tkm、vehicle-km、人千米及已归属向量 |  |
| waste_link | 全部废物行 | 期初储存+产生=期末储存+外运+其他证实出口；外运/接收/完成分别计量并记录在途库存。保留 waste_id、化学性质、原队列 Q_g 及任何结转历史向量；产生不等于处理完成。 | generation; storage; transfer; receipts; cp_clean; cp_end | 闭合的废物台账 |  |
| treatment_completion | aqueous_treatment、pce_incineration 及实际新增路径 | 对每个原队列，已完成原生 B_t/R_t*V_t 归属原 Q_g；待处理数量不是实际。完成时用版本化重述或差额（实际向量-历史情景向量）替换同 scenario_id/范围/受益者，保留两份凭证，不相加两份完整向量。 | 原生处理完成量; R_t; V_t; Q_g; scenario_id; cp_end | 实际向量或明确标记的前瞻情景向量 |  |
| obligation_phase | 仅独立证实的耐用处理义务 | B_o=L0*f_o*d_o/C_o；保留原始原生 L0 及供应方 R_o、原受益者、历史/阶段记账及剩余容量；remainder=L0*f_o-sum(B_o_phase)。不能从当期处理发票推断寿命比例；结清遵循 treatment_completion 及原已分配受益者。 | L0; f_o; d_o; C_o; R_o; cp_end | 原生耐久义务量B_o |  |
| expand_native | 全部关联供应方原生清单 | V_attributed=B/R*V，R>0 且有限，原生单位与范围完全兼容；若已为展开结转向量，直接使用其已归属量，不再作第二次原生展开。 | B; 供应方R; 供应方向量V; 边界凭证 | 已归属的环境交换向量 |  |
| normalize_once | 所有清单行 | v=V_attributed/Q，其中 Q>0、有限，为同一功能层和 D 下完成合格事件。交换审计需要时保留每参考流原生 B/Q；已按事件的向量不再除。延后废物采用原 Q_g，不用当期 Q。 | V_attributed; native B; Q or Q_g; 归属协议 | 每参考流分别记录原生交换量及向量 |  |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 合成守恒示例（不是经验值）

某同功能层、同 D 的观测区间有 Q=4 个合格事件。一个资产原生 N0=2 Item(s)，供应方 R=2 Item(s)，每 R 的环境交换向量为 V。历史已记账0.5件，故阶段期初 f=0.75；剩余责任容量 C=6，其中目标事件责任 d=2、其他受益者 d=3、失败/闲置责任 d=1。三者份额分别为0.5、0.75、0.25件，总和1.5件，加历史0.5件=原始2件。目标展开量为0.5/2*V=0.25V；按 Q 归一化为0.0625V/事件。若阶段仅先记目标0.5件，则剩余1件；新阶段 C=4，其他3、闲置1得到0.75和0.25件，不能再次减历史0.5件或重置N0。

同区间清洁电表原生10kWh中目标占4kWh、其他5kWh、失败1kWh，守恒10kWh；目标4*3.6=14.4MJ，按 Q 为3.6MJ/事件，与资产向量分别记录。新化学品期初3kg+新收2kg=期末1kg+施用3kg+不可逆损失1kg，实耗4kg；分配到目标2kg、其他1.5kg、失败0.5kg，目标每事件0.5kg。另有独立旧库存未记账向量W，历史已记账部分另列；本期用其未用余量75%、不可逆未用损失25%，分别记0.75W和0.25W，合计W，不再加新制造。

原产生队列 Q_g=4 的水洗废液产生8m3，期初0、外运6、期末储存2；接收6、完成5、接收后待处理1，故5+1+2=8。实际完成服务参考 R_t=10m3、每参考向量V_t，则实际归原队列5/10*V_t/4=0.125V_t/事件；其余3m3为待处理，不能记实际。若原先为全部8m3记了情景0.2V_t/事件，须版本化将已完成5m3对应情景0.125V_t替换为实际0.125V_t，保留待处理情景0.075V_t；不能相加完整实际和原情景。

若另有独立证据的寿命终端义务原生 L0=10kg、R_o=5kg、向量V_o，历史已记4kg，f_o=0.6、C_o=6，目标/其他/闲置责任2/3/1，则原生份额2/3/1kg，总和6kg加历史4kg=10kg，目标每事件(2/5*V_o)/4=0.1V_o。该独立义务不得与当期水洗经营处理混并。

合成运输边界示例（不是经验值）：两个因果工单载货1.2t及0.8t，同程载货50km，得到60及40tkm，合计100tkm。目标工单服务 Q=4 个匹配租赁事件。若供应方 R_tkm=10tkm，向量 V_inc 明确包含相关空返，则目标贡献为60/10*V_inc/4=1.5V_inc/事件，不再加独立空驶行。在互斥的另一种边界中，载货供应方向量 V_exc 每10tkm 不含同一实际空驶段，则另记其20vehicle-km。仅为此算术示例，假设保留的调度记录证明这两个工单完整无量纲因果责任3及1，且无额外失败/闲置责任；实际研究须为全部这类工单提供证据。份额0.75+0.25=1，分配15+5=20vehicle-km。匹配 R_ev=10vehicle-km、向量 V_ev 时，目标贡献为(60/10*V_exc+15/10*V_ev)/4=1.5V_exc+0.375V_ev 每事件。另一个工单有自己的 Q_other=2 个匹配事件，保留40tkm及5vehicle-km，每个自身事件贡献为(40/10*V_exc+5/10*V_ev)/2=2V_exc+0.25V_ev；原生总量仍分别为100tkm及20vehicle-km，绝不是120tkm。因果责任或参考覆盖无证据时，不能使用这些数字，空驶贡献仍为未决。

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_identity | 所有行 | 核实每个 UUID 原对象及支持链；未决身份逐项列出；供应方单位兼容不证明产品语义。 | 原对象、凭证及双语名称审计 |
| dq_period | 所有协议 | 记录实际地域、技术、代表性期间、全部受益者及未来假设；缺项保留不确定性，不造寿命或用量范围。 | 仪表、合同、资产和批次历史 |
| dq_source | 来源关联规则 | 来源仅用于所读范围；JRC2017为历史GPP，JRC2015鞋报告含DRAFT水印，EPA为1981/1995历史过程。均不证明当前法律、鞋/配件效力、默认寿命或减排百分比。 | 原文页码与限定用途；实际经营证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_reference | 参考与功能等效 | 要求确切功能层、单件/一双构成、尺码/合身、状态、材料/清洁验收及事件时长 D，唯一服务产出链接，有限 Q>0，并核对取消、重复、替换及部分失败。不得比较不等效的鞋/首饰/服装，不能把年度可用性默换成事件。 | ghg-product-2011 |
| v_atomic | 每个实际交换 | 每张卡须为一个物理交换，有所属过程、方向/类型、原生单位、协议、发生证据及已核实 UUID/支持或确切未决身份。实际新增路径须具体卡片和完整协议；示例列表或空 UUID 都不能证明完整。 |  |
| v_conserve | 分配与库存 | 核实原始 N0/R、阶段期初 f/C、历史与阶段记账及剩余守恒；全部受益/闲置/失败责任闭合。检查继承库存历史记账、结转向量及不可逆未用损失。检验正值、零产出及提前报废情形；容量或剩余责任缺失保留未解决。 |  |
| v_chemistry | 清洁、修补与排放 | 按不确定性与材料兼容实际路径核对每种化学配方及溶剂介质；不能由 JRC 或 EPA 主张鞋/配件清洁/消毒效力。确认供应方/过程覆盖互斥、能源单位及批次至事件转换。每种排放物种须独立测量/模型依据；缺失制冷剂/燃烧路径保留缺项。 | epa-ap42-dryclean |
| v_treatment | 废物及处理范围 | 分别核对产生/储存/外运/接收/完成并保留原 Q_g。核实实际经营者化学/技术/完成证据；待处理/情景可见。独立寿命义务须 L0/R 及阶段历史；实际/情景替换须闭合原受益者总额且不重复记账。无通用再生/填埋默认或自动抵扣。 |  |
| v_limits | 证据与发布准备 | 披露未决服务身份、非电力流/支持身份、实际清洁/处理/设施证据及未来寿命不确定性。历史 JRC 采购/提案文字及 EPA 过程章节仅为有限过程分解证据，不是现行法律、通用寿命、排放因子或环境优越性。投影/检查机械成功不批准方法或翻译。 | jrc-textiles-2017, jrc-footwear-2015, epa-ap42-dryclean |
| verify_stock_transfers | consumable_stock | 逐批核对调出与接收记录，查明差额后再结账，不得把未解释差额当成损耗。 | jrc-textiles-2017, jrc-footwear-2015, epa-ap42-dryclean |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 限定功能层的经营租赁生命周期前景数据包；观测与前瞻分开 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 在匹配功能/尺码/质量/D及供应方原生参考时用于更大系统；保留来源与未决范围 |
| excluded_use | 不同物品/时长的无依据优劣比较；方法、翻译或法律认可；把未决鞋/配件路径作零；自动循环经济收益 |
| required_metadata | PCR ID；功能层/材料/构成/状态；D与Q；资产/阶段/供应方R及向量；清洁与修补；交通；原Q_g；处理状态及情景版本 |
| required_quality_disclosure | 未决 UUID/支持、清洁效力/材料兼容证据、设施/未来容量/终端路径缺项、观测/模型及守恒误差 |
| update_trigger | 功能、材料、清洁技术、供应方覆盖、阶段剩余容量、损失/报废或处理完成变化；新证据替换情景 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD, CPC Version3.0 Explanatory Notes,30June2025; PDF396,400–401,531. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 分类范围、配件与制服供应排除；不规定LCA参数 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011; PDF29–31,59–65. https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务功能/参考、细分和有依据分配原则、数据缺项披露；不声称完整多影响方法或本阶段公式来自此标准 |
| jrc-textiles-2017 | official_guidance | Dodd and De Oliveira Gama Caldas, JRC107241,June2017,doi:10.2760/906174; PDF6–9,68–79. https://publications.jrc.ec.europa.eu/repository/bitstream/JRC107241/jrc107241_textiles_gpp_technical_report_final.pdf | 历史GPP租赁/水洗/修补/回收区别、物品追踪及分线计量；不采用含量阈值、能耗范围、采购权重或效益结论 |
| jrc-footwear-2015 | official_guidance | EU Ecolabel criteria for Footwear: Final Technical Report,May2015; inspected PDF8 bears DRAFT watermark; PDF8–9,68–70,80,86. https://susproc.jrc.ec.europa.eu/product-bureau/sites/default/files/contentype/product_group_documents/1581683171/Footwear-Technical_Report_May_2015_final.pdf | 历史提案的部件/材料/胶黏剂VOC、皮革分配敏感性、耐久修补与混合材料去向；不采用年双数、默认天数、性能阈值或改善率 |
| epa-ap42-dryclean | official_guidance | US EPA AP-42 §4.1 Dry Cleaning,April1981,reformatted January1995; PDF1–6, qualitative process only. https://www.epa.gov/sites/default/files/2020-10/documents/c4s01.pdf | 仅历史有条件四氯乙烯清洗/回收/残渣/滤芯/空气路径；不采用因子、全部投入蒸发假设或现行法规结论 |
