---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-food-products-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 原封强化有机普通白软小麦面粉纸袋含商品互联网到门零售

## 1. 范围与适用性

本候选方法覆盖含实际碳酸钙烟酸铁叶酸硫胺素强化配方的全新原封有机普通白软小麦面粉纸袋，一次性私人非经营英国互联网住宅到门零售且含原商品，适用受支持的scope_route及class_scope规则。品牌零售商SKU、实际小麦有机依据产地碾磨、完整营养原料形态比例、批次放行湿态净量及纸油墨胶涂层完整包装BOM定义g，不设DovesFarm/1kg/英国碾磨/欧盟内外产地门槛。完整原袋一参考，标称装量营养过敏声明或平均水分非实测质量LCI。W和实际全模式I及完整履约退回去向一次纳入，不排成功商品。实际有界追踪包裹到门供方可凭自身原生单位范围模式阶段来源及每次尝试准入，DPD首次失败转自提案例不是通用顺序或默认第二次成功到门。实际转点不进Q而资源保留，实际订单退货条款事前固定非卖家默认。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-food-products-n-e-c |
| classification_refs | CPC 3.0 62329；narrower |
| covered_products | 含实际碳酸钙烟酸铁叶酸硫胺素强化配方的全新原封有机普通白软小麦面粉纸袋，一次性私人非经营英国互联网住宅到门零售且含原商品；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 自发无麸质全麦混合膨松其他配方、工业大包25kg散熟开封重包、企业批发订阅自提取点顾客使用 |
| representative_product | Doves Farm有机普通白面粉标称1千克纸袋；须核实际批次标签。；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 新原厂原封商品；一次性网站零售订单；实际存储/包装及合同追踪包裹客户门口配送；包含来源W及I。 |
| market_state | 干燥未烹调面粉、原封强化小麦面粉配方及纸质销售袋。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 强化有机普通白软小麦面粉原封纸袋网上到门零售（含商品来源） |
| How much | 准入配置 g 的一袋最终有效原封袋；参考服务计数为 1，实际标称装量仅作为配置参数保留。 |
| How well | 实际私人非经营网上销售；客户门口交付凭证、完整指定批次/配方/包装及依据实际约束案件证据已解决的验收。 |
| How long or cycle | 一个原始订单至最终去向历史，含迟发退回/重分类；不虚构通用退回到期。 |
| reference_flow_link | reference_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 强化有机普通白软小麦面粉原封纸袋网上到门零售（含商品来源） |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | SKU; lot_ID; actual_recipe_label; original_bag_ID; nominal_fill; measured_mass_state; original_factory_gate; retail_receipt_gate; website_order_ID; one_time_order; private_nonbusiness_purpose; dispatch_acceptance; actual_payment_title_risk_events; door_POD; actual_policy_version; case_closure; S_F_T_O; source_native_D_and_V; provider_scope; source_stage_register; pool_ID; Q_version; merchandise_inclusive |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | reference_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一个参考服务为1 Item(s)；Q为独立最终有效事件计数，不是千克、营业额或总订单。原标称装量不得代替实际质量/原生D。 |
| single_normalization | 所有清单行 |  |  | 每非参考量以其原生分子除Q一次，每参考流；calc_normalize。保持各卡属性/单位不同。 |
| m_native_inbound_open | inbound_open | 时间 | h | 仅对 inbound_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_web_instance | web_instance | 时间 | h | 仅对 web_instance，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_network | network | 数据量 | GB | 仅对 network，数据量 表示本卡确切描述的配置/状态及关联协议下实物 GB 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。互不重叠端点的实测字节仅除以 1000000000 一次；非字节待机仍按另列时钟保留。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_network_standby | network_standby | 时间 | h | 仅对 network_standby，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_payment_open | payment_open | 时间 | h | 仅对 payment_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_identity_check_open | identity_check_open | 时间 | h | 仅对 identity_check_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_conditioning | conditioning | 面积时间 | m2*h | 仅对 conditioning，面积时间 表示本卡确切描述的配置/状态及关联协议下实物 m2*h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。各区间 h 仅乘一次实测实际净服务/预留 m2，记录几何及全归属方份额。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_sanitation_open | sanitation_open | 时间 | h | 仅对 sanitation_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_cleaning_open | cleaning_open | 时间 | h | 仅对 cleaning_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_flour_residue_open | flour_residue_open | 时间 | h | 仅对 flour_residue_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_paper_residue_open | paper_residue_open | 时间 | h | 仅对 paper_residue_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_delivery_open | delivery_open | 时间 | h | 仅对 delivery_open，时间 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整原面粉袋制造及实际原厂成品关口的I，加原始零售请求资源。 |
| starting_condition_role | foreground_input |
| product_classification_scope | 较窄具名谷物碾磨品网上/到门零售服务；不是整个62329。 |
| recursive_input_rule | 每同类服务或商品输入链接至不重叠完整原生来源；不得复制目标服务递归或排除实际来源。 |
| upstream_dataset_requirement | 实际完整原始来源分子V及独立同范围原生范围D，加B、边界阶段及全所有者历史。 |
| disclosure | 披露包含商品的W/I、狭窄配置、未核现场/合同及身份、确切政策/批次/来源/Q版本及全部待满足条件。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_route | 所有清单行 | 覆盖自身实际厂家地区批次来源g的全新原封消费纸袋有机普通白软小麦面粉，实际碳酸钙烟酸铁叶酸硫胺素强化配方。品牌装量零售商可变，不设DovesFarm/1kg门槛，须实际小麦身份有机链来源产地碾磨强化放行及完整原料化学形态比例、纸油墨胶涂层包装BOM和实测湿态原量。案例英国碾磨欧盟内外产地、营养过敏标称量不作实际来源系数。排除自发无麸质全麦混粉其他强化配方、工业大包25kg散熟开封重包。实际一次性私人非经营网结算英国住宅到门强制，不限厂家官网或DPD；实际完整有界追踪包裹来源须原生单位参考完整阶段模式尝试责任证据按现有固定方法。DPD首次失败转取点仅实际失败案例，不默认供方行为或另一次成功到门。企业批发订阅自提取点不进Q，全部真实失败晚期责任资源保留。原scope_gate含商品W/I至最终到门及全来源去向更正不变，不用顾客使用排除隐藏履约。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | doves-flour |
| class_scope | 所有清单行 | 可复用类别：含实际碳酸钙烟酸铁叶酸硫胺素强化配方的全新原封有机普通白软小麦面粉纸袋，一次性私人非经营英国互联网住宅到门零售且含原商品。品牌零售商SKU、实际小麦有机依据产地碾磨、完整营养原料形态比例、批次放行湿态净量及纸油墨胶涂层完整包装BOM定义g，不设DovesFarm/1kg/英国碾磨/欧盟内外产地门槛。完整原袋一参考，标称装量营养过敏声明或平均水分非实测质量LCI。W和实际全模式I及完整履约退回去向一次纳入，不排成功商品。实际有界追踪包裹到门供方可凭自身原生单位范围模式阶段来源及每次尝试准入，DPD首次失败转自提案例不是通用顺序或默认第二次成功到门。实际转点不进Q而资源保留，实际订单退货条款事前固定非卖家默认。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-retail; doves-flour; doves-terms; doves-delivery |
| scope_channel | 所有清单行 | 采用实际准入零售商网站一次性私人非经营网上零售订单，新货发往英国客户门口。企业批发购买、订阅、门店自提及自提点交接均不进入Q。DPD公布的一次失败尝试后转自提点保留为失败到门路线活动，不是默认第二次到门配送。公开网页不确立实际合格履约现场、供应方合同或交易。 | un-retail, doves-delivery |
| scope_gate | 所有清单行 | 始于原始完整商品制造W及实际原始供应方成品关口运输I；保留订单浏览/接受、身份核验、支付、存储、包装、实际到门尝试、投诉、拒收、退回及最终去向。仅在最终有效到门验收且全部实际归属来源/去向阶段完成（含迟发修正）后结束。排除客户烹饪/使用及零售方控制通信之外的客户个人设备；不得把零售方履约运输排除为客户使用。 成功验收且客户留存的商品及其运输包装在交付后的普通客户使用和弃置均排除。零售方负责的退回、拒收、召回及处理仍按既有原件/所有者历史及迟发案件来源责任纳入；不得把这些履约或责任资源排除为普通客户使用/弃置。 | doves-terms, doves-delivery |
| scope_sources | original_flour, inbound_closed, inbound_open | 本边界明确包含商品来源。W覆盖原厂成品关口的原始完整销售袋；I覆盖该关口至首次零售接收的实际移动/预留，含实际发生的场内转运。W与I的原生来源不重叠且分子独立。S最终有效原件及F最终失败/损失原件仅进入一次；T原件携来源所有计数及W/I转移，O原件悬置。不得把W+I合计分子同时放入两卡。成功及失败商品制造均纳入，区别于增量零售。 |  |
| scope_configuration | 所有清单行 | 仅接纳经过计量、采用所列四种额外包装组件、热敏标签、干残渣分离及下述完整支持来源的候选包装路线。包装检查必须确立每项实际添加；厂家可能附赠宣传品或样品，不得假定不存在。印刷宣传品仅当实际完整身份与具名卡匹配时采用计量纸张/来源方法；额外样品、衬层、化学品、释放、燃料或未覆盖设备要求在路线完整前显式增加原子卡及双语方法修订。不得把不同现场/系统静默套入此配置。 | doves-terms |
| scope_support | 所有清单行 | 实际员工工作及管理/QA人员时间作为因果所有者时钟纳入，不创建工资排放交换。通过固定卡及不重叠来源阶段纳入供应方与现场IT、通信、银行卡处理、第三方身份核验、存储、环境调控、建筑/货架/搬运/计量设备、电力、清洁、卫生、维护、校准/参考资源、运输及残渣处理。实际供应方身份/数量可待采；缺少D、V、身份或所有权即不完整，不得当作零。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| goods | 原商品及运入责任 | required | 实际准入配置及完整来源/归属覆盖；条件不存在须有 quality_absence 证据。 | foreground | 每参考流 |
| orders | 网上订单、支付及身份核验 | required | 实际准入配置及完整来源/归属覆盖；条件不存在须有 quality_absence 证据。 | foreground | 每参考流 |
| fulfil | 干货存储、支持及包裹包装 | required | 实际准入配置及完整来源/归属覆盖；条件不存在须有 quality_absence 证据。 | foreground | 每参考流 |
| residuals | 干残渣收集与处理 | required | 实际准入配置及完整来源/归属覆盖；条件不存在须有 quality_absence 证据。 | foreground | 每参考流 |
| delivery | 到门配送尝试及最终验收 | required | 实际准入配置及完整来源/归属覆盖；条件不存在须有 quality_absence 证据。 | foreground | 每参考流 |

