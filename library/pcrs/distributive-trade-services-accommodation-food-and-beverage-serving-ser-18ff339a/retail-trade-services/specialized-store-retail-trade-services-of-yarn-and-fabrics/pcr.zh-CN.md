---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-yarn-and-fabrics
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 羊毛、马海毛及聚酰胺混纺原厂纱线球专门店零售

## 1. 范围与适用性

本候选规定一种严格原厂纱线球配置的完整增量零售服务。方法学科学审查、现场数据和未绑定身份仍待完成。使用admitted_route、no_plant_route和source_completeness；计数参考为零售服务，不是标称球质量的纱线。

## 2. 产品类别识别
| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-yarn-and-fabrics |
| classification_refs | CPC3.0:62231; narrower |
| covered_products | 含羊毛、马海毛及聚酰胺的原厂完整纺制编织纱线球，带原腰封；实际颜色/染批、混纺比例、球质量/长度及品牌定义g |
| excluded_products | 其他纤维组合、预纺纤维、绞纱/织物、裁剪/重绕、服装、线上/配送/批发及湿加工 |
| representative_product | Rowan Kid Classic Feather828、SKUZ044000-00828E、标签70%羊毛/22%马海毛/8%聚酰胺及标称50g/140m仅为案例；实际纤维物种/比例/球/包装须自身证据 |
| production_route | 供应原厂发货→实际收货、储存、货架及收银→最终验收顾客交接，含实际退回、失败及资源 |
| market_state | 原厂未裁剪、未重绕且干式操作的纱线球，带原腰封；不声明无水干纤维 |

## 3. 参考流
| 字段 | 值 |
| --- | --- |
| 参考对象 | 一球 羊毛马海毛聚酰胺混纺 原厂完整纱线球的专门店零售服务 |
| 数量要求 | 一项最终有效验收原球零售服务 |
| 性能要求 | 实际正确配置、色号和批次、完整原球及腰封、无污染状态和service_count规定买方实际合格验收 |
| 使用寿命或周期 | 一个前瞻声明池期间，含全部失败、闭店和闲置队列；迟撤销修改原始版本 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一球 羊毛马海毛聚酰胺混纺 原厂完整纱线球的专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实体专门店证据; 实际羊毛/马海毛/聚酰胺原厂纱线球配置g; 实际颜色及染批; 原厂完整球及腰封状态; 供应原始物料清单及混合物基准; 实际店铺地区及期间; original_ID保管及最终有效验收; 原始W/I及S/F/T/O责任; 前瞻池及迟退修改; 已验证无供暖制冷等设备及无纸路线; 完整来源及供应方原生分母; 例行质检、资产寿命及实际废物接收方 |

## 4. 计量与单位规则
| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_basis | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一项计数服务；全部最终行按同一Q每参考流表达；实际商品kg或长度为独立记录，不作参考换算。 |
| energy_conversion | store_ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 核实能量链1kWh=3.6MJ；采用power_attribution；不得由电力属性推断燃料热值因子。 |

## 5. 系统边界

### 边界概化
| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际供应方发货原始来源及对应收货门，不以前景纤维农业或纺纱起始 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC3.0:62231; narrower |
| recursive_input_rule | 不递归投入自身零售服务。保留原始W/I来源责任；failed_original明确表征，supplier_return仅为卫星。 |
| upstream_dataset_requirement | 要求实际发货整原始制造和包装、独立入场向量及原生D；全部支持、资产和处理来源须绑定 |
| disclosure | RETAIL排除W_S和I_S；GOODS加项另行声明。候选身份、场址、来源完整性及科学审查仍待完成。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `admitted_route` | all inventory rows | 准入实体纱线/织物专门店内货架选购、收银交接的原厂完整羊毛/马海毛/聚酰胺混纺纺制编织纱线球及原腰封。每池同一实际g和染批，品牌、颜色、比例、球质量及长度可跨g变化。核验实际品类/渠道、发票、原标签、纤维物种/材料/来源及比例、纺纱/染色/整理路线、批次规格和完整原包装BOM。Rowan案例网页仅证明其销售配置，不从商品名或50g/140m推断物种、干纤维质量、实际装量/长度或向量。排除其他纤维组合、预纺纤维、绞纱、卷料、剪裁长度、现场卷绕/重绕、混合套件、织物、成衣/家居制品、教学、批发/线上/配送、染料/防蛀药剂、洗涤和现场湿加工。 | un-cpc-62231; rowan-kid-classic |
| class_scope | all inventory rows | 可复用类别为原厂羊毛/马海毛/聚酰胺混纺纺制编织纱线球及原腰封的干式专门实体零售。比例/颜色/球规格须凭实际材料和来源证据变化，不规定70/22/8配比、Feather828或50g/140m；参考计数完整原球，不是纤维kg或米。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62231; rowan-kid-classic |
| `no_plant_route` | facility; assets; hygiene | 此特定路线在营业、闭店、闲置和维护时段，任何直接、共享、房东、租用、临时和备用服务区域均无空间供暖或制冷、外购热冷、固定燃烧及制冷剂设备。必须取得完整平面图、房东及设备台账、表计和合同观察及全期检查证据。无加热通风及已列IT和安防设备仍纳入。未知即不完整；如观察到相反情况，须先增加明确设备、公用工程及化学组分方法才可扩展范围，不得假定为零。店铺不增加购物袋、包裹、标签、打印收据及一次性垃圾袋；仅提供电子收据和顾客自备携带方式，须采购、库存和事件审计证明。供应方原厂腰封和运输包装仍保留实际去向。 | rowan-kid-classic |
| `retail_goods_boundary` | retail; transport | RETAIL 为从实际供应方发货责任门开始，经收货、储存、货架选购、收银验收、退回、损失至实际店铺废物处理的增量服务。W 为原始整球供应方发货制造及原厂包装，I 为到同一收货门的独立入场货运。W_S及I_S仅属于另行声明的下游GOODS，在RETAIL排除；W_F及I_F必须纳入RETAIL；T责任由指定接收方持续承担，O保留为开放库存。所有实际服务或逆向货运及接卸，按原执行用途、池和版本归属，不因商品后来S/F/T/O改变。supplier_return仅为不表征的实物保管卫星输出；failed_original必须表征，不受卫星排除。实物退货或最终再售不产生制造抵扣。 | ghg-product-2011 |
| `source_completeness` | all inventory rows | 每个实际来源必须明确对象及状态、供应方、原生参考D、各交换单位有类型的完整向量B、执行阶段、原始池、责任人和版本，以及组分、事件及阶段重叠ID。不得用成功作业的供应因子代替失败时实际执行阶段。未知数量、身份、来源范围、接收方、背景或缺失过程均不完整，不得为零。精确已含的本地阶段仅排除一次；供应方远端资本及能耗保留。新增实际材料或服务路线必须先有具名卡、固定方法和双语重新同步才可完整。不提供影响因子默认值、合规阈值或完整标准符合性声明。 | ghg-product-2011 |
| `routine_qa_boundary` | qa; assets | 例行零售身份、状态、称重和计数质检，重复、中止、无结果尝试及必要校准资源均在RETAIL内。检查原厂完整标签、批次、颜色、配置、污染或损伤、收货球数，并用经校准天平称量完整包装毛质量；记录实际温湿度，不作干质量修正。销售原球不得打开、裁剪或退绕；独立牺牲质检原球ID可按已记录质检目的打开，不产生有效服务，保留实际F/T/O及样品、暂存或外运去向。专用增量LCA方法研究仪器仅在预先固定独立研究目的、来源范围及分配时才可排除；不得事后因负担高而改名。普通天平、记录仪、桶及吸尘器仍为具名资产。 实际温湿度日志按cp_qa及qa_activity采集，含完整原值、时间戳、节律、缺口、时钟及校准并关联environment_log_ID；cp_goods和cp_residual状态配对绑定同一日志，不再分配一次设备。 | rowan-kid-classic |

## 6. 过程清单结构

### 过程图
| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原球保管及验收 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| facility | 店铺用电运行 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| hygiene | 卫生设施运行 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| residual | 残余物收集及交接 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| ict | 网络、交易、安防及行政 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| qa | 例行身份及状态质检 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| transport | 非资产实际货运阶段 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| treatment | 废物接收方处理及接卸 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |
| assets | 实际完整对象生命周期来源 | required | 实际完整来源覆盖；仅真正不存在的条件交换可由证据排除 | 有类型的实测来源分子 | 每参考流 |

### 过程：原球保管及验收 (`retail`)

#### 输入

##### 产品流

###### 供应方发货时的 羊毛马海毛聚酰胺混纺 原厂纱线球，含原厂腰封 (`failed_original`)

用于已确认 F 责任的整球原始制造投入当量，并非又一次实物收货。

- 选定流：供应方发货时的 羊毛马海毛聚酰胺混纺 原厂纱线球，含原厂腰封
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`rowan-kid-classic`

#### 输出

##### 产品流

###### 一球 羊毛马海毛聚酰胺混纺 原厂完整纱线球的专门店零售服务 (`retail_service`)

按原厂球逐一计数合格服务，与资金流分开。

- 选定流：一球 羊毛马海毛聚酰胺混纺 原厂完整纱线球的专门店零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`un-cpc-62231`; `rowan-kid-classic`

###### 实物退回供应方的 羊毛马海毛聚酰胺混纺 原厂完整纱线球 (`supplier_return`)

计数实际完整原球交接事件；T 责任须有持续承担责任的指定接收方，不产生新的制造抵扣。

- 选定流：实物退回供应方的 羊毛马海毛聚酰胺混纺 原厂完整纱线球
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_return/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`rowan-kid-classic`

### 过程：店铺用电运行 (`facility`)

#### 输入

##### 产品流

###### 电力，交流电 (`store_ac`)

