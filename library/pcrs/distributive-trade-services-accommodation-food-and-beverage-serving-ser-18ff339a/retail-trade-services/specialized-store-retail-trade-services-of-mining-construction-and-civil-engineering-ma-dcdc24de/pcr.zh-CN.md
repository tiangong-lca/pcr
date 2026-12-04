---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-mining-construction-and-civil-engineering-ma-dcdc24de
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 原厂包装汽油前进式振动平板夯私人家庭店内自提零售

## 1. 范围与适用性

本候选方法覆盖全新未用未拆解汽油发动机前进式振动平板夯，完整原厂包装已核实，零售商自有库存实体专门店私人家庭自提，适用受支持的b_scope及class_scope规则。品牌/型号、发动机厂排量、夯板宽度质量、地区版本、原控制附件及实际含燃油润滑油液体状态/BOM为g字段，不设HusqvarnaLF60LAT/967854804/350mm/HondaGX160/英国门槛。一完整包装整机为一服务，不重复电机夯板或默认质量燃油。无发动机运行调试泄漏，不企业个体工业采购/批发代理租赁展示零件远程。保留标记地面无货架、独立运营资产、照明电阻供暖风机热敏POS手动托盘秤及全期无燃烧制冷剂泄漏证明，上游发动机制造仍纳入，不因零售不发动而为零。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-mining-construction-and-civil-engineering-ma-dcdc24de |
| classification_refs | CPC 3.0 62287; narrower |
| covered_products | 全新未用未拆解汽油发动机前进式振动平板夯，完整原厂包装已核实，零售商自有库存实体专门店私人家庭自提；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他动力压实结构/配置；企业专业批发代理转售采购；二手演示租赁调试发动机运行零件远程订约配送 |
| representative_product | LF 60 LAT，英国货号 967854804，350 mm，Honda GX160，经核实的完整工厂包装/配置；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 零售商拥有库存、店内订约、私人家庭自提；b_scope 和 b_route |
| market_state | 新机、未使用、未拆解、不运转发动机；保留原工厂包装及实际内含液体 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一台原包装 汽油前进式平板夯的私人家庭自用门店零售服务 |
| 数量要求 | 一次最终有效的原始家庭交接 |
| 性能要求 | 按实际披露条款核实确切新机/未使用配置及签署完整原包装交接，b_scope/b_gates |
| 使用寿命或周期 | 从原始入库批次至最终有效/去向截止，保留全部后续原件更正 |
| reference_flow_link | retail_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一台原包装 汽油前进式平板夯的私人家庭自用门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | article_and_serial; factory_configuration; original_packing_and_fluids; private_household_own_use; in_store_contract_and_pickup; actual_validity_terms; cohort_pool_version; source_stage_and_owner_history |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考输出仅在独立采集 Q>0 时为 Q/Q=1 Item(s)。参考为一次零售服务，不是一 kg 钢或整机制造。所有行分子保留自身物理单位，仅除以 cp_events 实际 Q 一次；不得使用数量转质量或厂家标称整机质量。 |
| m_electric | shop_electricity | 净热值, 低位热值 | MJ | E_kWh=sum_s(end_read_s-start_read_s+signed_true_minus_indicated_s)，按同一仪器无复位段汇总；观察到复位/更换时关闭旧段并开启新段。总表仅扣除证明确实包含的分表一次；独立不重叠表相加。按 a_shared 归属后 E_MJ=3.6*E_kWh；3.6 仅为单位换算。 |
| m_protocol_units | all inventory rows | | | cp_events：原整机/Q/N_F 和原生 D_W 为完整同配置 Item(s)。cp_energy：表读数及有符号更正为 kWh，转换后 E_MJ 为 MJ；场地净面积为 m2，时戳差为 s、duration_h/person_h/device_h 为 h。cp_supplies：同原入库状态纸卷 G_receipt/G_roll_owner 以及 B_roll/D_roll 中的质量基准 D_roll 为 kg，打印长度端点/差为 mm。cp_services：connection_h、washroom-zone h、派驻 cleaner person_h 以及各实际 D_C/D_H/D_J、A_C/A_H/A_J 都为 h；原请求预留净受益面积驱动量为 m2（完成清洁面积仅作 QA），员工驱动量为 person_h。cp_assets：建筑 native_physical_quantity 为 m2、e_a、L_a 均为 m2*h；设备 native_physical_quantity 为 Item(s)、e_a、L_a 均为物理 device_h；expected_life_h 为 h。来源 native_extent_for_asset 与其 D 必须同一实际原生单位，B 为完整环境向量。cp_freight：载荷为 kg，载货/空驶里程和原生 D_E 为 km，怠速时戳差为 s、A_I/D_I 为 h，A_L/D_L 为 t*km（由 kg*km 除以 1000），A_E 为 km。cp_residuals：各物理质量为 kg。cp_treatment：original_pre_treatment_kg、U_w 和原生 D_full 为同原处理前状态 kg；专属时戳差为 s，stage_h/H_w/原生 D_partial 为 h；B_full/B_partial 为各自独立完整环境向量。多单位协议的 unit 单元列出实际单位符号，实际每卡单位和上述逐字段映射具有约束力；不得把不同比例或单位直接相加。 |
| m_native | all inventory rows |  |  | 按每行实际原生单位执行 b_sources、b_stage_ownership 和 a_shared。来源 D 独立于目标归属 A 和 Q。废物质量按实际规定 gate/状态计量，不由台数、厂家标称整机重量或外运份额推断。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商保管入库 gate 的原包装整机；独立保留供应商 gate 的 W 和原始入库 I |
| starting_condition_role | foreground_gate |
| product_classification_scope | 一个建筑平板夯配置的私人家庭门店零售窄子集；不声称精确覆盖整个叶类别 |
| recursive_input_rule | 不得将零售参考服务递归为其自身投入。按独立 B/D 和原始阶段恢复失败商品制造及实际原生支持来源。 |
| upstream_dataset_requirement | 各固定 gate/单位的完整原生来源、底层阶段及独立 D，b_sources/b_stage_ownership |
| disclosure | 实际门店/期间、采购路线、原件状态/gate、全部 Q/来源/所有者版本、排除项及待补证据 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_scope | all inventory rows | 仅适用全新未用未拆解汽油发动机前进式振动平板夯及实际完整原厂配置运输包装，由零售商自有库存、实体专门店内订约，已识别私人家庭购作自家车道等非经营自用并在店自提。品牌型号/发动机/夯板宽度/地区按分别实际g变化，不设LF60LAT/967854804/350mm/HondaGX160门槛。核验OEM发动机夯板控制液体附件包装完整BOM、序号批次铭牌地区放行及说明，实际内含液体状态且无零售发动机运行泄漏；厂家网页不证明合格店址库存来源交易。排除企业专业个体经营转售采购，即使自用；代理佣金远程邮购、租赁二手演示备件额外附件及不兼容动力。同原件以后合格零售须保留全部全新未用验收条件，b_route实际设备缺席、失败闲置及来源责任仍强制。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | husqvarna-lf60lat-uk; un-cpc-retail; un-cpc-444; un-cpc-62287 |
| class_scope | all inventory rows | 可复用类别：全新未用未拆解汽油发动机前进式振动平板夯，完整原厂包装已核实，零售商自有库存实体专门店私人家庭自提。品牌/型号、发动机厂排量、夯板宽度质量、地区版本、原控制附件及实际含燃油润滑油液体状态/BOM为g字段，不设HusqvarnaLF60LAT/967854804/350mm/HondaGX160/英国门槛。一完整包装整机为一服务，不重复电机夯板或默认质量燃油。无发动机运行调试泄漏，不企业个体工业采购/批发代理租赁展示零件远程。保留标记地面无货架、独立运营资产、照明电阻供暖风机热敏POS手动托盘秤及全期无燃烧制冷剂泄漏证明，上游发动机制造仍纳入，不因零售不发动而为零。 采集前按制造商/制造场址/地区、实际型号/供货配置、结构及材料BOM、批次/序号、原包装/封签、说明书版本、电气或发动机铭牌、实际内含液体/附件状态、储存和验收要求固定同质配置g。实际整机与含包装毛质量分别实测；不得套用食品配方、物种、密度或保质期字段。每池仅一种g，按g/source_ID/version分开核算；比较不同池时仅汇总实归属分子并除合计正Q一次，披露服务构成，不平均机器/来源。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | husqvarna-lf60lat-uk; un-cpc-retail; un-cpc-444; un-cpc-62287 |
| b_gates | all inventory rows | 前景从零售商收到原包装整机实物并取得保管责任开始，到签署实物交接且按实际披露的取消和退货条款最终有效为止，同时追溯以后更正以及拒收、丢失、退回原件的最终去向。纳入库存保管、咨询、结算、搬运、全部失败尝试、闭店支持、记录、资产、卫生、清洁、数字连接、责任内货运及残余处理。成功传递商品的制造和供应商至门店采购运输属于所交付商品采购系统，予以排除；F 状态须按 a_goods 恢复同一原件的制造 W 和入库运输 I。排除交接后顾客自主交通、整机调试和运转、加油、加水、顾客安装和施工使用、员工通勤/食物及工资转排放换算。厂家标称质量、性能和安全宣传既不能计量门店活动，也不能证明合规。 |  |
| b_route | all inventory rows | 本窄路线使用电气照明、电阻供暖、通风风机、联网直接热敏 POS 系统、手动托盘搬运车和平台秤。整机存于标记地面位置，不使用服务储存货架；须核实整期该条件。全部运营资产必须独立采购，不得从待售库存抽取。现场负责人须调查完整服务场地、房东及公共区域和包括待机、临时设备、闭店期间的全部时段：本路线不允许燃烧、制冷剂回路、发动机试机、液体泄漏及零售商加装商品包装。须以图纸、设备台账、账单、维护和整期日志证明实际不存在；未知系统视为不完整。如果发生禁止活动，保留全部活动和原始归属，并阻止采用本路线，直至另经审查的方法覆盖；不得默认为零。产品网页不能证明存在合格门店或实际交易。 |  |
| b_sources | all inventory rows | 每个外部或内部原生来源均须具有不可变 source_ID/version、原始 stage_ID、完整原始环境分子 B、独立计量的原生规模 D、实际单位/状态/gate、来源时段、全部受益所有者及底层能源、材料、资产、运输和残余记录。V=B/D；目标环境贡献为归属后的原生活动 A 乘 V，然后仅除以 Q 一次。费用、发票总额、目标 Q、自称整包或不可检查向量均不足。原生活动缺失、阶段遗漏、身份未绑定或正 B 对应 D<=0，均阻止完整性。更正须替换原始阶段 B，通过未变的独立实测 D 及原所有者传递；仅在有独立计量更正证据时才改变 D。 |  |
| b_stage_ownership | all inventory rows | 采用一个互斥阶段登记表。本地使用点电力，包括供暖/风机、POS、秤、卫生间、清洁和校准，仅归 shop_electricity。完整建筑结构和实际固定装修，包括固定柜台、员工支持家具、灯具/电暖器/风机、电力计量及实际固定安防/行政设施，仅归 building_asset，排除另有来源责任的卫生间管道/器具。每个实际纳入组件均须有真实来源/BOM 和阶段；完整建筑不是通用向量捷径。可移动 POS、秤及托盘车仅归各自资产行。实际完整 POS 工作站 BOM 包含其全部计算机/显示器/扫描器/打印机/路由器及专属可移动工作站支撑；实际服务于门店的行政、安防、QA、员工支持及维护资源，必须在完整前明确归入此真实配置、完整建筑、某个已命名完整服务来源或其实际计量阶段。无匹配资源为不完整，绝不遗漏。staff_washroom 包含管道/卫生器具、水、洗手液、厕纸、卫生间清洁、污水及其非本地来源和去向，排除上述本地电力和建筑结构阶段。showroom_cleaning 包含派驻人员、清洁设备/耗材、供应运输及其废物和去向，排除本地电力、建筑结构及卫生间。digital_connection 包含外部通信/支付/网络/服务器阶段，排除全部本地设备、本地电力和本地纸张。票据纸仅归 receipt_paper。商品 W 截止于原供应商 gate；原始 I 仅归货运。核查实际整包阶段，仅凭同一实际 stage_ID 和计量记录才可从原生 B 扣除已包含阶段；保留完整 B/D 和闭合。不得再添第二份，也不得把排除计入误称为阶段不存在。 |  |
| b_residual_gates | waste_machine; waste_paper; treatment_machine; treatment_paper; partial_machine; partial_paper | 实物外运 D_w kg、载体退回质量、接收方入场 R_w kg，以及最终完全处理的唯一原始处理前份额 U_w kg，是独立记录。废物输出为实际 D_w/Q，不是 U_w/Q；完全处理投入为 U_w/Q，即使本期 D_w=0 也如此。收货凭证只证明入场。处理来源须覆盖实际内含液体/包装及全部末端阶段；不得把其成分另拆成与整个载体重复的负担，不得推定避免制造或回收抵扣。保留和对账全部待处理、退回及部分处理载体的原始归属；不得假定未来处理。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 门店库存、咨询和结算 | required | 实际责任来源；发生与否须有证据 | foreground | 每参考流 |
| assets | 运营资产提供 | required | 实际责任来源；发生与否须有证据 | foreground | 每参考流 |
| freight | 责任内公路货运阶段 | required | 实际责任来源；发生与否须有证据 | foreground | 每参考流 |
| residuals | 载体外运及实际残余处理 | required | 实际责任来源；发生与否须有证据 | foreground | 每参考流 |

