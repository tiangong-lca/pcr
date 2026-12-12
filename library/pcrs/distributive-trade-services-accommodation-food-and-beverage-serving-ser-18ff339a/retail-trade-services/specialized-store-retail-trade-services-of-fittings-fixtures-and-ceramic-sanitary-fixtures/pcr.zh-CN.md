---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 卫浴专门店完整全新玻化瓷台下盆原包柜台零售

## 1. 范围与适用性

本候选方法覆盖全新完整未安装玻化瓷单盆台下盆，有溢流并声明实际颜色/釉面覆盖，含原夹具附件包和运输包装，实体卫浴专门柜台零售，适用受支持的scope_gate及class_scope规则。品牌/型号、盆尺寸、固定形式、实际夹具数量/包及地区BOM为g字段，不设KOHLER/K2210/1193643门槛。一完整盆及原附件/包装为一参考，不按夹具数。匹配实际厂家说明/放行及完整组分BOM；案例标题/图纸尺寸仅标称，不是公差。未安装销售不证明ADA/CSA或安全批准；仅干式检查，检查开封状态单列。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures |
| classification_refs | CPC 3.0 62262; narrower |
| covered_products | 全新完整未安装玻化瓷单盆台下盆，有溢流并声明实际颜色/釉面覆盖，含原夹具附件包和运输包装，实体卫浴专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他材料/结构/已安装变体、塑料卫浴/管件；通水演示/安装/修理；批发/网购/配送及不兼容route_limits |
| representative_product | KOHLER Caxton K-2210-0；1193643附件包1包；实际原装包装；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 卫浴专营店消费者选购、干式检查、柜台自提 |
| market_state | 新完整原装未安装包；检查开封状态另追踪 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 规定完整原装面盆包的零售可得性与柜台交接 |
| 数量要求 | 1 Item(s) |
| 性能要求 | 消费者最终有效验收正确型号颜色和完整面盆夹具包装配置，不声称安装合规 |
| 使用寿命或周期 | 完整事前同配置队列，含最终验收去向更正；保留原始Q0池 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一份完整未安装 玻化瓷台下盆包的专营店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际商家分店; 消费者现场柜台证据; 实际白色面盆厂家型号、地区修订批次; 实际完整原夹具附件包及其已识别内容; 实际原装包装BOM; 未安装干式检查状态; 接收与最终柜台交接边界; 原ID实物保管历史; 最终有效验收Q; S/F/T/O原背景责任; 全来源原生D和已应用层; 队列及后续更正历史; configuration_scope实际类别参数；配置g/BOM/来源版本 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考输出每参考流1 Item(s)；商品实物计数、最终有效服务Q及来源原生活动分母分开。 |
| once_basis | all inventory rows |  |  | 全部最终卡数量为每参考流及reference_flow；原生标量先还原归属，再仅除Q一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际完整原装商品从供应商发出到店接收；先前上游W、I另保留 |
| starting_condition_role | retail_service |
| product_classification_scope | CPC3.0 62262; 陶瓷卫生设备子集; narrower |
| recursive_input_rule | 接收退回为QA实物保管账，不是递归零售输入；failed_original为明确表征W_F制造来源，本规则不排除它。 |
| upstream_dataset_requirement | 实际完整W_F与独立I_F，以及各命名完整原生来源和兼容一次Q汇总 |
| disclosure | 商家路线产品交接边界；原装失败保管历史；完整来源原生分母；未解身份供应方BOM数量及科学审核待定 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | all inventory rows | 准入实体卫浴设备专门店消费者现场选购、柜台领取的全新完整未安装玻化瓷单盆台下盆，有溢流、实际底部釉面覆盖、实际原夹具附件包及运输包装。品牌/型号/尺寸/附件货号为实际g字段。核验供应地区批次/版本、完整盆体/釉/附件/包装BOM、匹配安装说明及放行、实际商家/分店私人消费者用途和实物事件。厂家案例19.25与19.375英寸描述不是实测数量/公差或其他商品默认值；不作已安装ADA/CSA合规声明。留存Advance产品店址直接请求失败；历史店址选摘仅为有限次级背景，不是成功原生页面或已核实际场址。实际渠道库存销售及完整LCI须独立现场证明。排除不兼容材料/结构、安装/通水演示及route_limits路线。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc62262; kohler-k2210-spec; advance-k2210; advance-location |
| class_scope | all inventory rows | 可复用类别：全新完整未安装玻化瓷单盆台下盆，有溢流并声明实际颜色/釉面覆盖，含原夹具附件包和运输包装，实体卫浴专门柜台零售。品牌/型号、盆尺寸、固定形式、实际夹具数量/包及地区BOM为g字段，不设KOHLER/K2210/1193643门槛。一完整盆及原附件/包装为一参考，不按夹具数。匹配实际厂家说明/放行及完整组分BOM；案例标题/图纸尺寸仅标称，不是公差。未安装销售不证明ADA/CSA或安全批准；仅干式检查，检查开封状态单列。 采集前按实际厂家型号场址地区及批次版本、玻化瓷盆体釉层组成及烧成路线、单盆台下溢流和实际底部釉面结构、实际尺寸及盆体完整包质量、原夹具数量材料附件包和运输包装BOM、匹配厂家安装说明及未安装干式验收规格固定同质配置g。逐型号保留自身BOM来源版本，不以案例货号标称尺寸或安装合规声明替代其他g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc62262; kohler-k2210-spec; advance-k2210; advance-location; ghg-product |
| configuration_scope | all inventory rows | 将实际颜色和底部釉面覆盖；保留玻化瓷单盆台下溢流盆及实际原配安装附件类别作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| route_limits | all inventory rows | 排除浴缸、座便器、塑料卫浴件、陶瓷管、不属准入物理类别的结构、另售水龙头、排水件、存水弯、安装、切割、密封胶、通水试验及工作产品演示。普通干式上架仍为商品保管；事前专门指定演示品不是普通可售单位，在另行审核来源守恒扩展前不属于本路线。同一完整原装包检查后重新包装不产生制造。不允许拆件利用、替换或单卖夹具。不完整退回仍须按实际原装单位追踪；在有已编写扩展恢复同一原装单位全部规定内容前不产生服务产出；待定、退供应商、废弃仍保留实际资源与去向记录。其他产品共用的工作展示如服务本零售池，其实际资源进入场所、支持来源，不成为本面盆安装过程。 | kohler-k2210-spec; advance-location |
| source_method | all inventory rows | 每个来源阶段必须有source_ID、event_ID、stage_ID、实际实物、BOM、状态、属性、单位、provider_B_x、独立正值原生provider_D、实际原生活动量n、当前版本、全部原始责任方和确切已应用层证明。RAW模式在剩余归属前还原V_original_x=n*provider_B_x/provider_D；确切FINAL_OWNER的raw_x保留实际已分配数量，不得使用删去比例后的全来源n。归一化模块z_x用其原始原生D还原V_original_x=z_x*D_original，不是Q。确切阶段分区B_all=B_unassigned+sum_allh(B_exact_h)必须互斥守恒；仅对未分配来源应用剩余层，再加B_exact_h。每个实物阶段只归一个ORIGINAL_I、ASSET_SOURCE、PAPER_SOURCE、THERMAL_SOURCE、JOB_SOURCE、SANITARY_SOURCE、TREATMENT_SOURCE或独立RETAIL来源。包内阶段原生日志只作QA，不再次展开。每条方程区分原生实物活动标量与环境向量。实际完整实物或有界合同包仅在实际签署范围、原生D、全部原始组分阶段向量、实测活动、属性单位和排除范围均证明后保留完整；不得假设供应方已存在或使用金额代理。否则按固定方法组装互斥实际组分原生向量；实际身份或全来源覆盖缺失为不完整，不是零。 | ghg-product |
| completion_scope | all inventory rows | 列明卡片覆盖全部准入核心与支持功能：围护结构与固定饰面、暖通可用性、货架、柜台、灯具、人工手推车、结账扫描工作站、打印机、摄像机、行政计算机、网络内本地用户终端、支付内密码键盘、存储内录像机介质、目视检查、清洁、员工顾客卫生阶段及实际运输处理。完整实物资本包括实际维护、实际发生的校准、替换、入场维修终端运输及终端处理，排除已在其他来源的运行。仅用于事前声明增量LCA采集或方法研究的本地仪器须单独披露并在日常零售之外，不得吸收日常零售实物。实际转为普通或混合用途时，必须在完整性判定前按实测设备小时和capital_method纳入命名完整设备阶段，保留制造与历史。实际动力搬运、新增包装、胶粘剂、干式修理或附件替换须先按固定来源规则增加命名原子卡和双语协议；超出路线的数据集才能完整，不得静默默认。 | ghg-product |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原装包验收与责任 | required | 按coverage_quality区分实际发生纳入、穷尽证明不存在省略、未知不完整 | retail | 每参考流 |
| premises | 完整零售场所与实物资产 | required | 按coverage_quality区分实际发生纳入、穷尽证明不存在省略、未知不完整 | premises | 每参考流 |
| operations | 零售用电与原收据卷来源 | required | 按coverage_quality区分实际发生纳入、穷尽证明不存在省略、未知不完整 | operations | 每参考流 |
| services | 零售数字检查清洁卫生服务 | required | 按coverage_quality区分实际发生纳入、穷尽证明不存在省略、未知不完整 | services | 每参考流 |
| freight | 独立原装F入场与零售运输 | required | 按coverage_quality区分实际发生纳入、穷尽证明不存在省略、未知不完整 | freight | 每参考流 |
| residual | 实际废弃零售载体 | required | 按coverage_quality区分实际发生纳入、穷尽证明不存在省略、未知不完整 | residual | 每参考流 |

### 过程：原装包验收与责任 (`retail`)

#### 输入

##### 产品流

###### 供应商发出时由零售失败责任承担的原装 玻化瓷台下盆包 (`failed_original`)

本产品输入将每个完整的失败原装面盆、实际随附原夹具附件包及实际原装包装关联到完整发出制造向量；它不是存货接收量，也不是另一笔实物交接。 适用 `goods_method`; `original_method`.

- 选定流: 供应商发出时由零售失败责任承担的原装 玻化瓷台下盆包
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_goods`
- 来源: `kohler-k2210-spec`; `ghg-product`

#### 输出

##### 产品流

###### 一份完整未安装 玻化瓷台下盆包的专营店柜台零售服务 (`service_out`)

同一完整原装包在柜台实物交接后的消费者最终有效验收一次；同一原装包再次销售替换其原服务历史，单纯金额变动不撤销验收。 适用 `goods_method`.

- 选定流: 一份完整未安装 玻化瓷台下盆包的专营店柜台零售服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: method_formula
- 采集协议: `cp_goods`
- 来源: `kohler-k2210-spec`; `advance-k2210`; `advance-location`

### 过程：完整零售场所与实物资产 (`premises`)

#### 输入

##### 产品流

###### 完整专营店建筑围护结构生命周期服务 (`building_support`)

逐个实际建筑实例包含围护结构、固定卫生管线、固定配电和被动饰面；其完整实物生命周期排除暖通空调设备、主动照明、货架与柜台实物、全部运行及单列卫生服务。 适用 `capital_method`.

- 选定流: 完整专营店建筑围护结构生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 有温控零售场所热环境可用服务 (`thermal_support`)

在实测服务地板面积及实际时段内提供供暖、制冷和待机可用性，包括未交付和失败时段；背景包含实际完整暖通空调设备生命周期与热环境运行，不是租金因子，也不声称已取得现场供应方。 适用 `thermal_method`; `source_method`.

- 选定流: 有温控零售场所热环境可用服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: thermal_area_h_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_thermal`
- 来源: `ghg-product`

###### 完整面盆存储货架生命周期服务 (`rack_support`)

一个实际货架型号，含全部实际层板、立柱、固定件和防护接触垫；面盆放在货架上不等于已安装卫生设备。 适用 `capital_method`.

- 选定流: 完整面盆存储货架生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 完整面盆销售柜台生命周期服务 (`counter_support`)

一个实际柜台，包含工作台面、底座、附件和被动防护饰面；不含结账计算机、打印机或支付密码键盘。 适用 `capital_method`.

- 选定流: 完整面盆销售柜台生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 完整零售电照明灯具生命周期服务 (`luminaire_support`)

一个完整电照明灯具及其实际驱动器、灯；店内运行用电排除在该生命周期之外。 适用 `capital_method`.

- 选定流: 完整零售电照明灯具生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 完整人工搬运面盆手推车生命周期服务 (`truck_support`)

一辆完整人工手推车，含轮、车架和垫，以及实际维护与替换件；不得虚构电机或燃料。 适用 `capital_method`.

- 选定流: 完整人工搬运面盆手推车生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 完整结账计算机及扫描器生命周期服务 (`checkout_support`)

一个实际完整结账工作站及其集成扫描器，排除另列的打印机、支付密码键盘、路由器与录像机。 适用 `capital_method`.

- 选定流: 完整结账计算机及扫描器生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 完整收据打印机生命周期服务 (`printer_support`)

一台实际完整收据打印机，排除实际纸制造和店内用电；打印失败和未使用预留仍保留暴露量。 适用 `capital_method`.

- 选定流: 完整收据打印机生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 完整零售安防摄像机生命周期服务 (`camera_support`)

一台完整摄像机、镜头及实际安装座；图像处理和录像机、介质归入另列服务。 适用 `capital_method`.

- 选定流: 完整零售安防摄像机生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

###### 完整后台计算机生命周期服务 (`admin_device_support`)

一台完整后台计算机及实际显示器、外设；远程行政服务保留其供应方自身资本。 适用 `capital_method`.

- 选定流: 完整后台计算机生命周期服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_a_in_A_row(f_a_h)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源: `ghg-product`

### 过程：零售用电与原收据卷来源 (`operations`)

#### 输入

##### 产品流

###### 交流电 (`electricity_in`)

供给实际非热环境零售电路的使用点交流电；实际采集前电压、供应方和供电结构仍未核实，仅一次排除已确证归属热环境包的电路。 适用 `power_method`.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6*electricity_kWh_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_power`
- 来源: `ghg-product`

###### 按首次使用责任归属的完整原装收据纸卷 (`receipt_paper`)

每个实际原纸卷是具有供应方组分向量和来源守恒的均一纸、涂层、纸芯、外包完整实物；该计数为原纸卷份额，不是已打印纸的千克数。 适用 `paper_method`; `source_method`.

- 选定流: 按首次使用责任归属的完整原装收据纸卷
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: sum_r(G_r_h/m0_r)/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_paper`
- 来源: `ghg-product`

### 过程：零售数字检查清洁卫生服务 (`services`)

#### 输入

##### 产品流

###### 零售端点互联网连接服务 (`network_support`)

一个实际端点连接时段；实际本地路由器、调制解调器、用户终端设备生命周期在本服务按capital_method纳入，排除已计量用电；支付、行政、安防后台处理另列。 适用 `service_method`; `source_method`.

- 选定流: 零售端点互联网连接服务
- 流属性/单位: 时间 / h
- 数量规则: network_h_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源: `ghg-product`

###### 零售支付授权尝试服务 (`payment_support`)

