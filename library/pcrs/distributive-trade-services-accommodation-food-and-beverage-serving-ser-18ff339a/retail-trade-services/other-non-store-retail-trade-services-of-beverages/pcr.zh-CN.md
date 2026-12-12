---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-beverages
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的密封罐装碳酸软饮料常温市场摊位零售

## 1. 范围与适用性

原厂密封、常温可储存、以水为基的非酒精碳酸风味饮料，采用独立金属罐，经临时市场摊位面对面供应最终使用者，不主动冷却。这是跨品牌、风味、甜味体系、罐体结构及容量的可复用饮料与服务类。配置g固定实际配方、碳酸化、净灌装量及体积基准、罐体/盖/内涂层/拉环BOM、批次、供应者和规定保管条件；保留不同g的结果。金属罐界定密封单容器操作、计数对账及整罐拒收方法；常温零售与制冷供应区分。不以特定品牌、配方、罐容量或合金作默认准入。

排除酒精饮料、乳基饮料、无风味水、非碳酸饮料、浓缩物、可补充/开放分装及零售制备。固定店铺、网络/邮购、自动售卖和上门路线不在本PCR内，后两者仍属于CPC624允许路线。待售库存不得主动冷却、加冰、加热、开罐或分装；若发生，须扩展适用边界和准确清单后才能声称完成。消费者出行、消费及正常保留罐的处置在外；零售方负责的索赔及拒收产品处理在内。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-beverages |
| classification_refs | CPC 3.0 62426; narrower |
| covered_products | 原厂密封、常温可储存、以水为基的非酒精碳酸风味饮料，采用独立金属罐，经临时市场摊位面对面供应最终使用者，不主动冷却。这是跨品牌、风味、甜味体系、罐体结构及容量的可复用饮料与服务类。配置g固定实际配方、碳酸化、净灌装量及体积基准、罐体/盖/内涂层/拉环BOM、批次、供应者和规定保管条件；保留不同g的结果。金属罐界定密封单容器操作、计数对账及整罐拒收方法；常温零售与制冷供应区分。不以特定品牌、配方、罐容量或合金作默认准入。 |
| excluded_products | 排除酒精饮料、乳基饮料、无风味水、非碳酸饮料、浓缩物、可补充/开放分装及零售制备。固定店铺、网络/邮购、自动售卖和上门路线不在本PCR内，后两者仍属于CPC624允许路线。待售库存不得主动冷却、加冰、加热、开罐或分装；若发生，须扩展适用边界和准确清单后才能声称完成。消费者出行、消费及正常保留罐的处置在外；零售方负责的索赔及拒收产品处理在内。 |
| representative_product | 声明实际g的跨品牌密封罐装碳酸软饮料 |
| production_route | 完整上游灌装罐来源→常温运输/保管→市场摊位交付→责任索赔/拒收闭合 |
| market_state | 实际声明条件下原厂密封常温可储独立金属罐 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含货物负担的密封罐装碳酸软饮料常温市场摊位零售 |
| How much | 固定g的一次最终保留合格原罐交付 |
| How well | 完整封口及实际批次验收；披露实际容量/净灌装量 |
| How long or cycle | 一个包括退回/索赔权的闭合有限原罐组 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 最终保留密封罐碳酸软饮料零售交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g/配方/碳酸化/净灌装/体积温度基准；罐BOM；批次/供应者；来源关口/B/D；责任/期间/场址；常温条件/验收证据；原权益/退回闭合/Q；不确定性及未验证身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 参考为一次最终验收保留原罐交付，不是饮料质量；c_cohort定义Q_g。不将罐数换kg，不把不同灌装量视作等价服务。 |
| m_native | all inventory rows |  |  | 保留各本征分子且每参考流仅归一化一次。1000 kg=1 t；3600 s=1 h。各计数服务使用卡/协议明确事件，不是未定义通用件。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 从摇篮至供应发运完整灌装罐来源加责任零售 |
| starting_condition_role | 含货物服务边界 |
| product_classification_scope | CPC3.0 62426; narrower |
| recursive_input_rule | 原件转移继承原向量，不递归投入最终零售服务 |
| upstream_dataset_requirement | 准确g及完整goods_gate/source_gate B/D |
| disclosure | 全部参考限定、来源责任及完成缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 原厂密封、常温可储存、以水为基的非酒精碳酸风味饮料，采用独立金属罐，经临时市场摊位面对面供应最终使用者，不主动冷却。这是跨品牌、风味、甜味体系、罐体结构及容量的可复用饮料与服务类。配置g固定实际配方、碳酸化、净灌装量及体积基准、罐体/盖/内涂层/拉环BOM、批次、供应者和规定保管条件；保留不同g的结果。金属罐界定密封单容器操作、计数对账及整罐拒收方法；常温零售与制冷供应区分。不以特定品牌、配方、罐容量或合金作默认准入。 | un624; un62426; codex-category |
| reference_gate | retail | 一个Item(s)是配置g的一次最终保留且合格的原厂密封单罐交付，不是一笔付款、订单、多联包或重试。Q按c_cohort计最终验收权益。实际净饮料量及声明体积/温度基准作为配置元数据并保留供应证据，不从罐数或标称mL推kg。不同灌装量/配方不是环境等价物，分别发布g。排除酒精饮料、乳基饮料、无风味水、非碳酸饮料、浓缩物、可补充/开放分装及零售制备。固定店铺、网络/邮购、自动售卖和上门路线不在本PCR内，后两者仍属于CPC624允许路线。待售库存不得主动冷却、加冰、加热、开罐或分装；若发生，须扩展适用边界和准确清单后才能声称完成。消费者出行、消费及正常保留罐的处置在外；零售方负责的索赔及拒收产品处理在内。 |  |
| goods_gate | goods | 货物来源为准确完整灌装罐从摇篮至供应发运：原料生产，含水及实际甜味/风味/添加物；实际CO2来源和碳酸化；加工、灌装、清洗、制罐及内涂层、全部原次级包装、公用工程、直接排放、运输、资本/维护及废物处理。本征D_g为合格完整罐数，不是饮料kg或空罐。原饮料、所含CO2和包装负担只纳入一次，不将其组分质量又作零售采购。来源分配须符合a_upstream，必要时按来源拆分。 |  |
| source_gate | all source instances | 逐来源固定准确对象/状态/配置、责任者、关口、地点、期间、完整资源向量B及匹配本征产出D>0。资源包括直接材料/能源/水、相关人员与仪器、空间、资产制造/维护/报废、运输、直接排放和下游残余处理。声明纳入/排除的组件—阶段—地点—时间格。完整服务只采用一次，已含组件不另作投入；同时占用的独立设备/空间不是重复责任。自营与采购服务要求相同实测来源重建；供应细节缺失保持为完成缺口，不作零。 |  |
| acceptance_gate | retail | 收货、保管变化、每日开闭及最终发运时记录批次/有效期/召回、封口完整、泄漏/腐蚀/损伤及供应者允许保管条件。按实际批次验收说明；FDA包装建议支持检查，并非通用保质期或压力/温度数值阈值。疑似或未确认合格罐不得进Q。配方/灌装和验收通常由供应文件证明，不强加常规破坏性实验服务；必要证据缺失时不得认定合格，直至提供另行明确且完整计入资源的验证方法，不静默遗漏或把试验当免费。 | fda-package |
| incident_gate | incident; reject_can; treat_can | 整罐拒收和破罐事故有不同来源关口。reject_can为含实际饮料/顶空及BOM的完整原组装载体，在交给明确接收者时称重；treat_can只负责该载体自交接至有记录拆包、脱气、液体处理、金属回收/残余处置及废物运输。所含饮料/金属/气体不另加废物质量。交接前破裂触发incident：每个已识别受影响原罐对应一次有日期的围控作业，自首次损失事件至确认最终残余处理，含即时泄漏、实际空气中气体/蒸气、收集液、碎片、清洁材料/水及受影响面积。事故来源拥有这些实际交换和全部处理，该罐不得又进reject_can/treat_can或cleaning。不将整包净失重改称CO2。来源须按c_incident逐识别相/物种及实际介质对账；起始排放未观测时保留估计界限/方法和不确定性，否则标记不完整；未见泄漏本身不能证明无反向气体转移。 |  |
| normal_condition_gate | retail | 普通密封罐期间按cp_condition/c_condition采集实际暴露及包装特定的供应或实测封口/阻隔证据。匹配准确g、封口结构/完整性及声明温度/压力/保管条件；金属结构或稳定毛重本身不能证明零交换。逐相关物种和方向分开，明确kg/(Item(s)*h)速率界限，或覆盖明确匹配暴露的已累计kg/Item(s)界限。未经明确推导不得用透过系数代替已验证整罐速率。不强加新常规实验：实际匹配供应/计量证据可以充分，缺证据则仍不完整。内部溶解/顶空再分配不是外排放。事故/服务来源以外的实质外界交换在完整采用前须有准确物种—方向—介质卡；最终卡身份未解时，cp_condition仍独立采集交换界限。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的密封罐装碳酸软饮料常温市场摊位零售 | required | 实际scope_gate及条件发生 | foreground | retail_service |

### 过程：含货物负担的密封罐装碳酸软饮料常温市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 原厂密封罐装碳酸软饮料 (`goods`)

供应发运的一罐准确g完整灌装饮料；原饮料、罐及原包装按goods_gate纳入；c_goods保留原负担向量。

- 选定流：原厂密封罐装碳酸软饮料
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_goods/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：

###### 罐装软饮料公路货运 (`freight`)

按a_freight使用实际载货毛质量和距离的准确车辆/趟次/路线来源，含责任逆向交付。

- 选定流：罐装软饮料公路货运
- 流属性/单位：运输活动 / tkm
- 数量规则：A_freight/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 常温包装饮料保管服务 (`storage`)

实测占用/预留体积时间；完整无冷却仓储来源，含遮蔽、设备、仓储所属操作、维护和实际公用工程，不重复商户操作。

- 选定流：常温包装饮料保管服务
- 流属性/单位：体积时间 / m3*h
- 数量规则：A_storage/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 临时市场摊位空间服务 (`stall`)

预留面积时间，含遮蔽、公共设施/安保和场地资产，不含另属商户设备、电和清洁。

- 选定流：临时市场摊位空间服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_stall/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 人工密封罐零售操作服务 (`work`)

检查、计数、销售、现金、布置及索赔的活跃人时。自营来源含人员时间和商户桌/秤/手工具生命周期；不含另计用电、仓储操作及事故作业。

