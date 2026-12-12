---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-computers-and-packaged-software
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 原厂密封迷你台式计算机包实体专门店零售

## 1. 范围与适用性

本候选方法覆盖全新原厂标准配置迷你台式计算机，实际CPU/GPU及内存配置、内置固态存储、以太网和原地区电源线/完整包装，实体计算机专门柜台最终消费者零售，适用受支持的b_scope及class_scope规则。品牌/型号/处理器代际、CPU/GPU核数、内存/SSD容量、网口额定值、颜色及实际地区硬件/嵌入软件/BOM为g字段，不设Apple/Macmini/M4/10核/16GB/256GB/银色/仅千兆门槛。一完整原封包为一服务，随货操作系统/固件归硬件来源，不重复软件制造许可。须自身实际型号批次来源和完整BOM，不能把Mac案例向量用于其他配置。保留原POS银行卡/有线数据/电子收据、铭牌R32分体热泵及干吸尘清水路线和完整证明，不给商品通电测试演示安装更新。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-computers-and-packaged-software |
| classification_refs | CPC 3.0 62284: Specialized store retail trade services, of computers and packaged software; narrower |
| covered_products | 全新原厂标准配置迷你台式计算机，实际CPU/GPU及内存配置、内置固态存储、以太网和原地区电源线/完整包装，实体计算机专门柜台最终消费者零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他形态及按单定制；翻新开封演示二手、独立软件许可安装更新、批发网购配送及b_route不兼容服务 |
| representative_product | Mac mini（2024），M4 10核CPU/10核GPU，16GB统一内存，256GB SSD；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 实物收货→密封库存→POS/银行卡交易→电子收据→柜台签收；保留失败及残余责任 |
| market_state | 全新未拆封完整原包装；地区/配置与实际标签匹配 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 向最终消费者交付指定完整计算机的增量柜台零售服务 |
| 数量要求 | 一项最终有效合格交付验收 |
| 性能要求 | 序列号/配置/地区电源线/完整原包/原封口/消费者用途与实物及财务记录相符；见c_reference |
| 使用寿命或周期 | 一次收货到最终有效交付周期；持续保留退回/残余物及历史修正责任 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一套原厂密封迷你台式计算机的柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际门店/期间/池/版本; 完整配置/地区/原包; 原始ID/接收及验收; Q及退回尾段; S/F/T/O; 增量W/I边界; 供应方原生N/B/D; 资产寿命及全部主体; 资源/空缺/身份及科学待审状态; configuration_ID; 处理器架构、CPU/GPU集成方式、内存及SSD、以太网、电源/适配器/线缆、随货软件及完整迷你台式机原包; configuration_source_ID; configuration_BOM_revision |

构建前景数据包时，必需限定信息须在实际元数据、过程或参考流说明中声明；缺失则参考流不完整。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | reference product | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考输出1 Item(s)，其他卡按同一Q每参考流归一；不同分子单位不相互换算。 |
| m_energy | electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 原生kWh仅按1 kWh=3.6 MJ转换一次，详见c_meter。 |
| m_actual_mass | failed_original | 物品数量 | Item(s) | 失败完整商品按独立件数，不用厂家标称质量；实物废物另称实际kg。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际验收的指定原厂密封完整商品在门店收货gate |
| starting_condition_role | 增量零售服务的声明起点，不是制造零负担声明 |
| product_classification_scope | CPC 62284下的较窄计算机硬件零售子集；不等于全部452/478 |
| recursive_input_rule | 不递归生成本零售服务；F恢复原W/I，T/O保留原责任，见b_goods |
| upstream_dataset_requirement | 完整原始商品W及独立实际入站I；完整资产/具名服务N/B/D和阶段矩阵 |
| disclosure | 实际场地/期间/起点、S/F/T/O与Q、缺口、排除及待完成条件 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：处理器架构、CPU/GPU集成方式、内存及SSD、以太网、电源/适配器/线缆、随货软件及完整迷你台式机原包。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 | dell-micro-class |
| b_scope | 所有清单行 | 准入实际计算机专门实体柜台最终消费者购买全新原厂密封标准配置迷你台式机，实际CPU/GPU/内存/内SSD/以太网及原地区电源线/完整包。品牌型号/代际、核数/内存/存储/网络额定值/颜色依自身g变化，不设MacminiM4/银色/10核/16GB/256GB/千兆字面门槛。核验实际OEM地区批次版本、完整硬件/部件/嵌入软件/线缆包装BOM、标准配置放行及原供方来源范围。原随货OS/嵌入软件只在硬件背景计一次，不要求其他OEM有macOS。排除不同架构形态、按单定制、翻新开封、演示测试安装更新独立许可网购配送批发转售采购；同原件以后再向最终消费者销售仅在全部原始状态验收仍满足时准入。现有b_route实际R32/POS/有线/电子凭证及全部支持排除证据仍强制。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62284; apple-mac-mini-2024 |
| class_scope | all inventory rows | 可复用类别：全新原厂标准配置迷你台式计算机，实际CPU/GPU及内存配置、内置固态存储、以太网和原地区电源线/完整包装，实体计算机专门柜台最终消费者零售。品牌/型号/处理器代际、CPU/GPU核数、内存/SSD容量、网口额定值、颜色及实际地区硬件/嵌入软件/BOM为g字段，不设Apple/Macmini/M4/10核/16GB/256GB/银色/仅千兆门槛。一完整原封包为一服务，随货操作系统/固件归硬件来源，不重复软件制造许可。须自身实际型号批次来源和完整BOM，不能把Mac案例向量用于其他配置。保留原POS银行卡/有线数据/电子收据、铭牌R32分体热泵及干吸尘清水路线和完整证明，不给商品通电测试演示安装更新。 采集前按实际OEM/制造场址、原地区/型号/标准配置放行、实际处理器架构、CPU/GPU集成方式、内存和SSD容量、以太网额定值、完整外壳/电路板/部件/散热/电源BOM、原随货OS/固件及地区线缆/插头/包装配置、批次序列号和封口证据固定g。原随货软件权属及制造/许可范围须在硬件供应方来源中证明并只计一次，不能以Mac环境报告或其他OEM配置替代。原零售包装、衬件及线缆归同一完整来源，不再作为独立制造投入。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。各g的Q_g为独立对账的最终有效服务计数，A_r_g为其原始归属分子。同质数据集采用A_r_g/Q_g。披露构成的同类混合汇总在全部原来源和主体归属后采用sum_g A_r_g / sum_g Q_g，不得对已归一化的变体数据集作无权平均；保留每个g/来源/Q历史并只除一次。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62284; apple-mac-mini-2024 |
| b_gates | 所有清单行 | 前景从门店收货gate验收密封商品开始，到柜台实物交付签收结束，纳入储存、库存管理、POS及银行卡支付、电子收据、员工管理、清洁卫生、电力、电驱动R32分体式热泵调温、维护和完整资产责任。保留归属于原服务核算池的所有不成功尝试、拒收、退回和残余物管理。仅按b_goods排除成功商品原始来源W及供应方到收货gate的入站I。排除顾客出行和交付后的使用。本方法不表示已取得合格门店、供应方或处理合同。 |  |
| b_goods | failed_original | 冻结每个原始序列号/包装ID、配置、收货事件、原供应方gate、完整包装商品来源W和独立入站I。各版本将唯一原始商品分为S最终有效合格零售验收、F不可恢复失败/丢失/报废、T向另一责任主体继续转移/退回、O仍持有，四集合互斥且穷尽。W包含供应方gate的原机器、电源线、包装及随货软件，排除I。仅F通过failed_original恢复一次W和一次实际I；S按披露的增量零售排除W/I，T向明确的继续责任主体转交未收费的原始W/I及全部既有活动历史，O待去向确定前保留责任。再次售出不得再次计制造。只有证明原来源已含入站阶段才可删除第二来源。W/I或去向未知即不完整。 |  |
| b_route | 所有清单行 | 适用路线使用电子POS、有线数据接入、电子收据、银行卡收单、照明、有标签的R32分体热泵，以及干式吸尘和清水擦拭。不假定存在额外结账袋、纸质收据、化学清洁剂、燃烧、外购热或其他制冷剂。应用这些排除前，运营方必须覆盖整个期间，调查实际门店、共享/房东区域、承包方、营业/关店/待机时段及临时设备，保留发票、设备、仪表和巡查证据。若实际发生被排除资源，则此路线不完整，须加入经审查的原子卡片，绝不得以零替代。不纳入对未开封商品的通电测试或展示计算机；实际示范须另行审查范围。 |  |
| b_sources | 所有清单行 | 仅在固定实际对象/合同、原生范围N、独立测量的原生参考量D、完整来源清单向量B、gate、已含资产/公用资源/维修/运输/处理阶段及明确排除阶段齐备时，方可采用完整对象或具名服务来源。先恢复V=N*B/D，再归属于目标。D不得假定等于Q或目标交付数量。供应方或来源未知属于完成门槛，不允许以后选择方法。不得用纯材料代替完整电子设备、货架、建筑或服务。只有精确阶段证据才能把供应方已含阶段从直接卡中排除。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 收货、库存及柜台验收 | required | 适用路线 | 前景零售及支持责任 | 每参考流 |
| premises | 门店资产、用水及卫生 | required | 适用路线 | 前景零售及支持责任 | 每参考流 |
| digital | POS、接入及支付供应方服务 | required | 适用路线 | 前景零售及支持责任 | 每参考流 |
| support | 设备维护和R32管理 | required | 适用路线 | 前景零售及支持责任 | 每参考流 |
| residual | 残余载体及完整或部分处理 | required | 适用路线 | 前景零售及支持责任 | 每参考流 |

