---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-toilet-soaps
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 原纸包无香植物油皂单块人工现金专门店零售

## 1. 范围与适用性

本候选方法覆盖完好原始纸包装内单块未使用完整无香皂化植物油卡斯蒂利亚盥洗皂，实体盥洗用品专门店面对面人工现金零售，适用受支持的route_gate及class_scope规则。品牌/型号、地区、标称/实际皂重、实际皂化油脂物种/原料配方及完整纸包/印刷/胶/包装BOM定义g。不设DrBronner/OBBA05/条码/5oz/140g/weight150门槛，不声称纯油或纯皂。排除香精/精油、合成洗涤/液体/补充/切分/裸售/试用/礼盒路线；保留原单块服务及现有人工现金无新增设备路线，实际水分/状态/批次验收及来源特定W/I须举证，不用标称质量或标签组成默认值。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-toilet-soaps |
| classification_refs | CPC 3.0 62275; narrower |
| covered_products | 完好原始纸包装内单块未使用完整无香皂化植物油卡斯蒂利亚盥洗皂，实体盥洗用品专门店面对面人工现金零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 香精精油/合成洗涤/液体/不同配方类、礼盒/裸售切分/补充/试用/开封再售/演示；网络邮购/综合店/批发配送/制造使用及不兼容人工路线 |
| representative_product | Dr. Bronner’s Unscented Pure-Castile Magic Bar Soap，厂家5 oz单块原纸包；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 成品收货→人工库存/陈列→现金交付→原责任失败/残余管理 |
| market_state | 未使用的完整皂块，位于完好的原始纸包内；实际批次和标签待现场核实，未声称已有门店符合 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一块原装纸包无香植物油皂的合格人工专门店零售服务 |
| 数量要求 | 1项合格服务，对应1个实际完整原装单块配置 |
| 性能要求 | 实际标签/批次和包装完整性、合格配置、面对面现金交付及最终有效验收均有证据 |
| 使用寿命或周期 | 原件收货至最终验收及责任解决；保留迟到修订和全期资源 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一块原装纸包无香植物油皂的合格人工专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 地区和实际SKU/批次; 实际成分与纸包BOM; 实际标称与实测质量及批次标签和单块配置; 实体专门店渠道证据; 人工现金路线; 起止gate及最终验收; 完整配置和物理子件状态; 事前固定原始池和期间; 全部原件S/F/T/O责任; 全期排除设施/服务证据; 完整来源和独立原生分母; 接收方准入及未解决身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 1项服务不是1kg皂；所有最终卡仅除同一Q一次，遵循accepted_q与once_q。 |
| mass_observation | receipt_paper; kraft_bag; collection_sack; soap_waste; sweepings_waste; paper_waste; board_waste | 质量 | kg | receipt_paper、kraft_bag、collection_sack仅用stock_first_use冻结原关口完整原件等效kg；废物外运/退回卡仅用对应实际事件gate的当前完整载体kg。各次均为实际毛重扣外部非对象皮重，不混用湿度/状态。厂家5 oz和图示140g仅标识配置，不当实测质量或互换默认值。 |
| activity_not_vector | freight_loaded; freight_empty; freight_idle; cash_deposit; sanitary_access; spill_response |  |  | 逐卡严格采用其已定义单一实际属性和单位：freight_loaded为运输活动/t*km，freight_empty为车辆距离/km，freight_idle为时间/h；cash_deposit、sanitary_access、spill_response为原始请求或卫生使用事件的物品数量/Item(s)。保持活动标量、供应商独立原生D和环境向量分开；不得将小时/质量当未定义Item(s)。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应商制造/原包装后，实际门店接收已识别成品原件的保管责任 |
| starting_condition_role | 增量人工专门店零售服务 |
| product_classification_scope | CPC3.0 62275的较窄原装无香皂单块人工现金路线 |
| recursive_input_rule | 不递归投入同一零售服务；失败商品W为具名原始商品背景而非零售服务，实际服务供应商来源须互斥 |
| upstream_dataset_requirement | 实际原件/材料/完整对象/服务的匹配状态、范围、原生单位及独立D；按original_background_owner、once_q固定责任 |
| disclosure | 申明实际门槛证据、现场来源缺口、未绑定UUID和不确定性；不宣称审批/全分类覆盖 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| route_gate | 全部清单卡 | 适用实际实体盥洗用品专门店面对面人工现金销售一块未使用原纸包无香皂化植物油卡斯蒂利亚盥洗皂。实际品牌/地区/批次、标称及实测质量、现行完整原料/油脂物种/来源、皂化路线和纸包/包装/BOM按g变化，须供应批次放行/现行标签和实际整原件测量。不设DrBronner/OBBA05/条码/5oz门槛；案例5oz/图片140g/网店weight150不得互作实测质量或完整配方。厂家网页仅证明销售商品，不证明分店库存、LCI、装量、合规或准入渠道，须全期交易/场所/供应证据。排除香精精油或合成洗涤/液体、礼盒/裸售切分补充/试用演示开封再售、网络邮购/综合店/批发配送/制造使用；同3532编码不证明等价，保留全部现有人工路线缺席和支持规则。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc3-62275; bronner-unscented-bar |
| class_scope | 所有清单行 | 可复用类别：完好原始纸包装内单块未使用完整无香皂化植物油卡斯蒂利亚盥洗皂，实体盥洗用品专门店面对面人工现金零售。品牌/型号、地区、标称/实际皂重、实际皂化油脂物种/原料配方及完整纸包/印刷/胶/包装BOM定义g。不设DrBronner/OBBA05/条码/5oz/140g/weight150门槛，不声称纯油或纯皂。排除香精/精油、合成洗涤/液体/补充/切分/裸售/试用/礼盒路线；保留原单块服务及现有人工现金无新增设备路线，实际水分/状态/批次验收及来源特定W/I须举证，不用标称质量或标签组成默认值。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc3-62275; bronner-unscented-bar; ghg-product-allocation |
| receiving_to_acceptance | retail; residual | 零售起点为零售商在实际收货点取得已识别成品原装包保管责任，位于供应商制造及原始包装之后；终点为面对面交付一块完整原纸包合格皂，且验收有效并有实际付款证据。其间的保管、检查、手工记录、陈列、拣取、现金对账、失败处理及零售商控制的残余物管理均纳入。Q按original_ID计数，每个原始单件最多一项最终有效合格服务；累计移动和重复尝试不等于Q。撤销验收即移除原服务，即使未退货；单纯退款不自动撤销验收。迟到退回必须归原池，并替换其分子、Q及去向历史。 |  |
| original_background_owner | failed_soap_original; freight_loaded; freight_empty; freight_idle | 每个实际原装包保持当前互斥的原始责任S/F/T/O：S为最终有效验收消费者服务；F为已确认因本零售目的消耗/丢失/弃置的原始件；T为有证据转交同一原始责任给具名继续核算系统；O为无论实物在哪里仍未解决的责任。隔离、开封退回及财务调整本身不能决定F。W为供应商发运端实际完整原件制造/包装向量，其供应商计数分母D_W独立；I为实际原件入场/初始转移，具有自己的原生活动及D_I。仅对F将W和I各选入RETAIL一次。S不属于增量RETAIL，只可在单独命名的GOODS系统加一次。T保留来源、接收者、版本和后续W/I责任；O使完整性不成立。责任修订不创造物理转移。入场二级纸箱的阶段须证明包含在W中，或用实际供应商组件向量分离并守恒；不得按任意质量比例拆环境向量。 |  |
| manual_support_scope | facility; assets; support | 人工库存行政及现金对账使用已列示并实测的纸、笔、场所和照明来源。条件性的银行现金存入原始请求只覆盖独立证实的外部银行处理及资源；现金金额本身不是环境交换。本路线不允许现场切皂、用皂/试用品、常规湿清洁、电动收银、打印、数字库存、网络、云行政或银行卡支付。必须覆盖所有直接、共享、房东、临时和备用服务区域及营业、停业、闲置、维护期间，证明上述服务和供热/制冷（含购热）、燃烧及冷媒设施均不存在；缺证则不完整，不得当零。现有人工路线的现金支持、卫生和湿污事故响应仍通过具名卡纳入。个人饮食、通勤及事前独立识别的LCA研究仪器不属于服务；若随后实际用于常规/混合零售，应自真实起点进入同源资产历史，不重启制造或按负荷追溯改标签。 |  |
| soap_and_carrier_states | residual; cp_stock; cp_residual | 原皂/包装身份、原始背景责任、当前实物子件/份额状态及完整载体kg分别记录。开封/破损包不得默认为完整售出；只有完整原纸包合格原件可计合格服务。不允许现场回收再制/补充装及退回开封皂再售。有未弃置子件实物留存时，母件存在库存计数持续，直至最后子件离开；该计数不等于完整配置Q。实际弃置在内部由商品转为暂存废物，随后外运仅移除暂存废物一次。外部保留的失败商品须有实际接收者、状态和持续来源责任，不得虚构为零售商废物。直接净外运kg已经扣除不随车计量容器，不等于原始皂kg。不得由库存残差推断皂蒸发、水分损失或环境化学组分。无法解释的质量/状态变化，须保持不完整，直至取得同一留存份额的独立端点观测。 |  |
| whole_waste_identity | soap_waste; sweepings_waste; paper_waste; board_waste; soap_returned; sweepings_returned; paper_returned; board_returned | 废物输出卡保留实际物理外运身份；其匹配管理请求或已证实内含的事故/卫生来源仅一次承担处理。不得在同一废物输出再自动附加处理背景。独立管理及运输数量排除已内含来源/阶段ID，同时保留实物载体QA；缺失归属则不完整。每个实际托运批为一个实测载体，记录组分、状态、包装及接收方准入。皂载体为已弃置无香固体皂及其实际附着/污染原纸包，不是纯皂，也不另排放其中油类。干式扫地物载体包含实际地面尘土及实际聚丙烯收集袋；排除另行分拣的皂/包装，不推定组分比例。洁净无涂层纸与瓦楞纸板分别记录。仅在真实签署的组分/状态准入、匹配处理及计量验证条件成立时，保留完整物理混合物；准入不存在/未知则不完整。改变状态的退回保留实际新谱系及准入，不另造原件制造负荷。 |  |
| candidate_completion | 全部清单卡 | 每个选定流保持为具体但未绑定的候选身份，直至实际官方直读记录及完好响应receipt证实UUID、状态、中英文名称、流类型、属性/单位和介质与本卡匹配。无UUID不等于数量零。定量使用前必须按本PCR固定方法完成实际来源获取、完整对象/服务范围、批次/BOM、背景向量/原生D、数量、接收者和适用证据；未知保持缺失并带不确定性。不同真实型号/材料/服务不得因同单位而合卡。本路线以外的实际资源必须另行审查路线，不得悄然扩界。不推定默认范围、名义标签质量或科学批准。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 人工收货保管及现金交付 | required | 实际发生纳入；完整证实不存在仅略该条件来源；未知则不完整 | 人工收货保管及现金交付 | 原始池，最终卡每Q |
| facility | 照明及干式地面维护 | required | 实际发生纳入；完整证实不存在仅略该条件来源；未知则不完整 | 照明及干式地面维护 | 原始池，最终卡每Q |
| assets | 物理对象寿命供给 | required | 实际发生纳入；完整证实不存在仅略该条件来源；未知则不完整 | 物理对象寿命供给 | 原始池，最终卡每Q |
| support | 现金、卫生及事故支持 | conditional | 实际发生纳入；完整证实不存在仅略该条件来源；未知则不完整 | 现金、卫生及事故支持 | 原始池，最终卡每Q |
| freight | 未内含的零售商责任运输 | conditional | 实际发生纳入；完整证实不存在仅略该条件来源；未知则不完整 | 未内含的零售商责任运输 | 原始池，最终卡每Q |
| residual | 实测残余载体及管理 | required | 实际发生纳入；完整证实不存在仅略该条件来源；未知则不完整 | 实测残余载体及管理 | 原始池，最终卡每Q |

