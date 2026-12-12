---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 原厂未用PVC背材橡胶压敏绝缘胶带整卷电工用品专门店零售


## 1. 范围与适用性

本候选方法覆盖PVC/PVC共聚物背材及橡胶基压敏胶电气绝缘胶带未使用完整原厂卷，含原芯及一次包装，实体电工用品专门零售，适用受支持的boundary_goods及class_scope规则。品牌型号、实际宽长厚、背材胶添加剂配方、制造日期批次地区说明、芯包装BOM为g字段，不设Scotch/Super33+/T33P/3M/19mmx20m门槛。完整原卷为一服务，不是米或纯PVC，实际计数长度质量来源基准须明确匹配换算，不把标签尺寸作实测。案例有条件五年货架期/地区试验值不成通用放行储存验收限值，须实际批次适用说明及合格储存历史，不贴装测试安装或挪用库存展示。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别


| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c |
| classification_refs | CPC 3.0 62299；narrower；仅其中 3692 的塑料自粘胶带 |
| covered_products | PVC/PVC共聚物背材及橡胶基压敏胶电气绝缘胶带未使用完整原厂卷，含原芯及一次包装，实体电工用品专门零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他背材胶结构、开封裁切重包、待售库存展示资产/贴装测试安装；网邮购履约；实际批发或转售交易（包括企业自用的批发采购）；企业自用本身不排除有证据的零售交易 |
| representative_product | 3M 英国 T33P；3M ID 7000042541；厂家目录身份，不是已取得库存；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 专业电工用品门店，现场单卷柜台销售，采用电子 POS/银行卡支付/收据及电温控储存，纳入完整支持与逆向流 |
| market_state | 原厂包装的未使用完整卷；适用批次/地域说明有效且储存历史合格；仅通过真实零售渠道向有证据的最终使用者销售 |


## 3. 参考流


| 字段 | 值 |
| --- | --- |
| 参考对象 | 一卷所述密封胶带的增量零售交付 |
| 数量要求 | 1 Item(s) 最终有效单卷服务 |
| 性能要求 | 适用地域/批次身份、封口、日期、完整储存史和柜台验收均有证据；非电气性能认证 |
| 使用寿命或周期 | 从原始收货至最终验收/责任结清，含全部失败尝试、退回与迟到修订 |
| reference_flow_link | retail_service |


| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一卷原厂包装绝缘胶带的专门门店零售交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | product_configuration;regional_revision;lot_ID;manufacture_date;channel_evidence;customer_purpose;storage_qualification;cohort_ID;Q;site_period;source_stage_registry;native_D;owner_pool_version; configuration_scope实际类别参数；配置g/BOM/来源版本 |


## 4. 计量与单位规则


| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| unit_reference | retail_service | 物品数量 | Item(s) | 一个完整最终有效原件服务为参考量；Q 独立采集，非销售额或毛交易数。 |
| normalize_once | all inventory rows |  |  | 实际卡数量及归属向量分别除 Q 一次；不同分子单位仍保留各自物理意义。每参考流。 |
| electric_energy | electricity | 净热值 | MJ | 每参考流的使用点交流电按 calc_energy 由实测 kWh 换算 MJ，仅乘 3.6 一次。 |


## 5. 系统边界


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_channel | retail_service | 仅纳入专业电工用品门店的现场单卷柜台零售，采用电子 POS/银行卡支付及电子收据，面向经证据确认且适用真实地域产品的最终使用者。职业或企业身份本身均不能证明或否定零售。排除实际批发采购，包括买方自用的批发；必须有合同/渠道、发票及顾客用途记录。排除互联网/邮购履约、柜台验收后配送、顾客独立出行、胶带贴装、裁切/重包、测试待售卷、安装及使用。 | 3m-uk-super33-product;3m-us-super33-tds |
| boundary_goods | failed_original;retail_service | 前景关口保持已识别原厂包装未用完整PVC/PVC共聚背材橡胶压敏电气绝缘胶带原卷收货，至最终柜台验收或记录失败转移，实际专门实体最终用户渠道及全部原路线义务。品牌型号宽长厚按实际g变化，核验完整背材胶添加剂芯一次二次包装BOM、供应制造批次地区放行说明及实测原件数量，不设T33P/19mmx20m或案例货架期默认。纳入采购接收储存搬运销售拒收撤销退回损失支持残余；增量服务排除最终成功商品W，对失败原件W一次恢复，继续转移保留W/I；W止于原包装商品供应出厂、先于独立入场I。来源向量逐g，不由品牌标签相似复用。排除其他结构/开封裁切重包贴用测试安装展示远程批发，不由本PCR批准电气合规。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | 3m-uk-super33-product |
| class_scope | all inventory rows | 可复用类别：PVC/PVC共聚物背材及橡胶基压敏胶电气绝缘胶带未使用完整原厂卷，含原芯及一次包装，实体电工用品专门零售。品牌型号、实际宽长厚、背材胶添加剂配方、制造日期批次地区说明、芯包装BOM为g字段，不设Scotch/Super33+/T33P/3M/19mmx20m门槛。完整原卷为一服务，不是米或纯PVC，实际计数长度质量来源基准须明确匹配换算，不把标签尺寸作实测。案例有条件五年货架期/地区试验值不成通用放行储存验收限值，须实际批次适用说明及合格储存历史，不贴装测试安装或挪用库存展示。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc3-62299; 3m-uk-super33-product; 3m-emea-super33-tds; 3m-us-super33-tds |
| configuration_scope | all inventory rows | 将实际原厂颜色和颜料/添加剂配方；保留PVC/PVC共聚背材及橡胶基压敏胶作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| boundary_configuration | all inventory rows | 此前瞻路线使用独立采购的建筑/装修、货架、柜台、手推车、完整 POS（计算机/扫描器/银行卡终端/路由器，无纸质打印机）、监控系统、秤、分表、温湿度记录仪及手动开箱刀。物料清单和来源阶段必须匹配每个实际资产实例；不得挪用待售库存作为资产。还纳入 R32 分体电空调温控、广域网、支付、电子收据、记账、地面/表面清洁及员工卫生设施使用。本方法并不声称已经取得供应方或合格现场。 |  |
| boundary_absence | all inventory rows | 不纳入新增零售袋、零售方粘贴标签、纸收据、燃烧装置、动力搬运或场内开封待售卷的路线。必须通过配置巡查、采购/合同记录及事件日志，对整个区域、房东/共享系统、临时/待机设备、全部营业/闭店时段及完整批组历史证明不存在。未知表示不完整，绝非零；实际出现额外系统/资源时，使用前必须修订方法并配备对应原子卡或真实完整来源。R32 及其他服务内含排放须出现在完整原生服务清单内，不得假设不存在。 |  |
| boundary_sources | all inventory rows | 每个完整来源必须声明真实供应方/场址/配置/状态/地域/期间、原始阶段 ID、原生参考单位、原始环境向量 V_source、原生活动规模 B，以及包含全部成员的独立实测来源总分母 D。先恢复 V_source * B / D，再乘另一层不同的所有者份额；不得推定 D=目标 Q 或 D=目标交付质量。来源 ID 与事件 ID 分开。失败、空载、闲置、准备、校准、维护、运输及终端阶段均仅计一次；各卡之间记录准确互斥的包含/排除阶段。费用或承诺未来建模不是清单来源。 |  |
| boundary_product_evidence | retail_service;failed_original | 来源仅证明真实产品身份与标称尺寸。EMEA 的 0.18 mm 与英国页面的 0.178 mm 是各自来源的标称描述，不是卷质量、组成比例、LCI 因子或通用验收限值。EMEA 典型性质为平均试验值，并非规格限值。保留适用地域/批次/标签版本，入组前解决矛盾。美版职业用途警告属于相应地域资料，不宣称为英国法律；顾客与产品适用性须另行留证。 | 3m-uk-super33-product;3m-emea-super33-tds;3m-us-super33-tds |
| boundary_residual_objects | waste_tape;treat_tape;partial_tape;waste_carton;treat_carton;partial_carton | 胶带废物仅为真实同 SKU 的未使用胶带卷组件，完整或可追溯的意外损坏份额，包含实际原始芯/标签/一次包装；不接受刻意裁切/重包销售路线或无关废物。保留实际当前状态、污染及完整对象/物料清单组成证据和独立原始份额质量。不得以纯 PVC 因子代替该多材料完整对象，也不得另加重复成分。运输外箱/附着封口/标签仅归独立运输箱流，排除在胶带/原生胶带处理范围之外。运输箱回收来源必须匹配实际附着物/污染状态，不得预设为通用洁净纸质量。真实接收方入场/准入及原生来源 D 必须匹配各流的物理对象/状态/组成和声明处理路线；缺少适配即不完整，不得留给后续建模者选择。 |  |


