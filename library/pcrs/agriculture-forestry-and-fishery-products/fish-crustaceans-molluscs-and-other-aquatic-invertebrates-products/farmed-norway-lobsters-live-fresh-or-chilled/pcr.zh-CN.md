---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-norway-lobsters-live-fresh-or-chilled
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 养殖挪威海螯虾，活、鲜或冷藏

## 1. 范围与适用性

本 PCR 用于指导构建以活、鲜或冷藏状态投放市场的养殖挪威海螯虾（Nephrops norvegicus）前景数据包。范围覆盖声明的水产养殖路径，包括亲体或抱卵雌体供应、卵或幼体采集、育苗场幼体培育、后期幼体或幼虾中间培育、受控水槽、循环水系统、沉积物或洞穴基质单元、隔间、试验性海基系统或其他声明 Nephrops 水产养殖系统中的养成、采收、分级、活体暂养、冷藏、包装以及至声明边界的放行。

由于 Nephrops 商业化养殖仍多为新兴、试验、育苗或增殖导向，符合本 PCR 的数据集必须提供前景可控水产养殖记录。仅野生捕捞后进行活体暂养、冷藏、分级或发运不属于本 PCR，应归入野生挪威海螯虾。若仅释放育苗幼虾且缺少受控养成和可追溯采收批次，默认不纳入本边界，除非前景研究能够证明受控养殖期、存活核算、采收关联和分配基准。

排除产品包括野生挪威海螯虾；Homarus 龙虾；岩龙虾和其他海螯虾；冷冻、干制、盐腌、盐水浸泡、熟制、罐装、肉类单独销售、加工或保藏的挪威海螯虾产品；作为独立水产养殖投入销售的卵、幼体、后期幼体或幼虾；以及作为单独产品建模的壳、蜕壳、污泥和残留。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-norway-lobsters-live-fresh-or-chilled` |
| classification_refs | CPC 3.0 `04342`, `Farmed Norway lobsters, live, fresh or chilled` |
| covered_products | 由声明水产养殖、育苗、中间培育、受控养成、沉积物基质、隔间、循环水或带可追溯采收批次的增殖生产系统获得，并以活、鲜或冷藏状态销售的养殖挪威海螯虾 Nephrops norvegicus |
| excluded_products | 野生挪威海螯虾；仅捕捞后暂养、冷藏、分级或发运的野生产品；Homarus 龙虾；岩龙虾和其他海螯虾；冷冻、干制、盐腌、盐水浸泡、熟制、罐装、肉类单独销售、加工或保藏产品；作为苗种销售的卵、幼体、后期幼体或幼虾；作为单独产品的壳、蜕壳、污泥和残留 |
| representative_product | 达到声明市场规格和声明整只或带壳产品形态的活体或冷藏养殖 Nephrops norvegicus |
| production_route | 亲体或抱卵雌体供应、育苗和幼体培育、后期幼体或幼虾中间培育、受控养成或沉积物基质养殖、采收、分级、活体暂养或冷藏、包装和声明边界放行 |
| market_state | 声明 Nephrops 物种身份、亲体或苗种来源、养殖系统、规格等级、整只或声明产品基准、暂养或冷藏条件、包装状态和边界的活、鲜或冷藏挪威海螯虾 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 作为活、鲜或冷藏市场产品的养殖挪威海螯虾 |
| How much | 1 kg |
| How well | 声明 Nephrops norvegicus 身份、养殖证明、养殖系统、活/鲜/冷藏状态、整只或声明产品基准、规格等级、采收和暂养条件以及边界 |
| How long or cycle | 归一化到市场化产品输出的一个水产养殖生产批次、养成批次、采收批次或报告期 |
| reference_flow_link | `marketable_farmed_norway_lobster_reference_product` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c` |
| 参考流属性 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | Nephrops norvegicus 身份；亲体、抱卵雌体、卵、幼体、后期幼体、幼虾或养成苗来源；养殖系统；养殖证明或受控养殖期；产品状态；整只、活、鲜、冷藏、例外声明时尾部或声明产品基准；规格等级、头胸甲长、个体质量或每 kg 个数；商业上重要时的性别或成熟等级；含水或沥水基准；地理范围和声明边界；暂养或冷藏时长；饲料制度；水温、盐度、沉积物或遮蔽物基准和换水；健康、生物安全、许可或认证状态 |

构建前景数据包时，`必需限定信息` 中列出的信息必须在数据集元数据、过程说明、参考流备注、产品说明或等效字段中声明。缺少这些限定信息的数据包视为参考流定义不完整。

质量是主要参考基准。计数、箱、周转箱、活体暂养槽、隔间、洞穴单元、规格等级、头胸甲长或个体质量记录仅可在保留净质量、每 kg 个数或平均个体质量、产品形态、抽样方法和皮重方法时使用。

