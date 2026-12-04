---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-sugar-confectionery-and-bakery-products
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 原封小麦黄油手指酥饼盒英国私人住宅互联网到门零售

## 1. 范围与适用性

本候选方法覆盖小麦粉黄油糖盐烘焙厚手指形酥饼全新原封零售盒，每非经营网络订单恰一盒至英国本土住宅门口，适用受支持的route_admission及class_scope规则。品牌零售商、实际配方比例原料来源烘焙放行、块数标称实测盒装量、地区批次及完整盒内衬标签包装BOM定义g，不设Walkers/250g/12根/官网SHOP排他。完整原盒一服务，不是根数克重，须自身完整原盒原生供应来源，保留全部原服务商品关口。实际完整原料配方（含面粉全部子原料/强化成分）及批次标签须核，不套目录比例。排除混合铁罐不同配方冷链开食及TRADE企业批发转售自提；完整预裁纸派送组件逐件测量，无未计量集合。合同接受退货窗口案件条款版本事前固定，不默认商家政策。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-sugar-confectionery-and-bakery-products |
| classification_refs | CPC 3.0 62325; narrower |
| covered_products | 小麦粉黄油糖盐烘焙厚手指形酥饼全新原封零售盒，每非经营网络订单恰一盒至英国本土住宅门口；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他配方形状混合铁罐、TRADE企业批发转售采购自提取件点二手、冷冻现场烘焙开食重包 |
| representative_product | Walker’s Shortbread Fingers 250g，按标签核实际原厂盒批次配方包装版次，网页250g为名义值。；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 英国私人消费者网络下单→实际证据证明的合同接受→实际包装快递移动→私人住宅门口→案件结案；整项服务来源门槛固定如下。 |
| market_state | 全新原厂密封、阴凉干燥储存烘焙产品；厂家网页不证明现场库存交易或生命周期清单。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一盒 小麦黄油手指形酥饼的最终有效到门零售服务 |
| How much | 一个唯一最终有效原盒服务，通过 cp_acceptance 独立计 Q。 |
| How well | 正确批次标签配方包装、完好密封盒、实际买卖双方保质期要求、认证到门收货，无未解决解除交易或退回。 |
| How long or cycle | 从首个控制请求来源承诺，经发货全部尝试至按下单时实际条款截止最终结案，保留迟到变更。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一盒 小麦黄油手指形酥饼的最终有效到门零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际商品及批次; 实际配方与原厂包装版次; 全新密封状态; 单盒私人消费者互联网路线; 英国本土住宅门口地址; 收单确认及实际合同接受; 实际退货截止起算点日期; 来源批组及版次; 原始S/F/T/O历史; Q及观察日期; 所含服务合同阶段图; 实际原生V及D; 流绑定状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 一个服务准确为1 Item(s)，Q 独立计最终有效唯一原盒，不是 kg、总请求或营业额。 |
| single_denominator | 所有清单行 |  |  | 各清单数量基准为每参考流，基准类型 reference_flow。采集分子或原生活动按命名计算仅除 Q 一次，参考产出由 calc_reference 固定。实际质量、时间、面积时间和数量原生活动保持不同。 |
| source_metrology | 所有清单行 |  |  | 原生 B、独立 D 及目标责任活动须用相同实际物理单位状态门槛配置期间集合。完整来源 V 先恢复后乘目标份额，已归属向量不再次分配。实际物理时钟、校准质量及来源阶段责任遵从关联协议。 |

## 5. 系统边界

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| route_admission | 所有清单行 |准入任何实际合格厂家零售商g的全新原封小麦粉黄油糖盐厚手指形酥饼零售盒，批次核完整配方原料来源烘焙原厂包装版本。品牌装量块数可变，不设Walkers/250g/12根或官网SHOP排他门槛。每实际私人非经营网络订单仅一完整盒无其他品，英国本土适用住宅门口，自身供应原盒原生W/I和全部服务来源分母保留。排除TRADE企业批发转售采购、其他配方形状铁罐混合、自提取件点二手现场食品制造主动开食重包冷链。同原件后续合格再售须全原历史门槛。完整预裁纸包组件须单独供应测量原生来源，不能未计量混合包。实际订单发货法律接受退货条款版本起点截止、快递实际模式阶段资源须事前证据，品牌目录不证明运行场址包装LCI或适用案例政策。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 准入酥饼以小麦粉、黄油、糖和盐为基础；原始完整盒BOM须独立保留实际面粉全部子原料（含任何强化成分）及全部实际原料/来源比例。历史强化面粉配方不是通用组成或无添加认证；替代油脂、夹馅、涂层或未确认配方不在本类。 | un-cpc-623; un-cpc-62325; walkers-product; walkers-delivery; walkers-terms |
| class_scope | 所有清单行 | 可复用类别：小麦粉黄油糖盐烘焙厚手指形酥饼全新原封零售盒，每非经营网络订单恰一盒至英国本土住宅门口。品牌零售商、实际配方比例原料来源烘焙放行、块数标称实测盒装量、地区批次及完整盒内衬标签包装BOM定义g，不设Walkers/250g/12根/官网SHOP排他。完整原盒一服务，不是根数克重，须自身完整原盒原生供应来源，保留全部原服务商品关口。实际完整原料配方（含面粉全部子原料/强化成分）及批次标签须核，不套目录比例。排除混合铁罐不同配方冷链开食及TRADE企业批发转售自提；完整预裁纸派送组件逐件测量，无未计量集合。合同接受退货窗口案件条款版本事前固定，不默认商家政策。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-623; un-cpc-62325; walkers-product; walkers-delivery; walkers-terms |
| order_and_acceptance_gates | retail_service | 从零售商控制的首个网络请求以及原库存或来源承诺开始采集，纳入确认收单、失败或放弃请求、支付、取消、收货储存、拣选包装、发货、全部承运尝试、门口签收或经认证的收件记录、拒收、逆向移动及最终去向。历史Walker’s条款明确区分收单确认与发货时的合同接受；这仅为案例，不是所有卖方的通用接受关口。逐实际卖方/订单分别采集经认证的合同接受事件、收单确认和实物发货；无适用订单证据不得相互替代。每个原件历史在最终有效到门收货并按披露的实际合同退货或索赔截止及观察日期结案后结束。归档下单时条款；网页配送天数差异不是物理验收标准或清单因子。最终验收要求正确的密封盒、已核批次标签以及买卖双方实际声明的剩余保质期要求，不存在未解决的损坏、退回、拒收或全额解除交易。本 PCR 不虚构保质期、温度、宽限期或退货截止数值。 | walkers-terms; walkers-delivery |
| original_responsibility | merchandise_box; inbound_instruction; carrier_open_hours; retail_service | 使用冻结的 original_box_ID 和在移动前冻结的首次承诺零售收货批组 C（收货前遗失原件不要求实际收到），当前互斥状态为 S 最终有效消费者验收、F 不可逆失败或遗失或报废、T 可追踪转移、O 留存或未解决。独立采集当前证据版次处于 S 的唯一 original_box_ID 数量作为 Q。仅价格部分调整保留 S；完全解除交易即使没有实物移动也移除 S；实际退回移除 S，直到再次符合验收。重复配送和内部移动不增加 Q。商品包含型 W 为分配给 C 的全部原件从生产至工厂发货的完整原厂盒商品来源，包括成功及失败原件；运入 I 从同一工厂发货门槛至首次零售收货，并含实际未完成或取消运输所耗资源。W 与 I 各有独立环境分子。每原件只归属一次，保留 S/F/T/O 来源责任；遗失或从未拆开的原件仍保留生产与运入责任，退回、重新分配或转售不重复计入。后续证据替换原 C 的分子、Q、状态和来源版次并保留有符号修正。T/O 历史未完成来源及去向闭合则不完整，不能用新批组丢弃旧资源。 实际工厂发货与零售收货可能空间重合；须以原转移记录证明真正不存在实物运入，并保留任何实际准备装卸资源，不能为构造 I 虚构卡车运输段。 |  |
| complete_service_boundary | shelf_storage; staffed_station; ecommerce_hours; payment_request; payment_open_hours | 整项服务卡仅在取得实际有界合同或来源、明确原生范围 D，以及相同配置、期间和阶段集合的完整环境分子 V_source 后可用。此处固定范围，不留待后选：shelf_storage 负责有环境调节的货架储存及货架运行；staffed_station 负责有人值守的收货、管理、质量检查、称量、包装、标签打印、本地计算机网络摄像及员工福利设施；ecommerce_hours 负责远程网店、订单系统、网络及托管；支付卡负责外部授权、扣款、撤销及退款处理。各责任来源纳入实际公用工程、暖通供热燃料及制冷剂逸散、水、清洁与卫生、设备建筑制造安装、维修零件运输、校准参照与计时以及资产终端处理。不预设任何一项不存在或没有环境负担。不用工资、食物或通勤因子，实际员工人时仅作归属记录。实际合同、来源和数量须采集；收费发票或笼统的全部支持向量不能满足边界。缺失所含阶段来源、计量或正分母证据则数据不完整。 |  |
| packing_and_residual_boundary | carton_board; paper_cushion; paper_tape; address_label; waste_sack; residual_waste; waste_complete; waste_partial | 每张包装卡代表一种实际完整供应物组成：瓦楞纸板外箱、纤维素纸缓冲片、纸基胶粘条、附实际底纸的热敏纸不干胶地址标签或聚乙烯残余废物袋。核验包括胶层、涂层及衬层的实际物料清单，不得把复合物替换为纯纤维素。新原件的产品来源包含制造、原供应方包装、实际外包材或卷芯以及至首次零售收货的运入；复用原件按 packing_reuse_cutoff 的互斥当前来源及保留原制造责任分支，明确排除全部收货后外包材或组件的收集运输处理，由 residual_waste 及废物服务来源承担。在收货时以相同原始状态独立称量完整原件，通过 cp_components 在首次使用或使用前损失时归属整个原件。名义固定质量或湿态丢弃质量不能替代原始 kg。本路线采用真实封闭的残余固体载体，内含报废食品、原包装及丢弃的履约组件与袋体；完整复合载体只计一次，不另重复食品、所含胶或水。排除主动游离液体处理；未知释放或额外未纳入载体的废物流在明确修订 PCR 前不得声称完整。 |  |
| consumer_and_provider_separation | 所有清单行 | 纳入零售商负责的全部后续、重复及逆向运输，直到最终门口或声明的最终去向，分包亦同。排除有效到门完成后的顾客食用、家庭储存和顾客控制的出行，该排除不移除零售商履约。纳入现场最终报废原件及残余载体至实际完全处理；不授予回收、替代或财务抵扣。随验收商品离开的原厂包装属于 W，披露并排除消费者后续处置。原包装、货运、设施和废物阶段登记将每个实际资源事件归给唯一来源，已包含阶段不能再次作为独立交换。 |  |
| contract_clocks_and_out_of_profile | retail_service; outbound_instruction; carrier_open_hours |分别归档实际合同时钟；下列历史Walker’s案例仅在留存条款实际适用于该订单时采用：所留存条款9.1的问题通知要求为收货后2个工作日内，6.5撤回为收货后或分批货物最后收货后14日，7.2要求通知解除后14日内寄回，7.6退款为收到实物退回或更早收到寄出证明起14日。这些是不同的公开合同陈述，不是本 PCR 的法律判断或单一验收截止。记录各实际起算点日期例外及未解决权利案件，较短问题通知期届满不能自动使盒商品最终有效。改派取件点、错误顾客渠道或其他范围外结果保留为命名失败或不合格原责任，保留全部已耗资源，在后来有效到门验收前 Q 贡献为零；不得删除根或把资源移到新批组。 观察结果前冻结适用条款/有效日期以及各适用接受、问题通知、撤回、寄回、退款的触发事件/窗口/截止。其他合格卖方可有不同且有证据的触发点/时长；历史卖方条款或数字窗口均非默认，全部实际未结案件仍阻止关闭。 | walkers-terms; walkers-delivery |

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际完整原厂盒来源 W 至工厂发货，I 从此另起；零售请求来源承诺及每个实际所含服务来源明确。 |
| starting_condition_role | 包含商品的零售边界，不是增量贸易差额，也不是烘焙制造方法。 |
| product_classification_scope | 窄于62325烘焙糖可可糖果服务，仅限 route_admission。 |
| recursive_input_rule | 采购同类别零售服务须明确保留实际原 ID 及互斥来源阶段历史，不能默默递归或重复原 W/I。 |
| upstream_dataset_requirement | 实际完整门槛专属来源 V 及独立原生 D、组成配置期间地域、全部责任及所含阶段证据。 |
| disclosure | 披露批组截止、S/F/T/O、Q、实际供应接收合同、纳入登记、身份现场科学缺口及全部有符号历史修正。 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| stock | 原商品与运入责任 | required |  | 前景零售服务 | 每参考流 |
| online | 网络请求与支付处理 | required |  | 前景零售服务 | 每参考流 |
| fulfilment | 环境调节储存与有人值守履约 | required |  | 前景零售服务 | 每参考流 |
| delivery | 到门及逆向履约 | required |  | 前景零售服务 | 每参考流 |
| waste | 残余固体保管与管理 | required |  | 前景零售服务 | 每参考流 |