### 过程：门店库存、咨询和结算（`retail`）

#### 输入

##### 产品流

###### 原包装汽油前进式平板夯，最终失败原件（`failed_machine`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 原包装汽油前进式平板夯，最终失败原件
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q；按 原商品计算规则 恢复各原件 W，原始 I 仅通过货运行恢复。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_events`
- 来源: `husqvarna-lf60lat-uk`

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`（`shop_electricity`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位: 净热值, 低位热值 / MJ
- 数量规则: 按 m_electric 和 统一归一化规则 计算 E_MJ/Q；使用点，供应方及电压未特指。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_energy`

###### 直接热敏票据纸卷，含实际涂层和纸板芯（`receipt_paper`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 直接热敏票据纸卷，含实际涂层和纸板芯
- 流属性/单位: 质量 / kg
- 数量规则: 按 纸卷计算规则 计算 G_receipt/Q；完整原纸卷来源，包括实际纸芯/外包和入库运输。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_supplies`

###### 已开通的受管 POS 通信和支付连接服务（`digital_connection`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 已开通的受管 POS 通信和支付连接服务
- 流属性/单位: 时间 / h
- 数量规则: A_C/Q；实际归属的已交付 connection_h，按 服务计算规则 使用 V_C=B_C/D_C。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`

###### 已开通的员工卫生间提供服务（`staff_washroom`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 已开通的员工卫生间提供服务
- 流属性/单位: 时间 / h
- 数量规则: A_H/Q；实际归属的卫生间区域 h，按 服务计算规则 使用 V_H=B_H/D_H。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`

