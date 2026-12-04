---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-construction-materials-and-flat-glass
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 建材专门实体店无涂层混凝土铺板单块自提零售

## 1. 范围与适用性

本候选方法覆盖全新完整无涂层非纤维增强混凝土铺板，实体建材专营分店单块零售，适用受支持的route_gate及class_scope规则。品牌/编码、实际尺寸、混凝土组分/配方、制造批次及包装/托盘份额为g字段，不设FL1200600/600x600x50/43kg/20块包默认值。完整裸单板为一项服务，不套纤维增强或其他再生系列因子；实际签署来源/BOM和表面证据决定准入，W/I逐来源。保留实际起吊/装载及集成热敏打印终端；独立打印机须具名资产且终端排除打印机，不重复整机包。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-construction-materials-and-flat-glass |
| classification_refs | CPC3.0:62261; narrower |
| covered_products | 全新完整无涂层非纤维增强混凝土铺板，实体建材专营分店单块零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他材料/增强/涂层结构或无实际匹配来源的再生系列替代；玻璃；切磨/清洗/安装/配送；批发/仅远程及顾客车辆使用 |
| representative_product | Marshalls FL1200600; Jewson FKLAG002; 600x600x50mm; Natural; B50; EAN5016915303766；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 真实厂家原装裸板及单独可追溯整托包装→分店接收储放→检验选板→实际搬运装至顾客自提交付边界 |
| market_state | 全新完整无涂层非纤维增强声明颜色/表面/边缘的板；真实批次表面冲突须解决 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 指定完整板的专营店自提零售服务 |
| 数量要求 | 一项最终有效验收的单块原始板服务 |
| 性能要求 | 真实厂商批次尺寸状态与已解决表面规格，在约定交付边界完整交付并合格验收 |
| 使用寿命或周期 | 原接收池至已披露退回结案；滞后更正回写原池及资源全历史 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 无涂层混凝土铺板的专营店单块自提零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 厂商及实际批次; 实际厂家型号编码及准入规格状态; 真实表面冲突解决证据; 实体专营分店及零售渠道; 单块完整单位及原托包配置; 实际接收及顾客交付边界; 同质池期间与退回结案; 原始板和实物事件身份; 最终有效验收与S/F/T/O; 完整裸板及包装物料来源; 真实搬运设备与服务边界; 原生来源分母、尝试前冻结商业用途图及未验证身份; configuration_scope实际类别参数；配置g/BOM/来源版本 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 每参考流为一项单块服务；Q按service_count。名义几何质量不改变计数分母。 |
| quantity_types | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment |  |  | 全部卡片是对应单位的原始归属标量除Q；环境向量先按source_restore恢复并按complete_once仅归一一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 从供应方实物接收完整指定裸板与可独立追溯托包；真实入场来源分阶段 |
| starting_condition_role | foreground_gate |
| product_classification_scope | CPC3.0:62261; narrower; 组375混凝土制品 |
| recursive_input_rule | 不递归购入相同零售服务；商品裸板W、入场I、资产材料任务各按固定来源规则，禁止相同来源阶段重复 |
| upstream_dataset_requirement | 独立实证原生B/D、完整范围物料和对应状态；不是目录质量或虚构供应方 |
| disclosure | RETAIL与另行GOODS分离，声明实际分店批次池原生分母、来源缺口和未验证身份 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| route_gate | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 用于全新完整无涂层非纤维增强混凝土铺板，在实体建材专营分店逐块选择/订购，经真实接收/储存/检验/起吊装载后交付。品牌/编码和尺寸按实际g变化，须实际批次、混凝土组成/制造、完整铺板/包/托盘BOM、分店零售用途/渠道及日期验收。案例凸点与Smooth冲突须实际批次照片/标记/厂家证明解决，不由名称相似准入其他表面；不默认目录43kg/20块或再生比例。保留真实集成终端/热敏打印单对象BOM；独立打印机在独立资产卡及排除打印机的终端身份写明前阻止完整。排除批发/仅远程、卖家配送、切磨/清洗/安装及交接后顾客车辆运行。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62261; marshalls-standard; jewson-fklag002 |
| class_scope | all inventory rows | 可复用类别：全新完整无涂层非纤维增强混凝土铺板，实体建材专营分店单块零售。品牌/编码、实际尺寸、混凝土组分/配方、制造批次及包装/托盘份额为g字段，不设FL1200600/600x600x50/43kg/20块包默认值。完整裸单板为一项服务，不套纤维增强或其他再生系列因子；实际签署来源/BOM和表面证据决定准入，W/I逐来源。保留实际起吊/装载及集成热敏打印终端；独立打印机须具名资产且终端排除打印机，不重复整机包。 采集前按实际厂家型号场址地区及批次、无涂层非纤维增强混凝土配方及骨料水泥外加剂身份、养护制造路线、实际颜色、表面纹理和边缘几何、实际尺寸与裸板质量状态、原托包托盘BOM及实际验收规格固定同质配置g。逐g分别保留供应方原配方生产表面声明及来源边界，不得用目录配方或其他再生系列因子替代。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62261; marshalls-standard; jewson-fklag002; ghg-product-2011 |
| configuration_scope | all inventory rows | 将实际颜色、表面纹理和边缘几何；保留无涂层非纤维增强混凝土类别作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| boundary_sources | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | RETAIL始于零售商从供应方实物接收，终止于最终有效顾客自提验收，并覆盖原期间退回、失败支持及资源最终责任。按goods_source纳入失败原件裸板W和独立入场I；成功S的W/I仅属于单独披露的GOODS，不是完成RETAIL的条件。原始托包包装明确排除在裸板W外，按material_method及托盘资产历史归属全部零售受益者。若供应方板材数据集包含包装或入场运输，必须真实核实阶段拆分；拆分未知则不完整。保管记录是QA，不是额外制造流。 |  |
| presence_scope | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 每项条件来源有三分支：真实存在的资源纳入；只有完整证据证明来源不存在时才省略，且不计算该来源未定义的共享比例；存在性或范围未知仍不完整。本无服务性温控设备路线须取得覆盖全部期间、直接或共享、房东或租赁、临时或备用空间以及开放、关闭、空闲、维护区间的证据，证明不存在供暖或制冷（包括外购非制冷剂供热）、固定燃烧及制冷剂设备。必要具名IT、安防和叉车仍纳入。不准有意切割、混合或涂覆。若实际材料释放越出已观察的封闭搬运边界，或路线变化，必须在完整性认定前增加匹配具名交换及固定合格测量，不得假定为零。 |  |
| source_restore | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 每个原始阶段j保留独立观察的原生活动n_j、供应方原始正有限分母D_j、原生单位、完整环境向量B_j及每项交换属性单位、原始或已归一化模式、对象批次场址期间版本和所含阶段。恢复V_j=n_j*B_j/D_j；已展开实际原始向量x_j是互斥模式，须有来源范围及已应用层级证据。不得把单对象维护、货运或处理除以另一多对象制造D。物理标量n_j不得等于环境向量V_j。将每个准确来源、部分、阶段和时间唯一分到一种环境责任：ORIGINAL_I、ASSET_SOURCE、MATERIAL_SOURCE、JOB_SOURCE、TREATMENT_SOURCE或未包含的RETAIL；准确阶段ID不得展开两次。同对象完整有界包仅在完整范围、物料清单、原生分母和阶段证据核实后保留整体，不是声称已有供应方。 |  |
| source_field_map | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 对restore_stage，来源n_j/D_j/B_j是实际原始分配前阶段记录。cp_goods对应铺板数量1/D_W_o/B_W_o；cp_energy对应实际完整来源表计活动/D_j/B_j；cp_assets及cp_materials用各阶段n_j/D_j/B_j；cp_services对应native_n/native_D/B_j；cp_transport对应native_n/D_mode/B_mode；cp_waste对应真实部分阶段native_n/native_D/B_j或完整处理唯一U/D_treat/B_treat。单位来源范围须一致，供应方D独立观察，不能用目标q。每个匹配协议是同一不可变来源ID阶段部分的视图，不是再次测量归一。 |  |
| contained_stage_placement | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 默认具名本地资产材料电力通过其前景卡归属，远端服务向量保留自身远端资本。若实际核实的相同范围完整供应包已含具名本地阶段，则保留该完整原生包，并从独立活动向量卡贡献中剔除准确相同本地阶段，须有真实原始范围原生D生命周期期间范围及来源守恒证据。独立分离阶段保留本地卡及仅已证剩余供应方向量。由真实阶段证据决定，不得用不同供应方名称或负担偏好决定；未知范围不完整。FULL_PACKAGE、独立分离与准确FINAL_OWNER来源划分互斥。自行组装任务的资本阶段先接收正确资产e/L及全历史修正，不得将完整数量1建筑车辆购入量除以短任务D。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 指定单板专营自提零售及归属支持 | required | route_gate成立；条件来源按presence_scope | foreground | 每参考流 |

### 过程：指定单板专营自提零售及归属支持（`retail`）

#### 输入

##### 产品流

###### 归属于零售失败责任的原始裸装 无涂层混凝土铺板 (`failed_original_slab`)

这是承接原始出厂制造向量 W 的完整原始铺板产品输入，仅计实际 F 原件；破碎后的各子部分不得各自再取得一块完整铺板背景。 适用固定规则 `goods_source`.

- 选定流: 归属于零售失败责任的原始裸装 无涂层混凝土铺板
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_goods`
- 来源: `marshalls-standard`; `jewson-fklag002`

###### 本地零售运行用交流电 (`store_electricity`)

使用点实测电力覆盖照明、叉车充电、收银、路由器、摄像机、录像机及必要常规工具，仅纳入没有被另一已核实来源阶段覆盖的实际电路。 适用固定规则 `electricity_method`.

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_energy`
- 来源:

###### 完整柜台建筑土建结构 (`counter_building`)

固定实际完整建筑主体及非用电围护结构；排除堆场、货架、柜台家具、运行用电及所有另列资产。 适用固定规则 `asset_method`.

- 选定流: 完整柜台建筑土建结构
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_counter_building/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整铺板储放与自提交付堆场土建结构 (`paved_yard`)

实际土建堆场及其结构层、固定排水设施；排除建筑、可移货架及运行清洁。 适用固定规则 `asset_method`.

- 选定流: 完整铺板储放与自提交付堆场土建结构
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_paved_yard/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整混凝土铺板储放架 (`slab_rack`)

实际同质货架对象及其所附限位件、支脚；排除库存铺板与独立托盘。 适用固定规则 `asset_method`.

- 选定流: 完整混凝土铺板储放架
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_slab_rack/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 含专用牵引电池的完整电动叉车 (`electric_forklift`)

实际叉车及其原配集成货叉、控制器和专用牵引电池；用电另计。电池更换是同一完整对象向量内的真实来源阶段，不是另一辆完整叉车。 适用固定规则 `asset_method`.

- 选定流: 含专用牵引电池的完整电动叉车
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_electric_forklift/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整手动铺板起吊夹具 (`slab_lifter`)

实际完整起吊夹具及集成垫片，覆盖全寿命检查；不假定其为用电设备或已取得安全搬运批准。 适用固定规则 `asset_method`.

- 选定流: 完整手动铺板起吊夹具
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_slab_lifter/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整销售柜台家具 (`counter_furniture`)

实际柜台家具实体，排除收银电子设备及建筑结构。 适用固定规则 `asset_method`.

- 选定流: 完整销售柜台家具
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_counter_furniture/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 含集成热敏小票打印机的完整收银终端 (`checkout_terminal`)