### 边界概化


| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 真实原厂包装未使用胶带及完整原始运输箱收货，带原始来源/批次/状态/责任证据 |
| starting_condition_role | incremental_retail_service |
| product_classification_scope | 62299 中 3692 塑料自粘胶带的较窄零售子范围，不涵盖整个分类 |
| recursive_input_rule | 同原件继续流转保留原始所有者/池/版本；不得再次制造或以新批组抹去既往资源 |
| upstream_dataset_requirement | 准确地域/配置原生来源 V、B、独立 D 及完整阶段登记；F 恢复 W，I 另列并仅计一次 |
| disclosure | 公开真实边界、排除、储存资格、全责任历史、全部身份/来源/计量/科学待核条件；候选不表示实际合格 |


## 6. 过程清单结构


### 过程图


| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 密封胶带卷柜台零售及支持/逆向责任 | required | 仅所定义合格路线 | foreground_production | 每参考流 |


### 过程：密封胶带柜台零售（`retail`）


#### 输入


##### 产品流


###### 未使用的 PVC背材橡胶压敏绝缘胶带 原厂包装胶带卷（`failed_original`）


对最终在零售责任下遗失或报废的唯一原件，仅恢复一次原始完整单元的上游负荷 W；这是成为废物之前的产品输入，不是已售商品的制造负荷。


- 选定流：未使用的 PVC背材橡胶压敏绝缘胶带 原厂包装胶带卷

- 流属性/单位：物品数量 / Item(s)

- 数量规则：F / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_origins`

- 来源：3m-uk-super33-product;3m-emea-super33-tds



###### 含原始封口和标签的完整瓦楞运输箱（`transit_carton`）


在供应方发运时的一只原始装载运输箱，包含封口与标签；即使从未开箱，收货时也已产生原始来源责任。使用后的空箱是另一种输出废物状态。


- 选定流：含原始封口和标签的完整瓦楞运输箱

- 流属性/单位：物品数量 / Item(s)

- 数量规则：C_target / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_origins`



###### 完整零售建筑主体及固定装修（`asset_building`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实测室内净地面 m2 与预留 h 的乘积；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整零售建筑主体及固定装修

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整钢制储货架（`asset_rack`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用按每个真实 shelf_level_ID 的净承托 m2 分层求和后与预留 h 相乘；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整钢制储货架

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整销售柜台（`asset_counter`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实测净工位台面 m2 与预留 h 的乘积；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整销售柜台

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整手推搬运车（`asset_trolley`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实体手推车预留 device h；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整手推搬运车

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整配置的 POS 工作站（`asset_pos`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实体工作站预留 device h；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整配置的 POS 工作站

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整配置的零售视频监控系统（`asset_cctv`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实体完整系统预留 device h；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整配置的零售视频监控系统

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整称量秤（`asset_scale`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实体秤预留 device h；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整称量秤

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整电力分表（`asset_meter`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实体电力分表预留 device h；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整电力分表

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整温湿度记录仪（`asset_logger`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实体记录仪预留 device h；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整温湿度记录仪

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 完整手动开箱刀（`asset_opener`）


每个真实完整配置资产均不得替代为其主要材料。每个实例采用实体开箱工具预留 device h；资产数量和环境向量分别按 calc_assets 对各实例求和。寿命周期来源排除运行能源，由电力卡或明确包含该阶段的服务记录。


- 选定流：完整手动开箱刀

- 流属性/单位：物品数量 / Item(s)

- 数量规则：A_row / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_assets`



###### 电力，交流电（`electricity`）


场址运行、POS、摄像系统、记录仪及计量资产的使用点交流电实测量；仅对证明确已包含在空调或服务内的分表阶段扣除一次。电压、供应方与电力结构仍须由实际数据集限定。 场内校准/几何测量/计时用电纳入本表分子；其准确阶段排除在资产/原生保证来源之外。场外保证用能仍归完整来源。


- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`

- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ

- 数量规则：3.6 * K_target / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_energy`



###### R32 分体式空调温控设备小时服务（`climate`）


这是完整有界服务，不是费用。采用实际完整接通设备时钟，包括停机待机及闭店时段；原生来源包含空调设备完整寿命周期、电力、实际制冷剂补充/释放/回收与维护；排除建筑主体和其他已列资产。完成前必须取得真实来源、供应方/配置、原生 B 及独立 D。


- 选定流：R32 分体式空调温控设备小时服务

- 流属性/单位：时间 / h

- 数量规则：H_climate / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 零售广域网接入线路连接小时服务（`network`）


这是完整有界服务，不是费用。采用实际接入线路连接时钟；包含至场址网络分界点的远端接入基础设施、能源与维护；场内路由器仅归完整 POS 配置物料清单。完成前必须取得真实来源、供应方/配置、原生 B 及独立 D。


- 选定流：零售广域网接入线路连接小时服务

- 流属性/单位：时间 / h

- 数量规则：H_network / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 零售地面及销售表面清洁人时服务（`cleaning`）


这是完整有界服务，不是费用。采用实际专属清洁人员时钟，包含出行、进场、准备、失败作业与等候；完整来源包含清洁剂、水、抹布、清洁设备以及废水/废物处理；排除卫生设施清洁。完成前必须取得真实来源、供应方/配置、原生 B 及独立 D。


- 选定流：零售地面及销售表面清洁人时服务

- 流属性/单位：时间 / h

- 数量规则：H_cleaning / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 零售记账人时服务（`bookkeeping`）


这是完整有界服务，不是费用。采用实际专属记账人员时钟，包含失败更正与管理；来源包含其计算设备、场所、能源、耗材及工作出行，排除仅作为驱动量的门店员工班次。完成前必须取得真实来源、供应方/配置、原生 B 及独立 D。


- 选定流：零售记账人时服务

- 流属性/单位：时间 / h

- 数量规则：H_bookkeeping / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 实际执行的银行卡支付授权尝试服务（`payment`）


一个实际原始已开始授权请求，从供应方确认执行开始至其最终尝试记录，包含拒绝及失败/部分执行。仅提交而未确认执行不计尝试。供应方处理用电、计算资产、维护及设备终端去向包含在准确有界原生来源中；门店 POS 设备与广域网另列。calc_native_service_extent 固定原始事件成员、B 和 D。


- 选定流：实际执行的银行卡支付授权尝试服务

- 流属性/单位：物品数量 / Item(s)

- 数量规则：N_payment / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 实际执行的电子零售收据签发请求服务（`ereceipt`）


一个实际原始已开始电子收据签发请求，从供应方确认执行开始至最终请求记录，包含同一原始请求内的失败/部分签发及递送尝试。真实新请求使用新 ID；递送/状态更正不新增 ID。完整来源包含远端处理、储存及递送基础设施/能源/维护/去向，排除本地 POS/广域网及支付授权。calc_native_service_extent 固定原生计量。


- 选定流：实际执行的电子零售收据签发请求服务

- 流属性/单位：物品数量 / Item(s)

- 数量规则：N_ereceipt / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 单个使用者卫生设施使用会话服务（`sanitary`）


一个真实单人从进入至离开的所声明卫生设施使用会话。完整来源包含其设备、水、皂液、卫生清洁、污水处理及设备终端去向；排除门店建筑主体与无关地面清洁。原生 D 包含全部实际使用者，而目标会话所有权必须匹配真实使用者和原始员工班次。calc_native_service_extent 固定会话计数及所有者份额。


- 选定流：单个使用者卫生设施使用会话服务

- 流属性/单位：物品数量 / Item(s)

- 数量规则：N_sanitary / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 已消耗但未执行支付的处理容量服务（`payment_pending`）


实际已消耗但尚未执行计数请求的专属准备/中断/等候容量。以供应方独立时钟及阶段划分保留资源，即使执行请求为零也不得丢弃；仅有未来预订不计消耗。


- 选定流：已消耗但未执行支付的处理容量服务

- 流属性/单位：时间 / h

- 数量规则：H_payment_pending / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 已消耗但未执行电子收据的处理容量服务（`ereceipt_pending`）


实际已消耗但尚未执行计数请求的专属准备/中断/等候容量。以供应方独立时钟及阶段划分保留资源，即使执行请求为零也不得丢弃；仅有未来预订不计消耗。


- 选定流：已消耗但未执行电子收据的处理容量服务

- 流属性/单位：时间 / h

- 数量规则：H_ereceipt_pending / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_services`



