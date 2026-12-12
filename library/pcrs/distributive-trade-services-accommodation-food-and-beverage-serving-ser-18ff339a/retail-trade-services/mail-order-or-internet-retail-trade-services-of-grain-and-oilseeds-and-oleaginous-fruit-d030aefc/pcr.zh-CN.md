---
schema_version: 1
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruit-d030aefc
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 原封干荷包豆袋私人住宅互联网到门零售

## 1. 范围与适用性

本候选方法覆盖全新原装密封供人食用未加工干荷包豆Phaseolus coccineus袋，互联网面向美国连续48州私人非经营住宅街道门口零售，限实际全电常温场址及收货后有据容积约束仅公路履约，适用受支持的scope_gate及class_scope规则。零售商品牌品种、原产地、标称实测袋装量、实际批次物种组成处理及完整袋BOM来源为g字段，不设RanchoGordo/RoyalCorona/波兰/1磅/北加州门槛。实际农业干燥包装制造W和入场I保留全部真实模式，仅公路限制仅在零售接收后含拒收重送退回。参考为最终验收原袋服务，严格保留原规则的零售与商品成功失败W/I责任，不改变边界；订单接受前资源仍归预留池。终点截止采用事前采集实际适用顾客退货条款、交付时点、完整实际窗口及全部未决结案，不默认30天；变更晚退修正原池版本，不把缺失资源按零。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruit-d030aefc |
| classification_refs | CPC 3.0 62311; narrower |
| covered_products | 全新原装密封供人食用未加工干荷包豆Phaseolus coccineus袋，互联网面向美国连续48州私人非经营住宅街道门口零售，限实际全电常温场址及收货后有据容积约束仅公路履约；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他物种状态/烹煮保存开袋分装种用豆、商业批发自提二手；邮政箱包裹柜取货点阿拉斯加夏威夷海外国际；无评审扩展的其他场址/收货后联运 |
| representative_product | Rancho Gordo Royal Corona Bean; Phaseolus coccineus; Poland; 1 Lb Bag；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 互联网接受 -> 常温库存包装 -> 公路包裹到私人门口 -> 退货案件结清 |
| market_state | 全新、干态、未加工、原厂封装、未开袋 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 原封干荷包豆袋的互联网到门零售 |
| How much | 一件最终有效原袋零售验收 |
| How well | 实际匹配批次、物种、物料清单及完整封口并送达私人门口；最终验收遵守 scope_gate 与 calc_orders |
| How long or cycle | 一个原订单原袋责任周期，直至事前采集的实际适用退货条款及其记录起算事件、日期和窗口及全部案件结清；晚期更正重述原历史 |
| reference_flow_link | accepted_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 原封干荷包豆袋的互联网到门零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 零售商场址; 源期间及原所有者池版本; 实际批次物料清单封口物种产地及标称实测装量标签; 互联网及私人用途证据; 到门地址案件退货证据; 场址公路准入; 原生源及阶段; Q; 完整性及身份缺口 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | accepted_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一件完整最终有效服务，不是标称商品质量换算。执行 calc_orders 和 calc_normalize。 |
| same_reference | 所有清单行 |  |  | 所有卡每参考流；每个分子保持所声明属性单位，并按 calc_normalize 仅除一次实际 Q。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原封未加工干豆原始收货，附独立供货 W 及实际运入 I 源历史；互联网订单接受为服务起点，接受前预留资源仍保留 |
| starting_condition_role | 明示商品及原始责任状态，不是零负担假定 |
| product_classification_scope | 仅 CPC 62311 中017干豆子集及623组到门路线 |
| recursive_input_rule | 不得递归同服务输入捷径；各实际供货服务源记录互斥阶段及原生 B/D |
| upstream_dataset_requirement | 失败原件 W/I、包装、逐实例资产及原生服务处理源完整，附实际源范围分母 |
| disclosure | 声明实际场址批次源路线 关口、原始责任、最终 Q 及每项剩余完整性条件 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | 所有清单行 | 准入任何有证据合格零售商厂家品种产地装量g的全新未开封人食用未加工干Phaseolus coccineus原袋，须实际标签完整袋BOM供应批次追溯，不设卖商品牌波兰1磅门槛。实际记录零售商场址接受互联网订单起算，之前库存接收储存包装订单通信支付资源仍归预留服务池。终点私人门口有效验收后实际适用事前记录退货窗口届满及全部未决结案，记录条款版本生效日、实际交付及窗口运算，不默认Rancho30天。实际全电常温容积约束收货后仅公路及连续48州私人住宅街道门口强制，排除自提邮政箱柜取点非连续国际商业二手及不兼容豆状态。标称装量不作kg/LCI；真实拒收破损授权退回保留，干散豆原袋份额沿革仍按waste_bag；湿熟化污未知释放须明确评审方法，真实资源保持未完成。仅公路仅限实际零售接收后含逆向，原制造W及入场I保留真实所有模式，不默认波兰或公路系数。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-623, un-cpc-62311, rancho-royal-corona, rancho-shipping, rancho-returns |
| class_scope | 所有清单行 | 可复用类别：全新原装密封供人食用未加工干荷包豆Phaseolus coccineus袋，互联网面向美国连续48州私人非经营住宅街道门口零售，限实际全电常温场址及收货后有据容积约束仅公路履约。零售商品牌品种、原产地、标称实测袋装量、实际批次物种组成处理及完整袋BOM来源为g字段，不设RanchoGordo/RoyalCorona/波兰/1磅/北加州门槛。实际农业干燥包装制造W和入场I保留全部真实模式，仅公路限制仅在零售接收后含拒收重送退回。参考为最终验收原袋服务，严格保留原规则的零售与商品成功失败W/I责任，不改变边界；订单接受前资源仍归预留池。终点截止采用事前采集实际适用顾客退货条款、交付时点、完整实际窗口及全部未决结案，不默认30天；变更晚退修正原池版本，不把缺失资源按零。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-623; un-cpc-62311; rancho-royal-corona; rancho-shipping; rancho-returns |
| channel_resources | 所有清单行 | 即使顾客支付邮资，零售商仍承担到顾客门口的配送和全部实际授权实物退回责任；付款方不是环境责任归属。采集每段实物包裹运输以及实际执行、失败、取消的订单、电子邮件、支持、支付、打印、包装、储存、管理、质量保证、维护、清洁和卫生资源。顾客烹煮、消费及独立购物出行在服务之外。保留经隐私处理且排除商业购买的顾客及渠道证据。网页展示本身既不能证明交易，也不能证明场址合格。 | un-cpc-623, rancho-shipping, rancho-returns |
| goods_responsibility | failed_original_bag | 在原始库房收货时固定唯一 bag_ID，并固定自种植及包装 关口 起的完整原袋源 W，加上至该次收货的全部实际原始入库 I。原始源责任互斥划分为 S 最终有效原袋、F 最终丢失或报废原袋、T 持续库存、实物退回或重分配原袋，以及 O 具有完整沿革的已记录外部所有者；S+F+T+O 等于原始总量。本增量零售服务排除 S 的商品制造及收货前运入；F 通过 failed_original_bag 一次性恢复 W+I。T/O 保留原源及资源所有者历史，直至最终责任确定；后续重售不恢复第二次制造。供货源若已捆绑至收货 关口，须先证明阶段后才可另加 I。缺袋仅在独立损失调查后成为 F；库存残差不能证明去向。入库 I 以实际承运商接受的原始 consignment instruction_ID 为一项完整有界原生服务请求：完整一手源保留实际所有模式装载、空载、怠速、失败、部分及执行前已消耗容量、人员资产与去向；排除仅未来预约。独立原生 B 和 D 计数同源同配置同阶段的原始已消耗指令，不是收货袋数。每个恢复原始托运内，以每袋原始装载 关口 实测总千克除以全部原货物总千克分配，包含最终失败货物；原始收货千克为独立质量核对，不假定等于装载质量。缺承运商装载证据则不完整。要求全源请求资源所有权及组件阶段互斥；不能以发运请求数掩盖未测实际运输资源。original_instruction_ID 为拥有一个完整全模式整包的不可变根级已接受托运指令；所含子运输段、分段及发票编号仅为同一整包的来源记录，不是额外完整指令。每条原指令仅使用一个当前源元组（original_instruction_ID、I_source_ID、I_source_scope_ID、I_source_version）；替代源版本替换旧元组，不累加。先仅一次恢复完整原生 V_I_source_i*B_instruction_i/D_instruction_i，再仅一次应用其原始装载 关口 袋与全部原货物的总千克份额。按唯一 original_instruction_ID 求和，不按子段求和。不同完整指令仅在证明源资源阶段归属互斥时才可贡献；范围重叠或不能解析则不完整。子段实际资源可构造或核验完整原生指令源，但该完整向量不得按各子段重复。 |  |
| facility_admission | 所有清单行 | 本候选准入实际全电、常温储存包装办公、电阻供暖及机械通风路线；不声称 Rancho Gordo 已运营此类场址。数据完整前须查明所有服务区域、房东、共享、临时、待机和闭店系统，并证明实际不存在燃烧、压缩制冷、制冷剂损失及外购热。未知不是零；若实际存在此类系统，在经科学审查增补原子交换与采集前，该更窄路线不合格。纳入实际电动暖通及每项单独拥有的资产。虫害服务包括其实际物料及能源。 |  |
| packaging_scope | carton, paper_tape, paper_label, waste_packing | 零售增加包装仅为实际瓦楞纸箱、纸质胶带卷及热敏纸标签卷，各以真实批次和物料清单准入。不假定标称包装质量、填充物为零或底纸不存在。原箱收货、含卷芯外包装的胶带卷，以及含卷芯底纸外包装的标签卷均须有完整制造及运入源和实际终端载体。使用其他物料时，在增补经审查独立卡之前完整性不成立。最终验收后顾客保有的已交付包装的使用及去向在服务之外；零售商造成的废物与实际退回包装仍在服务内。混合纸质包装废物是这些确切组件实际收集的物理载体，不是无关废物处理的选项菜单。实际收集干态混合残余物还含实际皂及卫生纸包装、卷芯和离型底纸，并披露实际纸及聚合物组成。低密度聚乙烯收集衬袋由 collection_liner 单独取得源，并在完整载体发出千克中仅包括一次；可重复使用收集箱仍为 asset_waste_bin，不是发出废物质量。原胶带条、标签、卷芯和外包装实物分离后仍保留源编号。不得漏计未知收集物料。对皂、卫生纸、纸箱、胶带、标签及收集衬袋耗材，输入源仅包含至原始零售收货为止的实际制造、包装及运入，并包含原始外包装、卷芯、底纸组件。其收货后载体收集、运输、部分及非处理资源和最终处理独占属于本地 cp_custody/cp_treatment 阶段。捆绑终端阶段的产品源仅在实际源阶段证据移除或替换相同收货后阶段后才能使用；无可分离证据时数据集不完整，不能第二次全量处理。这不改变单独的完整寿命资产源合同。 |  |
| source_ownership | 所有清单行 | 每个实物事件有不可变 ledger_ID/record_ID、source_ID、配置、阶段、原所有者、池、版本及证据；各单过程协议视图引用这些同一原件。服务商清单须展示确切包含及排除的公用设施、资产、人员支持、计量校准、维护、运输与去向。完整原生源 V_source 先以独立实测实际范围 B 及全源原生 D 按 V_source*B/D 恢复，再应用不同的目标用途份额。D 不是目标交付量。包含阶段从零售商卡中排除；更正替换原分子中的阶段并传播至全部原所有者及旧 Q；仅在独立 D 测量改变时才改变 D。本 PCR 不声称已有完整服务商或合格现场。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 互联网订单、储存、包装与到门履约 | required |  | 增量零售服务 | 每参考流 |
| recovery | 零售责任残余物最终处理 | required | 实际废物、部分执行或已消耗容量；不存在须有证据 | 下游服务 | 每参考流 |