本路线要求一个真实集成终端打印机配置，具有完整单对象物料清单；纸张另计。独立打印机配置不是本流：数据集完整前须有独立具名打印机卡协议及真实排除打印机的终端身份，保持来源阶段守恒，不得记成另一个集成终端等效计数。 适用固定规则 `asset_method`.

- 选定流: 含集成热敏小票打印机的完整收银终端
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_checkout_terminal/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整本地网络路由器 (`router`)

实际本地用户端设备及专用电源适配器；电信供应方远端资本不是本对象。 适用固定规则 `asset_method`.

- 选定流: 完整本地网络路由器
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_router/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整安防摄像机 (`security_camera`)

实际摄像机及集成支架，排除录像机及远端采集生产服务；多个通道仍只有一条实体设备时间线。 适用固定规则 `asset_method`.

- 选定流: 完整安防摄像机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_security_camera/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 含已装存储盘的完整安防录像机 (`security_recorder`)

实际录像机及已装存储介质；远端存储服务排除这个相同的本地对象。 适用固定规则 `asset_method`.

- 选定流: 含已装存储盘的完整安防录像机
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_security_recorder/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整干扫扫帚 (`broom`)

实际可重复使用扫帚的本体、手柄及所附刷毛；隐含来源与真实清洁任务资源分离。 适用固定规则 `asset_method`.

- 选定流: 完整干扫扫帚
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_broom/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整可重复使用簸箕 (`dustpan`)

实际用于收集碎屑的簸箕对象，排除最终碎屑和一次性载体。 适用固定规则 `asset_method`.

- 选定流: 完整可重复使用簸箕
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_dustpan/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整常规接收平台秤 (`receiving_scale`)

实际平台秤及集成显示器；扣除皮重不得抹去该设备生命周期。 适用固定规则 `asset_method`.

- 选定流: 完整常规接收平台秤
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_receiving_scale/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整常规电力区间计量表 (`electricity_meter`)

实际集成电表记录器时钟及原配测量传感器作为一个完整对象；仅用于独立研究的仪器按单独用途规则处理。 适用固定规则 `asset_method`.

- 选定流: 完整常规电力区间计量表
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_electricity_meter/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整常规干包装精密天平 (`packaging_balance`)

对实际小物料量具有合格量程分辨率的实际完整精密天平；不是名义铺板质量换算。 适用固定规则 `asset_method`.

- 选定流: 完整常规干包装精密天平
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_packaging_balance/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整可重复使用干包装称量盘 (`weighing_tray`)

实际有身份的完整盘体物料清单，用于独立实测容器皮重；不得错认成被弃原包装。 适用固定规则 `asset_method`.

- 选定流: 完整可重复使用干包装称量盘
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_weighing_tray/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整常规尺寸量尺 (`dimension_tape`)

实际用于批次身份核对的卷尺及外壳；制造商名义几何尺寸不是现场读数。 适用固定规则 `asset_method`.

- 选定流: 完整常规尺寸量尺
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_dimension_tape/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 完整可重复使用铺板搬运木托盘 (`reusable_pallet`)

实际 pallet_ID 及完整托体、紧固件物料清单；原始托包块数不证明托盘数量、复用情况或材料量。 适用固定规则 `asset_method`.

- 选定流: 完整可重复使用铺板搬运木托盘
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_reusable_pallet/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_assets`
- 来源:

###### 铺板载荷用聚丙烯捆扎带 (`pp_strap`)

实际来源可识别的聚丙烯捆扎带；仅在完整制造向量明确包含时纳入所附封扣；不得猜测聚合物身份。 适用固定规则 `material_method`.

- 选定流: 铺板载荷用聚丙烯捆扎带
- 流属性/单位: 质量 / kg
- 数量规则: G_pp_strap/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_materials`
- 来源:

###### 铺板载荷用低密度聚乙烯拉伸膜 (`ldpe_film`)

具有供应方批次证据的实际低密度聚乙烯膜配方和状态，不是不特指塑料包装选择器。 适用固定规则 `material_method`.

- 选定流: 铺板载荷用低密度聚乙烯拉伸膜
- 流属性/单位: 质量 / kg
- 数量规则: G_ldpe_film/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_materials`
- 来源:

###### 完整原始热敏小票纸卷 (`thermal_paper`)

一个真实完整原始热敏纸卷，含完整涂层纸芯原厂外包物料清单；实际原始纸卷身份及原生计数分母与实测可用纸kg分离。 适用固定规则 `material_method`.

- 选定流: 完整原始热敏小票纸卷
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_receipt_roll_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_materials`
- 来源:

###### 外部端点互联网连接服务 (`network_connection`)

以实际原始连接小时和完整供应方边界计量；仅凭准确来源阶段证据排除本地用户端设备及本地用电。 适用固定规则 `service_method`.

- 选定流: 外部端点互联网连接服务
- 流属性/单位: 服务活动 / h
- 数量规则: q_network_connection_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 支付授权尝试服务 (`payment_authorization`)

一项由供应方独立记录的真实授权尝试，包括成功、拒绝与超时。其原生计数按payment_method采用尝试前冻结的真实商业购物篮行身份，独立于执行时间和结果；实际执行及真实消耗非处理资源分别采用阶段驱动量。 适用固定规则 `payment_method`.

- 选定流: 支付授权尝试服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_payment_authorization_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 原始零售管理请求服务 (`administration_job`)

自首次申请或真实资源预留起的一项独立发出的原始管理请求；子重试仍是该原始请求的阶段。 适用固定规则 `service_method`.

- 选定流: 原始零售管理请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_administration_job_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 原始常规铺板检验请求服务 (`qa_job`)

一项实际原始检验请求，包含失败、取消和破坏性阶段；实物样品去向仍关联原始 slab_ID。 适用固定规则 `service_method`.

- 选定流: 原始常规铺板检验请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_qa_job_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 预留干式清洁表面服务 (`cleaning_reservation`)

原始预约时真实正值的干扫表面预留面积；实际作业面积与完成面积是独立结果。中止准备及未作业但实际消耗的资源仍保留。 适用固定规则 `service_method`.

- 选定流: 预留干式清洁表面服务
- 流属性/单位: 面积 / m2
- 数量规则: q_cleaning_reservation_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 一项实际现场班次的员工卫生设施使用场合 (`sanitary_shift`)

一名具名员工从实际班次开始至结束的卫生设施使用场合，具有预先冻结的全部用途时间格；不得把整个场合复制给每个SKU。 适用固定规则 `service_method`.

- 选定流: 一项实际现场班次的员工卫生设施使用场合
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_sanitary_shift_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 安防帧生产服务 (`security_capture`)

以供应方原生帧单位计量的实际唯一 frame_ID 数量；摄像机设备小时和后续存储另列。 适用固定规则 `service_method`.

- 选定流: 安防帧生产服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: q_security_capture_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 远端安防存储预留容量可用服务 (`security_storage_reserved`)

在真实消耗非处理区间独立实测的预留存储容量字节小时，含全空数据期间；不得为空来源虚构已存字节。 适用固定规则 `service_method`.

- 选定流: 远端安防存储预留容量可用服务
- 流属性/单位: 服务活动 / GB*h
- 数量规则: q_security_storage_reserved_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 远端安防数据保留服务 (`security_storage`)

实际保留采集数据的十进制千兆字节小时，并单列空闲容量来源；不是帧生产数量或第二台本地录像机。 适用固定规则 `service_method`.

- 选定流: 远端安防数据保留服务
- 流属性/单位: 服务活动 / GB*h
- 数量规则: q_security_storage_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_services`
- 来源:

###### 载货道路货运活动 (`loaded_transport`)

未被其他来源包含的零售、逆向、失败及废物路段实际载荷距离活动；F原件入场 I 先单独进行来源路由，再作相同的标量展开。 适用固定规则 `transport_method`.

- 选定流: 载货道路货运活动
- 流属性/单位: 运输活动 / t*km
- 数量规则: q_loaded_transport_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_transport`
- 来源:

###### 空驶道路车辆活动 (`empty_transport`)

真实空驶路段距离；零货物不表示零车辆活动。 适用固定规则 `transport_method`.

- 选定流: 空驶道路车辆活动
- 流属性/单位: 运输活动 / vehicle*km
- 数量规则: q_empty_transport_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_transport`
- 来源:

###### 动力开启静止道路车辆活动 (`idle_transport`)

车辆实际保持动力的静止时间；零距离不得抹去已消耗资源。 适用固定规则 `transport_method`.

- 选定流: 动力开启静止道路车辆活动
- 流属性/单位: 运输活动 / vehicle*h
- 数量规则: q_idle_transport_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_transport`
- 来源:

###### 未完成处理阶段的实际废物搬运员工服务 (`partial_waste_handling`)

实测已接收、拒收、退回或部分处理载体的实际员工搬运时间；不是完整处理成功因子。其他实际部分设备及运输阶段按对应来源方法纳入。 适用固定规则 `waste_method`.

- 选定流: 未完成处理阶段的实际废物搬运员工服务
- 流属性/单位: 服务活动 / person*h
- 数量规则: q_partial_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

###### 混凝土废物部分阶段设备可用服务 (`partial_concrete_equipment`)

一个真实载体类别处理设备实体时间线，实际执行和真实消耗非处理区间互斥；单纯预约不是执行或资源量。 适用固定规则 `waste_method`.

- 选定流: 混凝土废物部分阶段设备可用服务
- 流属性/单位: 服务活动 / device*h
- 数量规则: q_partial_concrete_equipment_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

###### 包装废物部分阶段设备可用服务 (`partial_packing_equipment`)

一个真实载体类别处理设备实体时间线，实际执行和真实消耗非处理区间互斥；单纯预约不是执行或资源量。 适用固定规则 `waste_method`.

- 选定流: 包装废物部分阶段设备可用服务
- 流属性/单位: 服务活动 / device*h
- 数量规则: q_partial_packing_equipment_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

#### 输出

##### 产品流

###### 无涂层混凝土铺板的专营店单块自提零售服务 (`retail_service`)

一项服务对应一块有唯一身份的完整铺板在零售商搬运并装至约定顾客自提交付边界后最终有效的验收；不是一张发票、一个托包或一平方米。 适用固定规则 `service_count`.

- 选定流: 无涂层混凝土铺板的专营店单块自提零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: method_formula
- 采集协议: `cp_goods`
- 来源: `marshalls-standard`; `jewson-fklag002`

##### 废物流

###### 被丢弃混凝土铺板材料废物载体 (`broken_slab_waste`)

实际直接称量外运被丢弃混凝土板材料，保留原件部分状态身份及接收方实际接纳的完整或破碎状态。碎片产品隔离保管不自动成为废物，不得从废物kg推完整参考板计数，不得重复排放其中水泥。 适用固定规则 `waste_method`.

- 选定流: 被丢弃混凝土铺板材料废物载体
- 流属性/单位: 质量 / kg
- 数量规则: D_concrete_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

###### 聚丙烯带、低密度聚乙烯膜及完整热敏纸卷残余物的混合废物载体 (`mixed_packing_waste`)

仅适用于真实同状态混合载体，含真正丢弃的涂层纸裁片及实际位于本载体的同原卷纸芯外包，接收方须书面接纳全部实际组分及完整处理边界；交付顾客的小票纸不是现场废物。单独派出的组分不得再属于本载体。可重复使用托盘最终阶段保留在资产历史内。 适用固定规则 `waste_method`.