产品及交付条件　见下方参考数量和产品流

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 参考流必须以声明活、鲜或冷藏产品形态下的 kg 养殖挪威海螯虾表示。 |
| `farmed_production_evidence` | all datasets | Record identity and production evidence | declared records | 数据集记录必须证明受控水产养殖、育苗、中间培育、养成、沉积物基质、隔间、循环水或增殖活动，而不仅是野生捕捞后的暂养、冷藏、分级或发运。 |
| `product_form_mass_basis` | whole, live, fresh, chilled, tailed, drained, or packed records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 产品质量必须声明活体整只质量、冷藏整只质量、沥水质量、例外声明时尾部质量，或其他合同声明基准。不同基准之间只能用实测得率证据换算。 |
| `count_to_mass_conversion` | stocking, mortality, grading, harvest, sales, and count-grade records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 基于计数的记录必须包含每 kg 个数或平均个体质量、头胸甲长或规格等级、抽样方法和产品形态，然后才能归一化为 kg 参考产品。 |
| `life_stage_identity` | broodstock, berried females, eggs, zoea larvae, postlarvae, juveniles, and transferred stock | Mass or count | kg, item, egg count, larval count, or juvenile count | 生命阶段记录必须保留物种、生命阶段、供应商或育苗场、批次、数量、可计量时的质量、发育阶段、健康状态和转移日期。 |
| `feed_mass_basis` | Artemia, enriched nauplii, mussel or shrimp pieces, formulated feed, pelleted diet, bait, and broodstock feed | Mass, count, or service basis | kg, g, item, cyst count, or tank-day | 饲料记录必须声明湿基、干基、按投喂、活饵、配合饲料或自然觅食基准。 |
| `burrow_substrate_and_shelter_basis` | sediment, muddy sand, artificial burrows, tubes, shelters, compartments, trays, and tanks | Mass, area, volume, or item count | kg, m2, m3, or item | 记录必须保留基质类型、更换或清洁率、面积或件数、养殖密度和废弃物去向。 |
| `water_temperature_salinity_and_volume` | hatchery, nursery, grow-out, live holding, washing, chilling, and wastewater | Temperature, salinity, mass, or volume | deg C, ppt, kg, or m3 | 保留受控水量、温度、盐度、换水、循环、补水和排放基准。 |
| `energy_and_fuel_inventory` | pumps, aeration, oxygenation, chilling, heating, filtration, lighting, live holding, vessel work, vehicles, and delivery | Energy or fuel quantity | kWh, MJ, L, or kg | 在归一化到参考流之前记录原始电力、燃料、氧气或能源载体单位。 |
| `chemical_and_health_treatment_basis` | disinfectants, probiotics, medicines, water-treatment chemicals, oxygen, anesthetic, salt, and biosecurity inputs | Mass, volume, or active ingredient | kg, L, g active ingredient, or m3 gas | 记录产品数量、必要时的有效成分、处理目的、诊断或健康计划关联、合法状态和采收适格性影响。 |
| `packaging_and_ice_basis` | crates, boxes, bags, liners, bands, labels, insulated containers, ice, gel packs, oxygenated bags, and pallets | Mass or item count | kg or item | 包装、冰、活体包装和容器必须保留材料类型、件数、皮重或填充质量、复用率和去向，然后才能归一化。 |

## 5. 系统边界

默认边界覆盖前景可控的养殖挪威海螯虾生产至声明养殖场、育苗场、采收区、包装场、发运或交付边界：

1. 亲体、抱卵雌体、卵、幼体、后期幼体、幼虾或养成苗来源；野外来源亲体仅在作为受控水产养殖生产路径的生物投入时纳入。
2. 育苗、幼体、中间培育、受控养成、沉积物基质、洞穴遮蔽物、隔间、循环水或增殖管理，包括投放、投喂、取水和换水、曝气、供氧、过滤、控温、盐度控制、健康管理、生物安全、死亡、蜕壳和直接控制维护。
3. 采收、分级、清洗、必要时捆绑、活体暂养、冷藏、包装和声明边界放行。
4. 当参考流为送达产品而非养殖场、采收区、发运或包装场门产品时，纳入至声明边界的交付。

资本品和长寿命基础设施仅在声明的数据包范围要求时纳入。采购饲料、活饵、亲体、卵、幼体、后期幼体、幼虾、容器、遮蔽物、基质、包装、冰、氧气、电力、燃料和化学品需要上游数据集，除非同一运营者控制并在前景包中报告其生产。

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | declared_broodstock_berried_female_egg_larval_postlarval_juvenile_or_growout_stocking_event |
| starting_condition_role | aquaculture_stock_identity_and_biological_starting_condition |
| product_classification_scope | 当前 CPC 3.0 产品类别 `04342`, `Farmed Norway lobsters, live, fresh or chilled` |
| recursive_input_rule | 用于生产市场产品的养殖挪威海螯虾亲体、抱卵雌体、卵、幼体、后期幼体、幼虾或养成苗，记录为带供应商、育苗场、养殖场、生命阶段、来源和健康披露的生物起点，不递归作为成品参考产品输出追溯 |
| upstream_dataset_requirement | 亲体、育苗、卵、幼体、后期幼体、幼虾、养成苗或供应商数据集，或记录来源、物种、批次、数量或质量、生命阶段、健康或生物安全状态、转运许可和认证或许可证据的文件 |
| disclosure | 披露 Nephrops 身份、养殖系统、生物起点、养殖生产证据、放养密度或隔间数量、饲料制度、水源、温度、盐度和换水、基质或洞穴遮蔽物基准、曝气或供氧、健康处理、死亡和蜕壳记录、采收和暂养条件、产品形态、包装状态、声明边界以及未解析的 Tiangong UUID 替代项 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 数据角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| broodstock_hatchery_nursery_and_stocking | 亲体、育苗、中间培育与投放 | required | 必须声明生物起点；当报告主体控制场内育苗和中间培育时纳入相应行 | 前景/上游衔接 | 进入养成的可用幼体、后期幼体、幼虾或已投放 Nephrops |
| growout_and_burrow_husbandry | 养成与洞穴基质管理 | required | 纳入水槽、RAS、沉积物基质、人工洞穴、隔间、海基或声明养成系统 | 前景生产 | 最终处理前的采收规格挪威海螯虾 |
| harvest_live_holding_chilling_and_packout | 采收、活体暂养、冷藏与包装出货 | required |  | 前景调理和边界放行 | 声明的市场化活、鲜或冷藏挪威海螯虾 |
| delivery_to_declared_gate | 至声明边界交付 | conditional | 当参考流为超出养殖场、采收区、发运或包装场门的送达产品时纳入 | 前景运输 | 声明边界的送达产品 |

### 过程：亲体、育苗、中间培育与投放（`broodstock_hatchery_nursery_and_stocking`）

#### 输入

##### 产品流

###### 亲体、抱卵雌体、卵、幼体、后期幼体或幼虾（`biological_stock_input`）

本行记录进入声明养殖路径的采购、野外来源或内部生产生物苗种。

原始记录基准　每 1,000 kg 市场化参考产品。