### 过程：互联网零售及履约（`retail`）

#### 输入

##### 产品流

###### 原始库房收货状态的原封干荷包豆Phaseolus coccineus袋（`failed_original_bag`）

仅对最终失败或丢失的唯一原袋一次性恢复原始完整制造 W 与实际入库运输 I；这是产品输入，不是第二份废物质量。

- 选定流：原始库房收货状态的原封干荷包豆Phaseolus coccineus袋
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_goods`

###### 电力，交流电（`electricity`）

使用点交流电，未特指电压和供应方；纳入零售商办公室及库房运行、暖通、设备、待机和闭店用电，排除经证明已包含在服务商源中的消耗。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 * E_kWh / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_utilities`

###### 供应零售场所的自来饮用水（`water`）

计量外购水，用于洗手、卫生和湿擦；不纳入商品清洗或烹煮路线。

- 选定流：供应零售场所的自来饮用水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：water_kg / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_utilities`

###### 纸包装无香固体洗手皂块（`soap`）

每个准入源对应一种实际厂家配方；以安全数据表、标签、实际纸质外包装物料清单及批次确认完整对象。计数首次使用或使用前损失的原始整皂块，不以湿残留减少量代替。产品源仅包含至原始零售收货为止的皂及外包装制造、包装和运入。收货后外包装收集、运输及处理独占归入 waste_packing 及其本地处理阶段；捆绑产品源使用前须证明实际阶段排除。

- 选定流：纸包装无香固体洗手皂块
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：soap_first_use_or_loss / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`

###### 含纸卷芯及纸包装的完整纤维素卫生擦拭纸卷（`tissue`）

采用独立清点原始整张数及母卷编号，包括整张首次使用或使用前损失；完整卷源包括卷芯包装。当前湿质量仅用于质量核对。进入污水的纸计入实测污水；实际干态收集份额及卷芯包装计入实测干纸载体，不得两者重复。

- 选定流：含纸卷芯及纸包装的完整纤维素卫生擦拭纸卷
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_roll(tissue_original_sheet_count / roll_original_sheet_count) / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`

###### 完整供货配置的空瓦楞纤维板运输箱（`carton`）

每个原始完整纸箱在收货及首次使用或使用前损失时记录；即使未打开便报废，源仍包括实际制造及运入。物流另行称量实际装载 关口 的总质量。

- 选定流：完整供货配置的空瓦楞纤维板运输箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：carton_first_use_or_loss / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`

###### 含胶黏层与卷芯的完整供货纸质封箱胶带卷（`paper_tape`）

完整一卷是含卷芯包装的源对象。采用唯一编号完整切条在原始收货 关口 的长度坐标，并保持同一经验证干态张力计量基准；当前拉伸或湿态长度不能替代。保留未用原始源责任及卷芯包装实际去向。

- 选定流：含胶黏层与卷芯的完整供货纸质封箱胶带卷
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_roll(tape_original_portion_m / roll_original_tape_m) / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`

###### 含离型底纸与卷芯的完整供货热敏纸地址标签卷（`paper_label`）

源包括实际批次物料清单内的完整标签卷、离型底纸、卷芯及外包装，不假定外包装为聚合物膜。采用首次打印、作废或丢失的唯一标签编号，不以最终配送数代替；产品源止于原始收货，后续载体处理遵守 packaging_scope。

- 选定流：含离型底纸与卷芯的完整供货热敏纸地址标签卷
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_roll(label_original_count / roll_original_label_count) / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`

###### 含固定装修的完整库房与办公建筑壳体（`asset_building`）

每个实际 asset_id 保留自身完整生命周期源和净楼面多边形面积乘经过小时。资本源排除单列运行及其他资产。固定装修仅在原始组件图证明归属于此而非供给源时，包含实际卫生管道器具及固定电、水、污水表。本资产源排除单列货架、工作台、设备、风机与加热器。

- 选定流：含固定装修的完整库房与办公建筑壳体
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整常温库房储物架（`asset_rack`）

每个实际 asset_id 保留自身完整生命周期源和按 shelf_level_ID 分别求和的净支承层板面积乘经过小时。资本源排除单列运行及其他资产。

- 选定流：完整常温库房储物架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整包裹包装工作台（`asset_table`）

每个实际 asset_id 保留自身完整生命周期源和实际物理工作台占用小时。资本源排除单列运行及其他资产。

- 选定流：完整包裹包装工作台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整零售订单处理计算机（`asset_computer`）