- 选定流：人工密封罐零售操作服务
- 流属性/单位：时间 / h
- 数量规则：A_work/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 市场摊位电表处电力 (`electricity`)

明确电压和表界的实际商户照明/设备用电，匹配来源含供电网络损耗，排除服务方已含电力。

- 选定流：市场摊位电表处电力
- 流属性/单位：能量 / kWh
- 数量规则：A_electricity/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 市场摊位例行表面清洁服务 (`cleaning`)

逐方法/作业实际清洁面积，含人工/设备/水/化学品及残余处理；排除incident已拥有事故区域。

- 选定流：市场摊位例行表面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：A_cleaning/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_services`
- 来源：

###### 零售电子支付处理服务 (`payment`)

仅实际使用时：一个唯一服务方—阶段/类型/结果处理事件。失败授权、扣款/退款/重试为各自类型实例，须准确完整供应资源覆盖；货币手续费不是活动。现金操作归work。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流：零售电子支付处理服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_payment`
- 来源：

###### 牛皮纸零售手提袋 (`bag`)

实际新加商户袋发出或损失质量，来源具准确纸级/胶/提手BOM；原次级纸箱已属goods，不是此投入。其他材料须新增准确卡。

- 选定流：牛皮纸零售手提袋
- 流属性/单位：质量 / kg
- 数量规则：A_bag/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_goods`
- 来源：

###### 完整拒收罐装软饮料处理服务 (`treat_can`)

本征量为接收关口验收的准确完整组装载体kg，与reject_can匹配；按incident_gate包含完整下游阶段及实际脱气/液体/金属/残余终态；各接收者/方法/状态分实例。

- 选定流：完整拒收罐装软饮料处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_can/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 破裂罐装软饮料围控与修复服务 (`incident`)

一个原罐事故，有明确起点、地点、实见损伤、受影响面积及已核对闭合；按incident_gate/c_incident计完整资源和实际释放。多罐分别构成本征事件；共同清理池在直接归属后按实测事故前原罐毛质量分配一次。

- 选定流：破裂罐装软饮料围控与修复服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_incident/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_incident`
- 来源：

###### 瓦楞纸板零售废物处理服务 (`treat_board`)

按具体处理阶段/接收者实际验收kg，含运输及拒收物至最终终态，不假定回收抵扣。

- 选定流：瓦楞纸板零售废物处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_board/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 牛皮纸零售袋废物处理服务 (`treat_paper`)

逐接收者/阶段实际验收的商户袋废物kg，含实际涂层/胶状态及残余终态。

- 选定流：牛皮纸零售袋废物处理服务
- 流属性/单位：质量 / kg
- 数量规则：A_treat_paper/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 最终保留密封罐碳酸软饮料零售交付 (`retail_service`)

参考交付按reference_gate为一个最终合格且保留原罐，不因此前失败尝试增加；库存、拒收、样品或未决索赔均无Q。

