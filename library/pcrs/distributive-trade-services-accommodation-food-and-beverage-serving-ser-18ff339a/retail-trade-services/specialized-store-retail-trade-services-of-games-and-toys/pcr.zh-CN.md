---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-games-and-toys
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专门店原厂密封完整互锁塑料积木玩具套装柜台零售

## 1. 范围与适用性

本候选方法覆盖含原配可重复使用收纳盒的原厂密封完整非电子互锁塑料积木玩具套装，实体专门柜台零售，适用受支持的scope及class_scope规则。一完整原玩具套装为一个商品/服务单位，不随组件/内袋数变化。型号/颜色、组件数、聚合物牌号、收纳盒形式及完整原包装为实际g数据，不设LEGO/10698/黄色/790组件门槛。实际随附盒归商品，不是独立零售资本或再次制造；不能假定相邻目录附件被包含。年龄/安全/兼容声明不是合规证据。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-games-and-toys |
| classification_refs | CPC3.0 62253; narrower; Specialized store retail trade services, of games and toys |
| covered_products | 含原配可重复使用收纳盒的原厂密封完整非电子互锁塑料积木玩具套装，实体专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他玩具结构/电子/散件路线；开封/修理/演示品销售；批发/网购/配送；由空间供暖、制冷、外购热、燃烧或制冷剂设施服务的门店路线（详见 plant_gate）；零售新增包装/打印 |
| representative_product | LEGO Classic10698 大号创意积木盒，完整原地区及批次物料清单；目录790组件，非790次服务；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 实际收货、封条和型号检验、货架、人工柜台、顾客自提，以及受控退回、失败和支持 |
| market_state | 原厂密封完整原套装，实际供应商配置；随附收纳盒始终属于商品 |

## 3. 参考流

本参考流为增量零售服务：成功交付商品的制造负担另行组合，零售方负责的失败商品按 responsibility 纳入。本结果不是含商品制造的产品结果；plant_gate 中无供暖／制冷及无零售新增包装等路线限制仍为必要条件。

| 字段 | 值 |
| --- | --- |
| 参考对象 | 专门店柜台原厂密封 互锁塑料积木 完整套装零售 |
| 数量要求 | 一个最终有效原套装零售服务 |
| 性能要求 | 实际匹配批次、物料清单及完整封条，符合声明验收标准；不作科学或安全批准 |
| 使用寿命或周期 | 冻结池至截止并修正全部迟到事件历史 |
| reference_flow_link | service_out |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一套原厂密封 互锁塑料积木 完整套装的专门店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际专门分店及柜台渠道; 实际厂家型号及供应标识、销售地区和批次; 完整原组件和包装物料清单; 完整封条及合格验收; 收货和最终验收关口; 冻结池、截止和Q; 实际原ID及未扣除退回量的累计实物移动; 当前S/F/T/O和接收方; 实际来源原生范围B/D及版本; 全期间无空间供暖、制冷、外购热、燃烧或制冷剂设施的完整 plant_gate 证据; 全部支持和来源阶段排除; 实际未解决身份及科学审查状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_set; sealed_return | 物品数量 | Item(s) | 一个完整原套装或服务，不以790组件或目录kg换算。开封剩余载体kg独立。 |
| normalization | 所有清单行 |  |  | 全部最终卡按每参考流，基准类型 reference_flow，只用最终Q一次。协议原数据不预归一化。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际原厂密封准入互锁塑料积木完整套装的零售收货关口 |
| starting_condition_role | 保管起点并保留失败W/I责任 |
| product_classification_scope | CPC3.0 62253 narrower; group385 |
| recursive_input_rule | 增量RETAIL与成功GOODS分开；failed_set为必要实际产品来源输入 |
| upstream_dataset_requirement | 实际完整套装发运W及完整物料清单；每个独立入场阶段用自己n/B/D；不捏造供应商 |
| disclosure | 全部具名核心及支持方法需实际证据和未绑定身份完成；候选且待科学审查 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | 所有清单行 | 准入实际同质地区/批次g的原厂密封完整非电子互锁塑料积木玩具套装及原配可重复使用收纳盒/盒盖。核验实际供应组件数、完整材料/聚合物/颜色/部件BOM、说明书、原内袋/纸套/标签/胶和实际门供应二级包装，不打开销售库存。品牌/型号/组件数/盒颜色为参数，不设LEGO10698/790默认值；原收纳盒归商品，不再制造或作为零售资本，相邻45496目录储物盒不证明原配。无论部件数，一完整套装为一单位。年龄/安全/兼容声明不构成合规或等效证据。排除其他玩具/散件/电子、开封/修理/演示、批发/网购/配送及零售新增包装/打印。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62253; lego-catalog |
| class_scope | all inventory rows | 可复用类别：含原配可重复使用收纳盒的原厂密封完整非电子互锁塑料积木玩具套装，实体专门柜台零售。一完整原玩具套装为一个商品/服务单位，不随组件/内袋数变化。型号/颜色、组件数、聚合物牌号、收纳盒形式及完整原包装为实际g数据，不设LEGO/10698/黄色/790组件门槛。实际随附盒归商品，不是独立零售资本或再次制造；不能假定相邻目录附件被包含。年龄/安全/兼容声明不是合规证据。 采集前按厂家型号及制造场址、销售地区、供应标识及批次版本、非电子互锁塑料积木结构、实际聚合物牌号颜色添加剂及生产路线、实际组件数和完整部件说明书内袋可重复使用盒体盒盖标签包装BOM、完整原厂封条和验收规格固定同质配置g。玩具及盒材料或套件版本不同则分别保留自身W/I及提供方来源版本；目录组件数、黄色或标称质量均非默认值。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62253; lego-catalog; lego-store; ghg-product |
| route | 所有清单行 | 必须有实际进店专门玩具店货架选购、人工柜台验收及顾客自提，并核验分店、交易和专门经营品类证据。Flatiron官方网页证明真实专门店渠道，不证明10698库存或场址清单。批发、网上下单/取货/配送、散件销售、不属本物理类别或所选同质g的配置、重新拼装、安装电池、通电测试及已开封/修理/演示套装销售不属本路线。实际一般展示、试玩、Pick & Build、自选人仔及网上订单退货活动是每个共享来源的独立受益方，不因不属目标销售而删除。目标待售商品不得开封或演示。永久准入互锁塑料积木套装演示品从实际首次展示/试玩起进入 demonstrator_asset，原来的同一 W/I 转入资产责任 T，不得同时记 F 并新购一套。其后转售不属本路线。 | lego-store; lego-catalog |
| plant_gate | 所有清单行 | 纳入的门店路线无服务空间供暖、制冷、外购热、燃烧及制冷剂设备。必须有覆盖全期间的设备、公用工程、租约、房东、临时及备用设备签字核查，覆盖全部直接及共享服务区域，以及营业、闭店、闲置和维护时段。实际照明、收银、信息技术、安防及必要日常检验设备仍纳入。发现上述设施则不适用本无设施路线；覆盖不明则不完整。网站未提及不是缺席证明。不纳入零售新增提袋、包裹、礼品包装、标签或纸质小票：电子记录及徒手开启供应商纸箱须有全期间观察。实际新增包装或打印必须先有经审查的另一条路线及具名材料、设备和废物方法，方可完整。 | ghg-product |
| responsibility | failed_set; service_out; inbound_loaded; inbound_empty; inbound_idle | 每个 original_ID 只保留一个当前责任：S 最终有效服务、F 零售终结失败或日常质量检验牺牲品、T 具名继续承担责任的接收方/内部演示品所有者、O 未解决或未结事项。W_i=(1/D_W_i)*B_W_i 为供应商发运关口完整原套装制造清单，具有实际匹配的计数分母 D_W_i、全部组件/包装阶段和来源向量。I_i 按 transport_method 以每个独立入场阶段自己的实际活动单位及 B_I/D_I 还原，不以商品计数除运输活动。W 内含 I 与独立 I 的确切阶段互斥。failed_set 的 N_F/Q 使用实际同质原商品单位向量 W_F/N_F；仅在完整证据证明 N_F=0 时省略该展开，不明不得省略。S 的 W/I 排除在增量 RETAIL 外，可在另行命名的 GOODS 系统中计入一次。F 对每个原始 W_i/I_i 只选择一次，不对已经选择的向量再乘 N_F。T/O 保留来源、所有者及未完责任。 实际供应商完整套装整包与另有证据的原套装加二级纸箱来源模式互斥。若一个纸箱仅装同g准入互锁塑料积木完整套装且独立盘点实际完整同质原商品数k，完整实际纸箱 V_carton=(1/D_carton)*B_carton 使用自己原生纸箱计数 D_carton；每个原 W_i 只取得 V_carton/k 一次，整包已含时不另加纸箱。混合型号纸箱须经审查的匹配扩展，不猜等份。实际原配可重复使用收纳盒是商品，绝非零售新增包装或另一个资产。 | ghg-product |
| states | service_out; sealed_return; opened_return; sealed_waste; opened_waste | 原厂密封、开封完整、开封不完整、损坏、隔离、测试、演示、外部持有、报废判定及实际废弃状态须分别记录实际内容物及封条。开封、退回或隔离不自动成为 F、废物或验收撤销。仅财务退款不改变仍有效的验收。实际撤销即使无移动也移除服务。外部持有且未验收套装既不是服务产出也不是零售方废物；保留接收方、状态和背景责任。供应商退回须有实际接收证据及继续 W/I 责任。只有 sealed_return 和 opened_return 是不进行环境表征的实物保管权附属输出：责任转移不产生新制造。迟到的已验收商品退回修订原 Q、W/I 归属及全部原服务/来源去向；同一未开封合格原商品后续重售不能同时形成第二次有效验收服务。 | ghg-product |
| waste_states | sealed_waste; opened_waste; carton_waste | 废物卡必须有实际废弃决定、完整计量的当前载体身份及接收方签字认可的组分和状态。sealed_waste 为一套完整原封准入互锁塑料积木套装及随附盒和包装；opened_waste 为实际共同发运的开封准入互锁塑料积木剩余组件、盒及原包装，须有完整逐项剩余物料清单和缺失/移除部件谱系，不得假设标称案例组件库存。它们对每个份额/事件是互斥状态，不得同一套装计两次。carton_waste 是实际独立供应商瓦楞运输纸板，按观察含水状态计量，不含塑料套装盒或内袋。其他薄膜、捆带、分离部件或变状态载体必须先有具体对齐扩展才能完整，不得藏入纸板。直接发运净质量 D、独立接收净质量 R、唯一完成处理份额的处理前入场质量 U 分别记录。完整载体处理只含每项认可组分一次，不自动给予材料信用，不重复其中物质的排放。 | ghg-product |
| support_scope | 所有清单行 | 具名资产卡覆盖具有型号和物料清单身份的实际单个完整实物：建筑壳体/固定饰面及固定附属设施，排除另列货架、柜台、灯具和电子设备；货架；柜台；照明灯具；包括一体扫描器/显示器的收银终端；管理计算机；网络终端/路由器；摄像机；录像/存储设备；日常场址天平；有条件的准入互锁塑料积木套装永久演示品。不得捏造任何物体的供应商。采集核验实际物体/阶段向量，或按 capital_method 以各自原生单位组装原制造、独立安装/入场、实际维护及终结阶段。完整物体的 kg/个不能隐藏无关修理材料质量。本地运行电力进入 electricity_in；外部远端供应商的资产/能源保留在其核验服务中。全部实际必要物体和阶段必须定位到这些确切物料清单，或先有具体原子扩展才能完整。 | ghg-product |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 原密封套装柜台服务 | required | 实际范围和路线关卡 | 服务、失败原商品及实物保管 | Q |
| waste | 实际载体发运及处理 | conditional | 实际废弃及载体；证实缺席可省略；不明不完整 | 状态专属载体 | Q |
| support | 具名本地资产及支持服务 | required | 实际必要物体及服务；有条件项须缺席证据 | 完整原生来源归属 | Q |
| transport | 模式专属实际运输 | conditional | transport_method下实际原生阶段；不明不完整 | 原F入场及未内含零售阶段 | Q |

