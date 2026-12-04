---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fruits-and-vegetables
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 果汁菠萝块原罐私人住宅互联网到门增量零售

## 1. 范围与适用性

本候选方法覆盖全新原封常温热保存Ananas comosus菠萝块及菠萝汁，可实际声明含柠檬酸，金属罐，每订单一罐一包裹私人非经营美国境内互联网公路到门零售，适用受支持的scope_gates及class_scope规则。品牌单品码、标称实测装量、地区批次、品种块切配方果汁酸热路线及罐涂层封口全BOM定义g，不设DOLE/20oz/UPC门槛。一原单罐为一服务，不是十二罐箱，逐g须自身批次放行配方来源实量。案例酸脚注配料差异逐实际批次解决，不默认酸份额配方。保留增量零售成功W/I排除、失败W/I一次恢复，全部新增包材配送退回场址去向纳入。境内仅公路只限收货后，不限制来源前运输；合同起点窗口案件截止事前实际记录，不用卖家默认政策。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fruits-and-vegetables |
| classification_refs | CPC 3.0 62321；narrower |
| covered_products | 全新原封常温热保存Ananas comosus菠萝块及菠萝汁，可实际声明含柠檬酸，金属罐，每订单一罐一包裹私人非经营美国境内互联网公路到门零售；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他水果切型介质保存容器/鲜冷冻、混SKU整箱参考、企业批发自提柜台二手、零售开罐分装、收货后空海；顾客消费当产出 |
| representative_product | DOLE果汁菠萝块20 oz；整箱UPC 100-38900-01473-2是独立包装坐标。厂家消费者页脚注提及柠檬酸/澄清果汁，而展示的配料表未列柠檬酸：准入以实际地域/版本/批次标签及物料构成为准，不推定酸份额。；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 电子接单/支付、常温收货/储存、原封罐拣配包装、境内公路包裹配送/退回；纳入实际支持资源及失败。 |
| market_state | 厂家原封常温稳定食品罐头；须按实际标签及封口准入，零售环节不加工食品。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 准入原封罐头的增量网络零售履约及合格到门交付。 |
| How much | 一项以单罐为单位、最终有效的合格服务；实际总体分母Q来自cp_orders。 |
| How well | 正确准入SKU、原封可售状态、私人最终消费者实际到门签收及已结清事件历史。不编造食品安全限值。 |
| How long or cycle | 一轮原订单/履约直至最终结清；保留既往全部容量及迟到关联修正。 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一罐原封果汁菠萝块金属罐的合格网络零售到门配送服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | SKU; unit_UPC; region; lot_label_revision; seal_state; channel; private_final_consumer_purpose; door_gate; observation_cutoff; actual_terms_origin; Q_population; source_stage_registry; source_versions; unresolved_identities |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品; reference_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考数量1是一项合格服务；Q按calc_q独立计数实际最终有效事件。每个g的标称装量及原运输箱规格仅为溯源参数，不换算服务数或实测质量；DOLE 20 oz及12/20 oz仅为案例。 |
| one_normalization | 全部卡 |  |  | 每卡均按每1参考流计量，amount.basis.kind=reference_flow。各自维度原始量X/Q按calc_normalize计算，不是每台设备或再次归一化。 |
| electricity_energy | electricity | 净热值 | MJ | 仅按cp_energy同仪表分段并使用kWh*3.6；真实值减示值的修正带符号且只用一次。 |
| residual_mass | residual_dispatch; residual_return; residual_complete | 质量 | kg | 当前发出/退回kg与完整处理原始处理前U kg须有独立状态匹配测量；不得从库存残差推断U或基本流释放。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 新货原封准入罐头、原来源/保管谱系及首次零售承诺/收货；声明排除成功W/I。 |
| starting_condition_role | 增量零售起始关口 |
| product_classification_scope | CPC 62321所含果实/坚果加工保存产品的较窄子集；鲜品与加工路线不等价。 |
| recursive_input_rule | 不递归调用相同零售服务；原商品来源按calc_goods的唯一原始谱系归入。 |
| upstream_dataset_requirement | 实际适用完整原生供应来源须有独立D及V/B、阶段/gate身份及固定全归属方法；未知来源保持不完整。 |
| disclosure | 披露增量约定、实际商品/路线/场址/供应方/来源固定版本、成功W/I排除、失败恢复、截止点及未解决条件。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gates | 全部卡 | 准入任何合格厂家装量g的美国境内私人非经营互联网原封金属罐常温热保存菠萝块加菠萝汁，可含实际声明柠檬酸。不设DOLE/20oz/单UPC门槛，核验实际地区标签批次物种切型完整原料果汁浓度酸声明热放行罐涂层封口完整BOM及供应原W/I边界。案例酸冲突依批次解决，不以营养脚注推份额。每订单到门指令恰一罐一自锁邮盒衬件包裹，保留电子支付直接热敏纸标签打印和真实公路到门。起点采购订单容量承诺或收货孰先耗资源，终点最终有效交付及全部取消拒收退回损失来源废物结清。一罐非一箱，保留original_source_boundary增量成功W/I排除失败一次及全部支持包材运输去向，收货前模式不受限。排除其他水果切型介质保存容器鲜冷冻、混箱参考、企业批发自提柜台二手食品加工、收货后空海，真实相反活动保持未结待评审扩展，不按零。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-623; un-cpc-62321; dole-product; dole-consumer; walmart-fulfillment |
| class_scope | 所有清单行 | 可复用类别：全新原封常温热保存Ananas comosus菠萝块及菠萝汁，可实际声明含柠檬酸，金属罐，每订单一罐一包裹私人非经营美国境内互联网公路到门零售。品牌单品码、标称实测装量、地区批次、品种块切配方果汁酸热路线及罐涂层封口全BOM定义g，不设DOLE/20oz/UPC门槛。一原单罐为一服务，不是十二罐箱，逐g须自身批次放行配方来源实量。案例酸脚注配料差异逐实际批次解决，不默认酸份额配方。保留增量零售成功W/I排除、失败W/I一次恢复，全部新增包材配送退回场址去向纳入。境内仅公路只限收货后，不限制来源前运输；合同起点窗口案件截止事前实际记录，不用卖家默认政策。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-623; un-cpc-62321; dole-product; dole-consumer; walmart-fulfillment |
| original_source_boundary | failed_goods; failed_inbound; cp_goods | 本规则核算增量零售：排除并披露成功原商品制造W及原供应方至首次零售收货的I，但对最终失败/丢失/完全撤销的原商品仅一次恢复W和I。无论成功或失败，均纳入零售追加包装、全部零售运行、配送/再次配送/退回及原包装在本地的实体去向。W止于实际原供应方放行关口，含原罐/内容物/初包装及原运输包装制造；I从同一关口起至首次实际零售收货止；I明确排除W已包含的商品及原运输包装制造。收货前运入中断属于I。收货前实际方式/地域不受收货后境内公路路线限制。 |  |
| contained_stage_registry | 全部卡; cp_services; cp_assets; cp_freight; cp_residual | 完整性确认前，零售商及各供应方须签署一份不可变resource_stage_ID登记，列明source_ID/版本、部件、时间、归属、原生分母与纳入/排除关口。每项实体公用工程/材料/资产/运输/处理事件仅有一个原来源。HVAC包含其设备、运行电力、制冷剂维护/释放及终端责任；清洁包含地面清洁化学品/水/设备/出行/出水；卫生服务包含卫生设施部件/水/能量/清洁/污水，不含建筑主体或一般地面清洁。托管包含远端服务器/网络/存储/软件/支持及其资产/能耗；本地计算机/路由器/用电仍属前景。支付包含供应方处理/安全及其基础设施，排除本地托管/设备阶段。校准包含技术人员、实际参考标准/时钟/来源设备、能量、出行、样品及其去向；证书不是无资源活动。资产来源仅含不重叠的制造/安装/维修/终端阶段。不得以费用或不透明向量掩盖任何实际内部资源或外部物种/介质。缺少组成、来源、阶段或释放证据，相关来源即不完整。 |  |
| absence_and_people | 全部卡; cp_orders; cp_services | 厂家未开封常温稳定性证据不要求商品冷藏，但实际服务的制冷/供热、待机、房东或临时系统仍须纳入清单。所选电力/HVAC路线须有实际完整期间图纸、租约、仪表、巡检及供应方阶段覆盖；未证实不存在的燃烧/制冷剂或隐藏共用公用工程不得视为零。员工person_ID及shift_ID时钟覆盖行政/订单支持/清洁及失败/闲置任务；同一实际时间线仅分配一次。卫生使用须识别实际使用者并匹配其原员工班次；访客/顾客使用为独立受益人。工资不是排放。排除员工通勤/膳食及顾客设备、验收后消费/处置和独立顾客交通，但不得排除零售商负责的到门配送或退回。 | dole-product |
| packing_and_carriers | mailer; insert; label; collection_sack; residual_dispatch; cp_packing; cp_residual | 仅实际准入、单独接收的完整邮寄盒、衬件和标签张配置可使用本卡；原来源包含整体外包/背衬及运至收货点，并明确排除收货后的本地收集/运输/处理，后者归入残余物卡。使用实际接收件身份及状态；标示20 oz既不是罐头毛重也不是包装质量。成功原商品运输纸箱的制造随W排除，但实际场址处置仍纳入。实际准入聚乙烯收集袋在首次使用/使用前损失时归入独立collection_sack产品来源，包含整体外包及运入；残余物服务明确排除该制造/运入。后期实体整载体去向仅计一次，不另设袋处理交换。准入打印机/标签组合采用直接热敏及标签整体涂层；须核实实际规格及库存消耗，不能假定油墨/色带不存在。如实际消耗油墨/色带，须补充原子来源与去向后路线才可结清。顾客持有包装的去向在边界外，但零售商负责退回的除外。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| fulfilment | 网络接单及到门履约 | required | 准入原订单，含失败/部分资源 | foreground | 每参考流 |
| residual | 零售残余物载体管理 | conditional | 实际产生/留存/退回载体或消耗容量，含U=0 | foreground | 每参考流 |

