---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-live-animals-including-pet-animals
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 五活小红蛱蝶幼虫完整补充杯互联网私人住宅到门零售

## 1. 范围与适用性

本候选方法覆盖全新五只存活小红蛱蝶Vanessa cardui幼虫完整补充杯，含实际原食物杯盖支撑指南组件，互联网立即发活体私人家庭到门零售且纳入全部原商品来源，适用受支持的scope_channel及class_scope规则。零售商厂家品牌SKU版本、实际繁育批次幼虫龄状态、食物基质材料组件BOM、验收及合格运输为g字段，不设InsectLore/L102/ChrysALid门槛。合格到货五活且仍为幼虫定义产出，完整一杯为一服务非五次；死体阶段改变非五退回保留资源但非产出。原繁育食物包装来源按现有方法一次完整纳入，不套其他PCR成功商品排除。无网笼兑换券其他虫、顾客饲养放飞或退回活体再售；实际运输保证结案条款事前采集，不把羽化承诺作死亡因子。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-live-animals-including-pet-animals |
| classification_refs | CPC:3.0:62314; narrower |
| covered_products | 全新五只存活小红蛱蝶Vanessa cardui幼虫完整补充杯，含实际原食物杯盖支撑指南组件，互联网立即发活体私人家庭到门零售且纳入全部原商品来源；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 网笼兑换券其他虫阶段二手食用动物；纯邮购自提企业批发转售；顾客饲养放飞及实退活套件再售 |
| representative_product | Insect Lore L102 Cup Of Caterpillars; Vanessa cardui；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 完整原制造源至密封待发货零售交接，随后实际网络订单、保管、外封装、包裹交付、验收及失败。 |
| market_state | 合格到货为新货五活幼虫补充杯；非五活体、死亡、阶段变化或退回件保留资源但不作为该合格产出。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 包含商品来源的一份承诺完整五活幼虫补充杯网络零售到门交付。 |
| How much | 一份最终有效个案（Q独立计承诺杯，不计包裹订单支付）。 |
| How well | 客户门口实际检查确认正确完整密封SKU及五只活幼虫；按acceptance及late_cases解决实际义务。 |
| How long or cycle | 原发起个案队列至实际最终关闭，晚修正仍保留来源历史。 |
| reference_flow_link | retail_delivery |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 五只活体幼虫补充杯网络零售交付服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际SKU修订及完整物料清单; Vanessa cardui幼虫身份及到货五活体检查; 私人非经营网络立即发活体渠道; 美国本土客户门口起止门; 原制造转零售W门; 商品包含型W及I和制造禁重复画像; 队列个案Q及晚事件版本; 实际原生B/D/n及全责任阶段登记; 状态杯保管时钟及生物源资质; 容积约束原运输责任; 合法实际受控拒收去向 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_delivery | 物品数量 | Item(s) | 一份完整最终有效个案的参考数量为1；用cp_cases和acceptance，不用幼虫数或总销量。 |
| same_reference | 所有清单行 |  |  | 全部清单数量均为每参考流。每个源分子在normalize前保留本卡单位及固定责任；Q按cp_cases独立枚举。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 实际制造转零售门的原完整密封五幼虫商品，上游W作为递归产品输入纳入。 |
| starting_condition_role | foreground_collection_boundary |
| product_classification_scope | 窄于CPC3.0的62314：仅实际五活小红蛱蝶幼虫补充杯活幼虫补充杯网络到门私人消费者路线。 |
| recursive_input_rule | kit_origin取实际制造门来源；不得将零售服务递归自身或在下游组合数据重复食物及制造。 |
| upstream_dataset_requirement | 实际原生B/D/n、完整原阶段物料清单及全源分母；保留候选缺口，不用费用因子。 |
| disclosure | 披露商品包含、W及I生物门、实际路线SKU、Q队列晚事件版本、观测状态、完整供应方已含范围及全部科学现场绑定未决条件。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope_channel | retail_case | 准入任何实际合格厂家零售商g的全新立即发货补充杯，合格到货恰五只存活Vanessa cardui小幼虫及实际原食物杯盖支撑指南全部核实附件，不设L102/InsectLore/专用支撑商标门槛。须供应实际繁育批次物种幼虫阶段数量、食物基质包装组件BOM、放行现行说明、原接收至运输历史及到门验收案件证据。案例帮助商品附件差异须实际日期完整BOM，不能假定任页穷尽。互联网订单支付零售负责美国本土私人非经营到门强制，全部原商品来源计一次。排除网笼券其他虫成蝶二手食用动物纯邮购自提企业批发转售及顾客交后饲养放飞。未发原件重分配可保留历史再合格，实际退活套件不再售；死亡非五阶段改变失败退回保留全资源无参考产出，实际保证退货结案条款不作死亡默认或法限。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-62314; un-cpc-623; un-cpc-02199; insectlore-cup; insectlore-cup-help; insectlore-species; insectlore-shipping |
| class_scope | 所有清单行 | 可复用类别：全新五只存活小红蛱蝶Vanessa cardui幼虫完整补充杯，含实际原食物杯盖支撑指南组件，互联网立即发活体私人家庭到门零售且纳入全部原商品来源。零售商厂家品牌SKU版本、实际繁育批次幼虫龄状态、食物基质材料组件BOM、验收及合格运输为g字段，不设InsectLore/L102/ChrysALid门槛。合格到货五活且仍为幼虫定义产出，完整一杯为一服务非五次；死体阶段改变非五退回保留资源但非产出。原繁育食物包装来源按现有方法一次完整纳入，不套其他PCR成功商品排除。无网笼兑换券其他虫、顾客饲养放飞或退回活体再售；实际运输保证结案条款事前采集，不把羽化承诺作死亡因子。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62314; un-cpc-623; un-cpc-02199; insectlore-cup; insectlore-cup-help; insectlore-species; insectlore-shipping; insectlore-guarantee |
| gates_origin | kit_origin; live_custody; supply_carriage; door_carriage | 本服务包含商品来源，不是增量贸易差额数据集。固定original_kit_ID及制造转零售的实际密封待发货交接门、时间、物种、阶段、存活数、食物及物料清单状态和供应方阶段登记。W只包含截至该门的繁育饲养、食物、原厂组件、包装、上游资本、公用工程、计量及去向。I从该门开始至实际零售接收结束；W止于该门并排除I。若原供应捆绑源含I，须在W恢复前从原捆绑源分离有证据的完整I阶段，保留真实原生B/D及规模历史，并将该独立I阶段在supply_carriage仅恢复一次；无法守恒分离阶段即数据集不完整。零售保管从该门开始，包括制造商内部零售交接和全部储存运输延误；门后生物活动归live_custody，不再重复归繁育W。物理交付止于客户门口检查，或实际拒收、退回、去向；零售个案资源持续至实际最终关闭。排除有效交付后客户饲养、放飞和使用，但实际零售商补寄及投诉资源仍纳入。不得把零售包装、运输或生物活动称为客户使用而排除。 | insectlore-cup; insectlore-shipping; insectlore-guarantee |
| acceptance | retail_delivery | 一个case_ID是一份承诺的完整五只活幼虫补充杯，不是订单、支付、包裹或羽化次数。仅当实际记录门口收货、修订正确完整、原杯完好且五只仍为幼虫阶段的个体存活，并经有源方法资质的非破坏活力与数量检查确认，才可验收。无法区分的静止或遮挡个体须待定，不得当作死亡或合格。不得为强行检查打开原杯。实际取样、不确定性、观察人员能力及无伤观察方法须独立支持每个验收个案；照片和物流签收本身不能证明活力。五只活体到货是本PCR明确的较窄范围，不是商家三只成蝶保证。Q仅计商业及实际适用义务解决后的唯一最终有效case_ID；即使有多个原件补寄，每承诺杯最多计一个Q。缺件、阶段变化、拒收、死亡、物理退回或全部撤销使该次交付无效。仍保持完整有效交付的部分价格退款不减少Q；无实物流动的全部撤销减少Q。须记录实际冲回依据，不从金额推断。 | insectlore-cup; insectlore-guarantee |
| late_cases | 所有清单行 | 由实际个案发起区间和产品责任预留记录固定cohort_ID，将每个请求、失败结账、取消、补寄原件、库存归属及源版本链接原责任方和池。不得删除取消、失败、尚未归属的营销活动、零成功、延迟或历史退回资源。未发货重新归属须转移全部原始历史并以有符号修订替换转出及转入记录。开放库存和个案保留明确待定责任账，不能宣称该队列完整。晚到退回、补寄、死亡或活力修正及财务重分类重开原个案，替换原分子、Q、去向及来源后代；不得通过重设队列丢失早期资源。Q=0须保留原始总量，不能形成每参考流数据集。记录实际政策版本，并在适用时分别保留从收货起一周内照片咨询、30日补寄申请及48小时缺件联系；它们是原件的商业程序，不是单一法定时限。实际未决、法定及晚到事件须明确。商家的活体不退回要求不能抹去实际未经授权退回；退回件不得再售。 | insectlore-shipping; insectlore-guarantee |
| resource_stages | 所有清单行 | 不可变original_stage_ID登记将每项实际资源阶段恰好归W、I、live_custody、包装、商业请求执行或非处理容量、支付、接入线路、场所、本地资本运行计量、到门运输或拒收处置之一。纳入零售管理、浏览、电邮、追踪、反欺诈、退款投诉工作、占用及闭店闲置期间、失败部分作业、耗材损失和实际支持。按下列固定责任算法分配，不按销售金额或Q分配。若原生供应方源已含某阶段，先从完整源中扣除有证据的该阶段再另行恢复，且原向量守恒；不得扣未经证实的估计。实际供应方、接收方和数量可待采，但缺失阶段和身份即不完整。费用、运费、营销质量、名义寿命、笼统全支持因子及未经证明的不存在均不是原生源。源修正须替换原B中的阶段向量，并传播B/D及旧责任方、Q历史；D仅在独立测量修正有证据时改变。 |  |
| bio_scope | live_custody | 每个原密封杯及食物保持为一个实际单位；死亡、阶段变化、投喂或打开后不得仍强设同质五活体杯小时。每个状态区间须有观测起止、幼虫及存活死亡数量、封口、食物状态及实际环境；五活体、较少活体、全死、阶段改变和未决区间均保留同一原始沿革。live_custody源包含门后食物转化、呼吸及其他实际释放、水分转移和非破坏检查，包括运输期间；排除W已含食物制造、场所、快递车辆及客户使用。所需源单元须按实际杯及物料清单、状态和实测环境历史分层；缺失层或未定量识别气体及食物使数据集不完整，不能当零。不使用笼统损失率或三只成蝶推导死亡因子。有效交付后的客户生物过程在边界外；任何实物退回杯从重入门起恢复实际零售保管，并保留原历史，不重新制造。 | insectlore-cup; insectlore-guarantee |
| packaging_scope | parcel_enclosure; reject_carrier | parcel_enclosure是一套实际一次性包裹外封装总成，固定实测物料清单，含实际提供的标签、封合及保护组件及其原始卷芯外包。它不是笼统材料集合；每个实际包裹均须有一种合格总成配置与来源。须与W中的原厂商品杯、食物、支撑座及指南分开，不假定纸或聚合物身份及名义皮重。完整总成源包括制造和供货至原始零售接收，排除接收后本地废物转运处理，后者归拒收行。实际未打开就丢失报废的总成按原接收基准计，不用后来湿空包装质量代替。随合格商品交付的外封装仍计商品包含型供应，其客户处置排除。零售报废总成及退回损坏外封装进入实测完整废物载体，不另重复内部组件。 |  |
| staff_boundary | 所有清单行 | 员工实际人员班次时钟是物理源责任驱动，不另列按工资计算劳动交换。排除日常员工食物、个人通勤及客户购货出行；实际零售商供应方商务出行、管理、卫生及其他任务资源仍在精确完整源阶段中。不能仅因劳动不是交换便删去实际必要资源。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| original_supply | 原商品与零售运入 | required | 实际路线，条件交换须有完整期间发生或不存在证据。 | foreground | 每参考流 |
| live_handling | 按状态密封活杯保管 | required | 实际路线，条件交换须有完整期间发生或不存在证据。 | foreground | 每参考流 |
| packing | 实际包裹外封装供应 | required | 实际路线，条件交换须有完整期间发生或不存在证据。 | foreground | 每参考流 |
| digital_order | 网络订单通信与支付 | required | 实际路线，条件交换须有完整期间发生或不存在证据。 | foreground | 每参考流 |
| site_support | 场所运行资产与计量 | required | 实际路线，条件交换须有完整期间发生或不存在证据。 | foreground | 每参考流 |
| door_delivery | 到门交付及最终零售验收 | required | 实际路线，条件交换须有完整期间发生或不存在证据。 | foreground | 每参考流 |
| reject_handling | 完整拒收载体及受控去向 | required | 实际路线，条件交换须有完整期间发生或不存在证据。 | foreground | 每参考流 |

