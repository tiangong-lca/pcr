---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-coffee-tea-and-spices
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 英式早餐红茶原袋泡盒英国私人快递到门互联网零售

## 1. 范围与适用性

本候选方法覆盖原厂密封全新干态无调味100%红茶英式早餐风格袋泡茶零售盒，一次性私人非经营英国快递住宅到门互联网零售且含商品，适用受支持的b_route及class_scope规则。品牌零售商SKU、实际茶种品种产地混配制造氧化证据、袋数净量、滤袋线签及盒膜BOM定义g，不设Twinings/EB0324-100/80袋/200g门槛。100%红茶是类别原料声明，不是实测质量混配比例或环境因子，须自身供应来源配方及实量。完整原盒一参考非袋数，b_inclusive下tea_supplied内成功失败制造原包W和实际全模式I一次完整纳入。须实际快递供方合同原生阶段模式及指定本人门口验收，不默认广告承运时效。排除安全放置邻居自提国际订阅混礼散茶冲泡，实际订单退货条款事前采集。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-coffee-tea-and-spices |
| classification_refs | CPC 3.0 62327 — 咖啡、茶和香辛料的邮购或互联网零售服务；宽于本商品/渠道子集。 |
| covered_products | 原厂密封全新干态无调味100%红茶英式早餐风格袋泡茶零售盒，一次性私人非经营英国快递住宅到门互联网零售且含商品；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他茶原料调味草本散茶熟饮咖啡香辛料；混礼订阅企业贸易批发转售自提安全放置邻居国际；b_inclusive的顾客冲泡使用弃置 |
| representative_product | Twinings English Breakfast 80 袋红茶，SKU EB0324-100，标称净含量 200 g，100% 红茶；须采实际批次及封口。；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 网站要约/确认/支付；原盒供应；存储；额外运输对象；英国快递包裹门口验收；关联拒收/退回/最终去向。 |
| market_state | 干态原厂密封新零售盒；范围内不冲泡或开封/重包装茶叶。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一盒原厂密封英式早餐红茶袋泡盒的到门零售服务 |
| How much | 一次最终有效逐盒零售服务。 |
| How well | 指定 SKU/批次/封口、私人订单全额付款及实际收件人门口验收，按 cp_events 关闭已知撤销/去向案件。 |
| How long or cycle | 一个原订单/逐盒生命周期至实际最终处置；未解决/迟到事件重新打开原历史。广告配送时长不是合规限值。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一盒原厂密封英式早餐红茶袋泡盒的到门零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | SKU; lot; factory_seal; nominal_pack; actual_original_mass; private_purpose; website_channel; order_policy_version; policy_conflict_resolution; signed_door_acceptance; payment_state; source_owner; source_stage_version; fulfilment_period; return_fate_closure; Q |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考量为一次最终有效服务，不是 200 g 或一个毛订单。cp_events 独立确定 Q。 |
| m_normalize | 所有清单行 |  |  | 全部行按每参考流计量；calc_normalize 将各实际归属分子仅除 Q 一次，并保留分子单位。中间数量不得固定为最终服务 1。 |
| m_mass | discarded_tea; shipping_residual; complete_treatment | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 独立称量所声明实际载体或处理前份额状态并另记皮重；不得采用标称茶叶净含量、运价或 D=R=U 假定。 |
| m_ac | local_ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 使用点电力，交流电能：1 kWh=3.6 MJ，在实际归属之后仅换算一次；原生供应方电压/地域/组合须采集后才能核实。 |
| m_native_web_compute | web_compute | 核心时长 | core*h | 仅对 web_compute，核心时长 表示本卡确切描述的配置/状态及关联协议下实物 core*h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。各区间 h 仅乘一次有证据的预留物理核心数；虚拟核心须映射实物核心。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_network_link | network_link | 时长 | h | 仅对 network_link，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_payment_reserved | payment_reserved | 时长 | h | 仅对 payment_reserved，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_supply_open | supply_open | 时长 | h | 仅对 supply_open，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_climate_service | climate_service | 面积时长 | m2*h | 仅对 climate_service，面积时长 表示本卡确切描述的配置/状态及关联协议下实物 m2*h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。各区间 h 仅乘一次实测实际净服务/预留 m2，记录几何及全归属方份额。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_hygiene_service | hygiene_service | 班组时长 | h | 仅对 hygiene_service，班组时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_sanitary_service | sanitary_service | 时长 | h | 仅对 sanitary_service，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_packing_open | packing_open | 时长 | h | 仅对 packing_open，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_parcel_conveyance | parcel_conveyance | 时长 | h | 仅对 parcel_conveyance，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_waste_conveyance | waste_conveyance | 时长 | h | 仅对 waste_conveyance，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |
| m_native_partial_treatment | partial_treatment | 时长 | h | 仅对 partial_treatment，时长 表示本卡确切描述的配置/状态及关联协议下实物 h 活动量，不是官方属性绑定。采集相同活动基准下独立原生 D/B/V；时长由互斥同步起止秒除以 3600，保留原始全受益方预留及实际空闲/失败/部分阶段。本卡明确定义的一个实际端点、班组、设施、设备、专属处理线或运载工具时钟，在固定归属份额之前为一个 h；不得由完成计数、kg、距离或金额任意换算。执行既有逐卡来源、驱动及计算规则；实际活动最后仅除 Q 一次。缺失或零产出时的正资源保留为不完整，不编造活动。绑定前须取得匹配本确切角色/单位的官方属性、单位组及流证据。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已消耗网站/请求及原商品采购授权；纳入新完整密封盒 W/I 至零售收货点。 |
| starting_condition_role | 纳入商品背景的互联网零售服务，原来源及实物保管分别记账。 |
| product_classification_scope | CPC 3.0 62327 的严格红茶子集，符合上位组 623 新货到顾客门口路线。 |
| recursive_input_rule | 同类购入零售服务须追溯实际互斥上游来源，否则披露未解决递归；不得递归复制同一原 W/I 或阶段。 |
| upstream_dataset_requirement | 按 b_native 与 calc_native 取得实际原生来源分母、环境向量、资源/组件身份及明确完整阶段归属。 |
| disclosure | 披露所含成功与失败商品、所排顾客使用/弃置、实际供应方/场址/渠道、全部未绑定身份/开放资源及政策冲突。 |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| b_route | 准入任何有证据厂家零售商袋数装量g的全新原厂密封干态无调味100%红茶英式早餐风格袋泡盒，一次性私人非经营互联网订单以实际英国快递到指定私人顾客门口。不设Twinings/EB0324-100/80袋/200g/品牌网站门槛。核验供应实际茶身份产地混配加工放行、现行批次封口标签及完整袋滤材线签盒膜油墨胶包装BOM、自身原生来源原实量，标称数量装量宣传不作实测质量环境因子。明确保留b_inclusive含商品W/I及全部储存数字支付包装运输逆向去向，不套增量成功W排除。实际快递完整有界原生单位阶段模式尝试及法律接受退货条款版本起点截止事前固定，价格广告承运天数不证明活动限值。排除贸易企业批发即使自用转售采购订阅混礼散调味草本熟饮咖啡香料自提安全放置邻居国际，实际失败替代保留资源不进指定门口Q也不按零。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | twinings-product; twinings-shipping; un-623; un-62327 |
| class_scope | 本类别门槛适用于全部清单行：可复用类别：原厂密封全新干态无调味100%红茶英式早餐风格袋泡茶零售盒，一次性私人非经营英国快递住宅到门互联网零售且含商品。品牌零售商SKU、实际茶种品种产地混配制造氧化证据、袋数净量、滤袋线签及盒膜BOM定义g，不设Twinings/EB0324-100/80袋/200g门槛。100%红茶是类别原料声明，不是实测质量混配比例或环境因子，须自身供应来源配方及实量。完整原盒一参考非袋数，b_inclusive下tea_supplied内成功失败制造原包W和实际全模式I一次完整纳入。须实际快递供方合同原生阶段模式及指定本人门口验收，不默认广告承运时效。排除安全放置邻居自提国际订阅混礼散茶冲泡，实际订单退货条款事前采集。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-623; un-62327; twinings-product; twinings-terms; twinings-shipping; twinings-refund; twinings-faq |
| b_gates | 服务自已消耗的零售网站/请求资源及原商品采购授权开始，不仅从订单接受开始。分别保留要约、供应方订单确认/所确认发货、支付授权/扣款、商品收货、分配、包装、每次发运/尝试、实际到门验收/拒收、退运/收回、退款及最终处置各 关口。正式条款规定订单确认形成合同，且仅涉及其确认发运商品；订单收到通知不能自动作为该证据。以最终有效验收以及全部关联退货、失败商品、包装和合同资源去向均具可追溯归属为结束。未定去向保留为开放归属池。 | twinings-terms |
| b_inclusive | 这是明确纳入商品背景的零售系统。对当前来源归属于目标池的每个原盒，在 tea_supplied 内以独立阶段组件一次纳入制造/原初包装 W 和实际全运输方式原始运入 I 至首次零售收货点。成功商品不排除。零售商额外运输对象来源/制备、存储、数字/支付、本地场地、送退货和残余处理为另行互斥阶段。排除已验收交付后顾客对保留成功商品的冲泡/使用及普通商品、运输包装弃置；零售商控制的回收仍须纳入。不得直接与排除成功 W/I 的增量服务比较。 |  |
| b_native | 每个完整对象/服务仅在实际有界原生来源得到记录后才可采用：source_ID/版本、真实供应方/配置/状态/期间、独立原生分母 D_native 与环境分子 V_native、目标归属之前采用的范围 B_native（a_source 明确证明已经归属的直接范围除外）、资源/阶段成员与排除项、公用资源/资产/维修/运输/去向及计量。仅一次还原 V_full=V_native*B_native/D_native。列出每项实际底层资源、身份/单位/原始数量/原生来源、归属层，以及真正环境释放的接收介质。费用、笼统供应方声明或可能资源清单不足。本 PCR 不声称已取得供应方、合同或完整来源；来源不闭合使数据集不完整，不得记零。 |  |
| b_assets | 纳入全部实际必要建筑、货架、工作台、搬运、零售商工作站、称重/校准/计时及收集容器实例。销售库存不得悄然成为运营资产：本子集要求运营资产独立采购；否则须先完成另行审查的原库存谱系才可适用。按确切组件/阶段 ID 划分建筑主体/固定装修、环境控制机组、卫生设施组件、另列设备及供应方已含资产。校准标准/仪器、人员、能源、运输及试样去向须证明已包含于实名原生父阶段，或在其来源内明确构建；证书/时钟并非无负荷。 |  |
| b_conditions | 清查实际网站/软件/电子邮件、支付、网络、仓储、电力、环境控制/燃烧/制冷剂、清洁、卫生设施、维护、包装、称重、运输及残余阶段。条件行仅在有覆盖其物理范围的完整期间/场址/房东/共享/临时/待机及闭店时段签字证据时方可不适用。身份、供应方、数量或去向未知即不完整。超出所定义干态密封商品路线的湿法开启/处理或未包容释放，须修订并设置明确物种/介质/计量卡，不得记作笼统零排放。不得编造合规阈值或把标称质量当实测。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| order | 网站、通信与支付 | required | 实际资源及来源阶段闭合；条件不存在须有 b_conditions 证据。 | foreground | 每参考流 |
| supply | 原商品供应 | required | 实际资源及来源阶段闭合；条件不存在须有 b_conditions 证据。 | foreground | 每参考流 |
| site | 存储、履约场地与设备 | required | 实际资源及来源阶段闭合；条件不存在须有 b_conditions 证据。 | foreground | 每参考流 |
| packing | 额外运输箱制备 | required | 实际资源及来源阶段闭合；条件不存在须有 b_conditions 证据。 | foreground | 每参考流 |
| delivery | 到门配送、拒收与实物退回 | required | 实际资源及来源阶段闭合；条件不存在须有 b_conditions 证据。 | foreground | 每参考流 |
| recovery | 实物残余物保管与处理 | required | 实际资源及来源阶段闭合；条件不存在须有 b_conditions 证据。 | foreground | 每参考流 |

