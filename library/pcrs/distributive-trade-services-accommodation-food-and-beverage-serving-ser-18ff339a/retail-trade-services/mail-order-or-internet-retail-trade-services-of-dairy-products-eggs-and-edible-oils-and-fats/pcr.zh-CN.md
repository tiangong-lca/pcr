---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 原封特级初榨橄榄油金属罐私人家庭互联网到门零售

## 1. 范围与适用性

本候选方法覆盖全新原封金属罐无调味无添加机械提取Olea europaea特级初榨橄榄油，互联网面向美国本土私人非经营家庭到门零售，适用受支持的channel及class_scope规则。品牌零售商、品种采收批次产地、实际组成等级依据加工、标称实测容量净量、罐金属涂层盖标签箱完整BOM来源定义g，不设LaTourangelle/加州/500mL或排除750mL门槛。完整原罐一服务，不默认体积转kg密度配方。实际批次放行分析证明须事前声明适用等级依据，供方完整来源和实测油罐数量，不由图片营养推。保留原商品零售W/I责任及实际仓储新增包材运输退回去向。合同起点截止窗口在案件评估前实际固定，案例30天通知非通用条款或推定起点模式。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats |
| classification_refs | CPC 3.0 62322; mapping_type=narrower; 官方名称仅为分类参照：乳制品、蛋及食用油脂的邮购或互联网零售贸易服务 |
| covered_products | 全新原封金属罐无调味无添加机械提取Olea europaea特级初榨橄榄油，互联网面向美国本土私人非经营家庭到门零售；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他油等级调味添加混合/非金属、乳蛋二手企业批发自提仅陈列开罐加工；等级来源条款未明 |
| representative_product | La Tourangelle California Extra Virgin Olive Oil 500 mL; 实际标签/批次/BOM须核实；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 电子接单/支付—常温仓储拣配—额外包装—顾客门口交付—实际拒收/退回及废物去向 |
| market_state | 全新原厂未开封特级初榨橄榄油金属罐；每个g标称容量仅为溯源参数，不是实测kg。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一罐所指定新货的互联网零售及到门履约 |
| How much | 一项最终有效的原罐验收服务 |
| How well | 实际原罐变体及完整封口；到门交接/验收和当期合同案件闭合；不默认开罐品尝 |
| How long or cycle | 原订单资源承诺至最终案件/责任去向闭合；晚到纠正保留全部原历史 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一罐密封金属罐特级初榨橄榄油的互联网零售及到门配送服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 变体/批次/标签/封口; 私人非经营用途; 美国本土门口地址; 原订单/罐/包裹身份; 合同版本和明确窗口起算/截止; 最终案件及S/F/T/O; 期间/Q; 源B/D/V和层级; 全部责任方; 资产历史; 实际废物去向及未绑定身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 参考服务数量固定为1；所有分子先按固定原记录归属再仅除Q一次。Count支持链不能绑定具体服务。 |
| same_basis | 所有清单行 |  |  | 全部交换为每参考流；原始计数、kg、h及原生服务单位保持独立，标称mL不得换算kg。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定密封新货；实际原始电子资源承诺和供应商发运/零售收货谱系 |
| starting_condition_role | 增量零售服务边界 |
| product_classification_scope | CPC 62322内植物油互联网到门路线的较窄子集 |
| recursive_input_rule | 不递归重复本服务；原商品W/I按S/F/T/O规则明确处理 |
| upstream_dataset_requirement | 要求完整具名源及独立原生B,D,V和固定归属；成功W/I排除，失败W/I分别恢复 |
| disclosure | 披露实际窗口起算、源范围/版本/层级、原责任方历史及全部未解决条件 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| channel | retail_service | 准入全新厂家密封金属罐无调味无添加机械提取Olea europaea特级初榨橄榄油，互联网结算面向美国本土私人非经营家庭并住宅到门。品牌零售商产地品种采收罐容量依自身同质g变化，不设LaTourangelle/加州/500mL或笼统排除750mL。核验实际批次标签完整配方加工等级放行、声明适用等级依据及匹配批次证明、封口原罐金属涂层盖标签箱完整BOM和自身供方原生来源实量，不由图片或标称体积推kg。实际合同版本及明确起点窗口截止案件结清须事前固定，案例30天不证明起点模式数量。其他等级调味添加混油非金属乳蛋二手经营批发自提仅网示开罐加工排除；保留完整原来源责任新增包装及全部实际取消拒收退回去向，未知阻断，不按品牌相近推政策来源等价。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc623; un-cpc62322; latourangelle-california-oil |
| class_scope | 所有清单行 | 可复用类别：全新原封金属罐无调味无添加机械提取Olea europaea特级初榨橄榄油，互联网面向美国本土私人非经营家庭到门零售。品牌零售商、品种采收批次产地、实际组成等级依据加工、标称实测容量净量、罐金属涂层盖标签箱完整BOM来源定义g，不设LaTourangelle/加州/500mL或排除750mL门槛。完整原罐一服务，不默认体积转kg密度配方。实际批次放行分析证明须事前声明适用等级依据，供方完整来源和实测油罐数量，不由图片营养推。保留原商品零售W/I责任及实际仓储新增包材运输退回去向。合同起点截止窗口在案件评估前实际固定，案例30天通知非通用条款或推定起点模式。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc623; un-cpc62322; latourangelle-california-oil; latourangelle-shipping |
| gates | 所有清单行 | 增量零售边界从实际结算/会话资源承诺和供应商发运/零售收货来源记录开始，涵盖电子接受/取消、储存、包装、到门发运/尝试/收货/拒收/退回及零售商负责的废物处理，只有验收与最终去向解决后才闭合。排除顾客烹饪/使用和成功原商品W/I；纳入零售商履约、退回和失败资源。来源页面不是实际运营场地、销售、实测数量、供应商LCI或合格合同。 | un-cpc623; latourangelle-shipping |
| acceptance | retail_service | cp_acceptance固定每一原罐can_ID和原订单order_ID。Q为按适用有约束力条款实际到门交接且经顾客接受、最终有效的不同原罐服务数。仅价格调整或部分退款且有效交接仍保留时Q不变；完全解除交易即使无实物移动也从Q移除该原商品。实物拒收/退回属于移动，移除当前有效性，直至以后符合条件的再次销售。替换罐有自己的original_ID；重复配送尝试不是第二个已验收罐。失败/取消/区域外尝试的资源仍保留。 | latourangelle-shipping |
| window | retail_service | 事前冻结实际适用合同版本、通知/退货/索赔规则、明确起点事件和时间、窗口、截止及有权案件决定；同一方法适用于各准入零售商，不采用案例政策作默认。历史La Tourangelle页面提到30天通知但未声明起点，故该案例仍需实际合同澄清。起点不明、未结、争议或迟到事件须保留全部消耗，使案件及Q保持暂定；不得由建模者选择发运或收货起点。案例3–5工作日是处理广告，不是实测时长，FedEx/免邮不证明实际方式或载荷。 | latourangelle-shipping |
| original_responsibility | failed_goods; failed_inbound; inbound_capacity | 维护互斥原始责任状态：S=最终成功，F=经确认由零售商负责、且无继续流转商品的最终报废/丢失，T=继续库存/退回/转移至已识别责任方，O=未结/未知。W为供应商发运关口的完整原装油罐制造/包装源；I为实际原发运至零售收货服务，不受收货后运输方式限制约束。本增量服务排除S的W/I；F的W和F的I各自恢复一次。T为继续责任方保留原W/I谱系；再次销售或退回不新增制造。O阻止完整性。解除交易但商品仍可用时为T，直到实际后续责任方/去向解决，不得自动作为F；实际由顾客消费的商品保留已识别顾客最终使用责任，不得仅因退款成为零售商废物。 |  |
| bundles | digital_executed; warehouse_executed; parcel_executed; failed_inbound | 每一具名服务仅在真实完整合同下可用：须有原始指令/事件定义、实际原始阶段、原生B及独立实测同范围D、完整资源V_source和已含/排除组件阶段清单。数字服务包含结算网站/服务器/网络、订单记录、支付/退款、通信和管理；仓储服务包含收货/储存/拣货/检查/包装人员作业、建筑壳体/货架/工作台/搬运/秤、公共资源、实际存在的空调/制冷、清洁/卫生/维护/QA；包裹/运入服务包含实际方式各运输段、装卸、车辆/枢纽、能源、资产和支持。本方法不声称已有实际合格供应方。合同不完整时禁止使用，不得记零。 |  |
| disjoint_stages | 所有清单行 | 每一物理来源阶段使用一个不可变source ledger_ID/record_ID/resource_ID/scope/version。直接与共享阶段归属、数字/仓储/承运、完成/部分/非处理、失败W与I、包装制造/运入与本地去向互不重叠。已含公共资源/资产/校准/运输/处理不得再次作为独立交换。纠正须经原源D和每一原责任方/pool/version/Q替换原阶段向量；D仅在独立计量纠正时改变。原生阶段资源仍须明确物理身份，不得用环境向量相减推测。 |  |
| route_eligibility | 所有清单行 | 成功商品保持厂家密封，零售商不开罐/分装/试吃。纳入失败破损罐、顾客已开封退回及泄漏：隔离保留残留内容物的原罐；在独立去皮的密闭容器中回收游离油，使用实际聚丙烯亲油吸油垫干式围控泄漏，分开收集沾油纸箱和牛皮纸。仓储源包含实际吸油垫制造/运入、回收工具、清理人员/时间/能源及事件计量直到使用，明确排除本地废物运输/处理。独立称量回收游离油及保留油的整件沾污载体；载体内油不能再算游离回收油。实际其他清理材料、水洗或独立确认的环境释放须先经针对性扩展审查才可判完整，保留全部实际资源/去向；未知释放为不完整，不得作零。仅作背景的记录器不能证明连续品质。不得从库存残差推测排放。任何省略的空调、燃烧、制冷剂或支持资源均须在完整场地/区域/业主/共享/临时/待机/闭店期间证明实际不存在；未知即不完整。不得编造默认温度、频次、容差或法定限值。 | latourangelle-california-oil |
| waste | waste_tin; waste_carton; waste_cushion; waste_tape; waste_core; waste_oil; waste_oily_carton; waste_oily_cushion; waste_pad | 九类独立物理废物交换按组成及当前状态计量：回收游离油在每一产生/发运/退回/接收/处理前关口均按独立去皮净油kg，其他实际复合载体按包含保留油的整载体kg。一个原油份额不得同时存在于罐/纸/吸油垫与游离油台账。报废罐按其实际完整/破损状态作为保留残留内容物、盖、标签的一个载体，不得作为纯金属流再重复计油。纸箱、牛皮纸及带胶纸带载体保留原份额及供货包材/卷芯谱系。混装收集容器是承载这些不同份额的托运单元，不是再次重复的废物质量。交接后顾客保留的成功包装在界外；零售商收回的退货及零售商产生的供货包装在界内。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| order | 电子接单与支付 | required | 实际路线；未知不作零 | foreground | 每参考流 |
| fulfil | 常温仓储履约 | required | 实际路线；未知不作零 | foreground | 每参考流 |
| delivery | 到门配送与逆向物流 | required | 实际路线；未知不作零 | foreground | 每参考流 |
| origins | 失败原商品责任 | required | 实际路线；未知不作零 | foreground | 每参考流 |
| packing | 新增发运包装 | required | 实际路线；未知不作零 | foreground | 每参考流 |
| fate | 零售商负责的废物管理 | required | 实际路线；未知不作零 | foreground | 每参考流 |