- 选定流：Nephrops broodstock, berried females, eggs, larvae, postlarvae, juveniles, or grow-out stock selected from foreground records
- 流属性/单位：Mass or count with life stage / kg, item, egg count, larval count, or juvenile count
- 数量规则：进入育苗、中间培育、养成或受控增殖的实测数量、可计量质量、生命阶段和接收量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_biological_stocking_records`
- 来源：`nephrops-hatchery-handbook-2019`, `fao-nephrops-synopsis-1975`, `asc-farm-standard-2025`
- 数量范围：暂定生物苗种筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0.001
  - 上限：10
  - 单位：kg biological stock live mass/kg marketable product
  - 基准：相对市场化输出的宽泛首轮亲体、幼虾或后期幼体活体质量投入
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 育苗活饵、Artemia、贻贝、虾和起始饲料（`hatchery_live_feed_and_starter_feed`）

本行覆盖强化 Artemia、活饵、贻贝或虾块、配合起始饲料、亲体饲料和类似育苗或中间培育饲料。

原始记录基准　每个育苗或中间培育批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Fry feed `3b09065d-9675-4dad-8d0e-1035b5cca324`; Fresh bait `40685ba7-0e7f-41bc-92b0-cec9e6696f19`; other hatchery or nursery feed selected from site records
- 流属性/单位：Mass, volume, or count / kg, g, L, cyst count, or item
- 数量规则：按批次、生命阶段和湿基/干基/按投喂基准实测饲料或活饵数量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_feed_records`
- 来源：`nephrops-hatchery-handbook-2019`, `nephrops-larval-diet-1998`, `nephrops-feed-consumption-2015`
- 数量范围：暂定育苗饲料筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：5000
  - 单位：kg or feed-unit/1,000 kg marketable product
  - 基准：相对市场化输出的宽泛首轮育苗和中间培育饲料投入
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 育苗和中间培育用水（`hatchery_nursery_water`）

本行覆盖场内育苗和中间培育使用的受控海水、淡水、半咸水、工艺用水、补水和循环系统置换水。

原始记录基准　每个育苗或中间培育批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Process water `ec205030-248c-496f-9cf2-06d9d26dc6ff`
- 流属性/单位：Mass or volume / kg or m3
- 数量规则：实测取水、补水、处理水或循环置换水量，并保留温度和盐度基准
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_temperature_salinity_and_discharge_records`
- 来源：`nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- 数量范围：暂定育苗和中间培育用水筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：5000
  - 单位：m3/1,000 kg marketable product
  - 基准：相对市场化输出的宽泛首轮受控育苗和中间培育用水
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 育苗和中间培育电力（`hatchery_nursery_electricity`）

本行覆盖泵、曝气、供氧、过滤、照明、冷却或加热、紫外或其他水处理、活饵培养和单体隔间系统用电。

原始记录基准　每个育苗或中间培育批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Electricity `f872677d-2f66-428a-a94e-f0fba61231df`
- 流属性/单位：Energy / kWh
- 数量规则：育苗和中间培育操作的计量或分配电力记录
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy_and_fuel_records`
- 来源：`nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- 数量范围：暂定育苗电力筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：20000
  - 单位：kWh/1,000 kg marketable product
  - 基准：相对市场化输出的宽泛首轮场内育苗和中间培育电力
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 废物流

###### 育苗死亡、蜕壳、污泥和培养残留（`hatchery_mortalities_molts_sludge_and_culture_residue`）

本行记录场内育苗或中间培育中的亲体死亡、幼体、后期幼体、剔除幼虾、蜕壳、壳、饲料残留、污泥、生物滤池固体和剔除苗种。

原始记录基准　每个育苗或中间培育批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`; Nephrops mortality, shell, molt, and other organic aquaculture residue remain site-specific waste-flow selections
- 流属性/单位：Mass or count / kg or item
- 数量规则：实测死亡数量、残留质量、污泥、剔除苗种以及处置或回收路径
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mortality_molt_residue_and_sludge_records`
- 数量范围：暂定育苗残留筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：2
  - 单位：kg residue/kg accepted juveniles or postlarvae
  - 基准：相对可用幼虾或后期幼体的宽泛首轮残留或死亡质量
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 基本流

育苗和中间培育不设置默认基本输入。只有在已选择 Tiangong 身份并明确场址范围时，才加入场址特定海水取用、水体排放、直接制冷剂损失或土地/海域占用流。

#### 输出

##### 产品流

###### 进入养成的可用幼体、后期幼体或幼虾（`accepted_larvae_postlarvae_or_juveniles_for_growout`）

本输出将可用 Nephrops 幼体、后期幼体、幼虾或已投放个体带入养成、沉积物基质养殖或受控增殖。

原始记录基准　进入养成或增殖的可用苗种。

- 选定流：Nephrops larvae, postlarvae, juveniles, or stocked lobsters selected from foreground records
- 流属性/单位：Mass or count with mean size / kg, item, larval count, postlarval count, or juvenile count
- 数量规则：根据接收、育苗、中间培育、分级、驯化和转移损失计算可用苗种
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_biological_stocking_records`
- 数量范围：苗种接收质量平衡 QA 校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg biological stock input
  - 基准：接收、分级和中间培育转移后的可用苗种比例
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`nephrops-hatchery-handbook-2019`

### 过程：养成与洞穴基质管理（`growout_and_burrow_husbandry`）

#### 输入

##### 产品流

###### 养成饲料、饵料、自然觅食支持和补充物（`growout_feed_bait_natural_foraging_and_supplements`）

本行记录养成或隔间系统中的添加饲料、饵料、贻贝或鱼类饲料、配合饲料、补充物和自然觅食证明。

原始记录基准　按养成批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Fry feed `3b09065d-9675-4dad-8d0e-1035b5cca324`; Fresh bait `40685ba7-0e7f-41bc-92b0-cec9e6696f19`; other Nephrops grow-out feed selected from site records
- 流属性/单位：Mass or service basis / kg, g, item, or compartment-month
- 数量规则：按批次实测饲料或饵料数量；若主张零添加饲料，则保留隔间、投放和暴露记录
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_feed_records`
- 来源：`nephrops-feed-consumption-2015`, `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- 数量范围：暂定养成饲料筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：10000
  - 单位：kg feed/1,000 kg marketable product
  - 基准：宽泛首轮添加饲料投入；只有保留自然觅食系统证据时才可取零
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 沉积物基质、洞穴遮蔽物和隔间（`sediment_substrate_burrow_shelters_and_compartments`）

本行记录被消耗、更换、清洁或分配至养殖批次的泥沙、沉积物、人工洞穴、管、遮蔽物、盘、隔间、水槽和基质支撑材料。

原始记录基准　按养成批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Site-specific sediment, shelter, compartment, tray, tube, tank, or substrate-support material selected from foreground records
- 流属性/单位：Mass, area, volume, or item count / kg, m2, m3, or item
- 数量规则：实测材料添加、更换、清洁、损失以及处置或复用路径
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：技术特定（`technology_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_substrate_shelter_and_culture_unit_records`
- 来源：`fao-nephrops-synopsis-1975`, `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- 数量范围：暂定基质和遮蔽物筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：5000
  - 单位：kg material/1,000 kg marketable product
  - 基准：宽泛首轮沉积物、遮蔽物、隔间或支撑材料投入
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 养成用水、换水和生命维持服务（`growout_water_exchange_and_life_support`）