### 过程：原商品及运入责任（`goods`）

#### 输入

##### 产品流

###### 强化有机普通白软小麦面粉原封纸袋（`original_flour`）

一个原始完整销售袋包含实际面粉配方、原纸袋、油墨和胶黏物；W止于原厂成品关口。每个S/F原件仅计一次。

- 选定流：强化有机普通白软小麦面粉原封纸袋
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_original_flour / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_goods`
- 来源：doves-flour

###### 已完成原始运入托运指令服务（`inbound_closed`）

唯一原始供应关口至零售接收的托运指令，包含实际载货、空驶、等待和失败阶段；I排除W。

- 选定流：已完成原始运入托运指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_inbound_closed / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

###### 已消耗未闭合运入托运预留服务（`inbound_open`）

指令闭合前实际消耗的物理承运预留小时，含已取消或从未装货的指令；排除未来未消耗预订。

- 选定流：已消耗未闭合运入托运预留服务
- 流属性/单位：时间 / h
- 数量规则：A_inbound_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`

### 过程：网上订单、支付及身份核验（`orders`）

#### 输入

##### 产品流

###### 已配置订单平台服务器实例运行服务（`web_instance`）

一个实际配置实例的物理时钟，其完整来源包含应用、数据库、存储、冷却、硬件及数据中心内部网络；广域网、支付和身份数据库为不重叠范围。

- 选定流：已配置订单平台服务器实例运行服务
- 流属性/单位：时间 / h
- 数量规则：A_web_instance / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 广域互联网数据传输服务（`network`）

在已声明且不重叠的端点域计量实际字节；1 GB为1000000000字节。包含网站、邮件、承运及售后通信的实际传输阶段；不包含另卡network_standby的非字节预留/待机阶段。

- 选定流：广域互联网数据传输服务
- 流属性/单位：数据量 / GB
- 数量规则：A_network / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 广域网端点非字节预留运行服务（`network_standby`）

实际物理网络端点预留时钟覆盖没有传输字节时也实际消耗的准备、待机、维护及失败资源；原生h来源分子与独立同范围D均不依赖传输GB。与network实际传输阶段不重叠。

- 选定流：广域网端点非字节预留运行服务
- 流属性/单位：时间 / h
- 数量规则：A_network_standby / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 银行卡支付指令执行服务（`payment`）

每个不可变原始已执行指令具有实际成功、失败、重试、撤销或退款事件及资源。费用不是环境数量。

- 选定流：银行卡支付指令执行服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_payment / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：doves-terms

###### 银行卡支付指令执行前已消耗预留服务（`payment_open`）

保留没有执行事件时实际消耗的专属供应方预留时间，独立于已执行事件计数。

- 选定流：银行卡支付指令执行前已消耗预留服务
- 流属性/单位：时间 / h
- 数量规则：A_payment_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 第三方姓名地址身份核验指令服务（`identity_check`）

每个实际原生姓名/地址数据库核验查询指令具有不可变provider_lookup_instruction_ID及实际查询成功/不匹配/失败状态。只有实际新执行的原生查询指令才为重试新增计数；同一查询的日志/结果修正不新增计数。支付授权、撤销、退款属于payment卡，绝不计入本卡。费用不是环境数量。

- 选定流：第三方姓名地址身份核验指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_identity_check / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：doves-terms

###### 第三方姓名地址身份核验执行前已消耗预留服务（`identity_check_open`）

保留没有执行事件时实际消耗的专属供应方预留时间，独立于已执行事件计数。

- 选定流：第三方姓名地址身份核验执行前已消耗预留服务
- 流属性/单位：时间 / h
- 数量规则：A_identity_check_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

### 过程：干货存储、支持及包裹包装（`fulfil`）

#### 输入

##### 产品流

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`（`electricity`）

现场插座、照明及搬运使用点的电力，交流电；排除环境调控或供应方来源已包含的确切阶段。该流身份不确立供应方、电压或发电组合。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：A_electricity / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`

###### 完整履约建筑围护及固定装修（`building`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整履约建筑围护及固定装修
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_building / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整仓储货架（`rack`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整仓储货架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_rack / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整现场台式计算机工作站（`computer`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整现场台式计算机工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_computer / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整包裹称重秤（`scale`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整包裹称重秤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_scale / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整热敏运单打印机（`printer`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整热敏运单打印机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_printer / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整手动包裹搬运车（`trolley`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整手动包裹搬运车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_trolley / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整现场时间环境记录仪（`logger`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整现场时间环境记录仪
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_logger / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 完整可重复使用干残渣收集容器（`vessel`）

每个实际实例均有自己的完整原始来源，包含制造、安装、实际维修、零件、校准/参考资源、运输和终端范围。运行另计；不得用代表实例替代不同来源。

- 选定流：完整可重复使用干残渣收集容器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_vessel / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`

###### 室内履约区环境调控服务（`conditioning`）

有界分区服务包含实际暖通设备、供暖/冷却/通风、燃料、电力、水、制冷剂及释放、维护和终端设备；排除建筑围护、货架、现场插座、卫生及清洁。

- 选定流：室内履约区环境调控服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_conditioning / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`

###### 已完成工作场所卫生设施使用服务（`sanitation`）

一次实测完成使用事件，具有原始身份及独立记录的全来源事件成员。其来源仅包含实际事件增量用水、耗材、能源、清理、移动及废水处理阶段。全部常备卫生设施/机组生命周期、基础公用资源、维护及非处理容量仅按 cp_support/calc_open 保留于 sanitation_open；必须逐资源使事件加容量闭合，即使使用计数为零也不遗漏。

- 选定流：已完成工作场所卫生设施使用服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_sanitation / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`

###### 已消耗工作场所卫生设施预留运行服务（`sanitation_open`）

实际一个设施预留 h 包括连续消耗的常备/基础/维护容量及另行划分未完成使用增量，包含零使用/闭店区间。固定服务净地面预留归属及互斥事件/容量阶段按 cp_support 和 calc_open，不虚构员工班次或未来完成事件。

- 选定流：已消耗工作场所卫生设施预留运行服务
- 流属性/单位：时间 / h
- 数量规则：A_sanitation_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`

###### 已完成干货履约区域清洁指令服务（`cleaning`）

一个定义完整的原生服务，具有原始事件身份、资源来源和独立的全来源事件成员集合。包含实际化学品、水、卫生设备、擦拭物、能源、出行及废水处理，并明确来源阶段排除。

- 选定流：已完成干货履约区域清洁指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_cleaning / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`

###### 已消耗未闭合干货履约区域清洁指令服务（`cleaning_open`）

实际专属未闭合作业或非处理预留服务时钟；在没有完整事件及失败时保留资源。

- 选定流：已消耗未闭合干货履约区域清洁指令服务
- 流属性/单位：时间 / h
- 数量规则：A_cleaning_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_support`

###### 未装填瓦楞纸板运输箱（`carton`）

供应状态下的原始完整组件，包含实际存在的油墨、涂层和胶黏物；不是纯纤维素。原始装载关口质量及完整来源包含原始卷芯/外包制造和运入。

- 选定流：未装填瓦楞纸板运输箱
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_carton / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`

###### 牛皮纸包裹衬垫（`padding`）

供应状态下的原始完整组件，包含实际存在的油墨、涂层和胶黏物；不是纯纤维素。原始装载关口质量及完整来源包含原始卷芯/外包制造和运入。

- 选定流：牛皮纸包裹衬垫
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_padding / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`

###### 涂胶纸包裹封箱带（`tape`）

供应状态下的原始完整组件，包含实际存在的油墨、涂层和胶黏物；不是纯纤维素。原始装载关口质量及完整来源包含原始卷芯/外包制造和运入。

- 选定流：涂胶纸包裹封箱带
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_tape / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`

###### 热敏纸运输标签（`label`）

供应状态下的原始完整组件，包含实际存在的油墨、涂层和胶黏物；不是纯纤维素。原始装载关口质量及完整来源包含原始卷芯/外包制造和运入。

- 选定流：热敏纸运输标签
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_label / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_pack`

### 过程：干残渣收集与处理（`residuals`）

#### 输入

##### 产品流

###### 未使用牛皮纸干残渣收集袋（`residue_sack`）

仅在实际使用或使用前损失这种具名完整牛皮纸袋时发生；实际组成包含原供应涂层/胶黏物/印刷（如有），不视为纯纤维素。其原始来源和实测原状态G千克在处理线/准备工位h=0且U=0时仍独立纳入；不得虚构物理时钟。未知发生/身份不是零，实际采用其他材料时须按early_component_native规则添加具名原子卡后才完整。