### 过程：网站、通信与支付（`order`）

#### 输入

##### 产品流

###### 网站托管预留物理核心小时服务（`web_compute`）

一个实际托管配置，包括商店前端、订单数据库、零售商电子邮件应用执行及预留空闲容量。原生来源涵盖其自身数据中心资产、公用资源、维护与终端去向；排除另列的外部接入链路和零售商本地设备。

- 选定流：网站托管预留物理核心小时服务
- 流属性/单位：核心时长 / core*h
- 数量规则：H_compute / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_order`
- 来源：

###### 互联网接入端口预留小时服务（`network_link`）

一个实际合同接入端点配置，以实测开通带宽份额分配；包括零售商与供应方通信以及原生来源中的实际上游网络阶段。纳入真实预留无流量时段，不能仅按字节数抹去待机。顾客自有终端及顾客上网活动在本零售服务范围外。

- 选定流：互联网接入端口预留小时服务
- 流属性/单位：时长 / h
- 数量规则：H_link / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_order`
- 来源：

###### 已执行电子支付指令服务（`payment_attempt`）

一条进入供应方执行的原始支付指令，包括实际被拒、冲正与退款的执行指令，分别记作独立事件。此计数为事件活动，其环境向量由实际资源阶段构建，不从金额推算，也不再次乘事件计数份额。

- 选定流：已执行电子支付指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：N_attempt / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_order`
- 来源：

###### 已消耗的支付执行前预留小时服务（`payment_reserved`）

在执行之前已按原始请求实际消耗的供应方容量，包括尚无执行事件就取消的请求。单纯未来且未消耗的预订排除。迁入完成来源须逐阶段实施并撤回原先有效的未完成贡献。

- 选定流：已消耗的支付执行前预留小时服务
- 流属性/单位：时长 / h
- 数量规则：H_payment_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_order`
- 来源：

### 过程：原商品供应（`supply`）

#### 输入

##### 产品流

###### 供应至零售收货点的原厂密封英式早餐红茶袋泡盒（`tea_supplied`）

准入配置 g 的一个完整原盒，附自身实际厂家/SKU/批次、茶原料声明、袋数、实测净/毛量及完整原滤袋/线/签/盒/外包物料清单。Twinings EB0324-100 标称 200 g/80 袋盒及箔包装仅为证据案例，不是必需配置或实测默认值。分别构建的 W 与 I 阶段一次涵盖制造和实际原始运入至零售收货点。纳入本归属池拥有的最终成功及失败原盒；不得在后续另加商品生产副本。

- 选定流：供应至零售收货点的原厂密封英式早餐红茶袋泡盒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：C_owned / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_supply`
- 来源：`twinings-product`

###### 已消耗的未完成原商品供应预留小时服务（`supply_open`）

在完整原盒到达收货点之前实际消耗的专属来源资源，包括中断制备、执行前处理与运输。原生阶段数量和实物时钟独立于收货盒计数采集。不得套用为零的完整收货盒分母。

- 选定流：已消耗的未完成原商品供应预留小时服务
- 流属性/单位：时长 / h
- 数量规则：H_supply_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_supply`
- 来源：

###### 一盒原密封红茶袋泡盒的已激活执行前采购指令服务（`supply_early`）

真实供应方约定、确切针对一盒所指定原盒的原始采购指令；有界执行前阶段仅含独立观测制备/运载时钟之前已实际消耗的来源材料/包装/运入预留。 此服务计数必须是可独立核实的原生合同单位，不能为承载向量而人为计数；实际数量和底层资源身份仍必需。不声称已取得实际合同。

- 选定流：一盒原密封红茶袋泡盒的已激活执行前采购指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：N_early / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_early_supply`
- 来源：

### 过程：存储、履约场地与设备（`site`）

#### 输入

##### 产品流

###### 履约建筑主体及固定装修完整对象（`building_shell`）

实测预留净地面面积乘实际区间小时；从其物料清单中排除另列货架、工作台、设备、环境控制和卫生设施组件。 每个实际实例保留独立完整生命周期来源和历史；本卡为完整对象的份额，不是其主要材料。

- 选定流：履约建筑主体及固定装修完整对象
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 完整储存货架总成（`storage_rack`）

实测预留净层板支承面积乘实际区间小时；在每个 shelf_level_ID 内求多边形并集并扣孔洞，再跨不同层求和，即使平面 XY 投影重叠也保留各层。 每个实际实例保留独立完整生命周期来源和历史；本卡为完整对象的份额，不是其主要材料。

- 选定流：完整储存货架总成
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 完整包装工作台总成（`packing_bench`）

实测预留净工作面面积乘实际区间小时，暴露量与寿命使用相同的实际工作面集合。 每个实际实例保留独立完整生命周期来源和历史；本卡为完整对象的份额，不是其主要材料。

- 选定流：完整包装工作台总成
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 完整红茶盒搬运推车（`handling_device`）

一个实物推车时钟，单位 device*h；按固定原始预留份额分配，纳入空闲及失败搬运。 每个实际实例保留独立完整生命周期来源和历史；本卡为完整对象的份额，不是其主要材料。

- 选定流：完整红茶盒搬运推车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 完整零售商订单处理工作站（`workstation`）

一个实物工作站时钟，单位 device*h；采用原始工位/设备实际预留份额，包括待机、管理和取消订单。 每个实际实例保留独立完整生命周期来源和历史；本卡为完整对象的份额，不是其主要材料。

- 选定流：完整零售商订单处理工作站
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 完整经校准履约称重设备（`weighing_device`）

一个实物称重设备时钟，单位 device*h；采用原始计量任务实际预留份额，包括校准和待机；不得编造设备质量。 每个实际实例保留独立完整生命周期来源和历史；本卡为完整对象的份额，不是其主要材料。

- 选定流：完整经校准履约称重设备
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 完整手动包装切割工具（`packing_cutter`）

一个实物切割工具时钟，单位 device*h，包括原收货份额制备、开箱及实际维护；各真实实例分别取得来源。 每个实际实例保留独立完整生命周期来源和历史；本卡为完整对象的份额，不是其主要材料。

- 选定流：完整手动包装切割工具
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`
- 来源：

###### 电力，交流电（`local_ac`）

在证明已包含于供应方来源的阶段之外，本地办公室、存储、包装、设备以及开门、闭店和待机时段的实际使用点电力，交流电。供应方、电压与电力组合仍须前景明确。3.6 仅执行一次 kWh 至 MJ 换算。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 * E_site_kWh / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_site`
- 来源：

###### 储存及包装分区环境控制管理服务（`climate_service`）

一个实际测绘分区和环境控制配置。其完整原生服务包括机组资本、供暖/制冷/通风、相应燃料/电力/水、实际制冷剂身份与泄漏、过滤器、维护及终端阶段。此来源排除建筑主体、非环境控制零售设备及另列清洁/卫生设施服务。不得假定不存在或未知的环境控制系统为零。

- 选定流：储存及包装分区环境控制管理服务
- 流属性/单位：面积时长 / m2*h
- 数量规则：E_zone / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_site`
- 来源：

###### 专属场地清洁班组小时服务（`hygiene_service`）

一个实际确定组成的班组，自已消耗的出发调动起，历经准备、清洁、中断至撤离。完整原生来源包括实际班组出行、药剂、水、设备、校准以及产生的废液/残余物转移和处理；这些已含阶段不得再加至零售商废物或配送。完成清洁面积仅作质量核查，不是已消耗部分作业的分母。

- 选定流：专属场地清洁班组小时服务
- 流属性/单位：班组时长 / h
- 数量规则：H_hygiene / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_site`
- 来源：

###### 卫生设施预留小时服务（`sanitary_service`）

一个实际卫生设施配置，包括其设施组件、清洁、耗材、公用资源及废水处理。以实际使用人员及其预留/班次历史确定归属；顾客或访客不得借用员工班次。预留但无人使用时段保留原始实名受益方。

- 选定流：卫生设施预留小时服务
- 流属性/单位：时长 / h
- 数量规则：H_sanitary / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_site`
- 来源：

### 过程：额外运输箱制备（`packing`）

#### 输入

##### 产品流

###### 装一盒密封红茶袋泡盒的完整已制备运输箱（`shipping_carton`）

具有实测单一物料清单/配置的真实完成运输实物，包括实际纸板、附着标签、封口及实际保护填料。这是完整对象来源，不是材料选单。原生组件来源、供应方包装/芯管及其去向仍为必填；不得假定聚合物或默认几何尺寸。

- 选定流：装一盒密封红茶袋泡盒的完整已制备运输箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：N_pack / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_pack`
- 来源：

###### 已消耗的未完成运输箱制备小时服务（`packing_open`）

在完整制备运输箱存在之前，按原始包装授权消耗的资源，包括脱离箱体的失败标签、箱坯损坏与准备。各早期组件/阶段保留自身原生数量及 V/B/D；不得沿用完成运输箱计数。

- 选定流：已消耗的未完成运输箱制备小时服务
- 流属性/单位：时长 / h
- 数量规则：H_pack_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_pack`
- 来源：

