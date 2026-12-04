---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paints-varnishes-and-lacquers
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 专业涂料店原厂密封丙烯酸共聚乳液漆整桶零售


## 1. 范围与适用性

本候选方法覆盖原厂配制含颜料水基丙烯酸共聚乳液漆原封完整容器，实体专业涂料柜台最终使用零售，适用受支持的scope及class_scope规则。品牌/型号、国家/批次/规格、实际配方、净湿装量/容量及完整容器/内衬/封口/标签/包装BOM为g字段，不设Dulux/VinylMatt/5L/英国门槛。实际完整湿态配方不是干膜、纯树脂或颜料。须自身供应配方/来源及密度/温度，不用案例SDS浓度/杀生剂默认值；Mouldshield脚注属另一产品。保留现有直立原封无摇匀无服务设备路线、真实失败及独立牺牲QA。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别


| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-paints-varnishes-and-lacquers |
| classification_refs | CPC 3.0 62264; narrower |
| covered_products | 原厂配制含颜料水基丙烯酸共聚乳液漆原封完整容器，实体专业涂料柜台最终使用零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他树脂/配方产品类、清漆/美术颜料/油墨；批发/网络电话履约/配送；调色/分装/摇匀/开盖测试/泄漏/施工 |
| representative_product | Dulux Trade Vinyl Matt 纯亮白（Pure Brilliant White） 5 L; UK; 411 issued08/25; 实际批次核对；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 原封接收检查；直立常温货架；有人值守柜台最终使用购买；密封交易退回及拒收；独立常规QA |
| market_state | 含完整湿乳液配方的完整原桶；非干膜、非裸树脂或颜料 |


## 3. 参考流


| 字段 | 值 |
| --- | --- |
| 参考对象 | 专业涂料门店柜台零售原厂密封 丙烯酸共聚乳液漆 整桶 |
| 数量要求 | 一次最终有效完整密封整桶零售服务 |
| 性能要求 | 实际正确配方、颜色、原封完整桶、批次、标签及有记录验收条件；无认证声明 |
| 使用寿命或周期 | 事前固定同配置池至截止；迟到修订替换原池及版本 |
| reference_flow_link | service_out |


| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一桶原厂密封 丙烯酸共聚乳液漆 的专业涂料门店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际地区批次及规格; 实际原厂丙烯酸共聚湿乳液配置g及原密封容器; 同原件供应方直接湿灌装kg; 完整湿组分及原桶BOM; 实际专业实体柜台最终使用交易; 封口直立操作及无摇匀证据; 池截止版本; 当前有效验收和真实保管事件; 原始S/F/T/O及W/I; 独立QA样品去向; 支持原始D及来源阶段; 未核实身份及科学状态; configuration_scope实际类别参数；配置g/BOM/来源版本 |


## 4. 计量与单位规则


| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_out; failed_paint | 物品数量 | Item(s) | 完整原桶服务为1 Item(s)，实际标称容量为配置字段，绝非服务计数。湿配方kg、原桶kg、计数及运量独立。 |
| normalization | 所有清单行 |  |  | 全部最终卡为每参考流，basis_kind reference_flow且最终Q仅除一次；中间记录保持原始。 |


## 5. 系统边界


### 边界概化


| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 门店从供应方接收的完整密封原桶 |
| starting_condition_role | 保管起点，失败制造及独立入场仍明确 |
| product_classification_scope | CPC3.0 62264; group351; narrower |
| recursive_input_rule | 不把零售递归为漆生产；failed_paint为真实外部产品投入 |
| upstream_dataset_requirement | 完整原始湿配方及包装W_i，独立I_i；S仅另列GOODS |
| disclosure | 具名支持来源和未核实数量、供应方、批次及身份 |


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope | 所有清单行 | 要求有人专业涂料实体柜台购买供最终使用而非转售的原厂配制含颜料水基丙烯酸共聚乳液漆原封整桶。品牌/型号/标称容量/地区为实际g变化；核验当前批次配方和原料/来源声明、完整容器/包装BOM、放行路线、真实供方/分店库存及最终使用柜台/领取交易。厂家411及商家5L案例只证明可能配置/渠道，不证明实际批次配方/BOM/LCI；Trade标签不自动代表批发。不要求5L或仅英国。不得把Mouldshield Fungicidal Eggshell杀生剂脚注带入其他漆BOM。排除其他树脂类别、清漆/油墨、网络电话履约、无人提货、批发/配送/安装/下游涂装及全部现有开盖/调色/摇匀/泄漏排除项。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62264; dulux-411; bridport-retail; colour-centre-5l |
| class_scope | all inventory rows | 可复用类别：原厂配制含颜料水基丙烯酸共聚乳液漆原封完整容器，实体专业涂料柜台最终使用零售。品牌/型号、国家/批次/规格、实际配方、净湿装量/容量及完整容器/内衬/封口/标签/包装BOM为g字段，不设Dulux/VinylMatt/5L/英国门槛。实际完整湿态配方不是干膜、纯树脂或颜料。须自身供应配方/来源及密度/温度，不用案例SDS浓度/杀生剂默认值；Mouldshield脚注属另一产品。保留现有直立原封无摇匀无服务设备路线、真实失败及独立牺牲QA。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62264; dulux-411; bridport-retail; colour-centre-5l; ghg-product |
| configuration_scope | all inventory rows | 将含颜料水基丙烯酸共聚乳液漆内的原厂声明颜色和光泽；原厂颜色不等于零售商调色、摇匀或开封作为实际配置g，不作为品牌/型号/案例门槛。保留的材料/结构及零售路线边界定义可复用类别，外观或原包装数量本身不改变服务输出。准入前逐g记录实际标签/批次、完整部件及包装BOM、实际原生数量/状态、来源阶段范围及独立原来源分母。实际制造/工艺/成分差异必须保留在本配置自己的W/I与废物/来源身份中，不借用案例向量、不假定存在缺失部件、不因名称相似沿用UUID。以证据记录可选部件确实不存在；现有部件特定字段仅在该部件存在时适用，存在性未知则不完整。参考输出保持一份最终有效完整原件服务，不按部件或包装数增加。库存、失败、退回、分配和实际载体处理全过程保留各g和各来源，含失败/零Q层；仅将兼容原始交换总量相加后除以匹配总Q一次。实际新增且现有命名卡未表示的物料、排放或路线事件，须先完成具体中英文原子扩展才可完整。本候选范围扩展不构成科学批准或实际供应方/场址证据。 |  |
| sealed_route | 所有清单行 | 仅纳入在门店保管及全部交易退货期间始终保持原封且未改动的整桶：不得有门店加色浆、开盖、分装、摇匀或混合机、手工搅动、试色、演示以及漆料或工具清洗。原厂配制状态并不证明未摇匀：须取得实际完整操作、作业、设备及事件证据和全池签署的未发生证明。制造商搅拌、稀释及施工说明针对下游使用，不能证明门店活动，也不能自动形成零售用水或用能。实际发生开盖、泄漏、湿物释放、摇匀、调色、溶剂清洗、漆残余或漆膜以及使用后客户回收均超出本路线；保留全部实际资源与责任历史，在形成具体双语对齐的状态扩展、具名交换及方法前阻止完整性。不得静默删去事件、由桶内VOC标签推断零VOC、把干膜或体积固体数字当湿质量，或把内部保留物当室外基本流排放。完整密封的拒收、凹损或过期桶仍可能发生，并有明确废物及退回方法。 | dulux-411 |
| ambient_route | 所有清单行 | 仅纳入人工直立放置的常温货架及柜台操作、电子小票和原供应方包装，不新增袋、打印、薄膜或打包带。须对每个直接、共享、房东、临时及待机服务区域和营业、闭店、闲置及维护时段证明无供暖、制冷、购入热、固定燃烧或制冷剂设备；未知为不完整而非零。纳入的照明、IT、安防、支付、行政及记录仪不属于被排除设备。制造商避免极端温度、防霜及直立要求须有实际标签及批次验收条件，并按climate_coverage_method提供全期温湿度、直立及封口事件证据；施工8C阈值不是零售储存限值。不得默认条件或家庭施工周期。实际新增包装或动力搬运须保留来源，并在完成前加入具名扩展。 | dulux-411 |
| responsibility | failed_paint; service_out | RETAIL纳入从接收至最终柜台的增量服务、实际失败原件在发运端的制造W_F及其独立入场I_F，以及全部实际执行的逆向、支持和处理。每个完整original_ID具有当前互斥单一责任：S有效成功验收，F终局零售失败或常规破坏性QA，T有证据的继续责任方，O无论存放何处均未解决的原始责任。W_i一次涵盖完整湿配方、完整原桶、封盖、内衬、提手、标签、胶黏剂及经核实的外包装份额。W_F为当前F的W_i之和；N_F为这些原件数量；failed_paint的N_F/Q仅在N_F>0时展开W_F/N_F。完整来源证据证明N_F=0时省去该展开；未知为不完整。独立I_i先按各自实际运输或搬运活动乘各自B/D还原，再按当前F选择，绝不能用原件数除tkm或h；W已含I与独立I互斥。S的W/I排除在RETAIL外，只可在独立命名的GOODS中加一次。T/O保留明确责任方及未决向量。不得按质量拆环境向量、对已选择W/I再乘N_F、转售后重新制造，或因隔离及财务退款自动记F。即使无实物退回，撤销验收仍移除S；仅财务变更且验收有效则不移除。 | ghg-product |
| return_state | service_out; failed_paint; sealed_paint_waste; carton_waste | 验收、保管、物理状态、废弃及背景责任必须独立。合格完整密封退货可回商品库存并一次转售、向实际供应方转移且继续T责任，或成为实际废弃的sealed_paint_waste。凹损或拒收本身不是废弃；外部持有的失败品保留接收方、状态及W/I责任方，不得虚构门店废物。开盖退货超出密封边界但不自动是F或废物；保留实际验收及目的。完整漆桶废弃包含漆和仍内含的全部原包装，不得把内含湿物重复为基本流输出或把内含组件另作载体。与原桶分离的纸箱只在实际废弃及发运时进入carton_waste；实际复用、保留或退回纸箱的来源责任继续。不得自动形成回收信用。 | ghg-product |
| qa_boundary | qa_support; failed_paint; receiving_balance_support; receiving_tape_support | 常规门店标签、封口、批次、直立及计数检查使用具名本地资产、用电及人员。实际独立整原件实验室质量作业保留全部原始请求、尝试、失败、无结果、已执行及实际占用的预留阶段和实际样品及载体去向。整原件破坏性QA以同一W/I记F一次，并有独立保留样品台账；已送实验室样品不得重复为门店废物。实验室向量排除原商品W/I，但保留自身资本、耗材、实际样品制备、排放、处理及按物理方法核算的运输。门店不开盖，不采用抽样估计灌装量；须有同一原件供应方直接湿灌装记录，不能用抽样标称灌装量。额外专供LCA研究的仪器仅可按事先独立目的、边界及实际来源分区排除，绝不得排除常规本地接收秤、几何测量卷尺或记录仪，也不得事后为降低负担重新贴研究标签。 | ghg-product |
| complete_support | 所有清单行 | 纳入具名完整建筑及固定卫生设施、货架、柜台、照明、结账及检查终端、摄像机、行政计算机、一台集成温湿度记录仪、接收秤和几何卷尺；网络CPE及NVR和介质仅归属网络或储存服务来源阶段。纳入实际网络、支付、行政、图像采集及储存、常规实验室QA、地面清洁、卫生使用事件、运输和整载体处理。此处均非声称已有供应合同。每个实际完整物体或服务来源须有真实型号、BOM、原始D及阶段覆盖；未知保持未核实。资产运行用电独立计量。个人员工膳食、家庭生活、通勤和柜台交付以外客户出行作为个人辅助系统排除；实际现场工作及卫生使用事件仍纳入。不得以未具名可选模块取代已知必要来源。 | ghg-product |


## 6. 过程清单结构


### 过程图


| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 密封原桶柜台服务 | required | scope; sealed_route; ambient_route | 前景服务及失败制造 | Q |
| cleaning | 原始预留地面清洁作业 | required | clean_method | 完整支持清洁 | Q |
| waste | 实际密封原桶及纸箱废物 | conditional | 实际废弃发运，证明缺席省去，未知不完整 | 载体及处理 | Q |
| support | 具名必要支持 | required | complete_support | 完整来源方法 | Q |


### 过程：retail（`retail`）


#### 输入

##### 产品流


###### 门店计量点供给的交流电（`electricity_in`）

实际直立货架、照明、柜台、检查及本地IT安防记录仪计量用电；不采用名牌或涂装周期。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6*E_h/Q MJ
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_power`
- 来源：


###### 供应方发运端由零售失败责任承担的原厂密封 丙烯酸共聚乳液漆 整桶（`failed_paint`）

每个当前F原件的完整原始湿漆及原包装供应方向量一次；独立F入场按transport_activity。

- 选定流：供应方发运端由零售失败责任承担的原厂密封 丙烯酸共聚乳液漆 整桶
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：dulux-411


###### 由零售失败责任承担的每个完整原封丙烯酸共聚乳液漆整桶原件原始入场转移尝试链服务 (`failed_inbound`)

一个可追踪original_ID的原始供应方发运至门店接收或拒收链，含全部真实尝试、手工转移及已耗费资源；不是假定已有完整供应合同，不含原件制造。failed_inbound_method从各真实来源原始单位及独立D还原I_i，再按当前F选择，计一次。

- 选定流：由零售失败责任承担的每个完整原封丙烯酸共聚乳液漆整桶原件原始入场转移尝试链服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_inbound`
- 来源：ghg-product

#### 输出

##### 产品流


###### 一桶原厂密封 丙烯酸共聚乳液漆 的专业涂料门店柜台零售服务（`service_out`）

计当前最终有效完整密封原桶交付的不同原件；原件转售不增加第二次服务。

- 选定流：一桶原厂密封 丙烯酸共聚乳液漆 的专业涂料门店柜台零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：un-cpc-62264


### 过程：cleaning（`cleaning`）


#### 输入

##### 产品流


###### 原预留面积零售地板清洁合同任务服务 (`cleaning_in`)

原正预留面积合同任务，包含实际失败/取消/未用预留资源。R_clean_h_m2/Q 是原单位服务活动；clean_method 分开逐属性/单位展开 JOB 未分配源及实际精确 FINAL_OWNER 阶段贡献，精确责任方资源不再乘面积/原单位 D/寿命份额，最终逐属性/单位合计仅除 Q 一次。作业/完成面积仅独立质量核查。

