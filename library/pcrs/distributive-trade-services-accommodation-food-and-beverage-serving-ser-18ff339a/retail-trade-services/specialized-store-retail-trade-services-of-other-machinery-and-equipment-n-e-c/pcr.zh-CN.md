---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-machinery-and-equipment-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 全新单极C曲线微型断路器私人最终用户专业柜台零售

## 1. 范围与适用性

本候选方法覆盖全新未用未通电完整单极C曲线热磁式交流微型断路器，无选装附件，原厂完好包装，私人非经营实体专门柜台零售，适用受支持的scope及class_scope规则。品牌/型号、额定电流/分断能力/地区标签、版本、实际端子机构外壳材料包装BOM及放行为g字段，不设Schneider/Acti9/A9F74116/新加坡/16A默认值。一完整原器件为一服务，不是极数触头或纯金属质量；无Vigi监测辅助配置、通电测试改装安装调试或企业采购。实际符合性额定值须适用供应放行及匹配标签，本PCR不作电气合规保证。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-other-machinery-and-equipment-n-e-c |
| classification_refs | CPC 3.0:62289; 其原注释含 462 配电及控制设备；本服务为较窄的语义子集，不等于整个末级分类。 |
| covered_products | 全新未用未通电完整单极C曲线热磁式交流微型断路器，无选装附件，原厂完好包装，私人非经营实体专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 不同极数脱扣曲线技术、选装辅助监控Vigi、零件二手开封；企业批发转售远程；通电测试安装调试 |
| representative_product | A9F74116 Acti9 iC60N; 1P; 16 A; C 曲线；原厂完整包装；实际标签、地区、版本和包装 BOM。；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 现场私人非经营最终用户下单、电子支付、库存保管、柜台验收提货及原始退货撤销对账。 |
| market_state | 未使用、未通电、未改装、完整原厂包装；不提供电气符合性保证。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 原厂新包装 单极C曲线微型断路器面向私人最终用户的专业柜台零售 |
| 数量要求 | 一件合格原始完整包装器件对应的一次最终有效零售服务。 |
| 性能要求 | 原标签及包装核对、私人非经营渠道和用途确认、柜台接受、最终退货撤销关闭；不以付款成功代替验收。 |
| 使用寿命或周期 | 原始收货至已记录的最终退货及撤销观察期关闭；保留迟延更正。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 原厂新包装 单极C曲线微型断路器面向私人最终用户的专业柜台零售 |
| Reference flow property | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| 必需限定信息 | original_ID; label_region; revision; lot; pack_BOM_ID; customer_private_purpose; channel; close_time; original_pool_ID; source_stage_registry_ID; actual_site_ID; return_policy_ID |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 参考数量仅为一项完整定义的最终有效零售服务，按 cp_acceptance 采集 Q；不得把重量或付款次数当作此数量。 |
| one_denominator | all inventory rows |  |  | Q 为固定观察关闭时独立采集的、最终有效且合格的原始器件交付数量，不是总收据、授权次数或收入。每个原件在最终退货及再售对账后最多贡献一次有效服务。先计算归属原责任人的分子 A_row，再除以 Q 一次；不得再次归一化供应商向量或已经分配的份额。Q=0 时仍保留每项原始活动、带符号负更正和未关闭责任，并标为无法归一化；不得删除核算池。未知份额及来源分母视为不完整，不得重新分配给已知责任人。 |
| electricity_unit | electricity | 净热值, 低位热值 | MJ | 实际使用点交流电按 cp_energy 和 calc_energy 从经更正 kWh 乘 3.6 转为 MJ；不作供电技术或排放因子推断。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商对实际原厂完整新包装 单极C曲线热磁式交流微型断路器 的收货 gate；F 的 W/I 单独恢复至原供应商发货。 |
| starting_condition_role | incremental_retail_service |
| product_classification_scope | UN CPC 3.0 62289 内 462 的上述较窄服务子集。 |
| recursive_input_rule | 同类既有零售服务不得递归替代原商品制造、入库来源或实际现场活动；必须按原始阶段谱系去重。 |
| upstream_dataset_requirement | 须有各来源的实际完整原生 B/D、组成身份及阶段记录；元数据不是完整来源。 |
| disclosure | 披露所有未绑定流、实际场址及来源缺口、原 Q、原始责任、L/V 版本和科学审查状态。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope | all inventory rows | 准入全新未用未通电完整单极C曲线热磁式交流微型断路器，无辅助Vigi远程监控，实际完好原厂直接包装。品牌型号地区额定电流分断能力按实际g变化；逐original_ID核实供应机构结构额定值放行、实际地区版本批次标签完整材料端子器件包装BOM和装箱单，不设A9F74116/Acti9/新加坡/16A门槛或共用环境向量。每原池固定实际地区版本包装BOM，不兼容包装分g，不视为等价混池。案例只证明销售产品，不证明现货包装交易实测质量LCI或法规符合。实际私人非经营实体购买电子支付柜台自提及全部原路线门槛仍强制，排除选装其他脱扣技术、企业转售远程通电改装安装调试。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | schneider-a9f74116-specification |
| class_scope | all inventory rows | 可复用类别：全新未用未通电完整单极C曲线热磁式交流微型断路器，无选装附件，原厂完好包装，私人非经营实体专门柜台零售。品牌/型号、额定电流/分断能力/地区标签、版本、实际端子机构外壳材料包装BOM及放行为g字段，不设Schneider/Acti9/A9F74116/新加坡/16A默认值。一完整原器件为一服务，不是极数触头或纯金属质量；无Vigi监测辅助配置、通电测试改装安装调试或企业采购。实际符合性额定值须适用供应放行及匹配标签，本PCR不作电气合规保证。 采集前按厂家/场址/地区、实际机构/端子/外壳/材料身份、制造路线、地区标签/版本/批次、完整器件及原包装BOM、独立实测原始毛质量/占用体积及实际供应商放行/验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc3-62289; schneider-a9f74116-specification |
| channel | retail_service | 服务方为经独立识别的专业电气柜台零售商；仅在客户用途和渠道证据支持后接纳私人非经营最终用户现场下单及柜台提货。排除企业或批发采购（即使自用）、转售、远程下单、配送、安装、电气调试、改装、租赁和通电测试。外观标签及包装核对是零售验收，不是电气安全认证。服务从零售商收货开始，至柜台验收交付并结束原件退货及撤销观察期；排除客户交通和此后器件使用及终端处置。未关闭义务保持待定并保留原有资源。 |  |
| route | all inventory rows | 本候选方法覆盖设有电子 POS、电子收据、银行卡授权、固定数据连接和 R32 电力可逆热泵舒适性空调的室内常温电气柜台。清点所声明资产类别的全部实际实例以及共享、房东、临时、待机和闭店期间资源。不接纳额外零售袋、重新包装、打印机、燃料燃烧、外购热、其他制冷剂、产品制冷、充电器或通电展示。采集者须通过现场勘测、公用设施回路、租约、采购及维护记录和员工观察，核实完整区域、期间及房东边界内的上述缺席；未知即不完整。出现额外实际配置须修订 PCR，不得写零或使用通用替代卡。POS 和摄像配置须有固定的实际完整 BOM；其硬件独立采购，不得从销售库存转作资产。 |  |
| source_partition | failed_original; cp_goods | 将每个原始供应器件及其经计量分配的原厂和运输包装，划为互斥责任状态 S（最终合格私人验收销售）、F（零售商承担责任的报废或丢失原件）、T（责任仍开放的继续退货或转移）、O（有完整来源交接证明的其他已落实责任人）。作为增量零售投入，排除成功商品的制造及供应商至收货 gate 的入库运输；F 须恢复固定供应商发货 gate 的原始 W 制造及包装和实际入库 I，且只计一次。T 保留原始 W/I 历史，不得置零；原件最终作为 S 再售不得重复计制造。公共外箱来源按发货时同状态实测的各包装器件占用体积分配，包括实际空隙责任人；缺失责任保持不完整。实物保管另设账本。交付仍有效的纯财务部分调价不改变 Q；完全撤销、实物退货、无移动状态更正、拒收、重复服务、内部转移和确认丢失使用不同原始事件代码，并替换 Q、去向及来源历史，不得删除实际资源或新开批次。 |  |
| source_stages | all inventory rows | 使用按 source_ID、stage_ID、原责任人、核算池及版本索引的唯一不可变 original_stage_registry。分配前恢复实际完整原生向量 V=(实际原生活动范围 B / 独立计量的原生来源参考量 D)*source_vector，D 独立于交付给目标的数量。每个已包含的制造、公用设施、运行、修理、校准、运输和去向阶段只属于一个来源责任人。优先直接物理拆分；仅在证明服务公用设施分表被父表包含时扣除一次。当地 POS、终端、路由器的资产和电力不在远端支付及电信来源内；承包方自有设备、能源、材料、交通和去向保留在其确切来源内。对已包含阶段的更正须在原分子内替换向量，并通过 B/D 传播到所有旧责任人及 Q；仅当 D 本身获独立更正时才改变 D。费用、销售额、未说明环境向量或候选供应商均不能替代原始来源计量。 |  |
| people | cp_services | 采集每位实际员工 person_ID、shift_ID 的起止、休息和任务时钟，包括空闲、失败和退货工作，形成一条不重叠时间线。直接任务 person_h 归属任务资源；共享管理及行政 person_h 使用全体受益人的原始预留 workstation_h 分配，包括失败、空置和空闲预留，不作工资换算。劳动是活动驱动量，不得虚构人体代谢、食物或通勤排放因子。排除私人客户交通、员工通勤及餐食。员工卫生设施使用者必须把实际 accessor person_ID 与该人的原始 shift_ID 关联；客户和访客保留独立责任人，不得借用员工班次。采集及计量工作本身的员工、能源、仪器资产和校准来源纳入这些固定边界。 |  |
| building_components | asset_building; asset_rack; asset_counter; asset_pos; asset_terminal; asset_router; asset_lighting; asset_heatpump; asset_cctv; asset_scale; asset_distance_meter; sanitary_visit; sanitary_capacity | 采用原生来源前，来源负责人依据实际 BOM、位置及实体界面，将每个实际已安装组件 component_ID 及其制造、安装、修理、运输、终端 stage_ID 唯一归给一个 component_source_owner。asset_building 保留完整结构本体（基础、框架、承重墙、基层楼板、屋顶和围护），包括卫生房间下方结构，以及非卫生区被动隔断和饰面、直至设备插座或连接端的公共固定回路电线、管线及插座。不含完整货架、柜台、含实际整体附属件的 POS 组件、支付终端、路由器、含安装件的灯具、含专用连接管线及风道支架的热泵安装体、闭路电视组件和计量仪器；这些完整已安装对象及互斥生命周期阶段仅属于对应本地资产行及实例。专用卫生隔间围护、卫生区专用饰面防水、器具、已记录公用设施界面下游的器具专用管线、用品及其生命周期阶段，仅属于卫生公共来源账本，再作有人使用或空置分配。卫生房间灯具或热泵组件仍归显式本地资产行；房间结构仍归 asset_building。本路线接纳已清点结构本体内的单人使用卫生房间；另行采购的卫生建筑或其他未映射安装组件须先修订方法。测绘包括卫生及公共区域的完整结构净楼面；通过原建筑预留图将每个面积及时间唯一归属，包括卫生及闭店责任人，独立于卫生服务向量。不得在卫生来源内再计建筑份额。真实完整配置组件保留整体；注册表拆分实际安装组件和来源阶段，不得虚构材料拆分。原生来源若组合了应排除对象，采用保留来源前须保留原生 D，取得独立证据支持的组件阶段向量，证明 V_original=V_building_retained+sum V_excluded，且每阶段只出现一次。缺失无法分离的组件或阶段时不得完成；不得扣估计百分比，或将完整原来源计入多行。 |  |
| goods_custody_lineage | retail_service; failed_original; waste_electrical; waste_carton; cp_acceptance; cp_goods; cp_waste | 合格整件商品与废物质量是不同对象。原始收货时，对每个实际完整且合格的原器件读取并计数一次，保留 original_ID、original_component_ID 及原收货配置、数量、质量和来源。整件商品事件账本对每次收货、验收交付、实物退回、退供应商、拒收、内部或外部转移、确认丢失和首次失格，记录实际位置、保管人、qualifying_state 及实物移动。退回或收货经实际标签、包装及状态核对后复用同一 original_ID；财务事件不得虚构移动。拒收、转移或重复工作不是新服务；最终 Q 仅由 calc_acceptance 判定。S/F/T/O 是互斥的原始责任状态：首次报废或丢失只将同一原件改为 F 一次，继续退货或转移在解决前保留 T；后续证据替换原状态、来源及 Q 历史，不得制造第二个原始件数。不要求也不得推断废物父项存在计数。首次实物损坏或失格时，将每个实际电气碎片及保留直接包装份额关联 parent_original_ID、original_component_ID、fragment_ID/portion_ID 和 source_origin_portion_ID；在拆分、合并、发运、接收、退回及处理中追溯实际保管人、状态及独立称量 kg。外箱保留独立包装组件谱系。整件原物的发运、退回、转移及其后碎片移动共用原始谱系，但分别记录总实物移动；碎片不得增减整件商品数、Q 或再次增加 F。实际废弃电气份额可含所有保留原件零件及包装，也可仅为可追溯子集；不得由质量推断其为合格整件产品。缺件和未知去向保持明确，不能用父项计数补差或带符号质量残差关闭。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| counter_retail | 原厂新包装 单极C曲线微型断路器面向私人最终用户的专业柜台零售 | required | 仅满足 scope、channel 和 route 的实际路线。 | retail_foreground | 每参考流；一项最终有效零售服务。 |