###### 已激活执行前运输箱材料指令服务（`packing_early`）

真实供应方约定、针对一个实名运输对象配置的原始材料制备指令；有界执行前阶段包含制备工位时钟尚未被观测之前实际组件原件、脱离箱体的失败标签、供应方包装/芯管及相关已消耗来源阶段。 此服务计数必须是可独立核实的原生合同单位，不能为承载向量而人为计数；实际数量和底层资源身份仍必需。不声称已取得实际合同。

- 选定流：已激活执行前运输箱材料指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：N_early / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_early_pack`
- 来源：

### 过程：到门配送、拒收与实物退回（`delivery`）

#### 输入

##### 产品流

###### 到门配送及退回的包裹运载预留小时服务（`parcel_conveyance`）

一个实际原生运载工具/配置/状态小时服务，包括零售商控制的送出、失败、再配送、拒收及实物退回航段和实际消耗的等待/调位。本卡按完整原生运载时间计量，不是把吨公里虚构换算成小时。载货吨公里、空驶公里及怠速小时仍分别作为来源构建记录。

- 选定流：到门配送及退回的包裹运载预留小时服务
- 流属性/单位：时长 / h
- 数量规则：H_parcel / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_delivery`
- 来源：`twinings-shipping`; `twinings-terms`

#### 输出

##### 产品流

###### 一盒原厂密封英式早餐红茶袋泡盒的到门零售服务（`retail_service`）

一盒最终有效、全额付款、指定原厂密封红茶盒送达指定私人顾客门口，有实际收件验收、无未解决撤销，并有完整去向/来源历史。多盒订单按逐盒识别的最终有效盒数贡献，不按一个订单计数。

- 选定流：一盒原厂密封英式早餐红茶袋泡盒的到门零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：method_formula
- 采集协议：`cp_events`
- 来源：`twinings-product`; `un-623`; `un-62327`

### 过程：实物残余物保管与处理（`recovery`）

#### 输入

##### 产品流

###### 残余物载体运载预留小时服务（`waste_conveyance`）

实物载体送出、接收方退回及再送出的一个实际原生运载状态小时，具有独立毛移动记录，采用与包裹运输相同的固定原始预留空间驱动。废物质量移动和运输服务为不同交换。

- 选定流：残余物载体运载预留小时服务
- 流属性/单位：时长 / h
- 数量规则：H_waste_move / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_recovery`
- 来源：

###### 按匹配处理前质量计的完整执行残余物处理服务（`complete_treatment`）

有证据证明终端处理已完整完成的实际唯一原始份额，以各自处理前状态计量。仅有接收方收货不足以证明处理完成。即使本期 D 为零，历史存量的本期完整处理仍须纳入。

- 选定流：按匹配处理前质量计的完整执行残余物处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`；质量 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：U_owned / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_recovery`
- 来源：

###### 已消耗的专属残余物处理线小时服务（`partial_treatment`）

实际原归属方专属处理线预留，包括进场前准备、中断、等待及未完成执行；即使 U 为零，各已含资源仍须直接计量或按来源时钟归属。完成迁移恰好一次接纳相同旧阶段。

- 选定流：已消耗的专属残余物处理线小时服务
- 流属性/单位：时长 / h
- 数量规则：H_treat_open / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_recovery`
- 来源：

###### 完整可重复使用残余物收集容器（`collection_vessel`）

每个实际可重复使用容器分别具有皮重、实物设备小时历史、制造/维修/回运/终端责任及原生来源。其皮重从残余物 kg 中排除；其生命周期不得视为无环境负荷。

- 选定流：完整可重复使用残余物收集容器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：sum_a(f_a) / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_vessels`
- 来源：

###### 已激活进场前干态残余物收集处理指令服务（`treatment_early`）

真实供应方约定、针对一个实名闭合干态载体批次的原始收集/处理指令；有界处理线前阶段包含专属处理线小时或完整 U 出现之前实际收集袋/来源组件制造、运入及已消耗进场前预留。可重复使用容器资本另计。 此服务计数必须是可独立核实的原生合同单位，不能为承载向量而人为计数；实际数量和底层资源身份仍必需。不声称已取得实际合同。 对收集袋，本路线仅接纳供应方组成证据核实的实际无涂层牛皮纸，不声称已取得实际袋。早期来源仅含袋制造/运入至实际收货/首次使用/用前损失 关口；之后实物袋保管/移动/终端阶段从此来源排除，随其真实闭合 discarded_tea 或 shipping_residual 载体及另列本地运输/处理服务记录。

- 选定流：已激活进场前干态残余物收集处理指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：N_early / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_early_treat`
- 来源：

#### 输出

##### 废物流

###### 废弃原红茶盒残余物批次（`discarded_tea`）

一个实物共同收集、独立称量的原茶及其实际原初包装残余批次，具有闭合的唯一份额成员清单。仅在实测时才把滞留液体或污染物计入该实际载体；不得暗含未包容的游离液体。不得另列重复的内含茶叶交换。 实际盛装本闭合批次的无涂层牛皮纸收集袋纳入此完整实物载体，按 sack_ID 及独立实测袋 kg/组成识别；本定义路线不接纳塑料涂层、复合层或另设内衬。该袋不得同时属于两类载体。其制造/运入在确切阶段迁移之前仅一次归 treatment_early；用后移动及终端处理仅归 waste_conveyance 与 complete_treatment/partial_treatment，不属于早期服务来源。

- 选定流：废弃原红茶盒残余物批次
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`；质量 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：D_tea / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_recovery`
- 来源：

###### 共同收集的二次运输包装残余批次（`shipping_residual`）

一个真实闭合的收集批次，包括实际运输箱/标签/封口/填料及实际脱离箱体的制备边角料，按各原始份额及组成识别，并扣除另有归属的可重复使用容器皮重。供应方外包装/芯管仅在真实共同收集时成为成员；不得把所有碎片描述为附着于一个箱子。 实际盛装本闭合批次的无涂层牛皮纸收集袋纳入此完整实物载体，按 sack_ID 及独立实测袋 kg/组成识别；本定义路线不接纳塑料涂层、复合层或另设内衬。该袋不得同时属于两类载体。其制造/运入在确切阶段迁移之前仅一次归 treatment_early；用后移动及终端处理仅归 waste_conveyance 与 complete_treatment/partial_treatment，不属于早期服务来源。

- 选定流：共同收集的二次运输包装残余批次
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66`；质量 `93a60a57-a4c8-11da-a746-0800200c9a66` / kg
- 数量规则：D_pack / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_recovery`
- 来源：

## 7. 分配与共产品处理

