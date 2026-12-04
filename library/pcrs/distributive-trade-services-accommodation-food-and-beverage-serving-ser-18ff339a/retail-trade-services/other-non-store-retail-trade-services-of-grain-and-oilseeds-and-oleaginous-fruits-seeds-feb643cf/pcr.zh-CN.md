---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruits-seeds-feb643cf
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的原封袋装整粒燕麦马饲料市场摊位零售

## 1. 范围与适用性

适用scope_gate及全部边界、分配、采集和校验规则。证据案例不证明实际摊位交易或现场数量。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruits-seeds-feb643cf |
| classification_refs | CPC 3.0 62411; narrower |
| covered_products | 面向最终养马饲喂用途，面对面市场摊位零售全新原封袋装单一原料整粒燕麦；零售商不打开待售单位、不混配、不碾磨、不制粒、不化学处理、不重新包装。另有唯一标识的破坏性匹配样品永不作待售单位，并执行c_mass。按同质g声明实际燕麦属分类单元、品种、批次、种植/清理/干燥路线、组成、袋材结构、验收及保管规格；品牌、型号、袋规格或营养数字不作准入条件。纸质与聚丙烯原袋按实际完整结构分别建模，不假定不同批次/路线等价。 |
| excluded_products | 排除加工/混合/药物饲料、播种种子及食品销售路线、其他谷物、商业转售、固定店铺/邮购/网络/自动售货/上门路线，以及保留交付后的客户出行、饲喂/粪便和通常客户处置。这是本PCR范围排除，不声称CPC62411排除所有这些货物类或非店铺路线。 |
| representative_product | 整粒燕麦马饲料；制造商袋装案例仅支持形态，不限定品牌或标称量。 |
| production_route | 种植/干燥清理/原厂袋装→供应商发运→公路运输/保管→面对面市场摊位验收交付→责任退回和终态闭合。 |
| market_state | 原封整袋、实际收到水分/净重，未混合加工；拒收、退回、破损和废物分开。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 原封袋装整粒燕麦马饲料市场摊位零售供应 |
| How much | 1kg最终保留合格交付的实际湿基净燕麦。 |
| How well | 与实际批次身份、原封状态及声明验收规格相符；未知资格不算合格。 |
| How long or cycle | 一个c_cohort闭合原件组的完整零售履约周期。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 原封袋装整粒燕麦马饲料市场摊位零售供应 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 实际分类单元/批次/g/组成/袋材BOM；净重/水分/皮重；场址/主体/期间；来源B/D/关口；验收/退回/终态；责任矩阵；计量/不确定性及身份缺口。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 质量 | kg | 参考量固定1kg，Q为c_cohort定义的实测交付湿基净kg；所有库存/输入/干物质独立实测。 |
| m_native | all other rows |  |  | 按各卡本征单位采集，除Q一次；1000kg=1t，3600s=1h；任何体积到质量转换须实测匹配组成/温压密度，不采用体积密度或标称袋重默认。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | goods从原料/种植起至供应商发运，零售实物采集从实际发运开始。 |
| starting_condition_role | 含货物的上游接口及零售保管边界。 |
| product_classification_scope | CPC 3.0 62411; narrower |
| recursive_input_rule | 退回与内部转移保留原件向量，不递归加入最终零售服务。 |
| upstream_dataset_requirement | 准确g/关口/本征B及D/源哈希/完整组分责任，按source_gate。 |
| disclosure | 披露含货物边界、实际渠道/政策、全部实际期间/主体/源关口及未验证身份。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 面向最终养马饲喂用途，面对面市场摊位零售全新原封袋装单一原料整粒燕麦；零售商不打开待售单位、不混配、不碾磨、不制粒、不化学处理、不重新包装。另有唯一标识的破坏性匹配样品永不作待售单位，并执行c_mass。按同质g声明实际燕麦属分类单元、品种、批次、种植/清理/干燥路线、组成、袋材结构、验收及保管规格；品牌、型号、袋规格或营养数字不作准入条件。纸质与聚丙烯原袋按实际完整结构分别建模，不假定不同批次/路线等价。 | un624; un62411; oats-case |
| identity_function | retail | 原ID pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruits-seeds-feb643cf；CPC3.0 62411为narrower。排除加工/混合/药物饲料、播种种子及食品销售路线、其他谷物、商业转售、固定店铺/邮购/网络/自动售货/上门路线，以及保留交付后的客户出行、饲喂/粪便和通常客户处置。这是本PCR范围排除，不声称CPC62411排除所有这些货物类或非店铺路线。参考流为面对面摊位服务提供且按声明验收规格最终保留的1kg实际交付状态净燕麦，不是1kg干物质、1个标称袋或营养等价饲料。一个原件收货闭合组涵盖全部零售事件和失败前件，直至物理去向及适用退回责任解决；c_cohort规定闭合及更正。实际供应者/场址/期间/批次/分类单元/路线/袋材/接收者、净重和干重、来源关口、方法、不确定性及未解决身份均为数据集必填限定信息。 | un62411 |
| gates | retail | goods纳入至供应商发运的完整农业生产、干燥/清理、原袋制造及灌装；纳入全部责任范围内入库、场址间、退回及补发运输、摊外保管、市场占用、摊位操作/支付/检验、归属损失及直至闭合的废物处理。不允许零负担收货。发运前供应商取样试验归goods。发运后零售商试验使用另有唯一标识的破坏性匹配样品，不打开保留待售单位；样品谷物、耗材、试验资源及废物只归责任组一次，样品不能进入Q。goods已含的供应商取样负担不再相加。原包装已在goods中；按原样出售且不新增包装。实际新增包装或其他干预须先增补准确卡和协议才能完成，不得默默漏掉资源。 | oats-case |
| source_gate | retail | 每一供应者/服务者/阶段及配置必须有独立可查的本征来源：准确交付对象/服务、实际合同或自营作业规格、资源向量B、本征产出D>0、模型/哈希、期间及排除项。goods的D为实测发运状态净燕麦kg，原袋负担只计一次；采集至该发运关口的农业投入/排放/土地、清理干燥能源、拒收组分、包装、资本和运输。每项有界服务须披露实际资源阶段、能源/水/材料、设备制造/维护/报废、排放和处理。费用不是环境活动。建立唯一对象/部件/阶段/时段归属矩阵；另行相加前去除其他卡已含组分。来源内容缺失为不完整，不是零。 |  |
| laboratory_gate | retail | 每项必需水分/组成/气体通量或其他实验分析，均有实际服务方、方法、仪器、样品组及唯一标识的有界测量运行，起止为制样至测量及清理。一Item(s)是此已定义运行，不是未定义小时或无关分析的混合篮子。不同方法、样品负载、时长和资源分别保留来源实例。完整来源包括实验人员、仪器和资本/维护、校准/空白/失败运行资源、电力/水/气体/试剂/耗材、送样以及准确实验残余的搬运和处理。自有实验采用相同有据来源及归属。原商品试样只继承货物向量一次，不在实验来源再购买；唯一试样ID关联取样/移出/退回及本征实物账，破坏性试样不得进入合格Q。实际切碎、干燥或化学改变的残余在实验来源中按准确身份、数量及接收阶段核算，不塞入完整商品废物卡。残余实际返回商户时，须先增准确状态交换，并把对应处理责任从实验来源移出才能完成。商户作业/电力、运输及废物来源排除相同实验组件；goods已含的上游供应者试验不得再计。方法/来源/资源/去向未知仍属不完整。 破坏性或试剂制样仅限唯一标识的已移出试样，不允许据此处理保留待售产品。已归专门生物交换卡的实际试样生理交换须从实验来源排除，试验暴露仅计入责任组一次。试剂、仪器燃烧及化学改变试样的排放仍归实验过程来源，与完整商品生理通量区分。 |  |
| conditions | retail | 每次收货及操作核对封口、袋材组成、虫害/霉变/受潮及放行规格，保留拒收原件及实际责任。用全期间场址/设备/事件日志确认制冷、燃料、清洗、虫控及新增包装发生或未发生。实际出现但未支持的活动须先增修才可完成建模；不能因未列卡而宣称未发生。制造商无尘用语不能证明粉尘、呼吸、水分交换或变质为零。 | oats-case; fao-storage |
| bio_gate | retail | 将谷物呼吸/水分/粉尘归属实际发生的主体和时段，包括运输及摊外保管。goods来源止于发运；运输/仓储来源明确排除本PCR另行计量的谷物交换。不将上游作物吸收再次作为零售抵扣。袋内气体/水在跨越外部系统边界前仍属库存。出现其他气体物种、液体、害虫生物量或接收介质时须准确增补身份/卡/协议，不用CO2或净失重替代。 | fao-storage |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的原封袋装整粒燕麦马饲料市场摊位零售 | required | scope_gate满足且真实发生 | foreground | retail_service |