照明、通风风扇、吸尘、收银、网络、安防、行政和例行质检的使用点实测用电；供应方和供电组合须现场确定。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_MJ/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_power`
- 来源：`ghg-product-2011`

### 过程：卫生设施运行 (`hygiene`)

#### 输入

##### 产品流

###### 店铺入口供应的饮用水 (`water_supply`)

员工及顾客卫生设施和仅用水的设施清洁投入；排除商品湿加工。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Water_kg/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 供应态即用型液体洗手皂 (`hand_soap`)

每个模型实例对应一种已识别供应配方；实际添加成分归其供应来源，容器责任按 water_and_soap 单独处理。

- 选定流：供应态即用型液体洗手皂
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Soap_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 液体洗手皂原厂完整一次性容器 (`soap_container`)

包括实际完整瓶体、封盖、内衬、标签和胶黏剂物料清单，排除内容皂液；不得以瓶体聚合物质量代替整容器。

- 选定流：液体洗手皂原厂完整一次性容器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Container_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 供应态素面有孔线卫生纸单张 (`toilet_tissue`)

一张实际原厂孔线sheet_ID，不是未定义纸卷质量；须有实际供应纸配方、物料清单、向量及原始张数。

- 选定流：供应态素面有孔线卫生纸单张
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Tissue_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 卫生纸卷原厂完整纸板纸芯 (`tissue_core`)

实际单个纸板纸芯，含原始完整来源的胶黏剂及涂饰，不是纯纤维kg。核实原卷物料清单；实际其他纸芯材料须具名扩展。

- 选定流：卫生纸卷原厂完整纸板纸芯
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Tissue_pack_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 卫生纸卷原厂聚乙烯包裹膜 (`tissue_wrap`)

实际核实PE膜配方、印刷及胶黏剂和原始材料净kg，排除纸芯和纸；未知或其他复合包裹须具名精确扩展。

- 选定流：卫生纸卷原厂聚乙烯包裹膜
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Tissue_wrap_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

#### 输出

##### 废物流

###### 店铺排水口排出的完整卫生污水载体 (`sanitary_effluent`)

包含溶解皂液、实际卫生纸及污物的实际完整液体载体；不得用供水量推定实际排水量。

- 选定流：店铺排水口排出的完整卫生污水载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Eff_D/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

### 过程：残余物收集及交接 (`residual`)

#### 输出

##### 废物流

###### 接收方接受的店铺纺织品、纸、塑料及尘屑混合残余废物载体 (`residual_carrier`)

仅含实际签字接受的纱线、腰封、瓦楞运输包装、吸尘尘屑和皂液容器、卫生纸芯及核实PE包裹组分，保留来源归属图；未知、危险或接收条件不同的组分须先增加明确状态的卡片才可完整。

- 选定流：接收方接受的店铺纺织品、纸、塑料及尘屑混合残余废物载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Waste_D/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`
- 来源：`ghg-product-2011`

### 过程：网络、交易、安防及行政 (`ict`)

#### 输入

##### 产品流