### 过程：收货、库存及柜台验收（`retail`）

#### 输入

##### 产品流

###### 原供应方gate的原包装迷你台式计算机（`failed_original`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：原供应方gate的原包装迷你台式计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：n_F/Q Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_retail`
- 来源：apple-mac-mini-2024

###### 电力，交流电（`electricity`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_owner/Q MJ
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`

#### 输出

##### 产品流

###### 一套原厂密封迷你台式计算机的柜台零售服务（`retail_service`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：一套原厂密封迷你台式计算机的柜台零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_retail`
- 来源：apple-mac-mini-2024; un-cpc-62284

### 过程：门店资产、用水及卫生（`premises`）

#### 输入

##### 产品流

###### 完整专门店建筑空间（`asset_building`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整专门店建筑空间
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整计算机储货架（`asset_rack`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整计算机储货架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整结账柜台（`asset_counter`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整结账柜台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整POS工作站（`asset_pos`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整POS工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整银行卡支付终端（`asset_card`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整银行卡支付终端
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整有线路由器（`asset_router`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整有线路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整LED灯具（`asset_light`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整LED灯具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整R32分体热泵（`asset_heatpump`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整R32分体热泵
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整无袋干式吸尘器（`asset_vacuum`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整无袋干式吸尘器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整称量秤（`asset_scale`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整称量秤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整可重复使用超细纤维擦布（`asset_cloth`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整可重复使用超细纤维擦布
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_a f_a/Q Item(s)，采用本卡实际各实例
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 门店进口饮用自来水（`potable_water`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：m_water_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_water`

###### 原始收货状态的干卫生纸（`toilet_tissue`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：原始收货状态的干卫生纸
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：sum_k(m0_k*G_k*owner_share)/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_tissue`

#### 输出

### 过程：POS、接入及支付供应方服务（`digital`）

#### 输入

##### 产品流

###### 预留有线互联网接入端点服务（`internet_access`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：预留有线互联网接入端点服务
- 流属性/单位：时长 / h
- 数量规则：H_access_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 实际占用的托管POS租户服务（`pos_hosting`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：实际占用的托管POS租户服务
- 流属性/单位：时长 / h
- 数量规则：H_tenant_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 已完成银行卡授权处理尝试（`card_attempt`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：已完成银行卡授权处理尝试
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_complete_attempt_owner/Q Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_card_attempt`

###### 专用未完成收单执行及已消耗非处理容量（`card_capacity`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：专用未完成收单执行及已消耗非处理容量
- 流属性/单位：时长 / h
- 数量规则：H_acquire_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

#### 输出

### 过程：设备维护和R32管理（`support`）

#### 输入

##### 产品流

###### 专用零售设备维护技术人员服务（`service_maintenance`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：专用零售设备维护技术人员服务
- 流属性/单位：时长 / h
- 数量规则：H_maintenance_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_maintenance`

###### 纯R32制冷剂补充充注（`r32_supply`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：二氟甲烷制冷剂R32 `7a62f5d4-1037-46ec-b1af-52418a986c4b`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：m_R32_in_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`

#### 输出

##### 废物流

