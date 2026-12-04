---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fish-and-other-seafood
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 含商品的日本拟沙丁鱼橄榄油罐头互联网到门零售

## 1. 范围与适用性

本候选方法覆盖全新原封金属罐热保存Sardinops melanostictus日本拟沙丁鱼及特级初榨橄榄油，实际含水海盐水性天然烟熏液配方，六同质罐一次性私人家庭连续美国公路到门网络订单，适用受支持的scope_route及class_scope规则。品牌SKU罐装量地区批次、捕捞产地方法工厂、鱼油水盐烟熏完整配方及原罐包装BOM定义g，不设WildPlanet/4.4oz/北太平洋日本门槛。须独立批次物种确认S.melanostictus，案例S.sagax或S.melanostictus不证明批次，未知混种不完整。参考是在真实六罐订单内一合格罐且纳入商品来源，不用订单Q或每罐六服务。成功失败原制造W/I一次及收货前真实全模式、后实际公路服务支持去向保留。实际退货价格退款条款版本起点截止事前采集，案例30天500美元非通用。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-fish-and-other-seafood |
| classification_refs | CPC 3.0 62324; narrower |
| covered_products | 全新原封金属罐热保存Sardinops melanostictus日本拟沙丁鱼及特级初榨橄榄油，实际含水海盐水性天然烟熏液配方，六同质罐一次性私人家庭连续美国公路到门网络订单；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他或未确认种含S.sagax、活鲜冷冻其他配方容器；订阅其他包混SKU开罐分装自提柜台企业批发二手；无扩展的后非公路 |
| representative_product | Wild Planet特级初榨橄榄油野生沙丁鱼罐头；4.4oz标签；仅独立确认的日本拟沙丁鱼批次子集；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 加工保藏鱼；一次性网络订单、真实六罐包、常温履约及首次零售接收后地面公路到门配送 |
| market_state | 新制未开启完整罐，私人消费者最终到门验收；不声称已观测交易或供应方 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品的一罐验收合格密封 橄榄油日本拟沙丁鱼罐头网络到门零售服务 |
| How much | 真实六罐订单内的一项罐级服务；Q为独立有效验收罐数 |
| How well | 完整且身份正确的新罐、批次/物种和实际标签验收；私人消费者最终有效销售 |
| How long or cycle | 原始采购/订单批次至适用实际合同起点的退回窗口及全部案件关闭，并替换迟报历史 |
| reference_flow_link | retail_reference |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品的一罐验收合格密封 橄榄油日本拟沙丁鱼罐头网络到门零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | SKU; lot_ID; species_confirmation; label_revision; six_pack_ID; original_purchase_time; terms_version; return_trigger_event; return_trigger_timestamp; actual_return_window; contractual_deadline; private_consumer_purpose; door_acceptance; original_owner_history; source_scope_version; final_snapshot |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | Rule |
| --- | --- | --- | --- | --- |
| measure_reference | retail_reference | 物品数量 | Item(s) | 参考数量为1 Item(s)服务；由cp_accept独立采Q；cal_accept固定一罐最终有效验收。 |
| measure_basis | 所有清单行 |  |  | 各数量采用每参考流及reference_flow基准类型。原生分子维度、归属和Q分别保留；不得二次归一。各协议给定原始单位。 |
| measure_waste | residual_dispatch; residual_treatment | 质量 | kg | 发运整袋总kg区别于唯一原始处理前完全处理kg；必须独立实测D/R/U及实物退回。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 新制密封准入批次罐及原厂包装在供应方关口的制造；原始运入单列 |
| starting_condition_role | upstream_product_input |
| product_classification_scope | 窄于CPC3.0 62324，212组保藏鱼，遵循父623新货网络到门配送 |
| recursive_input_rule | 保留原商品/来源谱系及服务阶段；同类服务输入须证实关口互斥，不得递归或替代Q |
| upstream_dataset_requirement | 实际原生商品W和独立运入I，加范围准确的有界服务来源，具有完整阶段/归属/原生计量 |
| disclosure | 含商品约定；候选未绑定/现场/科学待审；仅为候选路线 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| scope_route | 所有清单行 | 准入恰六同质新原封金属罐热保存Sardinops melanostictus及特级初榨橄榄油含实际水海盐水性天然烟熏液配方的一次性网络订单，实际准入收货后公路送连续美国私人非经营门口。品牌装量地区捕捞产地依自身实际g变化，不设WildPlanet/4.4oz或宣传捕捞产地门槛。逐批须标签BOM原料罐包及独立供应物种证明关联批次，S.sagax未知混种不重贴；完整配方原来源含鱼油水盐烟熏，不推比例或营养质量系数。参考在实际六罐订单内一最终合格罐，不是可单罐下单或订单数分母。含商品whole_service_sources/W/I/stage_registry及全部真实尝试拒收退回去向一次保留。排除订阅其他罐数混SKU其他鱼状态配方开罐分装自提柜台企业批发即使自用；后续同原件私人合格再售须全历史。实际订单条款决定退货时钟价格退款，不套商家案例30天500美元，冲突未明保持未完成。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | wildplanet-sardines; un-cpc623; un-cpc62324 |
| class_scope | 所有清单行 | 可复用类别：全新原封金属罐热保存Sardinops melanostictus日本拟沙丁鱼及特级初榨橄榄油，实际含水海盐水性天然烟熏液配方，六同质罐一次性私人家庭连续美国公路到门网络订单。品牌SKU罐装量地区批次、捕捞产地方法工厂、鱼油水盐烟熏完整配方及原罐包装BOM定义g，不设WildPlanet/4.4oz/北太平洋日本门槛。须独立批次物种确认S.melanostictus，案例S.sagax或S.melanostictus不证明批次，未知混种不完整。参考是在真实六罐订单内一合格罐且纳入商品来源，不用订单Q或每罐六服务。成功失败原制造W/I一次及收货前真实全模式、后实际公路服务支持去向保留。实际退货价格退款条款版本起点截止事前采集，案例30天500美元非通用。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc623; un-cpc62324; wildplanet-returns; wildplanet-sardines |
| lot_admission | original_success; original_failure; retail_reference | 准入前保留实罐照片、SKU、lot、罐体配置、标签修订、配料及制造商追溯记录，并取得与 lot_ID 关联的供应方物种确认。官网列出 Sardinops sagax 或 Sardinops melanostictus，不能确定实际批次。整罐来源BOM保留橄榄油、水、海盐与水性天然烟熏香料，不编造比例。实际产地、捕捞路线和工厂须独立核对；北太平洋/日本及渔法营销说明不证明具体批次。不明、混合或冲突批次保持未完成，不得改标。标称4.4oz、每份3oz/85g、鱼条数、单鱼重量及营养值均不作为实测运输/净质量或LCI因子。 | wildplanet-sardines |
| gates_and_acceptance | retail_reference |从每个原罐及供应方出厂包装的制造开始，经原始运入到首次零售接收关口，纳入网络展示/订单捕获、接受或取消、支付、储存、拣配包装、全部配送尝试、拒收、零售商授权退回及最终残余物处置。服务终点须同时满足：门口交付的罐头完整且身份正确，以及适用的实际合同起点退回窗口和全部未结案件结束后的有效最终销售；零售商负责的废物完成处理继续追踪到交付后。历史Wild Planet案例政策规定从原始购买日起30日内退回，须原包装、未使用且未损坏，并由客服授权退货标签；折扣后超过500美元的订单有退款/换货限制。独立配送退回专页还规定仅正价商品可退款、促销商品不可退款；退回运费可退，收到损坏商品须立即联系客服。比较商品页摘要、独立政策和实际已接受订单条款版本、价格/促销状态、原始购买时间及授权记录。退款/退回资格冲突或未解决时保持待定，不默认有效验收或零退回；不编造例外许可或期限。未结、争议及迟报案件阻止最终关闭，解决后重开原历史。排除顾客使用/食用、顾客设备操作和最终验收后顾客自主决定的处置；顾客发起但由零售商负责的再配送/取回仍纳入。 逐实际卖方/订单在评定结果前冻结governing_terms_ID、有效版次和独立认证的合同接受。记录实际退货触发事件、时间戳、适用窗口及计算后的合同截止；仅当该确切适用合同证明时才采用购买日起算及历史30天/500美元/正价条件。其他卖方用自身核实条件执行同一固定结案方法；合同冲突未解则阻断最终Q。 | wildplanet-sardines; wildplanet-returns; un-cpc623 |
| whole_service_sources | 所有清单行 | 本服务包含商品本身，不属于增量零售服务。服务输入卡须为范围真实且分别有界的外购服务，不是费用因子或不透明的全部支持资源向量。采用前取得实际合同及供应方来源，明确其准确原生单位、完整原始环境分子 V_source、独立实测原生参考量 D_source、目标归属前采用的完整来源规模 B_source、阶段成员和全部受益方日志。此处不声称已取得供应方或完整来源。实际范围、阶段、D_source、V_source 或绑定缺失即未完成。完整来源主张必须展开底层实际公用资源、耗材、资本、维修、计量、人员支持、运输、排放及终端阶段的原始身份、单位和证据。已含阶段不得再次作为前景交换相加。核对来源配置、地域、状态和期间适用性；不得用合同名称掩盖来源或能力不符。 |  |
| stage_registry | 所有清单行 | 维护唯一不可变 stage_ID/resource_ID/source_ID/版本注册表。W涵盖捕捞、配料、罐体和原厂外包装制造至供应方发运关口；I仅涵盖供应方关口至首次零售接收，包含实际境外运输方式和消耗但未完成的运入阶段。W排除I及全部零售接收后的载体去向。数字服务排除顾客设备使用，包含零售商网络/通信、托管及订单管理。场所供给涵盖建筑壳体/固定装修、货架、环境调节、照明、用水、卫生设施运行和场所清洁及其实际互斥供应/去向；拣配涵盖操作设备、秤、打印机、耗材来源和拣配/包装/QA人员，排除场所来源已含阶段。承运涵盖实际正向/退回包裹运输；废物载体收运仅在明确注册时归该来源。处理排除全部承运以及全部收集袋制造/运入，后者归拣配来源的首次使用阶段。修正来源范围时，替换受影响的原向量阶段，经未变的原生 D_source 和原归属传播；只有独立实测 D_source 修正才能改变 D_source。 |  |
| residual_scope | residual_dispatch; residual_treatment; residual_partial | 所保留残余物路线将实际报废罐、其内容物、废包装及清理吸附材料收集入逐一标识的密封混合零售残余物袋；废物质量排除可复用收集容器。每袋为一个真实完整复合载体，不将所含物质再次重复列入。不默认食品回收抵扣。取得实际接收方/路线准入证据；不声称已有合格接收方。事故泄漏但被袋内收集的物质仍属于同一实测袋及原罐谱系，不推定为基本流排放。分别运出的材料、游离液体外运或向外界释放均为未解决范围例外，须在数据集符合前补足各自准确身份、定量方法和来源；缺失材料不得当作未发生。每个实际使用的袋和吸附物来源在首次使用或使用前损失时归入拣配，即使发运/处理均为零。可复用容器计入拣配资本，并有独立皮重/寿命/去向，不再列为废物交换。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| supply | 原商品及原始运入物流 | required | 实际所选路线，须发生/未发生证据 | foreground | 每参考流 |
| digital | 网络店面与支付 | required | 实际所选路线，须发生/未发生证据 | foreground | 每参考流 |
| fulfillment | 常温场所与拣配包装 | required | 实际所选路线，须发生/未发生证据 | foreground | 每参考流 |
| carriage | 到门配送、拒收与授权退回 | required | 实际所选路线，须发生/未发生证据 | foreground | 每参考流 |
| residual | 受控残余物移动与处理 | required | 实际所选路线，须发生/未发生证据 | foreground | 每参考流 |
| acceptance | 最终有效罐级零售验收 | required | 实际所选路线，须发生/未发生证据 | foreground | 每参考流 |