### 过程：含货物负担的原封袋装整粒燕麦马饲料市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 原封袋装单一原料整粒燕麦马饲料 (`goods`)

一个实际批次/配置的完整原袋燕麦，数量为供应商发运实测净燕麦，不是带包装毛重。完整原袋负担包含在其来源中。

- 选定流: 原封袋装单一原料整粒燕麦马饲料
- 流属性/单位: 质量 / kg
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: oats-case

###### 公路货物运输服务 (`freight`)

一个实际公路方式/服务者/车辆/路段，含完整运行、因果空返行程及车辆/基础设施来源。实际航空/铁路/水路运输须另设准确服务卡，不用本公路来源。

- 选定流: 公路货物运输服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 常温袋装燕麦保管服务 (`warehouse`)

一个实际摊外库区/时段保管服务；完整设施、运行、维护和保管资源，不含另行计量谷物生物交换。仅排除stall已负责的同一物理空间/资产组件/区间；独立仓储设备可与市场空间同时存在，其互不重叠资源仍保留。

- 选定流: 常温袋装燕麦保管服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_warehouse/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 市场摊位空间占用服务 (`stall`)

一个实际市场经营者/场址/空间合同或等效自营市场作业。包含完整公共场地设施、公共卫生、安保和场地清洁；明确排除另处已计商户计量电力、作业设备和操作。

