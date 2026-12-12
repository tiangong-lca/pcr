---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-othe-37a7fe23
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 完整购物柳篮实体专门店零售

## 1. 范围与适用性

本候选方法覆盖完整工厂制成购物柳篮，采用实际提把结构，裸篮供应于实体藤柳制品专门零售，适用受支持的`admitted_product`及class_scope规则。实际Salix物种/栽培品种、实际部件/工艺/整理/涂层图、木材/胶/紧固/标签BOM、命名尺寸轴和收货含水状态为g字段。不设厂家/店铺/尺寸门槛；仍逐原件采用现有不准抽样估计的未舍入校准整件测量。制造出厂至分别记录的店铺收货I即使同址也是真实活动，不由共址推定零运输。保留全期无服务设备路线及不加包材/打印条件。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别
| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-othe-37a7fe23 |
| classification_refs | CPC3.0:62246; narrower |
| covered_products | 完整工厂制成购物柳篮，采用实际提把结构，裸篮供应于实体藤柳制品专门零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他材料/结构、软木/家具、定制/套件/教学、线上/批发/配送、零售湿加工/涂饰/修理及永久展示 |
| representative_product | PH Coate & Son Ltd Oval Standard，Buff & White 选项，横跨两侧提把；标称11x17x8英寸未注明尺寸轴；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 制造端成品出库→单独实际店铺收货→环境库存陈列收银→最终有效验收，含实际退回失败及支持 |
| market_state | 完整裸露成品柳篮及全部实际原配附属部件；保留自然含水状态；实际柳材处理工艺及涂层须同原件证据 |


## 3. 参考流
| 字段 | 值 |
| --- | --- |
| 参考对象 | 完整购物柳篮的藤柳制品专门店零售服务 |
| 数量要求 | 一个最终有效验收原柳篮零售服务 |
| 性能要求 | 实际准入配置批次、完整完好几何及提把、声明实际涂饰状态，并按 service_count 合格购买方验收 |
| 使用寿命或周期 | 一个事前池期间，保留关闭空闲失败零销售群组，晚变更修正原历史版本 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整购物柳篮的藤柳制品专门店零售服务 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| 必需限定信息 | 实际实体藤柳制品专门店零售渠道; 购物柳篮实际批次; 实际篮底壁口及实际提把物料清单; 每种实际柳材其他木种及部件图; 实际实际柳材处理工艺涂饰涂层及附属件; 原裸篮转移两口及实际 W/I 阶段包含关系; 校准的原整件实测尺寸质量; 实际全期间温湿度及状态; 唯一原件保管及最终有效验收; 事前池及晚退替换; 全期间无服务装置及电子收据不装袋证明; 全部受益者共用来源及同单位资产历史; 实际来源原生 B/D 和接收完成性; configuration_scope实际类别参数；配置g/BOM/来源版本 |


## 4. 计量与单位规则
| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_basis | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个计数服务。所有最终量采用 reference_flow 及共同 Q。原篮 kg 和几何尺寸独立核对，不作计数换算。 |
| energy_conversion | store_ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 1kWh=3.6MJ；power_quantity 保留实际来源单位且只积分一次。 |


## 5. 系统边界

### 边界概化
| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际制造成品篮出库及单独零售收货两口，保留原上游 W 及独立转移 I |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC3.0:62246; narrower |
| recursive_input_rule | 不递归零售服务。failed_original 须表征，仅 sound_transfer/defective_transfer 是实物辅助流。 |
| upstream_dataset_requirement | 制造出库实际完整柳篮来源向量，含全部实际制造阶段及独立 I 包含剔除证据；完整支持资产接收方原生来源 |
| disclosure | 增量 RETAIL 排除成功 W_S/I_S，GOODS 独立。候选身份场所期间及科学审查待完成。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `admitted_product` | 所有清单行 | 准入完整工厂制成购物柳篮，含完整底/壁/篮口及实际提把，在实际藤柳制品专门店实物选购、收银交付。不要求Coates/型号/Willow Shop地址。逐柳材部件核验实际Salix物种/栽培品种及其他木材，完整实际去皮/工艺/整理/涂层/胶/紧固/标签BOM，供应生产/发运/包装，命名轴尺寸、未舍入校准同原件净/毛湿态质量及实际调理/全期温湿度。商品描述不证明物种/批次/BOM、默认煮制时长、干物质、无涂层或LCI；仍须逐同原件独立实测，不准抽样估计或水分修正。排除其他结构/材料、家具/软木、定制/教学、作为零售前景的种植/编织/煮制、线上/批发/配送、洗涤/涂饰/修理和永久展示。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62246; coates-oval-standard; coates-process; coates-shop |
| class_scope | 所有清单行 | 可复用类别：完整工厂制成购物柳篮，采用实际提把结构，裸篮供应于实体藤柳制品专门零售。实际Salix物种/栽培品种、实际部件/工艺/整理/涂层图、木材/胶/紧固/标签BOM、命名尺寸轴和收货含水状态为g字段。不设厂家/店铺/尺寸门槛；仍逐原件采用现有不准抽样估计的未舍入校准整件测量。制造出厂至分别记录的店铺收货I即使同址也是真实活动，不由共址推定零运输。保留全期无服务设备路线及不加包材/打印条件。 采集前按厂家场址地区、各部件实际Salix物种栽培品种及其他材料身份、实际处理编织整理路线、批次、完整底壁口提把附属件BOM、裸篮转移状态、命名轴尺寸及独立实测收货整原件质量和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62246; coates-oval-standard; coates-process; coates-shop |
| configuration_scope | all inventory rows | 将形状、颜色、提把布置及实际去皮/编织/整理/涂层路线作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| `admitted_route` | 所有清单行 | 该有界路线从制造端成品出库口接收完整裸篮至单独记录的店铺收货口，保留全部原配附属部件至验收，不加销售袋、包材或标签，不打印收据。须记录同原件实际两口时刻、步行或车辆路线、保管方、设备及来源阶段图；同址本身既不证明零运输也不证明 W 已包含该段。实际初始人工转移在汇总任何 RETAIL 数量前按 initial_transfer_partition 形成自身有来源的 I 向量；实际设备、照明、质检及其他已耗阶段不再作为整期店铺支持重复计入。实际道路移动保留 transport_quantity 及其真实来源阶段覆盖，不再另收人工移动负荷。保留内部转移 ID，不产生新制造或新服务。实际采购凭据、带日期的店铺经营品类、选货收银证据和购买方记录须区分零售、批发及线上。该路线在全部开放、关闭、空闲、维修期间，任何直接、共用、房东、租赁、临时或备用零售和支持空间均没有供暖、制冷、购热购冷、固定燃烧或含制冷剂装置。以全期间设备、合同、表计及空间检查证明；未知保持未完整，发现相反装置须在使用前具名完整原子扩展。制造端柳材处理可以用热并仍归入 W；无装置准入不排除上游生产。店铺网页不证明本场所本期间符合准入。实际裸篮转移之外的运输包装须完整具名卡片后才可完整。 | coates-shop; coates-process |
| `retail_boundary` | 所有清单行 | RETAIL 包含收货、库存陈列收银、逆向工作、失败原件及实际必要的设施、信息、支付、行政、安防、质检、卫生、具名资本、运输和实际废物处理。成功验收 S 商品的原始制造出库 W_S 及对应入场 I_S 排除在增量 RETAIL 外，仅可在独立命名的 GOODS 系统加一次。F 必须使用 failed_original 和独立 I_F；T 保留具名继续背景责任，O 保持未结。仅 sound_transfer 和 defective_transfer 是不表征的实物保管辅助流；废物处理和 failed_original 均须表征。不递归投入本零售服务，不给退回抵扣。不从柳材湿重、室内尘或污水推算直接室外排放；所含化学组分保留在实际完整载体。排除客户出行使用及劳动人员代谢食物呼吸。校园其他活动是实际共用来源的受益者，不是零售产出。 | ghg-product-2011 |
| `source_completion` | 所有清单行 | 每个来源须有实际身份型号状态、实物及物料清单、原始 B 向量和独立原生 D 及单位、供应商、地域时间版本、执行及组分事件阶段责任方池 ID。网页不是生命周期清单或完整供应方证明。真实完整实物或已执行有界合同仅在实际签认组分阶段覆盖、原始数量和守恒明确时可保持完整；不得虚构现存套装或供应方。按相同 ID 仅剔除一次已包含本地阶段；保留远程供应方资本能源。观察到条件来源则纳入；完整原始来源、库存及期间证据证明缺席时仅省略该来源；发生性、数量、范围或接收方未知均保持未完整。实际不同材料载体路线须在完整前具名可计量双语扩展。现场数量和供应商可按固定方法待采，方法、归属及分母不可待定。 | ghg-product-2011 |


## 6. 过程清单结构

### 过程图
| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 裸篮保管及验收 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| facility | 服务店铺的电力 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| hygiene | 卫生来源及污水 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| residual | 准入残余物载体 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| ict | 数字交易及安防 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| qa | 常规整篮检查 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| transport | 实际非资产道路模式 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| treatment | 实际完整及部分处理 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |
| assets | 完整实物生命周期 | required | 实际正来源纳入，仅完整证明缺席省略条件来源，未知未完整 | 有类型原始来源分子 | 每参考流 |


### 过程：裸篮保管及验收（`retail`）

#### 输入

##### 产品流

###### 制造出库口的完整购物柳篮（`failed_original`）

按 original_background 记录承担 F 责任的来源等价投入，不是第二次实物收货；完整篮底、篮壁、篮口和实际原配提把保持同一原件。

- 选定流：制造出库口的完整购物柳篮
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`coates-oval-standard`

###### 单个完整购物柳篮的初始无动力制造口至店铺转移任务（`manual_inbound`）

对一个已识别成品柳篮的实际原始转移申请或预留计一个任务，含真实失败、重复、未用子阶段。按 initial_transfer_partition 和 initial_transfer_quantity；该来源等价投入仅承载独立恢复且归 F 的人工 I，其来源计数不产生另一制造、收货或零售服务。不声称现有供应商套装合同。

- 选定流：单个完整购物柳篮的初始无动力制造口至店铺转移任务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_I_F/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`coates-oval-standard`; `coates-shop`; `ghg-product-2011`

#### 输出

##### 产品流

###### 完整购物柳篮的藤柳制品专门店零售服务（`retail_service`）

按 service_count 对最终有效验收的原柳篮服务计数一次，独立于付款和实物交接次数。

- 选定流：完整购物柳篮的藤柳制品专门店零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`un-cpc-62246`; `coates-shop`

###### 向继续承担责任的保管方转交的完好完整购物柳篮（`sound_transfer`）

向具名接收方实际进行的完好完整柳篮非销售交接；仅作实物保管辅助流，不给制造抵扣。

- 选定流：向继续承担责任的保管方转交的完好完整购物柳篮
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_sound_transfer/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`coates-oval-standard`

###### 未被弃置而向继续保管方转交的有缺陷完整购物柳篮（`defective_transfer`）

缺陷和验收责任独立记录；退回柳篮不自动成为废物，需要不同实物状态的破碎部件须明确扩展。

- 选定流：未被弃置而向继续保管方转交的有缺陷完整购物柳篮
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_defect_transfer/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`
- 来源：`coates-oval-standard`

### 过程：服务店铺的电力（`facility`）

#### 输入

##### 产品流

###### 电力，交流电（`store_ac`）

按 power_quantity 计量使用点电力，覆盖互不重叠的照明、不加热通风、信息设备、安防、卫生及常规质检回路；供电地域、组合和电压须现场确定。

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

### 过程：卫生来源及污水（`hygiene`）

#### 输入

##### 产品流

###### 设施入口卫生用水（`water_supply`）

独立于污水计量实际入口供水；入口表读数不再扣除内部回用水。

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

###### 实际配方液体洗手皂（`hand_soap`）

记录一个已识别的原浓度配方，不按活性组分质量替代。

- 选定流：实际配方液体洗手皂
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Soap_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 洗手皂原配完整一次性泵瓶（`soap_container`）

包含实际瓶体、封口、泵头、标签及胶黏剂物料清单，完整容器独立归属。

- 选定流：洗手皂原配完整一次性泵瓶
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Bottle_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 与纸芯及包材分离的实际卫生薄页纸（`toilet_paper`）

原始纸源净质量包含其实际添加物；纸芯和包材使用不重叠的原始向量。

- 选定流：与纸芯及包材分离的实际卫生薄页纸
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Paper_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 卫生纸卷原配完整纸芯（`tissue_core`）

记录实际来源的一个完整纸芯，不以标称卷数代替。

- 选定流：卫生纸卷原配完整纸芯
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Core_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

###### 卫生纸卷原配聚乙烯包装膜（`tissue_wrap`）

仅适用于已验证的聚乙烯膜配置；实际其他包材须具名扩展。

- 选定流：卫生纸卷原配聚乙烯包装膜
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Wrap_G/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

#### 输出

##### 废物流

###### 交接口实测完整卫生污水（`sanitary_effluent`）

计量包含实际溶解洗手皂和纸的完整液体载体；所含物质不得另加为基本流排放。

- 选定流：交接口实测完整卫生污水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Eff_D/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_hygiene`
- 来源：`ghg-product-2011`