### 过程：retail（`retail`）

#### 输入

##### 产品流

###### 门店电表关口交流电（`electricity_in`）

实际入场电力用于人工收货、货架、柜台及纳入的本地电子设备和照明支持；power_method 保留闲置和失败时段。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：

###### 零售失败责任下供应商发运关口原完整 互锁塑料积木 套装（`failed_set`）

包含实际随附盒和包装的完整原制造。这是原来源等价产品输入，不是服务、散积木或当前湿废物。应用 responsibility。

- 选定流：零售失败责任下供应商发运关口原完整 互锁塑料积木 套装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：lego-catalog

#### 输出

##### 产品流

###### 一套原厂密封 互锁塑料积木 完整套装的专门店柜台零售服务（`service_out`）

按 pool_method，一个当前最终有效验收的独立原套装提供一次服务；实际组件数不增加服务次数。

- 选定流：一套原厂密封 互锁塑料积木 完整套装的专门店柜台零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：un-cpc-62253; lego-catalog

###### 实物退给具名继续责任方的原封准入互锁塑料积木套装（`sealed_return`）

按 states 记录有接收方、原 original_ID 及完整实际同状态载体物料清单的唯一实物交接。仅为保管权附属输出，不产生新制造或自动服务信用。

- 选定流：实物退给具名继续责任方的原封准入互锁塑料积木套装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H_sealed_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：

###### 实物移交具名继续责任方的开封准入互锁塑料积木剩余组件载体（`opened_return`）

按 states 记录有接收方、原 original_ID 及完整实际同状态载体物料清单的唯一实物交接。仅为保管权附属输出，不产生新制造或自动服务信用。

- 选定流：实物移交具名继续责任方的开封准入互锁塑料积木剩余组件载体
- 流属性/单位：质量 / kg
- 数量规则：M_open_transfer_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：

### 过程：waste（`waste`）

#### 输出

##### 废物流

###### 原封准入互锁塑料积木完整套装废物载体（`sealed_waste`）

按 waste_states 及 treatment_method 记录实际接收方认可载体及实测发运净质量；与独立接收和唯一完成处理量分开。

- 选定流：原封准入互锁塑料积木完整套装废物载体
- 流属性/单位：质量 / kg
- 数量规则：D_sealed_waste_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

###### 开封准入互锁塑料积木剩余组件及原盒废物载体（`opened_waste`）

按 waste_states 及 treatment_method 记录实际接收方认可载体及实测发运净质量；与独立接收和唯一完成处理量分开。

- 选定流：开封准入互锁塑料积木剩余组件及原盒废物载体
- 流属性/单位：质量 / kg
- 数量规则：D_opened_waste_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

###### 独立供应商瓦楞运输纸板废物（`carton_waste`）

按 waste_states 及 treatment_method 记录实际接收方认可载体及实测发运净质量；与独立接收和唯一完成处理量分开。

- 选定流：独立供应商瓦楞运输纸板废物
- 流属性/单位：质量 / kg
- 数量规则：D_carton_waste_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

### 过程：support（`support`）

#### 输入

##### 产品流

###### 完整零售建筑壳体及固定饰面生命周期（`building_asset`）

排除另列货架、柜台、灯具、电子设备和本地运行电力。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整零售建筑壳体及固定饰面生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整商品展示货架生命周期（`rack_asset`）

逐层实际层板几何，不用名义门面宽。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整商品展示货架生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整人工收银柜台生命周期（`counter_asset`）

柜台实物结构排除一体终端和小票打印。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整人工收银柜台生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整零售照明灯具生命周期（`lighting_asset`）

实际灯具及驱动器；电力另列。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整零售照明灯具生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整电子收银终端生命周期（`checkout_asset`）

实际一体扫描器、显示器、键盘物料清单；不纳入打印机。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整电子收银终端生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整管理计算机生命周期（`admin_asset`）

实际计算机、显示器及外设配置；运行电力另列。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整管理计算机生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整互联网终端路由器生命周期（`cpe_asset`）

实际调制解调器、路由器或网络终端机体及随附电源；不排除远端供应商资产。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整互联网终端路由器生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整零售安防摄像机生命周期（`camera_asset`）

实际相机、镜头、机体及供电接口；录像机另列。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整零售安防摄像机生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整安防录像机及本地存储设备生命周期（`recorder_asset`）

实际录像机及已安装介质物料清单；远端留存服务另列。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整安防录像机及本地存储设备生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整日常场址称量天平生命周期（`balance_asset`）

实际天平、平台、传感器、显示及电源物料清单；不假设外部实验室天平包含本地设备。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整日常场址称量天平生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整原准入互锁塑料积木套装永久演示品生命周期（`demonstrator_asset`）

有条件实际演示品：同一原 W/I 转入 T；不新购、不重复收纳盒，本路线不含后续转售。 每个实际物体用 capital_method；不捏造整包或混合型号计数。

- 选定流：完整原准入互锁塑料积木套装永久演示品生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a(f_a_h*1)/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 预留地面清洁服务（`cleaning_service`）

实际完整预留地面合同，包括实际执行、失败、准备、预约及未用阶段；工具、配方、水、污水、运输和资产以原生阶段向量证明，排除另列门店来源和商品废物。 以实际来源阶段守恒应用 job_method、complete_method。