- 选定流: 原预留面积零售地板清洁合同任务服务
- 流属性/单位: 面积 / m2
- 数量规则: R_clean_h_m2/Q m2
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_clean`
- 来源: ghg-product


### 过程：waste（`waste`）


#### 输出

##### 废物流


###### 废弃的内含湿漆的完整密封 丙烯酸共聚乳液漆 整桶（`sealed_paint_waste`）

实际同状态整载体净发运kg；独立D、处理前R、唯一完成原始入场U及部分阶段资源。内含湿漆或附着包装不重复拆出。

- 选定流：废弃的内含湿漆的完整密封 丙烯酸共聚乳液漆 整桶
- 流属性/单位：质量 / kg
- 数量规则：D_paint_target/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：ghg-product


###### 废弃的含附着胶带和标签的完整瓦楞运输纸箱（`carton_waste`）

实际同状态整载体净发运kg；独立D、处理前R、唯一完成原始入场U及部分阶段资源。内含湿漆或附着包装不重复拆出。

- 选定流：废弃的含附着胶带和标签的完整瓦楞运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：D_carton_target/Q kg
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：ghg-product


### 过程：support（`support`）


#### 输入

##### 产品流


###### 完整零售建筑壳体及固定装置生命周期服务 (`building_support`)

一个声明asset_ID/型号/物料清单的实际完整零售建筑壳体及固定装置生命周期服务，以m2计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售建筑壳体及固定装置生命周期服务
- 流属性/单位：面积 / m2
- 数量规则：D_a*f_a_h/Q m2
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product


###### 完整常温密封漆桶零售货架生命周期服务 (`shelf_support`)

一个声明asset_ID/型号/物料清单的实际完整常温密封漆桶零售货架生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整常温密封漆桶零售货架生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product


###### 完整有人值守销售柜台生命周期服务 (`counter_support`)

一个声明asset_ID/型号/物料清单的实际完整有人值守销售柜台生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整有人值守销售柜台生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product


###### 完整零售电照明灯具生命周期服务 (`lighting_support`)

一个声明asset_ID/型号/物料清单的实际完整零售电照明灯具生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售电照明灯具生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product


###### 完整零售收银终端生命周期服务 (`checkout_support`)

一个声明asset_ID/型号/物料清单的实际完整零售收银终端生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售收银终端生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product


###### 完整零售安防相机生命周期服务 (`camera_support`)

一个声明asset_ID/型号/物料清单的实际完整零售安防相机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。 排除归network_support的独立本地路由器/调制解调器/CPE生命周期及归storage_support的独立录像机/NVR/存储介质生命周期；核实实际物料清单/源ID，不假定包含。

- 选定流：完整零售安防相机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product


###### 完整零售管理计算机生命周期服务 (`admin_device_support`)

一个声明asset_ID/型号/物料清单的实际完整零售管理计算机生命周期服务，以Item(s)计，原始D_a与生命周期供应商单位一致。capital_method固定完整制造/安装、实际维护/更换、资产运输及寿命终结；运行独立计量。不同实际型号保留独立源/交换记录，不把异质包相加为一个物品。

- 选定流：完整零售管理计算机生命周期服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：D_a*f_a_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：ghg-product


###### 完整温湿度记录仪生命周期服务 (`logger_support`)

一台实际集成记录仪，含完整机身、传感器、电源/电池及介质。两个通道共用同一实体设备区间；logger_method 先对该区间仅划分一次，再进行寿命分配。门店运行电力不在其生命周期向量重复。

- 选定流: 完整温湿度记录仪生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product


###### 完整门店收货台秤生命周期服务 (`receiving_balance_support`)

一件实际完整门店实物对象，具有独立型号/物料清单/原单位安装数量及原源阶段；onsite_measurement_method 固定实体设备时间暴露，capital_method 固定全历史生命周期分配。实际供应商/型号/数量采集前保持未验证。

- 选定流: 完整门店收货台秤生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product


###### 完整门店校准卷尺生命周期服务 (`receiving_tape_support`)

一件实际完整门店实物对象，具有独立型号/物料清单/原单位安装数量及原源阶段；onsite_measurement_method 固定实体设备时间暴露，capital_method 固定全历史生命周期分配。实际供应商/型号/数量采集前保持未验证。

- 选定流: 完整门店校准卷尺生命周期服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: D_a*f_a_h/Q Item(s)
- 数值来源模式: `calculated_value`
- 适用范围: `site_specific`
- 归一化基准: 每参考流
- 基准类型: `reference_flow`
- 证据类型: `calculated_from_collection`
- 采集协议: `cp_capital`
- 来源: ghg-product


###### 零售互联网端点连接服务 (`network_support`)

按固定活动单位计的实际零售互联网端点连接服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售互联网端点连接服务
- 流属性/单位：时间 / h
- 数量规则：network_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product



###### 零售支付授权处理服务 (`payment_support`)

按固定活动单位计的实际零售支付授权处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售支付授权处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：payment_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product



###### 零售后台管理处理服务 (`admin_support`)

按固定活动单位计的实际零售后台管理处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售后台管理处理服务
- 流属性/单位：时间 / h
- 数量规则：admin_h_h/Q h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product



###### 零售安防图像帧处理服务 (`capture_support`)

按固定活动单位计的实际零售安防图像帧处理服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一帧由frame_ID识别的实际不同已处理图像，绝不是拍摄任务、片段或秒；原始capture_n与capture_provider_D均以同一Item(s)单位统计帧数。

- 选定流：零售安防图像帧处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：capture_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product



###### 零售安防图像存储服务 (`storage_support`)

按固定活动单位计的实际零售安防图像存储服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：零售安防图像存储服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：storage_GBh_h/Q GB*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product



###### 独立常规完整原封漆桶实验室质量作业服务 (`qa_support`)

按固定活动单位计的实际独立常规完整原封漆桶实验室质量作业服务；support_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。 一个Item(s)是一项实际已开立且由qa_job_ID唯一识别的原整包检验请求，包括无有效结果或执行中止的任务。重复尝试属于同一任务及其实际阶段向量，不得另套成功检验因子；support_activity固定全部资源归属。

- 选定流：独立常规完整原封漆桶实验室质量作业服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：qa_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：ghg-product



###### 实际载货公路货物运输服务 (`loaded_transport`)

按固定活动单位计的实际载货公路货物运输服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：实际载货公路货物运输服务
- 流属性/单位：运输活动 / t*km
- 数量规则：loaded_tkm_h/Q t*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product


###### 公路货运车辆空驶调位服务 (`empty_transport`)

按固定活动单位计的实际公路货运车辆空驶调位服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆空驶调位服务
- 流属性/单位：车辆行驶距离 / vehicle*km
- 数量规则：empty_vkm_h/Q vehicle*km
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product


###### 公路货运车辆有动力静止闲置服务 (`idle_transport`)

按固定活动单位计的实际公路货运车辆有动力静止闲置服务；transport_activity固定源分母、归属及互斥供应商阶段。对全池评估存在性；缺席须有证据，未知保持未验证。

- 选定流：公路货运车辆有动力静止闲置服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：idle_vh_h/Q vehicle*h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：ghg-product


###### 零售人员一次实际现场卫生设施进出使用服务（`sanitary_support`）

按同一实际工作班次事前目的时间映射分配的一次独立设施使用；非整班计数，完整操作来源独立于建筑器具及清洁。

- 选定流：零售人员一次实际现场卫生设施进出使用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sanitary_n_h/Q Item(s)
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_sanitary`
- 来源：ghg-product


## 7. 分配与共产品处理


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_method | 所有清单行 | 预先声明一个同货号/批次/配置/路线/场址池及截止日。Q=count(当前最终有效合格完整包交接的不同 original_ID)；退回/再售后每原件仍最多贡献一次。撤销已离开集合，不再扣一次。保留失败/拒收/闭店/闲置/零销售批次。Q=0 明确不可归一化。后期退回/验收/源更正替换原分子/分母/去向/池/版本，不转计新批次。不按价格分配或给共产品抵扣。 | ghg-product |
| shared_method | electricity_in; cleaning_in | 逐原源执行 direct_branch：没有共享量时 q_h=q_direct_h，不计算 a_h 或不存在的分母。仅实际 q_shared>0 时用 q_h=q_direct_h+q_shared*a_h。电力先拆互斥实测照明/设施固定源（d_h=served_m2_h*served_h_h）及信息技术/柜台运行/闲置源（d_h=reserved_device_seconds_h），覆盖全部实际受益方，含失败/未用/闲置预留；再以完整已知有限正同单位 all_driver=sum_all(d_h) 计算 a_h=d_h/all_driver。完整互斥子池与总表核对；仅扣总表实际包含的子表。清洁仅使用 clean_method 的原冻结合同预留面积及实际纯直接/正共享/已分配分支；作业/完成面积只是独立质量核查。不得围绕未知受益方重新归一化已知份额。 | ghg-product |
| capital_method | 所有清单行 | 对资产a的一个实际型号/物料清单，D_a为建筑壳体完整安装参考面积m2，或其他资产卡完整设备实际数量Item(s)，不是暴露量。供应商每D_provider_a的B_a_x给出V_a_x=(D_a/D_provider_a)*B_a_x，参考单位须相同；若供应商已给完整实际实例原始V_a_x，则保留V_a_x。D_provider_a与D_a独立记录。f_a_h=e_a_h/L_a，建筑壳体/货架/柜台实测预留m2*h，照明/收银/相机/管理设备实测预留设备*h，覆盖每个受益方及包括闲置的每期。正共享暴露分母须完整已知有限且同单位。清单卡活动为D_a*f_a_h/Q，供应商单位向量为V_a_x/D_a，展开仅为f_a_h*V_a_x/Q一次，绝不再乘D_a。每项生命周期服务包含实际完整对象制造/安装、真实维护/更换、资产运输及终端收集/处理；须有全部原组分型号/阶段、原单位/分母及签署完整包证据。排除门店电力、网络/支付/管理/采集/存储运行、地面清洁包及商品/废物载体。证据未完整时不得宣称生命周期供应商存在或把缺阶段设零：具名卡保持未验证，并按complete_method组装其互斥实际源向量。报废时f_final_a_h=e_actual_a_h/all_history_e，all_history_e为每个历史受益方实测暴露量合计。每次寿命/向量修订替换所有旧记录：delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a。未解释余量保持不完整，绝不归报废期。 每种资产分别固定exposure_area_basis_ID：building_support采用内墙面内实际服务的室内水平地板，扣结构柱/孔洞/楼梯井多边形，但包含货架/柜台下地板；shelf_support采用逐一识别实际物理层的可用水平搁板表面积之和，扣立柱/孔洞部分，绝不用地板占地或垂直正面；counter_support采用实际水平服务工作面，扣垂直前饰面、地板及孔洞，每个符合条件的独立工作面单独识别。使用经校准测距仪以米测量每个实际表面多边形，记录surface_ID/level_ID、顶点、排除孔洞、日期及不确定性；surface_area_m2为外多边形面积减实测排除多边形面积。逐实际表面求和，不乘未经核实的名义层数。实测e_a_h=sum(reserved_area_m2_h*reserved_interval_h)，来自有证据带时间戳的表面单元预留台账，覆盖每个原受益方，包括未用/闲置预留；单元/时间分区不得重叠，未解释共享/未分配覆盖保持不完整，不能任意选正面/地板/层数分配。预期L_a以同一资产专属几何基准对有证据完整预期寿命全部受益方预留历史积分；最终all_history_e以同一基准对每个实际历史受益方/区间积分。保留几何修订并按capital_method替换全部受影响寿命记录。暴露面积与供应商参考D_a不同，不能再乘一次D_a。 实际完整记录仪按 logger_method 使用一次实体设备暴露量。各资产包含实际完整对象终端载体，不另设重复前景设备废物。建筑拆除按实际明确的拆除载体，不假定接收门有完整建筑。日常零售/质量检验的测量/采集仪器必须明确进入实际完整资产/服务物料清单；预先专用的增量 LCA 仪器按 qa_boundary 独立排除。 建筑完整固定设施包明确排除另记货架/柜台/灯具/收银终端/相机/管理计算机/记录仪/CPE/NVR的各实际对象和原源阶段；完整包若已含相同实际对象，先取得原源分阶段分离，不可保留双份或用名义质量分割其环境向量。 receiving_balance_support 和 receiving_tape_support 是 cp_goods 及本店库存/发运测量所用实际门店实物对象，暴露量由 onsite_measurement_method 固定，每个实际型号/物料清单/原单位安装数量分开记录。生命周期向量含完整对象制造、安装、真实校准/维护/更换、资产运输及终端载体/处理，排除已计量门店电力。实验室仪器仅按有证据的实验室源/阶段进入 qa_support，不能假定其包含门店秤/尺。建筑/柜台/收银/清洁/实验室包明确排除这些相同本地对象/阶段。若完整原柜台源已包含同一设备，组合前须实际按阶段分离或明确唯一设备源纳入；重叠未知保持不完整。 | ghg-product |
| service_sources | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 服务原始活动与原始来源向量独立；全部固定驱动量、确切责任阶段及实际闲置保留见support_activity。 | ghg-product |


## 8. 前景数据采集、计算与质量规则


### 数据采集协议


| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_paint; service_out | 原件湿灌装、保管及气候台账 |original_ID; supplier_record_ID; lot; region; specification_revision; manufacturer_colour; original_container_ID; closure_ID; liner_ID; handle_ID; label_ID; adhesive_ID; carton_ID; carton_all_original_IDs; source_vector_mode; actual_source_count; supplier_B_x; supplier_D; original_W_i; original_I_i; supplier_direct_fill_kg; source_wet_BOM; formulation_constituent_kg; container_BOM; container_component_kg; receipt_gross_kg; receiving_balance_ID; balance_calibration_ID; upright_observation_ID; seal_observation_ID; handling_event_ID; shaking_absence_ID; leak_absence_ID; physical_specialized_store_ID; final_use_transaction_ID; counter_handover_ID; event_ID; event_class; transfer_ID; opening_count; supplier_receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemnation_count; confirmed_missing_count; observed_close_count; responsibility; final_valid; acceptance_event_ID; acceptance_revocation_ID; financial_only; return_purpose; recipient; physical_state; discard_decision_ID; qa_sample_ID; qa_job_ID; sample_frame_ID; sample_frame_count; sample_selection_n; random_seed_record; selected_original_ID; lab_sample_dispatch_kg; lab_sample_return_kg; N_F; zero_failure_evidence_ID; W_F; I_F; Q; pool_ID; version; route_absence_ID; label_condition_source_ID; acceptance_condition_source_ID; actual_temperature_limit; actual_RH_limit; limit_unit; limit_time_basis; logger_ID; logger_zone_ID; climate_record_ID; climate_timestamp; temperature_C; relative_humidity_percent; climate_clock_ID; climate_clock_calibration_ID; climate_sensor_calibration_ID; configured_cadence_s; cadence_effective_start; cadence_effective_end; observed_gap_start; observed_gap_end; gap_coverage_status; response_qualification_ID; climate_original_owner_map_ID; clock_offset_s; temperature_uncertainty_C; RH_uncertainty_percent; coverage_interval_start; coverage_interval_end; calibration_check_time; actual_count; supplier_fill_timestamp; fill_gross_kg; empty_original_container_kg; supplier_fill_balance_ID; supplier_fill_calibration_ID; supplier_fill_state; independently_verified_fill_trace_ID; carton_complete_pool_evidence_ID; container_optional_component_evidence_ID; configuration_g_ID; manufacturer_ID; actual_recipe_revision; ingredient_ID; ingredient_chemical_identity; ingredient_source_ID; ingredient_source_version; ingredient_wet_mass_kg; ingredient_fraction_basis; ingredient_process_route; recipe_closure_proof_ID; container_component_source_ID; container_component_source_version; original_nominal_capacity_L; core_raw_x; external_raw_m_x |在供应方灌装端取得同一原件校准直接灌装毛重减实际完整空原桶皮重、可追踪灌装时间、秤及校准和状态，并关联每个已灌original_ID，直接核对supplier_direct_fill_kg及全部实际湿组分kg。不得用目录5L乘密度、体积固体或VOC因子、仅桶体聚合物皮重或未测试样本扩推。取得原桶及外包装实际来源、BOM、数量和原始D向量；完整供应方包与仅原件加实际同箱已分配外包装向量互斥且守恒。零售接收用校准完整原件毛重、计数、封口、直立及标签记录而不开盖；常规秤仍归receiving_balance_support。调查实际门店渠道、批次、操作和全部全期气候字段，保留真实传感器、时钟、校准、设定频次、缺口及响应证据。每个真实保管事件按original_ID及event_ID记录，修订为版本而非移动；供应方入库、客户退货、内部转移、所有已验收及未验收客户交付、退供应方以及商品转保留废物的报废各不相同。独立计数期初期末及已确认缺失；保留未解残差。冻结实际同批原件ID随机QA抽样框及样本数，保留种子和ID按不放回简单随机抽取；牺牲原件记F一次，不能估计灌装量。保留实际样品交付、退回、去向及全部实验室请求和尝试。采集各实际发生、已证明未发生及未知路线门槛和所有原来源、验收及责任修订；未知绝非零。 逐g保留每项实际湿原料身份/来源/版本/原生活动和完整配方闭合，含水、全部黏结剂/颜料/添加剂，以及每个存在容器组件来源。各原料质量与同原件直接实测湿装量对账；不采用案例标称配方、脚注杀生剂或干膜因子。 保留complete_method定义的逐属性/单位来源分辨分子账core_raw_x及external_raw_m_x，由相同原来源派生，绝非额外数量。 | 计数：Item(s); 湿配方、完整容器及毛重皮重：kg; UTC时间戳; 气候：C/%RH; 频次：s; 原始ID：无物理单位标识符 | 每次灌装、接收、移动、状态变更、QA及全期实际设定气候频次 | 全池及原始历史、迟到修订 | 实际供应方灌装端、门店及全部服务区 | 每参考流 | 原件直接灌装及校准记录、完整事件和签署缺席证据 |
| cp_power | retail | electricity_in | 实测源台账 | source_ID; meter_ID; parent_ID; mode; opening_kWh; closing_kWh; mean_W; delta_seconds; q_direct_h; q_shared; a_h; E_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; Q; pool_ID; version; register_reset_ID; replacement_meter_ID; interval_start; interval_end; included_submeter_ID; clock_calibration_ID; d_h; meter_segment_ID; meter_segment_start_time; meter_segment_end_time; meter_segment_IDs; meter_segment_start_kWh; meter_segment_end_kWh; reset_time; reset_before_final_kWh; reset_after_initial_kWh; replacement_time; old_meter_ID; old_meter_final_kWh; new_meter_ID; new_meter_initial_kWh; register_boundary_evidence_ID; meter_calibration_ID; logger_interval_ID; logger_interval_start_time; logger_interval_end_time; logger_calibration_ID; q_source_kWh | 在实际电表边界测量所有营业/闭店/闲置区间，校准时钟/电表且仅用一种积分模式；按shared_method映射不重叠运行/闲置/固定源及全部受益方。保留签署电路及全期路线缺席证据。 电表模式保留实际初末读数、复位、更换及区间边界；记录仪模式保留校准的平均有功 W 和秒。两模式互斥。 实际逐连续同表无复位段记录段ID、UTC及数值起末。复位记录前末后初数值，换表记录旧末新初数值、表ID及时刻；只按power_method逐段末减初汇总，跨复位跨表不得相减。LOGGER原始平均W及区间秒独立校准并与REGISTER互斥。 | kWh; W; s; m2; h; 比例; MJ | 逐事件/清洁次数/区间及截止修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原始ID；签署阶段/缺席证据；完整性核对 |
| cp_clean | cleaning | cleaning_in | 实测源台账 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_stage_ID; clean_source_extent; clean_source_raw_x; clean_source_exchange_unit; clean_original_owner_ID; clean_original_pool_ID; clean_original_version; clean_source_proof_ID; clean_included_layers; clean_original_source_ID; clean_original_stage_ID; clean_original_native_activity; clean_original_native_D; clean_original_vector_x; clean_original_vector_units; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; clean_independent_all_source_x; clean_source_portion_ID; asset_ID; stage_ID; lifecycle_source_mode; actual_native_n_m; B_m_x; D_m; native_unit_m; exchange_unit_m; V_stage_m_x; D_a; D_provider_a; V_a_x; f_a_h | 在实际预约时点测定原合同 clean_job_ID/pass_ID 水平表面多边形 m2，冻结正 R_clean_job_m2、D_clean_job_m2=R_clean_job_m2、原合同及全部受益方完整互斥预留面积图，独立签核。按 cleaning_attempt_ID 及唯一 clean_source_stage_ID 保留实际预约/路途/准备/运行/失败/取消/未用预留资源，不套成功任务预期向量。逐属性/单位交换 x 记录 clean_source_extent=JOB 或 FINAL_OWNER：JOB 是尚未分至服务受益方 h 的实际原任务原始源贡献；FINAL_OWNER 是已分至一个精确原责任方/池/版本的实际原始贡献，须有 clean_original_owner_ID、clean_original_pool_ID、clean_original_version、clean_source_proof_ID 和 clean_included_layers。独立保留实际原源/阶段身份、原单位活动/D/向量及各交换属性/单位。运输/处理/资本先按各自控制性物理方法形成该精确任务或最终责任方原始贡献，保留每个已应用层证明。以完整原任务源记录的 clean_independent_all_source_x 独立核对 B_clean_job_all_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x)，覆盖全部失败/取消/未用预留资源。每个唯一 clean_source_stage_ID/clean_source_portion_ID 贡献记录仅有一个范围、至多一个精确责任方。同一原源/阶段的不同实际已分配部分保留不同部分 ID，合计须与该原源核对，不得重复同一物理部分。作业/完成面积只是独立结果质量核查，不是驱动量。纯直接预留不求共享比值，已分至目标的预留保留实际已分配量。排除商品残余物处理及本店电力、收货秤/尺、记录仪的相同生命周期阶段。 | 预留/作业/完成面积 m2（独立量）；几何 m；时长 h/s；份额比例；clean_source_raw_x 及各 B_clean_*_x：实际交换 x 属性/单位；原活动/原单位 D 与面积及每项向量交换单位分开；原责任方/源/阶段/证明 ID 是标识符 | 每个原预约及每次尝试/执行阶段/中止/取消和修订 | 全池及原始历史和迟到更正 | 实际门店及所有服务受益方 | 每参考流 | 校准；原预留/源/阶段证明；精确责任方/池/版本及已包含层证据；独立完整原任务向量守恒；阶段去重 |
| cp_capital | support | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; logger_support; receiving_balance_support; receiving_tape_support | 实测源台账 | mode; asset_ID; model; BOM; stage_ID; D_a; D_a_unit; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; reserved_m2_h; reserved_device_h; all_beneficiary_exposure; provider_ID; owner_ID; pool_ID; version; Q; D_provider_a; f_a_h; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_ID; physical_device_interval_ID; logger_interval_h; served_union_polygon_ID; served_union_m2; beneficiary_union_m2; logger_direct_device_h; logger_shared_device_h; logger_device_h_h; logger_all_union_m2; all_logger_device_h; channel_ID; channel_overlap_audit_ID; measurement_asset_ID; measurement_asset_type; measurement_asset_model; measurement_asset_BOM; measurement_interval_ID; measurement_interval_start; measurement_interval_end; measurement_direct_device_h; measurement_shared_device_h; measurement_reserved_seconds_h; all_measurement_reserved_seconds; measurement_device_h_h; all_measurement_device_h; measurement_owner_map_ID; instrument_calibration_record_ID; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_ID; lifecycle_source_mode; actual_native_n_m; B_m_x; D_m; native_unit_m; exchange_unit_m; V_stage_m_x | 记录实际完整安装实例、原面积/数量、供应商原始参考D_provider_a及完整源向量单位；测每个受益方暴露量并保留全部历史版本。读取签署完整生命周期范围/物料清单、原维护/更换/运输/终结记录及包排除项，不用目录材料代理。 使用校准几何测量，以米测实际建筑地板、各层水平搁板及柜台工作面；保留不重叠单元/时间预留及同基准预期/实际寿命历史。 多通道记录仪采集一次实体设备区间及同时服务的并集几何，不对温度和湿度通道各记整设备小时；唯一划分按 logger_method。 在实际本店收货/质量检验/库存测量位置，逐实体资产/型号/序列号/物料清单识别台秤和完整卷尺并计数。逐受益方测唯一设备预留区间起止，含准备、失败尝试、校准及闲置/未用预留。冻结完整互斥的原设备时间责任图；onsite_measurement_method 仅把秒换为实体设备小时一次。保留实际校准证书/核查记录、完整原生命周期源/阶段原单位分母及全历史暴露修订，不能假定归独立实验室。 | m2; Item(s); m2*h; 设备*h; 比例; m ；h 实际记录仪区间；m2 服务并集及各受益方分区；本地测量区间 UTC 时刻及 h；预留秒 s；实体设备小时 设备*h | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_inbound | retail | failed_inbound | 原件原始入场链原生来源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units; transport_source_owner; routed_original_ID; routed_job_ID; routed_asset_ID; native_transport_source_ID; native_transport_stage_ID; freight_object_set_ID; gross_payload_kg; external_nontravelling_holder_kg; loaded_vehicle_kg; tare_vehicle_kg; operating_configuration_ID; independent_noncargo_state_correction_kg; provider_payload_definition_ID; provider_matched_payload_kg; excluded_travelling_object_IDs; excluded_travelling_kg; technical_allowed_payload_kg; operational_allowed_payload_kg; cargo_bay_vertices_m; cargo_bay_excluded_void_m3; cargo_bay_net_m3; geometry_instrument_ID; weight_calibration_ID; payload_reconciliation_ID; inbound_chain_ID; original_I_i; original_W_i; responsibility; N_F; I_F; zero_failure_evidence_ID; original_inbound_native_count; inbound_stage_inclusion_proof_ID; manual_transfer_stage_ID; chain_start_gate; chain_end_gate; chain_start_time; chain_end_time; attempt_ID; attempt_start_time; attempt_end_time; attempt_state; attempt_evidence_ID; manual_native_extent; manual_provider_B_x; manual_provider_D; manual_native_unit; inbound_scope_conservation_ID; payload_measurement_mode; cargo_weigh_time; cargo_scale_ID; cargo_gross_kg; external_holder_ID; external_holder_kg; external_holder_weigh_time; loaded_vehicle_weigh_time; tare_vehicle_weigh_time; vehicle_scale_ID; loaded_noncargo_object_set_ID; tare_noncargo_object_set_ID; loaded_noncargo_object_ID; tare_noncargo_object_ID; loadedtime_noncargo_kg; taretime_noncargo_kg; noncargo_component_measured_kg; noncargo_component_measurement_time; noncargo_equivalence_evidence_ID; actual_payload_kg; matched_travelling_component_ID; matched_travelling_component_kg; excluded_travelling_component_ID; excluded_travelling_component_kg; payload_closure_evidence_ID; bay_inner_dimensions_m; bay_void_object_ID; bay_void_volume_m3; bay_net_usable_volume_m3; cargo_geometry_ID; cargo_geometry_time; cargo_pose_ID; packed_object_ID; packed_outer_dimensions_m; packed_outer_mesh_ID; occupied_cargo_volume_m3; cargo_overlap_audit_ID; volume_instrument_ID; volume_calibration_ID; volume_uncertainty_m3; volume_provider_basis_ID; source_capacity_unit; loaded_volume_s_c; loaded_volume_c_e; loaded_volume_e_h; reserved_volume_s_c; reserved_volume_c_e; reserved_volume_e_h | 以同一原始运输来源ID、分段、时钟及对象台账作零售单过程视图，不重复测量或归一化。逐原件链记录完整真实入场尝试及接收或拒收、手工转移阶段和实际资源；运输按transport_activity、初始搬运按实际独立分区原生B/D，保留所有失败、空驶及有动力闲置。取得供应方已含阶段与独立I的互斥证明，并逐源核对完整向量及原始责任；完整实际原件转移链核算计数为1，原始来源运输单位不因此变成计数，也不替代供应方原始D。 独立记录原链起止gate及时刻、每次尝试起止状态证据及手工活动范围和原始B/D；N_F是派生链均值分母，绝非来源供应方D。按实际来源层级一次还原后才选F，逐源对账。 按transport_payload_measurement采互斥货物或整车称量模式、双时点独立非货物对象质量、有符号差和完整随行组件kg闭合；体积限制按实际内几何、外包络占用及每层同模式预留体积证据采集。 | 原件链：Item(s); 原始运输活动和D：各自t*km、vehicle*km或vehicle*h; 搬运原始活动和D：实际同单位; 各原始向量：各x单位; 来源驱动量：kg*km、m3*km、kg*h或m3*h | 每次原始链、来源阶段、尝试及修订 | 原始全链及全历史责任修订 | 实际供应方至门店接收或拒收及全来源受益方 | 每参考流 | 原件链、来源阶段、真实原生D及已用归属层证明 |
| cp_transport | support | loaded_transport; empty_transport; idle_transport | 实测源台账 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units; transport_source_owner; routed_original_ID; routed_job_ID; routed_asset_ID; native_transport_source_ID; native_transport_stage_ID; freight_object_set_ID; gross_payload_kg; external_nontravelling_holder_kg; loaded_vehicle_kg; tare_vehicle_kg; operating_configuration_ID; independent_noncargo_state_correction_kg; provider_payload_definition_ID; provider_matched_payload_kg; excluded_travelling_object_IDs; excluded_travelling_kg; technical_allowed_payload_kg; operational_allowed_payload_kg; cargo_bay_vertices_m; cargo_bay_excluded_void_m3; cargo_bay_net_m3; geometry_instrument_ID; weight_calibration_ID; payload_reconciliation_ID; payload_measurement_mode; cargo_weigh_time; cargo_scale_ID; cargo_gross_kg; external_holder_ID; external_holder_kg; external_holder_weigh_time; loaded_vehicle_weigh_time; tare_vehicle_weigh_time; vehicle_scale_ID; loaded_noncargo_object_set_ID; tare_noncargo_object_set_ID; loaded_noncargo_object_ID; tare_noncargo_object_ID; loadedtime_noncargo_kg; taretime_noncargo_kg; noncargo_component_measured_kg; noncargo_component_measurement_time; noncargo_equivalence_evidence_ID; actual_payload_kg; matched_travelling_component_ID; matched_travelling_component_kg; excluded_travelling_component_ID; excluded_travelling_component_kg; payload_closure_evidence_ID; bay_inner_dimensions_m; bay_void_object_ID; bay_void_volume_m3; bay_net_usable_volume_m3; cargo_geometry_ID; cargo_geometry_time; cargo_pose_ID; packed_object_ID; packed_outer_dimensions_m; packed_outer_mesh_ID; occupied_cargo_volume_m3; cargo_overlap_audit_ID; volume_instrument_ID; volume_calibration_ID; volume_uncertainty_m3; volume_provider_basis_ID; source_capacity_unit; loaded_volume_s_c; loaded_volume_c_e; loaded_volume_e_h; reserved_volume_s_c; reserved_volume_c_e; reserved_volume_e_h | 三个层级均实测源/运单/事件/责任方载荷×载货距离、发车前冻结因果容量×空驶距离、因果容量×有动力闲置时长。分别记录模式、实际限制kg/m3证据、完整互斥子分区、原预留及原始供应商n/B/D。保留实际已分配量、精确分配范围及每个跳层证明，未知/失败/未用记录不得重归一化。 采实际路线分段、车辆技术运行容量、货厢内部几何、随行对象集合、校准载荷毛皮和独立非货物状态差异；逐来源阶段执行transport_source_router。 按transport_payload_measurement采互斥货物或整车称量模式、双时点独立非货物对象质量、有符号差和完整随行组件kg闭合；体积限制按实际内几何、外包络占用及每层同模式预留体积证据采集。 | 载荷/预留容量：kg或有体积限制证据的m3；距离：km；闲置时长：h；载货/空驶驱动量：kg*km或m3*km；有动力闲置驱动量：kg*h或m3*h；份额：比例；n_s_unit=D_s_unit：实际供应商原始活动/参考单位（对应具名服务的t*km、vehicle*km或vehicle*h）；B_s_exchange_units：每项原向量交换的属性/单位，逐项保留，不以驱动量单位替代 | 逐原事件及修订 | 全池及全部寿命历史 | 实际全部受益方源边界 | 每参考流 | 校准；原始ID；完整分母及签署阶段范围 |
| cp_waste | waste | sealed_paint_waste; carton_waste | 实际同状态载体及处理原始记录 | carrier_ID; consignment_ID; original_ID; carton_ID; portion_ID; gross_kg; tare_kg; D_paint_target; D_carton_target; D_g_target; opening_held_kg; discarded_received_kg; actual_returned_kg; independently_measured_state_change_kg; dispatched_kg; sampled_exit_kg; confirmed_missing_kg; observed_close_held_kg; endpoint_start_time; endpoint_end_time; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_balance_ID; endpoint_calibration_ID; no_event_evidence_ID; supplier_record_ID; original_W_i; actual_carton_BOM; carton_all_original_IDs; recipient; acceptance; discard_decision_ID; physical_state; Q; pool_ID; version; treatment_source_mode; source_ID; treatment_stage; stage_ID; interval_ID; event_ID; owner_ID; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; R_g; U_g; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; carton_complete_pool_evidence_ID; container_optional_component_evidence_ID; partial_measurement_mode; mass_series_ID; mass_series_source_ID; measured_portion_ID; portion_parent_ID; portion_child_IDs; lineage_event_ID; lineage_event_time; entry_time; exit_time; measurement_timestamp; measured_gross_kg; measured_external_tare_kg; measured_net_kg; balance_ID; tare_object_set_ID; balance_calibration_ID; clock_ID; clock_calibration_ID; response_lag_s; response_qualification_ID; configured_mass_cadence_s; actual_sample_gap_s; qualified_max_gap_s; qualification_challenge_ID; qualification_state_ID; qualification_reference_series_ID; qualification_reference_integral_kg_s; qualification_reference_uncertainty_kg_s; qualification_candidate_integral_kg_s; qualification_combined_uncertainty_kg_s; uncertainty_model_ID; uncertainty_covariance_record_ID; qualification_holdout_ID; qualification_pass_evidence_ID; mass_coverage_start; mass_coverage_end; mass_gap_start; mass_gap_end; mass_gap_status; interval_start_time; interval_end_time; interval_net_start_kg; interval_net_end_kg; interval_integral_kg_s; portion_integral_kg_s; stage_integral_kg_s; full_partition_integral_kg_s; source_consumed_interval_ID; source_consumed_start_time; source_consumed_end_time; source_actual_consumption_proof_ID; reservation_freeze_ID; reserved_cell_ID; reserved_capacity_kg; reserved_capacity_eligibility_ID; reserved_capacity_start_time; reserved_capacity_end_time; reservation_interval_overlap_s; capacity_time_j_c; all_capacity_time_j; capacity_time_c_g; all_capacity_time_c; capacity_time_g_h; all_capacity_time_g; treatment_route_mode; historical_dispatch_ID; historical_dispatch_D_kg; treatment_raw_x; waste_attached_raw_x; direct_treatment_raw_x; source_route_evidence_ID; source_partition_ID; old_source_route_mode; old_treatment_raw_x; new_treatment_raw_x; old_historical_dispatch_D_kg; new_historical_dispatch_D_kg; historical_pool_ID; historical_Q; raw_history_delta_x; normalized_history_delta_x; old_historical_Q; new_historical_Q; continuous_signal_record_ID; native_integrator_algorithm_ID; native_integrator_calibration_ID | 逐次校准独立称量真实发运毛重和外部不随行皮重及独立接收处理前净入场；保留完整原桶或含附着物纸箱真实BOM、状态、收方接纳、原始部分ID与完成证据。部分及拒收阶段保留实际独立时间加权质量和驻留秒：配置前验证采样响应及频次，记录逐部分入出及事件边界校准毛重皮重时间、覆盖与缺口，按互斥连续区间sum(mean_kg*delta_s)形成每层相同kg*s，不用旧接收质量代替。独立称期初期末及同一保留部分无事件端点，具毛皮时间校准及完整无事件证明；不从闭合反推状态变化。按treatment_activity保存完整实际原始活动、供应方B/D和每层实际已分配范围证明。 有载体部分阶段按partial_mass_integral记录完整校准毛皮时序、真实样本时刻、响应滞后、事前资格参考及留出挑战、合格频次和最大缺口、全部起止及分合谱系；均值只由积分除实际时长派生。无载体非处理来源采真实消耗时钟及事前固定合格处理单元kg容量预留，各层同一容量时间记录。按treatment_activity独立记录正历史发运附着与历史D0直接原始路径、原始来源分区及全部旧新历史向量差值；未知不0，不得补假发运。 | 完整载体、毛重皮重、入场、已完成原始入场及库存：kg; 阶段驻留：s; 部分处理驱动量：kg*s; 份额：比例; 原始n_j/D_j：实际匹配资源单位; 向量：每个交换自身单位; 部分质量积分和容量时间驱动量：kg*s; 资格及差值向量：各自交换单位; 实际读数及响应滞后：kg、s; 比较不确定度：kg*s | 每次真实移动、独立库存、无事件端点、处理阶段区间及修订 | 全池及每次原始发运和处置迟到历史 | 门店、实际收方和全部来源子集 | 每参考流 | 校准、全量阶段时钟、实际独立入场、完成及收方证明 |
| cp_services | support | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 原始服务阶段、实际活动及确切责任来源记录 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; direct_n_h; shared_n; endpoint_seconds_h; all_endpoint_seconds; network_h_h; basket_line_ID; basket_freeze_ID; target_line_count; all_line_count; payment_n_h; admin_h_h; executed_processing_h; consumed_nonprocessing_h; stage_clock_start; stage_clock_end; reserved_processing_seconds_h; all_reserved_processing_seconds; frame_ID; capture_n_h; direct_frame_ID; shared_frame_ID; FOV_map_ID; FOV_m2_seconds_h; all_FOV_m2_seconds; storage_GBh_h; byte_seconds; bytes; retention_start; retention_end; reserved_channel_seconds_h; all_reserved_channel_seconds; qa_job_ID; qa_original_ID; qa_first_resource_time; qa_attempt_ID; qa_job_status; qa_stage_ID; qa_job_owner; D_job; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; e_a_h; L_a; all_history_e; source_extent; original_owner_ID; original_pool_ID; original_version; assigned_scope; assigned_layer_proof_ID; included_layers; B_JOB_x; B_exact_h_x; B_all_x; independent_source_total_x; a_h; B_h_x; exact_source_raw_x; scope; presence; pool_ID; version; Q; z_m_x; D_m; external_exchange_property_unit; original_W_i; original_I_i; hardware_interval_ID; hardware_interval_start; hardware_interval_end; hardware_direct_h_h; hardware_shared_h; hardware_reserved_seconds_h; hardware_all_reserved_seconds; hardware_owner_map_ID; f_new_a_h; f_old_a_h; V_new_a; V_old_a; hardware_source_count; hardware_native_D; hardware_V_x; attempt_ID; direct_network_h_h; shared_network_h; direct_payment_n_h; shared_payment_n; direct_admin_h_h; shared_admin_h; direct_capture_n_h; shared_frame_n; direct_byte_seconds_h; shared_byte_seconds; target_byte_seconds; all_byte_seconds; qa_n_h; asset_ID; stage_ID; lifecycle_source_mode; actual_native_n_m; B_m_x; native_unit_m; exchange_unit_m; V_stage_m_x; D_a; D_provider_a; V_a_x; f_a_h; qa_preapplication_ID; qa_preapplication_time; qa_preapplication_status; qa_original_purpose_owner_ID; qa_original_purpose_pool_ID; qa_original_purpose_version; qa_resource_reservation_ID; qa_actual_consumed_resource_ID; qa_source_extent; qa_source_native_unit; qa_source_native_D; qa_source_B_x; qa_source_raw_x; qa_source_stage_ID; qa_request_issued_status; qa_request_issued_time; qa_issued_request_evidence_ID; qa_issued_request_ID; qa_preapplication_to_request_link_ID; qa_source_history_old_x; qa_source_history_new_x; qa_source_history_delta_x; qa_prerequest_attributed_raw_x | 独立计量连接区间、事前冻结实际开具篮子行、执行及实际消耗预留的互斥时钟、逐帧原始ID及完整视野映射、字节和保留区间。实际闲置按独立事前通道预留秒采集而不推零。逐QA原始请求及全部尝试、样品交返去向、原生阶段活动、B/D及收方处理证据。逐CPE/NVR完整对象及物理寿命记录，先按资本方法分至确切历史责任方；保留JOB/FINAL_OWNER原始范围、单位、证明、已用层级及独立原始来源总量。原始服务活动不是统一资源乘数；不得以合同行费或名牌代实际计量。实际全部供应方范围、远端资本能源、完整BOM及重叠须独立核实。 硬件逐唯一物理区间起止及事前全端点或全记录通道预留秒观测，完整同物理单位寿命历史按hardware_exposure；全部同资产原始阶段按capital_assembly独立B/D还原。 先独立核实qa_request_issued_status、真实开立ID、时刻和原始凭证；实际预申请或资源预留另记原始ID、时刻、目的责任及每原始来源活动B/D，未开立仍留真实资源但不造job。按qa_request_state保留后续关联、互斥来源及旧新历史差值。 | 原始网络及行政：h; 帧、尝试及作业：Item(s); 时钟及预留：s; 储存字节时间：byte*s及十进制GB*h; 视野：m2*s; 来源及原始D：各自单位; 原始向量：各x属性及单位; 份额：比例; 硬件物理暴露及L/E：device*h; 原始硬件数量及D：Item(s) | 每个原始事件、阶段、区间和修订 | 全池及原始资本和服务迟到历史 | 全部实际本地及远端受益方 | 每参考流 | 独立来源总量、原始时钟、事前映射、范围及重复核对 |
| cp_sanitary | support | sanitary_support | 实际卫生设施使用及事前工作目的台账 | occasion_ID; person_ID; entry_time; exit_time; shift_ID; shift_start; shift_end; purpose_map_ID; reserved_shift_seconds_h; all_reserved_shift_seconds; direct_occasion_count; shared_occasion_count; sanitary_n_h; sanitary_native_D; sanitary_actual_native_extent; sanitary_provider_B_x; sanitary_provider_D; sanitary_source_ID; sanitary_stage_ID; sanitary_source_extent; sanitary_exact_raw_x; sanitary_owner_ID; sanitary_pool_ID; sanitary_version; sanitary_source_proof_ID; sanitary_included_layers; sanitary_independent_all_source_x; sanitary_unassigned_x; sanitary_exact_h_x; sanitary_attributed_raw_x; Q; asset_ID; stage_ID; source_ID; lifecycle_source_mode; actual_native_n_m; B_m_x; D_m; native_unit_m; exchange_unit_m; V_stage_m_x; D_a; D_provider_a; V_a_x; f_a_h; pool_ID; version | 逐人实际进入退出记录定义一次事件；记录同一事先工作班次和覆盖全班的互斥目的时间格，含失败、闲置及未使用预留。独立采集每事件真实水、皂、纸、完整液固载体去向与处理资源原始向量及各自原始活动和D，核对已计电、器具资本及清洁排除。记录确切责任方阶段证明与未分配来源，核对全来源守恒，不假定供应合同。 | 使用事件：Item(s); 时钟及预留目的：s; 原始来源及D：实际相同单位; 向量：每个交换属性及单位; 份额：比例 | 每次实际进出、工作班次、来源阶段及修订 | 全部原始事件及工作班次 | 实际卫生设施及全目的受益方 | 每参考流 | 实际事件、全班闭合、来源及已用层级证明 |