| rule_id | Rule | source_ids |
| --- | --- | --- |
| a_source | 优先直接物理细分。在每个实际资源阶段独立记录 V_direct_all 与 V_common，证明 V_direct_all+V_common=V_full，再采用 V_target=V_direct_target+V_common*d_target/d_all。固定因果驱动仅用于剩余共同阶段。d_all 覆盖同单位/状态/期间的全部归属方，包括失败、空闲、空载、预留及实名残余归属方。共同资源为正而 d_all 缺失/非正则不完整。已归属于目标的向量进入直接部分，不再乘相同份额。不得从向量相减推定缺失实物资源，不得把未知受益方重新归一化。 |  |
| a_goods | 采用互斥原盒来源状态：S=最终保留成功；F=最终失败/弃置；T=来源责任移交已识别后继池；O=原责任未定。C_owned 为唯一 S+F 原盒计数；当前 T/O 不进入该闭合归属方分子，但在实名转移/暂挂池保留全部来源/资源。Q 仅计最终有效的成功逐盒验收。实物保管另记。密封退货随后合格作为新货零售时保留原 W/I；来源归属计数和 W/I 必须共同转移，不得再造制造负荷。仅财务部分调价保留有效 Q；无实物移动的完全撤销删除 Q，但在实际解决的 F/T/O 中保留原保管/来源。实物拒收/退回撤销先前验收；同一原盒后续合格验收替换其归属/历史。不得丢弃旧队列或自动给避免生产信用。 |  |
| a_clocks | 在资源消耗前冻结原始授权/预留 ID 和受益方映射。把各实物外层时钟划分为互斥实测区间；duration_i=(end_i-start_i)/3600，exposure_i=duration_i*same_i_capacity*same_i_owner_share。这些区间仅求和一次，不得在求和内重复外层总时长。纳入失败、取消、待机、闭店及预留空置资源。员工人时划分实际个人时间线，仅决定支持资源归属；工资不是生命周期清单因子，通勤/饮食除非明确已含于完整供应方来源，否则排除。不得从后续成功装载倒推归属。 |  |
| a_assets | 各实例 a 还原自身 V_a=V_native_a*B_native_a/D_native_a，包括互斥制造/安装、实际采用维修/零件/运输及终端阶段，排除另行核算运营。采用该类专属暴露量 e_a 和独立证据支持的总预期寿命 L_a，二者量纲必须相同，f_a=e_a/L_a。A_row=sum_a f_a；V_row=sum_a(V_a_direct_target+f_a*V_a_common_full)；不得以一个代表 V 代替多个实例。建筑/货架/工作台采用各自实测净 m2*h；推车/工作站/秤/容器采用一个实际 device*h。全归属方累计暴露不得超过 L_a，累计份额不得超过 1。预期 L_a 至少等于实际已发生总量；退役时用最终实际 E_a 替换 L_a，重算全部旧归属方/期间/Q。维修及终端变化替换原生命周期分子，并以相同完整寿命历史重分配，不得仅归最后受益方。 |  |
| a_transport | 收货后包裹路线固定采用体积/空间预留，不采用计费体积重量，也不把质量/体积分配留为可选。在各原始授权时按实际包裹/槽位多边形或长方体测量互斥预留内载货空间 m3，扣除重叠/孔洞，已占及未占预留成员均只纳入一次。载货阶段使用同期间全部受益方实测预留；空载调位、等待及执行前阶段使用原始预留映射和同状态同实物时钟 m3*h 份额，不用后续装载几何量。重包装/重新预订形成新实测区间并以有符号修改替换旧历史。由实际载货 t*km、空驶 km、怠速 h、燃料/能源、运载工具资本/维护等真实阶段独立构建各完整原生状态小时来源；V_target=V_direct_target+V_common*space_time_target/space_time_all。H_target 与原生时钟分母 D_h 使用相同状态/期间；不得再给 H_target 乘第二归属比。原始收货前 I 可用全部实际运输方式；按同一实测空间驱动构建唯一根委托/航段阶段，不套用英国顾客路线限制。 |  |
| a_fates | 分别保留原来源归属、请求归属和实物载体归属，以唯一份额 ID 关联。不假定共产品或自动回收/替代信用。同一物质份额不得同时留在商品、脱离包装边角料和残余载体中。完整实测载体仅一次包含其实际内含物；可重复使用容器皮重/生命周期另记。合同清洁/卫生设施/环境控制/供应方的废物及运输保留在证明已含的父阶段，不在本地残余行重复。未分配归属或未知去向仍为不完整。 |  |
| a_exchange_vector | 卡活动量 A_owned 与已构建归属环境向量 V_owned 是同一来源责任的两种表达，不是可相加的两份清单。产品输入须使用为确切卡/来源/状态构建、因子为 V_owned/A_owned 的上游数据集，再仅一次乘 A_owned/Q；不得另加 V_owned 或再次施加原生/来源/归属比例。V_owned 为正而 A_owned 为零/未知时属于未解决来源或其实际开放资源卡，不得记零因子。实物废物输出 D/Q 仅表示保管移动；处理/运输由另列明确产品服务输入表达，不得经自动默认废物处理再附一次。 |  |
| a_component_origins | 对运输对象物料清单，在零售收货点冻结各原耗材供应对象及其独立完整制造/包装/运入来源、实际完整可用件和逐件实测原状态 kg g0。可用件 g0 求和为 m0；芯管/外包装制造及运入保留在该原完整来源内。本路线在完整已识别件整件首次使用或用前损失时计量：G=sum 这些唯一件冻结的 g0；当前/湿态取用质量仅作核查。若使用连续库存，须在该原 关口 先实物定义并测量各件，附实际切割工具/能源/边角料记录，再于之后使用；不得以晚期质量或虚构换算替代。来源份额=G/m0，二者为相同原状态 kg；未用原件及未开封损失保留在实名原归属方库存/暂挂，跨归属方/版本使全部件守恒。各原芯管/外包装实物去向分别观测，按该原对象累计 G/m0 归属历史分配一次，不得遗漏或仅归最后用户。重新分类须替换全部受影响原件历史及 Q。 |  |
| a_stage_exclusions | shipping_carton 来源包含其实际组件来源及实物制备材料；另列零售商建筑/设备资本、本地电力、IT/支付、环境控制、清洁/卫生设施、送退运输及残余处理，须按确切阶段 ID 从该完整对象来源排除。其剩余共同材料/来源阶段，仅在直接原组件细分之后使用原包装设备预留小时；本地设备资本/能源本身不得再加入该处。真正完整托管/网络/支付/环境控制/清洁/卫生设施/运输/处理来源中供应方资产，须同样遵循 a_assets 的逐实例类别量纲和完整寿命历史，场地/表面用供应方实测 m2*h，设备/核心类别用实际 device*h 或物理 core*h。供应方来源分配层与目标服务归属层须区分；已经归目标的阶段进入直接部分。 |  |
| a_device_capacity | handling_device 逐推车采用实测净可用载货空间 m3；collection_vessel 逐容器采用实测净可用内空间 m3，并与皮重区分。在原预留及每次区间变化时记录全部归属方互斥实际三维预留体积，已占与未占均须纳入；相同实测实物容量的剩余部分归其实名空闲/残余归属方。owner_share_i=reserved_m3_target_i/all_reserved_m3_i，all_reserved_m3_i 等于该实例实测可用容量，不采用后续装载质量/几何。workstation、weighing_device 和 packing_cutter 的每个真实设备每区间恰有一个互斥实物预留槽位。记录该槽位实际原 task_ID，包括准备/校准/失败/空闲/残余任务。在真实共享原批任务内，于消耗前冻结各归属方实际计划设备预留秒；slot_share_owner=original_reserved_seconds_owner/original_reserved_seconds_all，限同一任务，包括已取消/未使用预留。全部原槽位份额之和为 1；正分母缺失则不完整。专属任务的一个实际归属方份额为 1，不得预设为成功销售归属方。设备暴露为区间 h*slot_share_owner，不重复外层设备时钟。来源/供应方分配至一个完整实例先于最终目标寿命份额；已经最终归目标寿命责任的向量进入直接部分，不再乘 e/L。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | delivery | retail_service | foreground_record | ledger_ID；record_ID；order_ID；request_ID；original_carton_ID；SKU；lot；seal；label；private_purpose；offer_time；confirmation_time；confirmed_dispatch_items；capture_ID；door_acceptance_ID；recipient；paid_state；notice_time；return_dispatch_time；return_receipt_time；refund_kind；source_owner；S_F_T_O；original_pool；version；closure_evidence；Q | 零售商对不可变的逐盒订单、实际确认/所确认发运、支付、门口签收、拒收、退回及处置原记录对账。记录该订单接受的全部政策版本。正式条款/退款政策写明交付后 14 天取消，通知后 14 天内退回；FAQ 写明收货后 30 天。保留该冲突并取得逐订单实际处理结论，不挑选方便数值。瑕疵商品条款描述自购买起六个月；运输丢件联系期限分别以订单/发运为起点，不能当作全部权利终止。政策/去向未解决案件保持开放；不宣称法律合规或普遍关闭期限。 最终归一化前汇总：Q=唯一当前最终有效验收盒数；不以毛订单或营业额作分母；失败/未定案件保留全部原来源/资源。 FAQ 损坏通知自收货起 14 个工作日、缺件/错件通知自收货起 5 天、英国未到件联系自订单起 18 天，须分别保留，不能替代取消、实物退回、瑕疵商品或报销时钟。保留条款关于订单起 90 天内退银行卡及随后可能退礼品卡的描述，不把支付机制当作实物去向或全部权利终止。北爱尔兰仓库/退回 关口 至大不列颠可能需要实际海运/空运/公路阶段；本方法不限制收货后只走公路。FAQ 的无纸化运营及可选礼品卡不证明实际包裹物料清单：须核实标签、纸质单据/礼品卡及全部包装组件的发生或不存在。 | Item(s); UTC | 每次请求、逐盒转移、通知、支付变化及期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 实际签收、全额付款、SKU/批次/封口检查、渠道/私人用途证据、政策冲突处理和有符号修正链。 |
| cp_order | order | web_compute; network_link; payment_attempt; payment_reserved | foreground_record | ledger_ID；record_ID；source_ID；stage_ID；source_version；request_ID；attempt_ID；event_state；host_ID；physical_core_count；endpoint_ID；bandwidth_bps；start_i；end_i；owner_share_i；D_native；B_native；V_native；V_direct_all；V_direct_target；V_common；d_target；d_all；H_compute；H_link；N_attempt；H_payment_open | 供应方与零售商的重叠视图读取同一不可变 native_resource ledger_ID/record_ID。在安装、区间边界及分配变化时计量物理核心/配置与端口时钟；专属阶段按原始请求归属，托管共同部分按预留物理 core*h、端点共同部分按 bandwidth_bps*h、支付计算共同部分按各原指令预留物理 core*h；保留全受益方分母及空闲/失败容量。取得逐资源生命周期/公用资源/维护/计量记录，以及独立原生 D 与 V，两者均须取得。已执行指令 ID 与已消耗执行前预留分开，不从财务因子推算。 最终归一化前汇总：在资源阶段采用 calc_native，再分别汇总实际归属 core*h/链路 h/执行计数/未完成 h 及阶段向量；仅除 Q 一次。 | core*h; h; bit/s; Item(s); 来源原生单位 | 安装；每次区间/请求/执行指令/状态/预留变化；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 时钟同步/不确定度、实际核心/带宽证据、完整原生来源闭合、阶段排除及取消请求审计。 |
| cp_supply | supply | tea_supplied; supply_open | foreground_record | ledger_ID；record_ID；original_carton_ID；original_pool；source_owner；source_version；W_source_ID；I_root_ID；I_leg_ID；W_V；W_B；W_D；I_V；I_B；I_D；original_receiving_state；actual_original_mass_kg；component_BOM；S_F_T_O；C_owned；H_supply_open；native_resource_ID；native_quantity；native_unit；D_native；B_native；V_native；start_i；end_i；space_time_target；space_time_all; configuration_g; manufacturer_ID; production_site_region; species_material_identity; actual_recipe_components_forms_proportions; processing_route; batch_release_evidence; original_pack_BOM; nominal_fill; measured_net_gross_state; storage_acceptance_specification; source_evidence_version | 收货人员将实际密封 SKU/批次与唯一原盒关联至供应方原生生产/包装 W 及全部原始运入 I 来源/委托原件。用经校准秤称量实际原收货状态完整红茶盒，记录皮重/配置/状态；标称 200 g 不能代替。按独立原生 V/B/D 为各原盒构建互斥 W 与 I；I 根委托仅一次含子航段、实际运输方式/状态时钟及实测原预留几何。收货计数尚不存在时，开放供应资源仍按独立阶段数量和原始授权保留；后续收货仅迁移已识别阶段，并有符号撤回旧历史。 最终归一化前汇总：calc_goods 构建原盒层 V_goods=W_original+I_original，仅汇总当前来源归属 S/F 原盒；计数和向量共同转移。共享 original_event 记录只读取一次。 采集前由各实际厂家/批次标签、放行材料/物种身份、完整原料化学形态/比例及适用加工/强化/压片证据、原包装物料清单和经校准净/毛状态测量建立 configuration_g。将每个 original_ID、W/I 来源版本、归属/保管历史及最终 Q 关联至该 g。核验完整类别准入/排除及实际路线，分别保留各变体，绝不把案例配方、装量、外包、来源向量或政策复制给另一个 g。 | Item(s); kg; h; m3; t*km; km; 来源原生单位 | 授权；供应方各阶段；收货；每次保管/来源状态变化；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 完整供应方/路线/原生来源证据、原状态质量/物料清单、阶段归属、运入不重复及全部 S/F/T/O 来源守恒。 |
| cp_assets | site | building_shell; storage_rack; packing_bench; handling_device; workstation; weighing_device; packing_cutter | foreground_record | ledger_ID; record_ID; asset_ID; class; configuration; BOM; source_ID; stage_ID; D_native; B_native; V_native; start_i; end_i; owner_share_i; surface_polygon; shelf_level_ID; net_area_m2; e_a; L_a; actual_total_E_a; repair_ID; terminal_ID; original_pool; history_version；reservation_ID; task_ID; source_scope_owner; usable_capacity_m3; reserved_m3_target_i; all_reserved_m3_i; slot_ID; slot_total; original_reserved_seconds_owner; original_reserved_seconds_all; idle_residual_owner; V_a_direct_all; V_a_direct_target; V_a_common_full | 测绘每个实际实例及其独立采购物料清单/来源。对适用类别测量实际净地面/层板/工作面，暴露和寿命记录使用完全相同几何；设备类别采用其一个实物时钟。采集制造/安装、实际维修/零件/运输及终端来源阶段，并固定完整寿命归属。记录原始全归属方预留区间，包括未使用/闭店期间；维护完整累计历史和预期寿命证据。校准秤/面积/时钟仪器，将实际支持资源纳入已证明来源阶段。 最终归一化前汇总：逐实例采用 calc_assets，再分别汇总 f_a 与 (V_a_direct_target+f_a*V_a_common_full)；各最终分子仅除 Q 一次。 a_device_capacity 现在固定逐类量化驱动：搬运/容器用净可用 m3，工作站/秤/切割工具用一个实物槽位及原始同任务预留秒。在每个原预留及区间边界先使含空闲/残余的全归属方容量闭合，再采用 e/L。先还原实际完整实例来源/供应方 V_a，保留独立原生 D 与 V 两者及一次原来源归属，并证明全直接/共同阶段闭合。已经最终归目标寿命责任的 V_a_direct_target 进入直接部分，不再乘 e/L。对共享来源视图，确切 native_resource ledger_ID/record_ID 只读取一次。 | Item(s); m2*h; device*h; 来源原生单位; s; m3 | 收货/安装；每次区间/预留/几何/来源变化；维修；退役；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 测绘/物料清单及排除项、原生 D 与 V 两者、同量纲寿命证据、全历史闭合及校准/能源归属。 |
| cp_vessels | recovery | collection_vessel | foreground_record | ledger_ID; record_ID; asset_ID; class; configuration; BOM; source_ID; stage_ID; D_native; B_native; V_native; start_i; end_i; owner_share_i; surface_polygon; shelf_level_ID; net_area_m2; e_a; L_a; actual_total_E_a; repair_ID; terminal_ID; original_pool; history_version；reservation_ID; task_ID; source_scope_owner; usable_capacity_m3; reserved_m3_target_i; all_reserved_m3_i; slot_ID; slot_total; original_reserved_seconds_owner; original_reserved_seconds_all; idle_residual_owner; V_a_direct_all; V_a_direct_target; V_a_common_full | 测绘每个实际实例及其独立采购物料清单/来源。对适用类别测量实际净地面/层板/工作面，暴露和寿命记录使用完全相同几何；设备类别采用其一个实物时钟。采集制造/安装、实际维修/零件/运输及终端来源阶段，并固定完整寿命归属。记录原始全归属方预留区间，包括未使用/闭店期间；维护完整累计历史和预期寿命证据。校准秤/面积/时钟仪器，将实际支持资源纳入已证明来源阶段。 最终归一化前汇总：逐实例采用 calc_assets，再分别汇总 f_a 与 (V_a_direct_target+f_a*V_a_common_full)；各最终分子仅除 Q 一次。 a_device_capacity 现在固定逐类量化驱动：搬运/容器用净可用 m3，工作站/秤/切割工具用一个实物槽位及原始同任务预留秒。在每个原预留及区间边界先使含空闲/残余的全归属方容量闭合，再采用 e/L。先还原实际完整实例来源/供应方 V_a，保留独立原生 D 与 V 两者及一次原来源归属，并证明全直接/共同阶段闭合。已经最终归目标寿命责任的 V_a_direct_target 进入直接部分，不再乘 e/L。对共享来源视图，确切 native_resource ledger_ID/record_ID 只读取一次。 | Item(s); m2*h; device*h; 来源原生单位; s; m3 | 收货/安装；每次区间/预留/几何/来源变化；维修；退役；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 测绘/物料清单及排除项、原生 D 与 V 两者、同量纲寿命证据、全历史闭合及校准/能源归属。 |
| cp_early_supply | supply | supply_early | foreground_record | ledger_ID；record_ID；original_instruction_ID；provider_contract_ID；agreed_service_unit；configuration；original_pool；source_owner；activated_at；first_actual_consumption_ID；closed_or_migrated_at；stage_ID；stage_state；native_resource_ID；actual_resource_quantity；actual_resource_unit；D_native；B_native；V_native；V_direct_all；V_direct_target；V_common；d_target；d_all；N_early；native_all_instruction_Count；adopted_stage_ID；withdrawn_stage_ID；history_version | 供应方与零售商核实实际约定计数指令服务对象，必须符合确切卡配置并有原始标识。执行前阶段仅在首个有证据实际资源消耗时开始，独立于完整对象/U 或专属过程 h。保留各真实底层材料/状态/原生单位及自身 V/B/D，包括实物处理前供应方包装/芯管和收集袋。读取其他视图相同 native_resource ledger_ID/record_ID；一个阶段仅出现于一个有效执行前计数、过程小时或完整对象来源中。完整原生指令来源要求独立计数全来源已激活相同配置指令与完整实际来源分子（两者均需）；逐资源阶段采用 calc_native 构建实际逐指令向量。没有真实原生约定单位的任意授权计数不合格；正资源继续不完整，直至实际有界来源被核实，不得记零。只有未消耗未来指令才可不适用。 最终归一化前汇总：calc_early 保留一个当前原指令活动及全部剩余原归属池阶段向量；最终仅 /Q 一次，不再乘原生计数份额。 | Item(s); 下层资源原生单位; UTC | 实际约定；首个实际消耗；每次资源/阶段/归属变化；取消；迁移；原归属池关闭 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 实际原生合同及计数计量；独立原生 D 与 V 两者；逐项资源单位/身份；计数/小时/完成阶段划分闭合及有符号旧 Q 迁移。 |
| cp_early_pack | packing | packing_early | foreground_record | ledger_ID；record_ID；original_instruction_ID；provider_contract_ID；agreed_service_unit；configuration；original_pool；source_owner；activated_at；first_actual_consumption_ID；closed_or_migrated_at；stage_ID；stage_state；native_resource_ID；actual_resource_quantity；actual_resource_unit；D_native；B_native；V_native；V_direct_all；V_direct_target；V_common；d_target；d_all；N_early；native_all_instruction_Count；adopted_stage_ID；withdrawn_stage_ID；history_version | 供应方与零售商核实实际约定计数指令服务对象，必须符合确切卡配置并有原始标识。执行前阶段仅在首个有证据实际资源消耗时开始，独立于完整对象/U 或专属过程 h。保留各真实底层材料/状态/原生单位及自身 V/B/D，包括实物处理前供应方包装/芯管和收集袋。读取其他视图相同 native_resource ledger_ID/record_ID；一个阶段仅出现于一个有效执行前计数、过程小时或完整对象来源中。完整原生指令来源要求独立计数全来源已激活相同配置指令与完整实际来源分子（两者均需）；逐资源阶段采用 calc_native 构建实际逐指令向量。没有真实原生约定单位的任意授权计数不合格；正资源继续不完整，直至实际有界来源被核实，不得记零。只有未消耗未来指令才可不适用。 最终归一化前汇总：calc_early 保留一个当前原指令活动及全部剩余原归属池阶段向量；最终仅 /Q 一次，不再乘原生计数份额。 | Item(s); 下层资源原生单位; UTC | 实际约定；首个实际消耗；每次资源/阶段/归属变化；取消；迁移；原归属池关闭 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 实际原生合同及计数计量；独立原生 D 与 V 两者；逐项资源单位/身份；计数/小时/完成阶段划分闭合及有符号旧 Q 迁移。 |
| cp_early_treat | recovery | treatment_early | foreground_record | ledger_ID；record_ID；original_instruction_ID；provider_contract_ID；agreed_service_unit；configuration；original_pool；source_owner；activated_at；first_actual_consumption_ID；closed_or_migrated_at；stage_ID；stage_state；native_resource_ID；actual_resource_quantity；actual_resource_unit；D_native；B_native；V_native；V_direct_all；V_direct_target；V_common；d_target；d_all；N_early；native_all_instruction_Count；adopted_stage_ID；withdrawn_stage_ID；history_version；sack_ID; sack_original_source_ID; sack_composition; sack_uncoated_evidence; sack_kg; sack_usable_m3; sack_reserved_m3_owner; sack_reserved_m3_all; sack_first_use_authorization_ID; carrier_membership_ID; sack_terminal_stage_ID | 供应方与零售商核实实际约定计数指令服务对象，必须符合确切卡配置并有原始标识。执行前阶段仅在首个有证据实际资源消耗时开始，独立于完整对象/U 或专属过程 h。保留各真实底层材料/状态/原生单位及自身 V/B/D，包括实物处理前供应方包装/芯管和收集袋。读取其他视图相同 native_resource ledger_ID/record_ID；一个阶段仅出现于一个有效执行前计数、过程小时或完整对象来源中。完整原生指令来源要求独立计数全来源已激活相同配置指令与完整实际来源分子（两者均需）；逐资源阶段采用 calc_native 构建实际逐指令向量。没有真实原生约定单位的任意授权计数不合格；正资源继续不完整，直至实际有界来源被核实，不得记零。只有未消耗未来指令才可不适用。 最终归一化前汇总：calc_early 保留一个当前原指令活动及全部剩余原归属池阶段向量；最终仅 /Q 一次，不再乘原生计数份额。 记录实际无涂层牛皮纸袋组成/数量，并仅归 discarded_tea 或 shipping_residual 的一个闭合载体成员关系；不得两边加入或隐藏单独收集袋。原袋制造/运入仅归一个早期来源，直至明确接纳到后续来源并撤回旧阶段。用后保管/运输/处理仅归实物载体/本地服务，早期来源明确列出所排阶段 ID。共享袋在首次使用/用前损失时冻结各原受益方独立测绘预留内部 m3；已占与未占成员互斥，sum sack_reserved_m3_all=sack_usable_m3，残余归实名归属方。仅一次按 sack_reserved_m3_owner/sack_reserved_m3_all 分配完整原来源，不用晚期湿质量或未定义用途。实物归属方载体 kg 仍独立实测。来源/材料/成员证据不合格即不完整，不得假定纸袋或新增隐藏载体。 | Item(s); 下层资源原生单位; UTC; kg; m3 | 实际约定；首个实际消耗；每次资源/阶段/归属变化；取消；迁移；原归属池关闭 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 实际原生合同及计数计量；独立原生 D 与 V 两者；逐项资源单位/身份；计数/小时/完成阶段划分闭合及有符号旧 Q 迁移。 |
| cp_site | site | local_ac; climate_service; hygiene_service; sanitary_service | foreground_record | ledger_ID；record_ID；meter_ID；segment_ID；indicated_open；indicated_close；signed_correction_kWh；reset_endpoints；included_submeter_ID；source_ID；stage_ID；D_native；B_native；V_native；V_direct_all；V_direct_target；V_common；d_target；d_all；zone_ID；net_area_m2；crew_ID；person_ID；shift_ID；reservation_ID；start_i；end_i；owner_share_i；E_site_kWh；E_zone；H_hygiene；H_sanitary；reserved_floor_m2_h_target；all_reserved_floor_m2_h | 设施责任方读取一个不可变 native_resource 台账及电表台账；另一过程查看同一来源事件时保留相同 ledger_ID/record_ID。本地电力，交流电按实际同一电表无复位分段计量；观测复位/更换端点；有符号修正为真值减示值，且仅一次。仅扣除证明被父表包含、且已纳入供应方来源的子表一次；不得扣除独立互斥电表。原生环境控制来源按实际分区 m2*h，含空置/待机及几何；清洁按固定班组 h 涵盖已消耗出发至撤离；卫生设施按一个设施 h，附逐人使用/预留记录。固定共同驱动分别为分区 m2*h、已分配班组人员 person*h、原始预留使用者容量 person*h，并具含空置预留槽位的同实物时钟全受益方分母。员工使用匹配实际 person_ID 与 shift_ID，两者必需；访客使用其自身记录的使用/预留。 最终归一化前汇总：calc_meter 与 calc_clocks 形成原始归属 E_site_kWh/E_zone/H_hygiene/H_sanitary；calc_native 还原并划分资源阶段后最终仅 /Q 一次。 | kWh; MJ; m2*h; h; person*h; 来源原生单位 | 安装；每次电表端点/复位/更换；区间/预留/使用/状态变化；每次清洁任务；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 实际经校准电表/时钟/几何及来源不确定度、来源已含公用资源/组件/去向、完整人员/班次映射及条件阶段不存在证据。 |
| cp_pack | packing | shipping_carton; packing_open | foreground_record | ledger_ID；record_ID；packing_authorization_ID；original_carton_ID；prepared_object_ID；configuration；measured_BOM；component_original_ID；component_state；original_component_qty；native_unit；source_ID；stage_ID；D_native；B_native；V_native；V_direct_all；V_direct_target；V_common；N_pack；completed_all_Count；reserved_device_h_object；all_reserved_device_h；start_i；end_i；H_pack_open；early_stage_ID；adopted_stage_ID；withdrawal_version；wrapper_core_fate_ID；original_consumable_ID; original_piece_ID; original_piece_state; original_piece_mass_g0_kg; original_usable_mass_m0_kg; first_use_piece_ID; pre_use_loss_piece_ID; original_owner; original_history_version | 包装责任方观察每个实际完整已制备运输对象，测量确切物料清单/几何、组件原单位/状态、来货包装/芯管及实物边角料/去向。完整运输对象来源使用独立的相同配置全部完成对象原生计数和完整 V；直接组件/来源阶段与独立计量剩余共同工作站 device*h 构建逐对象向量。completed_all_Count 仅用于原生来源还原；已构建目标对象向量直接求和，不再乘计数份额。完成前，实际早期消耗组件/阶段用自身原生 D 与 V（两者必需）及原专属授权/实物时钟，独立于完成计数。完成迁移逐一列明相同 adopted stage_ID，以有符号旧归属方/Q 修正撤回旧开放贡献，并保留全部原始审计记录。不得从新完整来源排除已接纳的原开放阶段。 最终归一化前汇总：calc_pack 汇总唯一完成对象及其已构建向量；calc_open 独立保留未完成实际阶段，包括使用前已发生来源制造/运入；仅 /Q 一次。 执行 a_component_origins 固定原件采集/首次使用/来源/去向方法；本地资本/运营排除遵循 a_stage_exclusions。 | Item(s); 组件原生单位; kg; m3; device*h; h | 每次组件收货/消耗/损失；制备起止/变化；对象完成；迁移；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 确切完整对象物料清单/阶段闭合、供应方包装/芯管原收货来源及最终去向、早期至完成迁移及无重复原生归一化。 |
| cp_delivery | delivery | parcel_conveyance | foreground_record | ledger_ID; record_ID; root_instruction_ID; leg_ID; original_request_ID; original_pool; conveyance_ID; mode; configuration; state; start_i; end_i; native_clock_ID; D_h; B_h; V_native; V_direct_all; V_direct_target; V_common; reserved_volume_m3; reservation_polygon; load_unload_repack_ID; actual_load_kg; loaded_t_km; empty_km; idle_h; space_time_target; space_time_all; H_parcel; H_waste_move | 承运方测量实际运载状态时钟、装卸/重包装几何及全部原始预留/授权受益方，包括未使用槽位。优先专属物理细分，再对剩余共同资源使用固定实测预留空间时长。取得独立完整同状态原生来源 V_native 与 D_h，分别保留实际载货 t*km、空驶 km、怠速 h 及执行前记录以构建/验证原生资源；不用运价、广告运输质量或计费体积重量代替。一个根来源仅还原一次；航段验证/构建该来源，不是 N 个副本。记录实际门口签收或各次失败/拒收/退回 关口；零售商控制的退回资源不因退款付费方不同而排除。 最终归一化前汇总：calc_transport 各原始实物状态时钟仅使用一次，分别形成实际 H_parcel 与资源向量；仅除 Q 一次。 | h; m3*h; kg; t*km; km | 每次原授权；时钟/状态边界；装载/卸载/重包装；尝试/交付/拒收/退回；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 原始预留/全归属方、实测几何/时钟及不确定度、完整原生 D/V/阶段证据、顾客门口验收及退回谱系。 |
| cp_recovery | recovery | discarded_tea; shipping_residual; waste_conveyance; complete_treatment; partial_treatment | foreground_record | ledger_ID；record_ID；carrier_ID；portion_ID；original_owner；original_pool；current_state；composition；vessel_ID；tare_kg；observed_open_kg；generated_kg；physical_return_kg；retained_state_change_kg；dispatched_kg；confirmed_missing_kg；observed_close_kg；D_tea；D_pack；receiver_ID；intake_R_kg；returned_portion_ID；pre_treatment_U_kg；U_owned；completion_ID；request_ID；dedicated_line_ID；start_i；end_i；H_treat_open；source_ID；stage_ID；D_native；B_native；V_native；V_direct_all；V_direct_target；V_common；d_target；d_all；adopted_stage_ID；withdrawal_version；H_waste_move；native_clock_ID；reserved_volume_m3；sack_ID; sack_original_source_ID; sack_composition; sack_uncoated_evidence; sack_kg; sack_usable_m3; sack_reserved_m3_owner; sack_reserved_m3_all; sack_first_use_authorization_ID; carrier_membership_ID; sack_terminal_stage_ID | 保管责任方独立去皮称量各真实载体及实测期初/期末存量，记录生成、每次送出、实物退回、拆分/合并、转移及独立实测同一保留份额状态变化。接收方独立称量入场 R，以及实际处理前各唯一匹配原份额，再以阶段/终端记录证明完整完成 U；不得令 D/R/U 相等。组成未知或存在未包容游离液体使干态路线载体不合格。将各未完成/进场前/执行前处理线时钟区间直接专属于不可变原请求；逐项完整计量已含资源，包括准备、中断与等待。不采用质量时长插值或默认采样频率。完整 U 来源仅含已完成唯一份额阶段，并以有符号撤回接纳先前开放阶段；其余开放阶段继续保留。废物运输读取其原始运载测量相同 native_clock_ID/ledger_ID/record_ID，采用 calc_transport，并将接收方准备/最终处理阶段与之分开。 最终归一化前汇总：calc_custody 对实际毛移动和独立实测存量守恒；calc_treatment 用独立 U 及原生完整/部分来源；calc_transport 涵盖实物航段；各分子仅 /Q 一次。 记录实际无涂层牛皮纸袋组成/数量，并仅归 discarded_tea 或 shipping_residual 的一个闭合载体成员关系；不得两边加入或隐藏单独收集袋。原袋制造/运入仅归一个早期来源，直至明确接纳到后续来源并撤回旧阶段。用后保管/运输/处理仅归实物载体/本地服务，早期来源明确列出所排阶段 ID。共享袋在首次使用/用前损失时冻结各原受益方独立测绘预留内部 m3；已占与未占成员互斥，sum sack_reserved_m3_all=sack_usable_m3，残余归实名归属方。仅一次按 sack_reserved_m3_owner/sack_reserved_m3_all 分配完整原来源，不用晚期湿质量或未定义用途。实物归属方载体 kg 仍独立实测。来源/材料/成员证据不合格即不完整，不得假定纸袋或新增隐藏载体。 | kg; h; m3*h; t*km; km; 来源原生单位; kg; m3 | 每次收货/生成/状态转移；送出/退回/进场；实物处理起止/完成；期末 | 完整声明期间及全部原先/迟到事件、来源和寿命历史。 | 实际零售商/供应方/接收方及原实物来源时钟内每个共享受益方。 | 每参考流 | 经校准秤、皮重/状态/组成证据、原份额匹配、实际接收方/完成记录、完整阶段排除/来源闭合及有符号旧归属方/Q 历史。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_normalize | 所有清单行 | q_reference=q_owned/Q。q_owned 为该行声明单位下、最终参考归一化之前的实际采集或计算分子；仅除一次。输出 retail_service 为 Q/Q=1 Item(s)。若 Q=0，保留完整实际归属池，不发布归一化数据集。 | q_owned; Q; cp_events | q_reference |  |
| calc_native | 所有清单行 | V_full=V_native*B_native/D_native；V_target=V_direct_target+V_common*d_target/d_all，逐实际资源阶段独立证明 V_direct_all+V_common=V_full。B_native 为最终目标归属之前采用的全来源范围；D_native 为独立同来源/配置/状态/期间原生范围。仅当实际来源被证明已归目标并进入直接部分时才省略同一归属层。原生来源 V/D 和资源数量须与卡活动量区分。 | V_native; B_native; D_native; V_direct_all; V_direct_target; V_common; d_target; d_all | V_target |  |
| calc_clocks | web_compute; network_link; climate_service; hygiene_service; sanitary_service | duration_i=(end_i-start_i)/3600；E_owned=sum_i duration_i*capacity_i*owner_share_i。托管 capacity_i=实际预留物理核心；接入数量 capacity_i=1 个实物端口，owner_share_i=reserved_bandwidth_target/all_reserved_bandwidth；分区 capacity_i=实际净 m2；清洁 capacity_i=1 个固定班组，owner_share_i=assigned_person_h_target/all_assigned_person_h；卫生设施 capacity_i=1 个设施，owner_share_i=original_reserved_accessor_person_h_target/all_reserved_accessor_person_h。映射包含实际空闲/失败/空置预留；按各卡单位汇总实际归属暴露，不以任意 h 替代核心或面积。 | start_i; end_i; capacity_i; owner_share_i; cp_order; cp_site | E_owned |  |
| calc_payment | payment_attempt; payment_reserved | N_attempt=原归属方下实际执行的唯一 attempt_ID 计数；其已分配逐事件阶段向量直接求和，不给事件计数乘构建 V 时使用的时长份额。H_payment_open=sum 实际消耗专属原请求 duration_i*reserved_capacity_share_i，单位 h；以独立 D_h 还原同状态原生 V，先直接细分，再以实际预留物理 core*h 分配共同部分。进入执行时把已识别原开放阶段接纳进该实际事件向量，撤回旧开放交换并保留原始审计历史；不得在两边同时排除已接纳阶段。 | attempt_ID; start_i; end_i; reserved_capacity_share_i; D_h; V_native; adopted_stage_ID; cp_order | N_attempt; H_payment_open |  |
| calc_goods | tea_supplied | 各原盒 W_original=其实际原生 W_V*W_B/W_D，一次完成归属；I_original=原生 I_V*I_B/I_D 还原后按实际原装载/预留空间时长分配的唯一当前来源版本运入根阶段向量之和。根子航段用于构建/验证，不重复根向量。V_goods=W_original+I_original；C_owned=当前唯一 S/F 原盒计数；V_goods_owned=sum 当前 S/F 的 V_goods。这些向量已归原盒，不再乘 S/F 份额或除全盒原生计数。T 时计数与 V_goods 共同移交；O 保留不可归一化来源责任暂挂。标称净含量不是实际运输或残余 kg。 W_B 选择有记录的确切原盒原生范围，因此 W_original 已归原盒，进入直接部分，不再乘来源归属份额。保留独立 W_D、实际原生单位及全部原盒来源范围闭合。I_B 为实测根委托/航段/原归属方空间时长层之前采用的完整运入原生范围；明确已经归原盒的 I 来源须有证明，并改为进入直接部分。对这些已分配向量均不得再施加相同原盒份额。 | W_V; W_B; W_D; I_V; I_B; I_D; source_owner; S_F_T_O; cp_supply | C_owned; V_goods_owned |  |
| calc_assets | building_shell; storage_rack; packing_bench; handling_device; workstation; weighing_device; collection_vessel; packing_cutter | 逐实际实例先按独立原生 V_native_a*B_native_a/D_native_a 及一次实际来源供应方归属构建完整来源/供应方生命周期 V_a_full；该来源层不是最终目标寿命份额。在各生命周期阶段独立证明 V_a_direct_all+V_a_common_full=V_a_full，其中直接向量已最终分配至实名目标寿命归属方，并有完整全归属方证据。e_a=sum 互斥区间 duration_i*same_i_area_or_device*same_i_owner_share，采用 a_device_capacity 逐类原容量驱动；f_a=e_a/L_a；A_row=sum_a f_a；V_row=sum_a(V_a_direct_target+f_a*V_a_common_full)。不得给 V_a_direct_target 再乘 f_a。表面 e/L 均采用完全相同实际净 m2*h 几何；设备采用一个实物 device*h 时钟。维护全归属方累计历史、预期 L_a>=实际总量且 sum f_a<=1；退役时最终实际 E_a 替换 L_a，重算全部旧归属方/Q 历史。维修/终端变化替换原完整来源阶段，保持直接/共同闭合并重算相同完整寿命历史。 | e_a; L_a; V_native_a; B_native_a; D_native_a; V_a_direct_all; V_a_direct_target; V_a_common_full; start_i; end_i; same_i_area_or_device; same_i_owner_share; cp_assets; cp_vessels | A_row; V_row |  |
| calc_meter | local_ac | E_segment=indicated_close-indicated_open+signed_correction_kWh，限一个实际无复位电表分段。汇总实测复位/更换分段，不跨电表相减，也不另加复位修正。E_site_kWh=sum 归属直接分段+剩余共同分段*reserved_floor_m2_h_target/all_reserved_floor_m2_h，附共同照明/场地辅助用电的实测实际服务地面多边形和原全受益方预留映射，包括待机及闭店时段；设备专属消耗直接计量，非面积因果且未识别的共同负荷保持不完整。以独立全来源父表/子表证据一次排除已含供应方。MJ=3.6*E_site_kWh。共同能源为正而驱动分母缺失即不完整。 | indicated_open; indicated_close; signed_correction_kWh; reserved_floor_m2_h_target; all_reserved_floor_m2_h; cp_site | E_site_kWh; MJ |  |
| calc_pack | shipping_carton; packing_open | N_pack=唯一实物完成 prepared_object_ID 计数，包含已完成但失败/退回对象。原生完整来源使用独立 completed_all_Count，仅还原一次，再对剩余共同阶段构建 V_object=V_direct_object+V_common*reserved_device_h_object/all_reserved_device_h。已构建对象向量直接求和，不再给 V_object 乘另一个计数份额。各原组件制造/运入及外包装/芯管在实际收货/首次使用/用前损失 关口 归属；完成对象计数出现之前也不得遗漏来源。有效早期阶段保留于 calc_open，直至确切 stage_ID 被接纳、撤回并纳入完整完成来源。 | N_pack; completed_all_Count; V_direct_object; V_common; reserved_device_h_object; all_reserved_device_h; early_stage_ID; adopted_stage_ID; cp_pack | N_pack; V_pack_owned |  |
| calc_open | supply_open; packing_open; partial_treatment | H_open=sum 唯一专属原实物区间 duration_i*original_reservation_share_i，单位 h。各实际早期资源 r 有自身原生数量 B_r、独立 D_r 与 V_r（两者必需），还原 V_r*B_r/D_r；目标直接阶段加剩余共同原生阶段*original_reserved_clock_target/all_reserved_clock_all，形成 V_open。各驱动覆盖完全相同实际来源/状态/期间/配置，包括取消/未完成资源。H_open 是活动量，不能替代组件材料数量采集。开放至完成 stage_ID 迁移只对已接纳阶段撤回旧有效 V_open 与 H_open，保留全部原记录，并以有符号旧 Q/历史修正把相同实际资源纳入新完整来源。 此 h 分支要求其实际独立观测的专属实物时钟。任何此类时钟之前消耗的材料/来源阶段，须按 calc_early 使用相应已核实执行前指令服务行，并保留自身原生数量/V/D。不得编造正 h、把正材料资源藏在 h=0 之后，或将来源归属推迟至对象/U 完成。 | start_i; end_i; original_reservation_share_i; B_r; D_r; V_r; original_reserved_clock_target; all_reserved_clock_all; adopted_stage_ID | H_open; V_open |  |
| calc_transport | parcel_conveyance; waste_conveyance | 对各原始 native_clock_ID 及实际状态：duration_i=(end_i-start_i)/3600；space_time_owner=sum_i duration_i*reserved_volume_owner_i；H_owner=sum_i duration_i*reserved_volume_owner_i/all_reserved_volume_i。以独立全状态来源时钟范围仅一次还原 V_full_state=V_native_state*B_h/D_h；逐资源闭合后 V_owned=V_direct_owned+V_common_state*space_time_owner/space_time_all。H_owner 已含归属，不再乘份额；原生环境向量仍独立逐资源阶段分配。分别记录实际运输方式及载货 t*km/空驶 km/怠速 h，不造等价换算。即使无包裹装载，原请求/预留仍拥有已消耗空载/等待/执行前状态。 | start_i; end_i; reserved_volume_owner_i; all_reserved_volume_i; V_native_state; B_h; D_h; V_direct_owned; V_common_state; space_time_owner; space_time_all; cp_delivery; cp_recovery | H_owner; V_owned |  |
| calc_custody | discarded_tea; shipping_residual | 逐实际载体状态：predicted_close=observed_open_kg+generated_kg+physical_return_kg+retained_state_change_kg-dispatched_kg-confirmed_missing_kg；residual=observed_close_kg-predicted_close。全部存量观测及同一保留份额状态变化均为独立实际测量；正残差为实测存量额外盈余，负残差为不明短缺。二者不产生排放、转移、推定水/物种损失或来源份额。D_tea/D_pack=sum 实际匹配归属方送出毛 kg；退回另记毛事件，匹配原份额/状态，不假定质量不变，也不再次产生 W/I 制造。真实共享载体采用独立称量同状态各归属方份额；容器皮重另计。 | observed_open_kg; generated_kg; physical_return_kg; retained_state_change_kg; dispatched_kg; confirmed_missing_kg; observed_close_kg; cp_recovery | D_tea; D_pack; residual |  |
| calc_treatment | complete_treatment; partial_treatment | U_owned=sum 有终端完整完成证据、当前归原归属方的唯一原份额独立实测 pre_treatment_U_kg；独立 D_U=sum 相同来源/配置/状态的全来源完整完成唯一处理前 kg。V_full=V_native*B_U/D_U；完整 direct_all+common 闭合后，对剩余共同已完成阶段 V_owned=V_direct_owned+V_common*U_owned/U_all，U_all 独立覆盖同来源全部完成份额。收货 R 和送出 D 均不能代替 U。尚无 U 就消耗的实际来源阶段保留 calc_open 直接专属时钟及自身原生数量/V/D。后续完成时接纳确切原开放资源/阶段 ID，撤回旧有效部分交换，并把这些实际接纳阶段纳入完整 V；不得悄然丢失或重复。以一个守恒阶段注册表保留互斥载体运输、接收方准备/等待、最终处理及后续终端阶段归属。 | pre_treatment_U_kg; completion_ID; D_U; U_all; B_U; V_native; V_direct_owned; V_direct_all; V_common; adopted_stage_ID; cp_recovery | U_owned; V_treatment_owned |  |
| calc_early | supply_early; packing_early; treatment_early | N_early=以 first_actual_consumption_ID 激活、且仍有一个或多个归属执行前阶段的唯一实际约定 original_instruction_ID 计数；在不可变原归属池跨更新仅保留该计数一次，含取消。未消耗未来预订不贡献计数。只有实际约定原生指令来源单位为计数时，独立 native_all_instruction_Count 才是 D_native；底层资源使用各自实际原生单位/V/B/D。V_early=sum 已构建原指令阶段向量，来自直接归属实物数量，加上按第 7 节及 cp_order/cp_site/cp_assets/cp_delivery 相应固定来源类别原预留驱动分配的剩余共同资源来源。不得给已构建向量再乘指令计数份额。实际 h=0 且完整计数/U=0 不能消除这些已消耗早期阶段。进入处理/完成时迁移确切 adopted_stage_ID，撤回旧有效向量并保留全部原始记录；只要仍有任何原早期阶段就保留 N_early=1，否则也撤回旧计数。新的实物过程时钟只接纳真实执行且匹配的阶段；已关闭但消耗过阶段的取消指令仍为一次实际有界服务。全部修正替换原归属方/历史/Q，不开新队列。 N_early 与 V_early 为局部别名，以 row_id、各自 cp_early_supply/cp_early_pack/cp_early_treat、实际供应方/配置/来源及 original_instruction_ID 为键。各卡独立计算，绝不得把三项服务合计后复制到每张卡。 | original_instruction_ID; first_actual_consumption_ID; native_all_instruction_Count; D_native; B_native; V_native; adopted_stage_ID; withdrawn_stage_ID; cp_early_supply; cp_early_pack; cp_early_treat | N_early; V_early |  |
| calc_aliases | 所有清单行 | 派生别名读取实际不可变协议字段，不是虚构额外观测：capacity_i 为 calc_clocks 指定的 physical_core_count、实测 net_area_m2 或一个定义端点/班组/设施；same_i_area_or_device 为适用实测表面或一个实物设备；owner_share_i 来自原始同区间全受益方预留。d_target/d_all 为第 7 节及相应协议固定的逐来源类别驱动；E_zone 为归属分区 m2*h 之和，H_compute 为归属物理 core*h，H_link/H_hygiene/H_sanitary 为归属原生 h。reserved_floor_m2_h_target 与 all_reserved_floor_m2_h 由实测地面多边形及相同区间时钟推导。V_a 和 V_object 是还原/构建向量，不是独立采集的虚构原值。U_all 为全部实际同来源完整处理前份额，独立于 U_owned 记录。A_owned/q_owned 为各卡实际除 Q 前活动分子。 逐资源 B_r/D_r/V_r 为同一 native_resource_ID 和不可变 record_ID 的 B_native/D_native/V_native 字段，除已证明直接归属外，B_r 为目标归属之前的全来源范围。支付 D_h 为该相同原生来源独立实测状态小时 D_native；reserved_capacity_share_i 与 original_reservation_share_i 为其一个实物容量时钟记录的 owner_share_i。运输 V_native_state/B_h/D_h 对应该状态的 V_native/B_h/D_h 原件；space_time_target 为实名目标的 space_time_owner。V_direct_object 为实名 prepared_object_ID 下的 V_direct_target；原始 reserved_device_h_object/all_reserved_device_h 为独立汇总实际设备预留。D_U/B_U 为按完整处理前 kg 计的原生 D_native/B_native；B_U 为目标归属之前采用的完整全归属方范围，U_all 为独立称量且属于完全相同集合的已采用全归属方完成份额 kg，U_owned 为其实际目标子集。此映射不允许向量修正替代独立 D。 对资产，V_native_a/B_native_a/D_native_a 为相同 asset_ID/source_ID 原 V_native/B_native/D_native 记录，位于最终目标寿命归属之前；V_a_full 为还原的完整实例。V_a_direct_all/V_a_direct_target/V_a_common_full 为分别有证据的阶段归属记录，不是另一个完整 V。same_i_owner_share 对推车/容器为 reserved_m3_target_i/all_reserved_m3_i，对工作站/秤/切割工具一个槽位为 original_reserved_seconds_owner/original_reserved_seconds_all，对表面类别为实测互斥预留面积份额。在最终目标份额之前必须先核实原生/供应方原归属。 | physical_core_count; net_area_m2; start_i; end_i; owner_share_i; original_owner; source_ID; record_ID | derived_aliases |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | 所有清单行 | 各实际交换保留确切对象/状态/方向/类型/单位/原生计量；未绑定 UUID 须先核对官方当前或历史直读的角色/状态/属性/单位/介质才可绑定。计数/质量/能量支持不能绑定具体商品或服务。保留实际来源版本与哈希。 | 逐卡身份核对及来源/官方记录证据；不编 UUID。 |
| dq_coverage | 所有清单行 | 覆盖每次实际请求、取消/失败/部分/开放阶段、预留/空闲/闭店区间、归属方及实物份额；Q=0 和未匹配正来源池继续保留/不完整。闭合须涉及原始实物资源及原生 D 与 V 两者，不只表格平衡。不得缺失记零或重新归一分母。 | 全期间归属方/事件/资源覆盖及有符号来源/存量/时钟闭合。 |
| dq_metrology | 所有清单行 | 各实物数量/时钟/原生来源均明确仪器/序号、实际频率/触发事件/覆盖、校准、有符号修正、同步、不确定度与缺口。环境背景记录器不能证明未观测时段连续合规。从实际批次/标签/来源取得适用真实存储/搬运标准；不编造频率、容差或合规限值。校准/标准/能源/人员/运输资源须纳入已证明原生阶段。 | 可追溯仪器、来源计量及不确定度/覆盖记录。 |
| dq_updates | 所有清单行 | 迟到退货/政策关闭、来源 V/原生 D、来源归属、寿命、原组件或阶段迁移修正，须以有符号旧 Q 修正替换每个受影响原池/历史版本。来源分子变化不能替代独立实测 D；仅实际独立范围修正才改变 D。保留不可变原件，撤回失效有效贡献。 | 可复现版本化来源/事件/阶段/归属图及对全部先前下游记录的有符号重算。 |