每个实际 asset_id 保留自身完整生命周期源和实际物理计算机占用小时。资本源排除单列运行及其他资产。

- 选定流：完整零售订单处理计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整手持包裹条码扫描器（`asset_scanner`）

每个实际 asset_id 保留自身完整生命周期源和实际物理扫描器占用小时。资本源排除单列运行及其他资产。

- 选定流：完整手持包裹条码扫描器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整包裹称重秤（`asset_scale`）

每个实际 asset_id 保留自身完整生命周期源和实际物理秤占用小时。资本源排除单列运行及其他资产。

- 选定流：完整包裹称重秤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整包裹尺寸测量尺（`asset_dimension_rule`）

每个实际 asset_id 保留自身完整生命周期源和实际物理尺寸尺占用小时。资本源排除单列运行及其他资产。

- 选定流：完整包裹尺寸测量尺
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整包裹热敏标签打印机（`asset_printer`）

每个实际 asset_id 保留自身完整生命周期源和实际物理打印机占用小时。资本源排除单列运行及其他资产。

- 选定流：完整包裹热敏标签打印机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整电动库房通风机（`asset_fan`）

每个实际 asset_id 保留自身完整生命周期源和实际物理通风机服务占用小时。资本源排除单列运行及其他资产。

- 选定流：完整电动库房通风机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整房间电阻加热器（`asset_heater`）

每个实际 asset_id 保留自身完整生命周期源和实际物理加热器服务占用小时。资本源排除单列运行及其他资产。

- 选定流：完整房间电阻加热器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整手动纸胶带分配切割器（`asset_tape_cutter`）

每个实际 asset_id 保留自身完整生命周期源和实际物理胶带切割器占用小时。资本源排除单列运行及其他资产。

- 选定流：完整手动纸胶带分配切割器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 完整可重复使用带盖零售固体残余物收集箱（`asset_waste_bin`）

每个实际 asset_id 保留自身完整生命周期源和实际物理收集箱占用小时。资本源排除单列运行及其他资产。

- 选定流：完整可重复使用带盖零售固体残余物收集箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset(f_asset) / Q；环境分子 sum_asset(f_asset * V_asset)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`

###### 零售 HTTPS 网店与订单数据库的已消耗预留计算容量（`cloud_compute`）

实际预留逻辑核小时纳入活动、失败、取消、闲置及闭店容量；该明确计算范围的服务商源包含数据中心能源、冷却、资产、维护及终端阶段。

- 选定流：零售 HTTPS 网店与订单数据库的已消耗预留计算容量
- 流属性/单位：计算容量 / core*h
- 数量规则：compute_core_h / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_digital`

###### 零售互联网接入实际传输数据（`network_traffic`）

实际双向业务与管理流量，包含失败、重试、通信和履约消息；十进制一 GB 为 1000000000 字节。

- 选定流：零售互联网接入实际传输数据
- 流属性/单位：数据量 / GB
- 数量规则：traffic_GB / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_digital`

###### 零售互联网接入已消耗预留容量（`network_capacity`）

经过的预留端口容量覆盖基线及无传输消耗；服务商源与流量源、云计算源分阶段互斥。尚未实际经过的未来预约不是消耗。

- 选定流：零售互联网接入已消耗预留容量
- 流属性/单位：时间 / h
- 数量规则：network_reserved_h / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_digital`

###### 已执行电子支付请求尝试（`payment_attempt`）

一次尝试为实际执行的一条不可变网关 request_ID，包含拒付、撤销和退款请求。重试具有自己的 request_ID；未执行预约属于支付容量。

- 选定流：已执行电子支付请求尝试
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：executed_payment_attempts / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_digital`

###### 电子支付已消耗非处理容量（`payment_capacity`）

未包含在已执行尝试源中的实际经过预留容量，包括执行前取消；采用完整服务商原生源及全所有者分母。

- 选定流：电子支付已消耗非处理容量
- 流属性/单位：时间 / h
- 数量规则：payment_nonprocessing_h / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_digital`

###### 专属常温库房虫害检查与控制服务（`pest_service`）

一项有边界的实际服务商服务，包含原合同内确切农药和耗材身份及数量、设备、计量、人员支持、运输与去向；不假定不存在农药或燃烧。

- 选定流：专属常温库房虫害检查与控制服务
- 流属性/单位：时间 / h
- 数量规则：pest_dedicated_h / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_support`

###### 已装载且受容积约束的公路包裹运输（`freight_loaded`）

涵盖收货后零售商负责的至私人地址运输、拒收、重送及授权实物退回各段；实际仅公路模式及容积约束须有承运商证据。

- 选定流：已装载且受容积约束的公路包裹运输
- 流属性/单位：体积距离 / m3*km
- 数量规则：loaded_m3km / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_freight`

###### 公路包裹车辆空载调位（`freight_empty`）

按原始发运路线的包裹预留容积图归属实际空载车辆公里，包含失败及取消预约；不得冒充装载货运。

- 选定流：公路包裹车辆空载调位
- 流属性/单位：距离 / km
- 数量规则：empty_km_owned / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_freight`

###### 包裹车辆静止运行怠速服务（`freight_idle`）

按原路线所有者图记录实际车辆运行怠速小时；从互斥原生承运商源恢复所含燃料、驾驶员支持及资产阶段。

- 选定流：包裹车辆静止运行怠速服务
- 流属性/单位：时间 / h
- 数量规则：idle_h_owned / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_freight`

###### 完整低密度聚乙烯废物收集衬袋（`collection_liner`）

实际完整衬袋源包括制造及运入。原衬袋首次使用或使用前损失仅计一次，保留供货包装组件及实际去向；衬袋包括在实物向外载体总质量中，不另列第二份废物交换。

- 选定流：完整低密度聚乙烯废物收集衬袋
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：liner_first_use_or_loss / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`

#### 输出

##### 产品流

###### 原封干荷包豆袋的互联网到门零售（`accepted_service`）

一件原始原封干荷包豆袋的最终有效到门零售验收。

- 选定流：原封干荷包豆袋的互联网到门零售
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：方法公式 (`method_formula`)
- 采集协议：`cp_orders`
- 来源：`un-cpc-623`; `rancho-royal-corona`; `rancho-returns`

##### 废物流

###### 低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物（`waste_bag`）

在实际发出时计量载体的总向外质量，保留退回及拆分原始份额。该完整物理载体不得再按其所含物料或库存残差重复列出。

- 选定流：低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：dispatch_kg_bag / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_custody`

###### 低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物（`waste_packing`）

在实际发出时计量载体的总向外质量，保留退回及拆分原始份额。该完整物理载体不得再按其所含物料或库存残差重复列出。

- 选定流：低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：dispatch_kg_packing / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_custody`

###### 含实际皂液及纤维素卫生纸的生活卫生污水（`waste_sewage`）

在实际发出时计量载体的总向外质量，保留退回及拆分原始份额。该完整物理载体不得再按其所含物料或库存残差重复列出。

- 选定流：含实际皂液及纤维素卫生纸的生活卫生污水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：dispatch_kg_sewage / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_custody`

### 过程：残余物处理（`recovery`）

#### 输入

##### 产品流

###### 低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物的最终完成处理（`treat_bag_complete`）

仅适用于经验证已最终完成处理的匹配唯一原始份额；独立接收与实物发出均不能证明完成。

- 选定流：低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物的最终完成处理
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_bag / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物的专属部分执行处理（`treat_bag_partial`）

仅记录处理操作实际执行、随后在最终完成前停止或中止的已观测专属区间。记录 treatment_execution_flag=true、实际 operation_ID、执行起止事件、原始份额及专属所有者；即使 U=0 仍保留全部已执行资源。排除未执行处理的准备、等待、接收拒绝、未来预约及已计入完成 U 源的执行阶段。

- 选定流：低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物的专属部分执行处理
- 流属性/单位：时间 / h
- 数量规则：partial_h_bag / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物的已消耗非处理容量（`treat_bag_nonprocessing`）

treatment_execution_flag=false 时实际经过的专属容量：任何处理执行前的准备、等待、执行前取消或拒绝接收，以及没有处理操作运行时的清理。须有自身观测状态事件及起止时钟、实际已消耗资源、原始份额或请求及所有者。即使 U=0 或从未接收仍保留资源；排除一切实际部分或完成处理的执行区间及仅未来预约。