### 过程：电子接单与支付（`order`）

#### 输入

##### 产品流

###### 电子结算执行服务（`digital_executed`）

一个原始结算执行，包含其网站/会话、订单接受或拒绝、通信及实际支付阶段；不含实物仓储和运输。

- 选定流：电子结算执行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_digital/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_order`
- 来源：

###### 电子结算已消耗非处理容量服务（`digital_capacity`）

已完成执行源范围之外实际消耗的专属部分执行或待机/预留容量。仅有未来预约不属于消耗。

- 选定流：电子结算已消耗非处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_digital/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_order`
- 来源：

### 过程：常温仓储履约（`fulfil`）

#### 输入

##### 产品流

###### 常温橄榄油订单履约执行服务（`warehouse_executed`）

一个原始仓库作业指令及其收货、储存、拣货、检查、包装和管理阶段，包含已完成的失败作业；新增发运材料另计。

- 选定流：常温橄榄油订单履约执行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_warehouse/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fulfil`
- 来源：

###### 常温橄榄油订单履约已消耗非处理容量服务（`warehouse_capacity`）

已完成执行源范围之外实际消耗的专属部分执行或待机/预留容量。仅有未来预约不属于消耗。

- 选定流：常温橄榄油订单履约已消耗非处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_warehouse/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fulfil`
- 来源：

### 过程：到门配送与逆向物流（`delivery`）

#### 输入

##### 产品流

###### 已闭合到门包裹指令执行服务（`parcel_executed`）

一个原始包裹根指令，包含到闭合去向为止的全部实际正向、再次配送、拒收及退回运输段；子运输段不得产生第二份完整根源。

- 选定流：已闭合到门包裹指令执行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_parcel/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_delivery`
- 来源：

###### 已闭合到门包裹指令已消耗非处理容量服务（`parcel_capacity`）

已完成执行源范围之外实际消耗的专属部分执行或待机/预留容量。仅有未来预约不属于消耗。

- 选定流：已闭合到门包裹指令已消耗非处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_parcel/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_delivery`
- 来源：

#### 输出

##### 产品流

###### 一罐密封金属罐特级初榨橄榄油的互联网零售及到门配送服务（`retail_service`）

一项最终有效、已送达私人家庭门口的原罐服务。数量由所声明参考流固定，不是未完成指令的实测计数。

- 选定流：一罐密封金属罐特级初榨橄榄油的互联网零售及到门配送服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_acceptance`
- 来源：`latourangelle-california-oil`; `latourangelle-shipping`

### 过程：失败原商品责任（`origins`）

#### 输入

##### 产品流

###### 原供应商发运关口的密封金属罐特级初榨橄榄油罐（`failed_goods`）

仅为最终失败/丢失原商品F恢复的原完整装油罐、罐盖、标签及原供应商发运包装；排除成功商品制造。

- 选定流：原供应商发运关口的密封金属罐特级初榨橄榄油罐
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_origins`
- 来源：`latourangelle-california-oil`; `latourangelle-shipping`