### 过程：原商品与零售运入（`original_supply`）

#### 输入

##### 产品流

###### 零售交接门的完整原始五只幼虫补充杯套装（`kit_origin`）

一个原始合格完整套装，含全部原食物及原厂组件；保留全部原始S、F及补寄历史。

- 选定流：零售交接门的完整原始五只幼虫补充杯套装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_origin / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_origin`
- 来源：`insectlore-cup`; `insectlore-cup-help`; `insectlore-species`

###### 完整原套装运入运输指令（`supply_carriage`）

从W门至零售接收的一项实际不可变母指令；W或I已含阶段须有证据分离。

- 选定流：完整原套装运入运输指令
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_inbound / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_supply`
- 来源：

### 过程：按状态密封活杯保管（`live_handling`）

#### 输入

##### 产品流

###### 密封幼虫补充杯生物保管服务（`live_custody`）

一个原密封杯在实际观测状态下的一杯小时，含门后食物转化及实际生物释放；来源按状态区分，不默认同质五活体。

- 选定流：密封幼虫补充杯生物保管服务
- 流属性/单位：时间 / h
- 数量规则：H_custody / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_biology`
- 来源：`insectlore-cup`; `insectlore-guarantee`

### 过程：实际包裹外封装供应（`packing`）

#### 输入

##### 产品流

###### 完整一次性幼虫包裹外封装总成（`parcel_enclosure`）

为包裹提供的一套实际物料清单定义完整物理外封装；原厂杯、食物、支撑座和指南仍归W。

- 选定流：完整一次性幼虫包裹外封装总成
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_enclosure / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

### 过程：网络订单通信与支付（`digital_order`）

#### 输入

##### 产品流

###### 商业HTTP调用执行服务（`http_execution`）

一个有记录端点配置的实际执行原商业调用，包括失败及重试；这是有界远端服务，不是全部零售支持。

- 选定流：商业HTTP调用执行服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_http / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：`insectlore-shipping`

###### 已消耗商业平台非处理容量（`platform_idle`）

在精确原对象时钟补集实际消耗的远端商业非处理容量，与执行事件及未来预订分开。

- 选定流：已消耗商业平台非处理容量
- 流属性/单位：时间 / h
- 数量规则：H_platform_idle / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`
- 来源：

###### 银行卡支付处理操作尝试服务（`payment_attempt`）

一次有结果的实际原支付商操作尝试，包括失败撤销及退款；未执行的财务状态修正不是另一操作。

- 选定流：银行卡支付处理操作尝试服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_payment / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_payment`
- 来源：

###### 零售商用户互联网接入线路容量（`access_circuit`）

实际消耗零售用户接入线路容量，包含实际路由调制解调器源，排除远端平台及商户终端。

- 选定流：零售商用户互联网接入线路容量
- 流属性/单位：时间 / h
- 数量规则：H_access / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_access`
- 来源：

### 过程：场所运行资产与计量（`site_support`）

#### 输入

##### 产品流

###### 完整受调节场所净楼面容量服务（`premises_capacity`）

按premises_split的一实际净楼面面积小时完整有界受调节场所服务；排除独立运行设备及操作供电。

- 选定流：完整受调节场所净楼面容量服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：E_premises / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_premises`
- 来源：

###### 完整储存货架资本（`rack_capital`）

仅用实际独立来源完整实例；驱动量为rack_support_m2h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整储存货架资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_rack_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整打包台资本（`bench_capital`）

仅用实际独立来源完整实例；驱动量为bench_floor_m2h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整打包台资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_bench_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整零售计算机资本（`computer_capital`）

仅用实际独立来源完整实例；驱动量为device_h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整零售计算机资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_computer_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整包裹标签打印机资本（`printer_capital`）

仅用实际独立来源完整实例；驱动量为device_h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整包裹标签打印机资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_printer_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整包裹称量秤资本（`scale_capital`）

仅用实际独立来源完整实例；驱动量为device_h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整包裹称量秤资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_scale_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整操作回路电能表资本（`meter_capital`）

仅用实际独立来源完整实例；驱动量为device_h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整操作回路电能表资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_meter_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整独立计时仪器资本（`clock_capital`）

仅用实际独立来源完整实例；驱动量为device_h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整独立计时仪器资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_clock_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整零售电话终端资本（`phone_capital`）

仅用实际独立来源完整实例；驱动量为device_h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整零售电话终端资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_phone_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 完整包裹封合工具资本（`closure_tool_capital`）

仅用实际独立来源完整实例；驱动量为device_h。已含组件须凭精确物料清单证据排除，实际不存在须有完整期间记录。

- 选定流：完整包裹封合工具资本
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_closure_tool_capital / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：

###### 电力，交流电（`local_electricity`）

在使用点，电压等级和供方未特指的交流电。实测零售终端操作供电仅一次剔除有证明场所已含暖通和供应方已含供电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_handling_MJ / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：

###### 完整仪器校准作业服务（`calibration_service`）

一次实际完成可追溯仪器校准作业，含原生标准能源运输及去向；独立消耗部分作业另列h行。

- 选定流：完整仪器校准作业服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_calibration / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_calibration`
- 来源：

###### 专属已消耗部分校准作业容量（`calibration_partial`）

实际专属已消耗校准准备中断非处理容量，含无完成作业活动，有自己原生源及原仪器责任。

- 选定流：专属已消耗部分校准作业容量
- 流属性/单位：时间 / h
- 数量规则：H_calibration_partial / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_calibration`
- 来源：

### 过程：到门交付及最终零售验收（`door_delivery`）

#### 输入

##### 产品流

###### 完整活幼虫包裹到门运输指令（`door_carriage`）

包括从零售放行至门口或实际去向的全部零售商负责交付、拒收、退回及补寄阶段，不假定广告方式。

- 选定流：完整活幼虫包裹到门运输指令
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_door / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_door`
- 来源：`insectlore-shipping`

#### 输出

##### 产品流

###### 五只活体幼虫补充杯网络零售交付服务（`retail_delivery`）

按验收及晚到个案规则的一份最终有效承诺完整五只活幼虫个案，不是一个包裹或支付。

- 选定流：五只活体幼虫补充杯网络零售交付服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_cases`
- 来源：`un-cpc-623`; `insectlore-cup`; `insectlore-guarantee`

### 过程：完整拒收载体及受控去向（`reject_handling`）

#### 输入

##### 产品流

###### 完整密封拒收载体转运指令（`waste_carriage`）

一实际完整密封载体转运母指令，含失败接收退回段及其互斥运输支持；不是废物质量或已处理声明。

- 选定流：完整密封拒收载体转运指令
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_waste_carriage / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_reject_transport`
- 来源：

###### 密封幼虫套装拒收载体完整受控焚烧服务（`completed_treatment`）

按kg计实际唯一匹配完全焚烧原处理前载体份额，独立于出库及入库。

- 选定流：密封幼虫套装拒收载体完整受控焚烧服务
- 流属性/单位：质量 / kg
- 数量规则：U_reject / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`
- 来源：

###### 专属已消耗拒收焚烧部分作业容量（`partial_treatment`）

按h计实际专属已消耗部分准备非处理焚烧作业容量；U=0仍为真实服务。

- 选定流：专属已消耗拒收焚烧部分作业容量
- 流属性/单位：时间 / h
- 数量规则：H_partial / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`
- 来源：

#### 输出

##### 废物流

###### 密封零售幼虫套装拒收废物载体（`reject_carrier`）

实际总出库完整实物载体，含实测所装商品、零售外封装及载体自身，不另重复内部物质。