### 过程： 原商品与运入责任 （`stock`）

#### 输入

##### 产品流

###### 原厂密封小麦粉黄油厚手指形酥饼零售盒 （`merchandise_box`）

一个实际完整原厂盒，包含食品和原厂包装；W 终止于工厂发货并排除运入 I。全部原件包括 F 均独立于最终产出记录。 计算规则： `calc_goods`.

- 选定流： 原厂密封小麦粉黄油厚手指形酥饼零售盒
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： N_original / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_goods`
- 来源： `walkers-product`

###### 已结案原始工厂至零售承运指令服务 （`inbound_instruction`）

一次完整授权的原始运入根，按实际方式及地域纳入全部子段；仅结案根计此数量，开放已耗阶段进入 carrier_open_hours。 计算规则： `calc_roots`.

- 选定流： 已结案原始工厂至零售承运指令服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： N_inbound_roots / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_carrier_stock`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 网络请求与支付处理 （`online`）

#### 输入

##### 产品流

###### 完整托管网店及订单系统预留核心服务 （`ecommerce_hours`）

实际物理预留核心 h，包含实际网络存储及全部来源阶段，按 digital_reservation_ownership 保留未下单、放弃及空闲责任。 计算规则： `calc_digital`.

- 选定流： 完整托管网店及订单系统预留核心服务
- 流属性/单位： 预留时间 / h
- 数量规则： H_ecommerce / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_digital`
- 来源：

###### 完整终态支付接口请求服务 （`payment_request`）

一次供应方接受、类型明确且同质并有终态结果的原始接口请求，包括拒绝及退款，不用货币活动量。 计算规则： `calc_payment`.

- 选定流： 完整终态支付接口请求服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： N_payment / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_payment`
- 来源：

###### 已消耗未终态支付供应方预留服务 （`payment_open_hours`）

开放、中断或未终态请求已耗的实际物理供应方核心预留 h，排除未来未耗预订。 计算规则： `calc_payment`.

- 选定流： 已消耗未终态支付供应方预留服务
- 流属性/单位： 预留时间 / h
- 数量规则： H_payment_open / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_payment`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 环境调节储存与有人值守履约 （`fulfilment`）

#### 输入

##### 产品流

###### 完整环境调节货架储存服务 （`shelf_storage`）

按实际货架净支撑 m2*h 计的真实有界服务，包含明确设施货架及资源，不能用普通仓储费用替代。 计算规则： `calc_facility`.

- 选定流： 完整环境调节货架储存服务
- 流属性/单位： 面积时间 / m2*h
- 数量规则： H_storage / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_facility`
- 来源：

###### 完整有人值守履约工位预留服务 （`staffed_station`）

用于收货、质检、包装、本地信息设备、员工支持及管理任务的实际物理工位 h，包含完整资本运行计量来源；失败、闲置及部分任务保留实际原始责任。 计算规则： `calc_facility`.

- 选定流： 完整有人值守履约工位预留服务
- 流属性/单位： 预留时间 / h
- 数量规则： H_station / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_facility`
- 来源：

###### 完整瓦楞纸板运输外箱 （`carton_board`）

一种实际完整供应方外箱组成，在原始收货时独立称量，来源含供应方实际外包材，但排除其本地废物管理。 计算规则： `calc_components`.

- 选定流： 完整瓦楞纸板运输外箱
- 流属性/单位： 质量 / kg
- 数量规则： G_carton / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_components`
- 来源：

###### 完整纤维素纸缓冲片 （`paper_cushion`）

单独供应的完整预裁片，核实际组成来源及原收货 kg，不采用卷长或湿废物换算。 计算规则： `calc_components`.

- 选定流： 完整纤维素纸缓冲片
- 流属性/单位： 质量 / kg
- 数量规则： G_cushion / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_components`
- 来源：

###### 完整纸基胶粘封箱条 （`paper_tape`）

单独供应的完整预裁胶粘条，具有实际基材及胶来源，不是纯纸或不明胶带混合物。 计算规则： `calc_components`.

- 选定流： 完整纸基胶粘封箱条
- 流属性/单位： 质量 / kg
- 数量规则： G_tape / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_components`
- 来源：

###### 附底纸的完整热敏纸不干胶地址标签 （`address_label`）

单独供应的完整标签及底纸，按原来源状态计量；打印电力设备仅属 staffed_station。 计算规则： `calc_components`.