###### 原供应商至零售收货的运入指令执行服务（`failed_inbound`）

仅计F从原供应商发运至零售收货的原始运入责任；完整根与子运输段有不同身份。

- 选定流：原供应商至零售收货的运入指令执行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_inbound_F/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_origins`
- 来源：

###### 已消耗的原始运入非处理容量服务（`inbound_capacity`）

归属失败原商品的实际未完成或执行前运入消耗，包括从未完成的根；保留至由范围不重叠的完成源替换。

- 选定流：已消耗的原始运入非处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_inbound_F/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_origins`
- 来源：

### 过程：新增发运包装（`packing`）

#### 输入

##### 产品流

###### 零售收货关口的完整瓦楞发运纸箱（`carton`）

一个完整原纸箱，包含其实际供货包装、制造和运入；在首次整件领用时记录使用或使用前损失。

- 选定流：零售收货关口的完整瓦楞发运纸箱
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_carton/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

###### 原零售收货状态的牛皮纸缓冲材料（`cushion`）

首次使用或使用前损失的实际原收货干态纸份额；保留原纸张/纸卷身份，另记当前废物质量。

- 选定流：原零售收货状态的牛皮纸缓冲材料
- 流属性/单位：质量 / kg
- 数量规则：G_cushion/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

###### 原零售收货状态的带胶纸质包装胶带（`tape`）

实际原收货状态的带胶胶带份额；完整纸卷/卷芯/包材的来源责任按实测原状态份额质量分配一次。