### 过程：原厂新包装 单极C曲线微型断路器面向私人最终用户的专业柜台零售 (`counter_retail`)

#### 输入

##### 产品流

###### 原供应商发货 gate 的原厂新包装 单极C曲线微型断路器 (`failed_original`)

单一确切交换，范围及实际原生计量由 calc_goods 和 cp_goods 固定；缺失实际数量或身份时不得置零。

- 选定流：原供应商发货 gate 的原厂新包装 单极C曲线微型断路器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_failed_original / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_goods`
- 来源：

###### 电力，交流电 (`electricity`)

单一确切交换，范围及实际原生计量由 calc_energy 和 cp_energy 固定；缺失实际数量或身份时不得置零。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：A_electricity / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：

###### 含非卫生区被动装修的完整零售建筑结构本体 (`asset_building`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 经测绘的净楼面面积乘预留小时；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：含非卫生区被动装修的完整零售建筑结构本体
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整钢制陈列货架 (`asset_rack`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 在每个 shelf_level_ID 内求支撑面的并集净面积乘预留小时，再对不同层求和；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整钢制陈列货架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整销售柜台 (`asset_counter`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 测绘净台面面积乘预留小时；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整销售柜台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整配置的电子销售终端工作站 (`asset_pos`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际实体工作站预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整配置的电子销售终端工作站
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整电子银行卡支付终端 (`asset_terminal`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际实体支付终端预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整电子银行卡支付终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整本地网络路由器 (`asset_router`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际实体路由器预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整本地网络路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整电力 LED 灯具 (`asset_lighting`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际实体灯具预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整电力 LED 灯具
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整 R32 电力可逆式热泵机组 (`asset_heatpump`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际实体热泵机组预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整 R32 电力可逆式热泵机组
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整配置的闭路电视录像系统 (`asset_cctv`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际完整系统预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整配置的闭路电视录像系统
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整电子秤 (`asset_scale`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际实体电子秤预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整电子秤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整激光测距仪 (`asset_distance_meter`)

此卡只表示每个实际完整实例的生命周期份额，驱动量为 实际实体测距仪预留 device_h；逐实例 sum f 和 sum f*V 遵循 asset_history。

- 选定流：完整激光测距仪
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_asset_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 固定线路数据连接管理服务 (`telecom`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：固定线路数据连接管理服务
- 流属性/单位：时间 / h
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### 已实际执行的电子支付授权服务 (`payment_attempt`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：已实际执行的电子支付授权服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### 已激活支付平台可用性服务 (`payment_capacity`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：已激活支付平台可用性服务
- 流属性/单位：时间 / h
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### 专用柜台区域清洁服务 (`cleaning`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：专用柜台区域清洁服务
- 流属性/单位：时间 / h
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### 已实际执行的员工卫生设施使用服务 (`sanitary_visit`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：已实际执行的员工卫生设施使用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### 已预留卫生设施可用性服务 (`sanitary_capacity`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：已预留卫生设施可用性服务
- 流属性/单位：时间 / h
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### R32 热泵制冷剂密闭管理服务 (`hvac_containment`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：R32 热泵制冷剂密闭管理服务
- 流属性/单位：时间 / h
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### 专用仪器校准服务 (`calibration`)

单一确切交换，范围及实际原生计量由 calc_services 和 cp_services 固定；缺失实际数量或身份时不得置零。

- 选定流：专用仪器校准服务
- 流属性/单位：时间 / h
- 数量规则：A_service_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_services`
- 来源：

###### 载货公路货运服务 (`freight_loaded`)

单一确切交换，范围及实际原生计量由 calc_freight 和 cp_freight 固定；缺失实际数量或身份时不得置零。

- 选定流：载货公路货运服务
- 流属性/单位：货物运输（质量×距离） / t*km
- 数量规则：A_loaded / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 空载公路车辆调位服务 (`freight_empty`)

单一确切交换，范围及实际原生计量由 calc_freight 和 cp_freight 固定；缺失实际数量或身份时不得置零。

- 选定流：空载公路车辆调位服务
- 流属性/单位：距离 / km
- 数量规则：A_empty / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 公路货运车辆实际怠速服务 (`freight_idle`)

单一确切交换，范围及实际原生计量由 calc_freight 和 cp_freight 固定；缺失实际数量或身份时不得置零。

- 选定流：公路货运车辆实际怠速服务
- 流属性/单位：时间 / h
- 数量规则：A_idle / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 可追溯 准入单极C曲线热磁式交流微型断路器 原器件包装单元废物份额的完整处理服务 (`treatment_electrical`)