### 计算规则


| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| direct_branch | 所有清单行 | 纯直接源记录用attributed_n=direct_n_h，不计算不存在的共享分母。shared_n>0时，attributed_n=direct_n_h+shared_n*d_h/all_driver；all_driver为所有实际受益方同单位d_h之和，必须完整、已知、有限、为正，含闲置/失败/未用预留。驱动量覆盖未知为不完整，不围绕已知部分重归一化。direct_n_h/shared_n是电力q_direct_h/q_shared及清洁R_clean_direct_h_m2/R_clean_shared_m2的分单位别名，不是重复测量。运输和处理各直接图保留其实际已分配量。本分支不取消capital_method中必需的正寿命L_a或all_history_e。实际共享公用工程、清洁、网络/管理/支付/安防/质检及运输图均执行本分支。 所有含共享比值的公式均执行该明确分支，包含 logger_method 和 onsite_measurement_method：已证明共享项为零时，在计算前省略该项，不能用零乘未定义比值。共享量未知不等于零。精确已分配记录从实际已分配量起算，仅跳过有证据已经应用的层，并保留源/范围/单位/责任方/池/版本证明。shared_n/direct_n_h/d_h/all_driver 是各控制方法原字段的分单位别名，不是额外测量；使用该方法专属驱动量，不替换成通用驱动。 | mode; direct_n_h; shared_n; d_h; all_driver | attributed_n | ghg-product |
| climate_coverage_method | service_out | 逐实际记录仪/服务区/原责任区间，将每个 climate_timestamp 与预先生效的 configured_cadence_s、起止覆盖及原 response_qualification_ID 核对。保留完整按时序的 temperature_C/relative_humidity_percent 读数和实际时钟/传感器校准证据，不能只有收货读数。每个缺失时刻/区间均以 observed_gap_start/observed_gap_end/gap_coverage_status 明确记录缺口，不插值填补，也不能跨未解决缺口宣称全期覆盖。核对实际 label_condition_source_ID 及 acceptance_condition_source_ID、温湿度限值单位及 limit_time_basis 后才检查观测条件；原文无数值限值就记录该事实，不能转为护理温度或猜测湿度默认值。实际条件、源要求、区域响应、校准或节奏覆盖未知均保持不完整，不能据此判定合格验收。本规则检查记录，不推断商品损坏或新增排放。 | logger_ID; climate_record_ID; climate_timestamp; temperature_C; relative_humidity_percent; climate_clock_ID; climate_clock_calibration_ID; climate_sensor_calibration_ID; configured_cadence_s; cadence_effective_start; cadence_effective_end; observed_gap_start; observed_gap_end; gap_coverage_status; label_condition_source_ID; acceptance_condition_source_ID; actual_temperature_limit; actual_RH_limit; limit_unit; limit_time_basis; response_qualification_ID; climate_original_owner_map_ID; logger_zone_ID; clock_offset_s; temperature_uncertainty_C; RH_uncertainty_percent; coverage_interval_start; coverage_interval_end; calibration_check_time | 温湿度记录覆盖及实际验收条件证据状态 |  |
| power_method | electricity_in | E_h=sum_source(q_direct_h+q_shared*a_h)；electricity_in=3.6*E_h/Q MJ，原始q为kWh。对同一物理来源和区间固定一种互斥测量模式。REGISTER模式把实际全区间划为完整互斥meter_segment_ID，每段仅用一个meter_ID，段内无复位、回卷或换表：q_source_kWh=sum_segments(meter_segment_end_kWh-meter_segment_start_kWh)。记录每段起止UTC及时刻读数、实际reset_time及数值reset_before_final_kWh和reset_after_initial_kWh，以及replacement_time、old_meter_ID、old_meter_final_kWh、new_meter_ID和new_meter_initial_kWh。复位前或旧表末读数关闭本段，复位后或新表初读数开启另一段，各边界须匹配原始读数证据和校准。不得跨复位或跨表相减、把复位跳变计消耗、猜缺失端点或隐去时段缺口。全部有效段消耗须与同一原始来源区间核对。LOGGER模式按校准的原始mean_W和实际互斥logger_interval_ID计算，delta_seconds=logger_interval_end_time-logger_interval_start_time，q_source_kWh=sum(mean_W*delta_seconds)/3600000，不得再次积分已积分区间电量。同一来源同时间量不得同时用REGISTER和LOGGER，独立交叉核查仪器只作QA。原始q_source_kWh按shared_method及direct_branch细分归属一次。已证缺席共享项在求值前省去，实际正共享项须完整有限正同单位全受益方分母；实际确切已分配量保留有证数量及范围。未知读数边界、覆盖、单位或校准均不完整。分配kWh乘3.6变MJ仅一次，再除最终Q一次。 既有opening_kWh和closing_kWh仅为各同表连续段meter_segment_start_kWh及meter_segment_end_kWh的别名，不是可跨表相减的全期总读数。 | q_direct_h; q_shared; a_h; served_m2_h; served_h_h; reserved_device_seconds_h; all_driver; mean_W; delta_seconds; opening_kWh; closing_kWh; mode; E_h; Q; meter_segment_ID; meter_segment_start_time; meter_segment_end_time; meter_segment_IDs; meter_segment_start_kWh; meter_segment_end_kWh; reset_time; reset_before_final_kWh; reset_after_initial_kWh; replacement_time; old_meter_ID; old_meter_final_kWh; new_meter_ID; new_meter_initial_kWh; register_boundary_evidence_ID; meter_calibration_ID; logger_interval_ID; logger_interval_start_time; logger_interval_end_time; logger_calibration_ID; q_source_kWh | q_source_kWh; E_h; 3.6*E_h/Q MJ |  |
| clean_method | cleaning_in | 每个实际原合同 clean_job_ID/pass_ID 以预约时实测冻结预留表面固定 D_clean_job_m2=R_clean_job_m2>0。每原任务/原单位 D 及原池/版本独立保留。R_clean_direct_h_m2 是实际精确分至 h 的预留；已证明没有共享量时 q_clean_job_h=R_clean_direct_h_m2，不计算不存在比值。仅 R_clean_shared_m2>0 时用 q_clean_job_h=R_clean_direct_h_m2+R_clean_shared_m2*R_clean_target_m2/R_clean_all_m2，其中 R_clean_all_m2=sum_all_h(R_clean_target_m2)=R_clean_shared_m2 为全部受益方（含失败/取消/未用预留）同任务完整互斥已知有限正预留面积图。直接/共享集合互斥，R_clean_job_m2=sum_all_h(R_clean_direct_h_m2)+R_clean_shared_m2。已精确分至目标/原池/版本的预留从其实际已分配量起算，不能用整任务量省略因子替代。R_clean_h_m2=sum_job(q_clean_job_h)；卡 cleaning_in=R_clean_h_m2/Q m2 记录原单位预留服务活动。其逐属性/单位源展开只能执行下列源阶段函数，不能用 q_clean_job_h 乘含精确责任方资源的整任务供应商向量。逐实际源阶段及相容交换 x 仅选一个 clean_source_extent。JOB 表示实际原始源贡献已归该完整原任务，但尚未分至受益方 h。FINAL_OWNER 表示 clean_source_raw_x 已实际分至精确 clean_original_owner_ID/clean_original_pool_ID/clean_original_version，并以实际原源/阶段、交换单位、已分配范围、clean_source_proof_ID 及 clean_included_layers 证明每个已应用层。按适用的 transport_activity/treatment_activity/capital_method 先形成 JOB 或 FINAL_OWNER 原始贡献；实际原单位活动/供应商 D、处理部分/模式或寿命份额已在其中仅应用一次。FINAL_OWNER 仅跳过已证明已应用的层；源/范围/单位/责任方/池/版本或层证据缺失即不完整，不能改为 JOB 或回填全源量。B_clean_unassigned_job_x=sum(仅 JOB 阶段的 clean_source_raw_x)。B_clean_exact_h_x=sum(仅精确匹配本 h/池/版本的 FINAL_OWNER 阶段 clean_source_raw_x)；其他责任方的精确资源不进入 h。B_clean_job_all_x=B_clean_unassigned_job_x+sum_all_h(B_clean_exact_h_x)=clean_independent_all_source_x，以完整原任务源记录独立核对，覆盖实际准备/路途/执行/失败/中止/取消/未用预留阶段，包含作业/完成面积为零情形。JOB 与精确责任方集合互斥，原源/阶段/物理范围记录不得重复或有未解释缺口，每个相容 x 分单位保留原始守恒。目标 h 的 B_clean_job_h_x=(q_clean_job_h/D_clean_job_m2)*B_clean_unassigned_job_x+B_clean_exact_h_x。仅未分配 JOB 资源承接预留面积份额。FINAL_OWNER 实际资源仅加一次，不再乘面积、供应商/原单位 D、寿命份额或责任因子，也不能回填其整任务/全源量。RETAIL 按 complete_method 仅接收一次 sum_job(B_clean_job_h_x)/Q 作为清洁逐属性/单位原始贡献，不再作目标归属。不能为原单位卡构造统一全任务 B/D 因子；即使 q_clean_job_h 为零也不能删除有证据的实际精确责任方阶段。作业/完成面积仅独立结果质量核查，不作分母、成功因子或删除资源理由。实际完整源边界保留配方/水/工具/洗涤/清洁自生废物废水/人员设备运输/资本/终结阶段，排除已列门店电力/本地仪器/记录仪相同阶段和商品残余处理，不重复所含水/化学品/废水。合同价格不是生命周期清单。 | source_ID; pass_ID; clean_job_ID; original_contract_ID; reservation_freeze_ID; reserved_surface_map_ID; reserved_polygon_vertices_m; R_clean_job_m2; R_clean_direct_h_m2; R_clean_shared_m2; R_clean_target_m2; R_clean_all_m2; R_clean_h_m2; D_clean_job_m2; provider_ID; scope; overlap_stage; Q; owner_ID; pool_ID; version; worked_surface_m2; completed_surface_m2; cleaning_attempt_ID; executed_stage; job_status; assigned_scope; assigned_layer_proof_ID; clean_mode; clean_vector_exchange_units; q_clean_job_h; clean_source_stage_ID; clean_source_extent; clean_source_raw_x; clean_source_exchange_unit; clean_original_owner_ID; clean_original_pool_ID; clean_original_version; clean_source_proof_ID; clean_included_layers; clean_original_source_ID; clean_original_stage_ID; clean_original_native_activity; clean_original_native_D; clean_original_vector_x; clean_original_vector_units; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; clean_independent_all_source_x; clean_source_portion_ID | R_clean_h_m2/Q m2; B_clean_unassigned_job_x; B_clean_exact_h_x; B_clean_job_all_x; B_clean_job_h_x; sum_job(B_clean_job_h_x)/Q | ghg-product |
| transport_method | 所有清单行 | transport_activity是源/运单/事件/责任方方程、分模式驱动量、完整子分母及已证明分配范围跳层的唯一控制规则；其实际分层Inputs在此适用，不另设第二套分配规则，也不另选o_c_h。实际原单位供应商n_s/B_s/D_s及其单位与分配驱动量独立保留。F入场仅选择原F部分；供应商/顾客/废物退回保留所有真实尝试。核实精确载货/空驶/有动力闲置供应商覆盖；未覆盖阶段采用已有具名且互斥的loaded_transport/empty_transport/idle_transport活动。资产运输先入V_a再乘一次寿命比例，已覆盖阶段不在其他模块重复。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | 分单位原始运输分子 | ghg-product |
| complete_method | 所有清单行 | 对每个相同交换身份/属性/单位x，把外部归一化z_m_x恢复为原始分子z_m_x*D_m；实际原始分子保持原始量。每个实际源按shared_method/capital_method/support_activity/transport_method仅分配一次。RETAIL_x=(core_raw_x+sum(disjoint attributed external_raw_m_x))/Q。core_raw含已展开F制造、failed_inbound独立I_F入场及已在核心的电力，不能遗漏或再加一次。按原始源/事件/资产/时间/生命周期阶段去重，不能仅比较供应商ID。不得把kg与MJ相加或把归一化量加至原始量。每张具名支持卡须配实际身份及原始分母；所有存在的型号/供应商记录必须完整。GOODS_x=RETAIL_x+sum(S original original_W_i+original_I_i for matching x)/Q仅为可选另名系统；完整RETAIL不要求加入S。  core_raw_x为已有电力、failed_paint的F原制造、failed_inbound独立I_F入场及其他核心卡实际未归一化分子；external_raw_m_x=z_m_x*D_m，按原源阶段取得原量后才执行剩余一次归属。可选 GOODS 的 original_W_i/original_I_i 与 cp_goods 同名原字段。 treatment_activity中的direct_treatment_raw_x为历史D0或无合格发运的真实来源原始量，按互斥来源分区作为external_raw_m_x加入一次；已附正历史D的waste_attached_raw_x只通过相应Waste卡一次，不再独立加。core_raw_x明确包括failed_paint的W_F、failed_inbound的独立I_F及原用电，均只一次。 qa_request_state的实际未开立预申请资源qa_prerequest_attributed_raw_x按互斥来源进入一次，不因qa_n_h=0删去，不随后来开立复制。 | core_raw_x; z_m_x; D_m; external_raw_m_x; source_ID; stage_ID; owner_ID; pool_ID; version; Q; original_W_i; original_I_i; direct_treatment_raw_x; waste_attached_raw_x; qa_prerequest_attributed_raw_x; source_partition_ID; source_route_evidence_ID | RETAIL_x；可选GOODS_x | ghg-product |
| capital_activity | building_support; shelf_support; counter_support; lighting_support; checkout_support; camera_support; admin_device_support; logger_support; receiving_balance_support; receiving_tape_support | D_a为原始实际安装面积/数量；V_a_x=(D_a/D_provider_a)*B_a_x与实际已完整原始V_a_x两模式互斥。f_a_h=e_a_h/L_a；最终报废时f_a_h=e_actual_a_h/all_history_e。activity_a_h=D_a*f_a_h/Q，单位为原始D_a_unit；供应商单位向量=V_a_x/D_a；展开仅f_a_h*V_a_x/Q一次。完整阶段包及所有历史替换差量执行capital_method，不再乘D_a或走报废余量捷径。 logger_support 的 e_a_h=logger_method 得出的 logger_device_h_h，两通道共用一次实体设备区间；L_a/最终 all_history_e 在全部期间/受益方使用相同实体设备小时方法。 receiving_balance_support/receiving_tape_support 的 e_a_h=onsite_measurement_method 得到的 measurement_device_h_h，预期 L_a 和最终 all_history_e 使用同实体设备小时基准，全部历史受益方记录仅替换一次。 | asset_ID; model; BOM; mode; D_a; D_a_unit; D_provider_a; B_a_x; B_a_unit; V_a_x; e_a_h; L_a; e_actual_a_h; all_history_e; f_a_h; f_new_a_h; f_old_a_h; V_new_a; V_old_a; pool_ID; version; Q; exposure_area_basis_ID; surface_ID; level_ID; surface_count; polygon_vertices_m; excluded_void_polygons_m; geometry_measurement_date; geometry_instrument_ID; surface_area_m2; beneficiary_reservation_ID; reserved_area_m2_h; reserved_interval_h; expected_lifetime_reservation_history; all_actual_lifetime_reservation_history; logger_device_h_h; measurement_device_h_h | activity_a_h; f_a_h*V_a_x/Q | ghg-product |
| transport_activity | loaded_transport; empty_transport; idle_transport | 按持久源/路段/模式/池/版本记录映射源s -> 运单c -> 原事件e -> 原责任方h。固定capacity_basis=kg；仅有实际体积限制capacity_binding_evidence_ID时用m3，同一父分母不得混合kg与m3。三个层级保持同一source_mode。载货模式：d_s_c=payload_s_c*loaded_km_s_c；d_c_e=payload_c_e*loaded_km_c_e；d_e_h=payload_e_h*loaded_km_e_h，均采用每个子项实际载荷及实际路段距离。空驶模式：d_s_c=causal_reserved_capacity_s_c*empty_km_s_c；d_c_e=causal_reserved_capacity_c_e*empty_km_c_e；d_e_h=causal_reserved_capacity_e_h*empty_km_e_h；每个容量均为该次发车前在reservation_freeze_ID下冻结且与空驶有因果关系的预留量，包括失败/未用预留。有动力静止闲置模式：d_s_c=reserved_capacity_s_c*idle_h_s_c；d_c_e=reserved_capacity_c_e*idle_h_c_e；d_e_h=reserved_capacity_e_h*idle_h_e_h，采用实测闲置时长及该区间实际因果预留容量，包括失败/未用预留。空驶层不能复用载货载荷份额，任何闲置层均不能用距离0或只用时间。每个精确父项的all_d_s=sum_all_c(d_s_c)、all_d_c=sum_all_e(d_c_e)、all_d_e=sum_all_h(d_e_h)；alpha_s_c=d_s_c/all_d_s、beta_c_e=d_c_e/all_d_c、gamma_e_h=d_e_h/all_d_e，且o_c_h=sum_e(beta_c_e*gamma_e_h)。每个精确物理范围内核对all_d_c=d_s_c及all_d_e=d_c_e，缺口或重叠保持不完整，不得强行闭合。子记录构成父项实际同模式范围的完整互斥分区；共享分母须已知、有限、为正、同单位，不围绕未知子项重归一化。若完整zero_child_evidence_ID证明子项驱动量及已分配量均为零，该子项不发生交换，不计算其零分母后代比值；任何实际正活动或未知子项均保留，且除有证明的直接分配外保持不完整。有证明的纯直接层按direct_branch保留实际已分配活动，不计算零/不存在的共享比值。SOURCE模式从实际全源n_s开始：q_s_h=sum_c_e(n_s*alpha_s_c*beta_c_e*gamma_e_h)。CONSIGNMENT模式从精确源/路段/模式/运单实际已分配q_s_c开始，仅跳过有证明已纳入的alpha：q_s_h=sum_c_e(q_s_c*beta_c_e*gamma_e_h)。FINAL_OWNER模式仅保留精确源/路段/模式/事件/责任方/池/版本的实际已分配q_s_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个跳层及实际已分配量；较宽源或运单量绝不能仅省略因子就变成目标量。每个未证明下游层仍须一次使用同模式比值。支持/逆向事件责任在活动发生时冻结；后续商品S/F/T/O仅选择原商品入场I_F，不改写已发生支持/逆向活动责任。原始实际活动n_s/q与供应商B_s/D_s独立；仅展开q_s_h*B_s/D_s一次。t*km供应商的loaded_tkm_h=q_s_h（仅原始活动为kg*km时用实际kg*km/1000）；vehicle*km供应商的empty_vkm_h=q_s_h；vehicle*h供应商的idle_vh_h=q_s_h。完整供应商须有绑定源的载货/空驶/闲置活动及原分母证据，已覆盖阶段不得重复外加。 用n_s_unit=D_s_unit记录实际供应商参考活动单位，并以B_s_exchange_units记录每项原向量交换单位；分配驱动量kg*km/m3*km/kg*h/m3*h不能替代这些原单位。 具体净载荷有符号修正、原始双时点及体积限制几何和各层体积字段仅按transport_payload_measurement，不得未知当0。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units | loaded_tkm_h; empty_vkm_h; idle_vh_h; 按模式逐层的alpha_s_c/beta_c_e/gamma_e_h | ghg-product |
| treatment_activity | sealed_paint_waste; carton_waste | 逐实际来源阶段固定互斥treatment_source_mode=FULL_COMPLETED_U、CARRIER_PRESENT_PARTIAL或NONPROCESSING_CAPACITY_TIME；仅有载体部分模式使用partial_measurement_mode=CONTINUOUS或SAMPLED_TRAPEZOID。每个实际来源及物理范围只归一模式，所有来源模式原始向量须与独立完整来源总量守恒，不能为改变分配重贴模式。发运D_g_target、独立称量处理前接收R_g及唯一已证完整处理的原始入量U_g独立保留。以portion_ID及completion_proof_ID识别每个原同状态处理前入量部分p：仅该精确部分随后已证完全处理时，U_p才为其独立实测入量净kg；绝不是处理后灰、发运D、全部接收R或重复退回/尝试/状态记录。未证明完成就不能分配完整处理，实际失败/未知活动仍保留，完成状态未知为不完整。完整源j每一层都用U来源kg：u_j_c=sum_p_in_j_c(U_p)；u_c_g=sum_p_in_c_g(U_p)；u_g_h=sum_p_in_g_h(U_p)。p_in_j_c、p_in_c_g及p_in_g_h集合仅将同一源j/阶段及精确父运单/载体/责任范围内这些已完成原入量部分划成互斥分区。U_j_all=sum_all_c(u_j_c)、U_c_all=sum_all_g(u_c_g)、U_g_all=sum_all_h(u_g_h)；alpha_j_c=u_j_c/U_j_all、beta_c_g=u_c_g/U_c_all、gamma_g_h=u_g_h/U_g_all。拒收、未完成或仅接收的部分绝不进入这些完整U分母，原载体层及责任层也不例外。原事件责任来源为报废/丢弃时冻结的完整portion_owner_map_ID，不是后期销售或任意新责任方；未知部分来源不能靠已知部分重归一化填补。实际有载体拒收、搬运及部分阶段仅用partial_mass_integral：k_j_c、k_c_g及k_g_h汇总确切来源、批次、载体及原责任分区中完全相同独立合格实测portion_integral_kg_s记录。stage_mean_portion_kg=portion_integral_kg_s/stage_portion_residence_s仅为派生量，不是原始假定均值。实际无载体、入场前及非处理已耗来源模式仅用partial_mass_integral固定合格容量时间层，不得替换成入场kg或删0U资源。仅有载体部分模式计算K_j_all=sum_all_c(k_j_c)、K_c_all=sum_all_g(k_c_g)、K_g_all=sum_all_h(k_g_h)；alpha_j_c=k_j_c/K_j_all、beta_c_g=k_c_g/K_c_all、gamma_g_h=k_g_h/K_g_all。同一精确父范围内，完整模式核对U_c_all=u_j_c及U_g_all=u_c_g，部分模式核对K_c_all=k_j_c及K_g_all=k_c_g；缺口/重叠保持不完整，不能强制修正。任何部分/搬运层都不能改用仅接收kg或仅责任参考kg份额。完整与部分源池须由实测物理互斥阶段/资源记录组成，与原源总量核对，同一资源不得在两模式重复；未拆开的全部接收供应商向量不能改标签冒充仅完整U源。每个共享分母覆盖该父项所有实际子项，须已知、有限、为正且模式一致（完整为kg，部分为kg*s）；保留拒收/失败/未用因果记录，不能隐藏未解释源资源。有zero_child_evidence_ID证明的零子项，其完整/部分已分配量为零，对该缺席分配不计算后代比值；拒收/搬运/部分真实资源仍保留在各自实际源记录，未知绝不当零。纯直接层按direct_branch用实际已证明分配量，不求0/0，也不另留建模者可选驱动量。实际n_j及原单位供应商B_j/D_j与这些驱动量独立。SOURCE：q_j_h=sum_c_g(n_j*alpha_j_c*beta_c_g*gamma_g_h)。CONSIGNMENT从实际已分配q_j_c开始，仅跳已证明alpha，保留beta/gamma。CARRIER从实际已分配q_j_g开始，仅跳已证明alpha/beta，保留gamma。FINAL_OWNER仅保留精确源/阶段/模式/部分/事件/责任方/池/版本的实际已分配q_j_h。assigned_scope、included_layers及assigned_layer_proof_ID须证明每个已纳入层及实际已分配量；未证明下游层仅应用一次，全源量不能替代已分配量。实际归属原分子q_j_h*B_j/D_j仅展开一次。 发运附着分为互斥两类来源。WASTE_ATTACHED仅在确切原历史发运具独立实测historical_dispatch_D_kg=D_g_target>0且有确切来源、责任、池及版本证明时允许：waste_attached_raw_x为其互斥已还原归属完整、部分及非处理原始来源之和，供应向量=waste_attached_raw_x/historical_dispatch_D_kg，Waste活动historical_dispatch_D_kg/Q展开一次。当前期发运0不得替代正的历史发运分母。实际入场前、搬运、失败、完整、部分或非处理来源资源若其确切原历史发运D为0或无真实合格发运，必须用DIRECT_RAW：各实际来源先按自身原始活动乘B/D及本规则和partial_mass_integral下余下合格物理层还原，direct_treatment_raw_x为实际归属来源原始x之和，直接进入complete_method原始分子再除最终Q；绝不除D_g_target、编造Waste发运、求0/0、由D0推无资源或再乘目标份额。实际来源供应方原始D在展开处仍独立为正。未知历史发运或责任为不完整，不得方便地设D0。每原始来源、阶段及物理范围只具一处路由证明和互斥分区；相同交换及单位下treatment_raw_x=waste_attached_raw_x+direct_treatment_raw_x，并独立与来源总量核对。后续真实发运、完成、状态或来源修正须替换每个受影响历史完整、部分、非处理及直接记录和路径，不得另加副本：保留旧新原始向量、原始活动、分母、已用层及原责任、池、版本，raw_history_delta_x=new_treatment_raw_x-old_treatment_raw_x；normalized_history_delta_x=new_treatment_raw_x/new_historical_Q-old_treatment_raw_x/old_historical_Q。依发运供应向量分支用对应正旧新历史发运D，DIRECT_RAW不用发运分母。仅old_historical_Q及new_historical_Q均已知有限正时才求normalized_history_delta_x，否则保留raw_history_delta_x及原记录并明确不可归一化，不求任一除式。历史Q0仍明确不可归一化。同一直接来源后来附入Waste前必须移除旧直接贡献，已附Waste来源不能再直接重复。不虚构额外Product处理输入；直接资源作为complete_method下明确来源分辨原始贡献。用n_j_unit=D_j_unit记录该实际源资源/服务的参考单位，以B_j_exchange_units记录每项原向量交换的属性/单位；完整kg与部分kg*s仅为分配驱动量，不能替代原源或向量单位。 | treatment_source_mode; source_ID; treatment_stage; stage_ID; consignment_ID; carrier_ID; portion_ID; interval_ID; event_ID; owner_ID; pool_ID; version; completion_proof_ID; portion_owner_map_ID; U_p; u_j_c; U_j_all; u_c_g; U_c_all; u_g_h; U_g_all; stage_mean_portion_kg; stage_portion_residence_s; stage_portion_state; k_j_c; K_j_all; k_c_g; K_c_all; k_g_h; K_g_all; n_j; B_j; D_j; alpha_j_c; beta_c_g; gamma_g_h; q_j_c; q_j_g; q_j_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_extent; D_g_target; R_g; U_g; Q; zero_child_evidence_ID; intake_event_ID; completion_event_ID; n_j_unit; D_j_unit; B_j_exchange_units; partial_measurement_mode; mass_series_ID; mass_series_source_ID; measured_portion_ID; portion_parent_ID; portion_child_IDs; lineage_event_ID; lineage_event_time; entry_time; exit_time; measurement_timestamp; measured_gross_kg; measured_external_tare_kg; measured_net_kg; balance_ID; tare_object_set_ID; balance_calibration_ID; clock_ID; clock_calibration_ID; response_lag_s; response_qualification_ID; configured_mass_cadence_s; actual_sample_gap_s; qualified_max_gap_s; qualification_challenge_ID; qualification_state_ID; qualification_reference_series_ID; qualification_reference_integral_kg_s; qualification_reference_uncertainty_kg_s; qualification_candidate_integral_kg_s; qualification_combined_uncertainty_kg_s; uncertainty_model_ID; uncertainty_covariance_record_ID; qualification_holdout_ID; qualification_pass_evidence_ID; mass_coverage_start; mass_coverage_end; mass_gap_start; mass_gap_end; mass_gap_status; interval_start_time; interval_end_time; interval_net_start_kg; interval_net_end_kg; interval_integral_kg_s; portion_integral_kg_s; stage_integral_kg_s; full_partition_integral_kg_s; source_consumed_interval_ID; source_consumed_start_time; source_consumed_end_time; source_actual_consumption_proof_ID; reservation_freeze_ID; reserved_cell_ID; reserved_capacity_kg; reserved_capacity_eligibility_ID; reserved_capacity_start_time; reserved_capacity_end_time; reservation_interval_overlap_s; capacity_time_j_c; all_capacity_time_j; capacity_time_c_g; all_capacity_time_c; capacity_time_g_h; all_capacity_time_g; treatment_route_mode; historical_dispatch_ID; historical_dispatch_D_kg; treatment_raw_x; waste_attached_raw_x; direct_treatment_raw_x; source_route_evidence_ID; source_partition_ID; old_source_route_mode; old_treatment_raw_x; new_treatment_raw_x; old_historical_dispatch_D_kg; new_historical_dispatch_D_kg; historical_pool_ID; historical_Q; raw_history_delta_x; normalized_history_delta_x; old_historical_Q; new_historical_Q | q_j_h; q_j_h*B_j/D_j; 完整U来源kg或部分阶段kg*s逐层归属处理向量; waste_attached_raw_x; direct_treatment_raw_x; treatment_raw_x; raw_history_delta_x; normalized_history_delta_x | ghg-product |
| partial_mass_integral | sealed_paint_waste; carton_waste | 在归属前固定有载体部分阶段的质量积分。CONTINUOUS模式使用实际校准连续净质量信号，对每个完整互斥物理部分区间积分，保留原始信号、仪器原生积分方法、毛皮通道及时钟。SAMPLED_TRAPEZOID模式仅在下述独立事前资格验证后允许，逐样本实际时间戳净量net_kg=measured_gross_kg-measured_external_tare_kg；外皮仅为不属于载体的称重容器，不是漆、桶或纸箱。每相邻同部分无事件样本对：interval_integral_kg_s=(interval_net_start_kg+interval_net_end_kg)*(interval_end_time-interval_start_time)/2。互斥区间积分汇为portion_integral_kg_s及stage_integral_kg_s；stage_portion_residence_s=exit_time-entry_time>0，stage_mean_portion_kg=portion_integral_kg_s/stage_portion_residence_s是派生量，绝非独立假定输入。单次入场量或两个库存QA端点量不能代表未观测处理历史。使用前以独立校准且更密集的连续参考质量时间序列，对实际材料、载体、状态、负荷及手工、装卸、停留、分合动态条件独立挑战。事前声明挑战范围，保留独立留出试验、参考及样本积分，以及uncertainty_model_ID下考虑协方差的合成扩展比较不确定度。资格判据为每个留出挑战均满足abs(candidate_integral-reference_integral)<=qualification_combined_uncertainty_kg_s，具实际校准和状态覆盖且无未解释偏差。选择实际测试且全部通过的最大频次间隔；configured_mass_cadence_s等于该已证间隔，qualified_max_gap_s等于该频次下实际挑战并通过的最大样本间隔，不是事后任定容差。通过已知负荷定时变化独立测response_lag_s，保留实际时钟偏差、校准及仪器与部分时间戳对齐；未解决滞后、未合格状态或范围、样本间隔超过qualified_max_gap_s、缺段、区间内事件未解决或覆盖未知均使相关积分不完整。不得插值缺口、由库存闭合反推质量或把已观测覆盖扩推全区间。入出及每个实际分合、添加、移除或取样事件均为观测边界：结束父区间，独立观测真实子部分净质量、状态及ID并开子区间，保留完整父子来源和责任谱系，父子质量时间不得同时重复。每物理区间CONTINUOUS与SAMPLED_TRAPEZOID互斥，比较轨迹仅QA。来源至批次至载体至原责任方各层汇总完全相同实测部分积分记录，k_j_c、k_c_g及k_g_h为这些积分之和，不得用均值的均值、接收kg或另选下层驱动量。同父互斥积分须与full_partition_integral_kg_s核对。实际入场前、无载体及非处理已消耗资源用独立NONPROCESSING_CAPACITY_TIME模式：保留逐实际资源消耗区间、原始活动及B/D，并记录独立事先冻结的物理处理单元kg容量预留，具实测技术和运行质量容量适用资格。每个剩余层使用相同预留记录reserved_capacity_kg*reservation_interval_overlap_s，重叠为实际消耗来源时间与预留交集，含失败、未使用和闲置目的。capacity_time_j_c/all_capacity_time_j、capacity_time_c_g/all_capacity_time_c及capacity_time_g_h/all_capacity_time_g覆盖完整互斥同来源阶段区间预留及全部实际受益方。这些实测合格容量时间驱动量仅替换相应非处理alpha、beta及gamma，不能替换有载体质量时间或完成U。实际直接已分配来源跳过有证已用层。正共享消耗须已知有限正完整同单位容量时间分母；未知或未预留的未解释资源保持不完整，不得编容量或记0。零U、零载体存在或零成功执行不能删实际来源资源；无资源消耗证明则不虚构待机负担。 CONTINUOUS的固定量为portion_integral_kg_s=integral_entry_to_exit(measured_gross_kg(t)-measured_external_tare_kg(t))dt，须保留实际连续原始净质量时间信号及不可变原仪器积分算法和校准证据。两测量模式均须在使用前通过上述独立参考及留出资格验证；CONTINUOUS不能仅用名称代替真实原始信号、算法、响应及完整覆盖。 | partial_measurement_mode; mass_series_ID; mass_series_source_ID; measured_portion_ID; portion_parent_ID; portion_child_IDs; lineage_event_ID; lineage_event_time; entry_time; exit_time; measurement_timestamp; measured_gross_kg; measured_external_tare_kg; measured_net_kg; balance_ID; tare_object_set_ID; balance_calibration_ID; clock_ID; clock_calibration_ID; response_lag_s; response_qualification_ID; configured_mass_cadence_s; actual_sample_gap_s; qualified_max_gap_s; qualification_challenge_ID; qualification_state_ID; qualification_reference_series_ID; qualification_reference_integral_kg_s; qualification_reference_uncertainty_kg_s; qualification_candidate_integral_kg_s; qualification_combined_uncertainty_kg_s; uncertainty_model_ID; uncertainty_covariance_record_ID; qualification_holdout_ID; qualification_pass_evidence_ID; mass_coverage_start; mass_coverage_end; mass_gap_start; mass_gap_end; mass_gap_status; interval_start_time; interval_end_time; interval_net_start_kg; interval_net_end_kg; interval_integral_kg_s; portion_integral_kg_s; stage_integral_kg_s; full_partition_integral_kg_s; source_consumed_interval_ID; source_consumed_start_time; source_consumed_end_time; source_actual_consumption_proof_ID; reservation_freeze_ID; reserved_cell_ID; reserved_capacity_kg; reserved_capacity_eligibility_ID; reserved_capacity_start_time; reserved_capacity_end_time; reservation_interval_overlap_s; capacity_time_j_c; all_capacity_time_j; capacity_time_c_g; all_capacity_time_c; capacity_time_g_h; all_capacity_time_g; continuous_signal_record_ID; native_integrator_algorithm_ID; native_integrator_calibration_ID | portion_integral_kg_s; stage_integral_kg_s; stage_mean_portion_kg; capacity_time_j_c; capacity_time_c_g; capacity_time_g_h | ghg-product |
| logger_method | logger_support | 对每台记录仪 physical_device_interval_ID，不论通道数，仅采集一次整集成设备区间 logger_interval_h。独占直接区间产生 logger_direct_device_h。已证明 logger_shared_device_h=0 时，区间归属设备小时等于 logger_direct_device_h，不计算 beneficiary_union_m2/logger_all_union_m2。仅实际 logger_shared_device_h>0 时，测绘固定互斥完整的同时水平服务并集；logger_all_union_m2=sum_all(beneficiary_union_m2，含空/失败预留)=served_union_m2 必须已知有限正，此时区间归属小时=logger_direct_device_h+logger_shared_device_h*beneficiary_union_m2/logger_all_union_m2。已精确分至责任方/池/版本的区间保留实际已分配设备小时及证明，仅跳过已包含归属。对区间归属值求和得 logger_device_h_h；直接/共享实体区间互斥，且 sum_all_h(logger_device_h_h)=all_logger_device_h。温度/湿度通道不得各获整设备小时，重叠服务区在并集中仅计一次。e_a_h=logger_device_h_h；预期 L_a/最终 all_history_e 以同实体设备小时划分覆盖全部寿命受益方，含闲置。capital_method 替换每个历史 fV 版本。共享量、几何、受益方或通道覆盖未知即不完整，不能当零或后选驱动。 | logger_ID; physical_device_interval_ID; logger_interval_h; served_union_polygon_ID; served_union_m2; beneficiary_union_m2; logger_direct_device_h; logger_shared_device_h; logger_device_h_h; logger_all_union_m2; all_logger_device_h; channel_ID; channel_overlap_audit_ID; e_a_h; L_a; all_history_e; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers | logger_device_h_h; e_a_h | ghg-product |
| onsite_measurement_method | receiving_balance_support; receiving_tape_support | 对每个实际 measurement_asset_ID（一台实体收货台秤或一把完整校准卷尺），保留原完整设备/物料清单原单位 D_a 数量及实际 measurement_interval_ID 起止。按原 UTC 秒测实体区间小时=(measurement_interval_end-measurement_interval_start)/3600。同一实体设备时间在全部实际受益方图中仅划分一次，含准备、失败、核查/校准及闲置/未用预留，不能逐称量/尺读数各记整区间。已证明纯直接区间用归属设备小时=measurement_direct_device_h，不求不存在比值。仅 measurement_shared_device_h>0 时用归属设备小时=measurement_direct_device_h+measurement_shared_device_h*measurement_reserved_seconds_h/all_measurement_reserved_seconds，all_measurement_reserved_seconds=sum_all(该区间完整互斥实测原受益方预留秒)>0，且已知有限。已精确分配设备小时保留实际已分配量及原源/责任方/池/版本证明。逐归属区间求和得 measurement_device_h_h，sum_all_h(measurement_device_h_h)=all_measurement_device_h；未解释余差/未知受益方不重分配。e_a_h=measurement_device_h_h；预期 L_a 和最终 all_history_e 以同实体设备小时方法覆盖全部寿命受益方和区间。capital_method 仅应用一次，真实校准/维护源向量先归原资产，保留全部历史替换差量；不能将余量归报废期，或把同一本地对象再计柜台/清洁/实验室。 | measurement_asset_ID; measurement_asset_type; measurement_asset_model; measurement_asset_BOM; measurement_interval_ID; measurement_interval_start; measurement_interval_end; measurement_direct_device_h; measurement_shared_device_h; measurement_reserved_seconds_h; all_measurement_reserved_seconds; measurement_device_h_h; all_measurement_device_h; measurement_owner_map_ID; instrument_calibration_record_ID; D_a; D_a_unit; e_a_h; L_a; all_history_e; source_ID; owner_ID; pool_ID; version; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers | measurement_device_h_h; e_a_h | ghg-product |
| service_method | service_out | Q为具有final_valid完整密封准入配置合格交付的不同original_ID数量；service_out=Q/Q=1 Item(s)。转售后同一原件仍最多一次，不再扣一次已撤销验收。 | original_ID; final_valid; Q; pool_ID; version | 1 Item(s); service_out |  |
| goods_method | failed_paint; service_out | 商品计数predicted_close=opening_count+supplier_receipts+customer_returns+internal_in-gross_customer_handovers-supplier_returns-internal_out-condemnation_count-confirmed_missing_count；signed_count_residual=observed_close_count-predicted_close，正值表示实测多于预测。按唯一original_ID及event_ID计数，汇总时内部transfer_ID抵消；报废是商品转保留废物内部转移，后续实际废物发运不得再减商品。密封原件身份持续。当前Q及S/F/T/O独立，不是实物库存项。F原始W_F把各完整原件W_i加一次；仅实际N_F>0时N_F/Q展开W_F/N_F；独立I_F先按各自原始活动及供应方D还原。不得以干湿组件份额分W。原始湿配方为supplier_direct_fill_kg=sum(formulation_constituent_kg，含水、颜料、黏结剂及全部溶剂和添加剂)；实际完整桶组件kg独立，不得用标称固体或VOC换算。未知组分或配方向量阻止完整性。 | original_ID; supplier_record_ID; lot; region; specification_revision; manufacturer_colour; original_container_ID; closure_ID; liner_ID; handle_ID; label_ID; adhesive_ID; carton_ID; carton_all_original_IDs; source_vector_mode; actual_source_count; supplier_B_x; supplier_D; original_W_i; original_I_i; supplier_direct_fill_kg; source_wet_BOM; formulation_constituent_kg; container_BOM; container_component_kg; receipt_gross_kg; receiving_balance_ID; balance_calibration_ID; upright_observation_ID; seal_observation_ID; handling_event_ID; shaking_absence_ID; leak_absence_ID; physical_specialized_store_ID; final_use_transaction_ID; counter_handover_ID; event_ID; event_class; transfer_ID; opening_count; supplier_receipts; customer_returns; internal_in; gross_customer_handovers; supplier_returns; internal_out; condemnation_count; confirmed_missing_count; observed_close_count; responsibility; final_valid; acceptance_event_ID; acceptance_revocation_ID; financial_only; return_purpose; recipient; physical_state; discard_decision_ID; qa_sample_ID; qa_job_ID; sample_frame_ID; sample_frame_count; sample_selection_n; random_seed_record; selected_original_ID; lab_sample_dispatch_kg; lab_sample_return_kg; N_F; zero_failure_evidence_ID; W_F; I_F; Q; pool_ID; version; route_absence_ID; label_condition_source_ID; acceptance_condition_source_ID; actual_temperature_limit; actual_RH_limit; limit_unit; limit_time_basis; logger_ID; logger_zone_ID; climate_record_ID; climate_timestamp; temperature_C; relative_humidity_percent; climate_clock_ID; climate_clock_calibration_ID; climate_sensor_calibration_ID; configured_cadence_s; cadence_effective_start; cadence_effective_end; observed_gap_start; observed_gap_end; gap_coverage_status; response_qualification_ID; climate_original_owner_map_ID; clock_offset_s; temperature_uncertainty_C; RH_uncertainty_percent; coverage_interval_start; coverage_interval_end; calibration_check_time; actual_count; supplier_fill_timestamp; fill_gross_kg; empty_original_container_kg; supplier_fill_balance_ID; supplier_fill_calibration_ID; supplier_fill_state; independently_verified_fill_trace_ID | predicted_close; signed_count_residual; W_F; I_F; N_F | dulux-411; ghg-product |
| support_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 每个服务原始来源阶段保留独立计量的actual_n、provider_B_x、正provider_D、原始单位及完整全责任方范围。按direct_branch优先直接细分。原始network_h_h为实际唯一计量的连接h，共享部分按全受益方预留端点秒分配。payment_n_h计实际原始授权尝试，包括零执行及失败尝试；共享仅按资源发生前冻结的原始basket_line_ID数量target_line_count/all_line_count，须完整不可变的实际开具行、全部受益方及原始目的，不得后续拆并行或用处理时间代理。admin_h_h为实际执行处理h加独立观测的实际消耗非处理预留容量h，来源阶段时钟互斥；同阶段共享资源按先定预留处理秒分配至全受益方，保留取消和闲置资源且原始单位同为h。capture_n_h为实际不同frame_ID处理帧数，直接及共享帧集合互斥；共享实际来源帧按冻结完整互斥视野面积乘时间分配，含空闲预留区域。storage_GBh_h为分配实际byte_seconds/(10^9*3600)，GB为十进制而非GiB。储存期保留每个原始采集映射，绝不由后续字节重新分配采集生产。采集或储存阶段若实际闲置、无帧或无字节仍消耗资源，须采实际来源原始活动及B/D，按独立冻结的全受益方预留通道容量乘秒分配，含空闲及失败预留；不得除以零帧或零字节或推断无资源。仅实际共享来源存在时才求完整有限正的同阶段因果驱动量；证明缺席项在求值前省去，未知不完整。qa_n_h仅按qa_request_state计实际唯一已开立原始qa_job_ID；预申请或预留资源即使未开立仍独立保留，后续尝试及结果为子阶段。每个原始作业有证据的单一原目的责任方、D_job=1 Item(s)，保留全部实际阶段资源、失败、无结果、预留及实验室样品去向；作业状态不得产生第二原件或删资源。各实际QA运输、处理及资产阶段分别按transport_activity、treatment_activity及capital_method一次；普通处理阶段用实际直接量或同阶段预留秒，不用统一成功因子。卡数量为原始服务活动/Q，不允许对已分配阶段乘整个来源向量。每个原始来源阶段归为JOB（实际原始向量已归完整原服务来源但尚未分受益方）或FINAL_OWNER（实际原始x已归确切责任方、池及版本，具有来源、阶段、单位、已用层级和证明）。先还原JOB原始x=actual_n*provider_B_x/provider_D再施余下份额；保留实际确切责任方原始x，不再除providerD或乘份额、寿命。B_all_x=B_JOB_x+sum_all_h(B_exact_h_x)须与独立原始来源阶段总量核对。目标贡献B_h_x=a_h*B_JOB_x+B_exact_h_x，a_h采用上述实际固定阶段驱动量；纯直接阶段保留直接记录量。JOB和确切集合互斥，未知归属不完整。远端供应方资本和能源保留在实际完整服务背景中。本地原始CPE仅归network_support，NVR及介质仅归storage_support，排除已计门店用电：先用capital_method建立每台实际物理资产e/L及全历史差值，把实际确切责任方原始向量置入B_exact_h_x，跳过外层服务活动、原始D及份额。内含硬件仍保持服务卡的h或GBh，不另加Item(s)输入。本地资本不得有未解重叠，不得仅靠供应方名称去重。按服务和来源汇总相容实际B_h_x，再按complete_method除最终Q一次；即使原始服务活动为零，也不能删除实际确切责任方或闲置资源。排除商品W/I，F独立在failed_paint。 | source_ID; event_ID; provider_ID; provider_stage; provider_D; provider_D_unit; provider_B_x; provider_B_unit; actual_n; direct_n_h; shared_n; endpoint_seconds_h; all_endpoint_seconds; network_h_h; basket_line_ID; basket_freeze_ID; target_line_count; all_line_count; payment_n_h; admin_h_h; executed_processing_h; consumed_nonprocessing_h; stage_clock_start; stage_clock_end; reserved_processing_seconds_h; all_reserved_processing_seconds; frame_ID; capture_n_h; direct_frame_ID; shared_frame_ID; FOV_map_ID; FOV_m2_seconds_h; all_FOV_m2_seconds; storage_GBh_h; byte_seconds; bytes; retention_start; retention_end; reserved_channel_seconds_h; all_reserved_channel_seconds; qa_job_ID; qa_original_ID; qa_first_resource_time; qa_attempt_ID; qa_job_status; qa_stage_ID; qa_job_owner; D_job; local_hardware_ID; local_hardware_model; local_hardware_BOM; hardware_stage; hardware_owning_row; e_a_h; L_a; all_history_e; source_extent; original_owner_ID; original_pool_ID; original_version; assigned_scope; assigned_layer_proof_ID; included_layers; B_JOB_x; B_exact_h_x; B_all_x; independent_source_total_x; a_h; B_h_x; exact_source_raw_x; scope; presence; pool_ID; version; Q; z_m_x; D_m; external_exchange_property_unit; original_W_i; original_I_i; qa_preapplication_ID; qa_preapplication_time; qa_preapplication_status; qa_original_purpose_owner_ID; qa_original_purpose_pool_ID; qa_original_purpose_version; qa_resource_reservation_ID; qa_actual_consumed_resource_ID; qa_source_extent; qa_source_native_unit; qa_source_native_D; qa_source_B_x; qa_source_raw_x; qa_source_stage_ID; qa_request_issued_status; qa_request_issued_time; qa_issued_request_evidence_ID; qa_issued_request_ID; qa_preapplication_to_request_link_ID; qa_source_history_old_x; qa_source_history_new_x; qa_source_history_delta_x; qa_prerequest_attributed_raw_x | network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; B_h_x | ghg-product |
| qa_request_state | qa_support | qa_n_h仅计独立证明实际已经开立的原始请求ID：qa_job_ID=qa_issued_request_ID，具qa_request_issued_time、qa_issued_request_evidence_ID及原始单一目的责任方h。开立、失败或无结果或取消、执行尝试及样品移动是独立状态；每个已开立原始请求仅一次，重复子尝试或状态修订不另增作业。最早预申请或资源预留并不证明请求已开立。开立前保留qa_preapplication_ID、实际申请或预留时刻及状态、独立冻结原始目的责任、池和版本，以及每个真实已消耗、执行或预留资源来源ID、原始活动、单位、B/D、阶段及完整覆盖。未开立预申请不得虚构qa_job_ID或原始作业数。这些实际资源按自身原始来源活动乘B/D及仅剩余合格物理层还原（先处理运输、处理及资本；因果预留处理时间仅用于匹配普通来源阶段），按support_activity优先实测直接细分或完整事前同阶段全受益方预留映射。把实际确切责任方qa_prerequest_attributed_raw_x置入B_exact_h_x并进入complete_method一次，不用作业数、D_job或第二目标因子；qa_n_h0不能删真实开立前资源。已证无消耗或预留只省该缺席来源；未知覆盖不完整，不能虚构待机。后来真实开立请求时，把原预申请及来源ID关联同一真实请求，保留原时刻、目的责任及来源守恒，并替换每个旧新归属来源历史，qa_source_history_delta_x=qa_source_history_new_x-qa_source_history_old_x；绝不把预申请资源再复制进新作业向量，也不为符合后续成功结果改变责任方。只有真实独立新开立请求才有新requestID，同一商品original_ID在重复过程中持续。来源供应方原始D与派生已开立请求数独立。 请求开立状态未知时保留真实来源并判不完整，不能自动记未开立、已开立或qa_n_h0。 | qa_preapplication_ID; qa_preapplication_time; qa_preapplication_status; qa_original_purpose_owner_ID; qa_original_purpose_pool_ID; qa_original_purpose_version; qa_resource_reservation_ID; qa_actual_consumed_resource_ID; qa_source_extent; qa_source_native_unit; qa_source_native_D; qa_source_B_x; qa_source_raw_x; qa_source_stage_ID; qa_request_issued_status; qa_request_issued_time; qa_issued_request_evidence_ID; qa_issued_request_ID; qa_preapplication_to_request_link_ID; qa_source_history_old_x; qa_source_history_new_x; qa_source_history_delta_x; qa_prerequest_attributed_raw_x; qa_first_resource_time; qa_job_ID; qa_job_owner; qa_original_ID; qa_n_h; D_job; B_exact_h_x; provider_D; provider_B_x; actual_n; Q; pool_ID; version | qa_n_h; qa_prerequest_attributed_raw_x; qa_source_history_delta_x | ghg-product |
| waste_method | sealed_paint_waste; carton_waste | 每个实际实物批次载体净发运D_g_target=gross_kg-tare_kg；仅减外部不随行称重容器，不能减内含漆及包装。当前完整密封原桶为一个含湿漆及完整桶的载体，不纳入开盖或泄漏状态。纸箱为实际完整瓦楞容器及附着胶带、标签、胶黏剂，不能用纯纸代理。保留原始carton_ID、不同原漆桶和独立来源参考质量；仅证明同箱原始外包装对每原件均匀时，才按同箱实际完整原件计数一次确定W_i外包装份额；否则须供应方实际已分配外包装原始向量，绝不按质量拆环境向量。保留库存predicted_close_kg=opening_held_kg+discarded_received_kg+actual_returned_kg+independently_measured_state_change_kg-dispatched_kg-sampled_exit_kg-confirmed_missing_kg；signed_mass_residual=observed_close_held_kg-predicted_close_kg。正值表示实测多于预测。状态变化须对实际无事件期间同一保留部分独立称量两端，具毛重、皮重、时间、校准及无事件证明，绝不从闭合反推；密封品异常变化触发封口及路线调查。来源原始湿参考kg保持固定，除非一手基线修正并替换全部既往责任记录。当前状态转移替换旧状态，不复制原始来源。全部发运及退回移动留作QA；D、独立处理前R、唯一证明完成的原始入场U及treatment_activity下部分资源向量各自独立。实物漏记或缺失明确记录，不得虚构发运。处理资源按treatment_activity互斥WASTE_ATTACHED正历史D或DIRECT_RAW历史D0路径。仅实际历史D>0形成Waste供应向量分母；历史D0实际原始资源直接进入complete_method后除Q一次，不编发运或求0/0。保留全部历史原始路径替换差值，不重复来源。仅纳入实际完整外包装箱全部original_ID内容均属于本事前固定同配置池的情况；验收前采集完整纸箱内容台账。跨其他SKU、批次或事前不同池的纸箱在形成具体共享来源方法前不符合本路线，绝不事后重贴池标签。每个纳入的分离纸箱实际完整发运kg只归原池一次，不再乘商品S/F份额。D_paint_target为归h的不同密封原件载体实际移动校准净发运kg之和，D_carton_target为归h的实际完整分离纸箱净发运kg之和；D_g_target为对应类型载体总量。各载体类别独立保留台账保持同一实物总体。原桶BOM可选组件须有证明的纳入或缺席状态，不假定聚合物或缺失为零。 | carrier_ID; consignment_ID; original_ID; carton_ID; portion_ID; gross_kg; tare_kg; D_g_target; opening_held_kg; discarded_received_kg; actual_returned_kg; independently_measured_state_change_kg; dispatched_kg; sampled_exit_kg; confirmed_missing_kg; observed_close_held_kg; endpoint_start_time; endpoint_end_time; endpoint_start_gross_kg; endpoint_start_tare_kg; endpoint_end_gross_kg; endpoint_end_tare_kg; endpoint_balance_ID; endpoint_calibration_ID; no_event_evidence_ID; supplier_record_ID; original_W_i; actual_carton_BOM; carton_all_original_IDs; Q; D_paint_target; D_carton_target; carton_complete_pool_evidence_ID; container_optional_component_evidence_ID; treatment_route_mode; historical_dispatch_ID; historical_dispatch_D_kg; treatment_raw_x; waste_attached_raw_x; direct_treatment_raw_x; source_route_evidence_ID; source_partition_ID; old_source_route_mode; old_treatment_raw_x; new_treatment_raw_x; old_historical_dispatch_D_kg; new_historical_dispatch_D_kg; historical_pool_ID; historical_Q; raw_history_delta_x; normalized_history_delta_x; old_historical_Q; new_historical_Q | D_g_target; predicted_close_kg; signed_mass_residual | ghg-product |
| sanitary_method | sanitary_support | 一个实际卫生使用occasion_ID为一人从设施进入至退出的一次事件，不是整班或每次器具使用。固定分配窗口为包含进入时间的该人事先排班零售工作班次；全班实际工作目的预留时间格含失败、未使用及闲置预留，互斥且合计覆盖全班。资源发生前冻结purpose_map_ID；目标事件活动为实际直接归属事件数加未分配事件数乘reserved_shift_seconds_h/all_reserved_shift_seconds，仅存在共享事件时按direct_branch求值。同一整个人时不得复制到每个SKU。每事件原始D=1 Item(s)，保留实际运行供水、皂液、纸、完整液固载体及处理来源向量、失败或中止阶段和真实来源；排除已计用电、整建筑卫生器具资本及独立预约清洁，具确切来源阶段证明。各实际运输、处理及资本先按物理控制方法处理。同事件未分配来源先还原原始x=实际原始活动乘各自B/D，分离实际确切责任阶段，只对余下份额乘冻结班次份额一次；确切责任方原始向量跳过重复份额。核对全来源向量=未分配加全确切责任方。汇总分配原始x后除Q一次；实际供应方、BOM及数量取得前仍未核实，不虚构合同。未知事件或班次覆盖不完整；已证未发生只省去缺席来源。 | occasion_ID; person_ID; entry_time; exit_time; shift_ID; shift_start; shift_end; purpose_map_ID; reserved_shift_seconds_h; all_reserved_shift_seconds; direct_occasion_count; shared_occasion_count; sanitary_n_h; sanitary_native_D; sanitary_actual_native_extent; sanitary_provider_B_x; sanitary_provider_D; sanitary_source_ID; sanitary_stage_ID; sanitary_source_extent; sanitary_exact_raw_x; sanitary_owner_ID; sanitary_pool_ID; sanitary_version; sanitary_source_proof_ID; sanitary_included_layers; sanitary_independent_all_source_x; sanitary_unassigned_x; sanitary_exact_h_x; sanitary_attributed_raw_x; Q | sanitary_n_h; sanitary_attributed_raw_x | ghg-product |
| failed_inbound_method | failed_inbound | 每个original_i独立识别的来源核算入场链计数为1，对应该唯一商品原件的完整实际供货转移尝试链，不是每段公路行程或每次成功接收。逐个ORIGINAL_I来源阶段按实际同来源原始活动乘各自B/D独立还原：各实际运输模式用transport_activity，初始搬运用独立计量的真实来源时间分区；同址手工转移不是虚构公路行程，也不自动是0。这些物理来源驱动量及原始D不能变成原件数分母。I_i为该原件链互斥来源阶段原始向量之和。已证明制造W_i含入场阶段须从独立I_i排除，且完整原阶段守恒；未知重叠不完整。I_F为当前原件F选中的I_i之和；failed_inbound=N_F/Q Item(s)，每失败原件供应向量I_F/N_F仅在N_F>0时使用，故展开=I_F/Q一次，绝不把已选择向量再乘N_F。完整原始证据证明N_F0时只省该展开，未知仍不完整。本卡不含W制造。原始F选择不能重写实际接收后或逆向历史责任映射。S/T/O保留的原始I_i持续其责任方，不是RETAIL失败背景。failed_paint仅含发运制造W_F/N_F，不能再把I折入。W_F及I_F均在complete_method的核心原始分子中各入一次，这些已路由ORIGINAL_I阶段不再另作独立运输展开。 本卡是每个真实有界原件转移链的派生来源还原核算视图，不声称供应方原生计数合同。N_F计当前F原件或原链，仅用来把其已还原总量形成每原件均值；N_F绝不是任何来源供应方原始D。当前F选择前，每个实际原始来源阶段先按自己的实际活动范围及独立匹配B/D还原，再按transport_activity（或实际搬运直接细分因果时间映射）仅用尚未使用的物理来源、批次、事件及原责任层，并核对完整来源守恒。记录原链实际供应方发运起始gate及时刻、最终门店接收或拒收gate及时刻、每个真实attempt_ID起止、状态及证据，以及手工转移阶段真实活动、B/D及单位；链状态修订不得新建原件或删失败和闲置资源。独立loaded、empty及idle卡的活动及向量范围明确排除全部相同已路由ORIGINAL_I记录，即使F也排除；这些原始运输记录在独立卡视图仅为QA。不再加N_F来源或责任因子。已证N_F0仅省F背景：实际原I_i资源仍归S/T/O，实际接收后及逆向资源仍归原历史零售目的责任。零载货活动不能删实际空驶、闲置及手工阶段；未知阶段或归属覆盖不完整。 | source_ID; stage_ID; trip_ID; segment_ID; consignment_ID; event_ID; original_ID; owner_ID; pool_ID; version; n_s; B_s; D_s; source_mode; capacity_basis; capacity_binding_evidence_ID; reservation_freeze_ID; payload_s_c; payload_c_e; payload_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; d_s_c; all_d_s; d_c_e; all_d_c; d_e_h; all_d_e; alpha_s_c; beta_c_e; gamma_e_h; o_c_h; attribution_level; assigned_activity; assigned_unit; assigned_scope; assigned_layer_proof_ID; included_layers; source_total; q_s_c; q_s_e; q_s_h; loaded_tkm_h; empty_vkm_h; idle_vh_h; stage_exclusion; Q; zero_child_evidence_ID; n_s_unit; D_s_unit; B_s_exchange_units; transport_source_owner; routed_original_ID; routed_job_ID; routed_asset_ID; native_transport_source_ID; native_transport_stage_ID; freight_object_set_ID; gross_payload_kg; external_nontravelling_holder_kg; loaded_vehicle_kg; tare_vehicle_kg; operating_configuration_ID; independent_noncargo_state_correction_kg; provider_payload_definition_ID; provider_matched_payload_kg; excluded_travelling_object_IDs; excluded_travelling_kg; technical_allowed_payload_kg; operational_allowed_payload_kg; cargo_bay_vertices_m; cargo_bay_excluded_void_m3; cargo_bay_net_m3; geometry_instrument_ID; weight_calibration_ID; payload_reconciliation_ID; inbound_chain_ID; original_I_i; original_W_i; responsibility; N_F; I_F; zero_failure_evidence_ID; original_inbound_native_count; inbound_stage_inclusion_proof_ID; manual_transfer_stage_ID; chain_start_gate; chain_end_gate; chain_start_time; chain_end_time; attempt_ID; attempt_start_time; attempt_end_time; attempt_state; attempt_evidence_ID; manual_native_extent; manual_provider_B_x; manual_provider_D; manual_native_unit; inbound_scope_conservation_ID | I_F; N_F/Q Item(s); I_F/Q | ghg-product |
| transport_source_router | loaded_transport; empty_transport; idle_transport | 每个实际运输原始来源、事件及阶段在环境展开前只归一处：ORIGINAL_I归原商品W/I责任（RETAIL再仅选当前F）；ASSET_SOURCE先入V_a再用一次寿命份额；CLEAN_JOB、QA_JOB及SANITARY_SOURCE归确切原始作业或使用事件原始向量；实际证明处理已含运输归其处理来源。只有真实未被包含的接收后零售、逆向、失败及废物运输才在独立loaded_transport、empty_transport及idle_transport卡展开。内含阶段原始活动留QA，不再作前景展开。实际已分配范围原始活动保留其真实数量，只跳过有证已用层。运输载荷为实际称量且匹配供应方定义的随行货物：完整货物毛重只减外部不随行称量容器；整车载货减皮重须相同运行配置或独立测量非货物状态差异修正。保留毛皮、对象集合，核对载荷=供应方匹配货物加互斥排除的随行物。包装及随行载体按实际供应方原始载荷定义，不用标称5L质量或无说明删去物。核实实际技术及运行允许载荷、实测货厢内部几何与空隙，先建立真实kg或m3限制基准再用固定模式驱动量；未知限制容量或供应方范围不完整。距离为真实分段km，秒除3600变h，kg除1000变t一次；即使随行货物零，仍保留实际空驶及有动力闲置阶段。 具体净载荷有符号修正、原始双时点及体积限制几何和各层体积字段仅按transport_payload_measurement，不得未知当0。 | transport_source_owner; routed_original_ID; routed_job_ID; routed_asset_ID; native_transport_source_ID; native_transport_stage_ID; freight_object_set_ID; gross_payload_kg; external_nontravelling_holder_kg; loaded_vehicle_kg; tare_vehicle_kg; operating_configuration_ID; independent_noncargo_state_correction_kg; provider_payload_definition_ID; provider_matched_payload_kg; excluded_travelling_object_IDs; excluded_travelling_kg; technical_allowed_payload_kg; operational_allowed_payload_kg; cargo_bay_vertices_m; cargo_bay_excluded_void_m3; cargo_bay_net_m3; geometry_instrument_ID; weight_calibration_ID; payload_reconciliation_ID | 唯一运输原始来源去向及匹配载荷 | ghg-product |
| transport_payload_measurement | loaded_transport; empty_transport; idle_transport; failed_inbound | 对每次实际物理称量固定互斥payload_measurement_mode。CARGO_GROSS模式actual_payload_kg=cargo_gross_kg-external_holder_kg；实际货物毛重及真正外部不随行容器均独立按匹配状态及时刻称量，原漆桶及随行包装是货物，不是称重皮。VEHICLE_DIFFERENCE模式actual_payload_kg=(loaded_vehicle_kg-tare_vehicle_kg)-(loadedtime_noncargo_kg-taretime_noncargo_kg)。保留同一车辆及实际运行配置、原始loaded_vehicle_weigh_time和tare_vehicle_weigh_time、校准秤ID及原始读数，并分别枚举两时点非货物对象集合及独立测得各组件质量、状态和时刻（人、燃料、工具、液体及全部实际非货物）。independent_noncargo_state_correction_kg=loadedtime_noncargo_kg-taretime_noncargo_kg，非货物修正为载货称量时非货物减皮重称量时非货物，整体再减去该有符号差。非货物差实际相同为0须独立对象、状态和质量等同证据，未知不0。不得为匹配供应方而把货物或随行包装当非货物减去。逐实际范围核对actual_payload_kg=sum(matched_travelling_component_kg)+sum(excluded_travelling_component_kg)，完整对象ID、不得隐残差或再乘因子；排除对象仍保留原路由来源及运输责任。capacity_basis=kg时transport_activity的载荷及预留字段用该实际合格质量证据。capacity_basis=m3已证明为限制时，固定供应方匹配的实际包装货物外部占用体积，不能用漆内含标称5L或质量除假定密度。按相关真实状态测货厢内尺寸及每个物理空隙、障碍几何，bay_net_usable_volume_m3为实际内部闭合体积减互斥排除空隙。逐真实loaded packed_object_ID，规则长方体测完整实际外尺寸，非规则物测校准闭合外表面网格，保留实际包装状态及时刻、姿态和放置，并验证各对象包络互斥且装入实测可用货厢。occupied_cargo_volume_m3按已证供应方体积基准汇总这些真实外包络体积，包含实际随行原包装内部空隙，但不含对象间空货厢、重复外层托盘或容器体积及重叠包络。内含物及完整外包随行容器不得同时加体积。未知或遮蔽几何，或供应方立方计量定义不匹配这些实测外包络，均阻止体积分支，不留建模者后选换算。校准距离及体积仪器，保留几何、不确定度、时钟及状态证据。来源至批次至事件至责任每层，实际loaded_volume_s_c、loaded_volume_c_e、loaded_volume_e_h以m3进入对应payload字段；实际出发前冻结reserved_volume_s_c、reserved_volume_c_e、reserved_volume_e_h进入空驶因果预留容量及有动力闲置预留容量，并匹配同一有证可用货厢几何。载货驱动量仍为实际m3乘分段km，空驶为冻结因果预留m3乘空驶km，闲置为冻结预留m3乘实际消耗闲置h。三层按transport_activity保留完整同模式、几何及时段分区，不能来源用体积而下层改kg或时间。实际测量资源不得重复：常规供应方仪器进入实际运输来源向量，事前独立的额外LCA研究仪器按qa_boundary。 provider_matched_payload_kg=sum(matched_travelling_component_kg)，excluded_travelling_kg=sum(excluded_travelling_component_kg)，均为实际对象集合原量而非额外份额。gross_payload_kg在CARGO_GROSS模式仅为cargo_gross_kg同一读数别名。 loadedtime_noncargo_kg为loaded_noncargo_object_set_ID在loaded_vehicle_weigh_time各noncargo_component_measured_kg之和；taretime_noncargo_kg为tare_noncargo_object_set_ID在tare_vehicle_weigh_time各实测组件kg之和。每个组件保留自身真实测量时刻及状态，无观测或无匹配不得求修正。净载荷异常负值须调查并保持不完整，不取绝对值、钳零或强迫闭合。 | payload_measurement_mode; cargo_weigh_time; cargo_scale_ID; cargo_gross_kg; external_holder_ID; external_holder_kg; external_holder_weigh_time; loaded_vehicle_weigh_time; tare_vehicle_weigh_time; vehicle_scale_ID; loaded_noncargo_object_set_ID; tare_noncargo_object_set_ID; loaded_noncargo_object_ID; tare_noncargo_object_ID; loadedtime_noncargo_kg; taretime_noncargo_kg; noncargo_component_measured_kg; noncargo_component_measurement_time; noncargo_equivalence_evidence_ID; actual_payload_kg; matched_travelling_component_ID; matched_travelling_component_kg; excluded_travelling_component_ID; excluded_travelling_component_kg; payload_closure_evidence_ID; bay_inner_dimensions_m; bay_void_object_ID; bay_void_volume_m3; bay_net_usable_volume_m3; cargo_geometry_ID; cargo_geometry_time; cargo_pose_ID; packed_object_ID; packed_outer_dimensions_m; packed_outer_mesh_ID; occupied_cargo_volume_m3; cargo_overlap_audit_ID; volume_instrument_ID; volume_calibration_ID; volume_uncertainty_m3; volume_provider_basis_ID; source_capacity_unit; loaded_volume_s_c; loaded_volume_c_e; loaded_volume_e_h; reserved_volume_s_c; reserved_volume_c_e; reserved_volume_e_h; loaded_vehicle_kg; tare_vehicle_kg; technical_allowed_payload_kg; operational_allowed_payload_kg; capacity_basis; capacity_binding_evidence_ID; payload_s_c; payload_c_e; payload_e_h; causal_reserved_capacity_s_c; causal_reserved_capacity_c_e; causal_reserved_capacity_e_h; reserved_capacity_s_c; reserved_capacity_c_e; reserved_capacity_e_h; loaded_km_s_c; loaded_km_c_e; loaded_km_e_h; empty_km_s_c; empty_km_c_e; empty_km_e_h; idle_h_s_c; idle_h_c_e; idle_h_e_h; independent_noncargo_state_correction_kg; provider_matched_payload_kg; excluded_travelling_kg; gross_payload_kg | actual_payload_kg; occupied_cargo_volume_m3; 与模式匹配的载荷及预留字段 | ghg-product |
| hardware_exposure | network_support; storage_support | 每台实际原始物理CPE或NVR及介质资产a计1，先按capital_assembly还原完整原始生命周期V_a_x。唯一物理区间device_h=(hardware_interval_end-hardware_interval_start)/3600，不论并行端点或通道数只计一次。独占直接区间给hardware_direct_h_h。仅实际共享区间给hardware_shared_h*hardware_reserved_seconds_h/hardware_all_reserved_seconds；CPE用端点容量预留秒，NVR用记录通道容量预留秒，在资源发生前对全部实际受益方固定，含空闲、失败及闲置。仅hardware_shared_h>0时要求完整有限正同单位全分母，证明无共享则省去比例。e_a_h汇总这些互斥分配物理deviceh，sum_all_h(e_a_h)=实际唯一物理deviceh。预期L_a用相同物理deviceh覆盖完整预期寿命，最终all_history_e覆盖全部实际历史受益方。f_a_h=e_a_h/L_a，最终f_a_h=e_actual_a_h/all_history_e；对原池及Q逐历史记录替换旧新fV，delta=f_new*V_new-f_old*V_old，不得在运行修正时强制合计1或把残余给退役期。该已归确切责任方原始fV只放入support_activity的网络或储存B_exact_h_x，不再除来源原始D或乘端点、通道份额及储存字节时间因子。保留完整旧新来源数量1、向量及原始范围和版本，拒绝预期L短于已观察暴露。 | local_hardware_ID; hardware_stage; hardware_interval_ID; hardware_interval_start; hardware_interval_end; hardware_direct_h_h; hardware_shared_h; hardware_reserved_seconds_h; hardware_all_reserved_seconds; hardware_owner_map_ID; e_a_h; L_a; all_history_e; f_new_a_h; f_old_a_h; V_new_a; V_old_a; hardware_source_count; hardware_native_D; hardware_V_x | e_a_h; 确切责任方硬件生命周期原始向量 | ghg-product |
| capital_assembly | 所有清单行 | 仅完整同物同范围生命周期供应方模式使用实际安装D_a/D_provider_a*B_a_x。互斥的阶段组装模式先逐个同资产原始来源阶段m独立还原：V_stage_m_x=actual_native_n_m*B_m_x/D_m（或有证明的实际确切资产原始V_stage_m_x），须各自正且匹配原始D_m及实际状态、单位、来源、阶段范围。制造按实际原始完整物1及物品数量供应方D；实际独立安装、校准、维护更换、资产运输及终局载体处理各用自身原始活动和D及物理运输处理方法，绝不能把单物事件加到多物B后再除制造D。V_a_x为互斥相容阶段原始向量之和，其后仅用一次实际资产f_a_h及原Q。保留完整包、BOM、来源守恒和历史替换时全部旧新V、计数、原池及版本。不得既计完整包又计内含阶段，不得把异质维修kg伪装完整物计数。运行用电独立计量；后续实际使用目的变更保留此前历史。 | asset_ID; stage_ID; source_ID; lifecycle_source_mode; actual_native_n_m; B_m_x; D_m; native_unit_m; exchange_unit_m; V_stage_m_x; D_a; D_provider_a; V_a_x; f_a_h; Q; pool_ID; version | V_a_x; 生命周期来源守恒 | ghg-product |
| service_native_activity | network_support; payment_support; admin_support; capture_support; storage_support; qa_support | 每个原始活动来源事件按direct_branch及完整互斥全责任方映射处理。network_h_h=sum(direct_network_h_h+shared_network_h*endpoint_seconds_h/all_endpoint_seconds)。payment_n_h=sum(direct_payment_n_h+shared_payment_n*target_line_count/all_line_count)，遍历不同实际attempt_ID，每次尝试总计1且不依执行。admin_h_h=sum(direct_admin_h_h+shared_admin_h*reserved_processing_seconds_h/all_reserved_processing_seconds)，实际执行及实际消耗非处理来源h分别计算，时钟不得重叠。capture_n_h=sum(direct_capture_n_h+shared_frame_n*FOV_m2_seconds_h/all_FOV_m2_seconds)，按原始实际不同帧且直接共享集合互斥。storage_GBh_h=(direct_byte_seconds_h+shared_byte_seconds*target_byte_seconds/all_byte_seconds)/(10^9*3600)；实际字节逐数据包保留开始及结束，并保留原采集责任映射。qa_n_h仅为qa_request_state下具证单一qa_job_owner=h及实际开立证明和时刻的不同已开立原始qa_job_ID数量，已开立原始作业D独立为1；未开立预申请资源不产生作业数且保留明确原始来源。每个汇总覆盖实际原始来源事件范围，不得仅留成功记录。证明零共享项在求值前省去；原始服务及供应方D与目标活动和各实际来源范围独立。这些标量不得成为已展开环境向量的符号。来源阶段向量、确切责任硬件及实际采集储存闲置阶段独立按support_activity；原始活动0不能删除其实际资源。 | attempt_ID; direct_network_h_h; shared_network_h; endpoint_seconds_h; all_endpoint_seconds; direct_payment_n_h; shared_payment_n; target_line_count; all_line_count; direct_admin_h_h; shared_admin_h; reserved_processing_seconds_h; all_reserved_processing_seconds; direct_capture_n_h; shared_frame_n; FOV_m2_seconds_h; all_FOV_m2_seconds; direct_byte_seconds_h; shared_byte_seconds; target_byte_seconds; all_byte_seconds; qa_job_ID; qa_job_owner; D_job; network_h_h; payment_n_h; admin_h_h; capture_n_h; storage_GBh_h; qa_n_h; qa_preapplication_ID; qa_preapplication_time; qa_preapplication_status; qa_original_purpose_owner_ID; qa_original_purpose_pool_ID; qa_original_purpose_version; qa_resource_reservation_ID; qa_actual_consumed_resource_ID; qa_source_extent; qa_source_native_unit; qa_source_native_D; qa_source_B_x; qa_source_raw_x; qa_source_stage_ID; qa_request_issued_status; qa_request_issued_time; qa_issued_request_evidence_ID; qa_issued_request_ID; qa_preapplication_to_request_link_ID; qa_source_history_old_x; qa_source_history_new_x; qa_source_history_delta_x; qa_prerequest_attributed_raw_x; qa_first_resource_time | 一次Q之前的原始服务标量 | ghg-product |