- 选定流：最终保留密封罐碳酸软饮料零售交付
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_cohort`
- 来源：

##### 废物流

###### 完整拒收罐装碳酸软饮料 (`reject_can`)

一个含实际饮料/顶空及完整罐BOM的组装废物载体；仅记录移交，处理归treat_can。破罐事故不入本载体。 卡数量按c_waste为毛对外移交减实际接收者退回；生成及全部库存/毛移动另独立记录。

- 选定流：完整拒收罐装碳酸软饮料
- 流属性/单位：质量 / kg
- 数量规则：A_reject_can/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃瓦楞纸板饮料纸箱 (`waste_board`)

实际分离原纸箱载体，含附着标签/胶；制造归goods。生成及转移时称重，区分可复用库存。 卡数量按c_waste为毛对外移交减实际接收者退回；生成及全部库存/毛移动另独立记录。

- 选定流：废弃瓦楞纸板饮料纸箱
- 流属性/单位：质量 / kg
- 数量规则：A_waste_board/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃牛皮纸零售手提袋 (`waste_paper`)

最终保留交付前实际丢弃的商户袋，区别于交给消费者的袋；制造只归bag一次。 卡数量按c_waste为毛对外移交减实际接收者退回；生成及全部库存/毛移动另独立记录。

- 选定流：废弃牛皮纸零售手提袋
- 流属性/单位：质量 / kg
- 数量规则：A_waste_paper/Q_g
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：per reference flow
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_waste`
- 来源：

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_upstream | goods | 先细分可独立对账的产品专属原料/罐/灌装/公用工程，保留实际直接向量及全部继承库存一次。识别全部实际有用产出、功能、状态、原生数量、去向和共同生产关口/期间。干质量分支仅准入有据可比材料功能/组成/状态的同阶段池，且独立实测无水产出质量能够代表实际共同材料吞吐关系；记录来源机理和驱动适用性、实际水分及含已分配成品库存的全部有用产出，分母排除自由/留存水、废物及内循环。不能自动用于糖/糖蜜/能源、不同化工功能共产品或材料/能源混池。其他产出先按physical_source_basis采用唯一可用的来源特定物理依据；仅知总共同过程不能识别各自贡献。物理分配固有不能建立或不能使用时，按economic_source_pool对该整个剩余池全部有用产出分配，不能目标用物理份额而其他产出追加经济份额。对原本可用依据，仅缺可取得表计/产出/库存/组成/系数或模型验证记录时，仍属missing_field_evidence，不能切经济；分支自身不能区分时记录allocation_basis_unresolved及准确所需工程师/来源保管证据。有效干质量池固定w_j=m_dry,j/sum_all useful m_dry，互斥直接细分后R=B-sum_all D_j，X_j=D_j+R*w_j。产品专属分离后直接工作不使该产品退出剩余共同生产受益者。R=0不相除，正R但分母零/未知则保留绝对量/不完整；已归属向量不再分份额。实际回收CO2保留来源、分离/净化/压缩及共同来源责任，无避免排放抵扣。CHP按chp_source/unsupported_source_extension固定功能和状态层级，不用干质量规则或自选方法：工艺热采用能量含量，唯一作功用途且状态有定义时采用作功能力，已声明混合用途按其规则采用一致整池能量含量政策。所有生产分配保留原ID组件向量，并核对V_open+V_added+V_transfer_in=V_actual_dispatch+V_other_transfer_out+V_close，含在制品和成品库存。先分完整有用生产，再携直接追踪验收发运原件或独立实测原产出均质分拆份额；仅B_dispatch=V_actual_dispatch除同原生关口匹配D_dispatch。其他发运/可恢复转移/期末各带原向量，不以全生产除较小发运量、不重新分配继承库存。已限定发运来源不再扣库存。负责生产损失/处理内含一次，后续库存损失留原负责队列。 | ghg-product-2011; ghg-chp-work |
| physical_source_basis | 货物上游来源池 | 在固定同功能干质量分支及独立细分之后，只有一手机理方程或独立受控证据能在实测工况下唯一确定各实际产出j的非负同组件原生需求d_total,kj时，才准入物理来源依据。加性d_total,kj=a_kj*q_j是一种形式，a单位为组件原生资源/产出原生单位；非线性方程仅在无需建模者另选交互/基础份额即可确定贡献时准入。固定联产比或仅总量非线性定律不能识别各需求。独立U_k须在事前固定计量/模型不确定性内与sum_all d_total,kj对账，包含全部有用产出、库存、失败及基础/闲置组件。系数/函数须一手方程定位、单位、实际有效域及独立验证，只有观察拟合不够。守恒不能唯一确定时须受控独立变化识别，不能虚构独立观察。实体服务组件按a_shared完整/部分直接覆盖和匹配剩余同组件原生需求处理，不把负担向量比例当已覆盖实体工作。剩余J采用X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj，完整直接覆盖者仅获Full；要求数量/剩余非负且sum_all X_kj=B_k。组件/单位分开，R=0不相除，正R但需求缺失/零则保留绝对量/不完整。共同生产池中的产品专属直接作业，不使产品退出仍共同的机理；适用CHP固定分支优先。供方过程工程师记录实际机理/约束及独立证据，来源保管人提供原始产出/表计/库存/价格，数据作者绑定准确来源哈希，记录physical_basis_usable、physical_allocation_unusable或allocation_basis_unresolved。固有共同交互或受限联产使产出专属物理贡献不可用时触发已固定整池economic_source_pool，通常可用计量缺失仍属现场证据缺口。供方签名、缺方便表计或结果偏好不能选择分支。 | ghg-product-2011 |
| a_shared | all retail source instances | 逐组件声明总B、剩余R或已归属X。逐实体组件识别完整Full_j及全部匹配原生需求一起直接覆盖的F，以及互斥部分直接T_j的J。总R=B-sum_F Full_j-sum_J T_j；F仅获Full_j，J获X_target=T_target+R*w_remaining,target/sum_J w_remaining。剩余驱动为准确移除直接向量覆盖需求后同组件独立实测需求；不由资源向量比例、货币或其他组件直接活动证明已覆盖需求。要求组件/需求非负闭合且sum_all X=B。R=0不除驱动；正R但剩余需求零/未知时保留具名绝对责任及分配不完整；剩余量仅加目标直接量一次、不再扣；已归属X原样使用。固定驱动为电力实测kWh、未分表设备校准功率×时间、操作活跃人时、摊位预留m2*h、仓储占用/预留m3*h及按方法实清m2。资本/维护用同资产寿命内全部受益者的同类驱动，闲置/准备资源保留分子。不按收入分配。发生资源而分母缺失/零则不完整。 |  |
| a_freight | freight | 趟次为出库至回库，唯一列明载货、空驶、逆向、停留路段和全部受益者。逐运输资源组件先按a_shared处理完整/部分直接向量及匹配覆盖原生需求，再以全部剩余受益者实际尚未覆盖毛kg*载货km部分分整趟剩余向量。不按负担向量比例推覆盖kg*km。没有直接覆盖需求时为完整全用户质量距离；下文实际完整原生A_freight不受资源归属改变。保留路段/货载/覆盖ID及组件sum X=B；R=0不相除，正剩余但不能识别剩余驱动则不完整。空驶/调位/停留资源仅入该向量一次。车辆/设施寿命资源按本趟车辆小时/全寿命趟次小时进入，保留闲置资源。A_freight=目标载货kg*km/1000 tkm，f=X_target/A_freight，故A_freight*f=X_target。不逐路段重复整趟因子。供应来源及废物服务已含运输不在此重复。 |  |
| a_transfer_loss | goods; retail | 各原罐无论当前湿/毛质量如何，均将原来源向量及原配置原样带过库存和组间转移。原货物负担仅一次转给接收组，操作/事故/索赔资源留在因果所属组。未售期末库存须明确转移后才能闭组，不用销售得率份额删除。退罐链接原身份，不作新采购；失败替换和毁损罐保留货物及因果负担，不进Q且不获避免产品抵扣。不假定零售共产品；实际出售次级产出须先明确分配。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cohort | retail | retail_service | 本征计量及追溯记录 | g; original_can_id; entitlement_id; receipt; dispatch; return; replacement_link; acceptance; return_deadline; claim_status; stock_transfer; final_fate; owner; date | 商户在摊位及库存关口逐保管/销售/退回事件计数，连接实体原罐和客户权益；声明退回权到期及未决索赔解决后才闭合。每权益只计一罐最终验收保留品。迟到索赔以版本化记录重开；每日及闭组对账，保留签字凭证和计数审计。 | Item(s) | 逐事件及每日/闭组对账 | 完整责任组及匹配来源期间 | 全部实际责任场址及供应方 | per reference flow | 签字原记录、校准、来源哈希、不确定性及对账 |
| cp_goods | retail | goods; bag | 本征计量及追溯记录 | g; original_id; lot; recipe; actual_net_fill; volume_T_basis; supplier_spec; closure_barrier_bounds; actual_time_temperature; BOM; original_B_D; source_hash; original_transfer_vector; original_stage_stock_ids; opening_WIP_finished_vectors; stage_added_vectors; actual_dispatch_other_transfer_closing_vectors; B_dispatch; D_dispatch; same_gate_all_output_dry_mass_moisture_function; branch_valuation_values; recoverable_Out_receiver_vector_ack; new_bag_kg; original_opening_receipts_closing; calibration; owner; custody_cycle; unique_Out_event_id; closing_stock_label_on_Out; linked_reentry_In_event | 供应来源责任人提供a_upstream原ID阶段/在制品/成品/发运/其他转移向量、同关口全部产出干质量/水分/功能及实际分支专属物理/估值记录，采用前核对实际B_dispatch/D_dispatch。采购/保管者每次收货记录供应批次/配方/灌装/BOM及匹配原B/D，逐完整罐计数并在转移中保留ID及来源链接。逐保管期间记录条件并执行acceptance_gate/normal_condition_gate。新加袋逐发出/丢弃批用经校准去皮秤称重，对账采购/库存/发出/丢弃。质量体积换算须用实测匹配密度和温度、声明组成/气体基准；标称灌装量不得变成实测质量。 c_goods的Out只用于有接收确认的可恢复向量转移，不用于客户销售、不可恢复拒收/破罐或破坏样品，这些去向保留原货物。执行c_goods唯一Out身份集合：期末库存转移只是一条带标签对外事件，不是第二事件或扣减；再次进入链接实际此前退出。 | Item(s); kg; mL; degC; h | 逐收货、转移及相关保管期间 | 完整责任组及匹配来源期间 | 全部实际责任场址及供应方 | per reference flow | 签字原记录、校准、来源哈希、不确定性及对账 |
| cp_upstream | retail | goods | 上游分配/状态/库存原件 | source_process_ID; all_useful_output_ID_function_state_destination; branch_status_reason; primary_equation_locator; coefficient_native_units; independent_identifiability_validation; total_covered_remaining_native_demand; all_output_dry_mass_moisture_function; all_gate_output_quantity_value; original_WIP_finished_dispatch_vectors; source_ID; geography; period; g; gate; net_source_kWh; plant_outputs; useful_heat; heat_out_return_mass; enthalpy_h; entropy_s; T0; P0; reference_h0_s0; phase; property_equation_version; carrier_composition_concentration; meter_supply_return_flow_positions; q_m_kg_s; q_v_m3_s; rho_kg_m3_at_flowmeter; liquid_property_domain; heat_meter_calibration_response; integrated_heat_MJ; method_validation_status; saturation_P_T; calorimeter_initial_final_M_U; condensate_dm_h; Q_removed; W_in; KPE; x_and_joint_uncertainty; common_all_purchaser_method_receipt; useful_supply_batch_IDs; corresponding_return_IDs; matched_replacement_feed_IDs; dm_supply_return_makeup_kg; h_supply_return_makeup; opening_closing_water_mass_energy_stocks; blowdown_other_outlet_feed_links; fuel; composition; own_use; standby; network_input; segment_outputs; other_exports; losses; gaps; controls_aux; atomic_B; direct; d; generation_asset_period_hours; lifetime_equipment_service_hours; all_periods; lifetime; component_coverage; source_hash; branch_reason_and_access_evidence; secondary_E_Qloss_deltaU_Win; eta_H_eta_P_separate_production_boundary; useful_output_lot_q_native_unit; gate_unit_value_currency_date; contract_market_downstream_cost_evidence; B_k_D_ik_R_k; whole_pool_weights; original_stock_value_source_correction_versions; B_h_jv; C_gate_jv; L_nonuseful_primary_jv; deltaS_unreleased_primary_jv; auxiliary_owned_loss_component_IDs; auxiliary_owned_storage_component_IDs; primary_auxiliary_component_attribution_receipts | 上游来源责任人与过程工程师逐实际阶段池采集全部有用产出功能/数量/状态/接收者及完整原资源/库存向量。建立a_upstream干质量可比性/驱动准入或physical_source_basis一手机理及独立证据，在固定经济法之前将固有不可用与可取得记录暂缺分开。CHP在结果前记录实际有用用途合同，仅采适用chp_source/steam_state/liquid_heat_meter/heat_return_matching/unsupported_source_extension/source_efficiency/economic_source_pool原件：同步流量/质量/温度/绝对压力/组成、所需h及仅物理适用的s/参考、实际回流/补给/库存和隔离次级回路损失/功/关口/来源版本映射；不虚构原载体熵或改变关口。供接责任人核对实体质量/能量及全部有用受益者、全部直接/剩余原子组件和实际发运版本。经济分支采实际原生产出量及同期间共同关口可比净值，保留独立合同/市场/后续成本证据及不确定性。保留每项校准/来源哈希、共享协方差、失败/闲置/零产出责任及原版本更正。数据准入须有实际装置/分析验证，物性方程或本候选协议不证明仪器存在。分支/状态/产出/归属/价格记录缺失阻断依赖结果，不准任意来源因子。 | 实际组件/产出原生单位；kg；kg干物质；kWh；MJ；K；Pa或MPa绝对压力；MJ/kg；MJ/(kg*K)；kg/s；m3/s；kg/m3；s；无量纲x/eta；声明货币/原生产出 | 逐来源/产出/工况变化及期间/库存闭合 | 完整原来源队列、全部转移/库存及适用资产寿命 | 实际上游材料/CHP生产者及全部接收者 | per reference flow | 原方程、校准、全产出/向量/库存闭合、合同/价格证据及不确定性 |
| cp_services | retail | freight; storage; stall; work; electricity; cleaning | 本征计量及追溯记录 | source_instance; owner; gates; component_ownership; gross_residual_allocated; B; D; direct_T_all; complete_Full_all; matching_total_covered_remaining_native_demand; all_component_closure; segment_payload_coverage_IDs; all_beneficiary_drivers; tour_legs; gross_kg; km; vehicle_h; volume; area; start_end; active_person_s; meter_kWh; power; method; calibration; source_hash; occurrence | 责任操作者在实际关口记录完整自营/采购来源。经校准秤及路线日志量载重/距离；实测预留仓储体积/摊位面积并记录起止；记录人员活跃时间及每次清洁；商户电表在开闭及事件界读取。逐组件记录全部受益者、完整Full/部分T向量及独立实测匹配总/覆盖/剩余需求、实际路段/货载/覆盖ID、零驱动责任、闲置期间、维护/寿命分母及组件责任供a_shared/a_freight使用。使用准确目标X/A前核对组件sum X=B，另保留实际完整原生活动。本征观测逐项有地点/日期/责任者/证据。以设备/场地观察加操作日志证明未发生；缺记录不是零。 | tkm; m3*h; m2*h; h; kWh; m2 | 逐作业；按需完整场址及资产寿命记录 | 完整责任组及匹配来源期间 | 全部实际责任场址及供应方 | per reference flow | 签字原记录、校准、来源哈希、不确定性及对账 |
| cp_payment | retail | payment | 本征计量及追溯记录 | event_id; provider; stage; event_type; result; linked_entitlement; terminal_s; backend_compute_s; network_activity; staff_s; space_time; equipment_lifetime; electricity; B_cell; D_cell; all_users; source_hash; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | 保留实际支付处理事件日志，含失败和逆向阶段，不用手续费合计。供应/来源责任者提供匹配类型/结果完整资源池，含终端、网络、后台、人员、空间、电力和资产寿命；D_cell计全部匹配事件，A_payment计目标事件。各服务方阶段只分一次，剔除work/electricity已记终端/人工/电组件。供应覆盖未知则不完整。 对payment：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | Item(s); s; kWh; core*s; byte; byte*h; person*s; m2*s | 逐类型事件及匹配供应资源期 | 完整责任组及匹配来源期间 | 全部实际责任场址及供应方 | per reference flow | 签字原记录、校准、来源哈希、不确定性及对账; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_waste | retail | reject_can; waste_board; waste_paper; treat_can; treat_board; treat_paper | 本征计量及追溯记录 | carrier_id; parent_id; g_BOM; state; residual_beverage; headspace; generation_kg; stock_kg; sent_kg; returned_kg; accepted_kg; receiver; stage; downstream_fate; B_D; transport_ownership; calibration; source_hash; waste_node_state; W_open_generated_returned_other_in; W_sent_close_transformed_released_other_out; gross_shipment_id; receiver_return_id; chain_or_stage_mode; completed_stage_id; retry_operation_id; zero_acceptance_positive_X; matching_B_D_pool; forward_reverse_leg_id_owner | 商户和接收者在每次保管变化用经校准去皮秤分别称量并签认生成/发运/验收。对账废物库存及拒收批。完整罐载体与拆分子项区分；在完整来源B/D中跟踪实际下游脱气、液体和材料处理及残余去向。载体移交不等于处理完成。缺下游证据来源不得作完整来源。 记录每次毛外发及接收者退回，按c_balance维护商户和接收方逐状态平衡，按c_waste求净废物输出卡而不覆盖原始毛事件。已完成阶段ID与新增重试作业分开保留。即使验收为零也记录全部正资源并采用直接X路径。汇总前审计整链/阶段责任互斥及每条正/逆运输路段，各B及D中的准确kg/状态必须匹配。 | kg | 逐生成/入库/转移/处理载体和阶段 | 完整责任组及匹配来源期间 | 全部实际责任场址及供应方 | per reference flow | 签字原记录、校准、来源哈希、不确定性及对账 |
| cp_incident | retail | incident | 本征计量及追溯记录 | incident_original_ids; g_preincident_state_method_result_cell; S0_species_all_phases; Send_species_all_phases; collected_transferred_species_all_phases; nonair_boundary_in_out; air_uptake_bounds; independent_air_uptake_original_method_calibration; actual_external_wall_line_condensate_stocks; sampled_species_not_outlet; external_apparatus_species_generation; independent_directional_boundary_streams; gross_method_admission; complete_Full_all; matching_total_covered_remaining_native_demand; all_component_closure; actual_species_generation_consumption; directional_capture_flow_concentration_time; directional_port_integrals_M_s_d; direction_control_volume_sigma_d; external_species_stocks_DeltaS; sampled_species_m_sample; external_generation_G_external; control_volume_port_orientation_receipt; directional_enclosure_delta; blank; recovery; correction_flags; onset_bounds; primitive_uncertainty; direct_resources_all_events; residual_pool; preincident_gross_mass_driver_all_events; D_all_matching_events; Q_g; receiving_medium; fossil_biogenic_origin; role_partition_original_evidence; collected_liquid_dissolved_species; residual_can_headspace_species; calibration_ids; operator; date; source_hash; custody_records; target_incident_IDs_T_cell; per_event_X_j; target_X_sum; source_component_IDs; target_factor; exclusive_resource_path; zero_target_count_owner | 责任操作者逐受影响原罐从首次损失记录至核对最终终态，并明确g/事故前状态/方法/结果池成员。在每相/接收关口分别去皮称量并采集实际物种组成/状态记录，覆盖初始饮料/顶空、仍含溶解气体的实收液、残罐/顶空及其他载体。逐物种/方向选择并记录c_incident库存或捕集路径，使用实际计量或已验证有界组成记录；识别全部非空气边界进出及物种生成/消耗。保留起始阶段不确定界限及独立空气摄入界限，不由收集或总缺失质量推脱气。捕集保留逐向通道、储存/空白/回收和原始/已修正标识；仪器校准且不重复修正。保留共同原始不确定性及化石/生物来源。按事故前质量驱动核对全部匹配事件的直接和剩余资源，含最终残余/清洁及失败作业；保留逐原始事件X_j、来源/组件ID与实际目标ID集合T_cell。独立计数A_incident_cell=count(T_cell)，按c_incident仅求其成员X_j之和。整格B_cell/D_cell仅为诊断，不能替代目标归属或再乘目标事件数。保留目标因子/绝对量互斥路径及零目标计数资源责任人。物种未知、起点/方向无界或事件未覆盖仍不完整。未发生须同期检查及闭合记录。 | Item(s); kg; h; m2; kWh; m3; kg/m3; m3/s; s; K; Pa; 无量纲sigma/eta | 逐事故，自首次损失至核对最终终态 | 完整责任组及匹配来源期间 | 全部实际责任场址及供应方 | per reference flow | 签字原记录、校准、来源哈希、不确定性及对账 |
| cp_condition | retail | 普通密封罐外部交换界限 | 本征计量及追溯记录 | original_can_id; g; closure_construction_integrity; species; species_source_role; role_partition_original_evidence; direction; receiving_medium; condition_stratum; interval_start_end; can_count_n; dt_h; supplier_or_measurement_source_hash; original_direction_resolving_boundary_method; gross_vs_net_observation_status; validation_uncertainty_coverage; matched_condition_range; evidence_mode_rate_or_cumulative; rate_lower_upper_kg_per_can_h; cumulative_lower_upper_kg_per_can; cumulative_exposure_start_end; already_corrected_flags; primitive_uncertainty_ids; shared_calibration_covariance; ownership_exclusions | 保管责任者将范围内各原罐寿命划为不相交的运输/仓储/摊位期间，在每个边界记录实际条件和成员；排除试验/事故/服务方已拥有期间。亲读并保留实际包装/条件匹配的供应或实测独立方向分辨整罐证据，含其原物理边界、验证/不确定性依据、覆盖和单位。净泄漏/透过系数、整罐质量变化或扫气室浓度平衡不能识别两个毛方向。只有净量证据时保留为净记录，所需毛方向界限仍不完整，不得改名或裁零。本协议不证明实际整罐方向装置或供方速率已验证。注明观测为整罐每小时速率或已积分匹配暴露量；每罐/期间/物种/方向只选一种证据模式。对受同一校准/来源参数影响的期间保留共同参数ID和联合不确定性/协方差，不声称彼此独立。以完整保管账闭合覆盖；缺物种/方向或条件不支持则不完整，不作零。 | Item(s); h; kg/(Item(s)*h); kg/Item(s); kg | 逐保管期间及每次条件/证据配置变化 | 完整责任组及匹配来源期间 | 全部实际责任场址及供应方 | per reference flow | 签字原记录、校准、来源哈希、不确定性及对账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | payment | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | 对各固定g，Q_g为声明退回/索赔闭合后最终保留且合格原罐交付指标之和。每权益最多贡献一，替换尝试未最终保留前贡献零。必须Q_g>0。各g分别报告，不宣称跨容量环境等价。 | original_can_id; entitlement_id; final_acceptance; retained_state; resolved_claims; configuration_g | Q_g; final_entitlement_ledger |  |
| c_goods | goods; bag | 使用一张不可变原身份账。Out仅为携继承向量转给明确供应者或其他建模货物队列、且接收确认匹配的可恢复原货物之唯一互斥事件集合，包含营业中可恢复转出及期末库存移交。最终客户履行/交付、不可恢复拒收、破罐毁损、失败替换和破坏性试样均不作Out扣减，其原货物仍留本含货物队列。实体客户交付及废物/样品/事故去向在c_balance另记；期末库存标签只是同一Out事件元数据，不再次扣减。各原罐每保管周期最多一次退出Out，实际再次进入时作为另行链接In事件。A_goods_g=opening_g+new_acquired_g+transfer_in_g-Out_g，不另扣期末移交。单配置数据集的清单符号A_goods即A_goods_g，不是另一次汇总或份额。各原B_g/D_g向量原样附随，用同一有符号身份账求X_goods，不跨不同g按罐数分配。A_bag为实际归属新耗kg。只报告一次A_i/Q_g并匹配f_i=B_i/D_i，得A_i*f_i/Q_g；来源已是目标X_i时只用X_i/Q_g，不再乘活动量。 | original_id_custody_cycle; opening_original_vectors; new_acquired_original_vectors; linked_transfer_in_events; unique_Out_events_including_closing_stock; original_B_g_D_g; bag_kg; Q_g | A_goods_g; A_goods; X_goods_original_vector_ledger; A_bag; goods_burden_per_reference |  |
| c_native | freight; storage; stall; work; electricity; cleaning | A_freight=sum(毛kg*载货km)/1000；A_storage=sum(预留/占用m3*h)；A_stall=sum(预留m2*h)；A_work=sum(活跃人秒)/3600；A_electricity=归属电表kWh；A_cleaning为按方法实清m2之和。剩余来源仅一次执行a_shared/a_freight，保留各实例本征分母，计算A_i*f_i/Q_g或已归属X_i/Q_g，不能两者并用。 | gross_load_kg; loaded_km; reserved_m3; reserved_m2; time_h; active_person_s; meter_kWh; cleaned_m2; attributed_B_D_or_X; Q_g | A_freight; A_storage; A_stall; A_work; A_electricity; A_cleaning; native_burden_per_reference |  |
| chp_source | 上游CHP来源共同池 | 先细分可独立对账生产阶段及产品专属作业，保留R_k=B_k-sum_all D_ik及全部有用共同受益者；分离后直接作业不使产品退出剩余共同池。CHP 分配执行 unsupported_source_extension 固定层级：经核实的实际有用输出功能、生产者／全部买方共同核算门及期间决定适用分支，不由供应商偏好决定。若全部有用热均用于工艺加热或热水供热，采用GHG2006附录II能量内容法：B_el=3.6*net_el_kWh MJ；各有用用户流股 j 按 heat_return_matching：B_h_j=sum_supply_j(dm*h_supply)-sum_return_j(dm*h_return)-sum_matched_makeup_j(dm*h_makeup)，单位 MJ。每股实际回流及仅为未回流部分单独匹配的替代载体补给均保留自身实测状态；不能以单一回水比焓 h0 代表不同补水。若全部外供有用蒸汽均用于产生机械功且物理上定义了有效热力学状态／参考，采用附录I作功能力法：B_h=sum_out(m*((h-h0)-T0*(s-s0)))-sum_return(m*((h-h0)-T0*(s-s0))) MJ；B_el仍为实测净电能MJ。作功能力情形不准用于工艺加热或热水供热：原始指南警告它低估该供热功能。同一生产者经核验同时供工艺加热/热水及蒸汽机械作功时，保留所有实际有用产出，整个共同门期间统一采用能量内容基准，包括作功用途蒸汽；绝不能将作功能力 MJ 与焓 MJ 相加。这是采用附录II能量产出的预先声明候选物理分配政策，不声称机械作功和工艺热的效用相同。须生产者和全部买方来源核算在分配结果前约定同一基准、准确门/回流/载体补给状态；不兼容不透明因子须替换为原始共同资源池记录，不能暗中转换。全部仅机械作功且物理适用时保留附录I；作功能力状态固有不可定义时先用 source_efficiency，再按条件进入 economic_source_pool。化学稳定单相闭合非水工艺供热回路按 liquid_heat_meter 进入同一固定能量内容池。实际有用用途／产出归属未知仍属现场缺证。非平衡／复杂载体按 unsupported_source_extension 固定的隔离二次单相液体热计量；物理关系不适用时按规定执行 source_efficiency／economic_source_pool，不赋产出零权重。已准入的能量内容／作功能力两种情形均用 X_el=direct_el+R*B_el/(B_el+sum_all(B_h))；所有热用户及电力产出采用同一固定方法和完整分母，以来源合同记录证实一致性。每个共同门供出回流的m用校准质量流量积分kg采集，记录实际温度K绝对压力相态成分，h 为 MJ/kg，作功能力分配需要时 s 为 MJ/(kg*K)。水/蒸汽物性按 steam_state；已准入非水液体热按 liquid_heat_meter 实际组成特异物性，不使用 IF97 水系数。液态、已证明单相/过热及湿平衡蒸汽均用 steam_state。湿蒸汽干度未解析表示缺少独立状态测量，不能假定为干蒸汽，也不能仅由饱和 P/T 解析。作功能力环境参考在结果前固定传感器位置及分配期间：T0 K和P0为同一电厂期间独立校准环境干球温度绝对压力日志的时间加权平均，使用同一有效物性方法在实测参考条件下求同成分h0/s0，并记录敏感性不确定性。无默认温压卡诺因子效率。状态／参考固有超出有效作功能力域时按 unsupported_source_extension／source_efficiency／economic_source_pool；实际热量／状态／功／化学责任缺证仍属实例不完整，不能假设物性或忽略项。B_el由校准厂端净外送定义；总发电量、自发内用、外购辅助能、内部热循环及所有无用拒收热分别计量，不作为额外有用产出。燃料厂用空闲重试限发资源及直接释放全部保留在其责任分子；㶲损及拒收热不获产出分配或替代信用。负或未知热平衡须调查，不能截为零。没有正的总准入有用产出的机组不形成归一化因子：其单独识别绝对责任保留于预先声明合同机组群服务池，按同门实际全部合格产出承担，并排除于全部已收费机组分子。全零池仍保留绝对量不完整。 | cp_upstream; actual_output_functions; common_gate_period; B_k; D_ik; R_k; B_el; B_h_j; supply_return_makeup_state; source_original_stocks; all_useful_recipients; property_domain; uncertainty | method_branch; X_el; X_heat_j; common_pool_closure; source_completeness | ghg-product-2011; ghg-chp-work |
| liquid_heat_meter | 非水单相工艺供热来源 | 固定热量计量方法：保留既有工艺供热／全部工艺或预先声明混合功能能量内容应用，并将同一已验证积分用于 unsupported_source_extension 隔离二次侧有用热量。准入实测实际组成、化学稳定、始终单液相、闭合匹配供回路的传热液体；仅计量本身不选择负担分配分支。扩展的是上游热来源测量，不改变本罐装饮料零售产品类别。按 OIML R75-1 第8节焓差积分，采用实际液体特异物性/校准数据；其常规水测试系数/压力不是前景默认。按已声明生产者/全部买方共同有用产出核算门，定位并识别成对供回温度、绝压传感器及流量传感器，保留原始管道/回路 ID、传感器插入/位置、时钟对齐、方向、隔热、响应滞后及校准记录。其他门安装热量计时须实测中间损耗/库存及来源责任覆盖，不能暗改分配门。采样并记录该准确循环液的组成、浓度、污染及每次变化；h(T,P,composition)、密度和仪表响应须有实际液体的温压/组成有效范围及不确定性文件。校准质量流 q_m（kg/s）时，B_h_j=integral(q_m*(h_flow-h_return))dt，h 为 MJ/kg、结果 MJ。体积流 q_v（m3/s）时，先按流量计实际位置及独立验证密度 kg/m3 得 q_m=q_v*rho(T_flowmeter,P_flowmeter,composition)，再仅积分一次同一质量/焓差式。不得用水密度、常数 cp、铭牌供热或另一混合物未经核验乙二醇/油系数。须实际供回匹配质量及时间/输送滞后闭合。库存或不等流股重要时，按 heat_return_matching 分别实测流股焓/库存平衡及原始 ID 匹配，不能虚构等流积分；实测状态/库存校正缺失则阻断。只有已准入、实际同门有用热 B_h_j 及净电 MJ 进入共同能量内容分母，并覆盖全部实际有用产出用户。声明有用 B_h_j 前，须从实测焓差中扣除独立实测非有用输送及仪表设备热损失；校正未知使有用产出确认受阻。物理输送/仪器热损失、拒收热、泄漏、循环辅助及处理资源保留在其负责来源分子，不获有用产出分配份额或信用。仪器回收校正及计量不确定性仅修正或限定实测 B_h_j，绝不是额外产品能量、受益方或分母项。热量计积分已经是能量，不第二次乘时间；本热计量不除零售Q_g；仅在本来源门形成实际原生因子，按实际使用量及原向量进入上游罐来源，最终仅按c_goods/c_native除零售Q_g一次。本方法不提供熵或作功能力。不能仅凭热量推断纯作功火用或复杂一次载体状态。复杂一次载体仅能在 unsupported_source_extension 固定的隔离非反应二次回路上采用同一已验证单相方法；输出负担再按其固定层级分配。不声称任何具名来源已有实际仪器确认或现场测试。 | cp_upstream; carrier_composition; sensor_positions; q_m; q_v; rho_at_meter; h_flow; h_return; time; property_domain; matched_mass_stocks; uncertainty | B_h_j; liquid_method_coverage | oiml-heat-meter-2002 |
| unsupported_source_extension | 来源方法选择及复杂载体实测热量 | 本规则给出固定来源准入层级，不要求虚构新的熵或反应模型。先隔离可独立计量的生产阶段及直接归属资源组件。剩余共同池按既有 chp_source：工艺热或已声明工艺／作功混合情形走能量内容分支；仅机械作功蒸汽且存在有效状态／参考时走作功能力分支。有效方法内本可取得的 P／T／干度／熵／回流记录漏采属于 missing_field_data，不触发经济法。复杂非平衡、多相或反应性一次载体的有用热，固定在实际隔离、非反应且含已知化学稳定单相液体的二次回路计量：按 liquid_heat_meter 实测质量流量及组成特异焓增，E_secondary=integral(q_m*(h_hot-h_cold))dt，单位 MJ。E_secondary 是二次侧实测原始焓增，包含沉积于该流股的辅助功能量；不得预先扣除该能量。校准同一成对温度、压力、质量或体积密度路径、组成及时间／响应有效域。结果前固定换热控制体及一次侧／二次侧／共同来源核算门。独立实测环境／无用散热 Q_loss、初末蓄能 deltaU 及流入该控制体的有符号辅助功 W_in；核清 Q_primary=E_secondary+Q_loss+deltaU-W_in+KPE_out_minus_in，全部为 MJ；独立实测或在联合不确定性内约束实际流动动能／势能变化，不能遗漏未决重要项。Q_primary 必须采用同一原始 E_secondary：带符号 W_in 仅在该控制体重建中扣除辅助功一次，不能先从 E_secondary 扣除、再以 W_in 重扣。Q_primary 是重建的一次侧传热量，不自动等于分配数量。在不变的原共同有用产出门，对每个原始来源版本 v 固定 B_h_jv=Q_primary_jv+C_gate_jv-L_nonuseful_primary_jv-deltaS_unreleased_primary_jv。C_gate 仅为使控制体与该原门核清所需的独立实测有符号转移修正，不得改变门。L_nonuseful_primary 仅含有用交付之外、属一次来源责任的无用损失，不含已随 W_in 移除的辅助来源损失。deltaS_unreleased_primary 为该原始版本尚未有用交付的一次热期末减期初库存；其后负值释放仍修正同一原来源。辅助来源损失／蓄能及每项门修正须有单独实测来源归属；拆分未知仍不完整。对应台账每个损失／库存／修正组件仅记一次，排除已在其他项表示的组件，并仅在 Q_primary 中移除辅助功。B_h_j=sum_v B_h_jv 是进入所选分配分支的有用匹配量，其权重不得再扣辅助能／损失。保留实测原始来源批次蓄能／回流对应及修正，直至实际有用交付；一次侧成分／相保管及过程反应在其真实责任资源／排放清单内核清，不能从二次侧热计推导一次侧熵、化学势或反应热。原来源门不同时，实测中间损失／蓄能及准确责任组件须为生产者及全部买方核清门之间对应，不能暗换边界门或拟合缺失修正。二次回路未隔离、反应／相变，有用热未知、损失／蓄能／功未计量或原始回流未匹配，仍为该实例 missing_field_data／nonidentifiable。仅作功流股在热力学状态本身不能定义有效熵／参考时，若源特定分别生产关系成立，须在经济法前执行 source_efficiency。实际剩余输出不存在适用或可建立的共同物理分配关系时，包括物料／机械副产品组合或有凭证证明关系资料不可取得时，对整个剩余池执行 economic_source_pool。记录技术／功能证据及资料取得限制，区别于本可取得而漏采的现场记录；没有方便仪表、不愿测量或偏好较低因子都不构成准入。不得迫使来源定义不存在的平衡熵。经济分配不能虚构缺失物理产出、有用热量、状态、资源覆盖或保管。缺失时实例按既定 PCR 方法保持不完整，不自动成为无限期 PCR 研发请求。 | cp_upstream; source_functions; branch_reason; actual_primary_secondary_gates; E_secondary; Q_loss; deltaU; W_in; composition_state_domain; source_vintage_stocks_returns; actual_method_access_evidence; B_h_jv; C_gate_jv; L_nonuseful_primary_jv; deltaS_unreleased_primary_jv; auxiliary_owned_loss_component_IDs; auxiliary_owned_storage_component_IDs; primary_auxiliary_component_attribution_receipts | method_branch; measured_useful_heat_MJ; source_completeness | ghg-product-2011; ghg-chp-work; doe-thermodynamics-1992; oiml-heat-meter-2002 |
| source_efficiency | 作功能力状态固有不可定义时的固定物理后备 | 仅在 unsupported_source_extension 已证明纯作功能量流没有物理有效熵／参考状态后，若可建立源特定效率，采用 CHP2006 第III节分别生产效率法。同一来源门／期间 H=sum_all useful_heat_MJ，P=3.6*net_electricity_kWh；eta_H 与 eta_P 为无量纲有用热及净电产出分别除以有独立证据的分别生产燃料能输入，采用同一已记录热值基准，并匹配实际输出工况／技术。源特定原始测量或已验证源特定工程证据须界定边界、运行域、全部热状态、辅助设备、燃料基准及不确定性；不得用联合 CHP 燃料输入反推两个效率、为分配结果调参、采用默认值或自由选择参考技术。要求效率为有效域内有限正值，并核清其自身分别生产证据的物理能量平衡。H>0 且总分母为正时，w_el=(P/eta_P)/(P/eta_P+H/eta_H)，w_h_j=(H/eta_H)/(P/eta_P+H/eta_H)*B_h_j/H。每个剩余组件 k 均用 X_ik=D_ik+R_k*w_i；全部权重之和为1，所有热用户采用同一热组因子。这是原始指南支持的明确候选燃料输入代理，不是熵测量，也不声称效用相同。实测有用热、原始回流／蓄能、完整资源责任及全部买方来源版本一致仍为必需。源特定证据本身不能建立该关系时，记录原因，且仅在满足 economic_source_pool 准入时转该分支；本可取得效率记录暂缺仍为 missing_field_data。 | cp_upstream; P; H; B_h_j; eta_H; eta_P; separate_production_originals; fuel_basis; domain_uncertainty; R_k; D_ik | w_i; X_ik; efficiency_relationship_status | ghg-chp-work; ghg-product-2011 |
| economic_source_pool | 物理不可分剩余来源整池固定后备 | 材料来源池仅在a_upstream/physical_source_basis固定的physical_allocation_unusable准入时使用；CHP仅按unsupported_source_extension，在顺序评估细分/直接归属及适用固定物理方法后使用。两者可取得记录暂缺均仍为现场缺口；仅供方拒绝、普通缺数或不透明因子不能证明固有物理不可用。分配结果前，来源责任人固定共同生产边界／期间、每个有用输出 i 及用户、分支原因、原始数量／库存门、计价分层及原始证据；生产者与全部买方对该剩余池每个输出采用同一方法／版本。每个原子资源／排放组件 k 保留完整 B_k、互不重叠直接 D_ik，R_k=B_k-sum_all_i D_ik。每个实际有用输出批次 l 在同一共同产出门实测原生合格量 q_il，含未售／转移有用产出库存且仅计一次；拒收／废物及内部循环另记。从同期间该产品／状态／质量的真实独立交易合同／结算建立有据非负有限且可比的净出厂门单价 p_il。直接门价格不可评价时，采用有凭证的同产品／工况市场证据，扣除实测下游加工／运输成本并记录币种／日期换算；不得用零售代币价格、不相关电价、支付意愿估算、品牌溢价、虚构产品或替代信用。将预先固定的同期间按数量加权产品／质量计价一致用于已售、内部转移及未售有用数量；改变销售时间不能抹去有用产出。V_i=sum_l(q_il*p_il)，w_i=V_i/sum_all_i V_i，X_ik=D_ik+R_k*w_i。原生数量可用不同单位，但全部 V_i 须为同一声明币种／价格基准；不能直接相加 kg、MJ 和 kWh。要求全部有用输出／价值覆盖、正分母、sum_i w_i=1 及原始不确定性内 sum_i X_ik=B_k。同一剩余池不能一个用户物理权重、另一用户经济权重，也不能直接归属后再分全池。真实废物／拒收热无产品分配份额或避免信用；不能把有用输出改称废物或随意设零／负价格以降低其份额。价格失真、不可靠或关联交易须有可比门价值修正凭证及敏感性；缺少可信价值证据保持不完整，不能另任选方法。经济权重仅分配负担：另存真实校准电／热数量、供／回／补给／状态及原始有用产出库存；经济分母不能替代热量、熵或实测 kWh。对各实际目标产出按a_upstream保留已分配生产向量及原库存/发运谱系；原生因子仅为实际发运所携向量除匹配同关口实际原生发运量（电力为净kWh，材料为有据本征单位）。按c_goods携匹配向量，并仅除Q_g一次。后续数量、价值或资源修正须修订同一原始来源期间及全部受影响已售／持有／已消费受益方与原结果版本一次，不能收费给无关后期产出。披露理由及计价／物理不确定性。本起草政策采用 GHG 先物理后经济层级及 CHP 一致性要求，不是供应商自由裁量或科学批准。 经独立核实真实零关口价值的有用产出仍留全有用产出集，V_i=0且总价值分母为正时经济权重为零；不能删产出、虚构正价或把缺失/不可靠价格当零。 | cp_upstream; branch_reason; useful_output_lot_IDs; q_il; native_units; p_il; comparable_gate_value_evidence; currency_date; downstream_cost_corrections; source_original_stock_versions; B_k; D_ik; R_k | V_i; w_i; X_ik; economic_pool_closure; original_version_corrections | ghg-product-2011; ghg-chp-work |
| heat_return_matching | 能量内容法 CHP 的有用传热载体流股 | 在分配结果前，按每个实际有用热用户 j 及来源批次/期间固定供给 ID、相应实际回流 ID（水/蒸汽为冷凝回流）、实际载体补给 ID（水分支才称给水） 及共同核算门。采用实际同步增量 dm（kg）及实测 h（MJ/kg），物性参考零点须统一：水/蒸汽按 steam_state 及其有效水物性路径；已准入稳定单相非水载体按 liquid_heat_meter 及实际组成特异经验证 h(T,P,composition) 路径，绝不使用 IF97 水物性。闭合有用流股质量匹配式 m_supply_j=m_return_j+m_makeup_match_j。B_h_j=sum_supply_j(dm*h_supply)-sum_return_j(dm*h_return)-sum_matched_makeup_j(dm*h_makeup)，单位 MJ。m_makeup_match_j 仅为替代该用户未回流供给的实测载体补给质量，以原始批次及生产者载体质量平衡记录支持；不是生产者全部载体投入，也不是猜测回流率。多股回流或载体补给状态逐股加总，不能由回水温度或不匹配期间平均值替代。全量等质量回流时补水项为零，B_h_j=H_supply_j-H_return_j；无回流时回流项为零，B_h_j=H_supply_j-H_matched_feed_j；部分回流同时包含两个实测项。载体总进出质量相等，使结果不依赖共同任意焓参考零点。保留原始供给/回流/补给 ID 的实际初末载体质量和能量库存，包括较早来源版本的库存替代载体补给。完整归一化因子最终确定前，匹配须在原共同门来源批次闭合。不匹配部分、库存状态不确定或最终回流未知，保留绝对责任及不完整，不能假设零、借未来回流或无关载体补给。后续回流/状态更正只修订该原始来源及原受益方一次。另行对账生产者完整载体质量平衡：给水+回流=供给+排污+其他出口+库存变化，以及其能量平衡。为电厂排污、泄漏、自用和库存增加的载体补给归各实际生产者责任，不归有用外供热；生产者排污或内部循环不作为有用产出，不获产出分配或信用。其实际资源及处理保留在责任来源分子。不能为取得偏好因子把实际有用回水改称废物或忽略。负或未知 B_h_j 须调查，不能截断；没有正的总准入产出时，来源量保持绝对量及不完整。这是已声明能量内容政策的候选载体质量/焓匹配实现，不是数值热因子，也不证明回水记录已采集。  非水载体中，此平衡仅用于已准入稳定单相回路及原始组成；不同／反应性一次成分按 unsupported_source_extension 隔离二次计量及固定分配层级，不假设共同焓零点。 | cp_upstream; supply_batch_IDs; corresponding_return_IDs; matched_replacement_feed_IDs; dm_supply_return_makeup_kg; h_supply_return_makeup; original_mass_energy_stocks; producer_blowdown_other_outlets; uncertainty | B_h_j; carrier_mass_closure; source_responsibility | ghg-chp-work; doe-thermodynamics-1992 |
| steam_state | 电力来源中的水/蒸汽流股 | 在任一 CHP 分配前，对每股实际水/蒸汽供给、回流及补给水采用此固定状态协议；单独准入的非水单相工艺供热回路按 liquid_heat_meter。采用足以支持有记录质量加权状态积分的同步时间段；压力为绝压 Pa 或 MPa 并保留换算，温度 K、质量 kg。普通水平衡性质采用 IAPWS-IF97 R7-97(2012) 的正确区域/饱和方程及其有效域/不确定性，不能只写软件名称。实测 P/T 仅识别已证明单相状态；饱和 P/T 相互依赖，不能确定湿蒸汽干度 x。湿饱和水蒸汽须在采样门具有实际平衡和普通水组成证据，以及独立比焓证据。固定候选方法为封闭全冷凝量热控制体：将流股全部相，或实际质量/相代表性已独立验证的样本，通过经校准完整冷凝器。采集初末所含质量 M0/M1 和内能 U0/U1、全部实测冷凝液出口增量 dm 及其按实测液态 P/T 的 h、向冷却剂加环境的带符号实测热 Q_removed（向外为正）、电/轴功 W_in（向内为正）和流动动势能向外减向内差 KPE（MJ）。仅仪器空白/泄漏/热回收及各相捕集对照须为实际同条件；不替代为无关仪器空白，也不假设热漏/蓄积可忽略。须 m_in=sum(dm)+M1-M0，且无未知出口/泄漏，m_in>0；h_in=(sum(dm*h_cond)+Q_removed-W_in+(U1-U0)+KPE)/m_in，单位 MJ/kg。M0/M1 仅包含流体质量，不含仪器质量。U0/U1 包含该流体及仪器的内能，因此 U1-U0 包含实际仪器蓄能变化。按实际上游饱和压力及 IF97 的 hf/hg、sf/sg，x=(h_in-hf)/(hg-hf)，h=hf+x*(hg-hf)，s=sf+x*(sg-sf)。确认实测上游 T 与 Tsat(P) 在传播校准不确定性内一致、hfg>0 充分可解析，且联合可行 x 位于 [0,1]；不得截断负 x、强制 x=1 或按压力温度推定干燥。近临界病态、非平衡、污染物未知、采样无代表性、冷凝不完整或热/库存平衡未知，使该流股实例不完整。保留原始样本/门 ID、可追溯质量/热/P/T 校准、时间分辨率、全部相回收及相关不确定性。性质方程不证明已有量热器或干度测量。能量内容及作功能力分支均用实际同流股 h、回流／补给状态及质量；仅适用作功能力分支需要 s。不能用补水状态替代已存在但未测的凝结水回流。本平衡物性协议不为非平衡状态虚构熵；unsupported_source_extension 固定替代分支选择且保留实际热计量。生产者边界分别对账给水+回流=供给+排污+其他出口+库存变化，以及燃料/电/热/蓄积能量闭合；残差须调查，不能靠分配抹去。已积分 MJ 不再乘时间，仅在本实测交付门形成来源原生因子（电力输出为净kWh），按实际用量及原向量进入罐来源；最终仅按c_goods/c_native除零售Q_g一次。 | cp_upstream; P_abs; T_K; M0; M1; U0; U1; dm; h_cond; Q_removed; W_in; KPE; h_in; hf; hg; sf; sg; state_domain; phase_capture; uncertainty | x; h; s; mass_energy_closure; state_completeness | iapws-if97-2012; doe-thermodynamics-1992 |
| c_payment | payment | 逐实际服务方/配置/阶段/类型/结果格，A_payment_cell为独立日志记录的唯一目标事件数，包括实际发生的失败、重试、授权、捕获、结算、退款、冲正及争议工作。重复导出不增加事件；不同真实阶段的组件互斥。D_cell统计全部实际匹配服务方事件，B_cell为其完整来源归属资源，仅用于对账。按c_target_resources先归属实际直接测量的事件CPU/网络/存储/留存/人员组件。处理剩余用实际活跃CPU核心秒，网络用实测传输字节，留存/存储用占用字节小时，终端待机资源用全部会话实际预留终端秒，服务方人员用活跃人秒，房间资源用占用/预留面积时间。每个物理组件有自己的全受益者期间及匹配驱动；须证明实际组件/配置的因果适用性及校准，否则该来源不完整。资本与维护按现有寿命/全用户规则作为独立来源组件，保留准备/闲置/失败资源，不得整机加已含部件重复。本规则不允许相加不同量纲或按事件计数分配。按c_target_resources从实际目标组件形成X_target,cell，而非A_payment_cell*(B_cell/D_cell)。A_payment_cell为正时f_target,cell=X_target,cell/A_payment_cell，sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q仅一次；Q指本记录最终合格参考分母，按配置时即Q_g。零活动、直接/剩余/完整归属及原资源只结转一次均按c_target_resources。费用、销售次数或货币退款不计量物理工作。商户人员、独立计量电力及来源已含终端/服务方组件互斥。仅当完整全期付款方式、现金及处理方记录证实全部为现金交易且无电子尝试时，才可证明电子支付活动未发生；电子记录缺失不能证明未发生。实际现金行政仍由唯一归属的商户工作来源负责。 | unique_provider_stage_type_result_events; B_cell; D_cell_all_matching_events; target_event_count; component_ownership; Q_g; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_balance | goods; reject_can; incident; waste_board; waste_paper | 实体罐账为期初+收货+客户毛退回+转入=客户毛对外发运+c_goods唯一Out集合+实际仍持有期末+完整拒收+事故毁损+非销售样品外送。期末库存已移交时在Out中，不再是实际期末，不能两边重复。客户退回及此前外发均记录，Q不是发运项。逐废物载体/状态和保管节点使用W_open+W_generated+W_returned_from_receiver+W_other_in=W_sent_gross+W_close+W_transformed_or_released+W_other_out。每次毛外发及实际接收者退回均保留，含重复尝试；拒收退回货不是新生成废物。W_transformed_or_released须独立材料/物种记录及父子链接，不藏作库存损失。接收方另核对毛到货、拒收/退回、阶段验收投入、库存及实际转化。来源内部阶段产出链接下一阶段，不再生成额外商户废物。罐数与纸箱/袋/相kg为独立账。内部转移全局抵消，未解释残差不变零。 | opening_count; receipts; gross_customer_returns_dispatch; transfer_in; unique_Out; physically_held_closing; intact_rejects; incident_ids; samples; W_open_generated_receiver_returns_other_in; W_sent_gross_close_transformed_released_other_out; receiver_arrival_rejection_acceptance_stock; parent_child_stage_ids | can_count_residual; waste_node_state_balance_residuals; gross_shipment_return_ledger; receiver_stage_reconciliation; stock_disposition_ledger |  |
| c_waste | reject_can; waste_board; waste_paper; treat_can; treat_board; treat_paper | 废物输出A_reject_can/A_waste_board/A_waste_paper记录商户至处理边界净移交，A_waste_i=sum毛外发_i-sum实际接收者退回_i，单位为同载体/状态kg；另保留两项毛量和c_balance库存账。净移交废物不等于生成或处理完成。逐载体路径只选一种责任模式：完整链来源或一组互不重叠阶段来源，不得并用。阶段模式A_treat_i,s为该明确状态/阶段实际验收kg，另记残余/拒收库存；卡A_treat_can/A_treat_board/A_treat_paper对每个准确来源实例取该A_treat_i,s，不把合计量乘多个来源因子。已完成阶段保留原负担及阶段ID，退回或后续成功尝试不得重算已完成阶段。实际新增重试资源以新操作ID只计一次。部分/失败作业零验收kg而正资源时保留直接实测/归属X_failed/Q_g，不除零、不虚构验收质量、不删资源、不用仅成功因子。完整来源B/D分子须与D来自同一实际作业池，池化时含归属失败资源，与另留X_failed互斥。整链kg只在声明入口计算，不在内部各阶段重复。正/逆向废物运输按路段唯一归该链/阶段或另重建来源，不与freight重复。匹配载体状态、接收者、实际相释放和最终凭证后，各贡献仅除Q_g一次。 | carrier_state; gross_sent_kg; receiver_return_kg; generated_opening_closing_kg; accepted_stage_kg; completed_stage_ids; retry_operation_ids; chain_or_disjoint_stage_mode; B_matching_operation_pool; D_matching_accepted_kg; X_failed_zero_acceptance; forward_reverse_leg_ownership; downstream_receipts; Q_g | A_reject_can; A_waste_board; A_waste_paper; A_treat_can; A_treat_board; A_treat_paper; X_failed_per_Q; treatment_burden_per_reference; ownership_reconciliation |  |
| c_incident | incident | 对一个准确g/事故前状态/方法/结果来源实例，列明实际目标原罐事故ID集合T_cell。独立观测A_incident_cell=count(T_cell)，卡A_incident等于该目标计数；服务方全部匹配事件数另作诊断。逐物种/方向只选一种替代核算路径，不将同一释放的捕集与库存估计相加。每个物种平衡分别采用有独立证据的来源角色和实际介质，全部初末/收集/摄入/反应项须为同一角色。混合角色总量可对账总质量，但不能自动填化石/生物源身份；原来源及角色划分未识别时，具体依赖角色的结果保持不完整，不臆造比例。库存路径：确定全部初始相的S0_s，包含饮料溶解气体及罐顶空；确定全部留存相Send_s和全部移交液/固/气载体中O_collected_s，包括实收液中仍溶解气体和残罐仍有顶空气体。统一kg物种基准，O_air_s=S0_s+I_nonair_s+I_air_s+G_s-Send_s-O_collected_s-O_other_s；G_s为另有证据的物种净生成/消耗，O_other不得包含已计实收载体。库存移动不是向空气排放。针对同一原事故/物种/来源角色/介质/区间独立记录实测或已验证有界空气摄入I_air_s。独立取得的原始记录及校准不得来自同一未分解相亏损或总浓度时序，否则O_air与I_air为一式两未知，毛量用途仍不完整。标签/同位素或示踪比例不自动成为I_air；本规则不准入缺独立方向/源端元、分馏、仅标签交换/反应及扰动/实际条件恢复证据的通用标签法。实际只有净值的观察保留作净对账，不能max(net)冒充毛量。不假定完全脱气或全部缺失质量为CO2。捕集替代路径：逐已分辨物理方向d，J_s,d=[M_s,d+sigma_d*DeltaS_s,d+sigma_d*m_sample_s,d-sigma_d*G_external_s,d-blank_s,d]/eta_s,d，单位kg，使用校准kg/m3、m3/s及s、原边界实际独立分离的有向物种流股。M_s,d为声明方向控制体全部实测外部通道物种端口积分的校准代数和，包含独立计量旁路/泄漏回流的正确符号，不是未校正单一扫气流。向外路径的接收捕集控制体sigma_d=+1，向内路径的供给控制体sigma_d=-1。同一sigma作用于实际外部库存增长、未计出口采样移出和外部仪器生成：故向外释放加接收体库存/采样并减生成，向内摄入减供给体库存/采样并加生成。各项均为kg物种，匹配空白采用同一算子。结果前保留原物理通道图、全部端口及方向，不按未知方向拟合。匹配逐向围护储存/空白核算，气体体积换算使用实际T/P/组成/压缩性。扫气室进出口不是跨罐外边界的独立毛方向。DeltaS_s,d含该已识别方向实际初末外部气相及动态壁/管/冷凝物种库存，不是事故采样流移出或罐/产品库存。m_sample_s,d为尚未计入已测通道端口的累计采样移出物种，G_external_s,d为独立实测有符号外部仪器生成减消耗。回收校正前采用上述明确sigma_d符号；保留方向/包含凭证，各项仅计一次。实际基质诱发暂存再释放须实测库存/回收界，固定空白不能证明动态暂存零。不以真实罐/饮料交换作空白扣除。方向库存归属或外部化学未知则阻断该毛量结果。回收eta仅对未修正读数校正一次；已修正读数eta=1并保留修正来源。不减去反向通量或抵消上下界。逐向通道/储存或观测前释放界限未解则不完整。逐物种保留化石/生物来源及接收介质。两路径均传播匹配相/计量/共同参数不确定性，并要求未观测起始阶段有界；物种未识别或起点无界则不完整。逐资源组件按a_shared处理Full/部分直接归属及匹配覆盖原生需求。事故原件事前毛质量独立观测，不改变原生事故计数。组件剩余w_remaining,j仅为该事件作业中尚未被同组件直接向量覆盖的实际事前罐毛质量部分，须独立追踪已覆盖作业/事件部分，不按负担向量比例推定。完全覆盖事件只获Full_j，部分覆盖事件在全部剩余匹配事件J间取得T_j+R*w_remaining,j/sum_J w_remaining,j。无直接覆盖需求时退化为原全事件事故前质量驱动。R=0不相除，正R但剩余需求未知/零则保留绝对量/不完整。要求组件sum_all X=B。每个实际事件X_j均按原罐和来源/组件ID保存，包含其失败/重复操作及最终残余/清洁资源。同一原罐事故内重复操作增加实际资源，但不新增事故ID。B_cell=sum_all X_j及同一完整匹配事件集合计数D_cell仅作对账诊断。固定从列明的实际目标ID计算X_target,cell=sum_{j in T_cell} X_j；g/状态/方法/结果标签匹配绝不准许把B_cell/D_cell作为目标来源。A_incident_cell为正时，f_target,cell=X_target,cell/A_incident_cell，(A_incident_cell/Q_g)*f_target,cell=X_target,cell/Q_g只计一次；同一绝对X_target,cell/Q_g为互斥替代路径，不能另加一次交换。已归属X_j不再分配或乘另一事件份额。正剩余R须有独立实测正值全事件质量sum_all w_j；必需质量为零或未知使分配不完整。R=0时保留直接事件向量，不作剩余除法。无目标事故计数但实际事故责任资源为正时，保留准确组件ID及原因果队列责任，置于全部事故费率分子之外；仅可将绝对向量除原始正Q_g一次，责任人或Q_g未解则保留绝对量及不完整。 | incident_original_ids; g_preincident_state_method_result_cell; S0_species_all_phases; Send_species_all_phases; collected_transferred_species_all_phases; nonair_boundary_in_out; air_uptake_bounds; independent_air_uptake_original_method_calibration; actual_external_wall_line_condensate_stocks; sampled_species_not_outlet; external_apparatus_species_generation; independent_directional_boundary_streams; gross_method_admission; complete_Full_all; matching_total_covered_remaining_native_demand; all_component_closure; actual_species_generation_consumption; directional_capture_flow_concentration_time; directional_port_integrals_M_s_d; direction_control_volume_sigma_d; external_species_stocks_DeltaS; sampled_species_m_sample; external_generation_G_external; control_volume_port_orientation_receipt; directional_enclosure_delta; blank; recovery; correction_flags; onset_bounds; primitive_uncertainty; direct_resources_all_events; residual_pool; preincident_gross_mass_driver_all_events; D_all_matching_events; Q_g; T_cell; per_event_X_j; X_target_cell; independently_observed_A_incident_cell; exclusive_resource_path; zero_count_owner | A_incident_cell; A_incident; air_release_and_uptake_species_bounds; phase_stock_reconciliation; B_matching_event_pool; incident_resource_X; incident_burden_per_reference; uncertainty; X_target_cell; f_target_cell | ghg-product-2011; epa-product-chambers-1989 |
| c_condition | 普通密封罐外部交换界限 | 保留原始计量界限，并在联合物理可行的非负毛速率/数量参数集上求界；界限不相容须调查，不裁成点估计或零。逐独立识别物种/来源角色及实际介质分别采用下述界限，角色未知合并记录不能填入特定化石/生物源身份。逐物种s和方向d，将实际责任暴露划为不重叠罐—期间i，含n_i罐和dt_i=(终点-起点)，单位h。速率模式：J_i,s,d=n_i*dt_i*r_i,s,d，r单位kg/(Item(s)*h)，用其已验证r上下界求界限。累计模式：J_i,s,d=n_i*c_i,s,d，c单位kg/Item(s)，已对准确匹配暴露积分，不再次乘时间，也不外推至不同条件/时长。同一暴露两模式互斥。A_s,d=sum_i J_i,s,d，单位kg；向外与向内分别报告，不净额抵消。在同一允许的联合原始参数集合上求总量上下界，各期间一致复用共同来源/校准参数；传播已知协方差，不默认独立平方和。区间算法可保守累加端点界限，但不得因增加罐/时间观测而缩窄共同界限。未知界限、暴露不匹配或方向覆盖不全不能变零。实例化准确原子交换时这些绝对交换界限仅除Q_g一次。 | original_can_interval_membership; n_i; dt_i_h; species_direction; species_source_role; role_partition_original_evidence; rate_bounds_kg_per_can_h; cumulative_bounds_kg_per_can; evidence_mode; matched_exposure; primitive_parameter_bounds_covariance; ownership_exclusions; Q_g | A_species_direction_lower_upper_kg; exchange_per_reference_bounds; interval_coverage; shared_uncertainty |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | payment | 完成须具备c_target_resources的I/F/J成员、直接资源/物理需求配对、全用户组件闭合、实际目标X及独立观测原生A。拒绝将供应方B/D均值作为目标来源；缺值或责任人保持未决，不能置零。来源与现场清单的原生、结转和零活动绝对路径须有互斥组件ID。 | 组件原始仪表/任务日志；来源版本；签名归属及对账；目标/原生/绝对路径登记 |
| q_incident_target | incident | 完成须具实际目标原罐事故集合T_cell、独立A_incident_cell、逐事件直接/剩余归属及X_target,cell=sum_{j in T_cell}X_j。拒绝以匹配标签或整格B_cell/D_cell替代已知事件向量。核对仅一条目标因子或绝对资源路径、重试不重复事件计数、准确互斥组件ID，以及零计数资源的原队列责任。成员、质量驱动、来源覆盖或责任人缺失仍不完整。 | 目标/事件/组件台账；独立观测原生计数；完整直接/剩余对账；来源版本及互斥路径证据 |
| q_identity | all cards and reference | 所有具体流名称为作者候选，均未绑定流UUID。仅参考计数属性及件数单位组绑定已核对留存官方直读支持记录，这不绑定饮料或服务流。绑定前须取得流、属性及单位组实际官方直读响应及不可变回执/哈希，核对准确名称/类型/对象/组成/状态/参考属性/单位/环境区室及实例适用性。搜索命中、旧UUID或泛化服务不是证据。未验证实例明确保持不绑定，不得声称已验证天工身份。 | 原始身份/计量/来源证据及双语语义读回 |
| q_collection | all protocols | 使用完整组及因果来源期间，有日期/责任者签字原记录、作业前后仪器ID/校准、检出限、来源哈希和对账。不虚构数量、供应者或系数。区分正向发生、证据支持未发生和缺数据；将计量/来源/分配不确定性传播至A/Q。不设无据默认温度、密度、碳酸化或保质限值。 | 原始身份/计量/来源证据及双语语义读回 |
| q_completeness | all sources | 本征服务单位须有完整source_gate B/D及准确责任，仅有收费、合同名或活动量不够。释放物种/介质未知、残差未解、原负担转移缺失、阻隔界限无据或废物去向未知均不完整。声明覆盖前，对这些具体卡以外的实质交换新增准确原子卡，不以复数标签隐藏缺身份。 | 原始身份/计量/来源证据及双语语义读回 |
| q_upstream_method | goods 的上游来源 | 完成须按a_upstream/physical_source_basis/cp_upstream识别每个实际来源池的全部产出功能/状态/数量和原向量；干质量仅在有据可比且驱动适用时准入，其他来源按可用物理依据及固有不可用整池经济的固定层级。缺可取得数据不准经济切换。CHP必须按实际用途、共同门、状态/回流及固定后备分支，生产者与全部接收者一致。实际发运向量/原生量及库存须闭合，缺输入/价格/归属只阻断依赖结果，不抹去绝对资源。 | cp_upstream；一手方程/独立验证；全产出/组件/库存记录；共同门/用途合同；分支判定及原始哈希 |
| q_alignment | EN/ZH and projection | 中英文保持卡身份/方向/类型/单位、协议链接、条件、例外、分配及方程相同；生成计算Inputs/Output须名实相符。candidate/aligned只表示作者对齐，不是科学审查、发布或UUID验证。 | 原始身份/计量/来源证据及双语语义读回 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | 要求scope_gate、实际g及供应允许常温条件、合格密封罐最终产出和Q_g>0；未解验收/退回或不同配置不得静默平均。 |  |
| v_accounting | all cards | 要求c_balance及原向量转移、一次归一化、匹配来源B/D及全部受益者分配。检查完整服务/组件及整罐/事故互斥、运输阶段、库存和废物最终回执。缺证据或无法解释则不完整。 |  |
| v_release | all sources | 拒绝仅由未见漏、毛重稳定或无数据库身份推零。相关外界释放须有物种/状态/介质证据、实测/有据界限和责任；不得重复试样/事故来源释放或所含气体投入负担。 |  |
| v_delivery | dataset | 报告已做/跳过检查、未决身份/来源缺口和不确定性。有限计量/投影检查不证明现场数据完整或科学批准。仅在披露已验证范围发布/采用；实质缺口未解不得声称完整数据集。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 匹配配置和常温市场摊位服务 |
| allowed_use | 完成检查后的含货物生命周期建模 |
| excluded_use | 整叶平均；跨容量环境等价；其他路线；科学或法律批准声明 |
| required_metadata | reference_gate限定、B/D及组件责任 |
| required_quality_disclosure | 身份/来源/计量缺口及传播不确定性 |
| update_trigger | g、来源、路线、条件改变或迟到退回/索赔 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | CPC3.0允许市场摊位；不证明具体商户发生或资源数量。 |
| un62426 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62426 | 饮料零售子类；选定类别/路线较窄，不覆盖全叶。 |
| codex-category | official_guidance | https://www.fao.org/4/x7137e/x7137e1v.htm | 历史Codex附录VIII分类：水基风味/碳酸饮料是真实类别，不作现行添加物许可或通用配方/包装规定。 |
| fda-package | official_guidance | https://www.fda.gov/food/buy-store-serve-safe-food/food-tampering-extra-ounce-caution | 仅使用原始包装检查建议，不将无关烹饪/冷藏建议套入本常温可储饮料范围。 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard（2011），第8–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 直接监测/质量平衡及分配/细分/敏感性层级；限定可比干质量/固定功能CHP/整池经济层级及全清单实施为候选PCR政策，不是通用物理因果、GHG认可或罐装置验证。 |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074，1989年8月；https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | 外部围护库存/空白/回收及壁面汇，仅支持计量校正，不证明独立整罐毛方向已验证或提供速率因子。 |
| ghg-chp-work | method_factor | https://ghgprotocol.org/sites/default/files/CHP_guidance_v1.0.pdf | WRI/WBCSD2006 第4–7页经济法可能性、生产者／全部买方一致及源特定分别生产效率法；附录I第12–13页作功能力／工艺热警告及附录II第14–15页能量内容。不采用默认效率／参考状态、虚构熵或示例数量。 |
| doe-thermodynamics-1992 | handbook | https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1012-92_VOL1.pdf | DOE-HDBK-1012/1-92，1992年6月，HT-01第48至52页平衡干度/混合物 h/s；第53至59页第一定律与流动能量平衡。不采用数值例子/默认干度。 |
| oiml-heat-meter-2002 | official_guidance | https://www.oiml.org/en/files/pdf_r/r075-1-e02.pdf | OIML R75-1:2002，范围第5页、第8节第11页及第13至15页液体/仪表说明：由质量焓差或已声明液体特异体积系数计量热。历史测量方法，不声称现行法律符合或默认水系数/压力/密度；仅用于单相液体传热。 |
| iapws-if97-2012 | official_guidance | https://iapws.org/technical-guidance/release/IF97-Rev | 仅 IF97 水蒸汽区域/饱和性质和不确定性；此处量热状态识别为候选第一定律协议，须实际验证相捕集及热/质量/库存证据，不假定干度。 |