- 选定流：低密度聚乙烯收集衬袋内的未烹煮干荷包豆Phaseolus coccineus及原袋残余物的已消耗非处理容量
- 流属性/单位：时间 / h
- 数量规则：nonprocessing_h_bag / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物的最终完成处理（`treat_packing_complete`）

仅适用于经验证已最终完成处理的匹配唯一原始份额；独立接收与实物发出均不能证明完成。

- 选定流：低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物的最终完成处理
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_packing / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物的专属部分执行处理（`treat_packing_partial`）

仅记录处理操作实际执行、随后在最终完成前停止或中止的已观测专属区间。记录 treatment_execution_flag=true、实际 operation_ID、执行起止事件、原始份额及专属所有者；即使 U=0 仍保留全部已执行资源。排除未执行处理的准备、等待、接收拒绝、未来预约及已计入完成 U 源的执行阶段。

- 选定流：低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物的专属部分执行处理
- 流属性/单位：时间 / h
- 数量规则：partial_h_packing / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物的已消耗非处理容量（`treat_packing_nonprocessing`）

treatment_execution_flag=false 时实际经过的专属容量：任何处理执行前的准备、等待、执行前取消或拒绝接收，以及没有处理操作运行时的清理。须有自身观测状态事件及起止时钟、实际已消耗资源、原始份额或请求及所有者。即使 U=0 或从未接收仍保留资源；排除一切实际部分或完成处理的执行区间及仅未来预约。

- 选定流：低密度聚乙烯收集衬袋内的干态零售包装及卫生用品残余物的已消耗非处理容量
- 流属性/单位：时间 / h
- 数量规则：nonprocessing_h_packing / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 含实际皂液及纤维素卫生纸的生活卫生污水的最终完成处理（`treat_sewage_complete`）

仅适用于经验证已最终完成处理的匹配唯一原始份额；独立接收与实物发出均不能证明完成。

- 选定流：含实际皂液及纤维素卫生纸的生活卫生污水的最终完成处理
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_sewage / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 含实际皂液及纤维素卫生纸的生活卫生污水的专属部分执行处理（`treat_sewage_partial`）

仅记录处理操作实际执行、随后在最终完成前停止或中止的已观测专属区间。记录 treatment_execution_flag=true、实际 operation_ID、执行起止事件、原始份额及专属所有者；即使 U=0 仍保留全部已执行资源。排除未执行处理的准备、等待、接收拒绝、未来预约及已计入完成 U 源的执行阶段。

- 选定流：含实际皂液及纤维素卫生纸的生活卫生污水的专属部分执行处理
- 流属性/单位：时间 / h
- 数量规则：partial_h_sewage / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

###### 含实际皂液及纤维素卫生纸的生活卫生污水的已消耗非处理容量（`treat_sewage_nonprocessing`）

treatment_execution_flag=false 时实际经过的专属容量：任何处理执行前的准备、等待、执行前取消或拒绝接收，以及没有处理操作运行时的清理。须有自身观测状态事件及起止时钟、实际已消耗资源、原始份额或请求及所有者。即使 U=0 或从未接收仍保留资源；排除一切实际部分或完成处理的执行区间及仅未来预约。