### 过程：准入残余物载体（`residual`）

#### 输出

##### 废物流

###### 接收方准入的非危险混合店铺残余物载体（`shop_residual`）

真实接收方签认准入的混合物，可含已弃置柳材、原附标签、实际皂纸供应包装、扫集物、卫生纸、纸芯及空皂瓶；实际组成和湿态须匹配接收方，不预设危险物或单独载体已被接纳。

- 选定流：接收方准入的非危险混合店铺残余物载体
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Waste_D/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`
- 来源：`ghg-product-2011`

### 过程：数字交易及安防（`ict`）

#### 输入

##### 产品流

###### 终端互联网接入服务（`network_access`）

实际唯一连接时段，不重复相加运行、有功或空闲时长。

- 选定流：终端互联网接入服务
- 流属性/单位：连接时间 / h
- 数量规则：Net_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 付款授权尝试服务（`payment_attempt`）

实际独立授权尝试含失败；多商品授权按实测各行处理时间仅分配一次。

- 选定流：付款授权尝试服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Pay_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 电子收据投递尝试服务（`receipt_attempt`）

每个实际原始投递尝试含失败均有独立事件及实测行份额。

- 选定流：电子收据投递尝试服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Receipt_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 实际已执行后台行政处理服务（`admin_processing`）

h 数量仅为实际已执行处理，含真实失败或取消工作的已执行阶段。digital_quantity 另按自身原生单位恢复真实已耗的未处理预留待命阶段向量，即使处理 h 为零。日历预约、收费或取消本身不证明物理耗用，绝不当作已执行小时。

- 选定流：实际已执行后台行政处理服务
- 流属性/单位：处理时间 / h
- 数量规则：Admin_h/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 安防图像帧采集制作服务（`security_capture`）

一帧有实际标识的图像，具有冻结的原始视野分配图和每帧来源向量。

- 选定流：安防图像帧采集制作服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：Capture_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

###### 安防图像数据存储服务（`security_storage`）

存储使用实际字节量及保留时长，不重新分配原始采集制作负荷。

- 选定流：安防图像数据存储服务
- 流属性/单位：数据存储活动 / GB*h
- 数量规则：Storage_GBh/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_ict`
- 来源：`ghg-product-2011`

### 过程：常规整篮检查（`qa`）

#### 输入

##### 产品流

###### 原始零售柳篮检查申请或资源预留任务（`inspection_job`）

从首次实际申请或资源预留的较早时刻起计一个原始任务；子级重复尝试、无结果及中止工作保持为该任务的真实执行阶段。

- 选定流：原始零售柳篮检查申请或资源预留任务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：QA_n/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_qa`
- 来源：`coates-oval-standard`; `ghg-product-2011`

### 过程：实际非资产道路模式（`transport`）

#### 输入

##### 产品流

###### 实际载货道路运输服务（`loaded_carriage`）

实际载荷距离活动，不按标称篮体积或售价计算。

- 选定流：实际载货道路运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：T_loaded/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 实际空载道路车辆行驶服务（`empty_carriage`）

真实空载路段即使吨公里为零，也保留非零车辆行驶活动。

- 选定流：实际空载道路车辆行驶服务
- 流属性/单位：车辆行驶距离 / vehicle*km
- 数量规则：T_empty/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

###### 道路车辆开机静止服务（`idle_carriage`）

实际开机静止时段与行驶分开记录。

- 选定流：道路车辆开机静止服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：T_idle/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_transport`
- 来源：`ghg-product-2011`

### 过程：实际完整及部分处理（`treatment`）

#### 输入

##### 产品流

###### 准入混合店铺残余物的完整处理（`residual_full`）

对实际原生完整或部分阶段应用 treatment_quantity；发出或收货本身均不证明完整处理。

- 选定流：准入混合店铺残余物的完整处理
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Waste_U/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 完整卫生污水的完整处理（`effluent_full`）

对实际原生完整或部分阶段应用 treatment_quantity；发出或收货本身均不证明完整处理。

- 选定流：完整卫生污水的完整处理
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：Eff_U/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 店铺残余物实际部分处理或搬运资源（`residual_partial`）

对实际原生完整或部分阶段应用 treatment_quantity；发出或收货本身均不证明完整处理。

- 选定流：店铺残余物实际部分处理或搬运资源
- 流属性/单位：资源时间 / h
- 数量规则：Waste_H/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

###### 卫生污水实际部分处理或搬运资源（`effluent_partial`）

对实际原生完整或部分阶段应用 treatment_quantity；发出或收货本身均不证明完整处理。