- 选定流: 市场摊位空间占用服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 人工整袋搬运与零售管理作业服务 (`work`)

一个明确任务/作业者人时，包含实际衡器、搬运工具、票据设备及资本/维护来源，但排除另计运行电力。含收货/检验、搭设、失败销售、现金和索赔作业；工资、一般工作人员饮食/通勤不在本作业设备来源中。

- 选定流: 人工整袋搬运与零售管理作业服务
- 流属性/单位: 时间 / h
- 数量规则: A_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 交付至商户设备的电网电力 (`power`)

商户设备供电表处实测输入电力，匹配地区/期间上游发电及输配来源。市场经营者打包电力在另加前须去除；不设未计量外送抵扣。

- 选定流: 交付至商户设备的电网电力
- 流属性/单位: 能量 / kWh
- 数量规则: A_power/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 电子零售支付处理事件服务 (`payment`)

一个实际服务者/类型的电子授权、结算、退款或冲正事件，按类型及准确来源分别实例化。Item(s)是一个有唯一日志的事件，不是一次销售；该事件完整计算/网络/设备资源只含一次。

- 选定流: 电子零售支付处理事件服务
- 流属性/单位: 数量 / Item(s)
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 含剩余内容物的废弃原装整燕麦饲料袋处理服务 (`treat_whole`)

一个实际接收者/路线/阶段对该准确载体及状态的处理服务，按实际验收kg；完整资源来源、明确运输归属且不重复已完成阶段。

- 选定流: 含剩余内容物的废弃原装整燕麦饲料袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_whole/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃散装整粒燕麦饲料谷物处理服务 (`treat_grain`)

一个实际接收者/路线/阶段对该准确载体及状态的处理服务，按实际验收kg；完整资源来源、明确运输归属且不重复已完成阶段。

- 选定流: 废弃散装整粒燕麦饲料谷物处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_grain/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的燕麦饲料细粉和粉尘扫集物处理服务 (`treat_sweepings`)

一个实际接收者/路线/阶段对该准确载体及状态的处理服务，按实际验收kg；完整资源来源、明确运输归属且不重复已完成阶段。

- 选定流: 收集的燕麦饲料细粉和粉尘扫集物处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_sweepings/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空聚丙烯编织燕麦饲料袋处理服务 (`treat_ppbag`)

一个实际接收者/路线/阶段对该准确载体及状态的处理服务，按实际验收kg；完整资源来源、明确运输归属且不重复已完成阶段。

- 选定流: 废弃空聚丙烯编织燕麦饲料袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_ppbag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空无内衬多层牛皮纸燕麦饲料袋处理服务 (`treat_paperbag`)

一个实际接收者/路线/阶段对该准确载体及状态的处理服务，按实际验收kg；完整资源来源、明确运输归属且不重复已完成阶段。

- 选定流: 废弃空无内衬多层牛皮纸燕麦饲料袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_paperbag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 燕麦样品实验室测量运行服务 (`laboratory`)

按laboratory_gate及c_laboratory的一次实际方法/仪器/试样负载/运行结果实例，包含完整实验资源及残余来源，不重复商品试样负担。

- 选定流: 燕麦样品实验室测量运行服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_laboratory/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_laboratory`

##### 基本流

###### 从环境空气摄入的氧 (`oxygen`)

实际谷物保管从环境空气移除的氧；按c_bio计资源输入。

- 选定流: 从环境空气摄入的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`
- 来源: fao-storage

###### 从环境空气摄入的水蒸气 (`vapour_in`)

实际从外部大气摄入的水；按c_bio分记正摄入时间区间。

- 选定流: 从环境空气摄入的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_in/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`
- 来源: fao-storage

#### 输出

##### 产品流

###### 原封袋装整粒燕麦马饲料市场摊位零售供应 (`retail_service`)

通过所定义服务交付并最终保留的1kg合格净燕麦，采用实际交付水分。带包装袋数、干重及来源投入均不是本参考数量。

- 选定流: 原封袋装整粒燕麦马饲料市场摊位零售供应
- 流属性/单位: 质量 / kg
- 数量规则: 1 kg
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 含剩余内容物的废弃原装整燕麦饲料袋 (`waste_whole`)

一个准确原袋加剩余燕麦载体，以毛kg计并记录实际完整袋组成及附着状态。按c_balance/c_waste仅记移交；处理仅归treat_whole。

- 选定流: 含剩余内容物的废弃原装整燕麦饲料袋
- 流属性/单位: 质量 / kg
- 数量规则: W_whole/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃散装整粒燕麦饲料谷物 (`waste_grain`)

实际分离的散装整粒燕麦谷物，记录实测水分和污染，不含粉尘/细粉/扫集物及袋；不假定仍为洁净饲料。按c_balance/c_waste仅记移交；处理仅归treat_grain。

- 选定流: 废弃散装整粒燕麦饲料谷物
- 流属性/单位: 质量 / kg
- 数量规则: W_grain/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的燕麦饲料细粉和粉尘扫集物 (`waste_sweepings`)

一个实际收集的燕麦饲料细粉/粉尘载体，记录实际水分、细粉状态和共同收集污染物；不含完整整粒或袋质量，不重复已排至环境空气的量。按c_balance/c_waste仅记移交；处理仅归treat_sweepings。

- 选定流: 收集的燕麦饲料细粉和粉尘扫集物
- 流属性/单位: 质量 / kg
- 数量规则: W_sweepings/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空聚丙烯编织燕麦饲料袋 (`waste_ppbag`)

一个实际完整无内衬聚丙烯编织袋，含原PP缝线和印刷油墨，不含剩余谷物；其他内衬/复合结构须其准确新载体卡。按c_balance/c_waste仅记移交；处理仅归treat_ppbag。

- 选定流: 废弃空聚丙烯编织燕麦饲料袋
- 流属性/单位: 质量 / kg
- 数量规则: W_ppbag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃空无内衬多层牛皮纸燕麦饲料袋 (`waste_paperbag`)

一个实际完整无内衬多层牛皮纸袋，含原胶黏剂和油墨，不含剩余谷物；涂层/塑料内衬结构须准确新载体卡。按c_balance/c_waste仅记移交；处理仅归treat_paperbag。

- 选定流: 废弃空无内衬多层牛皮纸燕麦饲料袋
- 流属性/单位: 质量 / kg
- 数量规则: W_paperbag/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 排放至环境空气的生物源二氧化碳 (`co2`)

实测谷物保管跨界至环境空气的生物源CO2，不用毛减重替代。

- 选定流: 排放至环境空气的生物源二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_co2/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`
- 来源: fao-storage

