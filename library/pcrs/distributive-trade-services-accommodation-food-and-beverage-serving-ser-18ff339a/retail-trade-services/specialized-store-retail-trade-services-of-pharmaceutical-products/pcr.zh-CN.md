---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-pharmaceutical-products
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 专门药品店原封对乙酰氨基酚薄膜包衣片瓶盒零售

## 1. 范围与适用性

本候选方法覆盖一原盒内含一工厂密封瓶、每片声明标签含量的单活性成分对乙酰氨基酚普通速释薄膜包衣片剂，常温实体药品专门柜台最终消费者零售，适用受支持的b_scope及class_scope规则。品牌/注册号/NDC、地区/标签版本、实际辅料/包衣配方、片数、完整纸盒/瓶/内封/盖/BOM及实际制造放行为g字段，不设TYLENOL/NDC50580-937-15/225片/仅美国门槛。实际标签强度为配置参数，不是假定含量测定、实测片质量或完整原料比例，须实际批次依声明适用规格放行和来源特定完整原背景。一完整原盒/瓶为一服务，不是片数；排除拆零、处方/临床及冷链。本零售方法不批准临床使用、安全或法律合规。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-pharmaceutical-products |
| classification_refs | CPC 3.0 62273；实际较窄服务范围 |
| covered_products | 一原盒内含一工厂密封瓶、每片声明标签含量的单活性成分对乙酰氨基酚普通速释薄膜包衣片剂，常温实体药品专门柜台最终消费者零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 缓控释药品；其他活性成分/剂型或不兼容包装；拆零/重包/冷链/配制/处方临床；网络/邮购/配送/批发/综合店 |
| representative_product | 美国NDC 50580-937-15，一原盒含一密封瓶225片TYLENOL Extra Strength，每片标签对乙酰氨基酚500 mg；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 门店自供应商收货；经核实自然常温存放；非破坏性密封标签有效期检查；店内结账及现场手提交接验收 |
| market_state | 实际完整原盒及瓶内封、同质完整配置且最终验收有效 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一盒验收合格密封原装对乙酰氨基酚片剂瓶盒的店内零售服务 |
| 数量要求 | 一份最终有效原包装零售服务 |
| 性能要求 | 符合b_scope和b_ambient的实际完整配置、标签相容履历及有效验收，不是药品疗效 |
| 使用寿命或周期 | 一个事先报告池及完整原物历史和全部迟到修正 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一盒验收合格密封原装对乙酰氨基酚片剂瓶盒的店内零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际门店及专门品类构成; 实体店内渠道及最终消费者; 实际地区及适用注册号标签版本批次有效期; 一原瓶盒实际片数; 每片声明标签对乙酰氨基酚含量; 实际原盒瓶内封及物料清单; 实物标签储存判据及连续履历; 起止关口及最终有效验收; 事先同质池及Q; 原S/F/T/O及物理保管; 实际来源活动范围本征D及阶段排除; 退回损失修正及未解决证据; configuration_ID; 实际获准地区产品及标签、普通速释薄膜包衣对乙酰氨基酚片剂含量规格、辅料/包衣配方、一密封瓶实际片数及原纸盒; configuration_source_ID; configuration_BOM_revision |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 1 Item(s)表示一份最终有效完整原盒服务，不是片数或活性成分质量；执行a_pool和c_goods。 |
| m_count_mass | failed_original; medicine_carrier; opened_supplier_return |  |  | 不允许把每片标示活性成分含量乘实际片数作为完整药品、配方、瓶或载体kg；实际质量只用同状态校准实测或匹配原始供应商来源。 |
| m_normalization | 所有清单行 |  |  | 所有最终卡以同一每参考流基准报告；按c_complete先恢复原分子，再除Q一次。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 门店自供应商接收实际完整原装盒 |
| starting_condition_role | 增量RETAIL的入口；c_goods保持独立原W/I责任 |
| product_classification_scope | CPC 3.0 62273内一种较窄专门店药品零售服务 |
| recursive_input_rule | 不得把零售服务输入递归至自身，也不得将商品交接辅助流作为新制造；实际F原始来源输入按c_goods保留 |
| upstream_dataset_requirement | 匹配的完整原W、独立I及所有实际具名来源本征B/D和确切阶段排除 |
| disclosure | 实际池渠道配置及关口；来源本征范围及未解决身份去向；RETAIL与独立GOODS区别 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_parameters | all inventory rows | 本类别接纳分别有证据的配置：实际获准地区产品及标签、普通速释薄膜包衣对乙酰氨基酚片剂含量规格、辅料/包衣配方、一密封瓶实际片数及原纸盒。品牌、目录型号、品种名、具体尺寸及包装件数为溯源参数，不是排他准入门槛。保留已声明产品类别、零售渠道、养护/操作、设施及围护路线约束。采集前固定configuration_ID=g及实际完整BOM、原来源/分母与验收规格；配置变化须分别具备身份、来源和数量记录。一项参考服务仍为一个最终有效完整原件交接，内部部件、药片、纸张或枕套不增加服务Q。每个具体产品/废物流行绑定一个实际g、实物状态、流身份及属性/单位；不得把多配置混合物绑定到一个案例UUID，也不得沿用案例质量、组成、来源向量、性能或排放系数。新增实际材料、载体或资源路线须先具备自身原子行及固定方法才可完整，未知不作零。按原件及g分别核对库存、失败、退回与S/F/T/O。同质g按实际归属原始分子及独立对账Q_g计算；披露构成的同类混合汇总只在来源归属后合并相容交换身份/属性/单位的原始量，再除以全部最终有效服务数一次，保留各g及构成，不据此认定产品性能等同。Q_g=0不能生成单位结果，其实际归属失败/闲置负担须保留于原责任池及适用混合总量，不能丢弃。分类关系保持narrower；本候选范围修订不代表mapping已接受、独立科学批准或流身份已解决。 |  |
| b_scope | 所有清单行 | 准入实体药品专门店货架选购、现场结账交付最终消费者的一原盒一工厂密封瓶单活性对乙酰氨基酚普通速释薄膜包衣片，每片声明标签含量。品牌/NDC/地区/片数仅依实际g变化，核验实际厂家/地区授权/标签版本和批次放行/含量规格、完整活性/辅料/包衣及盒/瓶/内封/盖BOM、实测净内容量与供应来源范围、分店/专门品类/交易/消费者用途。Kenvue网页/提交标签仅为案例规格，不是批次组成、库存、包装BOM、实测质量、法律合规或已取得LCI。标签活性含量不是实测整片质量/含量或分配系数，不默认225片。排除其他活性/剂型、拆零/重包/配制/开封演示、处方临床/冷链、远程邮购/配送/批发/综合店。条件交换须实际发生或完整未发生证据，未知保持不完整。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc; kenvue-caplets; kenvue-label |
| class_scope | 所有清单行 | 可复用类别：一原盒内含一工厂密封瓶、每片声明标签含量的单活性成分对乙酰氨基酚普通速释薄膜包衣片剂，常温实体药品专门柜台最终消费者零售。品牌/注册号/NDC、地区/标签版本、实际辅料/包衣配方、片数、完整纸盒/瓶/内封/盖/BOM及实际制造放行为g字段，不设TYLENOL/NDC50580-937-15/225片/仅美国门槛。实际标签强度为配置参数，不是假定含量测定、实测片质量或完整原料比例，须实际批次依声明适用规格放行和来源特定完整原背景。一完整原盒/瓶为一服务，不是片数；排除拆零、处方/临床及冷链。本零售方法不批准临床使用、安全或法律合规。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc; kenvue-caplets; kenvue-label; ghg-product |
| b_gates | 所有清单行 | RETAIL从门店自供应商收货开始，纳入收货、库存预留、常温存放、标签及密封和有效期检查、结账、失败及逆向事件以及实际产生的处理资源。W为供应商发运时同一完整原物的制造，包括原装盒、瓶、瓶盖、内封、标签和片剂，具有独立证据支持的原始本征活动量及D_W。独立入场I涵盖发运至收货的运输与搬运，使用自身活动量及本征D_I；W已含I与独立I的确切阶段互斥。最终合格S的W/I排除在RETAIL之外，只能在单独命名的GOODS系统中加一次；失败F的W/I在此保留实际输入。原装盒瓶已包含的阶段不得再次作为门店新包装计入。 | kenvue-label |
| b_ambient | retail_service; electricity; logger_life | 本较窄路线在全部营业、闭店、闲置及维护时段的任何直接、共享、租赁、房东、临时或备用服务区域内，均不使用供暖制冷设备、外购热冷、固定燃烧或制冷剂设备。必须核对完整设备、租约、账单和隔离记录；实际存在或未知的服务设备要求另行编写匹配路线，不能仅列电力来掩盖。独立核验符合实际标签的连续储存条件：厂家当前网页注明20–25 degC以及原盒和内封完整，并提醒网站与实物包装可能不同。记录实际地区和批次标签、判据及其时间基准、完整经校准的区域温度履历、经确认的采样频次、缺口、时钟及偏离条件后的处置。不得用平均数抹去偏离，也不得把该区间视为通用法律限值。条件履历未知时不得认定为合格验收。 c_temperature固定实际资格确认及保守区间验收算法，响应合格频次不能自我声明。资格未知失败或区间不确定性界与标签阈值重叠时不能认定合格验收，不虚构法律允许的超限持续时间。 | kenvue-caplets; kenvue-label |
| b_support | 所有清单行 | 依据下列固定方法，纳入具名的实际日常资本设备、照明、本地信息设备及网络安防、记录及支付、清洁、卫生使用及检查和事故来源。只有核实真实原始合同、本征D、实际执行和实际消耗的非执行阶段范围及组成阶段证据后，才允许保留完整的有界服务；本文不声称当前已存在此类合同或完整供应商。来源或范围未知为不完整，不能当成零。实际出现不兼容的额外交换时，必须在完整建模前增补具名原子卡并对齐中英文；后续采集可以确定数量、供应商和接收方，不能自行选择方法。排除顾客出行、通勤、餐食和个人生理过程。事先独立计划的增量LCA方法研究仪器，仅在实际用途及时间边界分离证据持续成立时可排除；其后转为日常或混合使用时纳入原有资产履历，不新增制造。 |  |
| b_carrier | medicine_carrier; treat_medicine; partial_medicine; failed_original | 损坏、开封、过期或召回的退回原物不自动等于废物或验收失败。核实实际验收撤销、丢弃决定、持有方及接收方。只有接收方签字确认接受每种实际组分及状态、并具有匹配的完整载体处理边界，才可把固体片剂或碎片及其实际原装盒瓶、盖、内封和实际干式清理吸附物作为一个物理封闭的受污染固体载体。当前完整载体kg、原片剂配方kg和原包装计数是不同数量。不得同时把载体及其所含对乙酰氨基酚列为基本流释放。本路线排除游离液体、药品水洗、散布或实际向外环境释放，直至编写相应具体物理卡和方法；去向未知为不完整。即使未最终处理或没有销售，实际废物及退回搬运资源仍保留。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 收货、常温存放及店内结账 | required | 实际b_scope及b_ambient路线 | 实际来源及归属 | 每参考流 |
| packing | 运输箱及凭条纸归属 | conditional | 实际额外认可运输箱或凭条来源 | 实际来源及归属 | 每参考流 |
| capital | 具名完整物理对象生命周期供给 | required | 实际存在来源对象；证实缺席对象省略，未知不完整 | 实际来源及归属 | 每参考流 |
| support | 具名网络、数字及日常零售服务 | required | 按b_support证明实际来源范围；条件服务未发生须有证据 | 实际来源及归属 | 每参考流 |
| residual | 实际退回载体及处理资源 | conditional | 实际移动废物或消耗的搬运处理资源 | 实际来源及归属 | 每参考流 |
| transport | 未被包含的收货后运输 | conditional | a_transport中的实际未含运输 | 实际来源及归属 | 每参考流 |

### 过程：收货、常温存放及店内结账（`retail`）

#### 输入

##### 产品流

###### 供应商发运时密封完整的单活性对乙酰氨基酚普通速释薄膜包衣片剂瓶盒（`failed_original`）

只纳入原物F计数，按c_goods对每个实际完整原物的W及独立I各匹配一次。破损后代载体质量不能变成原装盒计数。证实N_F_h=0时在计算前省略W_F_h/N_F_h。

