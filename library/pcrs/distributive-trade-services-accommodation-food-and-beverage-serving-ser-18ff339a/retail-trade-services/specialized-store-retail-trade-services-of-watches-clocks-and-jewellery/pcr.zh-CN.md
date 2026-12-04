---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-watches-clocks-and-jewellery
status: candidate
content_maturity: authored_methodology
translation_status: aligned
language: zh-CN
sync_with: pcr.en-US.md
---

# 全新原盒钢表链自动机械腕表实体专门柜台零售


## 1. 范围与适用性

本候选方法覆盖全新完整盒装钢壳/钢表链、实际表镜及显示配置的自动机械腕表，实体专门柜台零售，适用受支持的b_route及class_scope规则。实际机芯/手动上弦特征、盘色、壳尺寸、表扣、地区后缀/版本、完整材料/包装和来源向量为g字段，不设精工/SRPE53/4R36/蓝盘/英国门槛。一完整未改动原表/表链/包装为一项参考，仅可记录开合盒作外观确认，不移部件、开表壳、上弦/测试/试戴、调尺寸/拆链或雕刻，排除石英/太阳能/电池路线。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-watches-clocks-and-jewellery |
| classification_refs | CPC3.0 62254，narrower；组484 腕表子集，不覆盖组382 珠宝 |
| covered_products | 全新完整盒装钢壳/钢表链、实际表镜及显示配置的自动机械腕表，实体专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 钟/珠宝/石英/太阳能/电池/替换带/二手；批发/电商/配送；调尺寸/拆链/雕刻/开表壳/上弦/测试/试戴/演示；新增零售袋/纸收据 |
| representative_product | 制造商面向英国市场网页展示的 Seiko SRPE53 配置，4R36 自动机械、蓝盘、原配表链及完整原装零售包；实际后缀/物料清单以原始供方固定；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 零售商从供应方收货、保留未改动盒装库存、外观检查、专门店柜台结算及实物交接；退货和终端责任 |
| market_state | 完整新原装零售单元；允许未移除部件的原盒开合；不等同使用/改动商品 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一件原装盒装 钢表链自动机械腕表的专门店柜台零售服务 |
| 数量要求 | 一件完整原装包的一次最终有效验收服务 |
| 性能要求 | 满足 b_route 的正确原装配置/物料清单、有效验收及责任追溯 |
| 使用寿命或周期 | 原始收货群至声明验收/退货截止，并保留后续更正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一件原装盒装 钢表链自动机械腕表的专门店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际地区型号后缀及原厂批次; 完整腕表/表链/表扣/链节/附件/包装物料清单; 实际合金、面层/镀层及部件材质证据; 专门实体门店及柜台交易证据; 原始库存及唯一移动编号; 最终有效验收及退货/撤销截止; 未改动、未调尺寸、未测试的库存状态，无主动演示/试戴或常设展示样品; 事先固定同质池及零销售期间; 证明没有为本池服务的供暖/制冷/外购热/燃烧/制冷剂/备用燃料设备以及无云端服务的完整证据; 原生提供方范围、单位和分母; 实际供方/接收方全阶段来源责任; 不确定性、缺口及全历史更正版本; configuration_scope实际类别参数；配置g/BOM/来源版本 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 仅计服务原装包；Q 不是商品 kg、库存、累计尝试、工时或腕表标称寿命。全部最终卡均按参考流；c_events 和 c_aggregate 固定一次分母。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商实物收到完整原装供应包 |
| starting_condition_role | 保管入口；成功商品制造在增量服务外，失败原装包 W/I 纳入 |
| product_classification_scope | 较窄的专门实体店未改动自动机械腕表服务 |
| recursive_input_rule | 不递归输入零售服务；failed_original 来源当量仍纳入，收货保管为原始核对 |
| upstream_dataset_requirement | 实际完整供应方原始 W 及独立自身原生入场 I；c_original 和 b_packages |
| disclosure | 实际场所/批次/物料清单、交接点、每个原生范围/分母、全部边界规则下的历史和不确定性 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_route | 所有清单行 | 准入实际实体专门柜台选购、无现金银行卡结算、顾客现场交付的全新完整未改动原盒钢壳/钢表链实际表镜及显示配置自动机械腕表。核验实际供应机芯/结构/材料/完整包装、盘色/外观、地区批次/版本、原库存/包装ID及分店证据。品牌/型号/机芯/盘色/后缀/尺寸为实际g参数。厂家精品店仅证明渠道案例，不证明研究库存、运行历史或全期b_power_route设备不存在。排除批发/电商/送货、钟/珠宝/石英/太阳能/电池/替换带/二手、现场调尺寸/拆链/雕刻/开表壳/上弦/测试/试戴/主动演示/永久展示及新增零售袋/纸收据；核验全池缺席，发生须先评审明确扩展。允许记录开合盒作外观确认且不移任何部件，不自动成为废物或失败。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc62254; seiko-srpe53; seiko-london |
| b_function | retail_service; failed_original; original_inbound; supplier_return | 一次最终有效柜台服务对应一件完整未改动同g原装钢壳钢链实际表镜及显示配置自动机械腕表，含原配链节附件及完整包装。采集前冻结实际pool_ID及版本、同质g、收货群和截止，保留全部失败闭店零销售区间及原历史迟到修正。记录开合盒仅可作外观确认，禁止移部件、开表壳、上弦、测试、试戴、调尺寸、拆链或雕刻。其他准入厂家型号采用自身实际机芯材料地区包装来源证据，执行相同固定方法；部件数或标称佩戴寿命均不增加服务Q。 |  |
| class_scope | all inventory rows | 可复用类别：全新完整盒装钢壳/钢表链、实际表镜及显示配置的自动机械腕表，实体专门柜台零售。实际机芯/手动上弦特征、盘色、壳尺寸、表扣、地区后缀/版本、完整材料/包装和来源向量为g字段，不设精工/SRPE53/4R36/蓝盘/英国门槛。一完整未改动原表/表链/包装为一项参考，仅可记录开合盒作外观确认，不移部件、开表壳、上弦/测试/试戴、调尺寸/拆链或雕刻，排除石英/太阳能/电池路线。 采集前按厂家型号及制造场址路线、实际机芯及自动手动上弦能力、钢壳钢链合金镀层、实际表镜及显示结构、盘色外观、表扣及装配备用链节数、销售地区供应标识批次版本和完整原配附件包装BOM固定同质配置g。具备手动上弦特征不允许给待售库存上弦。机芯材料地区包装版本不同则分别保留自身W/I及原生提供方向量；精工尺寸标称质量24轴承数或来源强度均非默认值。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc62254; seiko-srpe53; seiko-london |
| configuration_scope | all inventory rows | 将表镜材料和显示功能；保留钢壳钢链自动机械腕表类别作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| b_gates | 所有清单行 | 起点是上游入场运输之后的零售商实物收货；终点包括最终有效客户验收，以及全部关联退货、失败尝试、损失、来源责任及终端义务。完整原装包仅建立一个 original_ID；开盒/合盒、退货和再售均不产生新的原始制造。排除顾客出行/使用以及个人饮食/通勤。零售工作所需卫生设施使用由 sanitary_access 纳入，与表面清洁分开。柜台销售不能证明后续佩戴寿命。 |  |
| b_power_route | 所有清单行 | 准入设施用电网交流电提供零售照明、通风风扇、结账、通信及闭路监控。准入要求整个期间全部服务区域及营业/闭店/闲置/维护时段的直接、共享、房东、租赁、临时和备用记录，证明没有为此池服务的供暖、制冷、外购热、燃烧、制冷剂设备或备用燃料供应。仅电力覆盖不能代表未知暖通系统。保留全部必要具名本地设备的用电；远端提供方能源/资本保留在提供方向量内。设备证据未知会阻止该路线准入，不能把公用工程归零。 |  |
| b_packages | 所有清单行 | 每个完整资产或有界服务必须是一个真实原始实物/系统或原始合同，具有实际型号/物料清单、原生单位 D、执行和预留阶段、生命周期边界及证据。合同名称不代表已有提供方。完整来源与部件组装互斥：如组装，先用每个同一对象事件自身的实际活动量*B/D 还原，再合计相容交换；不得把维护运输或终端事件再次除以制造对象数。保留来源编号并证明阶段严格不重叠。未知供应商、数量或匹配背景仍是固定方法下的强制采集缺口。 |  |
| b_completion | 所有清单行 | 执行 c_events 至 c_aggregate 及关联协议。穷尽证据证明不存在时，仅省略不存在的条件来源及其未定义共享比值；是否发生未知则不完整。直接测量且无共享来源时省略不存在的共享比值；正共享来源要求指定的、完整已知有限且为正的全受益方分母。实际计算处原生 D、资产寿命 L/最终暴露量 E 和最终 Q 均必须为正。零销售期间必须事先保留在同配置池中；Q=0 的池仍不可归一化。实际超出范围的材质或状态变化必须先补具名状态卡、协议和双语规则，才能达到完整，不能使用通用选择卡。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| custody | 原装包保管与验收服务 | required | 纳入实际必要来源；仅穷尽证据证明不存在时省略条件来源；未知则不完整 | 原装包保管与验收服务 | 每参考流，一次验收服务 |
| operation | 本地零售运行 | required | 纳入实际必要来源；仅穷尽证据证明不存在时省略条件来源；未知则不完整 | 本地零售运行 | 每参考流，一次验收服务 |
| transport | 未含于其他来源的零售及逆向道路阶段 | required | 纳入实际必要来源；仅穷尽证据证明不存在时省略条件来源；未知则不完整 | 未含于其他来源的零售及逆向道路阶段 | 每参考流，一次验收服务 |
| support | 有界清洁、检验、管理及卫生设施服务 | required | 纳入实际必要来源；仅穷尽证据证明不存在时省略条件来源；未知则不完整 | 有界清洁、检验、管理及卫生设施服务 | 每参考流，一次验收服务 |
| digital | 远端连接及支付授权 | required | 纳入实际必要来源；仅穷尽证据证明不存在时省略条件来源；未知则不完整 | 远端连接及支付授权 | 每参考流，一次验收服务 |
| capital | 实际完整本地实物资产 | required | 纳入实际必要来源；仅穷尽证据证明不存在时省略条件来源；未知则不完整 | 实际完整本地实物资产 | 每参考流，一次验收服务 |
| treatment | 实际终端处理阶段 | required | 纳入实际必要来源；仅穷尽证据证明不存在时省略条件来源；未知则不完整 | 实际终端处理阶段 | 每参考流，一次验收服务 |