- 选定流：预留地面清洁服务
- 流属性/单位：活动量 / m2
- 数量规则：q_clean_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cleaning`
- 来源：

###### 有记录的卫生设施使用机会服务（`sanitary_service`）

实际唯一使用机会完整来源边界，含水、污水、用品、房间设施及实际执行资源；边界外个人摄食或通勤不隐藏卫生供应。 以实际来源阶段守恒应用 sanitary_driver_method、job_method、complete_method。

- 选定流：有记录的卫生设施使用机会服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：q_sanitary_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_sanitary`
- 来源：

###### 互联网终端连接服务（`network_service`）

实际联网终端小时供应商来源；含远端网络资产和能源，本地终端及电力另列。 以实际来源阶段守恒应用 digital_method、complete_method。

- 选定流：互联网终端连接服务
- 流属性/单位：活动量 / h
- 数量规则：n_network_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 电子支付授权尝试服务（`payment_service`）

实际原始授权尝试，含失败交易购物篮及授权尝试及实测行处理归属；保留远端处理器资产和能源。 以实际来源阶段守恒应用 job_method、complete_method。

- 选定流：电子支付授权尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：q_payment_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_payment`
- 来源：

###### 实际执行零售管理处理服务（`administration_service`）

仅按 admin_stage_method 记录实际执行人员处理小时；实际未处理预留或待机来源进入另列 administration_standby，保留零执行资源。 以实际来源阶段守恒应用 admin_stage_method、complete_method。

- 选定流：实际执行零售管理处理服务
- 流属性/单位：活动量 / h
- 数量规则：n_exec_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_admin`
- 来源：

###### 原始安防帧采集处理服务（`capture_service`）

实际独立原帧供应商活动；相机资产和本地电力另列，冻结原视场用途。 以实际来源阶段守恒应用 digital_method、complete_method。

- 选定流：原始安防帧采集处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：n_capture_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 安防记录十进制吉字节小时留存服务（`storage_service`）

独立实际字节时间留存供应商，与原采集生产和本地录像机资产及电力分开。 以实际来源阶段守恒应用 digital_method、complete_method。

- 选定流：安防记录十进制吉字节小时留存服务
- 流属性/单位：活动量 / GB*h
- 数量规则：n_storage_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 原准入互锁塑料积木套装日常质量检验原始请求服务（`qa_service`）

实际原请求/预留任务及全部执行和中止子阶段；整个牺牲原套装记 F 一次，实际样品运输、搬运及完整载体处理保留在核验 QA 边界内。 以实际来源阶段守恒应用 qa_driver_method、job_method、complete_method。

- 选定流：原准入互锁塑料积木套装日常质量检验原始请求服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：q_qa_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_qa`
- 来源：

###### 预留未用零售管理容量服务（`administration_standby`）

按 admin_stage_method 记录实际未处理预留/待机来源容量小时，使用自己原生D及原资源向量，即使执行处理0也保留；与 administration_service 互斥。

- 选定流：预留未用零售管理容量服务
- 流属性/单位：活动量 / h
- 数量规则：n_standby_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_admin`
- 来源：

### 过程：transport（`transport`）

#### 输入

##### 产品流

###### 失败原商品入场载货运输服务（`inbound_loaded`）

按 transport_method 采集实际模式专属原生活动。F 仅选每个原 I_i 一次，全部 S/T/O 责任明确保留。

- 选定流：失败原商品入场载货运输服务
- 流属性/单位：活动量 / t*km
- 数量规则：n_inbound_loaded_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 失败原商品入场空载车辆距离服务（`inbound_empty`）

按 transport_method 采集实际模式专属原生活动。F 仅选每个原 I_i 一次，全部 S/T/O 责任明确保留。

- 选定流：失败原商品入场空载车辆距离服务
- 流属性/单位：活动量 / vehicle*km
- 数量规则：n_inbound_empty_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 失败原商品入场动力驻车怠速运输服务（`inbound_idle`）

按 transport_method 采集实际模式专属原生活动。F 仅选每个原 I_i 一次，全部 S/T/O 责任明确保留。

- 选定流：失败原商品入场动力驻车怠速运输服务
- 流属性/单位：活动量 / vehicle*h
- 数量规则：n_inbound_idle_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 未含于其他来源的收货后零售载货运输服务（`retail_loaded`）

按 transport_method 采集实际模式专属原生活动。排除已路由至原商品、资产、QA、清洁、卫生或处理来源的路段和阶段。

- 选定流：未含于其他来源的收货后零售载货运输服务
- 流属性/单位：活动量 / t*km
- 数量规则：n_retail_loaded_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 未含于其他来源的收货后零售空载车辆距离服务（`retail_empty`）

按 transport_method 采集实际模式专属原生活动。排除已路由至原商品、资产、QA、清洁、卫生或处理来源的路段和阶段。

- 选定流：未含于其他来源的收货后零售空载车辆距离服务
- 流属性/单位：活动量 / vehicle*km
- 数量规则：n_retail_empty_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 未含于其他来源的收货后零售动力驻车怠速运输服务（`retail_idle`）

按 transport_method 采集实际模式专属原生活动。排除已路由至原商品、资产、QA、清洁、卫生或处理来源的路段和阶段。