本行记录补水、换水、循环水置换、海水泵送、供氧、遮蔽物或隔间生命维持服务和水质管理。

原始记录基准　按养成批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Process water `ec205030-248c-496f-9cf2-06d9d26dc6ff`
- 流属性/单位：Mass or volume / kg or m3
- 数量规则：实测取水、换水、循环置换或生命维持水量，并保留温度、盐度和养殖单元
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_temperature_salinity_and_discharge_records`
- 来源：`nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- 数量范围：暂定养成用水筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：10000
  - 单位：m3/1,000 kg marketable product
  - 基准：相对市场化输出的宽泛首轮养成取水或换水
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 养成电力和燃料（`growout_electricity_and_fuel`）

本行覆盖泵、曝气、供氧、过滤、冷却或加热、照明、监测、船舶、维护和场址巡检用电与燃料。

原始记录基准　按养成批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Electricity `f872677d-2f66-428a-a94e-f0fba61231df`; Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816` where used
- 流属性/单位：Energy or fuel quantity / kWh, MJ, L, or kg
- 数量规则：养成和管理的计量电力、燃料采购、船舶日志或分配能源记录
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy_and_fuel_records`
- 来源：`asc-farm-standard-2025`, `nephrops-hatchery-handbook-2019`
- 数量范围：暂定养成能源筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：50000
  - 单位：kWh or MJ-equivalent/1,000 kg marketable product
  - 基准：相对市场化输出的宽泛首轮养成能源和燃料使用
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 健康、生物安全和水处理投入（`health_biosecurity_and_water_treatment_inputs`）

本行覆盖消毒剂、治疗剂、益生菌、氧气、盐、麻醉剂、水质改善剂以及其他健康或生物安全投入。

原始记录基准　每个处理事件，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Site-specific health, biosecurity, oxygen, salt, anesthetic, or water-treatment input selected from foreground records
- 流属性/单位：Mass, volume, active ingredient, or gas volume / kg, L, g active ingredient, or m3
- 数量规则：实测产品数量、必要时有效成分、处理原因、合法状态和采收适格性影响
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_treatment_biosecurity_and_health_records`
- 来源：`nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- 数量范围：暂定处理投入筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：500
  - 单位：kg or L product/1,000 kg marketable product
  - 基准：宽泛首轮健康和水处理产品投入
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 废物流

###### 养成死亡、蜕壳、壳、污泥和残留（`growout_mortalities_molts_shells_sludge_and_residues`）

本行记录死亡、淘汰个体、蜕壳、壳、未食饲料、废弃基质、污泥、去除的生物污损和其他有机残留。

原始记录基准　按养成批次，并在归一化后折算到每 1,000 kg 市场化参考产品。

- 选定流：Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`; Nephrops mortality, molt, shell, substrate, and organic aquaculture residue remain site-specific waste-flow selections
- 流属性/单位：Mass or count / kg or item
- 数量规则：实测死亡数量、残留质量、污泥、废弃基质、淘汰个体以及处置或回收路径
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mortality_molt_residue_and_sludge_records`
- 来源：`asc-farm-standard-2025`, `nephrops-hatchery-handbook-2019`
- 数量范围：暂定养成残留筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：5
  - 单位：kg residue/kg marketable product
  - 基准：相对市场化输出的宽泛首轮死亡、蜕壳、污泥、废弃基质和残留质量
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 基本流

###### 直接水体排放和逃逸（`direct_waterborne_emissions_and_escapes`）

本行记录直接排入环境的营养盐、悬浮固体、处理残留和已知逃逸。

原始记录基准　每 1,000 kg 市场化参考产品。

- 选定流：Site-specific waterborne emission or escape flow selected from foreground records
- 流属性/单位：Mass, count, or concentration-load / kg, g, item, or kg nutrient
- 数量规则：根据水质记录、排放体积、处理记录、已知逃逸数量和质量平衡校验实测或计算负荷
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集记录计算（`calculated_from_collection`）
- 采集协议：`cp_water_temperature_salinity_and_discharge_records`
- 来源：`asc-farm-standard-2025`
- 数量范围：暂定直接释放筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：500
  - 单位：kg released material/1,000 kg marketable product
  - 基准：宽泛首轮直接水体释放、固体、营养盐或残留负荷
  - 基准类型：过程输出（`process_output`）
  - 证据类型：推理估算（`reasoned_estimate`）

#### 输出

##### 产品流

###### 采收规格养殖挪威海螯虾（`harvest_size_farmed_norway_lobsters`）

本输出将采收规格养殖挪威海螯虾从养成转入采收、活体暂养、冷藏或包装出货。

原始记录基准　进入采收和最终处理的养成输出。

- 选定流：Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c`
- 流属性/单位：Mass / kg
- 数量规则：最终处理前的实测采收规格活体质量，并保留数量、规格等级和产品基准
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_harvest_and_product_mass_records`
- 数量范围：采收质量平衡 QA 校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg stocked biomass plus biomass gain
  - 基准：死亡、淘汰和分级后的可采收生物量比例
  - 基准类型：过程输出（`process_output`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`mass-balance-identity`