### 过程： 原装包保管与验收服务 (`custody`)

#### 输入

##### 产品流

###### 归属零售失败的完整原装 钢表链自动机械腕表 原厂零售包 (`failed_original`)

一件完整未改动原装腕表、表链及原装附件/包装物料清单；这是制造来源当量输入，不是全部收货，也不是纯不锈钢质量。执行 c_original 和 a_goods。

- 选定流: 归属零售失败的完整原装 钢表链自动机械腕表 原厂零售包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_custody`
- 来源: seiko-srpe53

###### 失败钢壳钢表链自动机械腕表零售包的完整原装包上游入场运输搬运服务 (`original_inbound`)

供应方发出至零售商收货两 交接点 间可数的完整原装包交接服务；先按各实际运输/搬运阶段自身原生活动量及分母还原，再关联 I_F/N_F。件数不能代替 tkm，也不能重复 W 已含入场阶段。

- 选定流: 失败钢壳钢表链自动机械腕表零售包的完整原装包上游入场运输搬运服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_custody`

#### 输出

##### 产品流

###### 一件原装盒装 钢表链自动机械腕表的专门店柜台零售服务 (`retail_service`)

被验收的增量专门店零售服务：截止时一件具有最终有效验收的原装包；仅有未扣退回的累计实物交接或财务分录不能证明。

- 选定流: 一件原装盒装 钢表链自动机械腕表的专门店柜台零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_custody`

###### 实物退还供应方的完整未改动钢壳钢表链自动机械腕表原装零售包 (`supplier_return`)

仅计实际完整同物料清单退回事件，包括全部原装部件仍保留的开盒/合盒包。它是保管辅助输出，无避免制造信用；背景接收责任独立。

- 选定流: 实物退还供应方的完整未改动钢壳钢表链自动机械腕表原装零售包
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_supplier_out/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_custody`

##### 废物流

###### 丢弃的完整钢壳钢表链自动机械腕表原装腕表及零售包装载体 (`waste_watch`)

具有实际丢弃证据且接收方签认组成/状态的完整载体，包括腕表、表链、原装附件和包装。称量实际净载体；不得把整表写成黄金，也不推断有电池。

- 选定流: 丢弃的完整钢壳钢表链自动机械腕表原装腕表及零售包装载体
- 流属性/单位: 质量 / kg
- 数量规则: H_dispatch/Q kg
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_custody`

### 过程： 本地零售运行 (`operation`)

#### 输入

##### 产品流

###### 电力，交流电 (`store_ac`)

实际零售回路使用点交流电，包括照明/风扇、结账/用户端/闭路监控；仍须采集实际电表/来源时段及供应组合。执行 c_power。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: q_MJ_h/Q MJ
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_operation`

### 过程： 未含于其他来源的零售及逆向道路阶段 (`transport`)

#### 输入

##### 产品流

###### 载货道路货运服务 (`road_loaded`)

仅计实际未含于其他来源的收货后零售/逆向道路阶段；c_transport 固定载货、空驶、怠速及全部剩余责任层。原始入场、资产、工作和处理阶段先进入各自来源分子，不进入这些独立行。

- 选定流: 载货道路货运服务
- 流属性/单位: 运输活动 / t*km
- 数量规则: road_loaded_raw/Q t*km
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_transport`

###### 道路车辆空驶服务 (`road_empty`)

仅计实际未含于其他来源的收货后零售/逆向道路阶段；c_transport 固定载货、空驶、怠速及全部剩余责任层。原始入场、资产、工作和处理阶段先进入各自来源分子，不进入这些独立行。

- 选定流: 道路车辆空驶服务
- 流属性/单位: 车辆距离 / vehicle*km
- 数量规则: road_empty_raw/Q vehicle*km
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_transport`

###### 道路车辆有动力静止怠速服务 (`road_idle`)

仅计实际未含于其他来源的收货后零售/逆向道路阶段；c_transport 固定载货、空驶、怠速及全部剩余责任层。原始入场、资产、工作和处理阶段先进入各自来源分子，不进入这些独立行。

- 选定流: 道路车辆有动力静止怠速服务
- 流属性/单位: 车辆时间 / vehicle*h
- 数量规则: road_idle_raw/Q vehicle*h
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_transport`

### 过程： 有界清洁、检验、管理及卫生设施服务 (`support`)

#### 输入

##### 产品流

###### 完整预订表面清洁服务 (`cleaning_job`)

原始预订预留表面面积，不是成功清洁面积；完整实际工具、配方、容器、水、湿载体、洗涤、出行及终端范围须有原始合同证据。

- 选定流: 完整预订表面清洁服务
- 流属性/单位: 面积 / m2
- 数量规则: q_cleaning_job_h/Q m2
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_support`

###### 完整原始申请腕表包装质量检验工作 (`qa_job`)

一次实际原始申请/预留工作，覆盖实际执行、失败及取消阶段；常规本地外观检查留在运行中，合同专业检验资源留在此处。

- 选定流: 完整原始申请腕表包装质量检验工作
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_qa_job_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_support`

###### 完整原始零售管理工作 (`admin_job`)

一次实际记账或零售管理申请/预留，具有全部实际阶段及来源范围；重复阶段不是另一原始工作。

- 选定流: 完整原始零售管理工作
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_admin_job_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_support`