###### 受容积约束的厢式货车载货公路运输服务（`loaded_freight`）


实际由零售方承担的入库、退回、转移或残余载体运输段，使用唯一原始阶段登记。calc_freight 固定实测货件占用容积分配、载货/空驶/怠速区分及原生来源恢复；顾客独立出行不纳入。


- 选定流：受容积约束的厢式货车载货公路运输服务

- 流属性/单位：货物运输（质量*距离） / t*km

- 数量规则：TK_target / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_freight`



###### 厢式货车空驶调位服务（`empty_freight`）


实际由零售方承担的入库、退回、转移或残余载体运输段，使用唯一原始阶段登记。calc_freight 固定实测货件占用容积分配、载货/空驶/怠速区分及原生来源恢复；顾客独立出行不纳入。


- 选定流：厢式货车空驶调位服务

- 流属性/单位：长度 / km

- 数量规则：KM_target / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_freight`



###### 厢式货车静止怠速服务（`idle_freight`）


实际由零售方承担的入库、退回、转移或残余载体运输段，使用唯一原始阶段登记。calc_freight 固定实测货件占用容积分配、载货/空驶/怠速区分及原生来源恢复；顾客独立出行不纳入。


- 选定流：厢式货车静止怠速服务

- 流属性/单位：时间 / h

- 数量规则：H_idle_target / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_freight`



###### 未使用胶带卷废物的完整焚烧处理（`treat_tape`）


在最终处理门有证据证明实际且完整处理的唯一原始处理前份额；来源包含最终工艺及其后终端阶段，排除另行登记的载体运输及准备。仅签收不构成完成。


- 选定流：未使用胶带卷废物的完整焚烧处理

- 流属性/单位：质量 / kg

- 数量规则：U_tape / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_residual`



###### 专属未完成胶带废物处理线小时服务（`partial_tape`）


直接细分为专属原始请求/处理线时钟，记录已消耗的接收前准备、等候、中断及部分执行阶段，这些阶段排除在完整 U 来源之外。即使 U=0 仍保留实际资源；未来预订容量不是已消耗时间。


- 选定流：专属未完成胶带废物处理线小时服务

- 流属性/单位：时间 / h

- 数量规则：H_partial_tape / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_residual`



###### 废运输箱的完整回收处理（`treat_carton`）


在最终处理门有证据证明实际且完整处理的唯一原始处理前份额；来源包含最终工艺及其后终端阶段，排除另行登记的载体运输及准备。仅签收不构成完成。


- 选定流：废运输箱的完整回收处理

- 流属性/单位：质量 / kg

- 数量规则：U_carton / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_residual`



###### 专属未完成运输箱处理线小时服务（`partial_carton`）


直接细分为专属原始请求/处理线时钟，记录已消耗的接收前准备、等候、中断及部分执行阶段，这些阶段排除在完整 U 来源之外。即使 U=0 仍保留实际资源；未来预订容量不是已消耗时间。


- 选定流：专属未完成运输箱处理线小时服务

- 流属性/单位：时间 / h

- 数量规则：H_partial_carton / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_residual`



##### 废物流


##### 基本流


#### 输出


##### 产品流


###### 一卷原厂包装绝缘胶带的专门门店零售交付（`retail_service`）


一个符合所定义验收的最终有效原始胶带卷交付；calc_sales 提供独立采集的 Q。该输出是增量零售服务，不是实体胶带制造。 Q>0 时实际归一化参考量 Q/Q=1；依据原始验收事件采集并计算，不是虚构交易数量。


- 选定流：一卷原厂包装绝缘胶带的专门门店零售交付

- 流属性/单位：物品数量 / Item(s)

- 数量规则：1 Item(s)

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_sales`



##### 废物流


###### 废弃PVC背材橡胶压敏绝缘胶带卷组件（`waste_tape`）


实际发运门的物理载体毛输出。保留所有原始份额 ID、当前状态及逐一匹配的退回；载体质量不是原始制造计数或完成处理量。不得另列重复的所含物质交换。


- 选定流：废弃PVC背材橡胶压敏绝缘胶带卷组件

- 流属性/单位：质量 / kg