### 过程：网络接单及到门履约 (`fulfilment`)

#### 输入

##### 产品流

###### 供应方放行时的原封果汁菠萝块金属罐 (`failed_goods`)

本产品状态为供应方放行时的原封罐，不是后期判废/保管状态。仅对最终失败、丢失或已完全撤销且未再次合格交给最终消费者的原罐恢复原商品制造W。原装食品罐头是一个完整配置产品，不得另加其中罐体或果汁的制造投入。

- 选定流：供应方放行时的原封果汁菠萝块金属罐
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`

###### 菠萝罐头原供应方至零售收货点的运入服务 (`failed_inbound`)

计量归属于失败原商品的唯一原罐运入承诺；这是明确的单罐服务，不是指令件数。环境量I具有独立于W的分子。收货前实际多式联运各段及中断时已消耗资源均纳入。

- 选定流：菠萝罐头原供应方至零售收货点的运入服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：I_count / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`

###### 自锁瓦楞纸板邮寄盒 (`mailer`)

以准入供应方规格下单独接收的一件完整包装件计量；在首次使用或使用前损失时，仅一次归入制造、整体外包/背衬及运入来源。采集实际件数，不预设每成功罐头的件数。

- 选定流：自锁瓦楞纸板邮寄盒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_mailer / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_packing`

###### 模切瓦楞纸板单罐固定衬件 (`insert`)

以准入供应方规格下单独接收的一件完整包装件计量；在首次使用或使用前损失时，仅一次归入制造、整体外包/背衬及运入来源。采集实际件数，不预设每成功罐头的件数。

- 选定流：模切瓦楞纸板单罐固定衬件
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_insert / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_packing`

###### 带背衬的单张直接热敏自粘纸质运单标签 (`label`)

以准入供应方规格下单独接收的一件完整包装件计量；在首次使用或使用前损失时，仅一次归入制造、整体外包/背衬及运入来源。采集实际件数，不预设每成功罐头的件数。

- 选定流：带背衬的单张直接热敏自粘纸质运单标签
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_label / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_packing`

###### 仓储建筑主体及固定装修 (`building`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：仓储建筑主体及固定装修
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_building / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 仓储货架 (`rack`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：仓储货架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_rack / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 包装工作台 (`bench`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：包装工作台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_bench / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 手动托盘搬运车 (`jack`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：手动托盘搬运车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_jack / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 包裹称量秤 (`scale`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：包裹称量秤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_scale / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整订单处理工作站计算机 (`computer`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：完整订单处理工作站计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_computer / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 直接热敏运单标签打印机 (`printer`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：直接热敏运单标签打印机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_printer / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 仓储网络路由器 (`router`)

对本类每个实际完整资产的寿命份额求和；各实例各自保存物料构成、恢复后的来源向量、安装、维修、运输、终端去向及全部使用者的暴露历史。运行能源及另列合同支持阶段从本资产来源排除。

- 选定流：仓储网络路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_router / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 电力，交流电 (`electricity`)

仓储照明、本地设备与搬运的使用点实测交流电；本流身份不确定供应方、电压或电力组合。纳入闲置与闭店时段；仅一次扣除已证明由另列服务包含的子表量。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_energy`

###### 网络商务托管及通信预留服务 (`hosting`)

按calc_services中的固定原生计量及阶段登记，界定一项完整实际服务。前瞻性合格范围不表示已取得合同。保留实际直接、共享、失败、部分执行及非处理消耗；缺少原生D及V中的任何一个，本卡均不完整。

- 选定流：网络商务托管及通信预留服务
- 流属性/单位：时间 / h
- 数量规则：H_host / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 电子支付指令处理服务 (`payment`)

按calc_services中的固定原生计量及阶段登记，界定一项完整实际服务。前瞻性合格范围不表示已取得合同。保留实际直接、共享、失败、部分执行及非处理消耗；缺少原生D及V中的任何一个，本卡均不完整。

- 选定流：电子支付指令处理服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_pay / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 仓储空间环境调节服务 (`hvac`)

按calc_services中的固定原生计量及阶段登记，界定一项完整实际服务。前瞻性合格范围不表示已取得合同。保留实际直接、共享、失败、部分执行及非处理消耗；缺少原生D及V中的任何一个，本卡均不完整。