- 选定流：原零售收货状态的带胶纸质包装胶带
- 流属性/单位：质量 / kg
- 数量规则：G_tape/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_packing`
- 来源：

### 过程：零售商负责的废物管理（`fate`）

#### 输入

##### 产品流

###### 报废且保留残留内容物的橄榄油罐的完整处理服务（`treat_tin`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：报废且保留残留内容物的橄榄油罐的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_tin/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 报废且保留残留内容物的橄榄油罐的专属部分处理容量服务（`partial_tin`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：报废且保留残留内容物的橄榄油罐的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_tin/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的瓦楞纸箱的完整处理服务（`treat_carton`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：使用后的瓦楞纸箱的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_carton/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的瓦楞纸箱的专属部分处理容量服务（`partial_carton`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：使用后的瓦楞纸箱的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_carton/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的牛皮纸缓冲材料的完整处理服务（`treat_cushion`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：使用后的牛皮纸缓冲材料的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_cushion/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的牛皮纸缓冲材料的专属部分处理容量服务（`partial_cushion`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：使用后的牛皮纸缓冲材料的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_cushion/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的带胶纸质包装胶带的完整处理服务（`treat_tape`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：使用后的带胶纸质包装胶带的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_tape/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的带胶纸质包装胶带的专属部分处理容量服务（`partial_tape`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：使用后的带胶纸质包装胶带的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_tape/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的纸板胶带卷芯的完整处理服务（`treat_core`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：使用后的纸板胶带卷芯的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_core/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的纸板胶带卷芯的专属部分处理容量服务（`partial_core`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：使用后的纸板胶带卷芯的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_core/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 回收的游离橄榄油的完整处理服务（`treat_oil`）

独立确认已完整处理的唯一匹配原始处理前游离油净份额，采用匹配容器皮重计量；排除容器质量及其他废物载体中所含油。

- 选定流：回收的游离橄榄油的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_oil/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 回收的游离橄榄油的专属部分处理容量服务（`partial_oil`）

关联同一原始处理前游离油净份额及vessel_ID的部分/接收前/非处理阶段实际专属h，在完成源之外；即使U_oil=0也保留实际h。

- 选定流：回收的游离橄榄油的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_oil/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的瓦楞纸箱的完整处理服务（`treat_oily_carton`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：沾油的瓦楞纸箱的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_oily_carton/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的瓦楞纸箱的专属部分处理容量服务（`partial_oily_carton`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：沾油的瓦楞纸箱的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_oily_carton/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的牛皮纸缓冲材料的完整处理服务（`treat_oily_cushion`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：沾油的牛皮纸缓冲材料的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_oily_cushion/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的牛皮纸缓冲材料的专属部分处理容量服务（`partial_oily_cushion`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：沾油的牛皮纸缓冲材料的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_oily_cushion/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的聚丙烯吸油垫的完整处理服务（`treat_pad`）

独立确认已完全处理的、唯一匹配的原始处理前份额；仅发运或接收不能证明本数量。

- 选定流：沾油的聚丙烯吸油垫的完整处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_pad/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的聚丙烯吸油垫的专属部分处理容量服务（`partial_pad`）

完整U阶段之外部分执行处理、接收前暂存和已消耗非处理容量的实际专属时钟；U为零时不得假定本消耗为零。

- 选定流：沾油的聚丙烯吸油垫的专属部分处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_pad/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

#### 输出

##### 废物流

###### 报废且保留残留内容物的橄榄油罐（`waste_tin`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：报废且保留残留内容物的橄榄油罐
- 流属性/单位：质量 / kg
- 数量规则：D_tin/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的瓦楞纸箱（`waste_carton`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：使用后的瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：D_carton/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的牛皮纸缓冲材料（`waste_cushion`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：使用后的牛皮纸缓冲材料
- 流属性/单位：质量 / kg
- 数量规则：D_cushion/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的带胶纸质包装胶带（`waste_tape`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：使用后的带胶纸质包装胶带
- 流属性/单位：质量 / kg
- 数量规则：D_tape/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 使用后的纸板胶带卷芯（`waste_core`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：使用后的纸板胶带卷芯
- 流属性/单位：质量 / kg
- 数量规则：D_core/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 回收的游离橄榄油（`waste_oil`）

实际向外发运的回收游离橄榄油净量：在同一发运状态，以gross_filled_kg减独立实测同容器current_empty_tare_kg，带符号计量纠正仅一次。排除容器质量及保留在罐/纸/吸油垫内的油；退回子集另行去皮并匹配。

- 选定流：回收的游离橄榄油
- 流属性/单位：质量 / kg
- 数量规则：D_oil/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的瓦楞纸箱（`waste_oily_carton`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：沾油的瓦楞纸箱
- 流属性/单位：质量 / kg
- 数量规则：D_oily_carton/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的牛皮纸缓冲材料（`waste_oily_cushion`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：沾油的牛皮纸缓冲材料
- 流属性/单位：质量 / kg
- 数量规则：D_oily_cushion/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

###### 沾油的聚丙烯吸油垫（`waste_pad`）

零售商责任下实际发运的载体毛质量；退回和接收方接收仍为独立实物流动。

- 选定流：沾油的聚丙烯吸油垫
- 流属性/单位：质量 / kg
- 数量规则：D_pad/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fate`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| source_native | 所有清单行 | 逐原生资源/来源阶段采集带明确记录层级的V_source、原生参考B及独立实测全源原生范围D，配置、状态、成员、期间、单位须相同。V_source按每B单位表示时，仅恢复一次完整源V_full=V_source*D/B；明确为全D总量时V_full=V_source。B和D使用同一原生单位。实际目标范围E/D仅在其匹配原生责任层应用一次；E须独立采集，不得用交付目标量替代D。E/D已分到责任方时，须证明全责任方闭合，并跳过common_drivers中同一责任层；不同剩余层仍须应用。正源但B或D缺失/非正时不完整，无完成事件期间同样适用。 |  |
| event_vectors | digital_executed; warehouse_executed; parcel_executed; failed_inbound | 对每一唯一实际原始执行事件/根j，由其直接阶段加已分配一次的共享阶段构造一个V_j。N为归属目标的这些唯一原始事件活动之和，包含已完成的失败。环境分子为sum_j V_j_target，不得再乘事件数比。子运输段/包裹/商品记录仅构造或核实其唯一根源，不得重复。每一服务源须对所有受益方闭合，包括其他商品、失败/空事件及非处理池。 |  |
| original_event_map | digital_executed; warehouse_executed; parcel_executed; failed_inbound | 数字执行是一个服务器签发的原request_ID，在记录的接受/拒绝/错误响应处终止；幂等重复读取原事件，实际再次执行则有自己的实测请求。仓储执行是一个原instruction_ID，在已记录完成成功/失败处终止；包裹/运入执行是一个原root_ID，在实际送达/拒收/退回/丢失决议处闭合，子阶段不是额外根。未结/未完成执行保留于实际部分容量阶段。每一原根将原item_ID或所尝试request_line_ID映射到原责任方/pool。真正共享多个原商品的根，其剩余根用途Count活动及已构造根V按同关口独立实测的已包装原商品外部长方体体积（length*width*height）在全部原受益方间分割；预留/空隙份额沿有据原预留用途及同一体积比，合计缺失/非正时不完整。尚未分配商品的请求行须有实测匹配物理配置及明确源谱系，不得用标称尺寸。本用途层不同于资源层核心/时间/枢纽驱动。N_j_target=1*purpose_share_j_target；V_j_target=V_j_direct_target+V_j_remaining_common*purpose_share_j_target，仅一次。保留独立有据的根直接全体及剩余共享物理阶段，二者合为完整根；不得对已直接归属阶段再乘用途份额。不得用仅为构造V_j而应用的资源阶段份额再次加权N_j。已直接归属责任方的根仅在原全责任方证据充分时跳过同一用途层。 |  |
| common_drivers | 所有清单行 | 直接物理分割优先。剩余数字共享服务器/网络容量按同一源时钟内各责任方实际预留核心秒；支付共享阶段按同一供应方源成员中的原始实际执行支付请求数。仓储储存按实测包裹/储位外部占用体积m3乘实际预留h；拣货/包装作业按实际工作台预留h。承运枢纽共享储存按实际占用m3*h。全部驱动包含实际预留的空置、闲置、失败及其他责任方；比例仅用于独立有证据的剩余共享阶段，不得再用于已直接归属的V。每一物理资源层面均须直接全体加共享等于完整源。正源分母缺失阻止完整性，不得将未知责任方重新归一。 |  |
| freight | parcel_executed; parcel_capacity; failed_inbound; inbound_capacity | 仅在装载计划证实后采用本体积受限包裹路线。在每一装载/重装关口实测每一包裹/载体的外部占用体积，包含空隙/预留容量及所有其他包裹。载货段源按同段占用m3*实际段km分配；空驶调位源按预留m3*空驶km归于原始指令责任方；实际怠速源按预留m3*怠速h。载货t*km、空驶km、怠速h是不同原始阶段与原生单位。实际方式和距离由舱单/车载记录采集，不得用计费DIM重或宣传替代实测几何。实际由质量约束主导时，本路线须待修订分配后才可用，不能留给以后建模者选择。 |  |
| asset_history | 所有清单行 | 在每一完整供应方源内，保留每一实际asset_ID及其自己的原生原始BOM/制造/安装V_a0，加上实际分别计量且不重叠的维修/部件/运输V_a_repair及终端收集/运输/处理V_a_terminal。每一事件源在聚合前依自己的实测原生B,D恢复。固定完整生命周期分子V_a=V_a0+sum_unique_events V_a_repair+V_a_terminal，排除运行和已包含于V_a0的维修/终端阶段。每一实际事件具有不可变asset_ID/event_ID/source/version；新增或纠正事件须替换该资产分子及全部原期间/责任方/Q分配，不能由建模者选择作当前责任方费用。尚无独立证据的生命周期阶段是明确不完整余项，不得记零。建筑壳体/固定装修按实测净地面m2*h；货架按shelf_level_ID净支撑m2*h（在同层内合并多边形并扣孔，再加不同层）；工作台按预留净工作面m2*h；秤、终端、服务器、路由器、扫描器、搬运设备、回收/收集容器和记录器按实际物理设备h。每一可重复容器vessel_ID须作为完整源登记表中的明确资产，具有制造/运输/维修及终端寿命责任，仓储/承运/接收视图共享一个原源；其皮重不得作为另一废油交换。设备区间h_i=(end_i-start_i)/3600；e_a_target=sum_i h_i*同i的owner_share。表面暴露按同一区间方法乘同对象实测净面积。同一外层对象时钟在所有责任方/期间分割一次，包含闲置/预留/失败使用。 |  |
| asset_fraction | 所有清单行 | 对每一a，用f_a=e_a_target/L_a，L_a须为独立有据的预期完整寿命，单位及实际层级/对象范围与e完全相同。行资本数量为sum_a f_a*1，向量为sum_a f_a*V_a，不得用代表性资产替代。跨全部期间/责任方的累计份额不得超过1，预期L_a须覆盖实际累计暴露；最终退役时，以实际总E_a、带符号纠正及每一原责任方/Q替换完整历史。同一V_a所含实际维修及终端阶段严格沿此同单位寿命份额f_a分配一次，不得按事件日期/当前受益方归属或再乘制造份额。退役时使用各原责任方期间暴露除以最终实际全责任方寿命E_a，使份额之和为1；每一原Q接收带符号替换。终端处理沿完整寿命责任分配一次，不得再乘制造份额或把残余分给最后责任方。剩余寿命/责任方未知即不完整，不得编造设备质量或寿命。 |  |
| staff_support | 所有清单行 | 员工实际person_ID/shift_ID时间线将同一个真实人员时钟分给指令、失败、休息、管理和预留池。员工卫生设施使用须匹配实际使用者person_ID和原shift_ID；顾客/访客使用有单独实际责任方，不得自动归员工。共享卫生阶段按同一设施覆盖期间的使用者人员时间分配。完整卫生器具/阶段包含在仓储源内，排除建筑/设备重复。通勤和饮食在界外，不得使用工资排放因子。 |  |
| packing_origin | carton; cushion; tape | 在使用前独立实测并冻结原收货piece/roll_ID、m0及原状态。纸箱按完整件Count，包含开箱前损失。缓冲纸/胶带每一使用或使用前损失份额，均在施用前独立实测同原状态质量g；G=sum唯一g。原源份额为同一原源材料质量M0的G/M0；完整供货包材/卷芯制造和运入在该原源内只含一次。保留互斥原源未用/已用/使用前损失/转移状态，各份额合计M0；以后湿废物kg不能替代g/M0。实际供货包材/卷芯收货后运输/处理归物理去向阶段，明确排除于材料源。本路线须以实际BOM证明供货包材为瓦楞纸箱或牛皮纸、胶带卷芯为纸板，并记录于匹配废物行；存在其他实际材料时，须经审查增加具体卡后才可判完整，同时保留实际活动。组成或原质量未知即不完整。 |  |
| waste_owners | waste_tin; waste_carton; waste_cushion; waste_tape; waste_core; waste_oil; waste_oily_carton; waste_oily_cushion; waste_pad | 物理载体责任独立于原W/I及请求源责任。在产生/发运/退回时独立称量同状态责任方份额；共享载体的公共皮重按所有受益方实际所包装原罐数的固定原始用途图分配，包含失败原商品。实际退回子集须有自己的匹配份额ID/状态/重量，不得假定比例不变。实物退回是毛流动，不新增报废/制造，也不自动给予回收抵扣。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_acceptance | delivery | retail_service | 原始验收/案件事件台账 | ledger_ID; record_ID; original_ID; can_ID; order_ID; variant; lot; seal; private_purpose; order_accept_time; cancellation; handover_time; refusal; physical_return_ID; refund_kind; binding_contract_version; window_origin_event; window_origin_time; deadline; case_decision; final_state; owner; pool; version | 逐原罐采集实际电子记录及匹配到门证据/案件决议；零售责任方分别核对支付、实物保管和验收。保留起算不明及晚到事件。 应用denominator；不同最终有效can_ID形成Q；同事件的同一不可变ledger_ID/record_ID由cp_order/cp_fulfil/cp_origins/cp_fate读取。 | Q/can_ID计数=Item(s)；时间戳字段=s；各resource_ID的B,D,E须登记同一实际原生单位；资产e,L同单位。 | 每一实际事件 | 原订单至最终案件闭合及后续纠正 | 零售商、承运方及实际顾客门口 | 每参考流 | 合同版本、电子事件导出、交接证据、案件及实物退回记录 |
| cp_order | order | digital_executed; digital_capacity | 原始物理/源阶段记录 | request_ID; order_ID; session_ID; payment_request_ID; stage_ID; event_state; core_seconds; reserved_h; start_i; end_i; owner_share_i; ledger_ID; record_ID; resource_ID; scope; version; V_source; B; D; E; source_record_level; all_owner_map; item_ID; request_line_ID; measured_configuration; length; width; height; purpose_share; V_j_direct_target; V_j_remaining_common; direct_stage; common_stage; asset_ID; asset_event_ID; BOM; V_a0; V_a_repair; V_a_terminal; V_a; e; L; E_a; history; instrument_ID; calibration; energy_state; source_state; resource_unit; start; end; reset_endpoint; correction; uncertainty; cadence; gaps; clock_error; person_ID; shift_ID; accessor_person_ID; terminal_fate; D_h | 零售商/服务方导出原始会话/订单/支付/取消/退款/通信事件及确切时钟；分别计量或证明已含服务器/网络/终端/支持阶段。 各源视图对共享物理事件明确读取同一个不可变ledger_ID/record_ID/resource_ID/scope/version；供给与接收观察仍保留不同来源。采集原始完整源V_source、原生B,D,E、source_record_level、all_owner_map、direct_stage、common_stage、asset_ID/asset_event_ID/BOM/V_a0/V_a_repair/V_a_terminal/V_a/e/L/E_a/history、仪器/校准/能源/源状态、实际cadence/gaps/clock_error、person_ID/shift_ID/使用者记录和不确定性及每一实际终端去向。D须独立实测，不得从目标数量反推。 按固定规则聚合唯一原记录；直接/共享/全责任方闭合；推导卡分子后仅除Q一次。 | N_digital=Item(s)；H_digital/reserved_h=h；start_i/end_i/core_seconds=s；各resource_ID的B,D,E须登记同一实际原生单位；资产e,L同单位。 | 每一实际事件及源无重置区间 | 完整源期间、原时钟及寿命/晚到历史 | 结算及实际托管/支付源 | 每参考流 | 原生源合同、称量/表计校准、时钟、BOM、全责任方对账及实际去向证据 |
| cp_fulfil | fulfil | warehouse_executed; warehouse_capacity | 原始物理/源阶段记录 | instruction_ID; original_ID; storage_location_ID; external_volume_m3; shelf_level_ID; polygons; holes; workstation_ID; start_i; end_i; reserved_h; person_ID; shift_ID; accessor_person_ID; ledger_ID; record_ID; resource_ID; scope; version; V_source; B; D; E; source_record_level; all_owner_map; item_ID; request_line_ID; measured_configuration; length; width; height; purpose_share; V_j_direct_target; V_j_remaining_common; direct_stage; common_stage; asset_ID; asset_event_ID; BOM; V_a0; V_a_repair; V_a_terminal; V_a; e; L; E_a; history; instrument_ID; calibration; energy_state; source_state; resource_unit; start; end; reset_endpoint; correction; uncertainty; cadence; gaps; clock_error; terminal_fate; owner_share_i; D_h | 仓库运营方记录每一指令、储位/工作台预留、闲置/失败/部分阶段、人员/使用者时间线及实际测绘面积/体积；源阶段清单固定已含资产/公共资源/支持，排除新增发运材料。 各源视图对共享物理事件明确读取同一个不可变ledger_ID/record_ID/resource_ID/scope/version；供给与接收观察仍保留不同来源。采集原始完整源V_source、原生B,D,E、source_record_level、all_owner_map、direct_stage、common_stage、asset_ID/asset_event_ID/BOM/V_a0/V_a_repair/V_a_terminal/V_a/e/L/E_a/history、仪器/校准/能源/源状态、实际cadence/gaps/clock_error、person_ID/shift_ID/使用者记录和不确定性及每一实际终端去向。D须独立实测，不得从目标数量反推。 按固定规则聚合唯一原记录；直接/共享/全责任方闭合；推导卡分子后仅除Q一次。 | N_warehouse=Item(s)；H_warehouse/reserved_h=h；external_volume_m3=m3；净地面/货架/工作台面积=m2；start_i/end_i=s；各resource_ID的B,D,E须登记同一实际原生单位；资产e,L同单位。 | 每一实际事件及源无重置区间 | 完整源期间、原时钟及寿命/晚到历史 | 实际零售商及合同常温仓库 | 每参考流 | 原生源合同、称量/表计校准、时钟、BOM、全责任方对账及实际去向证据 |
| cp_delivery | delivery | parcel_executed; parcel_capacity | 原始物理/源阶段记录 | root_ID; leg_ID; parcel_ID; original_ID; load_gate; mode; loaded_mass_kg; external_volume_m3; repack_ID; loaded_km; empty_km; idle_h; reserved_volume_m3; start_i; end_i; ledger_ID; record_ID; resource_ID; scope; version; V_source; B; D; E; source_record_level; all_owner_map; item_ID; request_line_ID; measured_configuration; length; width; height; purpose_share; V_j_direct_target; V_j_remaining_common; direct_stage; common_stage; asset_ID; asset_event_ID; BOM; V_a0; V_a_repair; V_a_terminal; V_a; e; L; E_a; history; instrument_ID; calibration; energy_state; source_state; resource_unit; start; end; reset_endpoint; correction; uncertainty; cadence; gaps; clock_error; person_ID; shift_ID; accessor_person_ID; terminal_fate; owner_share_i; D_h | 承运方保留一个原始根源及全部子运输段/包裹图、实际路线/时钟/几何和退回/拒收记录；在每一装载/重装关口实测装载几何，保留全部受益方。 各源视图对共享物理事件明确读取同一个不可变ledger_ID/record_ID/resource_ID/scope/version；供给与接收观察仍保留不同来源。采集原始完整源V_source、原生B,D,E、source_record_level、all_owner_map、direct_stage、common_stage、asset_ID/asset_event_ID/BOM/V_a0/V_a_repair/V_a_terminal/V_a/e/L/E_a/history、仪器/校准/能源/源状态、实际cadence/gaps/clock_error、person_ID/shift_ID/使用者记录和不确定性及每一实际终端去向。D须独立实测，不得从目标数量反推。 按固定规则聚合唯一原记录；直接/共享/全责任方闭合；推导卡分子后仅除Q一次。 | N_parcel=Item(s)；H_parcel/idle_h=h；loaded_mass_kg=kg；external_volume_m3/reserved_volume_m3=m3；loaded_km/empty_km=km；start_i/end_i=s；各resource_ID的B,D,E须登记同一实际原生单位；资产e,L同单位。 | 每一实际事件及源无重置区间 | 完整源期间、原时钟及寿命/晚到历史 | 原零售后到门/退回路线及承运枢纽 | 每参考流 | 原生源合同、称量/表计校准、时钟、BOM、全责任方对账及实际去向证据 |
| cp_origins | origins | failed_goods; failed_inbound; inbound_capacity | 原始物理/源阶段记录 | original_ID; supplier_dispatch_ID; retail_receipt_ID; S; F; T; O; source_W_ID; source_I_ID; root_ID; leg_ID; original_loading_gate; original_volume_m3; final_owner; missing_confirmation; ledger_ID; record_ID; resource_ID; scope; version; V_source; B; D; E; source_record_level; all_owner_map; item_ID; request_line_ID; measured_configuration; length; width; height; purpose_share; V_j_direct_target; V_j_remaining_common; direct_stage; common_stage; asset_ID; asset_event_ID; BOM; V_a0; V_a_repair; V_a_terminal; V_a; e; L; E_a; history; instrument_ID; calibration; energy_state; source_state; resource_unit; start; end; reset_endpoint; correction; uncertainty; cadence; gaps; clock_error; person_ID; shift_ID; accessor_person_ID; terminal_fate; configuration_g; manufacturer_site_region; species_material_identity; actual_recipe; processing_preservation_route; lot_release_basis; nominal_fill_unit; measured_net_kg; measured_gross_kg; container_metal_coating_closure_BOM; original_supplier_source_version; storage_release; acceptance_specification; actual_grade_basis; batch_analytical_certificate; mechanical_extraction_record; owner_share_i; D_h | 零售商及供应方将每一原罐关联至供应商发运完整W及到零售收货的独立I，记录原源包含情况及实际原生阶段/未完成容量；读取与cp_acceptance相同原验收/保管record_ID，不新增活动。 各源视图对共享物理事件明确读取同一个不可变ledger_ID/record_ID/resource_ID/scope/version；供给与接收观察仍保留不同来源。采集原始完整源V_source、原生B,D,E、source_record_level、all_owner_map、direct_stage、common_stage、asset_ID/asset_event_ID/BOM/V_a0/V_a_repair/V_a_terminal/V_a/e/L/E_a/history、仪器/校准/能源/源状态、实际cadence/gaps/clock_error、person_ID/shift_ID/使用者记录和不确定性及每一实际终端去向。D须独立实测，不得从目标数量反推。 按固定规则聚合唯一原记录；直接/共享/全责任方闭合；推导卡分子后仅除Q一次。 按g独立收集实际标签配方、Olea europaea及机械提取记录、事前声明适用等级依据和匹配批次放行分析证明、完整金属罐BOM、净/毛装量实测与自身原来源；不由营养、图片、标称体积推质量或等级。 | N_F/N_inbound_F=Item(s)；H_inbound_F=h；original_volume_m3=m3；实际运输段距离=km；实际阶段时钟=s；各resource_ID的B,D,E须登记同一实际原生单位；资产e,L同单位。 | 每一实际事件及源无重置区间 | 完整源期间、原时钟及寿命/晚到历史 | 原供应方发运及实际收货关口，全部实际方式 | 每参考流 | 原生源合同、称量/表计校准、时钟、BOM、全责任方对账及实际去向证据 |
| cp_packing | packing | carton; cushion; tape | 原始物理/源阶段记录 | piece_ID; roll_ID; original_source_ID; original_state; m0; M0; g; first_use_time; pre_use_loss_time; original_owner; unused; used; lost; transferred; core_ID; wrapper_ID; ledger_ID; record_ID; resource_ID; scope; version; V_source; B; D; E; source_record_level; all_owner_map; item_ID; request_line_ID; measured_configuration; length; width; height; purpose_share; V_j_direct_target; V_j_remaining_common; direct_stage; common_stage; asset_ID; asset_event_ID; BOM; V_a0; V_a_repair; V_a_terminal; V_a; e; L; E_a; history; instrument_ID; calibration; energy_state; source_state; resource_unit; start; end; reset_endpoint; correction; uncertainty; cadence; gaps; clock_error; person_ID; shift_ID; accessor_person_ID; terminal_fate | 原零售收货时独立称量/识别原干态完整件/卷材料；施用前称量每一同状态使用/使用前损失份额，冻结其源ID。用校准称量及实际BOM识别卷芯/包材与各自收货后去向。 各源视图对共享物理事件明确读取同一个不可变ledger_ID/record_ID/resource_ID/scope/version；供给与接收观察仍保留不同来源。采集原始完整源V_source、原生B,D,E、source_record_level、all_owner_map、direct_stage、common_stage、asset_ID/asset_event_ID/BOM/V_a0/V_a_repair/V_a_terminal/V_a/e/L/E_a/history、仪器/校准/能源/源状态、实际cadence/gaps/clock_error、person_ID/shift_ID/使用者记录和不确定性及每一实际终端去向。D须独立实测，不得从目标数量反推。 按固定规则聚合唯一原记录；直接/共享/全责任方闭合；推导卡分子后仅除Q一次。 | N_carton=Item(s)；m0/M0/g/G_cushion/G_tape=原状态kg；事件时间戳=s；各resource_ID的B,D,E须登记同一实际原生单位；资产e,L同单位。 | 每一实际事件及源无重置区间 | 完整源期间、原时钟及寿命/晚到历史 | 包装供应方至原零售收货及实际使用关口 | 每参考流 | 原生源合同、称量/表计校准、时钟、BOM、全责任方对账及实际去向证据 |
| cp_fate | fate | waste_tin; treat_tin; partial_tin; waste_carton; treat_carton; partial_carton; waste_cushion; treat_cushion; partial_cushion; waste_tape; treat_tape; partial_tape; waste_core; treat_core; partial_core; waste_oil; treat_oil; partial_oil; waste_oily_carton; treat_oily_carton; partial_oily_carton; waste_oily_cushion; treat_oily_cushion; partial_oily_cushion; waste_pad; treat_pad; partial_pad | 原始物理/源阶段记录 | carrier_ID; portion_ID; parent_portion_ID; vessel_ID; vessel_state; gross_filled_kg; current_empty_tare_kg; consignment_ID; owner_ID; source_record_ID; state; composition; open_c; generated_c; physical_returns_c; independently_measured_same_retained_portion_state_change_c; dispatched_c; confirmed_missing_c; observed_close_c; intake_R_kg; pre_treatment_kg; complete_treatment_confirmation; complete_treatment_time; start_i; end_i; H_partial_c; ledger_ID; record_ID; resource_ID; scope; version; V_source; B; D; E; source_record_level; all_owner_map; item_ID; request_line_ID; measured_configuration; length; width; height; purpose_share; V_j_direct_target; V_j_remaining_common; direct_stage; common_stage; asset_ID; asset_event_ID; BOM; V_a0; V_a_repair; V_a_terminal; V_a; e; L; E_a; history; instrument_ID; calibration; energy_state; source_state; resource_unit; start; end; reset_endpoint; correction; uncertainty; cadence; gaps; clock_error; person_ID; shift_ID; accessor_person_ID; terminal_fate; owner_share_i; D_h; V_treatment_direct_all; V_treatment_direct_target; V_treatment_common; all_U | 零售商/接收方独立称量当前状态产生、发运、实际退回子集、接收及处理前份额：同一实际vessel_ID/状态的游离油净量为gross_filled_kg-current_empty_tare_kg，其他废物行为复合整载体kg。对罐/纸/吸油垫/游离油保留互斥原油份额图；可重复容器登记于其实际完整源资产表，不能另算净油质量；接收方另行确认唯一完整处理。直接专属分段时钟覆盖每一实际部分/接收前/非处理阶段，包含失败及缺口；实测拆分/合并记录保留原责任方。 各源视图对共享物理事件明确读取同一个不可变ledger_ID/record_ID/resource_ID/scope/version；供给与接收观察仍保留不同来源。采集原始完整源V_source、原生B,D,E、source_record_level、all_owner_map、direct_stage、common_stage、asset_ID/asset_event_ID/BOM/V_a0/V_a_repair/V_a_terminal/V_a/e/L/E_a/history、仪器/校准/能源/源状态、实际cadence/gaps/clock_error、person_ID/shift_ID/使用者记录和不确定性及每一实际终端去向。D须独立实测，不得从目标数量反推。 按固定规则聚合唯一原记录；直接/共享/全责任方闭合；推导卡分子后仅除Q一次。 | D_c/returns_c/R_c/U_c/open_c/generated_c/physical_returns_c/state_change_c/dispatched_c/confirmed_missing_c/observed_close_c=各明确gate/状态下kg；H_partial_c=h；start_i/end_i=s；各resource_ID的B,D,E须登记同一实际原生单位；资产e,L同单位。 | 每一实际事件及源无重置区间 | 完整源期间、原时钟及寿命/晚到历史 | 实际零售保管、逆向承运及处理接收方 | 每参考流 | 原生源合同、称量/表计校准、时钟、BOM、全责任方对账及实际去向证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| denominator | retail_service | 采集前固定实际零售商/场地及报告池日历起止。每一起始尝试及后续纠正保留该原池；源期间不同仅可通过明确守恒谱系处理。Q=count符合验收条件的不同最终有效can_ID；q_service=1。Q须独立采集，不是毛订单/发运/收入。Q=0时，将全部实际分子保留在原未解决池，不产出归一化数据集。晚到解除/再售/去向变更须替换原N,Q,W,I,V及每一原责任方/pool/version，不得新开批次抛弃已消耗资源。 | can_ID; case_decision; cp_acceptance | Q; q_service |  |
| normalize | 所有清单行 | 对每一非参考行r，仅作一次q_r=A_r/Q，A_r为该卡具名的采集/推导原目标分子。环境向量仅作一次v_r=V_r_target/Q。服务Count活动与其已构造V_j不同，不得再用N/D乘V_j。任何中间清单或拒收商品不得固定为最终参考1。 | A_r; V_r_target; Q | q_r; v_r |  |
| native_capacity | digital_capacity; warehouse_capacity; parcel_capacity; inbound_capacity; partial_tin; partial_carton; partial_cushion; partial_tape; partial_core; partial_oil; partial_oily_carton; partial_oily_cushion; partial_pad | x=digital、warehouse、parcel、inbound_F或partial_c时，H_x=sum同一源/配置/期间/状态的实际专属h_i*owner_share_i，其全责任方原生D_h须独立实测；D_h即原生单位为h的该源D；V_x经source_native后再对剩余责任层分配一次。每一部分作业在实际开始/停止、责任方改变、状态改变或仪器缺口处划分边界；h_i=(end_i-start_i)/3600。记录确切时钟和全部误差/缺口，缺区间阻止完整性。排除仅未来预约的时长，但保留实际已消耗的闲置/预留时间。以后完成时替换同原始部分阶段/历史，保留不重叠的非处理阶段。 | start_i; end_i; owner_share_i; D_h; V_source; cp_order; cp_fulfil; cp_delivery; cp_origins; cp_fate | H_x; V_x |  |
| failed_sources | failed_goods; failed_inbound; inbound_capacity | N_F计唯一原始F罐。逐原商品根据实际供应方原生B,D和原罐数量恢复W；由唯一原运入根/阶段及实测原装载关口全部受益包裹几何恢复I，再对F分配一次。N_inbound_F为同原根归属F的活动，H_inbound_F保留未完成实际源。W和I分别有V_W和V_I分子；W+I仅作QA，不能复制到两行。原商品源已含某运入阶段时，只有源证据充分才从I排除该确切阶段。 | original_ID; S; F; T; O; B; D; V_source; root_ID; cp_origins | N_F; N_inbound_F; H_inbound_F; V_W; V_I |  |
| material_sources | carton; cushion; tape | N_carton=sum按原责任方首次使用或使用前损失的唯一完整纸箱。G_cushion和G_tape=sum原状态g份额；按packing_origin恢复每一完整原源并分给原用途责任方一次。产品数量为Count或原状态kg，不是当前废物kg。剩余库存或转移份额保留源历史。 | piece_ID; roll_ID; m0; M0; g; first_use_time; pre_use_loss_time; cp_packing | N_carton; G_cushion; G_tape |  |
| physical_fates | waste_tin; waste_carton; waste_cushion; waste_tape; waste_core; waste_oil; waste_oily_carton; waste_oily_cushion; waste_pad | 逐载体c，D_c=sum向外发运kg（c=oil时为净油kg，其余为整载体kg）；returns_c=sum同一明确材料/载体基准下独立称量的实际退回子集kg；R_c=sum接收方确认的intake_R_kg；U_c=sum具有独立complete_treatment_confirmation及complete_treatment_time的唯一原始pre_treatment_kg。这些量彼此独立，不能互代。预测close_c=open_c+generated_c+physical_returns_c+independently_measured_same_retained_portion_state_change_c-dispatched_c-confirmed_missing_c。独立观察close_c；residual_c=observed_close_c-predicted_close_c。正残差为未解释超额，负残差为未解释短缺；均不能生成流/物种/转移。 | carrier_ID; portion_ID; vessel_ID; gross_filled_kg; current_empty_tare_kg; open_c; generated_c; physical_returns_c; independently_measured_same_retained_portion_state_change_c; dispatched_c; confirmed_missing_c; observed_close_c; intake_R_kg; pre_treatment_kg; complete_treatment_confirmation; complete_treatment_time; cp_fate | D_c; R_c; U_c; residual_c |  |
| treatment | treat_tin; treat_carton; treat_cushion; treat_tape; treat_core; treat_oil; treat_oily_carton; treat_oily_cushion; treat_pad | 本处理服务从实际零售废物发运关口开始，包含收集/运输、接收方作业及完整材料特定处理，以及实际公共资源/资产/计量及终端去向。每一快照仅将当前归于已完成原份额的阶段记录（包含其重新归类的原部分阶段）计入完整U源；同阶段不得同时留在部分源。用实际原生B及同一处理前状态/单位/期间独立全源完整U分母恢复完整已完成阶段源V_treatment，再把独立证明的直接阶段仅归属一次，仅对剩余共用阶段使用匹配目标U_c/all_U。此处all_U是对这些确切已完成原份额按处理前kg独立实测的源D；原生源恢复不得已经分配同一U责任层。接收R不能证明完整U。专属部分/接收前/非处理阶段在完整U分子外，即使U=0也保留在H_partial_c中。保留原份额拆分/合并谱系及实测状态质量。以后完成时替换同原始部分源/历史，不能重复完整阶段或丢弃旧消耗。无另经审查的去向/替代方法不得给予回收抵扣。 逐来源资源阶段独立证明V_treatment_direct_all+V_treatment_common=V_treatment_full；已证明直接归属目标的V_treatment_direct_target只求和一次。唯一目标式为V_treatment_target=V_treatment_direct_target+V_treatment_common*U_c/all_U；U份额仅用于剩余共用阶段，不用于完整来源或已直接归属向量。 | B; D; V_source; U_c; all_U; H_partial_c; cp_fate; V_treatment_direct_all; V_treatment_direct_target; V_treatment_common | V_treatment; H_partial_c |  |
| metrology | 所有清单行 | 计量阶段使用同仪器无重置分段：真实数量=sum(末读数-初读数+带符号的真实减示值纠正)；观察到的重置/替换端点须分段，不得跨仪器读数相减或再次加重置量。总表只扣有证据已含的分表阶段一次；独立表不得相减。kWh*3.6=MJ仅为一次能量单位换算。输入外来水已排除内部回用；实测出水体积*密度不能再作为平衡残差。保留单位/状态/介质和校准不确定性；缺失不得作零。 | instrument_ID; start; end; reset_endpoint; correction; calibration; resource_ID | true_quantity |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| evidence | 所有清单行 | 供应方源须核实确切范围/版本/地域/配置，同时具备实测原生D及完整V；标称净含量、运输重、营销、价目和认证不是实测活动或因子。实际供应方/服务方/接收方及前景数值仍须按本固定方法采集。 | 实际合同、完整原生源清单和仪器记录 |
| metrology_resources | 所有清单行 | 每一秤/记录器/计时/校准/参考资产、试样、能源使用、人员作业、运输及实际去向均须有实际源、原生分母和责任方。可以证明其包含在完整父源并明确已含阶段排除，但不得宣称其无环境负担。仅作背景的记录器披露实际频次/校准/不确定性/缺口，不能批准未观察到的连续状态。 | 原计量和源阶段台账 |
| coverage | 所有清单行 | 采集每一实际事件及覆盖源区间，包含闭店、闲置/预留/部分/失败/区域外/取消请求及原供应方运入。核对全源受益方总量、直接/共享资源、时钟、库存及晚到纠正；未解释带符号残差阻止完整性，不能成为排放。 | 带版本全责任方台账及对账 |
| identity | 所有清单行 | 全部选定交换在核实确切Tiangong直读身份、公开状态、流角色/类型、状态、属性/单位及介质前均为具名未绑定候选。物品数量和质量支持UUID仅证明计量角色，不证明具体罐/服务/废物绑定。历史支持记录不是实时查询。 | 逐行直读证据及实际支持记录 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| valid_scope | 所有清单行 | 必须具备渠道、实际原罐变体/标签/批次/封口、私人非经营顾客用途、实际到门关口、路线资格、适用合同起算/截止及全部限定信息；任一未知使数据集不完整。 | latourangelle-california-oil; latourangelle-shipping |
| quantity_closure | 所有清单行 | 依不可变原始验收/案件记录核对Q；核实每一分子、basis_kind=reference_flow、原生D/B及单位、一次归一、原S/F/T/O闭合和每一源直接全体加共享闭合。Q=0不能通过归一完整性。 |  |
| service_gate | 所有清单行 | 不得将不透明账单/向量当完整服务证据。须有完整原生原始阶段资源/资产/计量/责任清单、独立D及V、完成/部分/非处理分区及全部原源/责任方/Q纠正。服务方缺失不得以虚构合同替代。 |  |
| physical_completion | waste_tin; treat_tin; partial_tin; waste_carton; treat_carton; partial_carton; waste_cushion; treat_cushion; partial_cushion; waste_tape; treat_tape; partial_tape; waste_core; treat_core; partial_core; waste_oil; treat_oil; partial_oil; waste_oily_carton; treat_oily_carton; partial_oily_carton; waste_oily_cushion; treat_oily_cushion; partial_oily_cushion; waste_pad; treat_pad; partial_pad | 独立核对物理D、退回子集、R、U和在库量、每一原份额/状态及实际部分消耗。接收收据、预测质量或仅付款绝不能证明完整处理。未知组成、排放或库存差异保留为明确缺口。 |  |
| review_gate | 所有清单行 | 有限计量/schema/投影检查和翻译对齐不代表科学审查、现场核实、具体UUID绑定或发布批准。只有对实际数据集关闭已识别现场/身份/方法审查条件后才可使用。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 次级数据集；仅在所列条件全部关闭后才可作为背景数据集 |
| downstream_use | 同参考流的增量零售履约建模 |
| allowed_use | 仅在class_scope准入及实际配置、渠道、顾客用途、到门路线和完整实际来源全部完成后使用；不固定500 mL或厂家。 |
| excluded_use | 全叶覆盖、成功商品制造/运入足迹、顾客使用、未核实现场或科学发布声明 |
| required_metadata | 全部必需限定信息、实际源B/D/V层级、过程/行/协议ID、Q与原责任方版本历史 |
| required_quality_disclosure | 完整性、未绑定身份、合同窗口不明、实际计量/校准/状态、共享闭合、资产寿命、部分/失败资源及物理D/R/U差异 |
| update_trigger | 变体/标签/合同/渠道/源范围、Q、原商品去向、供应方、计量、资产寿命或晚到事件改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc623 | official_guidance | UN Statistics Division. CPC Version 3.0, group 623. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 ; 读取于2026-11-23 | 新货远程接单并送达门口的分类关口 |
| un-cpc62322 | official_guidance | UN Statistics Division. CPC Version 3.0, subclass 62322. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62322 ; 原件读取于2026-11-23 | 216植物油范围；并不证明覆盖全叶 |
| latourangelle-california-oil | official_guidance | La Tourangelle. California Extra Virgin Olive Oil. https://latourangelle.com/products/california-extra-virgin-olive-oil ; 读取于2026-11-23 | 实际500 mL产品变体和厂家产品状态；非LCI、交易或实测质量证据 |
| latourangelle-shipping | official_guidance | La Tourangelle. Shipping and Return Policy. https://latourangelle.com/pages/shipping-and-return-policy ; 读取于2026-11-23 | 官方网店发运、区域外取消退款及30天通知条款；未明确起算点、实际方式、时间和现场数量 |