###### 店铺终端互联网接入服务 (`network_access`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：店铺终端互联网接入服务
- 流属性/单位：连接时间 / h
- 数量规则：Net_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 实际执行的支付授权尝试服务 (`payment_attempt`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：实际执行的支付授权尝试服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Pay_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 实际执行的零售后台行政服务 (`admin_service`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：实际执行的零售后台行政服务
- 流属性/单位：实际执行处理时间 / h
- 数量规则：Admin_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 安防图像帧采集服务 (`security_capture`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：安防图像帧采集服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Capture_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 安防图像存储服务 (`security_storage`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：安防图像存储服务
- 流属性/单位：信息存储时间积 / GB*h
- 数量规则：Store_GBh/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 实际执行的电子收据投递尝试服务 (`receipt_delivery`)

实际唯一收据传输尝试，含失败及重复发送；独立于支付授权和记账。

- 选定流：实际执行的电子收据投递尝试服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Receipt_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

### 过程：例行身份及状态质检 (`qa`)

#### 输入

##### 产品流

###### 实际执行的原厂纱线身份及状态检验服务 (`qa_job`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：实际执行的原厂纱线身份及状态检验服务
- 流属性/单位：实际执行检验时间 / h
- 数量规则：QA_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_qa`
- 来源：`ghg-product-2011`

### 过程：非资产实际货运阶段 (`transport`)

#### 输入

##### 产品流

###### 载货公路货运服务 (`loaded_carriage`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：载货公路货运服务
- 流属性/单位：载荷距离积 / t*km
- 数量规则：T_loaded/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 空载公路货运车辆调位服务 (`empty_carriage`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：空载公路货运车辆调位服务
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：T_empty/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 动力开启的静止公路货运车辆服务 (`idle_carriage`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：动力开启的静止公路货运车辆服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：T_idle/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

### 过程：废物接收方处理及接卸 (`treatment`)

#### 输入

##### 产品流

###### 卫生污水进场载体的完整处理服务 (`effluent_full`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：卫生污水进场载体的完整处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Eff_U/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 获准纺织品、纸、塑料及尘屑混合残余废物进场载体的完整处理服务 (`residual_full`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：获准纺织品、纸、塑料及尘屑混合残余废物进场载体的完整处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Waste_U/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 实际执行的未完整卫生污水处理及接卸服务 (`effluent_partial`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：实际执行的未完整卫生污水处理及接卸服务
- 流属性/单位：实际处理资源时间 / h
- 数量规则：Eff_H/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 实际执行的未完整纺织品、纸、塑料及尘屑混合废物处理及接卸服务 (`residual_partial`)

保留实际原始来源边界及供应方原生参考分母；失败时实际执行的阶段仍保留。仅使用关联固定方法，并剔除精确来源、事件和阶段重叠。

- 选定流：实际执行的未完整纺织品、纸、塑料及尘屑混合废物处理及接卸服务
- 流属性/单位：实际处理资源时间 / h
- 数量规则：Waste_H/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

### 过程：实际完整对象生命周期来源 (`assets`)

#### 输入

##### 产品流

###### 完整店铺建筑生命周期 (`building_life`)

结构、装修、门、电线和包括皂液分配器的卫生设施；排除另列灯具和风扇、货架、柜台及所有另列设备。无暖通、燃烧及制冷剂设备。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实测互不重叠的净服务地面面积时间积 m2*h。

- 选定流：完整店铺建筑生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_building_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整纱线展示货架生命周期 (`rack_life`)

实际完整架体、框架、层板、紧固件和涂饰；不同型号分开，排除建筑及柜台。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实测互不重叠的保留货架占地面积时间积 m2*h；垂直层板不得重复计入占地。

- 选定流：完整纱线展示货架生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_rack_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整收银柜台生命周期 (`counter_life`)

实际台面、柜体、支撑、涂饰和紧固件，排除电子设备。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实测互不重叠的保留柜台平面面积时间积 m2*h。

- 选定流：完整收银柜台生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_counter_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整收银计算机生命周期 (`till_life`)

实际计算机、屏幕、键盘、鼠标、电源及内置存储，排除扫描器和支付终端。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整收银计算机生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_till_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整支付终端生命周期 (`payment_life`)

实际终端机身、屏幕、读卡器、电池及适配器；仅允许无纸运行。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整支付终端生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_payment_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整条码扫描器生命周期 (`scanner_life`)

实际扫描器机身、光学组件、线缆或底座及随附电源。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整条码扫描器生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_scanner_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整店铺路由器生命周期 (`router_life`)

实际用户侧设备及路由器，含天线、电源和外壳；排除供应方远端网络资本。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整店铺路由器生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_router_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整安防摄像机生命周期 (`camera_life`)

实际摄像机机身、镜头、支架及电源，排除录像机。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备时段 h，按冻结视场受益方图一次分配。

- 选定流：完整安防摄像机生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_camera_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整安防录像机生命周期 (`recorder_life`)

实际网络录像机机身、硬盘和电源；排除摄像机及远端存储。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备时段 h，按实际保留存储容量时间积一次分配。

- 选定流：完整安防录像机生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_recorder_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整后台办公工作站生命周期 (`office_life`)

实际台式或笔记本计算机、屏幕、键盘、指向设备及电源；排除收银计算机。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整后台办公工作站生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_office_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整无袋干式吸尘器生命周期 (`vacuum_life`)

实际电机、机身、电缆、软管、吸头、可重复使用集尘腔和滤芯；含按事件计量的滤芯更换，排除尘屑载体。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h；清洁趟次面积仅用于时段内受益方分配。

- 选定流：完整无袋干式吸尘器生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_vacuum_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整例行零售天平生命周期 (`balance_life`)

实际天平、秤盘、电源，排除另列校准砝码组；排除专门增量 LCA 研究设备。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整例行零售天平生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_balance_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整例行温湿度记录仪生命周期 (`logger_life`)

一台实际多通道设备，含探头、电池及外壳；同区通道不得分别计入整机时间。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备时段 h，按服务区域并集的互不重叠面积时间积一次分配。

- 选定流：完整例行温湿度记录仪生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_logger_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整可重复使用残余废物收集桶生命周期 (`bin_life`)

实际桶体、盖、轮及可重复使用内胆；排除本路线禁止的一次性内衬袋。 完整生命周期来源 V_asset 包含制造、安装、实际维护、自身运输及终端处理；排除当前运行。 固定暴露驱动量：实物设备保留时段 h，按保留桶容积时间积一次分配。

- 选定流：完整可重复使用残余废物收集桶生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_bin_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整例行密度计量定容器生命周期 (`volume_vessel_life`)

实际校准定容器的器体、封盖及校准事件；库存及扣皮重不排除自身生命周期。 完整制造、安装、事件维护、校准、自身运输和终端来源排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整例行密度计量定容器生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_volume_vessel_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整例行液温探头生命周期 (`temperature_probe_life`)

实际液温探头、读数器、电池及外壳，独立于室内湿度记录仪。 完整制造、安装、事件维护、校准、自身运输和终端来源排除当前运行。 固定暴露驱动量：实物设备保留时段 h。

- 选定流：完整例行液温探头生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_temperature_probe_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整例行校准砝码组生命周期 (`calibration_weights_life`)

实际原厂配套砝码组，含盒、认证质量砝码及表面处理，排除天平。须有完整对象身份、物料清单、原生D及全部生命周期事件；不得虚构天平集成来源。

- 选定流：完整例行校准砝码组生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_calibration_weights_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整店铺固定灯具生命周期 (`luminaire_life`)

实际灯光源、灯具本体、驱动器、透镜及安装紧固件；排除建筑电线及当前电力。

- 选定流：完整店铺固定灯具生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_luminaire_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 完整店铺无加热通风风扇生命周期 (`ventilation_fan_life`)

实际风扇电机、外壳、叶片、防护、控制及安装件；无供暖、制冷或制冷剂阶段。

- 选定流：完整店铺无加热通风风扇生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：sum_asset_ventilation_fan_life f_asset_pool/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

## 7. 分配与共产品处理
| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `pool_and_direct` | all inventory rows | 在观察销售前冻结前瞻池pool_h=(店铺、配置、染批、期间、用途)，失败、闲置、闭店及零产出队列保留在同配置汇总中。优先直接实测精确范围细分，定义共享来源前先移除直接量及其互不重叠受益方驱动量。按实际来源、阶段及分支执行分配：完整来源盘点及精确直接责任图证明share_branch_shared_quantity=0时，q_h=q_direct_h，不求值也不要求该不存在分支的共享驱动比值。已知零且不存在的分支，仅凭原始范围、计量或不存在证据贡献零，不能由缺失字段判零。share_branch_shared_quantity>0时，q_h=q_direct_h+q_shared*d_h/sum_all(d)；原始同阶段驱动分母须覆盖全部实际受益方，包括未用及失败保留量，且单位相同、已知、有限并严格为正。完整正分母已知时目标d_h=0是有效零目标份额，不得删除整个来源。来源范围、数量、责任或分支存在性未知、来源数量为负，或正共享量对应零、未知或不完整分母，均为不完整；保留全部来源资源调查，不得默认零、均分、删除或捏造分母。本条件分支执行规则适用于关联电、水、载体、数字、质检、资产和卫生纸方法中每个共享或使用前损失加权项。记录share_branch_ID、来源、阶段、单位、实际直接和共享划分、精确直接责任图、零不存在及未知证据。全部归属量及外部受益方量之和须回到原始实测来源。供应原生D、寿命L、最终全历史暴露分母及共同Q在使用对应来源或归一化时，仍分别须已知、有限且严格为正；直接责任或零共享分配不豁免这些条件。供应方名称不同不证明阶段不重叠。 | ghg-product-2011 |
| `original_ownership` | failed_original; supplier_return; loaded_carriage; empty_carriage; idle_carriage | 保留每个original_ID及供应方发货来源向量W_i、实际计数D_i和完整原球及腰封物料清单，声明纤维混合物基准、实际供应材料数据、制造路线、地区、染批及处理。要求原始运输箱同质；同来源次级纸箱或薄膜数量、向量、原生D及实际球数n须守恒。原球本体W_ball加实际纸箱及薄膜B/D/n，或已证明含该份额的完整原球当量W，两者互斥；不得重复，也不得用标称球质量乘羊毛因子。截止时每原球恰有一个当前责任S(最终有效验收服务)、F(已确认零售商失败、遗失或牺牲责任)、T(有文件的持续接收方)或O(开放)。N_F=sum indicator_F；W_F=sum W_i*indicator_F。N_F>0时failed_original的N_F/Q绑定W_F/N_F；穷尽ID证明N_F=0才省略展开，未知不得为0。原始入场I按同一独占责任并用transport_activity一次归属，独立于W。完整原始来源沿最终责任归属，后续碎片不得各自重得W。后续撤销验收或迟退须修改原始分子、分母和历史责任，不得向新队列再计费。仍有效S的顾客回收为独立下游用途；打开退回既不自动为F也不自动为废物。 | rowan-kid-classic; ghg-product-2011 |
| `asset_lifetime` | assets | 每一实际同质asset_ID、型号及物料清单保留一个完整实物生命周期向量V_asset，原生D_asset=1实际对象(用实际完整对象数量恢复供应方B_native/D_native)，不得以无关维修质量之和代替。记录实际制造和安装、各维护、更换和校准事件、自身入场、逆向及报废运输、实际接收状态的处理向量；排除店铺当前运行、商品和其他具名资产。建筑终端载体为接收方实际拆除材料，不是完整建筑；设备直接退役净称重已排除拆走部件。运输在资产分子按transport_activity，完整或部分处理按treatment_activity，不能被一般时间分配覆盖。逐时段记录整机暴露及卡片指定驱动量的互不重叠受益方分配：设备小时量先量整时段dt，再按全部实际同机保留秒数划分；摄像机按冻结的互不重叠视场面积时间积；录像机按保留存储字节时间积；吸尘器在实测时段内按实际趟次清洁平方米；记录仪以同一时刻服务区域并集的面积时间积一次分配，不重复通道；桶按保留实物容积时间积。地面、货架及柜台按卡片指定净平面几何。e_asset_h为指定单位的实测分配暴露之和；L_asset为同单位、有证据的完整预期寿命暴露，含闲置、其他场址和受益方。f_asset_h=e_asset_h/L_asset；累计份额<=1。寿命或物料清单变化时，对每条历史f_old*V_old以f_new*V_new替换并记delta，不重启制造。退役使用f_final_h=e_actual_h/sum_all_history(e_actual)；实际未知或残余暴露保持不完整，不归退役期间。终端载体及事件运输、维护仅沿同一寿命份额一次，不再乘制造份额。当前购入和退役计数、整向量守恒仅为核验，不另计资产耗用。完整包须核实全部组分、阶段及实际事件资源，不得虚构既有供应方；实际来源未解即不能完成数据集。 固定卡映射：building_life=实测互不重叠的净服务地面面积时间积 m2*h; rack_life=实测互不重叠的保留货架占地面积时间积 m2*h；垂直层板不得重复计入占地; counter_life=实测互不重叠的保留柜台平面面积时间积 m2*h; till_life=实物设备保留时段 h; payment_life=实物设备保留时段 h; scanner_life=实物设备保留时段 h; router_life=实物设备保留时段 h; camera_life=实物设备时段 h，按冻结视场受益方图一次分配; recorder_life=实物设备时段 h，按实际保留存储容量时间积一次分配; office_life=实物设备保留时段 h; vacuum_life=实物设备保留时段 h；清洁趟次面积仅用于时段内受益方分配; balance_life=实物设备保留时段 h; logger_life=实物设备时段 h，按服务区域并集的互不重叠面积时间积一次分配; bin_life=实物设备保留时段 h，按保留桶容积时间积一次分配; volume_vessel_life=实物设备保留时段 h; temperature_probe_life=实物设备保留时段 h。 calibration_weights_life=一组实物砝码保留时段h，按全部受益方保留秒数一次分配，以同单位全历史e/L归属。 luminaire_life及ventilation_fan_life采用完整实物设备h，按全部受益方实际保留秒数划分，以同单位全历史e/L归属。建筑来源排除两者；若建造方或供应方整建筑向量包含两者，须取得实际核实组分及阶段向量并保持整来源守恒，不得以任意质量、价值或设备数拆环境向量。 每卡受益方细分前按pool_and_direct及asset_amount执行：精确实测直接暴露直接保留；有来源证据的零剩余共享暴露不求受益比值，正剩余共享暴露仍用原固定物理驱动量及完整正分母。这绝不豁免预期或最终寿命分母及供应原生D。 | ghg-product-2011 |
| `transport_activity` | transport; assets | 使用实际路段、车次的来源→托运批→事件→原始用途责任人层级。每一层l均选同模式驱动量d_l：载货=实际匹配载荷吨数*实际路段km；空载=出发前冻结的因果保留载货容量*实测空载km；动力开启静止=另行冻结的保留容量*实际动力开启静止h。证据必须证明约束容量单位kg或m3，同层全部受益方保持同一实测容量单位，包含失败及未用保留量和完整有限正分母。载货不等于满载。来源层A_source保留实际载货tkm、空载vehiclekm或静止vehicleh。A_next=A_parent*d_next/sum_all_at_same_layer(d)。已归托运批、事件或最终责任人的来源从其实际已归属A_assigned开始，仅跳过有证据已应用的层，继续其余匹配层。不得省略份额却改用整来源活动量；不得以当前废物kg的0/0或载货份额分配空载及静止。供应原生D_transport与B_transport独立：原始向量=B_transport*A_owner/D_transport。原始入场仅F责任的I_F纳入RETAIL；逆向及服务车次保留实际原事件责任，不因后续S/F/T/O改写。资产运输先进入V_asset再乘寿命份额。独立来源ID、实际载货、空载及静止覆盖和阶段重叠表防止重复供应已含燃料、资本及空载段；覆盖未解为不完整。 分支执行保持上述完整物理设计：仅完整原车次及阶段证据证明某模式实际活动为零时才可判该模式不存在，不求其分配比值。正空载或静止车辆活动不得因当前载荷或目标驱动为零而判不存在。精确最终责任人已归属实际活动保留已应用层；其余每个正共享层仍用原同模式驱动量及完整、已知、有限正分母。模式、活动或覆盖未知为不完整，不得为0。 | ghg-product-2011 |
| `treatment_activity` | treatment; hygiene; residual; assets | 发出D、独立称量的接收方进场R、实物退回载体及唯一实际完成处理的原始处理前份额U是不同门。完整服务卡仅按每份额及完成阶段的U一次计量；来源→托运批→载体→责任人每层均按kg的U_target/sum_all_completed_U，不用全部收货或发出kg。即使U=0，实际部分、拒收或中止接卸处理资源H仍保留：测原始同阶段资源h，每一适用层按实际已识别份额kg*实际停留秒数，分母完整、同单位、有限且为正；或保留精确直接实测H_assigned，不再重复已应用份额。不得先归目标h再乘一次目标/来源份额。供应D_U kg及B_U匹配完整实际阶段；D_H h及B_H匹配实际执行的部分阶段，并有精确非重叠ID。已归属来源从实际归属量开始，仅应用余下层。收货或发出均不证明完成；U或份额状态未知即不完整。状态改变的退回载体须新核实载体和责任图；实际运输仍按transport_activity。终端资产处理先进入V_asset再乘一次寿命份额。 仅完整唯一完成及来源阶段账证明完全没有实际完整处理来源U时，才为不存在的完整服务分支，不求完成U比值；仅U_target=0不证明整来源不存在。即使U=0，全部实际执行部分、拒收及接卸资源仍保留，并按原同阶段资源及份额停留方法。精确直接最终责任实际已归属U/H仅跳过有文件已应用层；余下每正共享完整或部分层保留原完成U或同阶段kg*秒驱动量及完整、已知、有限正分母。来源范围、完成或资源未知仍不完整。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议
| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | retail_service; failed_original; supplier_return | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; original_ID; final_valid_acceptance; acceptance_ID; acceptance_time; revocation_ID; revocation_time; cutoff; opening_goods; received; internal_in; customer_return; physical_customer_handover; supplier_return; physical_other_transfer; condemnation_to_held; confirmed_missing_goods; observed_close; opening_held; weighed_condemnation; returned_waste; other_source_held; independently_observed_state_change; dispatched_waste; sample_exports; confirmed_missing_held; observed_held_close; W_i; D_i; supplier_original_BOM; supplier_material_basis; supplier_route; supplier_region; dye_lot; original_packing_B; original_packing_D; carton_ball_count_n; original_source_mode; owner_indicator; I_i; background_receipt; actual_original_gross_kg; gross_scale_calibration; label_snapshot; classification_shop_evidence; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; state_pair_ID; state_retained_portion_ID; state_retained_source_ID; state_same_portion_identity_evidence_ID; state_container_ID; state_pair_start_UTC; state_pair_end_UTC; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_event_free_evidence_ID; state_no_add_remove_sample_transfer_evidence_ID; state_scale_ID; state_calibration_ID; state_checkweight_before_ID; state_checkweight_after_ID; state_pair_clock_ID; state_pair_clock_sync_record; state_original_pool_version; state_pair_coverage_ID; state_environment_log_ID | 在收货、各毛实物移动、状态修改及截止对每original_ID全数记录。拍实际型号、颜色和染批标签，核实实体专门零售及原始供应物料清单和发货向量，按不同ID计数，以例行校准天平及前后核验砝码称完整原包装毛重。使用供应方实际逐原球数量及包装记录，不作抽样扩张或标称装量换算。独立盘商品数和称暂存状态，识别牺牲样品及实际去向；保留仅观察基准和同原始对象状态变化端点记录。 每state_pair_ID须对同一已识别保留来源、份额及容器独立读取配对毛重和皮重端点kg及UTC；核对精确区间内完整无加入、移出、取样及转移事件账、原天平校准和核验砝码、同步时钟及环境日志。仅按custody_balance汇总已接纳互不重叠实际配对差，不由整体库存差倒推；缺失配对保持不完整。 | Item(s) 商品或事件；kg毛质量、暂存及来源；原生向量单位；无量纲责任份额 每项向量交换分别记录native_unit_r及原生参考D单位。 配对状态毛重、皮重、净重及差值kg；端点UTC时间戳；校准、时钟及身份证据ID。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_power | facility | store_ac | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; meter_ID; interval_ID; meter_start; meter_end; documented_reset_replacement; mean_active_W; delta_seconds; mode; nesting_map; direct_kWh; shared_kWh; served_floor_m2h; all_served_floor_m2h; reserved_device_seconds; all_reserved_device_seconds; plant_absence_register; landlord_records; all_period_area_inspections; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag | 读取校准累计表初末值、复位或更换及区间；另一互斥模式记录实有功平均W和同步时钟实测秒。记录真实嵌套或独立线路图，分开有功、闲置及固定来源子池，测受益方几何和保留设备时间。检查全服务区域及期间和房东合同，证明设备实际不存在。 | kWh表值；W有功功率；s时间；m2*h地面驱动量；设备s；MJ向量；无量纲份额 每项向量交换分别记录native_unit_r及原生参考D单位。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_hygiene | hygiene | water_supply; hand_soap; soap_container; sanitary_effluent; toilet_tissue; tissue_core; tissue_wrap | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; water_start; water_end; reset_replacement; full_vessel_kg; empty_vessel_kg; calibrated_volume_m3; actual_temperature; direct_water_kg; shared_water_kg; personseconds_h; all_personseconds; pass_cleaned_m2_h; all_pass_cleaned_m2; container_ID; source_portion_ID; supplier_fill_m0; source_state_kg; final_source_export_kg; confirmed_missing_source; handwash_count_h; all_handwash_count; reserved_containercount_h; all_reserved_containercount; first_opening_ID; preuse_loss_ID; soap_source_vector; container_source_vector; source_native_D; stage_overlap_ID; direct_firstuse_kg_h; shared_firstuse_kg; preuse_loss_source_kg; reservoir_before_kg; reservoir_after_kg; measured_refill_kg; measured_return_kg; measured_spill_kg; carrier_ID; consignment_ID; dispatch_event_ID; receiver_ID; V_eff; rho_eff; eff_full_vessel_kg; eff_empty_vessel_kg; eff_calibrated_volume_m3; eff_temperature; eff_solids_coverage; gross_dispatch_kg; tare_dispatch_kg; direct_carrier_kg; shared_carrier_kg; source_portion_kg_h; all_source_portion_kg; frozen_owner_map; carrier_state; return_state_map; enclosure_inspection; water_meter_ID; water_interval_ID; water_register_mode; soap_formula_BOM; water_density_validation; source_origin_map; eff_meter_start; eff_meter_end; eff_reset_replacement; eff_meter_ID; eff_interval_ID; roll_ID; sheet_ID; N_sheet_original; B_paper; D_paper; core_B; core_D; wrapper_B; wrapper_D; wrapper_original_netkg; paper_source_segment; uniform_sheet_evidence; original_roll_BOM; firstuse_sheetcount_direct_h; firstuse_sheetcount_shared; preuse_lost_sheetcount; reserved_rollcount_h; all_reserved_rollcount; roll_first_opening_ID; roll_preuse_loss_ID; sheet_source_stock_fate; original_roll_source_conservation; packaging_exact_owner_map; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; direct_preuse_loss_kg_h; direct_preuse_lost_sheetcount_h | 在区间端点读取独立供水和排水表及实际复位记录。分别以校准容积、满减空容器称重、实际温度、代表固体及重复稳定性证据确定供水和完整污水同状态密度。例行定容器和液温探头各有具名生命周期卡；专用LCA容器或探头如按预先独立研究边界排除，必须披露，不得悄然遗漏。取得逐原容器供应皂液直接灌装记录和完整配方及容器组分向量；称数实际互斥来源库存及洗手或清洁事件。 对tissue_firstuse全数记录实际原卷或张ID、首次使用事件计数、直接来源原生数量及未用、打开、暂存纸张库存；以校准来源记录独立测原纸芯、包裹净量及完整原始制造组分向量。记录实际卫生受益方人秒及冻结纸卷保留量，不用标签数或任意抽样扩张。 | m3供排水；kg水、皂液或载体；kg/m3密度；摄氏度；Item(s)容器或洗手；人*s；m2趟次；原生向量单位 每项向量交换分别记录native_unit_r及原生参考D单位。 Item(s)实际原张、纸芯及纸卷；kg原包裹及来源组分，分别保留纸、芯及包裹原生D和向量单位。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_residual | residual | residual_carrier | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; original_ID; opening_goods; received; internal_in; customer_return; physical_customer_handover; supplier_return; physical_other_transfer; condemnation_to_held; confirmed_missing_goods; observed_close; opening_held; weighed_condemnation; returned_waste; other_source_held; independently_observed_state_change; dispatched_waste; sample_exports; confirmed_missing_held; observed_held_close; carrier_ID; consignment_ID; dispatch_event_ID; receiver_ID; V_eff; rho_eff; eff_full_vessel_kg; eff_empty_vessel_kg; eff_calibrated_volume_m3; eff_temperature; eff_solids_coverage; gross_dispatch_kg; tare_dispatch_kg; direct_carrier_kg; shared_carrier_kg; source_portion_kg_h; all_source_portion_kg; pass_cleaned_m2_h; all_pass_cleaned_m2; personseconds_h; all_personseconds; frozen_owner_map; carrier_state; return_state_map; enclosure_inspection; receiver_signed_acceptance; receiver_source_constituents; source_stock_fate_map; eff_meter_start; eff_meter_end; eff_reset_replacement; eff_meter_ID; eff_interval_ID; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; state_pair_ID; state_retained_portion_ID; state_retained_source_ID; state_same_portion_identity_evidence_ID; state_container_ID; state_pair_start_UTC; state_pair_end_UTC; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_event_free_evidence_ID; state_no_add_remove_sample_transfer_evidence_ID; state_scale_ID; state_calibration_ID; state_checkweight_before_ID; state_checkweight_after_ID; state_pair_clock_ID; state_pair_clock_sync_record; state_original_pool_version; state_pair_coverage_ID; state_environment_log_ID | 在发出独立称实际整托运批毛重和皮重，并用可溯源校准秤称实际退回、期初及期末暂存载体。保留精确原始组分、趟次及来源责任图和接收方签字接受；不由产生量或暂存量倒推发出。对无事件同一保留份额独立称状态变化；检查密闭吸尘、滤芯操作并记录实际逃逸。 商品计数及液体观察仅为cp_goods或cp_hygiene原始记录的只读核验视图；单过程视图不得重复原测量、分配或归一化。 每state_pair_ID须对同一已识别保留来源、份额及容器独立读取配对毛重和皮重端点kg及UTC；核对精确区间内完整无加入、移出、取样及转移事件账、原天平校准和核验砝码、同步时钟及环境日志。仅按custody_balance汇总已接纳互不重叠实际配对差，不由整体库存差倒推；缺失配对保持不完整。 | kg毛重、皮重、整载体、来源份额及库存；m2清洁趟次；原生向量单位；无量纲份额 只读核验：Item(s)商品；m3污水；kg/m3密度；摄氏度；人*s；所有向量交换逐项记录native_unit_r和各供应参考D单位。 配对状态毛重、皮重、净重及差值kg；端点UTC时间戳；校准、时钟及身份证据ID。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_ict | ict | network_access; payment_attempt; admin_service; security_capture; security_storage; receipt_delivery | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; connection_ID; connection_h; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; attempt_ID; line_processing_seconds_h; all_attempt_line_seconds; job_ID; executed_processing_h; job_line_seconds_h; all_job_line_seconds; frame_ID; footprint_m2_h; all_footprint_m2; coverage_seconds; frozen_capture_map; actual_bytes; retention_h; storage_mode; stage_byteh_h; all_stage_byteh; provider_B; provider_D; assigned_activity; attribution_level; overlap_ID; receipt_attempt_ID; receipt_line_seconds_h; all_receipt_line_seconds; B_receipt; D_receipt; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; digital_direct_activity_h; residual_shared_activity; direct_shared_activity_partition_ID; digital_activity_unit; digital_row_id | 导出供应连接、尝试、作业、帧及存储唯一事件日志，以及实际执行阶段完整原始B/D。独立计时行处理及保留终端秒，量视场面积及精确覆盖节律，冻结全部受益方图，记录实际字节和保留时钟。比较组分、事件、本地资产及本地表计重叠ID；有摄像机或路由器不意味着存在供应服务。 | h连接、处理或保留；s保留、行处理或覆盖；Item(s)尝试及帧；m2视场；bytes；GB*h；供应原生D及向量单位 每项向量交换分别记录native_unit_r及原生参考D单位。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_qa | qa | qa_job | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; QA_job_ID; original_ID; executed_QA_h; reserved_processing_seconds_h; all_reserved_processing_seconds; execution_stage; sample_ID; actual_fate; provider_B_QA; provider_D_QA; overlap_ID; attribution_level; assigned_QA_h; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; QA_shared_resource_h; environment_log_ID; logger_asset_ID; environment_probe_ID; environment_zone_ID; environment_original_ID_map; environment_timestamp_UTC; environment_temperature_degC; environment_RH_percent; environment_actual_cadence_s; environment_gap_start_UTC; environment_gap_end_UTC; environment_gap_reason; environment_clock_ID; environment_clock_sync_record; environment_calibration_ID; environment_resolution; environment_uncertainty; environment_coverage_start_UTC; environment_coverage_end_UTC | 计时每实际例行或外部质检尝试和阶段，包括重复、中止及无结果，识别原球、样品及最终去向。取得原始签字作业范围、实际执行B/D和资源记录。检查实验室方法、校准及实际原生单位；运输、处理及生命周期阶段按各固定物理方法并精确去重。 在完整所需期间，导出已识别记录仪、探头及区域图的实际带时间戳现场摄氏温度和相对湿度百分比读数；保留观察节律、全部缺口及原因、时钟同步、原校准、分辨率、不确定性及状态配对环境日志链接。不得将缺失区间插值成观察数据。 | h实际执行资源；s保留；Item(s)作业或原球；kg样品载体；供应原生D及向量单位 每项向量交换分别记录native_unit_r及原生参考D单位。 环境温度摄氏度；相对湿度百分比；实际节律和缺口时长s；观察及覆盖UTC时间戳；校准和不确定性使用对应摄氏度及相对湿度百分比。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_transport | transport | loaded_carriage; empty_carriage; idle_carriage | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; trip_ID; segment_ID; transport_mode; source_extent; source_activity; actual_assigned_activity; applied_layers; hierarchy_parent_ID; layer_ID; payload_t_h; all_payload_t; measured_distance_km; frozen_capacity_h; all_frozen_capacity; capacity_unit; measured_powered_idle_h; original_owner_map; provider_B_transport; provider_D_transport; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag | 保留实际来源、托运批、事件和责任人车次层级及归属层次；读取里程计或GPS路段、实际称重载荷、单独计时动力开启静止，及空载或静止出发前签字约束容量保留台账。每层均测同模式驱动量；供应实际已归属量和原生B/D互相独立。审计失败和未用保留量及供应已含阶段。 | t载荷；km路线；h动力开启静止；kg或m3保留约束容量；t*km载货；vehicle*km空载；vehicle*h静止；同模式驱动量单位；供应D及向量单位 每项向量交换分别记录native_unit_r及原生参考D单位。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_treatment | treatment | effluent_full; residual_full; effluent_partial; residual_partial | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; receiver_ID; carrier_ID; consignment_ID; original_portion_ID; dispatch_D_kg; receiver_R_kg; returned_carrier_kg; completion_ID; completion_stage; original_preintake_U_kg; source_U_total_kg; resource_h; portion_kg; residence_seconds; all_same_stage_portion_kg_seconds; treatment_extent; actual_assigned_treatment; applied_layers; original_owner_map; provider_B_U; provider_D_U; provider_B_H; provider_D_H; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag | 在接收方独立称处理前进场，保留原份额ID及实际退回或改变状态。读执行和唯一完成记录识别U；独立计量实际部分资源h及同阶段各份额停留秒，即使没有完成。核实接收方实际完整或部分原生范围、B/D及每分配层分母，不得由收货推断完整处理。 | kg发出、进场、退回、U及份额；s停留；kg*s同阶段驱动量；h实际资源；供应D_U kg及D_H h与向量单位 每项向量交换分别记录native_unit_r及原生参考D单位。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |
| cp_assets | assets | building_life; rack_life; counter_life; till_life; payment_life; scanner_life; router_life; camera_life; recorder_life; office_life; vacuum_life; balance_life; logger_life; bin_life; volume_vessel_life; temperature_probe_life; calibration_weights_life; luminaire_life; ventilation_fan_life | 实际来源及事件账 | source_ID; stage_ID; event_ID; constituent_ID; purpose_ID; pool_ID; version; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_version; native_unit_r; asset_ID; model; BOM; native_object_quantity; B_native; D_native; event_vector; interval_start; interval_end; device_interval_h; reserved_seconds_h; all_reserved_seconds; served_floor_m2; reserved_rack_footprint_m2; reserved_counter_plan_m2; geometry_duration_h; FOV_footprint_m2_h; all_FOV_footprint_m2; capture_coverage_s; reserved_storage_byteh_h; all_reserved_storage_byteh; pass_cleaned_m2_h; all_pass_cleaned_m2; logger_union_m2_h; all_logger_union_m2; reserved_bin_m3h_h; all_reserved_bin_m3h; exposure_e_h; expected_lifetime_L; actual_e_h; all_history_actual_e; f_old_h; V_old; maintenance_ID; maintenance_resources; calibration_ID; retirement_carrier_state; retirement_net_kg; terminal_receiver; lifetime_replacement_ledger; all_beneficiaries; presence_absence_evidence; inventory_row_id; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; asset_direct_exposure; asset_shared_exposure; asset_exposure_unit; asset_direct_shared_partition_ID | 全数记录实际型号、序列号和实物组分、购入及供应原生分母、安装、逐事件维护、校准、运输、退役载体及处理。量实物几何、时段时钟和保留量、全部实际受益方并集图及卡片固定驱动量，保留预期寿命依据和累计全历史暴露及版本账。一台多通道记录仪只有一个实物设备时段。审计完整向量及实际互不重叠阶段ID；来源未解阻断完整数据集。 | Item(s)不同完整对象；kg载体；h设备时段；s保留或覆盖；m2几何；m2*h建筑、货架及柜台；bytes*h存储驱动量；m3*h桶；同单位e/L；供应原生D及向量单位 每项向量交换分别记录native_unit_r及原生参考D单位。 直接或共享分支数量以记录的share_branch_unit使用该实际来源原生单位；分支标志及证据ID无量纲。 | 每来源时段、事件及截止；连续设备日志保留实际节律和缺口 | 完整前瞻期间，含失败、闲置、闭店及关联全历史资产和来源修改 | 实际店铺及所有直接、共享、供应、接收服务区域和受益方 | 每参考流 | 未舍入原始表值、称重、时钟及校准；完整ID、阶段及状态对账和实际来源及接收方签字范围 |

### 计算规则
| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `service_count` | retail_service | Q=截止时final_valid_acceptance=true的不同original_ID数；重复销售时每原球至多贡献1。验收要求完整正确型号、色号及批次、实际原厂腰封、无污染及损伤、买方交接及已记录合格验收。撤销验收即移除有效性，即使没有实物退回。仅财务退款或折扣不撤销有效性。不得再从已最终有效ID减一次撤销；Q=0不可归一化，其完整分子须留在前瞻同配置池。 | original_ID; final_valid_acceptance; acceptance_ID; acceptance_time; revocation_ID; revocation_time; cutoff; pool_ID | Q | ghg-product-2011 |
| `custody_balance` | retail; supplier_return | 采用仅商品的实物球数账：expected_close=opening_goods+received+internal_in+customer_return-physical_customer_handover-supplier_return-physical_other_transfer-condemnation_to_held-confirmed_missing_goods；每实际事件按唯一(original_ID,event_ID)计数，内部转移ID汇总抵消。physical_customer_handover一次覆盖已验收及从未验收交接。无实物移动的撤销仅变更状态。signed_goods_residual=observed_close-expected_close，正为盈余、负为短缺，调查而不强行闭合。暂存废物独立kg账：expected_held_close=opening_held+weighed_condemnation+returned_waste+other_source_held+independently_observed_state_change-dispatched_waste-sample_exports-confirmed_missing_held；signed_held_residual=observed_held_close-expected_held_close。判废仅一次由商品转暂存，不是废物发出；当前质量含实际水分，不是干纤维。实际状态变化须对同一已识别保留份额在无事件时段前后独立称量，不得倒推残差。水分观察不得改原始来源基准。 N_return=实物supplier_return类别的不同(original_ID,event_ID)计数；仅状态修改不重复计数。 配对状态谱系必须完整：每state_pair_ID绑定同一state_retained_portion_ID、来源和实物组分及容器身份，在state_pair_start_UTC及state_pair_end_UTC独立端点读数，state_start_net_kg=state_start_gross_kg-state_start_tare_kg；state_end_net_kg=state_end_gross_kg-state_end_tare_kg。state_delta_kg=state_end_net_kg-state_start_net_kg；independently_observed_state_change=sum已接纳且互不重叠state_delta_kg，正增重及负减重均保留不钳零。两次校准端点称量关联state_scale_ID、state_calibration_ID和前后核验砝码记录、实际时钟和同步及state_environment_log_ID。完整事件账证据须证明区间无加入、移出、取样及转移，并为完全相同保留份额；整体暂存期末库存另行独立称量。份额改变或未识别、时段未观察、缺校准、时钟或无事件证明，均为不完整而非0；不得由库存闭合倒推端点或state_delta，也不得改冻结原始来源质量。共享协议视图仅一次读取相同原配对记录，不重复测量或归一化。 | original_ID; event_ID; opening_goods; received; internal_in; customer_return; physical_customer_handover; supplier_return; physical_other_transfer; condemnation_to_held; confirmed_missing_goods; observed_close; opening_held; weighed_condemnation; returned_waste; other_source_held; independently_observed_state_change; dispatched_waste; sample_exports; confirmed_missing_held; observed_held_close; state_pair_ID; state_retained_portion_ID; state_retained_source_ID; state_same_portion_identity_evidence_ID; state_container_ID; state_pair_start_UTC; state_pair_end_UTC; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_event_free_evidence_ID; state_no_add_remove_sample_transfer_evidence_ID; state_scale_ID; state_calibration_ID; state_checkweight_before_ID; state_checkweight_after_ID; state_pair_clock_ID; state_pair_clock_sync_record; state_original_pool_version; state_pair_coverage_ID; state_environment_log_ID | N_return; signed_goods_residual; signed_held_residual; state_start_net_kg; state_end_net_kg; state_delta_kg; independently_observed_state_change | ghg-product-2011 |
| `power_attribution` | store_ac | 每一互不重叠用电阶段j采用经校准分时电表kWh=end-start+有文件的复位或更换修正，或sum实测平均有功W*delta_seconds/3600000，不能把时长再积分一次。仅在已核实嵌套时才从父表减子表，每次仅减一次；独立不重叠表不得再减。优先直接细分。共享照明、无加热通风及物理固定线路按实际互不重叠服务地面m2*h；收银、网络、安防、行政和设备有功及闲置线路按实测同设备保留秒数。不得混合驱动量单位；分开有功、闲置及固定子池并回到父表，含闭店和失败期间。E_MJ=3.6*sum归属kWh。供应已含资产维护或远端服务能耗按精确阶段ID排除，不可按供应方整体排除。 每有功、闲置及固定子池按pool_and_direct执行：实测direct_kWh保持直接归属；已证shared_kWh=0的分支不求比值，正shared_kWh仅用原同阶段全部受益方地面或设备驱动量，并要求已知有限正分母。共享用电未知不得为0。分支条件不改变表值积分或最终能量及原生来源分母。 | meter_ID; interval_ID; meter_start; meter_end; documented_reset_replacement; mean_active_W; delta_seconds; mode; nesting_map; source_ID; direct_kWh; shared_kWh; served_floor_m2h; all_served_floor_m2h; reserved_device_seconds; all_reserved_device_seconds; pool_ID; stage_ID; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag | E_MJ | ghg-product-2011 |
| `water_and_soap` | water_supply; hand_soap; soap_container | 直接水表V_m3=end-start+reset_replacement，质量=V_m3*rho_supply，密度对应实际温度；以代表实际水的定容器满质量减同器空质量再除校准容积，独立测rho_supply。供水表已不含内部重复用水，不得再减。共享卫生事件按实测受益方保留人秒/同事件全部人秒；仅用水设施清洁按实际同趟清洁m2/全部同趟m2，优先直接细分，覆盖含未销售的全部实际受益方。皂液m0必须为供应方原容器逐件校准灌装直测记录，不用标签或抽样估计；来源账m0=累计最终来源组分外运+当前互斥密封未用、打开残留、已取用、保留膜层及暂存份额+confirmed_missing_source+signed_source_residual，残差为可用减已观察归账，正为可能缺失，负为可能多计。状态转移替换旧状态。G_h=sum直接首次使用来源kg+共享首次使用kg*实际同事件handwash_count_h/all_handwash_count+互斥使用前确认损失按冻结实际reserved_containercount_h/all_reserved_containercount归属；来源份额仅计一次。Soap_G=sum G_h；来源kg不含冲洗水及污物。Container_G按每container_ID首次打开或互斥的首次打开前整容器损失计唯一数，共享按同一冻结保留容器数驱动。瓶体、封盖、内衬、标签及胶黏剂向量独立于皂液，仅乘此计数一次。已证明整供应来源含容器时不得再加：先拆实际供应组分向量，否则保持不完整。实际湿载体质量不同于皂液kg。 明确记录别名：m0=supplier_fill_m0；直接及共享首次使用来源kg以特定事件分配储液器前后质量差独立称量，补充、退回及泼洒分别测量并保留原source_portion_ID，不得用平衡残差。G_h=direct_firstuse_kg_h+direct_preuse_loss_kg_h+soap_shared_h+soap_preuse_h。对所有事件应用并保留来源守恒；直接和共享集合互不重叠。 供水精确别名：V_m3=water_end-water_start+reset_replacement；rho_supply=(full_vessel_kg-empty_vessel_kg)/calibrated_volume_m3。firstuse_event_kg=reservoir_before_kg+measured_refill_kg+measured_return_kg-reservoir_after_kg-measured_spill_kg；泼洒及使用前损失分别保留实际来源责任。直接细分和共享事件总量须一次回到此独立取用量。 明确条件项分别执行：已证shared_firstuse_kg=0时soap_shared_h=0；否则仅在shared_firstuse_kg已知为正且完整all_handwash_count已知、有限、>0时计算shared_firstuse_kg*handwash_count_h/all_handwash_count。已证preuse_loss_source_kg=0时soap_preuse_h=0；否则仅在preuse_loss_source_kg已知为正且完整all_reserved_containercount已知、有限、>0时计算preuse_loss_source_kg*reserved_containercount_h/all_reserved_containercount。已证不存在的共享或损失分支不要求洗手或容器比值。实际直接使用前损失份额保留其精确实测责任量，并从仅表示剩余共享损失的preuse_loss_source_kg中剔除。水和完整容器事件来源各自按同一直接优先分支条件及原固定人秒、清洁面积或保留容器数驱动量执行；完全直接归属事件不求共享比值。来源未知保持不完整。零分支不替代供应原生D、实际容积校准或最终Q要求。 | water_start; water_end; reset_replacement; full_vessel_kg; empty_vessel_kg; calibrated_volume_m3; actual_temperature; direct_water_kg; shared_water_kg; personseconds_h; all_personseconds; pass_cleaned_m2_h; all_pass_cleaned_m2; container_ID; source_portion_ID; supplier_fill_m0; source_state_kg; final_source_export_kg; confirmed_missing_source; handwash_count_h; all_handwash_count; reserved_containercount_h; all_reserved_containercount; first_opening_ID; preuse_loss_ID; soap_source_vector; container_source_vector; source_native_D; stage_overlap_ID; direct_firstuse_kg_h; shared_firstuse_kg; preuse_loss_source_kg; reservoir_before_kg; reservoir_after_kg; measured_refill_kg; measured_return_kg; measured_spill_kg; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; direct_preuse_loss_kg_h | Water_kg; Soap_G; Container_G; signed_source_residual; G_h; soap_shared_h; soap_preuse_h | ghg-product-2011 |
| `carrier_dispatch` | sanitary_effluent; residual_carrier | Eff_D=sum实际互不重叠排水V_eff*rho_eff，先直接细分，否则清洁按同趟清洁m2份额，卫生运行按同事件人秒。Rho_eff须独立按实际同状态温度及代表性固体的定容称重测定，不是水密度。实测排水不再减供水或蒸发。Waste_D=sum实际托运批发出毛重减皮重净载体kg，先来源直接细分；混合完整载体共享责任按每实际来源组分称量kg/全部同载体实测份额，含带水分实物，合计回到整载体。共享吸尘尘屑先按实际趟次清洁m2归属，再以已归属份额进入载体，不再分一次。冻结载体、趟次、来源、用途、池和版本图；退回状态变化须新图。原始整实物D/R/退回及暂存质量保留为独立核验。容器残留及腰封处置不再次产生皂液制造或纱线背景。直接已发出kg不再减库存。接收方必须接受实际纺织品、纸、尘屑和塑料组分及状态、运输和处理范围，不得默认组成。内部纤维损失不成为室外排放；无袋密闭收集须检查外壳、过滤及尘屑操作，若观察到逃逸，须先增加实测匹配介质方法才可完整。 精确独立排水表：V_eff=eff_meter_end-eff_meter_start+eff_reset_replacement；rho_eff=(eff_full_vessel_kg-eff_empty_vessel_kg)/eff_calibrated_volume_m3，对应实际eff_temperature及代表eff_solids_coverage。不得把供水表复用为排水观察。 每一实际Eff_D、Waste_D及尘屑趟次分别按pool_and_direct执行：保留精确责任人实测直接量；已证剩余共享载体或趟次量为零时不求比值。仅正剩余共享量使用原同事件人秒、同趟m2或同状态整载体来源份额kg分母，其总量须完整、已知、有限且为正。正共享材料对应未知或零分母时仍不完整并保留。不得据此把缺失D/R/U或状态图改为零。 | carrier_ID; consignment_ID; dispatch_event_ID; receiver_ID; V_eff; rho_eff; eff_full_vessel_kg; eff_empty_vessel_kg; eff_calibrated_volume_m3; eff_temperature; eff_solids_coverage; gross_dispatch_kg; tare_dispatch_kg; direct_carrier_kg; shared_carrier_kg; source_portion_kg_h; all_source_portion_kg; pass_cleaned_m2_h; all_pass_cleaned_m2; personseconds_h; all_personseconds; frozen_owner_map; carrier_state; return_state_map; enclosure_inspection; eff_meter_start; eff_meter_end; eff_reset_replacement; eff_meter_ID; eff_interval_ID; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag | Eff_D; Waste_D | ghg-product-2011 |
| `digital_services` | ict | Net_h=sum直接网络活动+sum network_shared_h，对每原始时段计算，保留未用和失败保留量。Pay_n=sum直接支付活动+sum payment_shared_h，含拒绝、重复授权和零成功期。Admin_h=sum直接行政活动+sum admin_shared_h，含失败和闲置保留工作。Capture_n=sum直接帧活动+sum frame_shared_h；仅正剩余共享帧来源使用FOV_h=实际互不重叠受益方footprint_m2*coverage_seconds/同帧全部互不重叠footprint_m2*coverage_seconds，在采集时冻结并含空保留区域和全部受益方；帧数为原生D_capture，不是文件数或成功告警数。Store_GBh=sum实际bytes/10^9*retention_h*原始冻结采集责任图；GiB按实际2^30字节换算，不是10^9。存储直接来源模式与整供应来源*目标实测同阶段byteh/全部实测同阶段byteh模式互斥。互联网、支付、行政、采集及存储分别保留原始B/D；远端资本及能耗保留，除非证明与实际本地表计、资产及阶段精确重叠。现场AC、摄像机、NVR和CPE在facility及assets卡，若服务向量含这些，仅剔除一次；本地自制服务无独立外购阶段时不得虚构供应方。有证据才能认定独立服务不存在，未知来源不得为0。 Receipt_n=sum直接收据活动+sum receipt_shared_h，按该实际尝试计算，含失败、重复发送及全部实际购物篮受益方。原收据供应原生D_receipt为尝试次数，保留自身互不重叠B_receipt，含远端投递及存储阶段；与行政或支付重叠阶段按精确阶段ID排除。 条件执行：每个已显示网络、支付、行政、帧及收据份额仅为先剔除有文件的精确最终责任人实际直接活动及互斥ID后的剩余共享来源分支；最终活动为digital_direct_activity_h加条件共享贡献。保留来源实际assigned_activity及原生单位，不得省略份额而改用整来源量。已证共享分支为零时，不求终端、行、视场及存储比值。正共享分支分别保留原保留终端秒、同尝试行秒、同作业行秒、冻结同帧视场面积时间积、同收据尝试行秒或同阶段byteh，其分母须完整、已知、有限并为正。直接及共享来源ID和活动量须回到原整来源；未知保持不完整。存储直接来源模式及任何直接采集责任图用实际已归属byteh；剩余聚合来源模式用原同阶段byteh条件份额及冻结采集责任仅一次。本分支规则不豁免供应原生D，也不删除实际失败执行。 直接和共享量按digital_activity_unit分型，分别为连接h、支付或收据尝试Item(s)、处理h、帧Item(s)或存储GB*h，不得相加不同服务单位。 精确分支别名按实际digital_row_id及来源阶段记录，绝不跨服务混加：直接网络、支付、行政、帧及收据活动分别是该行实测digital_direct_activity_h，单位digital_activity_unit；原证据证明residual_shared_activity=0时条件*_shared_h贡献为0，否则仅residual_shared_activity>0且完整同模式分母已知、有限并为正时，以residual_shared_activity乘该行原固定终端、尝试、作业、视场或收据驱动比。原整实际活动等于互不重叠直接量加residual_shared_activity；来源范围未知为不完整。所列分支方程为条件执行，不是预先计算0/0。 residual_shared_activity已知为正时，保留的精确逐行方程为network_shared_h=residual_shared_activity*reserved_endpoint_seconds_h/all_reserved_endpoint_seconds；payment_shared_h=residual_shared_activity*line_processing_seconds_h/all_attempt_line_seconds；admin_shared_h=residual_shared_activity*job_line_seconds_h/all_job_line_seconds；frame_shared_h=residual_shared_activity*FOV_h，FOV仍按原同帧互不重叠面积及覆盖图；receipt_shared_h=residual_shared_activity*receipt_line_seconds_h/all_receipt_line_seconds。仅使用实际digital_row_id及原生单位对应的一式，分母须完整、已知、有限并为正。已证剩余分支为零时，所有这些正分支比值包括FOV_h均不求值。 | connection_ID; connection_h; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; attempt_ID; line_processing_seconds_h; all_attempt_line_seconds; job_ID; executed_processing_h; job_line_seconds_h; all_job_line_seconds; frame_ID; footprint_m2_h; all_footprint_m2; coverage_seconds; frozen_capture_map; actual_bytes; retention_h; storage_mode; stage_byteh_h; all_stage_byteh; provider_B; provider_D; assigned_activity; attribution_level; overlap_ID; source_ID; pool_ID; version; receipt_attempt_ID; receipt_line_seconds_h; all_receipt_line_seconds; B_receipt; D_receipt; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; digital_direct_activity_h; residual_shared_activity; direct_shared_activity_partition_ID; digital_activity_unit; digital_row_id | Net_h; Pay_n; Admin_h; Capture_n; Store_GBh; Receipt_n; network_shared_h; payment_shared_h; admin_shared_h; frame_shared_h; receipt_shared_h | ghg-product-2011 |
| `qa_activity` | qa_job | QA_h=sum实际执行检验资源h，直接归原始用途，或在同原作业内按实际reserved processing seconds_h/全部同阶段实际保留秒数分配；保留失败、中止、无结果尝试和牺牲原球ID去向。精确供应B_QA/D_QA须描述执行阶段，保留完整原生作业参考，不得乘仅成功系数。仅按精确ID排除另测本地电力及具名资产阶段；远端实验室资本、能耗、实际试剂和样品载体仍在有界作业来源。QA来源内运输、处理和资产阶段须各按transport_activity、treatment_activity及asset_lifetime，不能用一般处理时间分配。来源组成或完成未知阻断完整数据。 精确直接assigned_QA_h保留，不求处理秒比值。定义QA_shared_resource_h前先剔除这些直接阶段量及ID。已证QA_shared_resource_h=0时该分支不求比值；仅正QA_shared_resource_h使用原同阶段reserved_processing_seconds_h/all_reserved_processing_seconds，要求总量完整、已知、有限且为正。未知或正资源但分母不可用时保持不完整；全部失败、中止资源及供应原生D保留。 例行环境观察为原始environment_observation_records=(environment_timestamp_UTC,environment_temperature_degC,environment_RH_percent)，关联logger_asset_ID、environment_probe_ID、实际区域及original_ID或保留份额覆盖图。采实际节律秒及完整期间初末、每缺口初末及原因和时钟同步记录，保留探头校准、分辨率和不确定性。不得填补缺口、假定目录节律、以气象数据替代现场观察，或由温湿度推干质量因子。所需区域或时段覆盖缺失须明确不完整。状态配对端点引用实际environment_log_ID；这些日志为观察谱系，不是第二次设备时段或负担。 明确最终QA_h=sum assigned_QA_h+sum qa_shared_h。仅已证QA_shared_resource_h=0时qa_shared_h=0；否则仅共享资源已知为正且完整分母已知、有限并为正时qa_shared_h=QA_shared_resource_h*reserved_processing_seconds_h/all_reserved_processing_seconds。前述直接或共享描述按此互斥划分执行。 | QA_job_ID; original_ID; purpose_ID; executed_QA_h; reserved_processing_seconds_h; all_reserved_processing_seconds; execution_stage; sample_ID; actual_fate; provider_B_QA; provider_D_QA; overlap_ID; attribution_level; assigned_QA_h; pool_ID; version; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; QA_shared_resource_h; environment_log_ID; logger_asset_ID; environment_probe_ID; environment_zone_ID; environment_original_ID_map; environment_timestamp_UTC; environment_temperature_degC; environment_RH_percent; environment_actual_cadence_s; environment_gap_start_UTC; environment_gap_end_UTC; environment_gap_reason; environment_clock_ID; environment_clock_sync_record; environment_calibration_ID; environment_resolution; environment_uncertainty; environment_coverage_start_UTC; environment_coverage_end_UTC | QA_h; environment_observation_records; qa_shared_h | ghg-product-2011 |
| `complete_once` | all inventory rows | 每个外部归一向量z用z*D_original恢复原始分子，或直接保留有证据原始B，二者互斥。完整来源卡按原生单位展开(failed_original用N_F/Q和W_F/N_F，资产卡用f/Q和V_asset/一对象)，不得另加一次W_F或fV分子。对每种完全同身份、状态、属性及单位的交换r分别计算total_r=(sum互不重叠原始core_r+sum兼容恢复且不重叠source_r)/Q，并按精确组分、事件、阶段和source_ID及版本去重。不得把kg加到MJ、原始加归一量，或把服务活动量再加到自身已展开向量。保留输入顺序、类型及原始分母证据。迟退、来源基准或寿命修改须替换所有旧依赖分子，不仅当前池。 | Q; raw_core_r; raw_source_r; normalized_z_r; D_original; source_mode; source_ID; stage_ID; event_ID; constituent_ID; source_version; N_F; W_F; f_asset_pool; V_asset; native_unit_r | total_r | ghg-product-2011 |
| `transport_amount` | loaded_carriage; empty_carriage; idle_carriage | 按transport_activity逐一处理实测车次、路段、模式和保留原始来源层级。T_loaded=sum最终责任人实际归属t*km；T_empty=sum最终责任人实际归属vehicle*km；T_idle=sum最终责任人实际归属vehicle*h。商品原始入场仅按当前原球独占记录保留F。实际执行逆向及服务责任图不得改变。按独立provider_B_transport/provider_D_transport对应原生活动单位一次展开；资产活动仅归V_asset。 | trip_ID; segment_ID; transport_mode; source_extent; source_activity; actual_assigned_activity; applied_layers; hierarchy_parent_ID; layer_ID; payload_t_h; all_payload_t; measured_distance_km; frozen_capacity_h; all_frozen_capacity; capacity_unit; measured_powered_idle_h; original_owner_map; provider_B_transport; provider_D_transport; purpose_ID; source_ID; stage_ID; pool_ID; version; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag | T_loaded; T_empty; T_idle | ghg-product-2011 |
| `treatment_amount` | effluent_full; residual_full; effluent_partial; residual_partial | 按treatment_activity按接收方、状态、来源及阶段分别计算。Eff_U及Waste_U为通过各完整U层分配的唯一完全处理原始进场前kg之和。Eff_H及Waste_H为通过同阶段份额kg*停留秒层分配的实际资源h之和，含U=0。实际精确已归属范围保留其原量，仅跳过有文件已应用层。完整及部分向量以原生provider_B_U/provider_D_U和provider_B_H/provider_D_H一次展开，不重复实际执行阶段。R-D及观察状态变化仅独立核验，不修正直接测得U或H。 | receiver_ID; carrier_ID; consignment_ID; original_portion_ID; dispatch_D_kg; receiver_R_kg; returned_carrier_kg; completion_ID; completion_stage; original_preintake_U_kg; source_U_total_kg; resource_h; portion_kg; residence_seconds; all_same_stage_portion_kg_seconds; treatment_extent; actual_assigned_treatment; applied_layers; original_owner_map; provider_B_U; provider_D_U; provider_B_H; provider_D_H; source_ID; stage_ID; pool_ID; version; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag | Eff_U; Waste_U; Eff_H; Waste_H | ghg-product-2011 |
| `asset_amount` | assets | 使用asset_lifetime及该卡固定驱动量、单一实际设备时段和互不重叠完整受益方图。f_asset_pool=sum实测exposure_e_h/expected_lifetime_L，分子分母使用相同驱动量单位。V_asset=恢复原生完整对象来源及不重叠实际事件向量，保留供应方完整原始D和实物物料清单。资产向量仅一次包含实际全历史运输、维护、校准、处理和终端载体。最终或修改向量对每历史池以delta_h=f_new_h*V_new-f_old_h*V_old替换；f_final_h=actual_e_h/sum_all_history_actual_e。不得按退役残余分配。 对每实际inventory_row_id r，sum_asset_r仅含该精确卡类别且同质已核实型号、物料清单及原生完整向量的asset_ID；不同型号、物料清单或来源边界须分别具名行实例或扩展，不得相加异质Item(s)。汇总前每来源、暴露及事件记录均绑定inventory_row_id。 暴露归属在同一固定卡驱动量单位内分直接及共享分支：exposure_e_h=asset_direct_exposure+asset_shared_exposure_h。精确直接受益暴露保留实测asset_direct_exposure，不求受益方比值。已证asset_shared_exposure=0时asset_shared_exposure_h=0，不求份额。仅正剩余asset_shared_exposure使用原卡指定的完整全部受益方驱动比，要求同阶段分母已知、有限并为正。剩余共享暴露先剔除直接暴露及匹配ID。共享范围未知或正来源而驱动不可用时保持不完整，保留全部闲置、闭店和失败整机时段。本条件仅控制受益方细分：即使完全直接归属或当期暴露为零，expected_lifetime_L及最终all_history_actual_e仍分别须已知、有限且严格为正，原生D仍须有效；不得把L设为1或使用零或未知寿命总量。 | asset_ID; model; BOM; constituent_ID; native_object_quantity; B_native; D_native; event_vector; interval_start; interval_end; device_interval_h; reserved_seconds_h; all_reserved_seconds; served_floor_m2; reserved_rack_footprint_m2; reserved_counter_plan_m2; geometry_duration_h; FOV_footprint_m2_h; all_FOV_footprint_m2; capture_coverage_s; reserved_storage_byteh_h; all_reserved_storage_byteh; pass_cleaned_m2_h; all_pass_cleaned_m2; logger_union_m2_h; all_logger_union_m2; reserved_bin_m3h_h; all_reserved_bin_m3h; exposure_e_h; expected_lifetime_L; actual_e_h; all_history_actual_e; f_old_h; V_old; source_ID; stage_ID; event_ID; purpose_ID; pool_ID; version; inventory_row_id; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; asset_direct_exposure; asset_shared_exposure; asset_exposure_unit; asset_direct_shared_partition_ID | f_asset_pool; V_asset; delta_h; asset_shared_exposure_h | ghg-product-2011 |
| `tissue_firstuse` | toilet_tissue; tissue_core; tissue_wrap | 保留原roll_ID、实际整供应纸卷的纸、纸芯、包裹及已归属运输包装组分B/D向量、完整物料清单及来源守恒；纸、芯和包裹制造向量只能按实际供应或生产组分记录分开，不得按质量拆环境负担。纸原生D_paper为实际穷尽计数同质孔线N_sheet_original和原sheet_ID框；标签张数及标称定量不是实际数据。每原张纸向量用B_paper/N_sheet_original，须实际同质纸张及来源证据或实测来源分段向量，否则不完整。G_sheet_h=sum直接唯一首次使用sheet_ID数+共享实际首次使用张数*同卫生事件personseconds_h/all_personseconds+互斥使用前确认损失按冻结reserved_rollcount_h/all_reserved_rollcount归属。Tissue_G=sum G_sheet_h；原始计数守恒包含累计已使用、外运和确认缺失，加当前互斥未用、打开及暂存库存，并保留可用减归账的有符号残差，状态转移替换旧记录。纸芯责任按每roll_ID唯一首次打开或互斥的首次打开前纸芯或整卷损失一次；Tissue_pack_G=sum该计数，直接或按冻结保留纸卷数份额。Tissue_wrap_G=sum同一首次打开或使用前损失计数对应实际原包裹净kg一次；核实包裹未已含纸或芯向量。独立完整来源包装计数、来源参考kg及实际湿终端载体kg不得混同；进入污水的纸和皂液实物份额留在完整实测污水载体内，不再加独立废物或排放。进入获准残余载体的纸芯或包裹用实际发出、接收和U图，不重复制造。未知或其他卫生耗材须先具名方法才可完整。 精确数量式：G_sheet_h=firstuse_sheetcount_direct_h+direct_preuse_lost_sheetcount_h+tissue_shared_h+tissue_preuse_h。直接和共享集合互不重叠。对每实际纸芯或包裹的首次打开或使用前损失事件，仅在精确有文件直接责任人时g_roll_h=1，否则g_roll_h=reserved_rollcount_h/all_reserved_rollcount，来自冻结同事件完整保留台账；Tissue_pack_G=sum g_roll_h；Tissue_wrap_G=sum wrapper_original_netkg*g_roll_h，每原始包装事件仅一次。实际来源库存计数及实测原包裹kg守恒独立于当前湿载体kg。 各项独立设条件：仅已证firstuse_sheetcount_shared=0时tissue_shared_h=0；否则仅正已知共享张数且完整all_personseconds已知、有限、>0时使用firstuse_sheetcount_shared*personseconds_h/all_personseconds。仅已证preuse_lost_sheetcount=0时tissue_preuse_h=0；否则仅正已知剩余共享损失且完整all_reserved_rollcount已知、有限、>0时使用preuse_lost_sheetcount*reserved_rollcount_h/all_reserved_rollcount。直接损失张数direct_preuse_lost_sheetcount_h为精确责任人实测数，从共享损失剔除。有证据不存在纸芯或包裹首次打开及使用前损失事件时，其包装贡献为0，不求保留量比值。实际精确直接责任包装事件按事件记录保留g_roll_h=1，不求比值；正共享事件按同一冻结保留量比，要求完整正分母。事件存在性或数量未知为不完整，不得为0。使用时N_sheet_original、组分来源原生D和Q仍须为正。 | roll_ID; sheet_ID; N_sheet_original; B_paper; D_paper; core_B; core_D; wrapper_B; wrapper_D; wrapper_original_netkg; paper_source_segment; uniform_sheet_evidence; original_roll_BOM; firstuse_sheetcount_direct_h; firstuse_sheetcount_shared; preuse_lost_sheetcount; personseconds_h; all_personseconds; reserved_rollcount_h; all_reserved_rollcount; roll_first_opening_ID; roll_preuse_loss_ID; sheet_source_stock_fate; original_roll_source_conservation; packaging_exact_owner_map; share_branch_ID; share_branch_source_ID; share_branch_stage_ID; share_branch_unit; share_branch_direct_quantity_h; share_branch_direct_owner_map; share_branch_shared_quantity; share_branch_zero_absence_evidence_ID; share_branch_unknown_flag; direct_preuse_lost_sheetcount_h | Tissue_G; Tissue_pack_G; Tissue_wrap_G; G_sheet_h; tissue_shared_h; tissue_preuse_h; g_roll_h | ghg-product-2011 |

### 数据质量要求
| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| `identity_completion` | all inventory rows | 仅store_ac有历史核实的流UUID；计数、质量及能量支持UUID仅为计量约定。每一未解实际服务、材料、废物或设备身份均须绑定官方直接读取的流，其公开状态、双语名称、物理状态、类型、属性、单位及接收介质匹配，并有原字节、哈希及凭据。完成数据集前，每行须有实际来源及接收方、实测数量、完整供应原生分母及背景证明；条件不适用须全期观察不存在证据，不是空格。候选检查及双语对齐不批准科学方法。 | 原始来源、凭据及哈希、原始采集和全历史审计；独立科学审查待完成 |
| `uncertainty_and_audit` | all inventory rows | 保留校准溯源、仪器分辨率、未舍入原始数据、计量不确定性和供应方及版本局限；依据仪器不确定性及实际放行规格预先声明现场对账准则，不虚构数字区间。按已定义方向保留正负残差；不得钳零、强行闭合、把湿重损失变排放或用标称球质量。每协议十二列必须各具正确业务语义；Raw字面字段及计算Inputs须对应已记录或明确定义派生量，每协议仅一过程且无遗漏卡角色。逐对象、类型、单位、公式、条件、否定和有序限定及规则ID比较英中；structured正常生成两次须字节相等、Schema及有限检查完整且0跳过，随后仍须人工原始来源及字段审查。 | 原始来源、凭据及哈希、原始采集和全历史审计；独立科学审查待完成 |

## 9. 校验规则
| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `valid_pool` | retail_service; failed_original; supplier_return | 要求service_count、custody_balance及original_ownership各账独立对账；失败、未验收、退款、退回、隔离、判废和发出状态分别保留。最终有效Q不是毛交接数。F/T/O未知阻断完整责任；供应方退货不是无损消失。确认实际完整球路线、店铺及完整原厂物料清单，不得扩称全部纱线或织物覆盖。 | un-cpc-62231; rowan-kid-classic |
| `complete_resources` | all inventory rows | 须全期满足no_plant_route，并按固定卡及协议完整涵盖所有必要实际核心、支持和条件交换。审计电表嵌套、供水与实测污水差别、配方和容器首次使用责任、完整混合载体来源库存及去向、实际U与R/D及部分处理资源、每运输层模式、全历史设备暴露及生命周期替换、数字来源图和原生D及精确来源阶段重叠。未知及零产出保持明确。拒绝孤立ID、过时变量、空source used_for、错列协议、跳过或无结论检查及无依据完整画像。 任何份额求值前核对实际直接共享分支及原零不存在证据；拒绝无条件0/0、伪造正分母及寿命或原生D豁免。核对配对端点毛重、皮重、时间、实物身份、无事件、校准、时钟及环境链接和实际现场温湿度原值、节律、缺口覆盖，保留派生状态差谱系，不得由闭合倒推。 | ghg-product-2011 |

## 10. 发布数据集画像
| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 仅完成并审查的具体RETAIL服务可用于匹配原球渠道；商品背景另行展开 |
| allowed_use | 同配置、批次、地区、期间和纳入实体路线，明确来源不确定性 |
| excluded_use | 全部纱线织物市场均值、剪裁零售、干纤维或材料影响声明、认证或自动科学批准 |
| required_metadata | 全部12项限定、原球、来源、池、版本和验收记录、来源原生D、完整生命周期及接收方边界 |
| required_quality_disclosure | 候选UUID、来源及场址缺口、无相关设备证明、不可归一池、全部失败资源、不确定性及实际科学审查状态 |
| update_trigger | 迟验收或退回、来源、物料清单、批次或状态变化、新设备或路线、来源绑定或生命周期历史修正 |

## 11. 数据源
| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62231 | official_guidance | United Nations Statistics Division, CPC Version3.0,62231, explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62231; retrieved2026-11-02 | 仅支持分类组261–268及281；本原球服务更窄，不声称覆盖全部纺织品。 |
| rowan-kid-classic | handbook | Rowan, Kid Classic official product specification, Feather828; https://knitrowan.com/en/products/kid-classic; web snapshot2026-11-02 | 仅支持原厂纱线系列、色号配置及标称混合物、50g和140m；不支持实际批次、包装物料清单、干质量、实际数量、零售店铺或生命周期清单。 |
| ghg-product-2011 | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard,2011, Chapter9 printed63/PDF65; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持细分优先和因果物理分配原则；所有具体池、运输、处理、资产及计量方程为本PCR设计，不是来源规定公式，也不声明完整标准符合性。 |