- 选定流：仓储空间环境调节服务
- 流属性/单位：时间 / h
- 数量规则：H_hvac / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 仓储地面清洁预留服务 (`cleaning`)

按calc_services中的固定原生计量及阶段登记，界定一项完整实际服务。前瞻性合格范围不表示已取得合同。保留实际直接、共享、失败、部分执行及非处理消耗；缺少原生D及V中的任何一个，本卡均不完整。

- 选定流：仓储地面清洁预留服务
- 流属性/单位：时间 / h
- 数量规则：H_clean / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 员工卫生设施使用服务 (`sanitary`)

按calc_services中的固定原生计量及阶段登记，界定一项完整实际服务。前瞻性合格范围不表示已取得合同。保留实际直接、共享、失败、部分执行及非处理消耗；缺少原生D及V中的任何一个，本卡均不完整。

- 选定流：员工卫生设施使用服务
- 流属性/单位：时间 / h
- 数量规则：H_san / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 称量与计时校准作业服务 (`calibration`)

按calc_services中的固定原生计量及阶段登记，界定一项完整实际服务。前瞻性合格范围不表示已取得合同。保留实际直接、共享、失败、部分执行及非处理消耗；缺少原生D及V中的任何一个，本卡均不完整。

- 选定流：称量与计时校准作业服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_cal / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 公路包裹到门配送指令服务 (`door_freight`)

一个被承运方接受的出库到门配送、再次配送或零售商负责退运的唯一原指令；所有子段构建一个根指令向量。包括取消在内计量实际发出的原指令；这是活动件数，不用于对已分配的环境向量再次按件数加权。

- 选定流：公路包裹到门配送指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_door / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_freight`

#### 输出

##### 产品流

###### 一罐原封果汁菠萝块金属罐的合格网络零售到门配送服务 (`reference_service`)

按calc_q定义一项最终有效的单罐验收服务；完全撤销删除原验收，仅调价且交付仍有效则不删除。参考产品流身份尚未绑定。

- 选定流：一罐原封果汁菠萝块金属罐的合格网络零售到门配送服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：fixed_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：method_formula
- 采集协议：`cp_orders`
- 来源：`un-cpc-623`; `un-cpc-62321`

### 过程：零售残余物载体管理 (`residual`)

#### 输入

##### 产品流

###### 可封口聚乙烯残余物收集袋 (`collection_sack`)

以首次使用或使用前损失计量一个实际准入、单独接收的完整聚乙烯收集袋，保存其自身制造/整体外包/运入来源。本来源排除收货后的收集/运输/处理；袋的实体去向仅一次包含在整个残余载体中。

- 选定流：可封口聚乙烯残余物收集袋
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_sack / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`

###### 零售残余物载体收运指令服务 (`residual_freight`)

一项对应实际封闭非危险残余物载体的根收运指令，覆盖场址存放点至接收方进场及实体退回；含进场前搬运/等待及不重叠公路运输段，排除最终处理。

- 选定流：零售残余物载体收运指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_resfreight / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`

###### 封闭非危险零售残余物载体的完整处理服务 (`residual_complete`)

以接收方完工记录独立匹配、最终完成处理的唯一原始处理前份额计量。它不同于场址发出D和接收方接收R；仅一次包含实际完整处理及后续终端阶段。

- 选定流：封闭非危险零售残余物载体的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`

###### 专用残余物中断处理线预留服务 (`residual_partial`)

中断处理及已消耗的进场后准备、等待或未执行容量的实际专用生产线时钟；即使U=0，也须有完整时钟覆盖与不可变原份额归属。后续完工替换原历史，不再次累加相同阶段。

- 选定流：专用残余物中断处理线预留服务
- 流属性/单位：时间 / h
- 数量规则：H_partial / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`

#### 输入

##### 废物流

###### 封闭非危险零售残余物收集载体 (`residual_return`)

接收方实际退回载体的总实体质量，逐份额匹配原始身份并独立测量当前状态；不创造新的判废或制造。

- 选定流：封闭非危险零售残余物收集载体
- 流属性/单位：质量 / kg
- 数量规则：Return_mass / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`

#### 输出

##### 废物流

###### 封闭非危险零售残余物收集载体 (`residual_dispatch`)

以当前状态计量实际离开场址的载体总质量。界定的完整载体包含场址产生的判废罐头、原运输纸箱、准入邮寄盒/衬件/标签残余及收集袋；不得再计其中食品、金属、纸或袋。