### 过程：采收、活体暂养、冷藏与包装出货（`harvest_live_holding_chilling_and_packout`）

#### 输入

##### 产品流

###### 暂养水、冰、氧气和包装（`holding_water_ice_oxygen_and_packaging`）

本行记录活体暂养水、冷藏冰、氧气、捆扎带、周转箱、箱、内衬、保温容器、标签和托盘。

原始记录基准　每 1,000 kg 市场化参考产品。

- 选定流：Process water `ec205030-248c-496f-9cf2-06d9d26dc6ff`; Packaging materials, unspecified `7336a8ee-9e4d-49a6-9fe5-ce285f613245`; ice, oxygen, bands, and live-pack materials selected from site records
- 流属性/单位：Mass, volume, gas volume, or item count / kg, m3, L, m3 gas, or item
- 数量规则：实测材料、水、冰、氧气和包装数量，并保留复用、皮重和产品基准
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_packaging_live_holding_and_chilling_records`
- 来源：`asc-farm-standard-2025`
- 数量范围：暂定包装出货材料筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：1000
  - 单位：kg material or water/1,000 kg marketable product
  - 基准：宽泛首轮暂养水、冰、氧气和包装投入
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：推理估算（`reasoned_estimate`）

###### 活体暂养、冷藏和包装出货能源（`live_holding_chilling_and_packout_energy`）

本行覆盖活体槽、泵、曝气、供氧、制冷、制冰、分级、包装和冷库用电与燃料。

原始记录基准　每 1,000 kg 市场化参考产品。

- 选定流：Electricity `f872677d-2f66-428a-a94e-f0fba61231df`; Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816` where used
- 流属性/单位：Energy or fuel quantity / kWh, MJ, L, or kg
- 数量规则：活体暂养、冷藏和包装出货的计量电力、燃料采购或分配能源记录
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_energy_and_fuel_records`
- 来源：`asc-farm-standard-2025`
- 数量范围：暂定活体暂养和包装出货能源筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：20000
  - 单位：kWh or MJ-equivalent/1,000 kg marketable product
  - 基准：宽泛首轮活体暂养、冷藏和包装出货能源使用
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 废物流

###### 包装出货剔除、死亡、废水和使用后包装（`packout_rejects_mortalities_wastewater_and_used_packaging`）

本行记录到场死亡个体、淘汰品、剔除产品、废水、融冰水、使用后捆扎带、损坏箱和未复用包装。

原始记录基准　每 1,000 kg 市场化参考产品。

- 选定流：Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`; packaging materials, wastewater, Norway lobster rejects, and organic residue selected from site records
- 流属性/单位：Mass, volume, or count / kg, m3, or item
- 数量规则：实测剔除质量或数量、废水体积、使用后包装质量以及处置或回收路径
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_mortality_molt_residue_and_sludge_records`
- 数量范围：暂定包装出货废物筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：2
  - 单位：kg waste/kg marketable product
  - 基准：宽泛首轮剔除、废水固体和使用后包装质量
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 基本流

最终处理不设置默认基本流。只有在实测或研究范围要求时才加入制冷剂损失、废水排放或直接空气排放。

#### 输出

##### 产品流

###### 市场化养殖挪威海螯虾参考产品（`marketable_farmed_norway_lobster_reference_product`）

本输出是 PCR 参考产品，在声明边界放行。

产出计量　分级和包装出货后的实测净市场化活、鲜或冷藏产品质量。

- 选定流：Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c`
- 流属性/单位：Mass / kg
- 数量规则：1 kg
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_harvest_and_product_mass_records`
- 数量范围：参考流身份
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：kg/kg reference product
  - 基准：PCR 参考流
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`mass-balance-identity`

### 过程：至声明边界交付（`delivery_to_declared_gate`）

#### 输入

##### 产品流

###### 交付燃料、电力、制冷服务和活体运输用品（`delivery_fuel_energy_and_live_transport_supplies`）

当声明边界超出养殖场或包装场放行点时，本行记录交付燃料、电力、制冷服务、冰、氧气、水、包装补充物或其他活体运输用品。

原始记录基准　每送达 1,000 kg 参考产品；当运输按服务建模时使用 tonne-km。

- 选定流：Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816`; electricity, ice, oxygen, water, refrigerant, or transport service selected from route records
- 流属性/单位：Fuel, energy, mass, volume, or transport service / L, kg, kWh, MJ, m3, or tonne-km
- 数量规则：路径特定实测燃料、能源、运输服务或用品使用，并保留距离、装载率、活体运输条件和分配基准
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：运输服务（`transport_service`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delivery_and_route_records`
- 数量范围：暂定交付筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：5000
  - 单位：tonne-km/1,000 kg delivered product
  - 基准：宽泛首轮交付运输服务
  - 基准类型：运输服务（`transport_service`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 废物流

###### 交付死亡、拒收产品和运输残留（`delivery_mortalities_rejected_product_and_transport_residue`）

当交付纳入范围时，本行记录活体运输死亡、拒收产品、溢出冰或水残留以及损坏包装。

原始记录基准　每送达 1,000 kg 参考产品。

- 选定流：Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`; Norway lobster mortality, rejected product, and transport residue selected from site records
- 流属性/单位：Mass, volume, or count / kg, m3, or item
- 数量规则：实测交付损失、死亡数量、剔除质量、残留数量以及处置或回收路径
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：运输服务（`transport_service`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delivery_and_route_records`
- 数量范围：暂定交付损失筛选估计
  - 范围角色：默认估计（`default_estimate`）
  - 下限：0
  - 上限：0.5
  - 单位：kg loss/kg delivered product
  - 基准：相对送达产品的宽泛首轮路径损失
  - 基准类型：运输服务（`transport_service`）
  - 证据类型：推理估算（`reasoned_estimate`）

##### 基本流

交付不设置默认基本流。只有当选定建模方法在前景中记录基本排放而不是通过上游燃料或运输过程记录时，才加入直接车辆排放。

#### 输出

##### 产品流

###### 送达养殖挪威海螯虾（`delivered_farmed_norway_lobster`）

仅当声明边界为客户、市场、机场、活体海产品枢纽或其他场外边界时，本输出记录送达参考产品。

- 选定流：Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c`
- 流属性/单位：Mass / kg
- 数量规则：声明边界处的送达净市场化质量
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：路径特定（`route_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_delivery_and_route_records`
- 数量范围：交付质量平衡 QA 校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：0
  - 上限：1
  - 单位：kg/kg packed product loaded for delivery
  - 基准：路径损失后的送达产品比例
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：方法公式（`method_formula`）
  - 来源：`mass-balance-identity`