一次实际原始授权尝试，包括拒绝、终止尝试；一篮商品不得按每个SKU各计一次尝试；实际本地支付密码键盘生命周期仅归本服务。 适用 `service_method`; `source_method`.

- 选定流: 零售支付授权尝试服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: payment_n_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源: `ghg-product`

###### 零售行政实际执行处理服务 (`admin_support`)

实际执行后台处理小时，不是预约小时；实际消耗的非处理预留资源作为独立匹配阶段保留在该服务背景中。 适用 `service_method`; `source_method`.

- 选定流: 零售行政实际执行处理服务
- 流属性/单位: 时间 / h
- 数量规则: admin_h_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源: `ghg-product`

###### 零售安防已处理图像帧服务 (`capture_support`)

每个不同实际frame_ID为一帧，使用相同帧单位的供应方原生分母；原始拍摄责任冻结，不得按后续字节留存重新归属。 适用 `service_method`; `source_method`.

- 选定流: 零售安防已处理图像帧服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: capture_n_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源: `ghg-product`

###### 零售安防图像留存服务 (`storage_support`)

十进制GB小时留存，实际录像机、网络录像机、存储介质生命周期仅归本服务；存储字节为零时，空录像机用电与实物设备小时仍作为匹配非处理阶段保留。 适用 `service_method`; `source_method`.

- 选定流: 零售安防图像留存服务
- 流属性/单位: 数字存储时间 / GB*h
- 数量规则: storage_GBh_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源: `ghg-product`

###### 日常完整包装面盆目视检查请求服务 (`qa_support`)

从实际首次请求或资源预留两者较早时起计一项原始检查请求；不安装、不通水，对同一面盆、夹具包与包装目视核对身份、完整性和裂纹，保留所有失败、终止和重复子尝试。 适用 `service_method`; `source_method`.

- 选定流: 日常完整包装面盆目视检查请求服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: qa_n_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源: `ghg-product`

###### 合同预留零售地板清洁服务 (`cleaning_support`)

预约时实际原始正值预留面积，而不是成功清洁面积；实际完整作业包含清洁剂、配液水、拖把、桶、布生命周期、化学品容器、出行、失败和预留资源及全部终端载体。 适用 `job_method`; `source_method`.

- 选定流: 合同预留零售地板清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: clean_reserved_m2_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_jobs`
- 来源: `ghg-product`

###### 完整现场员工班次卫生支持服务 (`staff_sanitary_support`)

一个实际员工现场班次的完整卫生支持，无论销售成功与否；实际卫生间水、皂、纸、容器、废水、清洁和专用卫生设施在该有界服务内。 适用 `job_method`; `source_method`.

- 选定流: 完整现场员工班次卫生支持服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: staff_shift_n_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_jobs`
- 来源: `ghg-product`

###### 完整顾客到店访问卫生支持服务 (`visitor_sanitary_support`)

一个实际顾客从入店到最终离店的访问，包含实际卫生阶段及未使用预留能力；区别于员工班次和入店前、离店后个人活动。 适用 `job_method`; `source_method`.

- 选定流: 完整顾客到店访问卫生支持服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: visitor_visit_n_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_jobs`
- 来源: `ghg-product`

### 过程：独立原装F入场与零售运输 (`freight`)

#### 输入

##### 产品流

###### 公路载货运输服务 (`loaded_transport`)

仅纳入实际独立的原装F责任入场阶段及未被包内包含的接收后零售、逆向、废物阶段；已包含的资产、纸卷、热环境、检查、清洁、卫生运输先进入各自原始来源背景，并以确切阶段ID在此排除。 适用 `transport_method`; `original_method`.

- 选定流: 公路载货运输服务
- 流属性/单位: 质量距离 / t*km
- 数量规则: A_loaded_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_freight`
- 来源: `ghg-product`

###### 公路货运车辆空载调位服务 (`empty_transport`)

仅纳入实际独立的原装F责任入场阶段及未被包内包含的接收后零售、逆向、废物阶段；已包含的资产、纸卷、热环境、检查、清洁、卫生运输先进入各自原始来源背景，并以确切阶段ID在此排除。 适用 `transport_method`; `original_method`.

- 选定流: 公路货运车辆空载调位服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: A_empty_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_freight`
- 来源: `ghg-product`

###### 公路货运车辆动力开启静止怠速服务 (`idle_transport`)

仅纳入实际独立的原装F责任入场阶段及未被包内包含的接收后零售、逆向、废物阶段；已包含的资产、纸卷、热环境、检查、清洁、卫生运输先进入各自原始来源背景，并以确切阶段ID在此排除。 适用 `transport_method`; `original_method`.

- 选定流: 公路货运车辆动力开启静止怠速服务
- 流属性/单位: 车辆时间 / vehicle*h
- 数量规则: A_idle_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_freight`
- 来源: `ghg-product`

### 过程：实际废弃零售载体 (`residual`)

#### 输出

##### 废物流

###### 收集的已报废玻化瓷台下盆原装单位残余载体 (`basin_remainder_waste`)

确证废弃后，将实际剩余面盆、碎片、夹具包和原装包装按一个可追溯载体收集；明确原装单位完整或不完整状态及缺失后代；接收方签署接受实际混合载体及完整处理范围，内含陶瓷、金属和纸不再另计排放。 适用 `waste_method`; `goods_method`.

- 选定流: 收集的已报废玻化瓷台下盆原装单位残余载体
- 流属性/单位: 质量 / kg
- 数量规则: waste_dispatch_basin_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源: `ghg-product`

###### 废弃玻化瓷台下盆原装运输包装载体 (`packing_waste`)

实际完整空原装运输包装载体，保留批次特定纸箱、衬件、包裹BOM和接收方准入状态；不得假定泡沫聚合物，也不得把夹具附件包算成包装；排除已在basin_remainder_waste内的包装。 适用 `waste_method`.

- 选定流: 废弃玻化瓷台下盆原装运输包装载体
- 流属性/单位: 质量 / kg
- 数量规则: waste_dispatch_packing_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源: `ghg-product`

###### 废弃原装收据纸卷残余载体 (`paper_waste`)

接收方一起接受的实际已用、已打印或未使用且互斥的纸、涂层、纸芯、外包部分；包含使用前实物废弃而不重复制造；顾客保留收据为独立实物去向。 适用 `waste_method`; `paper_method`.