- 选定流： 附底纸的完整热敏纸不干胶地址标签
- 流属性/单位： 质量 / kg
- 数量规则： G_label / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_components`
- 来源：

###### 完整聚乙烯残余固体收集袋 （`waste_sack`）

实际整袋在首次使用或使用前损失时归属，来源含原供应方包装及运入；后续实物载体 kg 不再次构成袋体制造投入。 计算规则： `calc_components`.

- 选定流： 完整聚乙烯残余固体收集袋
- 流属性/单位： 质量 / kg
- 数量规则： G_sack / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_components`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

##### 基本流

### 过程： 到门及逆向履约 （`delivery`）

#### 输入

##### 产品流

###### 已消耗的开放承运指令预留服务 （`carrier_open_hours`）

未结案运入、后续或逆向指令的实际根预留时钟 h，保留原门槛及全部已耗阶段；各资源视图共享同一物理时钟记录。 计算规则： `calc_open_carrier`.

- 选定流： 已消耗的开放承运指令预留服务
- 流属性/单位： 预留时间 / h
- 数量规则： H_carrier_open / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_carrier_delivery`
- 来源：

###### 已结案原始到门或逆向配送承运指令服务 （`outbound_instruction`）

一个已结案的零售商负责发出、重送或逆向根服务，包括拒收及退回结案；计唯一根而非交付次数或子段。 计算规则： `calc_roots`.

- 选定流： 已结案原始到门或逆向配送承运指令服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： N_delivery_roots / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_carrier_delivery`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一盒 小麦黄油手指形酥饼的最终有效到门零售服务 （`retail_service`）

最终有效服务参考，不是实物包质量或总订单数。 计算规则： `calc_reference`.