- 选定流：供应商发运时密封完整的单活性对乙酰氨基酚普通速释薄膜包衣片剂瓶盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：kenvue-caplets; kenvue-label

###### 供给本路线零售电路的交流电（`electricity`）

实际收货、储存结账、照明、本地信息安防及记录仪和日常检查用电按c_energy计算；排除证实由供应商包含的相同来源区间。b_ambient不纳入热工设备。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：

#### 输出

##### 产品流

###### 一盒验收合格密封原装对乙酰氨基酚片剂瓶盒的店内零售服务（`retail_service`）

一份实际完整原瓶盒配置的一次最终有效验收构成服务，执行a_pool、b_ambient和c_goods。它不是按实际片数计多次服务、一次剂量、将活性成分质量作为整药品或治疗疗效。

- 选定流：一盒验收合格密封原装对乙酰氨基酚片剂瓶盒的店内零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_goods`
- 来源：un-cpc; kenvue-caplets; kenvue-label

### 过程：运输箱及凭条纸归属（`packing`）

#### 输入

##### 产品流

###### 原封合结构经核实的完整瓦楞运输箱（`carton_source`）

只计原W之外的实际完整运输箱。c_packing固定首次使用或使用前损失、来源物料清单及入场归属；药品原装零售盒不是本来源。

- 选定流：原封合结构经核实的完整瓦楞运输箱
- 流属性/单位：物品数量 / Item(s)
- 数量规则：CARTON_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

###### 含原纸板卷芯及聚乙烯外包的完整涂层凭条纸卷供给，按纸净质量计（`receipt_source`）

同一实际完整原卷供给按c_packing涵盖涂层纸、实际纸板卷芯及实际聚乙烯原外包的制造和独立入场，使用独立纸净kg来源分母。芯及外包质量仅从纸净质量计量中扣除，不能从完整来源省略。证实不存在的部件可省略；实际其他材料或状态须增补匹配卡和方法。不另列重复芯及外包制造输入。

- 选定流：含原纸板卷芯及聚乙烯外包的完整涂层凭条纸卷供给，按纸净质量计
- 流属性/单位：质量 / kg
- 数量规则：PAPER_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

### 过程：具名完整物理对象生命周期供给（`capital`）

#### 输入

##### 产品流

###### 完整建筑结构及固定装置的生命周期供给（`premises_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整建筑结构及固定装置的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_premises_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整常温药品货架的生命周期供给（`rack_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整常温药品货架的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_rack_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整药品结账柜台的生命周期供给（`counter_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整药品结账柜台的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_counter_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整POS及凭条打印一体设备的生命周期供给（`pos_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整POS及凭条打印一体设备的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_pos_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整本地路由及CPE一体设备的生命周期供给（`router_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整本地路由及CPE一体设备的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_router_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整安防摄像机的生命周期供给（`camera_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整安防摄像机的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_camera_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整网络视频录像机的生命周期供给（`nvr_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整网络视频录像机的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_nvr_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整常温记录仪及一体探头的生命周期供给（`logger_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整常温记录仪及一体探头的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_logger_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整电灯具的生命周期供给（`light_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整电灯具的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_light_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整人工库存推车的生命周期供给（`trolley_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整人工库存推车的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_trolley_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整经校准载体称量秤的生命周期供给（`balance_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整经校准载体称量秤的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_balance_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整可重复使用外称量容器的生命周期供给（`weighing_bin_life`）

按c_asset计量一个实际完整同型号及物料清单对象的寿命当量；记录自身实际实例集、本征制造及事件阶段、排除项、实际暴露和匹配寿命履历。不同型号或物料清单须增补原子卡，不能用材料总质量代理。

- 选定流：完整可重复使用外称量容器的生命周期供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：LIFE_weighing_bin_life_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

### 过程：具名网络、数字及日常零售服务（`support`）

#### 输入

##### 产品流

###### 固定互联网接入连接可用服务（`network_access`）

按c_network计量实际物理连接h；在此排除本地路由和CPE寿命及运行用电，保持经核实的远端供应商阶段。

- 选定流：固定互联网接入连接可用服务
- 流属性/单位：时间 / h
- 数量规则：NETWORK_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_network`
- 来源：

###### 原始银行卡支付授权尝试服务（`payment_attempt`）

按c_digital和c_job计量含失败在内的实际唯一授权尝试，不是成功支付数，也不能复制购物篮行。

- 选定流：原始银行卡支付授权尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：PAY_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 实际执行的零售记录处理服务（`records_processing`）

按c_digital和c_job计量供应商实际执行处理h，另保留实际消耗的非执行阶段；确切排除本地POS寿命及用电。

- 选定流：实际执行的零售记录处理服务
- 流属性/单位：时间 / h
- 数量规则：ADMIN_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 原始安防画面帧采集服务（`security_capture`）

按c_digital和c_job使用实际不同原始帧和原采集视场所有者映射，本征来源D为实际帧数；确切排除本地摄像机及NVR寿命和用电。

- 选定流：原始安防画面帧采集服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：CAPTURE_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 安防画面帧数据保留服务（`security_storage`）

按c_digital和c_job计量实测十进制GB*h及独立匹配的本征存储范围，不是画面采集生产；实际闲置资源独立于字节数保留。

- 选定流：安防画面帧数据保留服务
- 流属性/单位：数据存储时间 / GB*h
- 数量规则：STORAGE_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_digital`
- 来源：

###### 预订药品店表面清洁服务（`cleaning_service`）

按c_job计量原合同预留表面m2，保留失败、准备及中止的实际资源；实际完整来源仅在签署范围得到核实后包含自身化学品、水、工具及载体处理，不能虚构混合材料流。

- 选定流：预订药品店表面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：CLEAN_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：

###### 原始工作人员在场到访的卫生使用服务（`sanitary_service`）

按c_job计量一位实际工作人员从入场至离场的一次原始到访，独立计数本征D并固定互斥全用途时钟归属；不是未定义的人时，也不是清洁套餐。

- 选定流：原始工作人员在场到访的卫生使用服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：SAN_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：

###### 原始包装药品条件检查请求服务（`label_qa`）

按c_job实际开立的原始条件检查请求，包含非破坏性密封标签有效期检查，以及实际适用的c_temperature储存记录仪资格确认，具有完整真实参考仪器及本征资源范围。保留失败及已消耗预留阶段。破坏性检测消耗单独识别的F原物并记录实际样本去向，不重复扣减销售库存。

- 选定流：原始包装药品条件检查请求服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：QA_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：

###### 原始封闭固体药品事故响应请求服务（`incident_service`）

按b_carrier和c_job计量实际开立的原始封闭干式搬运及封控请求；末端载体发运及处理保持单列，除非确证同一阶段已包含并只排除一次。

- 选定流：原始封闭固体药品事故响应请求服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：INCIDENT_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`
- 来源：

### 过程：实际退回载体及处理资源（`residual`）

#### 输入

##### 产品流

###### 接收方认可药品污染固体载体的完整处理服务（`treat_medicine`）

仅按c_waste计量实际完全处理的唯一原始处理前接收kg，并匹配本征D/B。拒收及部分资源继续单独实测，不使用接收到完成的默认因子。

- 选定流：接收方认可药品污染固体载体的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_medicine_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 原始药品污染固体载体搬运请求服务（`partial_medicine`）

仅计实际开立的原始搬运请求，不从联合请求复制。c_job及c_waste即使请求数为零也保留实际直接细分的部分、接收前及非执行消耗资源；标量计数不能替代实际本征资源活动量。

- 选定流：原始药品污染固体载体搬运请求服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：PARTIAL_medicine_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 接收方认可涂层纸纸板及聚乙烯薄膜混合载体的完整处理服务（`treat_paper`）

仅按c_waste计量实际完全处理的唯一原始处理前接收kg，并匹配本征D/B。拒收及部分资源继续单独实测，不使用接收到完成的默认因子。

- 选定流：接收方认可涂层纸纸板及聚乙烯薄膜混合载体的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_paper_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 原始涂层纸纸板及聚乙烯薄膜混合载体搬运请求服务（`partial_paper`）

仅计实际开立的原始搬运请求，不从联合请求复制。c_job及c_waste即使请求数为零也保留实际直接细分的部分、接收前及非执行消耗资源；标量计数不能替代实际本征资源活动量。

- 选定流：原始涂层纸纸板及聚乙烯薄膜混合载体搬运请求服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：PARTIAL_paper_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

#### 输出

##### 产品流

###### 退回供应商的完好密封对乙酰氨基酚片剂瓶盒（`sealed_supplier_return`）

仅按c_goods和c_waste计量实际向供应商退回事件；移动本身不能证明T来源转移、服务撤销或完整处理。本交接辅助流不另计制造特征化。

- 选定流：退回供应商的完好密封对乙酰氨基酚片剂瓶盒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_sealed_return_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 为供应商接管退回的封闭开封或破损药品及原包装载体（`opened_supplier_return`）

按签字接受的组分及状态实测实际退回载体kg；不是完好盒计数，也不自动构成废物或T。保留原W/I父系及继续承担的责任。

- 选定流：为供应商接管退回的封闭开封或破损药品及原包装载体
- 流属性/单位：质量 / kg
- 数量规则：M_opened_return_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

##### 废物流

###### 接收方认可的封闭固体药品污染载体（`medicine_carrier`）

按b_carrier和c_waste计量实际完整发运kg，仅包含签字认可的实际组分状态。仅记交接，不重复计所含化学物或处理负担。

- 选定流：接收方认可的封闭固体药品污染载体
- 流属性/单位：质量 / kg
- 数量规则：D_medicine_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

###### 接收方认可的涂层纸、纸板及聚乙烯薄膜丢弃载体（`paper_carrier`）

只有接收方签字接受每一种实际存在的具名组分及其实际状态后，才称量实际完整物理载体kg：涂层纸、纸板卷芯、瓦楞箱、聚乙烯原外包及聚乙烯封合物。真正不存在的每个部件须另有完整缺席证据，仅据该证据省略。这是一个认可的实际混合载体，不能以仅称纸的名称藏入未知塑料。药品污染部分只归medicine_carrier。其他实际材料状态须在完整建模前增补匹配卡。芯外包部分保留原卷ID及c_packing归属履历，不重复计制造或处理。

- 选定流：接收方认可的涂层纸、纸板及聚乙烯薄膜丢弃载体
- 流属性/单位：质量 / kg
- 数量规则：D_paper_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_residual`
- 来源：

### 过程：未被包含的收货后运输（`transport`）

#### 输入

##### 产品流

###### 载货公路货运服务（`loaded_transport`）

按a_transport及c_transport计量实际匹配载荷乘距离活动；为本征活动标量，不能使用已展开货运向量。

- 选定流：载货公路货运服务
- 流属性/单位：运输活动 / t*km
- 数量规则：L_h/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 空驶公路货运车辆移动服务（`empty_transport`）

按c_transport的固定模式容量乘距离，在来源、托运、事件及所有者各层计量实际空驶车辆距离；保持原本征供应商分母独立。