### 过程：原商品及原始运入物流 (`supply`)

#### 输入

##### 产品流

###### 成功原罐制造 (`original_success`)

N_S / Q；cal_goods。这是成功原商品至供应方发运的制造，含实际原厂包装BOM，排除I及接收后去向。

- 选定流：含水、海盐与水性天然烟熏香料的新制原封热保存特级初榨橄榄油日本拟沙丁鱼罐头
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_S / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_original`
- 来源：wildplanet-sardines

###### 失败原罐制造恢复 (`original_failure`)

N_F / Q；cal_goods。按原始新制密封状态恢复不可逆失败原罐；当前破损/湿袋质量不替代原始W。

- 选定流：含水、海盐与水性天然烟熏香料的新制原封热保存特级初榨橄榄油日本拟沙丁鱼罐头
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_original`
- 来源：wildplanet-sardines

###### 已执行原始运入货运指令 (`inbound_execution`)

N_inbound / Q；cal_roots。仅将当前原始W/I来源责任以S或F归属于本C的已执行原罐计一次；O数量/向量保持悬置，T将Count及I一并转给已确认后续归属。N_inbound与I采用完全相同的当前原始归属集合，不用含已转出T的完整执行批次数；来源root/段构建其I向量，不重复完整root。N_inbound独立于Q及实际接收罐数。