- 选定流：未使用牛皮纸干残渣收集袋
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_residue_sack / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_early_component`

###### 共同收集的干燥报废面粉、污染原销售纸袋及污染牛皮纸收集袋残渣完整处理服务（`flour_residue_treated`）

仅独立匹配且最终完全处理的唯一原始处理前部分U可计；接收方入库本身不确立处理。 实物成员仅含实际污染批内报废面粉、实际污染原销售纸袋及实际污染额外牛皮纸收集袋；额外收集袋不是原商品包装，发生/未发生均须实证，不强行向批中添加不存在成员。

- 选定流：共同收集的干燥报废面粉、污染原销售纸袋及污染牛皮纸收集袋残渣完整处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_flour_residue_treated / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 共同收集的干燥报废面粉、污染原销售纸袋及污染牛皮纸收集袋残渣已消耗专属部分处理线服务（`flour_residue_open`）

实际专属处理线预留时钟包含准备、失败、部分处理、闲置及入库前资源消耗；不要求已有完全处理U。 实物成员仅含实际污染批内报废面粉、实际污染原销售纸袋及实际污染额外牛皮纸收集袋；额外收集袋不是原商品包装，发生/未发生均须实证，不强行向批中添加不存在成员。

- 选定流：共同收集的干燥报废面粉、污染原销售纸袋及污染牛皮纸收集袋残渣已消耗专属部分处理线服务
- 流属性/单位：时间 / h
- 数量规则：A_flour_residue_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 共同收集的干燥洁净瓦楞箱、包裹纸及洁净牛皮纸收集袋残渣完整处理服务（`paper_residue_treated`）

仅独立匹配且最终完全处理的唯一原始处理前部分U可计；接收方入库本身不确立处理。 实物成员仅含实际洁净批内瓦楞箱/包裹纸及实际洁净额外牛皮纸收集袋；污染收集袋不得进入本洁净载体。实际成员闭合且额外收集袋不是原商品纸袋。

- 选定流：共同收集的干燥洁净瓦楞箱、包裹纸及洁净牛皮纸收集袋残渣完整处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_paper_residue_treated / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 共同收集的干燥洁净瓦楞箱、包裹纸及洁净牛皮纸收集袋残渣已消耗专属部分处理线服务（`paper_residue_open`）

实际专属处理线预留时钟包含准备、失败、部分处理、闲置及入库前资源消耗；不要求已有完全处理U。 实物成员仅含实际洁净批内瓦楞箱/包裹纸及实际洁净额外牛皮纸收集袋；污染收集袋不得进入本洁净载体。实际成员闭合且额外收集袋不是原商品纸袋。

- 选定流：共同收集的干燥洁净瓦楞箱、包裹纸及洁净牛皮纸收集袋残渣已消耗专属部分处理线服务
- 流属性/单位：时间 / h
- 数量规则：A_paper_residue_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

#### 输出

##### 废物流

###### 共同收集的干燥报废面粉、污染原销售纸袋及污染牛皮纸收集袋残渣（`flour_residue`）

一个真实称量且共同收集的物理载体批次，具有闭合原始部分成员集合；载体净质量排除可复用容器皮重。所含材料不得另计为废物或排放。 实物成员仅含实际污染批内报废面粉、实际污染原销售纸袋及实际污染额外牛皮纸收集袋；额外收集袋不是原商品包装，发生/未发生均须实证，不强行向批中添加不存在成员。

- 选定流：共同收集的干燥报废面粉、污染原销售纸袋及污染牛皮纸收集袋残渣
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_flour_residue / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 共同收集的干燥洁净瓦楞箱、包裹纸及洁净牛皮纸收集袋残渣（`paper_residue`）

一个真实称量且共同收集的物理载体批次，具有闭合原始部分成员集合；载体净质量排除可复用容器皮重。所含材料不得另计为废物或排放。 实物成员仅含实际洁净批内瓦楞箱/包裹纸及实际洁净额外牛皮纸收集袋；污染收集袋不得进入本洁净载体。实际成员闭合且额外收集袋不是原商品纸袋。

- 选定流：共同收集的干燥洁净瓦楞箱、包裹纸及洁净牛皮纸收集袋残渣
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：A_paper_residue / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

### 过程：到门配送尝试及最终验收（`delivery`）

#### 输入

##### 产品流

###### 完成的原追踪零售包裹运输指令服务（`delivery_closed`）

一个已闭合原始零售接收后指令保留实际到门尝试、拒收、转站、退回零售方及授权恢复阶段；新的退回授权使用不同原始根ID。

- 选定流：完成的原追踪零售包裹运输指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_delivery_closed / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_delivery`
- 来源：doves-delivery

###### 已消耗未完成追踪包裹运输预留服务（`delivery_open`）

未完成或已取消配送/退回指令实际消耗的专属承运预留小时。