## 7. 分配与共产品处理

应尽可能通过单独批次、水槽、基质单元、隔间、暂养和包装出货记录避免分配。当同一前景系统产生多个可销售物种、规格等级、苗种、幼虾、商品虾、壳、蜕壳或其他产品时，按以下层级处理：

1. 当记录能识别单独养殖单元、批次、物种、规格等级或处理批次时，使用物理分割。
2. 当资源使用由实测生物量、数量、隔间占用、摄食量、水量、暂养时长、吨公里或活体暂养服务驱动时，使用因果物理分配。
3. 只有当物理分割和因果物理分配不可行时才使用经济分配，并披露价格、期间、市场和敏感性。
4. 除非死亡、淘汰、蜕壳、废水、污泥、废弃基质和使用后包装以有记录市场价值和处理方式作为可销售共产品离开系统，否则将其视为废物。

野生挪威海螯虾、Homarus 龙虾、岩龙虾和其他海螯虾以及加工挪威海螯虾产品必须分入各自 PCR 类别，或作为带明确分类披露的共产品建模。

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_biological_stocking_records` | `broodstock_hatchery_nursery_and_stocking` | biological starting stock, accepted stock, stocking, transfers | hatchery logs, supplier invoices, movement permits, batch records | species, life stage, source, batch id, count, mass where available, mean size, health status, movement date, accepted count, rejected count | collect from hatchery, nursery, supplier, stocking, and transfer records。sum accepted stock and losses by species, life stage, and batch before normalization to reference product | kg, item, egg count, larval count, juvenile count | each batch or transfer | full production batch or reporting period | all biological stock entering the declared production route | 每 1 kg 参考流 | supplier document, hatchery log, health certificate, movement permit, count or weighing record |
| `cp_feed_records` | `broodstock_hatchery_nursery_and_stocking`; `growout_and_burrow_husbandry` | feed, bait, live feed, natural-foraging claim | feed invoices, recipes, feeding logs, compartment records | feed type, supplier, batch, wet/dry/as-fed basis, live-feed counts, quantity, feeding date, target life stage, zero-added-feed evidence where claimed | collect from invoices, hatchery recipes, feed logs, and grow-out records。aggregate by feed type and basis, convert only with measured moisture or supplier data | kg, g, L, item, cyst count, compartment-month | each feeding event or batch summary | full production batch or reporting period | all feed and natural-foraging evidence for included production units | 每 1 kg 参考流 | invoice, recipe, feed log, natural-foraging system record, mass or count measurement |
| `cp_substrate_shelter_and_culture_unit_records` | `growout_and_burrow_husbandry` | sediment, shelters, artificial burrows, compartments, tanks, density | culture-unit log, substrate issue record, cleaning log, maintenance record | substrate type, shelter type, item count, mass, area, volume, animal count, density, deployment date, cleaning or replacement date, fate | collect from culture-unit records, inventory logs, weighing, and cleaning records。allocate substrate and shelter service by culture unit, batch duration, or product mass | kg, item, m2, m3, animal count | each deployment, replacement, cleaning, or batch | full grow-out period | all grow-out culture units | 每 1 kg 参考流 | inventory record, culture-unit map, cleaning record, disposal record |
| `cp_water_temperature_salinity_and_discharge_records` | all foreground processes | water, temperature, salinity, discharge, direct releases, escapes | water meter, pump log, salinity and temperature records, water-quality tests, discharge records, escape logs | intake volume, exchange volume, recirculation, temperature, salinity, dissolved oxygen where measured, effluent volume, nutrient or solids concentration, escape count | collect from meters, monitoring logs, laboratory tests, and incident records。normalize intake, discharge, and calculated loads to reference product; retain salinity and temperature basis | m3, kg, deg C, ppt, mg/L, kg load, item | at least per batch and when discharge or escape events occur | full production batch or reporting period | all controlled water systems and direct releases | 每 1 kg 参考流 | meter records, monitoring sheets, lab reports, incident reports |
| `cp_energy_and_fuel_records` | all foreground processes | electricity, fuel, temperature control, vessel work, equipment | meter readings, invoices, vessel logs, fuel receipts, allocation records | energy carrier, quantity, meter id, equipment or process, date, allocation key, vessel trip, refrigeration or oxygenation link | collect from meters, invoices, fuel logs, and allocation worksheets。allocate by direct meter first, then equipment hours, biomass, compartment service, or batch duration | kWh, MJ, L, kg | monthly, per batch, or per trip | full production batch or reporting period | all energy and fuel used by included processes | 每 1 kg 参考流 | meter record, invoice, fuel receipt, vessel or equipment log |
| `cp_treatment_biosecurity_and_health_records` | `growout_and_burrow_husbandry` | health, disinfectant, treatment, biosecurity | treatment logs, veterinary records, chemical invoices, health plans | product name, active ingredient, dose, quantity, target unit, diagnosis or reason, legal status, date, withdrawal or harvest eligibility | collect from treatment records, prescriptions, health plans, and invoices。aggregate by product and active ingredient, retain event purpose and legal status | kg, L, g active ingredient, m3 gas | each treatment event | full production batch or reporting period | all included culture units and holding systems | 每 1 kg 参考流 | treatment log, health plan, veterinary record, invoice |
| `cp_mortality_molt_residue_and_sludge_records` | all foreground processes | mortality, molts, shells, sludge, culls, residues, rejects | mortality logs, grading records, cleaning logs, waste transfer notes | count, mass, life stage, process, reason, disposal route, recovery route, date | collect from mortality, cleaning, grading, and waste records。sum by residue type and route; calculate loss fraction against accepted or marketable mass | kg, item, m3 | each event or batch summary | full production batch or reporting period | all included production and handling units | 每 1 kg 参考流 | mortality log, waste note, weighing record, disposal certificate |
| `cp_harvest_and_product_mass_records` | `growout_and_burrow_husbandry`; `harvest_live_holding_chilling_and_packout` | harvest-size output, reference product, product grade | harvest records, grading logs, sales records, packing records | harvest date, species, count, net mass, size grade, product state, mortality, culls, packed mass, gate | collect from harvest weighing, grading, packing, and sales records。reconcile harvested, packed, rejected, and delivered mass before normalization | kg, item, count per kg | each harvest or packing lot | full production batch or reporting period | all product lots included in the reference flow | 每 1 kg 参考流 | scale ticket, packing record, sales note, batch reconciliation |
| `cp_packaging_live_holding_and_chilling_records` | `harvest_live_holding_chilling_and_packout` | packaging, holding water, ice, oxygen, live transport preparation | packaging inventory, live tank logs, ice logs, oxygen logs | material type, item count, mass, reuse rate, water volume, oxygen quantity, ice mass, holding duration | collect from inventory, tank logs, and pack-out records。allocate by product lot mass, holding duration, or direct issue record | kg, item, m3, L, m3 gas, hour | each pack-out lot | full production batch or reporting period | all final handling and pack-out activities | 每 1 kg 参考流 | inventory issue, live tank log, weighing record, oxygen invoice |
| `cp_delivery_and_route_records` | `delivery_to_declared_gate` | delivery transport and route losses | delivery log, vehicle record, fuel receipt, customer receipt | origin, destination, distance, product mass, vehicle or service, fuel, electricity, ice, oxygen, delivery condition, loss count or mass | collect from delivery, vehicle, freight, and receipt records。calculate tonne-km or direct route inventory and normalize to delivered mass | km, tonne-km, L, kg, kWh, item | each delivery route | deliveries within reporting period | all delivery routes included in the declared gate | 每 1 kg 参考流 | route log, fuel receipt, freight invoice, delivery receipt |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_reference_product_mass` | reference product | net marketable product mass = packed or delivered acceptable mass minus rejects and mortalities within the declared product boundary | `cp_harvest_and_product_mass_records`; `cp_packaging_live_holding_and_chilling_records`; `cp_delivery_and_route_records` when delivery is included | kg reference product | `mass-balance-identity` |
| `calc_count_to_mass` | count-based records | mass = count x measured mean individual mass, or count / measured count per kg; retain sampling method and grade | `cp_biological_stocking_records`; `cp_harvest_and_product_mass_records` | kg equivalent mass | `mass-balance-identity` |
| `calc_stock_acceptance_and_survival` | biological stock and grow-out | accepted or surviving fraction = accepted or surviving count or biomass divided by input count or biomass for the same life stage and batch | `cp_biological_stocking_records`; `cp_mortality_molt_residue_and_sludge_records`; `cp_harvest_and_product_mass_records` | accepted stock, survival, loss, and residue indicators | `nephrops-hatchery-handbook-2019` |
| `calc_waterborne_load` | discharge and direct releases | load = discharge volume x measured concentration, adjusted for units and background where documented | `cp_water_temperature_salinity_and_discharge_records` | kg nutrient, solids, treatment residue, or other load | `asc-farm-standard-2025` |
| `calc_energy_allocation` | shared energy systems | allocate direct meters first; otherwise allocate by equipment hours, batch duration, water volume, compartment occupancy, or product mass with the selected key disclosed | `cp_energy_and_fuel_records`; `cp_harvest_and_product_mass_records` | kWh, MJ, or fuel per reference flow | `asc-farm-standard-2025` |
| `calc_delivery_transport_service` | delivery | tonne-km = delivered product mass in tonnes x route distance in km; route-specific fuel may replace tonne-km where direct records are available | `cp_delivery_and_route_records` | tonne-km or direct delivery inventory per reference flow | `mass-balance-identity` |
| `calc_stage_to_reference` | 按工序计量的交换量 | 工序强度按原计量基准乘实际活动量还原总量，保留实测收率和损耗。已有实测总量时直接采用。申报量 = 归属总量 / 同批次或同期的以 kg 计的最终合格产量，分母须为正。分配仅执行一次，已按声明基准计量的交换量不再折算。 | 工序强度与对应活动量或实测总量；分配依据；最终产量 | 每 1 kg 参考流的交换量 |  |
| `calc_tonne_to_kg` | 同一最终产品每 1,000 kg 的核算结果 | 申报每 1 kg 结果时仅除以 1,000 一次。核对范围保留原基准。工序强度、批次总量及已按每千克申报的结果均不使用此换算。 | 每 1,000 kg 最终产品的交换量 | 每 1 kg 最终产品的交换量 |  |