### 过程：人工收货保管及现金交付 (`retail`)

#### 输入

##### 产品流

###### 原装厂家纸包无香植物油皂块 (`failed_soap_original`)

按failed_whole_source仅计F原件供应商配置制造来源；该Product输入不是实物入场库存台账，也不是皂废物载体。

- 选定流: 原装厂家纸包无香植物油皂块
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_stock`

###### 无涂层书写纸 (`receipt_paper`)

按stock_first_use在首次使用或互斥使用前损失时选取独立称量、冻结完整原纸ID的原收货关口等效无涂层书写纸kg。当前实物纸kg另作保管QA；不推定打印/喷墨流或名义定量。

- 选定流: 无涂层书写纸
- 流属性/单位: 质量 / kg
- 数量规则: q_receipt_paper_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_stock`

###### 完整无涂层牛皮纸手提袋 (`kraft_bag`)

条件性零售添加完整无涂层牛皮纸袋，含实际提手/胶BOM；数量按stock_first_use的冻结完整原袋ID计原收货关口等效kg。它不同于厂家皂纸包和当前湿载体kg；真正共享篮筐采用一个固定原目的映射。

- 选定流: 完整无涂层牛皮纸手提袋
- 流属性/单位: 质量 / kg
- 数量规则: q_kraft_bag_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_stock`

#### 输出

##### 产品流

###### 一块原装纸包无香植物油皂的合格人工专门店零售服务 (`retail_service`)

一块实际完整原纸包皂对应一项最终有效合格服务；Q遵循accepted_q和receiving_to_acceptance，不只是实物离店。

- 选定流: 一块原装纸包无香植物油皂的合格人工专门店零售服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_stock`

### 过程：照明及干式地面维护 (`facility`)

#### 输入

##### 产品流

###### 门店照明入场交流电 (`lighting_electricity`)

实际入场照明能量，与外部服务内含来源互斥；electricity_total固定电表与责任归属，含闲置/停业来源。流UUID未绑定，不推断供应商/电网/电压。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: E_h_MJ/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_facility`

###### 完整聚丙烯扫地物收集袋 (`collection_sack`)

实际完整聚丙烯收集袋：按stock_first_use由冻结原收集袋ID计原收货关口等效首次使用或互斥使用前损失kg。当前实物袋kg保留在实测扫集物载体内，不另作来源制造或处理内含袋生产负荷。

- 选定流: 完整聚丙烯扫地物收集袋
- 流属性/单位: 质量 / kg
- 数量规则: q_collection_sack_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_facility`

### 过程：物理对象寿命供给 (`assets`)

#### 输入

##### 产品流