- 选定流：已消耗未完成追踪包裹运输预留服务
- 流属性/单位：时间 / h
- 数量规则：A_delivery_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_delivery`
- 来源：doves-delivery

#### 输出

##### 产品流

###### 强化有机普通白软小麦面粉原封纸袋网上到门零售（含商品来源）（`reference_service`）

一个交付私人非经营客户门口、准入配置 g 的原封且最终有效状态已解决的原始袋。本服务包含商品来源，不能直接等同增量零售。

- 选定流：强化有机普通白软小麦面粉原封纸袋网上到门零售（含商品来源）
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_orders`
- 来源：doves-flour, doves-terms, doves-delivery

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| owner_priority | 所有清单行 | 直接物理细分优先。每个原始来源记录以source_ID、source_version、native_scope、stage_ID、original_owner_ID、request_ID、pool_ID及Q_version为键。不同协议视图对同一不可变ledger_ID/record_ID仅读取一次。每个共享层按下述逐卡固定同单位驱动覆盖全部实际受益者，包括失败、取消、闲置、闭门时段及具名预留/未分配所有者。正来源伴随所有权缺失或非正分母仍不完整；不得对已知所有者重新归一。 |  |
| owner_clocks | 所有清单行 | 每个物理员工/设备/处理线/车辆时钟具有不重叠区间，duration_i=end_i-start_i；h_i=duration_i/3600。实际原始请求预留定义合计为一的无量纲所有者份额，并明确闲置/预留剩余所有者。人员时间使用person_ID及原始shift_ID，包含管理、待机及校准。不得在区间和中重复外层完整时长。虚拟服务器来源使用实际配置实例小时；供应方物理核数仅在其自身核小时层计数。 |  |
| owner_returns | 所有清单行 | 来源责任与保管状态分开。未撤销交易的财务价格调整不改变有效到门Q；无实物移动的完全撤销移除Q，并按实际案件将S改为F/O/T，保留全部实际活动。实物拒收/退回使用实际移动/部分ID，不新增W或报废；同原件后来再次出售更新原S/F/T/O记录。迟发重分类以有符号修正替换旧W/I、活动、去向及Q分子并传播至每个旧后代，不创建丢弃旧资源的新批群。不计避免生产信用。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | delivery | reference_service | event_ledger | ledger_ID; record_ID; original_bag_ID; lot_ID; SKU; recipe_label; nominal_fill; measured_gross_kg; order_ID; request_ID; private_nonbusiness_purpose; website_channel; received_at; card_checked_at; payment_at; dispatch_at; title_at; risk_event; door_POD_at; refusal_at; return_ID; financial_event; case_close_evidence; S_F_T_O; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at | 每个原始订单及每次实物/财务/状态转换时，零售方对账网站、支付、库存、实际合同承运方到门凭证、客户验收及实际权威案件闭合。不得从首次尝试/风险、付款、送达转站追踪、所有权或目录可售推断到门验收。保留原始通知时钟及未解决权利/案件历史。；详细汇总/规则：calc_q；独立原件ID及保管对账 | Item(s); kg; 时间戳 | 每订单及每次转换；期末 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 全部尝试路线原件及实际现场/供应方账本，直到最终去向和迟发修正。 | 每参考流 | 版本化原始记录；批次标签；签署到门凭证；案件/权威证据。 |
| cp_goods | goods | original_flour | source_origin_ledger | ledger_ID; record_ID; original_bag_ID; original_gate; lot_label; complete_BOM; state; W_source_ID; W_source_version; native_unit; native_B; native_D; native_V; S_F_T_O; current_owner; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at; configuration_g; manufacturer_ID; production_site_region; species_material_identity; actual_recipe_components_forms_proportions; processing_route; batch_release_evidence; original_pack_BOM; nominal_fill; measured_net_gross_state; storage_acceptance_specification; source_evidence_version | 在实际原厂关口冻结每个完整原袋身份。取得同gate/单位/配置的完整原袋来源分子V、独立实测来源范围D及实际采用原生范围B；显式标记已属目标的确切B。当前实物量另记。核实全部供应来源阶段及首次零售接收；不得把标称1千克当实际来源数量。；详细汇总/规则：calc_goods；S/F每原件一个当前W；T/O从目标排除并保留。 采集前由各实际厂家/批次标签、放行材料/物种身份、完整原料化学形态/比例及适用加工/强化/压片证据、原包装物料清单和经校准净/毛状态测量建立 configuration_g。将每个 original_ID、W/I 来源版本、归属/保管历史及最终 Q 关联至该 g。核验完整类别准入/排除及实际路线，分别保留各变体，绝不把案例配方、装量、外包、来源向量或政策复制给另一个 g。 | 来源原生单位; Item(s); kg | 每原始接收及所有权/来源修正 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 完整原商品，含实际强化配方及原包装。 | 每参考流 | 原生D/V记录、生产来源、来源阶段登记及原件ID闭合。 |
| cp_freight | goods | inbound_closed, inbound_open | shared_original_carrier_ledger | ledger_ID; record_ID; root_instruction_ID; parent_root_ID; child_leg_ID; original_authorization_ID; request_ID; parcel_ID; original_bag_ID; S_F_T_O; source_scope; source_version; resource_stage_ID; native_B; native_D; native_V; load_unload_repack_at; measured_outer_m3; reserved_m3; usable_vehicle_m3; loaded_kg; loaded_km; empty_km; idle_h; reservation_start; reservation_end; actual_mode; current_state; stage_owner; completed_at; pool_ID; Q_version; contents_original_ID; content_reserved_m3; all_content_reserved_m3; root_equivalent_share; direct_content_V; remaining_root_common_V; content_owner_ID; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at; direct_all_V; remaining_common_V; direct_root_V; direct_content_all_V; direct_resource_record_ID; resource_owner_ID; observed_full_resource_quantity; observed_direct_resource_quantity; observed_common_resource_quantity; resource_native_unit | 零售方与承运方在原始指令及每次装载/卸载/重包装、行程/状态/预留转换和来源期末采集。采用体积受限包裹运输：实测实际外部占用包络，扣除已证重叠嵌套预留，按互斥已占用或空置预留m3划分每个车辆区间。对全部所有者（含未用剩余体积）求和。不得把DIM计费重当物理质量，或假定宣传承运方/方式。以资源阶段原生V及D为每个根构建一次向量，实际载货t*km、空驶km及闲置/执行前h分别保留。运入视图与零售接收后cp_delivery读取同一实际承运ledger_ID/record_ID，关口阶段分别不重叠。；详细汇总/规则：calc_freight；calc_open；根/腿不重复；全来源分母闭合。 在同一原始根内部，实测各原件/其他SKU原始预留内容物m3；原始空置空间按同一原始包装授权的实测内容物预留比例归属，各原件/空置预留互斥且分母覆盖全部原件/所有者。尚未装货或取消根使用当时实际原始授权预留几何及其独立测量，不能用后来的装载份额。 | 原生单位; t*km; km; h; m3; kg; 时间戳 | 每指令；装载/卸载/重包装；物理状态/时钟转换；期末 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 全部实际接收前方式及全部零售方负责的接收后运输，含失败、转站及退回指令。 | 每参考流 | 实际合同范围、承运资源/来源和预留、实测几何/时钟、原生D及V和签署关口记录。 |
| cp_delivery | delivery | delivery_closed, delivery_open | shared_original_carrier_ledger | 与 cp_freight 相同的 ledger_ID 和 record_ID; post_receipt_stage_ID; door_attempt; refusal; depot_diversion; return_authorization; received_at; final_disposition; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at | 对与cp_freight相同的不可变物理承运账本读取一次；零售接收后阶段与I不重叠。失败到门尝试、转站或客户自提不是有效到门Q。记录实际完成/未闭合及最终去向。；详细汇总/规则：calc_freight；calc_open。 | Item(s); h; 时间戳 | 每实际发货/尝试/拒收/转站/退回及期末 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 仅实际零售接收后原始承运阶段。 | 每参考流 | 同一原始承运证据及实际目的地交付凭证。 |
| cp_digital | orders | web_instance, network, network_standby, payment, payment_open, identity_check, identity_check_open | provider_native_and_request_ledgers | ledger_ID; record_ID; provider_contract_ID; scope_version; source_ID; stage_ID; native_unit; native_B; native_D; native_V; direct_all_V; common_V; request_ID; original_instruction_ID; event_ID; actual_configuration; instance_ID; physical_core_count; instance_start_end; resource_clock_ID; reservation_start_end; ingress_bytes; egress_bytes; endpoint_domain; executed_state; owner_ID; all_owner_driver; target_driver; pool_ID; Q_version; endpoint_reservation_clock_ID; endpoint_reserved_start; endpoint_reserved_end; all_endpoint_reserved_h; network_active_stage_ID; network_standby_stage_ID; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at; provider_lookup_instruction_ID; lookup_result; lookup_retry_parent_ID; payment_instruction_ID; payment_action; payment_parent_ID | 在每请求、重试、退款、失败/取消/执行前预留及端点/时钟变化时采集实际网站/会话、配置服务器预留、不重叠网络域、实际合同银行卡处理方支付及第三方姓名地址核验日志。供应方确立完整实际能源、设备、冷却、网络、维护/校准及终端资源阶段和原生D/V；仅账单或费用不足。结果发生前绑定实际原始请求；无成功/无订单浏览作为具名网站营销所有者保留并全所有者守恒。数字原生来源的专属直接阶段保持直接；共同实例阶段使用实际实例小时预留；物理核阶段使用实测物理核数乘小时；network只含实际字节传输资源；network_standby另以其一个原始物理端点时钟的实际h、独立同范围原生D及V记录所有非字节准备/待机/失败资源，按实际预留端点小时归属，不除以零字节。支付/身份核验已执行计数独立于构建实际逐指令向量所用的来源时钟。；详细汇总/规则：calc_native；calc_events；calc_open；资源direct_all+common=full。 姓名/地址核验仅使用实际数据库查询/重试/不匹配/失败事件，不采用支付授权/撤销/退款事件。支付原生指令仅对实际新执行的指令ID计数，子日志/状态修正不新增Count。 | 原生单位; h; core*h; byte; GB; Item(s); 时间戳 | 每请求/事件/预留/端点/时钟转换；来源期末 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 实际完整供应方范围及全部受益者，不虚构已取得供应方。 | 每参考流 | 供应方范围/BOM/资源记录、独立实测原生D及V、请求映射和时钟/字节对账。 |
| cp_energy | fulfil | electricity | meter_and_owner_ledger | ledger_ID; record_ID; meter_ID; segment_ID; start_at; end_at; start_kWh; end_kWh; signed_true_minus_indicated_kWh; reset_replacement_endpoints; included_submeter_ID; direct_all_MJ; common_MJ; local_device_clock_ID; person_ID; shift_ID; task; request_ID; owner_ID; reserved_device_h; all_reserved_device_h; zone_ID; surveyed_net_floor_m2; reserved_net_floor_m2_h; all_reserved_net_floor_m2_h; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at | 采用经校准同一仪表无复位分段及实际复位/更换端点；覆盖包含闭门时段的全期。仅扣除已证包含的分表一次；独立仪表相加。先归属现场设备直接计量，共同现场照明/插座按实际预留占用净地面m2*h归属，包含闲置/剩余分区。以阶段证据从本仪表范围排除环境调控/供应方已包含阶段。；详细汇总/规则：calc_energy；每kWh仅转换一次3.6 MJ。 | kWh; MJ; m2; h; 时间戳 | 每仪表端点/复位/更换及所有者/面积变化；期末 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 全部服务本路线的现场及共享/房东/临时供给。 | 每参考流 | 校准与修正来源/能源/责任；来源/仪表阶段对账。 |
| cp_assets | fulfil | building, rack, computer, scale, printer, trolley, logger, vessel | asset_instance_history | ledger_ID; record_ID; asset_ID; row_ID; actual_BOM; source_ID; source_version; native_B; native_D; native_V; install_at; terminal_at; repair_part_transport_ID; calibration_reference_ID; calibration_energy_state; source_stage_inclusion; complete_life_unit; original_geometry_level_set; owner_ID; interval_start; interval_end; geometry_level_ID; surveyed_polygon; holes; actual_area_m2; share; exposure_e; expected_L; cumulative_actual_E; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at; B_ownership_role; full_instance_native_extent; adopted_owner_ID; adopted_pool_ID; adopted_Q_version; physical_device_clock_ID; original_reservation_ID; reservation_authorized_at; reservation_start; reservation_end; reserved_seconds_by_owner; interval_duration_seconds; device_owner_denominator_seconds; served_zone_ID; served_net_zone_m2_by_owner; all_served_net_zone_m2; trolley_usable_m3; original_parcel_reserved_m3_by_owner; unused_trolley_m3; vessel_usable_m3; original_residue_reserved_m3_by_owner; unused_vessel_m3; idle_owner_ID; residual_owner_ID; actual_resource_direct_all; actual_resource_remaining_common; adopted_target_native_extent_proof | 将每实际实例映射至真实卡/BOM/来源。建筑净地面与货架净支承多边形分别测绘：在每实际shelf_level_ID内求并集并扣洞，再对各层相加，保留XY重叠的不同层。建筑暴露按预留净地面m2*h；货架按实际净层板支承m2*h；所有物理设备使用各自一个实际设备h时钟乘实际预留所有者份额。预期完整寿命L采用完全相同几何/物理时钟单位及完整所有者历史。实际来源/BOM制造、安装、维修零件/运输、计量/参考设备及其能源状态和终端阶段在完整生命周期分子内仅纳入一次。现场运行电力及环境调控另计。；详细汇总/规则：calc_assets；逐实例份额及向量求和；寿命修正时替换历史份额。 对computer、scale及printer分别以各自唯一物理设备clock_ID为边界，采集实际原始授权的互斥预留起止并在每预留/任务/人员/状态变化处分段；share=该所有者原始预留秒/该同一物理区间实测秒，全部所有者预留秒合计等于区间秒。computer按实际操作人员/原始shift_ID及任务预留；scale按实际秤具序列号及原始称重/校准任务预留；printer按实际设备序列号及原始打印/失败队列/维护任务预留。闲置、关闭、未执行或空预留也有原始具名所有者，不以成功件数倒推；重叠未细分或所有者未明即不完整。trolley用同一物理车时钟内实测互斥原始包裹占用/空置预留m3除以实际可用车内容积m3；未预留剩余体积有具名剩余所有者。logger用其实际同时服务净分区各原始所有者预留m2除以全部受服务净分区m2；仅以此无量纲份额乘一个记录仪物理h时钟，不能把设备e/L改为m2*h。vessel用同一容器实际内可用m3内各原始残渣部分实测互斥占用/空置预留m3除以可用m3，包含具名未用剩余，容器皮重不进废物。共享几何重叠须实测划成互斥所有者部分，原始时钟/容积/净分区原始记录与全部分母闭合。B_ownership_role区分完整实例最终寿命所有权之前来源，和经独立证明已属确切最终所有者/池/Q版本的完整生命周期份额来源。 | 原生单位; Item(s); m2; h; m2*h; 时间戳 | 每接收/安装/区间/几何/所有者/来源/维修/校准/退役变化 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 全部现场独立设备和历史所有者，含完整闲置/预留区间。 | 每参考流 | BOM/来源、校准/参考来源及能源状态、测绘、时钟及全寿命所有权闭合。 |
| cp_support | fulfil | conditioning, sanitation, sanitation_open, cleaning, cleaning_open | bounded_support_contract_and_clock | ledger_ID; record_ID; contract_ID; scope_version; stage_ID; source_ID; native_unit; native_B; native_D; native_V; direct_all_V; common_V; zone_ID; surveyed_m2; interval_start; interval_end; reserved_owner_share; person_ID; original_shift_ID; actual_accessor_ID; sanitary_event_ID; cleaning_instruction_ID; task_geometry; execution_state; owner_ID; all_driver; target_driver; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at; sanitary_facility_ID; facility_capacity_interval_start; facility_capacity_interval_end; sanitary_served_net_m2_target; sanitary_served_net_m2_all; sanitary_capacity_stage_ID; sanitary_incremental_stage_ID; sanitary_resource_partition_proof | 使用前限定实际有界来源，不把候选合同宣称为已取得。环境调控采用全部占用、闲置及预留分区实测受服务净分区m2*h和完整实际暖通生命周期/运行来源。卫生完整事件指从入口至出口的一次观察使用，actual_accessor_ID须匹配person_ID/原始shift_ID；员工班次人员h映射共同非处理卫生时间，非员工使用不同所有者。完整清洁指令覆盖一个实际划定的原始区域/任务，从动员到签署完成；专属作业时钟保留出行、准备、失败/部分及闲置资源。清洁环境来源包含实际资源物种及最终废水处理，排除已在别处计入的现场来源阶段。独立采集完整原生事件计数成员；通过直接资源加共同实际物理时钟份额构建每实际事件向量。；详细汇总/规则：calc_native；calc_events；calc_open；direct_all+common=full。 对 sanitation_open 独立观测实际一个设施预留时钟，覆盖连续常备/基础/维护和未完成使用阶段，即使零使用且无在岗班次仍保留。同单位原生 h 来源及实际服务净地面 m2 预留份额覆盖全部原受益方，包括闭店/空置/剩余区域。逐实物资源独立划分事件增量与设施容量阶段，事件计数来源排除常备资产/基础消耗。连续阶段永久保留于设施行；只有实际接纳的增量未完成阶段才迁移至完成事件。 | 原生单位; m2; h; m2*h; Item(s); 时间戳 | 每实际事件、预留/分区/时钟/使用者/任务转换及来源期末 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 实际完整支持来源、每所有者及不重叠资源阶段。 | 每参考流 | 实际合同/服务定义、原始资源/D/V和所有者时钟，不采用未定义支持集合。 |
| cp_pack | fulfil | carton, padding, tape, label | original_component_origin_and_custody | ledger_ID; record_ID; component_original_ID; row_ID; supplier_loading_gate; configuration; BOM; original_m0_kg; first_use_or_preuse_loss_G_kg; current_kg; source_ID; native_unit; native_B; native_D; native_V; wrapper_core_ID; owner_ID; original_request_reservation; reserved_original_kg; all_reserved_original_kg; state; waste_portion_ID; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at; source_ownership_level; unique_original_portion_ID; portion_G_before_owner_kg; portion_all_reserved_original_G_kg; portion_target_reserved_original_G_kg; complete_original_portion_owner_history; wrapper_core_fate_ID; wrapper_core_source_stage_exclusions | 供应方与零售方在使用前冻结每完整原件/卷来源及独立实测原关口千克；G为唯一部分首次使用或使用前损失的原状态千克，不是后来的湿态领用量。卷材保留组件原件ID及实测同原状态部分；状态变化要求独立实测的状态特定换算，否则不完整。定量原始首次使用预留是承诺给各原始请求的实测原组件千克；分母包含全部已承诺/未用预留部分且互斥。original_m0_kg为完整原始可用具名组件的原装载关口千克，卷芯/外包不计入该可用组件质量分母，但其完整制造/运入向量作为完整供货来源的具名内含阶段随该原始可用组件分配；卷芯/外包实际质量另采作实物去向。完整组件来源包含原卷芯/外包直到零售接收；其实际终端去向分别链接一次。检查每包裹全部实际添加及厂家样品/宣传品发生情况；组成未知/额外物品阻断此固定路线。；详细汇总/规则：calc_pack；原始来源守恒独立于当前保管平衡。 分别测量并保留目标归属之前 G_p、各互斥原所有者预留及 all_reserved_G_p=G_p；施加份额前证明 B/部分向量属于全来源、部分归属或已精确目标归属。按 calc_pack 与 early_component_native 执行固定互斥分支及卷芯/外包累计去向历史。 | kg（原始状态）; 原生单位; 时间戳 | 每原始接收、首次使用/使用前损失、分配/实物转换及期末 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 实际完整四种具名额外组件及原始载体。 | 每参考流 | 去皮经校准原始计量、供应BOM/原生D及V、预留和唯一部分历史。 |
| cp_waste | residuals | flour_residue, paper_residue, flour_residue_treated, flour_residue_open, paper_residue_treated, paper_residue_open | physical_carrier_and_treatment_source | ledger_ID; record_ID; waste_batch_ID; carrier_ID; original_portion_ID; original_owner_ID; request_ID; pool_ID; Q_version; composition; state; gross_kg; reusable_tare_kg; generated_kg; outgoing_D_kg; returned_kg; actual_return_portion_ID; receiver_R_kg; complete_U_original_kg; measured_state_change_kg; confirmed_missing_kg; observed_open_kg; observed_close_kg; line_ID; reservation_start; reservation_end; resource_stage_ID; native_B; native_D; native_V; direct_all_V; common_V; all_complete_U_kg; owner_share; migration_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; Q_freeze_at; late_event_at; collection_sack_original_ID; sack_portion_ID; sack_contamination_state; sack_current_kg; sack_to_carrier_ID; sack_fate_state; supplier_wrapper_core_portion_ID | 生成、每次发出/退回/入库、实际处理/状态/时钟转换及闭合时，称量每个具有闭合成员集合的实际干燥物理载体批次，扣除可复用容器皮重。独立匹配实际退回部分/状态、入库R及最终完全处理唯一原始处理前U。采集实际组成（含面粉水分）和废物处理方式；余额不能识别排放物种。共同收集前对共享载体各所有者部分在同一状态独立去皮称量；共同原包装按cp_pack固定实测首次使用预留归属。部分及入库前处理使用从授权到实际释放的专属实际物理线预留，包含取消/闲置/动员，不把积分留给后续建模。处理线区间所有者份额来自原始实测同状态预留载体千克，包含未用具名所有者。每个底层资源原生D及V独立于U采集；不得仅凭入库声明完成处理。；详细汇总/规则：calc_waste；calc_treatment；calc_open；有符号保管余额及原始/来源闭合。 对cp_early_component同一原始收集袋的实测部分，污染部分仅进入flour_residue，实际洁净部分仅进入paper_residue；预使用损失也按实际状态/实物去向记录。每原始袋/部分ID和当前独立实测同状态千克在库存、已使用保管、污染载体、洁净载体、退回、转移及最终处理间互斥；实际拆分才创建带原始父ID的独立实测子部分，不能假定相同质量比例。额外袋作为实际载体成员时其净当前千克包含在该批次D/R/U匹配物理质量中一次，不重复加袋废物卡；其制造/运入保持独立residue_sack来源，处理只覆盖后续实际去向。原销售袋与额外收集袋的原件ID/来源/污染状态始终不同；未污染袋不强行混入污染批。 | kg（分别声明的各状态）; h; 原生单位; 时间戳 | 生成；发出/退回/入库；处理/状态/时钟转换；闭合 | 覆盖完整实际声明报告期[reporting_period_start_utc, reporting_period_end_utc]内每原始活动、全部闲置/关闭/失败/预留时段；保留同原件更早来源和所有者历史，以及期后全部迟发退回/去向/修正。每原生D及V和B须匹配同native_source_period起止、配置、状态及成员；资产覆盖原始完整寿命。 | 全部实际原始残渣部分和处理/运输来源阶段，含无U资源。 | 每参考流 | 经校准皮重/质量/状态记录；保管链、完整U证据及独立来源D及V/时钟证据。 |
| cp_early_component | residuals | residue_sack | original_component_native_ledger | ledger_ID; record_ID; component_original_ID; actual_BOM; supplier_loading_gate; original_state; original_m0_kg; first_use_or_preuse_loss_G_kg; native_unit; native_B; native_D; native_V; source_ID; source_version; stage_ID; direct_owner_portion; target_reserved_G_kg; all_reserved_original_G_kg; actual_preparation_station_ID; actual_station_clock_start; actual_station_clock_end; station_native_D; station_native_V; treatment_line_clock_ID; actual_clock_occurrence; waste_portion_ID; owner_ID; request_ID; pool_ID; Q_version; reporting_period_start_utc; reporting_period_end_utc; native_source_period_start_utc; native_source_period_end_utc; late_event_at; source_ownership_level; unique_original_portion_ID; portion_G_before_owner_kg; portion_all_reserved_original_G_kg; portion_target_reserved_original_G_kg; complete_original_portion_owner_history; wrapper_core_fate_ID; wrapper_core_source_stage_exclusions | 在接收/消耗/损失/来源修正时独立采集每实际完整原纸袋来源/BOM及供应关口经校准原始可用千克、实际唯一首次使用/使用前损失部分和全部原始预留所有者。显式保留原卷芯/外包来源及实物去向。单独识别任何其他真实早期组件；冻结其同一原生算法并在完整前添加具名原子行。仅当实际存在时才分别取得实际专属准备工位和处理线时钟；授权时间戳或未来预订不是物理工位h。对实际后续纸袋载体去向读取与cp_waste相同原始ledger_ID/record_ID，不重复物理事件。详细汇总：early_component_native，再以原始目标分子仅除Q一次。 分别测量并保留目标归属之前 G_p、各互斥原所有者预留及 all_reserved_G_p=G_p；施加份额前证明 B/部分向量属于全来源、部分归属或已精确目标归属。按 calc_pack 与 early_component_native 执行固定互斥分支及卷芯/外包累计去向历史。 | 来源原生单位; kg（原始可用状态）; h（实际工作站／作业线）; 时间戳 | 每原始接收；首次使用/使用前损失；来源/所有者/状态/时钟修正；闭合 | 完整实际原始组件来源期间、报告期、此前原始所有者历史及每次迟发修正。 | 实际原始来源及每所有者；不宣称已取得供应方。 | 每参考流 | 原始经校准质量/BOM、独立同范围原生D及V、来源阶段排除、实际时钟发生证据及完整唯一部分/去向闭合。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_q | reference_service | Q = 冻结Q_version下具有实际私人非经营网上销售及客户门口验收的唯一最终有效准入配置 g 的原封袋数；reference_service = 1。发货接受、付款/所有权/风险事件分别保留。完全撤销移除原Q；仅价格调整不移除；拒收、自提点接收、未结案件、损失及内部转移不贡献Q。替换袋有自己的原件ID；仅修正记录不新增Q。Q=0保留全部实际池为不可归一。 | original_bag_ID; order_ID; request_ID; private_nonbusiness_purpose; website_channel; dispatch_at; door_POD_at; financial_event; case_close_evidence; S_F_T_O; pool_ID; Q_version; cp_orders | Q; reference_service | doves-terms, doves-delivery |
| calc_goods | original_flour | 逐独立采集原生来源s，在同原gate/单位/配置先恢复V_s = native_V_s * native_B_s / native_D_s再分所有权。native_B为目标所有权之前完整采用来源范围，除非明确证明为确切已属目标。全来源S/F所有权采用唯一原始完整袋计数和全所有者同来源原始计数分母；已属目标B仅跳过该同一层。A_original_flour = 唯一目标S/F原袋计数；W_target = 目标所有V_s仅求和一次。T同时转移来源所有计数和W；O保留悬置。每行分子仅除Q一次；实测填充/毛重为QA，不是计数或D。 | native_V; native_B; native_D; original_bag_ID; original_gate; lot_label; S_F_T_O; current_owner; pool_ID; Q_version; cp_goods; cp_orders | A_original_flour; W_target |  |
| calc_freight | inbound_closed, delivery_closed | 记录层级为逐原始根已构建向量，不是原始全期V。每实际物理资源阶段先按该资源原生单位独立实测全来源D、同实际阶段/配置/期间恢复full_resource_V = native_V * native_B / native_D。逐资源独立证明direct_all + remaining_common = full_resource_V。共同承运阶段root_stage_V = direct_root + remaining_common * root_reserved_m3_h / all_reserved_m3_h；实际直接载货t*km、空驶km和闲置/执行前h保持不同来源阶段。空驶/等待/预留阶段采用其原始授权预留几何/时钟，绝不使用后来装载份额。对不重叠资源阶段及唯一根ID仅求和一次。根内再以独立实际资源证据证明direct_content_all + remaining_root_common = root_V；content_V=direct_content + remaining_root_common*content_reserved_m3/all_content_reserved_m3。直接已归属原件向量不再乘原件份额；根共同阶段才用原件比例。root_equivalent_share=content_reserved_m3/all_content_reserved_m3，对每唯一根全部原件所有者合计为1。A_inbound_closed和A_delivery_closed分别为同一实际当前目标集合的已完成原始根等价份额之和；目标向量为同集合已构建content_V之和。实际唯一已完成原始根Count独立作QA，全部所有者根等价活动之和须等于它，不能每原件都复制整个根Count。不得再次以全根计数除这些根向量。运入目标已完成计数及向量采用同一当前S/F所有者集合，T计数/I同时转移、O悬置；inbound_open数量及向量也采用同一当前S/F集合，T同时转移、O悬置；接收后实际尝试保留不可变原始请求历史（含失败/转站F）。 同root、resource_stage_ID及同一原始reservation区间中，root_reserved_m3_h=sum_i reserved_m3_i*((reservation_end_i-reservation_start_i)/3600)；all_reserved_m3_h为同资源阶段全部互斥根/剩余所有者这个量之和，独立原几何/时钟记录覆盖完整外时钟。direct_all为原始资源逐直接所有者direct_resource_record_ID的native向量之和；remaining_common为独立记录remaining_common_V，不从不明物理流残差推断。direct_target/direct_root/direct_content为该直接记录按确切目标/根/原件ID过滤的和；direct_content_all为同根全部直接原件记录之和，remaining_root_common为独立记录remaining_root_common_V。逐底层物理资源observed_direct_resource_quantity+observed_common_resource_quantity=observed_full_resource_quantity须先闭合，向量对账不能代替物理计量。 | native_V; native_B; native_D; root_instruction_ID; child_leg_ID; original_authorization_ID; request_ID; original_bag_ID; S_F_T_O; reserved_m3; reservation_start; reservation_end; content_reserved_m3; all_content_reserved_m3; direct_content_V; remaining_root_common_V; stage_owner; completed_at; pool_ID; Q_version; cp_freight; cp_delivery; cp_orders; direct_all_V; remaining_common_V; direct_root_V; direct_content_all_V; direct_resource_record_ID; resource_owner_ID; observed_full_resource_quantity; observed_direct_resource_quantity; observed_common_resource_quantity; resource_native_unit | A_inbound_closed; A_delivery_closed; I_target; delivery_target_V |  |
| calc_native | web_instance, network, network_standby, conditioning | 逐原生服务，在目标所有权之前恢复full_V = native_V * native_B / native_D；独立实测D匹配确切来源期间/配置/状态/原生单位，并包含失败/闲置/预留成员。逐实际资源阶段证明direct_all + remaining_common = full_V；target_V = direct_target + remaining_common * target_driver / all_driver。驱动分别为服务器共同阶段实际同实例预留h；network流量实际字节；network_standby单独来源的实际物理端点预留h；环境调控实际受服务净分区m2*h。底层物理核阶段采用实际核数乘小时。已属目标B进入direct_target，不再次施加同一目标份额。A_row = 实际目标原生范围之和（实例h、network字节/1000000000 GB、network_standby端点h或m2*h），独立于环境向量。不得对直接阶段重复共享份额，也不得在目标所有向量构建后重复原生分母。 network_standby的A_network_standby=sum_i((endpoint_reserved_end_i-endpoint_reserved_start_i)/3600*owner_share_i)，一个物理端点外时钟仅划分一次，全部实际端点/所有者/状态包括空闲和失败；其原生D为该同端点配置/期间/状态的独立全来源预留h。network GB与network_standby h的来源物理阶段独立闭合；无字节时正非字节资源仍以h计，不成为零GB正向量。 变量别名：direct_all为独立记录direct_all_V，remaining_common为独立记录common_V；direct_target为相同原始资源记录按确切owner/request/pool/Q版本过滤的直接部分之和。event_reserved_physical_h等时间驱动由协议中同物理资源的原始start/end区间和原始预留所有者份额派生，不是独立虚构原始量；分母须保留同一区间全部所有者。 | native_V; native_B; native_D; direct_all_V; common_V; owner_ID; request_ID; target_driver; all_owner_driver; instance_start_end; physical_core_count; ingress_bytes; egress_bytes; endpoint_reserved_start; endpoint_reserved_end; surveyed_m2; interval_start; interval_end; reserved_owner_share; pool_ID; Q_version; cp_digital; cp_support; all_driver | A_web_instance; A_network; A_network_standby; A_conditioning; target_native_V |  |
| calc_events | payment, identity_check, sanitation, cleaning | 每原始已执行指令/使用/清洁作业有唯一原生事件定义及实际event_ID。A_row = 属于原始请求的实际原始已执行计数之和；失败/重试是实际不同事件ID，不是成功订单分数。逐来源资源先恢复实际原生V*B/D，证明direct_all+remaining_common=full，再构建event_V = direct_event + remaining_common * event_reserved_physical_h / all_reserved_physical_h。卫生共同资源使用实际使用者person_ID/原始shift_ID预留人员h，保留非员工所有者。原生全来源已完成事件计数D作为独立服务成员QA记录；逐事件已构建向量按原始所有者求和，不再除该计数D，也不再以事件时钟份额重加权。员工/环境共同时间包含实际取消/闲置时间及具名所有者。 identity_check的原生事件为实际provider_lookup_instruction_ID的一次姓名/地址核验查询，重试仅在新的实际执行查询ID时新增，未匹配/失败仍为执行；payment原生事件为实际payment_instruction_ID定义的支付操作，金融撤销/退款仅属于实际新支付指令。任何子事件/日志/更正都不额外复制其完整父来源。 变量别名：direct_all为独立记录direct_all_V，remaining_common为独立记录common_V；direct_target为相同原始资源记录按确切owner/request/pool/Q版本过滤的直接部分之和。event_reserved_physical_h等时间驱动由协议中同物理资源的原始start/end区间和原始预留所有者份额派生，不是独立虚构原始量；分母须保留同一区间全部所有者。 卫生事件向量仅含独立观测事件增量；完整常备/基础/维护设施容量仅归 calc_open 下的 sanitation_open，逐资源划分，不因 Count0 遗漏。 | native_V; native_B; native_D; direct_all_V; common_V; original_instruction_ID; event_ID; executed_state; resource_clock_ID; reservation_start_end; provider_lookup_instruction_ID; payment_instruction_ID; person_ID; original_shift_ID; actual_accessor_ID; sanitary_event_ID; cleaning_instruction_ID; interval_start; interval_end; owner_ID; target_driver; all_driver; pool_ID; Q_version; cp_digital; cp_support; all_owner_driver | A_payment; A_identity_check; A_sanitation; A_cleaning; event_target_V |  |
| calc_open | inbound_open, payment_open, identity_check_open, sanitation_open, cleaning_open, flour_residue_open, paper_residue_open, delivery_open | 每reservation_ID仅有一个原始实际物理供应方/车辆/处理线时钟，h_i=(end_i-start_i)/3600且A_open=sum_i h_i*owner_share_i。逐实际未闭合阶段资源按同范围实际原生D恢复full_V=native_V*native_B/native_D，D独立于已执行计数/处理U。证明direct_all+remaining_common=full再计算target_open_V=direct_target+remaining_common*target_reserved_h/all_reserved_h；原始定量所有者份额由cp_freight体积预留、cp_digital配置供应方预留、cp_support原始任务/员工预留或cp_waste同状态预留kg定义。不得对已属目标直接B再次施加目标份额。执行/完成之前即使Count=U=0也纳入实际早期消耗品、动员、待机及失败资源。完成时把确切原始阶段/部分ID迁入完整来源，以有符号旧Q修正撤回旧活动部分数量/向量，保留不可变历史及每实际资源一次。完整来源接纳迁入旧阶段，不得同时声称排除这些阶段。 对本规则适用的每行r，A_r为上述A_open在该行确切原始阶段/请求/池内的别名，不能把同一个总A_open复制到多行；全部不重叠行范围/原始物理clock_ID闭合。运入open采用与运入closed相同当前S/F原件集合及上述根内所有者资源层，T同时转移数量/向量、O悬置；原件直接向量不再乘原件份额。 实际早期组件在处理/准备物理时钟尚不存在时走独立early_component_native，不进入零h向量；真正实际发生的专属准备工位以自身一个物理clock_ID、实测h及独立同范围原生D/V另作为准备阶段，与实际处理线clock_ID/h逐阶段不重叠，且各自所有者预留分母完整。 仅对 sanitation_open，A_sanitation_open=sum 实际设施区间 h*sanitary_served_net_m2_target/sanitary_served_net_m2_all；独立原生 D/B/V 使用相同实物设施/配置/状态/h 来源。连续卫生容量固定采用这个原服务面积驱动，不以员工班次推定；空置/闭店/剩余受益方全部保留。逐实际实物资源先证明 event_increment_all+capacity_all=full，再构建向量。连续来源含常备卫生设施/基础公用资源/维护，按确切阶段 ID 排除已完成使用增量、建筑主体、清洁/环境控制及另计本地电力。使用 Count0 时正容量仍保留此处。只迁移实际匹配未完成增量阶段，常备容量永不迁移给未来使用 Count。 | native_V; native_B; native_D; reservation_start; reservation_end; reservation_start_end; interval_start; interval_end; line_ID; resource_stage_ID; stage_owner; owner_share; target_driver; all_owner_driver; all_driver; migration_version; pool_ID; Q_version; cp_freight; cp_delivery; cp_digital; cp_support; cp_waste; cp_early_component; direct_all_V; common_V; remaining_common_V | A_inbound_open; A_payment_open; A_identity_check_open; A_sanitation_open; A_cleaning_open; A_flour_residue_open; A_paper_residue_open; A_delivery_open; target_open_V; signed_migration |  |
| calc_energy | electricity | net_kWh=同仪表无复位分段(end_kWh-start_kWh+signed_true_minus_indicated_kWh)之和，仅扣已证包含分表一次；net_MJ=3.6*net_kWh。独立实测direct_all_MJ+common_MJ=net_MJ；E_target=direct_target_MJ+common_MJ*target_reserved_net_floor_m2_h/all_reserved_net_floor_m2_h。总表及不重叠来源对账；凭确切阶段证据排除来源已包含阶段，不二次转换kWh为MJ，也不额外复位修正。A_electricity=E_target。 | start_kWh; end_kWh; signed_true_minus_indicated_kWh; reset_replacement_endpoints; included_submeter_ID; direct_all_MJ; common_MJ; reserved_net_floor_m2_h; all_reserved_net_floor_m2_h; owner_ID; pool_ID; Q_version; cp_energy | A_electricity |  |
| calc_assets | building, rack, computer, scale, printer, trolley, logger, vessel | 逐实际实例a先固定B_ownership_role。完整实例分支：native_B为最终所有者寿命分配之前的完整原实例采用范围，按独立同范围原生D恢复完整生命周期V_a=native_V_a*native_B_a/native_D_a；来源/供应方层与最终目标所有者e/L层明确不同。不重叠实际制造/安装/维修/校准/参考/运输/终端阶段仅计一次，排除运行。建筑/层板按确切实测净几何/层集合计算e_a=sum_i actual_area_ai*h_i*owner_share_ai；computer、scale、printer用各自原始互斥预留秒/同物理区间秒；trolley用原始互斥包裹占用或空置预留m3/可用车内m3；logger用原始所有者预留受服务净分区m2/全部受服务净分区m2；vessel用原始残渣互斥占用或空置预留m3/可用容器m3。所有物理设备仅以这些无量纲份额计算e_a=sum_i h_i*owner_share_ai。每原始外时钟、几何/容积及全部闲置/剩余所有者独立闭合，不能凭成功Q分摊。f_a=e_a/L_a，L_a为独立举证完整预期寿命，采用同一单位及原始几何/时钟；完整实例分支owned_V_a=f_a*V_a，仅做最终目标寿命份额一次。已属目标分支：仅当native_B有独立原生范围证据且已是确切最终owner_ID/pool_ID/Q_version的完整生命周期份额（全部同阶段范围、物理f和完整实例来源/全部所有者对账）时，owned_V_a=native_V_a*native_B_a/native_D_a直接采用，不再乘f_a或同一目标份额；缺少该证明不得宣称直接分支。物理活动仍按独立实测e/L给出A_row=sum_a f_a*1完整物品，并与该已采用目标原生范围/完整实例范围比例独立核对。环境V_row=sum_a owned_V_a，完整实例分支即逐实例sum f_a*V_a；不采用一个代表来源。所有历史所有者/期间份额合计<=1且预期L>=累计实际E。实际退役以完整实际E替代预期L，并有符号重算全部原所有者/池/Q历史（包括已属目标分支的原采用范围）；实际维修/终端仍在同一完整生命周期来源，不另加制造份额或倾倒给退役所有者。寿命/来源/所有者/分母未知阻断完成。 | native_V; native_B; native_D; B_ownership_role; full_instance_native_extent; adopted_target_native_extent_proof; asset_ID; row_ID; physical_device_clock_ID; interval_start; interval_end; actual_area_m2; geometry_level_ID; reserved_seconds_by_owner; interval_duration_seconds; device_owner_denominator_seconds; served_net_zone_m2_by_owner; all_served_net_zone_m2; original_parcel_reserved_m3_by_owner; trolley_usable_m3; original_residue_reserved_m3_by_owner; vessel_usable_m3; expected_L; cumulative_actual_E; owner_ID; pool_ID; Q_version; cp_assets | A_building; A_rack; A_computer; A_scale; A_printer; A_trolley; A_logger; A_vessel; asset_V |  |
| calc_pack | carton, padding, tape, label | 在原供应方装载关口冻结完整组件来源V_s=native_V_s*native_B_s/native_D_s，含原卷芯/外包制造/运入。每唯一同原始状态首次使用或使用前损失部分G，portion_V=V_s*G_kg/original_m0_kg；目标所有部分驱动为预留给目标请求的实测原kg/全部互斥预留原kg；确切已属目标G跳过同一所有者份额。A_row=实际目标原状态G千克之和，不是最终废物千克。原始来源守恒original_m0=唯一互斥当前原状态部分之和，状态含持有/已用/损失/转移；不得从当前湿库存余额推断份额。未完成组件在成品包裹存在前即保留组件原生V/B/D及原始授权；不除以已完成包裹计数。实物原卷芯/外包及失败未用组件分别保留实际去向/血缘一次。 对每个唯一原始可用组件/部分，在原始 m0 千克基准仅一次恢复完整原来源 V_s=native_V*native_B/native_D；除有独立证据的精确已归属范围外，B 位于部分及目标归属层之前。G_p 是一个唯一整件首次使用/使用前损失部分在任何共享归属划分之前独立实测的原状态千克。portion_V_p=V_s*G_p/m0 仅施加一次原部分份额。真实共享部分须在使用/损失之前冻结全部原所有者实测原始预留千克，包括互斥未用/剩余预留，并满足 all_reserved_G_p=G_p；share_p,target=reserved_G_p,target/all_reserved_G_p。A_target=sum_p G_p*share_p,target，V_target=sum_p portion_V_p*share_p,target；实物专属或已经归属目标的部分以证据确定份额为 1，绝不再施加归属比。若原生 B 已是该确切已消耗目标部分，则直接采用还原目标向量，独立核对其物理 G/母 m0 份额，跳过已经施加的部分及归属层；该分支与完整来源分配互斥。独立使 original_m0 在全部唯一持有/已用/损失/转移原状态部分、所有者及版本间守恒；当前湿千克与余额不定义 G 或 m0。原卷芯/外包制造及运入仅一次包含于完整来源，不进入可用 m0；独立观测其实物终端去向，按原完整组件累计各所有者 G/m0 历史分配该去向一次，不仅归最后用户。实际数量、原来源 B/D/V 和确切阶段/部分成员仍强制。不二次除 Q、不再乘后来组成/去向份额、不虚构实物时钟。 | native_V; native_B; native_D; component_original_ID; original_m0_kg; first_use_or_preuse_loss_G_kg; reserved_original_kg; all_reserved_original_kg; state; owner_ID; pool_ID; Q_version; cp_pack | A_carton; A_padding; A_tape; A_label; pack_V |  |
| calc_waste | flour_residue, paper_residue | 逐闭合成员物理批次net_kg=gross_kg-reusable_tare_kg；A_waste=按独立称量同状态唯一所有者部分归属的实际发出D千克。实际退回载体千克、R和U为独立量，须匹配实际部分ID/状态；不得假定退回比例不变。Predicted_close=observed_open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing；residual=observed_close-predicted_close，正值为未解释盈余、负值为未解释亏损。两者均须调查；不得从余额创建物种排放或转移。载体所有权与原W/I/请求责任为不同守恒层；内含面粉/纸不得再次计作其他载体或基本释放。 sack_original_ID/portion_ID在同一版本仅有一个实际当前载体/库存状态；污染额外袋实测部分只入flour_residue、洁净额外袋实测部分只入paper_residue。其实际当前净千克是相应载体净质量的组成成员，不再叠加一次；原始G千克来源与当前载体千克/状态仍为不同账本。 余额公式别名逐一对应原始量：physical_returns=returned_kg；dispatched=outgoing_D_kg；independently_measured_same_retained_portion_state_change=measured_state_change_kg；confirmed_missing=confirmed_missing_kg；generated=generated_kg；observed_open/observed_close=observed_open_kg/observed_close_kg。每个别名只读取同carrier/portion/state/period原始记录一次。 | gross_kg; reusable_tare_kg; generated_kg; outgoing_D_kg; returned_kg; actual_return_portion_ID; receiver_R_kg; complete_U_original_kg; measured_state_change_kg; confirmed_missing_kg; observed_open_kg; observed_close_kg; original_portion_ID; original_owner_ID; state; pool_ID; Q_version; cp_waste; collection_sack_original_ID; sack_portion_ID; sack_contamination_state; sack_current_kg; sack_to_carrier_ID | A_flour_residue; A_paper_residue; signed_residual |  |
| calc_treatment | flour_residue_treated, paper_residue_treated | 使用独立匹配且最终完全处理的唯一原始处理前U千克，不用发出D或入库R；A_treated=实际目标U千克之和。逐实际完整处理资源来源按其独立实测原生范围恢复full_V=native_V*native_B/native_D，再证明direct_all+remaining_common=full并计算target_treatment_V=direct_target+remaining_common*target_complete_U_kg/all_complete_U_kg。同来源同状态全完整U分母包含全部所有者。没有完整U时通过calc_open保留全部实际部分/非处理/消耗品/运输来源；不得推断零资源。完成时按calc_open迁移实际阶段，撤回旧活动数量/向量并保留每原始资源一次。实际退回未处理部分不新增报废或W/I。仅当确切来源范围证实包含时，处理服务才包含其实际收运/终端阶段；否则接收后载体移动保留在delivery来源，绝不两边重复。 变量别名：direct_all为独立记录direct_all_V，remaining_common为独立记录common_V；direct_target为相同原始资源记录按确切owner/request/pool/Q版本过滤的直接部分之和。event_reserved_physical_h等时间驱动由协议中同物理资源的原始start/end区间和原始预留所有者份额派生，不是独立虚构原始量；分母须保留同一区间全部所有者。 | native_V; native_B; native_D; direct_all_V; common_V; complete_U_original_kg; all_complete_U_kg; original_portion_ID; original_owner_ID; state; pool_ID; Q_version; cp_waste | A_flour_residue_treated; A_paper_residue_treated; treatment_V |  |
| early_component_native | residue_sack | 在每实际原始组件关口冻结同单位/状态/配置/期间独立实际原生V及D和B，加原始可用组件m0千克及唯一同原始状态首次使用/使用前损失G千克。对具名纸袋恢复原始来源V_s=V*B/D，再计算component_V=V_s*G/m0；仅原始组件剩余共同来源按实际原始预留G千克/全部互斥预留原始G千克分配，确切已属所有者直接部分保持直接。A_residue_sack=目标原状态G千克之和。它是独立产品输入，无论U=0或准备/处理线h=0；不除以已完成U、服务计数或虚构h。其制造/运入/卷芯/外包来源阶段永久排除在完整/未闭合处理服务V之外，并独立证明资源阶段闭合；处理仅包含其实际后续物理载体去向一次。对真实物理准备时钟之前实际消耗的其他早期组件，采用这个确切原生组件算法并在数据集完整前加入逐一识别的原子原生单位卡/BOM/来源/部分/去向；不得用泛组件、未来完成或零替代。真实实际专属准备工位可另以实际自身来源/原生D/V贡献独立计量物理工位h，与处理线h不重叠；没有该时钟绝不能隐藏实际材料。 该额外收集袋的实际洁净/污染部分分别按cp_waste进入paper_residue/flour_residue或实际退回/保管/转移状态；以独立实测实际部分ID/状态/当前质量闭合，不把额外袋称为原销售袋，不使同一部分同时留在两载体。 对每个唯一原始可用组件/部分，在原始 m0 千克基准仅一次恢复完整原来源 V_s=native_V*native_B/native_D；除有独立证据的精确已归属范围外，B 位于部分及目标归属层之前。G_p 是一个唯一整件首次使用/使用前损失部分在任何共享归属划分之前独立实测的原状态千克。portion_V_p=V_s*G_p/m0 仅施加一次原部分份额。真实共享部分须在使用/损失之前冻结全部原所有者实测原始预留千克，包括互斥未用/剩余预留，并满足 all_reserved_G_p=G_p；share_p,target=reserved_G_p,target/all_reserved_G_p。A_target=sum_p G_p*share_p,target，V_target=sum_p portion_V_p*share_p,target；实物专属或已经归属目标的部分以证据确定份额为 1，绝不再施加归属比。若原生 B 已是该确切已消耗目标部分，则直接采用还原目标向量，独立核对其物理 G/母 m0 份额，跳过已经施加的部分及归属层；该分支与完整来源分配互斥。独立使 original_m0 在全部唯一持有/已用/损失/转移原状态部分、所有者及版本间守恒；当前湿千克与余额不定义 G 或 m0。原卷芯/外包制造及运入仅一次包含于完整来源，不进入可用 m0；独立观测其实物终端去向，按原完整组件累计各所有者 G/m0 历史分配该去向一次，不仅归最后用户。实际数量、原来源 B/D/V 和确切阶段/部分成员仍强制。不二次除 Q、不再乘后来组成/去向份额、不虚构实物时钟。 | native_V; native_B; native_D; component_original_ID; original_m0_kg; first_use_or_preuse_loss_G_kg; direct_owner_portion; target_reserved_G_kg; all_reserved_original_G_kg; owner_ID; request_ID; pool_ID; Q_version; cp_early_component; cp_waste; cp_pack | A_residue_sack; early_component_V |  |
| calc_normalize | 所有清单行 | 每非参考行q_row=A_row/Q，单位采用该卡原生单位、每参考流，使用独立采集分子及原始池/Q版本；仅除一次。环境目标向量另以同一Q仅除一次，与物理活动分开。不再乘另一个去向、组成或同一所有权份额。Q=0保留全部活动及来源历史为不可归一。 对每个带上游来源的Product输入，V_target_row是该行前述来源/所有者算法输出的确切目标向量别名，与A_row绑定同row_ID、source_ID/version、stage范围、原件所有者/池/Q版本；两者为同一来源责任的两种表示，绝非可叠加的两笔负荷。A_row>0时row_factor=V_target_row/A_row，单位为每该卡原生单位的向量；下游仅计算row_factor*(A_row/Q)=V_target_row/Q一次，不能再另加V_target_row/Q，也不再次施加nativeD、所有者份额、组成或去向比例。可选择直接载入该行V_target_row/Q时必须省略同一来源的因子乘交换量路径；来源阶段登记证明两路径互斥而资源守恒。A_row=0且V_target_row>0时不得设零因子或丢弃向量，必须使用early_component_native所规定真实独立原生组件卡/实际其他非零原生活动卡，或保持数据集不完整；不能虚构h、Count或完成U。A_row及V都经证据为零时记录已证不存在且不求0/0；A>0但V未知也不完整。废物载体物理输出不额外携带已在W/I或处理服务来源上计入的同一来源向量。 | A_original_flour; A_inbound_closed; A_inbound_open; A_web_instance; A_network; A_network_standby; A_payment; A_payment_open; A_identity_check; A_identity_check_open; A_electricity; A_building; A_rack; A_computer; A_scale; A_printer; A_trolley; A_logger; A_vessel; A_conditioning; A_sanitation; A_sanitation_open; A_cleaning; A_cleaning_open; A_carton; A_padding; A_tape; A_label; A_residue_sack; A_flour_residue_treated; A_flour_residue_open; A_paper_residue_treated; A_paper_residue_open; A_flour_residue; A_paper_residue; A_delivery_closed; A_delivery_open; Q; cp_orders; V_target_row | q_row; row_factor; single_source_downstream_vector |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_cases | reference_service | 冻结实际政策/版本及批次标签接纳；商品说明警示配方/包装规格可能变化。收单并核卡/库存后付款；发货才合同接受；所有权要求交付及全额收款；风险可能在首次交付尝试转移。任何单一条件均不确立有效到门Q。实际从交付起24h的损坏/故障通知与全部权利/案件闭合分别保留；拆封退回限制、尽快联系问题及可能据证退款/替换为来源陈述，不是法律结论或固定通用到期。通过实际约束条款/权威案件证据解决冲突；未解决案件保持O。 | 实际原始条款、标签及案件决定。 |
| quality_sources | 所有清单行 | 每卡须有实际物理身份/状态、方向/类型/属性/单位、来源原生D及V、范围阶段登记及所有者闭合。原生完整服务仅在所规定真实有界合同、原始资源计量及完整内含公用工程/设备/维护/运输/去向证据下可保持完整；未来合格供应方不是已取得证据。实际来源无法提供时，数据集保持不完整，直到按这些固定算法取得等效完整直接一手资源证据；不得使用货币代理、不透明集合或后续分配选择。 | 实际供应方/服务商资源账本及独立实测来源分母。 |
| quality_metrology | 所有清单行 | 全部时钟、仪表、秤、几何、字节、来源范围及组成须在所列事件具有实际仪器/方法、校准溯源、不确定性、覆盖及缺口调查。仅有确切包含证据时，校准/参考设备、证书、计时及实际来源能源状态/所有权才能包含在父阶段内；修正资源V替换内含阶段，并通过原始实测原生D及旧所有者/Q后代传播。D仅在独立实际范围修正时变化。记录仪仅作背景：实际间隔/滞后/空间覆盖及缺口不能通过插值/平均确立连续商品合规或来源限值。 | 仪器登记、合格方法、校准来源/状态及有符号修正。 |
| quality_absence | 所有清单行 | 在每实际相关区域/供应方/期间（含共享/房东/临时/待机/闭门条件）记录每路线资源发生或已证不存在。未知为不完整。额外配方、包装、营销样品/宣传品、现场设备或未包含材料/释放须逐一识别，并通过规范双语原子卡/方法修订加入，数据包才可声称符合本路线。不得无记录截断或置零。 | 全期间范围/发生登记、包裹检查及来源阶段对账。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_method | 所有清单行 | 符合性要求匹配实际狭窄商品/渠道/到门关口、独立最终Q、全部实际资源及唯一原始来源、原生D/V、直接/共同闭合及寿命/来源/保管对账且无未解决余额。Schema、指纹、有限计量检查及翻译对齐不确立科学、现场、流身份或发布批准。所有未解决实际身份须绑定、适用性须独立审核后才可获准下游使用。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 包含商品来源的网上客户到门零售前景数据集。 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅在适用性审核后用于实际匹配具名商品/配方/包装/渠道/gate且来源完整已核的情况。 |
| excluded_use | 整个leaf覆盖；与增量零售直接比较；自提、批发、其他面粉或客户烹调；由结构检查宣称方法/流批准。 成功留存商品及运输包装交付后的普通客户使用/弃置在边界外；零售方负责的退回/拒收/召回/处理及既有迟发案件来源责任仍纳入。 |
| required_metadata | SKU; lot_label; actual_policy_version; provider_contract_scope; source_stage_register; source_native_D_and_V; original_owner_history; pool_ID; Q_version; merchandise_inclusive |
| required_quality_disclosure | 未解决流UUID、现场/来源/寿命/案件条件、校准/缺口、来源所有权及实际不确定性；公开目录不是现场证据。 |
| update_trigger | 批次/配方/包装、实际路线/系统/供应方/来源/D/V/寿命、退回/案件、所有权或Q修正；替换旧后代并正常重生成。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-retail | official_guidance | United Nations, CPC Version 3.0: https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62329 ; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | leaf包含谷物碾磨组231；父组为新货远程接单及客户门口配送；仅支持狭窄适用性。 |
| doves-flour | handbook | Doves Farm, Organic Plain White Flour 1kg, https://www.dovesfarm.co.uk/products/organic-plain-white-flour-1kg ; HTTP 快照 2026-11-23. | 具名商品/配方/标称纸包装及存储背景；不是实测质量/LCI或批次/现场证据。 |
| doves-terms | handbook | Doves Farm, Terms & Conditions, https://www.dovesfarm.co.uk/terms-conditions ; HTTP 快照 2026-11-23. | 订单接受/付款/所有权/风险、身份核验、营销样品及不同实际投诉/退回案件证据；不是现行法律批准。 |
| doves-delivery | handbook | Doves Farm, Delivery, https://www.dovesfarm.co.uk/delivery ; HTTP 快照 2026-11-23. | 英国网上路线、DPD一次交付尝试后转自提点；标称费率/时间不是运输/质量/LCI因子。 |