- 选定流：卫生污水实际部分处理或搬运资源
- 流属性/单位：资源时间 / h
- 数量规则：Eff_H/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`
- 来源：`ghg-product-2011`

### 过程：完整实物生命周期（`assets`）

#### 输入

##### 产品流

###### 实际服务店铺的完整建筑生命周期（`building_life`）

完整结构及有记录的固定照明、不加热风机、卫生器具；所有实际共用制造、店铺、访客、博物馆、庭院及咖啡馆受益者保留在同一实际来源图。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际服务店铺的完整建筑生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整柳篮陈列架生命周期（`shelf_life`）

按净预留水平支承面扣除空隙计量；叠层支承面分别实测。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整柳篮陈列架生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整收银柜台生命周期（`counter_life`）

净预留工作台面多边形并集扣除空隙；竖直前板不再计为受益面积。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整收银柜台生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整手推库存车生命周期（`trolley_life`）

一个实物手推车时间轴；制造口到店铺的人工搬运仍保留实际设备资源。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整手推库存车生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整收银工作站生命周期（`checkout_life`）

仅当一个完整已验证实物来源包含计算机、屏幕、扫描器及必要外设时合为一套，不另收重复扫描硬件负荷。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整收银工作站生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整支付终端生命周期（`payment_life`）

完整终端及其原配电源；支付供应方远程服务仍单独记录。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整支付终端生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整网络接入设备生命周期（`router_life`）

实际用户侧接入设备或路由器及原配电源，排除另列工作站及远程网络设施。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整网络接入设备生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整安防摄像机生命周期（`camera_life`）

单个实物摄像机时段按冻结的原始互斥视野面积时间分配。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整安防摄像机生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整安防录像机生命周期（`recorder_life`）

单个实物录像机及原配存储盘；实际预留字节时间对设备小时仅分配一次。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整安防录像机生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整干扫扫帚簸箕套装生命周期（`broom_life`）

实际已验证的原配套装，不从向量中扣除未计量的所含部件。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整干扫扫帚簸箕套装生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际可重复使用干擦布生命周期（`cloth_life`）

实际预留实物擦布时间；清洗属于该实物事件向量，不再重复计入当期店铺用水。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际可重复使用干擦布生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整可重复使用残余物收集桶生命周期（`bin_life`）

单个实物收集桶时段按实际预留内部容积时间分配，排除可移出的废物内容物。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整可重复使用残余物收集桶生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整常规零售称重秤生命周期（`balance_life`）

用于常规原柳篮和载体称重，包含实际校准事件。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整常规零售称重秤生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整校准砝码组生命周期（`weights_life`）

一套具有实际盒体和物料清单的实物砝码组，独立计量整组预留时间。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整校准砝码组生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整环境温湿度记录器生命周期（`logger_life`）

一个实物设备时段；并行温度及湿度通道共用一份互斥服务区域并集图。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整环境温湿度记录器生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整已知容积计量容器生命周期（`vessel_life`）

常规液体密度测量及污水采集容器；扣除容器皮重不排除其生命周期。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整已知容积计量容器生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：`ghg-product-2011`

###### 实际完整液体温度探头生命周期（`probe_life`）

实际同态液体温度测量及其原始校准资源。 按 asset_quantity；每个独立识别的完整实物采用 D_asset=1 Item(s)。

- 选定流：实际完整液体温度探头生命周期
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_row/Q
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
| `pool_direct` | 所有清单行 | 在观察销量前冻结 pool_h=(店铺,实际柳篮配置/批次,期间,目的)。保留失败、空闲、关闭和零销售群组；仅按预先声明的同配置兼容池合并，不删除 Q=0 池。每个来源阶段按互斥原始 ID 将实测 A_all 分成 sum_all(A_exact_h)+A_shared。保留实际已归最终责任方数量。仅 A_shared>0 时按 A_h=A_exact_h+A_shared*d_h/sum_all(d)，使用下述固定同阶段同单位驱动量，覆盖全部实际受益者、失败未用预留和空闲时段。完整证明 A_shared=0 时保留 A_exact_h 且不计算比值；未知不等于零。正共享来源须有完整已知有限正分母，目标 d_h 可以为0。直接数据和对应驱动量集合从剩余共享来源中剔除。原生供应方 D、预期或最终寿命分母及最终 Q 在使用时仍分别须正值。不等分、不按售价、不对目标重复乘份额、不重新归一化已知份额掩盖未知用户。 | ghg-product-2011 |
| `original_background` | failed_original; sound_transfer; defective_transfer; loaded_carriage; empty_carriage; idle_carriage | 对每个 original_i 以 (实际原件数量/D_W_i)*B_W_i 恢复严格位于制造出库口的完整成品柳篮 W_i，覆盖实际篮底壁口提把物料清单及适用上游种植、去皮、煮制、干燥、编织、涂饰，不以纯柳材 kg 替代。原配附属部件保持一体。裸篮直接转移路线须证明没有独立运输包装。W 排除零售运行及独立制造口到店铺转移 I_i，除非来源阶段证据证明已包含；明确互斥的已包含 I 或独立 I 模式。内部人工 I 按 initial_transfer_partition 的实际原生资源元组及闭合来源阶段分区恢复一次；manual_inbound 仅承载独立 F 来源，不造吨公里。W 已含的实际 I 阶段份额留在 W，不再进入独立 I 投入或本地 RETAIL 阶段合计。每个原件只有当前 S/F/T/O 责任方，indicator_S+indicator_F+indicator_T+indicator_O=1。N_F=sum indicator_F；W_F=sum W_i*indicator_F；仅 N_F>0 时 failed_original 的 N_F/Q 展开 W_F/N_F。证明 N_F=0 时省略该分支及未定义比值，未知不省略。I_F 跟随原件责任一次；实际零售逆向支持事件保留历史目的责任图，不随商品后来去向改写。碎片不各获 W；未验收而外部保留须具名保管方状态及背景责任，不自动作零售商废物。来源基线或晚退修正替换全部受影响 W/I/池版本，不重复制造。 | coates-oval-standard; coates-process; ghg-product-2011 |
| `transport_hierarchy` | transport; assets; qa; hygiene | 每个实际来源→托运批→事件→原目的责任方层均使用相同物理模式：载货驱动量=实际载荷吨数*对应路段实测 km；空载驱动量=发车前冻结的成因预留货容*实际空载 km；开机静止驱动量=单独冻结的预留货容*实际开机静止 h。实际技术允许载荷皮重或实测净货舱几何及装载图证明约束为 kg 或 m3，不用标称篮尺寸或包装体积；同层不混货容单位。包含所有实际受益者和失败未用预留。SOURCE 从实测载货 tkm、空载 vehiclekm 或静止 vehicleh 起；CONSIGNMENT/EVENT/FINAL_OWNER 从其实际已分配活动量起，仅跳过有记录的已应用层；剩余正层按 A_child=A_parent*d_child/sum_all(d)。最终责任方精确数量不再乘目标份额。空载静止不用载货质量驱动，下层不用当前载体 kg0/0。原生 B_T/D_T 匹配实际模式车辆阶段且独立；供应方燃料资本空载段按精确覆盖只计一次。商品入场遵循 original_background；资产运输先进入其物件向量再乘寿命份额。同址实际人工转移不造道路段，记录真实路径时长设备及互斥资源。模式范围覆盖未知为未完整，仅完整实际缺席证据可省略模式。 | ghg-product-2011 |
| `treatment_hierarchy` | treatment; assets; qa | 分别保留累计实际发运净载体 D（全部真实发运 kg，尚未扣退回，不是未扣皮重的毛重）、独立观察接收口 R、实际退回及唯一完成完整处理的原始处理前接收份额 U。每个共享来源→托运批→载体→责任方层，完整处理向量都用同一接收 kg 的 U_child/sum_all_completed_U，不用全部已接收或已发出份额。实际部分、拒收、未完成搬运资源 H 即使 U=0 仍保留；每个剩余层均按实测份额质量停留积分 J=sum(不重叠 mean_netkg*delta_s) 分配实际同阶段 h，不只按质量或通用任务秒数。实际进出、事件边界及按响应预先验证的频次采毛皮重，连续互斥区间使用分段线性梯形均值；记录全部采样时刻、拆分、称量容器、校准及缺口，不外推缺口。已归来源、托运批或最终责任方的范围从实际已分配 U/H 起，仅跳过已应用层。原生 B_U/D_U kg 描述完整执行阶段，B_H/D_H h 描述实际部分资源，精确阶段 ID 不重叠。发出废物卡与实际接收处理参考份额按原载体阶段 ID 连接，不是两次处理需求；完整部分服务卡拥有实际执行处理向量，已覆盖废物阶段不再自动连接整批发出处理因子。全部发出接收退回完成核对口仍独立保留。失败退运仍按 transport_hierarchy；状态改变须验证具名扩展。证明完整来源缺席才不算 U 比值，目标 U=0 不证明来源缺席；完成性或覆盖未知为未完整。 | ghg-product-2011 |
| `asset_lifetime` | assets | 每个资产 a 是数量1、D_asset=1 Item(s) 的一个独立识别完整实物。V_a 用该数量对应的实际完整供应商 B_native/D_native 恢复，再加互不重叠的实际安装、保养、修理、校准、运输及终端处理事件向量；真实更换部件、保养用能用水及载体仅计入 V_a，排除当期店铺运行和其他具名资产。不虚构供应商套装、不用纯主材代理、不按任意质量比例拆环境向量。实际建筑源包含有记录的结构、固定照明、不加热风机及卫生器具；其他具名资产按已验证组分阶段向量和来源守恒剔除。已在 W 中的制造工艺设备排除于该建筑来源，须实际组分阶段分离及全源守恒证明，否则未完整。建筑终态是实际接纳的拆除物，不是完整建筑。记录一个实际物理时段 dt_h=delta_s/3600。几何资产按实测净多边形面积时间 m2*h：建筑为扣空隙服务楼面并集，架为扣空隙预留水平支承面，柜台为预留台面并集。其他资产用实物设备 h，按全部实际同设备预留秒仅分配一次；摄像机按冻结互斥视野面积时间、录像机按预留字节时间、记录器按同时服务区域并集面积时间（温度湿度不各重复设备 h）、收集桶按实际预留内部容积时间。精确直接暴露保留原值，仅正共享暴露使用固定完整同单位驱动量。实测 e_a_h 与预期全寿命 L_a 必须采用相同卡片驱动单位，含其他地点用户及空闲预留；f_a_h=e_a_h/L_a，累计份额<=1。寿命物料清单来源修正时对每个历史分配替换为 delta_h=f_new_h*V_new-f_old_h*V_old，保留新旧数量1、原生来源、物料清单、版本、池证明。退役时 f_final_h=e_actual_h/sum_all_history(e_actual)；未解释暴露残差保持未完整，不甩给退役期用户或重启制造。终端载体运输保养仅乘同份额一次。购入退役库存仅作核对，不另投一次资产。 | ghg-product-2011 |
| `initial_transfer_partition` | retail; facility; hygiene; residual; ict; qa; transport; treatment; assets | 以实际成品柳篮原 manual_request_ID、制造出库口、店铺收货口、实际路径及子尝试时段 ID 识别 INITIAL_MANUAL 转移，将真实 RETAIL_AFTER_RECEIPT 收货后工作与该初始目的区分。汇总任何来源负荷前，保留每个实际原生来源阶段份额及其独立 B_native/D_native/单位，闭合 source_stage_A_all=source_stage_A_retail+sum_all_requests(source_stage_A_I_by_request)+source_stage_A_other。它们是同单位实测或按物理方法归属的数量，并有互斥来源阶段时段份额及已应用层 ID，不是复制一份整表整任务整实物。每实际阶段以其数量*B_native/D_native 恢复向量一次，或在证据已归最终责任方范围保留实际已分配向量。先用已有物理方法形成数量：power_quantity 用实际回路表计或功率积分，asset_lifetime 用同一实物时间轴 e/L，treatment_hierarchy 和 transport_hierarchy 保留物理驱动量；通用申请时长份额不能覆盖这些方法。共享设施建筑几何单元须实测净多边形面积及不重叠时段，冻结全部实际目的预留，含人工任务、零售、制造、博物馆咖啡馆及空闲失败预留。直接独占单元保留实际面积时间；仅正共享单元用 d_cell_h=cell_area_m2*(cell_dt_s/3600)*cell_reserved_purpose_s_h/all_cell_reserved_purpose_s，单位 m2*h，其中 cell_dt_s 是实际 cell_end_UTC-cell_start_UTC 的秒差。互斥 d_cell_h 加入已有楼面几何目的驱动量，不能 I 和 RETAIL 各得整单元。设备时段按已有完整预留设备秒图仅分一次。先对齐全部物理原生总量及受益者再筛选。本地电力质检信息卫生残余物处理数量及本地资产 F_row 仅保留 RETAIL_AFTER_RECEIPT 阶段；初始人工份额组成 I_request_raw_vector，不再作本地第二负荷。全部实物表计保管发出口仍保留核对。每个资产始终只有一个完整 V_a，e_I=actual_exposure_I、e_retail=actual_exposure_retail、e_other=actual_exposure_other 分割同单位暴露，每次全历史修正共同替换这些原目的分配，不再制造或另启寿命。实际同配置同质柳篮共享人工尝试时先保留精确申请归属资源，剩余正共享尝试资源用尝试前冻结的该申请实际原柳篮预留数除全部实际原柳篮预留数，含失败未用预留。不用当前销量件数、标称质量或二次目标份额；未分开的混合货物不能用该同质计数法。逐恢复申请阶段份额明确互斥 W_CONTAINED 或 SEPARATE_I：实际 W 阶段数量原生向量证明须匹配所含份额，否则未完整。W 已含 I 同时排除于独立 I 及本地 RETAIL；独立 I 排除于本地 RETAIL，仅随原柳篮 S/F/T/O 一次。仅 F 独立人工 I 进入 manual_inbound，S 留独立 GOODS，T 随具名接收方，O 未结。证明分支缺席才仅省略该分支及未定义比值，未知未完整。现有道路移动阶段保留原生道路卡，不再作为人工任务移动阶段。不中途引入人员代谢或虚构劳动小时因子。 对资产组分先以相同声明暴露单位闭合 actual_exposure_all=actual_exposure_retail+sum(actual_exposure_I)+actual_exposure_other；保留独立恢复完整 V_a 及实际实物数量1。之后才形成等价原生实物量 source_stage_A_p=(actual_exposure_p/L_a)*1 Item(s)，使期间范围同单位 A 分区闭合，不分配未来或未解释寿命残余。I 贡献仅恢复为 (actual_exposure_I/L_a)*V_a 一次，不将 h 或 m2*h 直接乘计数原生 B/D；原完整实物 B/D/数量及新旧历史版本均独立保留证明。 对耗材，source_stage_A_all 是按该源原生单位已定义的实际首次使用及使用前损失归属份额，不是整份未用接收库存或完整湿废物载体。原 m0/B/D 及全部来源库存独立保留。 每个 A 项均独立实测或按固定物理方法从原记录导出，A_other 不作闭合填充值。保留同原生单位带符号 source_stage_partition_residual=source_stage_A_all-source_stage_A_retail-sum_all_requests(source_stage_A_I_by_request)-source_stage_A_other，正为未归属来源、负为过度归属，并保留原始不确定性调查；不强制闭合或甩给 RETAIL/I。 | ghg-product-2011 |


## 8. 前景数据采集、计算与质量规则

### 数据采集协议
| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | retail_service; failed_original; sound_transfer; defective_transfer; manual_inbound | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; original_ID; actual_lot; configuration; species_component_map; material_BOM; finish_recipe; supplier_process_records; actual_axis_dimensions; original_netkg; gross_kg; tare_kg; scale_ID; calibration_ID; checkweights; manufacturer_dispatch_time; retail_receiving_time; gate_custodian; internal_path; manual_seconds; vehicle_trip_ID; I_stage_mode; W_i; D_W_i; I_i; indicator_S; indicator_F; indicator_T; indicator_O; acceptance_ID; acceptance_valid; acceptance_time; revocation_ID; revocation_time; money_only_adjustment; cutoff; physical_event_class; physical_original_event_pairs; opening_goods; received_goods; internal_in_goods; customer_return_goods; customer_handover_goods; supplier_handover_goods; other_transfer_goods; condemnation_goods; confirmed_missing_goods; observed_close_goods; retail_channel_evidence; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; manual_request_ID; manual_original_ID; manual_request_UTC; manual_dispatch_UTC; manual_receipt_UTC; manual_path_ID; manual_attempt_ID; manual_reserved_original_n; manual_all_reserved_original_n; manual_homogeneous_configuration_proof; manual_actual_original_request_census; D_I_task_n; manual_stage_B_native; manual_stage_D_native; manual_stage_native_unit; manual_stage_actual_A; manual_stage_exact_request_A; manual_stage_shared_A; manual_stage_W_mode; manual_stage_W_native_vector_proof; manual_source_stage_coverage; cell_ID; cell_area_m2; cell_start_UTC; cell_end_UTC; cell_reserved_purpose_s_h; all_cell_reserved_purpose_s; actual_exposure_I; actual_exposure_retail; actual_exposure_other; original_asset_source_version; original_request_pool_version; actual_exposure_all; L_a; exposure_unit; V_a; object_quantity; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 逐原柳篮及唯一(original_ID,event_ID)在两个实际口、实物交接、验收状态更新及独立截止时盘点；核对厂家同原件属种物料清单涂饰及裸篮转移记录。每个完整原件在常规校准秤上用独立容器皮重及前后核查砝码称量，命名实测轴向。记录实际人工路径资源或真实车次、原出库来源包含图、最终验收及签认继续保管方。不用标称重量、抽样放大或一般柳材假设。 按 initial_transfer_partition 读取同一原生来源阶段台账及实际申请普查；以原时段组分向量和已应用层核对每个本地 I/零售/其他数量及 W 已含独立份额，不靠发票标签。每人工申请从一个实际已识别成品篮申请预留起，重复失败尝试仍是子阶段。 | Item(s) 柳篮及事件计数；kg 毛皮净重；m 尺寸；s 人工时长；UTC 时刻；向量交换单位与原生参考单位分别记录 原生组分活动及 D 单位分别记录；实际申请尝试 Item(s)；m2 单元面积；s 预留时段驱动量；同单位资产暴露。；h 或 m2*h 实际资产暴露及同单位 L；Item(s) 期间等价资产活动；无量纲暴露/L 份额；UTC 单元设备端点。 | 逐原件事件状态及期间独立截止 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_power | facility | store_ac | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; meter_ID; interval_ID; register_initial; register_final; reset_replacement; meter_mode; mean_active_W; delta_s; wiring_nesting_map; direct_kWh; shared_kWh; served_floor_m2h_h; all_served_floor_m2h; reserved_device_s_h; all_reserved_device_s; plant_register; all_served_space_map; landlord_contracts; full_period_absence_observations; clock_sync; meter_calibration; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; cell_ID; cell_area_m2; cell_start_UTC; cell_end_UTC; cell_reserved_purpose_s_h; all_cell_reserved_purpose_s; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 逐时段读取经校准的初末表数及实际复位更换；互斥记录模式以实测平均有功 W*delta_s/3600000 仅换算一次 kWh。保留实际互斥或嵌套接线图。独立实测设施面积时间和同设备预留秒。全期间实际服务空间、设备及房东记录证明无装置准入，含支持设备及空闲关闭期间。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 | kWh 表数；W 功率；s 时段；m2*h 设施驱动量；s 设备驱动量；MJ 电力；原生向量单位；m2 实际单元面积；UTC 单元端点；s 同单元预留目的驱动量。 | 每个实际表计时段复位更换；全期间来源及缺席覆盖 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_hygiene | hygiene | water_supply; hand_soap; soap_container; toilet_paper; tissue_core; tissue_wrap; sanitary_effluent | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; water_meter_initial; water_meter_final; water_resets; water_V_m3; water_full_kg; water_empty_kg; water_known_volume_m3; water_temperature_C; water_density_kgm3; water_direct_kg_h; water_shared_kg; person_s_h; all_person_s; sanitary_event_ID; soap_source_ID; soap_m0_kg; soap_withdraw_direct_kg_h; soap_withdraw_shared_kg; soap_preuse_direct_kg_h; soap_preuse_shared_kg; handwash_n_h; all_handwash_n; source_reserved_kg_h; all_source_reserved_kg; formulation_stock_fate_kg; final_source_export_kg; confirmed_missing_source_kg; bottle_ID; bottle_BOM; first_open_ID; preuse_container_loss_ID; reserved_container_n_h; all_reserved_container_n; paper_source_ID; paper_m0_kg; paper_withdraw_direct_kg_h; paper_withdraw_shared_kg; paper_preuse_direct_kg_h; paper_preuse_shared_kg; paper_component_B; paper_component_D; core_component_B; core_component_D; wrap_component_B; wrap_component_D; roll_ID; wrapper_pack_ID; wrapper_pack_original_roll_IDs; wrapper_first_open_ID; wrapper_preuse_loss_ID; wrapper_reserved_roll_n_h; all_wrapper_reserved_roll_n; original_wrap_netkg; original_roll_BOM; original_component_conservation; core_first_open_ID; core_preuse_loss_ID; original_source_stock_fate; carrier_ID; effluent_event_ID; V_eff_m3; eff_full_kg; eff_empty_kg; eff_known_volume_m3; eff_temperature_C; eff_density_kgm3; eff_solids_coverage; eff_direct_kg_h; eff_shared_kg; physical_dispatch_kg; physical_return_kg; observed_liquid_stock_kg; density_scale_calibration; volume_calibration; probe_calibration; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; sanitary_accesser_ID; sanitary_visit_ID; sanitary_shift_ID; sanitary_access_ID; sanitary_entry_UTC; sanitary_exit_UTC; sanitary_window_start_UTC; sanitary_window_end_UTC; sanitary_map_ID; sanitary_map_frozen_UTC; sanitary_map_version; sanitary_cell_ID; sanitary_cell_start_UTC; sanitary_cell_end_UTC; sanitary_purpose_ID; sanitary_purpose_original_pool_version; sanitary_reserved_purpose_s_h; all_sanitary_reserved_purpose_s; sanitary_exact_purpose_proof; sanitary_all_accesser_census; sanitary_handwash_ID; sanitary_source_row_id; sanitary_source_extent; sanitary_source_actual_assigned_kg; sanitary_source_shared_kg; sanitary_source_exact_owner_kg_h; sanitary_source_applied_layers; sanitary_event_to_source_map; sanitary_purpose_map_coverage; sanitary_clock_sync; sanitary_map_revision_proof; component_source_state; component_source_BOM; component_D_unit; sanitary_accesser_role; sanitary_window_kind; sanitary_quantity_role; sanitary_original_material_source_ID; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 在实际卫生入口、领用口及出口采原始校准容积表及复位更换记录，并在实际液温下以独立校准已知容积容器的满减空称重测完整液体密度。入口与污水密度独立，覆盖实际代表性溶解及固体含量。状态改变前称每个原配方纸源及互斥首次领用和使用前损失份额，保留原源互斥状态及累计出口。核对真实组分生产向量和物料清单，不用标称定量或标签灌装量。逐瓶芯首次开启与此前损失只计一次。污水直接完整发出实测，不从入口重建；共享量用同原卫生事件人时、洗手次数和来源预留图。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 按 sanitary_purpose_quantity 识别每个实际去名使用者及唯一使用事件，将员工关联原完整班次、访客关联原完整在场访问；在该窗口前冻结不重叠全部目的时戳预留图。记录实际进出、全部用户、精确或共享目的预留、取消空闲未服务预留及当时真实修订。同一人时单元仅在全部商品制造博物馆咖啡馆初始转移零售目的间分割一次，不能逐商品复制。按事件实测的数量仍须完成事件到目的剩余归属，除非证明实际 FINAL_OWNER 范围。 对照实际生产者来源核对 component_source_state/component_source_BOM/component_D_unit，不将整瓶卷计数放入准入皂纸 kg 公式。 | m3 入口出口体积；kg 毛皮重原材料载体；kg/m3 入口污水密度；degC；s 实际卫生使用及目的预留时长；Item(s) 实际使用洗手容器纸芯计数；UTC 时刻；kg 皂纸组分原生 D；Item(s) 完整瓶芯原生 D；各来源 B 交换单位；使用者访问班次图来源 ID 是无物理单位标识。 | 每次来源接收领用损失开启卫生事件及液体时段；独立截止库存；逐原班次访问前冻结目的图；逐实际使用洗手及当时图修订 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_residual | residual | shop_residual | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; carrier_ID; carrier_state; accepted_constituents; receiver_ID; signed_acceptance; consignment_ID; dispatch_ID; return_ID; dispatch_gross_kg; dispatch_tare_kg; return_gross_kg; return_tare_kg; direct_dispatch_kg_h; shared_dispatch_kg; frozen_origin_map; original_portion_kg_h; all_original_portion_kg; opening_held_kg; condemnation_kg; other_source_held_kg; returned_held_kg; sample_export_kg; dispatched_held_kg; confirmed_missing_held_kg; observed_close_held_kg; state_pair_ID; retained_portion_ID; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_start_UTC; state_end_UTC; event_free_proof; state_pair_coverage; environment_log_ID; scale_calibration; clock_sync; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 独立称实际完整发出退回载体，扣实际可重复使用称量容器；取得接收方对实际组成状态的签认准入，标识每个来源份额。独立称截止暂存、判废及样品出口。同保留份额无事件状态变化用独立毛皮重端点、时刻、无增减采样转移证明及校准时钟关联，只加实际不重叠对，不从库存闭合反算状态变化。不再以库存对实测发出二次校正。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 | kg 载体份额毛皮重状态变化；UTC 端点；Item(s) 身份记录；原生向量单位 | 逐实物发出退回状态事件及独立截止；逐无事件实测端点对 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_ict | ict | network_access; payment_attempt; receipt_attempt; admin_processing; security_capture; security_storage | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; digital_row_id; connection_ID; connection_s; reserved_endpoint_s_h; all_reserved_endpoint_s; authorization_ID; authorization_line_s_h; all_authorization_line_s; receipt_attempt_ID; receipt_line_s_h; all_receipt_line_s; admin_job_ID; admin_executed_s; admin_line_s_h; all_admin_line_s; frame_ID; frame_count; FOV_zone_ID; FOV_area_m2_h; all_FOV_area_m2; capture_interval_s; frozen_capture_owner_map; original_capture_B; original_capture_D; storage_mode; original_bytes; retention_s; stage_byte_s_h; all_stage_byte_s; assigned_storage_GBh; actual_assigned_activity; original_scope_partition; provider_B; provider_D; provider_reference_unit; source_clock; scope_stage_coverage; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; admin_original_reservation_ID; admin_reservation_start_UTC; admin_reservation_end_UTC; admin_reservation_purpose_map; admin_cancel_UTC; admin_executed_B_native; admin_executed_D_h; admin_nonprocessing_source_ID; admin_nonprocessing_stage_ID; admin_nonprocessing_source_kind; admin_nonprocessing_A_native; admin_nonprocessing_D_native; admin_nonprocessing_native_unit; admin_nonprocessing_B_native; admin_nonprocessing_actual_consumption_proof; admin_nonprocessing_extent; admin_nonprocessing_assigned_A_native; admin_nonprocessing_applied_layers; admin_nonprocessing_reserved_s_h; all_admin_nonprocessing_reserved_s; admin_nonprocessing_direct_stage_vector_h; admin_nonprocessing_shared_stage_vector; admin_stage_partition_conservation; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 读取实际供应方原生活动、合同执行阶段及直接归属记录，保留原始唯一连接尝试任务帧 ID、全部失败未用预留和实测行处理秒。在采集时测摄像机原始互斥受益区多边形，含未分配空区并冻结该图。存储另读实际字节及保留时刻。须原始每帧采集向量及独立完整分母；未拆清的存储采集合计为未完整。不用标称带宽、成功支付数或未来销量重分配。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 行政分别记录实际已执行处理秒及实际未处理来源阶段数量证明。将真实已耗待命预留容量资源与预约日历区分，逐实际来源记录原生单位 D/B、范围、已应用层及全部目的预留图。保留真实失败取消阶段记录，不制造处理小时。 | s 连接已执行处理保留及预留目的驱动量；h 已执行处理或连接活动；Item(s) 实际尝试帧；m2 视野；bytes；byte*s 驱动量；GB*h 存储（GB=10^9 bytes）；实际未处理来源活动单位及原生 D 单位分别记录；各 B 交换单位；原来源阶段预留 ID 无物理单位。 | 每个实际时段尝试任务帧及存储区间，含取消失败阶段 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_qa | qa | inspection_job | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; QA_original_ID; application_UTC; reservation_UTC; original_start_UTC; all_original_job_IDs; D_job_n; direct_job_n_h; shared_original_job_n; reserved_processing_s_h; all_reserved_processing_s; child_attempt_ID; execution_stage; task_B_all; task_B_unassigned; task_B_exact_h; task_stage_partition; actual_assigned_stage_vector; sample_original_ID; sample_fate; condition_specification; environment_log_ID; logger_asset_ID; zone_ID; original_ID_zone_map; environment_UTC; temperature_C; RH_percent; actual_cadence_s; coverage_start_UTC; coverage_end_UTC; gap_start_UTC; gap_end_UTC; gap_reason; clock_sync; probe_calibration; resolution; uncertainty; actual_original_mass_records; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; source_stage_partition_residual; research_purpose_ID; research_boundary_ID; research_use_interval_start_UTC; research_use_interval_end_UTC; research_separate_use_proof; research_mixed_use_map; research_prior_source_versions; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 在首次实际申请或资源预留登记原质检任务，独立保留包括取消任务的全部责任方原任务普查；子级重复是实际阶段。在收货陈列退回验收时对实际供应商客户规格检查完整篮几何底口提把、实际属种物料清单涂饰及损坏污染。逐原篮记录完整质量；牺牲原件没有有效服务，保留 F/T/O 及实际样品暂存去向。以校准同步记录器采全期间原区温湿度及实际频次缺口，不用天气填补或标称频次。须实际完整执行任务向量、原生原任务数及精确责任方阶段分区，含失败中止资源。专门增量生命周期方法研究活动及资源，仅在事前固定真实独立目的边界且持续有实际来源用途证据时排除。后来普通或混合使用按真实时段记录，沿原来源资产 ID 和历史版本对全部实际受益者归属；不永久豁免研究、不按负荷追溯改名，也不自动纳入无关研究仪器。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 | Item(s) 原任务原件；s 驱动量；UTC 时刻；degC 温度；%RH；s 频次缺口；kg 整篮质量；各向量交换单位及原生 D 任务计数 研究用途 UTC 时段；无物理单位的目的边界 ID；实际混合用途来源原生单位。 | 逐原申请预留及子阶段；按事前验证实际频次采全期间区域观察；每个实际研究普通混合用途时段或目的变更 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_transport | transport | loaded_carriage; empty_carriage; idle_carriage | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; trip_ID; segment_ID; mode; source_activity; actual_assigned_activity; hierarchy_parent_ID; layer_ID; payload_kg; segment_km; powered_idle_s; frozen_reserved_capacity_h; all_frozen_reserved_capacity; capacity_unit; allowable_payload_kg; actual_tare_kg; cargo_geometry_m; binding_capacity_proof; load_reservation_map; original_owner_map; B_T; D_T; provider_mode_unit; route_clock; fuel_capital_empty_coverage; internal_path; manual_seconds; manual_device_ID; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 用实际车辆路线时刻记录及独立称载荷或实测净货舱几何、技术允许载荷皮重和发车前预留图。逐来源托运批事件责任方标识已应用层及实际已分配量。保留全部载货空载开机静止及失败退运段、独立模式供应方范围原生 D 及钟；同址人工搬运和设备单独记录，不造车次。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 | kg 实测载荷皮重货容；m 货舱几何；km 距离；s/h 静止时间；t*km；vehicle*km；vehicle*h；固定单一 kg 或 m3 货容驱动量；原生 B/D 单位 | 逐实际路段模式及发车前各层预留；逐实际人工转移事件 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_treatment | treatment | residual_full; effluent_full; residual_partial; effluent_partial | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; receiver_ID; carrier_ID; carrier_state; consignment_ID; original_portion_ID; dispatch_D_kg; receiver_R_kg; returned_carrier_kg; completion_ID; completed_original_U_kg; all_completed_U_kg; resource_H_h; actual_assigned_U; actual_assigned_H; layer_ID; hierarchy_parent_ID; portion_sample_ID; portion_gross_kg; portion_tare_kg; portion_sample_UTC; entry_UTC; exit_UTC; event_boundary_UTC; configured_cadence_s; response_qualification; gap_start_UTC; gap_end_UTC; gap_coverage; portion_split_lineage; weighing_holder_ID; scale_calibration; clock_sync; B_U; D_U; B_H; D_H; stage_scope_partition; owner_map; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 独立称发出接收退回各口，取得实际唯一原处理前接收完成份额和执行阶段记录。完整服务仅用已验证完成 U。实际部分搬运阶段记录实测资源小时和校准的具名份额毛皮重样本，采进出事件及验证频次，保留连续互斥区间谱系不确定性缺口；每个剩余层按 treatment_hierarchy。部分状态与完整部分阶段须精确接收方证明，不能只靠发出单据。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 | kg 独立 D/R/U退回毛皮重；UTC 时刻；s 区间；kg*s 质量停留；h 资源；原生供应方 B 交换单位及 D kg 或 h | 逐载体接收完成部分阶段采样及独立口；完整实际时间覆盖 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |
| cp_assets | assets | building_life; shelf_life; counter_life; trolley_life; checkout_life; payment_life; router_life; camera_life; recorder_life; broom_life; cloth_life; bin_life; balance_life; weights_life; logger_life; vessel_life; probe_life | 实际原始测量及来源台账 | source_ID; stage_ID; event_ID; constituent_ID; owner_ID; purpose_ID; pool_ID; version; source_extent; applied_layers; B_native; D_native; provider_reference_exchange_ID; native_reference_unit; vector_exchange_units; exact_owner_map; A_all; A_exact_h; A_shared; driver_h; all_driver; presence_evidence; overlap_ID; asset_ID; inventory_row_id; model; whole_BOM; original_object_set_ID; object_quantity; B_native_asset; D_native_asset; native_object_unit; V_event; object_source_stage_map; interval_start_UTC; interval_end_UTC; delta_s; direct_exposure; shared_exposure; reserved_device_s_h; all_reserved_device_s; geometry_vertices_m; geometry_voids_m2; net_area_m2_h; all_net_area_m2; geometry_interval_h; frozen_FOV_map; FOV_area_time_h; all_FOV_area_time; reserved_byte_s_h; all_reserved_byte_s; logger_union_area_time_h; all_logger_union_area_time; reserved_bin_m3h_h; all_reserved_bin_m3h; e_a_h; L_a; exposure_unit; all_history_e; f_old_h; V_old; f_new_h; V_new; old_source_version; new_source_version; historic_pool_map; terminal_carrier_state; terminal_netkg; retirement_parts_removed; calibration_event_ID; source_conservation; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; cell_ID; cell_area_m2; cell_start_UTC; cell_end_UTC; cell_reserved_purpose_s_h; all_cell_reserved_purpose_s; actual_exposure_all; actual_exposure_I; actual_exposure_retail; actual_exposure_other; V_a; original_asset_source_version; original_request_pool_version; source_stage_partition_residual; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode | 逐实际完整资产型号物料清单数量1、原完整原生供应方分母向量及每个生命周期事件普查。独立测固定净几何顶点空隙及设备时钟时段，取得完整全部受益者预留及卡片特定图，不重复实物时间轴通道小时。记录同单位全寿命预期暴露、每个历史实际池暴露及新旧来源数量物料清单版本。真实终端载体及互斥运输保养校准处理仅归入本实物。被扣的称量皮重仍须在此有具名实物生命周期。 对关联初始人工阶段，最终 RETAIL 汇总前按 initial_transfer_partition 读取同一来源阶段分区；保留完整原始测量，非零售份额保留为关联来源记录。 | Item(s) 单实际实物；s 实测时间轴；h 设备暴露；m 顶点；m2 几何；m2*h 几何寿命；byte*s/视野 m2*s/桶 m3*h 细分驱动量；同单位 e/L；kg 终端载体；原生 B/D 单位；h 或 m2*h 实际资产暴露及同单位 L；Item(s) 期间等价资产活动；无量纲暴露/L 份额；UTC 单元设备端点。 | 逐实物资产时段事件及寿命来源修正，保留完整历史受益者台账 | 完整事前期间、失败空闲关闭阶段及关联全历史修正 | 实际店铺及全部服务制造方共用房东供应方接收方来源和受益者 | 每参考流 | 未舍入原数据、校准时钟、实际来源物料清单接收方签认、完整覆盖及来源阶段守恒 |


### 计算规则
| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `service_count` | retail_service | Q=截止时具有最终有效合格验收的独立 original_ID 数。纯财务变动不撤销服务，实际验收撤销即使无实物退回仍撤销。重复真实交接保留事件 ID，但兼容池同原件最多计一次；不再从该最终有效集合减撤销数。晚变更替换原 Q 及受影响分子去向。零产出池保持不可归一化，直到事前兼容合并给出 Q>0。 | original_ID; acceptance_ID; acceptance_valid; acceptance_time; revocation_ID; revocation_time; money_only_adjustment; cutoff; physical_original_event_pairs; pool_ID; version | Q | coates-oval-standard |
| `custody_balance` | retail; residual | 采用仅商品计数库存：predicted_goods=opening_goods+received_goods+internal_in_goods+customer_return_goods-customer_handover_goods-supplier_handover_goods-other_transfer_goods-condemnation_goods-confirmed_missing_goods。累计实际客户交付事件数（未扣退回，不是毛重）以互斥方式包含已验收未验收事件一次；验收状态编辑不造移动。汇总相同内部转移 ID 抵销。判废仅从商品转暂存废物一次，后续废物发出不再扣商品。N_sound_transfer 及 N_defect_transfer 对各类实际非销售(original_ID,event_ID)交接独立计数，不依赖当前 S/F/T/O。暂存 kg 的 predicted_close=opening_held_kg+condemnation_kg+other_source_held_kg+returned_held_kg+Delta_state-dispatched_held_kg-sample_export_kg-confirmed_missing_held_kg。Delta_state 仅对完整无事件不重叠同保留份额求和[(endgross-endtare)-(startgross-starttare)]。每个有类型台账均用残差=独立实测期末-预测期末，正为实测盈余负为实测亏缺。调查带符号不确定性，不强闭合、不抹失踪份额、不推含水排放。污水和原源耗材保持独立实际口及状态台账，不并入商品计数。 | opening_goods; received_goods; internal_in_goods; customer_return_goods; customer_handover_goods; supplier_handover_goods; other_transfer_goods; condemnation_goods; confirmed_missing_goods; observed_close_goods; physical_event_class; physical_original_event_pairs; carrier_state; opening_held_kg; condemnation_kg; other_source_held_kg; returned_held_kg; sample_export_kg; dispatched_held_kg; confirmed_missing_held_kg; observed_close_held_kg; state_pair_ID; retained_portion_ID; state_start_gross_kg; state_start_tare_kg; state_end_gross_kg; state_end_tare_kg; state_start_UTC; state_end_UTC; event_free_proof; state_pair_coverage; environment_log_ID | N_sound_transfer; N_defect_transfer; Delta_state; goods_residual; held_residual | ghg-product-2011 |
| `original_quantity` | failed_original | 按 original_background：N_F=sum indicator_F；W_F=sum(indicator_F*W_i)；I_F=sum 实际对应独立转移向量*indicator_F，排除已证明 W 含阶段。failed_original 以 N_F/Q 对 W_F/N_F 仅展开一次，保留来源向量实际原生 D_W_i，不以计数转质量代理。即使没有 F 仍保留全部 S/F/T/O 记录。 人工 I 由 initial_transfer_quantity 形成；I_i 为有独立来源的人工向量及按现有模式方法的实际独立道路 I，排除 W 已含份额。I_F 仅为核对连接证据，不在 manual_inbound 或原生道路投入旁另加原始量。 | original_ID; W_i; D_W_i; I_i; I_stage_mode; indicator_S; indicator_F; indicator_T; indicator_O; material_BOM; supplier_process_records; actual_lot; configuration; manufacturer_dispatch_time; retail_receiving_time; internal_path; manual_seconds; vehicle_trip_ID; source_ID; stage_ID; version; I_separate_by_original; Manual_I_F_raw | N_F; W_F; I_F | coates-oval-standard; coates-process |
| `power_quantity` | store_ac | 互斥表计模式 kWh=(register_final-register_initial)+有记录复位更换修正；互斥功率模式 kWh=sum(mean_active_W*delta_s)/3600000。仅子回路实际在父表内时才减子表。设施固定照明不加热通风来源按 served_floor_m2h_h/all_served_floor_m2h，信息质检设备有功或空闲来源按 reserved_device_s_h/all_reserved_device_s。先拆实测来源子池，不加不同维度驱动量；按 pool_direct 优先直接精确表数。E_MJ=3.6*sum 互斥分配 kWh，保留关闭空闲时段和来源守恒。 本地最终 RETAIL 卡片合计先按 initial_transfer_partition：仅加 source_stage_A_retail 及对应 RETAIL_AFTER_RECEIPT 原生阶段向量暴露；完整原表任务来源实物记录仍保留核对。关联初始人工来源份额仅在自身 I_request_raw_vector 及原责任方恢复，不再计这些期间合计。 关联实际共享楼面单元按 initial_transfer_partition 保留实测几何、原时段及完整冻结全部目的秒图。 | meter_mode; register_initial; register_final; reset_replacement; mean_active_W; delta_s; wiring_nesting_map; direct_kWh; shared_kWh; served_floor_m2h_h; all_served_floor_m2h; reserved_device_s_h; all_reserved_device_s; A_all; A_exact_h; A_shared; presence_evidence; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; cell_ID; cell_area_m2; cell_start_UTC; cell_end_UTC; cell_reserved_purpose_s_h; all_cell_reserved_purpose_s | E_MJ | ghg-product-2011 |
| `water_quantity` | water_supply; sanitary_effluent | 入口 V 为实际表差及复位修正；water_density_kgm3=(water_full_kg-water_empty_kg)/water_known_volume_m3，按实际温度。供水源 kg=water_V_m3*water_density_kgm3。污水用自身完整直接排出表 V_eff_m3 及实际温度固体状态下独立 eff_density_kgm3=(eff_full_kg-eff_empty_kg)/eff_known_volume_m3。直接完整污水 kg=V_eff_m3*eff_density_kgm3，不从入口扣蒸发回用皂，不再乘组成比例。输入输出直接数量保持原值，仅剩余正共享来源按实测同卫生事件 person_s_h/all_person_s 及 pool_direct 分配。Water_kg、Eff_D 分别加独立分配原始 kg。实物发出退回和保留液体库存仅独立核对，所含材料不是另一个废物或排放。 本地最终 RETAIL 卡片合计先按 initial_transfer_partition：仅加 source_stage_A_retail 及对应 RETAIL_AFTER_RECEIPT 原生阶段向量暴露；完整原表任务来源实物记录仍保留核对。关联初始人工来源份额仅在自身 I_request_raw_vector 及原责任方恢复，不再计这些期间合计。 此处 person_s_h/all_person_s 及 handwash_n_h/all_handwash_n 仅为 sanitary_purpose_quantity 的完整导出量，不是各商品自行复制整班次访问秒。实际已归 EVENT 的 kg 先仅补一次剩余 w_e_h，并与剩余 SOURCE 共享 kg 分开；实际 FINAL_OWNER 已归属量保留精确值。先加这些互斥最终目的贡献，再作本规则原始来源归属计算。 此处 water_direct_kg_h/eff_direct_kg_h 仅为精确 FINAL_OWNER 实测；water_shared_kg/eff_shared_kg 为移出实际精确责任方及 EVENT 已归份额后的剩余 SOURCE 范围。Water_kg=sum sanitary_purpose_quantity 中 water_supply 最终目的 kg，Eff_D=sum sanitary_effluent 最终目的 kg，单独保留 EVENT 贡献且只加一次。 | water_meter_initial; water_meter_final; water_resets; water_V_m3; water_full_kg; water_empty_kg; water_known_volume_m3; water_temperature_C; water_density_kgm3; water_direct_kg_h; water_shared_kg; V_eff_m3; eff_full_kg; eff_empty_kg; eff_known_volume_m3; eff_temperature_C; eff_density_kgm3; eff_solids_coverage; eff_direct_kg_h; eff_shared_kg; person_s_h; all_person_s; physical_dispatch_kg; physical_return_kg; observed_liquid_stock_kg; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; sanitary_source_extent; sanitary_source_actual_assigned_kg; sanitary_source_shared_kg; sanitary_source_exact_owner_kg_h; sanitary_source_applied_layers; sanitary_event_to_source_map; sanitary_final_purpose_kg_by_row; w_e_h | Water_kg; Eff_D | ghg-product-2011 |
| `consumable_ownership` | hand_soap; soap_container; toilet_paper; tissue_core; tissue_wrap | 对实际皂源 s，g_s_h=soap_withdraw_direct_kg_h+soap_preuse_direct_kg_h+event_firstuse_s_h+正共享领用*handwash_n_h/all_handwash_n+正共享使用前损失*source_reserved_kg_h/all_source_reserved_kg。实际纸源用对应实测 paper_withdraw/preuse kg，正共享使用按同卫生事件 person_s_h/all_person_s，使用前损失按冻结 source_reserved_kg。逐项按 pool_direct，证明分支缺席才不算比值，未知保持未完整。Soap_G、Paper_G=sum g_s_h，并匹配实际同质配方纸源 B_s/m0_s kg：m0_s 为实测 soap_m0_kg 或 paper_m0_kg（非标签定量）；先用独立供应商组分原生分母单位恢复实际原源向量 B_s=(m0_s/D_native)*B_native。制造及独立来源入场再随 (g_s_h/m0_s)*B_s 一次，已首次使用份额不重复。保留累计原源出口及当前互斥未用、开启、附工具、暂存及已发出容器残留状态和确认失踪；转移替换旧状态，中间已用到淋洗状态不叠加。原源残差=实际可用原源 kg-已计原源 kg，正为未计来源，负为过计。新增水尘及当前完整湿载体质量独立。完整原瓶体泵头标签胶及卷芯按逐原瓶卷首次开启或此前损失互斥计一次。直接原责任方保留 count1；正共享事件 g_pack_h=reserved_container_n_h/all_reserved_container_n，采用原冻结完整预留，空瓶发出不再制造。Bottle_G/Core_G=sum 原计数份额。膜包装使用一个独立 wrapper_pack_ID，覆盖经完整识别的实际同质原纸卷：首次开启或此前整包损失互斥一次，整原 original_wrap_netkg 独立于纸芯实测。直接责任方 g_wrap_h=1；正共享事件按 pool_direct，g_wrap_h=wrapper_reserved_roll_n_h/all_wrapper_reserved_roll_n，使用该包冻结全部受益者实点原卷预留。Wrap_G=sum(original_wrap_netkg*g_wrap_h)，每原包一次，不对逐卷再加整包膜。供应商整包和拆分纸芯膜模式对同原始阶段互斥，必需已验证组分来源向量及原整源守恒。实际纸芯包膜供应商组分向量及全源守恒须证明制造入场边界互斥，不按质量拆未分解环境向量。废组件进入实测准入载体，不二次制造。 本地最终 RETAIL 卡片合计先按 initial_transfer_partition：仅加 source_stage_A_retail 及对应 RETAIL_AFTER_RECEIPT 原生阶段向量暴露；完整原表任务来源实物记录仍保留核对。关联初始人工来源份额仅在自身 I_request_raw_vector 及原责任方恢复，不再计这些期间合计。 此处 person_s_h/all_person_s 及 handwash_n_h/all_handwash_n 仅为 sanitary_purpose_quantity 的完整导出量，不是各商品自行复制整班次访问秒。实际已归 EVENT 的 kg 先仅补一次剩余 w_e_h，并与剩余 SOURCE 共享 kg 分开；实际 FINAL_OWNER 已归属量保留精确值。先加这些互斥最终目的贡献，再作本规则原始来源归属计算。 配方纸源 B_s=(m0_s/D_native)*B_native 恢复仅准入同状态同浓度完整材料物料清单的组分来源，D_native 及 component_D_unit 必须为 kg，须核对实际配方纸源状态和完整组分物料清单。整瓶整卷 Item(s) 分母不可放入该 kg/kg 式或当作 kg；未分解计数来源对这些材料卡保持未完整，直到获得真实匹配 kg 组分来源，不按质量拆环境向量。不强制 D_native=m0_s。另列完整瓶芯仍为计数原生来源，须实际原件计数证明。 直接首次使用字段仅为精确 FINAL_OWNER 原源 kg；共享首次使用字段为移出全部 EVENT 已归份额后的剩余 SOURCE kg。皂及对应纸源 g_s_h 各仅加一次 event_firstuse_s_h；按事件数量不再包含于直接或剩余共享来源合计。 | B_native; D_native; soap_m0_kg; soap_withdraw_direct_kg_h; soap_withdraw_shared_kg; soap_preuse_direct_kg_h; soap_preuse_shared_kg; paper_m0_kg; paper_withdraw_direct_kg_h; paper_withdraw_shared_kg; paper_preuse_direct_kg_h; paper_preuse_shared_kg; handwash_n_h; all_handwash_n; person_s_h; all_person_s; source_reserved_kg_h; all_source_reserved_kg; formulation_stock_fate_kg; final_source_export_kg; confirmed_missing_source_kg; bottle_ID; bottle_BOM; first_open_ID; preuse_container_loss_ID; reserved_container_n_h; all_reserved_container_n; roll_ID; wrapper_pack_ID; wrapper_pack_original_roll_IDs; wrapper_first_open_ID; wrapper_preuse_loss_ID; wrapper_reserved_roll_n_h; all_wrapper_reserved_roll_n; original_wrap_netkg; original_roll_BOM; paper_component_B; paper_component_D; core_component_B; core_component_D; wrap_component_B; wrap_component_D; original_component_conservation; core_first_open_ID; core_preuse_loss_ID; original_source_stock_fate; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; sanitary_source_extent; sanitary_source_actual_assigned_kg; sanitary_source_shared_kg; sanitary_source_exact_owner_kg_h; sanitary_source_applied_layers; sanitary_event_to_source_map; sanitary_final_purpose_kg_by_row; w_e_h; component_source_state; component_source_BOM; component_D_unit; event_firstuse_s_h | Soap_G; Paper_G; Bottle_G; Core_G; Wrap_G; g_s_h; g_pack_h; g_wrap_h | ghg-product-2011 |
| `residual_quantity` | shop_residual | 逐载体发出事件实际净 kg=dispatch_gross_kg-dispatch_tare_kg；独立退回净 kg 用其自身毛皮重。Waste_D=sum direct_dispatch_kg_h 加正剩余 shared_dispatch_kg*original_portion_kg_h/all_original_portion_kg，按 pool_direct 用冻结完整同载体实测来源图。全部实物移动保留库存核对，直接发出 kg 不再作产生减库存。处理另用独立接收 R 和完成 U，不假设废物产生或成功接收。准入混合物须实际接收方签认组分状态及完整匹配处理证明。 本地最终 RETAIL 卡片合计先按 initial_transfer_partition：仅加 source_stage_A_retail 及对应 RETAIL_AFTER_RECEIPT 原生阶段向量暴露；完整原表任务来源实物记录仍保留核对。关联初始人工来源份额仅在自身 I_request_raw_vector 及原责任方恢复，不再计这些期间合计。 | carrier_ID; carrier_state; receiver_ID; accepted_constituents; signed_acceptance; dispatch_ID; return_ID; dispatch_gross_kg; dispatch_tare_kg; return_gross_kg; return_tare_kg; direct_dispatch_kg_h; shared_dispatch_kg; frozen_origin_map; original_portion_kg_h; all_original_portion_kg; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof | Waste_D | ghg-product-2011 |
| `digital_quantity` | network_access; payment_attempt; receipt_attempt; admin_processing; security_capture; security_storage | 逐 digital_row_id 来源，A_all 是实际完整原生活动：网络连接的 connection_s/3600 h、实际独立授权收据尝试数、实际 admin_executed_s/3600 h、实际 frame_count 或实际存储 GB*h。分别按 pool_direct：剔除精确责任方数量及对应驱动记录后，仅正剩余 A_shared 采用 A_h=A_exact_h+A_shared*driver_h/all_driver。网络驱动是 reserved_endpoint_s_h/all_reserved_endpoint_s，授权是 authorization_line_s_h/all_authorization_line_s，收据是 receipt_line_s_h/all_receipt_line_s，行政是 admin_line_s_h/all_admin_line_s。不把原完整活动当成剩余共享活动去乘份额。每个计数是真实唯一尝试帧，不是小时占位。采集的 driver_h/all_driver=FOV_area_m2_h/all_FOV_area_m2，使用同帧剩余互斥冻结图；Capture_n=sum 归属 A_h，直接精确实际帧数保留而不重分；original_capture_B/original_capture_D 是原生完整实际帧单位，不是字节保留量。覆盖时长仅分割实际帧内服务区，不重复一帧。直接独占来源按 pool_direct 跳比值。存储互斥采用证据已归属范围的实际原生活动 assigned_storage_GBh，或来源合计 A_all=original_bytes*retention_s/10^9/3600 GB*h；合计模式仅正剩余 A_shared 按冻结采集责任图导出的 stage_byte_s_h/all_stage_byte_s，先剔精确直接量。不两模式并用、不二次目标份额。未来保留不能改写采集分配。Net_h/Pay_n/Receipt_n/Admin_h/Capture_n/Storage_GBh 各自仅加同原生单位分配活动并对匹配 provider_B/provider_D 展开一次；保留实际失败预留阶段及供应方远程资本能源，除非证明精确本地来源阶段重叠。 本地最终 RETAIL 卡片合计先按 initial_transfer_partition：仅加 source_stage_A_retail 及对应 RETAIL_AFTER_RECEIPT 原生阶段向量暴露；完整原表任务来源实物记录仍保留核对。关联初始人工来源份额仅在自身 I_request_raw_vector 及原责任方恢复，不再计这些期间合计。 行政：Admin_h 仅包含按实际已执行处理来源 admin_executed_B_native/admin_executed_D_h 归属的真实 admin_executed_s/3600；正共享已执行池仍用实测行处理秒，保留真实执行的失败阶段。另逐实际已耗未处理待命预留来源阶段记录原来源阶段时段目的版本及实际耗用证明。SOURCE 范围 A_np=admin_nonprocessing_A_native，已归属范围 A_np=admin_nonprocessing_assigned_A_native，并有原范围已应用层证明。按 V_np=(A_np/admin_nonprocessing_D_native)*admin_nonprocessing_B_native 恢复；不是只省份额的整来源量。原生 D 单位独立举证，不默认等于行政处理 h。电力资产运输处理组分先各用固定物理方法一次；真正独立预留容量服务可用已证明的实际容量时间原生合同，不虚构供应商。实际 V_np 按原阶段守恒分成精确最终责任方向量及剩余未分配向量。精确向量保留实际值，仅真实成因的正共享行政待命处理资源剩余量，才用冻结完整同阶段全部目的预留图的 admin_nonprocessing_reserved_s_h/all_admin_nonprocessing_reserved_s，含取消空闲未用预留。此比值仅为归属驱动量，不覆盖原生物理方法或创造资源 h。Admin_reserve_raw_r 逐交换单位 r 加这些实际互斥原生向量贡献，即使 Admin_h=0 仍保留，经 initial_transfer_partition 后仅并入 restored source_r 一次。不再乘 Admin_h、整行政因子或二次目标份额。证明已执行池缺席才不算处理因子，每个实际未处理来源仍须自身正有限原生 D。未耗用预约不造来源，实际耗用未知或原生来源不匹配为未完整，不作零。实际来源阶段分区对齐全部执行未处理资源且不重叠。 对 admin_processing，前述通用服务展开的 provider_B/provider_D 仅指互斥已执行处理来源 admin_executed_B_native/admin_executed_D_h。原打包来源先按自身真实 B_native/D_native/native_reference_unit 及实际范围恢复，再以实际组分阶段证据要求原恢复向量=全部责任方已执行阶段向量+未处理阶段向量。不按时长拆未分解环境向量，不把整包按处理 h 展开后又加待命；缺可分离来源证明为未完整。 | digital_row_id; connection_ID; connection_s; reserved_endpoint_s_h; all_reserved_endpoint_s; authorization_ID; authorization_line_s_h; all_authorization_line_s; receipt_attempt_ID; receipt_line_s_h; all_receipt_line_s; admin_job_ID; admin_executed_s; admin_line_s_h; all_admin_line_s; frame_ID; frame_count; FOV_area_m2_h; all_FOV_area_m2; capture_interval_s; frozen_capture_owner_map; original_capture_B; original_capture_D; storage_mode; original_bytes; retention_s; stage_byte_s_h; all_stage_byte_s; assigned_storage_GBh; actual_assigned_activity; original_scope_partition; provider_B; provider_D; provider_reference_unit; A_all; A_exact_h; A_shared; driver_h; all_driver; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; admin_original_reservation_ID; admin_reservation_start_UTC; admin_reservation_end_UTC; admin_reservation_purpose_map; admin_cancel_UTC; admin_executed_B_native; admin_executed_D_h; admin_nonprocessing_source_ID; admin_nonprocessing_stage_ID; admin_nonprocessing_source_kind; admin_nonprocessing_A_native; admin_nonprocessing_D_native; admin_nonprocessing_native_unit; admin_nonprocessing_B_native; admin_nonprocessing_actual_consumption_proof; admin_nonprocessing_extent; admin_nonprocessing_assigned_A_native; admin_nonprocessing_applied_layers; admin_nonprocessing_reserved_s_h; all_admin_nonprocessing_reserved_s; admin_nonprocessing_direct_stage_vector_h; admin_nonprocessing_shared_stage_vector; admin_stage_partition_conservation; B_native; D_native; native_reference_unit; vector_exchange_units | Net_h; Pay_n; Receipt_n; Admin_h; Capture_n; Storage_GBh; Admin_reserve_raw_r | ghg-product-2011 |
| `qa_quantity` | inspection_job | 原任务在实际非缺失事件的 min(application_UTC,reservation_UTC) 开始。D_job_n 是独立普查全部责任方的原生原任务数，包含从该起点登记的精确直接和未分配任务及取消；重复子尝试不添原任务，除非确有新的原始申请。QA_n=sum direct_job_n_h 加按 pool_direct 对该实际原任务的正 shared_original_job_n*reserved_processing_s_h/all_reserved_processing_s。完整原任务来源满足 task_B_all=task_B_unassigned+sum_all(task_B_exact_h)。目标原始向量=(QA_n/D_job_n)*task_B_unassigned+task_B_exact_h；QA_n 是归属原任务活动，D_job_n 仍为独立完整原任务数。已归最终责任方阶段向量保留实际数量，不再按整任务因子展开。失败中止重复资源全部保留；实际运输处理资产先遵守物理层级和寿命方法再归任务来源，不用通用秒数。常规全期间环境观察采用实际原值频次覆盖缺口校准，不作干重修正或新设备小时。 本地最终 RETAIL 卡片合计先按 initial_transfer_partition：仅加 source_stage_A_retail 及对应 RETAIL_AFTER_RECEIPT 原生阶段向量暴露；完整原表任务来源实物记录仍保留核对。关联初始人工来源份额仅在自身 I_request_raw_vector 及原责任方恢复，不再计这些期间合计。 仅对实际证明时段应用持续独立研究目的边界；保留原来源版本及全部实际普通混合用途时段受益者。 | QA_original_ID; application_UTC; reservation_UTC; original_start_UTC; all_original_job_IDs; D_job_n; direct_job_n_h; shared_original_job_n; reserved_processing_s_h; all_reserved_processing_s; child_attempt_ID; execution_stage; task_B_all; task_B_unassigned; task_B_exact_h; task_stage_partition; actual_assigned_stage_vector; sample_original_ID; sample_fate; environment_log_ID; logger_asset_ID; zone_ID; original_ID_zone_map; environment_UTC; temperature_C; RH_percent; actual_cadence_s; coverage_start_UTC; coverage_end_UTC; gap_start_UTC; gap_end_UTC; gap_reason; clock_sync; probe_calibration; resolution; uncertainty; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; research_purpose_ID; research_boundary_ID; research_use_interval_start_UTC; research_use_interval_end_UTC; research_separate_use_proof; research_mixed_use_map; research_prior_source_versions | QA_n; QA_raw_vector | coates-oval-standard; ghg-product-2011 |
| `transport_quantity` | loaded_carriage; empty_carriage; idle_carriage | 逐实际来源路段模式按 transport_hierarchy。载货源 t*km=(payload_kg/1000)*segment_km；空载源 vehicle*km 为实际车辆数*空载 segment_km；开机静止 vehicle*h=实际车辆数*powered_idle_s/3600。每个剩余层分别用载货载荷距离、冻结空载货容距离或冻结静止货容时间及完整匹配有限正分母；在声明范围保留 actual_assigned_activity。T_loaded/T_empty/T_idle 是各原生单位最终目的责任活动之和。B_T/D_T 只恢复一次；原入场 RETAIL 仅 F，实际逆向支持保留独立原目的；内部人工转移用实际支持设备暴露，不造道路因子。资产任务来源先归其原始来源再乘一次寿命任务归属图。 | trip_ID; segment_ID; mode; source_extent; source_activity; actual_assigned_activity; applied_layers; hierarchy_parent_ID; layer_ID; payload_kg; segment_km; powered_idle_s; frozen_reserved_capacity_h; all_frozen_reserved_capacity; capacity_unit; allowable_payload_kg; actual_tare_kg; cargo_geometry_m; binding_capacity_proof; load_reservation_map; original_owner_map; B_T; D_T; provider_mode_unit; fuel_capital_empty_coverage; internal_path; manual_seconds; manual_device_ID | T_loaded; T_empty; T_idle | ghg-product-2011 |
| `treatment_quantity` | residual_full; effluent_full; residual_partial; effluent_partial | 逐实际接收方状态阶段按 treatment_hierarchy：Waste_U/Eff_U 加唯一完成的原处理前接收 kg 并通过完成 U 图归属；Waste_H/Eff_H 加实际同阶段资源 h，在每个剩余层按实测 J kg*s 归属，保留其证据范围的实际已分配 U/H。对同原份额相邻实际样本 j 和 next，net_kg_j=portion_gross_kg[j]-portion_tare_kg[j]，time_j_s 是 portion_sample_UTC[j] 在同一同步 UTC 原点的秒值，next 别名取相应下一记录。J=sum((net_kg_j+net_kg_next)/2*(time_next_s-time_j_s))，仅限连续观察且验证的互斥区间，单位一致、拆分历史关联，不外推缺时。D、独立 R、退回 kg 和 U 分开；直接 U/H 不再二次乘目标份额。原生 B_U/D_U 和 B_H/D_H 执行阶段互斥且原生分母完整正值。U=0 不抹失败部分资源。 | receiver_ID; carrier_ID; carrier_state; consignment_ID; original_portion_ID; dispatch_D_kg; receiver_R_kg; returned_carrier_kg; completion_ID; completed_original_U_kg; all_completed_U_kg; resource_H_h; actual_assigned_U; actual_assigned_H; source_extent; applied_layers; layer_ID; hierarchy_parent_ID; portion_sample_ID; portion_gross_kg; portion_tare_kg; portion_sample_UTC; entry_UTC; exit_UTC; event_boundary_UTC; configured_cadence_s; response_qualification; gap_start_UTC; gap_end_UTC; gap_coverage; portion_split_lineage; B_U; D_U; B_H; D_H; stage_scope_partition; owner_map | Waste_U; Eff_U; Waste_H; Eff_H; J | ghg-product-2011 |
| `asset_quantity` | assets | 逐单个实际实物按 asset_lifetime：V_a=(1/D_native_asset)*B_native_asset+sum 互斥 V_event，先恢复原生单位再加。delta_s 计一次，dt_h=delta_s/3600。几何 e 用实测净预留面积*实际 h，其他 e 用实物设备 h 按固定卡片驱动量仅分配一次。F_row 仅限当前 inventory_row_id，等于 sum e_a_h/L_a，仅包括该行实际同型号物料清单实物；每个 f 展开其自身 V_a/单实物，不把异质来源混成一个 Item(s)。最终全历史修正逐旧原始 f_old_h*V_old 替为 f_new_h*V_new，保留数量1和两原生来源版本；delta 在 Q 前。实际终端质量为独立实测载体状态，直接净称已经排除移出部件，不再扣一次。几何寿命历史缺口保持未完整。 本地最终 RETAIL 卡片合计先按 initial_transfer_partition：仅加 source_stage_A_retail 及对应 RETAIL_AFTER_RECEIPT 原生阶段向量暴露；完整原表任务来源实物记录仍保留核对。关联初始人工来源份额仅在自身 I_request_raw_vector 及原责任方恢复，不再计这些期间合计。  对资产组分先以相同声明暴露单位闭合 actual_exposure_all=actual_exposure_retail+sum(actual_exposure_I)+actual_exposure_other；保留独立恢复完整 V_a 及实际实物数量1。之后才形成等价原生实物量 source_stage_A_p=(actual_exposure_p/L_a)*1 Item(s)，使期间范围同单位 A 分区闭合，不分配未来或未解释寿命残余。I 贡献仅恢复为 (actual_exposure_I/L_a)*V_a 一次，不将 h 或 m2*h 直接乘计数原生 B/D；原完整实物 B/D/数量及新旧历史版本均独立保留证明。 | asset_ID; inventory_row_id; model; whole_BOM; original_object_set_ID; object_quantity; B_native_asset; D_native_asset; native_object_unit; V_event; object_source_stage_map; interval_start_UTC; interval_end_UTC; delta_s; direct_exposure; shared_exposure; reserved_device_s_h; all_reserved_device_s; geometry_vertices_m; geometry_voids_m2; net_area_m2_h; all_net_area_m2; geometry_interval_h; frozen_FOV_map; FOV_area_time_h; all_FOV_area_time; reserved_byte_s_h; all_reserved_byte_s; logger_union_area_time_h; all_logger_union_area_time; reserved_bin_m3h_h; all_reserved_bin_m3h; e_a_h; L_a; exposure_unit; all_history_e; f_old_h; V_old; f_new_h; V_new; old_source_version; new_source_version; historic_pool_map; terminal_carrier_state; terminal_netkg; retirement_parts_removed; source_conservation; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; cell_ID; cell_area_m2; cell_start_UTC; cell_end_UTC; cell_reserved_purpose_s_h; all_cell_reserved_purpose_s; actual_exposure_all; actual_exposure_I; actual_exposure_retail; actual_exposure_other; V_a; original_asset_source_version; original_request_pool_version | F_row; V_a; delta_h | ghg-product-2011 |
| `complete_once` | 所有清单行 | 逐相同交换身份状态方向类型属性单位 r，将外部归一化 z_r 恢复为独立证据原分母的 z_r*D_original，或保留实际原始分子，两模式互斥。每个服务资产材料卡按原生来源和精确已归属阶段分区展开一次；provider_reference_exchange_ID 是有证据的原生参考连接分母，不再成为自身展开分子的另一采购或基本交换；保留实际内部载体连接 ID，仅在合并系统汇总时抵销匹配内部转移视图，独立各口核对仍保留；不在已展开来源旁再加 W_F、I_F、QA_raw_vector 或 fV。Total_r=(sum 互斥原始 core_r+sum 互斥恢复 source_r)/Q。失败原件制造、独立 F 转移及全部实际支持来源各计一次；成功 W_S/I_S 仅独立 GOODS。保留实际来源事件阶段组分版本责任方池重叠证明。不 kg+MJ、不原始+归一化、不服务活动+自身展开向量、不二次目标份额。全部受影响历史来源资产退回版本共同替换。 manual_inbound 通过实际原任务原生计数仅承载一次 Manual_I_F_raw。Admin_reserve_raw_r 仅并入互斥 restored source_r 一次，含 Admin_h 已执行量为零而真实发生的未处理资源；它不是第二个处理小时交换，也不乘处理数量。汇总前 initial_transfer_partition 的全部来源阶段 I/RETAIL/OTHER 分区须闭合。 | Q; raw_core_r; raw_source_r; normalized_z_r; D_original; completion_source_mode; provider_reference_exchange_ID; source_ID; stage_ID; event_ID; constituent_ID; owner_ID; pool_ID; version; native_reference_unit; vector_exchange_units; overlap_ID; N_F; W_F; I_F; QA_raw_vector; V_a; F_row; Manual_I_F_raw; Admin_reserve_raw_r | Total_r | ghg-product-2011 |
| `initial_transfer_quantity` | manual_inbound | 按 initial_transfer_partition。每实际 manual_request_ID 对应一个原成品篮，独立普查 D_I_task_n=1 原任务；子尝试失败未用预留不另造任务。逐原生来源阶段元组保留实际范围数量。在尚未分配 SOURCE/ATTEMPT 范围，独立闭合 manual_stage_actual_A=sum_all_requests(manual_stage_exact_request_A)+manual_stage_shared_A；A_I_request=manual_stage_exact_request_A，仅当剩余 manual_stage_shared_A 为正，才加 manual_stage_shared_A*manual_reserved_original_n/manual_all_reserved_original_n；该剩余发生时完整冻结同配置实际分母须正。证明剩余为零则只保留精确数量不算比值，未知未完整。证据已归 REQUEST/FINAL_OWNER 范围的 A_I_request 是实际已分配 manual_stage_actual_A，仅应用有记录剩余层，不是省掉份额的整来源量。V_stage=(A_I_request/manual_stage_D_native)*manual_stage_B_native 按实际原生单位恢复，或原样保留已恢复的实际已归属阶段向量，不再乘第二次申请或目标份额。 manual_stage_actual_A 是物理目的分区后的实际 INITIAL_MANUAL 份额，绝不是父级全部目的 source_stage_A_all；全部必需申请层各应用一次后核对最终 source_stage_A_I_by_request 图及来源闭合。原生来源分区闭合后才加互斥申请阶段。I_request_raw_vector 包含完整实际人工来源及真实已耗失败未用阶段；保留 W 已含阶段视图作证明，仅从 SEPARATE_I 份额形成 I_separate_by_original。N_I_F 对实际有独立 I 来源且原件当前 indicator_F 的原人工申请独立计数；Manual_I_F_raw=sum 其实际独立申请向量，不是省略因子的整来源向量。仅独立分支发生且 N_I_F>0 时，manual_inbound 的 N_I_F/Q 对 Manual_I_F_raw/N_I_F 展开一次。证明无独立 F 人工来源才省略该分支比值。S 独立 I 属 GOODS，T/O 留原责任方；全部初始 I 份额已从本地 RETAIL 来源数量暴露移出。original_quantity 的 I_F 是实际独立人工及原生道路 I 的核对并集，不再加在已展开投入旁。实际收货后零售逆向事件保留历史自身目的。  对资产组分先以相同声明暴露单位闭合 actual_exposure_all=actual_exposure_retail+sum(actual_exposure_I)+actual_exposure_other；保留独立恢复完整 V_a 及实际实物数量1。之后才形成等价原生实物量 source_stage_A_p=(actual_exposure_p/L_a)*1 Item(s)，使期间范围同单位 A 分区闭合，不分配未来或未解释寿命残余。I 贡献仅恢复为 (actual_exposure_I/L_a)*V_a 一次，不将 h 或 m2*h 直接乘计数原生 B/D；原完整实物 B/D/数量及新旧历史版本均独立保留证明。 按 initial_transfer_partition 保留独立核对的带符号原生来源阶段分区残差，不以残差制造 I 或 RETAIL 数量。 | manual_request_ID; manual_original_ID; manual_request_UTC; manual_dispatch_UTC; manual_receipt_UTC; manual_path_ID; manual_attempt_ID; manual_reserved_original_n; manual_all_reserved_original_n; manual_homogeneous_configuration_proof; manual_actual_original_request_census; D_I_task_n; manual_stage_B_native; manual_stage_D_native; manual_stage_native_unit; manual_stage_actual_A; manual_stage_exact_request_A; manual_stage_shared_A; manual_stage_W_mode; manual_stage_W_native_vector_proof; manual_source_stage_coverage; cell_ID; cell_area_m2; cell_start_UTC; cell_end_UTC; cell_reserved_purpose_s_h; all_cell_reserved_purpose_s; actual_exposure_I; actual_exposure_retail; actual_exposure_other; original_asset_source_version; original_request_pool_version; purpose_stage_class; source_stage_interval_ID; source_stage_native_unit; source_stage_A_all; source_stage_A_retail; source_stage_A_I_by_request; source_stage_A_other; source_stage_partition_proof; source_stage_original_request_map; source_stage_applied_layer_proof; W_I_contained_stage_IDs; W_I_inclusion_proof; original_ID; indicator_S; indicator_F; indicator_T; indicator_O; source_ID; stage_ID; B_native; D_native; native_reference_unit; applied_layers; actual_exposure_all; L_a; exposure_unit; V_a; object_quantity | I_request_raw_vector; I_separate_by_original; N_I_F; Manual_I_F_raw; source_stage_partition_residual | ghg-product-2011 |
| `sanitary_purpose_quantity` | water_supply; sanitary_effluent; toilet_paper; hand_soap | 逐实际 sanitary_access_ID 识别一个真实使用者及事件，实际使用时长 d_e=(sanitary_exit_UTC-sanitary_entry_UTC)，单位秒，且仅关联一个完整原员工班次或访客在场访问。原全部目的图以互斥人时单元覆盖完整窗口，记录原目的池版本及窗口前预留，含失败空闲取消未用目的及全部实际校园受益者。证明独占的单元实际时长直接归该目的；真正正共享单元仅对一份实际时长，按完整冻结同单元 sanitary_reserved_purpose_s_h/all_sanitary_reserved_purpose_s 分割。加归属单元秒为 P_e_h，P_e_all=(sanitary_window_end_UTC-sanitary_window_start_UTC)，单位秒，为独立完整物理窗口时长；每单元实际时长同理由自身 sanitary_cell_end_UTC-sanitary_cell_start_UTC 求秒。须 sum_all(P_e_h)=P_e_all，不重叠人时、不逐商品复制。原窗口确证独占则 w_e_h=1，直接省略比值；否则 w_e_h=P_e_h/P_e_all，分母完整已知正值。当时真实图修订替换全部相关分配，不由销量或后来选择窗口决定。逐实际来源时段，person_s_h=sum_e(d_e*w_e_h)，all_person_s=sum_all_e(d_e)，每实际使用者事件只计一次。实际 handwash_n_h=sum 真实唯一 sanitary_handwash_ID 的 w_e_h，all_handwash_n 为独立完整唯一洗手数。SOURCE 共享 kg 范围按 person_s_h/all_person_s（皂首次使用用已定义洗手计数驱动）；已归 EVENT 范围保留其实际已分配 kg，仅再乘 w_e_h；证明精确 FINAL_OWNER 范围保留实际已分配 kg，不再乘目的比值。保留来源事件责任方原生数量及已应用层证明，不重复来源事件份额。任何剩余必需归属层的用户窗口目的覆盖未知，或正共享来源分母为零不完整，均保持未完整，不作零或等分。证明缺席仅省略该来源比值。最终目的量进入 water_quantity 和 consumable_ownership；初始人工目的份额随 initial_transfer_partition，不改名为 RETAIL。 逐同态行来源数量角色记录，明确最终目的式为 sanitary_final_purpose_kg_by_row=实际精确 FINAL_OWNER kg+sum(EVENT 实际已分配 kg*w_e_h)+正剩余 SOURCE kg*person_s_h/all_person_s；皂 FIRST_USE 的 SOURCE kg 用另行导出的洗手计数比值。三种来源范围的原来源阶段 ID 互斥，合计须对齐实际完整来源 kg。入口污水密度 kg 先形成有证据范围的实际数量，不在后来另乘一次。仅对原皂纸材料源 s，event_firstuse_s_h=sum sanitary_original_material_source_ID=s 的实际 EVENT 已归 FIRST_USE kg 乘其 w_e_h。PRE_USE_LOSS 保留原单独冻结来源预留法，不是卫生用户首次使用事件。实际用户角色固定 STAFF→原完整班次、VISITOR→原完整在场访问，且恰有一个声明的真实窗口，不由后来建模者选窗口。 | sanitary_accesser_ID; sanitary_visit_ID; sanitary_shift_ID; sanitary_access_ID; sanitary_entry_UTC; sanitary_exit_UTC; sanitary_window_start_UTC; sanitary_window_end_UTC; sanitary_map_ID; sanitary_map_frozen_UTC; sanitary_map_version; sanitary_cell_ID; sanitary_cell_start_UTC; sanitary_cell_end_UTC; sanitary_purpose_ID; sanitary_purpose_original_pool_version; sanitary_reserved_purpose_s_h; all_sanitary_reserved_purpose_s; sanitary_exact_purpose_proof; sanitary_all_accesser_census; sanitary_handwash_ID; sanitary_source_row_id; sanitary_source_extent; sanitary_source_actual_assigned_kg; sanitary_source_shared_kg; sanitary_source_exact_owner_kg_h; sanitary_source_applied_layers; sanitary_event_to_source_map; sanitary_purpose_map_coverage; sanitary_clock_sync; sanitary_map_revision_proof; sanitary_event_ID; person_s_h; all_person_s; handwash_n_h; all_handwash_n; source_ID; stage_ID; owner_ID; pool_ID; version; sanitary_accesser_role; sanitary_window_kind; sanitary_quantity_role; sanitary_original_material_source_ID | P_e_h; P_e_all; w_e_h; person_s_h; all_person_s; handwash_n_h; all_handwash_n; sanitary_final_purpose_kg_by_row; event_firstuse_s_h | ghg-product-2011 |


### 数据质量要求
| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| raw_and_uncertainty | 所有清单行 | 保留来源校准分辨率时钟覆盖及不确定性。按实际供应商规格及测量不确定性声明现场验收对账准则，不造默认数值范围。带符号残差保留明确各物理台账约定，来源 ID 范围原生单位不可猜。 | 原始记录及独立审查 |
| bilingual_projection | 所有清单行 | 实际解析审查覆盖每张卡、协议十二列、来源类型引用用途、计算原始 Inputs/Output、必需限定数组及支持的强制规则。双语须对齐实际对象状态方法义务否定，不只是非空。 | 双语原正文及生成解析字段审查 |


## 9. 校验规则
| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `identity_gate` | 所有清单行 | 仅 store_ac 使用历史保留官方流绑定：交流电是供应方电压组合未指定、1MJ 净热值参考的使用点产品流。计数质量能量 UUID 是计量约定，不是商品或服务身份。每个未绑定行在绑定前均须直接官方原件回执哈希证明匹配 UUID 公开状态双语名称实际类型状态属性单位和介质，并完成实际计量供应商接收方来源 B/D 范围。候选未绑定及投影有限检查不等于科学批准。 | ghg-product-2011 |
| `quantity_gate` | 所有清单行 | 完成数据前须以独立观察口和不确定性验证来源库存验收归属守恒。完整覆盖、同态测量、固定完整正分母及分支缺席证据必需；未知不等于0。原始标识及已定义计算输出须覆盖每个实际 Inputs 字段。十二列采集字段各自须含其应有原始方法单位频次覆盖场所证据含义。核对实际解析双语对象方向类型状态数量、basis.kind=reference_flow、来源用途、全部限定、规则协议行 ID 及强制规则后代。来源表各行须连续。要求实际二次同步字节一致和定向有限完整0跳过，再做独立八项审查；均不替代字段来源正确性。 | ghg-product-2011 |


## 10. 发布数据集画像
| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅在来源身份场所数量完整及独立科学审查后用于实际准入增量零售服务 |
| excluded_use | 整个分类家具其他柳材配置、未另立 GOODS 的完整商品足迹、从网页声称无装置、从机械检查声称科学或发布批准 |
| required_metadata | 全部有序必需限定、实际来源原生分母、范围责任方池版本和台账资产历史 |
| required_quality_disclosure | 实际未解决身份、来源场所无装置局限、全部零产出缺口不确定性及候选科学审查待完成 |
| update_trigger | 实际配置批次来源范围装置接收方基线变化、晚验收退回、寿命物料清单原生分母修正 |


## 11. 数据源
| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62246 | official_guidance | UNSD CPC3.0 62246 explanatory note, snapshot2026-11-02; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62246 | 实际319组编织木软木范围，支持收窄柳篮零售关系，不作381家具兜底 |
| coates-oval-standard | handbook | PH Coate & Son Ltd, Oval Standard, snapshot2026-11-02; https://www.coatesenglishwillow.co.uk/shopping-baskets/oval-standard.htm | 仅实际厂家产品选项提把及标称未标轴尺寸，不是标准量化清单属种物料清单或批次实测 |
| coates-process | handbook | Coates English Willow, Colours and Weaves, snapshot2026-11-02; https://www.coatesenglishwillow.co.uk/colours-and-weaves.htm | 一般黄白去皮颜色工艺区别，实际批配方能源涂层仍须供应商证据，不默认零售煮10h |
| coates-shop | handbook | Coates English Willow, Visitor Centre and Contact, snapshots2026-11-02; https://www.coatesenglishwillow.co.uk/visitor-centre.htm ; https://www.coatesenglishwillow.co.uk/contact.htm | 真实柳篮店实体位置及多活动校园受益者背景，不证明实际库存无装置或实测来源 |
| ghg-product-2011 | official_guidance | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapter9 p63/PDF65 Tables9.1/9.2; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅一般细分和物理关系原则；本 PCR 公式采集选择是作者方法，不是来源规定默认或完整标准符合声明 |