- 选定流：已执行原罐供应方至首次零售接收的运入移动服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_inbound / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_inbound`
- 来源：

###### 已消耗未完成运入容量 (`inbound_capacity`)

H_inbound / Q；cal_source。一个实物预留时钟包含取消/未完成且未执行的消耗；即使完成root为零，仍保留实际来源及全部归属原始预留小时。

- 选定流：原始运入执行前已消耗的预留物流容量
- 流属性/单位：时间 / h
- 数量规则：H_inbound / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_inbound`
- 来源：

### 过程：网络店面与支付 (`digital`)

#### 输入

##### 产品流

###### 托管网络订单容量 (`cloud_service`)

C_cloud / Q；cal_source。包含零售商网页会话、订单/取消及客服通信，含失败会话；固定完整来源包含已映射网络/数据存储阶段，它们先保留自身原生规模，再应用一次vCPU小时归属层。

- 选定流：预留托管网络店面vCPU容量服务
- 流属性/单位：处理器容量时间 / vCPU*h
- 数量规则：C_cloud / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_cloud`
- 来源：

###### 已执行支付操作 (`payment_execution`)

N_pay / Q；cal_payment。每次实际操作为一个类型不可变请求；拒绝和失败操作保留来源资源。

- 选定流：已执行的零售商支付网关操作请求
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_pay / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_payment`
- 来源：

###### 已消耗的非请求支付容量 (`payment_capacity`)

H_pay / Q；cal_source。这是实际同设备待机/预留时间，排除payment_execution已归属请求的阶段区间。

- 选定流：已执行请求之外已消耗的预留支付后台容量
- 流属性/单位：时间 / h
- 数量规则：H_pay / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_payment`
- 来源：

### 过程：常温场所与拣配包装 (`fulfillment`)

#### 输入

##### 产品流

###### 托管常温履约单元供给 (`facility_capacity`)

A_facility / Q；cal_source；asset_history。实测预留净地板面积时间为原生服务，包含失败/留存/闭店时段预留，不是罐数。所需实际完整范围及阶段排除固定于stage_registry。

- 选定流：托管常温履约中心净地板容量供给
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_facility / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_facility`
- 来源：

###### 已消耗常温拣配包装及QA服务 (`handling_service`)

H_handling / Q；cal_source；cal_consumables。实际员工作业时钟覆盖失败/返工/取消/清洁及真实包装/袋首次使用；完整来源包含其操作设备、计量和耗材来源，不含场所已承担阶段或外部承运/处理。

- 选定流：专用常温罐接收拣选包装及QA操作服务
- 流属性/单位：人员时间 / person*h
- 数量规则：H_handling / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_handling`
- 来源：

### 过程：到门配送、拒收与授权退回 (`carriage`)

#### 输入

##### 产品流

###### 已执行到门或退回指令 (`parcel_execution`)

N_parcel / Q；cal_roots。每个原始目标专属指令计一次及其实际已分配root向量；失败尝试和授权退回仍为真实指令。废物收运root仅在阶段范围互斥注册后纳入。

- 选定流：已执行零售商授权地面公路包裹货运指令
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_parcel / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_parcel`
- 来源：

###### 已消耗未执行到门运输容量 (`parcel_capacity`)

H_parcel / Q；cal_source。保留专用原始预留时钟和真实未移动准备/等待资源；真实消耗不以完成root数为前提。

- 选定流：执行前已消耗的原始预留公路包裹发运容量
- 流属性/单位：时间 / h
- 数量规则：H_parcel / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_parcel`
- 来源：

### 过程：受控残余物移动与处理 (`residual`)

#### 输入

##### 产品流

###### 原始份额残余物完全处理 (`residual_treatment`)

U_target / Q；cal_waste。最终完成的唯一原始处理前kg，有独立全来源D_U及向量，区别于发运/入库，排除重复部分处理阶段。

- 选定流：唯一原始处理前密封零售残余物袋份额的完全处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_target / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`
- 来源：

###### 已消耗未完成残余物处理线服务 (`residual_partial`)

H_partial / Q；cal_waste；cal_source。实际专用准备、接收入库/等待/中断/部分实物处理时钟随原载体归属，即使U=0仍保留；后续完成须跨历史替换阶段。

- 选定流：完整份额完成前已消耗的专用残余物处理线容量
- 流属性/单位：时间 / h
- 数量规则：H_partial / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`
- 来源：

#### 输出

##### 废物流

###### 已发运完整残余物袋 (`residual_dispatch`)

D_dispatch / Q；cal_waste。独立实测完整载体总kg包含实际袋及袋内保留物，排除可复用容器皮重；不等于接收入库R或完全处理U。

- 选定流：含报废沙丁鱼罐及保留包装清理材料的密封混合零售残余物袋
- 流属性/单位：质量 / kg
- 数量规则：D_dispatch / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_residual`
- 来源：

### 过程：最终有效罐级零售验收 (`acceptance`)

#### 输出

##### 产品流

###### 最终有效罐级服务 (`retail_reference`)

1 Item(s)；cal_accept。真实六罐网络订单中一罐最终验收对应一项服务。