- 选定流： 一盒 小麦黄油手指形酥饼的最终有效到门零售服务
- 流属性/单位： 物品数量 / Item(s)
- 数量规则： 1 Item(s)
- 数值来源模式： 固定值 (`fixed_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 方法公式 (`method_formula`)
- 采集协议： `cp_acceptance`
- 来源： `walkers-terms`; `walkers-delivery`

##### 废物流

##### 基本流

### 过程： 残余固体保管与管理 （`waste`）

#### 输入

##### 产品流

###### 完整残余固体收集及最终处理服务 （`waste_complete`）

按独立匹配的已完全处理原始处理前载体 U_waste kg 计的实际有界服务，覆盖其已证明互斥的原阶段，不以接收替代。 计算规则： `calc_waste`.

- 选定流： 完整残余固体收集及最终处理服务
- 流属性/单位： 质量 / kg
- 数量规则： U_waste / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_waste`
- 来源：

###### 已消耗专用未完成残余固体管理服务 （`waste_partial`）

实际专用原始管理请求预留 h，包含已耗入场前、收集、准备、等待及部分处理阶段，即使 U_waste=0。 计算规则： `calc_waste`.

- 选定流： 已消耗专用未完成残余固体管理服务
- 流属性/单位： 预留时间 / h
- 数量规则： H_waste_partial / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_waste`
- 来源：

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 含报废酥饼及包装的封闭残余固体袋 （`residual_waste`）

离开零售保管的实际完整复合载体，包括袋体和留存内容物，按总实物发出 D_waste kg 计；原始来源责任与实物保管为独立账本。 计算规则： `calc_waste`.

- 选定流： 含报废酥饼及包装的封闭残余固体袋
- 流属性/单位： 质量 / kg
- 数量规则： D_waste / Q
- 数值来源模式： 计算值 (`calculated_value`)
- 适用范围： 场址特定 (`site_specific`)
- 归一化基准： 每参考流
- 基准类型： 参考流 (`reference_flow`)
- 证据类型： 由采集计算 (`calculated_from_collection`)
- 采集协议： `cp_waste`
- 来源：

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| one_normalization | 所有清单行 | 优先直接物理细分，再共享。各原始物理活动及其环境分子须独立于 Q 定义，仅按独立计数的最终有效 Q 归一一次。Q=0 时保留全部实测活动和责任历史，但无归一结果。已按每参考流表达的来源不能再次除 Q，不重新归一未知责任比例，不重复乘来源组成或去向比例。全部实际受益方，包括失败、空载、空闲、待机、预留、闭店期间及残余责任者，留在原始共同单位分母中。 |  |
| facility_partition | shelf_storage; staffed_station | 储存与工位过程视图读取同一个不可变 facility_stage_ledger_ID/record_ID。每个原始资源阶段独立证明 V_direct_all + V_common = V_full，再按 V_target = V_direct_target + V_common * A_target/A_all 归属；A 为全部区域与责任者的实测净划定地面 m2 乘区间 h，共用通道、支持及闲置区域保留原始预留责任者。由此将共用建筑主体、固定装修及公用工程在来源范围间仅分割一次；已含卫生设施不能再次列为建筑组件。储存内部采用实测占用或预留货架净支撑面积 m2*h：每一 shelf_level_ID 内合并多边形并扣洞，再累加不同层，即使平面投影重叠。有人值守工位内部使用实际物理工位预留 h，并在地面层使用实际工位占地，不采用笼统容量比例。D_storage 独立计量各恢复来源范围的全部货架 m2*h，D_station 独立计量全部物理工位 h；责任 H 的边界和单位相同。存在正来源而 D 缺失或非正时不完整。 |  |
| capital_and_support_history | shelf_storage; staffed_station; ecommerce_hours; payment_request; payment_open_hours; inbound_instruction; outbound_instruction; carrier_open_hours; waste_complete; waste_partial | 服务所含资产须为真实完整实例，具有 asset_ID、物料清单、source_V_a、native_B_a/native_D_a，以及互不重复的制造安装、实际维修零件运输及终端处理生命周期分子 V_a。各类资产有同单位暴露 e_a 和独立证据支持的预期总寿命 L_a：建筑主体装修用实测净地面 m2*h；储存货架用实际各层净支撑 m2*h；包装工位、秤、打印机、扫描器、本地网络摄像和计时设备用实际物理设备 h；远程信息设备用实际物理预留核心 h；承运与处理设备用实际物理设备 h。在唯一外层物理时钟上 duration_i=(end_i-start_i)/3600。建筑 e_a=sum_i net_floor_m2_i*duration_i*source_scope_fraction_i；货架 e_a=sum_i net_level_support_m2_i*duration_i*source_scope_fraction_i，采用相同实际层集合；每个单一物理设备 e_a=sum_i duration_i*source_scope_fraction_i；远程信息设备 e_a=sum_i physical_reserved_core_count_i*duration_i*source_scope_fraction_i。每个净面积或核心数独立计量并匹配同一区间，不能在求和内重复整个外层时间线。这些 e_a 是最终 C 分配之前的整个原生来源范围暴露，不能是已归属 C 的暴露。保留全部历史责任者与期间，L_a 不小于实际累计暴露，f_a=e_a/L_a 且所有责任份额之和不大于1。一行含多个实际实例时，物理份额数量为 sum_a f_a，向量为 sum_a f_a*V_a，不能用代表性 V 替代。预期寿命、来源或维修修正须替换全部原始历史；退役时以实际最终暴露替换预期寿命并向旧 Q 传播有符号修正，不能把残余压给最后使用者。校准参照与计时的能源、证书及实际测试样品去向须纳入责任来源，具有原生 D 及人员运输归属；修正替换受影响阶段 V，不改变独立计量 D，除非 D 自身计量有误。 |  |
| staff_and_meter_closure | shelf_storage; staffed_station | 员工记录按原任务或预留责任划分唯一 person_ID/shift_ID 实际时间线，包括管理、质检、取消前准备、福利及有薪闲置；卫生设施访问须匹配同一实际使用者 person_ID 和 shift_ID，顾客及访客另有原始责任。电水母表按同仪器无重置分段、实际重置更换端点及真值减示值的有符号修正各计一次，仅扣减已证明包含的子表一次；独立互斥表相加。kWh*3.6 仅作一次 MJ 单位换算；外部输入水已经排除内部回用。暖通燃料、制冷剂、水与清洁剂组成及废水数量状态用实际来源阶段记录，不由库存残差推断。采集实际仪器、校准参照能源、不确定性及缺口。环境来源不能用稀疏背景记录器宣称连续储存合规；本方法不建立连续环境条件验收；要求此类连续验收的合同在另经审查并纳入可执行采样响应滞后空间时间误差标准前不在合格方法范围内，缺口不能变成合规。 |  |
| digital_reservation_ownership | ecommerce_hours | 固定来源单位为物理预留核心 h。每个实际主机核心区间记录时长及原租户预留比例，覆盖全部租户和未分配或空闲硬件。在零售商租户内，以同一区间实测含子调用 CPU 秒把预留核心区间划给原始请求责任者。完成、失败及部分请求均匹配原 order_ID 或保留的未下单访客或商品责任者；跨商品导航按本请求实测处理分段划分，不按最终收入。租户实际空闲且无执行 CPU 的区间，以同区间全部展示商品及保留非目录责任者的实测目录对象字节*h 划分；这是固定空闲容量预留规则，不能后选。H_ecommerce 为原区间核心 h 乘这些一次性比例的和，未知 CPU 或字节责任者不重新归一。V_ecommerce 与原生 D_ecommerce 覆盖相同物理核心时、配置及期间，包含一次托管网络存储硬件能源和维护。保留放弃浏览、无订单流量及已耗待机；仅未来尚未消耗的预订不是活动。 |  |
| payment_native_extent | payment_request; payment_open_hours | 原始已执行支付请求是供应方接受的一次明确授权、扣款、撤销或退款 API request_ID，并以供应方终态结果结束，包括拒绝或失败；尝试与重试各保留独立 ID 并连接原订单。按 V_pay*B_pay/D_pay 恢复每个同质完整原生来源，B_pay 为目标归属前全部采用的终态事件，D_pay 为独立计数的相同类型、配置和期间全部来源事件，再仅乘一次 target_event_count/B_pay。另记录开放、中断或未终态但已耗的供应方预留 h H_pay_open 及同范围全部责任者 D_pay_open；完整终态 V_pay 仅明确排除当前仍活动的开放、中断或未终态资源；经证明迁入终态后，原部分阶段纳入完整 V_pay。每个物理预留区间在授权时采集原请求或租户责任，以全部责任者预留核心比例和相同物理时钟计量，取消不抹去已耗时间。终态结案时完整来源承接相同原始原部分阶段 stage_ID/resource_record_ID 及全部实际资源，同时以原责任/C/Q 的明确有符号修正撤销旧活动部分交换及向量。保留不可变已耗原始小时及旧来源历史供审计，不能将实际历史消耗设为零。匹配迁移证明前请求仍不完整，不得同时从两支移除或同时在两支保留阶段。不用收费或结算金额作数量。 |  |
| carrier_root_and_stages | inbound_instruction; outbound_instruction; carrier_open_hours; waste_complete; waste_partial | 承运根 instruction_ID 为一次原始授权移动请求，从接受预留至签署交付、退回、拒收、处置接收或取消确认终态，包含全部子运输段及重复尝试。每个根已构建且已归属的向量仅求和一次，不能每子段复制，也不能再次除以全根 Count。用实际互斥载货、空载调位、空闲等待及准备阶段构建根向量。载货原生活动为实际吨*km，空载为实际车辆 km，空闲及执行前为实际物理车辆 h；各阶段在归属前均有该准确单位的独立全来源 V_stage 和原生 D_stage。本路线固定为空间受限：每次实际装载或重新包装测量包裹外部占用包围空间、所有其他包裹及已预留未使用承运立方容量；根载货份额为同运输段本根占用 m3/全部已预留及已装载 m3。空载、空闲及执行前按原授权时全部命名根和残余容量责任者的预留 m3 比例，不由后来装载倒推。先独立细分直接归属资源，再按 V_root_stage = V_direct_root + V_common_stage * driver_root/driver_all 分配；每实际资源须证明 direct_all+common=full。几何、责任或分母缺失则不完整。收货前 I 按实际运输方式地域，不继承收货后国内运输方式限制；广告承运商、费率或体积计费重量不是实际物理数量。 |  |
| open_carrier_extent | carrier_open_hours | 开放根保留全部实际已耗资源，包括取消前准备、失败发货、已预订且实际消耗的空载移动及等待，即使尚无载货段或完整根。原生范围为一次实际外层授权根预留时钟 h：H_open=sum_i duration_i*original_owner_fraction_i；各资源视图共享实际不可变 clock_record_ID，不能按每种燃料或设备阶段重复计时。V_open 和独立计量 D_open 覆盖该根预留范围、状态、期间的全部责任者；资源构建遵循 carrier_root_and_stages，因此 H 是活动，已归属的每根向量求和后不再做 H/D 分配。排除真正未来尚未消耗预订。后续根结案须替换原始阶段责任版次，开放与完整来源间不重复移动资源。 结案时将准确原 stage_ID/resource_record_ID 及全部资源迁入完整结案根向量，并以原C/Q有符号修正明确撤销旧活动开放贡献。保留原已耗小时及旧来源历史，不能两支都遗漏或重复保留该阶段。 |  |
| waste_independent_gates | residual_waste; waste_complete; waste_partial | 实物发出 D_waste kg、退回载体 kg、接收方入场 R_waste kg 和最终完全处理的唯一原始处理前份额 U_waste kg 是独立实测门槛，保留原份额、载体、请求及责任 ID 和实际同状态计量。D_waste 是真实出库完整载体的总移动，不是 U；接收不代表完全处理。退回子集须有自身匹配的称量份额和状态，不能假定质量比例不变。库存预测为期初+产生+实际退回+独立计量的相同留存份额状态变化-发出-确认遗失；实际期末独立观察，残差=实测-预测并明确符号，不生成排放或转移。完整废物服务只包含匹配完全处理 U 的实际收集、运输、入场前、准备、处理及终端阶段；其独立原生 D_complete 为相同范围状态的全部完成 U kg。完整 U 尚未存在前，保留实际专用原管理请求预留 h，以及每项已耗收集准备部分处理资源，包括未处理等待，区别仅未来预订容量。部分来源要求直接专用细分，具有连续起止事件谱系及完整计量资源覆盖；共享资源不能直接分离时不准入。对目标归属前采用的完整来源 B_complete kg，先独立恢复 V_complete*B_complete/native_D_complete_kg，在每个实际资源证明 complete_direct_all+complete_remaining_common=restored_complete。目标向量为 complete_direct_C+complete_remaining_common*(complete_owner_U_kg/B_complete)，绝不是完整恢复 V 乘该比例。真正全部归目标的专用完整来源还须独立证明 B_complete=complete_owner_U_kg 及 direct_C=restored_complete，不能假定约分。部分来源逐个采用实际原专用请求或份额范围，独立计量并证明 B_partial=H_waste_partial、native_D_partial_h、direct_all=direct_C=restored_partial，依直接实测资源及全部责任闭合证明 remaining_common=0。不能先把其他责任者混入该来源再重复分配其直接资源。U 仅在唯一标识的整个处理前原载体份额全部最终完成后计入；分拆子份额保留谱系，部分完成碎片不能构成父 U。后续完全完成时，完整来源承接准确的原部分资源及阶段 ID 和全部实际资源，按原责任/C/Q有符号修正明确撤销旧活动部分交换向量，同时保留不可变原已耗 h 及旧历史。两支分子准确闭合到整个原合同一次，不能两支均消失或均保留同阶段。袋体来源在首次使用时即承担，即使 U=H_partial=0。 |  |
| packing_reuse_cutoff | carton_board; paper_cushion; paper_tape; address_label; waste_sack | 官方配送页允许包装复用，不能默认每箱每片均为新品。每次当前供应收货记录 new_reused_status、不可变 original_piece_ID、receipt_cycle_ID、独立称量的当前周期来源 m0_piece_kg及状态、原始制造 m0_origin_kg及其状态来源责任者，并记录全部实际复用维修分拣转移事件。固定采用原来源责任一次且无替代抵扣：新原件具有完整制造供应方包装及运入 V_component；已证实复用原件保留已计制造及最初运入在原责任者名下，不再计入。其当前复用组件来源 V_component 仅含独立证据证明的实际新增分拣维修本次转移及包装至本次收货阶段，具有自身实测同状态原生 D_component_kg，明确排除旧已归属阶段。G_row 为该周期仅承诺一次的实际整件本周期收货 kg，复用湿态或当前 kg 不恢复旧制造 m0。无边界跨越的内部复用是实物保管记录，不是第二次产品投入活动，但新增维修转移资源仍进入当前完整责任服务来源。先前制造责任未知或新增阶段未知则不完整，绝不假定零。收货后本地残余去向始终排除在组件 V 外，准确一次进入实际残余载体及废物服务。同一密封包裹重复配送不是再次包装使用，实际拆开重包周期保留自身证据及新增组件消耗。 |  |
| native_resource_subledger | 所有清单行 | V 符号是实际可检查的基本流产品废物清单分子，不是货币或不透明标量。每一个物理来源资源阶段保留不可变 resource_record_ID、source_ID及版次、stage_ID、原对象责任、输入输出方向、Product/Waste/Elementary类型、准确组成状态介质、属性原生单位、独立采集原数量、仪器校准能源原生 D 证据、直接共用范围及所含排除阶段。支持的整项服务卡仅在准确实际合同范围内包含这些资源记录，不能留待建模者选择服务内容。实际观察来源原子流及不确定性保持可检查；缺失原生资源身份数量或阶段排除使完整来源不可用。 |  |
| source_scope_before_target | 所有清单行 | 各公式分别作用于每个实际 source_ID及版次、配置、阶段、期间，再求和；不能用代表向量替代真实异质来源。facility_partition 的 V_target/A_target 指最终批组归属之前的整个储存或工位来源范围，A_all 包含全部物理区域。因此所含资本 e_a 是该整个来源范围暴露，其全历史责任者为来源范围；原生服务 H_service/D_service 再作为不同子层将最终原批组 C 准确归属一次。不能把已归属 C 的资源放进完整 V_source 后再次乘 C 份额。最终批组直接物理细分以自身实际完整专用来源范围表示，独立计量并证明 D_service=H_service 及全部责任闭合，不能把已归属向量放入共享来源。共享来源只含独立证实的剩余共用阶段。公式求和这些不同专用及共用来源结果，不对直接责任向量再次施加目标比例。商品 W 包含实际分配的工厂发货或三级包装一次，排除货运 I；此包装复用于履约时按 packing_reuse_cutoff 保留其已归属的原制造来源。 |  |
| digital_cohort_mapping | ecommerce_hours | 全部所选商品的失败、放弃、未下单流量及实际已耗空闲支持仍属该商品服务责任，不能在 Q 分母后作为排除残余。已连接原订单的请求继承原 C。对未下单商品请求或空闲商品目录对象，在同一区间冻结实际目录库存预留图，按 C_catalogue_reserved_stock_m3/all_SKU_catalogue_reserved_stock_m3 把已归商品资源或核心 h 分到各承诺原 C，包括实际在途收货前承诺库存和未用预留容量责任者。对真正非目录且未下单的共用对象请求，先按同区间全部商品目录字节*h图，再按该商品原库存预留图；这是不同连续责任层，不能再次分 CPU。由人员认证预留记录及实际测得原库存几何定义 m3，不用广告尺寸或最终销售。保留其他全部商品批组及非商业用途责任者。原图缺失、正资源未分配或分母非正时受影响完整数据不完整，不能重新归到成功订单。calc_digital 的最终 request_or_idle_owner_fraction 为这些明确适用连续比例的乘积，已连接原订单 C 的请求只有实际原责任证明才跳过商品批组层。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | delivery | retail_service | 不可变原始计量来源记录 | ledger_ID; record_ID; original_box_ID; cohort_C; order_ID; request_ID; lot; label_revision; address; channel; customer_purpose; dispatch_at; acknowledgement_at; receipt_at; signature_evidence; accepted_state; governing_terms_ID; terms_effective_dates; contract_acceptance_event; contract_acceptance_at; actual_return_window; contractual_cutoff_origin; actual_cutoff; observation_at; return_ID; cancellation_ID; financial_status; S_F_T_O; previous_version; problem_notice_origin; problem_notice_date; withdrawal_receipt_origin; withdrawal_date; return_notice_origin; actual_return_sent_at; refund_return_or_evidence_origin; refund_at; access_point_diversion; out_of_profile_owner_ID | 零售订单负责人读取不可变原订单、库存、承运及顾客记录，核私人非经营网络用途和严格一盒商品。连接原 ID 与经认证到门证据和实际条款。独立于财务记录 S/F/T/O，按唯一当前 S 计 Q，保留原批组版次历史，不重复转售。声明截止遵从实际条款及起算点，含归档条款的发货接受区别；未解决及迟到案件保持开放，修正时重述旧 C/Q。 执行 contract_clocks_and_out_of_profile 的独立时钟及不合格责任，不能以一个笼统截止合并。 | Item(s)；UTC时间戳 | 每次请求、发货、交接、拒收、退回、财务修正、原状态转移及期末 | 全部原件及尝试，包括无产出及历史重述 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 实际标签配方包装照片、原条款、收件证明及有符号变更轨迹；网页不是交易或实测质量 |
| cp_goods | stock | merchandise_box | 不可变原始计量来源记录 |ledger_ID; record_ID; original_box_ID; cohort_C; factory_dispatch_ID; retail_receipt_ID; original_state; source_ID; source_version; V_W; B_W; D_W; all_original_count; target_original_count; source_gate; S_F_T_O; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure; asset_class; net_floor_m2; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction; configuration_g; recipe_revision; ingredient_BOM_ID; flour_subingredients; manufacturing_release_ID; original_pack_BOM_ID; measured_box_net_kg; measured_box_gross_kg |供应方与零售保管方独立对账实际原件数量及工厂发货门槛。取得完整食品加原厂包装 V_W 和独立实测原生全来源 D_W，B_W 为目标归属前采用的完整来源原件数量；先恢复 V_W*B_W/D_W，再仅按 target_original_count/B_W 归属一次。W 不含运入阶段。遗失、退回及转售均保留原来源责任，披露收货未知，不以标示250g替代。 准入前冻结实际配置g、配方版次、面粉全部子原料/强化成分、原料及原始盒/内衬/标签BOM和烘焙放行；独立称量实盒净/毛kg，不用目录装量。 |Item(s)；原生来源范围；环境清单分子; measured_box_net_kg/measured_box_gross_kg: kg | 每次工厂发货、零售收货、原件状态转移及来源历史修正 | 全部原盒，包括 F/T/O 及收货前遗失原件 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 实际来源清单及原生 D 计量、原装货收货记录和来源阶段排除证明 |
| cp_facility | fulfilment | shelf_storage; staffed_station | 不可变原始计量来源记录 | facility_stage_ledger_ID; record_ID; service_contract_ID; source_ID; source_version; zone_ID; net_floor_m2; shelf_level_ID; support_polygon; hole_polygon; station_ID; device_ID; asset_ID; asset_BOM; V_source; B_source; D_storage; D_station; H_storage; H_station; interval_start; interval_end; reservation_owner_ID; direct_resource_records; common_resource_records; asset_native_B; asset_native_D; V_asset; e_asset; L_asset; cumulative_exposure; repair_ID; terminal_ID; person_ID; shift_ID; sanitary_access_ID; meter_ID; no_reset_segment; start_reading; end_reading; replacement_endpoint; signed_correction; metrology_source_ID; metrology_energy_state; metrology_native_D; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; shelf_cell_ID; shelf_cell_net_support_m2; C_reserved_stock_m3; all_cell_reserved_stock_m3; C_station_reserved_fraction; all_owner_station_reservation_map; asset_class; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction | 设施运营方测绘净地面及每层货架；以原始 UTC 端点确定实际区间。两过程视图读取同一个不可变原始资源阶段记录；供应及接收记录各保留自身来源。实测直接资源及独立证明的共用资源遵从 facility_partition。读取真实完整服务合同、来源 V 及独立全来源 D，先恢复采用 B/D，再仅乘目标 H/B，H 和 D 同单位同成员集合。资本按每实际资产及全部历史 e/L 遵从 capital_and_support_history。人员卫生和计量遵从 staff_and_meter_closure。收费或未知暖通不存在证明不能替代记录。 在区间、堆叠或预留变化时测量各货架单元全部责任原库存预留 m3及净支撑m2，严格按 calc_facility 得到目标 H_storage，包含未用预留及残余责任。不能对仅目标净面积重复乘目标份额。读取实际物理工位全部责任原预留以得 C_station_reserved_fraction。 | m2；s；h；m2*h；各原生资源按独立记录单位；环境清单分子 | 每次收货库存预留、安装、区间、占用预留变更、人员访问事件、表计端点重置更换、校准维修终端事件及期末 | 全设施及每责任者资产区间，包括共用空闲待机闭店时间，不限于成功包装 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 实际服务范围、资源来源成员、实测几何时钟、原资产物料寿命维修去向及校准能源状态原生 D 证据 |
| cp_components | fulfilment | carton_board; paper_cushion; paper_tape; address_label; waste_sack | 不可变原始计量来源记录 | component_ledger_ID; record_ID; original_piece_ID; row_ID; composition; supplier_pack_ID; wrapper_core_ID; receiving_state; m0_piece_kg; first_use_ID; pre_use_loss_ID; owner_ID; measured_current_kg; G_carton; G_cushion; G_tape; G_label; G_sack; source_ID; source_version; V_component; B_component_kg; D_component_kg; scale_ID; tare; calibration; signed_correction; source_fate_stage_registry; new_reused_status; receipt_cycle_ID; m0_origin_kg; origin_state; original_source_owner_ID; prior_assigned_source_ID; current_reuse_stage_ID; boundary_crossing; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure; asset_class; net_floor_m2; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction | 收货保管方在校准秤上独立去皮称量原始收货状态的完整预裁物，按 original_piece_ID 冻结 m0 后才能首次使用。包装保管方记录实际整件首次使用或使用前损失及责任者；各 G_row 为唯一已承诺 m0 kg 之和，仅计一次。后续湿态当前 kg 仅作质检。未动库存、已承诺、转移及遗失原件构成互斥来源状态守恒，不是湿态库存平衡。供应方提供实际完整复合物制造包装运入 V_component 和独立同状态 D_component；先恢复 V_component*B_component_kg/D_component_kg，再按目标原件责任份额 G_row/B_component_kg。B 为目标归属前完整采用原始 kg。原外包材卷芯来源及收货后实物去向明确互斥，必需数据缺失保持不完整。 执行 packing_reuse_cutoff：m0_piece_kg 是当前实际供应来源收货状态，对新原件等于原始 m0_origin_kg；复用来源周期另有独立当前 kg 及互斥当前阶段 V/D。先前已归属制造保留原责任，不由复用 kg 恢复。当前外部输入原件及内部复用分别记录。 G_row 只包含实际跨边界的本次供应原件，按 receipt_cycle_ID 仅承诺一次；内部复用保留实物保管使用，不增加另一 G。本次转移维修阶段若已在承运或设施来源中，须以原 stage_ID 证明从复用产品 V 明确排除。 | 固定原收货状态kg；原生来源kg；环境清单分子 | 每个完整原件收货、首次使用或使用前损失、实际退回转移、状态变化及期末 | 每个实际完整原件及供应方外包材卷芯，包括库存损失责任者 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 实际组成物料、原始质量去皮校准、来源原生 D 与 V 及原责任去向闭合 |
| cp_digital | online | ecommerce_hours | 不可变原始计量来源记录 | digital_ledger_ID; record_ID; host_ID; physical_core_ID; interval_start; interval_end; tenant_ID; tenant_reserved_fraction; request_ID; order_ID; original_box_ID; cohort_C; SKU_ID; request_status; inclusive_CPU_s; catalogue_object_ID; object_bytes; object_duration_h; idle_owner_ID; all_owner_core_h; H_ecommerce; source_ID; source_version; V_ecommerce; B_ecommerce; D_ecommerce; source_stage_registry; instrument_ID; calibration; metrology_energy_state; metrology_native_D; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure; asset_class; net_floor_m2; catalogue_cohort_reservation_ID; C_catalogue_reserved_stock_m3; all_SKU_catalogue_reserved_stock_m3; same_interval_all_SKU_object_byte_h; final_request_or_idle_owner_fraction; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction | 托管运营方与零售商保留经认证的原预留、CPU及目录日志和同步物理时钟，再执行 digital_reservation_ownership。H_ecommerce 与全来源 D_ecommerce 独立汇总相同成员集合物理核心 h。V_ecommerce 包含已定义云网络存储资产计量阶段一次；B_ecommerce 为目标归属前采用的全来源物理核心 h。先恢复 V_ecommerce*B_ecommerce/D_ecommerce，再仅乘 H_ecommerce/B_ecommerce，不再按请求数量归一已分配日志。CPU字节责任缺失或正空闲无分母时不完整。 对所选商品未下单放弃及非目录资源执行 digital_cohort_mapping，在 Q 前保留原 C 图及每个不同责任层。 | s；byte；byte*h；物理预留核心h；环境清单分子 | 每个请求尝试、主机区间、预留目录变更、取消部分状态及期末 | 全部实际主机核心租户商品及未下单责任者，含完整待机失败请求 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 供应方原生清单及 D、原时钟预留 CPU字节记录、全部责任闭合及计量来源证据 |
| cp_payment | online | payment_request; payment_open_hours | 不可变原始计量来源记录 | payment_ledger_ID; record_ID; provider_ID; request_ID; request_type; order_ID; original_box_ID; cohort_C; accepted_at; terminal_at; status; retry_parent_ID; N_payment; V_pay; B_pay; D_pay; physical_core_ID; interval_start; interval_end; original_reserved_fraction; H_payment_open; V_pay_open; B_pay_open; D_pay_open; source_version; stage_ID; previous_partial_stage_ID; metrology_source_ID; metrology_energy_state; metrology_native_D; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure; asset_class; net_floor_m2; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction | 支付供应方提供实际已接受请求日志、独立全来源原生事件数量、来源 V 及物理预留时钟；零售商连接原责任。执行 payment_native_extent，保留完整及部分独立来源阶段和全部责任者核心预留比例，每 h 只由自身实际区间求一次。部分来源先恢复 V_pay_open*B_pay_open/D_pay_open，再仅乘 H_payment_open/B_pay_open。全部原生数量核心配置期间阶段须匹配；仅终态发票总数而无原生 V/D 及开放阶段资源不充分。 | 按请求类型的Item(s)；物理预留核心h；环境清单分子 | 每次已接受接口请求、重试、终态结果、已耗预留区间、中断结案及期末 | 全部供应方请求预留，包括失败退款取消及未终态责任者 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 实际接口结果、来源阶段原生 D 与 V、不可变预留时钟及全部责任记录，不用费用因子 |
| cp_carrier_stock | stock | inbound_instruction | 不可变原始计量来源记录 | carrier_ledger_ID; record_ID; root_instruction_ID; root_role; child_leg_ID; original_box_ID; parcel_ID; request_ID; source_version; authorization_at; terminal_at; root_status; loading_gate; load_state; parcel_external_m3; all_reserved_loaded_m3; original_authorized_m3; all_authorized_m3; loaded_kg; actual_distance_km; vehicle_ID; clock_record_ID; interval_start; interval_end; original_owner_fraction; stage_ID; V_stage; B_stage; D_stage; direct_root; direct_all; remaining_common; allocated_root_vector; N_inbound_roots; N_delivery_roots; H_carrier_open; V_open; D_open; calibration; metrology_energy_state; metrology_native_D; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure; asset_class; net_floor_m2; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction | 承运方保留实际根子段包裹装载几何、时钟、地点方式、距离及实测实际 kg；责任预留在授权时冻结，只能凭原证据版次修正。执行 carrier_root_and_stages 和 open_carrier_extent。各原始全来源 V_stage 有自身原生单位的独立实际 D_stage，先恢复 B_stage/D_stage，再做不同的直接共用责任层。每个结案根已归属向量仅求和一次，Count 活动独立，开放向量及时钟 h 保留且不再除全根 D。库存视图拥有原运入记录，配送视图拥有后续逆向开放记录；同一物理事件交叉引用同一个不可变 carrier_ledger_ID/record_ID，不新增测量。 | 根指令Item(s)；kg；m3；km；tonne*km；物理车辆h；根预留h；环境清单分子 | 每次授权取消、装卸重新包装、运输段方式变更、物理时钟区间、交付尝试、拒收退回终态及期末 | 全部原根运输段责任者，包括无载货段、空载闲置部分失败活动及收货前国际阶段 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 实际几何、原预留图、原生阶段 V 及 D、方式距离时钟及完整根部分责任 |
| cp_carrier_delivery | delivery | outbound_instruction; carrier_open_hours | 不可变原始计量来源记录 | carrier_ledger_ID; record_ID; root_instruction_ID; root_role; child_leg_ID; original_box_ID; parcel_ID; request_ID; source_version; authorization_at; terminal_at; root_status; loading_gate; load_state; parcel_external_m3; all_reserved_loaded_m3; original_authorized_m3; all_authorized_m3; loaded_kg; actual_distance_km; vehicle_ID; clock_record_ID; interval_start; interval_end; original_owner_fraction; stage_ID; V_stage; B_stage; D_stage; direct_root; direct_all; remaining_common; allocated_root_vector; N_inbound_roots; N_delivery_roots; H_carrier_open; V_open; D_open; calibration; metrology_energy_state; metrology_native_D; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure; asset_class; net_floor_m2; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction | 承运方保留实际根子段包裹装载几何、时钟、地点方式、距离及实测实际 kg；责任预留在授权时冻结，只能凭原证据版次修正。执行 carrier_root_and_stages 和 open_carrier_extent。各原始全来源 V_stage 有自身原生单位的独立实际 D_stage，先恢复 B_stage/D_stage，再做不同的直接共用责任层。每个结案根已归属向量仅求和一次，Count 活动独立，开放向量及时钟 h 保留且不再除全根 D。库存视图拥有原运入记录，配送视图拥有后续逆向开放记录；同一物理事件交叉引用同一个不可变 carrier_ledger_ID/record_ID，不新增测量。 | 根指令Item(s)；kg；m3；km；tonne*km；物理车辆h；根预留h；环境清单分子 | 每次授权取消、装卸重新包装、运输段方式变更、物理时钟区间、交付尝试、拒收退回终态及期末 | 全部原根运输段责任者，包括无载货段、空载闲置部分失败活动及收货前国际阶段 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 实际几何、原预留图、原生阶段 V 及 D、方式距离时钟及完整根部分责任 |
| cp_waste | waste | residual_waste; waste_complete; waste_partial | 不可变原始计量来源记录 | waste_ledger_ID; record_ID; original_portion_ID; carrier_ID; sack_original_piece_ID; original_box_ID; request_ID; owner_ID; origin_cohort_C; stage_ID; state; tare_kg; gross_kg; whole_carrier_kg; open_kg; generated_kg; physical_return_kg; measured_state_change_kg; D_waste; confirmed_missing_kg; observed_close_kg; R_waste; U_waste; completion_evidence; native_D_complete_kg; V_complete; B_complete; complete_owner_U_kg; clock_record_ID; interval_start; interval_end; H_waste_partial; native_D_partial_h; V_partial; B_partial; direct_resource_meter_records; partial_stage_history; source_version; scale_ID; calibration; metrology_energy_state; metrology_native_D; resource_subledger; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure; complete_direct_C; complete_direct_all; complete_remaining_common; partial_direct_C; partial_direct_all; partial_remaining_common; matched_migration_ID; superseded_partial_contribution; signed_original_C_Q_correction; asset_class; net_floor_m2; native_extent_ledger_ID; native_extent_record_ID; native_extent_instrument_ID; native_extent_unit; native_extent_start; native_extent_end; native_extent_readings; native_extent_signed_correction | 保管方与接收方在自身实际门槛用校准仪器独立称量毛重皮重和完整载体；袋体包含在整载体，可重复称重容器皮重排除。保留实际退回子集 ID 和状态。执行 waste_independent_gates，不假定 R=D 或 U=R。完整来源采集独立原生全部完成 U 的 D_complete、实际 V_complete 和目标归属前采用 B_complete kg，先恢复 V_complete*B_complete/native_D_complete_kg，证明实际各资源 direct_all+remaining_common 闭合，再仅按 direct_C+remaining_common*complete_owner_U_kg/B_complete。部分来源用唯一专用物理原请求时钟，H 为实际起止小时之和，不以共享资源后选替代；每来源记录的原生 D_partial 独立计量恰好一个实际原专用请求或份额范围，相同状态期间来源成员，并独立证明 B_partial=H_waste_partial。完整直接资源仪器及谱系重建实际 V_partial，包含 U=0 时已耗非处理资源。先恢复 V_partial*B_partial/native_D_partial_h，独立证明 partial_direct_all=partial_direct_C=restored_partial 且 remaining_common=0，保留此 direct_C，不再乘目标比例。后续完成将准确这些资源阶段ID及全部资源迁入完整来源，按原C/Q有符号修正撤销旧活动部分贡献，保留原小时及旧历史；运输在本服务内按实际承运阶段方法核算，不再进入 outbound_instruction。 | 同状态整载体kg；原始处理前kg；专用请求预留h；各原生资源按独立记录单位；环境清单分子 | 每次产生、发出、实际退回子集、转移入场、状态变化、专用资源起止处理事件、最终完成及期末 | 全部原载体份额及请求阶段，包括 U为零、历史库存和未处理消耗 | 实际供应零售接收方、全部物理责任者及原来源阶段 | 每参考流 | 原始独立称量状态校准、实际完全处理凭证和唯一 U 匹配、专用时钟资源原生 D 与 V 及阶段闭合 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_goods | merchandise_box | N_original=count_unique_C_original_box_ID; a_goods=N_original/Q; V_goods=(V_W*B_W/D_W)*(target_original_count/B_W)/Q. 全部原件数量及原生 V 和 D 均为独立计量，原来源守恒及重述遵从 original_responsibility。 W 明确排除运入 I。 | N_original; Q; V_W; B_W; D_W; target_original_count | a_goods; V_goods |  |
| calc_components | carton_board; paper_cushion; paper_tape; address_label; waste_sack | G_row=sum_unique_boundary_crossing_committed_cycle_m0_piece_kg; a_row=G_row/Q; V_row=(V_component*B_component_kg/D_component_kg)*(G_row/B_component_kg)/Q. row 为准确组件卡，不是新混合物。B 为目标责任前完整采用来源 kg；当前实物状态独立于原来源 kg，产品 V 排除本地去向。 | m0_piece_kg; first_use_ID; pre_use_loss_ID; G_carton; G_cushion; G_tape; G_label; G_sack; V_component; B_component_kg; D_component_kg; Q | a_row; V_row |  |
| calc_facility | shelf_storage; staffed_station | duration_i=(interval_end_i-interval_start_i)/3600; H_storage=sum_i shelf_cell_net_support_m2_i*duration_i*(C_reserved_stock_m3_i/all_cell_reserved_stock_m3_i); H_station=sum_i duration_i*C_station_reserved_fraction_i; a_service=H_service/Q; V_service=(V_source*B_source/D_service)*(H_service/B_source)/Q. 来源 V 在原生范围恢复前按 facility_partition、capital_and_support_history 和 staff_and_meter_closure 构建，使用每实例求和和同单位全部责任全来源 D；H 不按每资源重复。 每个货架单元独立测量全部预留库存包围体积，包含未使用预留容量及残余责任者；C_reserved_stock_m3 是原C部分，all_cell_reserved_stock_m3 为全部责任总量。因此不对已归C面积再次乘C比例。货架支撑多边形及洞对应其实际层。工位比例取自完整全部责任物理工位图的实际原授权预留，包括闲置及非处理责任。H_service 对应 H_storage 或 H_station，D_service 对应相同卡固定且独立计量 D_storage 或 D_station；B_source 为C之前采用的整个原生来源范围。 | interval_start; interval_end; support_polygon; hole_polygon; reservation_owner_ID; D_storage; D_station; H_storage; H_station; V_source; B_source; Q; shelf_cell_ID; shelf_cell_net_support_m2; C_reserved_stock_m3; all_cell_reserved_stock_m3; C_station_reserved_fraction; all_owner_station_reservation_map | a_service; V_service |  |
| calc_digital | ecommerce_hours | H_ecommerce=sum_i physical_reserved_core_h_i*tenant_fraction_i*request_or_idle_owner_fraction_i; a_digital=H_ecommerce/Q; V_digital=(V_ecommerce*B_ecommerce/D_ecommerce)*(H_ecommerce/B_ecommerce)/Q. 两个不同责任层及固定 CPU 或空闲字节分支遵从 digital_reservation_ownership，不重复请求数量分配。每个 request_or_idle_owner_fraction 明确由实际同区间原始计量推导。 最终 request_or_idle_owner_fraction 依 digital_cohort_mapping 纳入适用且不同的目录批组层；final_request_or_idle_owner_fraction 是此推导存储别名，不是独立原始观察。 | physical_core_ID; interval_start; interval_end; tenant_reserved_fraction; inclusive_CPU_s; object_bytes; object_duration_h; H_ecommerce; V_ecommerce; B_ecommerce; D_ecommerce; Q; catalogue_cohort_reservation_ID; C_catalogue_reserved_stock_m3; all_SKU_catalogue_reserved_stock_m3; same_interval_all_SKU_object_byte_h; final_request_or_idle_owner_fraction | a_digital; V_digital |  |
| calc_payment | payment_request; payment_open_hours | a_payment=N_payment/Q; V_payment=(V_pay*B_pay/D_pay)*(N_payment/B_pay)/Q; a_payment_open=H_payment_open/Q; V_payment_open=(V_pay_open*B_pay_open/D_pay_open)*(H_payment_open/B_pay_open)/Q. 同质请求类型各保留自身来源、V 及独立计量 D；求和实物事件数及已归属向量，不用不明货币集合。H 使用唯一实际物理预留时钟及原全部责任比例。 | N_payment; V_pay; B_pay; D_pay; H_payment_open; V_pay_open; B_pay_open; D_pay_open; Q | a_payment; V_payment; a_payment_open; V_payment_open |  |
| calc_roots | inbound_instruction; outbound_instruction | a_inbound=N_inbound_roots/Q; a_delivery=N_delivery_roots/Q; restored_stage_V=V_stage*B_stage/D_stage; V_root=sum_unique_stage (V_direct_root+V_remaining_common*driver_root/driver_all); V_roots=sum_unique_closed_root V_root/Q. V_direct_root 和 V_remaining_common 是 restored_stage_V 经独立证据证明的分割，具有全部责任物理资源闭合；公式仅对剩余共用部分分配，不乘完整恢复 V。采用 carrier_root_and_stages 固定各阶段载货空载空闲预留驱动。V_root 已构建且已分配，不是原始全根来源，不能再除全根 Count 或每段复制完整 V。 | N_inbound_roots; N_delivery_roots; V_stage; B_stage; D_stage; direct_root; direct_all; remaining_common; parcel_external_m3; all_reserved_loaded_m3; original_authorized_m3; all_authorized_m3; Q | a_inbound; a_delivery; V_roots |  |
| calc_open_carrier | carrier_open_hours | H_carrier_open=sum_i ((interval_end_i-interval_start_i)/3600)*original_owner_fraction_i; a_open=H_carrier_open/Q; V_open_target=sum_unique_open_root already_constructed_owned_partial_root_vector/Q. 部分根向量严格按 calc_roots 原生阶段恢复及独立直接共用闭合构建。H 为原请求预留时钟上的独立活动，实际同范围全来源 D_open 为质检及来源范围证据，不是已归属向量的第二分母。 | clock_record_ID; interval_start; interval_end; original_owner_fraction; V_open; D_open; V_stage; B_stage; D_stage; direct_root; direct_all; remaining_common; H_carrier_open; Q | a_open; V_open_target |  |
| calc_waste | residual_waste; waste_complete; waste_partial | H_waste_partial=sum_unique_active_partial_request_intervals ((interval_end_i-interval_start_i)/3600); a_dispatch=D_waste/Q; a_complete=U_waste/Q; restored_complete=V_complete*B_complete/native_D_complete_kg; V_complete_target=(complete_direct_C+complete_remaining_common*(complete_owner_U_kg/B_complete))/Q; a_partial=H_waste_partial/Q; restored_partial=V_partial*B_partial/native_D_partial_h; V_partial_target=partial_direct_C/Q; predicted_close=open_kg+generated_kg+physical_return_kg+measured_state_change_kg-D_waste-confirmed_missing_kg; residual=observed_close_kg-predicted_close. complete_owner_U_kg 为实际目标 U，native_D_complete_kg 为独立计量全部来源完成 U。每个恢复完整物理资源独立证明 complete_direct_all+complete_remaining_common=restored_complete，仅剩余共用部分乘 U/B。部分分支严格直接专用，独立计量 B_partial=H_waste_partial 并证明准确责任来源期间成员、partial_direct_all=partial_direct_C=restored_partial 及 partial_remaining_common=0，不再乘 H/B。匹配完全完成时将全部原部分实际资源阶段ID纳入完整 V，以原C/Q明确有符号修正撤销旧部分贡献，保留原h历史。D/R/U独立，残差不生成排放。 | D_waste; R_waste; U_waste; V_complete; B_complete; native_D_complete_kg; complete_owner_U_kg; H_waste_partial; V_partial; B_partial; native_D_partial_h; open_kg; generated_kg; physical_return_kg; measured_state_change_kg; confirmed_missing_kg; observed_close_kg; Q; complete_direct_C; complete_direct_all; complete_remaining_common; partial_direct_C; partial_direct_all; partial_remaining_common; matched_migration_ID; superseded_partial_contribution; signed_original_C_Q_correction; interval_start; interval_end; clock_record_ID | a_dispatch; a_complete; V_complete_target; a_partial; V_partial_target; residual |  |
| calc_reference | retail_service | a_reference=Q/Q=1 Item(s). 仅在 Q>0 时。Q 由 cp_acceptance 独立计数；此固定方法参考绝不将中间投入数量固定为1。 | Q | a_reference |  |
| calc_capital | shelf_storage; staffed_station; ecommerce_hours; payment_request; payment_open_hours; inbound_instruction; outbound_instruction; carrier_open_hours; waste_complete; waste_partial | duration_i=(interval_end_i-interval_start_i)/3600; e_building=sum_i net_floor_m2_i*duration_i*source_scope_fraction_i; e_rack=sum_i net_level_support_m2_i*duration_i*source_scope_fraction_i; e_device=sum_i duration_i*source_scope_fraction_i; e_remote_core=sum_i physical_reserved_core_count_i*duration_i*source_scope_fraction_i; f_asset=e_asset/L_asset; A_asset_row=sum_a f_asset_a; V_asset_row=sum_a f_asset_a*(source_V_a*native_B_a/native_D_a). 严格按 capital_and_support_history 中固定物理资产类别采用 e_asset，不允许建模者后选驱动。每个实际 a 有自身恢复的完整生命周期 V_a、同单位 L 及完整全历史来源范围暴露；来源范围分配先于不同的最终C原生服务层。维修终端阶段采用相同全历史 f，最终实际寿命或来源变化替换全部后继。 | interval_start; interval_end; net_floor_m2; net_level_support_m2; physical_reserved_core_count; source_scope_fraction; asset_ID; source_V_a; native_B_a; native_D_a; L_asset; cumulative_exposure | e_asset; f_asset; A_asset_row; V_asset_row |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| identity_completion | 所有清单行 | 各未解决卡在绑定前须取得 Tiangong 实际直读身份，匹配对象、Product/Waste方向、组成状态、属性单位及介质，并使用平台提供的正式双语名。数量支持 UUID 仅标识属性单位链，不标识零售服务或盒商品。不得编造 UUID。历史官方支持原件是历史观察，不是实时查询。 | 关联不可变来源协议记录及独立审核闭合 |
| source_and_field_completion | 所有清单行 | 在声称数据完整前完成实际供应接收场址合同批次来源登记、实测数量、独立原生 D 及来源 V、全部责任图、仪器校准能源状态原生 D、资产历史、完整部分实物阶段覆盖及全部未解决来源去向截止案件。缺失数量身份或未经证明的不存在不是零。本候选无现场或科学批准。独立审查方法适用性、翻译及不确定性；有限检查、Schema或指纹通过不提供该批准。 | 关联不可变来源协议记录及独立审核闭合 |
| immutable_record_views | 所有清单行 | 各协议是不可变原 ledger_ID/record_ID 及实际来源版次的过程专用视图，同一物理事件的两视图明确共享该记录，独立供应接收或供应方事件保留不同来源及匹配 ID。保留有符号修正、全部原责任及旧 Q 后继。时间身份计量缺口保持未解决，不能仅由闭合推断未观察物种、组成、处理完成或连续质量。 | 关联不可变来源协议记录及独立审核闭合 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_route_and_q | retail_service; merchandise_box | 拒绝范围不符、非私人或 TRADE 订单、非单盒订单、取件点或自提完成、错误配方包装批次或未核实际条款。对账原始 S/F/T/O、独立 Q 及每次实际尝试退款退回；收单总数、发货数或收入不能替代 Q。Q 为正不代表未解决历史已闭合。 |  |
| validate_quantities_and_sources | 所有清单行 | 检查每卡身份类型方向、准确协议及原生活动单位，匹配全部原字段、Inputs和公式别名。在恢复归属前要求来源 V 及独立原生 D、来源配置期间阶段身份及实际全部责任闭合；正来源分母未知或非正则不完整。直接共用仅对独立剩余共用来源分配，不重复根数量、参考归一、W/I、来源比例、资产生命周期或已含阶段。 |  |
| validate_physical_and_partial | residual_waste; waste_complete; waste_partial; carrier_open_hours; payment_open_hours | 完成服务前要求实际独立 D/R/U、匹配原始同状态退回子集和真实完全处理。当 U=0、取消或无完整事件时保留实际部分执行及非处理资源。部分废物要求完整直接专用覆盖及明确原时钟阶段替换，不能把残差、未处理接收或未来预订变成完成处理。 |  |
| validate_projection_and_readiness | 所有清单行 | 比较实际解析的中英文身份、功能单位、边界概化、每卡、完整协议单元格、计量计算质量规范规则及来源 used_for。要求无孤立行协议来源引用、当前生成投影哈希及有序双语规则身份。manifest 保持 candidate/authored_methodology、翻译 aligned，并明确未解决流身份、科学及现场条件；机械标记不构成发布或方法批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 包含商品的单盒远程零售服务候选单元过程方法 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅在实际完整证据及独立审查后用于声明的密封盒私人消费者互联网英国本土到门路线 |
| excluded_use | 全叶覆盖、其他产品配方规格渠道、未协调边界的增量差额比较、现场科学或法规合规声明 |
| required_metadata | 全部必需限定信息、准确来源合同原生V/D阶段责任版次、各原始历史及仪器来源 |
| required_quality_disclosure | 未绑定身份、实际未解决现场来源部分去向截止案件、计量不确定性缺口、分配寿命历史、不推断批准 |
| update_trigger | 标签配方包装渠道条款来源原生D资源责任寿命去向任何修正均重算原批组及全部后继 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-623 | official_guidance | United Nations Statistics Division, CPC 3.0 group 623, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 ; retrieved 2026-11-23 | 全新商品远程接单及顾客门口渠道边界，不是数值因子 |
| un-cpc-62325 | official_guidance | United Nations Statistics Division, CPC 3.0 subclass 62325, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62325 ; 已归档原始读取记录 2026-11-23 | 商品组234/235/236，仅支持更窄烘焙子集 |
| walkers-product | official_guidance | Walker’s Shortbread, Shortbread Fingers 250g, https://www.walkersshortbread.com/shortbread-fingers-250g/ ; retrieved 2026-11-23 | 第一方产品12根厚酥饼名义规格、配方及阴凉干燥说明；实际批次标签须解决版次，不作实测质量物料或清单 |
| walkers-delivery | official_guidance | Walker’s Shortbread, Delivery Information, https://www.walkersshortbread.com/delivery-information/ ; retrieved 2026-11-23 | SHOP住宅配送渠道及重复尝试证据，配送天数价格承运广告不是实际活动或因子 |
| walkers-terms | official_guidance | Walker’s Shortbread, Terms & Conditions, https://www.walkersshortbread.com/terms-conditions/ ; retrieved 2026-11-23 | 收单确认与发货接受区别、实际退货索赔起算点及顾客条款；归档下单版次，不得出法律合规结论 |