###### 完整零售工作卫生设施使用机会 (`sanitary_access`)

一次实际原始 STAFF 完整班次或 VISITOR 完整现场访问使用机会，具有使用者、用途及时间戳；包含经证明的水、皂、纸、废液、固定设施及来源生命周期阶段；与表面清洁分开。

- 选定流: 完整零售工作卫生设施使用机会
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_sanitary_access_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_support`

### 过程： 远端连接及支付授权 (`digital`)

#### 输入

##### 产品流

###### 远端互联网连接服务 (`network_access`)

远端网络接入实际原生连接小时；按确切阶段排除独立覆盖的本地用户端设备和用电，保留远端提供方阶段。

- 选定流: 远端互联网连接服务
- 流属性/单位: 时间 / h
- 数量规则: q_network_h/Q h
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`

###### 远端银行卡支付授权尝试服务 (`payment_authorization`)

一次唯一实际网关/收单授权尝试，含失败授权；共享购物篮来源行处理份额合计为一。这项服务不是本地终端资产。

- 选定流: 远端银行卡支付授权尝试服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_payment_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_digital`

### 过程： 实际完整本地实物资产 (`capital`)

#### 输入

##### 产品流

###### 完整零售建筑外壳及固定设施生命周期 (`building_asset`)

一个实际建筑包，包括地板、固定布线、照明及通风风扇；排除可移动资产和禁止设备。以净水平地板面积*时间划分其单一物理时间线。

- 选定流: 完整零售建筑外壳及固定设施生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_building_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整腕表展柜生命周期 (`cabinet_asset`)

一个实际展柜，包括全部搁板、玻璃、锁和面层；各层可用水平搁板面积合计划分物理小时。它存放销售库存，不含常设展示腕表。

- 选定流: 完整腕表展柜生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_cabinet_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整零售服务柜台生命周期 (`counter_asset`)

一个实际柜台，含固定台面及结构件，排除独立计算机/支付设备；实际可用水平顶面预留划分小时。

- 选定流: 完整零售服务柜台生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_counter_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整零售人员座椅生命周期 (`chair_asset`)

一个实际座位及其完整部件；预留座位时间（包括失败/闲置工作预留）划分小时。

- 选定流: 完整零售人员座椅生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_chair_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整零售结账工作站生命周期 (`computer_asset`)

一个实际工作站，含配套屏幕、扫描器及输入设备；物理设备小时按预留处理时间仅划分一次，该路线不含纸质收据打印机。

- 选定流: 完整零售结账工作站生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_computer_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整本地支付终端生命周期 (`terminal_asset`)

一台实际终端，含集成显示/读卡器及电源附件；远端授权分开，运行用电排除此生命周期来源。

- 选定流: 完整本地支付终端生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_terminal_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整本地互联网用户端设备生命周期 (`router_asset`)

一台实际路由器/用户端设备，含配套电源/网络部件；预留端点时间仅划分同一物理时段一次。

- 选定流: 完整本地互联网用户端设备生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_router_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整集成本地闭路监控系统生命周期 (`cctv_asset`)

一个实际安装的摄像机/录像机/存储/布线系统，具有确切对象集合物料清单且无云端部件；冻结视场并集划分一条系统时间线，不能为每台摄像机或存储通道新增设备小时。

- 选定流: 完整集成本地闭路监控系统生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_cctv_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`

###### 完整经校准零售载体称量秤生命周期 (`weighing_scale_asset`)

一套实际常规发运及暂存盘点载体秤，含秤台传感器显示器和电源部件；校准维护及真实全历史来源进入c_assets。提供方所有秤仅在匹配提供方来源中计量，并须确切重叠证明。

- 选定流: 完整经校准零售载体称量秤生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_weighing_scale_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源:

###### 完整经校准零售几何测量卷尺生命周期 (`geometry_tape_asset`)

一件实际实物卷尺含完整尺带盒锁BOM，用于常规地面展柜搁板柜台或货舱测绘；实测可用几何不得来自标称腕表包装尺寸。对这一单一设备时间线应用c_assets。

- 选定流: 完整经校准零售几何测量卷尺生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_geometry_tape_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源:

###### 完整便携交流功率计生命周期 (`power_meter_asset`)

仅在准入功率记录模式实际使用便携电表记录仪时纳入，含完整传感显示电源BOM及校准来源历史。安装电表仅在经核实建筑或实际提供方来源中计一次，不另计电表制造。实际存在该本地实物时应用c_assets。

- 选定流: 完整便携交流功率计生命周期
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: f_power_meter_asset_h/Q Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_capital`
- 来源:

### 过程： 实际终端处理阶段 (`treatment`)

#### 输入

##### 产品流

###### 丢弃完整钢壳钢表链自动机械腕表原装包载体的完整处理服务 (`full_treatment`)

仅计匹配完整载体实际完整处理完成的唯一原始处理前入场部分；接收或全部出场本身不等同完整处理。

- 选定流: 丢弃完整钢壳钢表链自动机械腕表原装包载体的完整处理服务
- 流属性/单位: 质量 / kg
- 数量规则: U_h/Q kg
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`

###### 丢弃完整钢壳钢表链自动机械腕表原装包载体的实际局部处理及操作资源服务 (`partial_treatment`)

未完成、失败、拒收或操作阶段的实际资源小时，匹配自身来源范围及部分停留量驱动；不假定完整处理成功向量。