## 9. 校验规则

| rule_id | Rule | source_ids |
| --- | --- | --- |
| v_reference | 逐最终参考验收按 cp_events 核对 SKU/封口/私人渠道/全额付款/实际门口签收及未定案件。分别核对 Q、C_owned、N_pack 以及全部失败/开放资源；不得令中间活动等于 Q。政策冲突处理或最终去向缺失则阻止完整性。 |  |
| v_sources | 逐实际来源核对原生 D 与 V 两者、确切配置/状态/期间/资源阶段、一次 B/D 还原、完整直接/共同闭合及固定完整全受益方驱动。完整来源/对象适用性要求全部必要底层实物资源/计量与去向，包括完成之前阶段；供应方名称或价格不足。 |  |
| v_history | 核对逐实例资产向量、同量纲寿命/暴露和完整历史份额闭合；每个资源事件一个原实物时钟；完整/开放迁移；独立实物 D/进场 R/完整 U；实物退回毛移动；原 S/F/T/O 商品责任；不得来源计数/向量分离或已含阶段重复。无法解释残差保持未解决。 |  |
| v_projection | 比较中英文实际解析身份、边界概化、参考限定项、卡名称/类型/方向/单位/基准、全部协议/计算/质量规则/来源以及完整支持的边界/分配/校验规则。全部强制源义务须正常投影；重新生成 structured，不手修。机械检查不构成现场验证、流绑定、科学批准或发布。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 由前景数据生成、纳入商品背景的零售服务过程。 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅用于已核实 SKU/状态/一次性私人网站快递到顾客门口路线，且全部声明原生来源/归属/去向 关口 完整。 |
| excluded_use | 全分类叶覆盖、贸易/批发、自提、订阅、准入类别外不兼容包装/商品、与增量服务等价、顾客冲泡、法律/安全批准或虚构现场/UUID 声明。 |
| required_metadata | 全部参考限定项；原盒/订单/来源/阶段/归属/历史版本；确切物料清单；实际场址/供应方/接收方/运输方式/状态；仪器/不确定度覆盖；Q 及全部开放/失败资源池。 |
| required_quality_disclosure | 未绑定身份；标称与实测值区分；政策冲突及实际逐订单处理；来源原生 D/V 证据；直接/共同闭合；条件不存在；寿命/退货/开放来源不确定度及 Q=0。 |
| update_trigger | SKU/包装/路线/政策变化、迟到验收/退款/退回、来源向量/原生范围/归属变化、资产寿命、校准或实际残余处理变化；以有符号替换重算原下游记录。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-623 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | CPC 3.0 上位组：邮寄/目录/互联网接受新货订单并到顾客门口交付；仅用于渠道范围。 |
| un-62327 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62327 | 子类包括 2391 咖啡/茶及 2392 加工香辛料/芳香料；不扩大本红茶子集。 |
| twinings-product | handbook | https://twinings.co.uk/products/english-breakfast-80-tea-bags | English Breakfast 80 Tea Bags；SKU EB0324-100；标称净含量 200 g；100% 红茶；纸盒/箔包装描述。仅为标称商品信息，不是实测质量、实际门店库存、交易、生命周期清单或默认包装物料清单。 |
| twinings-terms | handbook | https://twinings.co.uk/pages/terms-and-conditions | 供应方身份、实际订单确认/所确认发运、交付签收/风险、支付/所有权、取消和瑕疵退货时钟起点；保留逐订单实际版本及冲突处理，不宣称法律合规。 |
| twinings-shipping | handbook | https://twinings.co.uk/pages/shipping-policy | 英国快递签收、实际送出/失败/退回包裹 关口 及以订单/发运为起点的联系时钟。承运方名称/价格/广告天数不是实际运输方式/活动量或验收数据。 |
| twinings-refund | handbook | https://twinings.co.uk/policies/refund-policy | 交付起 14 天取消、通知起退回时钟、退货证据/实物收回退款 关口 及购买起瑕疵商品措辞；与 FAQ 比较实际订单版本。 |
| twinings-faq | handbook | https://twinings.co.uk/pages/faqs | 实际相反的收货起 30 天退回表述，以及未履约/分配包装/已发运地址变更 关口；不推定普遍冲突处理结果。 |