### 数据质量要求

| requirement_id | 适用对象 | 要求 | 证据 |
| --- | --- | --- | --- |
| `dq_species_and_category_identity` | all datasets | 数据集必须识别 Nephrops norvegicus，并证明参考产品属于 CPC `04342`，而非野生挪威海螯虾、Homarus 龙虾、岩龙虾、海螯虾或加工挪威海螯虾类别。 | 物种记录、分类映射、产品说明、销售记录 |
| `dq_farmed_proof` | all datasets | 数据集必须通过育苗、中间培育、养成、沉积物基质、隔间、循环水或增殖记录证明受控水产养殖生产。 | 投放日志、育苗记录、养成记录、许可、生产计划 |
| `dq_mass_balance` | biological stock, harvest, reference product | 生物投入、死亡、淘汰、残留、采收、包装和送达产品记录必须在批次或报告期层面核对。 | 批次核对、称量单、死亡日志、包装记录 |
| `dq_water_and_energy_completeness` | water, discharge, energy, fuel | 水、温度、盐度、排放、电力、燃料、供氧和控温记录必须覆盖范围内所有前景过程。 | 计量日志、发票、监测记录、分配工作表 |
| `dq_substrate_and_shelter_traceability` | grow-out systems | 沉积物、人工洞穴、遮蔽物、水槽和隔间记录必须保留材料、密度、清洁、更换和去向。 | 养殖单元图、基质日志、清洁日志、处置记录 |
| `dq_treatment_and_biosecurity_traceability` | health and treatment inputs | 处理、消毒剂、麻醉剂、氧气、盐和水质投入必须保留用途、必要时的有效成分、合法状态和采收适格性影响。 | 处理日志、健康计划、兽医记录 |
| `dq_live_product_handling` | final product and delivery | 活体暂养、冷藏、包装、交付时长以及死亡或拒收必须可追溯到最终产品批次。 | 活体槽日志、包装出货记录、交付回执 |
| `dq_unresolved_uuid_disclosure` | any row with site-specific flow selection | 任何空白或通用流身份都必须在审查发布前披露，并在可用时替换为选定 Tiangong UUID。 | manifest review metadata, UUID review record |