- 选定流: 丢弃完整钢壳钢表链自动机械腕表原装包载体的实际局部处理及操作资源服务
- 流属性/单位: 时间 / h
- 数量规则: q_partial_h/Q h
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_treatment`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_goods | failed_original; original_inbound | 每个完整原装包保留当前互斥 S/F/T/O：最终有效客户服务、确认的零售失败/损失/丢弃、已转移来源责任、或未决责任。增量 RETAIL 排除 S 的 W 和 I；下游 GOODS 可以仅添加一次 S。F 进入 failed_original 和 original_inbound。T 保留具名接收方及原始 W/I，不是避免生产信用；O 向后结转。隔离不撤销有效验收。仅凭实际证据撤销验收，包括无实物移动撤销；纯财务退款不撤销验收。原厂包装保留在 W 内，不得再次独立计算盒子负荷。 |  |
| a_physical | retail_service; supplier_return; waste_watch | 最终有效 Q 与未扣退回的累计实物移动 (original_ID,event_ID)、商品件数、暂存废物 kg 及当前外部保管库存分开。完整未改动退供方的保管交接是无生产信用的辅助 Product 输出；只有实际丢弃决定及载体才成为 Waste。失败后仍在外部持有的对象必须有具名接收方/状态/责任，不得虚构为零售商废物。报废仅计一次商品转暂存废物；后续出场仅记入暂存废物 kg。确认缺失件数和 kg 是独立观察事实，不能由有符号闭合残差替代。 |  |
| a_sources | 所有清单行 | 优先采用直接实测细分。保留原始来源范围、原生 B/D、原始全责任方分母、分配层级、剩余层和确切责任方/池/版本。变量标签写着目标不证明已分配。提供方已分配数量从实际已分配量起算，仅跳过有证据已应用的层。阶段特定责任不得再次乘目标比例。比较成分/事件/时间/对象/阶段，而不只是提供方编号。迟来退货或来源/资产修订必须以差额替换所有受影响历史原始分子以及 Q/去向，不得把旧资源转给当前销售。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | custody | retail_service; failed_original; original_inbound; supplier_return; waste_watch | 原装包、验收及实物台账 | pool_ID; pool_version; receiving_cohort_rule; configuration_g; manufacturer_model; manufacturing_site; manufacturing_route; actual_calibre; winding_feature; day_date_display; steel_case_bracelet_evidence; actual_crystal_evidence; dial_finish; supplier_identifier; kit_revision; exterior_check_event_ID; box_open_reclose_state; original_ID; regional_label; factory_lot; object_BOM; fitted_link_count; spare_link_count; package_components; supplier_source_ID; B_W_o; D_W_o; actual_native_activity_o_k; B_I_k; D_I_k; I_o; state_owner; acceptance_valid; acceptance_event_date; revocation_evidence; financial_only_change; event_ID; movement_class; event_time; sender; receiver; physical_state; N_F; C_open; N_receipt; N_internal_in; N_customer_return; N_supplier_return_back; N_customer_out; N_supplier_out; N_internal_out; N_condemn; N_missing; C_observed; independent_stock_count_time; independent_counter_ID; stock_count_evidence; H_open; G_condemn; H_return; H_dispatch; H_sample; H_missing; H_observed; portion_ID; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; start_time; end_time; event_free_proof; scale_clock_calibration; receiver_scope; cutoff; raw_core_x; B_m_x; z_m_x; D_m; stage_ID; source_mode | 采集前冻结实际同质池收货群及版本，取得同型号同地区供应商原始机芯能力、钢合金镀层、实际表镜材料及显示、表扣链节和完整附件包装证据；逐次记录仅外观开合盒，不移部件。在收货/柜台/供方/废物交接点穷尽清点每个实际原装包及唯一移动对，留存供应方完整腕表/表链/表扣/链节/附件/包装物料清单和原始提供方单位/来源范围。独立于库存按有效性记录清点验收原装包。截止时独立按实际original_ID逐件清点实际商品，取得C_observed、盘点时间人员及签字盘点表，不得由移动或验收Q反算。用校准秤在出场及截止时独立称载体毛重与实际称重容器皮重；接收方称重另记。Delta_state=sum((end_gross_kg-end_tare_kg)-(start_gross_kg-start_tare_kg))，仅适用于同一留存部分互不重叠、无事件时段，关联实际时钟/校准。件数与 kg 不可互换。检查整个期间无调尺寸、开表壳、测试、主动演示、试戴及常设展示样品的证据。普通展柜中未改动销售库存的存放仍允许；隔离/开盒状态独立于验收/丢弃。 将这些记录导出的原始分子记为 raw_core_x，保留每个实际模块 B_m_x 或归一化 z_m_x 及其独立原始 D_m、stage_ID 和互斥 source_mode，保留来源/责任方/版本范围。 汇总：c_events 和 c_original；共享台账视图不是另一次测量；仅原始总量，最终除 Q 一次 | Item(s)；kg；时间戳；各底层活动与向量单位；B_m_x/raw_core_x：交换单位；z_m_x：交换单位每原始原生 D_m 单位；D_m：原始原生参考单位 | 每个原装包/事件及截止；每个状态变化时段 | 所有池期间，含闭店/失败/零销售期间及后续更正 | 实际收货/柜台/门店/外部接收方；原始上游来源 交接点 | 每参考流 | 供应方原件、实际标签/物料清单、保管/验收/接收方签认、称重/时钟校准、照片及缺失调查 |
| cp_operation | operation | store_ac | 互斥电表及回路记录 | meter_ID; parent_child_map; register_initial; register_final; reset_record; replacement_record; interval_start; interval_end; mean_W; delta_seconds; E_kWh; E_direct_h; E_active; processing_s_h; all_processing_s; E_idle; reserved_device_s_h; all_reserved_device_s; E_fixed; served_m2h_h; all_served_m2h; all_beneficiary_map; source_ID; excluded_stage_intervals; plant_absence_evidence; raw_core_x; B_m_x; z_m_x; D_m; stage_ID; source_mode | 逐实际独立电表时段读取校准的初末/复位/更换读数，或按经验证采样间隔记录实测平均有功 W 与实际秒及缺口；不得使用额定 W。调查完整池期间全部服务的直接/共享/房东来源及回路。记录全受益方直接用电/实际执行处理用电/预留闲置用电/固定面积用电划分并匹配排除的提供方/来源时段。完整记录禁止设备不存在的证据，不得仅搜索关键词。 将这些记录导出的原始分子记为 raw_core_x，保留每个实际模块 B_m_x 或归一化 z_m_x 及其独立原始 D_m、stage_ID 和互斥 source_mode，保留来源/责任方/版本范围。 汇总：c_power；保留电表原始总量，核对所有相容池分量后除 Q 一次 | kWh；W；s；MJ；m2*h；时间戳；B_m_x/raw_core_x：交换单位；z_m_x：交换单位每原始原生 D_m 单位；D_m：原始原生参考单位 | 每个电表时段及来源/受益方变化；连续按配置采样且记录缺口 | 完整营业/闭店/闲置/维护池 | 全部实际服务场所/共享回路 | 每参考流 | 回路调查、电表/时钟校准、来源日志及附资产记录的房东声明 |
| cp_transport | transport | road_loaded; road_empty; road_idle | 道路行程及阶段来源台账 | trip_ID; segment_ID; consignment_ID; event_ID; owner_ID; source_ID; source_destination; actual_native_activity; attribution_level; applied_layers; owner_map; cargo_kg_j; distance_km_j; idle_seconds_j; reserved_binding_capacity; all_layer_drivers; allowable_payload; measured_tare; cargo_bay_geometry; reservation_time; stage_time; B_native; D_native; included_stage_proof; raw_core_x; B_m_x; z_m_x; D_m; stage_ID; source_mode | 每个载货、空驶及有动力怠速路段保留发出/到达/怠速时间、实测货物及校准路线距离/时钟记录，并有技术载荷/皮重或实测货舱净几何尺寸证明实际约束容量。出发前冻结完整全受益方容量预留，含失败/未使用分配。记录每个来源/托运/事件/责任方层实际已分配范围和数量，以及独立提供方原生参考活动。展开前给各来源分配去向；已含资产/工作/入场/处理记录在此仅为核对视图。 将这些记录导出的原始分子记为 raw_core_x，保留每个实际模块 B_m_x 或归一化 z_m_x 及其独立原始 D_m、stage_ID 和互斥 source_mode，保留来源/责任方/版本范围。 汇总：c_transport；独立保留载货/空驶/怠速原始量，仅独立部分除 Q 一次 | kg；m3；km；s；h；t*km；vehicle*km；vehicle*h；各向量单位；B_m_x/raw_core_x：交换单位；z_m_x：交换单位每原始原生 D_m 单位；D_m：原始原生参考单位 | 每个原始行程/路段/预留/版本 | 所有实际阶段，含失败/空驶/怠速/逆向 | 每段道路实际来源及目的地 | 每参考流 | 承运方原件、预留台账、实测载荷/几何、定位/里程表/时钟校准及来源阶段范围签认 |
| cp_support | support | cleaning_job; qa_job; admin_job; sanitary_access | 原始有界合同及执行/预留阶段记录 | job_ID; card_ID; request_time; reservation_time; actual_stage_ID; D_job; q_job_h; booked_reserved_m2; worked_m2; direct_jobs_h; shared_jobs; processing_s_h; all_purpose_processing_s; accessor_ID; occasion_ID; role_window; window_start_s; window_end_s; window_duration_s; purpose_cells; direct_occasions_h; shared_original_occasions; target_work_purpose_s; purpose_timestamp_map; B_job_all; B_unassigned_job; B_exact_h; native_source_extent; native_B; native_D; exact_extent_proof; source_ID; owner_ID; pool_ID; source_version; applied_layers; full_BOM; composition_state; presence_absence_proof; raw_core_x; B_m_x; z_m_x; D_m; stage_ID; source_mode | 首次实际申请/预留时冻结独立原始全责任方 D 及互斥实际受益方预留。清洁：预订时几何测量实际预留表面，独立记录完成结果。质检/管理：穷尽不同原始申请及全部子阶段；无结果仍保留取消/失败资源。卫生：按 c_jobs 识别实际 STAFF 原始完整班次或 VISITOR 原始完整现场访问，独立记录完整正窗口起止及互斥完整用途单元，保留取消/闲置预留和确切责任阶段。每张不同卡取得完整原始签认合同/阶段向量/物料清单，识别实际配方/容器/水/废液/工具/固定设施及运输/资产/处理范围，不能虚构。确切责任阶段要求独立范围/数量/版本/已应用层证据及完整原始守恒。未知签认完整边界会阻止包完整。本地常规外观人工工作不是另一项外部质检合同。 将这些记录导出的原始分子记为 raw_core_x，保留每个实际模块 B_m_x 或归一化 z_m_x 及其独立原始 D_m、stage_ID 和互斥 source_mode，保留来源/责任方/版本范围。 汇总：c_jobs；q_cleaning_job_h、q_qa_job_h、q_admin_job_h 和 q_sanitary_access_h 是按卡索引的 q_job_h；向量除 Q 一次 | 预订/实际 m2；原始工作/机会 Item(s)；s；各来源活动及交换单位；B_m_x/raw_core_x：交换单位；z_m_x：交换单位每原始原生 D_m 单位；D_m：原始原生参考单位 | 每次预订/申请/机会/阶段及原始来源修订 | 完整工作历史及全部实际预留，含中止/未使用阶段 | 实际门店及完整合同提供方/接收方边界 | 每参考流 | 原始签认范围/物料清单/原生D、几何/时钟校准、全部用途预留及阶段守恒证据 |
| cp_digital | digital | network_access; payment_authorization | 远端连接及授权事件原件 | connection_ID; source_start_s; source_end_s; direct_source_h; shared_source_h; reserved_endpoint_s_h; all_reserved_endpoint_s; D_network; B_network; attempt_ID; direct_attempts_h; shared_attempt_count; measured_line_processing_s_h; all_line_processing_s; D_payment; B_payment; provider_scope; local_remote_exclusion; cloud_absence_proof; source_ID; owner_pool_version; raw_core_x; B_m_x; z_m_x; D_m; stage_ID; source_mode | 用同步起止时钟穷尽实际连接时段和预留端点，并取得提供方独立 h 分母。读取唯一网关尝试编号、全部购物篮行及实测处理时间戳，含失败/重试；保留完整直接/共享划分。取得实际完整提供方阶段向量及原生分母，仅排除确切已覆盖本地对象/时间。确认准入系统无远端闭路监控/云存储。 将这些记录导出的原始分子记为 raw_core_x，保留每个实际模块 B_m_x 或归一化 z_m_x 及其独立原始 D_m、stage_ID 和互斥 source_mode，保留来源/责任方/版本范围。 汇总：c_digital；原始活动量及独立原生 D；除 Q 一次 | h；s；唯一尝试 Item(s)；各向量单位；B_m_x/raw_core_x：交换单位；z_m_x：交换单位每原始原生 D_m 单位；D_m：原始原生参考单位 | 每个连接/尝试/预留及来源修订 | 完整池，含失败交易及闲置预留 | 实际端点及远端服务提供方 交接点 | 每参考流 | 提供方原件、时钟验证、唯一尝试日志、全行份额及来源范围互斥证据 |
| cp_capital | capital | building_asset; cabinet_asset; counter_asset; chair_asset; computer_asset; terminal_asset; router_asset; cctv_asset; weighing_scale_asset; geometry_tape_asset; power_meter_asset | 持久实物资产及历史暴露台账 | asset_ID; actual_object_count; object_BOM; B_a; D_a; source_stages; installation_events; maintenance_events; terminal_events; asset_transport_events; actual_interval_h; reserved_geometry; reserved_device_s; all_beneficiary_geometry; all_reserved_device_s; FOV_union; L_a; old_L; new_L; corrected_L; exposure_to_date; evidenced_remaining_object_h; lifetime_revision_proof; e_a_h; history_versions; V_old; f_old_h; V_new; f_new_h; owner_pool_version; operating_interval_exclusion; instrument_purpose_change; instrument_ID; instrument_model; instrument_full_BOM; calibration_history; routine_or_study_purpose; exact_provider_instrument_overlap; final_retirement_evidence; complete_final_history_evidence; raw_core_x; B_m_x; z_m_x; D_m; stage_ID; source_mode | 逐实际单一对象/系统清点完整型号/集合/物料清单及来源原生对象数 D。用校准长度/几何调查建筑净水平地板、展柜全部可用搁板、柜台顶面及冻结闭路监控视场并集，保留排除空隙。计时全部实际物理时段及互斥完整受益方预留，含闭店/失败/闲置；秒/3600 只换算一次。每次寿命/来源修订及最终退役保留所有先前责任暴露量/版本。实际维护/更换/终端来源数量先按自身原生 D 还原，再分配寿命。事先专用于增量 LCA 研究的称重/时钟设备单独披露，仅实际独立期间排除；后来普通/混合零售使用自实际使用起进入本固定方法，并保留历史。不得以此排除任何常规必需零售仪器。按具名卡记录实际本地秤卷尺便携功率计型号完整BOM、用途校准维护及来源历史；排除本地重复前须确切证明提供方所有或安装电表重叠。最终实际寿命归一化前须记录独立真实最终退役及完整全受益方历史。 将这些记录导出的原始分子记为 raw_core_x，保留每个实际模块 B_m_x 或归一化 z_m_x 及其独立原始 D_m、stage_ID 和互斥 source_mode，保留来源/责任方/版本范围。 汇总：c_assets；f_<card_ID>_h 是按卡索引的实物资产份额；保留新旧原始分子替换，除 Q 一次 | 对象数 Item(s)；物理对象暴露/寿命 h；原始时钟 s；几何 m2；各向量单位；B_m_x/raw_core_x：交换单位；z_m_x：交换单位每原始原生 D_m 单位；D_m：原始原生参考单位 | 每个物理时段、来源/事件/寿命修订及退役 | 直至退役的完整全受益方历史 | 实际本地对象及匹配生命周期提供方/终端 交接点 | 每参考流 | 实际型号/物料清单/范围原件、几何和时钟校准、寿命证据及完整历史/替换审计 |
| cp_treatment | treatment | full_treatment; partial_treatment | 独立接收方入场及处理阶段台账 | consignment_ID; portion_ID; attempt_ID; H_dispatch; R; completed_original_U; rejection_return_ID; receiver_scope; actual_resource_h; portion_gross_kg; portion_tare_kg; portion_time_s; actual_residence_s; direct_resource_h; shared_resource_h; all_layer_residence_drivers; B_treatment; D_treatment; source_stage_ID; source_extent; applied_layers; owner_pool_version; coverage_gaps; raw_core_x; B_m_x; z_m_x; D_m; stage_ID; source_mode | 关联实际发方出场与独立称量的接收方处理前入场毛重/皮重/净重及状态/物料清单接受。分别记录实际唯一完成原始部分，与仅接收、拒收、退回或局部处理分开；状态修改替换旧记录。局部资源按实际处理/操作来源及每个观察到的部分进出/事件边界计时。按事先验证的采样间隔取得校准的逐部分毛重/皮重/时间，在完整互斥时段以梯形法积分 kg*s，保留缺口/不确定性；不得跨未经验证缺口插值或从库存闭合推断质量。每层冻结完整同阶段全来源驱动图；保留实际直接已分配量及其原生提供方 D。保留全部失败资源和实际逆向运输。 将这些记录导出的原始分子记为 raw_core_x，保留每个实际模块 B_m_x 或归一化 z_m_x 及其独立原始 D_m、stage_ID 和互斥 source_mode，保留来源/责任方/版本范围。 汇总：c_treatment；保管 cp_custody 用相同原始编号核对而不重复计量；除 Q 一次 | 出场/接收方/原始完成入场 kg；资源 h；s；驱动量 kg*s；各向量单位；B_m_x/raw_core_x：交换单位；z_m_x：交换单位每原始原生 D_m 单位；D_m：原始原生参考单位 | 每个托运/尝试/部分/状态/阶段及经验证采样时段 | 完整出场至终端历史，含退回及失败 | 实际匹配接收方及处理控制边界 | 每参考流 | 接收方签认组成/状态范围、独立称重/时钟校准、完成/退回证明、驱动覆盖及提供方原生向量 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_events | retail_service; failed_original; original_inbound; supplier_return; waste_watch | Delta_state=sum((end_gross_kg-end_tare_kg)-(start_gross_kg-start_tare_kg))，仅使用 cp_custody 定义的独立观察、互斥同部分无事件时段。Q=截止时具有最终有效验收的不同 original_ID 数量，不得以未扣退回的累计交接数再次减撤销数。商品件数：C_close=C_open+N_receipt+N_internal_in+N_customer_return+N_supplier_return_back-N_customer_out-N_supplier_out-N_internal_out-N_condemn-N_missing；每个累计实物移动类别互斥，N_customer_out 包括从未验收的交接，每个唯一事件仅计一次。C_close仅为预计期末商品件数；C_observed为截止独立实际商品盘点，r_C=C_observed-C_close（正为实见超额，负为短缺）；结合覆盖不确定性及原ID历史调查每项带符号差异，不强迫相等，也不由残差认定丢失。报废是内部状态转换。暂存载体 kg：H_pred=H_open+G_condemn+H_return+Delta_state-H_dispatch-H_sample-H_missing；r_H=H_observed-H_pred；正 r_H 为实测超额，负值为不足。Delta_state 必须保留同一留存部分独立毛重/皮重端点及时间，端点间不得有添加/移出；不得从闭合反算。常规非破坏外包装检查不产生样品退出。内部成对事件在汇总时抵消。 | original_ID; acceptance_valid; event_ID; C_open; N_receipt; N_internal_in; N_customer_return; N_supplier_return_back; N_customer_out; N_supplier_out; N_internal_out; N_condemn; N_missing; C_observed; independent_stock_count_time; independent_counter_ID; stock_count_evidence; H_open; G_condemn; H_return; start_gross_kg; start_tare_kg; end_gross_kg; end_tare_kg; start_time; end_time; event_free_proof; scale_clock_calibration; H_dispatch; H_sample; H_missing; H_observed | Q; C_close; C_observed; r_C; H_pred; r_H; Delta_state |  |
| c_original | failed_original; original_inbound | 对每个原装包 o，还原供应方发出时的完整原装包 W_o=(1 Item/D_W_o)*B_W_o，排除入场运输。独立 I_o=sum(actual_native_activity_o_k*B_I_k/D_I_k)，或保留经证明的原始 I_o。若完整来源包含入场运输，必须分离阶段，使 W_o 与 I_o 不重叠；未知分离则不完整。原装包件数不得除以货运单位。W_F=当前 F 原装包的 W_o 之和；I_F=同批原装包的 I_o 之和。failed_original 数量=N_F/Q Item(s)，关联每件失败原装包 W_F/N_F；穷尽证据证明 N_F=0 时省略分支，不计算 W_F/N_F。original_inbound 数量=N_F/Q Item(s) 完整原装包入场交接服务，先还原每个底层原生运输/搬运来源，再关联每个原装包 I_F/N_F。N_F=0 时也省略此分支。选定的原始 I_F 不再乘 N_F。S/F/T/O 守恒 W_all=W_S+W_F+W_T+W_O，I 同理。入场数量是原始核对信息，不是另一个商品输入。 | original_ID; state_owner; B_W_o; D_W_o; actual_native_activity_o_k; B_I_k; D_I_k; I_o; N_F | W_F; I_F; N_F/Q |  |
| c_power | store_ac | 每个独立来源时段仅采用一种互斥模式：记录复位/更换并校正一次后的电表差值 E_kWh，或 sum(mean_W*delta_seconds)/3600000。把实际父级 kWh 分为互斥的直接用电、实际执行处理用电、设备预留闲置用电和固定面积用电分配池，核对合计。q_MJ_h=3.6*(E_direct_h+sum(E_active*processing_s_h/all_processing_s)+sum(E_idle*reserved_device_s_h/all_reserved_device_s)+sum(E_fixed*served_m2h_h/all_served_m2h))；仅正共享池计算比例。独立不重叠电表不得减无关分表；仅在确证父级包含子回路时减一次。数量=q_MJ_h/Q。经证实已含于工作/资产来源阶段的设备运行，按确切时段编号排除。固定照明/风扇的 served_m2h 为实际服务水平地板面积*时间；独立计量闭路监控来源则为与 c_assets 匹配的冻结受益方视场并集面积*时间，实际重叠只计一次。这些互斥来源池不得混用驱动量。腕表标称动力储存不是零售用电。 | E_kWh; mean_W; delta_seconds; E_direct_h; E_active; processing_s_h; all_processing_s; E_idle; reserved_device_s_h; all_reserved_device_s; E_fixed; served_m2h_h; all_served_m2h; Q | q_MJ_h/Q |  |
| c_transport | road_loaded; road_empty; road_idle; original_inbound | 每个原始行程/路段先固定归入 ORIGINAL_I、ASSET_SOURCE、JOB_SOURCE、SANITARY_SOURCE、TREATMENT_SOURCE 或独立 RETAIL，再展开。包含于某来源的运输仅进入该责任来源分子，然后才应用其责任比例。载货路段 j 使用实际 cargo_kg_j/1000*distance_km_j=t_km_j；各剩余来源→托运→事件→原始用途责任方层，均按该层同路段实际载荷距离分配。空驶有实测 vehicle_km_j，每层均按出发前冻结的因果预留约束容量*空驶距离分配；有动力静止怠速有实测 vehicle_h_j=idle_seconds_j/3600，每层按相同约束容量*怠速时间分配。用技术允许载荷/皮重或实测货舱净几何尺寸及实际预留证明确切约束是 kg 或可用 m3；不得相加 kg 与 m3，不得用腕表/盒子标称尺寸。保留失败/未使用预留。纯直接阶段跳过不存在的比例；正共享阶段在每一层都要求完整、已知、有限正分母。提供方已分配时从有证明的实际已分配活动量起算，保留范围/已应用层，不能仅把全来源省略比例。活动量*B_native/D_native 只展开一次。独立卡仅为未含于其他来源的收货后零售/逆向数量/Q。载货/空驶/怠速提供方范围未知则不完整；空驶不得因 tkm=0 消失。 | trip_ID; segment_ID; source_destination; actual_native_activity; attribution_level; applied_layers; owner_map; cargo_kg_j; distance_km_j; idle_seconds_j; reserved_binding_capacity; all_layer_drivers; B_native; D_native; Q | road_loaded_raw/Q; road_empty_raw/Q; road_idle_raw/Q; I_o |  |
| c_assets | building_asset; cabinet_asset; counter_asset; chair_asset; computer_asset; terminal_asset; router_asset; cctv_asset; weighing_scale_asset; geometry_tape_asset; power_meter_asset | 每个 a 是一个有编号的实物或集成闭路监控系统，实际对象数为1。按相同完整对象单位还原 V_a=(1/D_a)*B_a；分别组装安装/维护/资产货运/终端来源时，先以各事件自身原生活动量及 D 还原后合计。完整生命周期和阶段组装模式互斥。V 排除本地运行用电；保留提供方远端资本。建筑包括外壳、地板、固定布线/照明及通风风扇，排除可移动卡和禁止的设备。柜包括搁板/玻璃/锁，柜台包括固定面层，椅子为一个座位，计算机包括配套屏幕/扫描器/键盘，终端为一台支付设备，路由器为完整本地用户端设备，闭路监控为一个已识别的摄像机/录像机/存储/布线集成系统。实际本地秤卷尺便携功率计须保留完整部件校准维护范围及单设备时间线；安装电表仅在经核实实际建筑或提供方来源中。系统间不得重叠。e_a_h 为实物小时：建筑每时段 h 乘预留净水平地板面积份额；展柜为各层可用水平搁板面积之和；柜台为可用水平顶面；椅子为预留座位秒/3600。计算机/终端/路由器及实际本地秤卷尺便携功率计按各实际物理时段 h，以全受益方预留处理/端点连接秒仅划分一次；并发预留划分同一物理 h，不产生额外小时。闭路监控用冻结的实际视场受益方地板覆盖并集乘时段，重叠只计一次，再按完整服务并集归一。全部分母覆盖所有受益方/闲置/失败预留。f_a_h=e_a_h/L_a，L_a 为全受益方预期总实物小时。保持 cumulative_f=sum_all_history_and_owners(e_a_h/L_a)<=1。实际暴露即将超过预期 L_a 前，必须取得有独立证据且corrected_L=exposure_to_date+evidenced_remaining_object_h，其中剩余实物小时须具有独立证据且为正；new_L=corrected_L，替换 L_a 及每个历史份额/来源分子，保留 old_L、new_L、exposure_to_date、完整受益方历史和原生新旧 V。证据缺失阻止分配，不能截断、抹去历史或让当前期间承担残余。仅在独立证明真实最终退役及全部受益方最终历史完整覆盖后，退役时以 e_actual_a_h/E_a 替换每个历史份额，E_a=sum_all_h(e_actual_a_h)。用 delta_h=f_new_h*V_new-f_old_h*V_old 修订全部旧分子，包含数量/原生D/来源版本；未解释残余仍不完整，不能给当前责任方承担处置。先合计 sum(f_a_h*V_a) 的相容分量，再除 Q 一次。终端载体责任同样仅按历史份额一次，不再乘制造份额。 | asset_ID; actual_object_count; B_a; D_a; object_BOM; source_stages; actual_interval_h; reserved_geometry; reserved_device_s; all_beneficiary_geometry; all_reserved_device_s; FOV_union; L_a; old_L; new_L; corrected_L; exposure_to_date; evidenced_remaining_object_h; lifetime_revision_proof; e_a_h; history_versions; V_old; f_old_h; V_new; f_new_h; Q | f_a_h/Q; delta_h/Q; cumulative_f |  |
| c_jobs | cleaning_job; qa_job; admin_job; sanitary_access | 只使用实际完整有界原始合同：清洁 D_job 是预订时固定的原始正预留表面 m2，实际未分配 q_job_h 来自互斥受益方预留表面，完成清洁 m2 是独立结果；质检/管理 D_job 是所有责任方独立清点的原始申请/预留工作数，从首次申请或资源预留中较早者开始。重复尝试/结果是子阶段，没有新原始申请就不能另算工作。q_job_h=目标直接原始工作数加共享原始工作数*实测工作内目标预留处理秒/全部用途预留处理秒，保留失败/取消/未使用预留。sanitary_access 用以下固定角色窗口方程代替通用质检/管理处理秒方程。sanitary_access 原始机会从实际使用申请或资源预留中较早者开始。固定 role_window：STAFF 使用原始完整职工班次，VISITOR 使用原始完整现场访问。记录独立观察的 window_start_s/window_end_s、正 window_duration_s=end-start，以及覆盖完整窗口一次、互斥的全部用途 purpose_cells，含工作、个人、闲置、失败和未使用预留单元。同窗口内重复实际使用是子阶段，不另计原始机会。每种匹配角色/窗口类来源具有独立全责任方原始原生 D_job 件数，不能把异质角色向量合成假定强度。q_job_h=direct_occasions_h+sum(shared_original_occasions*target_work_purpose_s/window_duration_s)；purpose_cells 秒数合计必须恰等于 window_duration_s。证据证明纯直接来源时省略不存在的共享比值；实际使用次数为零仍保留真实预留/执行阶段。没有实际申请/预留或资源时不能虚构来源；覆盖未知仍不完整。不得为每个 SKU 复制完整个人时间。原生工作 D 独立于目标 q。按匹配的原始来源范围及 B/D 还原全部实际预留/执行/取消阶段；货运先用 c_transport、资产先用 c_assets、处理先用 c_treatment 再纳入。按确切来源阶段范围及来源/责任方/池/版本/已应用层证据，分解完整向量 B_job_all=B_unassigned_job+sum_all_h(B_exact_h)。目标工作向量=(q_job_h/D_job)*B_unassigned_job+B_exact_h。仅工作未分配部分接受工作比例；确切最终责任部分不得再次乘比例。q_job_h=0 时真实 B_exact_h 仍保留。清洁包括实际配方/容器/水/废液/工具/洗涤/清洁人员出行，卫生设施使用包括实际水/皂/容器/纸/废液/固定设施资本、维护及终端阶段：须由完整原始合同及完整物料清单/阶段记录证明，不能猜测子材料。外部质检仅为非破坏溯源/文件/外包装检验；任何破坏性取样必须先补具名规则，不能自动记 F。质检包括实际匹配外部检验设备/载体/尝试；本地常规外观检查由门店资产/用电覆盖。管理覆盖实际零售记账/管理工作资源。完整原始范围未知会阻止这些有界包完整，不能声称已有提供方。 | job_ID; request_time; reservation_time; actual_stage_ID; D_job; q_job_h; booked_reserved_m2; worked_m2; direct_jobs_h; shared_jobs; processing_s_h; all_purpose_processing_s; accessor_ID; occasion_ID; role_window; window_start_s; window_end_s; window_duration_s; purpose_cells; direct_occasions_h; shared_original_occasions; target_work_purpose_s; purpose_timestamp_map; B_job_all; B_unassigned_job; B_exact_h; native_source_extent; native_B; native_D; exact_extent_proof; Q | job_vector_h/Q; q_job_h/Q; window_duration_s |  |
| c_digital | network_access; payment_authorization | 网络原生活动是由起止秒/3600 得到的实际唯一来源连接小时。q_network_h=direct_source_h+sum(shared_source_h*reserved_endpoint_s_h/all_reserved_endpoint_s)，保留闲置/失败预留。原生 D_network 是提供方连接小时，不是传输字节；证明端点/提供方/本地用户端阶段互斥。支付原生单位是一次真实唯一授权 attempt_ID，包含拒绝/重试；逐次计量实际尝试，不能仅数成功销售。q_payment_h=direct_attempts_h+sum(shared_attempt_count*measured_line_processing_s_h/all_line_processing_s)，保留全部购物篮行及失败尝试。原生 D_payment 独立清点提供方全责任方原始尝试。q/D*B 仅还原尚未覆盖的远端网关/收单/服务器资源；已覆盖本地终端/用户端用电和资本不得重复。提供方直接范围无法归属仍不完整。不虚构独立数字捕获/存储提供方：实际本地闭路监控制作/存储由 c_power 和 c_assets 覆盖；远端/云捕获存储不在准入路线，须证明不存在。 | connection_ID; source_start_s; source_end_s; direct_source_h; shared_source_h; reserved_endpoint_s_h; all_reserved_endpoint_s; D_network; B_network; attempt_ID; direct_attempts_h; shared_attempt_count; measured_line_processing_s_h; all_line_processing_s; D_payment; B_payment; Q | q_network_h/Q; q_payment_h/Q |  |
| c_treatment | waste_watch; full_treatment; partial_treatment | waste_watch 是实际完整丢弃的原装腕表/表链/附件/包装载体 kg，必须有接收方签认接受这一完整组成/状态；不假定电池或贵金属。H_dispatch 为直接称量的净出场量，不是产生量减留存库存。独立接收方预处理入场 R、拒收/退回、完整处理完成及原始部分 U，以托运/部分/尝试编号关联。每个匹配完整处理来源按 U_h_source*B_treatment_source/D_treatment_source 还原，D 为原生 kg；每个局部来源按 q_partial_h_source*B_treatment_source/D_treatment_source 还原，D 为原生资源 h。每个正未分配来源的目标局部活动=direct_resource_h+shared_resource_h*剩余同阶段停留量份额之积；确切责任实测量仅跳过经证明已应用层。完整处理数量=唯一实际完整处理的原始处理前入场 kg U_h/Q，不是全部 R 或出场。各剩余共享层仅用完整处理原始 U 部分，分母排除拒收/未完成部分。局部/失败/操作来源使用实测处理资源 h，优先直接细分；共享时每个剩余层均按实际同一部分 kg*停留秒分配，具有事件边界实测毛重/皮重/时间样本及完整时段/缺口证据。q_partial_h 是实际归属资源 h，不是成功 kg。保留拒收/退回运输/操作资源，不再乘目标比例。实际变质/变化载体若不符合具名完整载体卡，必须先增具名卡才能完整。完整处理包仅纳入有证据的货运及资本一次；实际未含货运按 c_transport 进入匹配处理来源。接收/状态修订不产生新实物移动或已完成 U。 | consignment_ID; portion_ID; attempt_ID; H_dispatch; R; completed_original_U; rejection_return_ID; receiver_scope; actual_resource_h; portion_gross_kg; portion_tare_kg; portion_time_s; actual_residence_s; direct_resource_h; shared_resource_h; all_layer_residence_drivers; B_treatment; D_treatment; Q | U_h/Q; q_partial_h/Q; H_dispatch/Q |  |
| c_aggregate | 所有清单行 | 对每个相容交换 x，以精确原生池分母还原归一化模块 B_m_x=z_m_x*D_m，或互斥地采用有证据的原始 B_m_x。合计前核对原始范围和确切责任版本。RETAIL_x=(raw_core_x+互斥 F 制造_x+互斥 F 入场_x+互斥工作_x+互斥数字服务_x+互斥资产_x+互斥独立货运_x+互斥处理_x)/Q。类别表示来源责任，不是清单行的额外副本；raw_core 已含某来源则其他项排除此来源。不得相加不相容属性/单位、重复确切来源阶段、重复除 Q，或因原生卡活动量为零而丢失确切责任资源。supplier_return 辅助输出和实物废物载体仅记录移动，不具有独立避免生产因子；废物处理仍为强制。 | raw_core_x; B_m_x; z_m_x; D_m; source_ID; stage_ID; owner_pool_version; Q | RETAIL_x |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_identity | 所有清单行 | 每个未验证行仅在官方公开原始响应/回执证明 UUID、状态、双语名称、类型、对象/状态/限定、属性/单位及相关接收介质后绑定；匹配实际供应商/型号/原生 D 和完整背景边界。候选身份缺口须明确，不是零数量或方法学批准。交流电仅为使用点身份，不代表电网/供应方。 | 官方原件/回执哈希及逐行匹配证明 |
| q_scope | 所有清单行 | 要求实际相同地区标签/批次/完整物料清单、专门店柜台渠道、完整原装附件和包装以及路线/设备/不存在证据。制造商24 jewels 为机芯轴承信息，不能证明珠宝销售质量或组成；钢表壳不能代表整表材质。向供应方核实实际合金、面层/镀层和完整部件，不得假定黄金。 | 实际供应方物料清单/标签及路线/现场记录 |
| q_measurement | 所有清单行 | 保留校准原始数量/时钟/几何及独立原始原生分母。调查有符号残差、未知覆盖、不完整接收范围及缺失归属，不得补零、把已知份额重新归一以掩盖未知或虚构范围。真实独立数据研究仪器需要事先用途证据及 cp_capital 所述后续普通使用历史。 | 校准、缺口/不确定性记录、独立库存及来源守恒 |
| q_projection | 所有清单行 | 每张卡的方法及每个强制条件均须进入双语支持的规则/协议/计算/质量字段。比较实际解析行、原生单位、原始字段、Inputs、角色/过程编号、必需限定和来源 used_for；指纹或有限计量通过本身不能证明科学正确。 | 源到业务字段回读、双语语义审核及确定性正常同步 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_gates | 所有清单行 | 若 b_route、b_gates、b_power_route、b_packages 和 b_completion 未由实际记录满足，拒绝完整使用声明。不得调尺寸、主动演示或试戴且不得使用常设展示样品的规定为强制条件，普通展柜中未改动销售库存的存放仍允许；不能用名义零售商描述证明这一边界。候选不代表发布或科学批准。 |  |
| v_ledgers | 所有清单行 | 分别核对 c_events、原始 W/I S/F/T/O、完整工作来源阶段守恒、全历史资产替换、实物出场/接收/完成U 以及全部运输去向/层。身份、原生D、来源边界、现场覆盖或责任方未知均使数据集不完整；完整参考流正 Q 为强制。 |  |
| v_once | 所有清单行 | 执行 c_aggregate 一次，审核确切来源/事件/阶段/责任方/池/版本重叠。不得重复 W_F、把成功 S 商品加入 RETAIL、重复寿命比例、组成比例、完整处理系数、已分配目标份额或最终 Q。明确保留失败/零产出资源及有符号未解残差。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专门店柜台零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅适用于来源证据完整的实际同质准入钢壳钢表链实际表镜及显示配置自动机械腕表原装配置及准入实体柜台路线 |
| excluded_use | 不属准入物理类别或所选同质g的腕表结构/珠宝、改动部件、是否存在为本池服务的供暖/制冷/外购热/燃烧/制冷剂/备用燃料设备未知、线上/配送、通用零售均值或商品制造声明 |
| required_metadata | 实际地区型号后缀及原厂批次; 完整腕表/表链/表扣/链节/附件/包装物料清单; 实际合金、面层/镀层及部件材质证据; 专门实体门店及柜台交易证据; 原始库存及唯一移动编号; 最终有效验收及退货/撤销截止; 未改动、未调尺寸、未测试的库存状态，无主动演示/试戴或常设展示样品; 事先固定同质池及零销售期间; 证明没有为本池服务的供暖/制冷/外购热/燃烧/制冷剂/备用燃料设备以及无云端服务的完整证据; 原生提供方范围、单位和分母; 实际供方/接收方全阶段来源责任; 不确定性、缺口及全历史更正版本 |
| required_quality_disclosure | 来源及身份缺口、覆盖、原始/原生分母、不确定性、零产出历史及版本替换 |
| update_trigger | 任何实际配置/物料清单/路线/设备/验收/来源/寿命或接收/处理状态变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc62254 | official_guidance | UN Statistics Division, CPC Version3.0 subclass62254 explanatory note, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62254 | 实际纳入珠宝组382及钟表/零件组484；仅支持较窄专门腕表服务关系，不规定本 PCR 清单或公式。 |
| seiko-srpe53 | handbook | Seiko Watch Corporation, UK SRPE53 product specifications, https://www.seikowatches.com/uk-en/products/5sports/srpe53 | 实际 SRPE53/4R36 自动兼手动上弦、钢表壳、Hardlex、星期/日期、型号尺寸及标注 SRPE53K1 的图片。用于精确产品识别；可见未标单位 Weight142.0 不假定单位。表扣描述及实际地区标签/物料清单须向原始供应方验证；不是生命周期清单或零售库存/现场证据。 |
| seiko-london | official_guidance | Seiko Watch Corporation, Grand Seiko Boutique London (Seiko Boutique), store11286564, 68 New Bond St London London W1S1RR, https://www.seikowatches.com/uk-en/stores/11286564 | 真实具名实体专门精品店渠道实例。网页明确提示产品/库存可能变化，不能证明目标 SRPE53 库存、实际收货、现场设备或准入不存在条件。网页内部不一致的营业时间描述不是运行默认值。 |