### 数据质量要求


| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_gate | 所有清单行 | 各实际流、状态、方向、类型、单位、BOM、供应方原生D及来源逐行核实；无UUID不代表零。 | 原始直读或未核实逐行完成清单 |
| scope_gate | 所有清单行 | 实际专业实体最终使用购买、同批湿配方及原桶、全期原封直立无摇匀和无供暖制冷路线均须证明；未证不完整。 | 实际交易、批次、封口、设备、气候及全期记录 |
| source_gate | 所有清单行 | 供应方网页不是批次LCI或现场量。每个原生来源和阶段只入一处；所有历史修订替换旧向量。 | 来源总量与已用层级及全历史对账 |
| state_gate | sealed_paint_waste; carton_waste | 密封原桶与外箱分离状态、实际废弃、D/R/U及部分阶段资源独立，内含组分不重复；当前湿状态与原始来源质量独立。 | 独立原始称量、状态、收方和完成证明 |


## 9. 校验规则


| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_reference | service_out; failed_paint | 核对唯一原件当前有效验收Q、S/F/T/O、无第二归一化或第二制造；Q=0明确不可归一化。 | ghg-product |
| validate_complete | 所有清单行 | 要求全部具名实际来源、完整原始单位及正D、L、Q（在求值时）及完整状态覆盖；真实直接、已证缺席、实际共享和未知分支独立。规则、协议每列、Raw/Inputs及双语实际机器字段须完整相容。未核实供应方、身份、数量、科学适用或处理完成不得假装完整。 | ghg-product |