- 选定流: 废弃原装收据纸卷残余载体
- 流属性/单位: 质量 / kg
- 数量规则: waste_dispatch_paper_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源: `ghg-product`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| goods_method | failed_original; service_out; basin_remainder_waste | 按接收日期、分店在结果前冻结同配置商家队列h，保留全部零销售和失败时段。Q计最终有效完整包消费者验收的不同original_ID；重复实物交接为不同(original_ID,event_ID)移动，不重复服务。纯金额更正保留有效验收；撤销验收即使无实物退回也移除原服务。未开封、开封退回或隔离不自动成为F、Waste或撤销S。同一原装单位当前恰有S成功有效验收、F零售失败背景责任、T有据转移原背景责任或O待定未知之一。W_F和I_F仅一次选择原始F-ID，不按后代当前千克拆环境向量。后续决定按真实日期、差额替换原h的分子、分母和去向历史，不转给新队列。退供应商T须证明接收责任并继续W、I台账，否则O不完整。已确证缺失或不完整失败单位仍为F；外部持有时记录实际接收方、状态，不虚构店内废物。Q0不得相除，零产出池保留原始量并明确不可归一化。 | ghg-product |
| original_method | failed_original; loaded_transport; empty_transport; idle_transport | 每个完整原装单位j的W_j_x=(1/D_W_j)*B_W_j_x是供应商发出时完整面盆、实际原夹具附件包及包装制造；D_W_j为实际原装包计数，不是运输活动。供应商包装BOM和组分来源守恒必须包含夹具，不重复单列夹具制造；仅玻化瓷盆体不是完整单位背景。按transport_method用实际各运输模式原生活动和其自身供应方B、D独立还原入场I_j_x。W已包含的入场阶段与独立I互斥；捆绑时先证明分离或完整已含范围。N_F计原始F-ID；仅N_F>0时failed_original原生计数N_F/Q配合均值W_F/N_F，恰好展开W_F/Q一次。穷尽证据证明N_F0时省略W_F/N_F和该输入，不求未定义比值。未知不是0。成功W_S、I_S仅归另行声明GOODS系统，RETAIL完整性不要求加入S背景。T、O保留自身责任。实际人工供应商交接保留真实搬运资源阶段与确切计量时段，不假定零，也不虚构道路千米。 | ghg-product |
| capital_method | building_support; rack_support; counter_support; luminaire_support; truck_support; checkout_support; printer_support; camera_support; admin_device_support; network_support; payment_support; storage_support | 每个a为一件实际识别完整实物，购入计数=1；独立保留同完整实物计数单位的D_provider_a，制造V_man_a_x=B_man_a_x/D_provider_a。每个实际安装、维护、替换、运输、终端事件先按其自身原生活动*B_event_x/D_event还原，再求和V_a_x；不得再用制造商分母除单件维护。必须保留实际型号、BOM、组分阶段、接收和终端载体身份。围护结构e_a_h用实际预留室内水平地板m2*h，即内墙面内扣柱、空洞、楼梯井但含货架柜台下地面；货架e用逐层识别实际可用水平层板扣立柱空洞后乘预留小时；柜台e用实际水平台面扣立面、地面、空洞后乘预留小时。以米测实际多边形顶点、空洞，不许以后选择正面面积或名义层数。其他实物e为实测预留物理设备小时；来源秒仅/3600一次，不把并发通道、请求时长加成更多设备时间。优先直接实测e；共用原设备小时仅按全受益方实测预留设备秒分配一次；保留闲置、失败、未用预留及完整互斥时间闭合。L_a为相同实物几何基准的有据预期总寿命暴露，不少于已观察暴露；f_a_h=e_recorded_a_h/L_a。中途更正采用修正预期L及完整旧、新向量，并在原Q_h下替换每个历史记录delta_h=f_new_h*V_new_a-f_old_h*V_old_a。仅实际最终退役才用E_a=sum_all_history(e_actual_a_h)、f_final=e_actual_a_h/E_a，再次替换全部历史。累计份额<=1；不明余量为不完整，不分给退役h。独立资产行活动及内含服务硬件组分按下述行特定模式处理。完整终端包只承受相同f一次；直接终端净称和BOM重建互斥，不重复扣已移除部件。 独立资产原生活动仅适用building_support、rack_support、counter_support、luminaire_support、truck_support、checkout_support、printer_support、camera_support、admin_device_support：每行固定互斥实际实例集合A_row；activity_row=sum_a_in_A_row(f_a_h)/Q，不得每行重复求全店全部资产。每实际实例来源阶段恰属一行，每型号保留自身V_a。内含本地用户终端、支付密码键盘、录像机介质不得把network_support的h、payment_support的尝试、storage_support的GB*h改成实物计数。这些内含实物固定采用EXACT_FINAL_OWNER组分模式：每物理实物时段独立分为直接实测受益方设备小时，加共用物理小时乘实际事前冻结受益方预留设备秒/全部预留设备秒，含仅直接且已证实不存在共享分支，并闭合相同物理时间。先应用各实物自身预期e/L、最终全部历史E及替换方法，得到实际原池版本hardware_exact_h_x=f_a_h*V_a_x。该分子只进入对应服务确切责任原始分子；同硬件阶段从全部未分配供应方服务来源及独立资产行排除，不再乘端点、尝试、字节时间或外层服务n/D份额。其原生制造事件D仍独立。实际远程供应方未分配硬件保留在已核实原服务B/D内，不再计本地确切硬件。硬件期间责任覆盖未知为不完整。非零硬件待机确切原分子在GB*h、尝试、连接活动为零时仍保留，并直接进入complete_method后仅一次Q。这些是环境来源组分，不是新增服务原生活动。 | ghg-product |
| thermal_method | thermal_support | 固定实际热环境来源时段p及确切室内水平服务地板多边形时间并集。原生活动n_p=A_served_p*interval_h，独立正值D_thermal_p单位m2*h，不是交付MJ或租金。仅直接分配的目标地板时间保留实际量；共用n_shared按冻结全受益方预留服务地板m2*秒分配，包含关闭、闲置、失败、未用空间，互斥单元合成完整来源并集。thermal_area_h_h=sum(direct_m2h_h+n_shared*reserved_m2s_h/all_reserved_m2s)。来源时段原始向量B_p/D_thermal_p必须覆盖实际供暖、制冷、制冷剂、热、燃烧、未交付、维护阶段及真实外部去向，不虚构零。实际设备资本先逐完整实物组装，按capital_method时段e/L纳入，在实际退役前仍用预期L，然后才应用服务n/D及剩余责任比例；不得通过短时段D全额计暖通制造。完整原始向量先分出确切FINAL_OWNER阶段；确切阶段量只跳过已证实层。热环境电力须由实际店总表内的独立分表计量；仅总表确实含该电路时才从electricity_in一次扣除。供应包排除该电力时先把匹配实际来源加进热环境B，防遗漏、重复。组装时按实际原记录还原实际物质、状态、介质和供应方原生B、D，不得用通风体积、额定功率或存量残差因子。设备或来源覆盖未知阻止数据集完整。 热环境来源取得按实际原件证据固定为互斥VERIFIED_COMPLETE_BACKGROUND或ASSEMBLED_STAGES。VERIFIED_COMPLETE_BACKGROUND须提供核实完整同期间原生m2*h的B/D，并证明实际燃料、外购热冷、制冷剂、外部去向、寿命阶段包含范围；组分原生记录仅QA，不再次展开。仅标签发票而无完整证明不得用此模式。ASSEMBLED_STAGES必须在固定热环境地板时间归属前，逐实际命名组分以自身原生单位、供应方D还原，不授权事后选测量责任。燃料质量模式为实际燃烧设备入口消耗积分质量表：校正终值减初值，仅加有据复位更换修正。实际燃料接收存储交付独立作存量QA，不加到已积分的入口消耗读数。燃料体积模式用表明基准下校准实际体积表差，必要时L/1000=m3仅一次；fuel_kg=fuel_volume_m3*fuel_density_kg_m3，温度、绝压、组成、水分与原始或已标况修正体积基准必须相同且实际测定。液体密度用校准已知体积毛皮重，气体密度用同基准可追溯校准气体密度计；不用目录密度或重复温压修正。实际批组成与计量基准必需。仅供应方能源参考D需要fuel_MJ=fuel_kg*lot_LHV_MJ_per_kg，LHV来自实际批可追溯量热且声明燃料干湿基准；质量参考B/D不再乘LHV。外购热、冷各用不同实际回路供应方表来源ID，校准热能表初终复位读数按实际记录单位换MJ一次。核进出口传感位置、流向、实际流体组成、独立温压流量通道和校准；已积分焓差的表不再乘时长、流量、温差。不从额定功率、地板面积推外购热能。实际交付MJ为0不抹真实设备燃料电资本待机资源：按thermal_method保留独立实测原生资源阶段及确切期间责任，不除零交付热量。实际全来源原生D_thermal_p保持独立正m2*h。燃料热冷及计量电力阶段ID与全原供应方组分不重叠对账。 ASSEMBLED_STAGES在测量前逐实际回路固定制冷剂身份组成及阶段。用校准秤独立称充注回收钢瓶毛皮重，保留瓶ID、实际化学组成、时刻；期初期末回路存量、充注、互斥回收外运、整设备内含外运及其他非空气载体部分按各化学组分kg对账。Refrigerant_stock_residual_k=opening_stock_k+charged_k-closing_stock_k-recovered_export_k-whole_equipment_export_k-other_nonair_export_k是有符号QA，绝不自动当室外排放；回收气不再作为另一内含转移重复扣除。每个实际设备烟道围闭进出口路径时段实测外部通量，逐个识别化学组分k，校准实际体积流、组分特定校准FTIR浓度通道，实际存在时包括CO2、CH4、N2O和实际已识别制冷剂组分，进出口温度绝压、水分和干湿体积浓度基准独立匹配；用独立资格验证GC-MS组分识别挑战核查其他实际组分与交叉干扰，其匹配通道先验证再使用。未知化学组分、未验证基体频次响应回收为不完整，不是零。校准空白挑战浓度均为独立标记标准，不从未知设备信号推断。按实际观察原始模式互斥处理ABSOLUTE进出口、已DIFFERENTIAL或已BLANK_CORRECTED速率；环境仪器背景只移除一次。ABSOLUTE模式有符号向外F_k_path_interval=(C_out_kg_m3*V_out_m3-C_in_kg_m3*V_in_m3)/interval_seconds，用同基准绝对观察；差值或已修正仪器模式保留实际校准同组分kg/s，不再重复相减。按验证响应频次时滞延尾积分每个实际路径时段有符号贡献及不确定性；时段内反向未分辨或路径未覆盖仍不完整。先逐路径时段判实际方向，再单列正向外、向内原生基本向量项，不跨全期间净抵、夹零、从存量残差或通风体积因子推断。回路到室内转移不是外部通量；室内空气捕集冷凝存量和内部转移独立按组分QA，合并控制体内部转移相消。这些存量不再从已测实际外通量重复扣除。完整回收气液固冷凝载体以实际独立质量状态及接收处理进入匹配热环境来源，不重复作为内含基本组分。固定实际设备控制体来源ID和确切同一本地共用房东边界；现场通量测量须代表实际运行配置。实际来源阶段环境向量先进入原热环境B，后续责任层仅一次。外部去向未知阻止ASSEMBLED完整；核实完整背景保留原已证实外部状态向量，不在现场再展开。 ABSOLUTE外部时段的C_in_kg_m3、C_out_kg_m3为实际同步原样本导出的实测体积流加权均值：M_in_k=sum_i(C_in_k_i*deltaV_in_i)、M_out_k=sum_i(C_out_k_i*deltaV_out_i)；V_in_m3=sum_i(deltaV_in_i)、V_out_m3=sum_i(deltaV_out_i)，仅已证实正值匹配路径体积时计算C_in_kg_m3=M_in_k/V_in_m3、C_out_kg_m3=M_out_k/V_out_m3。实物不存在路径有据省略，不求0/0；实际存在但零体积资源阶段仍独立测定。分子等价M_out_k-M_in_k，不以未加权浓度均值乘无关全体积。样本体积通道须有采样链证明，直接匹配实际温压干湿基准；分析器、流量计原生基准不兼容为不完整，不虚构修正。 | ghg-product |
| power_method | electricity_in | 每个实际互斥读数时段按校准终值减初值，加有据复位、更换、进出电修正；积分模式sum(mean_W*delta_seconds)/3600000与读表模式互斥，不再次积分。仅扣确证包含在总表且归热环境、作业、服务的确切分表阶段；独立互斥表不得扣除。总表拆为实测直接细分量及完整执行、闲置、固定池。共用执行结账、打印、设备电量按实测顺序实际占用设备秒；闲置设备电量按事前冻结的实物设备预留秒，含失败、未用预留；设施固定照明电量按实测服务地板m2*秒。electricity_kWh_h=sum(direct_kWh_h+sum_pool(shared_kWh_pool*driver_pool_h/all_driver_pool))；每池一个同单位驱动量，仅共用量实际存在时要求完整全受益方正分母，并核对同单位全来源闭合。不按销量、金额、额定功率分配。已计本地电量不等于可删除远程供应方实际包内电力。 | ghg-product |
| service_method | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实际互斥来源事件优先直接实测数量。网络n_h=direct_h_h+shared_source_h*reserved_endpoint_seconds_h/all_reserved_endpoint_seconds，实物来源时段唯一且包含失败、空预留。支付原生尝试责任与资源阶段分配按下述固定预资源目的和独立阶段规则。行政实际执行h_h=direct_executed_h_h+shared_executed_h*sequential_processing_seconds_h/all_sequential_processing_seconds；执行为实际工作，预约未用h不算执行。拍摄n_h=direct_frame_count_h+shared_distinct_frame_count*FOV_m2_seconds_h/all_FOV_m2_seconds；直接与共用frame_ID集合互斥完整；原始冻结拍摄地板覆盖时间并集含所有用途、闲置和失败预留。存储十进制GB*h_h=(direct_byte_seconds_h+shared_byte_seconds*owned_byte_seconds_h/all_owned_byte_seconds)/(1000000000*3600)；原始GiB仅一次换1073741824字节。包至拍摄责任用实际留存字节时间及原始帧责任，后续存储不得改拍摄归属。每个独立正值原生provider_D按实际h、尝试、帧、GB*h取证并匹配实际B_x。原生n仍为标量，向量n*B/D另列。执行、字节、帧为0时实际消耗的非处理阶段必须有单独实测预留能力来源活动及其自身事前冻结端点、设备、处理秒驱动量，不用未定义成功产出比例；按source_method保留原生B、D及确切FINAL_OWNER阶段，添加原始向量而不冒充更多执行h、GB*h。每个来源阶段完整背景含实际远程资本、能源、维护、运输、终端工作。仅排除确切识别已归其他来源的本地阶段。本地用户终端仅网络、密码键盘仅支付、录像机介质仅存储，各保留实际完整型号、BOM、原生D、capital_method，不自动归结账、摄像机。QA原请求从首次请求或预留较早时起；D_job独立计全部原始请求，包括直接所有者与共用集合，不是目标请求数。qa_n_h=direct_requests_h+shared_requests*original_reserved_processing_seconds_h/all_original_reserved_processing_seconds。尝试为子阶段；实际执行与消耗预留资源在取消、失败、无结果时仍保留。每个原请求j的job_V_j_x求和全部子尝试实际唯一还原阶段，D_j=1请求；确切责任阶段仅跳过作业份额。不得用完整成功检查因子。此目视检查不假定通水、水压、新称质量或采样器。 实际消耗非处理来源的驱动量按服务固定：网络用实测预留端点连接秒；支付用实测预留终端通道秒；行政、QA用实测预留处理秒；拍摄用冻结预留帧处理通道秒；存储用实测预留物理录像机设备秒。每个独立实测阶段n_h=nonprocessing_direct_n_h+nonprocessing_shared_n*nonprocessing_driver_h/all_nonprocessing_driver；实际原生D和完整来源向量仍独立。证实只有直接来源时省不存在共享阶段的比例，不省真实直接资源。本地摄像生产保留原始确切帧视场责任；远程帧处理待机为不同来源ID。逐顺序执行时段计时；字节变动记录按实际存储字节乘互斥实际秒积分，实物设备时间不得按并发通道重复。 支付原始计数责任在任何资源预留或授权执行前冻结。每实际attempt_ID关联原basket_intent_ID、版本和完整预资源原商业line_ID集合；采用商家最初发出的行定义，不得事后复制、拆并行改变分配。paid_intent_line_count_h计本尝试原本拟授权的目标池实际原商品行；all_paid_intent_line_count计全部所有者全部此类原行，包含拒绝、终止尝试及未用目的。payment_n_h=direct_attempts_h+shared_attempts*paid_intent_line_count_h/all_paid_intent_line_count。该正值独立有据目的计数分母不依赖执行秒、批准、已支付金额或后续篮子状态修改。实际不同新尝试、新意图版本保留各自原关联；状态更正不新增尝试。实际尝试若缺失或空目的证明为不完整，不得删除或虚构商品行。此计数份额仅归属匹配实际原attempt B/D且真正未分配的请求层供应阶段。实际支付执行处理资源按直接实测细分或同阶段实际顺序处理秒；实际消耗非处理资源用固定预留终端通道秒规则。此类阶段向量及内含hardware_exact_h_x均按source_method独立还原并归实际原所有者池版本，跳过计数份额及后续完整服务n/D展开。原完整支付向量分V_all_x=V_request_unassigned_x+sum_all_h(V_stage_exact_h_x)，保留全来源守恒与已应用层证明。目标支付原向量为V_request_unassigned_x的剩余原目的份额加实际V_stage_exact_h_x，各仅一次；不使用完整成功尝试因子或重复目标比例。原生payment_n_h仍为尝试标量，实际确切资源向量在零执行或该阶段目标计数为零时仍保留。 | ghg-product |
| job_method | cleaning_support; staff_sanitary_support; visitor_sanitary_support | 清洁原生q_job为实际原始预约正值地板m2，保留请求、预留ID和冻结互斥全用途地板多边形；实际作业、完成m2独立QA，不作分母。员工卫生原生作业为一次实际完整现场班次，从记录上班至最终下班；顾客卫生原生作业为一次实际完整到店访问，从入店至最终离店。在来源归属前冻结角色及完整实际窗口，不许事后选择访问或班次。共用班次、访问计数q_h=direct_count_h+shared_count*original_purpose_seconds_h/all_original_purpose_seconds，实际互斥零售目的时间单元包含失败、零销售、预留闲置用途，不把完整班次复制给每个SKU。实际卫生间访问为内部子阶段，不新增班次、访问作业计数；店外个人活动排除。清洁q_h=direct_reserved_m2_h+shared_reserved_m2*reserved_surface_m2_h/all_reserved_surface_m2；实际全责任方独立正值原生来源D_job含所有直接所有者及共用集合。以各自原生B、D还原实际原完整作业向量，执行0时仍保留实际预约、出行、准备、取消、失败、已消耗非处理资源；预约本身不虚构资源。完整原向量拆V_job_all_x=V_job_unassigned_x+sum_allh(V_job_exact_h_x)，独立守恒。目标V_job_h_x=(q_h/D_job)*V_job_unassigned_x+V_job_exact_h_x，因此已属最终所有者阶段不重复共享。所有运输、部分完整处理和资本先按各自固定实物方法进入作业阶段，通用秒数不得替换运输、处理、寿命方法或再乘目标份额。必须取证完整清洁、卫生组分范围、实际原生参考、同状态载体BOM、水废水及洁具、拖把、布、容器生命周期。共用卫生固定洁具仅对同一实际卫生来源阶段在建筑资本排除，被动共用建筑管线仍归建筑。无原始证明不得声称已取得合同或完整包。 每完整作业内实际水废水组分使用独立校准入场水表初终值，加有据复位更换修正，单位m3；入场供水已排内部再用，不再次扣再用。独立计完整废水m3，在实际温度用校准已知体积代表性全废水毛皮重测同状态密度，保留实际溶解清洁剂固体及重复不确定性。effluent_kg=effluent_m3*effluent_density_kg_m3；不得从供水减蒸发推断或重复扣状态变动。这些是固定作业归属前的作业来源原生组分，不是新增零售输入输出。不允许另一种全液重建。实际无废水须全时段去向证明，未知排放仍不完整。 | ghg-product |
| transport_method | loaded_transport; empty_transport; idle_transport | 任何展开前先按source_method选一个责任路线。每个来源阶段s、托运c、实际事件e、原始目的所有者o有实际原生模式m。SOURCE从实际全n_s开始；CONSIGNMENT、CARRIER、FINAL_OWNER从实际已分配n_scope开始，保留确切原单位、所有者、池、版本、已应用层证明，仅跳过有据层。每个剩余层l固定同模式驱动量：载货=sum(实际匹配载荷t*路段km)，空载=sum(出发前冻结的因果预留制约容量*实测空载km)，动力怠速=sum(出发前冻结的因果预留制约容量*实测静止h)。全部空载、怠速层使用同一已观察制约kg或m3单位，并含失败、未用预留，不用当前载体质量0/0，也不将载货份额用于空载。模式指定前核实际容许载荷、实测皮重或净货厢几何及制约容量原因；kg/1000=t、秒/3600=h仅一次。优先直接实测下层量，正值共用资源须有独立完整有限正值同模式全受益方分母。随后assigned_a_m_o=n_scope*product_remaining_layers(driver_m_child/all_driver_m_parent)，或实际直接下层量加按同法分区共用余量。各A_mode_h求和实际分配标量，不是向量I。原入场j先得实际模式标量a_m_j；F仅一次选择实际原j；环境I_F_x=sum_F(a_m_j*B_provider_m_x/D_provider_m)。原S、F、T、O不重写实际历史接收后、逆向、废物目的图。tkm0仍保留实际空载与动力怠速；证明完整已含的模式同时省略独立标量、向量但保留QA。供应方D保持原tkm、vehiclekm、vehicleh，不是商品计数；含实际失败行程及确切事件阶段去重。 称重前固定匹配供应方的运输载荷基准：实际运输商品及实际原装包装、托运托盘箱、随行约束件属于载荷；车辆永久附属设备和不随车的外部纯称重托具不属于载荷。供应方原生载荷约定必须匹配该确切实物集；不兼容或未知为不完整，不用目录净重。两种称重模式互斥。CONSIGNMENT模式在同一校准秤、时刻配置下配对实际consignment_gross_kg与external_scale_holder_tare_kg：payload_kg=consignment_gross_kg-external_scale_holder_tare_kg。仅扣独立称量且不随行的外部称重支撑，不扣原面盆包装夹具或随行托盘；无托具时保留已证明实际零托具，不猜皮重。VEHICLE模式用实际loaded_vehicle_gross_kg和独立实测同车empty_vehicle_tare_kg，非货物配置有据一致，或用实际燃料人员工具设备差异的实测noncargo_configuration_change_kg修正：payload_kg=loaded_vehicle_gross_kg-empty_vehicle_tare_kg-noncargo_configuration_change_kg。不得从托运货物毛重扣车辆皮重。保留载重与空车实物集、vehicle_ID、秤时、人员燃料设备记录及直接实测修正证明；配置修正未知为不完整。独立称量互斥实际托运载荷与整车载荷对账，有符号不明残差保留调查。payload_t=payload_kg/1000仅一次。原包装运输载体包含范围及实际供应方约定贯穿每个载货层，不用名义产品重或任意重定可用货物。仅用于另行声明增量LCA测量的外部称重托具仪器按completion_scope处理；实际日常货运供应方设备留在该来源内，不因扣皮重消失。 | ghg-product |
| paper_method | receipt_paper; paper_waste | 每个原纸卷r有实际接收完整组分BOM、供应方原生参考D_r及实测来源参考净纸m0_r，扣实际纸芯、另包外包装，涂层保留在纸中；不用名义定量或卷长。完整V_r_x分别以各自原生D还原原装制造和独立入场；核实整卷与组分向量模式互斥且全部组分来源守恒。原累计首次使用、使用前损失责任G_r_h=sum向受益h提取或首次使用前不可逆损失的互斥实际来源纸kg；共用打印作业先细分直接实测行部分，仅实际共用空白裁切按实测预留行矩形分配，包含失败空白行。实际行矩形与专用、共用空白裁切构成完整互斥已用纸面积分区；仅实际同卷厚度涂层均匀性证明及校准分段质量面积样本支持面积换来源kg，否则直接称识别纸段。后续已用转废物不得再计G。原生纸卷输入G_r_h/m0_r配每完整原卷V_r_x；纸芯外包制造同用该卷来源份额一次，V已含时不新增输入。实物累计来源守恒为原实测可用纸=累计顾客、接收方、缺失、使用前出口加当前互斥未用、已打印、暂存部分；确证缺失与有符号不明残差分开。来源存量状态转变替换旧状态，不新增责任。完整废纸卷载体kg独立出场称量，不是G或来源组成。 | ghg-product |
| waste_method | basin_remainder_waste; packing_waste; paper_waste | 仅实际废弃决定后才有Waste；顾客退回、隔离、退供应商、金额退款本身不等于废弃。保留每原装单位、收集载体、内含后代ID及实际状态BOM；混合载体仅在接收方签署接受实际陶瓷、金属、包装或纸卷组分及完整处理范围后允许，不只凭许可证或照片。来源实物历史保留缺失后代，不虚构出场。废物卡原生kg是实际匹配载体、秤、时钟的出场毛重减皮重，先直接分配，再仅对共用载体按同状态独立称量组分责任kg分配；不再次扣暂存、再用存量。D_dispatch、独立R_receiver_preintake、唯一完整处理的原始处理前U是不同门。完整处理供应方在每个剩余来源、托运、部分、责任层只使用U，且全分母独立完整同单位正值；拒收、未完成接收量不得进入完整处理分母。保留全部实际退回、失败运输及部分、搬运来源；原生部分资源在每个剩余共用层按下述实际阶段特定PROCESS_PRESENT或CONSUMED_RESERVATION模式，不用接收质量或零执行捷径。确切所有者实际部分活动仅跳过已证实层，不重复目标比例。完整与部分阶段互斥；后续完成处理替换原来源版本、历史所有者、差额，不新增完整副本。前景Waste输出承载实际状态特定下游处理背景，不另加其内含组分排放或通用第二处理输入。终端资产载体归资产生命周期、清洁卫生载体归其确切完整作业，不与这三张零售废物卡重叠。 部分来源按实际阶段身份而非处理成功与否，固定两种互斥资源阶段模式。PROCESS_PRESENT覆盖实际载体部分实物在场时的实际处理资源：在每个剩余来源、托运、部分、责任共用层均用R_portion=sum_intervals(((net_kg_i+net_kg_i1)/2)*delta_seconds_i)，保留同留存部分校准毛重减外部称重托具皮重的时间样本、实际进出及每次增加移除事件边界样本。梯形积分频次事前按实际运行域的独立完整时间质量响应验证，保留原时间样本、响应时钟校准、时段覆盖和实测不确定性。不跨事件缺口或未资格验证变化插值，缺覆盖为不完整，不外推零。优先实际阶段直接细分。CONSUMED_RESERVATION覆盖独立观察到确实消耗资源的接收前、无载体、终止待机、准备或人员资源预留阶段，U、出场均0仍保留。先按其自身供应方参考单位测实际stage_native_n，即实际计量kWh、实际时钟资源设备人员h或其他明确识别原生活动，独立正值stage_native_D及stage_B_x；预约本身不是消耗。每个剩余层的固定因果驱动量是该相同阶段能力的实际原始预资源预留资源通道秒，含失败未用预留；共用资源存在时全责任方预留须独立完整有据，分母有限正。必须证明预留阻占消耗该实际来源能力，缺因果证明为不完整，不留待以后选驱动。CONSUMED_RESERVATION用partial_n_h=partial_direct_n_h+partial_shared_native_n*reserved_resource_channel_seconds_h/all_reserved_resource_channel_seconds；PROCESS_PRESENT在每剩余层用相应独立匹配R_child/all_R_parent。已确切归属阶段保留实际已分配原生活动，仅跳过已证实层。partial_V_h_x=partial_n_h*stage_B_x/stage_native_D，或证实实际确切raw_x，为complete_method独立原环境分子；即使出场、U、原生废物卡kg为0也保留，不替换成waste_dispatch_kg或再乘目标比例。完整U与部分范围按原来源事件阶段版本互斥。后续核实完整背景包含先前部分阶段时，在原Q替换该确切历史阶段责任向量及差额；保留实际不属于该已证实完整范围的失败未用阶段，不删除，也不双计。废物原生卡仍为实测出场kg，不是资源h或处理U。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original; service_out | 实测原始来源台账 | original_ID; model; manufacturing_site; manufacturing_firing_route; body_glaze_material_evidence; single_bowl_overflow_glaze_proof; actual_dimensions; basin_package_mass_records; clamp_count_material_BOM; manufacturer_instructions_release; color; region; revision; lot_ID; complete_BOM; packing_BOM; clamp_pack_ID; consumer_purpose; merchant_ID; branch_ID; cohort_receipt_dates; event_ID; event_date; event_type; physical_state; recipient_ID; acceptance_valid; acceptance_revision; discard_decision; original_background_state; opening_count; received_count; customer_return_count; internal_in_count; gross_customer_handover_count; supplier_handover_count; internal_out_count; condemnation_count; confirmed_missing_count; observed_close; predicted_close; observed_minus_predicted_count; N_F; D_W_j; B_W_j_x; W_j_x; W_F; I_F; Q; source_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; parent_population_type; parent_configuration_state; child_ID; component_BOM_ID; child_identity; child_native_count; child_native_unit; child_measured_kg; child_custodian; child_state_before; child_state_after; child_before_observation_ID; child_after_observation_ID; b_goods_before; b_goods_after; received_parent_entry_count; customer_return_parent_entry_count; internal_parent_entry_count; customer_parent_exit_count; supplier_parent_exit_count; internal_parent_exit_count; condemnation_parent_exit_count; confirmed_missing_parent_exit_count; configuration_complete_at_acceptance | 收货时取得同型号地区的原盆体釉层烧成路线及结构声明、实际完整夹具数量材料包装BOM和匹配厂家说明放行；实测尺寸质量与标称目录值分开保留。按goods_balance实际盘商品父保管人口，独立记录COMPLETE、INCOMPLETE子件配置；在每个接收、柜台、载体交接边界查追实际标签面盆、夹具子件与包装，保留前后保管方状态及父0到1、1到0转换。总实物事件计数仅移动QA。另记最终有效完整配置验收，无移动F状态不新增保管出口。 | Item(s)商品父ID、实际子组分、服务计数分开；实际子件kg；x交换单位；比例 | 每原装单位、事件、状态修订及独立截止盘点 | 完整事前队列及全部后续更正 | 实际供应商发出、店接收、店内、顾客及退供应商交接边界 | 每参考流 | 原标签BOM；交易保管接收证明；唯一ID核对 |
| cp_capital | premises | building_support; rack_support; counter_support; luminaire_support; truck_support; checkout_support; printer_support; camera_support; admin_device_support | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; asset_ID; physical_instance_ID; model; BOM; purchase_count; D_provider_a; B_man_a_x; V_man_a_x; event_native_n; event_native_unit; B_event_x; D_event; V_a_x; surface_ID; level_ID; polygon_vertices_m; excluded_void_polygons_m; geometry_instrument_ID; geometry_date; surface_area_m2; reservation_ID; interval_start_UTC; interval_end_UTC; device_interval_h; direct_device_h_h; shared_device_h; reserved_device_seconds_h; all_reserved_device_seconds; e_recorded_a_h; L_a; e_actual_a_h; E_a; f_a_h; f_new_h; f_old_h; V_new_a; V_old_a; original_Q_h; old_record_ID; delta_h; lifetime_expected_evidence; all_history_exposures; asset_owning_row; A_row; object_instance_set_proof; hardware_composition_mode; hardware_exact_h_x; hardware_actual_assigned_scope; hardware_period_ID; hardware_source_partition_proof | 识别实际完整实物型号及全部阶段原生原件；购买计数1是已观察识别实例，不是未知库存默认。用校准测距仪测规定建筑、货架、柜台多边形；同步时钟记录每个实际设备时间线、直接及共用全用途预留。读取实际维护终端记录，任何寿命BOM版本更正均替换每个历史记录。 | Item(s)；m；m2；s；物理设备h；m2*h；x单位；比例 | 每来源事件与互斥预留时段；每次更正 | 完整队列及完整既往、后续修正寿命历史 | 每实际纳入本地实物及全寿命受益方 | 每参考流 | 完整来源范围BOM原生D；几何时钟校准；全部历史差额 |
| cp_thermal | premises | thermal_support | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; thermal_source_interval_ID; served_polygon_ID; polygon_vertices_m; excluded_voids_m; interval_start_UTC; interval_end_UTC; A_served_p; interval_h; n_p; D_thermal_p; direct_m2h_h; n_shared; reserved_m2s_h; all_reserved_m2s; thermal_area_h_h; actual_HVAC_model; HVAC_BOM; thermal_source_stage_name; HVAC_capital_period_e; HVAC_capital_L; HVAC_capital_old_new_history; thermal_meter_ID; thermal_register_start; thermal_register_end; thermal_reset; thermal_kWh; parent_meter_inclusion_proof; all_source_vector_conservation; non_delivering_stage_ID; exact_final_owner_stage_ID; thermal_acquisition_mode; complete_background_scope_proof; constituent_source_ID; constituent_native_unit; constituent_native_D; constituent_B_x; fuel_identity; fuel_lot_ID; fuel_composition; fuel_moisture_basis; fuel_meter_ID; fuel_meter_unit; fuel_register_start; fuel_register_end; fuel_reset_correction; fuel_replacement_correction; fuel_receipt_stock_QA_kg; fuel_meter_volume_basis; fuel_meter_already_corrected; fuel_volume_m3; fuel_density_kg_m3; fuel_density_instrument_ID; fuel_density_basis_temperature_K; fuel_density_basis_absolute_pressure_Pa; fuel_density_composition; gas_densitometer_calibration_ID; liquid_density_gross_kg; liquid_density_tare_kg; liquid_density_known_volume_m3; fuel_kg; lot_LHV_MJ_per_kg; lot_calorimetry_ID; fuel_MJ; purchased_heat_source_ID; purchased_cold_source_ID; thermal_energy_meter_ID; thermal_energy_register_start; thermal_energy_register_end; thermal_energy_reset; actual_register_to_MJ_factor; purchased_heat_MJ; purchased_cold_MJ; inlet_sensor_ID; outlet_sensor_ID; thermal_fluid_composition; inlet_temperature_K; outlet_temperature_K; inlet_absolute_pressure_Pa; outlet_absolute_pressure_Pa; thermal_flow_channel_ID; thermal_meter_calibration_ID; actual_non_delivering_resource_n; non_delivering_native_D; non_delivering_B_x; refrigerant_circuit_ID; refrigerant_species_ID; refrigerant_composition; cylinder_ID; cylinder_gross_kg; cylinder_tare_kg; cylinder_weighing_UTC; scale_calibration_ID; opening_stock_k; charged_k; closing_stock_k; recovered_export_k; whole_equipment_export_k; other_nonair_export_k; Refrigerant_stock_residual_k; exterior_control_volume_ID; exterior_path_ID; exterior_interval_ID; exterior_interval_start_UTC; exterior_interval_end_UTC; interval_seconds; species_ID; observed_rate_mode; inlet_volume_m3; outlet_volume_m3; V_in_m3; V_out_m3; inlet_concentration_kg_m3; outlet_concentration_kg_m3; C_in_kg_m3; C_out_kg_m3; inlet_flow_instrument_ID; outlet_flow_instrument_ID; inlet_P_abs_Pa; outlet_P_abs_Pa; inlet_T_K; outlet_T_K; inlet_water_fraction; outlet_water_fraction; concentration_wet_dry_basis; volume_wet_dry_basis; FTIR_channel_ID; independent_calibration_standard_ID; GCMS_speciation_qualification_ID; independent_matrix_challenge_ID; blank_ID; background_correction_applied; corrected_species_rate_kg_s; F_k_path_interval; flux_uncertainty; response_lag_seconds; delayed_tail_owner_ID; qualified_cadence_seconds; coverage_gap_start_UTC; coverage_gap_end_UTC; direction_resolution_proof; room_species_stock_k; capture_stock_k; condensate_stock_k; internal_transfer_ID; nonair_carrier_ID; nonair_carrier_actual_kg; nonair_receiver_treatment_ref; actual_operating_configuration_ID; exterior_volume_register_start; exterior_volume_register_end; exterior_volume_reset; exterior_sample_time_UTC; C_in_k_i; C_out_k_i; deltaV_in_i; deltaV_out_i; M_in_k; M_out_k; concentration_volume_weighting_proof; sample_train_basis_proof; thermal_instrument_native_unit | 按thermal_method互斥取得计量模式；独立读取实际燃料质量体积、热、冷、电初终复位表及各原生基准；仅需要的原生换算取得同状态校准密度和实际批量热。读实际回路钢瓶各组分存量出口账，按每实际外部路径时段用独立校准FTIR、流量、温压水分通道实测，保留合格GC-MS组分挑战、原速率模式、原样本体积读数事件、时滞延尾覆盖及单独非空气载体。保留完整背景仅QA与组装阶段原B、D的区别，以及同来源资本责任排除。 | m；m2；s；h；m2*h；m2*s；kWh；MJ；L；m3；kg；kg/m3；MJ/kg；K；Pa；kg/s；水分份额；各x原生单位 | 每原生表边界复位及实际燃料热冷回路事件；事前验证外部组分流量频次及每缺口延尾时段 | 全部营业关闭待机失败维护时段及资本历史 | 实际完整服务并集，含房东共用临时设备 | 每参考流 | 签署确切服务范围；分表包含证明；完整原始向量 |
| cp_power | operations | electricity_in | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; meter_ID; parent_meter_ID; register_start; register_end; register_time_start; register_time_end; reset_correction; replacement_correction; import_export_correction; metering_mode; mean_W; delta_seconds; direct_kWh_h; pool_kind; shared_kWh_pool; driver_pool_h; all_driver_pool; direct_subdivision_proof; contained_submeter_kWh; parent_inclusion_proof; electricity_kWh_h; calibration_ID; coverage_gap_ID; uncertainty; device_ID; occupancy_start_UTC; occupancy_end_UTC; reservation_ID; reservation_start_UTC; reservation_end_UTC; served_polygon_ID; polygon_vertices_m; excluded_voids_m; surface_area_m2; source_interval_ID; all_beneficiary_source_closure | 逐实际电路时段读校准初终复位更换读数，或互斥积分模式同步记录平均W和实际秒；保留实际占用、闲置预留及照明服务面积时间图，核全受益方来源闭合；仅有总表包含证明才扣电路。 | kWh；W；s；m2*s；设备s；MJ；比例 | 每表边界复位及已资格验证记录频次 | 完整营业关闭闲置失败时段，明确缺口 | 实际完整非热环境电路边界及全部受益方 | 每参考流 | 校准读回；电路图；时钟；冻结互斥驱动图 |
| cp_paper | operations | receipt_paper | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; roll_ID; complete_roll_BOM; D_r; V_r_x; m0_r; segment_ID; original_reference_paper_kg; coating_state; core_mass_kg; wrap_mass_kg; job_ID; line_rectangle_ID; line_area_m2; exclusive_blank_cut_area_m2; shared_blank_cut_area_m2; reserved_line_area_h; all_reserved_line_area; uniformity_qualification_ID; measured_segment_kg; measured_segment_m2; withdrawal_event_ID; beneficiary_ID; first_use_event_ID; pre_use_loss_event_ID; source_portion_ID; G_r_h; cumulative_final_exports_kg; current_never_used_kg; current_printed_kg; current_held_kg; confirmed_missing_paper_kg; observed_minus_predicted_paper_kg | 实际原卷接收时用校准秤区分称同卷净纸及实际纸芯外包，记录型号涂层BOM与组分原向量；每首次提取、使用前损失映射互斥行、空白、裁切部分及实测kg；仅实际同卷均匀性和实测分段验证后用面积转换。累计来源责任与当前存量账分开保留。 | Item(s)；kg；m2；比例；x原生单位 | 每原接收、首次使用损失事件、作业及截止 | 完整原卷历史至最终载体留存存量 | 实际供应商店顾客接收方来源参考部分 | 每参考流 | 校准毛皮重；完整BOM；分段几何均匀性；来源守恒 |
| cp_services | services | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; actual_n; source_hours; direct_h_h; shared_source_h; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; direct_attempts_h; shared_attempts; attempt_ID; basket_ID; line_ID; direct_executed_h_h; shared_executed_h; sequential_processing_seconds_h; all_sequential_processing_seconds; direct_frame_count_h; shared_distinct_frame_count; frame_ID; capture_period_ID; FOV_polygon_ID; FOV_m2_seconds_h; all_FOV_m2_seconds; direct_byte_seconds_h; shared_byte_seconds; owned_byte_seconds_h; all_owned_byte_seconds; bytes_unit; bytes_per_GB; storage_interval_start; storage_interval_end; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; job_ID; request_time; first_reservation_time; request_parent_ID; attempt_child_ID; direct_requests_h; shared_requests; D_job; original_reserved_processing_seconds_h; all_original_reserved_processing_seconds; job_V_j_x; D_j; stage_actual_n; stage_native_D; stage_B_x; stage_reserved_seconds_h; all_stage_reserved_seconds; nonprocessing_actual_n; nonprocessing_D; nonprocessing_B_x; nonprocessing_reserved_capacity_h; all_nonprocessing_reserved_capacity; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_owning_row; hardware_stage; capital_history_ref; exact_owner_stage_ID; full_source_native_count; source_interval_ID; interval_start_UTC; interval_end_UTC; processing_start_UTC; processing_end_UTC; reservation_start_UTC; reservation_end_UTC; FOV_polygon_vertices_m; FOV_excluded_voids_m; FOV_map_version; capture_interval_start_UTC; capture_interval_end_UTC; frame_count_reconciliation; stored_bytes; initial_bytes; final_bytes; byte_change_time_UTC; nonprocessing_driver_kind; nonprocessing_direct_n_h; nonprocessing_shared_n; nonprocessing_driver_h; all_nonprocessing_driver; native_full_source_partition_proof; clock_calibration_ID; geometry_calibration_ID; observed_coverage_gap_ID; basket_intent_ID; basket_intent_version; pre_resource_intent_time; original_commercial_line_ID; paid_intent_line_count_h; all_paid_intent_line_count; original_line_issue_proof; payment_V_all_x; V_request_unassigned_x; V_stage_exact_h_x; payment_stage_native_n; payment_stage_native_D; payment_stage_B_x; payment_stage_actual_processing_seconds_h; all_payment_stage_actual_processing_seconds; hardware_exact_h_x; hardware_composition_mode; hardware_physical_instance_ID; hardware_D_provider; hardware_B_man_x; hardware_V_a_x; hardware_interval_start_UTC; hardware_interval_end_UTC; hardware_direct_device_h_h; hardware_shared_device_h; hardware_reserved_device_seconds_h; all_hardware_reserved_device_seconds; hardware_e_recorded_h; hardware_L_expected; hardware_E_actual_all_history; hardware_f_h; hardware_old_new_vector_history; hardware_source_stage_exclusion_proof | 任何执行前保留原预资源授权意图版本与完整实际商业行；按独立冻结原行计数归尝试份额，不按处理秒。另对实际执行和已消耗非处理来源计时细分。读各内含本地用户终端、密码键盘、录像机物理时间线、原生制造事件D、B、自身预期寿命与全部历史替换；确切硬件责任原向量跳过外层服务活动计数份额。按service_method保留其他实际端点帧视场字节时间请求日志及各原生来源。 | h；s；Item(s)尝试、帧、请求、原意图行计数分开；字节；字节s；GB*h；m2*s；物理设备h；完整实物Item(s)；比例；x原生单位 | 每原来源请求尝试帧与互斥时段；实际配置时钟频次 | 完整池含空失败关闭零执行时段 | 实际本地远程原生来源及全部原始受益方 | 每参考流 | 原日志ID；校准时钟；原生D、B；签署包排除；硬件完整历史 |
| cp_jobs | services | cleaning_support; staff_sanitary_support; visitor_sanitary_support | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; job_ID; job_type; original_request_time; original_reservation_ID; positive_original_reserved_surface_m2; worked_m2; completed_m2; direct_reserved_m2_h; shared_reserved_m2; reserved_surface_m2_h; all_reserved_surface_m2; actual_shift_ID; actual_visit_ID; accesser_ID; actual_role; window_start_UTC; window_end_UTC; purpose_cell_ID; purpose_cell_start; purpose_cell_end; direct_count_h; shared_count; original_purpose_seconds_h; all_original_purpose_seconds; q_h; D_job; all_original_count_by_owner; V_job_all_x; V_job_unassigned_x; V_job_exact_h_x; V_job_h_x; exact_final_owner_stage_ID; source_stage_partition_proof; clean_reserved_m2_h; staff_shift_n_h; visitor_visit_n_h; executed_actual_n; consumed_nonprocessing_actual_n; stage_native_D; stage_B_x; full_component_BOM; water_effluent_carrier_gate; stage_transport_method_ref; stage_treatment_method_ref; stage_capital_history_ref; water_meter_ID; water_register_start; water_register_end; water_reset_correction; water_parent_scope; supply_import_m3; effluent_meter_ID; effluent_register_start; effluent_register_end; effluent_reset_correction; effluent_m3; effluent_temperature_C; volume_vessel_ID; effluent_sample_gross_kg; effluent_sample_tare_kg; effluent_sample_volume_m3; effluent_density_kg_m3; effluent_kg; calibration_ID; clock_ID; actual_source_stage_clock_start; actual_source_stage_clock_end | 预约时冻结实际预留地板多边形和独立完成结果的原始正面积；记录唯一员工打卡班次与顾客入店最终离店访问、覆盖完整窗口的实际目的单元、实际卫生子阶段及原全所有者原生作业总数。读签署完整组分阶段来源，独立保留实际执行与消耗预留活动、确切所有者未分配守恒向量分区及固定运输处理资本参考。 | m2；Item(s)班次访问；s；各实际来源原生单位；x单位 | 每原预留作业班次访问及实际子阶段 | 完整实际原作业窗口、全部失败未用资源及修订 | 实际全用途地板人员服务来源边界 | 每参考流 | 签署原范围；原请求；完整时钟多边形图；原生来源守恒 |
| cp_freight | freight | loaded_transport; empty_transport; idle_transport | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; transport_mode; route_owner; source_stage_ID; consignment_ID; carrier_ID; transport_event_ID; original_purpose_ID; original_goods_ID; vehicle_ID; allowable_payload_kg; vehicle_tare_kg; net_cargo_vertices_m; binding_capacity_unit; binding_capacity_cause; actual_payload_t; segment_km; observed_empty_km; observed_stationary_h; predeparture_reservation_ID; frozen_reserved_binding_capacity; driver_m_child; all_driver_m_parent; n_scope; assigned_a_m_o; A_loaded_h; A_empty_h; A_idle_h; original_F_selection; provider_contained_modes; direct_lower_scope_n; shared_residual_n; all_source_mode_conservation; departure_UTC; arrival_UTC; engine_on_UTC; engine_off_UTC; route_distance_instrument_ID; calibration_ID; payload_basis_ID; provider_payload_object_set; actual_cargo_object_ID; actual_original_packing_ID; travelling_pallet_crate_ID; retained_restraint_ID; external_scale_holder_ID; payload_weighing_mode; consignment_gross_kg; external_scale_holder_tare_kg; loaded_vehicle_gross_kg; empty_vehicle_tare_kg; loaded_noncargo_configuration_ID; empty_noncargo_configuration_ID; noncargo_configuration_change_kg; noncargo_change_measurement_ID; persons_mass_record; fuel_mass_record; tool_equipment_mass_record; loaded_scale_ID; empty_scale_ID; loaded_weighing_UTC; empty_weighing_UTC; consignment_scale_ID; consignment_weighing_UTC; external_holder_weighing_UTC; payload_kg; payload_t; vehicle_consignment_payload_residual_kg | 称重前固定实际供应方载荷实物集；CONSIGNMENT用实际商品原包装随行载具毛重减另称纯外部称重托具；VEHICLE用同车载重毛重减实际空车皮重，证明非货物配置相同或直接实测配置修正；不从托运货物毛重扣车皮。独立记秤时实物集、kg转t、实际载货空载静止路线时钟，以及transport_method各层冻结因果容量目的预留。 | kg；t；m；m3；km；s；h；t*km；vehicle*km；vehicle*h；容量km；容量h；x单位 | 每实际行程路段、预留变更及静止开机时段 | 完整原来源路线及全部失败逆向支持历史 | 实际来源及每剩余托运事件责任层 | 每参考流 | 校准秤时钟测距；容量几何；冻结图；供应方B、D及已应用层 |
| cp_waste | residual | basin_remainder_waste; packing_waste; paper_waste | 实测原始来源台账 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; original_ID; descendant_ID; carrier_ID; actual_carrier_BOM; physical_state; discard_decision; receiver_ID; signed_acceptance_scope; dispatch_event_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; return_event_ID; returned_waste_kg; independent_receiver_preintake_kg; D_dispatch; R_receiver_preintake; completed_original_intake_portion_ID; unique_U_kg; all_U_kg; treatment_stage_ID; completed_or_partial; direct_carrier_owner_kg; shared_carrier_owner_kg; all_shared_carrier_owner_kg; portion_ID; portion_entry_UTC; portion_exit_UTC; event_endpoint_UTC; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; event_free_proof; sample_cadence; gap_start; gap_end; coverage_uncertainty; kg_residence_s; all_kg_residence_s; partial_actual_native_n; partial_provider_D; partial_provider_B_x; full_provider_D; full_provider_B_x; source_assignment_scope; full_partial_version_replacement; old_owner_history_ref; opening_kg; actual_condemned_kg; actual_returned_waste_kg; independent_same_retained_portion_state_change_kg; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; observed_held_kg; predicted_held_kg; observed_minus_predicted_kg; waste_dispatch_basin_h; waste_dispatch_packing_h; waste_dispatch_paper_h; calibration_ID; clock_ID; partial_driver_mode; stage_native_n; stage_native_D; stage_B_x; partial_direct_n_h; partial_shared_native_n; partial_n_h; partial_V_h_x; resource_channel_ID; original_reservation_ID; reservation_frozen_UTC; reserved_resource_channel_seconds_h; all_reserved_resource_channel_seconds; causal_consumed_capacity_proof; source_resource_meter_ID; source_resource_register_start; source_resource_register_end; source_resource_reset; source_resource_unit; source_resource_start_UTC; source_resource_end_UTC; portion_sample_sequence_ID; sample_time_UTC; sample_net_kg; net_kg_i; net_kg_i1; delta_seconds_i; R_portion; R_child; all_R_parent; cadence_qualification_ID; independent_dynamic_response_ID; clock_calibration_ID; scale_calibration_ID; coverage_interval_ID; no_interpolation_gap_ID; partial_exact_assigned_native_n; full_contains_partial_stage_proof; partial_old_record_ID; partial_new_record_ID; partial_historical_delta_x; stage_native_unit; stage_B_x_unit; partial_resource_driver_unit | 独立称每实际出场退回完整载体，接收方原处理前接收另称，识别唯一完成U部分。PROCESS_PRESENT保留同部分实际毛重外托皮重时间序列、事件端点、独立验证梯形频次动态响应、各剩余层缺口不确定性。CONSUMED_RESERVATION独立计量计时实际消耗原生阶段资源及自身B、D、全所有者原因果资源通道预留秒；缺载体、U、出场不等于零资源。保留确切已分配实际量、原partial_V_h_x及全部历史完整部分阶段替换。独立观察有型商品父子人口与暂存载体kg，不从闭合推状态变化。 | Item(s)商品父子QA分开；kg；s；kg*s；kWh；资源设备人员h；资源通道s；实际阶段原生单位；x单位；比例 | 每废弃出场退回接收部分事件；各阶段合格实际质量时间样本及消耗资源通道时钟 | 完整载体来源历史至完成或明确待定 | 店与接收方实际载体交接边界及完整处理来源层 | 每参考流 | 校准毛皮重时钟；签署确切接受；U证明；来源向量库存闭合 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| goods_balance | failed_original; service_out; basin_remainder_waste | 使用两类明确有型且关联的人口。商品父人口为：同一original_ID只要至少一个未废弃商品后代，即面盆或原夹具包组分，实物在本零售商商品保管内，就至多计一次。它不是完整包计数；COMPLETE、OPEN_COMPLETE、INCOMPLETE是独立配置状态。仅空运输包装不激活商品父ID，包装另有有型载体来源账。子件账保留original_ID、child_ID、component_BOM_ID、实际身份计数或另实测kg、实际保管方状态、event_ID，以及每个拆分碎裂退回交接废弃缺失事件前后观察。不得把异类组分计数当完整包等价质量或制造份额。逐实际事件观察b_goods_before、b_goods_after，即本零售商门内有无符合条件未废弃商品子件的0/1，独立于验收、原S/F/T/O、废物存量。供应商顾客内部入场仅实测0到1时新增父ID；顾客供应商内部出场仅实测1到0时移除父ID；其他子件仍在时，部分交接退回不增减父ID。unique(original_ID,event_ID)总实物接收、顾客退回、内部入、顾客交接、供应商交接、内部出计数仍为实际移动QA，含从未验收离场，不替代父人口转换。predicted_close=opening_count+received_parent_entry_count+customer_return_parent_entry_count+internal_parent_entry_count-customer_parent_exit_count-supplier_parent_exit_count-internal_parent_exit_count-condemnation_parent_exit_count-confirmed_missing_parent_exit_count。opening_count、observed_close为独立观察符合条件父ID数。废弃将实际子件从商品转暂存废物，只有最后一个符合条件商品子件离开此人口才增condemnation_parent_exit_count。后续废物出场仅移除暂存废物kg，不再次扣商品父人口。已实物交到外部且已出此人口的原ID，不得仅因后续无移动F、撤销、报废状态再次出账。顾客部分退回可0到1重新激活INCOMPLETE父保管，但不产生完整包等价或服务验收；Q仅计有configuration_complete_at_acceptance证明、规定同一原面盆夹具包装实际COMPLETE且最终有效的验收。按route_limits，拆件利用替换仍超范围，不按子件份额拆完整W、I环境责任。Observed_minus_predicted_count=observed_close-predicted_close为有符号待查残差，不加回强行闭合。独立暂存载体kg账：predicted_held_kg=opening_kg+actual_condemned_kg+actual_returned_waste_kg+independent_same_retained_portion_state_change_kg-actual_dispatch_kg-actual_sample_exit_kg-confirmed_missing_kg；observed_minus_predicted_kg=observed_held_kg-predicted_held_kg。关联实际称量子件事件ID；父计数不是kg或名义盆重。相同留存部分独立无事件校准毛皮净重端点及实际时间决定状态变化，不从闭合推断。无移动状态修订不改变任何实物项。 | original_ID; model; manufacturing_site; manufacturing_firing_route; body_glaze_material_evidence; single_bowl_overflow_glaze_proof; actual_dimensions; basin_package_mass_records; clamp_count_material_BOM; manufacturer_instructions_release; color; region; revision; lot_ID; complete_BOM; packing_BOM; clamp_pack_ID; consumer_purpose; merchant_ID; branch_ID; cohort_receipt_dates; event_ID; event_date; event_type; physical_state; recipient_ID; acceptance_valid; acceptance_revision; discard_decision; original_background_state; opening_count; received_count; customer_return_count; internal_in_count; gross_customer_handover_count; supplier_handover_count; internal_out_count; condemnation_count; confirmed_missing_count; observed_close; predicted_close; observed_minus_predicted_count; N_F; D_W_j; B_W_j_x; W_j_x; W_F; I_F; Q; source_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; parent_population_type; parent_configuration_state; child_ID; component_BOM_ID; child_identity; child_native_count; child_native_unit; child_measured_kg; child_custodian; child_state_before; child_state_after; child_before_observation_ID; child_after_observation_ID; b_goods_before; b_goods_after; received_parent_entry_count; customer_return_parent_entry_count; internal_parent_entry_count; customer_parent_exit_count; supplier_parent_exit_count; internal_parent_exit_count; condemnation_parent_exit_count; confirmed_missing_parent_exit_count; configuration_complete_at_acceptance; descendant_ID; carrier_ID; actual_carrier_BOM; receiver_ID; signed_acceptance_scope; dispatch_event_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; return_event_ID; returned_waste_kg; independent_receiver_preintake_kg; D_dispatch; R_receiver_preintake; completed_original_intake_portion_ID; unique_U_kg; all_U_kg; treatment_stage_ID; completed_or_partial; direct_carrier_owner_kg; shared_carrier_owner_kg; all_shared_carrier_owner_kg; portion_ID; portion_entry_UTC; portion_exit_UTC; event_endpoint_UTC; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; event_free_proof; sample_cadence; gap_start; gap_end; coverage_uncertainty; kg_residence_s; all_kg_residence_s; partial_actual_native_n; partial_provider_D; partial_provider_B_x; full_provider_D; full_provider_B_x; source_assignment_scope; full_partial_version_replacement; old_owner_history_ref; opening_kg; actual_condemned_kg; actual_returned_waste_kg; independent_same_retained_portion_state_change_kg; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; observed_held_kg; predicted_held_kg; observed_minus_predicted_kg; waste_dispatch_basin_h; waste_dispatch_packing_h; waste_dispatch_paper_h; calibration_ID; clock_ID; partial_driver_mode; stage_native_n; stage_native_D; stage_B_x; partial_direct_n_h; partial_shared_native_n; partial_n_h; partial_V_h_x; resource_channel_ID; original_reservation_ID; reservation_frozen_UTC; reserved_resource_channel_seconds_h; all_reserved_resource_channel_seconds; causal_consumed_capacity_proof; source_resource_meter_ID; source_resource_register_start; source_resource_register_end; source_resource_reset; source_resource_unit; source_resource_start_UTC; source_resource_end_UTC; portion_sample_sequence_ID; sample_time_UTC; sample_net_kg; net_kg_i; net_kg_i1; delta_seconds_i; R_portion; R_child; all_R_parent; cadence_qualification_ID; independent_dynamic_response_ID; clock_calibration_ID; scale_calibration_ID; coverage_interval_ID; no_interpolation_gap_ID; partial_exact_assigned_native_n; full_contains_partial_stage_proof; partial_old_record_ID; partial_new_record_ID; partial_historical_delta_x; stage_native_unit; stage_B_x_unit; partial_resource_driver_unit | Q; predicted_close; observed_minus_predicted_count; predicted_held_kg; observed_minus_predicted_kg | ghg-product |
| complete_method | all inventory rows | 对每个兼容交换x，raw_total_h_x=raw_core_h_x+sum_disjoint_sources(raw_external_h_x)。核心含实际W_F一次、实际独立I_F一次及全部直接纳入零售来源；不得丢核心或重复F。按source_method将归一化外部z_m_x还原到原始n、D、来源边界，不乘最终Q。兼容原始求和前，已完成资本、作业、运输、热环境、纸卷责任层仅一次。最终z_h_x=raw_total_h_x/Q_h。不得把kg加MJ、活动加向量或异构型号总量并成一个供应方；保留x、属性、单位、source_ID、所有者、池、版本。原清单活动卡为原生标量/Q，仅展开匹配完整来源B、D一次；资本、作业确切阶段修正可与零名义活动并存，必须保留独立实测原始向量。该要求是汇总义务，不授权虚构来源数据或声称科学审核。 即使原生服务出场U活动为0，每个实际partial_V_h_x、内含hardware_exact_h_x仍进入其唯一来源责任原分子；先按来源路线将证实属于JOB、THERMAL、ASSET包内阶段仅归该来源，故不另独立重复添加这些项。兼容raw_core、raw_external汇总和最终Q前保留确切来源事件阶段版本分区。 | original_ID; model; manufacturing_site; manufacturing_firing_route; body_glaze_material_evidence; single_bowl_overflow_glaze_proof; actual_dimensions; basin_package_mass_records; clamp_count_material_BOM; manufacturer_instructions_release; color; region; revision; lot_ID; complete_BOM; packing_BOM; clamp_pack_ID; consumer_purpose; merchant_ID; branch_ID; cohort_receipt_dates; event_ID; event_date; event_type; physical_state; recipient_ID; acceptance_valid; acceptance_revision; discard_decision; original_background_state; opening_count; received_count; customer_return_count; internal_in_count; gross_customer_handover_count; supplier_handover_count; internal_out_count; condemnation_count; confirmed_missing_count; observed_close; predicted_close; observed_minus_predicted_count; N_F; D_W_j; B_W_j_x; W_j_x; W_F; I_F; Q; source_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; parent_population_type; parent_configuration_state; child_ID; component_BOM_ID; child_identity; child_native_count; child_native_unit; child_measured_kg; child_custodian; child_state_before; child_state_after; child_before_observation_ID; child_after_observation_ID; b_goods_before; b_goods_after; received_parent_entry_count; customer_return_parent_entry_count; internal_parent_entry_count; customer_parent_exit_count; supplier_parent_exit_count; internal_parent_exit_count; condemnation_parent_exit_count; confirmed_missing_parent_exit_count; configuration_complete_at_acceptance; asset_ID; physical_instance_ID; BOM; purchase_count; D_provider_a; B_man_a_x; V_man_a_x; event_native_n; event_native_unit; B_event_x; D_event; V_a_x; surface_ID; level_ID; polygon_vertices_m; excluded_void_polygons_m; geometry_instrument_ID; geometry_date; surface_area_m2; reservation_ID; interval_start_UTC; interval_end_UTC; device_interval_h; direct_device_h_h; shared_device_h; reserved_device_seconds_h; all_reserved_device_seconds; e_recorded_a_h; L_a; e_actual_a_h; E_a; f_a_h; f_new_h; f_old_h; V_new_a; V_old_a; original_Q_h; old_record_ID; delta_h; lifetime_expected_evidence; all_history_exposures; asset_owning_row; A_row; object_instance_set_proof; hardware_composition_mode; hardware_exact_h_x; hardware_actual_assigned_scope; hardware_period_ID; hardware_source_partition_proof; thermal_source_interval_ID; served_polygon_ID; excluded_voids_m; A_served_p; interval_h; n_p; D_thermal_p; direct_m2h_h; n_shared; reserved_m2s_h; all_reserved_m2s; thermal_area_h_h; actual_HVAC_model; HVAC_BOM; thermal_source_stage_name; HVAC_capital_period_e; HVAC_capital_L; HVAC_capital_old_new_history; thermal_meter_ID; thermal_register_start; thermal_register_end; thermal_reset; thermal_kWh; parent_meter_inclusion_proof; all_source_vector_conservation; non_delivering_stage_ID; exact_final_owner_stage_ID; thermal_acquisition_mode; complete_background_scope_proof; constituent_source_ID; constituent_native_unit; constituent_native_D; constituent_B_x; fuel_identity; fuel_lot_ID; fuel_composition; fuel_moisture_basis; fuel_meter_ID; fuel_meter_unit; fuel_register_start; fuel_register_end; fuel_reset_correction; fuel_replacement_correction; fuel_receipt_stock_QA_kg; fuel_meter_volume_basis; fuel_meter_already_corrected; fuel_volume_m3; fuel_density_kg_m3; fuel_density_instrument_ID; fuel_density_basis_temperature_K; fuel_density_basis_absolute_pressure_Pa; fuel_density_composition; gas_densitometer_calibration_ID; liquid_density_gross_kg; liquid_density_tare_kg; liquid_density_known_volume_m3; fuel_kg; lot_LHV_MJ_per_kg; lot_calorimetry_ID; fuel_MJ; purchased_heat_source_ID; purchased_cold_source_ID; thermal_energy_meter_ID; thermal_energy_register_start; thermal_energy_register_end; thermal_energy_reset; actual_register_to_MJ_factor; purchased_heat_MJ; purchased_cold_MJ; inlet_sensor_ID; outlet_sensor_ID; thermal_fluid_composition; inlet_temperature_K; outlet_temperature_K; inlet_absolute_pressure_Pa; outlet_absolute_pressure_Pa; thermal_flow_channel_ID; thermal_meter_calibration_ID; actual_non_delivering_resource_n; non_delivering_native_D; non_delivering_B_x; refrigerant_circuit_ID; refrigerant_species_ID; refrigerant_composition; cylinder_ID; cylinder_gross_kg; cylinder_tare_kg; cylinder_weighing_UTC; scale_calibration_ID; opening_stock_k; charged_k; closing_stock_k; recovered_export_k; whole_equipment_export_k; other_nonair_export_k; Refrigerant_stock_residual_k; exterior_control_volume_ID; exterior_path_ID; exterior_interval_ID; exterior_interval_start_UTC; exterior_interval_end_UTC; interval_seconds; species_ID; observed_rate_mode; inlet_volume_m3; outlet_volume_m3; V_in_m3; V_out_m3; inlet_concentration_kg_m3; outlet_concentration_kg_m3; C_in_kg_m3; C_out_kg_m3; inlet_flow_instrument_ID; outlet_flow_instrument_ID; inlet_P_abs_Pa; outlet_P_abs_Pa; inlet_T_K; outlet_T_K; inlet_water_fraction; outlet_water_fraction; concentration_wet_dry_basis; volume_wet_dry_basis; FTIR_channel_ID; independent_calibration_standard_ID; GCMS_speciation_qualification_ID; independent_matrix_challenge_ID; blank_ID; background_correction_applied; corrected_species_rate_kg_s; F_k_path_interval; flux_uncertainty; response_lag_seconds; delayed_tail_owner_ID; qualified_cadence_seconds; coverage_gap_start_UTC; coverage_gap_end_UTC; direction_resolution_proof; room_species_stock_k; capture_stock_k; condensate_stock_k; internal_transfer_ID; nonair_carrier_ID; nonair_carrier_actual_kg; nonair_receiver_treatment_ref; actual_operating_configuration_ID; exterior_volume_register_start; exterior_volume_register_end; exterior_volume_reset; exterior_sample_time_UTC; C_in_k_i; C_out_k_i; deltaV_in_i; deltaV_out_i; M_in_k; M_out_k; concentration_volume_weighting_proof; sample_train_basis_proof; thermal_instrument_native_unit; meter_ID; parent_meter_ID; register_start; register_end; register_time_start; register_time_end; reset_correction; replacement_correction; import_export_correction; metering_mode; mean_W; delta_seconds; direct_kWh_h; pool_kind; shared_kWh_pool; driver_pool_h; all_driver_pool; direct_subdivision_proof; contained_submeter_kWh; parent_inclusion_proof; electricity_kWh_h; calibration_ID; coverage_gap_ID; uncertainty; device_ID; occupancy_start_UTC; occupancy_end_UTC; reservation_start_UTC; reservation_end_UTC; source_interval_ID; all_beneficiary_source_closure; roll_ID; complete_roll_BOM; D_r; V_r_x; m0_r; segment_ID; original_reference_paper_kg; coating_state; core_mass_kg; wrap_mass_kg; job_ID; line_rectangle_ID; line_area_m2; exclusive_blank_cut_area_m2; shared_blank_cut_area_m2; reserved_line_area_h; all_reserved_line_area; uniformity_qualification_ID; measured_segment_kg; measured_segment_m2; withdrawal_event_ID; beneficiary_ID; first_use_event_ID; pre_use_loss_event_ID; source_portion_ID; G_r_h; cumulative_final_exports_kg; current_never_used_kg; current_printed_kg; current_held_kg; confirmed_missing_paper_kg; observed_minus_predicted_paper_kg; actual_n; source_hours; direct_h_h; shared_source_h; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; direct_attempts_h; shared_attempts; attempt_ID; basket_ID; line_ID; direct_executed_h_h; shared_executed_h; sequential_processing_seconds_h; all_sequential_processing_seconds; direct_frame_count_h; shared_distinct_frame_count; frame_ID; capture_period_ID; FOV_polygon_ID; FOV_m2_seconds_h; all_FOV_m2_seconds; direct_byte_seconds_h; shared_byte_seconds; owned_byte_seconds_h; all_owned_byte_seconds; bytes_unit; bytes_per_GB; storage_interval_start; storage_interval_end; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; request_time; first_reservation_time; request_parent_ID; attempt_child_ID; direct_requests_h; shared_requests; D_job; original_reserved_processing_seconds_h; all_original_reserved_processing_seconds; job_V_j_x; D_j; stage_actual_n; stage_native_D; stage_B_x; stage_reserved_seconds_h; all_stage_reserved_seconds; nonprocessing_actual_n; nonprocessing_D; nonprocessing_B_x; nonprocessing_reserved_capacity_h; all_nonprocessing_reserved_capacity; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_owning_row; hardware_stage; capital_history_ref; exact_owner_stage_ID; full_source_native_count; processing_start_UTC; processing_end_UTC; FOV_polygon_vertices_m; FOV_excluded_voids_m; FOV_map_version; capture_interval_start_UTC; capture_interval_end_UTC; frame_count_reconciliation; stored_bytes; initial_bytes; final_bytes; byte_change_time_UTC; nonprocessing_driver_kind; nonprocessing_direct_n_h; nonprocessing_shared_n; nonprocessing_driver_h; all_nonprocessing_driver; native_full_source_partition_proof; clock_calibration_ID; geometry_calibration_ID; observed_coverage_gap_ID; basket_intent_ID; basket_intent_version; pre_resource_intent_time; original_commercial_line_ID; paid_intent_line_count_h; all_paid_intent_line_count; original_line_issue_proof; payment_V_all_x; V_request_unassigned_x; V_stage_exact_h_x; payment_stage_native_n; payment_stage_native_D; payment_stage_B_x; payment_stage_actual_processing_seconds_h; all_payment_stage_actual_processing_seconds; hardware_physical_instance_ID; hardware_D_provider; hardware_B_man_x; hardware_V_a_x; hardware_interval_start_UTC; hardware_interval_end_UTC; hardware_direct_device_h_h; hardware_shared_device_h; hardware_reserved_device_seconds_h; all_hardware_reserved_device_seconds; hardware_e_recorded_h; hardware_L_expected; hardware_E_actual_all_history; hardware_f_h; hardware_old_new_vector_history; hardware_source_stage_exclusion_proof; job_type; original_request_time; original_reservation_ID; positive_original_reserved_surface_m2; worked_m2; completed_m2; direct_reserved_m2_h; shared_reserved_m2; reserved_surface_m2_h; all_reserved_surface_m2; actual_shift_ID; actual_visit_ID; accesser_ID; actual_role; window_start_UTC; window_end_UTC; purpose_cell_ID; purpose_cell_start; purpose_cell_end; direct_count_h; shared_count; original_purpose_seconds_h; all_original_purpose_seconds; q_h; all_original_count_by_owner; V_job_all_x; V_job_unassigned_x; V_job_exact_h_x; V_job_h_x; source_stage_partition_proof; clean_reserved_m2_h; staff_shift_n_h; visitor_visit_n_h; executed_actual_n; consumed_nonprocessing_actual_n; full_component_BOM; water_effluent_carrier_gate; stage_transport_method_ref; stage_treatment_method_ref; stage_capital_history_ref; water_meter_ID; water_register_start; water_register_end; water_reset_correction; water_parent_scope; supply_import_m3; effluent_meter_ID; effluent_register_start; effluent_register_end; effluent_reset_correction; effluent_m3; effluent_temperature_C; volume_vessel_ID; effluent_sample_gross_kg; effluent_sample_tare_kg; effluent_sample_volume_m3; effluent_density_kg_m3; effluent_kg; clock_ID; actual_source_stage_clock_start; actual_source_stage_clock_end; transport_mode; route_owner; source_stage_ID; consignment_ID; carrier_ID; transport_event_ID; original_purpose_ID; original_goods_ID; vehicle_ID; allowable_payload_kg; vehicle_tare_kg; net_cargo_vertices_m; binding_capacity_unit; binding_capacity_cause; actual_payload_t; segment_km; observed_empty_km; observed_stationary_h; predeparture_reservation_ID; frozen_reserved_binding_capacity; driver_m_child; all_driver_m_parent; n_scope; assigned_a_m_o; A_loaded_h; A_empty_h; A_idle_h; original_F_selection; provider_contained_modes; direct_lower_scope_n; shared_residual_n; all_source_mode_conservation; departure_UTC; arrival_UTC; engine_on_UTC; engine_off_UTC; route_distance_instrument_ID; payload_basis_ID; provider_payload_object_set; actual_cargo_object_ID; actual_original_packing_ID; travelling_pallet_crate_ID; retained_restraint_ID; external_scale_holder_ID; payload_weighing_mode; consignment_gross_kg; external_scale_holder_tare_kg; loaded_vehicle_gross_kg; empty_vehicle_tare_kg; loaded_noncargo_configuration_ID; empty_noncargo_configuration_ID; noncargo_configuration_change_kg; noncargo_change_measurement_ID; persons_mass_record; fuel_mass_record; tool_equipment_mass_record; loaded_scale_ID; empty_scale_ID; loaded_weighing_UTC; empty_weighing_UTC; consignment_scale_ID; consignment_weighing_UTC; external_holder_weighing_UTC; payload_kg; payload_t; vehicle_consignment_payload_residual_kg; descendant_ID; actual_carrier_BOM; receiver_ID; signed_acceptance_scope; dispatch_event_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; return_event_ID; returned_waste_kg; independent_receiver_preintake_kg; D_dispatch; R_receiver_preintake; completed_original_intake_portion_ID; unique_U_kg; all_U_kg; treatment_stage_ID; completed_or_partial; direct_carrier_owner_kg; shared_carrier_owner_kg; all_shared_carrier_owner_kg; portion_ID; portion_entry_UTC; portion_exit_UTC; event_endpoint_UTC; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; event_free_proof; sample_cadence; gap_start; gap_end; coverage_uncertainty; kg_residence_s; all_kg_residence_s; partial_actual_native_n; partial_provider_D; partial_provider_B_x; full_provider_D; full_provider_B_x; source_assignment_scope; full_partial_version_replacement; old_owner_history_ref; opening_kg; actual_condemned_kg; actual_returned_waste_kg; independent_same_retained_portion_state_change_kg; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; observed_held_kg; predicted_held_kg; observed_minus_predicted_kg; waste_dispatch_basin_h; waste_dispatch_packing_h; waste_dispatch_paper_h; partial_driver_mode; stage_native_n; partial_direct_n_h; partial_shared_native_n; partial_n_h; partial_V_h_x; resource_channel_ID; reservation_frozen_UTC; reserved_resource_channel_seconds_h; all_reserved_resource_channel_seconds; causal_consumed_capacity_proof; source_resource_meter_ID; source_resource_register_start; source_resource_register_end; source_resource_reset; source_resource_unit; source_resource_start_UTC; source_resource_end_UTC; portion_sample_sequence_ID; sample_time_UTC; sample_net_kg; net_kg_i; net_kg_i1; delta_seconds_i; R_portion; R_child; all_R_parent; cadence_qualification_ID; independent_dynamic_response_ID; coverage_interval_ID; no_interpolation_gap_ID; partial_exact_assigned_native_n; full_contains_partial_stage_proof; partial_old_record_ID; partial_new_record_ID; partial_historical_delta_x; stage_native_unit; stage_B_x_unit; partial_resource_driver_unit | raw_total_h_x; z_h_x | ghg-product |
| reference_quantity | failed_original; service_out | Q=按goods_method计最终有效完整验收的不同original_ID；N_F计原始F-ID；最终服务=1 Item(s)。 | original_ID; model; manufacturing_site; manufacturing_firing_route; body_glaze_material_evidence; single_bowl_overflow_glaze_proof; actual_dimensions; basin_package_mass_records; clamp_count_material_BOM; manufacturer_instructions_release; color; region; revision; lot_ID; complete_BOM; packing_BOM; clamp_pack_ID; consumer_purpose; merchant_ID; branch_ID; cohort_receipt_dates; event_ID; event_date; event_type; physical_state; recipient_ID; acceptance_valid; acceptance_revision; discard_decision; original_background_state; opening_count; received_count; customer_return_count; internal_in_count; gross_customer_handover_count; supplier_handover_count; internal_out_count; condemnation_count; confirmed_missing_count; observed_close; predicted_close; observed_minus_predicted_count; N_F; D_W_j; B_W_j_x; W_j_x; W_F; I_F; Q; source_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; parent_population_type; parent_configuration_state; child_ID; component_BOM_ID; child_identity; child_native_count; child_native_unit; child_measured_kg; child_custodian; child_state_before; child_state_after; child_before_observation_ID; child_after_observation_ID; b_goods_before; b_goods_after; received_parent_entry_count; customer_return_parent_entry_count; internal_parent_entry_count; customer_parent_exit_count; supplier_parent_exit_count; internal_parent_exit_count; condemnation_parent_exit_count; confirmed_missing_parent_exit_count; configuration_complete_at_acceptance | Q; N_F | ghg-product |
| capital_activity | building_support; rack_support; counter_support; luminaire_support; truck_support; checkout_support; printer_support; camera_support; admin_device_support | 按capital_method逐完整购买计数1实例处理；原生活动=sum_a_in_A_row(f_a_h)/Q，原始环境分子=sum_a_in_A_row(f_a_h*V_a_x)；最终Q前保留全部差额。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; asset_ID; physical_instance_ID; model; BOM; purchase_count; D_provider_a; B_man_a_x; V_man_a_x; event_native_n; event_native_unit; B_event_x; D_event; V_a_x; surface_ID; level_ID; polygon_vertices_m; excluded_void_polygons_m; geometry_instrument_ID; geometry_date; surface_area_m2; reservation_ID; interval_start_UTC; interval_end_UTC; device_interval_h; direct_device_h_h; shared_device_h; reserved_device_seconds_h; all_reserved_device_seconds; e_recorded_a_h; L_a; e_actual_a_h; E_a; f_a_h; f_new_h; f_old_h; V_new_a; V_old_a; original_Q_h; old_record_ID; delta_h; lifetime_expected_evidence; all_history_exposures; asset_owning_row; A_row; object_instance_set_proof; hardware_composition_mode; hardware_exact_h_x; hardware_actual_assigned_scope; hardware_period_ID; hardware_source_partition_proof | f_a_h; V_a_x; delta_h | ghg-product |
| thermal_activity | thermal_support | 按thermal_method：thermal_area_h_h=sum(direct_m2h_h+n_shared*reserved_m2s_h/all_reserved_m2s)，证实仅直接分支省不存在共享比例；原生卡thermal_area_h_h/Q，来源原向量在剩余确切阶段前还原。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; thermal_source_interval_ID; served_polygon_ID; polygon_vertices_m; excluded_voids_m; interval_start_UTC; interval_end_UTC; A_served_p; interval_h; n_p; D_thermal_p; direct_m2h_h; n_shared; reserved_m2s_h; all_reserved_m2s; thermal_area_h_h; actual_HVAC_model; HVAC_BOM; thermal_source_stage_name; HVAC_capital_period_e; HVAC_capital_L; HVAC_capital_old_new_history; thermal_meter_ID; thermal_register_start; thermal_register_end; thermal_reset; thermal_kWh; parent_meter_inclusion_proof; all_source_vector_conservation; non_delivering_stage_ID; exact_final_owner_stage_ID; thermal_acquisition_mode; complete_background_scope_proof; constituent_source_ID; constituent_native_unit; constituent_native_D; constituent_B_x; fuel_identity; fuel_lot_ID; fuel_composition; fuel_moisture_basis; fuel_meter_ID; fuel_meter_unit; fuel_register_start; fuel_register_end; fuel_reset_correction; fuel_replacement_correction; fuel_receipt_stock_QA_kg; fuel_meter_volume_basis; fuel_meter_already_corrected; fuel_volume_m3; fuel_density_kg_m3; fuel_density_instrument_ID; fuel_density_basis_temperature_K; fuel_density_basis_absolute_pressure_Pa; fuel_density_composition; gas_densitometer_calibration_ID; liquid_density_gross_kg; liquid_density_tare_kg; liquid_density_known_volume_m3; fuel_kg; lot_LHV_MJ_per_kg; lot_calorimetry_ID; fuel_MJ; purchased_heat_source_ID; purchased_cold_source_ID; thermal_energy_meter_ID; thermal_energy_register_start; thermal_energy_register_end; thermal_energy_reset; actual_register_to_MJ_factor; purchased_heat_MJ; purchased_cold_MJ; inlet_sensor_ID; outlet_sensor_ID; thermal_fluid_composition; inlet_temperature_K; outlet_temperature_K; inlet_absolute_pressure_Pa; outlet_absolute_pressure_Pa; thermal_flow_channel_ID; thermal_meter_calibration_ID; actual_non_delivering_resource_n; non_delivering_native_D; non_delivering_B_x; refrigerant_circuit_ID; refrigerant_species_ID; refrigerant_composition; cylinder_ID; cylinder_gross_kg; cylinder_tare_kg; cylinder_weighing_UTC; scale_calibration_ID; opening_stock_k; charged_k; closing_stock_k; recovered_export_k; whole_equipment_export_k; other_nonair_export_k; Refrigerant_stock_residual_k; exterior_control_volume_ID; exterior_path_ID; exterior_interval_ID; exterior_interval_start_UTC; exterior_interval_end_UTC; interval_seconds; species_ID; observed_rate_mode; inlet_volume_m3; outlet_volume_m3; V_in_m3; V_out_m3; inlet_concentration_kg_m3; outlet_concentration_kg_m3; C_in_kg_m3; C_out_kg_m3; inlet_flow_instrument_ID; outlet_flow_instrument_ID; inlet_P_abs_Pa; outlet_P_abs_Pa; inlet_T_K; outlet_T_K; inlet_water_fraction; outlet_water_fraction; concentration_wet_dry_basis; volume_wet_dry_basis; FTIR_channel_ID; independent_calibration_standard_ID; GCMS_speciation_qualification_ID; independent_matrix_challenge_ID; blank_ID; background_correction_applied; corrected_species_rate_kg_s; F_k_path_interval; flux_uncertainty; response_lag_seconds; delayed_tail_owner_ID; qualified_cadence_seconds; coverage_gap_start_UTC; coverage_gap_end_UTC; direction_resolution_proof; room_species_stock_k; capture_stock_k; condensate_stock_k; internal_transfer_ID; nonair_carrier_ID; nonair_carrier_actual_kg; nonair_receiver_treatment_ref; actual_operating_configuration_ID; exterior_volume_register_start; exterior_volume_register_end; exterior_volume_reset; exterior_sample_time_UTC; C_in_k_i; C_out_k_i; deltaV_in_i; deltaV_out_i; M_in_k; M_out_k; concentration_volume_weighting_proof; sample_train_basis_proof; thermal_instrument_native_unit | thermal_area_h_h | ghg-product |
| power_activity | electricity_in | 按power_method；原生卡=3.6*electricity_kWh_h/Q MJ；1kWh=3.6MJ为单位换算，不是现场消耗默认。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; meter_ID; parent_meter_ID; register_start; register_end; register_time_start; register_time_end; reset_correction; replacement_correction; import_export_correction; metering_mode; mean_W; delta_seconds; direct_kWh_h; pool_kind; shared_kWh_pool; driver_pool_h; all_driver_pool; direct_subdivision_proof; contained_submeter_kWh; parent_inclusion_proof; electricity_kWh_h; calibration_ID; coverage_gap_ID; uncertainty; device_ID; occupancy_start_UTC; occupancy_end_UTC; reservation_ID; reservation_start_UTC; reservation_end_UTC; served_polygon_ID; polygon_vertices_m; excluded_voids_m; surface_area_m2; source_interval_ID; all_beneficiary_source_closure | electricity_kWh_h | ghg-product |
| paper_activity | receipt_paper | 按paper_method；纸卷原生活动=sum_r(G_r_h/m0_r)/Q；环境分子=sum_r((G_r_h/m0_r)*V_r_x)，每原完整来源一次。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; roll_ID; complete_roll_BOM; D_r; V_r_x; m0_r; segment_ID; original_reference_paper_kg; coating_state; core_mass_kg; wrap_mass_kg; job_ID; line_rectangle_ID; line_area_m2; exclusive_blank_cut_area_m2; shared_blank_cut_area_m2; reserved_line_area_h; all_reserved_line_area; uniformity_qualification_ID; measured_segment_kg; measured_segment_m2; withdrawal_event_ID; beneficiary_ID; first_use_event_ID; pre_use_loss_event_ID; source_portion_ID; G_r_h; cumulative_final_exports_kg; current_never_used_kg; current_printed_kg; current_held_kg; confirmed_missing_paper_kg; observed_minus_predicted_paper_kg | G_r_h; m0_r; V_r_x | ghg-product |
| service_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 按service_method，原生network_h_h、payment_n_h、admin_h_h、capture_n_h、storage_GBh_h、qa_n_h标量与环境向量分开；零名义活动仍保留非处理确切所有者原阶段。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; actual_n; source_hours; direct_h_h; shared_source_h; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; direct_attempts_h; shared_attempts; attempt_ID; basket_ID; line_ID; direct_executed_h_h; shared_executed_h; sequential_processing_seconds_h; all_sequential_processing_seconds; direct_frame_count_h; shared_distinct_frame_count; frame_ID; capture_period_ID; FOV_polygon_ID; FOV_m2_seconds_h; all_FOV_m2_seconds; direct_byte_seconds_h; shared_byte_seconds; owned_byte_seconds_h; all_owned_byte_seconds; bytes_unit; bytes_per_GB; storage_interval_start; storage_interval_end; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; job_ID; request_time; first_reservation_time; request_parent_ID; attempt_child_ID; direct_requests_h; shared_requests; D_job; original_reserved_processing_seconds_h; all_original_reserved_processing_seconds; job_V_j_x; D_j; stage_actual_n; stage_native_D; stage_B_x; stage_reserved_seconds_h; all_stage_reserved_seconds; nonprocessing_actual_n; nonprocessing_D; nonprocessing_B_x; nonprocessing_reserved_capacity_h; all_nonprocessing_reserved_capacity; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_owning_row; hardware_stage; capital_history_ref; exact_owner_stage_ID; full_source_native_count; source_interval_ID; interval_start_UTC; interval_end_UTC; processing_start_UTC; processing_end_UTC; reservation_start_UTC; reservation_end_UTC; FOV_polygon_vertices_m; FOV_excluded_voids_m; FOV_map_version; capture_interval_start_UTC; capture_interval_end_UTC; frame_count_reconciliation; stored_bytes; initial_bytes; final_bytes; byte_change_time_UTC; nonprocessing_driver_kind; nonprocessing_direct_n_h; nonprocessing_shared_n; nonprocessing_driver_h; all_nonprocessing_driver; native_full_source_partition_proof; clock_calibration_ID; geometry_calibration_ID; observed_coverage_gap_ID; basket_intent_ID; basket_intent_version; pre_resource_intent_time; original_commercial_line_ID; paid_intent_line_count_h; all_paid_intent_line_count; original_line_issue_proof; payment_V_all_x; V_request_unassigned_x; V_stage_exact_h_x; payment_stage_native_n; payment_stage_native_D; payment_stage_B_x; payment_stage_actual_processing_seconds_h; all_payment_stage_actual_processing_seconds; hardware_exact_h_x; hardware_composition_mode; hardware_physical_instance_ID; hardware_D_provider; hardware_B_man_x; hardware_V_a_x; hardware_interval_start_UTC; hardware_interval_end_UTC; hardware_direct_device_h_h; hardware_shared_device_h; hardware_reserved_device_seconds_h; all_hardware_reserved_device_seconds; hardware_e_recorded_h; hardware_L_expected; hardware_E_actual_all_history; hardware_f_h; hardware_old_new_vector_history; hardware_source_stage_exclusion_proof | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h | ghg-product |
| job_activity | cleaning_support; staff_sanitary_support; visitor_sanitary_support | 按job_method保留各独立原生D_job和原完整窗口；清洁班次访问各原生活动仅除Q一次；原作业阶段在Q前按V_job_h_x=(q_h/D_job)*V_job_unassigned_x+V_job_exact_h_x。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; job_ID; job_type; original_request_time; original_reservation_ID; positive_original_reserved_surface_m2; worked_m2; completed_m2; direct_reserved_m2_h; shared_reserved_m2; reserved_surface_m2_h; all_reserved_surface_m2; actual_shift_ID; actual_visit_ID; accesser_ID; actual_role; window_start_UTC; window_end_UTC; purpose_cell_ID; purpose_cell_start; purpose_cell_end; direct_count_h; shared_count; original_purpose_seconds_h; all_original_purpose_seconds; q_h; D_job; all_original_count_by_owner; V_job_all_x; V_job_unassigned_x; V_job_exact_h_x; V_job_h_x; exact_final_owner_stage_ID; source_stage_partition_proof; clean_reserved_m2_h; staff_shift_n_h; visitor_visit_n_h; executed_actual_n; consumed_nonprocessing_actual_n; stage_native_D; stage_B_x; full_component_BOM; water_effluent_carrier_gate; stage_transport_method_ref; stage_treatment_method_ref; stage_capital_history_ref; water_meter_ID; water_register_start; water_register_end; water_reset_correction; water_parent_scope; supply_import_m3; effluent_meter_ID; effluent_register_start; effluent_register_end; effluent_reset_correction; effluent_m3; effluent_temperature_C; volume_vessel_ID; effluent_sample_gross_kg; effluent_sample_tare_kg; effluent_sample_volume_m3; effluent_density_kg_m3; effluent_kg; calibration_ID; clock_ID; actual_source_stage_clock_start; actual_source_stage_clock_end | clean_reserved_m2_h; staff_shift_n_h; visitor_visit_n_h; V_job_h_x | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 按transport_method逐实际原生模式和剩余层：A_loaded_h/Q t*km、A_empty_h/Q vehicle*km、A_idle_h/Q vehicle*h均为实物标量；向量=sum实际assigned_a_m_o*provider_B_x/provider_D，在Q前求和；活动卡不使用I向量。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; transport_mode; route_owner; source_stage_ID; consignment_ID; carrier_ID; transport_event_ID; original_purpose_ID; original_goods_ID; vehicle_ID; allowable_payload_kg; vehicle_tare_kg; net_cargo_vertices_m; binding_capacity_unit; binding_capacity_cause; actual_payload_t; segment_km; observed_empty_km; observed_stationary_h; predeparture_reservation_ID; frozen_reserved_binding_capacity; driver_m_child; all_driver_m_parent; n_scope; assigned_a_m_o; A_loaded_h; A_empty_h; A_idle_h; original_F_selection; provider_contained_modes; direct_lower_scope_n; shared_residual_n; all_source_mode_conservation; departure_UTC; arrival_UTC; engine_on_UTC; engine_off_UTC; route_distance_instrument_ID; calibration_ID; payload_basis_ID; provider_payload_object_set; actual_cargo_object_ID; actual_original_packing_ID; travelling_pallet_crate_ID; retained_restraint_ID; external_scale_holder_ID; payload_weighing_mode; consignment_gross_kg; external_scale_holder_tare_kg; loaded_vehicle_gross_kg; empty_vehicle_tare_kg; loaded_noncargo_configuration_ID; empty_noncargo_configuration_ID; noncargo_configuration_change_kg; noncargo_change_measurement_ID; persons_mass_record; fuel_mass_record; tool_equipment_mass_record; loaded_scale_ID; empty_scale_ID; loaded_weighing_UTC; empty_weighing_UTC; consignment_scale_ID; consignment_weighing_UTC; external_holder_weighing_UTC; payload_kg; payload_t; vehicle_consignment_payload_residual_kg | A_loaded_h; A_empty_h; A_idle_h | ghg-product |
| waste_activity | basin_remainder_waste; packing_waste; paper_waste | 按waste_method和goods_balance；原生卡为已分配实际dispatch_net_kg/Q，不是unique_U_kg/Q；匹配完整处理强度与实际部分来源阶段仅还原各独立原生分母责任，不把出场等同处理。 | source_ID; event_ID; stage_ID; provider_ID; provider_D; provider_D_unit; provider_B_x; provider_B_unit; original_native_n; original_native_unit; raw_x; mode; assignment_scope; applied_layers; original_owner_ID; owner_ID; pool_ID; version; included_stage_ID; excluded_stage_ID; presence; Q; original_ID; descendant_ID; carrier_ID; actual_carrier_BOM; physical_state; discard_decision; receiver_ID; signed_acceptance_scope; dispatch_event_ID; dispatch_gross_kg; dispatch_tare_kg; dispatch_net_kg; return_event_ID; returned_waste_kg; independent_receiver_preintake_kg; D_dispatch; R_receiver_preintake; completed_original_intake_portion_ID; unique_U_kg; all_U_kg; treatment_stage_ID; completed_or_partial; direct_carrier_owner_kg; shared_carrier_owner_kg; all_shared_carrier_owner_kg; portion_ID; portion_entry_UTC; portion_exit_UTC; event_endpoint_UTC; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; event_free_proof; sample_cadence; gap_start; gap_end; coverage_uncertainty; kg_residence_s; all_kg_residence_s; partial_actual_native_n; partial_provider_D; partial_provider_B_x; full_provider_D; full_provider_B_x; source_assignment_scope; full_partial_version_replacement; old_owner_history_ref; opening_kg; actual_condemned_kg; actual_returned_waste_kg; independent_same_retained_portion_state_change_kg; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; observed_held_kg; predicted_held_kg; observed_minus_predicted_kg; waste_dispatch_basin_h; waste_dispatch_packing_h; waste_dispatch_paper_h; calibration_ID; clock_ID; partial_driver_mode; stage_native_n; stage_native_D; stage_B_x; partial_direct_n_h; partial_shared_native_n; partial_n_h; partial_V_h_x; resource_channel_ID; original_reservation_ID; reservation_frozen_UTC; reserved_resource_channel_seconds_h; all_reserved_resource_channel_seconds; causal_consumed_capacity_proof; source_resource_meter_ID; source_resource_register_start; source_resource_register_end; source_resource_reset; source_resource_unit; source_resource_start_UTC; source_resource_end_UTC; portion_sample_sequence_ID; sample_time_UTC; sample_net_kg; net_kg_i; net_kg_i1; delta_seconds_i; R_portion; R_child; all_R_parent; cadence_qualification_ID; independent_dynamic_response_ID; clock_calibration_ID; scale_calibration_ID; coverage_interval_ID; no_interpolation_gap_ID; partial_exact_assigned_native_n; full_contains_partial_stage_proof; partial_old_record_ID; partial_new_record_ID; partial_historical_delta_x; stage_native_unit; stage_B_x_unit; partial_resource_driver_unit | waste_dispatch_basin_h; waste_dispatch_packing_h; waste_dispatch_paper_h | ghg-product |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_quality | all inventory rows | 除明确有据支持属性UUID外，各卡仍为逐行未绑定候选身份。数据集使用前保留实际已公布流原响应、回执、哈希、状态、确切双语名、类型、状态、介质、属性单位链和逐行匹配范围；实际供应方、BOM、原生D、来源量、背景完成另须满足。不得把通用面盆或纯陶瓷选为完整面盆夹具包装包，也不得把通用零售计数当已核实流。 | 实际原件校准完整ID、BOM、原生参考向量、来源阶段和全历史证明；不凭搜索绑定 |
| coverage_quality | all inventory rows | 每条件来源区分实际发生并纳入、穷尽签署证明不存在而仅省缺席阶段、未知不完整。仅直接来源只省证实不存在的共享比例；正值共享来源须完整独立实测有限正分母。凡求值时原生供应方D、寿命L或E、Q仍须正。保留全部闲置、关闭、失败、零销售时段、时钟电表复位、校准毛皮重、不确定性、实际供应接收状态与签署范围。不虚构区间、电量默认、重量、聚合物、密度、寿命、合规阈值。 | 实际原件校准完整ID、BOM、原生参考向量、来源阶段和全历史证明；不凭搜索绑定 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | all inventory rows | 核实际专营消费者柜台路线、实际厂家型号玻化瓷结构、完整原夹具包装BOM和实际修订、完整单位状态区分及narrower分类关系。制造商规格仅支持产品身份，不证明现场实测、完整LCI或安装批准。 | un-cpc62262; kohler-k2210-spec; advance-k2210; advance-location |
| validate_complete | all inventory rows | 分别检查每个原生标量维度与原始环境向量；来源阶段守恒、已应用层、确切同基准正D、L、E、Q、全部历史替换、有型计数千克账、最终保管与验收区别、含零执行在内全部实际当前资源及仅一次兼容汇总。每卡、规则、协议、来源、Inputs必须存在并双语投影；未知身份或覆盖仍明确不完整。结构、有限检查不建立科学或翻译批准。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 实际证据身份数量背景完成后的匹配完整消费者柜台路线 |
| excluded_use | 已安装面盆LCA、整叶通用覆盖、科学批准、未另外加S W/I的完整GOODS负担 |
| required_metadata | 全部12项必需限定信息；来源责任版本原生D及适用卡协议规则ID |
| required_quality_disclosure | 实际实测范围、不确定性、完整来源寿命历史、身份和科学审核局限 |
| update_trigger | 产品批次BOM、路线、验收去向、来源寿命供应方范围或后续更正变动时替换原历史 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62262 | official_guidance | UNSD CPC Version3.0, EN/2100/62262; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62262 | 实际说明含3721陶瓷卫浴及3693、3736；仅分类子集，不声称整叶等价 |
| kohler-k2210-spec | literature | KOHLER Caxton K-2210 specification,10-27-2026 01:06 US-CA,3pages; https://techcomm.kohler.com/techcomm/pdf/K-2210_spec_US-CA_Kohler_en.pdf | 第1-3页产品材料颜色溢流，第2页随附1193643一包区别推荐附件，第3页名义几何及有条件安装合规；不是完整LCI或现场测量 |
| advance-k2210 | literature | Advance Plumbing K2210-0 product1998686; https://shop.advanceplumbing.com/1998686/product/n/kohler-k2210-0 | 留存直接产品请求超时或遇验证而失败；URL与历史目录背景不是成功原生产品直读。实际干式未安装路线状态须现场证据证明。分店可得性、实际消费者事件、库存及完整BOM数量未建立。 |
| advance-location | literature | Advance Plumbing Locations, Walled Lake1977E West Maple Road; https://shop.advanceplumbing.com/location | 历史店址选摘报告专营展示柜台及工作展示，但留存原生直接请求超时；该次级背景不核实实际场址，现场路线合同来源范围仍须采集 |
| ghg-product | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard2011, printed p63(PDF65),Tables9.1/9.2; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分和物理分配原则；具体队列原生D驱动一次Q资产历史方程是本规则固定前景方法，不是来源规定数值因子或全标准符合声明 |