- 选定流：空驶公路货运车辆移动服务
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：E_h_transport/Q_h
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_transport`
- 来源：

###### 有动力停驻公路货运车辆服务（`idle_transport`）

按c_transport计量实际有动力停驻车辆h，每个剩余层使用相同模式的预留容量乘时间份额，不以零距离或成功货物作代理。

- 选定流：有动力停驻公路货运车辆服务
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：H_h/Q_h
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
| a_pool | 所有清单行 | 在结果出现前固定原物ID群体、同质配置、门店、事先定义的期间及全部受益方池h。Q_h为最终验收仍有效且完整合格的不同original_ID数量，每个原物最多计一次；验收撤销须修正原Q及其全部原始分子、去向及版本，单纯退款折扣或验收仍有效的隔离不改变Q。迟到退回、失败及零销售队列、闲置闭店时段和重复实际作业留在原池中。Q_h=0时保留无法归一化的原始记录，不转移给成功池。 |  |
| a_source | 所有清单行 | 对每个确切来源、事件和阶段，以R_x=activity_x*B_x/D_x恢复原始交换向量；若z_x为每一相同本征单位的强度且保留原D和版本，则使用activity_x*z_x。activity为标量，B为具有独立、有限正D的原始向量。保留已分配至最终所有者的实际原始数量；划分B_all=B_unassigned+sum_all_h B_exact_h，仅对B_unassigned应用尚未执行且有证据的分配层。先直接实测细分，再使用固定同量纲因果共享驱动量。存在正共享来源时，全部受益方驱动量须完整、有限且为正，包含失败和未使用的预留；仅直接来源或证实无共享的分支在计算前省略未定义比例。未知为不完整。供应商名称不同不能证明来源阶段不重叠。 | ghg-product |
| a_transport | loaded_transport; empty_transport; idle_transport | 每个实际货运及搬运阶段只分配一次至ORIGINAL_I、ASSET_SOURCE、PACKING_SOURCE、JOB_SOURCE或未包含的收货后RETAIL。每阶段按自身实际单位和本征B/D恢复；I遵循原物S/F/T/O，资产运输先进入原V再分配寿命，包装运输先进入原包装来源再按首次使用归属，实际作业运输先进入自身作业再执行一次所有者分配。只有未被包含的零售、逆向及废物运输使用独立运输卡。已包含阶段的本征记录仅用于核验，不能再次展开。保留来源、托运、事件及最终所有者的已执行分配层证据；已分至托运不等于已分至最终所有者。 原卷芯及外包末端运输的PACKING_SOURCE按c_packing保留独立实际末端本征活动B/D及原卷所有者履历，不能把末端阶段加入制造入场供给V_s。独立末端运输只展开一次，具有实际已分配标量及已执行层证据并保持相同原所有者Q版本；或保留确证已含的末端范围而不再次独立展开。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_class_configuration | retail | all inventory rows | 供应方身份、原配置及收货证据 | configuration_ID; configuration_source_ID; configuration_BOM_revision; actual_label; original_ID; configuration_parameters; actual_component_count; measured_mass_state; source_native_D; source_stage_ID; original_owner; pool_ID; Q_version | 准入前逐配置记录实际标签、完整供应方BOM及来源范围，核实原件收货、部件数量和包装状态。采集scope_parameters及参考限定信息要求的每项参数，核实而非复制目录案例。 | 实际声明尺寸/件数；适用时独立实测同状态kg；保留各来源原单位 | 每次原件收货及配置/来源/BOM修订 | 完整原批群，含失败/退回/持有原件及更正 | 实际准入专门店路线及其来源供应方 | 按configuration_ID及原来源分层，每原件只对账一次，保留失败/零产出层。不以标称替代实际质量，不跨不相容来源身份平均。 | 匹配批次/标签/BOM、独立测量、来源边界、原件ID及明确未解决缺口 |
| cp_goods | retail | failed_original; retail_service | 原始测量及匹配来源明细账 | original_ID; a_W_o; D_W_o; B_W_o; I_stage_activity; I_stage_B; I_stage_D; full_BOM; label_lot; S_o; F_o; T_o; O_o; final_acceptance; event_ID; event_class; event_time; physical_holder; parent_child_ID; K_open; received; customer_returns; internal_in; customer_handovers; supplier_returns; internal_out; condemned_on_site; confirmed_missing_on_site; entry_0to1; exit_1to0; condemned_last_child_on_site; confirmed_missing_last_child_on_site; observed_close; original_pool; version; actual_label_ID; lot_ID; lower_C; upper_C; actual_label_time_basis; storage_zone_configuration; actual_sensor_position; logger_serial; logger_firmware; reference_serial; reference_calibration_certificate; reference_response_bound; decision_budget_C; decision_budget_scientific_basis; declared_max_gap_s; qualification_protocol_frozen_time; qualification_source_request_ID; qualification_instrument_BOM; qualification_stage_native_extent; qualification_stage_B; qualification_stage_D; challenge_ID; heldout_trial_ID; challenge_command_time; challenge_command_temperature_C; challenge_ramp_or_step_state; challenge_regime_ID; challenge_spatial_position; raw_reference_temperature_C; raw_reference_time_s; raw_logger_temperature_C; raw_logger_time_s; T_raw_i; c_T_i; t_raw_i; reference_clock_pair_start; reference_clock_pair_end; clock_rate_ratio; clock_offset_s; clock_error_s; reset_segment_ID; reference_stable_criterion; reference_hold_criterion; observed_response_tail; physical_rate_bound_C_s; independent_physical_rate_envelope_proof; actual_interval_regime_evidence; response_lag_bound_s; calibration_error_C; reference_error_C; resolution_error_C; spatial_error_C; heldout_crossing_time_error_s; heldout_temperature_error_C; missed_crossing_flag; qualified_configuration_valid_start; qualified_configuration_valid_end; configured_sampling_interval_s; interval_start; interval_end; endpoint_sample_ID; gap_start; gap_end; actual_disposition; qualification_original_record_ID; qualification_source_original_record_ID; original_record_ID; branch_address; specialized_assortment; transaction_channel; consumer_purpose; original_label_image; actual_NDC; region; expiry_date; seal_status; carton_status; actual_caplet_count; actual_storage_criterion; criterion_time_basis; logger_ID; zone_ID; timestamp; temperature_C; configured_cadence_s; cadence_qualification; clock_check; excursion_disposition; calibration_ID; independent_stock_count_ID; goods_ledger_ID; configuration_g_ID; manufacturer_site; actual_region_registration_type; actual_region_registration_ID; label_revision; manufacturing_route; active_ingredient_identity; labelled_strength_mg; actual_release_specification; lot_release_evidence; actual_excipient_coating_recipe; actual_complete_pack_BOM; measured_caplet_mass_kg; measured_original_net_kg; measured_original_gross_kg; actual_background_source_version; configuration_evidence_status | 在供应商发运及门店收货时读取实际原物地区、批次和适用注册号标签及完整原包装和来源记录；期初期末独立清点实际父原物存在数，并在实际关口和时间记录每个唯一交接、子件、验收状态、样本及缺失事件。对全部储存时段按事先经响应确认的频次连续记录经校准的实际服务区域温度，记录确切缺口、时钟检查和实物标签判据及时间基准。保留实际偏离和签字处置，不按平均数判断合格。标签有效成分强度不能当成实际完整药品质量。执行c_goods和b_ambient，包括原始互斥责任及迟到修正履历。 c_temperature固定真实独立参考阶跃斜坡时钟阈值原始资格确认、物理运行包络证据及保守完整区间不确定性判定。保留全部挑战及留出数据、实际合格配置有效期及每个修正区间边界；缺失缺口或包络外数据为不完整，不准插值或平均温度替代。资格记录使用原qualification_source_request_ID，不重复采集或展开来源。 在资格视图中，original_record_ID=qualification_original_record_ID，并按c_temperature保留一一对应qualification_source_original_record_ID及来源请求关联。两协议只读取同一不可变底层原记录，通用商品事件ID另行区分，不新增第二次测量活动或分配。 每个configuration_g_ID准入前及供应商、批次、标签、配方、包装或来源修订时，检查其自身厂家场址、地区注册授权和当前批次放行规格原件。单活性标签强度与实测含量及完整片剂净毛质量分记；取得实际辅料包衣配方、完整包装BOM、实际制造及来源版本。仅实际地区使用NDC时才记录NDC，否则记录actual_region_registration_type及ID，不设美国或225片要求。保留实际证据状态、核验人及原始记录关联；配方、放行、来源范围或类别事实缺失则阻断准入，不借用Kenvue案例。只称量真实单独归属的测量样本原物，不得开封其后计为完整服务的原物。 | Item(s)原物事件计数；degC实际温度及绝对误差界；degC/s物理速率界；s样本时钟响应区间；无量纲clock_rate_ratio；各实际资格及原来源本征单位和B交换单位 | 每次收货、实际事件及状态修正；独立期初期末计数；连续按配置频次测温 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 供应商发运、门店收货储存货架结账及实际外部持有方 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_energy | retail | electricity | 原始测量及匹配来源明细账 | meter_ID; segment_ID; interval_start; interval_end; open_raw; close_raw; open_correction; close_correction; reset_before; reset_after; parent_contains_submeter; mean_raw_W; correction_W; delta_s; active_MJ; idle_MJ; facility_MJ; E_direct_h; target_reserved_device_s; all_reserved_device_s; target_served_floor_m2_s; all_served_floor_m2_s; stage_ID; calibration_ID; gap_ID; meter_replacement_ID; raw_register_unit; interval_coverage_proof; logger_ID; qualified_mean_interval; source_partition_proof | 在每个实际电路或入场电表按事件分段保留同表无复位的起终原寄存器及修正凭据；复位更换边界前后实际读数，不跨仪表相减。仅用独立校准且经确认的区间平均功率时间记录覆盖互斥缺口。c_energy计算前映射实际包含关系、直接细分及完整互斥的运行闲置和场所受益方预留。保留闭店、失败及闲置时段并核对母表分表来源总量。 | 寄存器kWh；平均W；s；MJ；设备容量*s；m2*s | 每个连续分段边界、复位更换和经确认记录区间 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 实际零售电路入场电表及独立界定的纳入服务 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_packing | packing | carton_source; receipt_source | 原始测量及匹配来源明细账 | source_ID; actual_native_extent_s; B_s; D_s; inbound_stage_ID; original_BOM; carton_ID; first_event_ID; first_event_state; prior_reserved_volume_time; all_prior_reserved_volume_time; roll_ID; before_net_kg; after_net_kg; job_ID; line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; original_source_kg; original_coordinate_ID; current_exclusive_portion_ID; cumulative_final_export_ID; confirmed_original_missing_kg; unused_stock; WIP_ID; owner_history; roll_length_m; roll_width_m; complete_roll_gross_raw_kg; complete_roll_gross_correction_kg; core_raw_kg; core_correction_kg; wrapper_raw_kg; wrapper_correction_kg; complete_roll_supply_BOM; component_manufacturing_source_ID; component_native_extent; component_B; component_D; complete_roll_inbound_stage_ID; net_paper_native_D_kg; core_material; wrapper_material; core_wrapper_portion_ID; core_wrapper_original_kg; core_wrapper_open_kg; core_wrapper_received_kg; core_wrapper_handover_kg; core_wrapper_dispatch_kg; core_wrapper_confirmed_missing_kg; core_wrapper_observed_close_kg; original_roll_owner_history; terminal_source_ID; original_owner_Q; replacement_delta; core_wrapper_transfer_in_kg; core_wrapper_transfer_out_kg; component_reference_state_proof; original_prefill_mass_record_ID; line_rectangle_m2_h; exclusive_blank_cut_m2_h; original_coordinate_feed_registration; feed_calibration_ID; preuse_loss_original_area_m2; target_prior_roll_storage_footprint_m2_s; all_prior_roll_storage_footprint_m2_s; exclusive_roll_purpose_proof; calibration_ID; before_gross_kg; before_tare_kg; after_gross_kg; after_tare_kg; paper_ledger_ID; stock_observed_open; stock_observed_close; actual_customer_handover; actual_discard_kg; confirmed_missing_kg; source_portion_ID; original_pool; version | 原始来源接收时识别实际完整运输箱及封合物料清单和独立完整来源本征记录，排除W已含药品包装。计数唯一整箱首次使用或损失并固定真实事前货物预留。使用经校准的秤称量每个实际纸卷及独立称量的纸芯外包，保留各打印作业前后净差及真实完整行、空白及裁切几何和涂层均匀证据。独立记录全部未用、已印、留存、交接、丢弃及缺失的来源状态，按c_packing替换状态转移而不重计制造。 核实完整原卷供给物料清单及独立纸净质量本征分母、各部件制造入场数量及排除。按c_packing测量实际芯外包材料及原始修正质量、各自独立库存物理去向及同一原卷所有者账；这里只允许纸板和聚乙烯状态或证实不存在。末端来源活动另行恢复并按原卷归属一次。原始roll_length_m和roll_width_m确定A0_s；修正完整毛重减实际修正芯及外包确定m0_s。 A0_s及m0_s由所列原始长度宽度及整卷卷芯外包原量修正字段推导，不是可独立替代的测量。原卷面积归属按c_packing由实际原坐标行、专属及共享面积映射计算，保留全部底层几何和所有者记录。 | Item(s)整箱；kg纸、卷芯及外包；m长度宽度；m2面积；m3*s预留；来源本征及交换单位 | 每次来源接收、首次事件、打印作业及状态转移；独立期初期末库存 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 收货拆箱、实际打印及库存和来源供应商关口 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_assets | capital | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; trolley_life; balance_life; weighing_bin_life | 原始测量及匹配来源明细账 | asset_ID; object_model; full_BOM; stage_ID; actual_native_extent_a_stage; B_a_stage; D_a_stage; native_unit; operational_exclusions; footprint_m2; clearance_m2; target_reserved_footprint_m2_s; physical_timeline_start_s; physical_timeline_end_s; L_a; expected_life_evidence; e_actual_a_h; all_history; original_Q; old_f; new_f; old_V; new_V; version; terminal_carrier_state; terminal_intake_kg; interval_ID; interval_start_s_i; interval_end_s_i; row_id; original_purpose_ID; reservation_ID; reservation_created_time; interval_mode; all_beneficiary_IDs; direct_only_proof; terminal_slot_ID; checkout_slot_s_h; target_original_issued_line_count; all_original_issued_line_count; checkout_idle_reservation_map; forwarding_bandwidth_bps_h; forwarding_reservation_configuration; forwarding_technical_capacity_bps; camera_position_ID; FOV_polygon_coordinates; FOV_geometry_calibration; camera_FOV_union_m2_s_h; nvr_capacity_reservation_ID; nvr_reserved_capacity_bytes_h; nvr_capacity_owner_map; light_served_polygon_coordinates; light_served_floor_union_m2_s_h; trolley_reserved_payload_kg_h; trolley_rated_payload_kg; trolley_actual_tare_kg; trolley_cargo_geometry_m3; trolley_mass_binding_proof; balance_slot_ID; balance_carrier_net_kg_h; balance_active_slot_s; balance_reserved_slot_s_h; bin_slot_ID; bin_carrier_net_kg_h; bin_occupancy_s; bin_reserved_slot_s_h; served_zone_union_m2_s_h; physical_timeline_coverage; reservation_absence_or_unknown_proof; original_pool; corrected_reference_clock_ID; physical_timeline_clock_uncertainty_s; source_record_ID; stage_quantity_evidence; footprint_measurement; direct_device_h; unused_reserved_device_h; purpose_change_ID; calibration_ID | 在购入安装及每次维修退役时检查实际完整对象型号物料清单和阶段本征来源。直接测量建筑货架及柜台的固定几何，并为实际预留加时间戳；每个实际设备时间线只测一次，记录完整并发容量或记录仪区域并集预留。独立确定同单位预计寿命，c_asset计算前保留全部所有者实际履历和每项来源修正，随后核实实际末端载体接收及完成证据。实际维护事件来源先以自身B/D恢复再组装；额定功率或采购日期不是使用或寿命证据。 c_asset_drivers固定实际POS时隙时钟及开立行映射、路由配置带宽预留、摄像机NVR原视场容量映射、实测灯具服务多边形、推车质量容量预留，以及实际秤和容器的运行载体及闲置时隙计量。独立检查原始使用前预留的建立时间戳和完整物理对象时间线闭合，不接受泛称容量字段或事后时刻表。 class_share_a_i_h和all_class_driver_sum_i是按原始逐受益方本类记录计算的别名，不是可独立采集的替代值；保存的历史e、f、V记录保留原始原量关联。 以实际interval_ID和asset_ID记录interval_start_s_i及interval_end_s_i，与唯一外层physical_timeline_start_s及end_s使用相同修正参考时钟。c_asset_drivers推导duration_i、device_h_i、interval_s及逐i份额，仅汇总device_h_i*class_share_a_i_h，并独立核验互斥完整区间对单一外层跨度闭合。这些别名不是另采持续时间，也不能用于重复外层时间线。 | Item(s)实际完整对象；h设备e/L；m2*h建筑货架柜台e/L；s结账称量时隙；(bit/s)*s转发预留；m2*s视场区域照明；byte*s录像容量；kg*s推车及秤容器运行驱动；s秤容器闲置驱动；各实际阶段本征及交换单位 | 每次购入、事件区间、用途物料清单寿命修正及最终退役；保留完整全历史 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 本路线实际门店及每个实际对象阶段供应商和接收方 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_network | support | network_access | 原始测量及匹配来源明细账 | connection_ID; interval_start; interval_end; direct_connection_h; shared_connection_h; D_network; B_network; target_reserved_endpoint_connection_s; all_reserved_endpoint_connection_s; endpoint_ID; source_ID; excluded_local_stage_ID; owner_pool; version; contract_ID; actual_native_unit; interval_coverage_proof; direct_only_proof; calibration_ID | 读取实际连接会话起终时钟和签署的本征供应商来源范围单位D。匹配端点预留及含失败闲置的完整全受益方连接时间线；将本地CPE及能源排除与具名资本和公共设施来源核对，执行c_network，不能使用字节或销售代理。 | h物理连接；s端点预留；各供应商本征D及B交换单位 | 每个原连接区间及预留来源修正 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 门店端点及实际网络供应商来源边界 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_digital | support | payment_attempt; records_processing; security_capture; security_storage | 原始测量及匹配来源明细账 | attempt_ID; original_issued_line_ID; target_original_issued_line_count; all_original_issued_line_count; D_pay; B_pay; processing_stage_ID; executed_processing_h; target_reserved_processor_s; all_reserved_processor_s; frame_ID; capture_native_frame_extent; D_capture; B_capture; FOV_target_m2_s; FOV_all_m2_s; capture_owner_map; retained_bytes; retained_start; retained_end; D_storage; B_storage; reserved_idle_capacity_s; all_reserved_idle_capacity_s; source_ID; original_pool; version; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; original_Q; source_contract_ID; original_capture_time; data_deletion_time; actual_frame_bytes; processing_clock_correction; source_extent_conservation; correction_delta | 使用前保留唯一原授权及购物篮行，供应商处理阶段时钟容量、原始帧数及带时间戳的映射视场多边形，以及每帧保留字节和时间履历。按c_digital和c_job独立核对原本征供应商分母、执行非执行闲置来源数量、最终所有者专属及未分配划分和本地阶段排除。保留失败尝试、空存储和实际原始数据，不能仅使用下载的汇总发票。 | Item(s)原尝试行及帧；h实际执行处理；bytes及s；GB*h存储；m2*s视场；容量*s；来源特定本征及交换单位 | 每次原始尝试、实际阶段时钟单元、采集保留区间及修正 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 门店POS安防记录及实际数字供应商来源边界 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_services | support | cleaning_service; sanitary_service; label_qa; incident_service | 原始测量及匹配来源明细账 | source_ID; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; original_pool; original_Q; version; cleaning_reserved_m2; worked_m2; completed_m2; sanitary_person_ID; ingress_time; egress_time; disjoint_role_clock_cells; source_extent_conservation; actual_reserved_resource_evidence; tool_BOM; treatment_stage_proof; sample_original_ID; sample_fate_ID; absence_coverage; qualification_source_request_ID; qualification_instrument_BOM; qualification_stage_native_extent; qualification_stage_B; qualification_stage_D; qualification_original_record_ID; qualification_source_original_record_ID; original_record_ID | 在实际原预订请求或工作人员到场时，记录独立开立的本征活动及全所有者D、原用途和完整签署来源阶段。预订时测量清洁预留几何，实际作业和结果面积另记；观察卫生到访入离场和固定全用途角色时钟单元；即使无结果或无请求，也保留实际检查事故子尝试及全部实际消耗资源。按c_job核实工具、水、化学品、载体、运输范围及来源本征数量和确切本地排除；没有签署范围为不完整，不能虚构完整合同。 实际label_qa条件检查范围纳入c_temperature的日常独立参考、响应、时钟及空间资格确认资源。与cp_goods读取同一原qualification_source_request_ID和qualification_original_record_ID，不重复采集或分配；保留真实参考仪器物料清单本征活动及失败消耗阶段，本地记录仪用电仅按确切阶段证据排除。 在资格视图中，original_record_ID=qualification_original_record_ID，并按c_temperature保留一一对应qualification_source_original_record_ID及来源请求关联。两协议只读取同一不可变底层原记录，通用商品事件ID另行区分，不新增第二次测量活动或分配。 | m2原预留清洁表面；Item(s)原到访及请求；s时钟预留；各实际阶段本征及交换单位 | 每次原预订请求到访、实际阶段及迟到来源修正 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 实际门店表面卫生检查事故区及真实供应商和接收方 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_residual | residual | sealed_supplier_return; opened_supplier_return; medicine_carrier; paper_carrier; treat_medicine; partial_medicine; treat_paper; partial_paper | 原始测量及匹配来源明细账 | carrier_ID; portion_ID; consignment_ID; event_ID; return_ID; carrier_state; constituent_BOM; receiver_admission; dispatch_gross_kg; dispatch_external_holder_tare_kg; receiver_gross_kg; receiver_external_holder_tare_kg; direct_target_D_kg; source_portion_kg; all_source_portion_kg; unique_original_U_kg; completed_source_set; layer_completed_U_kg; all_layer_completed_U_kg; D_treatment; B_treatment; completion_stage_ID; partial_native_extent; partial_native_unit; partial_stage_B; partial_stage_D; partial_subdivision_proof; partial_stage_clock; exact_owner_proof; full_partial_exclusion; P_open; actual_condemned_kg; actual_returned_kg; independent_same_retained_state_change_kg; retained_portion_ID; start_net_kg; end_net_kg; start_time; end_time; no_event_proof; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; P_observed_close; supplier_return_count; opened_return_kg; original_pool; original_Q; version; gross_raw_kg; tare_raw_kg; gross_correction_kg; tare_correction_kg; state_start_gross_raw_kg; state_start_tare_raw_kg; state_start_gross_correction_kg; state_start_tare_correction_kg; state_end_gross_raw_kg; state_end_tare_raw_kg; state_end_gross_correction_kg; state_end_tare_correction_kg; original_roll_ID; core_wrapper_portion_ID; core_wrapper_original_kg; original_roll_owner_history; original_owner_Q; replacement_delta; source_ID; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; observed_zero_drift_kg; goods_ledger_ID; original_record_ID; scale_ID; scale_range_kg; calibration_ID; boundary_photo; source_record_ID; request_absence_proof; actual_owner_ID; correction_delta | 在各自关口独立称量每次实际发运及接收量，使用经校准的实际毛皮重及修正，保留同一物理载体、组分、状态和原始部分谱系。独立计数实际完整供应商退回及称量开封退回；实际供应商接受及来源责任另行确认。唯一原始处理前已完成部分及阶段证据与全部实际尝试及退回分开；按c_waste直接测量细分部分阶段资源和时钟，并按c_job保留无请求但实际消耗的资源。独立称量期初期末暂存库存及同一留存部分无事件的起终变化，不能从闭合反算变化或去向。共享时只读取同一goods_ledger_ID及original_record_ID的单过程视图，不重复采集来源。 | Item(s)完整原物退回及请求；kg载体接收原U库存及变化；s实际部分阶段时钟；真实阶段本征及交换单位 | 每次物理事件、独立接收完成阶段、状态变化及原履历修正 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 门店暂存库存发运、实际外部持有供应商及处理接收关口 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |
| cp_transport | transport | loaded_transport; empty_transport; idle_transport | 原始测量及匹配来源明细账 | trip_ID; segment_ID; source_ID; mode; loaded_payload_gross_kg; nontravelling_holder_tare_kg; vehicle_loaded_kg; matched_vehicle_tare_kg; noncargo_correction_kg; actual_distance_km; stationary_duration_s; payload_scope; excluded_travelling_objects; capacity_limit_kg; cargo_geometry_m3; actual_binding_unit; frozen_reservation_capacity; all_reservation_capacity; layer_target_loaded_payload_distance; layer_all_loaded_payload_distance; layer_target_empty_capacity_distance; layer_all_empty_capacity_distance; layer_target_idle_capacity_time; layer_all_idle_capacity_time; assigned_scope; actual_assigned_scalar; applied_layers; D_transport; B_transport; stage_owner; event_ID; original_pool; version; calibration_ID; odometer_start; odometer_end; GPS_route; driver_clock; source_extent_conservation; technical_capacity_proof; actual_cargo_geometry; original_Q | 实际装载时独立称量匹配的随行载荷配置及容器或车辆皮重，保留实际车辆容量文件和实测货舱几何，先证明约束容量，再固定完整因果预留。读取实际路线里程GPS及互斥有动力停驻时钟、本征供应商单位D和来源托运事件所有者证据。每个剩余层使用c_transport的固定模式份额，并执行a_transport阶段归属；保留空驶失败及人工阶段和确切已含排除。 | kg载荷；m3几何；km距离；s时钟；t*km载货；vehicle*km空驶；vehicle*h停驻；同模式驱动及本征B交换单位 | 每次行程分段、装载皮重、原预留及阶段来源修正 | 事先报告池及完整来源原物历史、闭店闲置失败时段及全部迟到修正 | 实际来源托运接收路线关口及独立供应商范围 | 每参考流 | 原始带时间戳记录、独立计数称量及来源对账、校准量程修正、覆盖及缺口证据、真实原合同和接收签据、全部版本及不确定性 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_goods | retail_service; failed_original | 对每个完整原物o，固定原始制造W_o=(a_W_o/D_W_o)*B_W_o及独立入场I_o=sum各自阶段activity*B/D，须有实际完整原盒、瓶、片剂及物料清单和同标签批次来源证据。使用互斥当前原始责任S_o+F_o+T_o+O_o=1：S为最终仍有效的合格服务；F为零售商负责的最终失败、丢弃或确认缺失；T为签字确认向具名其他系统继续转移同一原始来源责任；O为无论持有地点的未解决原始责任。物理地点独立记录。N_F_h=sum_o F_o；W_F_h=sum_o F_o*(W_o+I_o)。failed_original数量为N_F_h/Q_h并匹配逐原物原始向量，只有N_F_h>0时才可使用平均W_F_h/N_F_h；已证实N_F_h=0则省略该比例，未知不能省略。不得再以N_F_h乘W_F_h。GOODS可在RETAIL之外加一次sum S_o*(W_o+I_o)。同原物迟到修正替换历史归属、分子和Q。K为在场父原物存在数，仅在至少一个实际未丢弃商品子件仍在场时计入original_ID，与完整性及验收独立。K_pred=K_open+entry_0to1-exit_1to0-condemned_last_child_on_site-confirmed_missing_last_child_on_site。观察实际父原物状态变化：entry仅包含真实收货、顾客退回或内部入场造成从无到有；exit仅包含实际最后商品子件交给顾客、供应商或内部出场，不含另记的报废或缺失。累计实际移动另按唯一(original_ID,event_ID)计数，汇总时同一内部转移成对抵消。报废仅从当前实际在场的最后商品子件移除一次并转入暂存废物；已在外部的父原物不能再次报废出场，后续废物发运也不能再次移除商品。Observed_close-K_pred为带符号未解释盈亏，不能强行归零。开封破损子件保留原物谱系，不能构成完整合格服务；商品计数与独立废物kg不能互换。 | original_ID; a_W_o; D_W_o; B_W_o; I_stage_activity; I_stage_B; I_stage_D; full_BOM; label_lot; S_o; F_o; T_o; O_o; final_acceptance; event_ID; event_class; event_time; physical_holder; parent_child_ID; K_open; received; customer_returns; internal_in; customer_handovers; supplier_returns; internal_out; condemned_on_site; confirmed_missing_on_site; entry_0to1; exit_1to0; condemned_last_child_on_site; confirmed_missing_last_child_on_site; observed_close; original_pool; version | Q_h; N_F_h; W_F_h; K_pred; goods_residual |  |
| c_energy | electricity | 每个同表且无复位的连续分段k，原始kWh=(close_raw+close_correction)-(open_raw+open_correction)；汇总互斥分段，保留实际复位及更换前后边界，不跨不同电表相减。独立缺口记录仪使用sum[(mean_raw_W+correction_W)*delta_s]/1000000 MJ，平均功率必须为实际经确认的区间平均，不能用瞬时额定功率，也不能再次积分持续时间。寄存器kWh只乘3.6 MJ/kWh一次。只有独立证明真实包含关系且区间相符时才作总表减分表；互斥独立电表不得再次相减。先划分互斥的直接、设备运行、设备闲置和场所来源池，并与母来源完全对账。E_h=E_direct_h+sum_active E_s*target_reserved_device_s/all_reserved_device_s+sum_idle E_s*target_reserved_device_s/all_reserved_device_s+sum_facility E_s*target_served_floor_m2_s/all_served_floor_m2_s。驱动量包含失败、未用及闭店预留，保持同一实际来源范围；不得混加不同量纲驱动量，不得按额定功率或销售计数分配。正共享来源须有完整正分母；证明仅直接来源时省略比例。被完整服务背景包含的实际本地电路及来源阶段，须有确切证据并仅从该来源或本表中排除一次。 | meter_ID; segment_ID; interval_start; interval_end; open_raw; close_raw; open_correction; close_correction; reset_before; reset_after; parent_contains_submeter; mean_raw_W; correction_W; delta_s; active_MJ; idle_MJ; facility_MJ; E_direct_h; target_reserved_device_s; all_reserved_device_s; target_served_floor_m2_s; all_served_floor_m2_s; stage_ID; calibration_ID; gap_ID | E_h |  |
| c_packing | carton_source; receipt_source | 运输箱来源为实际完整运输箱，包括其实际封合、内衬及印刷，但仅在证实其未包含于原W时纳入；凭条来源为实际完整原热敏卷供给，按涂层纸净kg计量；只有纸净质量计量排除独立实测的实际卷芯及外包。恢复原始完整来源V_s=actual_native_extent_s*B_s/D_s，并加一次独立入场；不得以内容物kg作为完整箱的计数。运输箱首次使用或互斥的首次使用前损失，按实际事先预留的占用货容积乘时间在全部受益方间归属，使用前固定共享预留；每个整箱只在首次事件取得一次来源责任，后续复用不再次购买。热敏纸以经校准的毛重减独立称量的纸芯外包取得原卷净kg；每作业耗纸使用独立前后卷净重差，并与耗用长度宽度核验。共享作业按实际打印行矩形面积（包括失败行）及互斥的专属或共享空白裁切面积分配，全部互斥面积合为整次作业，且须确认涂层及单位面积质量均匀。独立测量原卷面积A0_s=roll_length_m*roll_width_m，并保留原坐标及部分ID和实测原卷净m0_s=(complete_roll_gross_raw_kg+complete_roll_gross_correction_kg)-(core_raw_kg+core_correction_kg)-(wrapper_raw_kg+wrapper_correction_kg)，带符号真值减指示值修正只施加一次，实际扣除部件须与该毛重对象一致。只有确认同一实际原来源单位面积质量及涂层均匀时，使用G_s_h=m0_s*attributed_original_area_s_h/A0_s；本路线要求实际原始均匀性及坐标资格确认，否则纸来源不完整，不允许未经确认的纸段替代分支。后续作业前后净kg只作独立物理核验，不再作为归属比例或湿度修正。原坐标谱系必须证明未用、在制品、最终交接、丢弃及缺失面积或纸段集合完整互斥；尺寸状态修正证据不可得即不完整，不能从闭合反推。原来源守恒为m0_s=sum_all_current_exclusive_original_portion_kg+sum_cumulative_final_original_exports_kg+confirmed_original_missing_kg-signed_unexplained_original_residual；状态转移替换旧状态，不重复加入用过再转移的中间状态。G_s_h为最终实际首次使用或使用前损失的原始来源kg；PAPER_h=sum G_s_h，CARTON_h=sum归属的首次事件整箱计数。包装原始展开向量为EXT_paper_h=sum_s (G_s_h/m0_s)*V_s及EXT_carton_h=sum_carton first_event_owner_fraction_h*V_carton，V_s及V_carton先按自身独立本征B/D恢复，再执行归属。制造及入场按相同来源归属各计一次。未用库存及转移继续携带未分配原始来源；已耗印刷在制品跨期携带原纸及实际打印用电的原所有者履历。当前实际发运或废物kg独立记录，不能用于修正制造量。 凭条来源为有证据的同一完整原纸卷供给，不是仅纸制造：V_s包含实际涂层纸、同一原纸板芯及聚乙烯外包制造，以及分别按本征量恢复的完整卷入场阶段，实际来源本征D以纸净kg计。若供应商B仅含纸，则先按真实部件制造及入场来源数量和B/D组装同一完整原卷后使用；这些是同一物理纸卷的来源阶段，不是重复新增前景输入。即使m0_s排除了芯及外包，实际原芯外包的毛皮重净kg及原卷ID仍是必采字段。无芯无外包须有完整不存在证据；非纸板芯或非聚乙烯外包在增补匹配方法卡前不适用本来源。纸芯外包及运输箱末端不再次购入制造。实际芯外包状态须独立闭合：期初加真实接收转移，减实际交接、发运丢弃及确认缺失，等于独立实测期末，保留带符号未解释残差。实际移除芯外包部分ID、实测原kg及原卷ID随paper_carrier流转，具有接收方对完整组分状态的签字认可，并分别测量D、R及唯一U。完整卷供给V_s排除末端运输及处理，末端仅在treat_paper或partial_paper计一次。芯外包末端资源运输原量及实际已完成U部分按同一原卷G_s_h/m0_s归属履历只分配一次；后续纸卷使用或修正时替换全部原所有者、池、Q和版本记录；尚未分配的来源明确保留，不能转给当前处置期销售。纸部分已分至原所有者时，凭实际范围证据跳过该所有者层。多个原卷或箱所有者共享一个完整载体时，只使用互斥原实测组分部分映射及c_waste剩余层，不能重复乘制造份额或复制完整载体。每个真实来源阶段及处理来源只计一次；供应商若已含末端阶段，必须有证据地将其从完整供给或独立末端来源中分离后再汇总，否则不完整。 core_wrapper_pred_kg=core_wrapper_open_kg+core_wrapper_received_kg+core_wrapper_transfer_in_kg-core_wrapper_handover_kg-core_wrapper_dispatch_kg-core_wrapper_transfer_out_kg-core_wrapper_confirmed_missing_kg；core_wrapper_residual_kg=core_wrapper_observed_close_kg-core_wrapper_pred_kg，正值为未解释增加，负值为未解释短缺。芯外包净质量须由可追溯同一原物预填充组装质量记录或证实部件状态未变的测量匹配同一原毛重参考状态，后期裸芯重量本身不能证明初始芯质量。缺少匹配来源证据即不完整，不使用目录皮重或抽样默认值。 定义signed_unexplained_original_residual=sum_all_current_exclusive_original_portion_kg+sum_cumulative_final_original_exports_kg+confirmed_original_missing_kg-m0_s，正值为原来源未解释增加，负值为未解释短缺；该值独立报告，不加入观测侧强行闭合。每个原打印作业的目标原坐标面积A_job_h=line_rectangle_m2_h+exclusive_blank_cut_m2_h+shared_blank_cut_m2*(line_rectangle_m2_h+exclusive_blank_cut_m2_h)/all_line_and_exclusive_area_m2。全部受益方分母为相同行和专属面积的完整实测和，包含失败的原始行矩形，只有实际存在共享空白裁切时才要求有限正值。证实专用作业直接分配其实际完整耗用原坐标面积并省略该比例。正共享耗用无完整正原用途面积分母即不完整，不能分给成功凭条。attributed_original_area_s_h汇总这些实际首次使用原坐标部分及互斥实测使用前损失原部分；共享使用前损失按损失前固定的同一原卷预留储存占地m2*s目标及全部映射分配，包含未用预留，证实原卷专用时直接归属其真实丢失原面积。这是一次原来源所有者映射，不能再乘当前废物质量份额。保留实际原卷坐标进纸配准校准及全受益方几何映射，均匀性尺寸进纸证据缺失仍为不完整。 | source_ID; actual_native_extent_s; B_s; D_s; inbound_stage_ID; original_BOM; carton_ID; first_event_ID; first_event_state; prior_reserved_volume_time; all_prior_reserved_volume_time; roll_ID; before_net_kg; after_net_kg; job_ID; line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; original_source_kg; A0_s; m0_s; attributed_original_area_s_h; original_coordinate_ID; current_exclusive_portion_ID; cumulative_final_export_ID; confirmed_original_missing_kg; signed_unexplained_original_residual; unused_stock; WIP_ID; owner_history; roll_length_m; roll_width_m; complete_roll_gross_raw_kg; complete_roll_gross_correction_kg; core_raw_kg; core_correction_kg; wrapper_raw_kg; wrapper_correction_kg; complete_roll_supply_BOM; component_manufacturing_source_ID; component_native_extent; component_B; component_D; complete_roll_inbound_stage_ID; net_paper_native_D_kg; core_material; wrapper_material; core_wrapper_portion_ID; core_wrapper_original_kg; core_wrapper_open_kg; core_wrapper_received_kg; core_wrapper_handover_kg; core_wrapper_dispatch_kg; core_wrapper_confirmed_missing_kg; core_wrapper_observed_close_kg; original_roll_owner_history; terminal_source_ID; original_owner_Q; replacement_delta; core_wrapper_transfer_in_kg; core_wrapper_transfer_out_kg; component_reference_state_proof; original_prefill_mass_record_ID; line_rectangle_m2_h; exclusive_blank_cut_m2_h; original_coordinate_feed_registration; feed_calibration_ID; preuse_loss_original_area_m2; target_prior_roll_storage_footprint_m2_s; all_prior_roll_storage_footprint_m2_s; exclusive_roll_purpose_proof | CARTON_h; PAPER_h; core_wrapper_pred_kg; core_wrapper_residual_kg; A0_s; m0_s; A_job_h; attributed_original_area_s_h; all_line_and_exclusive_area_m2; signed_unexplained_original_residual |  |
| c_asset | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; trolley_life; balance_life; weighing_bin_life | 每个a为恰好一个独立识别的实际完整物理对象、型号及物料清单，计数为1；卡片计量完整对象生命周期供给的分数，不是修理材料kg。V_a=sum_stage actual_native_extent_a_stage*B_a_stage/D_a_stage，涵盖同一对象的制造安装、独立入场、实际事件维护及匹配的末端载体处理，各阶段先使用自身单位和D恢复后，才汇总相同交换。须证明阶段及本征范围；本组装方法要求原始未分配的完整对象阶段，已由供应商分至所有者的阶段须先恢复有独立证据的完整原始来源，否则不完整。本地运行用电排除于V_a之外，保留在electricity；已含维护用水、能源、运输及处理在其他位置排除。建筑包含完整结构及固定装置，实际照明单列，货架、柜台、POS、路由器、摄像机、NVR、记录仪、秤、称量桶及推车单列并排除于建筑来源。固定建筑占地m2、货架含专属操作净空的实际投影占地m2、柜台实际占地m2，并使用相同完整几何范围的预计寿命m2*h。这些对象的e_a_h=target_reserved_footprint_m2_s/3600，单位m2*h，包含未用预留，L_a为相同几何的m2*h。其余每个物理设备的每个实际区间i均为duration_i=interval_end_s_i-interval_start_s_i及device_h_i=duration_i/3600；interval_s恰为同一区间duration_i的派生别名，不能独立采集其他值替代。e_a_h=sum_i device_h_i*class_share_a_i_h。c_asset_drivers计算逐区间份额并固定各物理类别的专用共享闲置方法。必须满足实际duration_i为正、各区间互斥完整，且sum_i duration_i=physical_timeline_end_s-physical_timeline_start_s对应唯一原始对象外层时间线。外层起终点只代表该单一实测时钟跨度，不得作为每个区间内重复相乘的持续时间。保留实际interval_ID、asset_ID及共同修正参考时钟；缺口重叠或闭合未知均为不完整，不能变成额外或零小时。其L_a和e_a_h均为物理设备h，不能使用原驱动量单位。不得使用泛称容量或留待后续选择驱动量。运行中f_a_h=e_a_h/L_a；L_a为独立证据支持、与e同单位的预计总寿命，不能短于已观察履历。实际最终退役时，全部历史分配均替换为f_final_a_h=e_actual_a_h/sum_all_history_h e_actual_a_h，完整实际全历史分母必须为正。每次预计寿命、物料清单或来源修正，按原Q和版本用delta_a_h=f_new_a_h*V_new_a-f_old_a_h*V_old_a替换全部历史，不重启制造，也不把残余分给退役期销售。LIFE_row_h=sum_matching_a f_a_h。实际末端对象为V_a内接收方认可且实测的载体，不另加整机前景废物。资产、物料清单、寿命、暴露或阶段覆盖未知时不完整。 | asset_ID; object_model; full_BOM; stage_ID; actual_native_extent_a_stage; B_a_stage; D_a_stage; native_unit; operational_exclusions; footprint_m2; clearance_m2; target_reserved_footprint_m2_s; physical_timeline_start_s; physical_timeline_end_s; class_share_a_i_h; e_a_h; L_a; expected_life_evidence; e_actual_a_h; all_history; original_Q; old_f; new_f; old_V; new_V; version; terminal_carrier_state; terminal_intake_kg; interval_ID; interval_start_s_i; interval_end_s_i; device_h_i | LIFE_row_h; V_a; delta_a_h; e_a_h |  |
| c_network | network_access | 使用真实原始单一互联网接入连接区间h，具有独立原始本征连接小时D及实际供应商来源B，排除在此具名的本地路由器或CPE制造与用电。同一物理连接时间线只计一次，保留闲置及失败预留时段。NETWORK_h=sum direct_connection_h + sum_shared connection_h*target_reserved_endpoint_connection_s/all_reserved_endpoint_connection_s。原端点预留及全部受益方时钟映射在消耗资源前固定；数据字节、零售销售量或并发请求时长之和不能替代实际连接h。证实专用区间时省略共享比例；实际正共享区间须有完整正分母。远端供应商能源及资本保持纳入，除非确切证明阶段重叠；互联网接入不能暗含支付、行政或安防服务。 | connection_ID; interval_start; interval_end; direct_connection_h; shared_connection_h; D_network; B_network; target_reserved_endpoint_connection_s; all_reserved_endpoint_connection_s; endpoint_ID; source_ID; excluded_local_stage_ID; owner_pool; version | NETWORK_h |  |
| c_digital | payment_attempt; records_processing; security_capture; security_storage | 支付按实际唯一原始授权尝试计数，包含失败及中止尝试；在资源发生前按授权用途固定实际开立的购物篮行ID及其数量：目标尝试份额=target_original_issued_line_count/all_original_issued_line_count，不复制行，也不用后续执行份额。D_pay独立计数全部直接所有者和共享来源的所有原始尝试。行政记录使用实际供应商执行处理h；固定的逐阶段共享分配依据独立观察的处理器容量预留秒数，不能使用人员生理负担，也不能将任务数与h混加。安防采集计数实际唯一原始帧，每份采集来源的本征帧活动量、B/D独立，采集时固定实际互斥视场地面m2乘时间的全受益方映射并永久保持。存储另按每份采集实际保留bytes*seconds/1000000000/3600=GB*h计量，使用十进制GB；GiB=1073741824 bytes。共享存储按同范围全部受益方GB*h分配，具有自身独立原始本征D及B。空存储或采集来源仍实际消耗闲置资源时，保留独立实测的预留物理容量乘时间分子，不能使用零字节比例。每项服务来源按c_job划分实际执行与实际消耗的非执行资源，以及最终所有者专属阶段与未分配阶段；活动标量不能作为已展开环境向量。原采集生产不得因后续存储时长重新分配。 | attempt_ID; original_issued_line_ID; target_original_issued_line_count; all_original_issued_line_count; D_pay; B_pay; processing_stage_ID; executed_processing_h; target_reserved_processor_s; all_reserved_processor_s; frame_ID; capture_native_frame_extent; D_capture; B_capture; FOV_target_m2_s; FOV_all_m2_s; capture_owner_map; retained_bytes; retained_start; retained_end; D_storage; B_storage; reserved_idle_capacity_s; all_reserved_idle_capacity_s; source_ID; original_pool; version | PAY_h; ADMIN_h; CAPTURE_h; STORAGE_h |  |
| c_job | payment_attempt; records_processing; security_capture; security_storage; cleaning_service; sanitary_service; label_qa; incident_service; partial_medicine; partial_paper | 真实有界服务来源保持独立证明的完整原始本征D，涵盖全部直接所有者及共享来源。清洁本征单位为预订时固定的正原合同预留表面m2，不是成功清洁面积；实际预订、准备、出行、失败及中止阶段均保留，实际作业和完成面积另作核验。卫生本征单位为一位实际工作人员从入场至离场的一次原始到访，使用前固定；在分配前固定完整互斥时钟单元及全部用途的角色预留时间，包括失败和未用作业。检查及事故本征单位为首次申请或资源预留中较早时点实际开立的一份原始请求，不是后续成功、交样或子尝试；联合请求不能按样本或载体复制。每个本征来源u的目标标量q_u_h=actual_direct_activity_u_h+sum_shared actual_native_activity_u*fixed_matching_target_driver/all_matching_driver，D_u保持独立覆盖所有所有者。支付驱动量为原始开立行，行政为实际处理器预留秒数，采集为原视场m2*s，存储为实际GB*h，清洁为原预留m2，卫生为原互斥全用途角色预留秒数，检查、事故及部分处理请求为事前因果搬运容量预留秒数。证明仅直接来源或无共享时省略比例。环境展开为R_u_h=sum_exact_owner actual_raw_stage_h + sum_unassigned_stage(actual_stage_native_activity*B_stage/D_stage)*remaining_same_stage_owner_share。实际执行处理以及实际消耗的非执行或开立请求前资源具有各自真实阶段活动量，不因零成功、零执行或零请求而删除。确无开立请求的直接本征资源分支使用实际来源本征活动量、B/D及固定同阶段剩余驱动量进入EXT_direct_h，不虚构请求，也不计算count0/D0。已分至最终所有者的实际阶段原量跳过已执行的分配层；证明原来源和活动范围的B_all=B_unassigned+sum_all_h B_exact_h。本征卡片标量q/D不能再次展开最终所有者专属或零请求直接本征资源。服务完整来源仅按其签署原始边界涵盖实际远端或供应商工具、水、化学品、能源、运输及处理；本地具名资产和公共设施阶段须以确切ID排除，不能假设。实际包含的运输、处理及资产子来源先遵循自身物理方法和本征D，再分配作业所有者；不得用通用处理时间替代。 | source_ID; original_native_D; source_native_unit; all_owner_original_native_activity; actual_direct_activity_u_h; actual_native_activity_u; fixed_matching_target_driver; all_matching_driver; actual_stage_native_activity; B_stage; D_stage; actual_raw_stage_h; assigned_scope; applied_layers; B_unassigned; B_exact_h; native_q; issued_request_ID; request_time; reservation_time; request_issued_flag; signed_contract; complete_stage_BOM; performed_extent; consumed_nonprocessing_extent; direct_native_extent; original_pool; original_Q; version | R_u_h; q_u_h; EXT_direct_h |  |
| c_transport | loaded_transport; empty_transport; idle_transport | 逐原始车辆行程计量互斥的载货、空驶及有动力停驻分段。载货标量tkm=实际匹配的loaded payload_kg/1000*actual_distance_km；称量实际全部随车对象并独立扣除不随车称量容器皮重，或使用装载车重减相同运行配置皮重并独立测量非货物状态修正。将实测载荷分解核验为匹配供应商本征载荷与互斥排除的随车对象；排除对象继续保留自身来源责任。空驶标量vehiclekm=实际空驶距离，有动力停驻标量vehicleh=实际停驻duration_s/3600，不能以零tkm替代。出发前依据车辆技术限值和皮重或实测可用货舱几何及实际货物，证明实际约束为质量或体积；按同一约束单位固定全部实际因果预留，包括失败和未用预留。每一个尚未执行的来源、托运、事件、原用途所有者分配层都使用相同模式驱动量：载货为实际匹配载荷乘距离，空驶为固定预留约束容量乘空驶距离，停驻为固定预留约束容量乘停驻秒数。L_h、E_h_transport和H_h为实际完整来源模式标量仅乘剩余匹配比例的和，或保留有已执行层证据的实际已分配标量，不能仅省略因子而保留整个来源标量。独立本征供应商D/B保持匹配tkm、vehiclekm或vehicleh范围。正来源份额须有完整、正、同单位的全受益方分母；实际仅直接阶段省略比例。约束基准、空驶停驻供应商覆盖或阶段所有者映射未知时不完整。保留失败行程、退回及其实际本征阶段的真实人工搬运，不虚构卡车移动。 | trip_ID; segment_ID; source_ID; mode; loaded_payload_gross_kg; nontravelling_holder_tare_kg; vehicle_loaded_kg; matched_vehicle_tare_kg; noncargo_correction_kg; actual_distance_km; stationary_duration_s; payload_scope; excluded_travelling_objects; capacity_limit_kg; cargo_geometry_m3; actual_binding_unit; frozen_reservation_capacity; all_reservation_capacity; layer_target_loaded_payload_distance; layer_all_loaded_payload_distance; layer_target_empty_capacity_distance; layer_all_empty_capacity_distance; layer_target_idle_capacity_time; layer_all_idle_capacity_time; assigned_scope; actual_assigned_scalar; applied_layers; D_transport; B_transport; stage_owner; event_ID; original_pool; version | L_h; E_h_transport; H_h |  |
| c_waste | sealed_supplier_return; opened_supplier_return; medicine_carrier; paper_carrier; treat_medicine; treat_paper; partial_medicine; partial_paper | 按唯一载体、部分、托运、事件及退回ID和状态，每次实际外部交接只计一次。在每个发运接收及状态端点，net_kg=(gross_raw_kg+gross_correction_kg)-(tare_raw_kg+tare_correction_kg)；带符号修正为独立可追溯的真值减指示值修正，只包含一次适用零点漂移，因此记录的零点漂移观察仅作核验，不再次扣除。D=经校准发运毛重减实际不随行外称量容器皮重；R为接收方独立测量的匹配处理前接收净kg；U为在匹配完整载体来源中实际完全处理的唯一原始处理前接收部分，不能用发运量、仅接收量、未完成部分或湿处理后产出质量代替。完整直接D不再扣减库存；目标D优先使用实际实测细分，否则按同状态来源部分kg/全部部分kg一次分配，保持实际已分配范围。在每个剩余完整处理共享层，均按已完成原始U kg/同一已完成来源集合总U kg分配，不能把未完成部分纳入分母或再乘一次目标份额。处理输入为U_h/Q_h并匹配独立来源B/D；载体输出只记录交接，不另加处理或避免生产信用。部分、失败及拒收搬运保留c_job的实际原始请求计数，以及直接实测并分至确切来源、部分及用途所有者的阶段本征资源活动量；本路线要求对这些部分资源阶段进行独立物理细分、分表和时间记录，不能使用未测共享池或留待后续选择质量时间驱动量。不能证明细分则部分来源不完整。无开立请求的实际资源按c_job进入EXT_direct_h，不虚构计数；请求数为零不能删去实际执行、接收前及非执行消耗。完整U与部分来源、事件及阶段集合互斥；后续完全处理时替换原池、Q和版本下的早期所有者及原始向量。暂存废物平衡P_pred=P_open+actual_condemned_kg+actual_returned_kg+independent_same_retained_state_change_kg-actual_dispatch_kg-actual_sample_exit_kg-confirmed_missing_kg。状态变化kg要求独立测量同一留存部分的起终净重及时间和无事件证据，不能由闭合反算，也不能假定为排放。P_observed_close-P_pred为带符号的未解释盈亏。实际退回载体kg与状态修订分开；供应商责任转移须有c_goods的T证据。 paper_carrier、treat_paper和partial_paper所允许的完整混合载体仅为实际涂层纸、纸板及聚乙烯薄膜，包括经核实的原纸板芯和聚乙烯外包，并具有实际组分状态的签字认可。未知或其他非纸外包不能藏在纸的名称下。先按c_packing保留原卷芯外包部分及原所有者Q版本关联，再应用剩余c_waste份额；已分配部分保持实际已分配kg，只跳过已执行层。 | carrier_ID; portion_ID; consignment_ID; event_ID; return_ID; carrier_state; constituent_BOM; receiver_admission; dispatch_gross_kg; dispatch_external_holder_tare_kg; receiver_gross_kg; receiver_external_holder_tare_kg; direct_target_D_kg; source_portion_kg; all_source_portion_kg; unique_original_U_kg; completed_source_set; layer_completed_U_kg; all_layer_completed_U_kg; D_treatment; B_treatment; completion_stage_ID; partial_native_extent; partial_native_unit; partial_stage_B; partial_stage_D; partial_subdivision_proof; partial_stage_clock; exact_owner_proof; full_partial_exclusion; P_open; actual_condemned_kg; actual_returned_kg; independent_same_retained_state_change_kg; retained_portion_ID; start_net_kg; end_net_kg; start_time; end_time; no_event_proof; actual_dispatch_kg; actual_sample_exit_kg; confirmed_missing_kg; P_observed_close; supplier_return_count; opened_return_kg; original_pool; original_Q; version; gross_raw_kg; tare_raw_kg; gross_correction_kg; tare_correction_kg; state_start_gross_raw_kg; state_start_tare_raw_kg; state_start_gross_correction_kg; state_start_tare_correction_kg; state_end_gross_raw_kg; state_end_tare_raw_kg; state_end_gross_correction_kg; state_end_tare_correction_kg; original_roll_ID; core_wrapper_portion_ID; core_wrapper_original_kg; original_roll_owner_history; original_owner_Q; replacement_delta | D_medicine_h; D_paper_h; U_medicine_h; U_paper_h; N_sealed_return_h; M_opened_return_h; PARTIAL_medicine_h; PARTIAL_paper_h; P_pred; waste_residual |  |
| c_complete | 所有清单行 | 对每个相同交换、属性和单位x，完整结果为RETAIL_h_x=(CORE_h_x+sum互斥EXT_h_x)/Q_h，其中CORE保留W_F_h及实际分配E_h，EXT按原始本征B/D恢复包装、资产、网络及数字和作业、运输、完整处理以及实际零请求或直接本征部分处理资源。本征标量卡是活动关联，不得在其展开结果之外再加一份环境负担。CORE与EXT之间保持确切来源、事件、阶段、活动范围、所有者和版本去重，保留独立原D和新旧Q；归一化外部z须先恢复原始实际活动范围再汇总，不能将kg与MJ或归一化值与原分子相加。完整原始来源责任不能从当前废物质量反推。Q及每个实际求值的本征D/L须有限且为正；证实缺席的未用比例须在求值前省略，数量、身份、覆盖或去向未知仍为不完整。不得虚构因子、默认区间或自动信用。 通用Inputs中的native_activity、B_provider及D_provider为对应协议已采同一实际来源阶段活动B/D的别名：商品a_W_o/B_W_o/D_W_o或I_stage_activity/B/D、包装actual_native_extent_s/B_s/D_s、资产actual_native_extent_a_stage/B_a_stage/D_a_stage，以及网络数字作业运输处理自身原生字段。它们不是新独立测量或共同数值分母。property和unit为原向量实际交换属性单位元数据，每次汇总保留。CORE_h_x恰为互斥W_F_h及已归属E_h交换分量，EXT_h_x及EXT_direct_h为上述确定的互斥还原来源交换分量。old_version及new_version为留存的旧及替换来源责任Q记录版本，不是第二次活动。 | CORE_h_x; W_F_h; E_h; EXT_h_x; EXT_direct_h; native_activity; B_provider; D_provider; property; unit; source_ID; event_ID; stage_ID; original_pool; original_Q; Q_h; old_version; new_version | RETAIL_h_x |  |
| c_symbols | 所有清单行 | 每个资产卡r的LIFE_r_h=sum按c_asset确定的实际匹配同型号对象f_a_h。c_job的实际标量别名为PAY_h=q_payment_h；ADMIN_h=q_admin_h；CAPTURE_h=q_capture_h；STORAGE_h=q_storage_h；CLEAN_h=q_cleaning_h；SAN_h=q_sanitary_h；QA_h=q_label_qa_h；INCIDENT_h=q_incident_h；PARTIAL_medicine_h=q_partial_medicine_h；PARTIAL_paper_h=q_partial_paper_h。每个u为真实本征服务类型，严格使用c_job、c_digital和c_network固定的驱动量及单位，不能任意选择。带索引的方法符号在两种语言中保持完全相同拼写。 | f_a_h; q_u_h | LIFE_r_h; PAY_h; ADMIN_h; CAPTURE_h; STORAGE_h; CLEAN_h; SAN_h; QA_h; INCIDENT_h; PARTIAL_medicine_h; PARTIAL_paper_h |  |
| c_asset_drivers | premises_life; rack_life; counter_life; pos_life; router_life; camera_life; nvr_life; logger_life; light_life; trolley_life; balance_life; weighing_bin_life | 建立独立计时的单一物理对象时间线，包含通电或断电可用、运行、闲置、失败及未用预留、维护和全部实际受益方。互斥区间之和须等于实测经过秒数；离场或不可用区间保留其实际具名用途，不能因无销售而消失。实际仅供单一受益方的对象区间，依据文件使该方class_share_a_i_h=1、其他方为0，不计算共享比例。共享区间按固定的本类分子除以完整同单位全部受益方总量，包含未用及失败预留；映射未知或正共享区间无正分母即不完整，不能置零或改按成功销售。设备实例集和原用途版本互斥。建筑、货架和柜台使用c_asset已固定的实测几何及target_reserved_footprint_m2_s。POS及凭条打印一体设备的驱动量checkout_slot_s_h为实际单终端结账时隙秒数，具有唯一terminal_slot_ID、起终时间和使用前原用途预留。仅对共享购物篮时隙，按固定的target_original_issued_line_count/all_original_issued_line_count细分同一个时隙，保留失败及中止的实际开立行；不复制行或完整时隙。闲置未用时隙采用原始使用前签署的结账可用时隙预留映射，不能依后续销售分配。路由及CPE的驱动量forwarding_reserved_bps_s_h=sum实际配置预留的forwarding_bandwidth_bps_h*interval_s，来自真实路由QoS路径预留配置及时间戳；预留覆盖全部转发容量受益方及技术吞吐量，保留闲置零字节预留，不能把同一链路预留复制给每个用途。摄像机驱动量camera_FOV_union_m2_s_h为根据实际位置及校准几何测量的原视场地面用途多边形互斥并集面积乘时间，包含不变的闲置监控预留；重叠多边形先合并一次再划分受益方。NVR驱动量nvr_reserved_bytes_s_h=sum实际独立开立的录像存储预留容量bytes*interval_s，包括空的及失败预留卷；容量预留时按原互斥视场映射固定摄像机采集用途归属，后续保留字节或回放不能重新分配原容量历史。灯具驱动量light_served_floor_union_m2_s_h使用实测实际服务地面多边形及其使用前互斥受益用途预留时钟；照明多边形重叠先合并一次，保留闭店及闲置照明预留，不能按额定瓦数或给每个SKU复制整块地面。推车驱动量trolley_reserved_payload_kg_s_h为移动前真实签署的预留货物kg乘实测推车区间秒数，载货、空车、闲置及失败期间均保留；独立核实额定允许载荷、皮重及实际货物几何和物理适用性。本共享推车方法只允许有证据的质量约束预留制度，否则须为证实专用，或本路线不完整并待明确新方法，不能留给建模者改选体积。秤分开实际单秤盘运行称量时隙与闲置未用可用时隙。运行驱动量balance_carrier_kg_s_h为按原用途归属的实测实际载体净kg乘实测时隙秒数；混合载体按独立实测的同状态原始组成部分只划分一次，不能给每个所有者复制完整时隙。闲置驱动量balance_reserved_slot_s_h为使用前签署的称量可用时隙预留秒数，保留失败未用请求。外称量容器使用自身独立实际时间线：运行bin_carrier_kg_s_h为实际独立称量的原载体部分乘实际容器占用秒数；闲置bin_reserved_slot_s_h为使用前签署的容器可用时隙预留秒数。秤盘与容器是不同物理对象，各自专用共享闲置区间必须完整闭合。温度记录仪驱动量served_zone_union_m2_s_h为实际映射且互斥的服务区域地面用途并集乘时间，包含闲置预留；一体通道和探头不能各自乘完整物理设备h。按互斥运行闲置模式分别求class_share_a_i_h，随后只汇总已归属的物理设备h，不能把不同驱动单位相加。所有使用前预留均须为有完整原用途证据及时间戳的真实运行预留，事后为方便而编制的时刻表无效。 每个实际共享区间及模式定义all_class_driver_sum_i=sum_all_beneficiaries fixed_same_unit_class_driver，class_share_a_i_h=fixed_same_unit_class_driver_h/all_class_driver_sum_i。同一购物篮时隙细分只在结账驱动量内做一次。all_class_driver_sum_i及class_share_a_i_h是派生别名，不是独立原字段。 在asset_ID内按i索引全部实际区间记录。计算duration_i=interval_end_s_i-interval_start_s_i、device_h_i=duration_i/3600及interval_s=duration_i。所有含interval_s的带宽字节视场照明推车容器驱动量均使用这一逐i持续时间；运行时隙及占用秒数须为i内部实际互斥子区间，不能用外层完整时间线。all_class_driver_sum_i及class_share_a_i_h属于完全相同的i、模式和其完整实际受益方集。以实际修正参考时钟及不确定性和完整观测边界链接核对timeline_residual_s=sum_i duration_i-(physical_timeline_end_s-physical_timeline_start_s)，按真实来源记录报告残差缺口及重叠，不能扩展或填补。任何区间都不得再取得整段外层物理时间线。 | asset_ID; row_id; original_purpose_ID; reservation_ID; reservation_created_time; interval_start_s_i; interval_end_s_i; interval_mode; all_beneficiary_IDs; direct_only_proof; terminal_slot_ID; checkout_slot_s_h; target_original_issued_line_count; all_original_issued_line_count; checkout_idle_reservation_map; forwarding_bandwidth_bps_h; forwarding_reservation_configuration; forwarding_technical_capacity_bps; camera_position_ID; FOV_polygon_coordinates; FOV_geometry_calibration; camera_FOV_union_m2_s_h; nvr_capacity_reservation_ID; nvr_reserved_capacity_bytes_h; nvr_capacity_owner_map; light_served_polygon_coordinates; light_served_floor_union_m2_s_h; trolley_reserved_payload_kg_h; trolley_rated_payload_kg; trolley_actual_tare_kg; trolley_cargo_geometry_m3; trolley_mass_binding_proof; balance_slot_ID; balance_carrier_net_kg_h; balance_active_slot_s; balance_reserved_slot_s_h; bin_slot_ID; bin_carrier_net_kg_h; bin_occupancy_s; bin_reserved_slot_s_h; served_zone_union_m2_s_h; all_class_driver_sum_i; physical_timeline_coverage; reservation_absence_or_unknown_proof; original_pool; version; interval_ID; physical_timeline_start_s; physical_timeline_end_s; corrected_reference_clock_ID; physical_timeline_clock_uncertainty_s | class_share_a_i_h; all_class_driver_sum_i; duration_i; device_h_i; interval_s; timeline_residual_s |  |
| c_temperature | retail_service; logger_life; label_qa | 运行前固定实际批次标签的lower_C和upper_C及其实际时间基准、认可的储存区及包装配置、实际探头记录仪和参考仪器序列号位置固件，并事先确定具有科学依据的工程判定不确定性预算decision_budget_C。该预算不是标签容差或法律偏离许可。本PCR对合格验收采用每个区间均保守包含的判据，不授予标签未规定的超限持续时间或平均化许可。使用独立校准且可溯源、具有响应误差界的参考温度通道，不能由待检记录仪自作参考。保留全部原始参考及记录仪温度时间序列，以及独立指令施加的实际升温降温斜坡和阶跃挑战，跨越实际标签上下两个阈值，并覆盖稳态水平、最不利认可空间位置、开门占用及环境工况、起终时钟配对和真实复位。保留完整输入跨越及响应尾段，直至达到事先依据参考通道确定的稳态及保持判据；预留独立留出挑战试验，不能在相同数据上拟合又验证。校准带符号修正c_T_i为真值减指示值，T_i=T_raw_i+c_T_i，只施加一次。记录仪时间按t_i=clock_rate_ratio*t_raw_i+clock_offset_s修正，参数来自覆盖全部实际区间及每个复位分段的独立参考时钟配对，并有实际保守clock_error_s。依据独立物理或控制包络证据和参考挑战，为完整认可环境及空间运行包络确定具有独立依据、有限且为正的physical_rate_bound_C_s；单凭观察到的最大斜率不构成保证界。必须逐区间证明实际工况始终位于该包络；覆盖未知或发现包络外工况时，受影响区间无效。根据可溯源校准、响应及空间资格确认和独立阈值跨越恢复，取得保守response_lag_bound_s、calibration_error_C、reference_error_C、resolution_error_C及spatial_error_C；它们是覆盖实际仪器配置的绝对上界，不是无覆盖证明的拟合标准差。每个留出试验把两组修正时序映射至独立参考时间，测量升降阈值跨越时差及包含延迟尾段的完整温度误差，要求两者均在声明滞后、时钟及误差包络和判定预算内；漏检跨越、符号时钟不明或恢复失败则资格不完整。定义U_static_C=calibration_error_C+reference_error_C+resolution_error_C+spatial_error_C+physical_rate_bound_C_s*response_lag_bound_s。qualified_max_gap_s=min(declared_max_gap_s,(decision_budget_C-U_static_C)/physical_rate_bound_C_s-2*clock_error_s)，其值必须有限且为正，实际配置采样间隔不得大于它。所有数值界来自实际事先且具有科学依据的仪器配置资格确认，不能虚构法规值或默认频次。相邻修正实测样本i和j必须属于同一区域、配置和连续无复位分段，delta_s=t_j-t_i须为正且不大于qualified_max_gap_s。整个区间的保守界为[min(T_i,T_j)-U_static_C-physical_rate_bound_C_s*(delta_s+2*clock_error_s), max(T_i,T_j)+U_static_C+physical_rate_bound_C_s*(delta_s+2*clock_error_s)]。只有该完整区间界落在实际标签相容[lower_C,upper_C]内，有效资格、包络、时钟及校准证据覆盖该区间，并且收货至交接的每一储存时刻及端点均由连续合格区间覆盖时，才能认定储存合格。区间界跨越任一阈值即为未确定或不合格并待实际处置；单点或均值在区间内不能补救，也不虚构宽限时间。缺口、端点或复位边界缺失、资格过期、空间工况或不确定性未知均为不完整，不允许线性插值、外推、截断或以平均温度填补。实际不相容区间及未解决条件履历妨碍合格Q；验收撤销及原W/I去向修正遵循c_goods和a_pool。实际资格参考仪器及其消耗资源归入c_job的真实原始label_qa条件检查请求，具有完整真实仪器物料清单及本征范围，本地记录仪及用电阶段只排除一次。本文不声称已取得实际检查供应商；资格来源范围缺失仍为不完整。 qualification_original_record_ID为qualification_source_request_ID内唯一不可变底层资格原记录ID；qualification_source_original_record_ID为其实际来源系统原ID，两者一一映射保留在同一记录中。cp_goods和cp_services读取完全相同的qualification_original_record_ID及来源ID对。该资格视图的通用original_record_ID等于qualification_original_record_ID；无关商品事件的original_record_ID另有类型，不重新贴为资格记录。这里是同一测量来源记录的两个单过程视图，不是两次测量、本征活动或来源展开。 | actual_label_ID; lot_ID; lower_C; upper_C; actual_label_time_basis; storage_zone_configuration; actual_sensor_position; logger_serial; logger_firmware; reference_serial; reference_calibration_certificate; reference_response_bound; decision_budget_C; decision_budget_scientific_basis; declared_max_gap_s; qualification_protocol_frozen_time; qualification_source_request_ID; qualification_instrument_BOM; qualification_stage_native_extent; qualification_stage_B; qualification_stage_D; challenge_ID; heldout_trial_ID; challenge_command_time; challenge_command_temperature_C; challenge_ramp_or_step_state; challenge_regime_ID; challenge_spatial_position; raw_reference_temperature_C; raw_reference_time_s; raw_logger_temperature_C; raw_logger_time_s; T_raw_i; c_T_i; t_raw_i; reference_clock_pair_start; reference_clock_pair_end; clock_rate_ratio; clock_offset_s; clock_error_s; reset_segment_ID; reference_stable_criterion; reference_hold_criterion; observed_response_tail; physical_rate_bound_C_s; independent_physical_rate_envelope_proof; actual_interval_regime_evidence; response_lag_bound_s; calibration_error_C; reference_error_C; resolution_error_C; spatial_error_C; heldout_crossing_time_error_s; heldout_temperature_error_C; missed_crossing_flag; qualified_configuration_valid_start; qualified_configuration_valid_end; configured_sampling_interval_s; interval_start; interval_end; endpoint_sample_ID; gap_start; gap_end; actual_disposition; original_ID; original_pool; version; qualification_original_record_ID; qualification_source_original_record_ID; original_record_ID | U_static_C; qualified_max_gap_s; temperature_interval_lower_C; temperature_interval_upper_C; storage_interval_acceptance |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| q_identity | 所有清单行 | 使用前须以官方直读响应和匹配receipt及哈希绑定每个确切流对象、状态、类型、属性、单位及介质，否则明确保持未验证。历史公开观察不是新鲜实时核验。厂家名称及NDC/UNII不是天工UUID。未知现场数量、供应商及接收方依本文固定方法采集；缺失方法或未知来源范围不能留给后续决定。 | 官方原始响应、哈希、实物原始标签和实际匹配来源边界 |
| q_measurement | 所有清单行 | 使用可追溯计数及事件ID、独立校准的毛皮重秤、连续同表寄存器及经过确认的记录仪时钟频次。记录校准量程及修正、复位更换、时间戳、覆盖、缺口和不确定性；不得使用标称质量、片数乘标示活性含量换算整药品质量、按平均温度验收或由库存闭合反推。归一化前核实独立来源D、全部受益方驱动量和完整原始履历。 c_temperature的实际参考响应时钟物理包络资格确认及保守完整区间判定为必须，自报频次或拟合观察最大斜率不能证明覆盖。 | 校准凭据、原始明细账、独立对账和缺口不确定性登记 |
| q_range | 所有清单行 | 不采用定量经验区间。保留实际用电、损失、包装及处理的区间证据需求；拟定任何基准前采集实际相容观察及不确定性。标签规格只作身份及验收证据，不能作为已测生命周期清单、默认性能或合规区间。 | 来源适用性和未解决证据登记 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_reference | 所有清单行 | 认定任何合格Q前核对b_scope、b_ambient、c_goods和a_pool：单一实际完整配置及渠道、连续符合实物标签的储存条件、原装盒及内封完整和实际最终有效验收。财务变更、隔离、失败交接及原来源归属分开。所有卡的基准为reference_flow且共用一次最终Q。 |  |
| v_sources | 所有清单行 | 依据a_source、c_asset、c_job、c_transport、c_waste和c_complete核对每个实际标量、本征D/B、完整对象或服务及物料清单范围、固定完整同单位驱动量、已执行分配层和历史替换。完整U与部分资源、物理载体与原来源、本地阶段与供应商已含阶段保持互斥。未知或负的未解决残差须结合不确定性调查，不得截断、计信用或当作零。 |  |
| v_projection | 所有清单行 | 比较中英文实际解析卡、每项协议字段、原始及派生输入、公式、单位、条件、否定、边界和来源用途。所有强制义务进入支持的规则、协议或质量字段，并按正常流程重新生成structured。Schema、fingerprint和有限检查通过只证明完整性，不能作为科学或发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量专门店零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅适用于符合b_scope和b_ambient的实际配置且满足全部来源采集及完整条件 |
| excluded_use | 临床疗效、药品使用及使用后处置、拆零、冷链、其他渠道及全分类等价 |
| required_metadata | 全部必需限定信息；实际原标签池关口本征来源归属版本及确切排除 |
| required_quality_disclosure | 未验证流身份、缺失数据范围去向、储存缺口、不确定性及科学审核需求；不以零替代 |
| update_trigger | 配置标签渠道设备来源归属变化、寿命或迟到验收修正及新证据 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc | official_guidance | United Nations Statistics Division, CPC 3.0 subclass 62273, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62273 ; retrieved 2026-11-23 | 官方注释指向352药品组；只支持分类范围，不证明本文覆盖整个叶类。 |
| kenvue-caplets | handbook | Kenvue Brands LLC, TYLENOL Extra Strength Caplets, https://www.tylenol.com/products/headache-pain-relief/tylenol-extra-strength-caplets ; retrieved 2026-11-23 | 厂家产品规格中225片及每片对乙酰氨基酚500 mg、网页储存20–25 degC及原盒内封完整说明；网页提醒可能与实物包装不同，不能代替实际批次标签和现场记录，不采用用药指导或营销声明。 |
| kenvue-label | official_guidance | Kenvue submitted label in DailyMed, setid 103d109d-f520-409c-8da2-eb6b0fbec891, https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=103d109d-f520-409c-8da2-eb6b0fbec891 ; label updated 2026-07-22; retrieved 2026-11-23 | 包装表NDC 50580-937-15明确一盒一瓶225片；产品信息为对乙酰氨基酚薄膜包衣片及每片500 mg。其余包装和通用袋装提示不替代该实际原盒标签；NDC/UNII不是天工UUID，来源不是合规或现场清单批准。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), Chapter 9 printed page 63, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 实际阅读的细分及物理关系分配一般原则；本文具体驱动量公式是明确的PCR设计，不是该标准规定数值或认证，也不声明完整符合该标准。 |