处理对象为 waste_electrical 定义的同一已记录实际 准入单极C曲线热磁式交流微型断路器 零件及直接包装份额，排除其单列运输纸箱和无关废物。仅独立匹配且最终完整处理的唯一原始处理前 kg 计为 U；D、R 和收据均不等于 U，历史库存可在 D=0 时有本期 U。实际接收准入须接纳已记录状态及组件组成。完整处理原生输入范围及其全部已完成 U 的 native_D 须匹配该实际已准入状态和组成分层，并覆盖完整来源范围内全部匹配的已完成原份额，不仅目标 U。采用匹配分层前保留更广父来源原生 B/D 及确切来源阶段拆分；不得以完整器件或通用混合废物因子替代缺失的兼容证据。使用 calc_treatment/cp_treatment；准入、状态组成匹配或最终完成未知时保持不完整并保留全部实际先前资源。

- 选定流：可追溯 准入单极C曲线热磁式交流微型断路器 原器件包装单元废物份额的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treatment_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`
- 来源：

###### 可追溯 准入单极C曲线热磁式交流微型断路器 原器件包装单元废物份额的专用处理阶段服务 (`partial_electrical`)

实际专用准备、已消耗的接收前等待、中断及部分处理阶段，对应 waste_electrical 的同一已记录 准入单极C曲线热磁式交流微型断路器 零件及直接包装份额，排除单列运输纸箱及无关废物。记录实际阶段输入状态、组件组成以及接收准入的接纳、拒收或待定状态；接收前、拒收或待定接收资源仍为原责任人的实际小时，不表示完整处理。按 calc_partial/cp_treatment，原生阶段来源及独立实测全部阶段 native_D（h）须匹配此实际阶段及材料范围。即使 U=0 也保留完整原始阶段时钟；排除已在其他来源计入的确切货运及最终完成阶段。身份、数量或来源兼容未知时保持不完整，不得置零。

- 选定流：可追溯 准入单极C曲线热磁式交流微型断路器 原器件包装单元废物份额的专用处理阶段服务
- 流属性/单位：时间 / h
- 数量规则：A_partial_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`
- 来源：

###### 已完成的瓦楞纸箱回收处理服务 (`treatment_carton`)

单一确切交换，范围及实际原生计量由 calc_treatment 和 cp_treatment 固定；缺失实际数量或身份时不得置零。

- 选定流：已完成的瓦楞纸箱回收处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treatment_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`
- 来源：

###### 专用瓦楞纸箱处理阶段服务 (`partial_carton`)

单一确切交换，范围及实际原生计量由 calc_partial 和 cp_treatment 固定；缺失实际数量或身份时不得置零。

- 选定流：专用瓦楞纸箱处理阶段服务
- 流属性/单位：时间 / h
- 数量规则：A_partial_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`
- 来源：

#### 输出

##### 产品流

###### 原厂新包装 单极C曲线微型断路器面向私人最终用户的专业柜台零售 (`retail_service`)

唯一参考产品输出；与功能单位和参考产品显示名完全相同。按 reference_one，Q>0 时实际采集 Q/Q=1；Q=0 时无法归一化。