###### 已派驻的展厅清洁服务（`showroom_cleaning`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 已派驻的展厅清洁服务
- 流属性/单位: 时间 / h
- 数量规则: A_J/Q；实际归属的派驻清洁人员 person_h，按 服务计算规则 使用 V_J=B_J/D_J。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_services`

#### 输出

##### 产品流

###### 一台原包装 汽油前进式平板夯的私人家庭自用门店零售服务（`retail_output`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 一台原包装 汽油前进式平板夯的私人家庭自用门店零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: `fixed_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `method_formula`
- 采集协议: `cp_events`
- 来源: `un-cpc-retail`

### 过程：运营资产提供（`assets`）

#### 输入

##### 产品流

###### 完整装修配置的零售门店建筑（`building_asset`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 完整装修配置的零售门店建筑
- 流属性/单位: 面积 / m2
- 数量规则: 按 资产计算规则 计算 sum_a(f_a*native_physical_quantity_a)/Q；环境贡献为 sum_a(f_a*V_a)/Q；逐一保留真实实例。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`

###### 完整配置的直接热敏 POS 工作站系统（`pos_asset`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 完整配置的直接热敏 POS 工作站系统
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 按 资产计算规则 计算 sum_a(f_a*native_physical_quantity_a)/Q；环境贡献为 sum_a(f_a*V_a)/Q；逐一保留真实实例。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`

###### 完整平台秤（`scale_asset`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 完整平台秤
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 按 资产计算规则 计算 sum_a(f_a*native_physical_quantity_a)/Q；环境贡献为 sum_a(f_a*V_a)/Q；逐一保留真实实例。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`

###### 完整手动液压托盘搬运车（`pallet_asset`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 完整手动液压托盘搬运车
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 按 资产计算规则 计算 sum_a(f_a*native_physical_quantity_a)/Q；环境贡献为 sum_a(f_a*V_a)/Q；逐一保留真实实例。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_assets`

### 过程：责任内公路货运阶段（`freight`）

#### 输入

##### 产品流

###### 质量约束公路货运，载货阶段（`freight_loaded`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 质量约束公路货运，载货阶段
- 流属性/单位: 质量距离 / t*km
- 数量规则: 按 货运计算规则 计算 A_L/Q；使用其自身完整原生阶段 B/D 和实际全部所有者分配。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`

###### 公路货运空驶调位阶段（`freight_empty`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 公路货运空驶调位阶段
- 流属性/单位: 长度 / km
- 数量规则: 按 货运计算规则 计算 A_E/Q；使用其自身完整原生阶段 B/D 和实际全部所有者分配。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`

###### 公路货运实际怠速阶段（`freight_idle`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 公路货运实际怠速阶段
- 流属性/单位: 时间 / h
- 数量规则: 按 货运计算规则 计算 A_I/Q；使用其自身完整原生阶段 B/D 和实际全部所有者分配。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_freight`

### 过程：载体外运及实际残余处理（`residuals`）

#### 输入

##### 产品流

###### 未拆解报废原包装 汽油前进式平板夯及内含液体的完全末端处理服务（`treatment_machine`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 未拆解报废原包装 汽油前进式平板夯及内含液体的完全末端处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_machine/Q；唯一完全处理的原始处理前 kg，按 处理计算规则 使用 V_full=B_full/D_full。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`

###### 未拆解报废原包装 汽油前进式平板夯及内含液体的专属未完成及非处理阶段服务（`partial_machine`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 未拆解报废原包装 汽油前进式平板夯及内含液体的专属未完成及非处理阶段服务
- 流属性/单位: 时间 / h
- 数量规则: H_machine/Q；即使 U_machine=0 仍计实际已消耗专属 stage_h；按 处理计算规则 使用 V_partial=B_partial/D_partial。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`

###### 含实际纸芯/外包的废弃直接热敏票据纸载体的完全末端处理服务（`treatment_paper`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 含实际纸芯/外包的废弃直接热敏票据纸载体的完全末端处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_paper/Q；唯一完全处理的原始处理前 kg，按 处理计算规则 使用 V_full=B_full/D_full。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`

###### 含实际纸芯/外包的废弃直接热敏票据纸载体的专属未完成及非处理阶段服务（`partial_paper`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 含实际纸芯/外包的废弃直接热敏票据纸载体的专属未完成及非处理阶段服务
- 流属性/单位: 时间 / h
- 数量规则: H_paper/Q；即使 U_paper=0 仍计实际已消耗专属 stage_h；按 处理计算规则 使用 V_partial=B_partial/D_partial。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_treatment`

#### 输出

##### 废物流

###### 未拆解报废原包装 汽油前进式平板夯及内含液体（`waste_machine`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 未拆解报废原包装 汽油前进式平板夯及内含液体
- 流属性/单位: 质量 / kg
- 数量规则: D_machine/Q；按 载体计算规则 计实际毛外运质量，独立于入场/完全处理。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residuals`

###### 含实际纸芯/外包的废弃直接热敏票据纸载体（`waste_paper`）

按链接协议采集本卡单一对象的真实分子、原生来源和归属；不得以未知作零。