- 选定流: 聚丙烯带、低密度聚乙烯膜及完整热敏纸卷残余物的混合废物载体
- 流属性/单位: 质量 / kg
- 数量规则: D_packing_h/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: `cp_waste`
- 来源:

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_shared | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 优先直接测量细分。对真实存在且尚未分配的共享来源q_shared及固定匹配的实测全部受益者驱动量d_h，q_h=q_direct_h+q_shared*d_h/sum_all(d)；保留失败、关闭、空闲和未使用预留。已证明仅直接归属的来源使用q_h=q_direct_h，不求未定义0/0。正共享来源须有完整正有限分母。来源、托运、原始用途和最终责任者是不同层级；已证明完成某范围归属时，从该范围的实际已分配数量出发，仅跳过有证据的已应用层。不得因变量带目标标签而从全来源数量中省掉系数。 | ghg-product-2011 |
| asset_method | counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet | 每个资产a固定为一个有唯一真实身份的完整实体对象，原生数量1，具有匹配原始制造D_a、完整物料清单及互斥来源阶段。V_a是恢复后的制造安装、各真实维护更换、入场及最终阶段之和，每阶段用自己的原生单位和D；排除已计量运行或已在核实包内的阶段。建筑与堆场暴露e_a_h采用固定测绘的实际服务水平净并集m2*h（真实顶点和孔洞、不重叠区域时间）；货架采用各层实际服务净搁板面m2*h，保持相同完整原始几何；其他对象均采用实体设备h，真实UTC秒仅除3600一次，在每条时间线上分给全部直接或因果预留受益者，不得累加并发通道小时。纳入真实未用和失败预留及空闲可用。预计全寿命L_a须用完全相同单位和几何，不得短于已观察累计暴露。f_a_h=e_a_h/L_a；A_a=sum_a(f_a_h)是物理等效数量，原始环境贡献为sum_a(f_a_h*V_a)。修正须以原始Q、对象身份数量原生D及修正预计L，对每个原始历史池以f_new*V_new-f_old*V_old替换分子；不得重启制造或在中期将全历史归一为1。仅真实最终退役才使用f_final_h=e_actual_h/sum_all_history(e_actual)并替换全部旧分配；未解释残差保持调查中和不完整。完整对象最终载体和资产运输在Q前仅接收此比例一次，不得全部归于退役批次。建筑堆场最终实物载体是实测混合或分选状态的真实拆除碎料，须有签署接收组分范围及原生kg证据，不是在接收方的完整建筑。完整生命周期向量保留各实际最终载体阶段及来源守恒，不得虚构完整建筑废物量。 |  |
| material_method | pp_strap; ldpe_film; thermal_paper | 每个同质原始材料来源s实测出厂或接收边界匹配状态的完整来源质量m0_s、真实组分涂层物料清单及独立供应方D_s。不得用目录密度、定量或20块托包推算真实数量。制造及独立入场各用自身原生D恢复V_s。冻结首次使用取出部分portion_ID及受益者分配：q_event_h=q_direct_h+q_shared*d_h/sum_all(d)。聚丙烯带和低密度聚乙烯膜的原始整托用量，按首次打开托盘时全部原始铺板受益者真实预留的铺板支撑占地m2分配，有实际测量占地预留图和正分母；专属部分直接归属。热敏纸采用包含失败行的真实不重叠行矩形，以及行外空白裁切面积、实测均匀性或分段质量，按实测行面积及原始责任者在原始任务内分配；不得向每个SKU计整张共享小票。G_s_h是首次使用分配kg加按真实预留存放占地时间分配的互斥使用前物理损失，这些原始部分不得重叠。环境来源贡献仅为G_s_h/m0_s*V_s一次。维持原始来源质量平衡：累计最终来源导出量加当前互斥未用、已用附着、待处理、复用来源kg；有符号残差=已观察入账参考kg-m0_s，正为多记，负为少记。G是累计责任而非物理库存平衡。复用不新增制造；原始基线修正须一并替换m0、V、D、G及全部历史。热敏纸每个完整原始卷固定为实际数量1，具有完整真实涂层纸芯原厂外包物料清单、供应方原生纸卷计数D，先恢复完整V_roll再乘责任比。m0_paper是排除纸芯外包后独立实测涂层纸净kg，G_paper_h是已归属首次使用及使用前损失纸kg。A_receipt_roll_h=sum_roll(G_paper_h/m0_paper)为原始纸卷等效计数，向量为sum_roll(G_paper_h/m0_paper*V_roll)；不得另设纸芯外包制造输入重复所含阶段。纸来源实物守恒仅使用涂层纸kg；纸芯外包有独立original_ID期初期末计数和实测kg、累计导出及真实状态转移，不得加入纸G/m0。纸芯外包实物库存去向保留自身真实ID记录，仅在有实际纸板塑料组分书面接纳证据时纳入混合废物载体。可重复使用托盘另列。全部原始包装来源范围原生D物料须匹配；已含纸箱不得再加cartonB/n。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | retail_service; failed_original_slab | 原始铺板保管与验收账 | pool_h; branch_ID; retail_channel_proof; lot_ID; slab_ID; manufacturer_code; manufacturing_site; manufacturing_route; concrete_recipe_ID; aggregate_cement_admixture_evidence; non_fibre_uncoated_natural_proof; actual_edge_surface_proof; finish_confirmation; slab_complete_BOM; supplier_package_BOM; actual_pack_count; actual_length_mm; actual_width_mm; actual_thickness_mm; sampling_frame_ID; ordered_slab_ID_frame; random_seed; requested_sample_count; sample_plan_version; event_ID; event_class; event_UTC; actual_recipient; acceptance_validity; revocation_reason; financial_only_flag; S_F_T_O; Opening_whole; R_whole; IN_whole; CR_whole; H_whole; Tmove_whole; OUT_whole; C_whole; B_break; M_whole; observed_close_whole; whole_custody_before; whole_custody_after; actual_fragmentation_UTC; parent_child_portion_map; descendant_state; descendant_opening_kg; descendant_receipt_kg; CR_desc_kg; descendant_handover_kg; descendant_discard_transfer_kg; descendant_close_kg; descendant_confirmed_missing_kg; whole_population_exit_to_material_kg; descendant_IN_kg; descendant_OUT_kg; descendant_state_change_kg; descendant_sample_exit_kg; portion_ID; parent_ID; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; start_UTC; end_UTC; event_free_proof; calibration_ID; sample_ID; sample_exit_kg; sample_fate; B_W_o; D_W_o; W_stage_scope; inbound_source_ID; continuing_owner_proof; return_closure; original_source_ID; source_stage_ID; n_j; D_j; B_j; x_j; raw_normalized_mode; actual_extent; provider_unit; exchange_property_unit; source_version; applied_layer_proof; owner_pool_version; source_conservation | 在供应方出厂及分店每次接收边界，仅单独点数实际未分开的原始完整铺板，并记录原始包装；每次部分碎片退回、现场破碎及真实报废均按custody_mass固定完整人口转移及独立子部分状态kg账处理，不把碎片计为完整板。取得供应方对实际批次签署的配方、骨料水泥外加剂和制造养护路线声明，以及无涂层非纤维结构及实际颜色/边缘几何证明。按注明日期厂商确认检查全部标记和真实表面；用经校准量尺测真实尺寸，用经校准平台秤和独立实称真实容器取得毛皮净重。以UTC、分店批次责任者原池版本记录每次真实移动，并单独记录无移动的验收责任更正。逐块检查实际接收铺板的身份表面状态。任何真实验收前破坏性QA请求须在选样前固定实际样本数及技术方法验收范围；冻结同质原始ID框，以记录的随机种子和排序框等概率不放回抽取唯一ID。逐样本记录真实消耗及守恒去向；一件牺牲原件仅成为F一次且无有效服务。不得由样本估成每原件准确质量。铺板毛皮重使用具名reusable_pallet容器；小包装毛皮重使用具名weighing_tray和量程合格packaging_balance；两种容器生命周期仍纳入。独立点数期末保管及无事件同一保留部分端点重量，记录真实缺口与不确定性。 service_count；goods_source；custody_mass；原始计数与kg独立，最终仅除Q一次 | Item(s)原件事件及自身原生供应方D；kg毛皮净重及部分；mm尺寸；UTC秒；各来源向量属性单位 | 每次接收、移动、状态更正与QA事件；池期初期末及每个无事件部分区间独立测量 | 完整接收池以及覆盖滞后退回的原始历史，全部失败及零成交批次 | 准确供应方出厂边界与实际专营零售分店自提交付边界 | 每参考流 | 批次物料清单表面确认、零售交易分店证据；时钟秤量尺校准、签署接收验收和独立实物点数 |
| cp_energy | retail | store_electricity | 电路区间计量 | circuit_ID; interval_ID; start_UTC; end_UTC; register_start_kWh; register_end_kWh; reset_replacement; meter_mode; parent_circuit_scope; submeter_kWh; mean_W; delta_seconds; source_stage_ID; device_ID; q_direct_h; q_shared; d_h; all_d; served_vertices; served_voids; zone_time_map; reserved_device_seconds; all_reserved_device_seconds; idle_failure_records; logger_cadence_s; gap_start_UTC; gap_end_UTC; response_qualification; measurement_uncertainty; meter_calibration; clock_calibration; study_purpose_boundary; original_source_ID; n_j; D_j; B_j; x_j; raw_normalized_mode; actual_extent; provider_unit; exchange_property_unit; source_version; applied_layer_proof; owner_pool_version; source_conservation | 采用实际经校准表读数或响应合格的平均W记录器，保留电路层级、起止复位更换及独立时钟区间。预先绘制实际服务几何与直接及剩余共享设备预留图；覆盖占用、空闲、关闭全部期间，不作未验证缺口插值。测定相关响应、采样节奏和不确定性。 electricity_method；direct_shared；source_restore；complete_once | kWh；W；s；m2*s；device*s；比例；MJ；来源原生D及向量交换单位 | 每个表读边界及连续响应合格已配置记录节奏，含事件边界 | 全部原始来源区间，含关闭、空闲、失败和维护 | 准确实际分店电路及设备来源排除范围 | 每参考流 | 电表记录器时钟证书、电路所含范围证明、几何测绘及全区间对账 |
| cp_assets | retail | counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet | 完整对象资产全寿命持续账 | asset_ID; asset_model; actual_object_count; actual_complete_BOM; object_state; source_ID; stage_ID; stage_scope; n_j; D_j; B_j; x_j; raw_normalized_mode; provider_unit; exchange_property_unit; source_version; actual_extent; applied_layer_proof; owner_pool_version; e_a_h; L_a; old_e; new_e; old_L; new_L; old_V; new_V; original_Q; z_ext; D_ext; all_history_exposure; lifetime_basis_record; final_retirement_proof; geometry_vertices; geometry_voids; shelf_level_geometry; disjoint_zone_time; device_start_UTC; device_end_UTC; direct_device_seconds; all_reserved_device_seconds; actual_terminal_carrier_kg; removed_part_ID; maintenance_event_ID; calibration_ID; source_conservation; original_source_ID; source_stage_ID | 识别每个真实完整资产型号物料清单及原始数量1；取得真实供应方原生来源D/B阶段边界，不仅用发票。以实测顶点孔洞测绘固定建筑堆场货架几何。观察单实体对象时间线和全部受益者、直接归属及真实预留秒、实际维护更换最终净载体、校准时钟证据。以匹配单位设置有证据预计全寿命L，保留直至真实退役每项历史分子版本Q及修正。最终净称量不得再扣已移除零件；直接净重与组件重构互斥。 asset_method；source_restore；direct_shared；complete_once；Q前准确来源守恒 | Item(s)完整原件及原生D；m2*h建筑堆场货架；device*h；kg最终载体；阶段原生单位；各向量交换属性单位 | 购入及每次实际使用预留维护物料寿命状态变化；每期间和最终退役 | 实际对象全生命周期及全部历史受益者，含使用前空闲失败 | 实际分店实体资产及对应来源供应方维护最终场址 | 每参考流 | 真实对象物料来源原生参考、测绘校准、完整时间线、预计L依据及全历史替换审计 |
| cp_materials | retail | pp_strap; ldpe_film; thermal_paper | 原始材料来源及首次使用部分账 | source_s; original_roll_ID; roll_count; roll_native_D; m0_paper; core_wrapper_state_fate; core_wrapper_original_ID; core_wrapper_opening_count; core_wrapper_close_count; core_wrapper_initial_kg; core_wrapper_close_kg; core_wrapper_cumulative_export_kg; core_wrapper_event_ID; material_identity; lot_ID; composition_BOM; m0_s; D_s; B_j; n_j; D_j; provider_unit; source_version; source_stage_ID; applied_layer_proof; portion_ID; first_use_event_ID; q_direct_h; q_shared; d_h; all_d; actual_reserved_support_m2; all_reserved_support_m2; opening_pallet_event; receipt_job_ID; line_rectangle_ID; line_length_mm; line_width_mm; blank_cut_vertices; line_area; outside_blank_cut_area; measured_segment_mass; uniformity_qualification; source_export_kg; unused_kg; used_attached_kg; held_kg; reused_kg; preuse_loss_kg; reserved_storage_m2_s; all_reserved_storage_m2_s; source_balance; container_core_BOM; container_core_source_scope; gross_kg; tare_kg; scale_calibration; dimension_calibration; original_source_ID; x_j; raw_normalized_mode; actual_extent; exchange_property_unit; owner_pool_version; source_conservation | 保留实际供应方聚合物涂层完整物料证据、实测原始来源kg、真实阶段原生D向量证据、毛皮重校准和独立期末。首次打开使用时把每个真实原始部分对应不重叠铺板支撑或小票行几何及全部真实预留受益者；以量程合格packaging_balance和独立实称weighing_tray测实际尺寸及来源特定分段质量均匀性，扣皮重不得抹去盘生命周期。持续追踪未用附着复用导出待处理和使用前损失部分，不默认目录密度定量。 material_method；source_restore；complete_once；G责任与来源实物库存分离 | kg来源及部分；m2支撑与行面积；m2*s存放暴露；Item(s)原始纸卷容器纸芯；供应方原生D；向量单位 | 每个原始接收、首次使用打开、状态转移、导出损失及独立期末 | 完整原始来源历史，含首次使用、失败小票行、未用裁片及共享原托包 | 供应方来源边界及全部实际分店原始来源受益者 | 每参考流 | 材料状态物料证据、首次使用图、经校准质量几何、含有符号残差的来源闭合及实际接收方 |
| cp_services | retail | network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage | 原生来源、原始任务及实际资源阶段账 | service_k; original_source_ID; original_parent_ID; request_ID; first_application_UTC; first_resource_reservation_UTC; source_stage_ID; stage_purpose; actual_consumed_resource; native_n; native_D; provider_unit; B_j; x_j; raw_normalized_mode; source_extent; source_version; all_owner_original_count; direct_owner_count_map; shared_original_count; q_direct_h; q_shared; d_h; all_d; B_all; B_unassigned; B_exact_h; all_B_exact; exact_owner_pool_version; applied_layer_proof; connection_start_UTC; connection_end_UTC; reserved_endpoint_seconds; all_reserved_endpoint_seconds; attempt_ID; n_attempt_p; attempt_submission_UTC; basket_ID; basket_line_ID; frozen_basket_line_set; frozen_line_owner_map; basket_freeze_UTC; basket_freeze_version; M_p; m_p_h; D_attempt; provider_original_attempt_population; commercial_or_support_purpose; payment_reserved_channel_capacity_s; all_payment_reserved_channel_capacity_s; payment_execution_extent; payment_nonprocessing_extent; line_ID; processing_seconds; all_processing_seconds; job_reserved_seconds; all_job_reserved_seconds; reserved_clean_m2; direct_reserved_m2; shared_reserved_m2; target_reserved_m2; all_reserved_m2; worked_m2; completed_m2; clean_surface_vertices; staff_ID; shift_start_UTC; shift_end_UTC; D_shift; purpose_clock_cells; target_reserved_seconds; all_purpose_seconds; frame_ID; frame_count; capture_extent; capture_native_D; FOV_vertices; FOV_zone_time_map; all_FOV_map; capture_owner_map; bytes; storage_start_UTC; storage_end_UTC; byte_unit; idle_reserved_capacity_bytes; idle_interval_seconds; idle_native_capacity_GB_h_D; idle_reserved_capacity_seconds; all_idle_reserved_capacity_seconds; headcount; stage_seconds; scope_BOM_contract; transport_source_refs; treatment_source_refs; asset_source_refs; local_overlap_proof; clock_calibration; source_conservation; absence_proof; n_j; D_j; actual_extent; exchange_property_unit; owner_pool_version | 取得真实完整签署原生合同来源记录与来源时钟，覆盖首次请求预留到每个子执行中止空闲阶段，独立检查完整全部责任者原生D和原始n/B单位。每次支付提交前保留真实冻结商业购物篮行身份责任计数图及独立供应方尝试计数范围；原生计数按payment_method，不按执行时钟。单独测真实执行处理时钟和已消耗非处理预留通道容量秒。结果分配前测真实端点预留、任务内处理时钟、预留清洁表面顶点及班次全部用途时间格。采集唯一frame_ID时间视场，并另取保留字节时间、真实字节约定及空闲预留容量记录。以来源范围池版本已应用层级证据划分JOB未分配与准确FINAL_OWNER资源，独立完整来源对账。纳入现场常规接收检验资源；独立规划方法研究须有单独预先用途时间证据，不得按负担重新标记。 service_method；job_source；source_restore；direct_shared；complete_once；原生标量不是向量 | 原生h连接；Item(s)真实尝试原始请求班次帧；原始商业行计数及原生尝试D；预留通道容量*s；m2原始清洁预留；person*h实际员工；bytes及s换GB*h；来源原生D及各向量单位；因果驱动秒m2比例 | 每个原始子阶段来源事件及不重叠来源时钟区间；采集存储节奏及全部实际空闲区间 | 完整原始服务来源及全部直接共享失败未用受益者，含原期间、保留期及滞后修正 | 实际分店本地来源及独立证实的远端供应方原生范围 | 每参考流 | 原始合同来源记录、时钟校准及已配置缺口响应证据、完整来源原生D和资源守恒、本地远端互斥阶段证据 |
| cp_transport | retail | loaded_transport; empty_transport; idle_transport | 模式特定原始路线与来源层级账 | source_ID; source_leg_ID; mode; vehicle_ID; technical_allowable_payload; provider_payload_definition; provider_payload_included_objects; provider_payload_excluded_carried_objects; payload_measurement_mode; consignment_gross_kg; external_weighing_holder_ID; external_weighing_holder_tare_kg; whole_carried_consignment_kg; carried_component_ID; carried_component_state; carried_component_kg; loaded_vehicle_gross_kg; operating_tare_kg; operating_tare_vehicle_configuration_ID; loaded_vehicle_configuration_ID; tare_weigh_UTC; loaded_weigh_UTC; noncargo_component_ID; noncargo_state_change_record; noncargo_loaded_minus_tare_delta_kg; whole_carried_vehicle_kg; all_consignment_carried_kg; source_native_payload_kg; distance_km; full_loaded_payload_reconciliation; net_cargo_bay_vertices; actual_binding_basis; capacity_proof; predeparture_reservation_ID; reserved_capacity; unused_failed_reservations; consignment_ID; event_ID; original_purpose_ID; owner_pool_version; scope_level; actual_assigned_extent; applied_layer_proof; native_payload_kg; empty_distance_km; idle_start_UTC; idle_end_UTC; stationary_seconds; mode_matching_driver_maps; all_mode_driver_maps; native_n; D_mode; B_mode; provider_unit; source_stage_scope; contained_source_ID; original_slab_ID; F_selection; calibration_ID; route_proof; full_source_conservation; original_source_ID; source_stage_ID; n_j; D_j; B_j; x_j; raw_normalized_mode; actual_extent; exchange_property_unit; source_version; source_conservation | 以路线时间车辆读数观察真实载货空驶路段及动力开启静止区间，执行payload_measurement规定的供应方纳入货物状态及互斥CONSIGNMENT_SCALE不随载外部托具扣皮或VEHICLE_DIFFERENCE匹配运行皮重非货物差量模式，独立测完整货物组件质量及全部载货闭合，并经校准测可用货舱预留。启程前冻结全部真实受益者因果行程预留，逐来源托运事件原始责任层记录匹配模式驱动量、实际已分配量及供应方原生单位D/B。展开前解决原始入场资产材料任务处理与未包含零售责任；已含包阶段仅保留QA。 transport_method；goods_source；source_restore；direct_shared；complete_once | kg毛重外部托具运行皮重非货物差量组件原生载荷；kg除1000换t；km；s除3600换h；t*km载货；vehicle*km空驶；vehicle*h静止；空驶驱动kg*km或m3*km；静止驱动kg*h或m3*h；各自供应方D及向量单位 | 每个真实路段、启程预留、载荷变化及动力开启静止区间 | 全部完整真实来源路线，含失败逆向空驶等待及全部原始责任者 | 供应方出厂至分店接收、真实零售逆向废物路线及准确来源所属服务场址 | 每参考流 | 签署供应方原生载荷纳入状态基准、原始互斥称量扣皮模式、完整载货组件与车辆状态对账；车辆容量几何路线计量、启程前完整预留及逐层驱动闭合、准确已含阶段证据 |
| cp_waste | retail | broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 载体派出、独立接收方及实际处理阶段账 | carrier_ID; portion_ID; original_ID; constituent_state_BOM; receiver_ID; signed_acceptance; consignment_ID; event_ID; scope_level; actual_assigned_extent; applied_layer_proof; opening_carrier_kg; gross_dispatch_kg; tare_dispatch_kg; original_dispatch_net_kg; D_carrier_h; gross_receiver_kg; tare_receiver_kg; receiver_net_mode; receiver_intake_R; original_preintake_portion_kg; completed_unique_U; all_completed_U; treatment_completion_proof; B_treat; D_treat; provider_unit; source_stage_scope; partial_stage_ID; partial_parent_child_map; partial_event_ID; partial_event_kind; partial_event_UTC; partial_mass_mode; constant_mass_proof; m_constant_kg; mass_observation_ID; mass_observation_UTC; mass_gross_kg; mass_holder_tare_kg; mass_net_kg; mass_sample_cadence_s; mass_response_qualification; mass_response_lag_s; mass_clock_calibration; mass_measurement_uncertainty; interpolation_qualification; full_observed_time_coverage; gap_start_UTC; gap_end_UTC; all_theta; physical_device_ID; device_interval_seconds; reserved_holding_kg_s; all_reserved_holding_kg_s; native_n; native_D; B_j; x_j; raw_normalized_mode; headcount; stage_seconds; residence_start_UTC; residence_end_UTC; returned_kg; held_kg; confirmed_missing_kg; observed_close_kg; generation_kg; sample_exit_kg; same_portion_state_change; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; start_UTC; end_UTC; event_free_proof; source_owner_map; all_source_owner_map; calibration_ID; transport_source_refs; asset_source_refs; source_conservation; original_source_ID; source_stage_ID; n_j; D_j; actual_extent; exchange_property_unit; source_version; owner_pool_version | 在派出边界称真实托运毛重减独立实测真实容器皮重，并在接收方处理前接收边界独立称量；original_dispatch_net_kg=gross_dispatch_kg-tare_dispatch_kg，receiver_intake_R=gross_receiver_kg-tare_receiver_kg。真实已扣皮的经校准接收方记录作为互斥receiver_net_mode，保留准确原始范围，不再扣第二次皮重。本地混凝土碎块称量用具名reusable_pallet，小包装用具名weighing_tray/packaging_balance；每个实际供应方所有的收集容器须在对应运输处理来源内有完整资产来源原生D和生命周期证据，再应用剩余责任份额，不得虚构已含料箱。保留载体部分事件尝试ID、真实组分状态和签署接收范围。核实真正完成的唯一原始处理前部分，测实际部分员工时钟人数及各保留部分停留时间。实际部分质量时间须取得partial_mass_time固定的完整来源关联逐部分毛皮净重时间观察、事件分合谱系、合格响应节奏及缺口边界，一次接收kg不是全停留驱动量。保留全部退回待处理丢失材料状态样本记录；比较独立期末质量，不反算期末。匹配完整部分运输资产来源阶段及原生D/B，不重复载体所含组分交换。 waste_method；custody_mass；source_restore；direct_shared；complete_once | kg派出D接收R唯一完成处理前U退回待处理丢失样本；person*h部分员工；device*h实体设备；kg*s积分当前质量占用及独立预留容纳；kg质量观察及UTC秒节奏滞后；来源原生D及向量单位 | 每次实际派出接收尝试状态转移完成退回及独立期末；质量观察按合格已配置节奏及每次进出分合事件边界 | 全部原始载体部分历史直至真实最终去向，含失败部分阶段 | 实际分店废物边界、每个真实接收处理退回边界及来源所属阶段 | 每参考流 | 独立经校准秤时钟、签署组分接纳完整阶段记录、唯一U证据及完整来源保管对账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service | 预先按分店、实际批次规格、接收期间和退回结案规则固定同质池h。Q为在约定自提交付边界最终有效合格验收的不同原始slab_ID数量；仅退款或折扣不撤销验收。真实验收撤销即从Q移除该原件，即使没有实物退回，也须在原始池修正分子与去向。重复交付是不同真实事件，但每原件最多一项最终服务。保留失败及零成交批次及全部真实资源；Q=0不得归一化，不得删掉或改为1。 | slab_ID; pool_h; acceptance_validity; event_ID; event_class; event_UTC; revocation_reason; financial_only_flag; return_closure | Q及原始池服务修正 |  |
| goods_source | failed_original_slab; loaded_transport; empty_transport; idle_transport | 每个原始铺板o采用当前互斥S/F/T/O，分别为成功有效服务、真实零售失败责任、有证据的供应方或其他系统持续责任、未解决开放责任。隔离或退回本身不是F；被外部留存但未验收的板须有真实最终接收者、状态和责任，不能自动变为废物。供应方退回T须有持续W/I责任证据。N_F为原始F slab_ID数。以实际原始铺板计数恢复裸板W_o=1*B_W_o/D_W_o；按transport_method完成匹配模式的来源、托运和原板分配后，独立原始入场I_o=sum_j(n_j*B_j/D_j)。仅一次选择sum_F(W_o+I_o)；实际N_F>0时，failed_original_slab卡的N_F/Q承接匹配W_F/N_F，I_F由匹配运输来源活动承接。穷尽证据证明N_F=0时省略W_F/N_F，不求0/0。不得再次给已选择W_F或I_F乘N_F。裸板S的W/I仅进入披露的GOODS。O仍不完整，T不得抹去资源。无移动状态更正替换状态，不创建事件。 | slab_ID; S_F_T_O; B_W_o; D_W_o; W_stage_scope; inbound_source_ID; continuing_owner_proof; F_selection; source_restore; transport_method | N_F；W_F；I_F及匹配原生运输标量 |  |
| custody_mass | retail_service; failed_original_slab; broken_slab_waste | 计数人口仅为实际零售商产品保管中物理未分开的原始完整slab_ID，不依验收等级而变；真实丢弃转废物对象即使仍完整留在现场也不属于该产品人口，也不是只要某parent还有任何碎片在场就计数。质量拒收隔离可使完整对象留在此人口而没有有效服务Q。Opening_whole及observed_close_whole须独立实地点数完整对象。完整进入R_whole/IN_whole/CR_whole按唯一(original_ID,event_ID)的实际保管0→1转移计数；完整H_whole/Tmove_whole/OUT_whole按实际1→0实物移出计数。仅碎片或部分的顾客退回按真实产品隔离废物状态记CR_desc_kg，对CR_whole及Q加0。真实完整退回板可重新进入数量1，与验收有效性分开。真实现场完整转破碎B_break是一次1→0完整计数事件，须有实测parent至child部分谱系；碎片不得因同放重拼而回到完整人口。C_whole仅对仍在完整人口的完整对象实际报废转入待处理kg账计一次。若B_break已移除原件，后续子部分丢弃的C_whole为0；若完整报废在破碎前，C_whole仅一次，后续废物破碎仅记kg谱系。实际事件时间顺序须证明这些互斥分支。已完整交付外部的板不得因后来无移动F状态报废再扣，后续碎片退回不得反转原完整移出。M_whole仅是此前实际在完整人口中的对象被确认丢失；子部分确认丢失kg另记。预测完整期末=Opening_whole+R_whole+IN_whole+CR_whole-H_whole-Tmove_whole-OUT_whole-C_whole-B_break-M_whole；有符号完整残差=observed_close_whole-predicted_whole_close。内部完整事件配对在汇总中抵消。验收撤销状态财务更正不创建保管移动；Q与S/F/T/O始终分开。OUT_whole包含真实完整对象其他用途QA移出，IN_whole包含匹配原始完整对象内部QA返回，不虚构新供应方制造。首次离开完整产品人口后的全部材料，无论完整丢弃材料或真实子件碎片，均按parent/child/event/state身份记独立有类型kg账：完整转子部分、子部分真实接收退回交付、实际丢弃转待处理、当前产品隔离废物库存、样本和确认丢失须分离。破碎退回材料不自动成为F或废物。报废仅承接原始W/I责任一次，不再购入；产品子部分至待处理废物是内部转移，在合并材料汇总中抵消。 对此完整产品人口退出后的材料账，predicted_descendant_close_kg=descendant_opening_kg+whole_population_exit_to_material_kg+descendant_receipt_kg+CR_desc_kg+descendant_IN_kg+descendant_state_change_kg-descendant_handover_kg-descendant_OUT_kg-descendant_sample_exit_kg-descendant_confirmed_missing_kg。逐项独立实测，有符号子部分残差=descendant_close_kg-predicted_descendant_close_kg。whole_population_exit_to_material_kg为实际称量的首次B_break或C_whole转移，每部分互斥；账内后续破碎丢弃仅改状态谱系，不得再加同一原始质量。当前产品隔离废物状态互斥，真实descendant_discard_transfer_kg在此并集中内部抵消。按实际外部事件ID划分，每个样本转移仅在交付OUT或样本导出项之一出现。descendant_state_change_kg仅来自按既定校准时钟覆盖规则独立观察的无事件同一保留部分端点，不从闭合推断。下列待处理废物子账是独立状态特定对账视图，不是又一次来源生成或外部移动。 每个真实待处理载体的预测期末kg=opening_carrier_kg+generation_kg+returned_kg+same_portion_state_change-original_dispatch_net_kg-sample_exit_kg-confirmed_missing_kg；有符号残差=observed_close_kg-predicted_close_kg。以经校准毛重减独立实测真实托具皮重称实际部分，不用名义板重，不把碎片换成完整计数。独立测无事件同一保留部分起止毛皮净重时间校准，汇总不重叠观察变化，不从闭合反算。有符号未解释残差或湿态变化都不是排放零值或原始制造份额。 | Opening_whole; R_whole; IN_whole; CR_whole; H_whole; Tmove_whole; OUT_whole; C_whole; B_break; M_whole; observed_close_whole; whole_custody_before; whole_custody_after; actual_fragmentation_UTC; parent_child_portion_map; descendant_state; descendant_opening_kg; descendant_receipt_kg; CR_desc_kg; descendant_handover_kg; descendant_discard_transfer_kg; descendant_close_kg; descendant_confirmed_missing_kg; whole_population_exit_to_material_kg; descendant_IN_kg; descendant_OUT_kg; descendant_state_change_kg; descendant_sample_exit_kg; opening_carrier_kg; original_dispatch_net_kg; slab_ID; event_ID; portion_ID; parent_ID; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; start_UTC; end_UTC; event_free_proof; calibration_ID; generation_kg; returned_kg; D_carrier_h; sample_exit_kg; confirmed_missing_kg; observed_close_kg; same_portion_state_change | 独立计数与kg预测期末及有符号残差 |  |
| electricity_method | store_electricity | 每个原始电路时间格采用起止表读数并保留复位更换记录，或对实测功率求sum(mean_W*delta_seconds)/3600000=kWh，两模式互斥。仅当分表准确电路时间在父表范围内时扣除；独立互斥电路相加，不得再扣。按测绘的服务水平净并集m2*s分配本地照明固定池；真实叉车、收银、路由器、摄像机、录像机的执行和空闲池先按实体设备直接秒数细分，再按预先冻结全部受益者预留设备秒数分配剩余共享池。纳入关闭、空闲、失败区间及实际空预留。E_h=3.6*sum attributed kWh；不得默认铭牌kW乘营业小时。预先单独规划的LCA方法研究仪器仅在单独记录用途、时间、来源边界内排除；以后常规混用须进入匹配设备来源历史，不重启制造。 | circuit_ID; interval_ID; register_start_kWh; register_end_kWh; reset_replacement; meter_mode; parent_circuit_scope; submeter_kWh; mean_W; delta_seconds; q_direct_h; q_shared; d_h; all_d; served_vertices; served_voids; zone_time_map; reserved_device_seconds; all_reserved_device_seconds; idle_failure_records; logger_cadence_s; gap_start_UTC; gap_end_UTC; response_qualification; measurement_uncertainty; meter_calibration; clock_calibration; study_purpose_boundary; n_j; D_j; B_j; provider_unit | E_h MJ标量及E_vector_h恢复的匹配电力向量 |  |
| service_method | network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage | 原生卡片q_k_h是独立实测的活动标量，不是环境向量。网络每项原始连接小时来源按全部实际端点及空预留的实测预留端点连接秒数分配；秒仅除3600换h一次。支付原生尝试计数及实际资源向量按payment_method；执行秒不得决定尝试计数身份或原生计数份额。管理和QA自首次申请或真实资源预留起计独立发出的原始请求预留任务，子尝试为阶段；原始全部责任者D_job须独立证明覆盖全部直接责任及共享原始任务，不能以目标计数替代D。按冻结的原始直接请求及共享同任务因果预留处理秒分配q_h；未消耗资源的预约不虚构排放。每个来源阶段先以匹配原生单位恢复V=n*B/D；在执行活动或成功结果为零时，互斥且真实消耗的非处理和空闲资源阶段仍按自身实测预留容量时间与原生D保留。活动0不得抹去正资源。采集采用唯一原始frame_ID数量、同帧数供应方D、独立原始采集范围及冻结不重叠真实视场受益者占地时间、全部受益者与空区和准确期间；后续存储不得重分配采集。存储积分真实bytes*seconds/(10^9*3600)=GB*h；GiB按2^30字节换算。来源至采集至责任者按原始存储字节时间及冻结采集责任图仅分配一次；远端非处理预留容量来源用q_security_storage_reserved_h，来自独立实测真实预留容量bytes*seconds/(10^9*3600)、自身匹配正原生容量GB*h D及完整来源B，按原始冻结全部受益者预留容量时间分配，而不用已存数据。处理保留字节时间与实际消耗非处理容量区间互斥。空的本地录像机资源保留本地电力设备小时，不得求0/0数据字节时间。本地摄像机、录像机、路由器和用电阶段只有准确重叠证据才从远端向量中剔除；远端资本仍保留。 | service_k; original_source_ID; native_n; native_D; provider_unit; B_j; x_j; source_extent; source_version; q_direct_h; q_shared; d_h; all_d; all_owner_original_count; direct_owner_count_map; shared_original_count; reserved_endpoint_seconds; all_reserved_endpoint_seconds; attempt_ID; n_attempt_p; attempt_submission_UTC; basket_ID; basket_line_ID; frozen_basket_line_set; frozen_line_owner_map; basket_freeze_UTC; basket_freeze_version; M_p; m_p_h; D_attempt; provider_original_attempt_population; commercial_or_support_purpose; payment_reserved_channel_capacity_s; all_payment_reserved_channel_capacity_s; payment_execution_extent; payment_nonprocessing_extent; processing_seconds; all_processing_seconds; job_reserved_seconds; all_job_reserved_seconds; frame_ID; frame_count; capture_extent; capture_native_D; FOV_zone_time_map; all_FOV_map; capture_owner_map; bytes; storage_start_UTC; storage_end_UTC; byte_unit; idle_reserved_capacity_bytes; idle_interval_seconds; idle_native_capacity_GB_h_D; idle_reserved_capacity_seconds; all_idle_reserved_capacity_seconds; local_overlap_proof; actual_consumed_resource; payment_method; source_restore; direct_shared | q_k_h原生活动标量；payment_method的V_payment_h及独立恢复的其他服务资源向量V_job_h |  |
| job_source | administration_job; qa_job; cleaning_reservation; sanitary_shift | 只有真实签署的原始单位父请求、完整真实来源阶段资源物料清单运输处理范围、独立原生D及全部责任者来源守恒具备时，完整原始有界服务才能保留一张卡。每项完整原始任务在source_restore后以相同交换属性单位划分B_all=B_unassigned+sum_allh(B_exact_h)；准确FINAL_OWNER阶段量须有真实范围责任池版本和已应用层级证据，不得进入B_unassigned。B_job_h=(q_job_h/D_job)*B_unassigned+B_exact_h。仅未分配JOB来源接收该服务比例，已真实归属运输处理资产资源不得再乘。清洁在原始预约时固定正值干扫预留表面m2、实测不重叠预留受益矩形，q_clean_h=direct_reserved_m2+shared_reserved_m2*target_reserved_m2/sum_all_reserved_m2。实作或完成m2不得替代此原生基准；全部中止、准备及未作业但已耗资源保留。卫生服务固定一名员工整段实际现场班次为一个使用场合，独立原始来源计数D_shift，预先冻结含失败空闲预留的全部用途不重叠时间格，实测全窗口闭合；目标份额仅为其预留秒/全部用途秒一次。完整卫生来源包含真实设施供水、卫生材料、电力、污水及资本阶段，与干扫地面清洁单独核实。实体员工时间按人数积分秒/3600=person*h。实际服务可按固定资产运输处理物理方法先形成实测互斥来源，再乘任务份额；不假定已有承包商。任一物理来源不得同时属于未分配JOB与FINAL_OWNER。 | request_ID; original_parent_ID; first_application_UTC; first_resource_reservation_UTC; native_n; native_D; provider_unit; B_all; B_unassigned; B_exact_h; all_B_exact; exact_owner_pool_version; source_extent; applied_layer_proof; reserved_clean_m2; direct_reserved_m2; shared_reserved_m2; target_reserved_m2; all_reserved_m2; worked_m2; completed_m2; staff_ID; shift_start_UTC; shift_end_UTC; D_shift; purpose_clock_cells; target_reserved_seconds; all_purpose_seconds; headcount; stage_seconds; scope_BOM_contract; source_conservation; asset_method; transport_method; waste_method; source_restore | q_job_h原生服务标量及B_job_h=V_job_h实际归属向量和准确阶段划分 |  |
| transport_method | loaded_transport; empty_transport; idle_transport | 记录每个实际来源路段和静止区间、车辆技术允许载重及实测货舱几何；被称对象原生载荷定义及互斥皮重模式均按payload_measurement。保留全部真实启程前冻结因果预留、失败未用托运及匹配模式原生供应方n、D、B。记录净货舱顶点孔洞原始尺寸mm，每轴仅除1000换m一次，计算实际合格可用容积m3，不得默认名义包装体积。依据实测质量与可用容积容量证明实际约束容量，每来源固定；未知或其他约束基准阻止完整性。载货d用native_payload_kg/1000=t乘实测km，保持payload_measurement规定的供应方纳入货物人口状态基准；空驶d用冻结因果预留约束kg或m3乘实测空驶km；动力开启静止d用相同真实预留容量乘实测静止秒/3600。在每个来源至托运至事件至原始用途责任者层，使用相同观察模式的匹配驱动量及真实所含部分；正未分配来源须有完整正有限全部受益者之和。直接实测细分优先，准确已归属量仅跳过已证应用层。q_mode_h=q_mode_FI_h+q_mode_RETAIL_h，二者均是经这些层分配后的独立实测原生活动标量。q_mode_FI_h仅选择F原件入场活动，q_mode_RETAIL_h仅选择接收后未包含零售逆向失败废物活动。V_mode_FI_h恢复I_F，V_mode_RETAIL_h恢复独立零售向量；二者互斥不得再加两次。V_mode_h=sum assigned_native_activity*B_mode/D_mode是向量，不是q_mode_h。原始入场先归各原件I，再作F选择；资产、包装、任务及已含处理运输先进入对应原始来源向量，并接收寿命、首次使用或任务责任一次，不能再进独立零售卡。仅未包含零售逆向失败废物阶段进入q_mode_RETAIL_h，原始I_F只进入q_mode_FI_h；已证包内阶段仅保留QA，在独立活动和向量中均剔除。顾客自提旅行在交付边界后开始并排除；交付边界前零售商起吊装载仍须纳入真实资产、电力和搬运来源。 | source_ID; source_leg_ID; mode; vehicle_ID; technical_allowable_payload; provider_payload_definition; provider_payload_included_objects; provider_payload_excluded_carried_objects; payload_measurement_mode; consignment_gross_kg; external_weighing_holder_ID; external_weighing_holder_tare_kg; whole_carried_consignment_kg; carried_component_ID; carried_component_state; carried_component_kg; loaded_vehicle_gross_kg; operating_tare_kg; operating_tare_vehicle_configuration_ID; loaded_vehicle_configuration_ID; tare_weigh_UTC; loaded_weigh_UTC; noncargo_component_ID; noncargo_state_change_record; noncargo_loaded_minus_tare_delta_kg; whole_carried_vehicle_kg; all_consignment_carried_kg; source_native_payload_kg; distance_km; full_loaded_payload_reconciliation; net_cargo_bay_vertices; actual_binding_basis; capacity_proof; predeparture_reservation_ID; reserved_capacity; unused_failed_reservations; consignment_ID; event_ID; original_purpose_ID; owner_pool_version; scope_level; actual_assigned_extent; applied_layer_proof; native_payload_kg; empty_distance_km; idle_start_UTC; idle_end_UTC; stationary_seconds; mode_matching_driver_maps; all_mode_driver_maps; native_n; D_mode; B_mode; provider_unit; source_stage_scope; contained_source_ID; original_slab_ID; F_selection; calibration_ID; route_proof; full_source_conservation; original_source_ID; source_stage_ID; n_j; D_j; B_j; x_j; raw_normalized_mode; actual_extent; exchange_property_unit; source_version; source_conservation; payload_measurement; goods_source; source_restore; direct_shared | q_loaded_transport_h；q_empty_transport_h；q_idle_transport_h标量活动；独立V_mode_h向量 |  |
| waste_method | broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | D_carrier_h是直接实测实际外运托运净kg，先直接细分，再在各载体及原始责任者层按剩余同状态载体部分kg仅分一次。净派出读数不得再扣留存库存。独立记录接收方处理前接收receiver_intake_R，以及真正完全处理的唯一原始处理前部分kg U；接收、拒绝或部分作业都不是U。完整处理向量在每个共享来源载体责任分母均只用U，不得把未完成receiver_intake_R混入已完成U分母。以真实完整范围状态和唯一部分恢复匹配V_U=U*B_treat/D_treat，再应用剩余同状态U来源份额一次；把向量关联实际出口载体D，不得用U替换实物D或乘成功因子。实际部分搬运person*h来自真实人数积分的因果阶段秒；设备处理在每个共享层均使用partial_mass_time独立观察的同部分当前质量积分及资格谱系节奏缺口规则，保留仅直接分支及自身原生D。用q_partial_h计实际员工person*h，用q_partial_concrete_equipment_h或q_partial_packing_equipment_h计真实实体设备device*h，各为直接细分加未分配阶段原生活动乘匹配因果份额。真实执行部分来源在每层采用partial_mass_time合格theta_p，仅实际已证恒质量模式才用m_constant_kg*residence_seconds；真实消耗空闲非处理来源改用独立实测预先冻结预留容纳容量kg*seconds，在每层包含失败未用预留。仅正值真实共享来源求其完整正全部受益者分母。执行与实际消耗非处理阶段保留独立来源范围及自身原生D/B，不得将未用预约称为执行。这些真实来源先形成匹配TREATMENT_SOURCE，不是另一个完整处理向量。保留拒收、退回、待处理kg、每次尝试、真实运输及实际消耗的部分处理和非处理资源；无资源须有缺席证据。混合包装载体须有实际组分状态书面接纳及完整匹配去向。完整退役资产来源保留资产寿命历史。接收方、覆盖未知或残差未解释均不完整；不得虚构回收信用或所含物质基本释放。 | carrier_ID; portion_ID; original_ID; constituent_state_BOM; receiver_ID; signed_acceptance; consignment_ID; event_ID; scope_level; actual_assigned_extent; applied_layer_proof; opening_carrier_kg; gross_dispatch_kg; tare_dispatch_kg; original_dispatch_net_kg; D_carrier_h; gross_receiver_kg; tare_receiver_kg; receiver_net_mode; receiver_intake_R; original_preintake_portion_kg; completed_unique_U; all_completed_U; treatment_completion_proof; B_treat; D_treat; provider_unit; source_stage_scope; partial_stage_ID; partial_parent_child_map; partial_event_ID; partial_event_kind; partial_event_UTC; partial_mass_mode; constant_mass_proof; m_constant_kg; mass_observation_ID; mass_observation_UTC; mass_gross_kg; mass_holder_tare_kg; mass_net_kg; mass_sample_cadence_s; mass_response_qualification; mass_response_lag_s; mass_clock_calibration; mass_measurement_uncertainty; interpolation_qualification; full_observed_time_coverage; gap_start_UTC; gap_end_UTC; all_theta; physical_device_ID; device_interval_seconds; reserved_holding_kg_s; all_reserved_holding_kg_s; native_n; native_D; B_j; x_j; raw_normalized_mode; headcount; stage_seconds; residence_start_UTC; residence_end_UTC; returned_kg; held_kg; confirmed_missing_kg; observed_close_kg; generation_kg; sample_exit_kg; same_portion_state_change; gross_start_kg; tare_start_kg; net_start_kg; gross_end_kg; tare_end_kg; net_end_kg; start_UTC; end_UTC; event_free_proof; source_owner_map; all_source_owner_map; calibration_ID; transport_source_refs; asset_source_refs; source_conservation; original_source_ID; source_stage_ID; n_j; D_j; actual_extent; exchange_property_unit; source_version; owner_pool_version; partial_mass_time; source_restore; direct_shared | D_concrete_h；D_packing_h实际外运kg；V_U_h；q_partial_h person*h；q_partial_concrete_equipment_h及q_partial_packing_equipment_h device*h；V_partial_h实际部分阶段向量 |  |
| complete_once | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 分开保留兼容原始环境分子：C_h=W_F+I_F+E_vector_h+sum_asset(f*V)+sum_material(G/m0*V)+sum_nonpayment_service(V_job_h)+V_payment_h+sum_uncontained_transport(V_mode_RETAIL_h)+sum_full_treatment(V_U_h)+sum_actual_partial(V_partial_h)。按准确来源事件阶段部分时间ID在这些互斥项间去重，真实来源向量守恒须闭合。原始外部x直接相加；已归一外部z先乘其独立原始D_ext恢复z*D_ext，再仅应用剩余来源责任层。仅逐行相加相同交换身份属性单位，不得kg与MJ相加或标量向量相加；Q_h仅在最后C_h/Q_h应用一次。展示活动卡q/Q或资产等效数量A/Q不许可再次展开分配或除Q。支付来源项为payment_method的V_payment_h，其尝试前原生计数份额不得再分配已归属执行非处理向量。零售服务产出不进入消耗资源之和。S W/I仅可在单独具名GOODS系统加一次。滞后修正须替换全部原始分子分母版本记录并报告差额；不得重归一已知部分来隐藏缺失。 | Q; W_F; I_F; E_vector_h; f_a_h; V_a; G_s_h; m0_s; V_s; V_job_h; V_payment_h; V_mode_h; V_U_h; V_partial_h; x_j; z_ext; D_ext; original_Q; source_conservation; source_restore; goods_source; electricity_method; asset_method; material_method; service_method; payment_method; job_source; payload_measurement; transport_method; partial_mass_time; waste_method | C_h/Q_h兼容归一交换向量及披露的未解决部分 |  |
| restore_stage | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 以准确来源原生单位计算V_j=n_j*B_j/D_j，或以已证展开原始范围取V_j=x_j；在剩余责任前执行source_restore。z_ext*D_ext恢复已归一外部原始分子，仅应用剩余未用层。 | n_j; D_j; B_j; x_j; raw_normalized_mode; actual_extent; provider_unit; exchange_property_unit; source_version; applied_layer_proof; owner_pool_version; z_ext; D_ext; source_conservation | V_j真实原始阶段向量 |  |
| asset_quantities | counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet | 各具名卡k的A_k为相同已核实完整流配置内实际数量1对象a的f_a_h=e_a_h/L_a之和；按asset_method向量贡献为sum(f_a_h*V_a)。全部新旧历史差额及最终退役保持同一实际对象数量及原生D。 | asset_ID; asset_model; actual_object_count; actual_complete_BOM; object_state; source_ID; stage_ID; stage_scope; n_j; D_j; B_j; x_j; raw_normalized_mode; provider_unit; exchange_property_unit; source_version; actual_extent; applied_layer_proof; owner_pool_version; e_a_h; L_a; old_e; new_e; old_L; new_L; old_V; new_V; original_Q; z_ext; D_ext; all_history_exposure; lifetime_basis_record; final_retirement_proof; geometry_vertices; geometry_voids; shelf_level_geometry; disjoint_zone_time; device_start_UTC; device_end_UTC; direct_device_seconds; all_reserved_device_seconds; actual_terminal_carrier_kg; removed_part_ID; maintenance_event_ID; calibration_ID; source_conservation; original_source_ID; source_stage_ID; source_restore; asset_method | A_k完整对象等效计数及历史原始向量替换 |  |
| material_quantities | pp_strap; ldpe_film; thermal_paper | G_pp_strap和G_ldpe_film汇总已归属首次使用及互斥使用前损失kg，向量为sum(G_s_h/m0_s*V_s)。A_receipt_roll_h=sum_roll(G_paper_h/m0_paper)为原始完整纸卷等效计数，向量为sum(G_paper_h/m0_paper*V_roll)。执行material_method，不再乘责任系数或除Q。 | source_s; original_roll_ID; roll_count; roll_native_D; m0_paper; core_wrapper_state_fate; core_wrapper_original_ID; core_wrapper_opening_count; core_wrapper_close_count; core_wrapper_initial_kg; core_wrapper_close_kg; core_wrapper_cumulative_export_kg; core_wrapper_event_ID; material_identity; lot_ID; composition_BOM; m0_s; D_s; B_j; n_j; D_j; provider_unit; source_version; source_stage_ID; applied_layer_proof; portion_ID; first_use_event_ID; q_direct_h; q_shared; d_h; all_d; actual_reserved_support_m2; all_reserved_support_m2; opening_pallet_event; receipt_job_ID; line_rectangle_ID; line_length_mm; line_width_mm; blank_cut_vertices; line_area; outside_blank_cut_area; measured_segment_mass; uniformity_qualification; source_export_kg; unused_kg; used_attached_kg; held_kg; reused_kg; preuse_loss_kg; reserved_storage_m2_s; all_reserved_storage_m2_s; source_balance; container_core_BOM; container_core_source_scope; gross_kg; tare_kg; scale_calibration; dimension_calibration; original_source_ID; x_j; raw_normalized_mode; actual_extent; exchange_property_unit; owner_pool_version; source_conservation; source_restore; material_method | G_pp_strap；G_ldpe_film kg；A_receipt_roll_h完整纸卷等效计数及归属来源向量 |  |
| payment_method | payment_authorization | 每项供应方独立记录尝试p，仅在真正发生后取实际n_attempt_p=1；成功拒绝超时及零执行不得改变此计数。提交前冻结真实原始basket_ID、唯一原始basket_line_ID集合、行用途受益者图、版本和时间戳。每条真实原始商业行仅数一次，不随商品数量金额或后续拆并重试改变，不得为分配虚造行。M_p为独立计数的全部原始受益者全部冻结行数，m_p_h为原始用途属于h的行数。原生计数份额a_count_p_h=m_p_h/M_p，M_p须已知正值；q_payment_authorization_h=sum_p(n_attempt_p*a_count_p_h)。已证准确单责任尝试直接取1；商业图未知或空缺为不完整，不求0/0且不得退回处理时间分配。保留独立证实完整原始供应方原生尝试D_attempt及真实来源尝试人口，不得以目标q或成功尝试替代D_attempt。非商业诊断尝试保留真实预先已有的管理QA用途，按job_source成为实测JOB_SOURCE阶段，不虚造购物篮行，也不再次记为独立支付活动。若提交已取消且没有真实供应方尝试，不虚构数量1，但保留已消耗本地资源阶段。实际支付执行与非处理资源向量和a_count分离。各实际阶段按自身原生n_j*B_j/D_j或已证原始x_j恢复：先直接实测细分；仅当正共享执行来源存在且分母已知正值时，剩余执行V_exec按全部受益者真实因果顺序处理秒processing_seconds/all_processing_seconds分配。已证无执行来源时省略该分支，不求0/0。真实消耗非处理V_nonproc按尝试前冻结实测预留通道容量秒，在全部真实用途失败未用预留间分配，具有自身匹配来源范围原生D，仅正共享来源才要求正分母。仅直接或准确FINAL_OWNER阶段保留真实原始范围，仅跳过已证应用层。V_payment_h=sum(V_exec_h+V_nonproc_h+V_exact_h)，保持原始来源守恒和全部真实失败零结果资源，不得再给这些已归属向量乘a_count。完整供应方尝试计数B/D若缺本方法要求的真实阶段责任证据，仍不完整，不得在已展开阶段之上再乘整个尝试计数系数。 | attempt_ID; n_attempt_p; attempt_submission_UTC; basket_ID; basket_line_ID; frozen_basket_line_set; frozen_line_owner_map; basket_freeze_UTC; basket_freeze_version; M_p; m_p_h; D_attempt; provider_original_attempt_population; commercial_or_support_purpose; original_parent_ID; processing_seconds; all_processing_seconds; payment_reserved_channel_capacity_s; all_payment_reserved_channel_capacity_s; payment_execution_extent; payment_nonprocessing_extent; actual_consumed_resource; native_n; native_D; n_j; D_j; B_j; x_j; applied_layer_proof; exact_owner_pool_version; source_conservation; source_restore; direct_shared; job_source | q_payment_authorization_h冻结商业行原生尝试计数；独立V_payment_h已归属实际阶段向量 |  |
| payload_measurement | loaded_transport; empty_transport; idle_transport | 选择载货数量前固定实际provider_payload_definition及准确原始参考D_mode：保留签署的原生t*km定义、哪些真实货物对象材料状态计入、原包装和随载可重复使用托盘载具是否计入及全部明确排除项。供应方基准缺失或不兼容则不完整。native_payload_kg是按此定义实测的纳入货物质量，不默认等于去包装商品质量。采用互斥模式。CONSIGNMENT_SCALE：称每项实际完整托运对象毛重，保留全部随载铺板包装托盘载具清单；仅扣独立实测且不作为货物随运的外部称量托具external_weighing_holder_tare_kg。因此whole_carried_consignment_kg=consignment_gross_kg-external_weighing_holder_tare_kg。原包装和随载托盘是货物，不是该外部皮重。按provider_payload_definition接纳的独立实测组件质量确定native_payload_kg；另保留被排除但实际随载的组件、真实用途来源及随载证据。不得扣包装托盘质量后仍暗称与供应方参考基准相同。每个被供应方基准排除但实际随载的部分仍须有真实完整运输覆盖及来源阶段责任证据，不是零运输，也不得虚构原生t*km。真实匹配原板材料托盘资产任务阶段部分按既有source_restore/transport_method责任路由一次，附属随载覆盖或原始责任未知则不完整。VEHICLE_DIFFERENCE：独立称真实loaded_vehicle_gross_kg及同一实际车辆配置在原始空车称量时的operating_tare_kg。运行皮重包含非货物车辆驾驶员燃料液体固定设备，排除全部货物（包括可移随载托盘包装）；禁止名义整备质量。独立测量两次称量间全部真实驾驶员燃料液体设备增减或状态改变产生的noncargo_loaded_minus_tare_delta_kg，不得从载货闭合反算。whole_carried_vehicle_kg=loaded_vehicle_gross_kg-operating_tare_kg-noncargo_loaded_minus_tare_delta_kg。匹配车辆配置ID、原始时刻和校准；非货物状态同期不变须有真实证据，不默认零。将全部独立实测托运随载kg（包括所有被供应方基准排除但随载的部分）与whole_carried_vehicle_kg对账；有符号残差=整车差量观察货物kg-sum独立观察托运随载kg。正负均须调查，不得强制闭合或把残差派给目标。仅按与签署供应方定义一致的真实组件托运图归属native_payload_kg；全部纳入部分须汇总为真实来源原生载货kg并匹配实测路线分段。然后原生载货活动=source_native_payload_kg/1000*distance_km，所有剩余载货层驱动量均用完全相同原生货物纳入状态基准。真实空驶及动力开启静止模式保留各自预先冻结因果预留容量驱动量；车辆运行皮重不是货物空驶负担。供应方已扣皮或已分配直接记录也须有相同原始模式对象原生基准证据，仅跳过已证明应用层。 | source_ID; source_leg_ID; mode; vehicle_ID; technical_allowable_payload; provider_payload_definition; provider_payload_included_objects; provider_payload_excluded_carried_objects; payload_measurement_mode; consignment_gross_kg; external_weighing_holder_ID; external_weighing_holder_tare_kg; whole_carried_consignment_kg; carried_component_ID; carried_component_state; carried_component_kg; loaded_vehicle_gross_kg; operating_tare_kg; operating_tare_vehicle_configuration_ID; loaded_vehicle_configuration_ID; tare_weigh_UTC; loaded_weigh_UTC; noncargo_component_ID; noncargo_state_change_record; noncargo_loaded_minus_tare_delta_kg; whole_carried_vehicle_kg; all_consignment_carried_kg; source_native_payload_kg; distance_km; full_loaded_payload_reconciliation; net_cargo_bay_vertices; actual_binding_basis; capacity_proof; predeparture_reservation_ID; reserved_capacity; unused_failed_reservations; consignment_ID; event_ID; original_purpose_ID; owner_pool_version; scope_level; actual_assigned_extent; applied_layer_proof; native_payload_kg; empty_distance_km; idle_start_UTC; idle_end_UTC; stationary_seconds; mode_matching_driver_maps; all_mode_driver_maps; native_n; D_mode; B_mode; provider_unit; source_stage_scope; contained_source_ID; original_slab_ID; F_selection; calibration_ID; route_proof; full_source_conservation; original_source_ID; source_stage_ID; n_j; D_j; B_j; x_j; raw_normalized_mode; actual_extent; exchange_property_unit; source_version; source_conservation; source_restore; direct_shared | 与真实供应方t*km基准匹配的native_payload_kg及source_native_payload_kg；完整随载货物质量及有符号载货对账 |  |
| partial_mass_time | broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 对每个真实执行的载体部分阶段，固定实际parent/child部分身份、真实进入离开分合增减状态事件UTC及连续不重叠时间分区。因果质量时间驱动量为theta_p=在真实阶段停留期对实测当前同一部分净kg m_p(t)作时间积分，所有来源载体责任层统一kg*s；它不是来源原生person*h或device*h，也不是环境向量。仅在真实全段观察及合格响应证明同一净kg在该段恒定时，才准CONSTANT模式theta_p=m_constant_kg*residence_seconds，不得依据一次接收重量、两个端点、密封状态或库存闭合判恒定。否则用MASS_TIME模式，采用独立校准的逐部分gross_kg(t)-匹配真实托具tare_kg(t)、来源关联观察时间戳、响应合格已配置mass_sample_cadence_s、滞后时钟校准、不确定性及完整事件边界样本。只有独立interpolation_qualification证明在实际响应状态范围及传播不确定性内该重构有效时，才在每个无事件合格段用sum((net_kg_i+net_kg_i1)/2*delta_seconds_i)积分；否则须取得合格连续称重质量积分，不准未验证外推插值。允许重构由实际资格证据决定，不由建模者偏好决定。保留每次分合中的观察状态变化与谱系，子部分区间须分割其实际父部分材料时间而不重复质量，增减是独立真实事件。明确gap_start/end、缺失进出样本、部分不明或响应节奏不足时保留真实资源阶段，但驱动量完整性被阻断，不得以一次接收kg替代或从闭合反算质量。在每个剩余共享来源托运载体责任层均汇总唯一同单位theta部分，并与独立完整来源阶段覆盖对账；仅真实正共享资源才求完整已知正all_theta分母。仅直接或有证准确已归属阶段只跳过有证层。真实消耗非处理空场准备资源保留单独预先冻结预留容纳容量kg*time驱动及自身原生来源范围D，不得因执行质量时间为0而抹去，也不得称作已执行载体作业。每来源保留原始原生n_j，分别以员工人数积分person*h或单实体设备时钟device*h实测，并保留独立匹配供应方D_j；责任分配前恢复完整原始V_j=n_j*B_j/D_j。对物理标量与向量分别仅应用一次相同剩余无量纲theta或预留容量份额：owned_q_j_h=n_j*a_j_h，owned_V_j_h=V_j*a_j_h。将已归属原生活动汇总为q_partial_h或相应q_partial_concrete_equipment_h/q_partial_packing_equipment_h，并保留owned_V_j_h供complete_once使用。不得拿kg*s替代原生活动，不得按标量再展开已归属向量或再乘份额。 | portion_ID; original_ID; partial_parent_child_map; partial_event_ID; partial_event_kind; partial_event_UTC; partial_mass_mode; constant_mass_proof; m_constant_kg; mass_observation_ID; mass_observation_UTC; mass_gross_kg; mass_holder_tare_kg; mass_net_kg; mass_sample_cadence_s; mass_response_qualification; mass_response_lag_s; mass_clock_calibration; mass_measurement_uncertainty; interpolation_qualification; full_observed_time_coverage; gap_start_UTC; gap_end_UTC; residence_start_UTC; residence_end_UTC; all_theta; reserved_holding_kg_s; all_reserved_holding_kg_s; headcount; stage_seconds; physical_device_ID; device_interval_seconds; native_n; native_D; B_j; x_j; actual_assigned_extent; applied_layer_proof; source_owner_map; all_source_owner_map; source_conservation; direct_shared; source_restore | theta_p及all_theta kg*s因果驱动量和合格连续覆盖；独立真实原生员工person*h设备device*h及恢复阶段向量 |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| source_completeness | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 全部真实具名必要来源在数据集完整前须完成真实对象原生D阶段数量责任；要求取得承包方不等于已有合同。发现不兼容真实材料设备去向时须在完整性认定前建立具体双语卡协议并用相同固定来源方法，不得用选择器。 | 原始一手来源阶段账、物料原生D证据、准确重叠及缺席未知分支证据 |
| uncertainty_coverage | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 报告真实时钟测量校准、响应节奏缺口边界、全部受益者覆盖及经各实测分配原生D和Q传播的不确定性。缺失不等于零；禁止未支持插值、猜密度或用名义量估现场质量。 | 证书、原始起止复位读数、缺口起止及来源特定不确定性对账 |
| ledger_independence | retail_service; failed_original_slab; broken_slab_waste; mixed_packing_waste | 服务验收、累计保管移动、当前S/F/T/O、材料首次使用责任及来源实物待处理载体平衡须分账。真实废物派出、独立接收方处理前接收与完成处理是不同门。已确认丢失与有符号未解释残差分离。 | 唯一不可变对象事件部分池版本引用及独立期末观察 |
| boundary_ancillary | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 员工饮食通勤、家庭顾客旅行及交付后施工作业在本增量零售服务外；具名员工卫生支持、常规零售QA及交付前全部零售商起吊装载在内。独立LCA方法研究仅排除真实预先单独来源时间部分，不得排除常规QA或后续混用资本。 | 预先用途边界、实际角色班次、来源时间责任及无服务性温控设备全期证据 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 须满足route_gate及真实批次表面渠道证据。制造商目录是2017年历史技术范围快照，虽新近获取但不是2026当前批次配方证据；本色本地骨料无色料文字及另列再生系列80%文字不得变成真实配方、再生比例、碳因子、现场质量或处理信用。 |  |
| validate_quantity | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 须完整核查有类型标量向量原生D和Q，并执行source_restore、direct_shared与complete_once。实际分支中求值的原生D、共享分母、预计寿命及最终全历史暴露和Q均须独立正有限。保留实际零执行及真实消耗非处理阶段。独立检查来源守恒、历史替换、库存闭合和有符号未解决残差；数值有限检查不证明科学正确。 |  |
| validate_identity | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 每流行在官方原始响应及receipt直读证据确认匹配UUID、观察公共状态、双语名称类型状态属性单位及适用介质前均未绑定；还须核实真实供应方接收方范围、完整来源D向量与实测数量。计数支持身份不是任何服务铺板资产流身份。搜索命中、目录或其他审查结论不能代替原始证据。 |  |
| validate_machine | retail_service; failed_original_slab; store_electricity; counter_building; paved_yard; slab_rack; electric_forklift; slab_lifter; counter_furniture; checkout_terminal; router; security_camera; security_recorder; broom; dustpan; receiving_scale; electricity_meter; packaging_balance; weighing_tray; dimension_tape; reusable_pallet; pp_strap; ldpe_film; thermal_paper; network_connection; payment_authorization; administration_job; qa_job; cleaning_reservation; sanitary_shift; security_capture; security_storage_reserved; security_storage; loaded_transport; empty_transport; idle_transport; broken_slab_waste; mixed_packing_waste; partial_waste_handling; partial_concrete_equipment; partial_packing_equipment | 须在两种语言实际解析结果中核对全部预期卡片规则协议来源ID、全部十二协议列、完整Inputs、Reference和Used for，而不只看Markdown。比较方向类型状态单位公式分母条件否定及义务强度；限定信息数组用分号分隔。正常重生structured，连续两次同步字节一致并执行目标有限检查且无跳过覆盖；科学及翻译批准仍单独处理。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 经真实适用性、来源及数量完成后的指定单板零售服务；按Q使用 |
| excluded_use | 整叶覆盖、商品生产或施工默认、科学审定或发布批准、未知视为零 |
| required_metadata | 全部必需限定信息、真实池及原始来源版本、RETAIL/GOODS分离、具名协议 |
| required_quality_disclosure | 科学评审待完成、所有未绑定流、真实数量来源缺口、测量覆盖不确定性及历史修正 |
| update_trigger | 批次规格表面渠道设备来源阶段、真实配方包装、责任或原生D、寿命与退回状态变化 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62261 | official_guidance | UNSD CPC Version3.0 subclass62261 explanatory note; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62261 | 组375混凝土制品真实纳入；窄范围零售映射，不是覆盖整个分类叶 |
| marshalls-standard | handbook | Marshalls Paving Standard, historical catalogue PDF30 printed78, metadata2017-10-19; https://media.marshalls.co.uk/image/upload/v1518179490/Marshalls-PS-40--Paving-9598.pdf | 仅用于历史FL1200600本色B50方边600x600x50身份；须解决凸点光滑冲突及当前批次物料核实；无质量配方因子默认 |
| jewson-fklag002 | handbook | Jewson FKLAG002 / manufacturer FL1200600 / EAN5016915303766 product listing; https://www.jewson.co.uk/p/marshalls-concrete-paving-flag-natural-600-x-600-x-50mm-FKLAG002 | 具名专营商产品及自提提供和来源冲突；实际分店零售、单板单位、库存和包装配置仍须现场证实 |
| ghg-product-2011 | official_guidance | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard2011 chapter9, PDF65 printed63 tables9.1–9.2; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅用于一般细分及物理分配一致性原则；具体PCR驱动公式为声明现场方法，不宣称全标准符合性或数值默认 |