- 选定流：含实际皂液及纤维素卫生纸的生活卫生污水的已消耗非处理容量
- 流属性/单位：时间 / h
- 数量规则：nonprocessing_h_sewage / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：根据采集计算 (`calculated_from_collection`)
- 采集协议：`cp_treatment`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_first | 所有清单行 | 优先直接细分专属实物事件。保留的共享资源采用下述固定驱动量，禁止收入法或由建模者自选替代。分母以同单位覆盖全部实际所有者、失败、空载、闲置、预留份额及零成功池。正资源缺失或非正分母时保持不完整；不得仅在已知所有者之间重新归一。区分源恢复、共享实物所有权与最终 Q 归一。 |  |
| office_driver | electricity, water, soap, tissue, asset_computer | 实际人员 person_ID/shift_ID 时间线把经过的人员秒数划为原始订单或池任务及预留待机，包含管理、质量保证、清洁和失败任务；不得叠加重叠秒。共享办公公用设施按同一时间段可归属人员秒数除以全部服务人员秒数；先且仅移除经证明被包含的子表用量。卫生使用将实际使用者 person_ID 关联至原始 shift_ID；私人访客为独立实际所有者。库房房间公共用电按全部受服务所有者多边形的实测净楼面面积乘经过区间小时分配，包含预留空地；货架照明采用房间驱动量。不加入通勤、食物或工资因子。 |  |
| lifetime_driver | asset_building, asset_rack, asset_table, asset_computer, asset_scanner, asset_scale, asset_printer, asset_fan, asset_heater, asset_dimension_rule, asset_tape_cutter, asset_waste_bin | 逐个实际 asset_a：duration_i=end_i-start_i；h_i=duration_i/3600。建筑暴露 e_a 为同区间净楼面面积*h_i*owner_share_i 之和；货架在每个 shelf_level_ID 内做多边形并集并减去孔洞，再对不同层求和，即使 XY 重合也不合并不同层。台、计算机、扫描器、秤、尺寸尺、胶带切割器、收集箱、打印机、风机和加热器的 e_a 为 h_i*同一 i 的物理预留份额之和；服务房间的风机和加热器按实际受服务楼面所有者多边形确定份额。覆盖每个原始资产外层时钟及所有期间、所有者和闲置预留。独立总寿命 L_a 与 e_a 采用同维度及完全相同几何配置，L_a>=实际累计暴露；f_a=e_a/L_a。行实物数量为 sum_a f_a，环境分子为 sum_a f_a*V_a，禁止代表性 V。完整历史 sum f<=1。退役时以最终实际寿命暴露替换预期 L，并以带符号更正重述所有以前所有者、版本及 Q 后代；不得把残余分配给退役所有者。此处完整建筑净面积及每个完整货架层净面积均为原始资产几何，不是目标所有者面积。owner_share_i=assigned_owner_area_i/full_same_asset_area；等价 e=sum(assigned_owner_area_i*h_i)，不得同时采用所有者面积再乘该份额。实物共享多边形内按同区间全部所有者的独立原始物理预留秒数划分，包含闲置预留；总量缺失或非正则不完整。货架所有者面积采用完全相同逐层多边形运算。设备 owner_share_i 为原分配设备预留秒数除以该同设备区间全部秒数。每个原外层时钟要求不重叠 h_i 之和等于观测外层时长除3600，且同区间所有者份额之和为一；相同几何寿命暴露跨全部所有者闭合。不得让间隙悄然无归属。 |  |
| digital_driver | cloud_compute, network_traffic, network_capacity, payment_attempt, payment_capacity | 计算用实际预留 core*h，网络传输用实际 GB，无传输容量用实际预留端口 h；各阶段有独立全服务商同单位 D。顾客及订单编号拥有直接事件；共享管理和无事件基线按不可变原始预留人员任务秒数在全部受益者间分配，包含失败池。支付事件活动为实际执行请求数，不能按时间重新加权；其同配置同质事件完整源采用独立全源执行 D。未执行及基线源按独立观测的预留容量 h 分开，并排除重复源阶段。服务商不得以成功请求为零掩盖已消耗的未执行资源。 |  |
| road_driver | freight_loaded, freight_empty, freight_idle | 仅准入承运商证实受容积约束的公路路线；采集装载时全部包裹外接长方体 l、w、h、装卸事件编号、各段里程表或 GPS 公里、实际总千克及车辆时钟。每个装载段 v_j=l_j*w_j*h_j，单位 m3，d_j=v_j*segment_km；装载活动为目标 d_j 之和，全源 D 为同源阶段全部包裹 d_j 之和。直接源向量仅一次计算 V_loaded*target_d/D。空载调位及怠速阶段以每条原始发运路线预留包裹 v_j 除以全部路线预约容积，包含取消及失败；实际空载公里和怠速小时分别具有自身原生源 D、不同单位及资源阶段。不得转换成 t*km；实测总千克仅用于运力和身份质量核对。未知路线所有者、航空铁路水运段或约束不能准入，不得假定为零。 |  |
| no_credit | 所有清单行 | 不自动给予共产品、回收、退款、退回或恢复信用。实际退回原件为有自身实测状态和份额编号的总实物移动；财务冲回不是实物运输。仅价格性部分退款且交付仍有效时 Q 不变；即使没有实物移动，完全撤销也使该原件验收失效。实际后续合格的同原件重售替换其 S/F/T/O 状态、Q 及历史资源所有者；不得创建新源批次。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | retail | accepted_service | 不可变订单及原袋事件台账 | ledger_ID; record_ID; order_ID; 原始 bag_ID; lot; label/BOM; order_accept_time; 地址／渠道／私人用途证据（字段：`address/channel/private-purpose`）; 发出／门口签收／案件／退回／解约时间戳（字段：`dispatch/door_receipt/case/return/rescission`）; case_status; governing_terms_ID; terms_version; effective_dates; return_trigger_event; trigger_timestamp; actual_window_duration; contractual_deadline; open_case_resolution; period; pool; version | 保留每次变更的零售商与承运商原生事件；独立对账原袋实物流及财务台账。确认实际退货条款并处理未决案件后才定最终状态。不从收入推算数量。 汇总义务：按 calc_orders 得到实际 Q；每最终有效原袋一次；保留零成功资源 | Item(s); 事件的 UTC 时间戳 | 每事件及期末 | 覆盖原始期间直至晚期更正 | 零售商及实际顾客门口路线 | 每参考流 | 原系统导出、隐私处理验收、案件及退货证据 |
| cp_goods | retail | failed_original_bag | 原始收货及源责任台账 | ledger_ID; record_ID; bag_ID; receipt_time; original_gross_kg; instrument_ID; lot/BOM; W_source_ID; W_native_B; W_native_D; I_child_leg/segment/parcel_ID; source_stage_inclusions; S/F/T/O; final_owner/pool/version; original_instruction_ID; original_loading_bag_gross_kg_i; all_original_cargo_gross_kg_i; all_mode_resource/stage_ID; request_state/actual_consumed_capacity; loading_instrument_ID; V_W_source; I_source_ID; I_source_scope_ID; I_source_version; root_instruction/child_leg_lineage; current_superseding_source_tuple; V_I_source_i; B_instruction_i; D_instruction_i; complete_instruction_source_membership/period/configuration; all_original_cargo_manifest_ID; actual_instruction_count_evidence; disjoint_bundle_resource_stage_ID; original_instruction_dedup_key | 在原始收货时独立称量和识别每个原始完整袋；供应商完整一手源及入库承运商原生记录确定 W 与 I，并闭合全部所有者。不以标称磅替代。固定 original_instruction_ID 为根级完整托运请求，所含子段仅链接为整包构造核验来源。按其当前源元组及独立实测 B_instruction_i/D_instruction_i 读取完整源一次，附全源原生指令成员、期间、配置及全部原货物装载质量。在 calc_goods 前按 original_instruction_ID 对子段关联重复源记录去重；源版本更正以替换方式传播原所有者历史。不同整包须有实际资源阶段互斥证据。源元组或阶段歧义保持不完整。 汇总义务：calc_goods 仅为最终 F 恢复 W 与 I；保留独立原生分母 | Item(s); kg; 明确保留 W 和 I 的原生单位 | 每次收货、移动及责任变更 | 原始收货至最终去向及全部修订 | 供应商 关口 至原始零售收货 | 每参考流 | 供应商源、承运商源、校准称量和损失决定 |
| cp_materials | retail | soap, tissue, carton, paper_tape, paper_label, collection_liner | 不可变原始物料及份额台账 | ledger_ID; record_ID; material_ID; original_parent_ID; piece/portion_ID; lot/BOM/SDS; receipt_time; whole_object_receipt_QA_kg; original_count; first_use/preuse_loss_time; G; S/F/T/O; source_ID; native_B; native_D; owner/pool/version; 卷芯／衬材／外包装去向（字段：`core/liner/wrapper`）; original_strip_ID; original_receiving_start_m/end_m; roll_original_tape_m; original_label_ID; roll_original_label_count; original_sheet_ID; roll_original_sheet_count; original_bar_ID; original_carton_ID; original_liner_ID; actual_same_state/tension 的适用性证明及不确定度; original_retail_receipt_gate/time; source_manufacture/packing/inbound_stage_ID; source_postreceipt_stage_exclusion_ID; actual_wrapper_BOM; cp_custody 的载体／份额关联（字段：`carrier/portion`）| 收货时固定实际原状态整件或整容器数量、质量核对千克和完整源；每段完整切条及全部切割损失保留原始坐标和母体编号；逐个编号原始标签及整张卫生纸。原始整物件收货千克用于质量核对；源份额采用所声明原始计数或原状态长度。任何含水或状态变化须有独立验证的同状态测量，不得用湿态领用量替代。原载体去向及实际退回份额分别记录。胶带在原始收货时，以 asset_dimension_rule 在经独立验证的材料特定干态及拉力条件下测全卷长度，固定原切条坐标区间。由 asset_tape_cutter 每次切割时保持原坐标；不接受未知间隙、拉伸或新状态换算。独立清点原始整张卫生纸。人员、计量及切割器资源保留在零售商源，不假定包括在供应商胶带制造内。源范围仅为至原始零售收货的制造、包装及运入；外包装卷芯底纸制造仍包括在内，但该产品源排除收货后载体收集运输处理，并由 cp_custody/cp_treatment 独占归属。捆绑源须有实际阶段移除或替换证据；未知重叠保持不完整。whole_object_receipt_QA_kg 为原始收货时以校准且量程分辨力适配的 asset_scale 实测所识别完整箱、卷、皂块或衬袋物件的总质量，包含其实际原卷芯底纸外包装配置；记录仪器、观测状态、实际所用夹具皮重及不确定性。该量仅用于质量核对，不重构胶带净千克，也不是源分配分母。源守恒采用所声明原始整物件、标签、纸张计数或经验证原胶带长度。 汇总义务：执行 calc_materials；未用源保留 T，首次使用或使用前损失 G 仅一次；按互斥状态闭合原始计数或长度源数量；整物件收货千克仅作质量核对 | kg（原始状态）; Item(s); m（原始状态）; 来源原生单位 | 每次原始收货、首次使用、切割、损失、退回及去向 | 完整原始库存历史 | 全部零售商物料及供应商收货 关口 | 每参考流 | 校准秤、实际卷规格及标签数、原份额与供应商一手证据 |
| cp_utilities | retail | electricity, water | 原始分段计量表及服务区域台账 | ledger_ID; record_ID; meter_ID; segment_ID; 起止读数及时间（字段：`start/end`、`readings/time`）; 实测复位／换表事件（字段：`resets/replacements`）; 带符号的 true_minus_indicated 更正; 经证明已包含的 submeter_ID; 服务区域多边形; 归属方／班次关联（字段：`owner/shift`）; imported_water_m3; 实际 water_density_kg_m3; coverage/gaps | 采用同一仪器无复位分段；实际更换或复位时观察两端点；带符号校准更正仅一次。独立绘制服务区域、房东及共享计量和闭店用量。实测状态的水密度须有供方或计量证据；不设默认密度。 汇总义务：先 calc_meters 再 calc_office，最后仅除一次 Q | kWh; m3; kg/m3; s; m2 | 每分段及事件；完整期间覆盖 | 完整源及全部受服务所有者期间 | 零售商公用设施，与服务商源互斥 | 每参考流 | 实际表计及校准、拓扑、包含关系与分配闭合 |
| cp_staff | retail | electricity, water, soap, tissue, cloud_compute, network_traffic, network_capacity, payment_attempt, payment_capacity | 不可变人员任务及卫生使用台账 | ledger_ID; record_ID; person_ID; 原始 shift_ID; outer_shift_start/end; task_ID; task_start/end; order_ID/pool/version; standby/reservation; all_beneficiaries; 实际 sanitary_accessor_ID/time; served_area_ID | 以可追溯校准时钟观察每次人员任务变更，完整原班次仅覆盖一次；另记实际卫生使用及匹配原人员班次。实际任务归属含管理、质量保证、维护、清洁、失败及闲置预留。数字及其他协议视图读取此同一 ledger_ID/record_ID。 汇总义务：office_driver 与 digital_driver；禁止时间线重叠或缺失所有者重归一 | person*s; s; 事件计数; UTC 时间 | 每变更、使用及班次结束 | 全部原始班次，包含失败池及后续重归属 | 全部实际受服务人员及其他卫生所有者 | 每参考流 | 原始班次、任务使用证据、时钟计量及闭合 |
| cp_assets | retail | asset_building, asset_rack, asset_table, asset_computer, asset_scanner, asset_scale, asset_dimension_rule, asset_printer, asset_fan, asset_heater, asset_tape_cutter, asset_waste_bin | 原始资产、源及暴露全历史台账 | ledger_ID; record_ID; asset_ID; row_ID; 实际配置／BOM（字段：`configuration/BOM`）; source_ID; V_source; native_B; native_D; 阶段／组件映射（字段：`stage/component`）; installation; repair_part/service/transport; terminal; 校准／参考器具／计时器能源（字段：`calibration/reference_assets/timekeeper`）; start_i; end_i; floor/shelf_level_ID 的多边形及孔洞; same_i_owner_share; expected_L 及独立证据; cumulative_actual_exposure; retirement; 原始归属方／池／版本／Q（字段：`owner/pool/version/Q`）; original_outer_clock_start/end; cp_staff ledger_ID/record_ID; 实际来源组件归属 | 测绘建筑楼面和每层层板；记录实际设备与受服务房间的占用变更及原始外层时钟。逐实例读取完整生命周期源；制造、安装、维修部件服务运输、计量及终端阶段互斥，排除单列运行和资产。完整参考器具、校准人员能源运输均有实际资源源，不是免费证书。未知未来或寿命源保持不完整。 汇总义务：calc_assets；约束原始时钟与寿命闭合；源或 L 修订时替换历史 | Item(s); s; device*h; m2*h; 按阶段映射的来源原生单位 | 每次资产、源、所有者或几何变更；每月历史闭合及退役 | 所有资产期间及所有者，不仅本报告期 | 实际库房和办公资产及所含支持组件 | 每参考流 | 实际物料清单、一手生命周期清单、实测几何时钟、独立寿命与计量支持 |
| cp_digital | retail | cloud_compute, network_traffic, network_capacity, payment_attempt, payment_capacity | 同一不可变原生服务商及原始请求台账 | ledger_ID; record_ID; provider/contract/configuration/source_stage_ID; V_source; native_B; 独立实测 native_D; source_period/membership; logical_core_count; start/end; bidirectional_bytes; port_ID; 已执行 request_ID/status/parent_order_ID; reserved_nonprocessing_start/end; all_owner_mapping; staff_task_ledger_ID | 取得确切配置阶段的原生服务商活动及一手源。日志独立覆盖已执行失败或重试和已经过的未执行、基线容量。源 D 使用全部原始服务商所有者及实际成员期间；事件计数不按资源时钟重加权。区分实际使用容量与未来预约。 汇总义务：calc_digital 加 calc_native；除 Q 前闭合阶段源及全部所有者 | core*h; bytes; GB; h; Item(s), 逐字段明确映射 | 每服务商区间、事件及阶段修订 | 完整源期间、全部所有者及全部原订单 | 零售网页、通信、支付及服务商所含资源 | 每参考流 | 服务商原生一手源、事件用量导出与阶段包含证明 |
| cp_support | retail | pest_service | 专属原始服务任务及源台账 | ledger_ID; record_ID; job_ID; site/served_area; provider/contract_ID; clock_start/end; executed/partial/cancelled_reserved_state; native_B; native_D; V_source; 确切纳入的物料／化学品／SDS／能源／资产／计量／运输／去向 stage_ID（字段：`material/chemical/SDS/energy/asset/metrology/transport/fate`）; 原始归属方 | 采用实际专属服务商人员设备工位时钟，同期不得服务另一受益者；取得确切完整原生小时源及独立全源 D。保留部分执行与未执行已消耗时间及阶段资源；与零售表计及物料互斥。 汇总义务：calc_native；所有者闭合、阶段互斥及仅除一次 Q | h; 来源中明确保留的资源原生单位 | 每任务及源修订 | 全部原任务阶段及所有者 | 仅实际虫害服务边界 | 每参考流 | 实际服务合同、时钟日志及完整一手资源源 |
| cp_freight | retail | freight_loaded, freight_empty, freight_idle | 原始路线、分段、包裹及承运商源台账 | ledger_ID; record_ID; original_tour_ID; segment_ID; 运输方式／约束证据（字段：`road_mode/constraint`）; 全部 parcel_ID/owner/pool/version; 实际装载的 length_m,width_m,height_m,gross_kg; load/unload_time; GPS/odometer_start/end; idle_start/end; reserved_parcel_volume; V_source; native_B; native_D; resource_stage_map; 拒收／再次配送／退回原因（字段：`refusal/redelivery/return`）| 用经校准仪器测量实际装载 关口 的尺寸与总千克；承运商原生时钟里程及全所有者货单确定每段和互斥装载、空载、怠速源。收货前 I 独占属于 cp_goods 完整指令全模式源范围。仅交叉链接原始收货记录以证明阶段互斥；不得把收货后仅公路准入施加于 I，也不得将其完整源复制到收货后运输卡。 汇总义务：calc_freight；维度、全部所有者及源阶段闭合 | m; m3; kg; km; h; m3*km; 按阶段映射的来源原生单位 | 每次装卸、分段、怠速及源修订 | 全部原路线，包含失败退回及晚期更正 | 原始零售收货至实际顾客门口及授权退回 | 每参考流 | 承运商货单、一手清单、实测几何质量时钟及公路与容积约束证据 |
| cp_custody | retail | waste_bag, waste_packing, waste_sewage | 不可变实物载体及份额保管台账 | ledger_ID; record_ID; carrier_ID; original_portion_ID; 确切组成／状态（字段：`composition/state`）; owner/pool/version; 独立称量的期初量; generated; actual_returns; measured_state_change; dispatch_D; receiver_intake_R; confirmed_missing; 独立称量的期末量; instrument/calibration; date/gate/receiver; source_ledger 关联 | 在实际状态及 关口 测量完整向外载体和实际退回子份额；保持拆合沿革，并区分原始源所有者与当前保管方。共享包装载体采用独立实测同状态所有者份额；公共容器及底衬组件按原始有记录收集用途仅归属一次。生活污水采用独立实测出口体积乘实际有据密度；不从水平衡推断。 汇总义务：calc_custody；残差不得创建排放或转移 | kg; m3; kg/m3; 时间戳 | 每次产生、移动及实测状态变化；独立期初期末 | 跨期间及退回的完整保管历史 | 零售商实物持有范围及实际接收方 | 每参考流 | 可追溯校准称量及出口计量、组成、接收方与原份额沿革 |
| cp_treatment | recovery | treat_bag_complete, treat_bag_partial, treat_bag_nonprocessing, treat_packing_complete, treat_packing_partial, treat_packing_nonprocessing, treat_sewage_complete, treat_sewage_partial, treat_sewage_nonprocessing | 同一不可变载体份额台账及原始处理工位源台账 | ledger_ID; record_ID; cp_custody 的原始 record_ID; request_ID; original_portion_ID; receiver_intake_R; 实际最终 completed_U; complete_stage_membership/period; partial/nonprocessing_station_ID; start/end; dedicated_owner; V_source; native_B; native_D; stage_ID; resources/uncertainty/error/gaps; 原始归属方／池／版本／Q（字段：`owner/pool/version/Q`）; treatment_execution_flag; operation_ID; observed_state_event_ID; execution_start/stop; nonprocessing_start/end; 实际准备／等待／拒绝受理／取消／清理状态（字段：`prep/wait/intake_refusal/cancel/cleanup`）; original_outer_request_clock; source_stage_exclusion_evidence | 逐个唯一原始处理前份额独立验证最终处理，不能仅凭接收。完成 U 源采用原始千克基准的完整源内全部已处理 U 分母 D。部分执行及已消耗接收前、非处理阶段须直接专属物理工位细分：事件边界可追溯起止时钟、实际资源计量及部件运输、单一原所有者，并包含中止及错误区间。不接受同时另一受益者或未观测间隙；间隙保持不完整且保留资源。后续完成替换所有旧阶段成员、原生源及原所有者历史，不能删除已消耗资源。把原始已消耗请求工位时钟划为已观测且不重叠状态区间。treatment_execution_flag=true 表示实际处理操作运行：中断且未完成的执行属于部分 h；经验证最终完成的原份额采用完成 U 执行源。treatment_execution_flag=false 表示没有处理操作运行：实际准备、等待、执行前拒收或取消、以及未执行处理的清理仅属于非处理 h，即使请求后来成功也如此。完成 U 源排除这些非处理区间；部分源排除它们及已完成执行。各确切全源状态阶段的原生 D 分别独立量测。每个已消耗区间资源阶段仅出现一次；未知状态或时钟间隙保持不完整且保留资源。后续完成将实际已执行区间从部分重分类至完成源，并重述源成员所有者及 Q 历史而不删除资源；非处理区间仍为非处理。 汇总义务：calc_treatment；源阶段及全部所有者闭合，不假定 U/R/D 相等 | kg（原始处理前计量基础）; 工作站 h; 逐阶段明确的来源原生单位 | 每份额、阶段边界、完成、退回及更正 | 全部请求直至最终完成，包含 U=0 | 实际接收处理商及原零售商所有者 | 每参考流 | 实际处理完成、专属时钟计量及完整源资源误差证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_orders | accepted_service |Q = 实际退货期届满且案件结清后具有最终有效验收的唯一原始 bag_ID 数。拒收、完全撤销、最终损失及实际退回不进入 Q。同原件合格重售仅替换一次状态；重复配送及失败尝试保留实际资源。晚期变更重述原期间、池及版本；Q=0 不形成归一数据集。 零售商在结果发生前记录适用条款、版本和生效日期，确定实际合同起算事件及时间戳，按实际窗口计算期限；须届满且每个未决案件均已解决才合格。条款或起算缺失争议时保持不完整，不预设通用30天或收货起算。 | cp_orders | Q |  |
| calc_goods | failed_original_bag | 对每个原始袋 s：W_s=V_W_source*W_native_B/W_native_D。I_s=sum_unique_original_instruction_i(V_I_source_i*B_instruction_i/D_instruction_i*original_loading_bag_gross_kg_i/all_original_cargo_gross_kg_i)。求和索引为不可变根级 original_instruction_ID；每个经证明互斥的完整指令源仅一次，使用一个当前 I_source_ID/I_source_scope_ID/I_source_version 元组。每个 V_I_source_i 已覆盖该完整全模式指令范围内全部实际子段装载、空载、怠速、失败、部分及执行前资源。B_instruction_i 和独立全源 D_instruction_i 为同源同配置同阶段的实际已消耗原生指令数，不是运输段数、袋数、F 或 Q。子段编号资源仅用于构造或核验完整源，不能使其完整 V 或原袋货物份额再次加入。要求全部原货物装载总千克闭合及全源指令计数、资源阶段闭合。替代源元组替换旧历史；不得累加版本或重叠整包。V_original=W_s+I_s。实物分子 F 为唯一最终 F 原件数；环境分子为 sum_final_F(V_original)。恢复及归属后仅除一次 Q；S/T/O 及全部原所有者版本历史保持关联。 | cp_goods; cp_orders; original_instruction_ID; I_source_ID; I_source_scope_ID; I_source_version; V_I_source_i; B_instruction_i; D_instruction_i; original_loading_bag_gross_kg_i; all_original_cargo_gross_kg_i; V_W_source; W_native_B; W_native_D | F; V_original |  |
| calc_meters | electricity, water | 每个同表无复位段仅一次用 end-start+带符号 true_minus_indicated。求完整观测分段之和；仅一次减去经证明包含的子表总量，不减独立互斥计量。E_kWh 是实际可归属剩余千瓦时；E_MJ=3.6*E_kWh 仅是单位转换。water_kg=sum(imported_water_m3*actual_density_kg_m3)；不再次减内部回用或采用污水残差。 | cp_utilities | E_kWh; water_kg |  |
| calc_office | electricity, water, soap, tissue | 对实际互斥办公资源区间及实际库房受服务楼面区间执行 office_driver。卫生物料采用原始班次关联的实际使用归属，直接记录优先。全部原人员时钟闭合；已分配源总量加明确不完整所有者残余等于原总量。 | cp_orders; cp_utilities; cp_materials; cp_assets; cp_staff | attributable_resource_numerator |  |
| calc_materials | soap, tissue, carton, paper_tape, paper_label, collection_liner | 每个实际完整物料源仅一次恢复 V=V_source*B/D。carton_first_use_or_loss 与 soap_first_use_or_loss 计数实际原始整箱或整皂块首次使用或使用前损失，包装包括在完整源。胶带：tape_original_portion_m=sum 唯一原始 end_m-start_m 的首次使用或使用前损失；roll_original_tape_m 为同一经验证原状态张力坐标下独立实测原全卷长度。标签：label_original_count 为消耗、作废或丢失的唯一原标签数；roll_original_label_count 为独立清点原标签数。卫生纸：tissue_original_sheet_count 为唯一原始整张首次使用或使用前损失数；roll_original_sheet_count 为独立原全卷张数。每个完整卷份额仅一次采用这些匹配原单位量，分配含卷芯底纸包装的完整 V。逐卷、皂块、纸箱及全部所有者的原源守恒为 G+unused_T+external_O+other_exclusive_final_state=原始数量。实际退回及重分配替换旧所有者版本。当前湿千克不能替代或识别排放。liner_first_use_or_loss=首次使用或使用前损失的唯一原始完整 liner_ID 数，附完整源及实际供货包装去向。载体千克排除可重复使用收集箱资本。共享向外载体的衬袋千克及处理按启用时实际原始有记录收集用途归属，实际退回仍保留该同用途所有权；共享内容物所有者份额另行同状态称量。这些耗材产品输入的 V 止于原始零售收货：仅实际制造包装运入，包含外包装卷芯底纸。全部收货后载体收集运输处理资源阶段独占归本地 cp_custody/cp_treatment。捆绑终端向量须先有实际量测阶段移除或替换证明；不可分离则不完整，不能重复下游源。 | cp_materials; cp_orders | material_origin_numerator; material_source_numerator |  |
| calc_assets | asset_building, asset_rack, asset_table, asset_computer, asset_scanner, asset_scale, asset_dimension_rule, asset_printer, asset_fan, asset_heater, asset_tape_cutter, asset_waste_bin | 逐个实际实例恢复原生源阶段 V_a,k=V_source,a,k*B_a,k/D_a,k；V_a=sum_disjoint_k V_a,k。再对该资产执行 lifetime_driver 的 f_a。行实物量=sum_a f_a/Q；环境结果=sum_a(f_a*V_a)/Q。V_a 排除运行电力物料。实际维修部件运输及终端清单通过完整历史替换预期源阶段；保留不确定性和源完成缺口，不编造设备质量或寿命。 | cp_assets; cp_orders | f_asset; V_asset |  |
| calc_native | cloud_compute, network_traffic, network_capacity, payment_attempt, payment_capacity, pest_service | 每个实际同质完整原生阶段采用 V_owned=V_source*(B_native/D_native)*distinct_owner_share。原生 B 为实际消耗范围，D 为独立实测完整全源成员及期间范围，采用相同单位配置。正 V 要求 D>0。源恢复仅一次；已经构建的事件向量按原所有者求和，不再应用 D 或资源时间份额。数量仍为实际事件、core*h、GB 或 h 活动，不是环境向量条目。pest_dedicated_h=sum(实际已消耗专属任务 end-start)/3600，包含 cp_support 下部分和未执行已消耗区间。 | cp_digital; cp_support; cp_orders | native_activity; attributable_source_numerator |  |
| calc_digital | cloud_compute, network_traffic, network_capacity, payment_attempt, payment_capacity | compute_core_h=sum(actual_reserved_core_i*(end_i-start_i)/3600)；traffic_GB=sum(actual_bidirectional_bytes)/1000000000；预留 h=sum(实际经过且不重叠的预留区间)/3600。executed_payment_attempts 为实际执行的唯一 request_ID 数。按原始阶段互斥源及所有者图执行 digital_driver 和 calc_native；即使事件数或 Q 为零，无事件基线仍保留。 | cp_digital; cp_orders; cp_staff | compute_core_h; traffic_GB; network_reserved_h; executed_payment_attempts; payment_nonprocessing_h |  |
| calc_freight | freight_loaded, freight_empty, freight_idle | 逐个原始承运商源执行 road_driver。装载活动=sum_target(v_j*segment_km)；装载环境分子=sum(V_loaded_source*target_d/independent_all_source_d)。每个空载或怠速源先按原生 B/D 恢复实际公里或小时，再仅一次应用原路线预留容积所有者份额。装载、空载及怠速向量具有互斥的能源、资产、人员、维护及终端阶段；不得另加承运商所含燃料。实物退回段仍为实际新活动，并保持原袋及源所有者链接。 | cp_freight; cp_orders | loaded_m3km; empty_km_owned; idle_h_owned |  |
| calc_custody | waste_bag, waste_packing, waste_sewage | 逐个实际载体份额：predicted_close=open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing。observed_close 独立实测；residual=observed_close-predicted_close。正值为观测多出、负值为观测短缺；均不创建转移、排放、物种或去向。向外发出 D、退回子份额千克、接收 R 和唯一原始处理前完成 U 保持独立。生活污水 kg=独立实际 outlet_m3*actual_density_kg_m3，不是进水残差。 | cp_custody | dispatch_kg_bag; dispatch_kg_packing; dispatch_kg_sewage; 独立残差 |  |
| calc_treatment | treat_bag_complete, treat_bag_partial, treat_bag_nonprocessing, treat_packing_complete, treat_packing_partial, treat_packing_nonprocessing, treat_sewage_complete, treat_sewage_partial, treat_sewage_nonprocessing | 逐个流分别计算：完成环境分子=V_complete_source*target_unique_completed_U/independent_all_completed_U_D。U 采用原始处理前状态份额基准，且仅计实际最终完成去向。部分及已消耗非处理阶段改用直接专属实际工位 h：V_stage_source*actual_target_h/independent_all_source_stage_h；阶段资源和成员与完成源互斥。U=0 或接收前拒绝时仍保留全部实际资源；不应用 U/R 或 U/发出量 份额。后续完成替换阶段源、成员和历史，同时仅一次保留已消耗资源并重述全部原所有者与 Q。U_bag、U_packing、U_sewage 为独立匹配目标唯一原始完成千克；partial_h_bag/packing/sewage 与 nonprocessing_h_bag/packing/sewage 各对确切流及阶段的实际专属 end-start 求和再除3600。对每个原始工位区间，实际执行标志及状态事件证据确定恰好一个源成员关系：验证 U 后的完成处理执行源、仍未完成且确已执行的部分 h、或未执行处理的非处理 h。nonprocessing_h=sum(false-execution 实际专属 end-start)/3600；partial_h=sum(仍未完成 true-execution 实际专属 end-start)/3600。准备、等待、拒收、取消及未执行处理清理区间不得进入部分 h 或完成 U 源。独立观测外层已消耗时钟等于这些不重叠实际状态之和；源资源及各状态全集分母闭合，包含 U=0。后续完成替换部分执行成员，同时保留 false-execution 非处理成员及全部原已消耗资源。 | cp_treatment; cp_custody; cp_orders | U_bag; U_packing; U_sewage; 部分处理／未处理工作站 h |  |
| calc_normalize | 所有清单行 | 实际源恢复及全部所有者归属后，每个实物和环境分子仅一次除以同一个独立采集 Q。accepted_service 为定义的 1 Item(s) 方法输出。其他输入、中间流或拒收不得假定等于1；未知保持不完整。 | cp_orders | amount_per_reference_flow |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_completion | 所有清单行 | 前景数据集完整前，须在官方直读状态、两语名称、状态类型属性单位介质后，为每张未绑定卡绑定一个实际兼容流；服务源须有实际服务商、合同、配置及源计量。数量支持链不是具体流绑定。历史交流电身份仅证明使用点 1 MJ 产品身份，不证明当前供方表现。 | 实际官方记录、合同及原生源证据 |
| metrology_completion | 所有清单行 | 对每个秤、尺寸工具、计量表及时钟采集 instrument_ID、校准日期有效性、更正符号、不确定性、事件频次、缺失区间及负责源。常规参考器具、校准能源物料人员运输纳入真正父源并明确阶段排除。环境记录器不能证明未观测的连续产品合规；实际批次验收依据有据产品条款与实测检查，不编造容差或能源因子。 | 可追溯校准及实际产品源条款 |
| finite_not_science | 所有清单行 | 本方法现在固定数量规则、驱动量、分母及责任；实际场址、供应商、接收方、原生源清单、独立寿命、现场数量、不存在证明和未解 UUID 仍为完成条件。翻译对齐、确定性投影及有限单位一致性不代表科学批准、实际现场合格或发布。 | 独立科学、现场和身份审查 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_reference | accepted_service | 要求唯一明确参考行、一件最终有效原袋、正确互联网私人到门渠道、实际批次物种状态物料清单、相同 Q 基准及全部限定信息。要求 Q 以及全部最终、失败、持续及外部原件的原始源；禁止总销售量替代。 |  |
| validate_resources | 所有清单行 | 要求正源的全部所有者原生分母、原始时钟几何、全历史资产份额、实际资源源阶段及源与流类型方向单位匹配。禁止未知作零、源份额重归一、重复归一、重复所含公用设施、重复 W/I 或由库存残差产生第二份元素排放。每个必需条件过程均须有实测发生或完整实际不存在证据。 |  |
| validate_fates | waste_bag, waste_packing, waste_sewage | 对账独立实物发出、实际退回子份额、接收、原始完成 U 及持有载体闭合。即使 U=0，仍保留实际部分和未执行资源、原所有者及修订。完整载体组成及实际介质须已知；未知外部释放保持未解，不能成为通用基本流或零。 |  |
| validate_projection | 所有清单行 | 要求中英文行、协议及规则身份顺序完全一致，并实质翻译义务、否定与 关口；检查实际解析的识别、边界和来源完整单元格。正常重新生成 structured 并验证全部规则协议卡，不仅哈希。候选就绪状态保留逐行身份、原生源、现场及科学完成门槛。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 对各实际同质准入配置g及路线进行互联网到门增量服务生命周期评价 |
| allowed_use | 仅在实际源、身份、现场及科学条件通过后使用；保留明示就绪状态 |
| excluded_use | 完整食品生产生命周期评价、全部干豆或分类叶、顾客烹煮、自提、批发、基于标称数据的碳声明 |
| required_metadata | 全部参考限定信息、原所有者池版本、Q、源原生 D、阶段几何时钟历史及排除的 S W/I |
| required_quality_disclosure | 未绑定身份、实际原生源寿命不存在证明数量不确定性、不完整池、有限检查覆盖及独立审查状态 |
| update_trigger | 晚退、撤销、源或 L/D 更正、实际产品场址运输服务商变更 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-623 | official_guidance | UNSD, CPC 3.0 group 623, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 远程接受新货订单并送达顾客门口；用于渠道边界，不作生命周期清单 |
| un-cpc-62311 | official_guidance | UNSD, CPC 3.0 subclass 62311, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62311 | 列举商品含017干豆；仅采用更窄范围 |
| rancho-royal-corona | handbook | Rancho Gordo, Royal Corona Bean product catalogue, https://www.ranchogordo.com/products/royal-corona-bean | 实际产品物种、原产地、1 Lb选项及在线发货路线；不是实测质量、现场库存、交易或物流清单 |
| rancho-shipping | handbook | Rancho Gordo, Shipping Charges, https://www.ranchogordo.com/pages/shipping-charges | 仅支持在线结算承运及发货条款；不证明仅公路、容积约束或现场合格 |
| rancho-returns | handbook | Rancho Gordo, Returns, https://www.ranchogordo.com/pages/returns | 收货后30天商品退货、质量破损案件及授权；仍须实际适用版本和案件证据 |