###### 完整单层零售门店建筑 (`shop_building`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整单层零售门店建筑
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_shop_building_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整粉末涂层钢制货架单元 (`steel_shelf`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整粉末涂层钢制货架单元
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_steel_shelf_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整木制现金销售柜台 (`timber_counter`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整木制现金销售柜台
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_timber_counter_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整一体式LED灯具 (`led_luminaire`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整一体式LED灯具
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_led_luminaire_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整圆珠笔 (`ballpoint_pen`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整圆珠笔
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_ballpoint_pen_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整聚丙烯刷毛手持扫帚 (`hand_broom`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整聚丙烯刷毛手持扫帚
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_hand_broom_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整聚丙烯簸箕 (`dustpan`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整聚丙烯簸箕
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_dustpan_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整电池供电温湿度记录器 (`condition_logger`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。 其角色仅为实际温湿度样点环境观察，不推断未观测区间、缺口或连续标签符合性。

- 选定流: 完整电池供电温湿度记录器
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_condition_logger_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整电池供电台式衡器 (`stock_balance`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整电池供电台式衡器
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_stock_balance_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

###### 完整聚丙烯称量托盘 (`weighing_tray`)

按whole_asset_history及asset_quantity计实际单型号完整对象实例集合及自身完整寿命供给。核实实际型号/BOM、独立原生来源分母、互斥内含阶段、实测暴露量和全部历史替换；名称不等于实际购置证据。

- 选定流: 完整聚丙烯称量托盘
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_weighing_tray_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_assets`

### 过程：现金、卫生及事故支持 (`support`)

#### 输入

##### 产品流

###### 银行现金存入原始请求处理服务 (`cash_deposit`)

条件性实际发出银行存入请求，不是钞票或存款金额；native_service_requests固定原始请求范围、实际全部责任原生D及阶段，并排除外部来源中重复的现场人工行政。

- 选定流: 银行现金存入原始请求处理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_cash_deposit_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`

###### 卫生设施单次使用服务 (`sanitary_access`)

一个实际进入至离开卫生设施事件，使用固定事前冻结的现场停留目的窗口。实际完整用水、卫生耗材、能源、设施资本、清洁、废水/固体载体及处理仅一次归其服务向量，不虚构不存在，也不作另一地面清扫任务。

- 选定流: 卫生设施单次使用服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_sanitary_access_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`

###### 湿皂污事故响应原始请求服务 (`spill_response`)

条件性实际原始事故预留/请求，即使中止亦保留实际资源。按native_service_requests、transport_layers及treatment_stages，匹配真实皂/水/纸包状态、围控、清理材料/PPE、工具/资本、水、废水、运输及处理，采用唯一阶段ID。仅实际范围/原生参考/验证证明时，该候选服务才可视为完整合同；不假定供应商。响应来源排除皂原件F背景，后者保留在failed_soap_original。

- 选定流: 湿皂污事故响应原始请求服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_spill_response_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_support`

### 过程：未内含的零售商责任运输 (`freight`)

#### 输入

##### 产品流

###### 装载道路货运服务 (`freight_loaded`)

按transport_layers及freight_quantity仅计实际装载活动，区分原件F入场和独立零售事件。供应商实际载荷仅含证实随车对象集合。

- 选定流: 装载道路货运服务
- 流属性/单位: 运输活动 / t*km
- 数量规则: T_loaded_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_freight`

###### 道路货运车辆空驶服务 (`freight_empty`)

实际未内含空驶路段车辆距离；按transport_layers固定事前容量距离责任映射，不写零载荷tkm。

- 选定流: 道路货运车辆空驶服务
- 流属性/单位: 车辆距离 / km
- 数量规则: T_empty_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_freight`

###### 有动力原地怠速道路货运车辆占用服务 (`freight_idle`)

实际未内含有动力原地车辆小时，按transport_layers固定容量预留×时间映射分配。零距离不消除实际燃料/资源。

- 选定流: 有动力原地怠速道路货运车辆占用服务
- 流属性/单位: 时间 / h
- 数量规则: T_idle_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_freight`

### 过程：实测残余载体及管理 (`residual`)

#### 输入

##### 产品流

###### 含污染纸包的弃置无香固体皂载体原始请求管理服务 (`soap_management`)

针对同一载体类别的一个实际原始请求，须独立证实完整原生请求D、实际执行/失败/非执行阶段、准入、接收者及原生来源向量，并遵循native_service_requests及treatment_stages。不假定全处理或重复运输；合同范围未知则不完整。

- 选定流: 含污染纸包的弃置无香固体皂载体原始请求管理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_soap_management_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 聚丙烯收集袋装干式地面扫集物载体原始请求管理服务 (`sweepings_management`)

针对同一载体类别的一个实际原始请求，须独立证实完整原生请求D、实际执行/失败/非执行阶段、准入、接收者及原生来源向量，并遵循native_service_requests及treatment_stages。不假定全处理或重复运输；合同范围未知则不完整。

- 选定流: 聚丙烯收集袋装干式地面扫集物载体原始请求管理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_sweepings_management_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 分拣弃置洁净无涂层纸原始请求管理服务 (`paper_management`)

针对同一载体类别的一个实际原始请求，须独立证实完整原生请求D、实际执行/失败/非执行阶段、准入、接收者及原生来源向量，并遵循native_service_requests及treatment_stages。不假定全处理或重复运输；合同范围未知则不完整。

- 选定流: 分拣弃置洁净无涂层纸原始请求管理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_paper_management_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 分拣弃置瓦楞纸板原始请求管理服务 (`board_management`)

针对同一载体类别的一个实际原始请求，须独立证实完整原生请求D、实际执行/失败/非执行阶段、准入、接收者及原生来源向量，并遵循native_service_requests及treatment_stages。不假定全处理或重复运输；合同范围未知则不完整。

- 选定流: 分拣弃置瓦楞纸板原始请求管理服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: J_board_management_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

##### 废物流

###### 含污染纸包的弃置无香固体皂载体 (`soap_returned`)

按carrier_dispatch以唯一事件/份额ID计实际独立称量、同状态退回零售商保管的本载体。不得由财务/状态编辑推实物退回。真实累计退回移动各计一次，不再取得原制造或重复处理。

- 选定流: 含污染纸包的弃置无香固体皂载体
- 流属性/单位: 质量 / kg
- 数量规则: R_soap_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 聚丙烯收集袋装干式地面扫集物载体 (`sweepings_returned`)

按carrier_dispatch以唯一事件/份额ID计实际独立称量、同状态退回零售商保管的本载体。不得由财务/状态编辑推实物退回。真实累计退回移动各计一次，不再取得原制造或重复处理。

- 选定流: 聚丙烯收集袋装干式地面扫集物载体
- 流属性/单位: 质量 / kg
- 数量规则: R_sweepings_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 分拣弃置洁净无涂层纸 (`paper_returned`)

按carrier_dispatch以唯一事件/份额ID计实际独立称量、同状态退回零售商保管的本载体。不得由财务/状态编辑推实物退回。真实累计退回移动各计一次，不再取得原制造或重复处理。

- 选定流: 分拣弃置洁净无涂层纸
- 流属性/单位: 质量 / kg
- 数量规则: R_paper_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 分拣弃置瓦楞纸板 (`board_returned`)

按carrier_dispatch以唯一事件/份额ID计实际独立称量、同状态退回零售商保管的本载体。不得由财务/状态编辑推实物退回。真实累计退回移动各计一次，不再取得原制造或重复处理。

- 选定流: 分拣弃置瓦楞纸板
- 流属性/单位: 质量 / kg
- 数量规则: R_board_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

#### 输出

##### 废物流

###### 含污染纸包的弃置无香固体皂载体 (`soap_waste`)

按whole_waste_identity及carrier_dispatch计跨零售商外运gate的实际同状态完整载体。必须直接净称量，记录保管/去向及独立接收方处理前/完成gate；不重复内含组分排放或来源制造。

- 选定流: 含污染纸包的弃置无香固体皂载体
- 流属性/单位: 质量 / kg
- 数量规则: M_soap_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 聚丙烯收集袋装干式地面扫集物载体 (`sweepings_waste`)

按whole_waste_identity及carrier_dispatch计跨零售商外运gate的实际同状态完整载体。必须直接净称量，记录保管/去向及独立接收方处理前/完成gate；不重复内含组分排放或来源制造。

- 选定流: 聚丙烯收集袋装干式地面扫集物载体
- 流属性/单位: 质量 / kg
- 数量规则: M_sweepings_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 分拣弃置洁净无涂层纸 (`paper_waste`)

按whole_waste_identity及carrier_dispatch计跨零售商外运gate的实际同状态完整载体。必须直接净称量，记录保管/去向及独立接收方处理前/完成gate；不重复内含组分排放或来源制造。

- 选定流: 分拣弃置洁净无涂层纸
- 流属性/单位: 质量 / kg
- 数量规则: M_paper_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

###### 分拣弃置瓦楞纸板 (`board_waste`)

按whole_waste_identity及carrier_dispatch计跨零售商外运gate的实际同状态完整载体。必须直接净称量，记录保管/去向及独立接收方处理前/完成gate；不重复内含组分排放或来源制造。

- 选定流: 分拣弃置瓦楞纸板
- 流属性/单位: 质量 / kg
- 数量规则: M_board_h/Q
- 数值来源模式: 计算值 (`calculated_value`)
- 适用范围: 场址特定 (`site_specific`)
- 归一化基准: 每参考流
- 基准类型: 参考流 (`reference_flow`)
- 证据类型: 由采集计算 (`calculated_from_collection`)
- 采集协议: `cp_residual`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| once_q | 全部清单卡 | 在事前固定的同SKU/包装/场所/路线池采集未归一化原始记录，保留全部失败及零销量期间。先恢复各供应商原始来源向量V_s=native_actual_s*B_s/D_s（或经证实实际已展开并分配的原始数量），独立同单位D_s须有限且正；不得把原生活动标量当环境向量。不得混加来源单位。每个剩余责任层仅用一次，仅将相同交换/属性/单位的核心与互斥来源原始分子相加，再除Q一次。外部已归一化z_s须先乘其实际原分母D_s再同单位汇总。Q=0不可归一化；缺失不为零。已证实不存在的来源仅略去自身无定义共享比例，不得略去Q、实际使用的原生D或寿命L。 | ghg-product-allocation |
| source_subdivision | facility; support | 优先独立计量/直接物理细分。存在共享来源时，q_h=q_direct_h+q_shared*d_h/sum_allg(d_g)；保留原始全部受益方及闲置、失败、未使用预留。共享照明/设施来源的d_h固定为实测互斥预留服务水平地面面积m2乘期间h，全部区域/期间覆盖原来源。手工书写纸库存的d_h为原始任务事前实际预留用纸面积m2，不按后续销量。不得对q_direct_h或证实已归到同一最终责任方/池/版本的实际数量再次分配。守恒须恢复全部原来源；残差应调查，不得方便地改归。 | ghg-product-allocation |
| whole_asset_history | assets | 每个物理资产a为本卡单一已核实型号/BOM的一个实际完整对象，n_a=1，具有实际原制造供应商计数D_a；同对象实际安装/入场、维护替换/耗材/公用工程及终端资源先各按自身原生单位恢复，再形成完整V_a。排除已包含的服务阶段，证明远程/本地互斥并守恒组件向量；名义功率/重量/寿命不是实际活动。建筑e_a_h为互斥预留可用水平地面面积×时间；货架为预留外部水平占地×时间，不重复层板面积；柜台、灯具、笔、扫帚、簸箕、记录器、衡器及托盘均为一个物理对象时间线h，e_a_h=sum_interval(interval_h*driver_h/sum_allg(driver_g))。逐对象固定驱动量：柜台用实际事前发出目的篮筐行数；灯具用预留服务地面m2；笔用事前任务预留书写纸m2；扫帚/簸箕用事前每次清扫预留地面m2；记录器用互斥预留区域并集m2；衡器/托盘用事前请求实际预留称量任务数。证实仅有直接用途则取其实际时间，不算不存在比例；存在共享时分母须正、完整且同单位。不得把并行预留时长加作额外物理小时。记录器并行通道不得再加设备小时。预期L_a与e保持完全相同单位，且不小于累计观测暴露量。f_a_h=e_a_h/L_a。实际最终报废时，用e_actual_a_h/sum_allg(e_actual_a_g)替换全部历史f。中期修订使用修订预期L，不把已观测历史强行归一到一。对每个历史池以f_new*V_new-f_old*V_old替换完整旧原始分子，包含原对象计数/原生D和原Q/版本。不得把残差归报废期间。整机制造、内含电池及更换电池、维修运输和终端载体均保留在同一寿命历史，不另全额归当前期间。 |  |
| native_service_requests | support; residual | 现金存入及湿污事故服务按实际资源发生前的原始请求计数，不按子尝试/结果。卫生使用按一个具名实际进入至离开设施的使用事件计数，并冻结实际使用者整个入场至离场停留窗口及其中互斥目的秒数的全部用途映射；不得后来任选访问/班次窗口。一个废物管理请求为实际发出且针对一种确定载体的原始请求；联合多载体请求不得克隆。D_j独立证实原生请求/卫生事件总数，覆盖全部直接责任方和未分配共享集合，零成功结果时仍须正。q_j_h包含目标直接原始计数及按事前实际用途预留映射分配的未分配原始计数：现金按原始发出存入目的收据行ID，事故按冻结互斥响应目的记录中的实际响应前预留地面面积m2，废物按实际准入kg或m3单位冻结的真实载体容量预留，卫生按实测互斥岗位时间。保留失败/未用预留，不虚构预留或由Q推份额。原生请求数量q/D与实际来源向量分开。每个原始阶段B_j=B_unassigned_j+sum_allg(B_exact_j_g)；目标原始向量为(q_j_h/D_j)*B_unassigned_j+B_exact_j_h。精确责任部分保留实际已分配数量和来源/阶段/已应用层证据，只绕过确实已用的层。所有实际执行及实际消耗的非执行资源不因取消/零执行而消失。若存在精确责任阶段，必须有实际原始原生目的/请求归属且q_j_h为正；否则保持不完整，不虚构请求或以零卡抹去阶段。先构造该责任方专属完整来源向量，精确部分不再乘全来源请求因子。只有实际请求/活动及完整实际执行阶段范围/原生向量得到核实后，才可宣称完整服务；不得假定现有合同或供应商。 |  |
| transport_layers | freight_loaded; freight_empty; freight_idle; assets; support; residual | 各实际运输来源先按供应商原生单位恢复，再归属。装载段为实际匹配供应商载荷吨×实测路线km；空驶段为实际车辆km；有动力原地怠速为车辆h，不得写零tkm。用实际允许载荷/车重或实测可用货舱几何证明约束质量/体积容量；kg/1000=t和s/3600=h各换算一次。来源→托运批→事件→原始目的责任方的每个剩余共享层分别使用实际匹配载荷距离、出发前冻结的因果约束容量预留×空驶距离、约束容量预留×怠速时间，全部责任方分母须完整、有限且正，保留失败/未用预留。从实际全来源活动或已记录层级的实际已分配数量起算，不得拿全量仅删一个比例。最终责任路线为随原件F选择的ORIGINAL_I、寿命分配前的ASSET、原始请求分配前的JOB、首次使用前的PACKING或真正独立的RETAIL运输。实际完整来源内含阶段仅保留QA，不另作独立运输投入。同址供应商/门店可人工转移，恢复真实资源，不虚构道路距离。不得重复应用最终F/Q或服务份额。 |  |
| treatment_stages | residual; spill_response; sanitary_access | 以请求为原生单位的管理来源涵盖实际执行阶段，不假定完整处理成功。独立记录外运D_kg、接收方处理前R_kg及实际完成匹配完整处理的唯一原处理前份额U_kg，并记录实际退回拆分状态编辑。完整处理阶段向量仅按唯一U展开，每个剩余完整处理责任分母仅含同一已完成来源集合U，不含拒收或未完成R。实际部分执行仅允许独立实测直接物理细分：每个观测区间只有一个原最终责任方池版本、明确载体份额及专用工作站资源边界。逐项以自身原生单位独立计量真实资源，保留原活动范围B/D及完整全部责任方来源闭合；保持实际已分原量，仅跳过已证实执行层。真实时钟界定资源读数，不替代原生资源数量。每次进入离开、资源或责任改变、拆合时，在记录实际父子谱系及直接实物隔离后停止并重启区间和读数，不复制母来源给各子件。保留校准修正、真实端点时钟误差漂移分辨率、原表读数及漏事件覆盖证据。端点谱系直接资源量或完整来源闭合未知则部分处理不完整；同时共享部分执行而无独立资源直接细分时，必须先经审查扩展方法。不允许采样插值质量驻留分配、推断kg*h或后续选择驱动量。实际消耗的处理前无载体非执行来源保持自身独立实测原生量B/D，并在每个剩余共享层采用固定事前因果同单位预留容量乘时间目标与全部责任方映射；正来源要求完整正分母，证实专用省略未用比例。零完成U或零执行不能删去实际失败取消资源。实际正阶段若无真实原请求归属则按native_service_requests保持不完整，不虚构请求或删除资源。完整U、部分执行及实际消耗非执行阶段集合以确切来源事件阶段范围守恒为据互斥。之后完成替换原已纳入阶段责任历史及原Q版本，不重复相加。范围准入完成未知保持不完整。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | retail_service; failed_soap_original; receipt_paper; kraft_bag | 原始实测事件及来源台账 | pool_ID; original_ID; parent_ID; child_ID; event_ID; event_time; SKU; lot; region; current_label; ingredients; wrapper_BOM; original_configuration; site_channel_proof; face_to_face_cash_route; complete_original_configuration; final_valid_acceptance; payment_evidence; responsibility; responsibility_recipient; responsibility_version; physical_in; physical_out; customer_return; internal_in; internal_out; final_on_site_discard; final_on_site_confirmed_missing; K_open; K_close_observed; original_source_ID; original_W; original_W_native_extent; D_W; original_I; D_I; m0_s; source_W_s; source_I_s; source_native_extent; source_native_D; source_portion_ID; first_use_withdrawal_kg; pre_use_loss_kg; purpose_reservation_ID; paper_area_m2; basket_line_ID; all_purpose_driver; unused_return_kg; unused_close_kg; opened_close_kg; used_export_kg; source_stock_residual; source_piece_ID; source_s; origin_gate_time; origin_gate_condition; origin_piece_gross_kg; origin_external_tare_kg; origin_scale_calibration_ID; origin_reference_record_ID; origin_unassigned_on_site_kg; origin_unused_transfer_kg; first_use_piece_event_ID; pre_use_loss_piece_event_ID; original_piece_state; origin_owner_history; origin_pool_version; pre_loss_reserved_storage_m2_h; all_owner_pre_loss_storage_m2_h; configuration_g_ID; manufacturer_site; actual_region; label_revision; actual_saponified_oil_species_recipe; actual_saponification_manufacturing_route; unscented_no_syndet_evidence; actual_complete_wrapper_print_adhesive_BOM; actual_lot_release_specification; lot_release_evidence; actual_moisture_state; measured_original_net_kg; measured_original_gross_kg; actual_background_source_version; configuration_evidence_status | 收货及每次真实物理/状态事件识别原件及子件、检查实际标签/纸包，并独立盘点期初/期末存在库存及完整合格配置。在储存/状态变化前，按stock_first_use于同一收货gate逐张/逐个识别并独立毛重/皮重称量完整原纸/袋p及完整原来源，保留实际时间/条件/校准和冻结原件参考记录。完整原件首次使用或使用前损失时沿用原ID，保留全部原责任/历史映射。当前实物领用、开封/未用库存和输出另实测作保管QA，不替代原参考kg。记录实际事前任务/篮筐目的映射及损失前预留储存面积×时间，不用标签或湿度默认值。 以原ID执行accepted_q、count_stock、failed_whole_source及stock_first_use，先保留原始量；仅卡数量除Q 每个configuration_g_ID准入前及厂家、批次、配方、纸包或来源修订时，检查其自身当前标签、供应放行规格及制造原记录。记录实际皂化植物油物种配方、实际制造路线、无香精及非合成洗涤证据、完整纸包印刷胶BOM和当前水分状态。净皂及完整原物毛重仅用独立归属的供应或样本记录和同状态校准计量，不将标称oz、图片g或发货重等同，也不开封其后计为完好服务的皂块。保留实际来源版本、证据状态及原件；配方、路线、纸包、放行或匹配W/I证据缺失则阻断准入，不复制厂家案例。 | 原参考kg与独立当前实物kg；Item(s)；m2；m2*h；标识/状态/时间戳；各供应商原生单位 | 逐事件及来源领用；独立期初/期末盘点 | 完整原来源及事前固定池，含失败和迟到修订 | 实际收货点、专门店及交付柜台 | 每参考流 | 签署收货/验收/退回台账、真实交易/渠道证据、独立盘点、供应商包装/向量记录、称量/校准及预留映射 |
| cp_facility | facility | lighting_electricity; collection_sack | 原始实测事件及来源台账 | pool_ID; source_ID; source_stage_ID; source_owner; source_version; meter_ID; meter_boundary; submeter_inclusion; direct_kWh; shared_kWh; zone_ID; reserved_floor_m2; interval_h; all_beneficiary_area_time; m0_s; source_W_s; source_I_s; source_native_extent; source_native_D; source_portion_ID; first_use_withdrawal_kg; pre_use_loss_kg; purpose_reservation_ID; cleaned_floor_m2; all_purpose_driver; unused_return_kg; unused_close_kg; opened_close_kg; used_export_kg; source_stock_residual; excluded_plant_service_survey; absence_coverage; calibration_ID; source_piece_ID; source_s; origin_gate_time; origin_gate_condition; origin_piece_gross_kg; origin_external_tare_kg; origin_scale_calibration_ID; origin_reference_record_ID; origin_unassigned_on_site_kg; origin_unused_transfer_kg; first_use_piece_event_ID; pre_use_loss_piece_event_ID; original_piece_state; origin_owner_history; origin_pool_version; pre_loss_reserved_storage_m2_h; all_owner_pre_loss_storage_m2_h; meter_segment_ID; segment_meter_ID; segment_open_utc; segment_close_utc; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; boundary_event_ID; boundary_event_type; before_meter_ID; after_meter_ID; before_last_raw_kWh; after_first_raw_kWh; before_last_correction_kWh; after_first_correction_kWh; before_last_utc; after_first_utc; register_calibration_proof; unmeasured_interval_start; unmeasured_interval_end; segment_coverage_proof | 读取每个实际同表无复位段的起/终原始表底及有符号真值减示值校准修正。按electricity_total独立保留每次实际复位/换表之前最后/之后首个端点、仪器ID和UTC；证明全部时间/来源覆盖，不跨表相减或将未测缺口作零。实测互斥服务地面几何/时间，对全部区域/期间核实排除设施/服务。在储存/状态变化前，于收货gate逐个识别并独立称量完整原收集袋p及完整原来源，保留冻结原kg/时间/条件/校准。首次使用/使用前损失责任沿用原ID和固定目的/储存映射；当前实物袋kg另作独立QA。 执行electricity_total及stock_first_use；对账原始上级/直接/共享来源及互斥来源库存 | 原/修正表底kWh；MJ；m2；h；原参考kg与独立实物kg；m2*h；标识/UTC | 逐电表期间/来源事件及每次配置变化；全期间调查 | 全部营业/停业/闲置/维护期间及直接/共享/房东区域 | 实际照明回路、服务门店区域及干扫库存点 | 每参考流 | 电表/校准/时钟记录、几何图、全期间设施/服务不存在证据及来源库存称量 |
| cp_assets | assets | shop_building; steel_shelf; timber_counter; led_luminaire; ballpoint_pen; hand_broom; dustpan; condition_logger; stock_balance; weighing_tray | 原始实测事件及来源台账 | pool_ID; asset_ID; object_model; object_BOM; actual_instance_set; n_a; provider_source_ID; B_a; D_a; stage_ID; stage_actual_native_quantity; stage_provider_B; stage_provider_D; stage_unit; contained_stage_proof; attribution_level; already_applied_layers; final_owner_ID; original_pool_version; actual_assigned_quantity; footprint_m2; reserved_usable_floor_m2; timeline_start; timeline_end; disjoint_all_purpose_map; interval_h; object_driver_kind; target_driver; all_owner_driver; basket_line_ID; reserved_floor_m2; paper_area_m2; cleaned_floor_m2; zone_union_m2; weighing_request_ID; reserved_weighing_task_count; complete_direct_purpose_proof; e_a_h; L_a; expected_life_evidence; retirement_date; all_history_exposure; old_source_vector; new_source_vector; old_count_native_D; new_count_native_D; old_f; new_f; old_Q; original_Q_version; actual_terminal_carrier; receiver_evidence; logger_ID; zone_ID; logger_timestamp; temperature_C; relative_humidity_percent; gap_start; gap_end; clock_calibration; condition_source; calibration_ID; logger_purpose; configured_cadence_s; context_observation_ID; sensor_uncertainty_record; clock_uncertainty_record; actual_operating_limitations | 实际购置/配置及每次使用/维护/报废时识别完整对象/型号/BOM，独立恢复各原生来源阶段；测一个物理时间线及固定几何，保留完整互斥事前目的预留和全寿命历史。温湿度记录器仅作环境观察：保留logger_purpose=context_only、实际区域/采样时间和原始值、实际configured_cadence_s、时钟/传感器校准及报告不确定性/运行限制、全部采样缺口和实际标签条件来源。频次是实见/声明元数据，不是默认值或已合格的连续验收区间。不得插补缺口、宣称未观测极值或由样点推连续符合性。环境样点不能证实要求连续条件的标准；该实际验收要求须保持未建立/不完整，直至取得独立适合且经审查的证据，不得假定本记录器已满足。不虚构标签限值或传感模型。 执行whole_asset_history及asset_quantity；保留旧/新完整原始阶段向量、同单位e/L、原Q/版本及全部历史替换差额 | Item(s)；建筑/货架m2*h；其他完整设备各h；摄氏度；相对湿度百分比；各原生阶段单位 | 逐寿命/预留事件；实际配置环境样点频次及每个实见缺测区间 | 完整对象寿命及全部历史责任方/池；实际环境样点和披露缺口，不推断区间符合性 | 实际已识别门店建筑、设施、工具及记录区域 | 每参考流 | 真实型号/BOM/凭据及完整阶段证据、原生供应商记录、几何/时间图、寿命依据与报废记录、传感器/时钟校准及缺口 |
| cp_support | support | cash_deposit; sanitary_access; spill_response | 原始实测事件及来源台账 | pool_ID; service_type; original_request_ID; occasion_ID; parent_attempt_ID; request_start; reservation_time; issued_purpose_line_ID; original_deposit_receipt_lines; response_purpose_record; reserved_response_area_m2; sanitary_ingress; sanitary_egress; attendance_start; attendance_end; disjoint_all_purpose_seconds; direct_original_count; all_owner_original_count; unassigned_original_count; native_D_j; native_unit; source_stage_ID; source_B; source_D; actual_native_quantity; B_unassigned_j; B_exact_j_h; all_owner_exact_stage_map; actual_assigned_quantity; attribution_level; already_applied_layers; final_owner_ID; original_pool_version; performed_stage_clock; consumed_nonprocessing_quantity; reserved_capacity_unit; reserved_capacity; all_owner_driver; real_contract_scope; object_BOM; included_stage_proof; supplier; receiver; calibration_ID | 在资源预留前发出并保留真实现金/事故原始请求；识别卫生真实进入/离开并冻结完整现场停留目的映射。独立采集原生全部责任D、实际来源/原生范围/B/D、精确责任阶段划分及全部失败/实际消耗的非执行资源。核实实际完整合同/范围，与现场资产/公用工程及残余物请求不重复。 执行native_service_requests及job_quantity；固定各服务驱动量，完整来源守恒，原始向量之后仅除Q一次 | 原始请求/卫生事件Item(s)；秒及h；m2；kg或m3约束容量；实际供应商/阶段原生单位 | 逐原始请求/卫生事件、子阶段及预留修订 | 全部原始直接/共享目的、实际失败/中止/未用资源阶段及持续来源历史 | 实际门店、银行来源、卫生设施及事故接收者/供应商 | 每参考流 | 原始发出请求、实际完整阶段/原生D合同、全部用途预留、时钟及实际资源/接收记录 |
| cp_freight | freight | freight_loaded; freight_empty; freight_idle | 原始实测事件及来源台账 | pool_ID; source_ID; consignment_ID; event_ID; original_ID; mode; source_stage_ID; route_owner_type; attribution_level; already_applied_layers; actual_assigned_activity; final_owner_ID; original_pool_version; native_activity; provider_B; provider_D; provider_native_unit; segment_start; segment_end; distance_km; stationary_seconds; loaded_gross_kg; actual_tare_kg; noncargo_state_correction; payload_definition; travelling_object_set; excluded_object_set; allowable_payload_kg; cargo_geometry_m3; binding_capacity_unit; capacity_eligibility_proof; predeparture_reservation_ID; reserved_capacity; all_owner_payload_distance; all_owner_capacity_distance; all_owner_capacity_time; contained_stage_proof; calibration_ID | 按确切供应商载荷定义实测路线/路段距离、有动力怠速时钟、装载载荷及实际外部容器/车辆皮重。保留约束容量适用证据、所有责任方出发前冻结预留、实际已分配范围/已用层、来源阶段路线及原生B/D。独立签署来源总量对账全部分配。 执行transport_layers及freight_quantity；守恒模式匹配的来源→托运批→事件→责任方，活动标量与环境向量分开 | kg；t*km；km；s；h；实际约束kg或m3；供应商原生单位 | 逐实际行程/路段/怠速期间及预留事件 | 全部入场F、零售、逆向、失败及实际残余运输；保留内含来源QA | 实际供应商/门店/客户/接收者路线及来源车辆 | 每参考流 | GPS/里程/时间记录、校准毛重/皮重及车辆状态、实际允许容量/几何、完整预留、供应商原生分母及阶段内含证据 |
| cp_residual | residual | soap_waste; soap_returned; soap_management; sweepings_waste; sweepings_returned; sweepings_management; paper_waste; paper_returned; paper_management; board_waste; board_returned; board_management | 原始实测事件及来源台账 | pool_ID; carrier_class; carrier_ID; source_portion_ID; original_ID; event_ID; consignment_ID; dispatch_time; gross_kg; external_holder_tare_kg; direct_net_kg; carrier_constituents; carrier_state; wrapper_sack_state; receiver; signed_admission; actual_physical_return_kg; opening_held_kg; closing_held_kg; generated_kg; confirmed_missing_kg; retained_portion_ID; event_free_start_time; event_free_end_time; event_free_start_gross_kg; event_free_start_tare_kg; event_free_end_gross_kg; event_free_end_tare_kg; event_free_proof; original_request_ID; reservation_time; pre_reserved_capacity; capacity_unit; all_owner_capacity; direct_original_count; all_owner_original_count; unassigned_original_count; native_D_j; native_unit; source_stage_ID; source_B; source_D; actual_native_quantity; B_unassigned_j; B_exact_j_h; all_owner_exact_stage_map; actual_assigned_quantity; attribution_level; already_applied_layers; final_owner_ID; original_pool_version; D_kg; R_kg; U_kg; completed_original_portion_ID; completion_stage_proof; portion_entry_time; portion_exit_time; portion_time; portion_gross_kg; portion_tare_kg; mass_residence_cadence; interpolation_qualification; response_error_bound; gap_start; gap_end; preintake_reserved_capacity_time; performed_stage_clock; consumed_nonprocessing_quantity; real_contract_scope; included_stage_proof; supplier; calibration_ID; carrier_direct_owner_proof; direct_dispatch_net_kg_h; direct_return_net_kg_h; carrier_assignment_mode; shared_carrier_ID; owner_portion_ID; owner_pool_version; owner_portion_same_state_kg; common_component_kg; pass_ID; pass_target_reserved_floor_m2; pass_all_owner_reserved_floor_m2; pass_prior_reservation_evidence; return_event_ID; return_carrier_ID; return_gross_kg; return_external_holder_tare_kg; return_original_portion_map; return_owner_portion_ID; return_owner_same_state_kg; return_common_component_kg; partial_interval_ID; partial_original_owner_pool_version; partial_dedicated_resource_boundary; partial_direct_meter_ID; partial_meter_open_raw; partial_meter_close_raw; partial_meter_correction; partial_native_unit; partial_resource_native_extent; partial_resource_B; partial_resource_D; partial_interval_start_s; partial_interval_end_s; partial_clock_error_drift_resolution; partial_portion_parent_child_lineage; partial_all_owner_source_closure; partial_coverage_gap_evidence | 逐真实外运/退回独立称量同状态完整载体毛重及不随运外部称量容器皮重。实测直接责任份额与真正共享完整载体分开；皂/纸/纸板在混合前独立称完整同状态责任载荷份额及公共载体组分。扫集物保留原pass及其清扫前冻结全部用途预留地面面积映射、单一目的直接载体及独立识别同pass退回子集。实物责任/池/版本映射独立于原来源W/I及原生管理请求映射。独立盘点/称量期初/期末暂存、实际生成、已确认失踪和全部真实移动。无事件状态变化用同一留存份额独立端点毛重/皮重/时间及无移动/校准证明，不由闭合反算。记录真实接收方准入、处理前接收/完成及请求阶段；部分执行仅按treatment_stages直接物理细分责任份额资源，保留独立原生资源端点表时钟校准、完整全部责任方来源闭合及真实拆合谱系；原质量驻留采样字段仅作历史诊断元数据，不再用于资源分配。采用carrier_dispatch确切有符号H_close_pred及residual_held公式。 执行carrier_dispatch、native_service_requests、treatment_stages及job_quantity；直接原始载体质量、原始责任及请求阶段向量各自独立 | 完整/直接/责任份额/载体组分kg；独立实物事件kg；清扫pass预留m2；原始请求Item(s)；时间戳；原生阶段单位 | 逐外运/退回/请求/阶段；独立期初/期末盘点及每个直接细分资源区间及事件边界 | 各原始载体份额及全部已完成、待处理、拒收、部分或实际消耗非执行阶段 | 实际零售商外运/暂存点及真实接收方处理前/处理gate | 每参考流 | 签署实际组分/状态准入、校准衡器/时钟/频次、托运批/份额链、独立库存/接收/完成记录及完整原生供应商阶段证据 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| accepted_q | retail_service | Q=count_distinct(original_ID where final_valid_acceptance=true AND complete_original_configuration=true AND face_to_face_cash_route=true); retail_service=Q/Q。撤销替换状态，不从该最终状态计数再次扣除。 | original_ID; final_valid_acceptance; complete_original_configuration; face_to_face_cash_route | Q：原件最终有效合格计数；retail_service=Q/Q=1 Item(s) |  |
| count_stock | cp_stock | K_close_pred=K_open+physical_in+customer_return+internal_in-physical_out-internal_out-final_on_site_discard-final_on_site_confirmed_missing。按真实唯一(original_ID,event_ID)母件存在转换计数；累计客户physical_out恰含已验收及未验收事件各一次。后续无移动F/验收变更不是再离开。residual_count=K_close_observed-K_close_pred；正为实见母件更多，负为更少。已知失踪与未解释残差分记，不强制闭合。 | K_open; physical_in; customer_return; internal_in; physical_out; internal_out; final_on_site_discard; final_on_site_confirmed_missing; K_close_observed; original_ID; parent_ID; child_ID; event_ID | K_close_pred；residual_count：独立实见减预测计数 |  |
| failed_whole_source | failed_soap_original | N_F=count_distinct(original_ID where responsibility=F); failed_soap_original=N_F/Q，计原始完整厂家配置。各实际原件W以实际原计数1和独立D_W展开一次；其F入场I按transport_layers一次。全面证实N_F=0时略去W_F/N_F，不算0/0；F未知则不完整。已选W_F不得再乘N_F。 | original_ID; responsibility; original_source_ID; original_W; original_W_native_extent; D_W; original_I; D_I; Q | N_F；failed_soap_original=N_F/Q；实际已选W_F及原I_F原始向量 |  |
| stock_first_use | receipt_paper; kraft_bag; collection_sack | 逐行r=receipt_paper、kraft_bag或collection_sack，q_r_h分别指卡的q_receipt_paper_h、q_kraft_bag_h或q_collection_sack_h。在原始收货gate且尚未发生随后储存/状态变化前，以source_piece_ID及source_s识别每张完整原纸、每个完整原袋或完整原收集袋p。独立采集origin_piece_gross_kg及origin_external_tare_kg，并保留同一关口时间/条件/校准；冻结m0_s_p=origin_piece_gross_kg-origin_external_tare_kg。皮重仅扣不属于材料的外部称量容器，不扣袋提手/胶或其他完整对象组分。独立称原来源m0_s；要求sum_all_p(m0_s_p)=m0_s在实际测量不确定性内，差异须调查，不得缩放各件强行闭合。本领用方法在首次使用前保持完整原件，不用后续湿kg、推断干kg、目录定量或闭合推湿度修正。在p首次实际使用或与之互斥的已确认首次使用前损失时，g_s_p_h=m0_s_p*alpha_s_p_h仅分配一次。原始目的直接证据优先。真正共享首次使用时，alpha分别使用纸的实际事前预留书写面积、袋的原始已发出篮筐行数、收集袋的清扫前预留地面面积；完整全部责任方映射须在事件前固定。共享使用前损失则使用该原件截至损失事件的独立全部受益方预留储存水平面积×时间，不用不存在的未来任务或销量。证实不存在共享来源仅略该比例；正共享来源须完整、有限、正且同单位分母。G_s_h=sum_original_p(g_s_p_h)，q_r_h=sum_s(G_s_h)，卡数量=q_r_h/Q，单位为原收货关口等效kg。先以独立原生范围及供应商B_s/D_s恢复实际完整原V_s；W/I责任仅为(G_s_h/m0_s)*V_s一次，不得方便地设D_s=m0_s。原来源责任闭合为m0_s=sum_h(G_s_h)+origin_unassigned_on_site_kg+origin_unused_transfer_kg，使用互斥原件ID/当前来源状态；退回/重分配替换原历史。当前未用/开封/已用/输出实物kg及真实碎片另用实测保管平衡，不得重定义m0、G或原W/I。修正原始来源测量须保留全部旧/新来源、责任方、池、版本及原Q，不得由库存闭合反算调整。 | m0_s; source_W_s; source_I_s; source_native_extent; source_native_D; source_portion_ID; first_use_withdrawal_kg; pre_use_loss_kg; purpose_reservation_ID; paper_area_m2; basket_line_ID; cleaned_floor_m2; all_purpose_driver; unused_return_kg; unused_close_kg; opened_close_kg; used_export_kg; source_stock_residual; Q; source_piece_ID; source_s; origin_gate_time; origin_gate_condition; origin_piece_gross_kg; origin_external_tare_kg; origin_scale_calibration_ID; origin_reference_record_ID; origin_unassigned_on_site_kg; origin_unused_transfer_kg; first_use_piece_event_ID; pre_use_loss_piece_event_ID; original_piece_state; origin_owner_history; origin_pool_version; pre_loss_reserved_storage_m2_h; all_owner_pre_loss_storage_m2_h | m0_s_p；g_s_p_h；G_s_h；原关口等效q_receipt_paper_h/q_kraft_bag_h/q_collection_sack_h及各自/Q；当前实物保管另作QA |  |
| electricity_total | lighting_electricity | 只使用meter_segment_ID及segment_meter_ID识别的实际无复位同仪器段，记录segment_open_utc、segment_close_utc、raw_open_kWh及raw_close_kWh。每个端点修正均为来自实际适用校准证据的有符号真值减示值累计表底kWh：修正表底=原始值+修正，仅使用correction_open_kWh及correction_close_kWh一次。E_import_kWh=sum_segments((raw_close_kWh+correction_close_kWh)-(raw_open_kWh+correction_open_kWh))。每次实际复位/换表独立记录boundary_event_ID、boundary_event_type、before_meter_ID、after_meter_ID、before_last_raw_kWh、after_first_raw_kWh、before_last_correction_kWh、after_first_correction_kWh及before_last_utc/after_first_utc；之前最后端点关闭旧段，之后首端点开启新段。不得跨仪器或复位相减，也不得分段恢复后再加复位修正。各段必须覆盖声明实际期间且无未计量重叠/缺口；边界表底、校准修正或间隔消耗未知，须保持缺失/不完整，直至恢复真实原始匹配边界测量，不得默认零或用名义功率估计。互斥直接表优先，仅对实际上级共享残余按source_subdivision的实测服务地面面积×时间分配，含闲置/停业。E_h_MJ=3.6*E_h_kWh；lighting_electricity=E_h_MJ/Q。仅扣确实内含的分表一次，不互扣独立互斥表。自供电记录器/计量电池保留在自身完整资产历史。 | meter_ID; meter_boundary; submeter_inclusion; direct_kWh; shared_kWh; reserved_floor_m2; interval_h; all_beneficiary_area_time; meter_segment_ID; segment_meter_ID; segment_open_utc; segment_close_utc; raw_open_kWh; raw_close_kWh; correction_open_kWh; correction_close_kWh; boundary_event_ID; boundary_event_type; before_meter_ID; after_meter_ID; before_last_raw_kWh; after_first_raw_kWh; before_last_correction_kWh; after_first_correction_kWh; before_last_utc; after_first_utc; register_calibration_proof; unmeasured_interval_start; unmeasured_interval_end; segment_coverage_proof; Q | E_import_kWh；E_h_kWh；E_h_MJ；lighting_electricity=E_h_MJ/Q |  |
| asset_quantity | assets | 逐卡对其核实的实际同型号实例集合计算A_row_h=sum_a(f_a_h*n_a)；卡数量=A_row_h/Q，单位Item(s)。各a的每对象背景为按whole_asset_history组装的完整V_a；每事件先以实际活动*自身B/自身D恢复，再按寿命归属。q是物理对象等效量，不是环境向量单位混加。每次历史替换差额保留原实例计数及全部来源/原生D。 | asset_ID; actual_instance_set; n_a; B_a; D_a; stage_ID; stage_actual_native_quantity; stage_provider_B; stage_provider_D; stage_unit; interval_h; object_driver_kind; target_driver; all_owner_driver; basket_line_ID; reserved_floor_m2; paper_area_m2; cleaned_floor_m2; zone_union_m2; weighing_request_ID; reserved_weighing_task_count; complete_direct_purpose_proof; e_a_h; L_a; all_history_exposure; old_source_vector; new_source_vector; old_count_native_D; new_count_native_D; old_f; new_f; old_Q; original_Q_version; Q | f_a_h；完整原始V_a；各实际具名资产行A_row_h及其/Q |  |
| job_quantity | support; residual | 逐个同质实际原生服务卡，J_row_h=sum_j(q_j_h)；卡数量=J_row_h/Q，单位为原始请求/卫生使用事件Item(s)。其背景按native_service_requests、transport_layers及treatment_stages使用独立完整原生D_j及实际完整阶段向量，不得列任择阶段秒菜单或默认全成功。现金/行政/卫生/事故阶段若已有实际最终责任来源，保留实际量，不再乘q/D。 | original_request_ID; occasion_ID; direct_original_count; all_owner_original_count; unassigned_original_count; native_D_j; native_unit; issued_purpose_line_ID; original_deposit_receipt_lines; response_purpose_record; reserved_response_area_m2; disjoint_all_purpose_seconds; pre_reserved_capacity; capacity_unit; all_owner_capacity; source_stage_ID; source_B; source_D; actual_native_quantity; B_unassigned_j; B_exact_j_h; all_owner_exact_stage_map; actual_assigned_quantity; attribution_level; already_applied_layers; final_owner_ID; original_pool_version; Q | q_j_h；各实际具名服务行J_row_h；其完整责任方专属原始来源及/Q |  |
| freight_quantity | freight_loaded; freight_empty; freight_idle | T_loaded_h=sum(实际最终责任装载tkm)；T_empty_h=sum(实际最终责任空驶vehiclekm)；T_idle_h=sum(实际最终责任怠速vehicleh)，均按transport_layers由实际独立原始模式/路段来源形成。运输卡分别为T_loaded_h/Q、T_empty_h/Q及T_idle_h/Q。纳入记录原件F选择后的F原件入场及全部独立零售/逆向/失败/废物运输；排除证实已内含的资产/任务/包装/处理阶段。活动标量求和内部不得混入环境B/D向量。 | mode; native_activity; provider_B; provider_D; provider_native_unit; actual_assigned_activity; segment_start; segment_end; distance_km; stationary_seconds; loaded_gross_kg; actual_tare_kg; noncargo_state_correction; payload_definition; travelling_object_set; excluded_object_set; binding_capacity_unit; capacity_eligibility_proof; predeparture_reservation_ID; reserved_capacity; all_owner_payload_distance; all_owner_capacity_distance; all_owner_capacity_time; attribution_level; already_applied_layers; route_owner_type; contained_stage_proof; Q | T_loaded_h；T_empty_h；T_idle_h：原生活动标量及各自/Q |  |
| carrier_dispatch | soap_waste; sweepings_waste; paper_waste; board_waste; soap_returned; sweepings_returned; paper_returned; board_returned | 对c=soap、paper或board，优先使用独立称量的实际直接归属完整载体/物理分拣同状态责任份额；每个实测份额归一个原责任方/池/版本。对其余真正共享完整载体k，在装载gate混合前独立称全部实际同状态责任载荷份额d_k_g，含其实际附着包装，并单独量公共载体/容器组分。不得又把d_k_g当直接载体数量。d_k_g定义为按shared_carrier_ID及owner_pool_version索引的owner_portion_same_state_kg。alpha_k_h=d_k_h/sum_allg(d_k_g)；M_shared_k是含公共包装的实测完整载体kg，仅应用该份额一次。独立实测完整载体须与sum_allg(d_k_g)+common_component_kg对账，不以残差强行闭合。扫集物保留各实际原清扫pass身份：alpha_k_h=pass_target_reserved_floor_m2/pass_all_owner_reserved_floor_m2，来自该pass实际清扫前预留、互斥全部用途地面图，含失败/未用预留；该冻结目的映射用于其整个实际尘土加袋载体，不宣称化学尘土来源比例。实测单一目的直接载体优先。不同pass不得混合，除非独立分离的完整载体份额ID及原映射均保留。每次真实外运事件outgoing_net_kg=gross_kg-external_holder_tare_kg；这是扣外部称量皮重的净量，不是扣退回后的净量。outgoing_shared_net_kg_k指shared_carrier_ID k的outgoing_net_kg。M_c_h=sum(direct_dispatch_net_kg_h)+sum_k(outgoing_shared_net_kg_k*alpha_k_h)。每次真实实物退回独立称return_gross_kg及return_external_holder_tare_kg；return_net_kg=return_gross_kg-return_external_holder_tare_kg；return_shared_net_kg_k为其实际共享return_carrier_ID的return_net_kg。R_c_h=sum(direct_return_net_kg_h)+sum_k(return_shared_net_kg_k*alpha_return_k_h)。皂/纸/纸板退回须在退回gate独立重称实际同状态责任份额d_return_k_g及公共退回载体组分；d_return_k_g为按return_carrier_ID及原责任/份额ID索引的return_owner_same_state_kg。alpha_return_k_h=d_return_k_h/sum_allg(d_return_k_g)。保留原物理份额/责任ID，不假定装载gate质量比例不变。实际退回子集仅使用独立识别、称量的自身匹配责任份额。对同pass扫集物载体，alpha_return保留该pass冻结目的面积映射，使用实际退回完整载体kg及已识别份额，不宣称化学/来源质量比例。份额缺失/变状态/不可识别则不完整。正共享载体须完整、正、有限且同单位驱动量，不得重归一未知份额或复用请求q_j_h/D_j。这是实物载体分配，独立于原W/I和原生管理请求。输出卡=M_c_h/Q，退回Waste输入=R_c_h/Q，每次实物移动计一次；管理只表征实际阶段一次，两种载体均不得另自动取得生产/处理背景。对每个实物暂存载体类，先于目标加权计算dispatch_movement_net_kg=sum_all_real_dispatch(outgoing_net_kg)；actual_physical_return_kg=sum_all_real_return(return_net_kg)。独立实测state_change_kg=sum_event_free_same_retained_portions((event_free_end_gross_kg-event_free_end_tare_kg)-(event_free_start_gross_kg-event_free_start_tare_kg))；必须有真实无移动证明及互斥实测端点，不由闭合反算。H_close_pred=opening_held_kg+generated_kg+actual_physical_return_kg+state_change_kg-dispatch_movement_net_kg-confirmed_missing_kg。H_close_observed=closing_held_kg仅为独立实测。residual_held=H_close_observed-H_close_pred；正为实见载体kg更多，负为更少。实际生成、已确认失踪和未解释残差各自独立。处理U/R gate独立；无移动状态变更不是再外运或退回。 | carrier_class; carrier_ID; source_portion_ID; original_ID; event_ID; consignment_ID; gross_kg; external_holder_tare_kg; direct_net_kg; carrier_constituents; carrier_state; signed_admission; actual_physical_return_kg; opening_held_kg; closing_held_kg; generated_kg; confirmed_missing_kg; retained_portion_ID; event_free_start_time; event_free_end_time; event_free_start_gross_kg; event_free_start_tare_kg; event_free_end_gross_kg; event_free_end_tare_kg; event_free_proof; D_kg; R_kg; U_kg; Q; carrier_direct_owner_proof; direct_dispatch_net_kg_h; direct_return_net_kg_h; carrier_assignment_mode; shared_carrier_ID; owner_portion_ID; owner_pool_version; owner_portion_same_state_kg; common_component_kg; pass_ID; pass_target_reserved_floor_m2; pass_all_owner_reserved_floor_m2; pass_prior_reservation_evidence; return_event_ID; return_carrier_ID; return_gross_kg; return_external_holder_tare_kg; return_original_portion_map; return_owner_portion_ID; return_owner_same_state_kg; return_common_component_kg | outgoing_net_kg；return_net_kg；M_c_h；R_c_h；state_change_kg；H_close_pred；H_close_observed；residual_held；各实物载体/Q |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| source_and_field_completeness | 全部清单卡 | 全部原始字段、适用性、身份、范围/原生D、采集期、方法与校准均完整；任何未知列缺失不取零，给来源专属不确定性和修复责任；有条件来源必须有发生/不存在证据。 | 逐来源缺口表、全期调查、原始测量/校准和独立对账 |
| original_and_carrier_conservation | retail; residual | 独立母件存在计数、完整配置验收Q、实际子件/载体kg、原始W/I责任、废物生成/暂存/外运/返回和处理前/完成量各自对账；残差符号统一实见减预测；不补平，不推组分排放。 | 真实事件/谱系、独立盘点和直接称量、接收者记录 |
| model_and_language | 全部清单卡 | 保留实际型号/批次范围及完整原生参考；逐卡/规则中英文实质对齐并核对实际解析字段，普通强制义务进入支持结构，不把标记或投影成功当科学审核。 | 双语逐项审读、实际解析字段、正常同步及独立方法审核 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_full_route | 全部清单卡 | 仅在实际同质SKU/包装路线、全期间排除设施/服务门槛、Q、原件S/F/T/O、人工支持、卫生/事故及每个实际来源范围/原生D均有证据后方可交付数据集。证实不存在仅略该条件过程；身份、数量、覆盖、接收者或科学适用性未知，须带不确定性保持不完整。 |  |
| validate_sources_and_dimensions | 全部清单卡 | 逐来源核对UUID记录/receipt、现行范围/BOM、属性/原生单位、实际来源范围及独立D；对账来源阶段和责任划分，不混单位、不重复归一化、不漏失败资源或重复旧库存制造。保留完整对象/合同时核对真实对象或合同；真正不同身份必须分卡，不事后混标量。 |  |
| validate_translation_projection | 全部清单卡 | 逐卡逐规则比较中英文身份、方向/类型、状态、单位、公式、分母、义务/否定/条件和例外。核对实际解析字段、卡/协议/过程链接、全部Inputs/原始标识及支持的数据源用途；每项强制方法都必须投影。正常再生成，不修补structured输出。marker、schema、fingerprint和有限检查成功不等于科学批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 条件满足后的增量人工专门店零售前景数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 相同已证实原件、包装和人工现金路线；以RETAIL边界及同一Q汇总 |
| excluded_use | 制造清单、消费使用、医疗或合规判断、网售/超市/其他配置以及未证实路线 |
| required_metadata | 实际地域/批次/包装/渠道/gate/期间/原始池/Q、全部来源/原生D及版本、原件S/F/T/O和追溯谱系 |
| required_quality_disclosure | 未解决现场来源/身份/范围/数量、全期覆盖、校准/不确定性、未审批状态和确证不存在来源 |
| update_trigger | 实际批次/配方/包装/渠道/设备/服务/来源/原生D变化，迟到验收/退回及寿命/终端修订 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc3-62275 | official_guidance | UNSD, CPC Version 3.0, 62275; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62275 | 原注释将62275关联3532；只支持分类定位，不证明整个leaf等价或现场渠道 |
| bronner-unscented-bar | handbook | Dr. Bronner’s, Unscented Pure-Castile Magic Bar Soap, official product page; https://www.drbronner.com/products/baby-unscented-pure-castile-bar-soap | 厂家5 oz单块、具体无香皂和纸包装的存在及配方说明；历史原文不替代现行批次/BOM、LCI、实测质量或实际门店；不采用安全/医疗或环保营销判断 |
| ghg-product-allocation | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed p63; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 一般过程细分及物理关系分配原则；具体本PCR驱动量/公式为已声明采集设计，非该标准规定或全文符合声明 |