###### 送再生的回收纯R32制冷剂（`r32_recovered`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：送再生的回收纯R32制冷剂
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：m_R32_recovered_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`

##### 基本流

###### 向空气释放的二氟甲烷（`r32_air`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

平台原件未提供官方中文名称；此处保留原文名称。

- 选定流：HFC-32 `4d9a8790-3ddd-11dd-9ca4-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：m_R32_air_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_refrigerant`

### 过程：残余载体及完整或部分处理（`residual`）

#### 输入

##### 产品流

###### 完整收集和电子废物处理迷你台式原商品废物（`treat_computer`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整收集和电子废物处理迷你台式原商品废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_computer_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 专用未完成收集和电子废物处理迷你台式原商品废物阶段作业（`partial_computer`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：专用未完成收集和电子废物处理迷你台式原商品废物阶段作业
- 流属性/单位：时长 / h
- 数量规则：H_partial_computer_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_partial_treatment`

###### 完整收集和再生干瓦楞纸板（`treat_board`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整收集和再生干瓦楞纸板
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_board_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 专用未完成收集和再生干瓦楞纸板阶段作业（`partial_board`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：专用未完成收集和再生干瓦楞纸板阶段作业
- 流属性/单位：时长 / h
- 数量规则：H_partial_board_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_partial_treatment`

###### 完整收集和处置干式吸尘灰尘（`treat_dust`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：完整收集和处置干式吸尘灰尘
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_dust_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 专用未完成收集和处置干式吸尘灰尘阶段作业（`partial_dust`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：专用未完成收集和处置干式吸尘灰尘阶段作业
- 流属性/单位：时长 / h
- 数量规则：H_partial_dust_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_partial_treatment`

###### 完整收集和处理市政卫生污水（`treat_water`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_water_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 专用未完成收集和处理市政卫生污水阶段作业（`partial_water`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：专用未完成收集和处理市政卫生污水阶段作业
- 流属性/单位：时长 / h
- 数量规则：H_partial_water_owner/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_partial_treatment`

#### 输出

##### 废物流

###### 废弃迷你台式原商品废物（`waste_computer`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：废弃迷你台式原商品废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_computer_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`

###### 干瓦楞运输纸板废物（`waste_board`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：干瓦楞运输纸板废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_board_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`

###### 收集的干式吸尘灰尘废物（`waste_dust`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：收集的干式吸尘灰尘废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_dust_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`

###### 门店出口市政卫生污水（`wastewater`）

本卡仅计上述对象；身份及实际来源完成门槛见dq_identity与b_sources。

- 选定流：门店出口市政卫生污水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_water_owner/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`cp_residual`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_subdivide | 所有清单行 | 优先直接实物细分。每个保留共享来源只有一个固定的全受益者驱动量及不可变source_ID/record_ID/owner/pool/version。禁止收入分配、未知份额再归一或由建模人员选择备用方法。每个分母均包括失败尝试、空闲/预留/闲置容量及其他商品责任主体。正来源的分母缺失或非正即不完整。已证明精确归属的来源仍保留独立N/B/D及全主体闭合。 |  |
| a_drivers | 所有清单行 | 期间开始前冻结责任主体容量图。建筑/房间调温/照明/一般清洁采用实测实际服务净地板m2乘经过h。储存货架采用各shelf_level_ID净支撑面积乘h：在每一层内合并重叠多边形并扣除孔洞，再累加不同层，即使XY投影重叠也须累计。柜台采用实际工位预留h；POS终端/支付终端/路由器/吸尘器/秤/热泵设备采用实际物理设备h并乘同一时间段的责任主体预留份额。灯具采用其实际服务地板份额；员工管理采用cp_staff完整人员/班次/任务/闲置时钟内同期实际任务人h，仅作分配驱动，非任务/闲置h按固定责任主体预留图归属。空容量保留既定责任主体，绝不将未知空间分摊给已知销售。这些驱动量只用于对应实际仪表/服务/资产来源；每个原始对象时钟的各主体份额之和必须为一。 |  |
| a_assets | asset_building, asset_rack, asset_counter, asset_pos, asset_card, asset_router, asset_light, asset_heatpump, asset_vacuum, asset_scale, asset_cloth | 每个实际资产a保留其真实卡/BOM/来源V_a及独立证据支持的完整预期寿命暴露L_a，L_a必须与责任主体暴露e_a同维度。建筑和货架用实际几何m2*h；柜台用工位h；其他设备及可重复使用擦布用实际物理对象h。逐时间段i计算duration_i=end_i-start_i、h_i=duration_i/3600、设备/柜台/擦布采用e_a=sum_i(h_i*same_i_owner_share)；建筑/货架采用e_a=sum_i(net_actual_area_a_i*h_i*same_i_owner_share)，L_a使用相同几何/层集合。所有时间段只闭合一次原物理对象的完整时钟。f_a=e_a/L_a，L_a不得低于累计实际全主体暴露，累计sum f_a不得超过1。卡数量A_row=sum_a f_a；环境向量=sum_a f_a*V_a，不得使用代表性来源。V_a一次纳入完整原始制造、初始安装/运输及终端资源/载体，排除另行计量的运行和service_maintenance。建筑来源为实际固定结构建筑空间/BOM，排除所有单列可移动/设备/擦布资产；实际签字BOM/阶段矩阵必须将跨卡组件/阶段只归属一次。已通过c_refrigerant/service_maintenance收费的原热泵制冷剂终端阶段须从其终端来源排除，实际阶段替换追溯全部历史主体。终端责任属于同一完整寿命来源，不再乘第二次份额。每次新L_a或V_a都立即以带符号修正替换全部原责任主体/池/版本/Q历史，绝不只改未来份额。退役时用最终全主体实际E_a替换L_a，用实际终端证据替换V_a，再次重算每个原主体/池/Q。不得把残余责任丢给退役主体。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