- 选定流：密封零售幼虫套装拒收废物载体
- 流属性/单位：质量 / kg
- 数量规则：D_reject / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：根据采集计算（`calculated_from_collection`）
- 采集协议：`cp_reject`
- 来源：

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| native_restore | 所有清单行 | 每个完整原生源s须保留实际未归一环境向量B_s、独立实测原生分母D_s、原生规模n_s及精确阶段配置版本。V_s=B_s*n_s/D_s先恢复该实际完整源再取目标责任份额；D_s既不是Q也不是目标交付量。B或n为正而D缺失或非正即不完整。若已有每原生单位向量v_s，保留有证据的原B_s/D_s并仅一次用V_s=v_s*n_s；不得二次除D。优先直接专属细分。活动量与环境向量分开：行数量汇总实际归属的原生单位，向量汇总实际归属V_s；不得用一个代表V替代异质源。全部责任份额合计为一，不能重新归一未测残余。三个运输行中的s仅指未归一原运输商源阶段记录：先一次恢复V_stage，再按root_record_levels构造已恢复的实际V_root；构造的V_root绝不是另一个B_s，不得再除母指令或供应方Count分母。live_custody先恢复全受益单元规模一次，再仅用custody_clock中实际杯状态小时bio_owner_share，不另乘通用责任比例。 |  |
| original_conservation | kit_origin; supply_carriage; live_custody | 用一个原始接收套装计数及独立来源历史，将原件互斥归为S最终有效交付、F拒收死亡丢失退回禁再售或取消的最终去向、T守恒转移至另一责任方、O开放待定库存。对同门唯一原始套装有N_R=N_S+N_F+N_T+N_O；Q是另行承诺个案验收。S及F和全部补寄原件均各计W一次；T转移而不重复W、I及早期保管；O保留W、I及全部活动等待归属。历史已售原件后来无效时用F替换S及原Q历史，不加第二份W。实际未发货重新归属须保留完整来源和保管。不得从湿废物质量或幼虫数推算原件份额；完整原始套装ID是W计数基准。生物阶段及杯当前质量为质量核对，不能替代原W、I计数。 |  |
| digital_split | http_execution; platform_idle; payment_attempt; access_circuit | 每个有实际服务器起止和结果的原始HTTP调用计一次执行请求，包括浏览、结账、取消、电邮追踪接口及失败超时重试调用，以唯一不可变request_ID及实际端点配置标识。支付是每次实际授权、扣款、撤销或退款尝试的独立原处理商operation_ID，不按金额加权。全源计数D包括该精确服务配置下全部实际执行受益方，包括失败；如直接构造逐事件资源向量，则按原责任方汇总向量，不再乘一次计数份额。执行和实际消耗非处理容量互斥：将每个原供应对象时钟分为执行区间并集及其补集；重叠期间共同资源按全部请求同区间独立计量核秒分配，不能重复外层时钟。非处理包括实际消耗的待机、故障恢复及闲置预留，不包括未来仅预订时间。该补集及用户接入线路小时按全部受益SKU及营销活动的实际配置容量预留槽小时分配，包括无订单槽；保留真实固定槽配置及全责任闭合，不虚构等额预留。无法归属请求仍保留原营销活动责任并阻止完成。远端平台源排除商户终端、接入线路及支付处理商；每项供应方所含资产能源计量及去向在其原源仅计一次。 |  |
| premises_split | premises_capacity; local_electricity | 采用原生实测净楼面m2*h的具体完整受调节场所容量源，包含实际建筑主体固定装置、暖通及制冷剂公用工程、设施清洁维护、员工卫生设施用品及处理和计量。排除另列货架、打包台、计算机、打印机、秤、操作用电、商品、额外封装、远端IT和运输商。实际person_ID须把卫生使用链接自己的shift_ID，不得借用客户访客或其他班次。按实际area_ID测绘楼面多边形并集并扣洞。场所全部时钟区间有实测起止、面积及预留责任方；目标e=sum(area_i*duration_i/3600*owner_share_i)，包括闲置、闭店、失败和库存预留。份额先按物理专属区细分，再按每区间全部占用方实际有记录预留净楼面分配；未预留余量不得悄然摊入。全源D用同一完整实际面积时间集合，包括未占用但预留容量，并有独立服务时钟。此源须由完整原子原始清单、真实上游分母及守恒责任构建或提供；租金费用不充分。操作回路用电读取同一原始计量账，有证明已含暖通公共供电仅剔除一次。 |  |
| assets_history | rack_capital; bench_capital; computer_capital; printer_capital; scale_capital; meter_capital; clock_capital; phone_capital; closure_tool_capital | 每个真实asset_ID须对应精确完整物料清单、制造安装源、独立原生B/D及实际维修零件运输和终末阶段，排除运行、场所已含组件和另计校准。每个货架用实测支承面m2*h：在各shelf_level_ID内部取多边形并集并扣洞，再累加层面，即使XY投影重叠也不合并层。打包台用实测占用楼面m2*h；每台计算机、打印机及秤用物理设备小时。e和预期总寿命L须对应同一资产、物理集合及维度。全部真实资产时钟包含活动、预留、待机、闭店、失败和其他受益方；区间duration_i=end_i-start_i，e=sum(same_i_exposure*same_i_owner_share)，全部责任闭合，不重复外层时间。f_a=e_a/L_a；要求跨全部期间责任方累计sum f_a<=1且expectedL_a>=实际总暴露。覆盖多实例的行有A_row=sum_a f_a、V_row=sum_a f_a*V_asset_a，不得用A_row乘任意代表向量。退役时用独立实测最终寿命替换预期寿命和全部历史份额；有符号修正传播旧责任池及Q。终末资源按同一寿命责任分一次，不摊给退役受益方。本路线仅用独立来源运行资产，不将商品库存改为资产。 |  |
| parcel_ownership | supply_carriage; door_carriage; waste_carriage; parcel_enclosure | 每个不可变实际root_instruction_ID及唯一实物源阶段leg_ID仅识别一次，包含实际载货、空驶调位、怠速等待准备中断及真实拒收退回补寄阶段。采用root_record_levels的唯一记录层算法：原生B_stage/D_stage先恢复一个实际全受益源阶段规模n_stage，再分阶段至母指令。母向量是这些已恢复并分给该母的阶段向量之和，之后不得用供应方全母Count均值。固定容积约束运输空间分配；在每个实际装卸、配置、责任预留或阶段边界切分实物段及时间段。载货阶段母驱动量为同段全部受益方实际占用外廓m3乘实际段km；空驶怠速非处理驱动量为全部受益母实际预留外廓m3乘同阶段实际h，含失败空载及预留份额。原生载货t*km、空驶km、已消耗怠速非处理h保留不同原生单位和各自独立实测分母；容积时间距离仅分已恢复向量，不转换这些单位。有证明专属阶段的实测唯一母份额为1。全母成员缺失、几何时钟未测、正源的分母非正或未证明容积约束即路线不完整，不改用金额质量后备法。完整运输范围将实际车辆场站网络能源、资产、计量及终末支持经互斥阶段记录各含一次；商品W、外封装制造及活体生物另列，除非证明精确已含阶段并从其另一源剔除。 | insectlore-shipping |
| reject_ownership | reject_carrier; waste_carriage; completed_treatment; partial_treatment | 一个实际密封零售拒收废物载体是完整实物容器，具有实测组成状态及物料清单，包含实际报废套装、废弃外封装及载体自身；不得把内含物另重复为其他废物或排放。每次装载的唯一原始portion_ID及独立称量同状态各责任方kg确定物理载体责任；公共载体组件按该原装载用途kg图一次分配，实际退回子集须有自己的份额ID和测量。此物理图与原套装W、I及个案分配分开。分别记录总出库D、实物退回、接收方入库R及完全处理的唯一原处理前份额U；接收不是处理，当前D=0仍可有U。这里固定终末路线为有文件的受控获授权完整载体焚烧线，须有实际活体接纳处置授权，完整源包括最终排放残渣阶段；不得假定允许或给环境释放抵扣。完整处理源用全源已完成U的kg分母及目标匹配U。部分中断执行及已消耗的接收前准备等待以独立专属作业时钟h及直接计量原始源另计，包括实际U=0作业；保留原责任历史，后来完整源已含部分阶段时替换旧源阶段，不得两者叠加。丢失或滞留份额在真实去向未明前不完整，不能虚构已处理。 |  |
| root_record_levels | supply_carriage; door_carriage; waste_carriage; parcel_enclosure | 采用唯一固定记录层。索引j是一个实际实物源阶段区间，具有原供应方native source_ID、source_period_ID、配置版本、未归一B_stage_j及独立实测原生D_stage_j；它不是已分给某母的向量。记录实际全受益规模n_stage_j：载货t*km为loaded_gross_kg_j/1000*actual_km_j，空驶km为actual_empty_km_j，已消耗怠速准备非处理h为(stage_end_j-stage_start_j)/3600。B_stage、D_stage及n_stage须同实际阶段配置单位覆盖；保留D背后的独立源全集，不得用母数、目标份额或Q替换。恰好一次恢复V_stage_j=B_stage_j*n_stage_j/D_stage_j。对每实际母r，载货按实测占用外廓m3乘段km得g_j_r，空驶怠速非处理按实际预留外廓m3乘同段h得g_j_r；G_j=sum全部受益母g_j_r，stage_root_share_j_r=g_j_r/G_j。随后V_root_r=sum唯一j(V_stage_j*stage_root_share_j_r)。V_root_r是该一个实际母指令已经恢复的向量，不是新原生源分子；不得再除任何D_root或供应方全母Count分母、乘母数或重乘stage_root_share。完整具名供应方母合同可保留一张流卡并提供该精确逐母向量，但必须有可核原阶段原生B/D/n及成员凭证并符合此同一构造；没有另一个Count均值分支。每个实际开始且消耗真实阶段的唯一原指令root_actual_count_r=1，包括失败零载货尝试；未来未消耗预订计数为0且无已消耗阶段。母内分配是独立的一次原用途层：在首次实际消耗门固定全部原商品责任方及其独立实测实际原预留商品空间original_root_owner_volume_m3，含未装填及失败预留份额；inside_root_share_r_o=责任容积/sum全部原责任容积。实际包装时与观测成员几何核对；改变须有真实日期版本、源阶段成员及守恒原历史，不能假定子集不变。A_row=sum唯一合格r root_actual_count_r*inside_root_share_r_o；V_row=sum唯一合格r V_root_r*inside_root_share_r_o。运入、到门、拒收行用各自互斥合格母集合。完整外封装公共制造按其实际包装用途图一次分配。若有证据母专属一责任方，则inside_root_share=1，不再重施该责任归属。每个正源G_j及母内容积分母须完整为正，全部份额合计1。原生阶段及责任证据缺失仍不完整，实际失败资源不能消失。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_cases | door_delivery | retail_delivery | primary_records | case_ID; cohort_ID; owner_ID; order_ID; request_ID; original_kit_ID; SKU_revision; receipt_time; observer_ID; larval_count; live_count; vitality_method_ID; components; seal_state; customer_purpose; payment_state; rescission_basis; policy_version; enquiry_time; replacement_ID; finality_evidence; Q | 零售商核对不可变订单、支付、物流、客户检查及投诉记录，并取得接收方同意及最小化隐私。按独立合格活力计数协议观察完整交付杯而不开杯，记录时间不确定性及遮挡未决个体。须证实五只存活幼虫、全部组件及私人用途，不能用成蝶保证代替。每次签收、拒收、未经授权退回及补寄均链接同一承诺个案；关闭基于实际政策适用证据及未决晚到义务。Q独立枚举唯一最终有效个案，不从总销量或退款金额获得。 固定到货程序为外部杯体相机运动停止后的静置密封杯、非接触双视角连续光学观察：跨视角对应五个不同幼虫，逐一要求清楚独立自主产生的协调身体运动。方法资质须对实际杯体可见性配置证明空间时间分辨能区分自主运动与被动位移；保留原始同步影像、观察者判断及不确定性。不得刺激开杯摇晃，不从不动推断死亡，不插补遮挡个体；未决观察待定且保留全部资源。 汇总及源恢复方法：Q / Q，每参考流；全部失败及开放个案留在原责任历史。 | 个案数：Item(s); 时钟：UTC时间戳; 幼虫计数：只 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际检查方法资质、同步时钟、原政策版本及完整事件闭合。 |
| cp_origin | original_supply | kit_origin | primary_records | original_kit_ID; supplier_ID; native_source_ID; stage_ID; gate_time; SKU_revision; species; food_BOM; seal_state; live_count; original_owner; pool_version; N_R; N_S; N_F; N_T; N_O; n_W; B_W; D_W; source_version | 供应方和零售接收方在精确制造零售门共同记录每完整原件，包括公司内部交接。保留实际有日期物料清单及含完整繁育食物组件和全源分母的原始生产源。按同原件门单位计数，不从当前湿质量、名义运输质量或后代重构。固定源覆盖缺项并核对接收；每项F、补寄、T和O均保留原W、I。当前幼虫状态变化不能重写原套装来源。 汇总及源恢复方法：A_origin为唯一归属原套装量之和，含最终S、F及补寄；先V_W=B_W*n_W/D_W再取实际责任份额；A_origin和责任向量各除Q一次。 | 原套装数及n_W/D_W：Item(s); B_W：原生环境向量单位 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 原始制造源、同门计数守恒及实际支持校准记录。 |
| cp_supply | original_supply | supply_carriage | primary_records | root_instruction_ID; parent_ID; original_stage_ID; source_ID; source_period_ID; source_scope_version; stage_kind; native_unit; B_stage; D_stage; n_stage; provider_source_member_ledger_ID; provider_source_native_measurement_ID; native_stage_extent_record_ID; leg_ID; vehicle_ID; mode; stage_start; stage_end; loaded_gross_kg; actual_km; actual_empty_km; envelope_m3; reserved_m3; source_stage_root_membership; root_volume_record_ID; original_root_loading_membership; original_root_owner_volume_m3; original_root_owner_volume_record_ID; inside_root_map_version; root_first_consumption_time; root_actual_count; all_owner_map; source_version; W_I_inclusion; parcel_ID; original_kit_ID; receiving_record_ID | 读取制造转零售门至实际零售接收的原运输商记录，独立于库存接收事件。内部同地须观测交接距离活动证据，不能假定I=0。证明W、I阶段互斥；供应捆绑已含运输阶段须把原B/D规模链接同一实际底层运输商阶段源记录，不能触发新运输源。 供应方实际B_stage是未归一原生源阶段分子，D_stage须有独立实测源全集期间记录。实际全受益n_stage来自载货总kg及段km、空驶km或完整已消耗阶段时钟h。每次实物装卸、预留或配置改变均切分。读取同段每个母成员及实际外廓预留几何，含失败空载闲置受益方，不漏未知成员。按root_record_levels及carriage_sources：V_stage=B_stage*n_stage/D_stage仅一次；stage_root_share=g_root/sum_all_roots g_root，载货用envelope_m3*km，空驶怠速用reserved_m3*h；V_root=sum唯一实际已分配V_stage。V_root已是逐实际母向量，不得再除供应方母Count分母或再乘母数。首次实际消耗时固定原责任方实测预留商品空间，核对实际包装版本，仅一次推导inside_root_share。A_inbound=sum唯一实际root_actual_count*inside_root_share；V_inbound=sum唯一实际V_root*inside_root_share，用本过程母集合。真实完整供应合同仅当逐母向量经同一原生阶段B/D/n成员构造可核时才可保持完整，没有Count均值另分支。各自数量向量仅在Q归一后为每参考流。 | 母活动：Item(s); 原生载货n_stage/D_stage：t*km; 空驶：km; 已消耗怠速准备：h; 原B_stage：环境向量单位; 几何：m3; 阶段G：m3*km或m3*h | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际运输方式、独立实测尺寸称量距离时钟来源、全源原生D及W阶段无重复。 |
| cp_biology | live_handling | live_custody | primary_records | cup_ID; original_kit_ID; case_ID; state_interval_ID; start_time; end_time; interval_owner_ID; interval_owner_record_ID; original_owner_pool_version; source_cell_ID; application_population_ID; application_period_ID; native_source_population_ID; native_source_period_ID; live_count; dead_count; larval_stage; seal_state; food_state; environment_record_ID; matched_source_status; clock_gap_record; meter_ID; calibration_ID; inlet_stream_ID; outlet_stream_ID; mixture_massflow; species_fraction; water_basis; background_fraction; native_B_bio; native_D_cuph; source_version; uncertainty; gaps | 零售保管方及实际运输方分别记录从同一门开始的原杯区间；不同record_ID保留各自来源并链接同一原时线，不重叠。按实际观测重建状态转移；未观测区间保留未决。原生生物源须匹配完整杯物料清单状态及实际实测环境轨迹。以独立合格完整密封杯流通舱定量外部转移：枚举所有进出及技术环境流，同步实际总混合物流率及同基准物种质量分数；物种净质量=sum_stream(sign*integral(mixture_massflow*species_fraction dt))，入口负、出口正，背景实测不假定零。入口出口流量独立测量，以实测水分及不确定性转换干湿基准；不得从湿质量损失推断CO2或物种。采样频率、滞后、空间覆盖及保守积分误差界须独立验证覆盖整个原生区间；缺口、未验证速率或不匹配运输状态阻止完整性，不能插值补齐。舱体分析仪记录器标气校准计时资产、能源及试样去向在原生生物源内一次纳入；食物制造仍归W。五活体、较少活体、全死、阶段变化、开杯或未决源单元须分别记录。全源D独立实测为实际完整杯状态小时之和，不是五只幼虫乘小时，也不是Q。不按广告温度或运输天数匹配源。 原责任按每实际杯区间互斥，含库存待定失败死亡责任；在每真实责任、状态、源单元或期间改变时切分原区间，链接interval_owner_record_ID，不猜比例。在目标Q之外固定完整同单元应用区间成员及全部受益责任，另保留匹配独立原生实验全集期间和实际实测native_D_cuph。按custody_clock推导native_cuph_c=sum同单元全部应用区间h，H_owned_cell_c_o=sum同一批区间中原记录责任方为o的h；要求全责任H合计等于native_cuph。bio_owner_share_c_o=H_owned_cell_c_o/native_cuph_c，故仅一次恢复V_bio_cell_c=native_B_bio_c*native_cuph_c/native_D_cuph_c，再仅一次V_bio_owned_cell_c_o=V_bio_cell_c*bio_owner_share_c_o；它等于native_B_bio_c*H_owned_cell_c_o/native_D_cuph_c，不是额外乘数。有证责任专属全集的份额为1。不得按杯计数或通用actual_owner_share分生物源。物理H_custody汇总实际责任状态区间h，含已观测H_unmatched_owner；资质状态气体时钟缺失或正源分母非正阻止完整V_bio，但保留小时和已知部分源结果，不能把缺失生物当零。各字段全集派生别名均有原源配置物料状态环境期间版本，名义运输天数不能替代实际暴露。H_custody及其自己的完整V_bio各仅一次除Q。 | 状态杯时钟：h; 混合物流率：kg/s; 物种质量分数：kg/kg; 转移：kg; 原生D：cup*h | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际活力物种环境气体计量资质、原生误差缺口证据及完整原时钟闭合；环境记录器本身不建立连续合规。 |
| cp_packing | packing | parcel_enclosure | primary_records | assembly_ID; configuration_ID; original_receipt_ID; BOM; actual_component_count; component_original_gate_mass; source_ID; native_B_pack; native_D_pack; n_pack; parcel_ID; item_envelope_m3; all_owner_map; original_loss_ID; wrapper_fate; source_version | 包装负责人记录每套原始接收完整外封装及首次使用或使用前损失，含实际标签封合保护及卷芯外包；核实具体供应方原始源或按精确互斥组件物料清单构建。完整件按原接收首次使用基准计，不用后来湿碎片代替。逐实际包裹记录实测几何责任和全部过剩缺陷丢弃。标签打印用电及打印机资本另计，除有证据原生已含；原厂指南印刷归W。总成组成物料清单未知或遗漏实际组件使来源不完整，不得当零。 汇总及源恢复方法：A_enclosure为实际责任总成之和，含使用前损失；V_pack=sum实际责任native_B_pack*n_pack/native_D_pack，排除本地去向；每参考流。 | 总成数：Item(s); 原组件质量：kg; 外廓：m3; 原生向量及D：有证单位 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际总成来源物料清单及外包终末记录；经校准几何及原门测量。 |
| cp_digital | digital_order | http_execution; platform_idle | primary_records | ledger_ID; record_ID; request_ID; original_case_or_campaign_ID; endpoint_config_ID; processor_object_ID; start_time; end_time; result; core_seconds; reservation_slot_ID; reservation_owner; reservation_start; reservation_end; stage_ID; native_B_http; native_D_http; n_http; native_B_idle; native_D_idle_h; n_idle_h; all_owner_map; source_version | 平台运营方导出实际不可变完整请求及已配置预留日志，包括被拒超时浏览电邮退款追踪请求及闭店闲置故障。两行视图对同一执行时钟事件读取同一ledger_ID和record_ID，不新造第二次活动。仅同一调用的重复记录副本可去重，实际重新执行的重试不能删。将digital_split用于实测原供应对象时钟及真实预留配置；重叠核秒分配及闲置槽小时分母包含全部租户SKU。实际原始服务源包含供方界内服务器软件网络、能源冷却备用、资本维修终末及校准；排除支付及商户设备接入线路。不假定已取得真实供应方或来源。 汇总及源恢复方法：N_http为实际责任执行次数之和；H_platform_idle为实际消耗非处理小时乘固定全责任预留份额之和；每个互斥原生源按B*n/D恢复并汇总；每参考流。 | 执行次数及D_http：Item(s); 原生闲置预留：h; core_seconds：core*s; 预留槽：实际计数 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际完整服务器时钟、独立实测核及预留指标和原活动闲置源阶段守恒。 |
| cp_payment | digital_order | payment_attempt | primary_records | processor_ID; operation_ID; operation_type; request_ID; case_ID; original_attempt_time; result; native_source_ID; native_B_pay; native_D_pay; n_pay; source_stage_ID; all_owner_map; source_version | 支付处理商提供每次已执行操作尝试及结果，包括失败退款撤销和实际重试。原生计数覆盖精确操作配置全源全部受益方，独立于扣款额和Q。未执行的状态修正无新增操作次数，但实际通信管理资源保留原源。处理商所含基础设施能源安全管理计量及去向计一次，并证明与商业平台网络阶段分离。不用银行卡费用转排放。 汇总及源恢复方法：N_payment为实际责任原始操作尝试之和；V_pay为精确互斥源native_B_pay*n_pay/native_D_pay之和；每参考流。 | 操作次数及原生D：Item(s); 时钟：UTC时间戳 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 处理商原始记录、全源事件配置分母及源阶段闭合。 |
| cp_access | digital_order | access_circuit | primary_records | circuit_ID; subscriber_ID; start_time; end_time; actual_consumed_h; reservation_slot_ID; reservation_owner; slot_h; all_owner_map; native_B_access; native_D_access_h; source_stage_ID; source_version | 零售商和线路供应方核对实际连接订用容量区间，包括闲置失败及已消耗资源的故障。按digital_split实际配置全受益槽小时责任分配，不按订单或成功销售。远端网络服务仅在另行实测时排除商户终端路由器；实际接入调制解调器路由器含在完整线路源内，连同原生资本供电维护计量及去向，有原阶段证明才从本地电量剔除。未记录接入路径不能假定不存在。 汇总及源恢复方法：H_access为实际线路小时乘固定预留份额之和；V_access=sum native_B_access*n_access_h/native_D_access_h；每参考流。 | 已消耗线路及D：h; 预留槽：实际计数 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 供应方原容量时钟及原生源、实际商户线路计量供电及全部责任闭合。 |
| cp_premises | site_support | premises_capacity | primary_records | premises_ID; premises_source_ID; premises_config_ID; source_period_ID; native_source_population_ID; native_source_measurement_ID; source_interval_set_ID; area_ID; original_area_record_ID; measured_polygon; holes; net_floor_m2; interval_ID; start_time; end_time; reserved_owner; original_reservation_record_ID; owner_reserved_area_m2; person_ID; shift_ID; sanitary_access_ID; original_stage_ID; native_B_premises; native_D_m2h; all_owner_map; source_version | 设施负责人测绘实际楼面几何净面积和连续完整原预留、闭店、闲置占用时钟，包括共享房东临时及待机系统。按premises_split实际全责任实测面积预留分配；在源内部记录真实暖通燃料制冷剂、水、清洁卫生资源、完整上游服务及其基本流输出，不能用笼统设施因子。实际人员班次对应卫生消耗；访客保留单独真实责任历史。计量全部已含组件阶段、计量支持及终末服务；无完整期间区域房东证据不得声称无暖通燃烧或制冷剂。阶段登记将操作设备能源与原生源分母分开。 源与责任链接固定于site_sources。对每个完整实际源配置期间，采集全受益原楼面单元时钟预留区间集I_s，每实物单元时间仅计一次并链接原面积及预留记录。包含全部占用闲置闭店失败及未占用预留责任，内部源组件不增加面积小时。net_floor_m2、start_time/end_time、实测责任预留及不可变all_owner_map为原始观测。在同一完整I_s上派生n_premises_full_s=sum_i net_floor_m2_i*(end_time_i-start_time_i)/3600；n_premises_m2h仅为派生旧别名，不是独立采集目标规模。在同一I_s上按实际固定区间责任份额派生E_premises_owned_s_o，要求全部责任E闭合至n_full。native_B_premises/native_D_m2h须有独立实测完整原生全集、面积时钟配置期间及m2*h覆盖证据和原源测量ID；D绝不来自E、目标份额或Q。先一次完整V_premises_full_s=B_s*n_premises_full_s/D_s恢复，再仅一次目标premises_owner_share_s_o=E_premises_owned_s_o/n_premises_full_s，故V_premises_owned_s_o=V_premises_full_s*premises_owner_share_s_o。等价B_s*E_owned_s_o/D_s是同一个操作，不是额外乘数。不得把已归属E当全规模n、给目标整份V_full或再乘通用区间责任份额。物理E_premises汇总各源已归属E，环境V_premises汇总各源已归属V，仅除Q归一后为每参考流。正源分母缺失非正、完整区间源覆盖或责任闭合不全均保留实际记录为不完整，不能当零或重新归一未知份额。 | 面积：m2; 时间：h; 原生D/n：m2*h; 原生原始资源：逐项记录各自单位 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 测绘校准、完整设施房东清单记录、原生全责任D及真实卫生使用人员班次链接。 |
| cp_assets | site_support | rack_capital; bench_capital; computer_capital; printer_capital; scale_capital; meter_capital; clock_capital; phone_capital; closure_tool_capital | primary_records | asset_ID; row_ID; BOM; component_stage_ID; source_ID; B_asset; D_asset; n_asset; interval_ID; start_time; end_time; shelf_level_ID; surface_polygon; holes; net_m2; reserved_owner; owner_share; physical_device_h; e_asset; expectedL_asset; finalE_asset; prior_owner_pool_Q; repairs; terminal_source; source_version | 资产责任人按assets_history记录每个真实实例、精确完整源和投运至退役全责任区间历史。由同步原端点直接测量时长，逐货架层支承面积及打包台楼面；嵌入时钟电表仅有原物料清单和源证明才作为已含组件，否则记录真实独立仪器。封合工具及电话实际使用即记录；不存在须有实际操作及完整期间支持证据。员工维护同一真实人员时线，直接作业及预留闲置活动责任分开；它是责任驱动，不是额外按工资计算的劳动交换。原生源含实际制造安装维修终末资源一次；全部修订重算旧e/L及来源。实际额外运行资产组件须在精确源物料清单中识别；未表达的必要对象阻止路线完成，不得当零。 汇总及源恢复方法：A_row=sum_a e_a/L_a；V_row=sum_a (e_a/L_a)*(B_asset_a*n_asset_a/D_asset_a)，每真实实例有自己的源；每参考流。 | 资本：Item(s); 设备暴露寿命：h; 货架打包台暴露寿命：m2*h; 原生D/n：实际声明单位 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 真实资产物料清单对应、实测时钟几何、独立有证预期最终寿命、累计全责任份额及校准终末源记录。 |
| cp_energy | site_support | local_electricity | primary_records | ledger_ID; record_ID; meter_ID; segment_ID; start_time; end_time; reading_start_kWh; reading_end_kWh; correction_true_minus_indicated_kWh; observed_reset_endpoints; included_submeter_ID; included_stage_proof; owner_device_h; all_owner_map; E_handling_kWh | 能源责任人对每次实际操作回路测量读取同一不可变ledger_ID及record_ID，保留同仪器无复位区间及复位换表前后实测端点。将末减初与有符号真值减示值修正相加一次；不得跨表相减或再加一次复位调整。仅对有证明已包含子表阶段扣一次；独立互斥电表不扣。优先专属回路；剩余共享操作回路kWh按各区间全部设备实际通电设备秒分配，包括闲置失败责任，不同负载须同期子计量阶段细分；无等负载证明且缺少细分即不完整，不得等时间分配。覆盖队列全部原源时钟。仅用3.6一次将kWh转MJ。保留使用点且供方电压未特指交流电身份，不声称供电组合。 汇总及源恢复方法：E_handling_MJ=3.6*E_handling_kWh，先完成精确阶段责任分配；每参考流。 | 示值及修正：kWh; E_handling_MJ：MJ; 通电时间：device*s | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 真实经校准仪表、不确定性复位记录、原生电能记录及精确已含阶段排除。 |
| cp_calibration | site_support | calibration_service; calibration_partial | primary_records | job_ID; instrument_ID; original_owner; start_time; end_time; execution_state; native_B_cal; native_D_cal; n_cal; standard_asset_ID; reference_material; transport_ID; energy_state; contained_stage_ID; all_owner_map; source_version; native_B_cal_partial; native_D_cal_partial_h; n_cal_partial_h | 实际校准供应方及仪器责任人保留每次完整可追溯作业、真实标准参考仪器材料、其预期寿命份额、证书计时、能源来源状态、人员时钟、运输及试样材料去向。证书和机械参考器不是环境免费。专属作业对应真实仪器；共享校准原生源先按独立计数全部匹配作业配置分配，再按校准有效区间仪器全责任暴露份额分，包括失败闲置。即使无完成作业，也以实际直接细分源阶段保留已消耗中断准备，不能虚构作业次数。精确母源已含计量可凭原阶段证据仅计一次而不加交换；修正替换母B并经原D传播旧责任。 汇总及源恢复方法：N_calibration为实际责任完成作业之和；环境V_cal汇总完整原生B*n/D及互斥实际消耗中断阶段，不能仅因N_calibration=0便为零；每参考流。 | 完成校准作业及D：Item(s); 实际作业时钟：h; 标准器暴露：同单位寿命基准; 部分容量及原生D_partial：h | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 适用时真实资质、来源清单及标准校准能源资产运输责任。 |
| cp_door | door_delivery | door_carriage | primary_records | root_instruction_ID; parent_ID; original_stage_ID; source_ID; source_period_ID; source_scope_version; stage_kind; native_unit; B_stage; D_stage; n_stage; provider_source_member_ledger_ID; provider_source_native_measurement_ID; native_stage_extent_record_ID; leg_ID; vehicle_ID; mode; stage_start; stage_end; loaded_gross_kg; actual_km; actual_empty_km; envelope_m3; reserved_m3; source_stage_root_membership; root_volume_record_ID; original_root_loading_membership; original_root_owner_volume_m3; original_root_owner_volume_record_ID; inside_root_map_version; root_first_consumption_time; root_actual_count; all_owner_map; source_version; parcel_ID; original_kit_ID; case_ID; dispatch_time; receipt_or_refusal_time; return_ID; replacement_instruction_ID | 保留零售放行至客户门口或实际拒收退回去向的真实原物流门口记录，包括错过派送、滞留、重复、失败及未经授权退回。各航空道路等方式由实际记录证明，不从运输商广告推断。生物过程保留自己的源，除非精确证明阶段分离并剔除已含。供货接收物流记录各保留原来源。 供应方实际B_stage是未归一原生源阶段分子，D_stage须有独立实测源全集期间记录。实际全受益n_stage来自载货总kg及段km、空驶km或完整已消耗阶段时钟h。每次实物装卸、预留或配置改变均切分。读取同段每个母成员及实际外廓预留几何，含失败空载闲置受益方，不漏未知成员。按root_record_levels及carriage_sources：V_stage=B_stage*n_stage/D_stage仅一次；stage_root_share=g_root/sum_all_roots g_root，载货用envelope_m3*km，空驶怠速用reserved_m3*h；V_root=sum唯一实际已分配V_stage。V_root已是逐实际母向量，不得再除供应方母Count分母或再乘母数。首次实际消耗时固定原责任方实测预留商品空间，核对实际包装版本，仅一次推导inside_root_share。A_door=sum唯一实际root_actual_count*inside_root_share；V_door=sum唯一实际V_root*inside_root_share，用本过程母集合。真实完整供应合同仅当逐母向量经同一原生阶段B/D/n成员构造可核时才可保持完整，没有Count均值另分支。各自数量向量仅在Q归一后为每参考流。 | 母活动：Item(s); 原生载货n_stage/D_stage：t*km; 空驶：km; 已消耗怠速准备：h; 原B_stage：环境向量单位; 几何：m3; 阶段G：m3*km或m3*h | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际同步物流门口事件、全趟几何时钟闭合、供应方原生计量及共享阶段无重复。 |
| cp_reject | reject_handling | reject_carrier | primary_records | carrier_ID; portion_ID; original_kit_or_assembly_ID; original_case_owner; physical_owner; gate_state; measured_owner_kg; common_container_kg; source_loading_record_ID; open_kg; generated_kg; physical_return_kg; measured_retained_state_change_kg; D_reject; confirmed_missing_kg; observed_close_kg; R_kg; U_kg; receipt_ID; final_fate_ID | 废物责任人在生成装载、每次总出库退回及实测期末，以经校准秤称量实际完整载体及每个责任份额，保持同状态和原份额ID。供货、出库、接收入库和处理是不同原事件；cp_reject、cp_reject_transport及cp_treatment对同一次物理装载读取同一明确链接原装载ledger_ID和record_ID，同时保留各自真实移动服务证据。独立测量同一滞留份额当前质量变化，不从库存残差推断，也不假定退回质量不变。核对载体质量组成和持有实物库存，不另造活体母件计数。退回套装隔离禁再售；完成路线前须有真实合法活体处置去向。未知介质物种释放保留未决，不能从质量损失造笼统空气排放。 汇总及源恢复方法：D_reject为实际责任总出库kg之和。predicted_close=open_kg+generated_kg+physical_return_kg+measured_retained_state_change_kg-D_reject-confirmed_missing_kg；residual=observed_close_kg-predicted_close。正残差为未解释多出，负残差为未解释缺少；两者均不能造排放或转移。每参考流。 | 全部实物总移动、库存、份额及状态变化量：kg | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 可追溯称量校准、实际份额状态退回沿革、独立闭合及真实合法去向证据。 |
| cp_reject_transport | reject_handling | waste_carriage | primary_records | root_instruction_ID; parent_ID; original_stage_ID; source_ID; source_period_ID; source_scope_version; stage_kind; native_unit; B_stage; D_stage; n_stage; provider_source_member_ledger_ID; provider_source_native_measurement_ID; native_stage_extent_record_ID; leg_ID; vehicle_ID; mode; stage_start; stage_end; loaded_gross_kg; actual_km; actual_empty_km; envelope_m3; reserved_m3; source_stage_root_membership; root_volume_record_ID; original_root_loading_membership; original_root_owner_volume_m3; original_root_owner_volume_record_ID; inside_root_map_version; root_first_consumption_time; root_actual_count; all_owner_map; source_version; carrier_ID; loading_ledger_ID; loading_record_ID; portion_ID; receiver_ID; own_movement_record_ID | 保留实际原密封拒收载体转运母、拒绝部分接收、实物退回、空驶调位及等待；仍须真实合法活体接纳。对同一装载仅一次读取同一链接cp_reject loading_ledger_ID及loading_record_ID；移动服务事件以独立own_movement_record_ID保留来源。源恢复前固定运输、接收准备和焚烧阶段界，处理源已含段不得再计。 供应方实际B_stage是未归一原生源阶段分子，D_stage须有独立实测源全集期间记录。实际全受益n_stage来自载货总kg及段km、空驶km或完整已消耗阶段时钟h。每次实物装卸、预留或配置改变均切分。读取同段每个母成员及实际外廓预留几何，含失败空载闲置受益方，不漏未知成员。按root_record_levels及carriage_sources：V_stage=B_stage*n_stage/D_stage仅一次；stage_root_share=g_root/sum_all_roots g_root，载货用envelope_m3*km，空驶怠速用reserved_m3*h；V_root=sum唯一实际已分配V_stage。V_root已是逐实际母向量，不得再除供应方母Count分母或再乘母数。首次实际消耗时固定原责任方实测预留商品空间，核对实际包装版本，仅一次推导inside_root_share。A_waste_carriage=sum唯一实际root_actual_count*inside_root_share；V_waste_transport=sum唯一实际V_root*inside_root_share，用本过程母集合。真实完整供应合同仅当逐母向量经同一原生阶段B/D/n成员构造可核时才可保持完整，没有Count均值另分支。各自数量向量仅在Q归一后为每参考流。 | 母活动：Item(s); 原生载货n_stage/D_stage：t*km; 空驶：km; 已消耗怠速准备：h; 原B_stage：环境向量单位; 几何：m3; 阶段G：m3*km或m3*h | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际运输接收移动记录、经校准几何时钟、原生源分母及独立原阶段登记。 |
| cp_treatment | reject_handling | completed_treatment; partial_treatment | primary_records | job_ID; receiver_ID; line_ID; carrier_ID; portion_ID; original_loading_ledger_ID; original_loading_record_ID; own_intake_record_ID; R_kg; original_pretreatment_mass_kg; completed_portion_ID; U_reject; native_B_full; native_D_completed_kg; native_n_completed_kg; stage_ID; dedicated_partial_start; dedicated_partial_end; native_B_partial; native_D_partial_h; n_partial_h; original_owner_history; source_version | 实际获授权接收方将入库R与逐唯一原处理前份额U独立核实完整受控焚烧分开，原生完整源保留实际线配置、活体接纳处置、能源资本计量排放残渣及终末阶段。源D独立实测为全部责任历史匹配源已完整处理kg总量，不是当前出库D。部分执行及接收前等待准备采用专属原作业和资源时钟直接细分：每起止区间将一条真实线设备专属一项有文件实际载体或子集作业，实测实际直接资源及供应方已含支持，不同作业时钟不得重叠。作业实际开始时以唯一原份额ID及逐成员独立称量同状态责任kg固定全成员集合，包括U为零及失败份额；先将源时钟专属该完整作业，再按全成员原处理前kg份额将该单个源向量仅分配一次，公共载体组件按原装载用途图。真实子集改变须有自己实测成员状态及原来源，不从后期残余质量推断比例，不插值质量时间。纳入误差缺口证据、中断、U为零而消耗容量及全部原生非处理准备；专属时钟资源缺失即不完整。同一装载两个视图仅一次读取明确链接cp_reject记录；不同入库完成和资源源记录各自保留来源。后来完整源以原B及历史替换已证实旧部分阶段，不能叠加，保留全部旧责任池Q修正。接收和去向不明均不是完整服务。 汇总及源恢复方法：U_reject为匹配唯一完全处理原处理前责任kg之和；H_partial为实际责任专属已消耗部分、接收前及非处理h之和。V_full=sum native_B_full*native_n_completed_kg/native_D_completed_kg；V_partial=sum native_B_partial*n_partial_h/native_D_partial_h；替换重叠，各除Q一次。 | R/U及原处理前份额和D_full：kg; 专属部分作业及原生D_partial：h; 原始资源：逐项记录各自单位 | 每次实际事件及区间边界 | 全部原源队列时钟、全部历史责任方及后续修正。 | 实际源场址、供应接收边界及链接原ID，不假定已获实际供应方。 | 每参考流 | 实际获授权路线来源、独立完成证据、专属经校准线资源时钟及全责任原历史；保留D=0而U>0及U=0而部分作业>0两种情况。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| source_aliases | 所有清单行 | 索引s表示不可变原生源记录，不是新增测量。B_event/n_event/D_event为native_B_http/n_http/native_D_http或native_B_pay/n_pay/native_D_pay。非处理native_h/independent_D_h为n_idle_h/native_D_idle_h或actual_consumed_h/native_D_access_h，相应B为native_B_idle或native_B_access。三个运输协议中的B_stage/D_stage/n_stage为实际原未归一源阶段向量、独立原生分母和实际全受益规模；j索引原实物段时段，r索引一个实际母。V_stage_j、stage_root_share_j_r、V_root_r及inside_root_share_r_o严格按root_record_levels派生，绝不是独立猜测原始量。不再使用旧B_root/n_root/D_root、B_transport/D_transport/n_transport或供应方全母Count恢复。live_custody仅用custody_clock同一不可变实际杯状态区间全集派生的H_owned_cell_c_o、native_cuph_c及bio_owner_share_c_o，不用通用actual_owner_share或杯计数比例。其他行actual_owner_share来自已链接固定原套装归属、核秒预留、实测面积设备暴露或同状态载体份额图，不是猜测原始比例。资产e_a为原区间e_asset，L_a为expectedL_asset，退役用finalE_asset替换。每个派生别名保留精确原记录源配置期间版本及全责任闭合。 对premises_capacity，s特指一个完整场所容量源、配置和期间，不是内部暖通清洁组件。net_floor_m2、start_time/end_time及实际原预留all_owner_map记录为原始观测；measured_net_floor_m2_i是同一net_floor_m2记录的别名。按site_sources，n_premises_full_s及旧别名n_premises_m2h是派生的全受益实物净楼面小时；E_premises_owned_s_o是在同一源区间集上派生的目标已归属净楼面小时。两者均不是新的独立原始测量。完整原生恢复后唯一向量责任份额为premises_owner_share_s_o=E_premises_owned_s_o/n_premises_full_s；区间责任份额只已用于构造E，不再乘入向量。native_D_m2h保留独立实测完整原生源全集分母，须精确匹配完整单位面积时钟配置期间覆盖，绝不是E或目标推导量。实际实物区间集只属于一个选定完整源版本；内部原始组件仅贡献该源B，不增加容量数量。 在此场所专用记法中B_s=native_B_premises_s、D_s=native_D_m2h_s；interval_owner_share_i_o即premises_split对责任方o已固定的owner_share_i，不是新分配选择。 | native_B_http; n_http; native_D_http; native_B_pay; n_pay; native_D_pay; native_B_idle; native_D_idle_h; n_idle_h; native_B_access; native_D_access_h; actual_consumed_h; B_stage; D_stage; n_stage; original_stage_ID; root_instruction_ID; source_period_ID; all_owner_map; cup_ID; state_interval_ID; interval_owner_ID; interval_owner_record_ID; source_cell_ID; application_population_ID; expectedL_asset; finalE_asset; e_asset; premises_source_ID; premises_config_ID; native_source_population_ID; native_source_measurement_ID; source_interval_set_ID; original_area_record_ID; original_reservation_record_ID; net_floor_m2; start_time; end_time; owner_reserved_area_m2; native_B_premises; native_D_m2h | B_event; n_event; D_event; native_h; independent_D_h; V_stage_j; stage_root_share_j_r; V_root_r; inside_root_share_r_o; H_owned_cell_c_o; native_cuph_c; bio_owner_share_c_o; actual_owner_share; e_asset; L_asset; measured_net_floor_m2_i; n_premises_full_s; n_premises_m2h; E_premises_owned_s_o; premises_owner_share_s_o; V_premises_full_s |  |
| normalize | 所有清单行 | 每个非参考行用已采集、阶段互斥及按固定责任归属的分子X_row，恰好一次算amount_row=X_row/Q；同原向量V_row/Q也仅一次。Q仅由cp_cases获得。参考retail_delivery数量由method_formula精确定为1。分子保留行原生单位，Q计最终有效承诺个案。不得把中间输入、拒收、补寄、资产、载体或处理固定为1。全部实际原生规模责任步骤在除Q之前完成。Q<=0或源责任未决均不能形成归一完整数据。 | X_row; Q; V_row; cp_cases | amount_row; normalized_vector |  |
| origin_restore | kit_origin; supply_carriage | A_origin为归属最终原责任历史的唯一原套装单位之和；V_W=sum_s B_W_s*n_W_s/D_W_s*actual_owner_share_s。仅对运入母，A_inbound=sum_r root_actual_count_r*inside_root_share_r_o，V_inbound=sum_r V_root_r*inside_root_share_r_o；用carriage_sources已恢复的实际逐母向量，母层和母内层均无原生或Count再除。分别用original_conservation及root_record_levels。若原供应W捆绑源含I，须在W恢复前移除有证据精确完整运输阶段，将该真实原生运输商阶段仅按carriage_sources恢复一次，保留捆绑及底层阶段B/D规模来源并守恒原向量。供应捆绑若缺本法必需可分离原生实物阶段源、分母、规模及成员证据即不完整，不能另造I源或供应方均值。纳入S、F及补寄，保留T、O及旧源版本；当前幼虫数或湿拒收kg不能替代原套装单位。仅一次归一。 | B_W; n_W; D_W; actual_owner_share; root_actual_count; V_root_r; inside_root_share_r_o; cp_origin; cp_supply; Q | A_origin; V_W; A_inbound; V_inbound |  |
| custody_clock | live_custody | 索引c固定一个source_cell_ID、物料清单、杯状态、环境、配置、源版本及匹配应用期间全集；另保留独立原生实验源全集期间及实测native_B_bio_c/native_D_cuph_c。在每次状态、责任方、源单元或期间改变时切分实际原杯区间。每个唯一原杯状态区间i有duration_h_i=(end_time_i-start_time_i)/3600，并从interval_owner_record_ID取得恰好一个原interval_owner_ID，包括待定库存失败死亡责任；owner_indicator_i_o对该记录责任方为1、其他为0，绝非猜测比例。在同一完整应用区间集I_c上，native_cuph_c=sum_i_in_I_c duration_h_i，覆盖全部实际受益方；H_owned_cell_c_o=sum_i_in_I_c duration_h_i*owner_indicator_i_o。要求sum_all_owners H_owned_cell_c_o=native_cuph_c，不重复杯时间状态，也不漏闲置失败及其他责任区间。bio_owner_share_c_o=H_owned_cell_c_o/native_cuph_c。先一次恢复全受益单元V_bio_cell_c=native_B_bio_c*native_cuph_c/native_D_cuph_c，再仅一次算V_bio_owned_cell_c_o=V_bio_cell_c*bio_owner_share_c_o。因此V_bio_owned_cell_c_o也等于native_B_bio_c*H_owned_cell_c_o/native_D_cuph_c；这是同一个计算，不是两个连续乘数。有证目标专属应用全集有H_owned_cell=native_cuph且份额为1，不再乘责任份额。原生D为独立实测匹配完整实验源杯状态h，不是应用规模、责任杯数或Q，始终绑定其源物料状态环境配置期间。物理H_custody=sum_c H_owned_cell_c_o加H_unmatched_owner，后者为已观测原责任杯小时但缺合格匹配源单元；一杯一小时为1 cup*h，不是五只幼虫*h。仅当全部实际责任物理区间有合格匹配单元、完整时钟状态气体证据且无H_unmatched_owner或未决缺口时，V_bio=sum_c V_bio_owned_cell_c_o才完整；否则保留已知小时及部分源结果并明确不完整，不能将缺失生物过程当零。不用杯计数份额或通用actual_owner_share。H_custody及其自己的完整V_bio各归一一次。 | cup_ID; state_interval_ID; start_time; end_time; interval_owner_ID; interval_owner_record_ID; original_owner_pool_version; source_cell_ID; application_population_ID; application_period_ID; native_source_population_ID; native_source_period_ID; native_B_bio; native_D_cuph; source_version; matched_source_status; clock_gap_record; cp_biology; Q | duration_h_i; native_cuph_c; H_owned_cell_c_o; bio_owner_share_c_o; V_bio_cell_c; V_bio_owned_cell_c_o; H_unmatched_owner; H_custody; V_bio |  |
| packing_restore | parcel_enclosure | A_enclosure为首次使用或使用前损失的原实际责任完整总成单位之和，加归属原池的原终末剩余；未完成库存保留来源历史待定。V_pack=sum native_B_pack*n_pack/native_D_pack*actual_owner_share，按实际包裹外廓图分配。原件组件门基准与当前空湿拒收kg分开，不重复原厂杯食物指南和本地外包处理。应用normalize。 | native_B_pack; n_pack; native_D_pack; actual_owner_share; cp_packing; Q | A_enclosure; V_pack |  |
| digital_sources | http_execution; platform_idle; payment_attempt; access_circuit | 按digital_split使用实际责任事件计数N_http和N_payment、已消耗互斥原生H_platform_idle及H_access。每完整Count事件源V_event=B_event*n_event/D_event；n_event为实际原执行，D_event为独立全源匹配执行。若直接构造逐事件向量，则V_owned=sum实际已归属事件向量，N_owned=sum实际事件，不二次应用D_event或核时责任。非处理及接入另以V=B*native_h/independent_D_h恢复，并仅一次取实际全责任预留份额。未执行未来预订无已消耗h；实际无成功的闲置故障仍有h。应用normalize。 | N_http; N_payment; H_platform_idle; H_access; B_event; n_event; D_event; native_h; independent_D_h; cp_digital; cp_payment; cp_access; Q | N_http; N_payment; H_platform_idle; H_access; V_digital |  |
| site_sources | premises_capacity; local_electricity | 对场所，s定义为一个完整实际premises_source_ID、premises_config_ID、source_period_ID、source_version及其精确全受益source_interval_set_ID区间集I_s。由原实测净楼面多边形扣洞及真实start_time/end_time记录重建I_s，在每次实际面积预留责任配置期间变化时切分；每个实物净楼面单元时间跨全部责任方及一个选定完整源版本仅计一次，包括占用闲置闭店失败及未占用预留份额。内部原始暖通清洁卫生组件归B_s，不另加容量源面积小时。由链接原始记录令A_i=net_floor_m2_i，t_i=(end_time_i-start_time_i)/3600。interval_owner_share_i_o仅从premises_split规定的实际原预留all_owner_map推导，sum_all_owners interval_owner_share_i_o=1，不猜测分配残余。在同一I_s上，n_premises_full_s=sum_i A_i*t_i覆盖全部实际受益方，E_premises_owned_s_o=sum_i A_i*t_i*interval_owner_share_i_o对应原目标责任池历史；要求sum_all_owners E_premises_owned_s_o=n_premises_full_s。n_premises_m2h仅为n_premises_full_s旧别名，绝不是E或新原始测量。native_B_premises_s/native_D_m2h_s保留独立实测完整匹配原生源全集面积时钟配置期间及m2*h覆盖；须将独立分母记录与完整I_s覆盖核对，不能从目标E、Q或责任份额推导D。先仅一次恢复V_premises_full_s=native_B_premises_s*n_premises_full_s/native_D_m2h_s，再premises_owner_share_s_o=E_premises_owned_s_o/n_premises_full_s，仅一次V_premises_owned_s_o=V_premises_full_s*premises_owner_share_s_o。同一个结果也等于native_B_premises_s*E_premises_owned_s_o/native_D_m2h_s，不是另一个恢复分配分支。之后不得再乘通用actual_owner_share或区间责任乘数。物理E_premises=sum_s E_premises_owned_s_o；其自己的环境V_premises=sum_s V_premises_owned_s_o。正源n_full或D非正缺失、源覆盖责任记录不完整或闭合未匹配均使数据集不完整，不能把整份源归目标或重新归一未知责任。E_handling_kWh=sum同表无复位段(末减初加真值减示值修正)，再仅一次扣有证明已含子表阶段，之后固定实际专属全责任细分。E_handling_MJ=3.6*E_handling_kWh。不得跨表相减、另作未解释复位修正或二次转换。应用normalize。 | premises_source_ID; premises_config_ID; source_period_ID; source_version; native_source_population_ID; native_source_measurement_ID; source_interval_set_ID; original_area_record_ID; original_reservation_record_ID; net_floor_m2; start_time; end_time; owner_reserved_area_m2; all_owner_map; native_B_premises; native_D_m2h; E_handling_kWh; cp_premises; cp_energy; Q | n_premises_full_s; E_premises_owned_s_o; premises_owner_share_s_o; V_premises_full_s; V_premises_owned_s_o; E_premises; V_premises; E_handling_MJ |  |
| asset_sources | rack_capital; bench_capital; computer_capital; printer_capital; scale_capital; meter_capital; clock_capital; phone_capital; closure_tool_capital | 每个真实实例a先恢复V_asset_a=B_asset_a*n_asset_a/D_asset_a；按assets_history从实际同单位全责任原区间历史推导e_a。f_a=e_a/L_a。A_row=sum_a f_a，V_row=sum_a f_a*V_asset_a，遍历该精确行的真实实例集合。全局累计历史及实际最终寿命替换仍为必需；不编设备名义质量，也不用单个代表源。应用normalize。 | B_asset; n_asset; D_asset; e_asset; expectedL_asset; finalE_asset; cp_assets; Q | A_row; V_row |  |
| calibration_sources | calibration_service; calibration_partial | N_calibration按固定原仪器责任份额汇总实际完成原校准作业。H_calibration_partial汇总专属实际消耗中断、准备非处理作业h，保持同原仪器全责任图。V_cal=sum完整native_B_cal*n_cal/native_D_cal加互斥native_B_cal_partial*n_cal_partial_h/native_D_cal_partial_h；完整作业源替换旧B历史中已证实部分阶段。不得让Count行代替独立h交换。纳入完整标准能源运输去向，各行分别应用normalize。 | N_calibration; H_calibration_partial; native_B_cal; n_cal; native_D_cal; native_B_cal_partial; n_cal_partial_h; native_D_cal_partial_h; cp_calibration; Q | N_calibration; H_calibration_partial; V_cal |  |
| carriage_sources | supply_carriage; door_carriage; waste_carriage | 每唯一实际源阶段区间j，在其原生单位一次恢复V_stage_j=B_stage_j*n_stage_j/D_stage_j：实测全受益载货loaded_gross_kg_j/1000*actual_km_j为t*km，actual_empty_km_j为km，已消耗(stage_end_j-stage_start_j)/3600为h。独立实测D_stage_j属于原匹配供应方原生源全集期间，不属于目标母。以实际同段载货envelope_m3*km或空驶怠速reserved_m3*h得g_j_r，stage_root_share_j_r=g_j_r/sum_all_roots g_j_r。构造V_root_r=sum唯一j V_stage_j*stage_root_share_j_r；这是一个实际母已恢复且已分阶段向量。不得再将V_root_r除供应方全母Count D、乘Count或重乘stage_root_share。按root_record_levels独立枚举实际开始的唯一root_actual_count_r。各运入到门拒收母集合分别以仅一次实测原母内责任图计算A_row=sum_r root_actual_count_r*inside_root_share_r_o，V_row=sum_r V_root_r*inside_root_share_r_o，分别得A_inbound/V_inbound、A_door/V_door及A_waste_carriage/V_waste_transport；V_carriage仅为三者质量核对汇总。全部实物原生阶段、责任及原母历史独立闭合，含已消耗失败非处理阶段。仅在normalize时各自A_row和V_row除Q。 | B_stage; D_stage; n_stage; loaded_gross_kg; actual_km; actual_empty_km; stage_start; stage_end; envelope_m3; reserved_m3; root_instruction_ID; original_root_loading_membership; original_root_owner_volume_m3; root_actual_count; cp_supply; cp_door; cp_reject_transport; Q | V_stage_j; stage_root_share_j_r; V_root_r; inside_root_share_r_o; A_inbound; V_inbound; A_door; V_door; A_waste_carriage; V_waste_transport |  |
| reject_sources | reject_carrier; completed_treatment; partial_treatment | D_reject为实际总出库同状态责任载体kg，独立于入库R及唯一完成原处理前U_reject。V_full=sum native_B_full*native_n_completed_kg/native_D_completed_kg*actual_owner_share，以全源已完成U为分母；当前D可为零。H_partial为实际专属已消耗准备、部分非处理h，V_partial=sum native_B_partial*n_partial_h/native_D_partial_h；实际U可为零。后来完成时保留原责任历史修正并替换有证明重叠阶段。用cp_reject有符号持有载体核对；未解释残差及湿质量改变均不造气体物种或自动回收抵扣。D、U、h分别归一。 | D_reject; U_reject; H_partial; native_B_full; native_n_completed_kg; native_D_completed_kg; native_B_partial; n_partial_h; native_D_partial_h; actual_owner_share; cp_reject; cp_treatment; Q | D_reject; U_reject; H_partial; V_full; V_partial |  |
| row_vector_ownership | 所有清单行 | 环境向量仅绑定自己的交换行：kit_origin=V_W；supply_carriage=V_inbound；live_custody=V_bio；parcel_enclosure=V_pack；http_execution=V_http，仅用实际HTTP执行源；platform_idle=V_idle，仅用互斥实际平台非处理源；payment_attempt=V_pay；access_circuit=V_access；premises_capacity=V_premises；每资本行等于自己的sum_a f_a*V_asset_a。calibration_service仅用V_cal_complete=sum实际责任native_B_cal*n_cal/native_D_cal；calibration_partial仅用V_cal_partial=sum实际责任native_B_cal_partial*n_cal_partial_h/native_D_cal_partial_h。door_carriage=V_door；waste_carriage=V_waste_transport；completed_treatment=V_full；partial_treatment=V_partial。local_electricity用实际E_handling_MJ及匹配交流电供应源。reject_carrier为实物D输出，不是另一完整处理服务。V_digital、V_carriage及V_cal=V_cal_complete+V_cal_partial仅为质量核对汇总，禁止将全向量复制给每成员行。cp_access中n_access_h是分全责任份额前actual_consumed_h的派生别名；资产A_rack_capital/A_bench_capital/A_computer_capital/A_printer_capital/A_scale_capital/A_meter_capital/A_clock_capital/A_phone_capital/A_closure_tool_capital是该精确行实例集合的A_row，不是另一独立数量。各行数量及其自己的向量仅一次除Q。 | V_W; V_inbound; V_bio; V_pack; V_http; V_idle; V_pay; V_access; V_premises; V_asset; V_cal_complete; V_cal_partial; V_door; V_waste_transport; V_full; V_partial; E_handling_MJ; actual_consumed_h; Q | normalized_row_vectors |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | 所有清单行 | 每个未绑定卡在绑定前须有同对象流身份、方向类型状态、属性单位及适用介质证据。计数属性支持不是具体产品服务UUID。历史电力UUID仅用于使用点交流电MJ，不推断供方组合。保留实际原件及不可变记录哈希。 | 实际流及支持直读记录和原生源原件。 |
| no_defaults | 所有清单行 | 不设默认质量寿命、废弃退回死亡份额、天气合规容差、气体背景、服务因子、运输方式或不存在零值。原件建议、商业羽化保证和近似运输天数不建立实际数量及验收阈值。任何连续声明须有完整观测覆盖、资质及保守不确定性；环境记录器仅证明记录样本。 | 实际经校准测量、适用SKU政策版本及不确定性缺口记录。 |
| full_primary_sources | 所有清单行 | 全部完整服务资产原生源须有实际原始分解清单、精确已含排除阶段、全源原生B/D/n及全受益闭合。实际额外必要资源或未知释放不能消失在捆绑名称内。原生源计量校准参考运输能源及终末去向须有一次责任。供应方来源取得、合法接收路线及科学适用性仍待核实，不预设。 | 实际原始清单、阶段登记、合同源时钟校准及全责任守恒。 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| reference_check | retail_delivery | 须满足个案来源SKU物种私人用途网络到门门槛、精确五只存活幼虫完整接收和独立最终Q。逐项核对待定、取消、仅退款、全部撤销、拒收退回补寄及晚修正的原历史。商业成蝶保证不是观测到货存活。 | insectlore-cup; insectlore-guarantee |
| closure_check | 所有清单行 | 核对原N_R=S+F+T+O、唯一母指令阶段计数、实际同状态载体D/R/U退回及持有残差、完整原生B/D/n、全责任时钟和资产累计份额；独立保留Q=0资源。任何正原生源缺D、必要阶段未决、缺口未知不存在或责任余量未闭合均不完整。 |  |
| stage_check | 所有清单行 | W繁育食物原厂阶段止于声明门；门后生物及运输从精确原阶段开始。成功失败商品源各纳一次。核对实际供应捆绑、母子指令唯一性、独立设备与已含组件、校准部分完整及废物完整部分替换。不得自动再售退回活体、重复食物制造、重复归一、自动回收抵扣或从湿残差造物种。 | insectlore-shipping; insectlore-guarantee |
| source_translation_check | 所有清单行 | 声称数据完整前须核实实际原件及实际解析两语参考、身份、边界、行协议单位数量规则来源和画像。必需限定列表保留同时满足关系，来源义务投影至支持字段。候选未绑定身份和现场科学缺口须明确；有限检查、源指纹及翻译对齐不批准科学、许可或发布。商品包含型数据集不能再次叠加同一商品及食物源。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 包含商品来源的五活幼虫网络零售到门服务，仅在实际门及资质完整匹配时使用。 |
| allowed_use | 同实际五活小红蛱蝶幼虫补充杯修订、私人用途网络立即发活体路线及五活到货验收，含实际失败补寄资源。 |
| excluded_use | 增量贸易差额；再次叠加同套装食物制造；全部昆虫活体动物；网笼兑换券批发自提；客户饲养放飞；生态或法律合规声明。 |
| required_metadata | 实际SKU修订及完整物料清单; Vanessa cardui幼虫身份及到货五活体检查; 私人非经营网络立即发活体渠道; 美国本土客户门口起止门; 原制造转零售W门; 商品包含型W及I和制造禁重复画像; 队列个案Q及晚事件版本; 实际原生B/D/n及全责任阶段登记; 状态杯保管时钟及生物源资质; 容积约束原运输责任; 合法实际受控拒收去向 |
| required_quality_disclosure | 实际未绑定身份、五活体检查与源状态不确定性、开放个案库存、原生B/D/n缺口、寿命时钟保管计量许可接收证据、完整直接来源范围及全部Q历史版本。 |
| update_trigger | 任何实际SKU物料政策源阶段、活力状态、退回退款补寄、资源寿命几何时钟分母、接收方或晚事件修正；替换所有受影响原责任方及Q历史。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-62314 | official_guidance | UNSD, CPC Version 3.0, 62314. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62314 | 021活体动物及041非食用活鱼；分类本身不确立方法学。 |
| un-cpc-623 | official_guidance | UNSD, CPC Version 3.0, 623. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 远程订购的新货并运输或交付至客户门口。 |
| un-cpc-02199 | official_guidance | UNSD, CPC Version 3.0, 02199. https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/02199 | 其他活体动物包括昆虫；不证明许可或存活因子。 |
| insectlore-cup | handbook | Insect Lore, Cup Of Caterpillars, L102, 网页快照 2026-11-23. https://www.insectlore.com/products/cup-of-caterpillars-shipped-live-now | 具体新货五只幼虫补充杯、所含食物、Chrys-A-Lid支撑座及指南；发货当日包装。不提供实测质量、当前库存或生命周期清单。 |
| insectlore-cup-help | handbook | Insect Lore Help, Cup of Caterpillars, 网页快照 2026-11-23. https://insectlore.gorgias.help/en-US/cup-of-caterpillars-813875 | 不含蝴蝶饲养网笼；帮助页另列贴纸，须用实际有日期的SKU物料清单解决差异，不假定任一清单穷尽。 |
| insectlore-species | handbook | Insect Lore Help, Which butterfly species does Insect Lore provide?, 网页快照 2026-11-23. https://insectlore.gorgias.help/en-US/which-butterfly-species-does-insect-lore-provide-280685 | 小红蛱蝶Vanessa cardui；支持销售物种，不代替实际批次鉴定。 |
| insectlore-shipping | handbook | Insect Lore, Shipping and Returns, 网页快照 2026-11-23. https://www.insectlore.com/pages/shipping-and-returns | 网络立即发活体订单、美国本土配送、电子邮件追踪、实际退回不得再售。运费与典型时效不是活动数据。 |
| insectlore-guarantee | handbook | Insect Lore, The Insect Lore Guarantee, 网页快照 2026-11-23. https://www.insectlore.com/pages/the-insect-lore-guarantee | 商业羽化保证及不同的咨询、补寄和缺件程序；不是到货死亡默认值或法定限值。 |