- 选定流：未含于其他来源的收货后零售动力驻车怠速运输服务
- 流属性/单位：活动量 / vehicle*h
- 数量规则：n_retail_idle_h/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | 所有清单行 | 采集前冻结同一型号配置池 h 及纳入日期；包含全部失败、闲置、闭店及零销售批次。Q_h=count(distinct original_ID with current final-valid accepted service assigned to h)。直接计数当前有效 ID，不再减一次撤销 ID。归一化必须 Q_h>0；整个零产出池保留原始量，明确不能归一化并披露。迟到退回、责任或来源修正须更新全部历史受影响记录，不得把失败转移到方便的新池。价格、年龄限制、790组件计数、目录质量或额定瓦数均不是物理分配驱动量。 | ghg-product |
| power_method | electricity_in | 每个实际电表保留初末读数、复位、更换区间，或经校准记录仪的区间 mean_W 及 delta_s；同一回路时段不得同时用两者。E_source_kWh=corrected_register_delta 或 sum(mean_W*delta_s)/3600000。仅当子表回路时段确实在母表内才扣除；独立不重叠回路相加不扣除。优先使用直接计量的来源细分。剩余母表电力拆成完整互斥的实际执行处理用电、闲置用电及固定用电来源池并按同单位测量总量对账。实际执行处理的收银、信息技术及管理资源按实际来源任务测得预留设备秒；电子设备闲置池按预先声明的全受益方设备预留秒，包括失败及空预留；固定实物照明按实际互斥的受照服务地面 m2*s。每个来源分母为完整、正值、实测全受益方总量，包括演示、Pick & Build、其他商品及网购退货。E_h=sum(E_direct_h+E_shared*a_h)；证实无共享项时省略该项而不算0/0；不明则不完整。公式3.6*E_h/Q 将 kWh 转 MJ 一次。 | ghg-product |
| capital_method | building_asset; rack_asset; counter_asset; lighting_asset; checkout_asset; admin_asset; cpe_asset; camera_asset; recorder_asset; balance_asset; demonstrator_asset | 每个 a 固定为独立识别的完整实物，实际数量1，拥有自己的 B_a/D_a 及匹配的正值物体计数 D_a。制造向量 V_a=(1/D_a)*B_a；每个实际安装、入场、修理、终结事件加入自己的 n_event*B_event/D_event 或已证明展开的原始向量，不再除 D_a。核验完整阶段/包范围，排除 electricity_in 已含本地运行及确切内含事件。实测 e_a_h 是池 h 对同一条实物时间线的分配：同时服务受益方的区域取并集后互斥划分，实际秒/3600 一次。建筑使用实测内部净服务地面面积时间并以独立实测全部面积时间为分母；货架使用每层实际占用/预留水平层板多边形并排除空隙；柜台使用实际预留工作台面多边形；灯具使用实际受照地面多边形；电子设备和天平使用有因果联系的实物设备预留区间。任一时刻全部真实受益方含闲置及失败预留的份额合计1；未指派空时段保留固定的预先全用途预留，不按当前销量重分。演示品 e 使用实际完整原套装可用小时，按冻结的展示服务地面多边形划分，不用组件数量小时。L_a 是预期总实物小时，与 sum_h e_a_h 同单位并保留全历史。f_old_h=e_a_h/L_a；累计不得超过1，超限或寿命不明须修订并标不完整。运行期间寿命或来源修正对每个原历史池采用new_f_h=new_e_h/new_L_a，new_L_a为独立有依据的更新预期总实物小时；保留旧新e和L、原池Q及来源向量。不得用截至目前观测暴露量作运行分母。new_L_a须有限正且累计修正份额<=1；寿命短于已观测覆盖则不一致，不能截限。仅独立证明最终退役且全部受益方最终历史完整后，才可按实际最终暴露量归一化；替换全部旧分子，不增加制造。退役时 f_final_h=e_actual_h/sum_all_h(e_actual_h)，用 f_new_h*V_new_a 替换每个历史分子，归一化前 delta_h=f_new_h*V_new_a-f_old_h*V_old_a。保留全部新旧物体、版本、数量、D、B、e、L 证明，不重启制造，不把退役剩余量全给当期。终结载体按匹配实际接收状态实测完整物体净量，其原事件向量只乘同一寿命份额一次，不再乘制造份额，不另设重复废物卡。完整终结直接称重与组件重建互斥；实际已拆部件保留独立阶段/份额历史，不重复扣除。 建筑终结时实际载体为实测、获接收认可的拆除材料，按其实际分离状态或完整合同混合物状态，不是接收端的完整建筑；原拆除、搬运和处理原生阶段保留在V_a内并沿全历史归属。 | ghg-product |
| transport_method | inbound_loaded; inbound_empty; inbound_idle; retail_loaded; retail_empty; retail_idle | 展开前每个实际来源/事件/阶段只路由一次：ORIGINAL_I 进入原商品 I 后按当前 S/F/T/O；ASSET_SOURCE 在寿命分配前进入原 V_a；JOB_SOURCE 进入原任务；SANITARY_SOURCE 及内含 TREATMENT_SOURCE 进入其确切服务阶段。只有未含于其他来源的收货后零售、逆向及废物移动进入 retail 运输。内含原生活动保留为核查，不再展开。每个供应商 B_p/D_p 的原生 D_p 与实际来源活动独立。载货来源 n_L=sum(measured net cargo_kg/1000*actual km)，单位 t*km；来源→托运批→事件→用途每个未分配层均使用实际同一载货负载距离。实际体积约束车辆须有净货舱尺寸、许可载荷和自重证明，建立体积适用性，各层使用实际预留 m3*km 份额，不推断目录盒体积。空载 n_E=实际车辆 km，各下层使用发车前冻结的因果预留约束运能 kg*km，或已证实体积约束的 m3*km，包含失败和未用预留。动力驻车怠速 n_J=实际 elapsed_s/3600 车辆小时，各下层按预留约束 kg*h 或适用 m3*h。模式须由真实主导容量及技术/运行证据固定，不明或其他约束则不完整。存在的正共享项须有完整、有限、正值全受益方分母。直接独占量只跳过不存在的共享比率，原生 D 始终正值。SOURCE/CONSIGNMENT/EVENT/FINAL_OWNER 起始层须携带实际已分配 n 或原始 x 及已应用层证明，不得以全来源量省略比例冒充。n_target*B_p/D_p 只展开一次；确切最终所有者原始 x 不再加装载因子。即使载货 tkm=0，也保留实际空载和怠速资源，除非确切供应商覆盖已含该观察路段/时段。F 入场仅选一次实际原 I_i，不改写历史零售/逆向事件冻结用途。 | ghg-product |
| job_method | cleaning_service; payment_service; administration_service; qa_service; sanitary_service | 每个真实原任务从实际首次请求/申请或资源预留的较早时点开始，保留原 ID 和时间；重复、中止、取消、无结果尝试是子阶段，除非有实际新原请求证据。保持独立全所有者原生 D_job>0 及全部直接所有者计数和共享集合，目标 q_h 不定义全 D。清洁活动为预约时预先签订的实际预留地面 m2，并有冻结互斥的全受益方多边形；不以销量或完成面积成功量为分母，实际完成/作业 m2 只作核查。QA 原生计数为独立原请求/预留任务，包括零成功任务；qa_driver_method 固定请求内份额。支付原生计数为原授权尝试；多商品篮子按实测预留行处理秒分配且份额和为1，保留失败/空尝试，不对每个商品记整个篮子。管理使用 admin_stage_method 优先固定的互斥执行与预留容量原生阶段，不以整任务执行小时份额处理待机。卫生使用原生计数按 sanitary_driver_method 固定为独立实际入至出使用机会，不是班次或任选窗口，也不把整次机会全给每个商品。优先直接测量的任务份额 q_h=q_direct_h+q_shared*a_h。保留真实直接独占分支及证实缺席的共享项。每个来源阶段用实际自己的 n*B/D 或已分配原始 x 还原。完整原 B_job_all=B_unassigned_job+sum_all_h B_exact_h 须逐阶段划分；B_job_h=(q_h/D_job)*B_unassigned_job+B_exact_h。D_job 是独立实证、同单位、完整原任务活动，不是目标活动或成功数。只有未分配剩余部分乘固定同任务份额；确切最终所有者份额保留实际原生向量及已应用层。须完整向量守恒，并对本地电力、资产及其他服务做确切来源/事件/阶段排除。运输、处理和资产先在任务来源内用各自物理方法，不使用通用人员秒再加目标份额。此处不声称已有供应商整包合同，完整来源证据是完成关卡。 清洁 a_clean_h=target_shared_reserved_m2/all_beneficiary_reserved_m2，q_clean_h=direct_reserved_m2+shared_reserved_m2*a_clean_h；量均来自实际原预约多边形，独立正值完整原生 D_job 是全部直接和共享所有者原合同预留m2总量。每次共享支付 a_payment_h=sum target line_reserved_processing_s/all_line_reserved_processing_s；q_payment_h 为直接尝试数1与共享尝试数1*a_payment_h之和；原 D_job 保持独立完整全所有者尝试计数。确切所有者原始来源阶段不以q乘平均成功背景展开。 | ghg-product |
| digital_method | network_service; capture_service; storage_service | network_service 原生 n 是实际唯一终端连接 h，完整来源区间秒/3600 一次；共享包/来源按全受益方预留终端连接秒分配，包含闲置/失败预留，不按售出套数。capture_service 原生 n 为唯一实际 frame_ID 计数，供应商 D 同为帧数；冻结每帧互斥原视场受益方足迹乘覆盖时间，含空预留，并保留实际原采集供应商自己的 n/B/D 单位。直接帧集合与共享帧集合互斥。storage_service 为独立实测十进制 GB*h=sum(bytes*retained_s)/(10^9*3600)；GiB 字节=GiB*2^30，不悄悄当 GB。实际存储供应商来源按实际字节时间分配，保留原采集用途图；未来留存不得重分原采集生产。本地摄像机、网络终端和录像机制造及电力保留在具名本地行；只排除供应商 B 确切证实已内含的本地来源/阶段，远端供应商能源和资产保留。任何 SOURCE 或 FINAL_OWNER 起始层保留实际已分配量，只跳过已证实应用层。采集范围、视场覆盖、存储或原生 D 不明则不完整。 采用 n_network_h=n_network_direct_h+n_network_shared*(endpoint_reserved_s/all_endpoint_reserved_s)，n_capture_h=n_capture_direct_h+sum_shared_frames(1*target_FOV_m2s/all_FOV_m2s)，n_storage_h=n_storage_direct_h+n_storage_shared*(target_byte_s/all_source_byte_s)。存在共享项时分母必须实际完整、有限、正值、同阶段且涵盖全受益方；直接独占项省略比率。原生 capture_provider_D 保持独立实际帧数。目标视场单元形成互斥完整的实际冻结图像足迹，不用像素数或帧率默认。 | ghg-product |
| treatment_method | sealed_waste; opened_waste; carton_waste | 直接载体发运 kg 是实物输出 D_h/Q；已经称量的发运不再减期初、保留或复用库存。独立接收 R 不等于 D，也不等于成功处理。U 是确认完成同状态完整处理的每个唯一原处理前入场份额；来源→载体→事件→所有者每层共享完整处理份额仅使用实际完成 U，不含拒收或待处理份额。各自原供应商 U_target*B_t/D_t 只应用一次，不把目标份额乘两次。实际部分加工/搬运保留自己的实测来源活动，每个未分配层均使用完整同阶段份额 kg*residence_s，须有独立观察、经校准的毛重/皮重、入出和事件边界净重及时间、经确认采样节奏、缺口、响应和真实份额谱系。不得以入场质量或闭合残差替代时变质量；完整实际 kg*s 积分只用一次。确切已分配阶段量只跳过有证明的层。保留拒收、退回及失败运输/搬运/加工，不以仅接收套用全部成功因子。来源 D/R/U/部分阶段对账；变状态或部分载体须先有匹配明确扩展才能完整。资产终结处理在 V_a 内，实验室样品处理在实际 QA 原任务内，合同清洁/卫生载体处理在其证实阶段内，不在此重复。 | ghg-product |
| complete_method | 所有清单行 | 保留原始核心分子，包括实际 F 制造及 F 入场。对每个兼容身份、流属性和单位的交换 x，按 X_m_x=n_m*B_m_x/D_m 或已证实分配的原始 X_m_x 还原实际模块分子；归一化 z_m_x 单位为每原生 D 参考单位的交换单位，仅以实际原来源范围还原。X_total_x=X_core_x+sum(disjoint X_m_x) 后只除 Q 一次。不得相加不同交换单位，也不把原始与归一化向量直接相加。D、供应商、来源、活动、所有者、池、版本及每个已应用层必须保留。比较确切原来源、物体、事件、时段及阶段，而非只比供应商 ID；一个阶段只有一个去向。真实缺席凭完整证据只省略该不存在来源/未定义比例；不明则不完整，绝非0。Q 及全部实际求值的原生 D/寿命 L 必须正值。日常现场检验资源属于具名资产和运行；真正独立的增量 LCA 方法研究仅凭预定用途及实际完整活动证据才可排除，后续混合零售使用开始须修订。 | ghg-product |
| qa_driver_method | qa_service | 日常QA固定为实际独立的目视身份、封条及完整组件计数原请求。实验室开启实际牺牲原套装，不因目录年龄/安全宣称而作数值认证。每个原 job_ID 原生计数1，保留独立观察的完整全所有者原任务计数 D_job；直接目标请求 q_direct_h=1，不设共享比率。实际共享原请求须在开始前冻结全部实际请求 original_ID 检验预留及每所有者实测预留检验员秒 r_qa_job_owner，含中止、未用预留及其他型号用途。a_qa_job_h=r_qa_job_h/sum_all_owner(r_qa_job_owner)；分母为该原请求完整有限正值预留秒，独立实证，不用成功结果数或仅目标秒。该原共享请求 q_shared=1；q_qa_h=sum_direct1+sum_shared(a_qa_job_h)。实际人员/处理阶段用固定因果检验员容量预留份额；运输、处理和资产先遵从各自物理方法。确切所有者阶段 B_exact_h 保持原始，不再乘此份额。按请求声明的固定样本数及记录随机种子，从实际合格批次抽样框无放回抽取牺牲原ID，不以样本套装质量替代每套商品。保留实际样品及完整载体去向和全部无结果资源。 | ghg-product |
| sanitary_driver_method | sanitary_service | 一次机会固定为一个已识别实际使用者从卫生设施入口进入至最终退出，绝非整个员工班次或任意访问窗口。记录员工/顾客角色及实际完整正值窗口 w_s=exit_time-entry_time 秒并有时钟证明；重复进入是不同真实 occasion_ID 事件，不是复制同一资源。机会开始前冻结角色专属完整用途预留图：员工使用当前真实职责及待机排班；顾客使用此前已存在的专门柜台请求预留，含失败、未满足请求及其他全部用途。将预定全用途图覆盖到同一个实际卫生窗口，形成互斥时间单元 cell_s_owner，各有唯一所有者、池和版本，且 sum_all_owner(cell_s_owner)=w_s。同时职责按实际预冻结的全用途预留职责秒划分一次，不把整个窗口给每个商品。a_sanitary_h=sum(cell_s_h)/w_s；直接独占机会用1并省略共享除式。q_sanitary_h 为实际机会数1乘固定份额之和；独立供应商 D_job 为全部所有者完整原机会数。角色、预留或单元覆盖不明则不完整，不按销量平分也不当0。实际完整卫生来源量、原生B/D及确切所有者阶段按 job_method 只用一次；卫生运输仅进入该来源。 | ghg-product |
| admin_stage_method | administration_service; administration_standby | 将原实际管理来源阶段按确切互斥人员、设备、时间及阶段证据拆为 EXECUTED 实际处理与 RESERVED_UNUSED/STANDBY 预留未用或待机资源范围，保留全部原来源量及远端资产能源。administration_service 原生 n_exec=actual executed_s/3600 h，自己供应商 D_exec 为实际执行小时且正值。administration_standby 原生 n_standby=actual reserved-unused/standby source-capacity_s/3600 h，不是执行小时，独立自己的正值 D_standby 为预留容量小时。须测量人员或设备容量实际资源，不假定预约小时自动有排放。优先直接子表或人员来源细分。每个存在的共享待机来源阶段冻结全受益方实际预留管理容量秒 r_admin_owner，包含取消、零执行及失败请求；a_standby_h=r_admin_h/sum_all_owner(r_admin_owner)，分母完整、正值、独立。n_standby_h=n_standby_direct_h+n_standby_shared*a_standby_h；V_standby_h=n_standby_h*B_standby/D_standby，再加已证实确切所有者原始阶段一次。实际共享执行处理以实测全所有者执行秒为固定同阶段驱动；零执行来源仅凭证据省略，正待机仍保留且不求 n_exec/D_exec。资源范围不明则不完整；q_exec0不删除真实待机。这些阶段来源量及供应商参考不再用通用整任务q/D展开。运输和资产先用物理方法形成各来源。 存在正共享执行来源时，n_exec_h=n_exec_direct_h+n_exec_shared*(shared_exec_target_s/shared_exec_all_owner_s)；实际独立实测完整 shared_exec_all_owner_s 包含所有受益方且有限正值。直接独占来源省略此比率。V_exec_h=n_exec_h*B_exec/D_exec，再加确切所有者原始阶段一次，与 V_standby_h 互斥。最终 administration_service 来源为 V_exec_h/Q，待机来源为 V_standby_h/Q，不再乘整任务份额。 | ghg-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_set; service_out; sealed_return; opened_return | 原商品与验收账本 | pool_ID; configuration; manufacturer_model; manufacturing_site; manufacturing_route; supplier_identifier; non_electronic_interlocking_construction; polymer_colour_additive_evidence; actual_element_count; reusable_box_body_lid_BOM; kit_revision; region; lot; original_ID; event_ID; event_time; actual_branch; specialist_assortment; channel_proof; original_supplier_BOM; seal_state; part_BOM; current_carrier_kg; recipient; custody_state; acceptance_state; acceptance_revision; responsibility_state; W_i; B_W_i; D_W_i; I_i; N_F; open_count; receipt_count; internal_in_count; customer_return_count; customer_handover_count; supplier_out_count; internal_out_count; condemned_to_held_count; confirmed_missing_count; qa_whole_exit_count; observed_close_count; source_owner; source_version; stage_ID; source_mode; carton_ID; k; B_carton; D_carton; source_carton_BOM; scale_ID; gross_kg; external_tare_kg; actual_measurement_time; calibration | 收货时取得同型号同地区供应商原件，证明非电子互锁结构、实际组件数、聚合物颜色添加剂及生产路线、可重复使用盒体盒盖和完整套件包装BOM；分别保留g及来源版本，不打开待售商品。每次真实移动/状态修订时扫描唯一原商品和事件 ID，不开待售商品核验封条、型号、批次，核验供应商完整物料清单和来源向量，并独立盘点期末库存。实际载体直接称量用校准天平和实际外部皮重，保留变化组分状态及真实接收方。含失败及迟到事件，不捏造门店型号库存。 | Item(s)；kg；时间戳；交换原生单位；ID无量纲 | 每次收货、移动、状态变化及独立期末盘点 | 完整冻结池及全部后续修订的原 ID 历史 | 收货、货架、柜台、接收和退回关口 | 每参考流 | 供应商签字实际物料清单/清单范围、收据、封条照片、门店交易、秤校准及接收签收 |
| cp_power | retail | electricity_in | 电力计量区间 | meter_ID; circuit_parent; interval_start; interval_end; initial_register; final_register; reset; replacement; mean_W; delta_s; mode; calibration; source_ID; source_stage; active_idle_fixed_partition; E_direct_h; E_shared; all_beneficiary_driver; target_driver; source_owner; pool_ID; version; plant_absence_proof | 按 power_method 读取实际初末电表、复位、更换，或校准记录仪均值及真实时钟区间。扣除前检查回路及确切内含母表；独立测量每个实际执行处理、闲置和固定用电来源分池，以及完整受益方驱动图。 | kWh；W；s；m2*s；预留设备s；比率；ID无量纲 | 每个读数边界/复位及记录仪区间；完整来源时间线 | 营业、闭店、闲置、失败、维护时段至池截止 | 全部实际直接及共享服务回路和受益方 | 每参考流 | 电表和时钟校准、回路图、房东公用工程、完整加总对账 |
| cp_assets | support | building_asset; rack_asset; counter_asset; lighting_asset; checkout_asset; admin_asset; cpe_asset; camera_asset; recorder_asset; balance_asset; demonstrator_asset | 单实物持久生命周期账本 | object_ID; model; complete_BOM; object_count; original_source; source_extent; source_stage; source_owner; source_pool; source_version; actual_assigned_quantity; attribution_level; applied_layers; B_a; D_a; n_event; B_event; D_event; V_old_a; V_new_a; event_ID; event_native_unit; geometry_vertices; deck_levels; voids; illuminated_floor; interval_start; interval_end; actual_physical_seconds; direct_reservation; all_purpose_reservation_map; e_a_h; L_a; all_history_e; old_e_h; new_e_h; old_L_a; new_L_a; correction_mode; lifetime_revision_proof; final_retirement_proof; complete_final_history_proof; f_old_h; f_new_h; endpoint_carrier_gross_kg; endpoint_carrier_tare_kg; receiver_state; terminal_parts; calibration; overlap_ID | 独立识别每个实际数量1实物及完整物料清单和供应商分母；测量实际地面、层板、柜台、受照多边形，去除空隙并取同时服务区域并集。记录实物时间区间，按完整全受益方图细分直接和预留用途；安装、运输、维护、退役均采各自原生阶段活动及向量。采集旧新历史e、独立有依据的旧新预期总L、修正模式及真实最终退役和完整历史证明；按 capital_method 在寿命、物料清单或来源修订时替换全部历史记录。 | Item(s)；实物设备h；s；m2；m2*s驱动量；kg；每个实际阶段原生活动和向量单位；比率 | 购置/转移、每个实物区间、维护、退役及每次修订 | 完整实物寿命及所有历史受益方 | 全部实际本地物体及服务区域、供应商和终结关口 | 每参考流 | 实际签字型号、物料清单和阶段范围、技术几何、时钟/秤校准、受益方图和退役收据 |
| cp_cleaning | support | cleaning_service | 预留清洁任务来源账本 | job_ID; original_job_time; request_reservation_evidence; all_owner_original_activity_map; D_job; q_direct_h; q_shared; a_h; all_owner_driver; target_driver; source_ID; source_stage; source_extent; native_n; provider_B; provider_D; source_native_unit; vector_exchange_unit; attribution_level; actual_assigned_quantity; source_owner; source_pool; source_version; applied_layers; B_unassigned_job; all_owner_B_exact; B_exact_h; complete_B_job_all; disjoint_stage_ID; absence_proof; calibration; reserved_floor_m2; reserved_polygon_vertices; all_beneficiary_reserved_m2; worked_m2; actual_formulation; water; effluent; tools; actual_stage_native_records; direct_reserved_m2; shared_reserved_m2; target_shared_reserved_m2; a_clean_h; q_clean_h | 结果发生前观察原请求/预留，按 job_method 实测原生原活动和直接、细分、共享受益方图。预约时测绘并冻结实际预留地面多边形，实际作业面积仅作结果核查。保留各实际执行、失败、取消来源阶段及正确原生 n/B/D 或确切已分配原始量。独立核验完整服务范围、来源守恒及对本地行的确切排除；运输、处理和资产先用自己的物理方法。 | m2; 阶段原生活动及交换单位 | 每次原请求/预留及每个实际阶段、尝试和修订 | 全部原任务，含零成功、失败、未用预留及历史修订 | 实际原供应商/任务及全受益方，关联场址和池 | 每参考流 | 签字真实合同范围和原生参考、原始阶段测量、校准、全所有者守恒及确切重叠证明 |
| cp_sanitary | support | sanitary_service | 卫生使用机会任务来源账本 | job_ID; original_job_time; request_reservation_evidence; all_owner_original_activity_map; D_job; q_direct_h; q_shared; a_h; all_owner_driver; target_driver; source_ID; source_stage; source_extent; native_n; provider_B; provider_D; source_native_unit; vector_exchange_unit; attribution_level; actual_assigned_quantity; source_owner; source_pool; source_version; applied_layers; B_unassigned_job; all_owner_B_exact; B_exact_h; complete_B_job_all; disjoint_stage_ID; absence_proof; calibration; accesser_ID; occasion_ID; accesser_role; entry_time; exit_time; w_s; preexisting_request_ID; actual_duty_roster; frozen_all_purpose_timestamp_map; all_purpose_reserved_seconds; cell_s_owner; cell_s_h; cell_closure; a_sanitary_h; actual_water; actual_effluent; supplies; fixtures; actual_stage_native_records | 结果发生前观察原请求/预留，按 job_method 实测原生原活动和直接、细分、共享受益方图。保留各实际执行、失败、取消来源阶段及正确原生 n/B/D 或确切已分配原始量。独立核验完整服务范围、来源守恒及对本地行的确切排除；运输、处理和资产先用自己的物理方法。 应用sanitary_driver_method的实际正值入至出窗口、角色专属事前预留图和完整互斥时间单元闭合。 | Item(s); s; 阶段原生活动及交换单位 | 每次原请求/预留及每个实际阶段、尝试和修订 | 全部原任务，含零成功、失败、未用预留及历史修订 | 实际原供应商/任务及全受益方，关联场址和池 | 每参考流 | 签字真实合同范围和原生参考、原始阶段测量、校准、全所有者守恒及确切重叠证明 |
| cp_payment | support | payment_service | 授权尝试任务来源账本 | job_ID; original_job_time; request_reservation_evidence; all_owner_original_activity_map; D_job; q_direct_h; q_shared; a_h; all_owner_driver; target_driver; source_ID; source_stage; source_extent; native_n; provider_B; provider_D; source_native_unit; vector_exchange_unit; attribution_level; actual_assigned_quantity; source_owner; source_pool; source_version; applied_layers; B_unassigned_job; all_owner_B_exact; B_exact_h; complete_B_job_all; disjoint_stage_ID; absence_proof; calibration; authorization_ID; basket_ID; line_ID; line_reserved_processing_s; all_line_reserved_processing_s; attempt_status; actual_stage_native_records; target_line_reserved_processing_s; a_payment_h; q_payment_h | 结果发生前观察原请求/预留，按 job_method 实测原生原活动和直接、细分、共享受益方图。保留各实际执行、失败、取消来源阶段及正确原生 n/B/D 或确切已分配原始量。独立核验完整服务范围、来源守恒及对本地行的确切排除；运输、处理和资产先用自己的物理方法。 | Item(s); s; 阶段原生活动及交换单位 | 每次原请求/预留及每个实际阶段、尝试和修订 | 全部原任务，含零成功、失败、未用预留及历史修订 | 实际原供应商/任务及全受益方，关联场址和池 | 每参考流 | 签字真实合同范围和原生参考、原始阶段测量、校准、全所有者守恒及确切重叠证明 |
| cp_admin | support | administration_service; administration_standby | 实际执行管理处理任务来源账本 | job_ID; original_job_time; request_reservation_evidence; all_owner_original_activity_map; D_job; q_direct_h; q_shared; a_h; all_owner_driver; target_driver; source_ID; source_stage; source_extent; native_n; provider_B; provider_D; source_native_unit; vector_exchange_unit; attribution_level; actual_assigned_quantity; source_owner; source_pool; source_version; applied_layers; B_unassigned_job; all_owner_B_exact; B_exact_h; complete_B_job_all; disjoint_stage_ID; absence_proof; calibration; task_ID; execution_start; execution_end; execution_s; reservation_start; reservation_end; unused_reservation_s; standby_source; n_exec; B_exec; D_exec; n_standby; B_standby; D_standby; n_standby_direct_h; n_standby_shared; r_admin_owner; r_admin_h; a_standby_h; n_standby_h; V_standby_h; actual_resource_extent_proof; direct_processing_s; all_owner_processing_s; actual_stage_native_records; n_exec_direct_h; n_exec_shared; shared_exec_target_s; shared_exec_all_owner_s; n_exec_h; V_exec_h | 结果发生前观察原请求/预留，按 job_method 实测原生原活动和直接、细分、共享受益方图。保留各实际执行、失败、取消来源阶段及正确原生 n/B/D 或确切已分配原始量。独立核验完整服务范围、来源守恒及对本地行的确切排除；运输、处理和资产先用自己的物理方法。 优先应用admin_stage_method互斥执行和预留未用原生阶段量，各有自己B/D；正待机资源在零执行时仍保留，不用通用执行小时任务因子。 | h; s; 阶段原生活动及交换单位 | 每次原请求/预留及每个实际阶段、尝试和修订 | 全部原任务，含零成功、失败、未用预留及历史修订 | 实际原供应商/任务及全受益方，关联场址和池 | 每参考流 | 签字真实合同范围和原生参考、原始阶段测量、校准、全所有者守恒及确切重叠证明 |
| cp_qa | support | qa_service | 日常QA原请求任务来源账本 | job_ID; original_job_time; request_reservation_evidence; all_owner_original_activity_map; D_job; q_direct_h; q_shared; a_h; all_owner_driver; target_driver; source_ID; source_stage; source_extent; native_n; provider_B; provider_D; source_native_unit; vector_exchange_unit; attribution_level; actual_assigned_quantity; source_owner; source_pool; source_version; applied_layers; B_unassigned_job; all_owner_B_exact; B_exact_h; complete_B_job_all; disjoint_stage_ID; absence_proof; calibration; request_ID; first_application_time; first_reservation_time; original_job_count; actual_original_count_all_owners; reserved_original_ID_map; r_qa_job_owner; r_qa_job_h; a_qa_job_h; eligible_lot_frame; random_seed; fixed_sample_count; specimen_original_ID; specimen_seal_state; whole_kit_BOM; child_attempt_ID; executed_aborted_state; sample_gross_kg; sample_tare_kg; sample_exit_kg; final_sample_receiver; transport_stages; treatment_stages; actual_stage_native_records | 结果发生前观察原请求/预留，按 job_method 实测原生原活动和直接、细分、共享受益方图。保留各实际执行、失败、取消来源阶段及正确原生 n/B/D 或确切已分配原始量。独立核验完整服务范围、来源守恒及对本地行的确切排除；运输、处理和资产先用自己的物理方法。 应用qa_driver_method独立原请求数、冻结实际检验员秒预留及记录的无放回随机原ID抽样，仅在QA内开封。 | Item(s); kg; s; 阶段原生活动及交换单位 | 每次原请求/预留及每个实际阶段、尝试和修订 | 全部原任务，含零成功、失败、未用预留及历史修订 | 实际原供应商/任务及全受益方，关联场址和池 | 每参考流 | 签字真实合同范围和原生参考、原始阶段测量、校准、全所有者守恒及确切重叠证明 |
| cp_digital | support | network_service; capture_service; storage_service | 原始数字来源阶段 | source_ID; source_stage; provider_ID; B_provider; D_provider; native_unit; actual_source_extent; attribution_level; actual_assigned_quantity; applied_layers; source_owner; source_pool; source_version; endpoint_ID; connection_start; connection_end; endpoint_reserved_s; all_endpoint_reserved_s; frame_ID; frame_time; capture_native_n; capture_provider_D; FOV_vertices; all_FOV_beneficiary_map; FOV_coverage_s; empty_reservation; capture_purpose_map; storage_object_ID; retained_bytes; retention_start; retention_end; byte_unit; all_source_byte_s; target_byte_s; remote_local_stage_exclusions; clock_calibration; gaps; n_network_direct_h; n_network_shared; n_capture_direct_h; target_FOV_m2s; all_FOV_m2s; n_storage_direct_h; n_storage_shared | 采供应商原实际 n/B/D、带时间戳唯一终端、帧及存储对象；独立测绘并冻结原互斥视场/全受益方图。记录实际字节单位、连续留存区间、连接和预留时钟及缺口。用 digital_method，区分原采集生产和未来存储，并确切排除本地资产及运行重叠。 | h；s；Item(s)帧；字节；GB*h；m2*s；各自供应商/向量单位 | 每个连接区间、实际帧及留存区间/修订 | 完整来源时间线，含闲置、失败、空预留及未来留存修订 | 实际终端、视场、存储供应商及全受益方 | 每参考流 | 供应商原生向量及范围、原始时钟/帧ID/字节、视场几何、全受益方对账及阶段排除 |
| cp_transport | transport | inbound_loaded; inbound_empty; inbound_idle; retail_loaded; retail_empty; retail_idle | 模式专属原生运输阶段 | source_ID; trip_ID; segment_ID; consignment_ID; event_ID; purpose_owner; route_destination; original_ID; source_routing_destination; current_SFTO; source_stage; provider_B; provider_D; native_unit; actual_source_activity; actual_assigned_quantity; attribution_level; applied_layers; source_owner; source_pool; source_version; start_time; end_time; elapsed_s; actual_distance_km; gross_cargo_kg; vehicle_tare_kg; net_cargo_kg; payload_limit_kg; operational_payload_kg; net_bay_vertices; net_bay_m3; actual_cargo_m3; governing_binding_basis; predeparture_capacity_reservations; failed_unused_reservations; all_layer_loaded_payload_distance; all_layer_empty_reserved_capacity_distance; all_layer_idle_reserved_capacity_time; contained_stage_ID; clock_scale_distance_calibration; B_p; D_p; n_L; n_E; n_J; target_mode_activity | 发车前观察每个实际载货、空载、动力怠速阶段及技术运行容量；实际称量净货物并用真实车辆皮重，体积约束证明适用时测量净货舱几何。冻结全用途因果预留，采各来源、托运批、事件、所有者层匹配模式驱动量，含失败路段。核验实际已分配层量及原生供应商单位。按 transport_method 路由和展开；保留的内含记录只作核查。 | kg；t*km；m3；km；vehicle*km；s；vehicle*h；kg*km或m3*km；kg*h或m3*h；各自向量单位 | 每个实际来源路段/预留及保管或责任修订 | 完整载货、空载、怠速历史，含失败及支持来源路由 | 来源车辆、托运批、事件、全受益方及实际关口 | 每参考流 | 技术载荷、自重及几何证据、实际路线日志、校准称重和时钟、冻结图及原阶段守恒 |
| cp_waste | waste | sealed_waste; opened_waste; carton_waste | 载体关口及处理阶段 | carrier_ID; carrier_state; full_remaining_BOM; original_ID; portion_ID; consignment_ID; event_ID; source_owner; source_pool; source_version; generation_decision; held_open_kg; actual_generation_kg; actual_waste_return_kg; measured_state_change_kg; actual_dispatch_kg; sample_exit_kg; confirmed_missing_kg; observed_held_close_kg; endpoint_gross_kg; endpoint_tare_kg; endpoint_time; event_free_proof; scale_ID; calibration; dispatch_gross_kg; dispatch_tare_kg; receiver_gross_kg; receiver_tare_kg; receiver_time; D; R; U; original_pre_intake_portion_ID; completion_state; complete_treatment_proof; partial_stage_ID; entry_exit_time; portion_net_weight_samples; configured_cadence; response_qualification; gap_start_end; kg_s_integral; actual_source_n; provider_B; provider_D; native_unit; attribution_level; actual_assigned_quantity; applied_layers; all_layer_U; all_layer_kg_s; signed_receiver_acceptance; returned_carrier_state; B_t; D_t; endpoint_start_time; endpoint_end_time; endpoint_start_gross_kg; endpoint_end_gross_kg; endpoint_start_tare_kg; endpoint_end_tare_kg | 在门店发运及独立接收关口实际称量和计数各来源及载体，用经校准毛重和仅实际外部容器皮重。记录完整当前内容物、封条、剩余部件及真实废弃或退回事件。独立称量期末库存及同保留份额无事件端点；观察全部处理入场份额、完成情况和实际部分阶段时间/重量序列及合格覆盖。不得重建发运量或推断成功处理。应用 waste_balance 及 treatment_method。 | 当前载体kg；原商品/部件Item(s)；s；kg*s；各自供应商活动和向量单位 | 每次产生、发运、退回、接收、处理事件及无事件端点；经确认的部分阶段采样节奏 | 完整持有载体及来源历史，至最终完整或失败去向 | 门店持有废物、实际运输及独立接收处理过程 | 每参考流 | 组分/状态签收和完成证明、独立秤/皮重/时钟校准、份额谱系及来源守恒 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| goods_balance | service_out; failed_set; sealed_return; opened_return | 使用唯一(original_ID,event_ID)未扣除退回量的累计实物事件：predicted_close_count=open_count+receipt_count+internal_in_count+customer_return_count-customer_handover_count-supplier_out_count-internal_out_count-condemned_to_held_count-confirmed_missing_count-qa_whole_exit_count。内部转移 ID 汇总抵消。observed_close_count 独立盘点；residual_count=observed_close_count-predicted_close_count，正值为实见超额，负值为短缺，不得把残差加回实见侧强迫闭合。未扣除退回量的累计实物交接包含未验收交接，不再扣一次。报废判定是商品转入持有废物的内部变化，后续废物发运不是再减一次商品。Q_h 按 pool_method 计当前有效原 ID，与实物计数独立。开封状态保留实际剩余组件和物料清单计数及实测载体 kg；丢失一个组件不是新丢一整套，也不自动撤销销售验收。 QA整套发运和转入持有废物报废是互斥原商品出口：从商品直接送QA只用qa_whole_exit_count；若已报废转持有，后续样品发运只用持有sample_exit_kg，不重复商品出口。 | open_count; receipt_count; internal_in_count; customer_return_count; customer_handover_count; supplier_out_count; internal_out_count; condemned_to_held_count; confirmed_missing_count; qa_whole_exit_count; observed_close_count; original_ID; event_ID; acceptance_state; responsibility_state; part_BOM; current_carrier_kg; cp_goods | Q_h；N_F；residual_count；实物交接及来源责任 | ghg-product |
| waste_balance | sealed_waste; opened_waste; carton_waste | 每个实际同状态载体：predicted_held_close_kg=held_open_kg+actual_generation_kg+actual_waste_return_kg+measured_state_change_kg-actual_dispatch_kg-sample_exit_kg-confirmed_missing_kg。observed_held_close_kg 是独立期末完整净称重；residual_kg=observed_held_close_kg-predicted_held_close_kg，沿用实见减预计符号。毛重和皮重使用校准秤及实际外部称量容器，原套装收纳盒不得作皮重扣除。measured_state_change_kg 为相同保留份额在无事件区间独立端点净质量差之和，保留 portion_ID、起止、时间、毛重、皮重及校准，不从闭合推算。不作干物质宣称，不由湿质量变化推排放。实际废物退回用原托运及事件 ID，不新计报废或制造。D 为实物实际发运，R 为独立接收，U 按 treatment_method 唯一完成处理前入场；保留全部失败和部分资源。 | held_open_kg; actual_generation_kg; actual_waste_return_kg; measured_state_change_kg; actual_dispatch_kg; sample_exit_kg; confirmed_missing_kg; observed_held_close_kg; portion_ID; endpoint_gross_kg; endpoint_tare_kg; endpoint_time; event_free_proof; scale_ID; calibration; D; R; U; cp_waste | D_h；R；U；residual_kg；部分资源 | ghg-product |
| source_expansion | 所有清单行 | 仅对声明行范围应用 responsibility、power_method、capital_method、transport_method、job_method、qa_driver_method、sanitary_driver_method、admin_stage_method、digital_method 和 treatment_method；complete_method 合并原始核心及互斥兼容模块分子后只除最终 Q 一次。这些固定规则在后续采集前决定来源 n/D/B、完整实物范围、驱动量及责任；供应商名称及测量值待采，不把方法留待选择。 | Q_h; N_F; W_i; I_i; B_W_i; D_W_i; n_event; B_event; D_event; E_h; V_a; e_a_h; L_a; f_old_h; f_new_h; V_old_a; V_new_a; q_h; D_job; r_qa_job_owner; r_qa_job_h; a_qa_job_h; w_s; cell_s_owner; cell_s_h; a_sanitary_h; n_exec; B_exec; D_exec; n_exec_h; n_standby; B_standby; D_standby; r_admin_owner; r_admin_h; a_standby_h; n_standby_direct_h; n_standby_shared; n_standby_h; V_standby_h; B_unassigned_job; B_exact_h; n_network_h; n_capture_h; n_storage_h; U; B_t; D_t; cp_goods; cp_power; cp_assets; cp_transport; cp_cleaning; cp_sanitary; cp_payment; cp_admin; cp_qa; cp_digital; cp_waste | 原始来源分子及最终每参考流交换量 | ghg-product |
| inventory_quantities | 所有清单行 | Q=Q_h，来自pool_method。H_sealed_h计发给继续责任方的唯一密封原商品/事件未扣除退回量的累计实物交接；M_open_transfer_h合计实际同状态开封载体交接净kg。每个废物行i的D_i_h是实际直接称量并归属h的发运kg；先直接细分原ID/来源份额，再处理共享托运批，之后不扣库存。q_clean_h、q_payment_h、q_qa_h和q_sanitary_h由对应驱动规则固定；存在确切所有者阶段时，显示原生活动不是通用整任务B/D因子，按job_method保留B_job_h/Q。n_exec_h和n_standby_h按admin_stage_method展开各自独立同单位阶段向量。每个n_inbound_mode_h合计按F仅选一次的模式原生原I_i活动；每个n_retail_mode_h按transport_method仅合计实际目标未含于其他来源的收货后同模式活动，使用实际已分配量及尚未应用层。资产对同一已识别物体型号显示sum_a(f_a_h*1)/Q，来源为f_a_h*V_a/Q，其中f_a_h是capital_method当前份额。全部卡符号均为这些声明的派生量，底层实际供应商范围/B/D/单位独立保留。 | Q_h; N_F; original_ID; event_ID; custody_state; carrier_state; current_carrier_kg; actual_dispatch_kg; source_owner; q_clean_h; q_payment_h; q_qa_h; q_sanitary_h; B_job_h; n_exec_direct_h; n_exec_shared; shared_exec_target_s; shared_exec_all_owner_s; n_exec_h; V_exec_h; n_standby_h; V_standby_h; n_network_h; n_capture_h; n_storage_h; source_routing_destination; current_SFTO; actual_assigned_quantity; actual_source_activity; f_old_h; f_new_h; V_old_a; V_new_a; cp_goods; cp_waste; cp_assets; cp_transport; cp_cleaning; cp_sanitary; cp_payment; cp_admin; cp_qa; cp_digital | 声明的物理原生活动及确切来源解析最终量 | ghg-product |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_quality | 所有清单行 | 每张未绑定卡在数据集完整前须有匹配官方流原件及凭据、实际流属性/单位/状态/物料清单/介质及原生背景覆盖；历史计数支持不是服务流身份。 | 原始证据、校准原数据、来源阶段及双语解析回读 |
| source_quality | 所有清单行 | 所有实际预期行、协议、规则及来源ID须存在于解析中英文业务字段。逐读每个12字段协议列及实际Raw/Inputs；可见文本、模式或指纹通过不证明科学或双语正确。 | 原始证据、校准原数据、来源阶段及双语解析回读 |
| coverage_quality | 所有清单行 | 实际存在、完整证实缺席及不明分别保留证据。缺分店、物料清单、来源、原生分母或驱动覆盖阻止完整；带符号残差连同不确定性保留调查，不以零平账。 | 原始证据、校准原数据、来源阶段及双语解析回读 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | 所有清单行 | 对实际来源及关口核验 scope、route、plant_gate、responsibility、states 和 waste_states；不得推广整个叶类等效性、猜库存或宣称安全认证。 | un-cpc-62253; lego-catalog; lego-store |
| validate_quantities | 所有清单行 | 核查 goods_balance 及 waste_balance 独立类型计数/kg、最终有效Q、N_F分支、每个原生D和阶段来源守恒、分配一次及资产全历史替换。核查每层运输模式驱动及处理U与部分资源区别。不明和零产出不得当零通过。 | ghg-product |
| validate_projection | 所有清单行 | 核验双语全部实际解析卡身份、过程、方向、类型、流属性、单位、表达式、协议及适用ID，逐列协议、全部Raw/Inputs、来源Type/Reference/Used for及有序规范规则。正常同步两次须逐字节一致；有限完整性检查不批准方法或实际数据。 | ghg-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 增量专门店密封准入互锁塑料积木套装RETAIL服务；另行命名GOODS可加入S的W/I一次 |
| allowed_use | 仅实际匹配关口、配置且来源方法完成后使用 |
| excluded_use | 整个玩具叶类等效；由目录推制造清单；产品安全批准；开封或演示销售等效 |
| required_metadata | 实际专门分店及柜台渠道; 实际厂家型号及供应标识、销售地区和批次; 完整原组件和包装物料清单; 完整封条及合格验收; 收货和最终验收关口; 冻结池、截止和Q; 实际原ID及未扣除退回量的累计实物移动; 当前S/F/T/O和接收方; 实际来源原生范围B/D及版本; 全期间无空间供暖、制冷、外购热、燃烧或制冷剂设施的完整 plant_gate 证据; 全部支持和来源阶段排除; 实际未解决身份及科学审查状态 |
| required_quality_disclosure | 候选且科学审查待完成；确切原来源、原生D及版本、全部不明身份及不完整或零产出池 |
| update_trigger | 实际型号、物料清单、渠道、来源、阶段、寿命、验收变化或迟到退回；替换原历史 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62253 | official_guidance | UNSD CPC3.0, subclass62253; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62253 | 实际官方注释：385组商品的零售服务；仅作较窄服务分类 |
| lego-catalog | handbook | LEGO Education, 2025 Solution Guide, PDF p19 (icon key p6); https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt5835c365546c4cdd/67d19a02a4b93f0a5f09b6ec/LEGO_Education_2025_Catalog.pdf?locale=en-us | 10698大号创意积木盒、790组件及图示原黄色盒；另列45496非配件。仅规格，不是物料清单、生命周期清单、分店库存或安全验证 |
| lego-store | handbook | LEGO Store Flatiron District, Store Details; https://www.lego.com/en-us/stores/store/flatiron-district | 真实专门店路线和地址及独立演示、Pick & Build、自选人仔、网购退货活动；不证明10698库存、场址清单或无设施 |
| ghg-product | official_guidance | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), ch6–7 and9, PDF pp29–38/64–71; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 采用已读功能分析单位、参考流、透明边界和细分/物理分配原则。PCR具体公式是本次编写的前景方法；不声称数值默认或完全符合标准 |