## 9. 验证规则

| validation_id | 严重程度 | 规则 |
| --- | --- | --- |
| `val_reference_flow_uuid` | error | 参考产品流必须使用 `f0aa8238-2fb7-4077-9428-4b72a2cff37c`，除非记录了具有相同 CPC `04342` 含义的经批准 Tiangong 替代项。 |
| `val_reference_unit` | error | 参考数量必须以 kg 表示，并使用 Mass `93a60a56-a3c8-11da-a746-0800200b9a66` 和 Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`。 |
| `val_farmed_not_wild` | error | 仅基于野生捕捞、野生卸港或捕捞后暂养且缺少受控水产养殖生产的数据集不符合本 PCR。 |
| `val_adjacent_lobster_categories` | error | 野生挪威海螯虾、Homarus 龙虾、岩龙虾和其他海螯虾以及加工挪威海螯虾产品不得作为本 PCR 的主参考产品报告。 |
| `val_required_qualifiers` | error | 必须提供 Nephrops 身份、养殖系统、生物起点、产品状态、规格等级或计数基准、声明边界和养殖证明。 |
| `val_collection_protocol_coverage` | error | 每个带 `foreground_record` 或 `calculated_value` 的前景清单行必须链接到采集协议或计算规则。 |
| `val_mass_balance` | warning | 生物苗种、死亡、残留、采收、包装、剔除和送达质量应能核对；无法解释的不平衡必须披露。 |
| `val_range_review` | warning | 推理估算范围是候选 QA 筛选项，在审查或发布使用前必须替换或说明理由。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 养殖挪威海螯虾前景生产数据集 |
| downstream_use | 经审查且具备地域代表性时可作为 secondary_dataset；background_dataset |
| allowed_use | 用于在声明边界建模活、鲜或冷藏养殖挪威海螯虾，且披露生产路径、产品状态和质量限定信息 |
| excluded_use | 野生挪威海螯虾；Homarus 龙虾；岩龙虾和其他海螯虾；冷冻、干制、盐腌、盐水浸泡、熟制、罐装、肉类单独销售、加工或保藏挪威海螯虾；仅苗种生产；未单独建模的壳、蜕壳、污泥或残留共产品 |
| required_metadata | canonical PCR id; CPC code; Nephrops norvegicus identity; culture system; biological starting condition; farmed production evidence; product form; size grade; mass basis; water temperature and salinity basis; substrate or shelter basis; feed regime; health and treatment disclosure; packaging state; declared gate; geography; reporting period; allocation method; unresolved UUID substitutions |
| required_quality_disclosure | source and completeness of biological stock, feed, water, substrate, shelter, energy, health treatment, mortality, residue, product mass, packaging, delivery, and allocation records; reasoned-estimate range use; missing Tiangong UUIDs; deviations from the default boundary |
| update_trigger | 当 Tiangong 流身份变化、CPC 映射变化、经审查 Nephrops 水产养殖证据可用、来源支撑范围替代候选估计或生产路径发生重大变化时更新 |

## 11. 数据来源

| Source id | 类型 | 引用 | 用途 |
| --- | --- | --- | --- |
| `nephrops-hatchery-handbook-2019` | handbook | Powell, A. et al. Nephrops norvegicus Hatchery handbook. <https://www.gu.se/sites/default/files/2020-05/Hatchery%20manual.pdf> | Nephrops 亲体采购、育苗系统、幼体和后期幼体阶段、饲料、换水、生物安全和试验性水产养殖背景 |
| `fao-nephrops-synopsis-1975` | official_guidance | Farmer, A.S.D. 1975. Synopsis of biological data on the Norway lobster Nephrops norvegicus. FAO Fisheries Synopsis No. 112. <https://www.fao.org/4/h2350e/h2350e.pdf> | Nephrops 物种身份、洞穴生态、生物学背景以及基质或栖息地披露 |
| `nephrops-larval-diet-1998` | literature | Anger, K. et al. Effects of diet on Nephrops norvegicus larval and postlarval development, growth, and elemental composition. <https://epic.awi.de/id/eprint/4801/> | 幼体饲料候选、Artemia 使用、幼体发育和育苗饲料记录 |
| `nephrops-feed-consumption-2015` | literature | Cristo, M. and Cartes, J.E. Measurement of the feed consumption of Nephrops norvegicus. <https://academic.oup.com/jcb/article-pdf/35/1/11/10345968/jcb0011.pdf> | 圈养摄食背景、贻贝和颗粒饲料记录以及养成饲料披露 |
| `asc-farm-standard-2025` | standard | Aquaculture Stewardship Council. ASC Farm Standard, ASC-STD-001, Version 1.0.1, 2025. <https://programme-centre.asc-aqua.org/app/uploads/2025/08/ASC-STD-001-ASC-Farm-Standard-V1.0.1-Aug-2025.pdf> | 水产养殖数据质量、追溯、水质、能源、饲料、健康、福利、逃逸、生物固体和认证相关采集规则 |
| `mass-balance-identity` | method_factor | Conservation of mass applied as a PCR calculation identity for stock acceptance, grow-out, pack-out, delivery, and reference-flow normalization. | QA 校验、存活、得率、包装出货核对、交付服务计算和归一化规则 |