- 选定流：封闭非危险零售残余物收集载体
- 流属性/单位：质量 / kg
- 数量规则：D / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_common | 全部卡 | 直接实体细分优先。对每个实际来源资源阶段记录完整V、已证明的全部归属直接数量/向量及有独立证据的剩余共用阶段。在每个资源层级要求direct_all + common = full；向量相减不得创造缺失实体流。直接阶段仅归属一次，仅对共用阶段应用固定的同单位全受益者驱动，包含失败、空载、闲置及预留归属。不得再次将驱动应用于直接阶段或完整V，不得将未知份额重新归一化。正来源缺少分母或分母非正时保持不完整。 |  |
| fixed_drivers | cp_assets; cp_energy; cp_services; cp_freight; cp_residual | 建筑、仓储共用电及HVAC使用实测预留净地面m2*h；货架在每个层级内对多边形求并集并扣孔，再跨层求和，以m2*h计量；台面用实测净支撑面m2*h；搬运车/秤/计算机/打印机/路由器用实际实体设备预留h；托管用含闲置的实际配置预留core*h；支付使用calc_services的原指令资源向量；清洁先用实际专用人员组预留h，再按全部受益者实测预留地面面积分配；卫生用匹配员工班次的实际使用者h；校准先用原作业实际专用时钟，再按全部被校设备的预留h分配。包裹共用载货/空载/怠速阶段用calc_freight固定的实际预留包裹外体积。残余物部分处理资源在每个时钟段专属于一个实际原份额/归属。这些是固定因果驱动，不得由建模者选择或改用收入分配。 |  |
| source_restoration | 全部有来源支撑的卡 | 明确来源文件/记录层级：V_source是对应独立实测原生D_source的完整原生来源向量，不是已经分配的根指令向量。B_source是独立实测、匹配相同来源/配置/状态/期间的活动量；V_full = V_source * B_source / D_source，仅恢复一次。随后各固定归属层各用一次。已构建的事件/根指令/资产向量须保存原来源及分配凭证，求和时不得再除全部根指令Count分母。活动件数保持未加权件数。所含阶段V变更须在原V_source内部替换该阶段并传递至历史归属/Q；D_source仅可依据独立测量纠正而变更。 |  |
| history_no_credit | 全部卡 | 分别保存原对象/份额、货批/根指令/子段、请求、最终归属/池/Q及来源版本账。内部转移与接收方退回是移动，不是新的原投入、判废、制造或避免负荷抵扣。不赋予替代或回收信用。重新分配、实体退回、后续合格最终消费者转售、来源/寿命修订或延迟处理，须以有符号修正替换全部受影响原归属/期间/历史Q后代；不得建立抛弃既有资源的新队列。未结清原商品保持待定。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | fulfilment | reference_service | event_ledger | event_ID; order_ID; recipient_ID; settlement_state; original_can_ID; SKU; UPC; lot; region; seal_state; label_revision; purpose; acceptance_state; handover_event_ID; door_receipt; cancellation; refusal; return_ID; rescission; price_adjustment; cutoff; terms_origin; person_ID; shift_ID; start_i; end_i | 零售订单责任人对账原订单/支付/保管/承运/到门签收/索赔记录，独立核实接收方最终消费者用途与SKU/批次标签；保留完整员工时间线及全部使用者用途映射。 汇总细节：calc_q；一份原event_ID账，不用销售额/收入替代 | Item(s); s; h | 每个原事件及每次修正 | 原采购/订单容量承诺至结清并含迟到事件历史 | 全部服务场址、远程支持及顾客门口 | 每参考流 | 不可变事件谱系、实际适用条款及时间戳、独立到门/保管对账 |
| cp_goods | fulfilment | failed_goods; failed_inbound | origin_and_source_ledger | carrier_ledger_ID; record_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; owner_ID; loading_gate; unloading_gate; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; H_root; H_all; start_i; end_i; all_reserved_m3km; all_reserved_m3h; native_property; native_unit; original_can_ID; can_inbound_commitment_ID; origin_gate; receipt_ID; original_state; native_B_W; native_D_W; V_W; inbound_root_ID; native_B_I; native_D_I; V_I; root_owner_volume; all_original_can_count; failed_original_can_count; source_version; configuration_g; manufacturer_site_region; species_material_identity; actual_recipe; processing_preservation_route; lot_release_basis; nominal_fill_unit; measured_net_kg; measured_gross_kg; container_metal_coating_closure_BOM; original_supplier_source_version; storage_release; acceptance_specification; actual_citric_acid_declaration; actual_juice_composition; thermal_release_record | 采购/来源责任人保存原放行/收货件数、完整供应方原生来源及全部运入根/子段/供应方记录；直接计数失败原罐ID并保留继续流转原商品。装载关口几何与全部受益者须独立测量，不使用标称商品质量。 汇总细节：calc_goods及calc_freight；来源文件与实体收货记录分别保留出处 逐g采集并核对原批次标签、完整配方及酸声明、物种、热保存放行、罐材涂层封口完整BOM和各自来源版本；实际同批次原罐净/毛质量独立校准称量并记录单位、频次、不确定性及原证据。案例配料脚注差异须由实际批次证据解决，不能推定份额；未知配置不得准入。 | Item(s); m3; km; h；来源原生单位 | 每次原收货/移动/失败/修正 | 实际原供应方来源至最终去向，含收货前中断 | 实际供应方放行关口、全部收货前子段及首次零售收货 | 每参考流 | 相同原gate/状态、独立B及D及V、根唯一性与来源阶段闭合 |
| cp_packing | fulfilment | mailer; insert; label | piece_origin_ledger | packing_ledger_ID; record_ID; piece_ID; source_ID; source_version; original_receipt_state; configuration; G; unused_count; wrapper_ID; backing_ID; owner_ID; actual_current_state; current_kg | 包装责任人实数单独接收完整原件，在原收货状态下记录首次使用/使用前损失；保留实际材料/物料构成/标签及整体外包；以校准秤独立称量当前废物。 汇总细节：calc_packing；共享视图仅一次读取同一不可变packing_ledger_ID/record_ID实体事件 | Item(s); kg | 每次收货/使用/损失/退回及盘点截止 | 全部原件直至最终去向 | 收货、包装工位、库存与残余物库 | 每参考流 | 原件身份/状态闭合、供应方来源阶段证据、秤校准及独立盘点 |
| cp_assets | fulfilment | building; rack; bench; jack; scale; computer; printer; router | asset_lifetime_ledger | asset_ID; class; component_ID; BOM; source_ID; source_version; V_source; B_source; D_source; installation; repair_ID; transport_ID; terminal_ID; interval_ID; start_i; end_i; reserved_area_or_device_share; net_floor_m2; shelf_level_ID; net_level_m2; net_bench_m2; L_a; E_a; owner_ID; old_Q | 资产保管人测绘实际净几何，记录每实例实际预留与全部外时钟边界，取得独立来源物料构成/计量及同维度寿命证据；保留原全使用者累计历史，对账实体设备、来源、校准和终端载体。 汇总细节：calc_assets；分别求和各实例份额与向量，不用代表资产来源 | Item(s); s; h; m2; m2*h；来源原生单位 | 每区间/变更/维修；退役时完整寿命更新 | 每实际资产全寿命、全部既往使用者与期间 | 全部实际服务建筑面积/货架层/台面/实体设备 | 每参考流 | 测绘版本、部件阶段登记、同单位寿命证据、不可变时钟、全归属闭合 |
| cp_energy | fulfilment | electricity | meter_segment_ledger | energy_ledger_ID; record_ID; meter_ID; segment_ID; source_ID; start_time; end_time; start_kWh; end_kWh; signed_true_minus_indicated_correction; reset_endpoint; replacement_endpoint; included_submeter_ID; direct_load_interval; common_meter_segment_ID; direct_meter_segment_ID; target_reserved_floor_m2_i; all_reserved_floor_m2_i; common_reserved_floor_m2h; owner_ID; calibration_ID | 仪表责任人在每次复位/更换及期间边界读取实际总表/所含子表端点，保留有符号校准修正和实际同期归属图。背景记录仪须声明实际频次/校准/不确定性/缺口，不得证明未观测的连续合规。 汇总细节：calc_energy；不可变energy_ledger_ID/record_ID为各过程视图读取的唯一原仪表事件 | kWh; MJ; s; h; m2*h | 每表分段及边界；声明记录仪实际频次 | 完整实际来源期间，含闲置/闭店时段 | 仓储服务负荷及另列服务所含子表的准确边界 | 每参考流 | 实际仪表端点、校准/参考来源与能源归属、全部使用者直接/共用资源闭合 |
| cp_services | fulfilment | hosting; payment; hvac; cleaning; sanitary; calibration | native_contract_and_stage_ledger | ledger_ID; record_ID; contract_ID; H_full; server_instance_ID; core_configuration; C_all_i; C_target_i; served_zone_ID; target_reserved_conditioned_floor_m2_i; all_reserved_conditioned_floor_m2_i; crew_configuration; target_reserved_floor_m2_i; all_reserved_floor_m2_i; target_matched_access_person_h; all_matched_access_person_h; V_direct_target; V_remaining_common_i; source_ID; version; stage_ID; V_source; D_source; B_source; native_property; native_unit; request_ID; event_ID; person_ID; shift_ID; start_i; end_i; core_count; reserved_floor_area; reserved_device_h; all_owner_extent; direct_resource; common_resource; calibration_ID; receiver_ID; fate_ID | 每实际供应方/来源保管人提供原合同、资源阶段计量、独立原生D及V和B、能量/材料/资产/释放/去向记录及全使用者时钟。零售商对照前景核实准确纳入/排除范围。员工卫生使用者/班次及实际样品/参考设备分别有证据。不得预设已取得供应方或数据集。 汇总细节：calc_services及calc_service_ownership；每实际ledger_ID/record_ID仅用一次；不同合同/供给记录保留各自出处 | h; core*h; m2*h; person*h; Item(s)；来源原生单位 | 每实际请求/作业/使用/时钟区间/资源事件及来源修正 | 完整来源期间及原合同作业直至最终终端责任 | 实际远端托管/支付、服务HVAC/地面/卫生及校准供应方 | 每参考流 | 独立原生分母原件及完整阶段清单、实际校准、时钟闭合、已签范围/归属对账 |
| cp_freight | fulfilment | door_freight | carrier_root_ledger | carrier_ledger_ID; record_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; owner_ID; source_version; loading_gate; unloading_gate; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; H_root; H_all; start_i; end_i; V_source; D_source; B_source; native_property; native_unit; all_reserved_m3km; all_reserved_m3h; door_receipt; return_ID | 承运方与零售商匹配原指令、实际包裹尺寸/称量、里程表/GPS/时钟记录及到门/拒收/退回凭据。实际车辆/来源记录提供完整资源阶段及全部受益者，含空载/怠速/失败/无移动消耗。 汇总细节：calc_freight；到门共享视图仅一次读取同一不可变carrier_ledger_ID/record_ID事件 | Item(s); m; m3; kg; t*km; km; s; h; m3*km; m3*h；来源原生单位 | 每根/子段/装载/重装/怠速/退回及来源修订 | 全部收货后零售商负责公路履约至结清 | 仓库门至顾客门及实际退回；排除原运入I | 每参考流 | 实际装载关口几何/校准秤、父子根唯一性、GPS/时钟不确定性、完整直接/共用来源 |
| cp_residual | residual | collection_sack; residual_freight; residual_dispatch; residual_return; residual_complete; residual_partial | carrier_custody_and_treatment_ledger | custody_ledger_ID; packing_ledger_ID; record_ID; piece_ID; original_receipt_state; G; sack_source_ID; sack_source_version; sack_V_source; sack_D_source; sack_B_source; carrier_ID; portion_ID; owner_ID; original_owner_ID; current_state; composition; open; generated; physical_returns; retained_state_change; dispatched; confirmed_missing; observed_close; D; R; U; V_U; D_U; B_U; V_U_direct_target; V_U_common; target_completed_U; all_completed_U; start_i; end_i; V_H; D_H; B_H; V_H_direct_all; V_H_direct_target; V_H_common; H_all; H_owner; old_Q; carrier_ledger_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; loading_gate; unloading_gate; native_property; native_unit; freight_V_source; freight_D_source; freight_B_source; H_root; all_reserved_m3km; all_reserved_m3h; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; source_version | 场址保管人先按calc_packing在原始首次使用/使用前损失时计量各准入完整收集袋及其实际制造/运入来源，再逐实际完整封闭非危险载体、每次移动称量，独立观察留存库存。接收方分别提供接收/退回/原始处理前份额及状态/完工/专用部分处理线来源时钟，附完整资源计量和准确原归属历史。收运方按calc_freight提供独立原根/原生来源，以V_source=freight_V_source、B_source=freight_B_source及D_source=freight_D_source关联实际来源单位及记录；这些不同于处理V_U/D_U/B_U及V_H/D_H/B_H。同一实体移动的共享视图使用同一不可变custody_ledger_ID/record_ID；不同进场/完工/生产线记录保留各自出处并关联portion_ID。 汇总细节：calc_residual及calc_freight；D/R/U/部分时钟不得相互推断 | kg; s; h; Item(s); m3; km; m3*km; m3*h；来源原生单位 | 每接收/产生/退回/发出/状态变更/完工/生产线区间及独立期间盘点 | 全部载体实体历史，含留存/拒收库存、延迟完工及修正 | 场址残余物库、实际收运段/进场及准入接收方专用处理线 | 每参考流 | 分别校准的秤/状态身份、独立期末库存、完整来源/原生分母、完整时钟/份额/误差覆盖且无未证明释放 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | reference_service; cp_orders | 以冻结总体内当前最终有效的不同原罐交付事件handover_event_ID计数Q。必须有已接受的电子订单、准入原封SKU/地域/批次、非商业最终消费者用途、实际到门签收，且无未解决拒收/完全撤销/实体退回。仅部分调价且交付仍有效保留Q；无移动完全撤销删除Q但保留保管/资源，将原W/I转至F，等待后续合格转售；实体退回删除原验收。无移动状态更正替换同一事件。取消/未发货/配送失败不产生Q。同一原商品再次配送后终于交付仅计一个事件；另行验收的替换原商品独立计量，失败原商品保留F谱系。须冻结观察截止点，并从实际条款/索赔期限的真实起算点计算；未结清/迟到事件阻止最终结清并触发历史修正，不得编造期限。Q=0保留不可归一化资源。 | order_ID; original_can_ID; handover_event_ID; recipient_ID; purpose; acceptance_state; settlement_state; cutoff | Q |  |
| calc_goods | failed_goods; failed_inbound; cp_goods | 每原罐划分互斥当前状态S=最终有效合格成功、F=最终失败/丢失/完全撤销、T=继续转移/退回库存、O=待定/其他已识别归属，保存完整状态变迁与唯一原始身份。F是实际罐数，不是残差或Q。对每同质准入原来源/配置/gate，独立记录all_original_can_count及failed_original_can_count；以独立同单位原生来源活动量仅一次恢复W_full=V_W*native_B_W/native_D_W，再计算W_F=sum W_full*failed_original_can_count/all_original_can_count。全部原罐ID闭合于相同来源总体，含失败及待定原商品；不同质来源产品不得共用此件数分母。已有凭证直接归属原商品的W向量直接求和，不再乘件数份额。I_F为归属于失败原商品的唯一原运入根向量之和；各根以实际原生native_B_I/native_D_I仅恢复一次，包含已执行及中断/执行前已消耗阶段，再按原装载关口预留体积分配。I_count为独立记录的失败原商品唯一原罐运入承诺数，含执行失败；它不是根/子段数，不得再次归一化已分配I_F。每can_inbound_commitment_ID匹配一原罐及实际根阶段谱系。缺少承诺记录时不完整。本运入视图中，calc_freight来源别名为V_source=V_I、B_source=native_B_I及D_source=native_D_I；cp_goods采集其准确原生单位/来源记录及全部实际根时钟/几何字段。根的子段用于核对/构建父根，不增加完整根。保留匹配的原收货状态/件数及独立原生来源活动量，不得用标称质量，亦不得把W+I共同分子复制到两卡。T/O在去向/归属结清前未解决；后续S转售通过历史替换从F释放原W/I，不新增制造。 | original_can_ID; can_inbound_commitment_ID; original_state; origin_gate; native_B_W; native_D_W; V_W; inbound_root_ID; native_B_I; native_D_I; V_I; root_owner_volume; all_original_can_count; failed_original_can_count | F; I_count; W_F; I_F |  |
| calc_packing | mailer; insert; label; collection_sack; cp_packing; cp_residual | 每个准入完整接收piece_ID在收货时冻结原配置及计数单位。在首次使用或使用前损失G时仅归入一次来源；N_mailer/N_insert/N_label/N_sack为本总体归属的唯一G件数之和，未使用原件仍为库存。优先直接分配至原作业；共享完整外包按全部受益者同状态原件实测件数分配，整体外包制造/运入仅计一次。每原外包/背衬/纸箱均追踪至实际当前载体去向，不从件数换算湿废物质量。后期湿废物kg仅用于当前去向计量。共享视图仅一次读取同一不可变packing_ledger_ID/record_ID。 | piece_ID; original_receipt_state; G; owner_ID; packing_ledger_ID; record_ID | N_mailer; N_insert; N_label; N_sack |  |
| calc_assets | building; rack; bench; jack; scale; computer; printer; router; cp_assets | 实际资产a先以V_source*B_source/D_source恢复完整原生制造/安装来源V_a，再按同一原阶段登记加入不重叠的实际维修/部件/运输/终端责任，之后分摊寿命。不假定每台设备质量。每个实际区间i以秒计duration_i=end_i-start_i，h_i=duration_i/3600；e_a_owner=sum_i h_i * same_i_reserved_area_or_device_share。别名same_i_reserved_area_or_device_share对建筑/货架/台面几何类是实际预留净m2，对搬运车/秤/计算机/打印机/路由器则是一个实体设备的实际预留无量纲份额，不是未指定的单位选择。每几何区间全部归属预留净面积之和须等于完全相同实际总净面积；设备全部归属份额在同一实际对象时钟上须合计1。建筑e/L用测绘净地面m2*h，货架用完全相同的实际净层级面积集合m2*h，台面用净支撑面m2*h，各实体搬运车/秤/计算机/打印机/路由器用设备h。区间归属份额含闲置/预留/闭店时段，闭合至唯一实际外时钟，不得在求和内重复整个外部时长。预期L_a须有独立证据，以相同维度计总寿命，且>=实际全使用者累计E_a。f_a_owner=e_a_owner/L_a；A_class=sum_a f_a_owner，vector_class=sum_a f_a_owner*V_a，各实例使用自己的来源。跨全部期间/使用者累计sum f<=1。最终退役改用实际totalE作分母并替换全部历史f/V/Q。终端责任按既定寿命份额仅分配一次，不再乘制造份额，也不得全部推给末位使用者。未分配寿命余量或缺少L/来源时保持不完整。 | asset_ID; source_ID; source_version; V_source; B_source; D_source; interval_ID; start_i; end_i; reserved_area_or_device_share; L_a; E_a; owner_ID; old_Q | A_building; A_rack; A_bench; A_jack; A_scale; A_computer; A_printer; A_router |  |
| calc_energy | electricity; cp_energy | 同一未更换且无复位仪表分段内，true_kWh=end_kWh-start_kWh+signed_true_minus_indicated_correction。观测到的复位/更换端点划分不同分段；不得跨表相减或另加复位修正。仅一次扣除有证据包含在总表中的另列服务子表，不得扣独立不重叠仪表。E_full_MJ=sum true_kWh * 3.6。已证明直接本地设备/负荷区间仅归属一次，仅对独立记录的剩余共用仪表阶段按同来源/期间全部使用者预留净地面m2*h分配，含闭店/闲置空间；direct_all+common=full。定义E_direct_target为匹配原目标归属的实际校准直接表分段之和，E_common_i为独立实测校准共用表分段i；不得通过向量残差推断未计量共用实体用电。同一分段h_i=(end_time_i-start_time_i)/3600，target_reserved_floor_m2h_i=target_reserved_floor_m2_i*h_i，all_reserved_floor_m2h_i=all_reserved_floor_m2_i*h_i。仅一次计算E=E_direct_target+sum_i E_common_i*target_reserved_floor_m2h_i/all_reserved_floor_m2h_i，并要求实际全归属直接量加共用量闭合完整来源，不再次对E_direct_target应用目标份额。3.6是能量换算，不是排放因子。仪表/参考时钟的校准及能量/资本在校准和资产来源中有实际阶段归属。 | meter_ID; segment_ID; start_kWh; end_kWh; signed_true_minus_indicated_correction; included_submeter_ID; direct_load_interval; common_reserved_floor_m2h | E |  |
| calc_services | hosting; payment; hvac; cleaning; sanitary; calibration; cp_services | 各实际合同/配置及原来源记录分别保存。H_host是实际配置下预留服务器实例h；共用后台阶段使用实际全使用者预留core*h，每配置冻结核心数，含闲置。H_hvac是实际设备预留h；共用来源使用同期间预留调节地面m2*h，含无人/待机。H_clean是实际专用原人员组作业预留h，含调动/准备/等待/失败/部分执行/未使用但已消耗容量；共享目标份额用同期间全部受益者测绘预留地面面积，不用已完成清洁面积。H_san是独立观测使用区间内、关联person_ID及其原员工shift_ID的实际使用者h；供应方全部使用者D将访客单独列入。N_pay计量唯一原已接受授权/扣款/冲正指令，含失败尝试，不得把重试伪装同一事件。N_cal计量唯一实际已接受原校准作业，含失败/部分作业；原作业时钟覆盖参考设备、能量/校准材料/出行/去向及全受益者。须独立取得原生V_source及D_source、实际原阶段/资源计量与固定native_property/native_unit签名；B_source与D_source采用完全相同实际原生单位，不得暗中换算小时/件数/面积；并取得B_source全来源活动量及同期间全归属成员；V_full仅恢复一次。支付/校准各事件向量由直接实测阶段及剩余共用阶段构建：支付按实际预留配置core*h加权；校准在实际专用作业时钟内按被校设备预留h加权。活动N为原事件未加权件数之和；按原归属求和已构建事件向量，不再使用Count D或时间份额。对每托管配置，以一份共用完整来源时钟定义C_all=sum_i actual_reserved_core_count_i * actual_h_i及C_target=sum_i actual_target_reserved_core_count_i * actual_h_i；H_host=sum_i actual_h_i * target_reserved_cores_i/all_reserved_cores_i。H_hvac=sum_i actual_plant_h_i * target_reserved_conditioned_floor_m2_i/all_reserved_conditioned_floor_m2_i。H_clean=sum_j actual_dedicated_crew_job_h_j * target_reserved_floor_m2_j/all_reserved_floor_m2_j，含全部实际消耗区间。H_san为唯一匹配的实际目标使用者h之和；H_all含全部实际员工及单独识别的访客/顾客使用h。小时服务H_target为实测同状态目标活动量；全来源D/B与H_target归属须覆盖完全相同来源/配置/期间，含实际非处理/待机。仅当有独立证据及全归属闭合时，直接已分配活动量才可跳过同一归属层。不得按费用换算向量。 | ledger_ID; record_ID; contract_ID; H_full; server_instance_ID; core_configuration; C_all_i; C_target_i; served_zone_ID; target_reserved_conditioned_floor_m2_i; all_reserved_conditioned_floor_m2_i; crew_configuration; target_reserved_floor_m2_i; all_reserved_floor_m2_i; target_matched_access_person_h; all_matched_access_person_h; V_direct_target; V_remaining_common_i; source_ID; version; stage_ID; V_source; D_source; B_source; native_property; native_unit; request_ID; event_ID; person_ID; shift_ID; start_i; end_i; core_count; reserved_floor_area; reserved_device_h; all_owner_extent; direct_resource; common_resource | H_host; N_pay; H_hvac; H_clean; H_san; N_cal |  |
| calc_service_ownership | hosting; hvac; cleaning; sanitary; cp_services | 将H_full记录为归属目标前独立测量的完整来源预留h，不得把已归属的H_target当作H_full。每个原来源/配置/时间区间i仅一次计算actual_h_i=(end_i-start_i)/3600，并保存完整唯一外时钟。托管H_full为实际配置实体/预留服务器实例h；C_all_i及C_target_i为同一实例/配置/区间独立测量的全受益者及目标预留核心数，含闲置/预留；p_host_i=C_target_i/C_all_i。HVAC H_full为实际设备预留h；按实际服务区域，以p_hvac_i=target_reserved_conditioned_floor_m2_i/all_reserved_conditioned_floor_m2_i分配，含无人/待机预留。清洁H_full为实际专用原固定配置人员组预留h，含调动/准备/失败/等待/非处理；同一原作业及区间使用p_clean_i=target_reserved_floor_m2_i/all_reserved_floor_m2_i，不使用已清洁/完工面积。卫生H_full为全部独立匹配的实际使用者h之和，不是设施外部时钟h或假定员工班次时长；在同来源/状态/期间采用p_san=target_matched_access_person_h/all_matched_access_person_h，含单独识别的非员工受益者。托管/HVAC/清洁使用H_target=sum_i actual_h_i*p_i；完全专用时钟段须证明实际归属p_i=1，其他归属为0。H_san为实际目标匹配使用者h。每份全归属映射仅一次闭合至H_full；来源有正消耗时，各驱动分母须独立记录且为正。以独立实测、同原生单位/状态/配置/期间的B_source及D_source，仅一次恢复V_full=V_source*B_source/D_source。逐资源阶段计算V_target=V_direct_target + sum_i V_remaining_common_i*p_i，卫生共用阶段使用p_san；须独立证明direct-all+remaining-common=full。h活动仅归属一次，不得把结果H_target/H_full再次乘到已分配V_target或V_direct_target。已按p_i分配的共用向量直接求和，不再按核心/地面/使用者/目标小时分配。缺少H_full/驱动时钟、归属成员、直接/共用凭证或原生来源时保持不完整。 | H_full; start_i; end_i; server_instance_ID; core_configuration; C_all_i; C_target_i; served_zone_ID; target_reserved_conditioned_floor_m2_i; all_reserved_conditioned_floor_m2_i; crew_configuration; target_reserved_floor_m2_i; all_reserved_floor_m2_i; person_ID; shift_ID; target_matched_access_person_h; all_matched_access_person_h; V_direct_target; V_remaining_common_i; V_source; B_source; D_source | H_host; H_hvac; H_clean; H_san; hourly_service_owned_vectors |  |
| calc_freight | door_freight; residual_freight; failed_inbound; cp_freight; cp_residual; cp_goods | 每个唯一不可变根instruction_ID保存原发出方、接受/取消时间、来源范围/版本、包裹、实际子段、装卸关口及全部原归属/池关联。由不重叠实际阶段构建一个根环境向量，不得每子段复制完整向量。每载货公路段在装载时测实际包裹外几何，按根/归属对不重叠预留包络m3求并集，记录全部承运与预留空容量受益者、km及实际全来源V/D/B；剩余共用载货阶段按归属预留m3*km/全受益者预留m3*km分配。空载调位使用原指令预留m3*实际空载km及全部预留受益者；实际怠速用预留m3*h及全部预留受益者。直接实测专用阶段在共用份额前仅归属一次。实测载货t*km保留为QA/活动量，不额外加入向量。实际无移动但消耗的派车/准备/通信/预留h保留在原根阶段，使用原生h来源及原预留归属；不得因km=0置零。对无移动已消耗资源，须有专用原指令时钟区间，实际duration_i=end_i-start_i且h_i=duration_i/3600；H_root为匹配同一原指令实际消耗h之和，H_all为同来源/状态/配置/期间全部原受益者已消耗预留h之和，含失败/闲置份额。仅一次恢复原生V_source*B_source/D_source，先归入已证明直接资源阶段，再仅一次将剩余共用未执行阶段向量乘H_root/H_all。H_all独立于根件数，有相关资源消耗时须为正；缺少时钟或共享未细分时保持不完整。仅未来预订不算已消耗h。包裹拆分/重装产生实测几何版本并守恒原归属份额；DIM计费重量/运价/承运商广告不是真实m3、质量、方式或LCI。N_door/N_resfreight为实际发出唯一根件数；环境分子直接求和已构建根向量，不再使用全部根Count分母。运入I保留实际方式、实测原生来源和装载关口全受益者体积驱动；缺少适用运输方式来源时不完整。 | carrier_ledger_ID; record_ID; instruction_ID; root_ID; leg_ID; parcel_ID; geometry_version; owner_ID; source_version; loading_gate; unloading_gate; actual_m3; actual_kg; loaded_km; empty_km; idle_h; consumed_reservation_h; H_root; H_all; start_i; end_i; V_source; D_source; B_source; native_property; native_unit; all_reserved_m3km; all_reserved_m3h | N_door; N_resfreight; root_vectors |  |
| calc_residual | residual_dispatch; residual_return; residual_complete; residual_partial; residual_freight; cp_residual | 准入实体残余物载体专属于一个原归属/池/版本，仅包含该归属的准入场址残余物及其自身收集袋，须以实际封口及移动记录证明分隔。各原portion_ID及当前同状态kg在入载体前独立称量，不得从载体总kg假定目标份额。全部组件含共用收集袋/外包，仅一次归入这个有凭证的原用途。如载体实际混入其他归属却缺少这些独立匹配测量及其共用组件守恒固定原用途图，记录保持不完整，不得猜测质量份额归属。逐完整残余载体carrier_ID记录实际组成/准入、原portion_ID/归属、独立当前kg/状态，以及总发出D、实体退回Return_mass、接收方接收R和最终完整处理的唯一原始处理前kg U。D/R/U独立，D=0可与历史库存U>0并存。退回/子集须自行匹配份额测量及状态，不得假设质量份额不变。场址held_predicted_close=open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing。retained_state_change须识别区间前后同一留存实体份额，以实际校准秤/状态/时间戳独立称量并核实期间无接收/提取；缺少匹配观测则未解决，不得由库存残差推定。独立观察close；residual=observed-predicted，保留符号，不得将残差变成排放/移动。来源原件/件数独立于当前湿保管kg。实际完整处理须独立测量B_U为全来源完工原始处理前kg，D_U为同单位/来源/状态/配置/期间的原生参考活动量；仅一次恢复V_U_full=V_U*B_U/D_U。记录有凭证的V_U_direct_target及独立证明的V_U_common，满足direct-all+common=V_U_full；V_complete_target=V_U_direct_target+V_U_common*target_completed_U/all_completed_U，其中all_completed_U为全部归属独立记录的同状态唯一完工kg，不是R、D或目标U。completed-U份额仅用于剩余共用阶段，不得再次用于直接归属向量；仅R接收不能证明U。完整来源排除residual_freight的收集/公路/进场前阶段及部分来源的全部未完成阶段。H_partial=H_owner=sum实际专用线区间duration/3600，逐匹配唯一目标原份额/归属计量，含准备/等待/未执行但已消耗容量；同一实际外部线时钟无重叠/无缺口划分，须有独立全来源同状态D_H/B_H与覆盖能量/材料/资产/维护/释放/去向的完整实际V_H。定义H_all为全部实际同状态来源生产线区间h之和，含全部原归属及非处理容量；H_owner为匹配的实际目标专用区间h之和；仅一次恢复V_H_full=V_H*B_H/D_H。对完全相同完整来源活动量/状态/配置/期间，独立证明V_H_direct_all、V_H_direct_target及V_H_common；逐资源阶段要求V_H_direct_all+V_H_common=V_H_full，其中V_H_direct_target为有凭证归属目标的V_H_direct_all子集。唯一环境量归属公式为V_partial_target=V_H_direct_target+V_H_common*H_owner/H_all。H_owner/H_all仅用于独立证明的剩余共用向量V_H_common；已证明直接归属向量只求和一次，不乘任何小时份额。不得将目标小时份额用于V_H_full，也不得再次用于已分配的共用/直接向量。生产线同时共享多归属不适用本专用方法，在完成直接实体细分前保持不完整，不得编造质量时间插值。后续完工须以包含这些相同阶段的实际完整历史来源替换原部分阶段记录，以有符号修正撤销原部分向量，保存原归属/Q，不得再追加完整来源。收集袋制造/运入按独立首次使用/使用前损失N_sack归入，即使U=0且H_partial=0亦如此。完整/部分处理来源排除该原制造/运入，实际整载体终端去向仅含一次。缺少实际袋、运输、留存仓储或处理来源时保持不完整，不是零。 | carrier_ID; portion_ID; owner_ID; original_owner_ID; current_state; open; generated; physical_returns; retained_state_change; dispatched; confirmed_missing; observed_close; D; R; U; V_U; D_U; B_U; V_U_direct_target; V_U_common; target_completed_U; all_completed_U; start_i; end_i; V_H; D_H; B_H; V_H_direct_all; V_H_direct_target; V_H_common; H_all; H_owner; old_Q | D; Return_mass; U; H_partial; V_partial_target; physical_residual |  |
| calc_normalize | 全部卡 | 每个非参考卡x分别保存实体采集/推导的未归一化分子X及来源环境分子；a_x=X/Q，v_x=owned_source_vector/Q，仅除Q一次。参考输出依方法公式恰为1。F/I_count/包装件/资产份额/MJ/服务h或指令/废物D、Return_mass、U及部分h各保留自己的维度。中间活动或拒收不得固定为1。不得再乘已经使用的组成、去向、原生恢复或归属份额。未知值/身份保持不完整，不是零；不得编造强制数值默认或QA限值。 | X; Q; owned_source_vector | a_x; v_x |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_completion | 全部卡 | 仅电力依据实际保留历史公开流直读绑定。其余卡身份及时间/原生单位支持为候选；完整数据集使用前须有匹配对象/状态/方向/类型/属性/单位/介质的官方直读。件数/质量支持不证明产品/服务流绑定。 | 实际官方记录及独立逐卡身份复核 |
| source_and_field_completion | 全部卡 | 须补全并独立复核实际商品标签/批次/物料构成冲突、供应方/合同/原生D及V/B、全部来源资源阶段、现场时钟/几何/仪表校准、归属及载体接收方/去向；not_applicable前须有不存在证据。缺失/未知不得转为零。 | 冻结原件、完整全归属账及已签阶段登记 |
| metrology_and_qualification | 全部协议 | 声明实际仪器、校准/来源能源归属、频次、不确定性、缺口及同步。仅背景记录仪不证明连续合规。若无依据实际有来源限值、独立合格的采样/延迟/空间/误差覆盖，不得宣称实际连续验收标准；本PCR不编造频次/容差/宽限/缺口填补批准。湿质量残差不能识别释放物种/介质。 | 实际计量/来源记录及未解决缺口登记 |
| bilingual_projection | 全部规则及卡 | 两语须保持相同有序ID、对象、方向/类型、单位、分子/Q、来源阶段、条件、否定及例外；正常sync后检查实际解析来源、身份、边界、画像、卡及完整规则。投影有效不批准科学内容。 | 完整源文件/解析两语对照及独立方法复核 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_gate | 全部卡 | 仅使用准入SKU/状态/渠道/到门路线及最终有效Q定义；未解决事件、来源身份、分配、计量、来源D/V或阶段/去向缺口使数据集完整性不确定。 |  |
| validate_closure | 全部协议 | 须有唯一原S/F/T/O谱系、全归属直接/共用完整来源闭合、完整资产全归属时钟/寿命、仪表分段、原生来源活动量、根/子几何历史、独立D/R/U/部分处理及实体库存闭合，并有历史有符号替换。闭合失败不是排放因子或分配余量。 |  |
| validate_status | 全部卡 | 候选已撰写方法仍须复核。有限计量/投影检查、本地化名称及对齐翻译不证明现场符合、全部流身份、科学批准或发布。须报告已做/跳过检查、建议、未知及准确完成条件。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量零售服务候选 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 完成实际现场/身份/来源/方法复核后，仅用于相同特定商品、增量约定、渠道、总体及到门路线。 |
| excluded_use | 不得声称覆盖整个分类叶、鲜品/加工等价、未经对账的含商品系统比较、批发/柜台/自提等价或已批准食品安全/LCI因子。 |
| required_metadata | SKU; UPC; region; lot_label_revision; actual_route; source_stage_registry; source_versions; Q_population; cutoff; actual_terms_origin; all_owner_history; D_R_U; uncertainty |
| required_quality_disclosure | 披露排除的成功W/I、分别恢复的失败W/I、实际待定T/O、未绑定卡身份、现场/供应方/原生来源缺口及电力历史身份限制。 |
| update_trigger | 实际标签/地域/物料构成/路线/供应方/配置/原生来源/寿命/归属变化、迟到退回/完全撤销、来源修正或载体延迟完工，均须版本化替换历史并复核。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-623 | official_guidance | United Nations Statistics Division, CPC 3.0 group 623, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 远程订购新货并运送/配送至顾客门口；不支持仅网页展示/自提的解释。 |
| un-cpc-62321 | official_guidance | United Nations Statistics Division, CPC 3.0 subclass 62321, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62321 | 包括012/013/213/214组；仅较窄保存果实路线，不自动等价鲜品路线。 |
| dole-product | official_guidance | Dole Packaged Foods, Pineapple Chunks in Juice - 20 oz, https://www.dolefoodservice.com/product/6 | 20 oz单罐UPC、独立12/20 oz整箱UPC及未开封常温稳定状态。仅标示规格，不证明实际质量/库存/交易/来源因子。 |
| dole-consumer | official_guidance | Dole Sunshine, Canned Pineapple Chunks in 100% Pineapple Juice 20 oz, https://www.dolesunshine.com/us/en/products/canned-pineapple-chunks-in-100-pineapple-juice-20oz/ | 果汁商品/20 oz选项；保留柠檬酸脚注与展示配料表差异，待实际标签准入核实。产地/广告不构成实测供应路线。 |
| walmart-fulfillment | official_guidance | Walmart, Fulfillment Options, https://www.walmart.com/cp/fulfillment-options/1987240 | 第一方区分本地门店到门配送、到家包裹运输及自提；支持渠道概念，不证明本SKU可达、参与供应方、实际方式或来源性能。 |
