---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery
language: zh-CN
sync_with: pcr.en-US.md
status: candidate
---

# 全新完整无单本包裹文学小说平装书专营实体书店零售

## 1. 范围与适用性

本候选方法覆盖印刷柔性书封及装订书芯的全新完整文学小说平装书，无单本零售包裹，实体专营书店柜台零售，适用受支持的scope_gate及class_scope规则。书名、作者、出版方、ISBN/版次/印次/日期、语言、配页/页数、尺寸、纸/油墨/涂层/胶/缝线/插页及装订路线均为实际g字段。不要求特定书名/出版方/年份/192页/ISBN；依供应/版权/配页证据解决实际冲突，案例176与192页不能作为通用页数。一本完整书为一项服务，不是页数或纸kg；翻阅和银行卡支付路线仍按现有方法。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery |
| classification_refs | CPC3.0:62251; narrower |
| covered_products | 印刷柔性书封及装订书芯的全新完整文学小说平装书，无单本零售包裹，实体专营书店柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他装订/产品、包裹或二手书、报刊/文具/书写笔/电子书；批发/线上/配送 |
| representative_product | Penguin Modern Classics《了不起的盖茨比》；ISBN9780141182636；出版方列2025年2月27日、192页；实际印次待现场准入核验；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 供应商发运、书店收货核验、上架翻阅、柜台交付及验收逆向修订；印刷装订生产按goods_boundary处理 |
| market_state | 全新完整平装书；受损退回、报废及外部持有状态分别记录 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 对指定完整印次书本提供专营实体书店零售服务 |
| 数量要求 | 一本最终有效合格验收原书对应的一项服务 |
| 性能要求 | 实际ISBN、印次、配页、书封装订完整；满足原始客户验收及版本证据 |
| 使用寿命或周期 | 预先冻结原池的完整收货至最终验收及逆向责任周期；迟到修订回溯原池 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一本验收合格的文学小说平装书的专营书店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际已分配ISBN（如有）及印次版权证据; 实际完整配页页数及整书BOM; 专营实体书店及现场渠道; 原始书本ID和池版本; 最终验收及Q; S/F/T/O及接收续接; 原始W及独立入场I; 实际所有共享受益者; 服务设备缺席准入证据; 原生供应方范围B及D; 资产寿命及历史修订; 不确定性和未绑定身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_count | retail_service | 物品数量 | Item(s) | Q为最终有效不同原书数；每张卡的最终amount及basis.kind均为reference_flow。中间原始计数和kg账独立，不以标称质量转计数。 |
| energy_conversion | shop_electricity | 净热值, 低位热值 | MJ | E_MJ=3.6*E_kWh; electricity_partition. |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际原书供应商发运来源及独立物流，书店收货时独立实体状态记录 |
| starting_condition_role | 增量零售服务的声明关口，不是整书产品全生命周期结论 |
| product_classification_scope | CPC3.0 62251印刷书组322内准入文学小说平装书类别；narrower |
| recursive_input_rule | 不得把同类别零售服务递归当作原书制造；原始生产W和I按goods_boundary处理 |
| upstream_dataset_requirement | 匹配完整对象组分状态及实际原生参考分母的原始B/D；未知则不完整 |
| disclosure | 公开实际印次准入、关口范围、原池版本、全部受益者、排除项、未知身份和方法作者选择；不声称现场数据或科学批准 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | 所有清单行 | 准入实际专营实体书店内的原厂全新完整无单本包裹文学小说平装书：货架选书/翻阅、现场柜台银行卡支付、顾客交付。书名/出版方/年份/ISBN/页数为实际配置字段，不设企鹅/盖茨比2025/192页门槛。核验实际版次/印次/批次、版权/配页、装订/书芯/印刷柔性书封、纸/油墨/涂层/胶及实际缝线/插页BOM，并证明无单本零售包裹。出版方/店铺案例只证明销售书品/渠道，176与192页冲突依实际批次文件解决，不规定其他书采用任一值；标称尺寸/页数/网页质量不是实测质量、纸张定量换算、来源活动或环境份额。其他产品/装订、包裹/二手、电子书/报刊/文具、批发/线上/配送仍排除。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-62251; penguin-gatsby; wells-gatsby; wells-about |
| class_scope | 所有清单行 | 可复用类别：印刷柔性书封及装订书芯的全新完整文学小说平装书，无单本零售包裹，实体专营书店柜台零售。书名、作者、出版方、ISBN/版次/印次/日期、语言、配页/页数、尺寸、纸/油墨/涂层/胶/缝线/插页及装订路线均为实际g字段。不要求特定书名/出版方/年份/192页/ISBN；依供应/版权/配页证据解决实际冲突，案例176与192页不能作为通用页数。一本完整书为一项服务，不是页数或纸kg；翻阅和银行卡支付路线仍按现有方法。 采集前按出版方厂家场址地区、实际书名语言版次印次批次及已分配ISBN、实体版权页完整配页、纸书封油墨涂层胶缝线插页BOM及装订路线、无包裹状态、独立实测整书尺寸质量及完整书验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-62251; penguin-gatsby; wells-gatsby; wells-about |
| route_exclusions | 所有清单行 | 排除报纸、期刊、文具、书写笔、电子书、其他实体产品或装订路线、旧书、批发、非专营商店、线上订单履约、送货到顾客、现金支付事件、带单本零售包裹书本、重装订或维修、礼品包装及新增购物袋。主运输箱及牛皮衬纸单独跟踪；聚合物包裹或其他材料须在完整前添加具体匹配卡及方法。未被永久占用的翻阅保持同一original_ID；永久保留的阅读或展示本不属于本路线，不得计为F后再新增资产。开启、翻阅、支付或顾客持有本身均不能推定销售验收。 | un-62251 |
| plant_gate | 所有清单行 | 准入书店无服务于本系统的供热制冷设备、外购热冷、燃烧或制冷剂设备。须对每个服务区域及营业、闭店、空闲、维护区间取得覆盖全期的场址、房东、共享、租赁、临时及备用设备证据。普通照明、非调温风扇及已列IT仍须纳入。实际存在这些设备时，须采用另行评审、具有具体燃料、热量、制冷剂及外部介质方法的新路线；完整证明不存在时仅省略不存在来源；未知则不完整。允许仅本地监控；远端安防、采集及存储服务须另行写明完整实际合同及方法后才能准入。本条是适用条件，并不声称P&G Wells场址满足条件。 |  |
| goods_boundary | failed_book_original; retail_service | 增量RETAIL对不重叠的应归物流始于实际供应商发运，对保管始于书店收货；供应商发运时的整书制造W仅通过failed_book_original纳入最终F原书。W含全部实际原书组分及生产阶段，但排除独立跟踪主箱和衬纸、最终入场I及零售工作。整来源与组分向量模式互斥，保持来源阶段守恒。S属于另行声明的下游GOODS系统；T仅在接收方继续承担责任的证据下转移同一原始责任；O保持待定。每个原始来源满足S+F+T+O=1。入场和逆向服务资源保留实际历史事件目的，后续去向不改写它们。独立F入场I为强制来源，不能由W推断。若W含I，必须核实拆分阶段并仅计一次；无法确认拆分则不完整。 | ghg-product |
| complete_sources | 所有清单行 | 各实际行须在对象、状态、属性、单位、完整供应方原生B_x、正的独立D、实际活动、原始来源、事件、阶段、责任人、池、版本及重叠证明齐备后方可核实。保留远端供应方资本及能耗。已列支持活动仅在实际完整范围和阶段记录支持下可保留为一项有界原始服务；本PCR不声称已有供应方或虚构合同。证明不存在时仅省略实际不存在交换及无定义的缺席比率；未知不得当零。所有实际新增交换须在数据集完整前具备具体双语卡和协议。专用于增量LCA研究的仪器仅在预先固定独立研究目的时排除；实际日常交易和核验设备仍须由已列资产或精确证明的内含来源覆盖。 预先冻结协议时，已经服务日常零售核验的仪器纳入。仅当仪器具有真实预先固定且持续独立的增量LCA研究用途及活动边界，并保留最初目的、时间及对象证据时，才可排除。若后来实际开始普通零售、QA或混合使用，须记录真实首次使用时刻、每个实际用途时段及全部受益者，按asset_lifetime、asset_exposure、electricity_partition及适用来源、运输和处理规则归属相应实际资源。保留原始来源身份及含真实研究期间的完整寿命历史；实际用途变更不得抹去早期资源或重启制造。不得为降低负担追溯改写原始目的，也不得因最初研究标签永久排除普通使用。新普通使用涉及未具名对象时，须按实际匹配的完整具名对象、范围和计量方法纳入，或在数据集完整前添加具体具名扩展；不得自动将无关研究仪器加入本零售路线。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| stock | 版本核验与书本保管 | required | 实际存在则按具名方法纳入；完整证明不存在仅省略不存在项；未知则不完整 | 收货、上架、翻阅、结账及验收和逆向历史 | 每参考流；原始活动独立采集 |
| operation | 书店用电 | conditional | 实际存在则按具名方法纳入；完整证明不存在仅省略不存在项；未知则不完整 | 不重叠的当地运行实测电力 | 每参考流；原始活动独立采集 |
| materials | 纸箱、衬纸、热敏小票纸、卷芯及外包物 | conditional | 实际存在则按具名方法纳入；完整证明不存在仅省略不存在项；未知则不完整 | 原材料来源责任及原始卷芯外包物完整生命周期 | 每参考流；原始活动独立采集 |
| assets | 已识别的零售实体资产 | conditional | 实际存在则按具名方法纳入；完整证明不存在仅省略不存在项；未知则不完整 | 完整实体对象生命周期，排除独立计入的运行 | 每参考流；原始活动独立采集 |
| support | 有界零售支持活动 | conditional | 实际存在则按具名方法纳入；完整证明不存在仅省略不存在项；未知则不完整 | 独立举证的原始活动及实际执行来源阶段 | 每参考流；原始活动独立采集 |
| transport | 实际道路物流 | conditional | 实际存在则按具名方法纳入；完整证明不存在仅省略不存在项；未知则不完整 | 全部实际载货、空驶及通电怠速活动 | 每参考流；原始活动独立采集 |
| residual | 书本及包装残余管理 | conditional | 实际存在则按具名方法纳入；完整证明不存在仅省略不存在项；未知则不完整 | 实际载体、接收关口及不重叠处理阶段 | 每参考流；原始活动独立采集 |

### 过程：版本核验与书本保管 (`stock`)

#### 输入

##### 产品流

###### 供应商发运关口的原始完整文学小说平装书 (`failed_book_original`)

仅最终来源责任为F的原书进入此生产投入；当前湿废物质量不得替代原书数量或供应商向量。

- 选定流：供应商发运关口的原始完整文学小说平装书
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_stock`
- 来源：penguin-gatsby

#### 输出

##### 产品流

###### 一本验收合格的文学小说平装书的专营书店零售服务 (`retail_service`)

按原书ID修订验收后，一项针对指定完整版本、最终有效的验收服务。实体退回、隔离和财务调整分别记录。

- 选定流：一本验收合格的文学小说平装书的专营书店零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值 (`fixed_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：方法公式 (`method_formula`)
- 采集协议：`cp_stock`
- 来源：ghg-product

### 过程：书店用电 (`operation`)

#### 输入

##### 产品流

###### 电力，交流电 (`shop_electricity`)

使用点实测当地电力；供应方、电压及地区必须匹配实际背景。仅凭身份不能得到能耗数量或LCI。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_MJ / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_operation`
- 来源：

### 过程：纸箱、衬纸、热敏小票纸、卷芯及外包物 (`materials`)

#### 输入

##### 产品流

###### 原始发运关口的瓦楞纸板主运输箱 (`corrugated_carton`)

完整实际纸箱包含原有胶黏剂及印刷；原书来源范围必须排除此处独立表达的纸箱。

- 选定流：原始发运关口的瓦楞纸板主运输箱
- 流属性/单位：质量 / kg
- 数量规则：G_carton / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`
- 来源：

###### 原始发运关口的牛皮纸衬纸 (`kraft_cushion`)

实际原始衬纸，排除主运输箱。重复使用不得产生第二次生产投入。

- 选定流：原始发运关口的牛皮纸衬纸
- 流属性/单位：质量 / kg
- 数量规则：G_kraft / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`
- 来源：

###### 原始发运关口的未打印热敏小票纸 (`receipt_paper`)

实际纸张净量含涂层，排除纸芯及运输包裹；已用纸跨期保留原始来源责任。

- 选定流：原始发运关口的未打印热敏小票纸
- 流属性/单位：质量 / kg
- 数量规则：G_receipt / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`
- 来源：

###### 原始小票卷芯的完整生命周期 (`receipt_roll_core`)