- 选定流：原厂新包装 单极C曲线微型断路器面向私人最终用户的专业柜台零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_acceptance`
- 来源：

##### 废物流

###### 可追溯 准入单极C曲线热磁式交流微型断路器 原器件包装单元废物份额 (`waste_electrical`)

本 kg 交换为实际存在并独立称量的废物份额，通过 parent_original_ID、original_component_ID 和 fragment_ID/portion_ID 追溯至原 准入单极C曲线热磁式交流微型断路器 及其已记录 revision/pack_BOM_ID。仅含同一 SKU 的实际器件零件及其自身原直接包装组成；可以是整件、碎片或可追溯子集，不声称存在完整包装器件。排除单列瓦楞运输纸箱及无关器件或废物。记录实际组件清单、状态、组成和份额实物质量；接收准入须针对该实际状态及组成记录接纳、拒收或待定，不得假定完整器件准入。仅接纳且匹配的份额可认定完整处理。calc_waste/cp_waste 保留所定义份额的实际总移动；goods_custody_lineage 将原始 W/I 和 Q/S/F/T/O 只保留一次。质量不得作为完整器件件数。

- 选定流：可追溯 准入单极C曲线热磁式交流微型断路器 原器件包装单元废物份额
- 流属性/单位：质量 / kg
- 数量规则：A_waste_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃瓦楞运输纸箱 (`waste_carton`)

单一确切交换，范围及实际原生计量由 calc_waste 和 cp_waste 固定；缺失实际数量或身份时不得置零。

- 选定流：废弃瓦楞运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：A_waste_row / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集值计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| normalization | all inventory rows | Q 为固定观察关闭时独立采集的、最终有效且合格的原始器件交付数量，不是总收据、授权次数或收入。每个原件在最终退货及再售对账后最多贡献一次有效服务。先计算归属原责任人的分子 A_row，再除以 Q 一次；不得再次归一化供应商向量或已经分配的份额。Q=0 时仍保留每项原始活动、带符号负更正和未关闭责任，并标为无法归一化；不得删除核算池。未知份额及来源分母视为不完整，不得重新分配给已知责任人。 |  |
| asset_history | cp_assets | 对每个实际资产实例 a，保留其自身完整原生生命周期向量 V_a 和一条互斥责任时钟。duration_i=end_i-start_i，单位秒；device_h_i=duration_i/3600。e_a_owner 对同一区间的驱动量乘责任人份额求和，包括失败、空置、空闲和预留责任人。建筑及柜台分别使用测绘净楼面或净台面 m2 乘小时；货架在每个 shelf_level_ID 内对多边形求并集并扣除孔洞，再对不同层求和，即使 XY 投影重合仍区分各层。所有设备类别使用实际实体 device_h，不得换为 m2h 或销售额。L_a 为独立证据支持的预期总暴露量，须与驱动量的维度及配置相同并覆盖实际累计 E_a；f_a_owner=e_a_owner/L_a。每条外层时钟只闭合一次，全责任人暴露量之和等于 E_a，sum_all_history f<=1 且 L_a>=E_a。保留所有期间、责任人、原 Q 和带符号更正。退役时以实际最终 E 替换预期 L，并重算完整历史。A_row=sum_a f_a_owner*1；清单向量=sum_a f_a_owner*V_a，不得用 A_row 乘一个代表性向量。V 或 L 修订须替换全部旧分配。V_a 包含完整实际制造 BOM、安装、修理及零件和运输、终端搬运处理，阶段互斥；不含电力及另列运行服务。终端责任只按同一终生份额计一次，不得全部归最后受益人。未分配残差保持不完整。 |  |
| shared_drivers | cp_energy; cp_services; cp_freight | 在消耗前冻结原始受益人预留图。照明及舒适性空调电力使用实际服务净楼面 m2h；本地 POS、支付终端、路由器、闭路电视电力及数据线路可用性使用独立时钟记录的实体预留 device_h；共享员工及行政资源使用 workstation_h。热泵密闭管理使用热泵 device_h；清洁使用原始专用作业人员 person_h；校准使用实际原始专用校准人员 person_h。每一共享层的分母均为同单位的全责任人总量，包括空闲、空置、失败及实际消耗的非处理容量。正来源伴随未知或遗漏责任人、非正分母时不得完成。单纯未来预订不是实际消耗。服务、支付、废物及货运也须在目标归属前保留固定原生来源分母。不得使用经济分配、避免生产抵扣或其他后备方法。 |  |
| sanitary_source_partition | sanitary_visit; sanitary_capacity; cp_services; cp_assets; cp_energy | 对每个确切原始 source_ID/native_period_ID/native_component_scope_ID，在选择目标前固定该来源服务的全部实际单人卫生房间 room_ID 成员及原始实体持有和预留时钟。native_capacity_clocks 推导 H=all_held_facility_h、O=all_occupied_facility_h、C=all_facility_h，且 H=O+C。有人使用指实际使用者从进入至退出，含中断使用；空置指已持有预留但没有卫生设施使用者的区间，含闭店、待机及清洁区间。清洁员工进入本身不算卫生使用事件。按 cp_energy 在实际边界直接拆分有人及空置阶段的仪表记录，保留为 V_direct_O/V_direct_C。先证明原阶段拆分 V_original_period=V_direct_O+V_direct_C+V_common，原始 stage_ID 集合互斥；V_common 排除所有已直接暴露的阶段。若清洁或原生合同包含同一实测公用设施阶段，计量是该已含阶段的视图：仅将其确切向量从公共合同份额移至直接份额一次，不得新增第二来源。缺失来源阶段分离时不得完成。完整恢复原生 B/D 并按 building_components 排除确切组件后，每个公共器具、资产、修理、清洁及来源阶段只恢复一次完整原期间 V_common。已包含的卫生房间被动装修使用测绘净房间楼面 m2 乘实际房间预留 h，并使用相同配置、同维度 m2h 的寿命 L；每个实际器具或设备实例使用自身实体预留 device_h 及同维度 device_h 寿命 L。cp_assets 保留每个原生组件及来源和完整累计历史。选择使用或容量责任人前，先构造每个原期间资产向量 (e_a_period/L_a)*V_a；资产份额只用一次，再在本规则内拆分该期间向量，不再乘 e/L。不同房间成员范围的公共来源保留自身确切 native_component_scope_ID 及 H/O/C 时钟。用同一原始范围、期间及房间时钟拆分 V_O=V_direct_O+V_common*O/H、V_C=V_direct_C+V_common*C/H，并证明 V_original_period=V_O+V_C。不得给两个服务各计完整器具、建筑或清洁来源。在 O 内，将逐次直接实测记录归实际使用者，公共有人使用份额按每个原始使用 duration/O 分配，不再乘一次使用次数份额。D_visit=同一完整来源范围内全部实际已执行使用事件数；一次使用服务的数量为真实事件件数，其来源向量保留该事件实测资源及时长份额。在 C 内，按同一区间实际房间 h 归全部原始预留责任人；D_capacity=C，不是 H 或 O。此处公共清洁仅指卫生房间清洁；柜台区域清洁仍归 cleaning 行。若一个原始作业同时服务两者，先按 task_area_ID 对实际直接任务人员区间作物理拆分，含失败及部分工作。以不变的 all_crew_person_h 原生 D 恢复完整原始作业来源一次；共用动员、准备、交通、等待及清理阶段，用该作业内全部责任人实际直接任务 person_h 驱动量在柜台及卫生来源间拆分：all_direct_task_person_h=sum shared_job_ID 内按实体员工及 task_area_ID 区分的唯一实际 (dedicated_task_end-dedicated_task_start)/3600，含失败及部分任务。此任务驱动量是另一来源拆分分母，不得替代原生 D。原始直接专用作业即使没有任务执行，也将全部实际阶段保留给原始预留责任人。共享作业若支持来源为正但直接任务分母非正，或缺任务及责任证据，保留原来源及责任人并标不完整，不得置零或按已完成面积估计。卫生份额连同其原始作业、人员及来源证据，再通过此原期间房间时钟只分配一次，含空置及闭店时间，不得全归已完成使用。保留原生组件 D 及另行实测的服务参考 D_visit/D_capacity，不得互相替代。O=0 时不存在公共有人使用份额，全部实际公共资源保留在 C；若 H=0 但来源为正，或时钟、成员、责任人、gate 不完整，来源保持不完整。不得填补仪表缺口或假定为零。公共来源或时钟更正时须同时替换两个子来源及全部旧责任人和 Q 后继记录。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | counter_retail | retail_service | 原始事件账本 | original_ID; event_ID; original_event_ID; label_region; revision; lot; pack_BOM_ID; customer_private_purpose; channel; event_type; event_time; physical_movement_ID; final_valid; close_time; original_pool_ID; return_policy_ID; observation_start; observation_end; closing_basis; outstanding_rights; Q | 在收货及每次柜台事件时，柜台保管人读取实物标签和装箱单，记录独立观察的交付、实物退货、纯财务调价、完全撤销、无移动更正、拒收、丢失、转移和再售。保留不可变事件证据和原件谱系。于已记录退货及撤销关闭时核对 POS、保管及客户用途证据；按 original_ID 去重，不按支付次数去重。待定事件保持开放。 汇总公式：Q=经 calc_acceptance 得到的唯一最终有效原交付数量；每参考流 | 原始事件以 Item(s) 记录；event_time、close_time 为 UTC | 每个原始事件；关闭对账 | 每个收货原件直至其实际最终关闭 | 一个零售柜台及其关联的全部原始事件 | 每参考流 | 带符号事件历史；标签照片；客户用途；POS 与保管对账 |
| cp_goods | counter_retail | failed_original | 原商品及来源账本 |original_ID; original_received_count; dispatch_ID; receipt_ID; original_m0; pack_BOM_ID; pack_volume0; outer_carton_ID; void_owner; S; F; T; O; B_W; D_W; source_vector_W_ID; original_inbound_leg_ID; W_ID; I_ID; pool_ID; version; original_component_ID; qualifying_state; first_disqualification_event_ID; fragment_ID; portion_ID; source_origin_portion_ID; current_holder_ID; custody_event_ID; custody_gate;configuration_g;manufacturer_site_ID;mechanism_record_ID;material_BOM_ID;regional_release_ID |收货保管人在使用或报废前，用经校准仪器冻结完整包装件数量、独立称量的原始收货质量 original_m0、实际包装 BOM 及原始占用体积。将供应商原始完整来源及原生 B_W/D_W（含已分配直接及外层包装）关联实际发货和入库运输段。对互斥 S/F/T/O 对账；逐个 F 恢复 W 和实际 I，不再乘损失率。I 读取 cp_freight 使用的同一不可变 freight ledger_ID/leg_ID，不得重复计量。当前潮湿或受损废物质量仅作质量核对，不得替代 original_m0。 汇总公式：A_failed_original=唯一 F 原件数之和；每参考流 准入前记录configuration_g及实际厂家场址、机构、材料/端子/外壳BOM和地区放行原证据；每个可追溯原件及废物份额保留其同一配置，不以案例作默认。 | original_received_count 为 Item(s)；original_m0 为 kg；pack_volume0 为 m3；B_W 与 D_W 为相同原生单位 | 每次收货及状态改变 | 原始发货直至责任关闭，保留全部旧版本 | 全部原始商品及包装来源责任人 | 每参考流 | 秤及几何校准；原发票、BOM、原生来源证据；S/F/T/O 守恒 |
| cp_energy | counter_retail | electricity | 原始电表账本 | meter_ID; segment_ID; start_time; end_time; start_kWh; end_kWh; true_minus_indicated_kWh; reset_endpoint_ID; parent_ID; nested_meter_ID; circuit_ID; asset_ID; owner_map_ID; reservation_interval_ID; served_area_m2; device_h; pool_ID | 设施保管人记录同一仪器无复位分段的完整读数，并在复位或更换时记录旧表及新表实际端点，覆盖待机和闭店时间。带符号 true-minus-indicated 校准更正只用一次；不得跨仪器相减或另加复位调整。测绘实际回路包含关系和设备覆盖。将各回路电量按固定全责任人几何或设备预留驱动量归属；只扣除有证据被包含的服务分表一次，不得扣独立不相交仪表。核对父子表及实测未解释残差；未解决残差为不完整，不得作另一个排放或置零。所有来源视图只读取一次不可变 meter_ID/segment_ID。 汇总公式：A_electricity=3.6*分配后经更正净 kWh 之和；每参考流 | 读数及更正为 kWh；区间为 s；device_h 为 h；面积为 m2 | 每个边界端点及复位；关联区间读数 | 完整实际运行及闭店外层时钟 | 全部直接服务回路及声明的嵌套来源 | 每参考流 | 表序列号及校准；回路测绘；边界读数；带符号闭合 |
| cp_assets | counter_retail | asset_building; asset_rack; asset_counter; asset_pos; asset_terminal; asset_router; asset_lighting; asset_heatpump; asset_cctv; asset_scale; asset_distance_meter; sanitary_visit; sanitary_capacity | 原始实例生命周期账本 | asset_ID; row_ID; BOM_ID; native_source_ID; B_a; D_a; source_vector_ID; installation_ID; repair_ID; transport_ID; terminal_stage_ID; interval_ID; start_i; end_i; polygon_ID; x_m; y_m; net_floor_m2; net_worktop_m2; net_shelf_m2; shelf_level_ID; holes_ID; owner_ID; share_i; e_a_owner; E_a; L_a; original_Q; version; component_ID; component_class; component_location; native_component_stage_ID; component_source_owner; source_partition_version; excluded_component_vector_ID; component_source_gate; native_component_scope_ID; facility_ID; service_ID | 资产保管人清点全部实际实例、来源 BOM 和实体预留区间，包括计量仪器、共享空间和空闲责任人。记录 building_components 的唯一组件及阶段责任和确切原生来源拆分。已包含的卫生被动装修及器具组件保留真实卫生服务 source_ID，并按 sanitary_source_partition 使用固定几何或设备暴露量；不得作为额外本地资产投入。这些是同一不可变原始组件及来源账本的关联单过程视图，不得重复测量或新计资产。使用经校准距离测绘和不可变 POS 时钟；保留同一区间份额，测绘孔洞及重叠和每层货架。由端点推导 duration/device_h。独立采集同一几何或设备维度的预期寿命证据及完整累计原始暴露历史；厂家标称质量或寿命不是实测清单。采集完整来源原生 B_a/D_a 及实际修理、安装、运输、终端来源，关联原阶段注册表。V_a 或 L_a 变化时重算所有旧历史；每个实例均须具备完整来源及暴露量。 汇总公式：A_asset_row=sum_a f_a_owner；向量=sum_a f_a_owner*V_a；每参考流 | B_a/D_a 为相同原生单位；完整资产为 Item(s)；时钟为 s/h；几何暴露为 m2h；设备暴露为 device_h | 每次采购、区间边界、修理及退役；更新累计历史 | 完整来源及实体寿命，全部责任人及期间 | 每个声明资产类别的全部实例 | 每参考流 | 实际完整 BOM；原生来源计量；经校准测绘及时钟；预期寿命证据；累计闭合 |
| cp_services | counter_retail | telecom; payment_attempt; payment_capacity; cleaning; sanitary_visit; sanitary_capacity; hvac_containment; calibration | 原始列名服务阶段账本 | service_ID; contract_scope_ID; stage_ID; source_ID; original_request_ID; attempt_ID; accessor_person_ID; shift_ID; line_ID; heatpump_ID; instrument_ID; start_i; end_i; executed_flag; partial_flag; original_reserved_owner_ID; native_B; native_D; source_vector_ID; water_meter_ID; energy_meter_ID; material_ID; material_kg; material_purity; instrument_source_ID; opening_R32_kg; closing_R32_kg; cylinder_before_kg; cylinder_after_kg; signed_scale_correction_kg; technical_transfer_ID; external_air_path_ID; combined_uncertainty_kg; accessor_entry; accessor_exit; provider_first_processing; provider_response; processing_core_s; all_processing_core_s; line_activation; line_deactivation; all_line_port_h; all_executed_attempts; platform_activation; platform_deactivation; all_platform_h; facility_owner_map_ID; all_facility_h; crew_person_ID; original_job_ID; all_crew_person_h; transport_leg_ID; waste_portion_ID; calibration_ID; pool_ID; version; native_source_ID; native_period_ID; native_period_start; native_period_end; native_member_ID; native_membership_start; native_membership_end; native_component_scope_ID; platform_slot_ID; activation_event_ID; actual_activation_start; actual_activation_end; room_ID; facility_possession_start; facility_possession_end; facility_reservation_start; facility_reservation_end; accessor_event_ID; worker_person_ID; worker_signon; worker_signoff; crew_interval_start; crew_interval_end; crew_phase; all_activated_platform_h; all_processing_platform_h; all_held_facility_h; all_occupied_facility_h; all_executed_accesses; component_ID; component_source_owner; shared_source_ID; shared_period_V_ID; direct_occupied_source_ID; direct_empty_source_ID; partition_source_ID; provider_actual_end; provider_end_kind; task_area_ID; dedicated_task_start; dedicated_task_end; all_direct_task_person_h; shared_job_ID; parent_source_ID; parent_native_B; parent_native_D; parent_source_vector_ID; source_member_share; event_ID; event_owner_ID; event_owner_record_ID; direct_event_vector_ID; common_event_vector_ID; event_vector_ID; source_restoration_record_ID; restored_period_vector_ID | 零售商来源负责人取得实际原始供应方或内部过程记录，不得假定已取得合格供应方。按 building_components 固定组件责任、按 sanitary_source_partition 固定卫生来源拆分，并按 service_contracts/native_capacity_clocks 固定服务范围及计量；由实际来源成员、期间及端点记录独立确定各列名原生 D；记录原始组成数量、身份、原生单位、来源记录、阶段时钟、实际工作和实际消耗的非处理容量。即使没有验收产出，专用作业仍保留原始预留责任人。区分实际执行的原始授权尝试与已激活可用小时；保留失败、部分执行及未执行证据。员工卫生设施使用关联实际人员及班次；电信关联实际激活线路；空调关联每台实际纯 R32 机组。全部承包方公用设施、资产、化学品、运输、校准和终端资源均有实际原生来源记录；本地资产电力及已包含来源遵循 source_stages。一个事件的两个视图读取同一不可变 ledger_ID/record_ID；不同供应与接收来源保留独立出处。缺失来源、物种或数量均为不完整。 汇总按 calc_services 的明确分支：Count 数量按原责任人汇总每次实际已执行原事件的一计数；环境向量按同一原事件责任人汇总其已构造直接加公共 V_i，不再除全部事件 D 或乘时长及次数份额。各 h 原生服务保留自身来源恢复及固定 h 责任分支。P/来源恢复、i/事件向量、o/原责任记录逐级关联，不得混用；只除 Q 一次。 | 原期间、成员、激活、处理、使用及人员端点为 UTC；all_*_h 和 duration_i 为 h；已执行尝试或使用次数为 Item(s)；native_B/native_D 使用 service_contracts/native_capacity_clocks 固定的各服务单位；组成 *_kg 为 kg，电力为 MJ/kWh，货运为 t*km/km/h | 每个原请求、激活、阶段及使用事件；完整原始时钟 | 全部执行、失败、部分工作、待机及来源寿命历史 | 确切列名来源阶段及全部原始受益人 | 每参考流 | 签署的原合同及原生记录；经校准组成项仪表；全责任人时钟及阶段守恒 |
| cp_freight | counter_retail | freight_loaded; freight_empty; freight_idle | 原始承运运输段账本 | ledger_ID; leg_ID; stage_ID; dispatch_ID; receipt_ID; original_ID; carrier_ID; portion_ID; owner_ID; occupied_volume_m3; usable_cargo_volume_m3; reservation_map_ID; void_owner; km_start; km_end; loaded_km; empty_km; idle_start; idle_end; load_kg; native_B; native_D; source_vector_ID; original_pool_ID; version | 物流负责人在发货前测量各原始包装份额实际封闭占用体积和车辆可用货舱几何。本路线固定按体积约束分配：责任人份额为其占用体积除以完整可用货舱体积；全部空隙容量归原始车辆预留责任人，所有份额之和为一。空载及怠速运输段保留原始预留图。载货数量为实际吨位乘实际载货 km；空载 km 和发动机实际怠速 h 分列来源，不得藏在 t*km 内。匹配独立发货及收货运输段 gate；失败、退货收集及空载调位均保留实际活动。失败原件入库运输从这些同一不可变记录恢复；成功原件供应商入库运输仍排除。零售商承担的退货及废物发运至接收 gate 运输只纳入一次；按 source_stages 从处理或其他组合来源中排除这些确切运输段。排除客户自身交通。来源燃料、车辆及维护阶段有完整原生 B/D 和全责任人几何闭合；不得改用质量或经济后备方法。 汇总公式：A_loaded=sum load_kg/1000*loaded_km*share；A_empty=sum empty_km*share；A_idle=sum (idle_end-idle_start)/3600*share；每参考流 | 实际载荷及份额质量为 kg；几何为 m3；里程及运输段为 km；怠速为 s/h；载货范围为 t*km；原生 B/D 为相同原生单位 | 每条实际载货、空载或怠速运输段及 gate | 原入库、退货、发运历史，含旧 Q | 仅零售商承担的运输段及恢复 F 的原入库运输 | 每参考流 | 经校准秤、几何、里程表及时钟；实际全责任人货舱图；独立接收及原生承运来源 |
| cp_waste | counter_retail | waste_electrical; waste_carton | 原始实物载体账本 | ledger_ID; movement_ID; carrier_ID; portion_ID; parent_original_ID; material_state; owner_ID; open_kg; generated_kg; physical_return_kg; same_portion_state_change_kg; dispatched_kg; confirmed_missing_kg; observed_close_kg; D_kg; R_kg; instrument_ID; timestamp; receiver_ID; original_pool_ID; version; original_component_ID; fragment_ID; source_origin_portion_ID; packaging_component_ID; current_holder_ID; custody_event_ID; actual_component_list_ID; actual_composition_record_ID; admission_record_ID; admission_status; receiver_input_scope_ID | 废物保管人使用经校准秤，分别独立称量每个原始完整废物份额或载体，以及每次总发运、实际退回及子集和接收 gate 的实际状态质量。电气废物份额仅保留实际可追溯的原器件零件、碎片及直接包装份额，不声称是完整合格器件。单列运输纸箱属于另一载体，不得重复计内含物。原始来源责任图和实物保管责任图分开。对匹配的同状态责任人份额独立称量，公共载体部件只计一次；退回子集须有自身实测份额 ID 和状态，不得假定质量份额不变。预测保管期末量=open+generated+physical_returns+独立测量的同一保留份额 state_change-dispatched-confirmed_missing；独立观察期末量；residual=observed-predicted。正负残差为未解释增加或减少，不是排放或自动转移。不得由湿质量推导释放物种、水分换算或来源份额。不采集废物父项存在计数。goods_custody_lineage 保留原始整件商品事件、数量、合格状态及 Q/S/F/T/O 记录，以及每个原件、组件、碎片及份额的质量谱系；碎片不得改变整件数。 汇总公式：A_waste_row=实际责任人 D_kg 之和；每参考流；不得在退回时再计制造或抵扣 | 每个原件、组件、碎片及份额的实际明确状态实物质量为 kg；事件为 UTC | 每次实物产生、移动、退回、接收及独立库存关闭 | 全部保管原件，含前期材料及原 Q | 两种声明的外送固体载体；已包含服务内部使用同一固定规则 | 每参考流 | 经校准的独立发运、退回、接收及期末称量；谱系及状态照片；带符号残差对账 |
| cp_treatment | counter_retail | treatment_electrical; partial_electrical; treatment_carton; partial_carton | 原始接收方阶段账本 | source_ID; job_ID; stage_ID; carrier_ID; portion_ID; intake_R_kg; pre_treatment_mass_kg; complete_flag; completed_time; U_kg; original_reserved_owner_ID; stage_start; stage_end; staff_ID; line_ID; active_flag; native_B; native_D; source_vector_ID; error_coverage_ID; original_pool_ID; original_Q; version; actual_component_list_ID; actual_composition_record_ID; admission_record_ID; admission_status; receiver_input_scope_ID; treatment_source_stratum_ID; admitted_state_scope; admitted_composition_scope; native_D_U_scope_ID; parent_treatment_source_ID; actual_input_state | 接收方来源负责人分别独立记录接收 R 和按谱系唯一匹配、最终完成全处理的处理前份额 U，不得以收据替代完成证明。专用作业须有排他产线及人员时钟，在每次起止、责任改变、中断、阶段完成及错误或缺口处分段；duration=(end-start)/3600，不得有缺口或责任重叠。按原始预留责任人保留实际准备、已消耗的接收前等待、部分处理及非处理容量，包括 U=0 和历史库存 D=0/U>0。完整处理来源从明确记录的最终处理阶段起，含其下游终端残渣；以确切 stage_ID 排除入库货运及已计费的部分处理或准备阶段。实际完整 U 的原生来源 D_U 为全部最终完成的唯一处理前 kg，独立于目标 U；部分处理原生 D_h 为独立观察的全部专用阶段 h。后续完成时替换阶段归属及历史，并传播至所有旧责任人及 Q；不得重加已计阶段或丢弃原活动。须记录实际去向及最终残渣处理；不得给予避免产品抵扣。缺口、未获验证的计量或部分处理不得使份额成为 U。 汇总公式：A_treatment_row=实际归属的唯一 U_kg 之和；A_partial_row=实际归属的专用阶段 h 之和；每参考流；通过 B/D 保留实际完整向量 对电气 waste_electrical/treatment_electrical/partial_electrical，保留同 SKU 实际零件及直接包装份额的状态、组件组成，以及接收准入接纳、拒收或待定记录。排除单列运输纸箱和无关废物。完整处理原生输入及组成范围和全部已完成 U 的原生 D 必须匹配实际已准入分层；来源分母保留全部匹配且完成的原始处理前 kg，独立于目标 U，确切来源阶段拆分前保留更广父原生 B/D。拒收、待定或接收前阶段仍保留实际部分及非处理 h 和原责任人，不得成为 U。 | 独立 R、处理前质量、U 为 kg；阶段端点为 s；专用阶段为 h；B/D 为相同原生单位 | 每次接收、阶段边界、退回及经核实完成 | 跨期间及责任人的完整原始接收方历史 | 电气器件与瓦楞纸箱分别使用不同处理来源；不得共享不透明来源 | 每参考流 | 独立接收计量及校准；谱系；完成及最终去向证明；完整原时钟、错误覆盖及阶段来源守恒 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| reference_one | retail_service | 当独立采集的 Q>0 时，Q/Q=每参考流 1 Item(s)；Q=0 时无法归一化。此计算服务参考量不是工厂器件质量。 | Q; cp_acceptance | 1 Item(s) |  |
| calc_acceptance | retail_service | Q=按实际 return_policy_ID 及已记录 observation_start/end/closing_basis，于 close_time 原事件替换后 final_valid=1 的合格唯一 original_ID 数量之和。未关闭权利保持待定。实物退回或完全撤销（即使没有移动）将先前有效交付从 Q 扣除；无移动更正仅替换原事件实际有效性，不得虚构移动。拒收、重复工作及内部转移不增加 Q。之后合格的同原件再售贡献一次最终有效交付，不新计 W/I 原点。验收仍有效的纯财务部分退款不改变 Q。保留全部先前资源、实际保管及开放责任；更新旧 original_pool_ID，不得建立新批次。 | original_ID; final_valid; close_time; original_event_ID; cp_acceptance | Q |  |
| calc_goods | failed_original | A_failed_original=唯一原 F 件数之和。每个 F 的向量恢复 W=(B_W/D_W)*source_vector_W 加其原货运段来源 I；实物数量 A_failed_original/Q 不是额外向量乘数。S/F/T/O 和 original_m0 来源份额须在原收货状态闭合；不得换用当前湿质量。 | F; B_W; D_W; source_vector_W_ID; original_inbound_leg_ID; original_m0; cp_goods; cp_freight; Q | A_failed_original/Q |  |
| calc_energy | electricity | 每一同仪器无复位分段 E_segment=end_kWh-start_kWh+true_minus_indicated_kWh。E_net=sum E_segment 减去经证明已包含的嵌套服务 kWh 一次。A_electricity=3.6*sum 各回路 E_net*固定全责任人份额。3.6 仅为 kWh 到 MJ 换算；A_electricity/Q 只除一次，不是排放因子，不再分配。 | start_kWh; end_kWh; true_minus_indicated_kWh; nested_meter_ID; owner_map_ID; cp_energy; Q | A_electricity/Q |  |
| calc_assets | asset_building; asset_rack; asset_counter; asset_pos; asset_terminal; asset_router; asset_lighting; asset_heatpump; asset_cctv; asset_scale; asset_distance_meter | 对每个实际资产实例应用 asset_history：V_a=(B_a/D_a)*source_vector_ID，含各确切原生来源阶段；A_asset_row=sum_a e_a_owner/L_a；环境结果=sum_a (e_a_owner/L_a)*V_a/Q。保留全部原来源更正及终生责任人；不得以汇总数量乘代表来源向量。 | B_a; D_a; source_vector_ID; e_a_owner; L_a; E_a; original_Q; cp_assets; Q | A_asset_row/Q |  |
| service_contracts | telecom; payment_attempt; payment_capacity; cleaning; sanitary_visit; sanitary_capacity; hvac_containment; calibration | 固定范围及原生计量：telecom 为一条实际激活固定数据线路小时；native_D=全部实际激活 line-port_h，含空闲及远端网络、设备、能源、维护和终端阶段，不含本地路由器及电力。payment_attempt 为一次实际执行的原始 attempt_ID，从供应方首次处理至已记录响应或中断；包含失败及部分处理，native_D=独立记录的全部已执行尝试数，汇总件数前先直接拆分每次尝试核心秒来源，并按 native_capacity_clocks 守恒拆分完整时钟共享来源。payment_capacity 使用 native_D=all_platform_h，即按 native_capacity_clocks 独立重建的全部成员实际激活非处理槽 h；排除实际处理区间，保留匹配的非处理来源份额，含失败及未执行消耗。cleaning 和 calibration 分别使用按 native_capacity_clocks 从各自完整原始来源成员及期间得出的 native_D=all_crew_person_h，包括实际场外准备及行政、交通、受约束等待、中断或失败工作、返程释放及清理；包含承包方设备、实际确切用品、参考标准、公用设施、运输及去向，不含当地清单仪器及直接已计公用设施。校准参考件和时钟不得视为环境免费。sanitary_visit 为一次原始实际使用者进出事件，含中断使用；native_D=D_visit 为固定完整来源成员及期间内全部实际已执行使用事件数。先直接拆分逐次实际水电记录；全部公共器具、资产及清洁来源先按 sanitary_source_partition 在有人使用与实际空置容量间拆分，再按各次原始使用时长分配公共有人使用份额，不用次数份额。匹配员工 person_ID/shift_ID；其他使用者保留其他责任人。sanitary_capacity 使用 native_D=all_facility_h，即按 native_capacity_clocks 排除同房间全部使用者占用区间后的实际持有空置房间 h，并保留确切空置来源及全部原始预留责任人；不计未来预订。卫生来源仅含 building_components 划定的卫生专用装修、器具及阶段、实际用品、已包含公用设施、维护，以及遵循 cp_waste/cp_treatment 的实际载体收集及完整或部分处理。排除结构本体、公共建筑被动装修及每个已显式归属的本地资产；实际电力阶段按 source_stages 处理。有人及空置两个子来源按 sanitary_source_partition 对同一原来源只拆分一次。hvac_containment 为实际 R32 机组 device_h，native_D=全部实际机组时钟小时，含纯 R32 补充制冷剂制造、密闭计量、实际释放及回收、人员、参考件、校准和终端回收；不含资产 BOM 已含的初充制冷剂制造、设备修理或资产及运行电力。每个已包含原生组成项使用同一固定计量方法：实际供应材料 kg 和原状态来源谱系按 cp_goods，公用设施分段按 cp_energy，原生资产实例按 cp_assets，货运按 cp_freight，实物载体及完成量按 cp_waste/cp_treatment。已包含记录保留其真实服务 source_ID，不得作为本地卡另加。热泵资产 V 排除本服务保留的全部 R32 密闭、补充、释放及回收阶段。所有列名来源使用 original_stage_registry；每个实际组成项的 ID、数量、单位、来源及状态均须具备，不得是未来不透明因子。来源或受益人未知时不得完成。 | service_ID; contract_scope_ID; stage_ID; native_B; native_D; source_vector_ID; original_request_ID; attempt_ID; accessor_person_ID; shift_ID; line_ID; heatpump_ID; instrument_ID; start_i; end_i; cp_services | fixed_native_service_scope |  |
| hvac_r32_metrology | hvac_containment | 每个已确认纯 R32 回路保留工厂初充来源 BOM，在回路边界服务时独立称量完整回收的期初及期末存量，记录供应及回收钢瓶称量前后端点和带符号秤校准更正，以及每次封闭技术转移、残余量和实际外部释放路径。完整回路质量核算使用相同 R32 状态、已知纯度及完整封闭技术存量；技术转移不是释放。仅在所有流入流出及存量均独立计量，且剩余质量有独立确认的外部空气路径并传播不确定性时，Release_to_air=经核实的 R32 总流入+期初存量-流出-期末存量。未解释带符号残差、未知混合物、未观察泄漏或缺口为不完整，不得假定为释放或零。保留实际完整区间，不插值零、不发明容差。须有合格秤、充注、回收及来源记录，并计入实际校准资源；充注标签或压力本身不能证明释放质量。未知泄漏阻止底层原生来源成为完整来源。 | heatpump_ID; material_ID; material_kg; calibration_ID; stage_ID; cp_services | qualified_contained_R32_source |  |
| calc_services | telecom; payment_attempt; payment_capacity; cleaning; sanitary_visit; sanitary_capacity; hvac_containment; calibration | 明确使用三个记录层级：P 为原始尚未分配的原生来源或阶段互斥的子来源期间；i 为一次已执行原事件；o 为原始责任人及核算池。在 P 层仅恢复一次 V_P=(native_B/native_D)*source_vector_ID，并由 source_restoration_record_ID/restored_period_vector_ID 记录。保留 parent_source_ID 及其原始 B/D 和子来源 partition_source_ID；building_components、sanitary_source_partition 和 native_capacity_clocks 拆分该已恢复来源，不得重复恢复父来源。Count 分支仅适用 payment_attempt 和 sanitary_visit。event_ID 分别为 attempt_ID 或 accessor_event_ID；按此原始已执行 ID 去重，包含已执行的失败及部分尝试、实际中断使用。每个实际事件 n_i=1；未执行不贡献 Count，其真实容量资源保留在独立 h 来源。event_owner_record_ID 固定原始 event_owner_ID；已记录责任人为 o 时 I_i_o=1，否则为 0。原事件责任缺失或冲突时，保留实际事件及来源并标不完整；不得按时长、价格或验收产出推断责任。构造 V_i=V_direct_i+V_common_i，关联 direct_event_vector_ID/common_event_vector_ID/event_vector_ID。直接组成来源已完成其一次原生 B/D 恢复；按固定时钟规则，以实际时长或核心份额将已恢复公共来源归给 i。这些份额仅用于构造 V_i。A_count_o=sum_i n_i*I_i_o；E_count_o=sum_i V_i*I_i_o。V_i 构造后不得再除全部事件 D，不得再乘使用或尝试次数份额、时长或核心份额，也不得再次恢复其父 B/D。原生 D_visit/attempt 保留为 P 层独立观察的完整来源事件参考及恢复证据，不是第二个事件乘数。实际事件件数不得按时长重新加权。这两张 Count 卡令 A_service_row=A_count_o，环境分子为 E_count_o。小时分支仅适用 telecom、payment_capacity、cleaning、sanitary_capacity、hvac_containment 和 calibration。保留每个确切 h 原生来源在 P 层自身的完整 B/D 恢复及固定完整范围 h 分母和责任时钟；source_vector_ID 必须为该子来源，不得在两个子来源均使用完整公共父来源。对每个唯一 h 原生来源或子来源期间记录 j，按 service_contracts/native_capacity_clocks 汇总责任人 o 的实际原生子时钟量得到 h_j_o；原始 duration_i=(end_i-start_i)/3600 及守恒子 source_member_share 仅在构造这些原生活动量时用一次，不得在本步骤重乘。H_j_all=同一完整实际原生成员及期间范围内全部原责任人 h_j_owner 之和。s_j_o=h_j_o/H_j_all；A_h_o=sum_j h_j_o；E_h_o=sum_j V_P_j*s_j_o，每个已恢复的完整来源期间 V_P_j 只用一次，不得在各时钟区间重复使用。正来源若 H_j_all 缺失或非正，保持不完整。令 A_service_row=A_h_o，环境分子为 E_h_o；此 h 责任分支不得重新加权 Count 事件或已归责任人的向量。最终实物 A_service_row/Q 和环境分子/Q 均只除一次；保留全部失败、部分及非处理资源，更正时替换旧责任人及 Q 历史。Item(s) 为实际已执行事件，不得代指 h、金钱、容量或选择器。 | native_B; native_D; source_vector_ID; start_i; end_i; executed_flag; original_reserved_owner_ID; cp_services; Q; parent_source_ID; parent_native_B; parent_native_D; parent_source_vector_ID; partition_source_ID; source_member_share; cp_assets; cp_energy; attempt_ID; accessor_event_ID; event_ID; event_owner_ID; event_owner_record_ID; direct_event_vector_ID; common_event_vector_ID; event_vector_ID; source_restoration_record_ID; restored_period_vector_ID; processing_core_s; provider_first_processing; provider_actual_end; accessor_entry; accessor_exit; native_source_ID; native_period_ID; native_member_ID; all_platform_h; all_facility_h; all_crew_person_h | A_service_row/Q; environmental_numerator/Q |  |
| calc_freight | freight_loaded; freight_empty; freight_idle | 对每条原运输段，载货 t*km、空载 km 和实际怠速 h 分别恢复完整原生承运 B/D 来源。使用 cp_freight 固定的同段全责任人占用及空隙预留几何计算各责任人数量；A_loaded=sum load_kg/1000*loaded_km*share；A_empty=sum empty_km*share；A_idle=sum (idle_end-idle_start)/3600*share。各 A_row/Q 只归一化一次，保留自身来源向量、原商品责任及从组合来源中排除的确切阶段 ID。不得由载货距离推断空载或怠速活动。 | load_kg; loaded_km; empty_km; idle_start; idle_end; occupied_volume_m3; void_owner; native_B; native_D; source_vector_ID; cp_freight; Q | A_loaded/Q; A_empty/Q; A_idle/Q |  |
| calc_waste | waste_electrical; waste_carton | A_waste_row=独立实测归属责任人的总发运 D_kg 之和；数量=A_waste_row/Q。实际退回保留为关联原份额 ID 的独立总移动；D 和 R 均不等于 U。保管库存带符号残差仅作质量核对。原始 W/I 只保留一次，碎片或退回不重复报废，不从库存缺失推断环境释放。 | D_kg; portion_ID; parent_original_ID; original_pool_ID; cp_waste; Q | A_waste_row/Q |  |
| calc_treatment | treatment_electrical; treatment_carton | U_all=完整原来源中最终完全处理、独立匹配的唯一原始处理前 kg 总量，含历史库存。恢复 V_U=(native_B/native_D)*source_vector_ID；native_D 独立计量全部完成 U 范围。目标 s=U_owner/U_all；A_treatment_row=U_owner；环境分子=V_U*s，不再乘去向比例。U_all=0 时完整已完成阶段无法归一化；按 calc_partial 保留所有实际部分处理及准备资源。D=0 不得将历史库存 U 置零。 | U_kg; portion_ID; complete_flag; native_B; native_D; source_vector_ID; original_Q; cp_treatment; Q | A_treatment_row/Q |  |
| calc_partial | partial_electrical; partial_carton | 对每个实际排他归属的专用来源阶段，h_i=(stage_end-stage_start)/3600，含准备、已消耗接收前等待、中断及部分执行。以独立计量的全来源专用 h 为 native_D，恢复 V_h=(native_B/native_D)*source_vector_ID；A_partial_row=sum 原责任人 h_i；环境分子=sum 原责任人 V_h，在共享前先拆阶段。不使用 U 分母或零完成截断。错误、缺口或重叠使完整性不成立。后续完成时转移或替换阶段归属，不替换原资源历史；确切 stage_ID 不得在完整处理中再计。 | stage_start; stage_end; stage_ID; native_B; native_D; source_vector_ID; original_reserved_owner_ID; error_coverage_ID; original_Q; cp_treatment; Q | A_partial_row/Q |  |
| native_capacity_clocks | payment_attempt; payment_capacity; sanitary_visit; sanitary_capacity; cleaning; calibration | 来源负责人在提取目标前，依据原始来源分子固定 native_source_ID/service_ID/native_period_ID、实际 native_period_start/end 及全部 native_member_ID 成员区间。每个分母覆盖该确切来源范围内所有原始受益人，包括失败、空置及非处理消耗；目标商户、班次或验收产出不得重新定义成员或期间。端点记录包含原事件及 record_ID、UTC、实际激活、持有或签到证据、实际起止、成员变化、原预留责任人及错误缺口覆盖。逐区间从自身原端点推导 duration_i=(end_i-start_i)/3600；将各成员实际区间与固定原生来源期间求交，在每次成员、状态或责任边界处分段，仅在同一成员内对重叠求并集。不同同时存在的实体成员分别相加。不得在区间求和内重复外层全时长，排除未来预订区间。payment_capacity：成员为面向一个商户终端、已实际激活的供应方授权槽位 platform_slot_ID，每槽最多串行执行一次原始尝试。持有区间从实际激活至实际停用，不是下单或预订时间。处理区间为每个已执行 attempt_ID 的 [provider_first_processing,provider_actual_end)；provider_actual_end 是由 provider_end_kind 标明的、独立记录的实际响应或中断端点，含失败及部分处理；须位于激活区间内，同槽不得重叠。all_activated_platform_h=sum 各槽激活并集 h；all_processing_platform_h=sum 各槽实际处理并集 h；all_platform_h=sum 各槽激活区间减去同槽处理并集，故 all_activated_platform_h=all_processing_platform_h+all_platform_h。payment_capacity 的 native_D 仅为 all_platform_h。其来源排除所有已执行处理阶段；实际排队、执行前及非处理待机保留原责任人。直接处理及核心秒来源归其实际尝试。完整原始来源只恢复一次，并证明直接处理、直接非处理及剩余公共阶段的原始阶段向量互斥拆分；公共基础设施来源排除所有已直接暴露的 stage_ID。仪表或核心记录若是已包含阶段的视图，只在原分子内移动或替换该确切阶段，不得新增来源。剩余共享远端基础设施、资产及能源来源在完整激活槽时钟上只恢复一次，再按处理及非处理槽 h/all_activated_platform_h 拆分；在处理中，公共份额按实际各尝试槽 h 分配，另行实测处理来源按实际 core_s 分配。保留全部已执行尝试数作为独立 payment_attempt 原生参考，不得再次乘到已归属向量。sanitary_capacity：成员为实际持有并实际预留用于服务的单人房间 room_ID；成员区间由已记录持有及预留变化起止，含实际持有的闭店及待机小时。all_held_facility_h=sum 实际房间持有并集 h；all_occupied_facility_h=sum 位于同房间持有区间内的实际 accessor_entry/accessor_exit 并集 h，含中断使用；all_facility_h=sum 持有区间减同房间使用者并集。每次使用关联原始 accessor_event_ID/person_ID/shift_ID 或独立非员工责任人。同房间使用者重叠、进出未记录或使用在持有时钟外时不得完成。sanitary_capacity 的原生 D 仅为 all_facility_h；全部实际已执行使用另行定义 D_visit。sanitary_source_partition 固定相应实际空置来源。cleaning/calibration：逐个 service_ID/source_ID/native_period_ID 分开计算，每个原生成员是一位实际实体 worker_person_ID，保留该人在此来源中的全部专用 original_job_ID/crew_interval 记录；改变作业不得创建第二个同时存在的人员成员，包括场外准备及行政、动员交通、执行、实际受约束等待或中断、失败及部分工作、清理以及实际返程释放。由实际 worker_signon/signoff、crew_interval_start/end 和 crew_phase 限定每个人的专用时间线；只排除有证据的非在岗或私人时间和其他作业区间，其他责任人保留在其自身来源账本。已作阶段拆分的清洁或校准来源，其实际专用成员区间 source_member_share=1。父作业若也服务卫生清洁，先在完整实际专用人员时钟上保留 parent_native_D，再按 sanitary_source_partition 拆分：直接任务区间按实际任务子来源取份额 1/0，共享支持区间用各子来源 all_direct_task_person_h 除以父 all_direct_task_person_h，并使每个原区间各子来源份额之和为一。这些是同一原作业、人员及区间记录的守恒视图，不是同时计两个作业。all_crew_person_h=sum 固定已采用子来源期间内全部实际员工、作业和责任人的同区间 duration_i*source_member_share，保留全部已分配实际准备、交通、等待、失败及清理区间。同时保留原始父 D 和独立重建的完整子来源参考 D；每个清洁或校准来源的 native_D 为其自身 all_crew_person_h，不是两个服务合计、仅现场 h、已完成清洁面积、证书数、付费 h 或计划预订。一个人不得同时归两个作业。失败或无产出的专用作业小时保留原始预留责任人。任何正原始来源若适用 D 缺失或非正、成员未解释、时钟缺口重叠或处理及空置阶段不可分，须保留原来源和责任历史并标不完整，不得置零。 | native_source_ID; service_ID; native_period_ID; native_period_start; native_period_end; native_member_ID; native_membership_start; native_membership_end; platform_slot_ID; actual_activation_start; actual_activation_end; provider_first_processing; provider_response; room_ID; facility_possession_start; facility_possession_end; facility_reservation_start; facility_reservation_end; accessor_event_ID; accessor_person_ID; shift_ID; accessor_entry; accessor_exit; worker_person_ID; worker_signon; worker_signoff; original_job_ID; crew_interval_start; crew_interval_end; crew_phase; original_reserved_owner_ID; source_vector_ID; native_B; native_D; cp_services; provider_actual_end; provider_end_kind; source_member_share; parent_source_ID; parent_native_B; parent_native_D; parent_source_vector_ID; task_area_ID; dedicated_task_start; dedicated_task_end; all_direct_task_person_h; shared_job_ID; partition_source_ID | all_platform_h; all_facility_h; all_crew_person_h; all_activated_platform_h; all_processing_platform_h; all_held_facility_h; all_occupied_facility_h; D_visit |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | 具体数据集完成前，每个未绑定行须有适配确切对象及配置、方向、Product/Waste 类型、属性单位和状态的官方直接流证据；供应方来源和地域另需证据。数量、面积、质量或能量支持不是具体流绑定。电力只采用已核历史使用点交流电 Product 身份和 1 MJ 参考量，不证明供应商或电力组合。不得虚构 UUID。 | 官方直接身份原件；cp_acceptance；逐行来源证据 |
| metrology | all inventory rows | 保留实际仪器、校准及参考材料身份、时间分辨率、带符号更正、不确定性、状态、采样或事件边界、错误覆盖及全部缺口。仅作背景记录的记录仪不能证明未观察期间持续合规。不得发明验收温度、法规限值、容差、因子、寿命或质量。数量或来源缺失及未验证时保持不完整，不得置零。 | 校准及参考件来源记录；完整时钟；实际不确定性记录 |
| service_source | cp_services; cp_treatment | 预期适用服务或原生过程不等于现有合格供应方。完成须具备本文已固定的范围、实际原始组成来源及计量、独立实测原生 D、执行、部分执行及容量时钟、全责任人闭合和确切阶段纳入及排除证明。仅有原生来源元数据或付款收据不充分。 | service_contracts；original_stage_registry；cp_services；cp_treatment |
| responsibility | cp_goods; cp_assets; cp_waste | 保留不可变原记录、独立保管、来源及受益人账本、全责任人未知残差、旧 Q 和带符号替换。不得用湿质量残差、库存差、空来源、未来预订或将来抵扣解决缺失实物事件或来源。重开迟延退货或修订来源时须替换全部受影响旧后继记录。 | cp_goods；cp_assets；cp_waste；original_pool_ID/version |
| bilingual | all inventory rows | 中英文须保留相同有序行、协议及规则 ID、引用、方向、类型、单位、公式、分母、条件、禁令和 gate。翻译全部人读范围、角色、状态、质量及来源文字；保留稳定 ID 及枚举。须比较实际解析数组及完整单元格，不仅查看可见 Markdown 或指纹。 | 原文与解析内容双语实质审查 |
| readiness | all inventory rows | 候选方法编写、翻译对齐和有限一致性结果，与独立科学审查、实际合格现场采集、完整来源完成、绑定核实及发布分别处理。每个交付数据集披露各待定条件；不得自动升级方法状态。 | manifest review_metadata 及实际数据集披露 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| admission | retail_service | 型号、地区、包装 BOM 不符，含选装辅助配置，非私人或企业采购，远程渠道，通电或改装路线，资格未关闭，或 route 所述缺席未证明时，拒绝适用。 |  |
| q_check | all inventory rows | 须有独立按事件定义的 Q 和确切原始替换历史；最终实物量与最终服务有效性须对账，不得把收据、尝试或碎片数等同于合格器件数。Q=0 核算池明确保持无法归一化。 |  |
| quantities | all inventory rows | 每个实际正来源须有兼容原生 B/D、确切实物量、身份、状态、单位及一次归一化。原生分母非正或缺失、共享来源未归属、身份或数量未知时，数据集不得完整。不得发明数值质量门槛或默认范围。 |  |
| assets | cp_assets | 逐实例及来源核对真实行及 BOM；全部区间及责任人闭合，同维度 L>=E，全部历史份额<=1，核对实际退役及历史替换和逐实例 sum f*V。寿命或终端来源缺失为待定，不得归最后责任人。 |  |
| bundles | cp_services; cp_freight; cp_treatment | 须有守恒完整原生来源及全部实际公用设施、资产、修理校准、载货空载怠速运输段、准备、部分或未执行和最终去向的确切阶段注册表。来源不得既被包含又独立相加；不得在完成量或产出为零时删除正资源。 |  |
| carrier_completion | cp_waste; cp_treatment | 核对独立总 D、退回载体、R、唯一完成的原始处理前 U、实际全责任人份额、库存残差及原 Q。收据不是完整处理；U=0 时保留部分及未执行专用 h，D=0 时保留历史库存处理。不得自动抵扣或推断基本流释放。 |  |
| projection | all inventory rows | 须正常确定性同步 structured 且指纹有效，全部受支持规则、卡、协议、计算及来源存在，无孤立引用，中英文实质对齐，并完成无跳过关系的有限一致性检查。这些检查不批准科学证据或实际现场表现。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅已证实满足本候选方法全部条件的收窄增量零售服务；须披露待审条件。 |
| excluded_use | 整个 CPC 末级分类、商品生产、企业或批发采购、安装调试、实际质量或安全认证、自动方法批准。 |
| required_metadata | original_ID; actual_site_ID; label_region; revision; pack_BOM_ID; Q; close_time; original_pool_ID; source_stage_registry_ID; asset_ID; native_source_ID; native_D; version |
| required_quality_disclosure | 流绑定、现场资格、原生来源、计量、原责任关闭、科学及独立翻译审查的确切待验证条件。 |
| update_trigger | 任何型号、状态、地区、包装、路线、事件、Q、来源向量或 D、寿命、责任、实际处理和绑定证据改变；须传播至旧历史。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc3-62289 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62289 | 已保留的所引 Structure/Detail/EN/2100 坐标 UN CPC 3.0 原始注释；62289 纳入 462 配电及控制设备；该分类来源不证明具体零售交易、库存或清单数量。 |
| schneider-a9f74116-specification | handbook | https://www.se.com/sg/en/product/A9F74116/miniature-circuit-breaker-mcb-acti9-ic60n-1p-16a-c-curve-6000a-iec-en-608981-10ka-iec-en-609472/ | 官方新加坡产品页正文用于型号、1P、16 A、C 曲线及附加件为选件的识别；不采用页面碳足迹、回收潜力、包装回收成分宣传作为清单或实测值。实际原件包装须另采。 |