- 选定流: 含实际纸芯/外包的废弃直接热敏票据纸载体
- 流属性/单位: 质量 / kg
- 数量规则: D_paper/Q；按 载体计算规则 计实际毛外运质量，独立于入场/完全处理。
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_residuals`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_goods | failed_machine; freight_loaded; freight_empty; freight_idle | 为每台完整原包装整机冻结唯一 original_ID 和最初入库批次/pool_ID。每个版本恰有一个状态：S=最终有效的合格家庭交接；F=零售商负责的最终报废或确认丢失；T=继续供应商退货/内部转移/不合格后续销售且原责任保留；O=在库或未决。财务冲销、无实物流状态更正、实物退回、重复尝试和拒收是不同事件。逐次独立核对合同有效性和实际实物交接。仅价格调整或部分退款且原交付仍有效时不删除 S/Q；完整解除合同即使没有实物移动也撤销原 S/Q，同时保留实际保管和全部资源，不伪造退回或损失。实物退回撤销原 S/Q；后续仍符合所有新机/未用/配置条件的再次合格交付，以同一原件最终事件替换一次。Q 在实际退货条款结清后，对每个原件仅计一个最终有效 S 事件；毛交易数和收入不是 Q。以后的合格再次零售须替换旧最终事件，不得遗失此前任何资源。F 纳入实际台数 N_F，以及按原生 B_W/D_W 恢复的完整原供应商 gate 制造 W，并仅计一次独立实测原始入库运输 I。S 不重复承担 W/I；T/O 保留责任链接直至结清。以后退货、去向变化及更正须以有符号更正替换同一原始池的分子、Q、W/I 和来源/去向历史；不得另开批次抛弃旧活动或重复制造。 |  |
| a_shared | all inventory rows | 优先直接物理细分。保留的共同门店地面/供暖/风机/电力/建筑容量，使用全部占用、预留、失败、空闲及待机区域/所有者的实测净地面 m2 乘实际经过 h，包含闭店时间；固定区域归属跟随原始库存或有记录的共同员工服务，绝不按收入。共同员工支持区域内部，按完整班次内对各原始库存/尝试任务实际投入的员工 person_h 分配，并保留失败、行政及空闲任务，不用验收台数。POS/设备容量采用实际 device_h 乘已记录的排他工作站预留份额。卫生间服务采用实际被服务员工 person_h 归属表；每个使用者 person_ID 必须对应实际员工 shift_ID，所有访客/顾客使用必须拥有独立实际所有者记录。展厅清洁的真实专属任务把整段实际派驻 person_h 直接归原请求 owner_ID；真实共享任务按派驻前已固定并实测的各所有者预留净受益地面 m2/全部所有者预留净地面 m2 分配该任务整段实际消耗 person_h，包含交通、准备、等待、取消、失败、部分执行及空置/空闲受益范围。完成清扫面积仅作 QA，不作分配分母；即使实际完成面积为零，原请求及预留归属仍保留。更改任务或预留范围时以有符号更正替换原所有者历史。每层及全部所有者须保留同一共同单位；正来源缺失或非正分母、未知归属比例时保持不完整，不得重归一化已知份额。 |  |
| a_assets | building_asset; pos_asset; scale_asset; pallet_asset | 每个实际资产 a 均保留真实完整原生来源 V_a、BOM/配置、原安装和寿命/历史；不得用代表性资产 V 替代不同实例。建筑 e_a=sum_i(net allocated floor m2_i*duration_h_i)，L_a=实际完整净地面 m2*有独立证据的预期总寿命 h，两者使用完全相同的面积集合。POS、秤及托盘车 e_a=sum_i(duration_h_i*same-i owner_share_i)，单位为物理 device_h，包含实际预留/空闲容量；L_a 为同一对象有独立证据的总 device_h。每个 duration_h_i=(end_i-start_i)/3600；互斥区间恰好闭合一个实际对象外层时钟，不得在求和内部重复使用外层总时长。f_a=e_a/L_a；行数量为 sum_a(f_a*native_physical_quantity_a)，环境向量为 sum_a(f_a*V_a)，仅按 Q 归一化一次。制造、安装、实际维修/零件及运输、校准/参考资源和末端处理纳入互斥寿命阶段；每个末端阶段在 V_a 中仅计一次。累计全部所有者/期间份额须 <=1，且预期 L>=实际总暴露。退役时使用最终实际寿命，替换全部旧份额/历史/Q 后代；更改 L 或来源 V 时替换原记录，绝不把剩余责任倾倒给最后受益者。 |  |
| a_transport | freight_loaded; freight_empty; freight_idle | 仅允许有实测质量约束的公路货运。每个实际行程/路段链接原始商品或废物 carrier_ID、stage_ID、owner_ID、同状态实测毛载荷 kg、载货 km、空驶 km、怠速起止及全部拼载；须证明运力由质量而非空间/体积约束。目标载货活动为 sum(payload_kg*loaded_km)/1000 t*km。以独立实测的全部货物原生 t*km，通过 B_L/D_L 恢复来源载货阶段；排除另行记录的空驶/怠速阶段。在同一实际派车周期内，按各实际载货受益者实测 kg*km 分配实际空驶 km 和怠速 h，包含失败/退回货载；只有空驶或取消的周期保留有记录的原请求所有者，以及取消前已固定的预留质量份额。正活动缺少已证明的归属分母时视为不完整。保留来源和有符号归属更正；不得把 km/h 换成 t*km、重复乘组成/去向比例或再次计入已包含于耗材/资产来源的运输。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | retail | retail_output; failed_machine | 原件及验收台账 | ledger_ID; record_ID; original_ID; cohort_pool_ID; version; g; manufacturer; manufacturing_site; engine_nameplate; regional_instruction_revision; original_packing_list_hash; personal_invoice; personal_payment; signed_nonbusiness_declaration; business_purchase_screen; article; serial; factory_BOM; packing_state; actual_fluids; supplier_PDI_record; side_packed_article_IDs; observed_containment; PDI_person_clock; PDI_resource_stage_IDs; receipt_time; supplier_gate; household_purpose; shop_contract_ID; handover_ID; validity_terms; physical_event_ID; financial_event_ID; state_S_F_T_O; final_valid_event; N_F; Q; source_W_ID; native_B_W; native_D_W; original_inbound_ID; correction_parent | 在入库及每次尝试/实物移动/拒收/退回/财务更正与最终有效/去向截止时，库存负责人采集签署的原始序列号/包装/配置证据、门店及家庭合同、个人抬头凭证/支付、具实际交易佐证的签署非经营家庭用途声明、企业/个体经营/专业用途筛查、独立交接和实际退货条款；用途未知或业务证据冲突不得计Q，即使买方自行使用。仅计相匹配的最终有效 S 原件；保留毛实物流和全部失败尝试。核查供应商 gate 的原来源 W、独立完整原生 D_W/B_W 及原始入库运输链接。收货时按实际供应商/PDI 记录核实实际货号/序列号标签、适用装箱单/BOM、全部随箱物品、水箱和运输轮配置、机油/汽油/水加注及密闭状态，不启动发动机。网页不能证明箱内物品或液体/释放不存在；完整原件已含附件不得再添加。拒收/损坏原件及实际 PDI 工作/来源资源保留原所有者。不得以试机/测试/称重替代身份。 汇总程序：Q=sum 最终有效 S 原件；N_F=sum 最终 F 原件；保留原始台数和有符号版本替换；仅 Q>0 后计算每参考流。 | Item(s) | 每个原始事件及每次版本截止 | 原始入库批次及全部后续更正 | 完整服务门店及全部链接原所有者 | 每参考流 | 签署保管/合同/配置及独立来源证据 |
| cp_energy | retail | shop_electricity | 同表分段及所有者台账 | ledger_ID; record_ID; meter_ID; segment_ID; start_time; end_time; start_read_kWh; end_read_kWh; reset_or_replacement; signed_true_minus_indicated_kWh; included_submeter_ID; stage_ID; zone_ID; net_floor_m2; owner_ID; staff_ledger_ID; staff_record_ID; person_ID; shift_ID; task_ID; person_start; person_end; device_reservation_share; calibration_ID | 设施计量负责人记录完整来源时段内每个电表端点、观察到的复位/更换及校准更正。保留真实表计拓扑和被包含分表证据；采集全部区域多边形/面积、所有者预留及员工班次/任务时钟，包含失败/行政/空闲和闭店时间。门店/服务视图引用同一不可变电力 ledger_ID/record_ID，绝不另造副本。校准/参考资源归 cp_assets 或实际来源责任。 汇总程序：m_electric 后按 a_shared 得到实际归属 E_MJ；c_normalize 仅除以 Q 一次。 | kWh | 每个同仪器分段端点及分配变化 | 完整来源时段，含闭店和待机 | 全部服务/房东/公共区域及表计 | 每参考流 | 校准、拓扑、原始时钟、面积调查及全部所有者闭合 |
| cp_supplies | retail | receipt_paper | 原完整纸卷质量和去向台账 | ledger_ID; record_ID; roll_ID; lot; coating_identity; core_wrapper_identity; original_receiving_kg; original_source_ID; B_roll; D_roll; first_use_ID; whole_roll_first_use_kg; owner_ID; print_task_ID; print_length_start_mm; print_length_end_mm; length_counter_calibration_ID; dispensed_original_fraction; returned_portion_ID; source_state_S_F_T_O; closing_stock_observed_kg; correction_parent | 保管人使用校准秤冻结完整纸卷原始入库 kg，包含纸芯/外包。整卷首次启用时，将同一原始 gate kg 的 G_receipt 仅计一次；当前湿/使用后质量只作 QA。追踪实际打印任务，并按同卷独立计量的打印长度 mm 归属全部合格/失败/行政所有者份额；计量全部长度端点和空闲测试打印，绝不按收入。原生 B_roll/D_roll 覆盖门店收货 gate 的完整纸卷，包含涂层、纸芯/外包制造及入库运输；保留全部未用/退回原始份额、处置及有符号重新归属。最终再利用不得再造制造负担。首次启用时冻结整卷原始归属，并用完整实际计量全寿命打印长度历史替换；每段 print_length_mm=print_length_end_mm-print_length_start_mm，同一计数器复位/更换关闭旧段并打开实际新段，校准更正仅计一次；按各 owner_ID 全寿命长度/全部实际长度分配同一纸卷原 kg。未打印的使用前最终丢失采用有独立记录的原预留任务所有者，不得虚构正打印长度分母。未来使用/所有者未结的纸卷保持不完整。 汇总程序：G_receipt=sum 首次启用/使用前最终丢失的原 kg，仅计一次；按完整实际打印长度归属；保留全部原始份额；每参考流为 G_receipt/Q。 | kg | 每卷收货、整卷首次启用、打印任务及去向变化 | 原纸卷跨全部所有者/期间的完整寿命 | 同一原纸卷及打印机 | 每参考流 | 秤校准、原始来源、打印长度计和纸卷谱系 |
| cp_services | retail | digital_connection; staff_washroom; showroom_cleaning | 三个独立实际原生服务台账 | connection_ledger_ID; washroom_ledger_ID; cleaning_ledger_ID; source_ID; version; record_ID; stage_ID; native_B; native_D; native_unit; outer_start; outer_end; interval_start; interval_end; actual_commissioned_state; service_kind; actual_zone_h; target_staff_person_h; all_served_person_h; target_reserved_net_m2; all_reserved_net_m2; request_ID; original_requested_owner_ID; reserved_beneficiary_polygon_IDs; cleaner_person_ID; accessor_person_ID; staff_ledger_ID; staff_record_ID; person_ID; person_start; person_end; shift_ID; task_ID; zone_ID; cleaned_net_m2; task_reserved_net_m2; owner_ID; all_owner_driver; source_stage_exclusions; reservation_ledger_ID; reservation_record_ID; calibration_resources; original_Q_version | 服务责任人计量 q_native_services 规定的确切原生时钟和完整来源阶段。三个服务各保留独立不可变实际来源/时钟依据；共享视图读取同一实际服务事件记录，独立供货/处理事件保留各自原始 ID。记录真实开通容量及每个人员区间、准备/等待/失败/部分工作、全部客户/使用者和面积/班次任务归属。保留底层水/耗材/资产/污水/排放及运输原始计量和校准，原生 D 独立于目标。报告来源缺口，不宣称已取得合格服务。 汇总程序：从完整 B/D 恢复 V_C、V_H、V_J；a_shared 得到 A_C、A_H、A_J 及环境贡献 A_C*V_C、A_H*V_H、A_J*V_J；各仅除以 Q 一次。 | h; m2 | 每次起止/状态/所有者变化及完整原生来源时段 | 全部实际来源时段、已消耗空闲/部分时段及更正 | 实际 POS 端点、卫生间区域及派驻展厅清洁 | 每参考流 | 原生完整来源、时钟、组成/去向、全部所有者闭合和阶段分离 |
| cp_assets | assets | building_asset; pos_asset; scale_asset; pallet_asset | 逐资产寿命和来源台账 | ledger_ID; record_ID; asset_ID; row_id; reservation_ledger_ID; reservation_record_ID; genuine_BOM; native_physical_quantity; complete_V_asset; source_ID; stage_ID; installation; repair_part_ID; maintenance_transport_ID; terminal_ID; calibration_reference_ID; metrology_energy_state; native_B; native_D; outer_start; outer_end; interval_start; interval_end; net_floor_m2; owner_share; e_asset; expected_life_h; native_extent_for_asset; native_source_unit; life_evidence; cumulative_E; all_owner_history; original_Q_version; correction_parent | 资产负责人实测每个建筑净地面多边形并扣除实际孔洞，分别登记每个实际完整 POS 配置、平台秤和手动托盘车。在安装及每次预留/变化/维修/校准/退役时，采集独立实际对象时钟、来源阶段和同维度预期/最终寿命。维护完整全部所有者历史。V_asset 包含实际完整制造/安装/维修/参考/校准/运输/末端阶段，具有来源原生 D 和确切用电运营排除项。不得虚构单设备质量/寿命，不得给不同实例复用同一来源 V。 汇总程序：按 a_assets 分别计算每个 e_asset/L_asset；汇总物理份额及 f_asset*V_asset；各总和仅按 Q 归一化一次。 | m2; m2*h; h; Item(s) | 安装及每次区间/来源/寿命变化，直至退役 | 整个实际资产寿命及全部原 Q 后代 | 每个真实物理资产及全部受益者 | 每参考流 | 调查、原生 BOM/来源/D、校准及累计寿命闭合 |
| cp_freight | freight | freight_loaded; freight_empty; freight_idle | 实际行程阶段及原生来源台账 | ledger_ID; record_ID; trip_ID; cycle_ID; leg_ID; source_ID; stage_ID; original_ID; carrier_ID; owner_ID; payload_kg; loaded_km; empty_km; idle_start; idle_end; reserved_mass_share; mass_constraint_evidence; native_B_loaded; native_D_loaded_tkm; native_B_empty; native_D_empty_km; native_B_idle; native_D_idle_h; original_Q_version; correction_parent | 承运人和零售商共同记录每个实际称重/里程表/遥测端点及怠速时钟、全部拼载和实际路线容量约束；保留校准和完整周期闭合。商品原始入库 I 链接原供应商 gate 和原始收货，不再计 W 已含运输；废物路段使用实际当前载体质量。三个阶段来源各有不同 B 及独立实测原生 D。更正保留原请求/所有者历史。来源发票或目标交付重量单独均不足。 汇总程序：a_transport 得到 t*km 的 A_L、km 的 A_E、h 的 A_I 及各 A*B/D 环境贡献；仅除以 Q 一次。 | kg; km; h; t*km | 每个实际路段/周期及原生来源版本 | 完整实际载货/空驶/怠速来源历史 | 全部原商品/废物所有者及拼载 | 每参考流 | 质量/里程/时钟校准、载货清单、原生阶段 B/D 和全部所有者闭合 |
| cp_residuals | residuals | waste_machine; waste_paper | 实物载体谱系及观察库存台账 | ledger_ID; record_ID; carrier_ID; original_ID; original_portion_ID; owner_ID; original_pool_ID; Q_version; species_composition; state_gate; opening_kg; generated_kg; returned_carrier_kg; retained_portion_state_change_kg; dispatched_kg; confirmed_missing_kg; observed_closing_kg; receiver_intake_ID; intake_kg; scale_ID; calibration_ID; freight_stage_ID; correction_parent | 废物负责人在产生、外运、实物退回和观察期末时，独立称量每个未拆解且内容物受控的完整整机载体和每个实际票据纸/芯/外包载体。识别确切份额和实际同状态归属；退回子集须有自身实测 ID/状态。接收方使用自身凭证和秤独立记录入场；这是与原外运相连的另一事件，不是重复测量。不得拆解、由残差推定泄漏、假定退回质量不变或自动再次判废。独立记录实际载体状态变化并保留毛实物流。 汇总程序：predicted_close=open+generated+physical_returns+same_retained_portion_state_change-dispatched-confirmed_missing；residual=observed_close-predicted_close。D_machine/D_paper 是实际毛外运；输出仅为 D_w/Q。 | kg | 每个载体事件及独立观察截止库存 | 跨期间全部留存及移动原份额 | 门店、承运及接收方实物 gate | 每参考流 | 独立秤/库存观察及确切份额/保管谱系 |
| cp_treatment | residuals | treatment_machine; treatment_paper; partial_machine; partial_paper | 专属原处理阶段及完成台账 | full_source_ledger_ID; partial_source_ledger_ID; record_ID; treatment_job_ID; source_ID; version; stage_ID; original_portion_ID; original_pre_treatment_kg; source_owner_ID; original_pool_ID; Q_version; complete_flag; completion_time; original_stage_registry; dedicated_clock_start; dedicated_clock_end; gap_flag; native_B_full; native_D_full_completed_kg; native_B_partial; native_D_partial_h; terminal_stage_ID; correction_parent | 接收方过程负责人保留独立服务/来源/时钟/完成依据，并链接 cp_residuals 份额。仅允许直接细分的专属处理：同一专属阶段不得同时包含不同所有者载体份额；在一个实际外层时钟上记录每个实际起止、准备/入场/等待/中断/部分/最终/末端阶段及全部错误/缺口区间。共享准备阶段须有另行直接计量的专属子时钟，否则不完整。处理前独立称量唯一原始处理前份额；U 是最终完全处理的这些 ID，不是外运或湿产品产出。完全 D_full 为完整实际来源的全部完成唯一原始处理前 kg，包括历史库存本期完成。部分 D_partial 为其独立原阶段来源的全部实际已消耗专属 h，包含入场前/非处理时段，即使 U=0；排除仅预订未来容量。原生 B 保留实际能源、资产、人员、耗材、运输和末端资源及校准/参考来源；按确切 stage_ID 分离实物货运和任何已归属阶段。 汇总程序：V_full=B_full/D_full 且 V_partial=B_partial/D_partial；U_w*V_full+H_w*V_partial，阶段集合互斥。份额拆分/合并保留唯一原始处理前质量分区和全部父子 ID；任何一份原始份额只可有一次完全处理标记，缺口不能插补为零。以后完全处理须替换原始阶段分类/来源分配及旧 Q 后代；绝不再添第二个部分阶段。每参考流仅除以 Q 一次。 | kg; h | 每次阶段/时钟/完成及原生来源更正 | 全部未完成、已完成及历史原始份额 | 实际接收方专属阶段及全部末端去向 | 每参考流 | 原生完全/部分阶段向量及 D、独立质量/时钟/完成、无缺口及确切谱系 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_aliases | all inventory rows | 所有时钟端点为有时区的实际时间戳；差值用秒计算。B_W=native_B_W，D_W=native_D_W，限定为同一完整原包装配置的原生 Item(s)，W_j=B_W/D_W，不准以标称质量转换。B_roll/D_roll 的 D_roll 为同一原入库状态完整纸卷 kg。对 service_kind=C/H/J 的来源记录，B_C/B_H/B_J 分别等于该记录 native_B，D_C/D_H/D_J 分别等于独立 native_D；interval_h=(interval_end-interval_start)/3600。actual_endpoint_h 为该服务端点实际启停/状态区间之和；POS 预留视图通过 reservation_ledger_ID/reservation_record_ID 引用 cp_assets 中同一不可变实际预留事件。target_reservation_device_h/all_endpoint_device_h 来自完整 POS 对象时钟中同一逐区间预留份额。target_staff_person_h/all_served_person_h 从实际 person_start/person_end、person_ID、shift_ID/task_ID 及所有者图按完整时段求和得到，员工来源视图通过 staff_ledger_ID/staff_record_ID 引用 cp_energy 中同一原始班次/任务记录；独立服务容量时钟保留自身来源。访客保留自身人员时钟和归属。target_reserved_net_m2/all_reserved_net_m2 从原 request_ID 在派驻前已固定的实际预留受益区域多边形并集减孔洞、逐互斥区域求和得到，不重复面积；真实专属任务直接归原请求所有者，不要求完成面积分母。实际 cleaned_net_m2 只作 QA。A_C=actual_endpoint_h*target_reservation_device_h/all_endpoint_device_h；A_H=actual_zone_h*target_staff_person_h/all_served_person_h；A_J 为各专属任务全部实际派驻 person_h 与各共享任务实际派驻 person_h*target_reserved_net_m2/all_reserved_net_m2 的合计。三者均保留 a_shared 的全部共同层。B_L=native_B_loaded，D_L=native_D_loaded_tkm；B_E=native_B_empty，D_E=native_D_empty_km；B_I=native_B_idle，D_I=native_D_idle_h。对每个 asset_ID，V_a=complete_V_asset=(native_B/native_D)*native_extent_for_asset，原生 extent 独立实测；本方法限定建筑来源为完整配置 m2、设备来源为完整配置 Item(s)，native_extent_for_asset 与 native_D 均采用该行同一单位，不从虚构设备质量换算；建筑 native_physical_quantity 为实测净地面 m2，设备为 1 Item(s)。建筑 L_a=net_floor_m2*expected_life_h，设备 L_a=expected_life_h；e_asset=e_a，退休时 expected_life_h 用最终实际完整历史替换。对各载体 w，D_w=sum 对应 dispatched_kg，U_w=sum 对应完整 original_pre_treatment_kg；stage_h=(dedicated_clock_end-dedicated_clock_start)/3600，H_w=sum 属于部分阶段的 stage_h；B_full=native_B_full，D_full=native_D_full_completed_kg，B_partial=native_B_partial，D_partial=native_D_partial_h。A_row 是这些按确切行/对象/来源/所有者推导的原生量，B_source/D_source 为该行所链接的确切阶段 V；不得把别名当成另行采集的新活动。正来源缺失任何共同分母时不完整。 | native_B; native_D; native_B_W; native_D_W; B_roll; D_roll; interval_start; interval_end; all_owner_driver; net_floor_m2; owner_share; expected_life_h; native_extent_for_asset; dispatched_kg; original_pre_treatment_kg; dedicated_clock_start; dedicated_clock_end; cp_events; cp_services; cp_assets; cp_freight; cp_residuals; cp_treatment | all_defined_row_aliases | |
| c_normalize | all inventory rows | q_row=A_row/Q；A_row 是该物理行单位的实际归属分子。仅产品投入按各自适用的 c_goods/c_supplies/c_services/c_assets/c_freight/c_treatment 和 b_sources 恢复原生环境来源，逐实际来源实例求和后仅除以 Q 一次；不可用一个代表向量替代多实例。参考服务输出为 Q/Q=1 Item(s)，废物输出仅为 D_w/Q，不再为这些物理输出添加背景向量。 | A_row; Q | q_row |  |
| c_goods | failed_machine | q_failed=N_F/Q；environmental_W=sum_F(B_W/D_W)/Q。原始入库运输另由 c_freight 恢复。按 a_goods 执行同原件有符号更正；S/T/O 不是新制造。 | N_F; Q; native_B_W; native_D_W; cp_events | q_failed; environmental_W |  |
| c_supplies | receipt_paper | q_receipt=G_receipt/Q；environmental_receipt=sum_roll(G_roll_owner*B_roll/D_roll)/Q，其中 G_roll_owner 是该卷归属原所有者的原入库 kg，sum_roll(G_roll_owner)=G_receipt。按唯一首次启用/使用前丢失原份额及 cp_supplies 固定打印长度归属表，恢复各完整原收货来源 B_roll/D_roll；不得用当前湿取用质量替代原来源 kg。 | G_receipt; Q; B_roll; D_roll; cp_supplies | q_receipt; environmental_receipt |  |
| c_services | digital_connection; staff_washroom; showroom_cleaning | V_C=B_C/D_C；V_H=B_H/D_H；V_J=B_J/D_J。先恢复完整来源；a_shared 从完整原生时钟及固定全部所有者驱动量确定 A_C/A_H/A_J。每参考流为 A_C/Q、A_H/Q、A_J/Q；环境贡献为 A_C*V_C/Q、A_H*V_H/Q、A_J*V_J/Q。 | native_B; native_D; interval_start; interval_end; all_owner_driver; Q; cp_services | A_C; A_H; A_J; environmental_services |  |
| c_assets | building_asset; pos_asset; scale_asset; pallet_asset | duration_h_i=(interval_end_i-interval_start_i)/3600；e_a 和 L_a 按 a_assets 使用同一原对象和单位；f_a=e_a/L_a；A_asset=sum_a(f_a*native_physical_quantity_a)；environmental_asset=sum_a(f_a*V_a)/Q；行数量 A_asset/Q。 | interval_start; interval_end; net_floor_m2; owner_share; expected_life_h; native_extent_for_asset; native_physical_quantity; complete_V_asset; Q; cp_assets | A_asset; environmental_asset |  |
| c_freight | freight_loaded; freight_empty; freight_idle | A_L=sum(payload_kg*loaded_km)/1000；A_E=sum 实际归属 empty_km；A_I=sum 实际归属 (idle_end-idle_start)/3600。对各来源阶段及原所有者历史应用固定 a_transport。environmental_freight=(A_L*B_L/D_L+A_E*B_E/D_E+A_I*B_I/D_I)/Q；各行数量 A/Q。 | payload_kg; loaded_km; empty_km; idle_start; idle_end; native_B_loaded; native_D_loaded_tkm; native_B_empty; native_D_empty_km; native_B_idle; native_D_idle_h; Q; cp_freight | A_L; A_E; A_I; environmental_freight |  |
| c_residuals | waste_machine; waste_paper | q_dispatch=D_w/Q；predicted_close=opening_kg+generated_kg+returned_carrier_kg+retained_portion_state_change_kg-dispatched_kg-confirmed_missing_kg；residual=observed_closing_kg-predicted_close。残差仅为有符号诊断，绝不决定物质、损失或介质。 | opening_kg; generated_kg; returned_carrier_kg; retained_portion_state_change_kg; dispatched_kg; confirmed_missing_kg; observed_closing_kg; Q; cp_residuals | q_dispatch; predicted_close; residual |  |
| c_treatment | treatment_machine; treatment_paper; partial_machine; partial_paper | U_w=sum 唯一完全处理 original_pre_treatment_kg；H_w=sum 实际专属未完成/非处理 stage_h。q_full=U_w/Q；q_partial=H_w/Q；environmental_treatment=(U_w*B_full/D_full+H_w*B_partial/D_partial)/Q。D_full 和 D_partial 是独立完整原生来源分母；stage_ID 集合必须互斥，以后完全处理须替换原版本。 | original_pre_treatment_kg; complete_flag; dedicated_clock_start; dedicated_clock_end; native_B_full; native_D_full_completed_kg; native_B_partial; native_D_partial_h; Q; cp_treatment | U_w; H_w; q_full; q_partial; environmental_treatment |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_identity | all inventory rows | 使用前，各具体行须绑定正式核验流，Product/Waste/Elementary 角色、状态、流属性、单位和介质须正确。目前仅 shop_electricity 使用历史归档已核验的使用点交流电 Product 身份，供应方/电压未特指，NCV 1 MJ；这不证明供电组合或门店。数量及单位支持 ID 仅确立计量约定。其余流身份保持未解决，直至独立直读并接受确切服务/配置/废物身份和完整原生来源。 | 官方直接身份和原生来源证据 |
| q_field | all inventory rows | 数据集完整前，须按这些已固定方法采集实际门店、日期、操作人、供应商、接收方和数量。缺失/未知不等于零；Q=0 时保留全部原始活动而不归一化。不提供虚构密度、质量、服务寿命、容差、采样频率或合规阈值。报告仪器校准范围/不确定性、原始缺口及适用的实际合同验收准则；背景观察不能证明未观测时段持续合规。 | 校准、来源记录、实际合同和整期覆盖 |
| q_native_services | digital_connection; staff_washroom; showroom_cleaning | digital_connection 采用服务 POS 端点原始启停/可用记录计量实际已开通 connection_h，包含已消耗的失败、空闲及预留容量，排除仅预订未来容量。D_C 是该确切来源面向全部客户实际交付 connection_h 的独立记录。staff_washroom 的 D_H 为卫生间区域完整可用时钟的实际开通 h，包含空闲/闭店时段；其底层完整来源须采集所有实际使用者 ID、员工班次/任务 ID、水/洗手液/厕纸、器具、卫生清洁、污水量、处理和排放，顾客/访客使用须独立归属。showroom_cleaning 的 D_J 为从派驻到释放的实际清洁人员 person_h，包含实际交通、准备、失败/部分工作和等待；计量每个人的区间及全部清洁区域。在按 a_shared 固定归属之前先恢复 B_C/D_C、B_H/D_H 和 B_J/D_J；各服务拥有独立 source_ID、D、阶段台账及实际来源合格证据。不可用或不完整的合同/来源不得用费用、假定零或不透明通用支持向量替代。本地电力及建筑阶段仍按 b_stage_ownership 归属。 | 独立原生 B/D 和互斥阶段台账 |
| q_assets | building_asset; pos_asset; scale_asset; pallet_asset | 每个实际设备/建筑/参考仪器均有原始 asset_ID、原始来源及完整全部所有者暴露/寿命历史。校准/参考/计时设备、实际样品及去向、校准人员/能源/运输和更正须纳入互斥资产/服务来源或直接电力阶段。证书和时钟并非无环境负担。已包含阶段发生变化时，须替换原始 B 阶段，通过实际原生 D 传递；不得无依据额外改变 D。 | 完整 BOM/来源/阶段/历史和计量证据 |
| q_waste | waste_machine; waste_paper; treatment_machine; treatment_paper; partial_machine; partial_paper | 处理合格须具备实际完整原生来源、实际路线/接收方资质、独立完全/部分分母、全部原始份额 ID、有符号时钟覆盖、组成/状态、全部末端阶段及来源守恒。本候选不宣称已取得任何接收方/供应方。最终去向未知或部分资源未计量时保持待完成，包括 U_w=0 的情况。 | 实际来源合格及份额/时钟/去向证据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_reference | retail_output | 每个计数服务必须对应一个完整最终有效的原始家庭交接，Q 来自 cp_events，全部限定信息须齐全。拒绝以企业/批发/租赁/代理/调试替代，也不得用毛销售数作为 Q。 |  |
| v_conservation | all inventory rows | 检查唯一原件、互斥 S/F/T/O 状态、全部来源/阶段/所有者闭合、Q 版本、单次 W/I 责任、每个原生 D 和一次最终 Q 相除。零或不存在须有正面证据。未分配正资源、未知份额、缺失全部所有者分母或无支持来源均为不完整。 |  |
| v_waste_assets | all inventory rows | 独立对账观察库存和全部毛实物流；分别核验 D_w、R_w、U_w、部分服务及每个资产暴露/寿命/来源历史。有符号残差是诊断，绝不是推断的排放、转移或损失。拒绝重复载体成分、完全/部分阶段、整包能源、资产实例或末端责任。 |  |
| v_bilingual | all inventory rows | 核验两种语言完整解析结果的行/规则/协议顺序、方向/类型/单位/公式/限定/来源用途及强制程度相同。有效 Schema/指纹不确立科学正确性、实际现场计量、身份完成、翻译同行审查或发布批准。 |  |
| occurrence_proof | all inventory rows | 每个条件活动/不发生结论须保留责任人、原始完整覆盖期/场地/共享房东范围、开闭端点、设备/采购/活动台账和独立观察；以完整事件集合及两端库存/仪表/状态证据对账，不能把无发票、无记录或未知当零。实际正来源且原生D缺失/非正、身份/阶段不全或Q=0时保留全部活动并标不完整。逐g/source版本保留完整W/I与原件状态责任，不得以案例数据覆盖新型号。 | |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | background_dataset |
| allowed_use | 实际来源及现场完成后，用于指定家庭门店原包装平板夯路线的增量零售服务 |
| excluded_use | 完整平板夯制造/使用足迹；批发/租赁/调试；其他配置或无支持门店路线 |
| required_metadata | 全部参考限定信息；原批次/Q/来源/阶段/所有者版本；原生 D 及资产寿命历史 |
| required_quality_disclosure | 未绑定流身份、实际数据缺口、来源原生边界、不确定性、路线缺席证据及完全/部分处理；不暗示科学批准 |
| update_trigger | 原件退回/去向更正；门店/配置、来源 B/D/阶段、资产寿命、归属表或证据变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| husqvarna-lf60lat-uk | official_guidance | https://www.husqvarnaconstruction.com/uk/compactors/lf60lat/ | 厂家产品身份/配置：仅限英国货号 967854804、350 mm、Honda GX160 及沥青/土壤用途；不证明门店库存/交易、实测质量、运行因子或合规 |
| un-cpc-retail | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/622 | 专营实体店零售渠道；实际私人家庭自用路线为所声明窄范围 |
| un-cpc-444 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/444 | 建筑压实机械组边界；已核查 44424/44430 区别，不据此声称本门店服务的推进子类 |
| un-cpc-62287 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62287 | 仅证明本叶类别指向 444 组商品；不把全部叶类别与本窄服务等同。 |