实际存在时，一件已识别完整卷芯，含完整BOM及原生计数来源和全部实际制造入场搬运终端阶段；独立纸张投入排除卷芯。

- 选定流：原始小票卷芯的完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C_core / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`
- 来源：

###### 原始小票卷外包物的完整生命周期 (`receipt_roll_wrapper`)

实际存在时，一件完整识别的原始外包物；须取得实际完整材料添加剂封口BOM及原生计数向量，不得猜测为纯聚合物kg流。

- 选定流：原始小票卷外包物的完整生命周期
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C_wrapper / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_materials`
- 来源：

### 过程：已识别的零售实体资产 (`assets`)

#### 输入

##### 产品流

###### 完整书店建筑结构 (`shop_structure`)

实际结构壳体、内装饰及固定卫生管道；排除另列书架、柜台、灯具、风扇、电子设备、清洁设备及全部运行公用工程。拆除阶段按生命周期来源内的实际拆除材料载体处理。

- 选定流：完整书店建筑结构
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_shop_structure / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整书架 (`book_rack`)

一件已识别的组装书架，含全部层板、支撑及表面处理；按整件对象计量，不得用标称木材kg替代。

- 选定流：完整书架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_book_rack / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整结账柜台 (`checkout_counter`)

一件已识别柜台，含实际台面和框架；排除其上安装的电子设备。

- 选定流：完整结账柜台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_checkout_counter / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整书店照明灯具 (`lighting_fixture`)

一件实际灯具，含内置光源、驱动器及安装件；运行电力归shop_electricity。

- 选定流：完整书店照明灯具
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_lighting_fixture / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整非调温通风风扇 (`ventilation_fan`)

一件实际风扇及其一体电机和控制器；供热制冷设备不属于准入路线，不得隐含在本对象中。

- 选定流：完整非调温通风风扇
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_ventilation_fan / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整销售点计算机 (`pos_computer`)

实际计算机及一体显示器、电源；排除独立识别的支付终端、扫描器及打印机。

- 选定流：完整销售点计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_pos_computer / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整支付终端 (`payment_terminal`)

一台已识别支付设备，含实际配置的内置电池、充电器及必要一体组件。

- 选定流：完整支付终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment_terminal / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整ISBN条码扫描器 (`barcode_scanner`)

一台已识别完整扫描器及实际连接和供电组件。

- 选定流：完整ISBN条码扫描器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_barcode_scanner / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整热敏小票打印机 (`receipt_printer`)

一台实际打印机，含卷轴及切刀；生命周期向量排除小票纸消耗及运行。

- 选定流：完整热敏小票打印机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_receipt_printer / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整书店路由及网络终接设备 (`network_router`)

一台有证据的一体设备及实际电源；独立调制解调器是另一个实际对象，须有自身资产记录，不得假定内含。

- 选定流：完整书店路由及网络终接设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_network_router / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整独立网络调制解调器 (`network_modem`)

仅在路由器来源未实体内含时记录实际独立识别的调制终接对象；含完整壳体电子供电及一个独立寿命记录。

- 选定流：完整独立网络调制解调器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_network_modem / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整本地监控摄像机 (`cctv_camera`)

一台实际仅本地使用的摄像机，含光学、电子、支架和供电组件；不准入云端采集或云端留存来源。

- 选定流：完整本地监控摄像机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_cctv_camera / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整本地监控录像机 (`cctv_recorder`)

一台实际录像机，含有证据的硬盘及电源；本地存储运行电力另行计量。

- 选定流：完整本地监控录像机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_cctv_recorder / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整日常交易或废物计量秤 (`routine_balance`)

实际用于收货或残余核验的日常场址秤，含秤台、显示器及电源；扣皮不得抹去其生命周期。

- 选定流：完整日常交易或废物计量秤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_routine_balance / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

###### 完整可重复使用书本废物收集桶 (`waste_bin`)

一个实际容器，含桶体、桶盖及一体把手；可拆一次性衬袋不属于本路线，除非明确属于完整清洁来源。

- 选定流：完整可重复使用书本废物收集桶
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_waste_bin / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_assets`
- 来源：

### 过程：有界零售支持活动 (`support`)

#### 输入

##### 产品流

###### 书店互联网连接服务 (`internet_access`)

实际唯一终端连接区间；保留供应方远端资本和能耗；排除本地路由器运行。

- 选定流：书店互联网连接服务
- 流属性/单位：时间 / h
- 数量规则：H_net / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_internet_access`
- 来源：

###### 购物篮支付授权原始请求 (`payment_authorization`)

每个原始授权请求始于首次资源预留或申请，包括被拒、取消和重复子尝试。

- 选定流：购物篮支付授权原始请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_payment / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_payment_authorization`
- 来源：

###### 书本库存及账务管理原始任务 (`retail_administration`)

可追溯的原始补货或对账请求，含实际失败及预留处理；排除无关支付或书本核验工作。

- 选定流：书本库存及账务管理原始任务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_admin / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_retail_administration`
- 来源：

###### ISBN、书页配齐及装订核验原始任务 (`book_inspection`)

一次原始收货或退回核验请求，独立计数，不以后续样本移动或成功为准；外包或自行提供的来源均须提供完整实际阶段证据。

- 选定流：ISBN、书页配齐及装订核验原始任务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_qa / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_book_inspection`
- 来源：

###### 书架价签印制原始任务 (`label_printing`)

一次原始同质书架价签任务包括实际纸张、油墨或碳粉、设备生命周期、运行、准备失败及自身残余处理；这些来源不得再作为独立材料或资产重复计入。

- 选定流：书架价签印制原始任务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_label / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_label_printing`
- 来源：

###### 预订书店地面清洁服务 (`floor_cleaning`)

按原始实际预订合同的正表面积计量，不按成功清洁面积计量；全部实际预订、出行、准备、中止、工具、配方、供水及污水阶段均须有完整原始证据。

- 选定流：预订书店地面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：M_clean / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_floor_cleaning`
- 来源：

###### 卫生设施使用原始次 (`sanitary_access`)

唯一原始卫生设施使用次，含其预留及实际供水、排水和卫生清洁来源；建筑卫生管道制造仍归shop_structure。

- 选定流：卫生设施使用原始次
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_sanitary / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_sanitary_access`
- 来源：

### 过程：实际道路物流 (`transport`)

#### 输入

##### 产品流

###### 载货道路货运 (`loaded_road`)

符合质量约束条件的实际载货段质量距离活动；完整原始来源及供应方单位保持独立。

- 选定流：载货道路货运
- 流属性/单位：运输活动 / t*km
- 数量规则：T_loaded / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`
- 来源：

###### 道路货运车辆空驶 (`empty_road`)

实际空驶车辆距离保持非零，并按原始冻结的因果容量距离预留归属。

- 选定流：道路货运车辆空驶
- 流属性/单位：车辆距离 / vehicle*km
- 数量规则：T_empty / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`
- 来源：

###### 道路货运车辆通电静止怠速 (`idle_road`)

实际通电静止时长按预留容量时间归属；零距离不得抹去该活动。