raw_fields为固定原始记录字段名，保留机器字段身份；实际采集方法、责任、gate及证据要求见各中文单元格。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_retail | retail | retail_service; failed_original | event_and_source_ledger | ledger_ID; record_ID; original_ID; serial; configuration; configuration_g; actual OEM/site/model/standard-release and full hardware/OS/firmware BOM/source version; regional cord/pack; receipt_ID; seal/photo; customer purpose; acceptance_ID; attempt_ID; event_type; physical signed time; financial status; substantive acceptance_revocation_ID; temporary_custody; parent_ID/child_ID; independent observed parent open/close; finite actual 0to1/1to0 cause; gross child movement; S/F/T/O; owner; pool; version; original supplier gate; native N_W/B_W/D_W; N_I/B_I/D_I | 运营方逐次记录实际收货、尝试、拒收、交付、退回、更正和去向，独立关联实物证据、财务及原供应方/入站记录。每日按唯一ID、独立父/子实盘及c_original_custody有限真实移动原因对账并保留旧版本，不用销售收入作分母。 | Item(s) | 逐事件；每日对账 | 原始完整历史及声明期间，含晚到修正尾段 | 门店收货gate到柜台签收及原供应方责任 | 每参考流 | 序列号/封口/收货单；独立签收及财务记录；原完整来源 |
| cp_energy | retail | electricity | meter_segments | ledger_ID; record_ID; meter_ID; parent/submeter topology; no_reset_segment_ID; start/end timestamps/readings; multiplier; correction; calibration; gap; device/circuit; served geometry; interval owner map | 能源负责人采集每个同表分段端点和实际复位/换表端点；保留营业/关店/待机分段、照片及拓扑。即使cp_assets读取，同一实际分段也只有一条不可变原记录。 | kWh | 逐分段端点/复位及主体图变化 | 完整期间，不隐藏缺口 | 实际专用及共享服务回路 | 每参考流 | 有效校准；带符号真值减示值；表/主体闭合 |
| cp_assets | premises | asset_building; asset_rack; asset_counter; asset_pos; asset_card; asset_router; asset_light; asset_heatpump; asset_vacuum; asset_scale; asset_cloth | asset_lifetime_ledger | ledger_ID; record_ID; asset_ID; exact row_ID; configuration/BOM; original source N/B/D; contained stages; geometry/level polygon/holes; interval start/end; same_i_owner_share; actual outer clock; L; lifetime actual E; all owner/pool/Q versions; final treatment | 资产负责人测绘净几何、每层货架、工位和实际物理实例；记录安装、每次主体/容量变化、维护和退役。共享时读取与cp_energy相同不可变能源/计时记录ID，不复制物理活动。 | Item(s) | 逐安装/变更/退役；按期间及全寿命对账 | 安装到终端的完整全主体历史 | 每个实际资产及全部受益者 | 每参考流 | 测绘图；原生来源；独立L证据；完整时钟；校准责任 |
| cp_water | premises | potable_water | water_meter_segments | ledger_ID; record_ID; branch_ID sanitary/wiping-fill; dedicated branch meter_ID; independent parent inlet audit_ID; valve/topology/bypass evidence; segment start/end/readings; multiplier; signed correction; resets; actual density and temperature; import/reuse topology; sanitary access person_ID/shift_ID; actual visit start/end; all-accessor occupied person h; wiping floor map; owner/pool/version | 设施负责人在主体归属前分别计量卫生及擦拭取水两条互不重叠的实物支路分段，审计独立总进口表和每条旁路/泄漏，不对同一未拆kg分子混用人h与地板m2；转换kg时实测密度/温度，不重复扣除回用。每次卫生访问将真实使用者关联真实员工班次或独立顾客/访客访问记录；测绘擦拭面积。污水采用独立出口记录，不能用平衡差补齐。 | kg | 逐表分段/访问/变化 | 完整期间及全部访问者 | 实际进口及共享卫生/擦拭区域 | 每参考流 | 经校准表；实际密度；独立访问/班次及地板闭合 |
| cp_tissue | premises | toilet_tissue | original_roll_ledger | ledger_ID; record_ID; roll_ID; original dry receiving net m0; core/wrapper mass and source; N/B/D; first-whole-use G; pre-use failure; held/transfer; access person_ID/shift_ID; actual visit start/end; original recognition period; all-accessor occupied person h; all owners; current wet mass QA; terminal fates | 卫生负责人用经校准去皮方法在使用前称量每个实际原始完整干卷，冻结原状态及来源，一次记录整卷首次使用/使用前失败及完整访问历史。实际纸芯/包膜记录保留在该卷来源中，并记录全部终端移动。 | kg | 逐收货/整卷事件/访问及期末闭合 | 原始收货到实际最终来源去向 | 实际原始纸卷及全部访问者 | 每参考流 | 去皮/校准；卷ID；独立访问者及原来源阶段 |
| cp_digital | digital | internet_access; pos_hosting; card_capacity | provider_native_stage_ledger | ledger_ID; record_ID; contract_ID; provider/source_ID; endpoint/tenant/request_ID; stage_ID; actual execution/terminal status; begin/end; consumed versus future-booked h; native N/B/D; all clients; same-interval reservation shares; contained/excluded stages | IT/支付负责人保留实际接入/租户供给时钟，以及每个原收单执行阶段和响应。供应方提供同阶段/期间的独立原生来源分子/分母，按全客户闭合对账请求及失败/部分/闲置。不同服务视图对同一原阶段只引用同一不可变记录一次。 | h | 逐阶段/响应/预留变化；期间闭合 | 完整服务/原生来源期间，含失败及非处理 | 实际门店端点及供应方独立全客户范围 | 每参考流 | 合同阶段矩阵；原始时钟/请求；独立B/D；主体闭合 |
| cp_maintenance | support | service_maintenance | dedicated_work_order | ledger_ID; record_ID; work_order; asset_ID; actual stage; dedicated start/end; technician; actual tool/calibration/timekeeping resource source/energy; N/B/D; parts; technician transport/fate; metered site electricity exclusion; R32 stage exclusion; owner | 技术负责人记录每个完整/部分执行工单时间段及已含资源、原生参考量和阶段排除。实际校准样品及终端去向须纳入真实来源。独立对账门店电力和制冷剂原记录ID，跨过程视图只读取一次。 | h | 逐实际工单阶段及修正 | 完整实际工单及历史修正范围 | 实际服务设备及真实供应方范围 | 每参考流 | 签字工单；实际来源阶段矩阵；仪表/资源证据 |
| cp_refrigerant | support | r32_supply; r32_recovered; r32_air | refrigerant_event_and_release | ledger_ID; record_ID; circuit_ID; labelled pure R32; cylinder_ID; input/recovery actual tare/gross and signed correction; derived m_in/m_recovered; independently measured controlled-system endpoint m_open/m_close by complete recovery and retained-gas measurement; measured external non-air transfer m_nonair; internal recovery/recharge_ID; independent sole-air-receiver investigation; pressure/temperature; external air release event; qualified method; uncertainty; actual sampling/gaps; confirmed nonrelease changes; owner; reclamation receiver/source | 合格技术人员用经校准秤独立称量实际补充及回收，记录真实回路/钢瓶身份。应用c_refrigerant固定的完整回收重量平衡，独立确认真实端点、残留气体、移动、唯一空气接收方及传播不确定度；不明差额保持未解决。保留完整期间泄漏/待机记录和精确维护已含阶段证明。 | kg | 逐实际充注/回收/释放；全期间不存在审查 | 完整回路期间及修正历史 | 实际R32回路及实际接收介质 | 每参考流 | 标签；经校准称重；合格事件方法；接收方合同；实际缺口 |
| cp_residual | residual | waste_computer; waste_board; waste_dust; wastewater | physical_carrier_and_portion_ledger | ledger_ID; record_ID; carrier/portion/parent_ID; actual composition/state; original owner map; tare/gross; density/temperature; open/generated/gross returns/state changes/D/missing; independent observed close; R; U linkage; receiver; timestamps | 废物负责人在生成、发运、退回和盘点时独立称量实际载体/部分；接收方独立记录入场。污水用实际出口表和同状态密度，不能用水平衡估算。通过拆分/退回匹配原部分，公共容器只计一次，不以父项计数代替质量。 | kg | 逐毛移动/状态变化；期间独立盘点/称重 | 载体完整历史到实际最终处理 | 实际门店实物及独立明确接收方 | 每参考流 | 秤/去皮/密度校准；独立接收单；原部分谱系 |
| cp_treatment | residual | treat_computer; treat_board; treat_dust; treat_water | receiver_native_complete_and_partial | ledger_ID; record_ID; actual contract/provider/source; stream_ID; unique original pre-treatment portion/state/kg; completion_ID/time; independent native all-client D/B; stage_ID; dedicated start/end; N_stage/B_stage/D_stage; actual resource/error/gap; original owner/pool/Q; prior partial history | 接收方与运营方共同将原处理前部分匹配到独立完整处理证据，不能仅凭收据。部分/入场前/非处理作业须直接细分专用资源，具有完整原墙钟阶段及谱系，并将同一阶段所有同时资源纳入B；不能用质量-时间估算或混加人时/设备时。关联cp_residual中同一不可变实物部分记录，接收单/完成/来源记录仍保留独立出处。 | kg | 逐实际完成/阶段/错误及以后替换 | 完整原来源/部分历史，含U=0期间 | 四项实际服务供应方及全部原生客户/阶段 | 每参考流 | 独立完成证明；实际原生来源/分母；隔离阶段资源/错误闭合 |
| cp_card_attempt | digital | card_attempt | provider_native_stage_ledger | ledger_ID; record_ID; contract_ID; provider/source_ID; endpoint/tenant/request_ID; stage_ID; actual execution/terminal status; begin/end; consumed versus future-booked h; native N/B/D; all clients; same-interval reservation shares; contained/excluded stages | IT/支付负责人保留实际接入/租户供给时钟，以及每个原收单执行阶段和响应。供应方提供同阶段/期间的独立原生来源分子/分母，按全客户闭合对账请求及失败/部分/闲置。不同服务视图对同一原阶段只引用同一不可变记录一次。 本协议为cp_digital同一不可变ledger_ID/record_ID/stage_ID的单过程视图；原始完成请求计数为Item(s)，时间戳为UTC，经过阶段时钟为h；完成来源的原生D为独立实测Item(s)，未完成来源D为h。B保留原生环境向量单位。此视图不增加物理活动。 | Item(s) | 逐阶段/响应/预留变化；期间闭合 | 完整服务/原生来源期间，含失败及非处理 | 实际门店端点及供应方独立全客户范围 | 每参考流 | 合同阶段矩阵；原始时钟/请求；独立B/D；主体闭合 |
| cp_partial_treatment | residual | partial_computer; partial_board; partial_dust; partial_water | receiver_native_complete_and_partial | ledger_ID; record_ID; actual contract/provider/source; stream_ID; unique original pre-treatment portion/state/kg; completion_ID/time; independent native all-client D/B; stage_ID; dedicated start/end; N_stage/B_stage/D_stage; actual resource/error/gap; original owner/pool/Q; prior partial history | 接收方与运营方共同将原处理前部分匹配到独立完整处理证据，不能仅凭收据。部分/入场前/非处理作业须直接细分专用资源，具有完整原墙钟阶段及谱系，并将同一阶段所有同时资源纳入B；不能用质量-时间估算或混加人时/设备时。关联cp_residual中同一不可变实物部分记录，接收单/完成/来源记录仍保留独立出处。 本协议为cp_treatment同一不可变ledger_ID/record_ID/stage_ID的单过程视图；原处理前部分为kg，时间戳为UTC，专用N_stage/D_stage为h；完整处理原生D为kg。B保留原生环境向量单位。此视图不增加物理活动。 | h | 逐实际完成/阶段/错误及以后替换 | 完整原来源/部分历史，含U=0期间 | 四项实际服务供应方及全部原生客户/阶段 | 每参考流 | 独立完成证明；实际原生来源/分母；隔离阶段资源/错误闭合 |
| cp_staff | retail | retail_service; electricity | staff_allocation_driver_ledger | ledger_ID; record_ID; person_ID; actual shift_ID; original shift start/end; task_ID; task/idle interval start/end; fixed reserved owner map; related sanitary access_ID; source timekeeping record_ID | 主管逐实际班次记录互斥且穷尽的人员时间线：duration_i=(end_i-start_i)/3600 h，包含闲置的各段仅一次覆盖该原班次时钟。员工人h仅作分配驱动，不是工资/环境服务交换。实际运行资产/电力/IT/维护资源仍在各自有来源卡上计入。POS/维护来源须包含实际计时/校准资源，否则不完整。卫生视图只读一次相同不可变人员/班次record_ID，并另加独立计时的真实访问记录。 | h | 逐实际班次/任务/闲置转换 | 实际完整班次历史及声明期间 | 全部实际员工及所有受益任务/闲置主体 | 每参考流 | 独立实际排班及计时端点；全主体闭合；实际计时来源 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | Q为声明核算池/版本中，所选原始配置唯一且最终有效的合格柜台交付验收事件数。商品ID、收货、封口检查、原始电源线/包装匹配、最终消费目的、实物签收及最终财务状态必须一致。另行保留所有尝试及实际资源。验收有效性与实物保管相互独立。仅在独立证据证明原验收实质撤销时取消Q，不论商品是否移动；仅为临时保管/收集而退回、验收仍有效时，不取消Q。撤销性退回须关联两条独立事件。仅财务更正而验收仍有效时不改Q；真正撤销验收而无移动的财务冲销取消Q，但不能产生实物移动。管理更正保留实际影响及事件类型。拒收/返工不计入Q。以后有效再次售出，须取消旧事件后才形成一个新最终有效事件，并保留同一原始来源/历史。晚到证据须替换原Q及全部原资源/去向归属。Q=0时保留活动而不归一；retail_service每参考流为1 Item(s)。 | cp_retail; original_ID; acceptance_ID; substantive acceptance_revocation_ID; temporary_custody; physical/financial event_type; S/F/T/O; owner; pool; version | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_normalize | 所有清单行 | 每个非参考卡先计算实际原始分子x，再按固定方法形成主体归属x_owner，最后仅一次计算q=x_owner/Q。各卡的来源恢复先于分配和归一。以下公式别名是由所列协议导出的量，不是另加的原始测量。负修正保留原历史，不属于负实物移动；任何未知量不得视为零。 | cp_retail; Q; raw x; owner map; native N/B/D | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_failed | failed_original | n_F为唯一F原始商品数量；failed_original=n_F/Q Item(s)。逐原始商品k以独立原生参考量和阶段恢复供应方原包装gate的W_k=N_Wk*B_Wk/D_Wk，以及实际供应方到门店线路的I_k=N_Ik*B_Ik/D_Ik。失败来源向量=sum_F(W_k+I_k)/Q，不能用件数乘普通材料。以后F变为S/T/O时先冲回旧责任，再应用新原始状态；最终再次售出不得重复承担W。实物废物kg须独立测量，不能代替n_F或自动代表完整原商品质量。 | cp_retail; n_F; N_W/B_W/D_W; N_I/B_I/D_I; original_ID | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_meter | electricity | 每个实际同仪表且无复位的分段采集起止读数、倍率、仪表ID、时间戳及真值减示值的带符号校准修正。E_segment=(end-start)*multiplier+correction，单位kWh；观察到复位/更换时分别采集端点，不跨表相减，也不另加复位修正。仅减去已证明包含于母表的子表分段一次；互不重叠独立表相加。实际空调/照明/固定开销按a_drivers分配，POS/吸尘器/秤按实际设备预留图分配，纳入关店/待机时段。electricity=3.6*E_owner/Q MJ。3.6仅换算单位，不是排放因子。仪表缺口未知即不能完成。 | cp_energy; meter_ID; start/end; multiplier; correction; owner map; Q | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_consumables | potable_water, toilet_tissue | 每个原始完整卫生纸卷k冻结实际收货纸张净质量m0_k（kg）、作为原来源单列已含阶段的包膜/纸芯、来源N/B/D及完整卷ID。整卷首次使用或使用前报废时G_k=1；按实际accessor person_ID/shift_ID图一次归属其原来源及纸张质量，使用该纸卷原始首次使用/使用前失败核算期间内每个实际使用者的实测卫生设施占用人h。每次访问均有实际起止及person_ID；员工须匹配其真实shift_ID以归属主体，顾客/访客使用独立访问时钟，不得借用员工班次。公共分母为同一原期间全部访问者的占用人h之和，绝不混加员工班次长度和访问次数；正纸卷来源遇分母为零/未知时保持不完整。此固定整卷首次使用确认法仅在原池中一次确认原来源；以后实物取用不再确认。晚到访问修正替换原池历史。未开封库存/继续转移保留来源责任。q_tissue=sum(m0_k*G_k*owner_share)/Q；来源同时一次保留纸芯/包膜实际制造/入站/终端，除非证明已包含。以后湿取出质量仅作QA，不是m0_k。饮用自来水使用两条实物互不重叠的独立计量进口支路：卫生支路和擦拭取水支路，各有自己的同仪表无复位分段，体积转kg时使用实际密度/温度。先保持两项原始kg分开：卫生kg用同一全部访问者占用人h图，擦拭取水kg用实测实际清洁净地板m2；仅在各自归属后相加。调查/阀门/拓扑及独立总进口表审计须覆盖全部实际供给，包括闲置/泄漏；未计量旁路或不明母表/支路差额即不完整，不能虚构损失或零。逐水表采用c_meter端点/修正方法，不作3.6能源换算。进口已排除内部回用，不得再减回用。访问、纸卷、包膜或用水路径未知均不完整。 | cp_tissue; cp_water; m0_k; G_k; accessor person_ID/shift_ID; visit start/end; branch segment kg; independent parent inlet; cleaned floor m2; density; original source; Q | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_services | internet_access, pos_hosting, card_attempt, card_capacity, service_maintenance | internet_access为实际已交付预留有线接入端点h，包含供应方接入/骨干/网络资产、能源、维修及终端责任，排除门店路由器/电力。pos_hosting为实际占用POS租户h，包含服务器、数据库、电子收据、失败/闲置容量及其原生供应方生命周期，排除接入网络及门店设备。两者均纳入原始实际占用的非处理h，排除仅预订的未来容量，并在完整时钟上采用实际设备/租户预留份额。card_attempt计数实际进入执行的原始授权请求，包括执行后拒绝的请求；一次完整原生尝试在供应方终端响应结束，使用新request_ID的重试另计。未完成执行和实际消耗的收单非处理容量使用独立card_capacity h，每个原始供应方阶段只计一次。service_maintenance为已关闭或部分执行工单的实际专用技术人员h，包含实际工具、参考/校准/计时资源、部件及技术人员运输/去向，排除门店已计量电力及单列R32流，实际合同必须证明该范围。逐j先恢复N_j*B_j/D_j，按原始全客户原生时钟/请求台账归属，再除Q；不能假定未知供应方阶段已包含。维护按原工单期间被服务实际资产的预留份额归属，纳入闲置主体；专用人员时钟包括实际作业/出行，不能与其他工单重叠。银行卡尝试以后完成时，从card_capacity准确移除原部分阶段，将其替换进原完整尝试来源，重算每个原主体/池/Q。POS托管包含其应用/电子收据服务，asset_pos只含实际客户端工作站/操作系统阶段；阶段矩阵须证明没有软件或设备重复。不使用工资转排放因子，也不纳入员工食物/通勤。 | cp_digital; cp_card_attempt; cp_maintenance; actual N/B/D; stage_ID; native clock/request; all owners; Q | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_refrigerant | r32_supply, r32_recovered, r32_air | 使用实际有标签的纯R32回路及唯一维修事件/钢瓶ID。受控质量边界包括该回路及仍由门店保管、唯一分配给它的现场密封回收钢瓶；端点完整回收/回充是内部测量转移，不计外部输入/输出。只有实际跨越保管gate的发运才计入m_recovered或m_nonair。期初/末m_open/m_close覆盖同一完整受控系统，包括独立测量的残留气体。每项重量质量均为实际毛重减实际皮重，加一次真值减示值的带符号修正；实际回收/回充/计量资源纳入service_maintenance，不得将测量阶段视为免费。r32_supply为独立称重的实际购入补充kg；原厂充注保留在asset_heatpump中，不能再购入一次。r32_recovered为独立称重、运至明确再生接收方的回收纯R32 kg，不是空气排放。声明时间段的期初和期末回路实际R32存量，须通过完整回收到经校准称重钢瓶及实测回充量独立确定，同时称量每次中途输入/回收，并独立测量已确认的非空气转移。固定重量平衡为m_air=m_open+sum(m_in)-m_close-sum(m_recovered)-sum(m_nonair)，全部采用同一纯R32基准，真值减示值的带符号修正只用一次。仅在独立泄漏/维修调查确认外界空气为唯一剩余接收方、覆盖全部回路/钢瓶移动及残留存量、且合格的称重/回收/压力/温度传播不确定度能确定实际释放量时，方可采用r32_air。接收方/移动未知、残留气体未测或平衡不确定度未解决时，不能给定量排放或零；负残差绝不生成负排放。此合格回路平衡不同于一般不明库存残差。全期间零值须有实际合格泄漏/不存在证据，覆盖缺口和待机；未知排放仍不完整。三者均按该物理回路同一实际服务地板暴露归属并除Q。只有service_maintenance合同的明确已含阶段才能包含回收物处理，否则不完整；不得自动给处置信用。 | cp_refrigerant; circuit_ID; m_open; m_in; m_close; m_recovered; m_nonair; sole-air-receiver evidence; propagated uncertainty; owner map; Q | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_residuals | waste_computer, waste_board, waste_dust, wastewater | 维护与原W/I及请求责任不同的实物载体台账。每个唯一载体/部分均按其实际状态独立测量kg并确定责任主体。发运D、实物毛退回P、接收方入场R及最终完整处理的唯一原处理前kg U须为独立匹配记录；R不是U。退回部分有自己的实测同状态子集ID，不能假定百分比不变。共享载体采用同状态实测各主体部分；公共容器组件只测一次并按冻结的原用途图归属。predicted_close=open+generated+P+independently_measured_same_retained_portion_state_change-D-confirmed_missing；observed_close独立盘点；residual=observed_close-predicted_close。正残差为实盘多出，负残差为不明短缺；均不能生成排放、转移、制造责任或信用。退回及改类须保留原主体。wastewater是含卫生内容物的实际计量污水载体，若采用体积则乘实测rho；不得用进水减消耗估算，也不得再重复列已含纸张。输出卡用实际毛发运D_owner/Q；退回另作台账事件。 | cp_residual; D; P; R; U; open; generated; measured state change; missing; observed_close; owner map; Q | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_treatment | treat_computer, partial_computer, treat_board, partial_board, treat_dust, partial_dust, treat_water, partial_water | 逐具名废物服务j，完整处理卡数量为已匹配且最终完整处理的唯一原处理前部分的实际U_owner/Q kg。其合格完整来源包括从门店收集、实际全部运输/退回、入场、完整处理、供应方公用资源/资产/维护及终端去向；独立原生D_j=sum全客户完整处理的唯一原处理前kg，B_j为这些已完成部分的完整实际来源。先恢复V_j=U_all*B_j/D_j，再按实际匹配主体U份额归属，不再乘去向或组成比例。接收单不等于完成。所有尚未包含在完整来源内的部分执行、入场前、返程和实际消耗非处理阶段，均用独立partial_j卡，以供应方实际专用阶段时钟h计量。一个原生阶段时钟是专用于一个原始部分的实物隔离执行资源组的经过墙钟时间；其完整来源包含同一时钟内全部人员/设备/运输输入，绝不将人时与设备时相加。必须实物隔离来源细分：唯一stage_ID、portion_ID、逐执行分段起止、实际来源B_stage、独立测量D_stage h和原生N_stage h。每个实际专用资源阶段均归属于原责任主体；缺口/错误/混入身份未知活动均不能完成。partial向量=sum(N_stage*B_stage/D_stage)/Q，即使U=0也保留。排除仅预订的未来h。以后完整处理时，从partial准确移除之前已收费阶段，将其替换进原完整来源，重算所有原主体/池/Q，不能丢弃过去资源或双计。预期完整合同在核查前仍未取得。 | cp_treatment; cp_partial_treatment; cp_residual; U; actual N_stage/B_stage/D_stage; full B_j/D_j; owner/pool/Q history | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_aliases | 所有清单行 | 每个别名均由所列原记录导出：cp_digital中H_access_owner和H_tenant_owner=sum_i((end_i-start_i)/3600*same_i_reserved_owner_share)；N_complete_attempt_owner为唯一完成原request_ID指示量之和，并直接匹配实际请求主体；H_acquire_owner为按原请求主体归属的专用未完成/已消耗非处理原阶段h之和，同时保留全部原生来源主体。cp_maintenance中H_maintenance_owner=sum专用技术人员h*serviced_asset_same_interval_owner_share。cp_water中m_water_owner=sum(m_sanitary_segment*actual_sanitary_person_h_owner/sum_all_sanitary_person_h)+sum(m_wiping_segment*cleaned_floor_m2_owner/sum_all_cleaned_floor_m2)，采用两个独立实际支路分段分子及匹配原期间主体图。m_R32_in_owner、m_R32_recovered_owner及m_R32_air_owner各为独立c_refrigerant质量乘对应原时间段物理回路服务地板暴露份额。D_stream_owner=sum匹配该主体的实际毛发运部分kg；U_stream_owner=sum该主体最终完整处理的唯一原处理前kg；H_partial_stream_owner=sum分配给同一原部分主体的专用原阶段墙钟h。stream仅为computer、board、dust或water。这些均为导出别名，不是额外测量；除Q前仍须满足正来源分母及全主体闭合。 | cp_digital; cp_card_attempt; cp_partial_treatment; cp_staff; cp_maintenance; cp_water; cp_refrigerant; cp_residual; cp_treatment; actual endpoints/owner maps/portion IDs; Q | 实际逐卡分子、来源向量及每参考流数量 |  |
| c_original_custody | failed_original, retail_service | 独立观察每个原parent_ID期初/期末实物存在性，实物拆分后保留child_ID谱系。仅在至少一个未丢弃子部分仍实际由门店保管时，该父项才存在。记录有限且互斥的0->1原因：实际供应方/转移收货，或消费者/其他方实物退回后其第一个子部分在场；1->0原因：实际最后子部分交付/转移/退供应方、实物毁损丢弃，或独立确证丢失/失窃。子部分毛移动另行实测，不作父项计数替代。predicted_parent_close=open_parent+count_actual_0to1-count_actual_1to0；residual_parent=independent_observed_parent_close-predicted_parent_close。合格完整密封状态、S/F/T/O、实质撤销验收、财务更正和临时保管均为独立状态/事件，本身不能产生实物父项转换。正残差为实盘多出，负残差为不明短缺，均不得暗塞为转移、丢失、排放或补差。保管/子项历史未知即不能完整。 | cp_retail; parent_ID; child_ID; independent observed physical open/close; actual finite movement/discard/loss events | 实际逐卡分子、来源向量及每参考流数量 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| dq_qualifiers | retail_service | 九项必需限定信息须逐项在实际数据集元数据、过程说明或参考流说明中声明，包含实际来源/现场/身份/科学缺口。缺少任何一项即使实际参考流定义不完整；仅本PCR列出清单不能代替数据集声明。 | 实际原始协议/来源及全部主体历史 |
| dq_waste_state | waste_computer, treat_computer, partial_computer | 计算机废物为实际准入的原始迷你台式配置实际丢弃的固体载体，原original_ID及子部分保留真实受损/已开封/完整/剩余组件状态及实测kg。不得把碎片称为完整原厂密封包装，也不得假定完整原配置质量。其一次原W/I责任另按b_goods/c_failed处理。绑定或采用处理来源前，实际接收合同、流身份直读和独立B/D必须匹配实际物料集合/状态/部分组成；完整包装来源不能代替缺失或选择性分离组分。若某部分不再匹配此单一原商品废物流，保留其实物谱系/数量，并声明路线不完整，待经审查原子扩展；不得机械生成一个完整原商品件数。 | 实际原始协议/来源及全部主体历史 |
| dq_metrology | 所有清单行 | 每项质量、几何、时钟、能源、水和供应方计量均要求instrument_ID、方法、校准有效性、量程、不确定度、实际采样/事件频次、原始端点/缺口、操作责任人和来源证据。计时及校准参考资源须有实际来源/能源/原生分母及主体，或明确包含于已证明的维护/POS来源，否则标为不完整，绝不视为环境免费。已含阶段修正须替换原B中的实际阶段向量，经独立D和每个原主体/Q传递；仅独立测量修正D时才改D。背景记录仪不得证明未观察时段的连续验收；禁止默认容差、插值、补缺或虚构法规限值。 | 实际原始协议/来源及全部主体历史 |
| dq_identity | 所有清单行 | 每张未绑定卡在绑定前均需正式身份直读，核对公开状态、精确对象/服务/状态、Product/Waste/Elementary角色、属性/单位和接收介质。Count/Mass/能源支持UUID只证明计量。交流电身份仍为使用点、供应方/电压未特指的历史记录，不是地区电网组合。逐实际来源披露地区/时间/配置适用性、原生来源完整性及排除阶段；厂家标称重量/功率/环境宣传不提供零售实测量、LCI、法规限值或合格场地证据。 | 实际原始协议/来源及全部主体历史 |
| dq_bilingual | 所有清单行 | 两语及生成投影必须保持相同有序ID、卡对象/方向/类型/单位、公式、分母、gate、条件及义务强度。这些表内所有强制义务须进入受支持的结构化规则，每卡关联其实际单过程协议。共享协议视图对同一物理事件只引用同一不可变ledger_ID/record_ID一次；不同供应方与接收方记录保留独立来源。身份、数据、主体闭合或科学审查缺失均保留为明确完成门槛，不能由schema/指纹/翻译marker替代通过。 | 实际原始协议/来源及全部主体历史 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_acceptance | 所有清单行 | 除非b_scope/b_route证据、实际Q/事件闭合、S/F/T/O来源闭合、全部卡/协议、身份直读门槛及每个正来源分母均完整，否则拒绝完整数据集声明。区分有完整不存在证据的不适用与缺失/未知。禁止按低成本、低质量或未来便利截断。 |  |
| v_checks | 所有清单行 | 逐卡检查原生来源N/B/D、单位相容、主体份额、仅一次除Q、全部资产累计f/历史、同仪表分段、独立废物D/P/R/U、U=0时的部分阶段，以及退货/来源/寿命修正后旧期间替换。保留所有失败数量和实际资源。不得自动采用避免负担、回收信用、由残差生成排放或以厂家数据代替实测。 |  |
| v_readiness | 所有清单行 | 本文件为增量零售服务候选方法，不是已批准场地清单或完整计算机生命周期。科学、供应方/场地、来源清单和未绑定流审查须待独立证据。报告实际检查/跳过/发现及覆盖率；机器结构或有限一致性通过不能证明科学批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅同配置、同状态和经证据确认路线的每项柜台服务比较；叠加完整商品生命周期时须按b_goods防双计 |
| excluded_use | 完整计算机生命周期、独立软件服务、准入类别外的配置、线上配送或未经证据验证的场地等价声明 |
| required_metadata | 参考限定信息；原始Q/S/F/T/O；N/B/D；全部主体/期间/寿命；退回/部分处理历史；来源和排除 |
| required_quality_disclosure | 身份/现场/科学待审条件；仪表/校准/缺口；实际完成/跳过检查；不确定度及来源完整性 |
| update_trigger | 退回/改类、来源/原生D修正、资产寿命/终端、仪表校准、供应方/配置/路线变化及完整处理证据到达 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62284 | official_guidance | United Nations Statistics Division, CPC Version 3.0, subclass 62284. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62284 | 官方452/478贸易分类范围；只支持较窄范围的分类判断，不证明现场路线 |
| apple-mac-mini-2024 | handbook | Apple, Mac mini (2024) - Tech Specs. https://support.apple.com/en-us/121555 | M4/16GB/256GB/千兆网口及随盒Mac mini/1.8m电源线身份；配置/地区脚注；不作实测量、LCI或现场证据 |
| dell-micro-class | handbook | Dell, OptiPlex Micro Form Factor and current micro-desktop comparison; https://www.dell.com/en-us/shop/desktop-computers/spd/optiplex-7020-micro; accessed 2026-12-01 | 不同迷你台式机架构的对照；停产示例及链接的替代产品不证明当前当地供货、精确配置或供应方向量。 |