- 选定流：含商品的一罐验收合格密封 橄榄油日本拟沙丁鱼罐头网络到门零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：fixed_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：method_formula
- 采集协议：`cp_accept`
- 来源：wildplanet-sardines

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| original_ownership | original_success; original_failure; inbound_execution; inbound_capacity | 将 can_ID 的原始责任与当前实物保管分别记账。任一快照下，每个原罐只能属于S（当前唯一有效最终消费者销售）、F（无合格销售且不可逆损失/报废）、T（携带全部来源/归属历史继续转出的原罐）或O（未解决的在库/退回/在途原罐）之一。S/F原罐数须独立观测，不固定为Q。W和I仅随S或F原罐承担一次；O连同全部已消耗零售资源保持悬置，T传递来源历史而不二次制造。关闭产出要求所选批次全部O已解决且每项T目的方确认。保留有效销售的纯财务调价/部分退款不改变Q；即使没有实物流动，完全撤销交易也删除该验收；实物退回/拒收删除原有效验收、建立真实保管移动且保留资源。同一原罐后续合格再售须替换原来源/归属/Q历史，不重复原始制造。换新罐使用新原始ID并有自己的W/I。 |  |
| direct_common | 所有清单行 | 优先采用实际专用过程细分。每个物理资源阶段仅恢复一次完整 V_full=V_source*B_source/D_source，B_source为目标归属前实际采用的完整规模。独立识别全部直接资源 direct_all 与剩余共同资源 remaining_common，证明 direct_all+remaining_common=full，不得通过向量相减推定缺失物理流。随后 V_target=V_direct_target+V_remaining_common*d_target/d_all；比例仅用于剩余共同阶段。每层采用 cal_source 固定驱动，并保留失败/空载/待机/取消但已消耗的归属、预留及有名残余受益方。正来源缺失或非正 d_all 即未完成；不得对未知份额重新归一。已归属目标的来源仅在有原始全部归属/原生证明时可用，且只跳过已经实施的那一层。来源恢复、归属和最终除以Q是独立步骤。 |  |
| asset_history | facility_capacity; handling_service; cloud_service; payment_execution; payment_capacity; inbound_execution; inbound_capacity; parcel_execution; parcel_capacity; residual_treatment; residual_partial | 每个来源展开每台真实资产 asset_ID 及其自身完整原生BOM/来源向量 V_asset，以实际 B_asset/D_asset 恢复。V_asset中制造/安装、实际维修/部件/运输及终端阶段互斥；有证据的前瞻终端/寿命假设保持明确，直至实际替换。建筑暴露使用测绘净地板 m2*h；货架在每个 shelf_level_ID 内求多边形并集并扣孔，再将不同层相加，层间XY重叠仍分别计入；设备/秤/打印机/服务器/车辆使用实际预留物理 device_h。此处e是目标池归属前、完整采用的供应方来源期间e_source；其寿命份额先构建V_source内的资产组件。后续cal_source剩余共同目标驱动为独立一层，仅应用一次。若原始证据已给定e_target，其f_target*V_asset仅进入V_direct_target，不再接受同一目标驱动。每个无缺口区间 duration_i=end_i-start_i，h_i=duration_i/3600；e=sum_i h_i*同区间归属表面或设备份额。L为独立证实的预期总暴露，维度和实际层集与e相同，包含空闲及全体归属寿命。f_asset=e/L；一行含多个实例时 A_row=sum_a f_asset，V_row=sum_a f_asset*V_asset，不得随意选一个代表。保存全部期间/归属，份额和<=1，且L>=实际累计暴露。修订L/来源及最终实际寿命时替换完整历史，对旧Q作有符号修正。完整生命周期终端阶段仅使用同一f一次，不再乘制造份额或全部塞给退休时受益方；未归属暴露保持未完成。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_original | supply | original_success; original_failure | collected_record |can_ID; lot_ID; SKU; species_record_ID; label_revision; gate_time; state_SFTO; owner_pool_ID; original_Q_ID; source_ID; version; V_W_source; B_W; D_W; N_all; N_S; N_F; native_BOM; direct_resource_ID; common_resource_ID; resource_quantity; resource_unit; direct_owner_ID; contained_stage_ID; configuration_g; complete_recipe_BOM_ID; preservation_release_ID; original_pack_BOM_ID; measured_can_net_kg; measured_can_gross_kg |零售接收负责人逐罐拍照计数，关联实际供应方原始批次追溯记录及供应方物种确认；供应方提供独立实测的同配置完整输出D_W、采用规模B_W及V_W_source，含至供应方释放的捕捞/配料/罐/原厂包装BOM。分别记录实物保管移动与原始责任；全部原罐与S/F/T/O及来源总量对账，不用网站标签作实际数量或质量。 独立N_S/N_F及全来源N_all；由cal_goods恢复W_S和W_F来源；数量按每参考流。 批次准入前记录配置g及实际鱼/油/水/盐/烟熏完整配方、保存工艺放行与原始罐/包装BOM；校准独立称量罐净/毛kg，不用标签标称装量。 |罐数量及原生D/B用Item(s)；底层BOM逐项保留实际单位; measured_can_net_kg/measured_can_gross_kg: kg | 每个原罐接收、保管/去向/销售修正和来源修订；期末 | 完整原始批次、全来源产出期间及迟报历史 | 供应方发运和首次零售接收；每个后续归属 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_inbound | supply | inbound_execution; inbound_capacity | collected_record | instruction_ID; leg_ID; parcel_ID; can_ID; source_ID; version; native_state; B_loaded; D_loaded; B_empty; D_empty; B_idle; D_idle; V_source; start_i; end_i; occupied_m3; reserved_m3_i; all_owner_ID; current_original_owner_ID; state_SFTO; original_Q_ID; attempt_pool_ID; original_can_count; N_inbound; H_inbound; instrument_ID; correction; uncertainty | 供应方及物流负责人保留一份原始运入root账本，含全部实际境外/境内方式及端点；子段只构建/核验root。在装卸/重包/状态变化时独立实测全来源重载质量*距离、空载km、怠速h和原始预留/占用几何时钟。区分执行root、已消耗执行前容量及未来未使用预订。匹配can_ID和原始S/F/T/O归属。仅同一实物事件的重复视图读取同一不可变logistics ledger_ID/record_ID；独立供应及零售接收记录各保留自己的ID。 cal_roots每个root仅构建一次，再构建原罐I向量；N_inbound为已执行原罐数，H_inbound为独立已消耗容量；cal_source保留未执行资源；按每参考流。 | 原罐执行用Item(s)；容量用h；重载t*km；空载km；怠速h；几何m3；端点s；来源原生B/D及V | 每次授权、实物阶段端点、装卸/重包、取消及期末 | 供应方发运至首次零售接收，含未完成/失败及历史修订 | 实际全方式运入供应方及全部受益方 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_cloud | digital | cloud_service | collected_record | ledger_ID; record_ID; session_ID; order_ID; can_ID; source_ID; version; vCPU_ID; start_i; end_i; reserved_core_i; C_cloud; all_owner_ID; V_source; B_source; D_source; direct_resource_ID; common_resource_ID; resource_quantity; resource_unit; direct_owner_ID; contained_stage_ID; device_ID; network_extent; storage_extent; instrument_ID; energy_state | 零售IT负责人和托管方导出原始虚拟化预留核心时钟、会话及实际全来源资源，包含零售商消息/网络/存储和失败会话。逐区间计量预留核心乘时长，将每项预留映射到实际订单/批次或有名空闲归属；共享共同驱动覆盖准确相同的来源状态和期间。归属前保留底层实际网络及存储原生D/B/V和跨阶段包含证明。 C_cloud=sum_i reserved_core_i*(end_i-start_i)/3600的目标归属量；cal_source恢复V并应用一次驱动；按每参考流。 | 服务vCPU*h；端点s；底层网络/存储实际原生单位；来源原生B/D及V | 每次预留起止/变化、会话/订单/取消事件及期末 | 全部零售商会话及保留空闲/待机来源期间，含失败历史 | 实际零售商托管/网络供应方；排除顾客设备操作 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_payment | digital | payment_execution; payment_capacity | collected_record | ledger_ID; request_ID; operation_type; callback_ID; order_ID; original_purchase_time; state; source_ID; version; device_ID; start_i; end_i; owner_ID; N_pay; H_pay; V_source; B_source; D_source; direct_resource_ID; common_resource_ID; resource_quantity; resource_unit; direct_owner_ID; contained_stage_ID; instrument_ID; energy_state | 零售财务及支付供应方保留原始分类型请求操作和独立后台设备预留时钟；回调去重不得删除真实重试/退款/撤销。将实际请求与非请求已消耗区间关联原始订单，保留拒绝/取消/待机归属。来源期间资源分子、原生D及构建后的逐请求向量各有独立不可变记录ID。 按已执行原始请求计N_pay；按互斥非请求原始时钟计H_pay；向量按cal_payment/cal_source，不再重加权Count；按每参考流。 | 已执行请求Item(s)；已消耗容量h；驱动device_h；端点s；来源原生B/D及V | 每次请求/状态转换及设备区间/变化；期末 | 原始订单至最终关闭及全部修正；全来源后台期间 | 实际支付后台及零售商原订单归属 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_facility | fulfillment | facility_capacity | collected_record | ledger_ID; site_ID; contract_ID; source_ID; version; polygon_ID; net_m2; owner_ID; start_i; end_i; A_facility; V_source; B_source; D_source; meter_ID; endpoint; reset_ID; correction; uncertainty; asset_ID; shelf_level_ID; e; L; V_asset; B_asset; D_asset; sanitary_person_ID; shift_ID | 场所运营方测绘独占/预留净地板多边形，求重叠并集并扣孔，按全部真实受益方划分完整场所时钟，包含留存库存/失败/空闲/闭店预留。采集实际完整场所公用资源/HVAC/制冷剂/清洁/卫生/资本/维修/终端来源阶段、表计端点和计量资源，并证明排除拣配设备已承担阶段。逐资产保存来源/BOM、安装、区间/变化、寿命修订和终端原始记录，以asset_history保存全部历史份额。不默认不存在供暖/制冷/共享房东支持。 A_facility=sum_i net_owned_m2_i*(end_i-start_i)/3600；全来源D和V独立采集；cal_source后最终仅除Q一次。 | 服务m2*h；几何m2；时钟s/h；资产e/L同维度；每种底层实物资源原生单位 | 测绘/安装；每次区间或几何/归属变化；每次表计端点/复位/更换；每次来源/寿命/终端变化；期末 | 完整场所来源期间及全部资产寿命历史 | 实际常温履约场所、房东/共享/临时支持及全部归属 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_handling | fulfillment | handling_service | collected_record | ledger_ID; job_ID; person_ID; shift_ID; order_ID; can_ID; start_i; end_i; H_handling; source_ID; version; V_source; B_source; D_source; piece_ID; m0; original_portion_kg; original_portion_state; original_portion_ID; supplier_preassembly_record_ID; reserved_L; all_reserved_L; G; V_material; B_material; D_material; original_owner_ID; sack_ID; asset_ID; e; L; V_asset; B_asset; D_asset; instrument_ID; energy_state; sanitary_access_ID | 拣配主管记录每个原始接收/QA/拣选/包装/返工/取消/清理作业和人员班次端点；真实时间线不得重叠。实际秤/打印机/操作设备、例行校准/参考/计时及包装/袋/吸附材料来源纳入其准确完整来源，同时排除场所已含公用资源/组件。接收人员在使用前称原始完整材料件，按cal_consumables保存原生BOM/芯轴/外包装和首次使用/使用前损失/退回历史。实测废袋产生份额；cp_residual若读取同一观测，须关联同一不可变残余物计量的 ledger_ID/record_ID；独立来源采购保留自己的记录。 H_handling为互斥目标人员区间之和/3600；cal_source/cal_consumables/asset_history守恒完整原始来源；按每参考流。 | 服务person*h；端点s；原状态m0/G用kg；材料原生B/D单位；资产寿命device_h或支撑面积*h | 每次原始接收/转换和首次使用/损失；每个作业/班次/设备区间/变化；每次校准/材料/资产/来源事件；期末 | 全部成功/失败/部分作业及材料/资产原始寿命谱系 | 实际操作单元及材料/仪器供应方；全部人员/卫生归属 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_parcel | carriage | parcel_execution; parcel_capacity | collected_record | ledger_ID; instruction_ID; leg_ID; parcel_ID; can_ID; sack_ID; authorisation_ID; original_owner_ID; source_ID; version; native_state; V_source; B_loaded; D_loaded; B_empty; D_empty; B_idle; D_idle; start_i; end_i; occupied_m3; reserved_m3_i; all_owner_ID; attempt_pool_ID; N_parcel; H_parcel; load_weight_kg; distance_km; instrument_ID; uncertainty | 承运方记录实际原始正向/重试/拒收/授权退回及残余物收运root、全部重载/空载/怠速实物运输段时钟及底层原始全部受益方体积图。在实际装载关口称包裹总kg；每次装卸/重包测外部占用/预留几何；路线距离来自真实行车数据而非运价。区分root执行和已消耗未执行发运；证明接收后连续州纯公路路线且子段不重复root。匹配各自独立的实际交付/拒收/退回记录，不编造相同重量。 cal_roots对已分配原始root向量仅求和一次；N_parcel独立计已执行指令；cal_source保留H_parcel；按每参考流。 | root为Item(s)；执行前h；重载t*km；空载km；怠速h；几何m3；装载质量kg；时钟s | 每次授权/发运/状态端点；装卸/重包；交付/拒收/退回/取消；期末 | 首次零售接收至最终到门/退回/废物收运关闭，及历史修正 | 实际接收后地面公路承运方；目标专属包裹/root及全部共享车辆归属 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_residual | residual | residual_dispatch; residual_treatment; residual_partial | collected_record | ledger_ID; record_ID; carrier_ID; sack_ID; portion_ID; can_ID; owner_ID; stage_ID; dispatch_ID; return_ID; receipt_ID; completion_ID; start_i; end_i; gross_kg; reusable_tare_kg; owner_portion_kg; common_sack_kg; original_collection_owner; reserved_L; all_reserved_L; D_dispatch; R; U_target; U_all; H_partial; open_kg; generated_kg; returned_kg; state_change_kg; missing_kg; observed_close_kg; V_U_source; B_U; D_U; V_source; B_source; D_source; instrument_ID; uncertainty | 零售保管方和接收方分别独立称产生、发运、真实退回/子集、接收入库及原始处理前份额；保存全部kg/状态/皮重和唯一份额分拆合并谱系。cp_handling若读取同一产生实物观测，须使用同一不可变ledger_ID/record_ID；来源/入库/完成观测保持不同原始记录。处理运营方记录每个专用处理线区间端点/状态、实际原生完整/部分阶段、全部归属D和向量，以及校准/参考能源资源记录。完全处理要求接收方完成证据，不能用送达签收替代。专用部分区间覆盖每个实际实物阶段，不得有缺口、归属变化或未观测混合；无法解释的时钟/误差/谱系缺口阻止完成。独立观测期末留存，并按cal_waste含状态变化对账，不把残差当排放。 cal_waste提供独立D_dispatch、U_target、H_partial及来源恢复；来源版本/部分替换向原owner/Q传播；按每参考流。 | 完整载体发运/退回/入库用kg；U用原始处理前kg；部分端点s/h；同来源B/D单位及V | 每次产生/发运/退回/入库/分拆/合并/状态变化；每个实物处理区间/完成；期末 | 全部原载体至最终处理历史，包含D=0或U=0期间 | 实际零售留存空间、承运方、接收方及专用处理线；全部原始归属 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |
| cp_accept | acceptance | retail_reference | collected_record | can_ID; order_ID; six_pack_ID; lot_ID; private_consumer_evidence; order_accept_time; original_purchase_time; cancellation_ID; door_handover_ID; seal_identity_check; refusal_ID; return_ID; physical_movement_ID; financial_operation_ID; final_valid_acceptance; snapshot_ID; terms_version; governing_terms_ID; terms_effective_dates; contract_acceptance_event; contract_acceptance_time; return_trigger_event; return_trigger_timestamp; actual_return_window; contractual_deadline; Q | 零售订单保管方对账实际网络已接受/取消订单、所选六罐包内六个独立can_ID、门口交付/顾客确认、实物退回及独立财务操作。核对新制密封、正确SKU/批次及私人非商业顾客目的。在实际合同起点的适用窗口和全部案件关闭前不得冻结最终有效验收；迟报事件替换旧Q和全部来源后代。同一唯一原罐最多有一个当前最终有效服务验收。 由cal_accept独立得到Q；不得用毛订单/收入/供应罐数替代；按每参考流。 | 实际最终罐级验收用Item(s)；购买/到门/案件关口用时间戳 | 每次实际订单接受/取消、交付/拒收、退回、财务修订和案件关闭；快照关闭 | 原始购买至最终案件关闭及全部迟报修订 | 实际网络零售商及私人到门接收者；不得替换为顾客自提 | 每参考流 | 原始签署/计量日志、来源阶段/原生对账、校准/不确定度及全部归属版本历史 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| cal_accept | retail_reference | Q=sum 在快照时具有唯一 final_valid_acceptance 的 can_ID；q_reference=1，代表一项服务，不是订单数。全部非参考实物活动 x_target 仅除以Q一次；环境向量 E_ref=sum V_target/Q。Q=0时保留原分子和未解决状态，不把活动改为零。 | can_ID; final_valid_acceptance; snapshot_ID; x_target; V_target; cp_accept | Q; q_reference; E_ref |  |
| cal_goods | original_success; original_failure | N_S为唯一原始S数量；N_F为唯一原始F数量。每个同质制造来源 V_W_full=V_W_source*B_W/D_W；B_W为独立证实的完整供应方产出规模，D_W为独立的同配置原生输出罐数。要求每个采用的共同阶段bucket在实际来源/配置/期间上同质，并服务N_all中每个原罐；不同受益方成员须分别实测来源bucket，不借用分母。每个资源阶段独立证明 V_W_direct_all+V_W_remaining_common=V_W_full；W_S=V_W_direct_S+V_W_remaining_common*N_S/N_all，W_F=V_W_direct_F+V_W_remaining_common*N_F/N_all。N_all为独立计数的完整同来源原罐集，包含S/F/T/O/其他归属；采用的完整B_W产出罐数成员必须与N_all完全同集，并按原ID对账，D_W仍为独立来源原生参考规模；直接与共同份额分别闭合。W_S和W_F为各自独立的环境分子。I由 cal_roots 独立构建，不复制W+I核查总量。原罐数量、当前湿废物kg和Q不得互换。 | N_S; N_F; N_all; V_W_source; B_W; D_W; cp_original | W_S; W_F; N_S; N_F |  |
| cal_source | cloud_service; payment_capacity; facility_capacity; handling_service; inbound_capacity; parcel_capacity; residual_partial | 每个来源物理资源阶段严格使用 direct_common：V_full=V_source*B_source/D_source；V_target=V_direct_target+V_remaining_common*d_target/d_all。V_direct_target由恢复后的直接归属原resource_ID阶段求和；V_remaining_common由独立记录的共同resource_ID数量及原生来源规模推导，不是向量相减或另编原始总量。活动量x_target为对应行的独立实测目标原生规模：C_cloud、H_pay、A_facility、H_handling、H_inbound、H_parcel或H_partial。驱动d固定为：云服务使用预留 vCPU*h，包含零售商网络/通信/存储来源阶段；支付空闲使用实际预留后台 device_h；场所共同阶段使用测绘独占/预留净地板 m2*h；拣配共同支持使用实际专用人员 person_h；运入/包裹执行前使用原始授权车辆发运容量当量h：在同一原始实际已消耗执行前车辆时钟上，H_owner=sum_i h_i*reserved_m3_owner_i/all_reserved_m3_i，全部归属预留份额互斥且含有名剩余车队容量合计为1，不从后续装载推定份额；残余物部分处理使用实际专用处理线h。分子与全部归属分母的来源状态/配置/期间及成员须一致，包含失败/未执行/待机/未占用但已消耗状态。仅未来且尚未消耗的预订没有实际资源量。人员按一个 person_ID/shift_ID 时钟无重叠划分；卫生访问关联真实 person_ID 和 shift_ID，访客不得借用员工班次。不使用工资排放因子，不默认食品/通勤来源。 | V_source; B_source; D_source; V_direct_target; V_remaining_common; d_target; d_all; x_target; cp_cloud; cp_payment; cp_facility; cp_handling; cp_inbound; cp_parcel; cp_residual | V_target; x_target |  |
| cal_roots | inbound_execution; parcel_execution | 已完成 root instruction_ID 是一个已执行物流指令，包括配送失败的尝试；子 leg_ID 不得再产生一份完整root。运入使用首次接收前的实际运输方式，不作国内公路假定。接收后的到门/退回/废物收运root须证实实际为连续州地面公路运输。来源构建在资源阶段层级：重载完整V用 t*km 的 B_loaded/D_loaded 恢复；空载用 km 的 B_empty/D_empty；怠速用h的 B_idle/D_idle；每个D为独立的全来源同状态规模，B为归属前完整采用阶段规模。专用直接阶段保持直接。剩余共同重载阶段按每次实际装卸/重包边界实测包裹外部占用体积，除以全部互斥已占用及原始预留未使用m3之和分配。已占用m3不得同时计作未使用预留；未使用预留空间保留其原始有名归属。各实测区间按段内固定体积乘时长积分；正来源没有装载/预留受益方即未完成。空载调位/怠速使用同一原始状态时钟上实测的原始授权预留车辆体积*时间份额，不用后来的载荷份额。每区间 h_i=(end_i-start_i)/3600；e_owner=sum_i h_i*reserved_m3_i；d_all为全部归属e_owner之和，包含取消及残余空闲。保留 parcel_ID/root_ID/原owner/Q历史。得到已分配的逐root V_root_target后仅求和一次，不再除以全部根指令计数（Count），不重复时间/体积份额。parcel_execution活动N_parcel为目标专属的实际已执行root指令数，不乘资源分配比例。inbound_execution活动N_inbound为当前原始W/I责任以S/F归属于本C的唯一已执行原can_ID数，不是root数、接收数或完整批次数。该数量及I向量采用完全相同的当前原始归属集合；O将二者悬置，已确认T将Count及I一并转出，不把Count留在旧C/Q池。每个同质运入包裹内，以独立计数的同配置原can_ID数等分其已构建向量；这是唯一原罐责任层，不是再次恢复来源。随后I遵循与W相同的原始S/F/T/O最终来源历史；W与I保持独立。要求真实同批次/同配置的目标专属罐包裹，或分别标识的零售商残余物袋。接收后的请求/root/拣配保留在其不可变授权 attempt_pool_ID；后续转移携带W/I历史，但不得将先前已执行请求/root数复制进另一个池。迟报修正重新计算每个受影响原尝试池的分子/Q；同一原罐之后向私人合格再售可在保留全部实际尝试后关闭原批次。未执行但已消耗阶段使用容量小时（h）卡，保留原预留归属；未来未消耗预订另列。 | instruction_ID; leg_ID; parcel_ID; V_source; B_loaded; D_loaded; B_empty; D_empty; B_idle; D_idle; start_i; end_i; reserved_m3_i; occupied_m3; N_inbound; N_parcel; original_can_count; attempt_pool_ID; cp_inbound; cp_parcel | N_inbound; N_parcel; V_root_target |  |
| cal_payment | payment_execution | 原始已执行支付 request_ID 是一次真实授权/扣款/退款/撤销/失败请求操作，操作类型不可变，回调不得重复计数。N_pay计实际目标已执行请求。逐请求向量先由直接计量实际资源与剩余共同资源构建；共同资源按全部同来源请求/待机归属的实际后台预留 device_h 分配，各原生阶段先恢复 V_source*B_source/D_source。随后按原归属对已分配请求向量求和，不用设备时间重加权N_pay，也不再按全部请求Count除向量。已消耗非请求容量归 payment_capacity，阶段时钟互斥；D=0时真实资源不得消失。 | request_ID; operation_type; N_pay; V_source; B_source; D_source; device_h; cp_payment | N_pay; V_pay_target |  |
| cal_consumables | handling_service | 保留原始 piece/roll/pack_ID 接收时完整件原状态质量m0及原生来源 V_material*B_material/D_material；来源包含实际芯轴/外包装制造和运入至零售接收，排除本地终端去向。使用前以校准接收秤冻结原m0。此处p为原始piece_ID；m0_p为该件接收m0，g_p_job为分配到job_ID的original_portion_ID所对应original_portion_kg，V_material_p/B_material_p/D_material_p为其匹配原始V_material/B_material/D_material字段，不是另造独立总量。每个原件p仅恢复一次 V_p_full=V_material_p*B_material_p/D_material_p；B_material_p为作业/目标归属前独立实测的该完整原件原生规模，D_material_p为独立的同配置来源参考量。实际不可分整件首次使用或使用前损失时，G_p_job=m0_p，来源份额G_p_job/m0_p=1；之后复用不再产生G或制造。实物细分件须在首次使用前独立称量唯一原状态份额g_p_job，不用后续湿质量；G_p_job为首次使用或使用前损失的唯一份额之和。全部互斥原状态留存/已用/损失/转出份额合计m0_p；留存/转出份额的来源继续关联这些ID，不按已用份额重新归一。逐资源阶段证明direct_all+remaining_common=full；V_p_job=V_p_direct_job+V_p_remaining_common*G_p_job/m0_p。直接原份额须有准确原始来源归属；该完整来源原质量比例仅用于剩余共同资源阶段。芯轴/外包装原份额由适用供应方组装前记录及接收皮重/BOM对账分别实测，保留在同一m0_p闭合并保留实际终端载体历史。正的未解决原份额阻止完整；湿库存残差不能提供g。不可分共享收集袋先整件归原收集job_ID；其目标归属层仅用cal_waste固定的首次用袋目的reserved_L/all_reserved_L驱动，不作物理g拆分，不再乘person_h。其他整件消耗品归一个专用原始作业，或必须采用上述真实使用前物理细分方法。直接归属目标的V_p_job进入拣配V_direct_target，不再乘拣配person_h驱动。芯轴/外包装/来源历史随原归属并记录实际袋去向。正的未解决来源份额阻止完整。重分类替换旧owner/pool/version。来源账本分别保留实际纸箱/封口/标签/缓冲/收集袋/吸附材料身份及制造商原生BOM数量；不编造包装组成，不因处理U=0遗漏辅助物。 | piece_ID; m0; G; V_material; B_material; D_material; job_ID; original_portion_kg; reserved_L; all_reserved_L; cp_handling | V_consumable_target |  |
| cal_waste | residual_dispatch; residual_treatment; residual_partial | D_dispatch为独立称量的实际发运密封载体总kg，包含袋及袋内保留物，排除可复用容器皮重。实物退回kg、接收方入库R kg及U kg是各自独立测量，以不可变 carrier_ID/portion_ID 关联；U为最终完全处理的唯一原始处理前份额kg，跨接收/退回和全部期间只计一次。共享袋使用独立实测同状态归属份额。独立称量的共同袋质量按首次用袋时原收集作业的归属预留容量L分配，分母为独立观测全部归属reserved_L；各归属预留互斥，未使用预留保留有名归属，正袋来源缺失或非正分母即未完成。该共同整袋来源/实物皮重归属层仅应用一次，不再乘当前废物比例；实际退回子集必须有自己的匹配份额/状态称量，不能假定原比例不变。预计留存=期初+产生+实物退回+同一留存份额独立实测状态变化-发运-确认遗失。期末观测独立取得；residual=观测-预计，保留正负，不创造转移/排放。完全处理阶段 V_full=V_U_source*B_U/D_U，D_U为独立的全部来源唯一完全处理前kg，B_U为归属前完整采用规模。B_U的原始已完成份额成员必须与采用的同一共同阶段来源bucket的独立实测U_all同集，D_U仍为独立来源原生参考量。在资源级证明 direct_all+remaining_common=full 后，V_U_target=V_direct_target+V_remaining_common*U_target/U_all。入库R不等于完成U。部分处理、中断/接收前/等待资源使用专用单归属实际已消耗处理作业/线路时钟 H_partial=sum_i (end_i-start_i)/3600 及 cal_source 的直接/共同公式；U=0时仍保留全部实际资源。每个实物区间记录起止、份额谱系、阶段转换和仪器误差/缺口；不接纳多归属混合的部分处理线。后续完成时重分类原实际阶段ID，删除原部分处理向量，替换完成来源成员/原生D/全部归属历史及旧Q；同一阶段不得同时保留在U与H。旧库存可出现D=0且U>0，须保留原历史及当前实际资源。不自动给回收或避免产品抵扣。 | D_dispatch; R; U_target; U_all; B_U; D_U; V_U_source; V_direct_target; V_remaining_common; H_partial; open_kg; generated_kg; returned_kg; state_change_kg; missing_kg; observed_close_kg; cp_residual | D_dispatch; U_target; H_partial; V_U_target; residual |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| source_completeness | 所有清单行 | 宣布服务完整前，核对实际完整合同、原生B与D与V、状态/配置/期间及原始全部归属账本。供应方费用、网站库存、运价、计费体积重或证书名称不属于原生LCI。失败/部分/空闲资源及未归属份额保持可见且未完成；未知不当零。不从残差或泛化因子推定额外化学品/燃料/制冷剂释放。 | 签署范围及原始阶段/资源/归属记录；供应方原始来源、计量及来源对账。 |
| metrology | 所有清单行 | 记录实际 instrument_ID、证书/参考来源、有效量程、分辨率、校准日期、不确定度、修正及能源/耗材/资产/时间归属。例行校准/计时/参考资源须包含在唯一实际来源并有自身原生参考量，不是无环境负荷。表计总量使用同一仪器无复位端点分段及实测复位/更换端点；真值减示值的有符号修正仅一次，不跨表相减。仅对证实已含的分表扣除一次。进口水已排除内部循环水；实测废水V*rho不再同时当残差。kWh*3.6仅转换一次能量单位，不是排放因子。校准/能源状态不明即未完成。背景记录仪不能证明食品连续合规；须实际标签限值及独立合格的验收证据，缺口保持未解决并阻止完整，不编造采样间隔/容差。 | 原始校准端点/事件日志；仪器及参考来源阶段注册表；实际标签/验收授权依据。 |
| identity_and_translation | 所有清单行 | 形成可用数据集前，将每张未绑定卡匹配实际类型/供应方/配置/状态/单位/介质正确的天工身份并检查官方记录。数量属性/单位支持不证明清单流。参考流候选明确保持未绑定。完整双语原文/投影审查覆盖每张卡及规范规则；aligned不表示科学、现场或发布批准。 | 官方分角色身份及来源哈希；双语逐卡/逐规则比较及未解决定位清单。 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| validate_reference | 所有清单行 | 要求实际路线/批次/消费者关口、完整原始S/F/T/O闭合、每罐唯一有效原始验收、独立Q及逐卡原生单位。非参考数量采用reference_flow基准、实测分子且仅除Q一次；Q=0为未完成。 |  |
| validate_sources | 所有清单行 | 要求cal_source/cal_roots/cal_payment/cal_waste记录层级分离、原生D与V、全部归属直接/共同守恒、阶段唯一、逐资产寿命历史和仪器/参考资源归属关联。财务记录不替代实物/原生证据。未绑定来源、未解决份额、不支持例外及缺失期间阻止完整。 |  |
| validate_fates | residual_dispatch; residual_treatment; residual_partial | 对账独立发运/实物退回/R/U/留存质量观测、全来源完全处理U分母和专用部分时钟。不接纳仅凭入库判完成、同份额二次U、重复完整/部分阶段、遗漏收集袋首次使用来源或残差生成释放。迟报事件向每个旧owner/source/Q记录保留有符号修正。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 前景含商品网络零售服务数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 准确准入罐/批次/配方及六罐一次性到门路线，原生来源范围已证实 |
| excluded_use | 未经W/I调整的增量零售比较；全鱼类叶类覆盖；声称单罐下单；未知/混合物种；批发；未核实来源/现场/科学批准 |
| required_metadata | SKU; lot_ID; species_confirmation; original_purchase_time; terms_version; original_owner_history; source_scope_version; final_snapshot; Q |
| required_quality_disclosure | 实际来源/原生单位及全部归属/阶段历史、实测与前瞻生命周期假设、迟报案件、不确定度及每项未绑定/未完成条件 |
| update_trigger | 批次/标签/物种/条款/路线/来源/寿命/计量修正、迟报退回/撤销或完成处理变化，须更新原来源归属及Q历史 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc623 | official_guidance | UNSD CPC3.0 group623 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 远程订购新货并发运/配送至顾客门口；仅路线边界 |
| un-cpc62324 | official_guidance | UNSD CPC3.0 subclass62324 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62324 | 叶类包括212组加工保藏鱼；仅适用更窄物种/形态路线 |
| wildplanet-returns | official_guidance | Wild Planet Foods, Shipping and Returns — https://wildplanetfoods.com/pages/shipping-and-returns | 完整购买日起算退回条件、促销/退款限制、退回运费及损坏报告；须比较实际接受条款 |
| wildplanet-sardines | official_guidance | Wild Planet Foods, Wild Sardines In Extra Virgin Olive Oil — https://wildplanetfoods.com/products/wild-planet-sardines | 制造商展示罐/配方、可选物种、包装选项、网络购买/配送及购买日起算退回条款；不证明实际批次、质量、库存、交易、来源因子或符合性 |