###### 排放至环境空气的水蒸气 (`vapour_out`)

正流出区间实际外部水释放，不含留在袋内库存的水。

- 选定流: 排放至环境空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_out/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`
- 来源: fao-storage

###### 排放至环境空气的整粒燕麦谷物粉尘 (`dust`)

破袋或搬运实际跨越保管外边界进入环境空气的燕麦粉尘。室内沉降/收集扫集物为waste_sweepings，不是本空气排放；只有另行实测后来确有释放才记其释放。

- 选定流: 排放至环境空气的整粒燕麦谷物粉尘
- 流属性/单位: 质量 / kg
- 数量规则: A_dust/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_resources | retail | 将每一来源组分标为总量、剩余量或已分配量，仅走一路。总量B_k先归属实测直接目标量T_k并扣除全部受益者互不重叠直接量：R_k=B_k-sum direct_k；X_k=T_k+R_k*w_target/sum_all w。B_k已是剩余量时，X_k=T_k+B_k*w_target/sum_all w，不再次扣除。B_k已分配时，X_k=B_k原样使用，不另加直接量或再乘分配比例。记录覆盖范围，三条路径不得重叠。采集前固定驱动：电力按设备实测kWh，未分表共享剩余仅在有校准负载证据时按占用容量×时间；作业按实际人秒；摊位设施按占用/预留m2*h；仓储按占用/预留m3*h；运输按同路段毛kg*km并约束车辆容量。每趟以唯一tour_id从车库出车闭合至回库；因果空驶只按该完整趟次所有装载受益者毛kg*km分配一次，不仅用目标或单路段；资本按全部用户实际寿命容量×时间，修理按实际服务暴露。计入闲置/搭设/闭摊/预留暴露，不逐次收取整资产制造。每服务f_k=X_k/A；卡A/Q乘f_k仅一次得到X_k/Q。若A或驱动和为零/未知而来源非零，不能归一化，须调查并标不完整。 每次剩余分配前记录完整组件／期间受益者集合、直接覆盖作业／容量区间及配对剩余驱动 w_remaining。已完全覆盖的受益者组件同时移出剩余资源及匹配需求；部分直接受益者仅保留尚未表示的组件／作业范围。已直计作业若仍使用共享基础／资本，则保留该独立剩余驱动。公式中的 sum_all w 与 w_target 仅指这些剩余驱动，不是全部原始事件或已完全直计需求。完整目标向量 X 须与全部受益者及负责未用／失败容量核清；不得把全提供方 B/D 平均值当目标来源。支付按实际可直接归属组件记录及实测全部用户物理作业、预留容量时间、设备寿命及空间／冷却使用，组装目标终端／远程／硬件／能源／人员／设施向量，再独立保留目标分类型事件 A。仅 f_target=X_target/A_target 可用于同一目标活动；事件数不能替代不同负载的物理分配。物理范围或遥测未解析仍为不完整。 |  |
| a_goods | retail | 每原件使用实际g专属B/D来源并保留独立发运净重。农业／加工共产出归属先分开实际作物／过程生产单元及其可直接归属操作。本 PCR 有条件采用 FAO LEAP 饲料指引第9.2及11.2.5节：共同关口同功能可比完整谷粒等级用实测干谷粒质量；谷粒／秸秆池仅在每项有用产出实际用于相容饲料功能、DE_j 在同一接收用途及含水基准下独立建立时，固定按实测 q_j*DE_j 份额分配。不假定秸秆产率、不用总能默认值、不将不同功能谷粒／秸秆／加工产品按干质量分开。其他固有非物理可分的异功能不可分池执行下文经济规则；缺失但可取得的 DE 或因果记录不是固有非物理性。非销售残余保留因果处理负担，不作分母共产品。零售不设共产品抵扣；退回/自有回收库存为转移。确有二次产品出售时须先明确修订分配规则，不用负废物量代替。 每个实际上游 g／共同门／来源期间先保留阶段本征投入／中间品／产出数量、兼容含水／状态、失败／返工资源及原始 ID 期初、期末成品和在制品库存向量。规定阶段／共产品分配后，将 B_available_g=B_open_g+B_current_g 核清为互斥的实际发运商品、期末成品、WIP 及其他转出向量：B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g。各向量采用相同实际责任／组件边界及原始版本；不得由最终零售 Q 或当前湿质量估计缺失库存向量。D_dispatch_g 为同一批原始批次独立实测实际发运净燕麦 kg。此处仅在 D_dispatch_g>0 时用 f_g=B_dispatch_g/D_dispatch_g，不能将整个生产期间向量除以较小发运量。全部因果归属失败／拒收／布置资源留在已承诺生产活动及其实际合格产出／库存；全部合格产出为零的活动保留绝对量，不转给事后挑选成功批。发运／库存／来源版本修正追溯每个原受益者。 这些是参考 GHG Product 第9章制定的固定候选 PCR 分配政策；所引标准不验证实际来源模型。每个共同分离关口先细分并直归因果操作。物理模型仅在有独立审查的来源特定资源／产出关系、完整同关口数量／状态、全部受益者、公式、有效日期及来源版本时准入，并对每项产出和购买者一致固定；仅有干质量不证明因果。不可分且功能不同的共产品池若固有无法建立或使用该物理依据，则对整个剩余共同池而非挑选产出执行经济分配：alpha_j=q_j*p5_j/sum_all(q*p5)，X_j=direct_j+R*alpha_j。q_j 为共同关口独立实测合格产量；p5_j 为有记录的共同五年平均净出关口单位价值，保留期间／币种／价格基准，仅有后续市场价时扣除后续成本。全部有用共产品须纳入，仅按相同基本功能分组；处置费、废物或假想避免产品不作正分母价值。实际数量、可取得物理记录、价格缺失或分母非正仍为实例缺数，不触发改用经济法。来源准入前记录物理不可用证据及独立审查者／决策，不允许来源事后选择有利方法。同一契约／版本适用于全部产出向量、原库存及后续修正；干质量／经济敏感性单报，绝不改变固定基准。 实际全部有用产量 q_j 非负，已核实同关口价值非负；真实零价有用产出及其库存仍明确保留在登记中，采用实际零份额。负价处置保留废物／处理分类及责任，绝非有用产出信用／负分母；未决负值须分类／估值证据。R=0 时保留直接向量不计算分数；正 R 时既有非正／缺失分母门保留共同池绝对责任及分配不完整。不编造价格／等份，不删零价身份。 | fao-leap-feed-2016; ghg-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原始计量与追溯台账 | original_id; g; lot; Avena_taxon; supplier; growing_cleaning_drying_route; grain_composition; full_bag_BOM; G; T; wet_dry_samples; destructive_sample_id; inherited_sample_goods_vector; sample_consumption_fate; method_endpoint; acceptance_spec; receipt_handover_return_disposal_time; entitlement_id; claim_policy; source_B_D_hash; history; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 供应商提供匹配批次身份/放行/生产清单；商户逐原件在收货、交付及每次状态改变时称量，核实匹配样本皮重/水分并签署验收、事件和政策台账。执行c_cohort/c_mass/c_goods/c_balance，核对供应商单据/发运、实收、全部库存移动及终态。保留校准溯源、采样不确定性、标签和有日期合同，不用标称质量替代。 供应／来源责任者及独立审查者在首次来源使用前及每次配置／版本改变时核固定阶段分配契约及原 q／DE／价格／物理准入记录，核清全部产出份额及来源向量修正。 | kg; h; timestamp | 逐原件/事件；逐批及条件变化匹配采样 | 完整闭合组及全部关联期间 | 供应商发运、全部保管场址及实际摊位交付 | per reference flow | 原始记录/校准/合同/接收证明/完整对账及不确定性 |
| cp_services | retail | freight; warehouse; stall; work; power; payment | 原始计量与追溯台账 | provider_owner; object_stage_interval; actual_contract; segment_GPS_km; tour_id; depot_departure_return; all_loaded_tour_beneficiaries_kg_km; gross_kg; volume_m3; area_m2; occupied_reserved_h; person_seconds; kWh_meter_start_end; payment_event_id_type; all_beneficiary_driver; B; D; lifetime_capacity; source_hash; exclusions; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | 承运者记录每个载货/空返路段并称载荷；保管/市场经营者测量尺寸和半开占用区间；商户计量电力及作业时间；支付服务者提供分类型唯一事件日志。逐实例采集完整独立可查资源来源及责任排除。按a_resources分配并按c_native计算。票据仅作证据，不将费用换算排放。记录仪表校准、时钟同步、全部受益者对账及无活动证据。 | tkm; m3*h; m2*h; h; kWh; Item(s) | 逐路段/事件/表计区间及每次合同/来源改变 | 完整闭合组及全部关联期间 | 全部实际运输、仓储、市场、商户及支付场址/服务者 | per reference flow | 原始记录/校准/合同/接收证明/完整对账及不确定性 |
| cp_bio | retail | oxygen; vapour_in; co2; vapour_out; dust | 原始计量与追溯台账 | lot; bag_barrier; custody_T_RH_time; wet_dry_mass; inlet_outlet_kg_m3; flow_m3_h; gas_T_P; dry_wet_basis; signed_J; outer_boundary; external_analytical_storage; matched_signed_blank; indoor_deposit_inventory; kg_h_exposure; grain_dust_carbon; calibration; detection_limit; uncertainty | 有资质试验责任者取得代表性配对批次/袋样，按c_bio做校准且匹配保管条件的气体通量和逸出粉尘计量，同时各责任者记录全期间温湿度/库存质量。记录取样选择、围护渗透、气体存量修正、空白及适用性；取样活动/资源归实际责任者。实测摄入/排放与商业谷物质量及来源已含通量分开；覆盖全部条件/期间，否则明确不完整。 | kg; kg/m3; m3/h; K; Pa; h | 逐批/条件层及连续暴露记录 | 完整闭合组及全部关联期间 | 全部保管主体及匹配试验设施 | per reference flow | 原始记录/校准/合同/接收证明/完整对账及不确定性 |
| cp_waste | retail | all waste and treatment rows | 原始计量与追溯台账 | original_carrier_id; parent_child; exact_composition; remaining_grain; wet_dry_tare; new_generated_kg; opening_closing_stock; stage_accepted_rejected_kg; receiver; route; treatment_source_B_D_hash; freight_owner; evidence | 商户及接收者按c_balance/c_waste对每次生成/转移/分离/验收/拒收载体称量，识别准确结构和污染，保留废物移交及实际接收工艺记录。用唯一阶段ID追踪部分处理和再发运。对清本征质量库存并用实称接收验证推算量；接收者/去向未知则不完整。 | kg | 每次废物事件和每个接收阶段 | 完整闭合组及全部关联期间 | 全部实际保管及废物接收方 | per reference flow | 原始记录/校准/合同/接收证明/完整对账及不确定性 |
| cp_laboratory | retail | laboratory | 有界实验运行资源及试样台账 | run_id; parent_run_id; provider; method_id; instrument_id; specimen_ids; sample_origin_g; actual_load; preparation_start; measurement_start_end; cleanup_end; failed_blank_repeat; instrument_reserved_h; staff_active_h; lab_area_m2_h; all_beneficiaries; kWh; water_kg; exact_gases_reagents_consumables; source_B_D_hash; capital_lifetime; residue_identity_mass_receiver_stage; component_owner; uncertainty; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | 实验责任者记录每个实际方法运行、试样移交、校准/空白/重测和失败结果。直接计量能源/材料及校准时间，按laboratory_gate/c_laboratory保留完整全受益者仪器/人员/空间池、来源清单及实际残余接收记录。试样历史与goods及实物库存对清，排除重复商户资源。签署来源归属并记录方法校准、不确定性及未解决身份。 | Item(s); h; m2*h; kg; kWh | 每次运行及试样移动；每次来源/方法变更 | 全部责任组关联试验，含失败及支持运行 | 实际实验室、送样及残余接收者 | per reference flow | 运行日志、表计/校准记录、实际合同、完整资源及去向对账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_cohort | retail_service | 采集前按实际g/批次/首次收货和责任商户识别有限原件收货组；追踪全部原件、销售、替换、退回和废物事件，直至无实物原件留库或去向未定且适用有日期的退回/索赔时钟全部闭合。记录实际政策触发/时长/日历/时区和已知索赔解决，不设默认期限。Q=sum实际最后合格交付且最终保留的符合规格净kg，排除皮重。替换仅履行一个权益；加入保留替换件前冲销已退回质量。仅退款不能证明物理退回。结局未知或库存未解决则组不完整；Q为零不能出单位结果。迟到事件以关联冲销重新打开版本。内部转移不产生Q。 | original_id; entitlement_id; net_kg; acceptance; return_events; policy_clock | Q |  |
| c_mass | goods; retail_service | 逐原件及状态改变时用校准衡器称毛重G和匹配实际包装皮重T：净重M=G-T。T来自同结构空袋实称样本，并校正附着内容物/内衬/水分；保留采样方法、代表性和不确定性，不用标称袋标签。在供应/收货/交付点取得另有唯一标识的匹配批次样品，使用验证的谷物水分方法；待售袋保持原封，破坏性试样不得回到待售库存，逐试样记录发运/消耗/去向及继承的货物向量。该方法须记录干燥终点和挥发损失偏差；w=(m_wet-m_dry)/m_wet，dry=M*(1-w)。湿基和干基台账分开；Q不换算标准水分。保留温度/湿度/时间和袋状态。取样谷物消耗、耗材、运输、能源和废物由试验责任者/责任组计入一次；样品原件来源向量不得同时进入保留销售库存或第二来源。 | G; T; m_wet; m_dry; sample_method | net_kg; dry_kg; w | fao-storage |
| c_goods | goods | A_goods为本闭合组引入的原件发运净kg之和，包含因果损失/拒收/丢弃原件，每件仅计一次。来源f=B/D包含原包装及至发运全部生产。同原件退回不增加制造。将期初原件历史及其来源向量带入该组；闭合前对清全部实际新增原件。混合g须保留独立A_goods,g和f_g，合计A_goods,g*f_g/Q；不得固定A_goods=Q或用最终袋数倒推。 此处 B 和 D 是 a_goods 固定的匹配 B_dispatch_g 与 D_dispatch_g；source_gate 不得提供未分配生产总池分子。 | original_dispatch_net_kg; g; B; D; history; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate | A_goods; goods_resource_per_Q |  |
| c_native | all input service rows | 逐实际实例独立记录本征A：运输=sum(实运毛kg/1000×实际路段km)，仓储=sum已识别保管空间/资产组件占用/预留m3*h，摊位=sum已识别市场空间/资产组件占用/预留m2*h。按唯一责任键去重同一物理空间、资产组件及区间；独立仓储设备和市场空间可同时存在，不因时间戳相同而去掉不同资源，作业=实际人秒/3600，电力=直接计量输入kWh，支付=有记录的服务者事件类型及标识数量并匹配逐事件资源来源。失败/退款/冲正支付事件仍是独立分类的实际事件，不是销售或Q。仅现金作业须以证据证明无电子事件；现金操作归work。市场经营者打包服务须按责任范围分解，使市场清洁/安保/公共卫生/资本归stall来源，而商户电力和作业不得重复。 每项准确服务保留独立观测 A_target 及按 a_resources 完整组装 X_target，不用提供方整体 B/D；f_target=X_target/A_target 乘 A_target/Q 只得到 X_target/Q 一次。保留组件特定直接／剩余驱动凭证及全部提供方核清；仅活动分母为正而目标覆盖不完整，仍不是完整来源。 | native_activity; resource_B; D; owner_matrix; driver; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | A_i; f_i; X_i/Q |  |
| c_bio | oxygen; vapour_in; co2; vapour_out; dust | 对同批代表袋及实际保管温度/湿度/时长/通风，采集在匹配温压和干/湿气基准下的校准进出口质量浓度kg/m3及体积流量m3/h，并记录围护气体存量变化。逐物种s及互不重叠区间，有符号重建外部通量为J_s=integral[(F_out*C_out-F_in*C_in)-(F_blank,out*C_blank,out-F_blank,in*C_blank,in)]dt+(DeltaS_s-DeltaS_blank,s)，单位kg。F为m3/h，C为kg/m3，时间为h；空白采用相同符号、边界及区间。S为暂留在外部分析围护内的物种量，不含袋/保管空间库存或已收集室内沉积物。J正值为释放、负值以abs(J)记摄入，按区间分记，不跨期将摄入和释放净掉。仅实际跨越声明的保管外边界至环境空气的通量是基本流输出。室内悬浮/沉积物在实际跨界前保留为内部存量或收集废物，不重复计粉尘排放及扫集物。出现未支持的负CO2/粉尘或正氧通量时须先增准确反方向卡才可完成。空白、袋渗透性、开闭气体边界、检出限和外推不确定性须匹配原件暴露。仅在匹配条件下按实际净谷物kg*h放大同批试验速率；条件未知须试验，不用泛用因子。粉尘对实际逸出保管外边界的空气单独做重量采样；室内沉降和收集扫集物是存量/waste_sweepings，不是环境空气排放。用实测谷物/粉尘碳含量核对干物质/碳和水与库存；不从毛失重倒推单物种。其他物种须增补。低于检出限是有界不确定性结果，不是已证零。 | lot; kg_m3; m3_h; h; T; P; chamber_storage; grain_kg_h; sample_uncertainty | A_oxygen; A_vapour_in; A_co2; A_vapour_out; A_dust | fao-storage |
| c_balance | goods; waste rows | 分别使用件数、谷物湿基净kg、谷物干kg、包装kg及资源向量台账。逐兼容物理质量台账：期初+收货+退回+转入+实测环境摄入=客户毛实物交付+转出+新生废物+实测排放+期末。客户毛实物交付包含后来退回或拒收的先前向外交付，与退回采用相同物理账基，不是最终保留Q。退回中仅计一次实际退回载体，并与先前实物交付配对；保留状态转换关联，不将干基台账直接加进湿基台账。同原件退回再售是配对冲销/移动，不是新增供应。实测因果损失和失败事件资源归引发它们的组。含谷物及袋的整原件是一个废物载体；只有实际分离后才变成实称散谷物和准确剩余空袋载体，不同时计父件与子件。其他污染物/复合结构须准确增补卡和处理。 | opening; receipts; returns; transfers; uptake; handover; new_waste; emissions; closing | balanced native ledgers |  |
| c_waste | waste and treatment rows | 废物W_i为按实测接收状态记录的实际新生成载体kg，独立于处理A_treat_i；后者为各互不重叠接收阶段实际验收kg。保留库存、拒收载荷、部分处理和重新发运，不重复已完成阶段。废物输出卡只记录物理移交，不再自动链接第二处理来源；对应处理服务承担实际去向/资源，若freight已计运输则处理来源排除运输。去向专属来源不得再重复乘去向比例。接收者/路线可后采，但逐阶段实际质量和准确材料身份必填。 | carrier_id; stage_id; W_i; accepted_kg; rejected_kg; fate; source | W_i; A_treat_i |  |
| c_laboratory | laboratory | 每个准确运行实例p，A_laboratory,p计已执行且声明方法/负载/结果类型的唯一运行。重复导出日志不增加运行。空白、校准或重测要么为独立追踪运行，要么已含在父运行来源，二者互斥并记录父关联。先逐运行直接计量资源。其余共享仪器/人员/设施资源分别按实际预留仪器小时、活跃人员小时和占用实验室m2*h在全部受益运行间分配；搭设、失败工作及闲置/待机资源保留在对应完整资源池。仪器资本/维护按全部用户完整寿命预留仪器小时分配。逐资源组件记录总量/剩余/已分配模式，仅从总池扣全部受益者直接量，并只乘一次规定驱动份额；已剩余或已分配量不再扣减/再分配。实际所得运行专属向量X_p形成f_p=X_p/A_laboratory,p，交换A_laboratory,p/Q乘f_p仅得到X_p/Q一次。完成唯一运行的A可以为1，但样品负载/时长/资源独立实测，不是默认资源系数。分母缺失/为零而资源已发生时不完整。 每项实验组件分别执行 a_resources 资源与需求配对移除：已完全归属范围移出剩余池，部分直接运行仅保留未匹配作业／容量，已归属 X_p 不再共享分配。 | cp_laboratory; run_id; native_A; source_B_D; allocation_driver; Q; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_laboratory/Q; X_laboratory/Q |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 当前全部具体参考/产品/废物/基本流身份均未绑定；质量及其单位组仅识别参考计量属性，不识别具体流。逐实际实例取得官方直读响应和receipt，核验原始哈希/状态/UUID/中英文名称/类型/状态/属性/单位及基本流环境介质与本准确对象相符。身份未知阻止数据集完成；近似名称搜索命中和本前瞻产品类均不是UUID。不同实例保留独立交换。 | 逐实例准确原响应、receipt、哈希及适用性判断 |
| q_completeness | retail | 任何计量/身份/来源缺口均不是零。对全组和全部保管期间证明每卡发生或未发生。逐来源组分对照责任矩阵及原袋BOM；来源不完整、实际干预/物种/材料未建模或终态未解决均阻止完成。本PCR不提供固定安全阈值、排放因子、袋重或寿命。 | 完整签字台账、原始来源清单、校准及不确定性范围 |
| q_alignment | retail | 两种语言保留相同有序卡/规则/协议ID及数量。核验structured guidance中的完整源表及卡内容；仅无schema错误不足以证明完整。报告总量须附日期/地域/保管分层及不确定性，并对迟到事件版本更正。 | 双语语义审查、准确投影字段读回及源哈希 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 逐卡核对对象/方向/类型/状态/介质/单位/公式/协议与原始证据；全部source_gate和q_completeness义务均须满足，库存/物质/资源分母和责任对清后方可完成数据集。 |  |
| v_candidate | retail | 当前为未绑定身份的候选方法；mapping/atomic/localized标记、schema及计量检查均不代表科学、现场合规或发布批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 仅与实际匹配g及服务渠道的下游建模。 |
| allowed_use | 完成全部身份/来源/计量及闭合要求后的同边界使用。 |
| excluded_use | 不作全叶平均、营养等价比较、品牌合规证明或零负担商品。 |
| required_metadata | 完整限定信息、所有者/源关口/期间、Q和分层结果。 |
| required_quality_disclosure | 来源/计量/身份缺口、不确定性、未发生证明及完整性状态。 |
| update_trigger | 批次/路线/袋材/场址/合同/来源/测量方法变化或迟到责任事件。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位属于该组；不证明实际交易。 |
| un62411 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62411 | 分类叶范围；不证明整叶等价。 |
| oats-case | handbook | https://www.mccauleysfeeds.com/horse-feeds/whole-oats/ | 单一整燕麦马饲料袋装形态案例；不限定品牌，不继承袋重/营养/安全或无尘默认，不证明实际袋材/分类单元/摊位交易。 |
| fao-storage | handbook | https://www.fao.org/4/x5065e/x5065e04.htm | 呼吸与湿度交换机制；不采用其阈值/表值/异常绝对湿度单位为当前默认，计量由c_mass/c_bio规定。 |
| fao-leap-feed-2016 | handbook | FAO 2016，Environmental performance of animal feeds supply chains，第9.2及11.2.5节；https://www.fao.org/4/i6433e/i6433e.pdf | 实际饲料功能／共同关口物理因果示例及五年经济方法；不是通用干质量分配或默认产率／能量。 |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard，第9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分／直归、已证物理关系优先及固有非物理时共同关口经济分配、全部产出一致；此处具体驱动和五年窗口为 PCR 政策，不是来源已验证的实际模型。 |