- 选定流：道路货运车辆通电静止怠速
- 流属性/单位：车辆时间 / vehicle*h
- 数量规则：T_idle / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_transport`
- 来源：

### 过程：书本及包装残余管理 (`residual`)

#### 输入

##### 产品流

###### 原始完整平装书废物管理请求 (`book_residual_job`)

一项实际原始载体管理请求，自首次申请预留直至最终有证据接收人状态，保留全部实际执行预留的运输搬运存储、未完成及完整处理阶段。原始请求独立于成功结果计数，必须具备实际完整范围向量，不能由供应方名称推定。

- 选定流：原始完整平装书废物管理请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_book_residual_job / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

###### 原始完整瓦楞纸箱废物管理请求 (`carton_residual_job`)

一项实际原始载体管理请求，自首次申请预留直至最终有证据接收人状态，保留全部实际执行预留的运输搬运存储、未完成及完整处理阶段。原始请求独立于成功结果计数，必须具备实际完整范围向量，不能由供应方名称推定。

- 选定流：原始完整瓦楞纸箱废物管理请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_carton_residual_job / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

###### 原始完整牛皮纸废物管理请求 (`kraft_residual_job`)

一项实际原始载体管理请求，自首次申请预留直至最终有证据接收人状态，保留全部实际执行预留的运输搬运存储、未完成及完整处理阶段。原始请求独立于成功结果计数，必须具备实际完整范围向量，不能由供应方名称推定。

- 选定流：原始完整牛皮纸废物管理请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_kraft_residual_job / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

###### 原始完整热敏纸废物管理请求 (`receipt_residual_job`)

一项实际原始载体管理请求，自首次申请预留直至最终有证据接收人状态，保留全部实际执行预留的运输搬运存储、未完成及完整处理阶段。原始请求独立于成功结果计数，必须具备实际完整范围向量，不能由供应方名称推定。

- 选定流：原始完整热敏纸废物管理请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：J_receipt_residual_job / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

#### 输出

##### 废物流

###### 被弃置的完整平装书 (`discarded_book`)

实际纸张、书封、胶黏剂及油墨载体须获指定接收方接受；受损整书仍为整书载体，分离散页须显式补充匹配扩展。

- 选定流：被弃置的完整平装书
- 流属性/单位：质量 / kg
- 数量规则：D_discarded_book / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

###### 被弃置的瓦楞纸板箱 (`discarded_carton`)

实际完整瓦楞纸箱载体；不得另行重复其内胶黏剂或油墨。

- 选定流：被弃置的瓦楞纸板箱
- 流属性/单位：质量 / kg
- 数量规则：D_discarded_carton / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

###### 被弃置的牛皮衬纸 (`discarded_kraft`)

实际衬纸废物载体，与纸箱和书本区分。

- 选定流：被弃置的牛皮衬纸
- 流属性/单位：质量 / kg
- 数量规则：D_discarded_kraft / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

###### 被弃置的热敏小票纸 (`discarded_receipt`)

实际实体弃置的热敏涂层小票纸载体，按观测到的已打印或未打印状态记录，包括实际未打印裁切余料及首次使用前被弃置的纸。保留涂层及实测状态、混合情况；本卡排除卷芯及外包物。使用前损失或库存余差本身不能证明实体废物或发运。同一载体处理身份仅在实际签署接收证明及完整处理范围明确匹配全部实际已打印、未打印状态及其混合情况时可用；否则须在完整前添加具体匹配状态的载体来源扩展，不得虚构接受。

- 选定流：被弃置的热敏小票纸
- 流属性/单位：质量 / kg
- 数量规则：D_discarded_receipt / Q
- 数值来源模式：计算值 (`calculated_value`)
- 适用范围：场址特定 (`site_specific`)
- 归一化基准：每参考流
- 基准类型：参考流 (`reference_flow`)
- 证据类型：由采集计算 (`calculated_from_collection`)
- 采集协议：`cp_residual`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool_and_acceptance | 所有清单行 | 预先冻结同版本同配置的场址期间池，包括全部失败、零销售群组及空闲闭店资源。Q为最终有效合格验收的不同original_ID数；重复销售、状态修订和重扫不增加原书。撤销验收即使无移动也修订原池Q及分子和去向；有效验收下的纯财务变动不撤销验收。迟到退回修订原池版本，不得在后池产生无主负担。全期Q为零的池保留原始量且不能归一化。结池须完成O责任；不得删除未知库存或未解决失败以改善Q。 |  |
| source_subdivision | 所有清单行 | 先用实际直接测量划分，再作共享分配。每个兼容交换单位满足q_h=q_direct_h+q_shared*d_h/sum_all(d)，该比率仅在实际正共享来源存在且同阶段驱动量完整有限为正时计算。仅直接来源或已证明无共享来源时计算q_h=q_direct_h，不计算无定义比率。保留全部受益者、失败、空闲及未使用预留与实际精确已归量。仅来源ID不同不能证明不重叠：须核对实物组分、对象、事件、时间、阶段及已应用层。支出和销售数量不是默认物理驱动量。 | ghg-product |
| asset_lifetime | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | 每个资产a为一个实际已识别完整对象，object_count=1，保留同一原始来源历史。asset_source_mode固定为互斥COMPLETE_PACKAGE或STAGE_ASSEMBLY。COMPLETE_PACKAGE仅在独立正原始D_asset为匹配完整对象计数，且package_extent_proof证实相同实际对象、型号、BOM及完整制造、安装、实际维护维修、入场及其他资产运输、终端载体搬运与完整部分处理范围时，采用V_owned_x=object_count*B_asset_x/D_asset。全部实际阶段必须在同一完整包范围内。不得把单对象维护运输处理事件加入多对象包B后再将该事件除以D_asset，也不得重复加入已内含阶段。实际阶段不在已证明包内时，须取得真正修订的同范围完整包或采用STAGE_ASSEMBLY；范围未知则不完整。STAGE_ASSEMBLY中B_asset_x/D_asset明确仅为采购制造，实际原始采购object_count=1，并保留独立供应方计数D_asset。V_purchase_x=object_count*B_asset_x/D_asset。其余每个不重叠阶段j先按固定transport_modes、treatment_stages和来源划分方法归到该原资产。stage_mode为PROVIDER_NATIVE时，V_stage_j_x=stage_actual_native_activity_j*stage_provider_B_j_x/stage_provider_D_j，实际活动和独立正stage_provider_D_j采用相同实际原生阶段单位。stage_mode为OWNED_RAW时，V_stage_j_x=stage_owned_raw_j_x，为已证明原资产阶段、已扩展到实际x的向量；不得再除stage_provider_D_j或制造D_asset，也不得重复乘已应用活动或资产份额。V_owned_x=V_purchase_x+sum_disjoint_j(V_stage_j_x)。既有maintenance_B_x、maintenance_D及maintenance_actual_activity是对应实际维护阶段字段的别名，不是第二来源。每原始阶段保留实际来源、事件、对象、范围、原生单位、责任人、池、版本及已应用层证明；逐一对账每原供应方范围和同对象阶段，均仅一次。独立运行电力及精确价签、清洁或供应方内含来源仍排除在此资产向量外。完整终端净称重已排除移除件，不再修正；建筑终端为实际拆除材料载体。组装既有有界对象生命周期不新增前景废物或运输。任一模式完成后划分完整实际对象向量V_owned_x=V_unassigned_asset_x+sum_all_h(V_exact_asset_h_x)。精确h份额须有实际来源阶段、原生范围及匹配固定寿命责任版本证明，不能仅凭标签。保留实际精确h量，不再乘f_h；仅未归属对象范围接受f_h。Numerator_asset_h_x=f_h*V_unassigned_asset_x+V_exact_asset_h_x。同一来源事件阶段份额不得进入两支。 |  |
| asset_exposure | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | shop_structure及checkout_counter的e_h为实际不重叠服务水平占地m2*h；L为采用相同m2*h几何定义、证据支持的全受益者预期寿命。book_rack按全部层板的实际预留净可用水平层板表面m2*h计量，内部多边形须实测并排除孔洞，L采用相同几何；不得换用正面或占地面积。lighting_fixture、ventilation_fan、POS、终端、扫描器、打印机、路由器、调制解调器和秤按一个实体对象的实际时间秒/3600所得h计量，以实测受益者预留使用秒划分同一实体时间；并发预留只能划分同一实体h，不能新增设备小时。保留空闲失败预留。摄像机h按原始冻结、不重叠视场受益者占地与时间并集划分，含空置预留；录像机留存采用下述专门字节时间方法，保持原采集责任，不按后续销售重分配。不准入云来源。直接独占证据下使用完整实测e_h，不算共享比率。退役前f_h=e_recorded_h/L；最终退役时f_h=e_actual_h/sum_all_history(e_actual)。两种情况下e及分母必须采用完全相同声明单位。寿命、BOM或版本修正后替换每个历史分子：delta_asset_h_x=(new_f_h*new_V_unassigned_asset_x+new_V_exact_asset_h_x)-(old_f_h*old_V_unassigned_asset_x+old_V_exact_asset_h_x)，遵循asset_lifetime，保留每个新旧实际对象count1、原生D及不重叠阶段范围。不得重启制造，不得把未解释余量归退役期；寿命历史不完整则整体不完整。 明确e_floor_h=sum(served_footprint_m2_h*physical_interval_seconds/3600)，e_shelf_h=sum(reserved_shelf_m2_h*physical_interval_seconds/3600)。正共享实体设备区间e_device_h=(physical_interval_seconds/3600)*(reserved_use_seconds_h/all_reserved_use_seconds)；摄像机用capture_union_m2h_h/all_capture_union_m2h替换驱动比率。仅直接设备的e_device_h为实际实体区间h。这些方程定义e_recorded_h，不混加小时和秒。 当前累计历史分配份额必须<=1；暴露超过预期L时须以证据支持的寿命版本替换每个原池，不得截断。收集桶专门按实测全部受益者预留桶内部容量m3*秒划分一条实体区间h，保留实际内部几何及未用失败预留。录像机专门替换通用采集并集份额：以同区间实际不重叠存储录制槽预留字节秒，在全部数据块间划分一条实体区间h，包括空槽及失败预留。目标驱动量=sum(block_reserved_byte_seconds*original_capture_owner_share)，完整分母=sum_all_blocks(block_reserved_byte_seconds)。original_capture_owner_share为冻结实测原采集并集占地时间份额，空块则为实际直接目的预留份额。每块保留原始capture_ID、槽、区间及责任池版本，留存块不接受后续销售份额。这些桶及录像机专门规则替代其对象和已归当地运行的通用驱动量。实体时间小时仍仅一条，e/L单位仍为h；实际正共享来源要求正且完整容量时间分母，仅直接时保留实际实体h。 桶的明确方程：正共享区间e_bin_h=(physical_interval_seconds/3600)*reserved_bin_m3seconds_h/all_reserved_bin_m3seconds。录像机明确方程：all_block_reserved_byte_seconds=sum_all_blocks(block_reserved_byte_seconds)；recorder_target_byte_seconds=sum_all_blocks(block_reserved_byte_seconds*original_capture_owner_share)；e_recorder_h=(physical_interval_seconds/3600)*recorder_target_byte_seconds/all_block_reserved_byte_seconds。仅直接时省略这些共享比率。摄像视场地面区由垂直多层层板受益者共享时，地面多边形只计一次，以原采集时实测visible_zone_reserved_shelf_m2_h/all_visible_zone_reserved_shelf_m2划分同一地面面积时间，含空置预留；不得每层重复地面多边形。正共享区分母须完整为正，仅直接时用实际区域面积时间。冻结所得原采集映射并保留原始几何时间预留。 |  |
| job_ownership | payment_authorization; retail_administration; book_inspection; label_printing; floor_cleaning; sanitary_access; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | 每项原始任务始于实际申请或资源预留两者中较早者；原生全责任人D_job独立举证且为正，不是目标任务加选定共享集。取消、未交样、未执行或零成功的原任务仍计数；重复尝试是子阶段，除非确有新原始请求。按任务计数服务的q_job_h=direct_original_count_h+sum_shared_jobs(w_job_h)；共享购物篮、支付、管理、核验或价签任务内，w_job_h=实测目标预留行处理秒/sum_all_same_job(预留行处理秒)。含失败、空白行及空闲预留后份额和为1。卫生设施按不同使用次ID归实际直接责任人；共享原始使用来源按全受益者实测预留设施秒划分。清洁采用原始预订的正地面m2，以冻结的不重叠受益者预订占地划分，含未用及失败预留；成功清洁m2另作质量核验。实际运输、处理及资本不得按处理秒分配，必须先以自身物理方法仅一次形成任务来源。 卫生设施共享目的使用次的reserved_facility_seconds_h为实际使用者原始到访工作班次内不重叠的在场目的预留秒，不是每SKU重复一段完整如厕时长。采实际accesser_visit_shift_ID及原始带时间戳、不重叠全目的预留映射，含空闲失败期间；真正独立识别唯一目的时保留一次原使用。不得以销售数量作驱动量。 |  |
| job_source_partition | payment_authorization; retail_administration; book_inspection; label_printing; floor_cleaning; sanitary_access; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | 对每个来源阶段交换x，划分B_job_all_x=B_unassigned_job_x+sum_allh(B_exact_h_x)，保留独立原始原生D_job及精确来源原生单位证明。B_job_h_x=(q_job_h/D_job)*B_unassigned_job_x+B_exact_h_x。仅JOB未归属范围接受冻结服务份额；实际精确FINAL_OWNER量保留真实原始原生向量，仅跳过已经应用的层。名义服务活动不得再用整任务因子扩展精确责任人来源。人员处理来源可按预留处理秒；完整资产先用asset_lifetime及asset_exposure，实际运输先用transport_modes，完整或部分处理先用treatment_stages。各阶段划分须与完整实际原始B对账，同一来源、事件、阶段不得同时进入两支。证据支持的有界任务必须包括运行物资、耗材、维护、运输及实际终端处理，不能由服务名称推定。当地及远端组分须精确排除重叠。 残余管理请求限定每个原始请求仅有一个实际载体状态和一个原始目的责任人池。J_book_residual_job、J_carton_residual_job、J_kraft_residual_job、J_receipt_residual_job为实际直接原始请求数。其实体来源阶段先按transport_modes、treatment_stages或asset_exposure到达精确FINAL_OWNER，保留实际B_exact_h_x。不得再将通用共享行秒或请求数份额用于这些实体来源。该请求计数仅作连接及核验活动，不能允许以完整成功因子乘精确阶段向量。实际请求混合责任人或状态且无完整固定物理划分时不满足本路线，不能虚构份额。一般任务的实体子来源阶段也须按实际固定物理规则先归最终责任人，进入B_exact_h_x；B_unassigned_job_x仅可含真正同阶段人员处理范围，且实际同质来源强度及预留处理关系须有证据。不得按任务数平均异质原任务向量。 |  |
| transport_modes | loaded_road; empty_road; idle_road | 每个SOURCE->CONSIGNMENT->EVENT->ORIGINAL-PURPOSE-OWNER层均采用相同、匹配实际模式的因果驱动量：载货为实测载荷t*km；空驶为出发前冻结的因果预留载荷容量t*空驶km；通电怠速为冻结预留载荷容量t*怠速h。保留全部失败和未用预留及非零空驶怠速。本路线仅在实际车辆技术及运行允许载荷、实际皮重、实测货物及预留证明确为质量约束后准入质量约束道路服务；kg/1000=t、秒/3600=h仅换算一次。体积或其他容量为约束时必须显式补充评审匹配方法，不得使用标称书本尺寸。已归CONSIGNMENT、EVENT或FINAL_OWNER时从实际已归数量开始，仅跳过举证已应用层；不得从整来源总量省略份额开始。其余每层对正共享来源的目标驱动量和全驱动分母均须独立实测、同单位、有限且分母为正。货批已分配不取消剩余原责任人层。实际最终责任人事件资源保留历史目的；仅原始F制造和入场跟随F。资产运输先进入完整资产向量，再乘寿命份额，不归当前Q。供应方B_transport_x/D_transport采用独立、同原生单位原向量；完整路线已内含时仅消除相同实际段和阶段。 source_destination须精确记录为RETAIL、GOODS_F、MATERIAL_source_ID、ASSET_asset_ID或JOB_job_ID。独立T卡仅承载不重叠RETAIL、GOODS_F活动及经G/m0责任一次归属、另标记的材料首次使用入场。实际ASSET及JOB运输在原生命周期任务向量内还原，并排除独立T；来源制造入场账连接同一原运输ID，不是另一个向量。 |  |
| treatment_stages | discarded_book; discarded_carton; discarded_kraft; discarded_receipt | 废物库存发运D、独立接收量R及唯一实际完全处理的原始处理前份额U分别记录。完整处理B_full_x/D_full仅按唯一U扩展；已完成U共享来源在每个来源、货批、载体及责任人层仅用完成U的质量驱动量，排除拒收及未完成份额。部分或搬运阶段来源在每层均用实际kg*h质量停留积分：测量份额毛重、皮重、进入、退出及每个事件边界时间，并按预先验证的校准采样频率测量；对净kg和实际秒/3600作不重叠梯形积分。保留配置、响应、频率、缺口、不确定性及拆分谱系。接收kg或库存余差不得替代积分。直接实测划分保留实际量；正共享来源要求完整有限正的同阶段驱动量和。精确已归来源阶段量仅跳过已举证应用层。接收失败、拒收、退回及未完成处理保留实际搬运、运输和部分处理来源，不得使用完整成功因子。库存发运不能证明处理完成。匹配完整载体仅计一次内含组分，须有接收方实际签署接受及来源边界；不得自动回收抵扣或重复内含物排放。 discarded_receipt具体指实际热敏涂层小票纸载体，其记录状态可以为已打印、未打印裁切或实体使用前弃置纸，绝不包含卷芯外包物。采用同一接收处理流前，须有实际签署receiver_paper_state_acceptance及receiver_treatment_paper_state_scope，覆盖观测paper_print_state、thermal_coating_scope和paper_state_mixture。仅已打印接受或仅已打印处理来源不能覆盖未打印纸。实际不相容状态须在完整前添加具体匹配载体来源扩展；缺证明则不完整，不能推定接受或零。 |  |
| completion_once | 所有清单行 | 卡的原生活动是连接原始来源的量，不是已表征总量。failed_book_original在N_F>0时，W_F为实际F原书制造向量之和，供应方每原书为W_F/N_F；(N_F/Q)*(W_F/N_F)=W_F/Q，仅一次。穷尽原书ID证明确实N_F=0时省略该来源及比率；未知则不完整。其他来源采用实际原生活动及原始B/D，或直接保留原始B；归一化模块z_x的单位为交换单位/原始D参考单位，恢复B_x=z_x*D。仅按实际相同交换、属性和单位形成不重叠原始核心及外部分子，包括独立F入场、支持精确责任人分支和资产差额替换，最后仅一次/Q。不得加不同单位、遗漏原始核心项、再乘目标份额或重复实际完整包中来源。不声称全面符合正式标准或科学批准。 | ghg-product |
| physical_stock | failed_book_original; retail_service | 货物数量账：C_pred=C_open+N_receipt+N_customer_return+N_internal_in-N_customer_handover-N_supplier_handover-N_internal_out-N_condemned-N_confirmed_missing；epsilon_count=C_close_observed-C_pred，正表示实物超出预测，负表示实物短缺。顾客总交付含已验收和从未验收的实体事件，不得再减重叠失败交付集。计数唯一(original_ID,event_ID)；汇总时匹配内部转移ID相消。报废是货物转为持有废物，不是发运。无移动的验收或状态编辑不产生移动。完整及受损退回须保留实际原状态、接收方或供应商签收及背景责任续接；已打开退回不自动成为F或废物，隔离本身不撤销S，外部保留失败须有接收人、状态及责任，不能自动成为书店废物。截止日外部库存仅作核验，不是本期产品输出。 |  |
| material_origin | corrugated_carton; kraft_cushion; receipt_paper | 每个来源s保留实际原始净质量m0_s、材料、BOM、状态及原供应方B_source_x/D_source或实际已拥有原来源总量，排除不属于该来源的纸芯或外包。纸箱及衬纸首次使用份额G_s_h跟随初次装箱事件责任映射：先直接份额；正共享来源份额乘实际实测目标预留包装内容m3_h/sum_all(m3)，包括书店、文具、装订、活动、学校及其他目的和失败预留。记录实际测量尺寸、净预留几何及空隙划分，不得用网页书本尺寸。首次使用前损失或报废采用原始冻结、同单位预期预留映射；后续再用或损坏不重复取得制造。小票纸的实际打印任务行矩形含失败空白行，与专属空白裁切、共享空白裁切共同构成不重叠完整面积分区。共享空白裁切按全部实际预留行面积划分。仅有实际批次空间面密度均匀性证据时，可按实测使用面积/来源总面积扩展原来源质量；否则直接称对应来源纸段并保留不确定性，不得用标称gsm换算。同一原始来源份额仅首次使用或使用前失败一次，并保留历史原责任人、池、版本。当前未用、已用、持有及外部转移库存与累计最终出口为互斥来源状态；状态转变替换旧状态。m0=全部累计最终来源出口+全部当前互斥来源状态，保留实物减预测的有符号余差、明确已确认丢失及未知缺口。首次使用G为累计责任账，绝非第二次实物出口。先按material_source_extent还原完整已拥有制造向量，未归属原范围仅跟随G_s_h/m0_s一次，精确最终责任人份额保留实际量；入场按原运输指针一次归属；完整原书入场来源须排除这些独立材料。 独立原始材料入场由transport_modes及独立T卡的匹配原运输来源表达，G/m0仅一次；original_inbound_x为同一已归来源指针作对账，不是额外分子。 |  |
| electricity_partition | shop_electricity | 保留实际电表初末、复位、更换时间戳及读数。E_kWh为独立直接回路用量加分配后的不重叠共享来源。仅母表确实包含子表时才扣子表；独立电表直接相加不扣。功率积分为sum(mean_W*delta_seconds)/3600000，或用读数差，同一区间互斥；不得积分后再乘时长。共享工作设备按实测预留处理秒，空闲及固定电子设备按实测预留实体设备秒；共享房间照明和风扇运行按实际服务的不重叠占地面积时间。先按这些实测模式拆分来源kWh，并对账完整母表和全部受益者、空闲、闭店及失败预留；不得加不同维度驱动量。已FINAL_OWNER来源保留实际已归kWh。E_MJ=3.6*E_kWh；排除价签、清洁、卫生或其他完整服务任务中相同当地电力来源，保留供应方远端运行。 |  |
| network_partition | internet_access | 对每个唯一实际连接区间source_hours，按全受益者实测预留终端连接秒划分：H_net=sum(interval_direct_h+interval_shared_h*endpoint_seconds_h/sum_all(endpoint_seconds))。同一实体连接区间只计一次，包括闭店、失败及未用预留；终端量为实际连接预留，不是字节、销售或设备用电小时。仅直接及精确FINAL_OWNER量保留实际已归小时。正原生D_net为独立举证的供应方连接小时参考；原始B_net_x/D_net仅扩展一次。连接包括实际远端网络基础设施及能耗，排除已计本地路由器和电力及无关支付、账务或安防后端。仅实际举证的一体路由调制设备可计一资产；独立实体设备须分别保留完整对象记录。 |  |
| roll_support_lifecycle | receipt_roll_core; receipt_roll_wrapper | 每个原始小票卷保留实际仅纸张m_roll>0，与卷芯外包质量独立。每个实际卷芯或外包物均为support_object_count=1，保留自身完整真实BOM、原始来源及单卷范围。support_source_mode的COMPLETE_PACKAGE和STAGE_ASSEMBLY互斥。COMPLETE_PACKAGE仅在独立正support_D_count为匹配完整对象计数，且support_package_extent_proof证实同一原始对象的全部实际制造、原始入场、存储搬运及终端载体运输与完整部分处理阶段时，保留V_owned_support_x=support_object_count*support_B_x/support_D_count。不得先将单对象入场终端事件加入多对象包B再除support_D_count；实际同范围完整包可保持完整。未覆盖阶段须取得真正修订完整包或采用STAGE_ASSEMBLY，不得推定内含。STAGE_ASSEMBLY中support_B_x/support_D_count仅为采购制造，保留实际原始count1：V_support_purchase_x=support_object_count*support_B_x/support_D_count。其余每个不重叠支持阶段j先按transport_modes、treatment_stages归到同一原始对象。PROVIDER_NATIVE采用V_support_stage_j_x=support_stage_actual_native_activity_j*support_stage_provider_B_j_x/support_stage_provider_D_j，实际活动与独立正原生D匹配；OWNED_RAW直接保留已经扩展的实际support_stage_owned_raw_j_x。V_owned_support_x=V_support_purchase_x+sum_disjoint_j(V_support_stage_j_x)。已归原对象的阶段量不再除上游制造D，不重复其实际活动或对象份额。保留同一原卷、对象、原生范围、阶段、责任人、池、版本、已应用层证明及完整来源守恒。划分V_owned_support_x=V_unassigned_support_x+sum_all_h(V_exact_support_h_x)，其中精确h份额须证明已采用同一原卷纸张责任方法。f_h=roll_G_paper_kg_h/m_roll，仅V_unassigned_support_x接受该份额，因此Numerator_support_h_x=f_h*V_unassigned_support_x+V_exact_support_h_x。精确最终责任人份额不得再乘G/m_roll或整请求份额。C_core、C_wrapper为实际f_h计数等效量之和，仅作连接量；逐一扩展原对象，不平均异质向量。原纸基线责任、BOM或来源修正时替换每个历史分子：delta_support_h_x=(support_new_f_h*support_new_V_unassigned_x+support_new_V_exact_h_x)-(support_old_f_h*support_old_V_unassigned_x+support_old_V_exact_h_x)。每个新旧V保留原实体count1、正确完整包或采购原生D及实际阶段范围；来源基线修正不重启制造。累计f<=1，未归属未用纸保留原支持未归份额。卷芯外包保管及接收载体实际重量仍为同一来源内的核验或实体阶段，不新增前景运输或废物。证明无芯无外包仅省略该缺席对象，未知则不完整。每准入对象仅服务一个原卷，给另一卷填装须显式另写寿命方法。 |  |
| material_source_extent | corrugated_carton; kraft_cushion; receipt_paper | 每个原材料原始来源s保留实测原始净质量m0_s>0及完整实际来源、BOM和状态。先定义完整且已归本原始来源所有的制造向量V_material_s_x，再归各责任人。模式互斥：OWNED_RAW保留同一完整原始来源的实际material_owned_raw_x及原范围和单位证明；该量已经是交换单位x，不得再除供应方D。PROVIDER_NATIVE采用V_material_s_x=source_actual_native_activity*source_B_x/source_D，其中source_D为独立举证、source_native_unit下的正供应方参考量，source_actual_native_activity为同一原始来源在相同原生单位下的实际数量。单位为kg时，source_actual_native_activity=m0_s须有实际同状态及完整BOM范围证明；单位为Item(s)时采用实际已识别source_original_count及完整原始对象范围，不得用kg替代，也不得默设供应方source_D=m0_s。其他原生单位也须同一实际原来源数量及单位证明。供应方输入为NORMALIZED时先以独立原始参考单位证明还原source_B_x=external_z_x*external_D，再应用实际原生活动；RAW供应方B不得再次还原。无精确FINAL_OWNER份额时，Mfg_s_h_x=(G_s_h/m0_s)*V_material_s_x，仅归属一次。在该无精确份额模式中，G_s_h/Q卡只连接派生原来源背景V_material_s_x/m0_s，单位x/kg，因此(G_s_h/Q)*(V_material_s_x/m0_s)=Mfg_s_h_x/Q；不得再乘G/m0或重复原来源实际范围。实际精确FINAL_OWNER制造量保留其实际x及原始来源、责任人、池、版本、已应用层证明，并作为V_material_s_x内不重叠份额；仅未归属原来源份额接受G/m0，完整来源责任划分须对账。入场original_inbound_x仍指向transport_modes中同一独立实测原运输ID，实际活动、原生分母及剩余责任层在该处仅应用一次，不作为额外制造向量。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | stock | failed_book_original; retail_service | 原始版本、保管及验收账 | ledger_ID; record_ID; original_ID; event_ID; event_time; pool_ID; pool_version; ISBN; printing_line; lot_ID; copyright_image; page_collation; binding_state; book_BOM; source_ID; source_version; W_original_x; W_native_D; W_native_unit; I_original_x; S; F; T; O; final_acceptance; revocation_event; financial_only; recipient_ID; recipient_state; continuation_proof; C_open; N_receipt; N_customer_return; N_internal_in; N_customer_handover; N_supplier_handover; N_internal_out; N_condemned; N_confirmed_missing; C_close_observed; bookshop_channel_proof; shared_beneficiary_map; plant_absence_evidence; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 收货时核验实体版权页、印次，独立核对前置页和编号书页、完整装订书封及供应商批次BOM，不得假定176+16=192。在实际书店及接收关口对每本原书和每个实体保管事件计数扫码；最终验收与背景状态分别冻结。对账供应商原件、发票、分店货架柜台证据及实物库存。记录书店、装订、活动、学校、文具及其他实际共享受益者，不用历史建筑楼层叙述代替。用场址及房东记录核验全期服务设备缺席。同一账供两卡使用，不重复测量。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 原书、事件、书本计数；每个W/I交换单位及原生供应方参考单位；日期及无量纲状态；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每次原书收货、实体事件及验收修订；完整期初期末盘点 | 全部声明池及前后修订历史 | 实际供应商发运、专营书店及指定接收关口 | 每参考流 | 原始版权页及BOM、来源向量、签署交接及验收版本历史；谱系未知则不完整 |
| cp_operation | operation | shop_electricity | 不重叠电表及功率区间账 | source_ID; source_version; meter_ID; parent_meter_ID; contained_submeter_proof; initial_register_kWh; final_register_kWh; initial_time; final_time; reset_delta_kWh; replacement_delta_kWh; measurement_mode; mean_W; delta_seconds; direct_kWh_h; shared_kWh; mode_ID; reserved_processing_seconds_h; all_reserved_processing_seconds; reserved_device_seconds_h; all_reserved_device_seconds; served_floor_m2h_h; all_served_floor_m2h; exact_assigned_kWh_h; applied_layers; overlap_source_stage_ID; calibration_ID; clock_ID; gap_records; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 每个区间边界采实际初末、复位及更换读数和母回路图。功率模式使用校准记录的实际时间戳区间平均有功W，保留缺口及不确定性。独立划分直接、共享工作、空闲及设施来源池和全部实际受益者预留；按electricity_partition核对全期母表及精确内含来源排除。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | kWh；W；秒；m2*h；换算后MJ；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每个电表功率区间及每次复位更换 | 全部营业、闭店、空闲、失败及维护区间 | 实际不重叠书店及共享服务回路 | 每参考流 | 校准、回路包含图、区间完整性及全部受益者对账 |
| cp_materials | materials | corrugated_carton; kraft_cushion; receipt_paper; receipt_roll_core; receipt_roll_wrapper | 持久原始材料来源记录 | source_ID; source_version; source_material; source_BOM; source_state; m0_s; original_net_gross_kg; original_tare_kg; original_total_area_m2; source_B_x; source_D; source_native_unit; original_inbound_x; source_portion_ID; first_use_event_ID; preuse_failure_event_ID; original_owner_ID; original_pool_ID; owner_version; direct_source_kg_h; shared_source_kg; reserved_packed_m3_h; all_reserved_packed_m3; actual_geometry; void_partition; line_rectangle_m2_h; all_line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; direct_segment_net_kg; used_area_m2; cumulative_final_origin_export_kg; current_exclusive_origin_states_kg; confirmed_missing_origin_kg; source_origin_residual_kg; scale_calibration_ID; geometry_calibration_ID; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; roll_ID; roll_paper_source_ID; roll_paper_original_net_kg; roll_G_paper_kg_h; core_ID; wrapper_ID; core_wrapper_presence_proof; support_object_BOM; support_object_count; support_B_x; support_D_count; support_native_unit; support_source_ID; support_source_version; support_scope_stage_map; support_old_f_h; support_new_f_h; support_old_V_x; support_new_V_x; support_all_history_owner_map; transport_stage_records; treatment_stage_records; support_old_source_ID; support_old_source_version; support_old_B_x; support_old_D_count; support_new_source_ID; support_new_source_version; support_new_B_x; support_new_D_count; material_source_mode; material_owned_raw_x; material_raw_extent_proof; source_actual_native_activity; source_original_count; source_native_extent_proof; V_unassigned_material_s_x; V_exact_material_s_h_x; material_owner_extent_partition; material_applied_layer_proof; support_source_mode; support_package_extent_proof; support_purchase_scope_proof; support_stage_ID; support_stage_mode; support_stage_object_ID; support_stage_scope_proof; support_stage_actual_native_activity_j; support_stage_provider_B_j_x; support_stage_provider_D_j; support_stage_native_unit_j; support_stage_owned_raw_j_x; support_stage_source_ID; support_stage_source_version; support_stage_event_ID; support_stage_attribution_level; support_stage_applied_layers; V_unassigned_support_x; V_exact_support_h_x; support_owner_extent_partition; support_exact_paper_owner_proof; support_old_V_unassigned_x; support_new_V_unassigned_x; support_old_V_exact_h_x; support_new_V_exact_h_x | 原始发运或收货时，用适宜校准秤的独立毛皮重取得完整实际来源净kg，检查BOM及供应方原生向量。初次装箱时实测实际预留内容几何，包含全部受益者及孔隙并冻结目的映射。打印时记录实际行、空白、裁切几何及同批空间面密度实测证据，或直接称匹配来源纸段净重；不用目录gsm。按material_origin全历史跟踪每份来源的首次使用或使用前失败及后续状态替换。日常秤和容器仍为已覆盖资产；预先独立研究仪器遵循complete_sources。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 卷芯外包物采实际roll_ID及匹配roll_paper_source_ID、仅纸张期初毛皮净质量、实际卷芯外包存在及BOM/count1、完整原生生命周期向量、嵌套实际运输处理记录与新旧来源版本B/D，再执行roll_support_lifecycle。roll_G_paper_kg_h精确等于同一roll_paper_source_ID的material_origin G_s_h，roll_paper_original_net_kg为其原始m0_s，均非另估份额。完整支持来源与原纸、独立T及发运废物来源不重叠。 在material_source_extent前独立核实material_source_mode、实际原来源原生活动计数及供应方D单位，或已拥有原始来源范围。每实际卷芯外包核实support_source_mode及同对象完整包范围，或按roll_support_lifecycle核实不重叠仅采购来源及每个实际原对象阶段、原生活动、B/D、原始范围及已应用层。采集对账精确责任人和未归属划分及新旧原始向量，不再除制造商D或乘责任份额。 | kg；包装预留m3；纸张几何m2；每向量交换单位及来源原生D单位；完整卷芯外包物实际对象计数及原生D计数；其纸张吞吐分配驱动为kg/同卷实际原纸kg；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位；原材料原始m0及G为kg，实际原生活动及供应方D采用相同已证明原生单位，含实际Item(s)计数；已拥有原始制造及支持向量为x，归一化供应方B/D为x/原生单位，仅无精确份额派生材料V/m0为x/kg | 每次来源收货、装箱打印及状态转变；期初期末来源盘点 | 跨全部期间及责任人的持久原始来源历史 | 实际供应商、装箱点、打印机及材料库 | 每参考流 | 毛皮重、校准、实际几何、来源BOM及原生D与状态责任守恒 |
| cp_assets | assets | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | 单个整对象生命周期及全历史暴露账 | asset_ID; model_ID; object_set_ID; BOM; object_count; asset_source_ID; asset_version; B_asset_x; D_asset; native_unit; scope_stage_map; maintenance_source_ID; maintenance_B_x; maintenance_D; maintenance_native_unit; maintenance_actual_activity; transport_stage_records; treatment_stage_records; old_source_ID; old_version; old_B_asset_x; old_D_asset; old_f_h; new_f_h; old_V_owned_x; new_V_owned_x; geometry_vertices; void_geometry; shelf_level_ID; served_footprint_m2; reserved_shelf_m2; interval_start; interval_end; physical_interval_seconds; reserved_use_seconds_h; all_reserved_use_seconds; capture_union_m2h_h; all_capture_union_m2h; original_capture_map_ID; direct_only_proof; e_recorded_h; L_expected; lifetime_unit; all_history_actual_e; retirement_evidence; terminal_gross_kg; terminal_tare_kg; terminal_net_kg; removed_part_ID; already_contained_source_stage_ID; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; bin_internal_geometry; reserved_bin_m3seconds_h; all_reserved_bin_m3seconds; capture_ID; storage_slot_ID; block_ID; block_interval_start; block_interval_end; block_reserved_byte_seconds; all_block_reserved_byte_seconds; original_capture_owner_share; capture_owner_pool_version; served_footprint_m2_h; reserved_shelf_m2_h; field_of_view_zone_ID; field_of_view_polygon; capture_time; visible_zone_reserved_shelf_m2_h; all_visible_zone_reserved_shelf_m2; instrument_purpose_at_freeze; purpose_freeze_time; sole_incremental_study_proof; purpose_change_event_ID; actual_use_purpose; actual_use_start; actual_use_end; actual_use_beneficiaries; asset_source_mode; package_extent_proof; purchase_scope_proof; stage_ID; stage_mode; stage_object_ID; stage_scope_proof; stage_actual_native_activity_j; stage_provider_B_j_x; stage_provider_D_j; stage_native_unit_j; stage_owned_raw_j_x; stage_source_ID; stage_source_version; stage_event_ID; stage_attribution_level; stage_applied_layers; V_unassigned_asset_x; V_exact_asset_h_x; asset_owner_extent_partition; exact_lifetime_owner_proof; old_V_unassigned_asset_x; new_V_unassigned_asset_x; old_V_exact_asset_h_x; new_V_exact_asset_h_x | 逐件盘点实际整对象，count1，记录完整BOM、原生供应方分母及不重叠生命周期阶段，不汇总异质对象。实测结构及柜台占地多边形、每层可用层板多边形及孔洞，记录每个实体设备区间和受益者预留时间戳。摄像机使用原始不重叠实测采集并集；录像机按asset_exposure使用原采集责任及实际不重叠槽字节秒；每个对象仅一条实体时间线。记录与e完全同单位的预期寿命证据、全部历史实际暴露及最终退役；每个版本执行asset_lifetime和asset_exposure，包括独立维护运输处理。整对象终端直接净称重与组分重构互斥；本保留直接模式不得再减移除件。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 保留协议冻结时仪器原始用途，并通过purpose_change_event_ID、actual_use_purpose、actual_use_start、actual_use_end及actual_use_beneficiaries记录每次后来真实研究、普通或混合用途转变；采用complete_sources，不以最初用途永久排除。 求和前按asset_lifetime核实互斥同对象完整包范围，或仅采购制造范围加逐一实际原对象阶段数量。每阶段采原生活动、单位、自身供应方D，或已扩展已拥有原始向量证明、来源事件对象范围及已应用层；不得将单对象事件放入多对象制造商B后再除。采实际完整来源未归属和精确寿命责任人划分及历史替换所需每个新旧向量范围。 | 每资产Count1；原生D为整对象计数；每向量交换单位；几何m2、实体区间秒及驱动秒；结构柜台层板e及L同为m2*h，设备e及L同为h；摄像占地m2*h及录像机桶容量字节体积时间驱动量；终端kg；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位；完整包采购实际count1及独立原生D计数；阶段实际活动和独立阶段D采用相同已证明原生单位；已拥有阶段、对象、责任人向量及替换差额在最终Q前均为x | 每资产、暴露区间、来源寿命修订、维护事件及最终退役 | 完整对象寿命、每个历史受益者及来源版本 | 服务零售的全部自有、租赁和共享实际对象，含闭店及未用预留 | 每参考流 | 对象BOM原生D证明、几何时钟校准、不可变新旧记录及全历史对账 |
| cp_internet_access | support | internet_access | 唯一网络连接区间记录 | connection_interval_ID; provider_ID; source_ID; source_version; interval_start; interval_end; source_hours; interval_direct_h; interval_shared_h; endpoint_ID; endpoint_seconds_h; all_endpoint_seconds; exact_assigned_hours_h; D_net; B_net_x; source_exchange_unit; source_native_unit; original_owner_ID; original_pool_ID; owner_version; applied_layers; local_router_overlap_ID; remote_boundary; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 读取供应方原生连接小时范围、实际唯一时间戳区间、全部实际终端预留含失败未用及精确已归量；按network_partition独立核实完整远端来源及当地重叠排除。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 实际来源及已归h；终端预留秒；原供应方Dh；每来源交换单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每连接预留区间及供应方范围修订 | 全池，含闭店空闲失败区间 | 实际书店终端及原供应方范围 | 每参考流 | 原合同原生向量、区间终端完整性、时钟及归属证明 |
| cp_payment_authorization | support | payment_authorization | 原始购物篮支付授权原始请求记录 | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 采集每个真实购物篮支付授权原始请求的首次申请或预留、独立全责任人原生D及完整实际阶段、向量和组分记录；每个原始授权请求始于首次资源预留或申请，包括被拒、取消和重复子尝试。采用job_ownership及job_source_partition。全部实际必要当地日常工具设备及服务材料须在真实有界来源内逐项举证或列于不重叠具名卡。核验原生活动及实际已归范围，不以成功结果替代。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 实际原始任务或使用次计数及独立原生D_job计数；驱动秒；每向量交换单位及原始来源原生D单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每原始请求预留、子阶段、取消及来源修订 | 完整原始任务，含失败中止及未用预留阶段 | 实际原服务地点、供应方及全部受益者 | 每参考流 | 原生D及全责任人映射、实际执行预留范围及精确来源阶段守恒 |
| cp_retail_administration | support | retail_administration | 原始书本库存及账务管理原始任务记录 | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 采集每个真实书本库存及账务管理原始任务的首次申请或预留、独立全责任人原生D及完整实际阶段、向量和组分记录；可追溯的原始补货或对账请求，含实际失败及预留处理；排除无关支付或书本核验工作。采用job_ownership及job_source_partition。全部实际必要当地日常工具设备及服务材料须在真实有界来源内逐项举证或列于不重叠具名卡。核验原生活动及实际已归范围，不以成功结果替代。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 实际原始任务或使用次计数及独立原生D_job计数；驱动秒；每向量交换单位及原始来源原生D单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每原始请求预留、子阶段、取消及来源修订 | 完整原始任务，含失败中止及未用预留阶段 | 实际原服务地点、供应方及全部受益者 | 每参考流 | 原生D及全责任人映射、实际执行预留范围及精确来源阶段守恒 |
| cp_book_inspection | support | book_inspection | 原始ISBN、书页配齐及装订核验原始任务记录 | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 采集每个真实ISBN、书页配齐及装订核验原始任务的首次申请或预留、独立全责任人原生D及完整实际阶段、向量和组分记录；一次原始收货或退回核验请求，独立计数，不以后续样本移动或成功为准；外包或自行提供的来源均须提供完整实际阶段证据。采用job_ownership及job_source_partition。全部实际必要当地日常工具设备及服务材料须在真实有界来源内逐项举证或列于不重叠具名卡。核验原生活动及实际已归范围，不以成功结果替代。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 实际原始任务或使用次计数及独立原生D_job计数；驱动秒；每向量交换单位及原始来源原生D单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每原始请求预留、子阶段、取消及来源修订 | 完整原始任务，含失败中止及未用预留阶段 | 实际原服务地点、供应方及全部受益者 | 每参考流 | 原生D及全责任人映射、实际执行预留范围及精确来源阶段守恒 |
| cp_label_printing | support | label_printing | 原始书架价签印制原始任务记录 | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 采集每个真实书架价签印制原始任务的首次申请或预留、独立全责任人原生D及完整实际阶段、向量和组分记录；一次原始同质书架价签任务包括实际纸张、油墨或碳粉、设备生命周期、运行、准备失败及自身残余处理；这些来源不得再作为独立材料或资产重复计入。采用job_ownership及job_source_partition。全部实际必要当地日常工具设备及服务材料须在真实有界来源内逐项举证或列于不重叠具名卡。核验原生活动及实际已归范围，不以成功结果替代。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 实际原始任务或使用次计数及独立原生D_job计数；驱动秒；每向量交换单位及原始来源原生D单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每原始请求预留、子阶段、取消及来源修订 | 完整原始任务，含失败中止及未用预留阶段 | 实际原服务地点、供应方及全部受益者 | 每参考流 | 原生D及全责任人映射、实际执行预留范围及精确来源阶段守恒 |
| cp_floor_cleaning | support | floor_cleaning | 原始预订书店地面清洁服务记录 | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; shared_original_job_ID; booked_reserved_m2_h; all_booked_reserved_m2; successful_worked_m2; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | 采集每个真实预订书店地面清洁服务的首次申请或预留、独立全责任人原生D及完整实际阶段、向量和组分记录；按原始实际预订合同的正表面积计量，不按成功清洁面积计量；全部实际预订、出行、准备、中止、工具、配方、供水及污水阶段均须有完整原始证据。采用job_ownership及job_source_partition。全部实际必要当地日常工具设备及服务材料须在真实有界来源内逐项举证或列于不重叠具名卡。核验原生活动及实际已归范围，不以成功结果替代。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 原生预订预留m2及D_job m2；已清洁m2核验；驱动秒；每向量交换单位及原始来源原生D单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每原始请求预留、子阶段、取消及来源修订 | 完整原始任务，含失败中止及未用预留阶段 | 实际原服务地点、供应方及全部受益者 | 每参考流 | 原生D及全责任人映射、实际执行预留范围及精确来源阶段守恒 |
| cp_sanitary_access | support | sanitary_access | 原始卫生设施使用原始次记录 | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_facility_seconds_h; all_reserved_facility_seconds; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; accesser_visit_shift_ID; purpose_interval_start; purpose_interval_end; purpose_assignment_proof | 采集每个真实卫生设施使用原始次的首次申请或预留、独立全责任人原生D及完整实际阶段、向量和组分记录；唯一原始卫生设施使用次，含其预留及实际供水、排水和卫生清洁来源；建筑卫生管道制造仍归shop_structure。采用job_ownership及job_source_partition。全部实际必要当地日常工具设备及服务材料须在真实有界来源内逐项举证或列于不重叠具名卡。核验原生活动及实际已归范围，不以成功结果替代。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | 实际原始任务或使用次计数及独立原生D_job计数；驱动秒；每向量交换单位及原始来源原生D单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每原始请求预留、子阶段、取消及来源修订 | 完整原始任务，含失败中止及未用预留阶段 | 实际原服务地点、供应方及全部受益者 | 每参考流 | 原生D及全责任人映射、实际执行预留范围及精确来源阶段守恒 |
| cp_transport | transport | loaded_road; empty_road; idle_road | 匹配模式的实际行程货批事件责任人账 | source_ID; source_version; provider_ID; vehicle_ID; vehicle_technical_payload_kg; operational_allowable_payload_kg; actual_tare_kg; capacity_eligibility_proof; mode; segment_ID; segment_start; segment_end; actual_loaded_payload_kg; actual_distance_km; idle_seconds; consignment_ID; event_ID; original_purpose_owner_ID; original_pool_ID; owner_version; predeparture_reservation_time; frozen_reserved_payload_kg; driver_target_by_layer; driver_all_by_layer; actual_source_activity; actual_assigned_activity; assigned_scope; applied_layers; transport_B_x; transport_D; transport_native_unit; source_exchange_unit; goods_F_original_ID; asset_ID; job_ID; overlap_source_stage_ID; route_clock_ID; weigh_calibration_ID; distance_calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; source_destination | 记录实际载重、校准路线距离和通电静止时钟、独立核实技术运行允许载荷及实际皮重，以及每个来源货批事件责任人层原始出发前全受益者预留。按transport_modes匹配实际已归范围及供应方原生活动。保留失败、逆向、空驶和怠速路线，含供应商退回及实际废物资产任务运输，并明确阶段包含图。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 | kg/1000=t；km；秒/3600=h；载货t*km；空驶预留t*km；怠速预留t*h；供应方实际t*km、vehicle*km或vehicle*h；每向量交换单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位 | 每实际行程段、预留、失败逆向阶段及归属修订 | 全部原始入场、零售逆向、材料资产支持及废物路线 | 实际发运收货接收路线及供应方来源 | 每参考流 | 实际行程车辆容量原生D证明、路线覆盖及逐层完整预留守恒 |
| cp_residual | residual | discarded_book; discarded_carton; discarded_kraft; discarded_receipt; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | 实际载体库存接收及处理阶段账 | carrier_ID; source_origin_ID; original_ID; consignment_ID; event_ID; attempt_ID; return_ID; portion_ID; parent_portion_ID; state; receiver_ID; receiver_acceptance; D_dispatch_kg; R_intake_kg; U_unique_pretreatment_kg; full_completion_proof; full_B_x; full_D; full_native_unit; partial_B_x; partial_D; partial_native_unit; source_exchange_unit; actual_assigned_stage_quantity; assigned_scope; applied_layers; gross_kg; external_holder_tare_kg; net_kg; entry_time; exit_time; event_boundary_time; sample_time; sample_gross_kg; sample_tare_kg; qualified_cadence; response_configuration; gap_start; gap_end; coverage; measurement_uncertainty; stage_target_kg_h; all_stage_kg_h; completed_U_target_kg; all_completed_U_kg; original_owner_ID; original_pool_ID; owner_version; held_open_kg; condemned_added_kg; actual_returned_carrier_kg; physical_dispatch_kg; sample_exit_kg; confirmed_missing_held_kg; retained_portion_ID; retained_start_gross_kg; retained_start_tare_kg; retained_end_gross_kg; retained_end_tare_kg; retained_start_time; retained_end_time; event_free_proof; held_close_observed_kg; scale_calibration_ID; holder_asset_ID; clock_ID; overlap_source_stage_ID; job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; absence_proof; calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; request_single_carrier_state_proof; request_single_owner_pool_proof; paper_print_state; thermal_coating_scope; paper_state_mixture; receiver_paper_state_acceptance; receiver_treatment_paper_state_scope | 用校准毛重和外部容器皮重独立称实际来源发运及接收量，保留同状态载体份额身份及签署接受。按treatment_stages观察实际原始处理前U的完成及每个实际部分搬运份额轨迹；在进入退出事件边界及验证频率采校准时间质量，保留缺口。独立持有库存期末及无事件同一保留份额端点净质量变化只作核验，不得由闭合反推状态变化。实际退回废物和确认丢失分别记录。皮重容器和秤生命周期仍归实际日常资产或已证明接收方来源。无移动接收编辑替换记录，不产生实体移动。 原始来源模式互斥：RAW保留实际external_B_x；NORMALIZED用独立正原始external_D及参考单位还原external_B_x=external_z_x*external_D，保留每个实际交换单位和来源版本。这些是本协议具体原来源向量的精确别名，不是新增来源。 每个残余请求还保留独立观测的首次申请预留、原始request_ID、原生全责任人D_job、实际直接请求数及完整来源阶段向量。核实每请求仅一个载体状态及一个原始责任池；全部实际实体阶段先按固定物理方法到达精确责任人，再进B_exact_h_x，不再乘整任务计数份额。全部拒收及未完成阶段保留。 对discarded_receipt，在发运及接收关口观察保留实际已打印、未打印裁切或使用前弃置状态、热敏涂层及实际状态混合情况。读取实际签署的接收状态接受证明及完整处理状态范围，不得从废物名称、许可证或既有仅已打印来源推定接受。排除已在原支持完整生命周期来源中的全部卷芯外包份额。状态来源不相容或覆盖未知时，须具体匹配状态扩展或保持不完整。 | 完整实际载体kg；独立来源kg；秒/3600=h及部分处理kg*h；完整原生D为原始处理前kg或已证明供应方原生单位；每向量交换单位；外部来源向量交换单位及独立原始参考单位，z为交换单位/参考单位；原始残余请求计数及独立全责任人原生D_job计数；纸张打印涂层混合状态标签及签署状态范围证明为描述信息，不是数值活动单位 | 每实际发运退回接收、份额处理边界采样及库存盘点 | 全池及保留处理份额直到实际最终结果 | 实际书店废物库、载体及指定接收处理关口 | 每参考流 | 签署载体接受及完整处理证明、独立关口重量、时钟校准、轨迹覆盖及库存对账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| acceptance_and_original | failed_book_original; retail_service | Q=final_acceptance有效的不同original_ID数；N_F=F=1的不同original_ID数。C_pred=C_open+N_receipt+N_customer_return+N_internal_in-N_customer_handover-N_supplier_handover-N_internal_out-N_condemned-N_confirmed_missing；epsilon_count=C_close_observed-C_pred。遵循physical_stock和pool_and_acceptance。实际F原始来源W_F=sum(W_original_x with F=1)；N_F>0时N_F/Q与W_F/N_F仅连接一次，F的独立I_original_x另纳入。穷尽证明N_F=0时省略W_F/N_F，未知则不完整。 | original_ID; final_acceptance; F; W_original_x; W_native_D; W_native_unit; I_original_x; C_open; N_receipt; N_customer_return; N_internal_in; N_customer_handover; N_supplier_handover; N_internal_out; N_condemned; N_confirmed_missing; C_close_observed | Q及N_F为原书计数；epsilon_count核验；原始F制造入场向量 |  |
| electricity_amount | shop_electricity | 采用electricity_partition。表读数区间kWh=final_register_kWh-initial_register_kWh+reset_delta_kWh+replacement_delta_kWh，记录带符号修正；互斥功率模式kWh=sum(mean_W*delta_seconds)/3600000。E_kWh为不重叠直接及精确已归kWh之和，加每个工作、空闲设备或设施共享来源kWh乘其固定同单位完整驱动份额；省略已证明缺席的共享比率。E_MJ=3.6*E_kWh。 | source_ID; source_version; meter_ID; parent_meter_ID; contained_submeter_proof; initial_register_kWh; final_register_kWh; initial_time; final_time; reset_delta_kWh; replacement_delta_kWh; measurement_mode; mean_W; delta_seconds; direct_kWh_h; shared_kWh; mode_ID; reserved_processing_seconds_h; all_reserved_processing_seconds; reserved_device_seconds_h; all_reserved_device_seconds; served_floor_m2h_h; all_served_floor_m2h; exact_assigned_kWh_h; applied_layers; overlap_source_stage_ID; calibration_ID; clock_ID; gap_records; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | E_MJ，最终Q前的实际原始MJ |  |
| original_material_amount | corrugated_carton; kraft_cushion; receipt_paper | 按material_origin，实际正共享纸箱衬纸来源G_s_h=direct_source_kg_h+shared_source_kg*reserved_packed_m3_h/all_reserved_packed_m3；仅直接时省略比率。小票G_s_h采用不重叠实测行、空白、裁切的首次使用或使用前失败来源纸份额，以及已证明均匀面积或直接纸段模式。G_carton、G_kraft、G_receipt分别汇总对应实际来源kg。按material_source_extent，OWNED_RAW为V_material_s_x=material_owned_raw_x，PROVIDER_NATIVE为V_material_s_x=source_actual_native_activity*source_B_x/source_D。仅实际匹配kg来源证据下原生活动才等于m0_s；匹配Item(s)来源采用实际source_original_count。划分V_material_s_x=V_unassigned_material_s_x+sum_all_h(V_exact_material_s_h_x)，精确最终责任人范围及已应用层须有实际证明。Mfg_s_h_x=(G_s_h/m0_s)*V_unassigned_material_s_x+V_exact_material_s_h_x。仅无精确份额时，G_s_h/Q卡以V_material_s_x/m0_s扩展一次；否则该卡仅作连接核验，采用不重叠原始Mfg_s_h_x，不得再将G/m0用于精确份额。原始入场ID仍是既有不重叠运输指针，不是额外分子。来源实物守恒与累计责任G保持独立。 | source_ID; source_version; source_material; source_BOM; source_state; m0_s; original_net_gross_kg; original_tare_kg; original_total_area_m2; source_B_x; source_D; source_native_unit; original_inbound_x; source_portion_ID; first_use_event_ID; preuse_failure_event_ID; original_owner_ID; original_pool_ID; owner_version; direct_source_kg_h; shared_source_kg; reserved_packed_m3_h; all_reserved_packed_m3; actual_geometry; void_partition; line_rectangle_m2_h; all_line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; direct_segment_net_kg; used_area_m2; cumulative_final_origin_export_kg; current_exclusive_origin_states_kg; confirmed_missing_origin_kg; source_origin_residual_kg; scale_calibration_ID; geometry_calibration_ID; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; roll_ID; roll_paper_source_ID; roll_paper_original_net_kg; roll_G_paper_kg_h; core_ID; wrapper_ID; core_wrapper_presence_proof; support_object_BOM; support_object_count; support_B_x; support_D_count; support_native_unit; support_source_ID; support_source_version; support_scope_stage_map; support_old_f_h; support_new_f_h; support_old_V_x; support_new_V_x; support_all_history_owner_map; transport_stage_records; treatment_stage_records; support_old_source_ID; support_old_source_version; support_old_B_x; support_old_D_count; support_new_source_ID; support_new_source_version; support_new_B_x; support_new_D_count; material_source_mode; material_owned_raw_x; material_raw_extent_proof; source_actual_native_activity; source_original_count; source_native_extent_proof; V_unassigned_material_s_x; V_exact_material_s_h_x; material_owner_extent_partition; material_applied_layer_proof; support_source_mode; support_package_extent_proof; support_purchase_scope_proof; support_stage_ID; support_stage_mode; support_stage_object_ID; support_stage_scope_proof; support_stage_actual_native_activity_j; support_stage_provider_B_j_x; support_stage_provider_D_j; support_stage_native_unit_j; support_stage_owned_raw_j_x; support_stage_source_ID; support_stage_source_version; support_stage_event_ID; support_stage_attribution_level; support_stage_applied_layers; V_unassigned_support_x; V_exact_support_h_x; support_owner_extent_partition; support_exact_paper_owner_proof; support_old_V_unassigned_x; support_new_V_unassigned_x; support_old_V_exact_h_x; support_new_V_exact_h_x | G_carton、G_kraft、G_receipt为kg；V_material_s_x及Mfg_s_h_x为实际原始交换单位x；仅无精确份额模式的派生V_material_s_x/m0_s为x/kg；原入场运输指针不变 |  |
| asset_amount | shop_structure; book_rack; checkout_counter; lighting_fixture; ventilation_fan; pos_computer; payment_terminal; barcode_scanner; receipt_printer; network_router; network_modem; cctv_camera; cctv_recorder; routine_balance; waste_bin | 对每个实际object_count=1采用asset_lifetime互斥来源模式。COMPLETE_PACKAGE：V_owned_x=object_count*B_asset_x/D_asset，须证明同对象同范围完整包。STAGE_ASSEMBLY：V_purchase_x=object_count*B_asset_x/D_asset仅为采购制造，V_owned_x=V_purchase_x+sum_disjoint_j(V_stage_j_x)；供应方原生阶段采用实际阶段活动乘自身B/D，已拥有原始阶段直接保留实际x，不再除D或乘活动份额。按实际来源及寿命责任证明划分V_owned_x=V_unassigned_asset_x+sum_all_h(V_exact_asset_h_x)。最终退役前f_h=e_recorded_h/L_expected，退役时f_h=e_actual_h/sum_all_history(e_actual)。Numerator_asset_h_x=f_h*V_unassigned_asset_x+V_exact_asset_h_x。A_asset为实际f_h计数等效量之和，仅作连接核验；不得乘异质类平均向量或已归h来源。每次寿命、BOM或来源修正以delta_asset_h_x=(new_f_h*new_V_unassigned_asset_x+new_V_exact_asset_h_x)-(old_f_h*old_V_unassigned_asset_x+old_V_exact_asset_h_x)替换每个原历史分子。每个新旧向量保留同一实际对象count1、原生D及独立阶段范围。不得先把单对象事件加入多对象制造B后再除。暴露单位及全历史方法仍遵循asset_exposure。 | asset_ID; model_ID; object_set_ID; BOM; object_count; asset_source_ID; asset_version; B_asset_x; D_asset; native_unit; scope_stage_map; maintenance_source_ID; maintenance_B_x; maintenance_D; maintenance_native_unit; maintenance_actual_activity; transport_stage_records; treatment_stage_records; old_source_ID; old_version; old_B_asset_x; old_D_asset; old_f_h; new_f_h; old_V_owned_x; new_V_owned_x; geometry_vertices; void_geometry; shelf_level_ID; served_footprint_m2; reserved_shelf_m2; interval_start; interval_end; physical_interval_seconds; reserved_use_seconds_h; all_reserved_use_seconds; capture_union_m2h_h; all_capture_union_m2h; original_capture_map_ID; direct_only_proof; e_recorded_h; L_expected; lifetime_unit; all_history_actual_e; retirement_evidence; terminal_gross_kg; terminal_tare_kg; terminal_net_kg; removed_part_ID; already_contained_source_stage_ID; calibration_ID; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; bin_internal_geometry; reserved_bin_m3seconds_h; all_reserved_bin_m3seconds; capture_ID; storage_slot_ID; block_ID; block_interval_start; block_interval_end; block_reserved_byte_seconds; all_block_reserved_byte_seconds; original_capture_owner_share; capture_owner_pool_version; served_footprint_m2_h; reserved_shelf_m2_h; field_of_view_zone_ID; field_of_view_polygon; capture_time; visible_zone_reserved_shelf_m2_h; all_visible_zone_reserved_shelf_m2; instrument_purpose_at_freeze; purpose_freeze_time; sole_incremental_study_proof; purpose_change_event_ID; actual_use_purpose; actual_use_start; actual_use_end; actual_use_beneficiaries; asset_source_mode; package_extent_proof; purchase_scope_proof; stage_ID; stage_mode; stage_object_ID; stage_scope_proof; stage_actual_native_activity_j; stage_provider_B_j_x; stage_provider_D_j; stage_native_unit_j; stage_owned_raw_j_x; stage_source_ID; stage_source_version; stage_event_ID; stage_attribution_level; stage_applied_layers; V_unassigned_asset_x; V_exact_asset_h_x; asset_owner_extent_partition; exact_lifetime_owner_proof; old_V_unassigned_asset_x; new_V_unassigned_asset_x; old_V_exact_asset_h_x; new_V_exact_asset_h_x | A_shop_structure、A_book_rack、A_checkout_counter、A_lighting_fixture、A_ventilation_fan、A_pos_computer、A_payment_terminal、A_barcode_scanner、A_receipt_printer、A_network_router、A_network_modem、A_cctv_camera、A_cctv_recorder、A_routine_balance、A_waste_bin为计数等效量及逐件原始资产向量与差额；Numerator_asset_h_x及delta_asset_h_x为实际原始交换单位x，来源范围先还原再作寿命归属 |  |
| bounded_job_amount | payment_authorization; retail_administration; book_inspection; label_printing; floor_cleaning; sanitary_access; book_residual_job; carton_residual_job; kraft_residual_job; receipt_residual_job | 采用job_ownership和job_source_partition。J_payment、J_admin、J_qa、J_label为实际直接原任务数加完整共享原请求份额。J_sanitary为直接原使用次数或固定预留设施秒份额；M_clean为原始冻结预订预留m2之和，不得用successful_worked_m2。独立原生全责任人D_job保持不变。对每原始来源阶段B_job_all_x=B_unassigned_job_x+sum_allh(B_exact_h_x)；B_job_h_x=(q_job_h/D_job)*B_unassigned_job_x+B_exact_h_x，原生归一化来源组分先按独立source_native_D还原，再作此一次划分。精确责任人范围不得再受任务份额。全部来源运输、处理和资产先用匹配物理方法。 残余J_book_residual_job、J_carton_residual_job、J_kraft_residual_job、J_receipt_residual_job采用相同原始全责任人任务计数及来源阶段划分，U完整及实际部分搬运物理来源遵循treatment_stages。其完整原始来源含实际运输一次，不得再通过独立运输或实体废物发运卡扩展。 | job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; shared_original_job_ID; reserved_line_seconds_h; all_reserved_line_seconds; reserved_facility_seconds_h; all_reserved_facility_seconds; booked_reserved_m2_h; all_booked_reserved_m2; successful_worked_m2; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_exchange_unit; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; original_owner_ID; original_pool_ID; owner_version; applied_layers; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; overlap_source_stage_ID; absence_proof; calibration_ID; clock_ID; gaps | J_payment、J_admin、J_qa、J_label、J_sanitary为原任务使用次计数；M_clean为预留m2；带单位原始B_job_h_x；J_book_residual_job、J_carton_residual_job、J_kraft_residual_job、J_receipt_residual_job为原始请求计数 |  |
| network_amount | internet_access | H_net=sum(interval_direct_h+interval_shared_h*endpoint_seconds_h/all_endpoint_seconds)，仅用于实际正共享区间；仅直接时用interval_direct_h，精确FINAL_OWNER从exact_assigned_hours_h开始。采用network_partition及原始B_net_x/D_net一次。 | connection_interval_ID; provider_ID; source_ID; source_version; interval_start; interval_end; source_hours; interval_direct_h; interval_shared_h; endpoint_ID; endpoint_seconds_h; all_endpoint_seconds; exact_assigned_hours_h; D_net; B_net_x; source_exchange_unit; source_native_unit; original_owner_ID; original_pool_ID; owner_version; applied_layers; local_router_overlap_ID; remote_boundary; clock_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version | H_net为h及原始网络来源向量 |  |
| transport_amount | loaded_road; empty_road; idle_road | 每来源段原始载货活动=(actual_loaded_payload_kg/1000)*actual_distance_km；空驶活动=actual_distance_km；通电怠速活动=idle_seconds/3600。从已证明范围的actual_assigned_activity或SOURCE层actual_source_activity开始，仅按transport_modes以同模式driver_target_by_layer/driver_all_by_layer应用剩余层。分别汇总T_loaded为t*km、T_empty为vehicle*km、T_idle为vehicle*h；原始transport_B_x/transport_D按每个匹配原生单位扩展。资产支持材料来源在自身固定责任寿命方法前取得实际原始目的份额，不得再作为独立零售运输来源重复计入。 | source_ID; source_version; provider_ID; vehicle_ID; vehicle_technical_payload_kg; operational_allowable_payload_kg; actual_tare_kg; capacity_eligibility_proof; mode; segment_ID; segment_start; segment_end; actual_loaded_payload_kg; actual_distance_km; idle_seconds; consignment_ID; event_ID; original_purpose_owner_ID; original_pool_ID; owner_version; predeparture_reservation_time; frozen_reserved_payload_kg; driver_target_by_layer; driver_all_by_layer; actual_source_activity; actual_assigned_activity; assigned_scope; applied_layers; transport_B_x; transport_D; transport_native_unit; source_exchange_unit; goods_F_original_ID; asset_ID; job_ID; overlap_source_stage_ID; route_clock_ID; weigh_calibration_ID; distance_calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; source_destination | T_loaded、T_empty、T_idle及不重叠原始目的运输原始向量 |  |
| residual_amount | discarded_book; discarded_carton; discarded_kraft; discarded_receipt | D_carrier为唯一载体事件的实际D_dispatch_kg发运之和；不得再扣库存或退回。H_pred=held_open_kg+condemned_added_kg+actual_returned_carrier_kg+delta_retained_net_kg-physical_dispatch_kg-sample_exit_kg-confirmed_missing_held_kg。delta_retained_net_kg=sum((retained_end_gross_kg-retained_end_tare_kg)-(retained_start_gross_kg-retained_start_tare_kg))，仅用于独立识别、同一无事件保留份额，具备两端时间及校准。epsilon_held=held_close_observed_kg-H_pred；正为实物超出预测，负为实物短缺。不得由epsilon反推delta。原始完整处理仅以唯一U_unique_pretreatment_kg扩展匹配full_B_x/full_D。每个实际观测样本的net_kg_i=sample_gross_kg_i-sample_tare_kg_i，time_i=sample_time_i；进入退出和事件边界样本采用同名序列。部分阶段kg*h=sum(((net_kg_i+net_kg_next)/2)*(time_next-time_i)/3600)，覆盖全部不重叠观测区间；传播采样时钟不确定性及缺口并保留事件边界谱系。每个共享下层按treatment_stages跟随完成U或相同实际kg*h。D、R、U与结果编辑保持独立。 | carrier_ID; source_origin_ID; original_ID; consignment_ID; event_ID; attempt_ID; return_ID; portion_ID; parent_portion_ID; state; receiver_ID; receiver_acceptance; D_dispatch_kg; R_intake_kg; U_unique_pretreatment_kg; full_completion_proof; full_B_x; full_D; full_native_unit; partial_B_x; partial_D; partial_native_unit; source_exchange_unit; actual_assigned_stage_quantity; assigned_scope; applied_layers; gross_kg; external_holder_tare_kg; net_kg; entry_time; exit_time; event_boundary_time; sample_time; sample_gross_kg; sample_tare_kg; qualified_cadence; response_configuration; gap_start; gap_end; coverage; measurement_uncertainty; stage_target_kg_h; all_stage_kg_h; completed_U_target_kg; all_completed_U_kg; original_owner_ID; original_pool_ID; owner_version; held_open_kg; condemned_added_kg; actual_returned_carrier_kg; physical_dispatch_kg; sample_exit_kg; confirmed_missing_held_kg; retained_portion_ID; retained_start_gross_kg; retained_start_tare_kg; retained_end_gross_kg; retained_end_tare_kg; retained_start_time; retained_end_time; event_free_proof; held_close_observed_kg; scale_calibration_ID; holder_asset_ID; clock_ID; overlap_source_stage_ID; job_ID; original_request_ID; first_application_time; first_reservation_time; job_type; job_scope; original_all_owner_activity_map; D_job; D_job_unit; direct_original_count_h; child_attempt_ID; attempt_state; actual_stage_ID; stage_start; stage_end; B_job_all_x; B_unassigned_job_x; B_exact_h_x; source_ID; source_version; source_native_D; source_native_unit; source_actual_activity; source_assigned_scope; constituent_BOM; local_remote_scope; transport_stage_records; treatment_stage_records; asset_stage_records; absence_proof; calibration_ID; gaps; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; request_single_carrier_state_proof; request_single_owner_pool_proof; paper_print_state; thermal_coating_scope; paper_state_mixture; receiver_paper_state_acceptance; receiver_treatment_paper_state_scope | D_discarded_book、D_discarded_carton、D_discarded_kraft、D_discarded_receipt为kg；epsilon_held核验；原始完整及部分处理向量 |  |
| final_inventory | 所有清单行 | 采用completion_once：final_x=(raw_core_x+sum_disjoint_external_raw_x+sum_historical_replacement_delta_x)/Q，按来源事件对象阶段责任人池版本去重。raw_core_x含实际F制造及独立F入场、当地电力材料和各实际资产支持物流处理分支，并分别遵循自身方法。每个B_x/D具备独立正原生分母；归一化z_x*D先还原再相加，原始B不得再次还原。实体废物发运卡描述移动，不能把全部D自动连接到完整处理供应方；仅独立核实U及部分来源表征处理。Q>0及完整身份、来源、未知量和责任历史为前提。 raw_core_x为acceptance_and_original、electricity_amount、original_material_amount、asset_amount、bounded_job_amount、network_amount、transport_amount、residual_amount已经形成的兼容原始总和；historical_replacement_delta_x为asset_amount实际差额。external_B_x、external_z_x、external_D为协议采集的原来源别名，逐一对账其唯一既有核心支持来源。external_raw_x仅定义为经精确来源事件阶段池版本比对、不属于raw_core_x的来源范围；所有必要来源已在raw_core_x时外部和为空。每个寿命修正或先替换旧核心条目再求和，或仅以匹配差额加在未替换旧条目旁，两模式互斥，不得同时执行。external_reference_unit与external_exchange_unit分别保留。不准入任意未说明的补全模块。 roll_support_amount将每个不重叠完整卷芯外包物原始生命周期来源纳入一次；这些来源排除在独立运输及废物来源和之外。 | Q; N_F; E_MJ; G_carton; G_kraft; G_receipt; A_asset; J_payment; J_admin; J_qa; J_label; J_sanitary; M_clean; H_net; T_loaded; T_empty; T_idle; D_carrier; raw_core_x; external_B_x; external_D; external_z_x; historical_replacement_delta_x; source_ID; event_ID; asset_ID; actual_stage_ID; original_owner_ID; original_pool_ID; owner_version; C_core; C_wrapper | 每一验收参考服务的final_x，按实际交换属性单位分别表达 |  |
| roll_support_amount | receipt_roll_core; receipt_roll_wrapper | m_roll=roll_paper_original_net_kg，f_h=roll_G_paper_kg_h/m_roll，采用同一原来源G及m0。每个support_object_count=1。按roll_support_lifecycle的COMPLETE_PACKAGE，仅实际证明同对象同范围完整来源时V_owned_support_x=support_object_count*support_B_x/support_D_count。STAGE_ASSEMBLY中该count1及原生D项仅为采购制造；其余每个已归原对象阶段以实际原生活动乘自身B/D纳入一次，或直接保留实际已扩展原始x；不得再将这些单对象阶段除制造support_D_count。划分V_owned_support_x=V_unassigned_support_x+sum_all_h(V_exact_support_h_x)，Numerator_support_h_x=f_h*V_unassigned_support_x+V_exact_support_h_x，精确份额不再乘G/m_roll。C_core、C_wrapper为实际f_h计数等效量之和，仅作连接。每个新旧历史分子及delta_support_h_x遵循roll_support_lifecycle，保留原始count1及各实际独立原生阶段分母。已证明对象缺席时省略该支；实际正m_roll及凡计算的每个D仍为必要。 | source_ID; source_version; source_material; source_BOM; source_state; m0_s; original_net_gross_kg; original_tare_kg; original_total_area_m2; source_B_x; source_D; source_native_unit; original_inbound_x; source_portion_ID; first_use_event_ID; preuse_failure_event_ID; original_owner_ID; original_pool_ID; owner_version; direct_source_kg_h; shared_source_kg; reserved_packed_m3_h; all_reserved_packed_m3; actual_geometry; void_partition; line_rectangle_m2_h; all_line_rectangle_m2; exclusive_blank_cut_m2; shared_blank_cut_m2; uniformity_evidence; direct_segment_net_kg; used_area_m2; cumulative_final_origin_export_kg; current_exclusive_origin_states_kg; confirmed_missing_origin_kg; source_origin_residual_kg; scale_calibration_ID; geometry_calibration_ID; source_input_mode; external_B_x; external_z_x; external_D; external_reference_unit; external_exchange_unit; external_source_ID; external_source_version; roll_ID; roll_paper_source_ID; roll_paper_original_net_kg; roll_G_paper_kg_h; core_ID; wrapper_ID; core_wrapper_presence_proof; support_object_BOM; support_object_count; support_B_x; support_D_count; support_native_unit; support_source_ID; support_source_version; support_scope_stage_map; support_old_f_h; support_new_f_h; support_old_V_x; support_new_V_x; support_all_history_owner_map; transport_stage_records; treatment_stage_records; support_old_source_ID; support_old_source_version; support_old_B_x; support_old_D_count; support_new_source_ID; support_new_source_version; support_new_B_x; support_new_D_count; material_source_mode; material_owned_raw_x; material_raw_extent_proof; source_actual_native_activity; source_original_count; source_native_extent_proof; V_unassigned_material_s_x; V_exact_material_s_h_x; material_owner_extent_partition; material_applied_layer_proof; support_source_mode; support_package_extent_proof; support_purchase_scope_proof; support_stage_ID; support_stage_mode; support_stage_object_ID; support_stage_scope_proof; support_stage_actual_native_activity_j; support_stage_provider_B_j_x; support_stage_provider_D_j; support_stage_native_unit_j; support_stage_owned_raw_j_x; support_stage_source_ID; support_stage_source_version; support_stage_event_ID; support_stage_attribution_level; support_stage_applied_layers; V_unassigned_support_x; V_exact_support_h_x; support_owner_extent_partition; support_exact_paper_owner_proof; support_old_V_unassigned_x; support_new_V_unassigned_x; support_old_V_exact_h_x; support_new_V_exact_h_x | C_core、C_wrapper为计数等效连接量；V_owned_support_x、Numerator_support_h_x、delta_support_h_x为实际原始交换单位x |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| edition_admission | 所有清单行 | 逐实际版权页、印次、完整配页及供应商整书BOM核验，依据该印次解决实际来源差异。历史192与176页冲突仅属于盖茨比案例，不要求所有类别成员解决该特定冲突。不得从公开元数据推断组成或现场质量。已分配ISBN时，其实际值为溯源证据，不能代替印次配页证明。 | 实际批次原件、独立配页记录及来源阶段BOM覆盖 |
| quantity_lineage | 所有清单行 | 全部采集字段保留带类型原始单位、实际状态介质、区间及唯一原始谱系，凡计算的D/L/Q均须为正。仅完整证明缺席的条件来源可省略；未知则不完整。按协议实测，标称值及平衡余差不能替代实际数量。 | 校准、原始读数轨迹、时钟覆盖、不确定性及独立核验 |
| source_package_completeness | 所有清单行 | 按全部真实组分阶段、原生D及实际已归范围核实每个实际完整实体对象或有界服务。供应方网页不能证明LCI。每个必要日常对象、供应方远端来源、失败空闲逆向阶段和载体处理只计一次。书店、装订、活动、学校、文具及其他受益者均保留在共享分母。 | 原始范围BOM原生向量、重叠图及来源阶段守恒 |
| bilingual_machine_quality | 所有清单行 | 实际中英文参考、行身份方向类型名称属性单位公式基准、规则条件、协议12字段、原始列表、Inputs及源表Used for必须实质一致。未绑定行在使用前须实际官方原始状态名称属性单位介质核验。候选对齐或有限检查不能建立科学批准。 | 独立实际解析字段审查、原始身份receipt哈希及科学评审记录 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| reference_validity | retail_service | 要求同一准入实际完整版本及最终原书ID的Q>0；不得重复扣撤销或因转售状态变化新增计数。保留全部失败零产出原始池。 |  |
| balance_and_fate | 所有清单行 | 要求独立实物数量及载体kg库存核验，实物减预测符号一致，状态变化须实测，确认丢失及未解余差分别保留。S/F/T/O及接收责任续接必须闭合，不得把外部保留失败变废物或把隔离变撤销销售。 |  |
| native_coverage | 所有清单行 | 全部实际核心支持资产运输及完整部分处理来源须具备固定实际执行方法、带类型原始B/D、原责任人池版本及完整下层驱动量。精确已归量保留实际量，不再乘责任任务寿命份额。完整证明缺席仅省略缺席支；未知保持不完整。 |  |
| machine_projection | 所有清单行 | 每个卡过程协议规则来源ID及协议12语义列均须进入实际双语解析业务字段。强制普通段落义务已纳入这些支持规则表；仅生成源保留、schema及fingerprint不足。官方行绑定及独立科学翻译评审待定时不能发布。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 仅作为满足相同准入的增量RETAIL服务；另列GOODS系统可按原始S来源加其完整生产及I一次 |
| allowed_use | 完整实际数据及原生来源匹配后进行同版本路线的透明建模 |
| excluded_use | 不得代表整类62251、不相容实体产品装订路线或整体书本环境声明；不得由候选或有限检查推定批准 |
| required_metadata | 全部必需限定信息、原始来源参考单位B/D、责任事件阶段版本和共享受益者 |
| required_quality_disclosure | 公开来源冲突、身份未绑定、现场缺口、不确定性、寿命修订和全部排除；完整性未知不得标完整 |
| update_trigger | 印次BOM、渠道设备、受益者、来源阶段、退回验收、寿命或处理结果变化即替换原始相关版本 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-62251 | official_guidance | UNSD CPC Version3.0 subclass62251, explanatory note: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62251 | 确认印刷书组322及其他所列印刷品文具组的专营贸易分类；本准入文学小说平装书类别范围更窄。 |
| penguin-gatsby | handbook | Penguin, The Great Gatsby, ISBN9780141182636, current paperback Details, published27/02/2025: https://www.penguin.co.uk/books/56606/the-great-gatsby-by-fitzgerald-f-scott/9780141182636 | 仅支持出版方原始版本身份及192页配置；标称尺寸质量不是实际批次BOM或LCI数量。 |
| wells-gatsby | handbook | P&G Wells Booksellers, The Great Gatsby product page, SKU9780141182636: https://www.pgwells.co.uk/shop/classics/the-great-gatsby-3/ | 支持实际专营销售及冲突的176页元数据；不证明2025对应印次、柜台库存或环境清单。 |
| wells-about | handbook | P&G Wells Booksellers, About: https://www.pgwells.co.uk/about/ | 支持真实11CollegeStreet实体书店历史和场址背景；不证明当前实测几何、无供热或分店流量。 |
| ghg-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard2011, sections6.3.4,7.2,9.2, Tables9.1/9.2 (PDF pages33–36,64–67): https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 支持服务功能单位、声明边界及划分物理分配的一般原则。具体PCR方程、资产纳入及无服务设备路线为作者方法，不是来源规定默认值，也非全面合规声明。 |