- 数量规则：D_tape / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_residual`



###### 含附着封口及标签的废瓦楞运输箱（`waste_carton`）


实际发运门的物理载体毛输出。保留所有原始份额 ID、当前状态及逐一匹配的退回；载体质量不是原始制造计数或完成处理量。不得另列重复的所含物质交换。


- 选定流：含附着封口及标签的废瓦楞运输箱

- 流属性/单位：质量 / kg

- 数量规则：D_carton / Q；按关联计算规则，由实际归属原始总量计算。

- 数值来源模式：`calculated_value`

- 适用范围：`site_specific`

- 归一化基准：每参考流

- 基准类型：`reference_flow`

- 证据类型：`calculated_from_collection`

- 采集协议：`cp_residual`



##### 基本流


## 7. 分配与共产品处理


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocation_priority | all inventory rows | 优先直接物理细分，再处理共享。对每个实际来源、资产、请求、货件及原始商品份额保留一个不可变原始所有者/池/版本映射，包含失败、预留、闲置、空载及其他所有者份额。不得对未知份额重新归一化。正资源缺少独立全受益者分母或其分母非正时即不完整。不得采用收入分配、未测即零、余额推断排放或自动回收抵扣。 |  |
| allocation_floor | asset_building;climate;electricity | 共享场所须在整个实际时钟上把实测净地面多边形预留至每个原始商品/服务池。每区间按所有受益池独立声明的预留净地面面积，分配共享通道/柜台/空置容量，包括空置/失败/闲置所有者；无此映射即不完整。地面暴露量为各区间 interval_h * reserved_m2 之和。温控与公用场址电力仅在分离直接计量互斥阶段后，采用同一真实全所有者 m2*h 份额。 |  |
| allocation_assets | asset_rack;asset_counter;asset_trolley;asset_pos;asset_cctv;asset_scale;asset_meter;asset_logger;asset_opener | 货架暴露须在每个真实 shelf_level_ID 内求多边形并集并扣孔，再对不同层求和，即使 XY 重叠也须分层计入；e 和 L 使用完全相同层集合。柜台采用净预留工位 m2*h。其他各设备使用其唯一实体设备时钟：interval_h=(end-start)/3600；e_a=sum_i(interval_h_i * owner_share_ai)。共享设备区间使用区间开始前已记录的固定全池预留容量份额；闲置/未分配所有者明确保留。求和内不得重复外层总时钟。资产类别和实际物料清单保持独立。 |  |
| allocation_services | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | climate 采用地面 m2*h；network 采用全部预留端点的实际连接端点 h；cleaning 和 bookkeeping 采用归属于实际原始作业请求的专属原始人时，包含准备/出行/等候/失败。员工驱动班次对每人实际时间线仅划分一次，不采用工资排放因子，也不暗含饮食/通勤。卫生设施会话所有者必须关联真实 accessor person_ID 和原始 staff shift_ID；顾客/访客会话不计入员工总量，但仍保留在原生全使用者 D 内。支付/收据已执行请求按原始尝试计数；已耗未执行容量使用另行专属 h，绝不采用未来预订 h。原生公用资源先以供应方实际容量时钟及全所有者预留映射分为已执行/未执行阶段；不得把全部公用资本附于已执行请求后又在等待容量中重复计入。 |  |
| allocation_carton | transit_carton;waste_carton | 每只原始装载完整运输箱的来源按原生运输箱 B/D 恢复一次，不使用后续空箱湿皮重。制造/入库按原始装载门各商品所有者实测外部占用容积除以全部内容容积来分配；该完整箱的共享空隙/封口/承载结构仅采用一次相同原始用途。开箱、退回、失败及转移均保留原始来源份额。后续废物载体的物理所有权采用独立称量的当前同状态份额；不得覆盖原始运输箱或商品所有权。 |  |
| allocation_component_stages | asset_building;asset_pos;asset_cctv;climate;network;cleaning;bookkeeping;sanitary | 建筑来源仅覆盖主体/固定装修，排除单独列出的全部完整设备、空调设备以及已包含在服务来源中的卫生设施；真实组件/阶段清单必须对完整原始来源作守恒划分。客户门店建筑主体仍归本卡，不得再次隐藏在清洁/记账来源中；真实场外供应方场所仍归其服务。卫生服务包含设备及其维护/清洁/公用事业/去向阶段，不得再复制门店主体。资产寿命周期的校准/几何/参考/计时来源保留实际场外用能及独立实测原生 D；全部实际场内电力从这些来源阶段排除，仅进入 cp_energy 一次。其他内含公用事业仅在准确来源/仪表边界有证据后才可扣除。 |  |
| allocation_provider_common_clock | payment;ereceipt;payment_pending;ereceipt_pending | 对每个实际共享供应方处理设备，在每个请求/容量/状态/所有者边界划分其唯一实际外层实体设备时钟。公用资本/公用事业/维护来源阶段采用 sum(interval_h * 事先声明的预留实体设备份额)，以单一实体 device-h 驱动覆盖全部已开始、已耗未执行及其他/闲置所有者；全部份额总和为一，全部设备区间闭合。阶段向量先按这些互斥同单位暴露在已开始事件和未执行范围间划分。真实计数原生来源保留其全部已开始事件分母及后续原始所有者计数份额；不得再以公用资源时钟重加权事件计数。缺少实际共享设备容量/所有者映射即不完整，不得由建模者另选驱动。 |  |


## 8. 前景数据采集、计算与质量规则


### 数据采集协议


| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_sales | retail | retail_service | 原始交易及储存台账 | original_ID;cohort_ID;event_ID;event_type;channel_evidence;customer_purpose;acceptance;physical_movement;owner_ID;pool_ID;version;manufacture_date;lot_ID;regional_revision;storage_instruction_ID;expiry_duration_or_date;expiry_start_event;expiry_start_time;Tmin;Tmax;RHmin;RHmax;limit_comparators;other_required_storage_conditions;Ti;Ti1;RHi;RHi1;timestamps;uT;uRH;RT;RRH;G;timestamp_i;timestamp_i1 | 零售数据责任人逐次记录收货/交付/拒收/撤销/退回/遗失/转移，聚合前冻结证据。不打开待售卷，检查真实标签/封口/配置。供应方提供原始制造及完整储存历史；合格传感器保管人按 calc_storage 提供原始校准端点及真实验证参数。审读真实零售渠道和顾客用途，不按顾客法律形式判断。 calc_sales 与 calc_storage；每参考流聚合，不按毛销售计数 | Item(s)：原始事件及 Q；°C：温度 T；%：RH；s：时间戳/间隔；°C/s 及 %/s：验证变率 | 逐次移动/状态事件和每次真实合格记录仪采样 | 从原始收货至最终结清的批组，含收货前历史与迟到替换版本 | 全部门店、供应方储存及最终验收门 | 每参考流 | 签署来源事件、标签照片、渠道合同/发票、完整原始记录仪文件、校准/变率/滞后/空间验证；差异保留为不完整 |
| cp_origins | retail | failed_original;transit_carton | 原始供应与收货来源 | original_ID;carton_ID;source_ID;stage_ID;owner_ID;pool_ID;version;B_original_o;D_original_o;W_source_o;B_carton;D_native_carton;V_source_carton;original_v_owner;original_v_all;original_state;gate;timestamp | 供应方发运与零售方收货记录保持独立，并由原始 ID 关联。完整单元/箱原生来源规模及全部来源分母独立于零售 Q 冻结。封箱前测量原始装载外部货件尺寸及装载箱内成员，保留完整箱封口/标签来源。审读 S/F/T/O 及全部运输箱所有权，包含未开及遗失原件。 calc_goods 与 calc_carton；完整向量先乘原生 B/D，再乘原始所有者份额，除 Q 一次；每参考流 | Item(s)：实际完整单元/箱及原生 D；m3：装载容积；向量单位：实际来源交换 | 每次原始收货、发运、所有权/状态改变及原生来源修订 | 原始供应方门至跨全部所有者的原始责任最终结清 | 供应方装载、门店收货及继续转移 | 每参考流 | 独立原生来源成员/物料清单/阶段清单及原始实测证据；不采用标称密度/卷质量 |
| cp_assets | retail | asset_building;asset_rack;asset_counter;asset_trolley;asset_pos;asset_cctv;asset_scale;asset_meter;asset_logger;asset_opener | 完整实例寿命登记 | asset_ID;row_ID;source_ID;stage_ID;B_asset_a;D_asset_a;V_source_a;BOM;start;end;owner_share_ai;owner_ID;pool_ID;version;geometry;shelf_level_ID;reserved_m2;L_a;actual_E;calibration_ID;reference_asset_ID;energy_state | 资产保管人盘点真实完整独立实例及范围/物料清单。使用经校准几何仪器测绘多边形；实际货架同层求并集后跨层求和。每次所有者/配置变化读取原始同步预留/事件时钟，含闲置/闭店期间。必须有独立支持的同单位预期寿命、完整历史暴露及真实原生寿命周期来源；例行校准/参考/计时均有实际来源/能源状态及独立实测原生 D，证书不得视为无环境负荷。 calc_assets 与 allocation_assets；各实例数量和向量分别求和后按每参考流归一 | Item(s)：完整资产 B/D 及份额；m2：几何；s：区间时钟；m2*h 或 device h：按明确资产类别 | 每次取得、校准、区间边界、维修、来源/寿命修订及退役 | 全部所有者/期间的投运至退役完整历史 | 真实建筑组件与每个单独实体设备实例 | 每参考流 | 物料清单及阶段登记、校准测绘/时钟记录、实测区间、来源及预期寿命证据、全历史闭合 |
| cp_energy | retail | electricity | 不可变原始仪表台账 | ledger_ID;record_ID;meter_ID;start_k;end_k;c_k;reset_event;replacement_event;included_submeter_ID;source_stage_ID;start;end;floor_exposure;owner_ID;pool_ID;version | 能源责任人记录真实同仪表无复位段及观察到的复位/更换端点。校准提供真实值减示值的有符号修正。物理回路图和同步来源阶段分表证明实际内含分表扣除；互斥独立表不得扣除。保留记录仪/仪表运行及完整场址时钟，包含房东/共享/待机负荷。 calc_energy；共享服务视图仅以相同 ledger_ID/record_ID 读取同一物理测量一次；每参考流聚合 | kWh：示值/修正后能源；s：边界；m2*h：共享驱动 | 每个实际仪表区间及复位/更换/校准/回路变化 | 整个批组支持期间，每个营业/闭店/待机区间 | 服务该路线的全部物理回路及相关房东/共享阶段 | 每参考流 | 回路包含证明、校准、原始仪表导出、区间及全所有者闭合 |
| cp_services | retail | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | 有界实际原生服务原始记录 | service_ID;provider_ID;configuration;stage_ID;source_ID;V_source_s;B_s;D_s;start;end;request_ID;event_status;N_target_s;N_all_s;owner_share_s;person_ID;accessor_ID;shift_ID;owner_ID;pool_ID;version;floor_exposure;endpoint_ID;source_membership;native_start;native_end;evaluation_start;evaluation_end;native_member_ID;evaluation_member_ID;native_ledger_ID;native_record_ID;evaluation_ledger_ID;evaluation_record_ID;device_ID;session_ID | 实际供应方/场址保管人提供完整原始原生清单、独立计量 B/D、全部来源成员、阶段边界及声明内含的资产/公用事业/维护/运输/去向。员工/记账/清洁人员时钟对每人唯一实际时间线分区；记录真实失败/未执行容量，不仅记录成功作业。会话关联原始使用者和真实员工班次；全部非员工使用者仍留在 D。POS 保留原始支付及收据请求 ID，并另存已耗容量时钟。对于同一物理事件，能源视图使用相同 cp_energy ledger_ID/record_ID；不同供应方/服务/时钟原件保留各自来源。真实供应方/来源仍待采集，不视为已取得。 calc_services，保留完整原生向量乘数及独立 D；每参考流 | h：各命名服务的实际设备/端点/人员/容量时钟；Item(s)：已执行尝试/会话；m2*h：温控所有权驱动；各来源声明原生向量/B/D 单位 | 每个服务请求/会话、状态/所有者/时钟边界、仪表期间及来源修订 | 完整原生来源成员/期间，以及每个目标请求从预留至最终修正 | 实际空调设备、网络分界点、供应方阶段、记账/清洁及卫生设施 | 每参考流 | 来源清单及准确阶段所有权、同步原始时钟、全部使用者/事件成员、供应方计量/校准和身份 |
| cp_freight | retail | loaded_freight;empty_freight;idle_freight | 承运路线及原生来源记录 | leg_ID;stage_ID;consignment_ID;request_ID;original_ID;v_owner;v_all;carried_tonnes;interval_km;empty_km;idle_start;idle_end;source_ID;V_source_stage;B_stage;D_stage;owner_ID;pool_ID;version | 承运方在每次装载/路线变化提供原始 GPS/里程/发动机时钟及独立校准质量和装载容积测量，覆盖全部货件、失败配送、空驶及怠速预留。确认路线实际受容积约束。对账毛退回份额及重新实测自身份额；保留原始 W/I 及阶段登记。不同发运/GPS/来源记录保持独立出处，同时关联原始货件 ID。 calc_freight；每个完整原生向量先按实际 B/D 恢复，再乘单一容积/请求所有者份额；每参考流 | t*km：载货活动；km：空驶；s/h：发动机运行怠速；m3：占用容积；t：载货质量；原生来源向量单位 | 每次装载/路线/状态/所有者改变及完整承运原生期间 | 供应方发运至全部由零售方负责的逆向/转移/残余运输段 | 实际供应方至门店/接收方运输段；顾客独立出行在门界外 | 每参考流 | 容积限制证明、校准装载测量、GPS/时钟闭合、完整承运清单与阶段排除 |
| cp_residual | retail | waste_tape;waste_carton;treat_tape;treat_carton;partial_tape;partial_carton | 物理载体及独立最终处理记录 | carrier_ID;portion_ID;original_ID;request_ID;line_ID;owner_ID;pool_ID;version;open;generated;physical_returns;state_change;dispatched;confirmed_missing;observed_close;R;U_target;U_all;V_source_full;B_full;D_full;start_j;end_j;state_j;V_source_partial_j;B_partial_j;D_partial_j;native_start;native_end;evaluation_start;evaluation_end;native_member_ID;evaluation_member_ID;native_ledger_ID;native_record_ID;evaluation_ledger_ID;evaluation_record_ID;source_state;receiver_acceptance;portion_original_gate | 门店在每次产生/退回/转移/发运称量物理载体，并独立盘点相同声明状态的真实期末 kg；不得用父件计数代替。接收方另行记录实际入场和独立追踪的原始处理前份额，具备完整处理证据。分别保留称量拆分/合并、当前载体所有者及原始 W/I 所有者。专属部分处理线保管人以同步合格时钟逐边界记录真实分阶段来源，包含接收前/等候/未处理。不同发运/入场/完成/来源/时钟记录保持不同原件，并以份额 ID 关联；同一物理事件的两个视图仅重用相同不可变 ledger_ID/record_ID 一次。 calc_residual 与 calc_partial 保留完整原生向量乘数及独立分母；每参考流 | kg：实际同状态载体及原始处理前 U；s/h：专属部分处理时钟；各完整/部分来源的原生 B/D/向量单位 | 每个物理及资格/状态/时钟边界；独立期末库存与最终完成证据 | 全部原始载体历史，含前期退回/迟到处理 | 门店保管边界、真实接收方入场、专属部分处理线及最终处理门 | 每参考流 | 校准毛重/皮重测量及状态、不可变份额谱系、真实接收方/处理完成、合格专属时钟；无缺口/重复阶段 |


### 计算规则


| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_sales | retail_service | Q 为具有一次最终有效验收交付的唯一原件之和。结果产生前冻结收货批组；原件 ID 关联每次尝试。实物退回或无实物移动的完全撤销均使该原件退出 S/Q，直至同原件最终合格再售；保持有效交付的纯价格调整/部分退款不改变 Q。拒收不计 Q；重复失败尝试增加资源而不增加 Q。每个原件严格归于 S 最终有效、F 零售终端遗失/报废、T 继续转移/退回、O 未结库存之一。S+F+T+O=原始收货计数。完整数据要求 T/O 归属已结清，不得删除。每种实际资源采用归属原始总量/Q 一次；Q=0 时全部实际活动保留为不可归一化。迟到事件替换原始 Q/分子/去向及所有派生版本，不得新建干净批组。 | original_ID;cohort_ID;event_ID;event_type;acceptance;physical_movement;channel_evidence;owner_ID;pool_ID;version;cp_sales;Q;cp_sales | Q;S;F;T;O |  |
| calc_goods | failed_original | A_F=F/Q；V_F=sum_o(W_source_o * B_original_o / D_original_o) / Q，针对唯一 F 原件。B_original 是供应方门的实际完整包装单元数；D_original 是独立实测的全部原生来源单元数，绝不预设等于 F 或 Q。W 排除另行登记的 I；所有实际入库 I 经 calc_freight 随 S/F/T/O 原始所有者历史仅归属一次。最终再售原件的 W 在零售服务中仍仅排除一次，归于商品取得，不得再次制造。T/O 保留既往资源及 W/I 责任直至结清；已知遗失即使未观察到废物输出也负有 W 责任。 | F;W_source_o;B_original_o;D_original_o;cp_origins;Q;cp_sales | A_F;V_F |  |
| calc_assets | asset_building;asset_rack;asset_counter;asset_trolley;asset_pos;asset_cctv;asset_scale;asset_meter;asset_logger;asset_opener | 逐实例 a 按真实原生来源恢复 V_asset_a=V_source_a * B_asset_a / D_asset_a（B 为一件实际完整资产；D 为独立的全部来源完整资产数）。按声明的同单位寿命时钟，累计全部池/所有者/期间的 e_a。f_a=e_a/L_a；A_row=sum_a(f_a*1)；V_row=sum_a(f_a*V_asset_a)；报告 A_row/Q 与 V_row/Q。L_a 是独立有据的预期总 m2*h 或 device h，配置/几何与 e_a 一致；sum_owner_period f_a<=1，且 L_a>=实际累计总暴露。实际完整来源覆盖制造/安装、维修件/维修运输、例行校准/参考/计时来源及终端资产处理，使用唯一阶段登记；场址运行能源另列。预期 L/来源改变时重算全部旧所有者及 Q；退役时以全历史真实完整 E 替换预期 L，不仅修改退役所有者。实际终端来源按寿命责任仅分配一次，不再乘另一制造份额；不得把残余强塞给最后使用者。内含阶段修正须在原始 V_source 内替换该阶段向量，经 B/D 及旧所有权传递；D 仅因独立计量更正而改变。 各区间所有者份额在每个完整外层实体时钟上总和为一；e_a 为该真实实例的归属寿命暴露，不是代表性资产。sum_a f_a=A_row 仅为别名，不是独立原始测量。 | asset_ID;B_asset_a;D_asset_a;V_source_a;start;end;owner_share_ai;reserved_m2;L_a;cp_assets;Q;cp_sales | A_row;V_row;f_a |  |
| calc_energy | electricity | 每个实际同仪表无复位段 k 采用 K_k=end_k-start_k+c_k，其中 c_k 是真实值减示值的有符号修正，仅加一次。观察到复位/更换端点即分段，不跨仪表相减、不再另加复位修正。总表仅对证明确实包含的服务分表扣除一次；互斥独立表则相加。先归属目标专属段，再按 allocation_floor 分配公用余额。K_target=sum 归属 kWh；A_electricity=3.6*K_target/Q MJ。3.6 仅为 kWh 到 MJ 换算，不是排放因子。覆盖营业/闭店/待机全部时段，以及真实仪表/记录仪用电与校准来源责任。 | meter_ID;start_k;end_k;c_k;included_submeter_ID;floor_exposure;cp_energy;Q;cp_sales | K_target;A_electricity |  |
| calc_services | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | 每个命名服务来源 s 先以相同配置/阶段/期间的独立真实原生活动规模和分母恢复 V_s=V_source_s * B_s / D_s。小时服务的 A_target 为原始专属 h 之和，或恢复 h 乘固定且不同层的全所有者驱动份额；V_target 为各恢复 V_s 乘同一所有者份额之和。已执行计数服务的 A_target 为实际原始目标尝试/会话之和，V_target=V_source_s * B_s / D_s * N_target_s / N_all_s；独立观察的 N_all_s 包括全部已执行原始尝试及失败，不含由另列阶段 h 覆盖的未执行容量。不得再按构造 V_source 时已用的时间/核心份额重加权事件计数。卫生设施 N_all 包含所有实际使用者；仅匹配员工班次的份额归属目标。必须有包含资产及寿命责任、公用事业、维护/校准、工作运输及残余去向的准确真实完整来源；不得采用不透明全支持向量或费用代理。h 容量与事件阶段按 allocation_services 对公用资源作准确守恒划分。变更替换原始来源/所有者历史和旧 Q。 H_climate/H_network/H_cleaning/H_bookkeeping 分别为归属后的实际设备/端点/人员/人员 h；H_payment_pending 和 H_ereceipt_pending 为不同的专属已耗容量 h。N_payment/N_ereceipt/N_sanitary 是原始目标事件计数之和，不是按 h 加权的计数。来源 B/D 属来源规模恢复层；N_target/N_all 属另一原始所有者层，绝不重复已经施加的所有者份额。 | service_ID;stage_ID;V_source_s;B_s;D_s;start;end;N_target_s;N_all_s;owner_share_s;accessor_ID;shift_ID;cp_services;Q;cp_sales | H_climate;H_network;H_cleaning;H_bookkeeping;N_payment;N_ereceipt;N_sanitary;H_payment_pending;H_ereceipt_pending;V_target |  |
| calc_freight | loaded_freight;empty_freight;idle_freight | 仅接受有记录证明受容积约束的公路厢式货车运输段。每次装载/路线变更区间实测互不重叠的货件外部占用容积 v_owner 和全部载货 v_all，包含容器及空隙预留；alpha=v_owner/v_all，保留每个受益者/预留失败配送。原生载货活动 B_tk=实际总载货吨数*实际区间 km；目标 TK=sum B_tk*alpha。空驶 KM 采用归属原始发运/退回请求的实际 GPS 空驶 km；共享回库按出行前已记录的原始出库实测预留容积份额，不按后续成功销售。怠速 H 采用观察到的静止发动机运行 (end-start)/3600，并采用相同实际请求/预留所有权。各互斥载货/空驶/怠速原生来源先恢复 V_stage=V_source_stage*B_stage/D_stage，再乘其 alpha 一次。D_stage 是独立实测全部来源的 t*km、km 或 h，绝非目标交付量。完整来源包含真实车辆资产、燃料/能源、维护、排放及终端阶段；准确排除已含于 W、资产/服务或废物来源的同一物理阶段。实际退回子集/部分装载须关联原始货件 ID 重新测量，不得假设份额不变。 | leg_ID;stage_ID;consignment_ID;v_owner;v_all;carried_tonnes;interval_km;empty_km;idle_start;idle_end;V_source_stage;B_stage;D_stage;cp_freight;Q;cp_sales | TK_target;KM_target;H_idle_target;V_freight |  |
| calc_carton | transit_carton | C_target=sum 原始完整收货箱数乘 allocation_carton 的原始实测 v_owner/v_all；V_carton=sum V_source_carton * B_carton / D_native_carton * original_volume_share。B_carton 是真实原生完整装载箱数；D_native_carton 独立记录全部原生来源完整箱数。收货时包括未打开/遗失/报废箱均保留制造/入库责任。来源与物理保管分开。后续空箱/湿质量仅为 QA 与废物数量，不得代替装载门来源规模，也不得按标称尺寸推算密度。 V_source_carton 截止于原始供应方装载门，先于门店入库 I；任何包含同一运输箱阶段的 W 捆绑来源，须先以真实守恒原生阶段来源证据分离。原始共享运输箱入库仅归 calc_freight；原始箱用途份额保留在所有者映射，不得在同一来源层再乘一次。 | carton_ID;B_carton;D_native_carton;V_source_carton;original_v_owner;original_v_all;cp_origins;Q;cp_sales | C_target;V_carton |  |
| calc_residual | waste_tape;waste_carton;treat_tape;treat_carton;partial_tape;partial_carton | 每个独立载体流保留毛输出 D、真实退回 kg、独立接收方入场 R，以及唯一原始处理前份额的完整处理 U。物理保管闭合：predicted_close=open+generated+physical_returns+measured_same_retained_portion_state_change-dispatched-confirmed_missing；residual=独立实测 observed_close-predicted_close，正为盘盈、负为短缺，绝非虚构转移/排放。拆分/合并须有称量份额 ID、状态和当前物理所有者；退回子集须有独立同状态质量及原始 ID。废物 D/Q 与最终处理 U/Q 是不同门，可以处于不同期间。完整最终处理来源：V_full=V_source_full*B_full/D_full*(U_target/U_all)，原生 B/D 独立，全部来源唯一完整处理 U_all 采用原始处理前 kg 基准。仅 R 不等于 U。退回不得再次计 W/报废或自动抵扣。保留不同的原始 W/I 及请求历史。 B_full 是任何目标份额之前、独立实测的完整评价来源组规模：其声明评价成员/开始批组中全部所有者的唯一完整处理原始处理前 kg 之和，含迟到完成历史。U_all 是在准确相同原始状态/门界上独立对账的同一评价全所有者完整份额总量；核对 B_full 与 U_all，不得从目标数据假定相等。D_full 是原始原生来源期间全部成员独立观测的完整处理前 kg，与原始 V_source_full 对应。分别声明原生及评价期间/成员，先采用完整来源 V_source_full*B_full/D_full，再乘 U_target/U_all 一次。B_full 绝非已归属目标的 U_target。物理 D_carton kg 与原生 D_native_carton 完整箱 Count 是不同变量。 各流 x 的 D_x=sum 归属当前物理所有者的实际原始发运 kg；U_x=sum 独立匹配的 U_target 原始处理前 kg。胶带与运输箱始终分流。不得以当前湿载体 kg 推断原始完整胶带/芯/一次包装来源数或原始完整运输箱来源数。每个唯一原始来源份额仅有一个互斥当前责任状态；同基准原始分配总和等于原始来源规模，独立于湿态保管闭合。U 必须采用下述独立冻结的同状态原始处理前 kg；保管状态改变仅采用下述同一保留份额的独立重称，不得采用库存余额。缺少所需原始质量/历史时数据集不完整。 纳入的 U 方法是在接收方准备之后、首次进入最终处理之前的门，以独立称量冻结每个唯一份额的 kg/状态，匹配原生最终处理来源状态。完整处理状态随整个原始份额追踪至全部下游终端阶段；未完成份额仍为部分处理，即使后续湿质量不同。进入后拆分不得创造新原始 U，除非该子份额在进入前已有独立的同门原始质量测量；否则完成状态未解决。物理保管载体台账的状态改变，是同一保留份额在无中间转移时的独立前后称量有符号差，须记录不确定度及真实原因；该差不识别任何物质或排放。不接受通用未测的湿质量到原始状态换算。 | carrier_ID;portion_ID;owner_ID;open;generated;physical_returns;state_change;dispatched;confirmed_missing;observed_close;R;U_target;U_all;V_source_full;B_full;D_full;cp_residual;Q;cp_sales | D_tape;D_carton;U_tape;U_carton;V_full;residual |  |
| calc_partial | partial_tape;partial_carton | 固定部分处理方法为直接专属来源细分，不采用质量时间分配。每个已耗接收前/部分阶段均具有原始 request_ID、line_ID、起止及完整状态转换边界；h_j=(end_j-start_j)/3600，使用经同步验证的时钟，不得有缺口、重叠或隐藏待机。每区间仅一个专属原始所有者；共享或未观察处理线区间使本方法不完整。恢复 V_partial_j=V_source_partial_j*B_partial_j/D_partial_j 后按原始所有者求和，不再乘 U 份额；B 是实际专属已耗 h，D 是相同部分阶段独立的全部原生 h。U=0 或发运 D=0 时仍保留实际准备/等候/失败作业。准确阶段登记仅排除一次运输及完整 U 阶段。后续完成时替换同一原始阶段/来源/所有者历史及既往 Q 版本；不得把已耗部分资源再次包含于完整来源。 H_partial_x=sum 归属于流 x 实际原始所有者的专属已耗 h_j；环境向量仍为各阶段恢复原生向量之和，不得再次乘 h。 | request_ID;line_ID;start_j;end_j;state_j;V_source_partial_j;B_partial_j;D_partial_j;cp_residual;Q;cp_sales | H_partial_tape;H_partial_carton;V_partial |  |
| calc_storage | retail_service;asset_logger | 逐实际配置g采集适用厂家、批次和地区说明版本、货架期时长或到期日、控制起算事件、温度上下限和湿度上下限及严格或含等号比较符；仅执行实际限值，不默认案例的五年、10–27 °C或RH<75%。按有据起算事件及实际日期计算到期，不得从收货重新起算。限值或历史缺失、或其他必需储存条件未经观测均阻断资格。实际说明明确未设的限值须以来源证据记录为not_applicable并不测试该限值；未知绝不当作未设。固定区间资格方法采用独立验证的传感器校准不确定度 u（含空间/滞后效应）、经物理实证的最大变化率 RT 和 RRH，以及验证允许的最大采样间隔 G。相邻带时间戳端点 dt<=G 时：Tlo=min(Ti,Ti1)-uT-RT*dt；Thi=max(Ti,Ti1)+uT+RT*dt；RHhi=max(RHi,RHi1)+uRH+RRH*dt；RHlo=min(RHi,RHi1)-uRH-RRH*dt。两端点及全空间最不利区间包络均须满足真实来源限值。缺口、缺失端点、未经验证的变率/滞后/空间覆盖或未知收货前历史均不合格，不得通过插值/平均/宽限获得验收。校准/参考/计时器实际资源按阶段所有权归 cp_assets/原生服务来源及电力。厂家应用温度/电压及平均性质不是零售计量容差。 dt=(timestamp_i1-timestamp_i)，单位为两个相邻不可变实测时间戳之间的真实秒数，不是标称采样频次；保留其间每个事件或缺口。 | manufacture_date;lot_ID;regional_revision;Ti;Ti1;RHi;RHi1;dt;uT;uRH;RT;RRH;G;cp_sales;cp_assets;timestamp_i;timestamp_i1 | storage_qualification | 3m-emea-super33-tds |
| calc_native_service_extent | climate;network;cleaning;bookkeeping;payment;ereceipt;sanitary;payment_pending;ereceipt_pending | 对每个来源组 s，在选择目标前固定原生来源期间 [native_start,native_end)、准确成员/配置/阶段及原始完整组 V_source_s。D_s 是以下独立的原始原生观测汇总。B_s 是在 [evaluation_start,evaluation_end) 内、任何目标分配之前包含全部受益者的独立实测完整评价来源组规模；绝非已归属目标的规模。仅在独立观察的范围/期间真实一致时，B 和 D 才可能相同。小时服务先恢复未分配完整组 V_source_s*B_s/D_s，再采用 owner share=归属目标 h/B_s；A_target 为该独立归属 h。计数服务 B_s=N_all_evaluation，D_s=N_all_native；先恢复 V_source_s*B_s/D_s，再乘 N_target_evaluation/N_all_evaluation 一次。正规模不得从缺失/非正 D 恢复。准确时钟/计数算法如下：climate 的 D 在整个来源期间对原生成员中每个实际接通空调设备的 (end-start)/3600 求和；已投运的接通服务时钟包含停机、停电、预留维护及闭店时段，至真实永久断开。温控目标 h 先采用实际评价接通设备 h，再乘固定同区间地面暴露份额。WAN 的 D 对每个已配置来源端点的实际服务连接 h 求和，使用真实连接/断开及中断边界，不用流量；每个端点是一个真实合同网络分界配置。评价目标端点所有权沿用同一实际 POS 端点/设备预留映射，包含失败/闲置所有者，不再乘另一地面份额。清洁及记账的 D 对每个实体人员真实互斥原生专属作业请求区间求和，包含出行、准备、中断、等候、失败/部分作业及收尾；绝不采用已清洁面积、成功作业数，也不把团队 h 当人 h。从首项实际消耗作业资源开始，至最后实际消耗收尾结束；未解决缺口/人员并行重叠即不完整。支付/收据的 D 对原生开始批组内每个唯一原始供应方确认 BEGIN 转换计一次，包含全部拒绝/失败/部分尝试；同一原始请求中的状态更新及重试不增加计数，真实新开始请求才新增。后续全部资源及状态历史关联原始批组，修订时替换旧向量/所有者。未执行容量的 D 汇总无 BEGIN 事件的 PREPARE/WAIT/INTERRUPTED 区间实际专属已耗供应方实体容量 h，覆盖全部受益者及零事件请求；未来预订没有已耗区间。按 allocation_provider_common_clock 保留准确互斥原生公用时钟阶段划分。卫生设施 D 对原生设施成员/开始期间中每个真实单人进入至离开会话计数，包含非员工；真实再次进入新建会话，状态更正不新增。目标会话关联真实 accessor person_ID 与真实原始 shift_ID；以同一实体班次内独立实测目标 person-h/全部 person-h，将其原始所有者分配一次。N_target 为这些会话所有者份额之和，N_all 保留全部会话；访客不得借用员工班次。每个 D 均采用原始不可变 ledger_ID/record_ID、真实端点/事件 ID、全部成员总量及原始来源期间；评价 B 使用自身独立记录的完整组成员/期间。这些是固定的前瞻采集算法，并不声称已经持有合格供应方或来源。 | service_ID;native_start;native_end;evaluation_start;evaluation_end;native_member_ID;evaluation_member_ID;native_ledger_ID;native_record_ID;evaluation_ledger_ID;evaluation_record_ID;device_ID;endpoint_ID;person_ID;request_ID;event_status;session_ID;accessor_ID;shift_ID;start;end;owner_share_s;V_source_s;B_s;D_s;N_target_s;N_all_s;cp_services | native_D;full_group_B;service_owner_share |  |


### 数据质量要求


| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| quality_identity | all inventory rows | 每张未绑定卡均须就该准确对象和角色取得官方直读的状态/类型/名称/属性/单位/介质匹配，保留响应/哈希并核供应方/原生来源适配；数量属性支持不绑定任何产品/服务。仅交流电身份已有历史验证，位于使用点且未特指供应方/电压。真实来源身份、场址、数量、原生 LCI、合格计量及科学适用性仍是完成要求，不得伪造数据。 | 原始采集/来源及两语完整投影审读 |
| quality_completeness | all inventory rows | 记录真实测量不确定度、校准、期间/配置覆盖及全所有者闭合。身份/数量缺失、余额未解决、储存历史不合格、来源阶段缺口、缺少原生 D、寿命/来源历史不完整或原始责任未结清均使前景数据集不完整。不得虚构默认重量、寿命、来源向量、数值 QA 容差或零。 | 原始采集/来源及两语完整投影审读 |
| quality_projection | all inventory rows | 每项来源义务均须位于受支持的规则/协议/卡字段。独立比较两语完整解析结果：身份、边界、方向/类型、单位、公式 Inputs、所有权、例外/否定及来源。候选方法/已对齐翻译不代表科学、现场、身份或发布批准。 | 原始采集/来源及两语完整投影审读 |


## 9. 校验规则


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_reference | retail_service | 要求参考流为 1 Item(s) 增量服务及最终有效原件的独立 Q；按 calc_sales 审查各事件类别和迟到替换、S/F/T/O 责任及 Q=0 行为。 |  |
| validate_sources | all inventory rows | 逐项检查各实例 f 及 f*V 求和、同单位完整寿命历史、准确阶段所有权、来源 V*B/D 恢复、独立原生 D 及全所有者驱动闭合；禁止重复组成/去向/分配乘数。 |  |
| validate_residual | waste_tape;waste_carton;treat_tape;treat_carton;partial_tape;partial_carton | 核对独立 D/退回/R/U、原始实测份额、发运与完整处理的差异及来源 W/I 连续性；U=0 时仍保留专属部分/接收前资源，不新增抵扣或重复报废。对账物理有符号余额，不虚构环境交换。 |  |
| validate_admission | retail_service | 必须有真实批次/地域产品说明适配、calc_storage 的完整储存资格及实际零售渠道/顾客用途证据。厂家页面不证明门店库存、销售、实测质量、现场资格、科学审查或绑定。缺少真实供应方/来源/身份时，候选数据保持不完整。 | 3m-uk-super33-product;3m-emea-super33-tds;3m-us-super33-tds |


## 10. 发布数据集画像


| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 同地域/批次/配置、相同柜台路线与资格条件下的增量零售建模 |
| excluded_use | 完整胶带生产/使用 LCA、整个分类覆盖、未经验证的门店或批发/网售代理、科学批准声明 |
| required_metadata | 原始批组及 Q、场址期间、地域版本、顾客渠道、全来源 V/B/D、全所有者/阶段/资产历史、完整储存史、原始份额谱系及身份状态 |
| required_quality_disclosure | 实际不确定度、计量/校准、来源覆盖、未结余额和身份/科学/现场缺口、预期寿命与终端源不确定性 |
| update_trigger | 任何迟到退回/撤销/再售/遗失、源或独立 D 更正、寿命/资产变化、最终处理或地域/标签修订均替换原始历史及旧 Q 派生版本 |


## 11. 数据源


| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-62299 | official_guidance | UNSD CPC 3.0, subclass 62299, explanatory note: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62299 | 正式原文列举 3692 塑料自粘带材；仅支持分类子范围，不证明零售现场。 |
| 3m-uk-super33-product | handbook | 3M United Kingdom, Scotch Vinyl Electrical Tape Super 33+, Black, 19 mm x 20 m, T33P/7000042541: https://www.3m.co.uk/3M/en_GB/p/d/v000084936/ | 厂家真实身份和标称配置；非实际库存、卷质量、配方或交易证据。 |
| 3m-emea-super33-tds | handbook | 3M EMEA, Scotch Super33+ Technical datasheet AABBCC04038_NER03, issue 10.09.2020 supersedes21.01.2020, copyright2022: https://multimedia.3m.com/mws/media/2145167O?fn=EMD_EMEA_3M-Scotch-Vinyl-Electrical-Tape-Super-33-_TDS_AABBCC04038_NER03_R1.pdf | PVC/共聚物背材与橡胶压敏胶、标称配置、制造日起有条件五年货架期及储存条件；平均试验性质并非规格，不能推出 LCI。 |
| 3m-us-super33-tds | handbook | 3M, Scotch Super33+ Vinyl Electrical Tape Data Sheet, June2022 RevH: https://multimedia.3m.com/mws/media/104792O/scotch-super-33-vinyl-electrical-tape-pdf-27-3kb.pdf?fn=Super_33Plus_Data_Sheet.pdf | 地域对照与职业用途警告；不作英国普遍法规或现场资格判断。 |