## 10. 发布数据集画像


| 字段 | 值 |
| --- | --- |
| dataset_role | incremental_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 实际符合原封丙烯酸共聚乳液漆整桶柜台路线并完成全部采集的数据包 |
| excluded_use | 全351组等同、漆生产或施工、已获科学批准、缺失当零 |
| required_metadata | 原件、批次、渠道、池版本、Q、W/I、每个原始D和来源阶段 |
| required_quality_disclosure | 未核实身份、实际批次及来源缺口、测量和科学审查状态 |
| update_trigger | 标签配方、包装、路线、验收、来源或历史责任修订 |


## 11. 数据源


| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62264 | official_guidance | UNSD CPC3.0 62264, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62264 | 351组范围及窄关系，不是零售现场证明 |
| dulux-411 | handbook | AkzoNobel, Dulux Trade Vinyl Matt411, issued08/25, PDFpp1-3, https://msp.images.akzonobel.com/prd/dh/eukddc/documents/36/29/0e/0c/dt_411__vinyl_matt.pdf | 真实5L湿乳液产品、名义组成及直立、防霜、极端温度限制；不证明批次配方、包装BOM、现场排放或LCI，施工信息不当门店量 |
| bridport-retail | handbook | The Decorator Centre, Your Life in Colour, https://www.thedecoratorcentre.co.uk/your-life-in-colour.html, retrieved2026-11-03 | 真实实体涂料专门店、专业与零售客户及DuluxTrade品牌；不证明本SKU库存、交易或实采地点 |
| colour-centre-5l | handbook | The Colour Centre, Dulux Trade Vinyl Matt 纯亮白（Pure Brilliant White）5L, https://www.colourcentre.com/products/dulux-trade-vinyl-matt-pure-brilliant-white-5l, retrieved2026-11-03 | 确切5L颜色配置及实体商家原始商品页；自述批发，不能作为终端零售证明 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, PDFp65 printedp63, Tables9.1/9.2, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 仅支持一般细分及物理关系分配原则；本PCR驱动量及公式为采集设计，不声称完整标准符合性 |
