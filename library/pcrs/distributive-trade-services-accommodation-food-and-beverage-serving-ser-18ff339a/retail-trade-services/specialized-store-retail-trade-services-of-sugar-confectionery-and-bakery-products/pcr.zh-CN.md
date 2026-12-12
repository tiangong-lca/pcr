---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 糖果专门店原厂密封果味明胶软糖袋柜台零售服务

## 1. 范围与适用性

本 PCR 定义特定原封软糖袋零售服务，从真实门店收货到最终有效柜台验收及后续修正/去向记录。其完整增量 RETAIL 清单采用固定类别方法及全部具名过程卡；真实绑定及采集仍为必需。下列所有规则及必需字段对接纳路线均为强制。公开产品/门店页仅支持类别可行性。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products |
| classification_refs | CPC:3.0:62225; narrower |
| covered_products | 原厂密封袋装明胶凝胶果味软糖的糖果专门店柜台服务；实际品牌、国家、配方修订及装量定义g |
| excluded_products | 植物胶/无明胶、酸味包衣或其他糖果路线；散装自选、烘焙/糖/糖蜜/巧克力零售；整箱单位服务、制造/餐饮/网购/批发/非专门零售 |
| representative_product | HARIBO Goldbears UK160g、目录号2HAR160B及内袋EAN5012035962142仅为有限商业案例，不规定品牌、国家、型号或标称装量 |
| production_route | 实体糖果专门店，完整袋货架/柜台，消费者柜台自取，有证据的无供热/供冷设备路线 |
| market_state | 原厂原封、常温果味软糖及完整内袋；须有真实标签、状态及收货质量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 一袋果味软糖 原封袋的专门店柜台零售服务 |
| 数量要求 | 针对一个不同原袋的一份最终有效服务 |
| 性能要求 | 准确批次/规格及封口验收；不含制造、开袋或餐饮 |
| 使用寿命或周期 | 从收货汇总池到声明截止，含全部迟到验收/去向替换 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一袋果味软糖 原封袋的专门店柜台零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际SKU及内袋EAN; 国家及配方修订; 批次标签及内袋物料清单; 真实收货内容物/袋质量; 完整封口及存储状态; 实体专门店证据; 汇总池及截止/版本; 最终有效验收及迟到退货; S/F/T/O原始背景归属; 无供热/供冷设备证据; 完整增量RETAIL来源范围; 提供方及资产来源边界 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| service_unit | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考1与输出1表示服务，不是商品质量。Q采用 service_count；全部最终量每参考流表达，除法前保留真实原始来源单位。 |
| sealed_bag_count | failed_original; receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 原始内袋，不是外箱数量，不得由标称装量推算数量。failed_original为来源当量输入；其他指定行为保管辅助交换。 |
| carrier_mass | returned_opened; waste_intact; waste_opened | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 实际完整湿载体净质量，含自身袋但不含外容器。与原来源制造参考kg及袋数量不同。 |
| electricity_unit | counter_ac | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实际已归属kWh乘3.6一次；交流电提供方仍未明确。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 门店收货门槛真实核实批次原袋；供应商发运W及独立入场I保留归属关联 |
| starting_condition_role | incremental_retail_service |
| product_classification_scope | CPC3.0 62225 narrower |
| recursive_input_rule | 不得自动追溯同类服务；保留真实原始商品来源及责任 |
| upstream_dataset_requirement | F需要完整批次/配置W_i及独立边界I_i；S仅属GOODS；T/O保留持续原始历史 |
| disclosure | 全部已纳入卡片范围、准确来源身份、路线/无设备证据、Q及全部未核实身份；固定合并后才可声称完整RETAIL |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail; custody; residual | 准入原厂密封袋装明胶凝胶果味软糖，在实体糖果专门店柜台未开封销售。固定实际国家/配方修订、完整原料及明胶物种/来源声明、凝胶/制造路线、批次、袋体/封口/印刷/胶BOM、实际接收内容物及包装质量和供应方边界。排除植物胶/无明胶及酸味包衣路线；认证声明不能替代实际配方/来源证据。整外箱不是服务单位，记录实际内袋数和包装份额，不规定12袋。HARIBO制造商与分销商描述是分别有限的案例观察，不证明当地当前库存、袋质量/BOM或相同配方；使用前须通过实际批次/放行证据解决冲突。 | haribo-goldbears; forrest-goldbears |
| class_scope | all inventory rows | 可复用类别为常温原厂密封袋装明胶凝胶果味软糖，由实体糖果专门柜台未开封销售。品牌/国家/标称规格可变化，但须有分别实际g数据；明胶物种/来源及实际原料为强制来源字段，不根据品牌或认证推断。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家或包装规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均袋/罐或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-62225; haribo-goldbears; forrest-goldbears |
| channel_gate | retail | 须有带日期的现场品类、货架/柜台观察及真实消费者选购、付款、柜台交付记录，证明实体糖果专门店渠道。HARIBO 门店目录只证明渠道存在，不证明某分店有此 SKU。排除网上下单、配送、整箱批发、非专门超市、散装自选、重新包装、烘焙、糖果制造、加热、顾客食用试吃及饮料/食品供应。原封顾客退货仅可在另有验收记录后再售；有效服务不得开袋。独立牺牲性的常规质量检测样品仍作为 goods_history 中的失败品纳入。 | un-cpc-62225; haribo-stores |
| core_boundary | all inventory rows | 增量零售清单包括：实际收货/保管、目标柜台/货架回路电力、失败原品制造及两种状态的实际废物外运。现场电力包含设施/出租方可归属零售回路，排除上游/提供方电力。另列具名过程卡已覆盖设施、资产、支持、常规质量检测、运输及处理；完整 RETAIL 数据集声明前须全部采集核实。成功商品的制造与供应商至门店入场运输在 RETAIL 外，仅属于另行命名的 GOODS；其 F 部分仍须纳入 RETAIL。追溯同类服务投入不得替代原始商品向量。 | jrc-retail; ghgp-product |
| plant_gate | retail | 所接纳的常温路线要求证明：在全部直接/共享/出租方/租赁/临时/备用服务区域及营业、闭店、空闲、维护期间，均无供热/供冷设备、外购热/冷、固定燃烧及含制冷剂设备。该要求包括建筑环境调节，不仅是糖果冷藏。须记录场所及设备调查、合同、回路/燃料图和出租方全期间确认；未知即不能接纳路线。必要照明、收银、信息技术、安防、网络、管理不因本门槛而排除，仍由 completion_map 纳入。有此类设备服务的店铺须先独立审查范围扩展及真实来源、化学组分、单位、介质方法，不得以零设备清单替代。 | jrc-retail |
| goods_history | retail; custody; residual | 收货时预先固定同一 SKU/配置汇总池及 original_ID 归属；保留零销售、失败、闭店期间。Q 是截止时仍具有最终有效服务验收的不同 original_ID 数，每个原品即使退货再售也最多计一次。撤销验收无需发生实物退回；仅财务退款/折扣不改变有效验收。实际事件日期与原归属池/版本分别记录；所有迟到的保管、资源、去向变更均替换原归属分子及 Q，不得迁移到新的方便汇总池。整体 Q=0 时保留原始负荷且不可归一化。隔离既不是有效输出，也不等于判废。 | ghgp-product |
| original_responsibility | failed_original | 每个 original_ID 须有一个当前有证据的 S/F/T/O 归属：S 为最终验收商品；F 为零售方负责的判废、丢失、牺牲样品，或外部保留但未有效验收且无签署后续责任；T 为接受完整来源持续责任的指定供应商/内部接收方；O 为已识别的未结存货/隔离。归属未知即不完整，不得默认 O 或零。W_i 是严格截至供应商发运的实际完整软糖及原始内袋制造向量，须有真实来源分母 D_i、原始数量/质量/物料清单；收货门槛的独立入场 I_i 为必需。若来源捆绑，须核实各阶段互斥。整袋 W_i 与 I_i 只跟随一个归属一次；后代载体不得各自获取 W_i。重分类替换全部历史归属/向量/版本。F 的 failed_original 展开 W_F 一次，transport_completion 加 I_F 一次。T 即使有供应商贷项也须有接收者、状态、日期及来源延续；S 的制造/入场仅在 GOODS 中加入。 | ghgp-product |
| custody_satellites | receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | 这六张原封袋保管卡仅为不表征的实物辅助交换，不增加商品背景、第二份服务或抵扣。按互斥的收货、顾客原封退货、内部调入、顾客交付、供应商调出、内部调出类别，计数真实 (original_ID,event_ID) 对；无实物移动的状态修改不产生事件。gross_handover 包括已验收与从未验收的真实交付。外部保留但无效验收的袋仍属于该次交付，记录指定接收者、原封状态及当前背景归属，不成为第二次外运或自动成为零售废物。内部转移汇总以相同 transfer_ID 成对抵消。开封/破损的供应商、顾客或内部产品交付须先有具体匹配扩展才能完整；顾客退回的开封废物改用 returned_opened。 | ghgp-product |
| waste_gate | returned_opened; waste_intact; waste_opened | 须在实际移动门槛称量每个完整载体的净 kg、状态/批次/来源编号，另记录保留袋/内容物作质量核查。waste_intact 为完整未开封原软糖袋；waste_opened 仅为实际收集的剩余 果味明胶软糖与其自身已开封/破损内袋的混合物。不得假定纯塑料、干物质、恒定水分或每载体标称 160 g。混合载体须有接收方签署接受其实际组成及匹配完整处理。开袋、袋料分离、外来垃圾及状态变化不得隐藏于两张卡中，须先添加真实逐项状态扩展。发运不等于接收端入口或成功处理；保留拒收、退回、部分处理的资源与运输。直接发运量不得再次扣除持有存货。载体所含物质不得重复记作基本排放。 | jrc-retail |
| consumables_gate | retail; housekeeping; packaging | 仅接纳未加热用水清洁、电子记录/收据及消费者自备携带方式；须有真实全期间直接/共享/出租方/租赁/常规支持证据，证明无配方清洁剂、一次性擦拭品、打印收据、附加购物袋、其他入场膜/衬料/绑带及完整资产物料清单外电池。未知即不完整，不等于缺失。真实来源状态/方法与本固定路线不同，须先经独立审查扩展才能适用；不得隐藏于合并交换。常规质量检测耗材及样品处理仅在真实签署的routine_qa完整原范围证据证明时包含其中，否则本路线不完整。 | jrc-retail |
| waste_provider_link | returned_opened; receiver_return_intact; receiver_return_opened; waste_intact; waste_opened; case_waste; case_return; effluent; treat_intact; treat_opened; treat_case; treat_effluent; partial_treatment; handling_service | 废物实物转移仅关联如下明确提供方：waste_intact→treat_intact，waste_opened→treat_opened，case_waste→treat_case，effluent→treat_effluent；returned_opened/receiver_return_intact/receiver_return_opened/case_return恢复真实保管，不构成另一份完整处理服务。不得再为任何废物转移展开第二个处理提供方。最终U独立于每次毛D/退回事件；真实未完成处理及互斥装卸以载体原来源份额及原事件归属关联partial_treatment/handling_service一次。因此废物外运不是无处理/无责任辅助量。接纳废液路线为计量连续管道至指定接收方，无槽车退回；其他路线不能通过本路线门槛。 | jrc-retail |
| case_custody_satellites | case_supplier_out; case_internal_out | 这两张真实未用外箱输出行仅为不表征的包装对象保管辅助量，与六张原软糖袋保管行分开。不得再次包含原内容物。保留实际接收者/状态/来源/向量/参考及签署持续责任；不新增制造或抵扣，单纯责任变化不产生实物移动。 | ghgp-product |
| return_waste_gate | returned_opened; waste_intact; waste_opened; receiver_return_intact; receiver_return_opened | 接纳的顾客废物退回仅限零售失败F：须分别取得持有者实际废弃声明、实物废物接收记录及当前原品S/F/T/O证据，独立证明零售失败且归F。开封、不合格、退款、隔离或实物退回本身均不建立废物或F。未声明废弃的开封/隔离袋仍为Product，超出原封产品路线，未有经审查具体状态产品方法前不得进入returned_opened。仍有效S的消费后回收属于另一个非目标目的/受益方，本PCR排除其服务；其真实资源在每个共享来源中归于该指定受益方，不进入Q或F制造。W_i/I_i仅跟随有证据的当前原品单一归属；Waste输入本身不改变该归属。接收方退回废物保留原废弃证据及真实原事件归属，不新增判废。 | ghgp-product; jrc-retail |
| shipment_source_conservation | failed_original; outer_case; loaded_freight; empty_freight; idle_freight | 供应商发运W_i仅含软糖内容物及完整原内袋；outer_case制造仅含完整空瓦楞外箱箱体/印刷/接合胶黏剂。要求真实供应商组件/阶段向量、准确原单位及数量记录；未分解整箱/制造环境向量不得按未知质量/数量份额拆分。full_case_dispatch_kg准确表示实际装满外箱毛kg，包含全部原袋及外箱，排除独立称量外托盘/车辆皮重。它仅为实物托运质量核查，不得在各袋I_i之外再当外箱本体制造/运输数量。同门槛同托运独立实测net_case_dispatch_kg及汇总original_complete_bag_dispatch_kg，不用标称160g或未知皮重推算。每个真实运输来源仅选shipment_quantity_modes中一个来源模式；原袋/外箱/来源份额编号穷尽托运一次，并使原单位已分配活动守恒。各原袋I_i排除已归outer_case的箱对象份额；外箱首次事件入场归属不重复已归袋的整托运。准确整托运提供方范围不得在第二张卡再加一次；阶段/组件分离未知阻止完整。 | ghgp-product; jrc-retail |
| asset_stage_partition | all inventory rows | 每个实际本地公用工程/装卸/运输来源保留不变电表/清洁批次/事件/阶段键，并在适用时记录asset_ID。常规零售运行/清洁/质量检测保留于counter_ac/fresh_water/effluent/support。资产专属安装、结构维修、维护、终端装卸资源按真实原单位先进入该资产V_j，再乘寿命比例；仅从真实包含该份额的零售父来源移除实测部分，不从独立互斥电表/清洁批次再次扣除。K_source_s=K_retail_s+K_asset_tagged_s+K_other_s核对真实观察来源范围；供水/废液同理使用独立计量同门槛净kg。细分未知即不完整，不随意分配剩余。资产货运仅归asset_ID一次，不再进入当前物流。准确远端制造/维修/处理提供方阶段保留其自身必要电/水/残余物，仅排除同一本地真实来源键匹配重复事件。禁止对远端提供方一概删公用工程。 | ghgp-product |
| scope_obligations | all inventory rows | 全部范围/前景义务由scope_gate、channel_gate、plant_gate、consumables_gate、return_waste_gate、original_responsibility、shipment_source_conservation、asset_stage_partition及具名数量/采集/质量规则执行。每个真实接纳资源须进入其已有具名卡/协议；不得仅从普通引言或规范上下文推断缺失、批准或数值默认。 | ghgp-product |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 柜台服务及原品失败责任 | required | 接纳的准确原封袋路线 | 已纳入零售来源及固定合并 | retail_service |
| custody | 原始原封袋实物保管 | required | 仅真实实物移动 | 不表征辅助交换及库存质量核查 | Q |
| residual | 真实原袋废物载体 | conditional | 真实判废/退回载体；缺失须有证据，未知即不完整 | 湿载体移动及完整处理关联 | Q |

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assets | 资产 | conditional | 真实存在及来源活动；缺失须有原证据，未知即不完整 | 已纳入完整RETAIL来源类别 | Q |
| support | 支持服务 | conditional | 真实存在及来源活动；缺失须有原证据，未知即不完整 | 已纳入完整RETAIL来源类别 | Q |
| housekeeping | 清洁 | conditional | 真实存在及来源活动；缺失须有原证据，未知即不完整 | 已纳入完整RETAIL来源类别 | Q |
| packaging | 外箱 | conditional | 真实存在及来源活动；缺失须有原证据，未知即不完整 | 已纳入完整RETAIL来源类别 | Q |
| logistics | 物流 | conditional | 真实存在及来源活动；缺失须有原证据，未知即不完整 | 已纳入完整RETAIL来源类别 | Q |
| treatment | 处理 | conditional | 真实存在及来源活动；缺失须有原证据，未知即不完整 | 已纳入完整RETAIL来源类别 | Q |

### 过程：柜台零售 (`retail`)

#### 输入

##### 产品流

###### 供应商发运门槛的失败原始完整袋 (`failed_original`)

零售方负责失败原品的来源当量制造输入，不是第二次实物收货。采用 failed_background 及实际完整原始 W_i，不重复内袋。

- 选定流: 果味软糖 原封完整袋，供应商发运制造
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_F/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_failed`
- 来源: haribo-goldbears; forrest-goldbears

###### 全部真实现场使用点电力 (`counter_ac`)

实测来源阶段划分后的真实零售运行及常规支持电力。按power_quantity读取原始寄存器/重置/换表或互斥原始功率记录；直接/共享零售分配前按asset_stage_partition识别真实资产工作份额，不重复扣除互斥电表。远端提供方电力保留于其自身匹配来源。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则: 3.6*K_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_power`
- 来源: jrc-retail

#### 输出

##### 产品流

###### 最终有效零售服务输出 (`retail_service`)

经验收修正后，针对一个准确原封袋的一份有效服务，采用 service_count；不是袋制造输出，也不是外箱服务。

- 选定流: 一袋果味软糖 原封袋的专门店柜台零售服务
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 方法公式（`method_formula`）
- 采集协议: `cp_events`
- 来源: un-cpc-62225

### 过程：原封商品保管 (`custody`)

#### 输入

##### 产品流

###### 原始供应商原封收货 (`receipt_pack`)

此门槛实测毛事件类别数量。采用 custody_satellites 与 goods_balance；仅为不表征的实物辅助交换，不是制造来源或抵扣。

- 选定流: 实物保管中的果味软糖 原封袋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_R/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_custody`
- 来源: forrest-goldbears

###### 真实顾客原封退回 (`return_pack`)

此门槛实测毛事件类别数量。采用 custody_satellites 与 goods_balance；仅为不表征的实物辅助交换，不是制造来源或抵扣。

- 选定流: 实物保管中的果味软糖 原封袋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_CR/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_custody`
- 来源: forrest-goldbears

###### 真实原封内部调入 (`transfer_in`)

此门槛实测毛事件类别数量。采用 custody_satellites 与 goods_balance；仅为不表征的实物辅助交换，不是制造来源或抵扣。

- 选定流: 实物保管中的果味软糖 原封袋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_TI/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_custody`
- 来源: forrest-goldbears

#### 输出

##### 产品流

###### 原始原封袋顾客毛交付 (`gross_handover`)

此门槛实测毛事件类别数量。采用 custody_satellites 与 goods_balance；仅为不表征的实物辅助交换，不是制造来源或抵扣。

- 选定流: 实物保管中的果味软糖 原封袋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_H/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_custody`
- 来源: forrest-goldbears

###### 真实原始原封供应商交接 (`supplier_pack`)

此门槛实测毛事件类别数量。采用 custody_satellites 与 goods_balance；仅为不表征的实物辅助交换，不是制造来源或抵扣。

- 选定流: 实物保管中的果味软糖 原封袋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_P/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_custody`
- 来源: forrest-goldbears

###### 真实原封内部调出 (`transfer_out`)

此门槛实测毛事件类别数量。采用 custody_satellites 与 goods_balance；仅为不表征的实物辅助交换，不是制造来源或抵扣。

- 选定流: 实物保管中的果味软糖 原封袋
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: N_TO/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_custody`
- 来源: forrest-goldbears

### 过程：原袋残余物处理 (`residual`)

#### 输入

##### 废物流

###### 真实顾客开封废物退回 (`returned_opened`)

实际完整湿载体移动，原内袋保留于载体内，排除外运容器皮重。采用 waste_gate 与 held_waste；制造/入场仅由original_responsibility决定，不由该废物交换重分类。 采用return_waste_gate：仅收独立证明零售失败F且有废弃声明的顾客退回；不得纳入仍有效S消费后回收或未废弃隔离品。

- 选定流: 剩余 果味明胶软糖与自身开封内袋的废物
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: M_RW/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: jrc-retail

###### 真实接收方废物退回 receiver_return_intact (`receiver_return_intact`)

拒收/未完成处理后实际同状态载体kg实物退回，关联原载体/托运/尝试/退回编号。属于 held_waste 的 M_TR，不新增制造/判废。仅状态修改无移动不产生交换；改变状态采用真实具名状态卡并保留原来源历史。 采用return_waste_gate：仅收独立证明零售失败F且有废弃声明的顾客退回；不得纳入仍有效S消费后回收或未废弃隔离品。

- 选定流: 完整未开封原始 果味明胶软糖袋废物
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: M_TR_intact/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: jrc-retail

###### 真实接收方废物退回 receiver_return_opened (`receiver_return_opened`)

拒收/未完成处理后实际同状态载体kg实物退回，关联原载体/托运/尝试/退回编号。属于 held_waste 的 M_TR，不新增制造/判废。仅状态修改无移动不产生交换；改变状态采用真实具名状态卡并保留原来源历史。 采用return_waste_gate：仅收独立证明零售失败F且有废弃声明的顾客退回；不得纳入仍有效S消费后回收或未废弃隔离品。

- 选定流: 剩余 果味明胶软糖与自身开封内袋的废物
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: M_TR_opened/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: jrc-retail

#### 输出

##### 废物流

###### 真实未开封判废载体发运 (`waste_intact`)

实际完整湿载体移动，原内袋保留于载体内，排除外运容器皮重。采用 waste_gate 与 held_waste；制造/入场仅由original_responsibility决定，不由该废物交换重分类。 采用return_waste_gate：仅收独立证明零售失败F且有废弃声明的顾客退回；不得纳入仍有效S消费后回收或未废弃隔离品。

- 选定流: 完整未开封原始 果味明胶软糖袋废物
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: M_D_intact/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: jrc-retail

###### 真实开封或破损自身袋载体发运 (`waste_opened`)

实际完整湿载体移动，原内袋保留于载体内，排除外运容器皮重。采用 waste_gate 与 held_waste；制造/入场仅由original_responsibility决定，不由该废物交换重分类。 采用return_waste_gate：仅收独立证明零售失败F且有废弃声明的顾客退回；不得纳入仍有效S消费后回收或未废弃隔离品。

- 选定流: 剩余 果味明胶软糖与自身开封内袋的废物
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: M_D_opened/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_waste`
- 来源: jrc-retail

### 过程：资产 (`assets`)

#### 输入

##### 产品流

###### 完整店铺建筑结构 (`building_shell`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实店铺完整建筑结构，不含装修及设备
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整店铺固定装修 (`fixed_fitout`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整店铺固定装修，不含建筑结构及所有另列设备
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整陈列货架 (`display_shelf`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整陈列货架单元
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整收银柜台 (`checkout_counter`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整收银柜台家具
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整照明灯具 (`luminaire`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整零售照明灯具，含光源
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整非制冷空气风扇 (`air_fan`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整无加热及无制冷剂电循环风扇
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整收银计算机终端 (`pos_terminal`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整收银计算机终端，含自身显示器及原内部组件
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整支付读卡器 (`payment_reader`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整银行卡支付读卡设备
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整网络路由器 (`network_router`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整网络路由设备
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整安防摄像机 (`security_camera`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整安防摄像设备
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整管理计算机 (`admin_computer`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整管理计算机，含自身显示器
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整常规质量检测秤 (`qa_balance`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整经校准质量检测称重设备
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整可重复使用清洁拖把 (`cleaning_mop`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整可重复使用清洁拖把，含装配杆及拖把头
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

###### 完整可重复使用清洁布 (`cleaning_cloth`)

本卡j为此处具名的准确完整物理实例/型号/物料清单。采用asset_instance_quantity，以各真实供应商D_provider/单位及实测同对象数量恢复V_j；完整对象kg须用真实校准净质量，不得用纯组分。按asset_lifetime采用固定自身几何/设备时长/清洁面积暴露、全部历史替换及一次D_j*f_jh*(V_j/D_j)。asset_stage_partition在f前确定本地安装/维护/寿命终结公用工程及货运归属，排除重复常规零售事件并保留远端提供方自身必要资源。

- 选定流: 真实完整可重复使用超细纤维清洁布
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: D_j*f_jh/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_assets`
- 来源: ghgp-product; jrc-retail

### 过程：支持服务 (`support`)

#### 输入

##### 产品流

###### 实测端点连接接入 (`network_access`)

真实提供方原单位及分母为必需；采用 support_attribution 及 support_card_quantity。保留直接细分与失败/空闲/空预留；不重复现场电力/资本及另一远程提供方阶段。常规质量检测须有真实签署完整分析/服务范围及检测方法、原单位、资源及样品去向；排除原软糖制造/入场（failed_original）及顾客餐饮。仅有预设目的及真实来源归属时才另列方法研究。

- 选定流: 外部网络端点连接服务，不含现场路由器及电力
- 流属性/单位: 时长 / h
- 数量规则: n_network_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: ghgp-product; jrc-retail

###### 真实支付处理尝试 (`payment_processing`)

真实提供方原单位及分母为必需；采用 support_attribution 及 support_card_quantity。保留直接细分与失败/空闲/空预留；不重复现场电力/资本及另一远程提供方阶段。常规质量检测须有真实签署完整分析/服务范围及检测方法、原单位、资源及样品去向；排除原软糖制造/入场（failed_original）及顾客餐饮。仅有预设目的及真实来源归属时才另列方法研究。

- 选定流: 外部银行卡支付授权处理尝试，仅含远程后台
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: n_payment_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: ghgp-product; jrc-retail

###### 真实零售管理处理 (`admin_processing`)

真实提供方原单位及分母为必需；采用 support_attribution 及 support_card_quantity。保留直接细分与失败/空闲/空预留；不重复现场电力/资本及另一远程提供方阶段。常规质量检测须有真实签署完整分析/服务范围及检测方法、原单位、资源及样品去向；排除原软糖制造/入场（failed_original）及顾客餐饮。仅有预设目的及真实来源归属时才另列方法研究。

- 选定流: 外部零售管理记录处理服务，不含现场工作站及电力
- 流属性/单位: 时长 / h
- 数量规则: n_admin_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: ghgp-product; jrc-retail

###### 原始远程安防视频处理 (`video_processing`)

一个Item(s)为一个真实已处理帧。采用support_card_quantity：原capture_n_s/capture_D_s为匹配帧数，直接/共享帧编号集合互斥，远程处理范围排除现场摄像机/电力及字节时长存储。

- 选定流: 远程安防视频帧处理服务，不含现场摄像机及其电力
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: n_video_frames_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: ghgp-product; jrc-retail

###### 真实远程视频存储 (`video_storage`)

真实提供方原单位及分母为必需；采用 support_attribution 及 support_card_quantity。保留直接细分与失败/空闲/空预留；不重复现场电力/资本及另一远程提供方阶段。常规质量检测须有真实签署完整分析/服务范围及检测方法、原单位、资源及样品去向；排除原软糖制造/入场（failed_original）及顾客餐饮。仅有预设目的及真实来源归属时才另列方法研究。

- 选定流: 远程安防视频字节时长存储服务，不含原视频帧处理
- 流属性/单位: 数据存储量*时间 / GB*h
- 数量规则: n_storage_GBh_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: ghgp-product; jrc-retail

###### 真实常规零售质量检测 (`routine_qa`)

一个Item(s)为针对已提交原袋的一次真实已执行质量检测尝试，不论成功/失败/中止/无结果阶段路径均计一次。support_card_quantity从全部实际已执行阶段原单位数量及提供方恢复各真实尝试向量，不套完整成功因子。重复真实尝试保留资源，零成功原始池保留；原牺牲F袋背景仅一次。

- 选定流: 针对一个已提交原始软糖袋任务的真实受托质量检测尝试
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: n_qa_attempts_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_support`
- 来源: ghgp-product; jrc-retail

### 过程：清洁 (`housekeeping`)

#### 输入

##### 产品流

###### 真实未加热清洁供水 (`fresh_water`)

按water_measurement采用独立供水/出口表、真实代表性已知体积密度样及独立实测专属管道接收门槛。以water_only_quantity对真实直接细分或清洁m2共享数量归属一次，再/Q。门店完整废液出口不是接收U；所有真实来源阶段/资产工作份额按asset_stage_partition分开。

- 选定流：自来水 `e5fef5ef-cb14-4e50-b037-cbf93e30b87c`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: W_clean_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_cleaning`
- 来源: jrc-retail

#### 输出

##### 废物流

###### 真实完整清洁废液排放 (`effluent`)

按water_measurement采用独立供水/出口表、真实代表性已知体积密度样及独立实测专属管道接收门槛。以water_only_quantity对真实直接细分或清洁m2共享数量归属一次，再/Q。门店完整废液出口不是接收U；所有真实来源阶段/资产工作份额按asset_stage_partition分开。

- 选定流: 含所收集店内尘物的完整水性零售清洁废液
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: E_clean_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_cleaning`
- 来源: jrc-retail

### 过程：外箱 (`packaging`)

#### 输入

##### 产品流

###### 原始完整运输外箱 (`outer_case`)

真实完整空外箱制造含自身印刷/胶黏剂，排除全部软糖内容物/内袋，须独立核实供应商组件/来源数量。case_quantity将互斥首次开箱/开箱前失败分配一次；shipment_source_conservation及shipment_quantity_modes固定箱对象直接、共享实物行程或提供方真实已分配原单位数量。full_case_dispatch_kg仅为装满箱毛重质量核查，不得在完整袋入场之外再作箱本体kg。

- 选定流: 真实完整瓦楞纸板运输外箱，含自身印刷及接合胶黏剂
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: C_case_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_packaging`
- 来源: forrest-goldbears; jrc-retail

##### 废物流

###### 真实同状态空外箱废物退回 (`case_return`)

接收方真实退回的完整空载体kg，不是新外箱投入或新判废。保留原来源/尝试/退回编号及真实运输；原始当前库存与最终U分开。

- 选定流: 含自身印刷及接合胶黏剂的空原始瓦楞纸板运输外箱废物
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: M_case_R_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_packaging`
- 来源: jrc-retail

#### 输出

##### 产品流

###### 真实未用原始外箱供应商转移 (`case_supplier_out`)

实际实物交给指定接收者的未用完整外箱对象数量，不含已在原封袋保管中计数的软糖内容物。此为明确不表征的包装保管辅助量，不新增制造/抵扣。将原未分配外箱来源向量及独立入场参考转给签署持续接收历史；不得由责任变化产生实物移动。采用case_balance及case_transfer_quantity。

- 选定流: 未使用原始完整瓦楞纸板运输外箱，仅为包装对象
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: C_unused_supplier_out/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_packaging`
- 来源: jrc-retail

###### 真实未用原始外箱内部转移 (`case_internal_out`)

实际实物交给指定接收者的未用完整外箱对象数量，不含已在原封袋保管中计数的软糖内容物。此为明确不表征的包装保管辅助量，不新增制造/抵扣。将原未分配外箱来源向量及独立入场参考转给签署持续接收历史；不得由责任变化产生实物移动。采用case_balance及case_transfer_quantity。

- 选定流: 未使用原始完整瓦楞纸板运输外箱，仅为包装对象
- 流属性/单位: 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则: C_unused_internal_out/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_packaging`
- 来源: jrc-retail

##### 废物流

###### 真实空原始外箱废物发运 (`case_waste`)

每次实物发运的实际完整净kg；原外箱制造仅由 case_quantity 分配一次。实际保留/复用外箱库存另作质量核查，不从发运再次扣除。完整匹配状态处理采用 treatment_quantity。

- 选定流: 含自身印刷及接合胶黏剂的空原始瓦楞纸板运输外箱废物
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: M_case_D_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_packaging`
- 来源: jrc-retail

### 过程：物流 (`logistics`)

#### 输入

##### 产品流

###### 针对所记录托运及路段的实际载货公路运输服务 (`loaded_freight`)

载货tkm、出发前预留kg空驶vehiclekm、预留kg乘时间有动力静止运行vehicleh均采用按质量transport_mode_shares。transport_card_quantity从真实有证据来源/托运/份额/事件归属已分配量开始，仅应用余下同模式层；不以空载kg计算0/0。原事件归属/池冻结；仅原商品入场I_i后续筛入I_F。资产货运在寿命前仅进入V_j一次；真实袋/箱份额按shipment_quantity_modes使行程守恒。

- 选定流: 针对所记录托运及路段的实际载货公路运输服务
- 流属性/单位: 质量*距离 / tkm
- 数量规则: T_loaded_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: jrc-retail

###### 针对所记录因果行程的实际公路车辆空驶服务 (`empty_freight`)

载货tkm、出发前预留kg空驶vehiclekm、预留kg乘时间有动力静止运行vehicleh均采用按质量transport_mode_shares。transport_card_quantity从真实有证据来源/托运/份额/事件归属已分配量开始，仅应用余下同模式层；不以空载kg计算0/0。原事件归属/池冻结；仅原商品入场I_i后续筛入I_F。资产货运在寿命前仅进入V_j一次；真实袋/箱份额按shipment_quantity_modes使行程守恒。

- 选定流: 针对所记录因果行程的实际公路车辆空驶服务
- 流属性/单位: 车辆距离 / vehiclekm
- 数量规则: T_empty_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: jrc-retail

###### 针对所记录行程的实际公路车辆有动力静止运行服务 (`idle_freight`)

载货tkm、出发前预留kg空驶vehiclekm、预留kg乘时间有动力静止运行vehicleh均采用按质量transport_mode_shares。transport_card_quantity从真实有证据来源/托运/份额/事件归属已分配量开始，仅应用余下同模式层；不以空载kg计算0/0。原事件归属/池冻结；仅原商品入场I_i后续筛入I_F。资产货运在寿命前仅进入V_j一次；真实袋/箱份额按shipment_quantity_modes使行程守恒。

- 选定流: 针对所记录行程的实际公路车辆有动力静止运行服务
- 流属性/单位: 车辆时长 / vehicleh
- 数量规则: T_idle_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_transport`
- 来源: jrc-retail

### 过程：处理 (`treatment`)

#### 输入

##### 产品流

###### 完整未开封软糖载体处理 (`treat_intact`)

真实唯一匹配处理前接收净kg，须有独立同入口完整处理证据，不是零售发运或仅收货kg。采用treatment_quantity完整kg模式；托运/份额/事件归属范围真实已分配kg仅跳过已证明层。对应实物废物转移不再挂第二个完整提供方。全部独立失败/部分/装卸资源按真实已执行阶段模式保留。

- 选定流: 针对 waste_intact 的完整状态匹配处理服务
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: U_waste_intact_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_treatment`
- 来源: jrc-retail

###### 完整自身袋软糖混合物处理 (`treat_opened`)

真实唯一匹配处理前接收净kg，须有独立同入口完整处理证据，不是零售发运或仅收货kg。采用treatment_quantity完整kg模式；托运/份额/事件归属范围真实已分配kg仅跳过已证明层。对应实物废物转移不再挂第二个完整提供方。全部独立失败/部分/装卸资源按真实已执行阶段模式保留。

- 选定流: 针对 waste_opened 的完整状态匹配处理服务
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: U_waste_opened_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_treatment`
- 来源: jrc-retail

###### 完整空原始外箱处理 (`treat_case`)

真实唯一匹配处理前接收净kg，须有独立同入口完整处理证据，不是零售发运或仅收货kg。采用treatment_quantity完整kg模式；托运/份额/事件归属范围真实已分配kg仅跳过已证明层。对应实物废物转移不再挂第二个完整提供方。全部独立失败/部分/装卸资源按真实已执行阶段模式保留。

- 选定流: 针对 case_waste 的完整状态匹配处理服务
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: U_case_waste_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_treatment`
- 来源: jrc-retail

###### 完整真实水性清洁废液处理 (`treat_effluent`)

真实唯一匹配处理前接收净kg，须有独立同入口完整处理证据，不是零售发运或仅收货kg。采用treatment_quantity完整kg模式；托运/份额/事件归属范围真实已分配kg仅跳过已证明层。对应实物废物转移不再挂第二个完整提供方。全部独立失败/部分/装卸资源按真实已执行阶段模式保留。

- 选定流: 针对 effluent 的完整状态匹配处理服务
- 流属性/单位: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则: U_effluent_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_treatment`
- 来源: jrc-retail

###### 真实未完成处理运行 (`partial_treatment`)

真实已执行同质设备处理或装卸小时，保留失败/中止/重复尝试。按treatment_quantity，来源→托运采用全部托运预留秒，尚无目标h；随后才采用实测同门槛来源份额/原事件归属质量份额，或直接实测细分。保留来源/托运/份额/最终归属真实已分配小时及匹配提供方小时分子/分母；仅排除已证明同一执行来源阶段重叠，不因未完成而删除资源。

- 选定流: 针对所记录未完成处理尝试的实测废物处理设备运行时长
- 流属性/单位: 时长 / h
- 数量规则: H_partial_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_treatment`
- 来源: jrc-retail

###### 真实接收端载体装卸运行 (`handling_service`)

真实已执行同质设备处理或装卸小时，保留失败/中止/重复尝试。按treatment_quantity，来源→托运采用全部托运预留秒，尚无目标h；随后才采用实测同门槛来源份额/原事件归属质量份额，或直接实测细分。保留来源/托运/份额/最终归属真实已分配小时及匹配提供方小时分子/分母；仅排除已证明同一执行来源阶段重叠，不因未完成而删除资源。

- 选定流: 针对所记录尝试的实测接收端废物载体装卸服务时长
- 流属性/单位: 时长 / h
- 数量规则: H_handling_h/Q
- 数值来源模式: 计算值（`calculated_value`）
- 适用范围: 场址特定（`site_specific`）
- 归一化基准: 每参考流
- 基准类型: 参考流（`reference_flow`）
- 证据类型: 由采集计算（`calculated_from_collection`）
- 采集协议: `cp_treatment`
- 来源: jrc-retail

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| power_allocation | counter_ac | 优先使用独立校准且互斥的目标回路 kWh。对每个真实共享来源区间 s，保留直接细分后的 q_direct_h 及共享余量 q_shared_s；目标柜台/设备来源按实测预留设备秒 r_h/sum_all(r) 分配，共同实体照明来源按实测服务面积乘时间 a_h/sum_all(a) 分配，分别建立同单位来源池。q_h=q_direct_h+q_shared_s*driver_h/sum_all(driver)。纳入空闲、闭店、失败、空预留受益方；全体驱动量分母未知或为零即不完整。仅相加同单位 kWh；全体受益方与父表核对。仅在实际父表包含子表时扣除子表，互斥电表不再扣除。 | ghgp-product; jrc-retail |
| completion_map | all inventory rows | 签署互斥来源登记须提供下列已纳入卡片：完整建筑结构及固定装修；货架/柜台；灯/风扇；收银/现金设备；质量检测秤/工具；清洁工具；信息技术/网络/支付/安防/管理；常规质量检测服务/材料及牺牲品/样品去向；场所清洁水/配方产品/废液；所有附加袋/收据/外箱及其废物；F 入场及服务/废物/资产物流；真实完整废物处理。真实缺失须有覆盖原始期间的证据，不得未知=0。每张已纳入原子卡均须依据固定类别方法，提供真实同质型号、状态、来源向量及分母、协议证据。登记固定类别/型号/场所/阶段/source_ID 及准确包含的组成/事件；提供方包仅在真实签署的完整范围/物料清单/原单位且不重复公用工程、维护、运输、处理时保留。仅有模块清单不完整。 | jrc-retail |
| asset_lifetime | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | 逐实例采用真实几何：建筑结构与固定装修采用各服务楼层内墙面以内实测水平室内地面多边形减真实楼板空洞，且提供方采用相同面积定义；货架用各层可用水平层板面积之和，柜台用可用台面水平多边形，不用货架地面投影或混合定义。校准卷尺/激光测量及签署带尺寸图确定A_j；记录独立复核尺寸、空洞及修订。每个相同资产面积/时间区间在所有真实受益方预留间互斥划分，含闭店/空闲/失败/未用预留，不重叠分配面积。e_recorded_jh=sum(reserved_area_m2_jh*interval_hours)；L_j=A_j*有证据的expected_lifetime_hours，几何/暴露基准相同。有动力设备及质量检测秤用预留设备h；可重复使用拖把/清洁布用实际清洁m2，L_j采用各自相同单位。f_jh=e_recorded_jh/L_j，累计份额<=1。退役E_j=sum_all_history(e_actual_jh)，f_final_jh=e_actual_jh/E_j；总暴露零/未知即不完整，不分配剩余。型号/几何/寿命/向量每次修订替换每个历史归属：delta_jh=f_new_jh*V_new_j-f_old_jh*V_old_j。V_j纳入真实资产专属制造/安装、货运、维护及寿命终结，并保留准确source_event_ID/阶段键。采用asset_stage_partition：常规本地零售资源保留运行归属，直接实测资产专属本地工作进入V_j，并仅从实际包含它的零售父来源移除。远端制造/维护/处理提供方保留其自身必要水/电/残余物；有证据完整提供方内的终端载体仅一次。独立资产货运先进入V_j再乘f一次，不再进入本期间物流。完整设备直接净重与物料清单重建互斥；拆出件不扣两次。 | ghgp-product |
| support_attribution | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | 外部支持采用真实提供方原始活动 n_s、其自身单位及向量 B_s/D_s。目标直接细分优先。共享收银/支付/管理事件按实测事件内行处理秒/全部行总秒（含失败行）分配，每个真实事件一次；固定设备/网络区间按全体受益方预留端点连接秒分配；共同设施服务按服务面积乘时间分配。安防拍摄要求原始实测拍摄活动及冻结的互斥视场面积乘时间图，包含空预留；存储另用实际字节乘时间（GB=10^9 字节，GiB=2^30），保留原拍摄归属图。须核实真实包的原始单位/分母/阶段；网络接入本身绝不代表支付/管理/安防。原拍摄生产不得被后续存储重分配。须使用实际已归属 n_sh=n_direct_sh+n_shared_s*a_sh，不得省略分配系数后使用整个 n_s。 | ghgp-product |
| transport_completion | loaded_freight; empty_freight; idle_freight; building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | 运输仅接纳按质量计量的公路托运：载货tkm采用真实完整对象载荷吨数乘路段km；空驶vehiclekm及有动力静止运行vehicleh采用出发前冻结、独立证明的质量约束预留kg，不用m3或空车真实载荷。来源→托运→原始实物份额→原事件归属各层采用transport_mode_shares。事件归属由真实装载/预留清单及收货归属/池/版本冻结；后续S/F/T/O不得重写已发生服务/逆向运行归属。仅原商品入场I_i按当前F筛入I_F；有证据的归属修正替换所有受影响来源记录/版本，不产生新活动。资产运输在寿命比例前进入V_j。捆绑提供方仅替代证明同一完整真实路段且覆盖空驶/有动力静止运行能源的范围；不重复运输/运行能源。 记录有动力静止运行车辆的真实动力系统类别及匹配提供方类别；不得套用通用内燃发动机空转系数。 | jrc-retail; ghgp-product |
| direct_shared_gate | all inventory rows | 直接实测或准确最终归属已分配量优先。仅当真实实测共享余量非零时计算共享来源比例；仅直接记录绝不计算0/0。每个共享全体受益方分母及成员须已知、有限、严格为正且单位相同，保留空闲/闭店/失败/未用预留；无法解释的零/未知驱动量阻止完整。来源attribution_level证据记录原始真实来源、已归属分子、范围、托运/载体/原始归属/池/版本；跳过已证明分配层时保留该真实已分配量，不得仅删除系数后保留全来源。 | ghgp-product |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_events | retail | retail_service | 验收历史 | original_ID; SKU; EAN; lot_ID; original_label; formulation_revision; primary_bag_BOM; actual_receiving_content_kg; actual_receiving_bag_kg; actual_receiving_state; event_ID; actual_event_date; final_valid; revocation_reason; financial_only; recipient; owner_pool; cutoff; version; site_channel_evidence; Q; configuration_g; manufacturer_site_region; full_ingredient_declaration; gelatin_species; gelatin_source; gelatin_source_evidence_ID; gelling_route; source_version; | 用原供应商标签、批次记录与带时间的收银/消费者验收、现场观察核对；事件编号不变，最终状态以版本替换。 汇总方法：service_count 得到 Q；保留原始事件，每参考流归一化一次  取得该g/批次/版本实际制造商/场址/地区签署放行、完整原料声明、明胶物种/来源声明及精确原证据ID；仅有通用gelatine标签或认证不能证明物种/来源。 | 数量; kg; 日期; 状态; 编号 | 逐原品及状态修改 | 预设汇总池，含迟到修正及 Q=0 | 指定门店、全部目标 SKU 及全部未成功尝试 | 每参考流 | 带日期标签、收货、分店/柜台证据、原品无重复及撤销理由审计 |
| cp_failed | retail | failed_original | 原始背景责任账 | original_ID; owner; owner_reason; owner_pool; version; N_F; W_i; D_i; original_count; original_content_kg; primary_bag_BOM; I_i; dispatch_gate; inbound_gate; provider_ID; stage_overlap; recipient; receiver_signature; Q; configuration_g; manufacturer_site_region; full_ingredient_declaration; gelatin_species; gelatin_source; gelatin_source_evidence_ID; gelling_route; source_version; | 逐原批次核实供应商发运门槛的真实完整制造向量及提供方原分母；单独映射入场运输并替换当前 S/F/T/O 归属。SKU 页面不是 LCI。 汇总方法：failed_background 每参考流一次；保留 W_i/I_i 原始量 | 原袋数量; kg; 来源向量单位; 提供方分母 | 逐原品及归属/版本变化 | 截至截止及重新结算的全部历史归属 | 供应商发运至收货的全部历史 | 每参考流 | 签署供应商向量及阶段分离；原品/接收方链；来源未解阻止完整 |
| cp_power | retail | counter_ac | 电表记录 | meter_ID; meter_serial; source_ID; interval_ID; register_open_kWh; register_close_kWh; register_open_time; register_close_time; meter_multiplier; reset_ID; reset_before_kWh; reset_after_kWh; replacement_ID; old_meter_close_kWh; new_meter_open_kWh; rollover_ID; verified_rollover_kWh; meter_mode; mean_W_s; delta_seconds_s; circuit_map; parent_ID; direct_source_kWh; shared_source_kWh; driver_h; sum_all_driver_s; q_direct_h; q_shared_s; K_source_s; K_h; Q; K_retail_s; K_asset_tagged_s; K_other_s; asset_ID; local_source_stage_key; meter_calibration; clock_check; gap_ID; register_range_kWh; raw_read_photo_ID | 在每个真实来源/汇总池边界读取并拍照累计寄存器/表序号及同步期初/期末时间，记录倍率、校准证书、回路包含图。观察每次重置前后及换表旧/新表读数；实际量程证据支持翻转拆段。仅互斥记录器模式记录原始平均W及实测秒。独立计量直接子回路，冻结全部受益方设备秒或照明面积乘时间预留；分配前识别资产专属本地事件，核对完整来源/父表拓扑，保留间隙/负观察为不完整。采用power_quantity，已分配kWh不得替代原始读数。 汇总方法：power_allocation 后用 power_quantity 每参考流一次 | 原始寄存器kWh; W; s; h; m2*h; 设备*s; 无量纲倍率及份额 | 连续记录或每个完整电表区间 | 全部营业、闭店、空闲、失败期间 | 目标回路及每个共享来源受益方 | 每参考流 | 校准真实门槛/来源记录、独立完整全体受益方/来源/数量核对、签署范围/阶段证据及不确定性；真实观察缺失即不完整。 |
| cp_custody | custody | receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | 原封商品实物事件 | N0; N_R; N_CR; N_TI; N_H; N_P; N_TO; N_C; N_M; N1; original_ID; event_ID; event_class; transfer_ID; actual_event_date; sealed_state; recipient; final_valid; owner; owner_pool; version; Q; confirmed_missing_evidence | 在真实移动门槛扫码/计数每个原袋，使用原标签及持续单品历史，独立盘点期初/期末商品库存；隔离仍为商品。不得由退款或责任变更推断实物事件。 汇总方法：goods_balance；毛类别总量/Q 每参考流一次；最终有效 Q 分开 | 袋数量; 日期; 状态; 编号 | 逐真实移动及独立期初/期末盘点 | 完整池及全部迟到移动、失败、零销售历史 | 全部保管位置及指定外部接收者 | 每参考流 | 成对转移编号、独立签署盘点、封口状态及丢失/残差调查 |
| cp_waste | residual | returned_opened; waste_intact; waste_opened; receiver_return_intact; receiver_return_opened | 载体称重及去向记录 | H0; M_C; M_RW; M_TR; Delta_state; M_D; M_sample; M_missing; H1; M_D_intact; M_D_opened; U; carrier_ID; consignment_ID; attempt_ID; return_ID; sample_ID; state; source_ID; Q; M_state_in; M_state_out; transition_ID; R_sc; m_return_sci; m_return_scih; d_ci; b_ih; M_TR_intact; M_TR_opened; M_case_R_h; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; actual_assigned_quantity; attribution_level; holder_discard_declaration_ID; actual_waste_acceptance_ID; independent_retail_failure_evidence; current_original_onehot_owner; original_owner_evidence_ID; non_target_S_takeback_beneficiary; non_discarded_product_state; original_event_owner_record | 逐真实移动以校准毛重减实际外容器皮重称净重；原内袋属于载体净量。独立称量无事件期间同保留份额端点及汇总期末；识别样品及状态转移。保留接收方接受/处理与每次拒收/退回尝试。 汇总方法：held_waste 得到直接 kg/Q，每参考流一次；平衡另作独立质量核查 | 湿完整载体 kg; 日期; 状态; 编号 | 每次移动/取样/状态转移；独立库存端点 | 全部持有、拒收、退回、部分处理及最终历史 | 零售方、顾客退回门槛及真实接收方 | 每参考流 | 校准、皮重、状态照片、实际组成接受签署、实测接收入口及完整处理证明 |
| cp_completion | retail | retail_service | 外部补全原始来源登记 | source_ID; original_denominator; original_raw_numerator; normalized_value; assigned_activity; actual_assigned_scope; event_ID; stage; owner; owner_pool; version; X_direct_k; B_sk; D_s; z_sk; n_sh; W_i; I_i; Q; source_hash; duplicate_source_keys; presence_absence_evidence | 取得实际签署提供方原 LCI、活动凭证及实测来源/驱动量记录。核查完整对象/物料清单/阶段、全部受益方、直接细分、全期间无设备证据；保留原件并以版本替换。共享视图复用原记录一次。 汇总方法：固定类别规则保留已归属原始分子；assemble_retail 恢复原分母并每参考流最终除 Q 一次 | 带单位原交换; 来源活动单位; 比例; 编号 | 逐原始来源、事件、区间及修订 | 完整来源寿命及全部受益期间，含零销售 | 全部必要直接、共享、出租方、租赁、提供方范围 | 每参考流 | 原来源哈希、签署范围、全驱动量核对与互斥阶段；缺少原子扩展时仅为部分结果 |
| cp_assets | assets | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | 已识别完整实例供应商及寿命测量账 | asset_ID; model; BOM; stage; V_j; e_recorded_jh; L_j; e_actual_jh; E_j; f_old_jh; f_new_jh; V_old_j; V_new_j; actual_reserved_area_m2; actual_duration_h; actual_reserved_device_h; original_owner_pool; version; terminal_net_kg; removed_parts_kg; measurement_mode; D_j; f_jh; D_provider; provider_unit; B_provider; z_provider; provider_raw_or_normalized; q_jl; stage_ID; exact_complete_object_scope; measured_instance_count; M_j; gross_object_kg; excluded_transport_pack_kg; scale_ID; scale_calibration; geometry_ID; measured_length_m; measured_width_m; polygon_coordinates_m; void_polygon_m2; shell_floor_area_m2; fitout_floor_area_m2; rack_deck_area_m2; counter_top_area_m2; reserved_area_m2_jh; interval_hours; expected_lifetime_hours; source_event_ID; local_source_stage_key; remote_provider_scope; Q; A_j; provider_area_definition; actual_complete_object_net_mass_evidence; maintenance_event_ID; replacement_part_ID; replacement_complete_BOM; actual_replacement_quantity; replacement_provider_unit; replacement_stage_source; whole_device_net_kg; actual_cleaned_m2; lifetime_expected_cleaned_m2; geometry_calibration; drawing_revision; independent_check_dimension_m; local_asset_work_quantity; local_asset_work_unit; local_meter_or_pass_ID; local_parent_includes; all_historical_owner_records; source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record; T_loaded_h; T_empty_h; T_idle_h; payload_gross_kg_scih; payload_external_tare_kg_scih; distance_measurement_mode; odometer_close_km; odometer_open_km; GPS_distance_km; raw_powered_stationary_seconds | 识别序号/场所/型号/物料清单，独立计数每个完整物理实例。保留真实提供方原始/归一化分子、D_provider、单位、完整对象范围及来源阶段证据。完整对象kg背景采用校准秤实测毛重及另称实际运输包装，或直接已净重模式；不得用目录皮重/纯材料替代推净重。用校准卷尺/激光及独立复核尺寸、带日期签署图测建筑/装修内墙面地面多边形与楼板空洞、各货架可用层板长乘宽及柜台台面多边形；记录全部受益方/寿命期间的真实面积预留与开始/结束时间。记录真实预期寿命基准、退役及每次修订。恢复V_j前单独计量标记本地资产工作资源，保留准确远端提供方资源及阶段键。采用asset_instance_quantity、asset_lifetime、asset_stage_partition。 原货运/维修/末端路段记录复用为资产专属视图，在寿命分配前采用真实asset_ID归属及原单位数量；车辆/载荷/预留/单位/来源分层证据遵循cp_transport方法，不再次采集或归一化。 汇总方法：每参考流 | Item(s); 真实提供方原单位; kg; m; m2; m2*h; 设备*h; 清洁m2; 无量纲寿命份额 | 逐原始来源、事件、区间及修订 | 完整来源寿命及全部受益期间，含零销售 | 全部必要直接、共享、出租方、租赁、提供方范围 | 每参考流 | 校准真实门槛/来源记录、独立完整全体受益方/来源/数量核对、签署范围/阶段证据及不确定性；真实观察缺失即不完整。 |
| cp_support | support | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | 真实提供方帧/连接/事件及质量检测尝试阶段日志 | source_ID; provider_ID; original_interval_ID; n_s; D_s; B_s; n_direct_sh; n_shared_s; a_sh; n_sh; actual_line_seconds_h; all_line_seconds; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; served_area_time_h; all_served_area_time; capture_n_s; capture_D_s; FOV_zone_ID; FOV_area_m2; FOV_duration_h; frozen_capture_owner; storage_bytes; storage_duration_h; storage_D_s; storage_stage; GB_or_GiB; original_owner_pool; version; n_network_h; n_payment_h; n_admin_h; n_video_frames_h; n_qa_attempts_h; n_storage_GBh_h; original_capture_share; direct_frame_count_h; shared_frame_count_s; frozen_capture_share_h; frame_ID; frame_timestamp; camera_ID; capture_source_ID; direct_frame_ID_set; shared_frame_ID_set; direct_frame_count; shared_frame_count; frame_provider_unit; frozen_capture_share; QA_job_ID; QA_attempt_ID; QA_stage_ID; QA_stage_status; submitted_original_ID; actual_stage_attempt_count; executed_stage_source_quantity; executed_stage_provider_unit; executed_stage_B; executed_stage_D; original_QA_owner; QA_abort_time; QA_result_state; Q; q_QA_stage; B_QA_stage; D_QA_stage; z_QA_stage; V_QA_attempt; actual_QA_stage_unit; actual_QA_attempt_source; FOV_area_m2_h; all_FOV_area_duration; test_processing_seconds_h; all_test_processing_seconds; storage_attribution_mode; bytes_h; bytes_s; duration_h; original_capture_source_ID; original_capture_owner; actual_stage_start; actual_stage_end; actual_stage_quantity; actual_stage_unit; actual_stage_provider_scope; actual_stage_resources; actual_stage_result; actual_discard_declaration; original_F_evidence; all_source_frame_IDs; actual_provider_source_scope; original_provider_D; original_provider_unit; original_provider_raw_numerator; processing_event_ID; provider_frame_counter_open; provider_frame_counter_close; actual_frame_processing_time; QA_submitted_time; QA_attempt_start; QA_attempt_end; actual_executed_stage_IDs | 读取真实原始提供方区间/活动向量及独立实测受益驱动量。常规质量检测固定为批次标签/EAN/配方修订核对、记录完整封口外观检查、使用校准秤对独立牺牲样品内容物和袋分别净称重；不虚构微生物/安全认证。匹配真实完整远程分析资源/所含样品去向及范围排除。一个牺牲原品仅归F一次；其样品实物离开仅记一次。标称标签不得替代实测净kg。 导出真实来源/摄像机/远程处理帧记录，包含frame_ID、processing_event_ID、来源时间戳及原提供方帧数/分母；核对实际帧处理记录计数及互斥直接/共享记录集合，不用标称帧率乘时间或成功识别数。读取质量检测已提交任务及真实尝试/阶段开始/结束/结果/资源日志；采集每次失败/中止/无结果/重复真实尝试及各真实阶段原单位数量/提供方来源。 汇总方法：每参考流 | 连接h; 支付尝试数; 管理h; Item(s)=一个已处理帧; 原始帧数分母; Item(s)=一次真实已执行质量检测尝试; 各已执行阶段原单位; 字节*h; GB*h; kg; m2; s | 逐原始来源、事件、区间及修订 | 完整来源寿命及全部受益期间，含零销售 | 全部必要直接、共享、出租方、租赁、提供方范围 | 每参考流 | 原来源哈希、签署范围、全驱动量核对与互斥阶段；缺少原子扩展时仅为部分结果 |
| cp_cleaning | housekeeping | fresh_water; effluent | 独立水表/密度/合样及接收管道记录 | pass_ID; fresh_water_m3_c; fresh_water_density_c; V_out_c; rho_out_c; W_direct_h; E_direct_h; W_shared_c; E_shared_c; cleaned_m2_ch; all_cleaned_m2_c; a_ch; W_clean_h; E_clean_h; Q; supply_meter_ID; outlet_meter_ID; supply_open_m3; supply_close_m3; outlet_open_m3; outlet_close_m3; water_reset_ID; water_before_reset_m3; water_after_reset_m3; meter_factor; sample_supply_gross_kg; sample_supply_tare_kg; sample_supply_volume_m3; sample_effluent_gross_kg; sample_effluent_tare_kg; sample_effluent_volume_m3; sample_supply_temperature_C; sample_effluent_temperature_C; composite_increment_time; composite_increment_volume_m3; composite_source_ID; mixing_method; suspended_solids_representativeness; W_c; E_c; actual_receiver_pipe_ID; receiver_branch_meter_ID; receiver_intake_event_ID; receiver_volume_m3; receiver_density_kg_m3; pipe_opening_stock_kg; pipe_closing_stock_kg; source_portion_ID; original_event_ID; supply_meter_factor; outlet_meter_factor; receiver_open_m3; receiver_close_m3; receiver_meter_factor; receiver_reset_ID; receiver_replacement_ID; meter_serial; reset_before_time; reset_after_time; replacement_ID; inlet_meter_calibration; outlet_meter_calibration; balance_calibration; volume_vessel_calibration; temperature_calibration; composite_replicate_ID; composite_mixing_time; settling_check; solid_recovery_check; raw_density_sample_ID; actual_source_stage_key; asset_ID; asset_work_water_kg; asset_work_effluent_kg; receiver_meter_calibration; receiver_sample_ID; pipe_source_residence_records; unrelated_mix_absence | 逐实际清洁批次/来源期初期末读取独立校准新鲜水入口及完整废液出口寄存器，记录时间、倍率及每次重置/换表前后读数。每次真实清洁分别采入口样与按流量比例出口增量合样，保留完整悬浮载体固体不筛除，在密封容器中混匀，实测温度，以校准已知体积样品质量减自身实测容器皮重，并作平行/沉降/固体回收代表性核查。记录真实清洁多边形/批次编号及全部受益方，用于直接/共享归属。在专属可识别管道接收端、无关混合前支管独立读接收体积并采其自身代表性密度样，记录真实入口编号及完成状态；独立测管道期初/期末存量，匹配来源/时间停留记录。采用water_measurement，不把门店排出假定为接收U。资产工作份额按asset_stage_partition独立来源标记。 汇总方法：每参考流 | 入口/出口/接收原始m3寄存器; 样品kg; 样品m3; kg/m3; 摄氏度; 每次m2; h; 比例 | 每个入口/出口表段及清洁批次；按流量比例合样增量及独立接收入口 | 完整来源寿命及全部受益期间，含零销售 | 全部必要直接、共享、出租方、租赁、提供方范围 | 每参考流 | 校准真实门槛/来源记录、独立完整全体受益方/来源/数量核对、签署范围/阶段证据及不确定性；真实观察缺失即不完整。 |
| cp_packaging | packaging | outer_case; case_waste; case_return; case_supplier_out; case_internal_out | 独立包装计数/称重/库存及来源模式记录 | case_ID; first_open_ID; prefirst_failure_ID; first_event_count; reserved_original_bag_count_h; all_reserved_original_bag_count; c_h; C_case_h; full_case_vector; full_case_reference_count; full_case_dispatch_kg; current_empty_kg; current_wet_kg; gross_case_exports_kg; actual_case_returns_kg; unused_case_stock; reused_case_stock; held_case_stock; confirmed_case_missing; M_case_D_h; Q; C0; C_received; C_internal_in; C_firstopen; C_preopenfailure; C_unused_supplier_out; C_unused_internal_out; C_confirmed_missing; C1; empty_opening_kg; empty_generation_kg; empty_return_kg; independent_state_change_kg; empty_dispatch_kg; sample_exit_kg; confirmed_missing_kg; empty_closing_kg; R_sc; m_return_sci; m_return_scih; d_ci; b_ih; M_TR; M_TR_intact; M_TR_opened; M_case_R_h; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; carrier_ID; consignment_ID; attempt_ID; return_ID; actual_assigned_quantity; attribution_level; event_ID; transfer_ID; recipient_ID; receiver_signature; original_case_vector; original_case_reference; original_case_inbound; original_owner_pool; version; shipment_ID; supplier_ID; original_bag_ID; source_portion_ID; source_mode; net_case_dispatch_kg; original_complete_bag_dispatch_kg; external_pallet_tare_kg; measured_gross_kg; bag_component_vector; case_component_vector; component_provider_unit; component_D_provider; component_measured_quantity; original_source_n_s; actual_bag_assigned_activity; actual_case_assigned_activity; other_assigned_activity; actual_assigned_unit; provider_scope; provider_stage; distance_km_s; reserved_capacity_kg_scih; endpoint_portion_ID; endpoint_open_kg; endpoint_close_kg; endpoint_open_time; endpoint_close_time; event_free_evidence; actual_addition_kg; actual_removal_kg; actual_sample_exit_kg; independent_aggregate_close_kg; scale_ID; scale_calibration; external_container_tare_kg; actual_case_destination; actual_case_receiver_acceptance; source_component_stage_evidence; carton_vs_bag_scope; original_supplier_component_vector; original_supplier_component_reference; raw_dispatch_time; raw_return_time; actual_original_inner_count; case_BOM; configuration_g; | 按唯一case_ID独立盘点期初/期末未用外箱，并逐收货/开箱/开箱前失败/内部/供应商移动扫码。以校准秤称匹配的真实完整空箱（含自身印刷/胶黏剂）；同供应商发运门槛独立称原始完整袋及装满整箱毛重，外托盘/容器皮重另记。绝不用装满毛重作空箱kg。分别称每次真实空废箱发运/接收方退回，独立盘点未用/复用/持有废物存量，保留真实去向/接受证据。状态变化kg须识别相同保留份额，在核实无事件区间独立取得期初/期末湿重，并独立称汇总期末；真实添加/移除/取样另作事件，不从闭合反推水分。记录来源模式、提供方原单位已分配量、全部行程份额、首次开箱/使用前损失预留及原接收归属。采用case_quantity/case_balance/shipment_quantity_modes；有符号残差保留调查。 汇总方法：每参考流  对具名原外箱逐实际原内袋计数，核验同一g的完整箱BOM/型号；实际袋数与实测空箱来源分开保留，不默认12或采用标称箱袋换算。 | 箱/袋数量; 毛/空/原来源kg; 净kg; 实际提供方活动单位; 日期/时间; 比例 | 逐实物移动及独立库存端点；同份额无事件成对称重 | 完整来源寿命及全部受益期间，含零销售 | 全部必要直接、共享、出租方、租赁、提供方范围 | 每参考流 | 校准真实门槛/来源记录、独立完整全体受益方/来源/数量核对、签署范围/阶段证据及不确定性；真实观察缺失即不完整。 |
| cp_transport | logistics | loaded_freight; empty_freight; idle_freight | 真实路段里程/载荷/预留及归属记录 | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record; T_loaded_h; T_empty_h; T_idle_h; payload_gross_kg_scih; payload_external_tare_kg_scih; distance_measurement_mode; odometer_close_km; odometer_open_km; GPS_distance_km; raw_powered_stationary_seconds; shipment_ID; supplier_ID; original_bag_ID; case_ID; source_mode; full_case_dispatch_kg; net_case_dispatch_kg; original_complete_bag_dispatch_kg; external_pallet_tare_kg; measured_gross_kg; bag_component_vector; case_component_vector; component_provider_unit; component_D_provider; component_measured_quantity; original_source_n_s; actual_bag_assigned_activity; actual_case_assigned_activity; other_assigned_activity; provider_scope; provider_stage; version; vehicle_ID; trip_ID; departure_time; arrival_time; GPS_trace_ID; GPS_calibration; scale_ID; scale_calibration; payload_gross_kg; payload_external_tare_kg; ignition_state; powered_idle_start; powered_idle_end; raw_stationary_seconds; original_reservation_manifest; loading_manifest_ID; provider_source_extent; actual_source_native_unit; all_beneficiary_manifest; parent_source_ID; source_stage_key; native_activity_reconciliation; actual_powertrain_class; actual_provider_class | 逐真实路段记录车辆/路线/行程/来源，同步发出/到达里程表或校准GPS的km、真实动力系统/提供方类别及有动力状态及独立计时有动力静止运行秒。载荷吨数取该装载门槛校准实测原袋/外箱或托运毛重减外容器皮重称重记录，关联全部来源份额；空载虽载荷零，里程km仍非零。出发前按托运/实物份额/原事件归属冻结真实质量约束预留kg，含失败/未用预留；保留原收货归属/池/版本及完整全体清单。提供方来源n_s保留原tkm/vehiclekm/vehicleh单位、分母及运行能源/路段边界。分别记录来源/托运/份额/最终归属范围真实已分配量，并将所有原单位活动与箱/袋份额核回原行程。保留失败/返回/有动力静止运行路段及校准/时钟不确定性。 汇总方法：每参考流 | kg; t; km; 秒; h; tkm; vehiclekm; vehicleh; 预留kg; kg*km; kg*h; 比例 | 每个真实载货/空驶/有动力静止运行路段及冻结预留；全部失败/逆向路段 | 完整来源寿命及全部受益期间，含零销售 | 全部必要直接、共享、出租方、租赁、提供方范围 | 每参考流 | 校准真实门槛/来源记录、独立完整全体受益方/来源/数量核对、签署范围/阶段证据及不确定性；真实观察缺失即不完整。 |
| cp_treatment | treatment | treat_intact; treat_opened; treat_case; treat_effluent; partial_treatment; handling_service | 接收门槛称重/真实运行及完成记录 | source_ID; provider_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; U_s; U_sc; U_sci; U_scih; U_sc_actual; U_sci_actual; U_scih_actual; intake_gross_kg; intake_container_tare_kg; intake_net_kg; complete_certificate_ID; intake_event_ID; complete_state; complete_time; H_s; E_sc; E_s; m_scih; m_sci; m_sc; a_sc; d_ci; b_ih; H_sc_actual; H_sci_actual; H_scih_actual; H_scih; source_processing_hours; source_handling_hours; pre_treatment_intake_kg; U_waste_intact_h; U_waste_opened_h; U_case_waste_h; U_effluent_h; H_partial_h; H_handling_h; B_s; D_s; Q; gate_measurement_mode; receiver_volume_m3; receiver_density_kg_m3; treatment_owner_mode; g_owner_ih; all_original_event_owner_driver; cleaned_m2_owner_ih; original_owner_driver_unit; source_portion_origin_pass_ID; measured_gate_net_kg; observed_source_portion_sum_kg; signed_source_partition_residual_kg; receiver_gate_ID; intake_scale_ID; intake_scale_calibration; intake_time; intake_state_photo; source_portion_weighing_ID; original_waste_declaration; original_retail_failure_evidence; actual_plant_ID; plant_counter_open_h; plant_counter_close_h; powered_process_start; powered_process_end; plant_power_state; handling_start; handling_end; handling_clock_calibration; consignment_reservation_seconds; all_consignment_reservation_seconds; mass_capacity_eligibility_evidence; source_stage_key; final_provider_included_stage; actual_processing_resources; actual_contained_residue_fate; actual_rejected_return_event; actual_partial_output_state | 在真实接收端处理前门槛独立以校准秤称完整进场载体毛重及真实外运输容器皮重；保留实测净kg、混合前来源份额湿kg采样/称量、状态/照片及唯一入口事件/托运/尝试编号。关联原来源份额及不变原废物事件归属。收货/接受不等于完成：核实同一唯一入口带日期真实完成处理批次/状态记录/证明，另追踪部分输出、拒收/退回及改变状态。读取真实具名设备单元运行计数器或同步有动力开始/结束记录，得到未完成处理小时；用独立装卸开始/结束/秒表或设备记录得到装卸小时。先实测/冻结全部托运预留设备/装卸秒，不是目标归属秒；记录同门槛真实份额/归属kg及签署托运内质量容量适用证据，或直接实测细分。保留来源/托运/份额/最终归属真实已分配数量/单位及原提供方阶段/分母/资源/残余物去向；准确检查最终提供方/运输/本地重叠，不删除失败工作。 接纳的管道废液读取独立接收支管流量表及实测代表性接收密度，不虚构车辆毛/皮称重，采用互斥管道入口模式。任何目标归属前记录原载体事件归属kg或清洁批次清洁m2分子/完整同单位分母，并保留U/H是否已准确归属。 汇总方法：每参考流 | 毛/皮/入口/来源份额kg; 设备s及h; 装卸s及h; 预留秒; 提供方原单位; 比例; 接收m3; 接收kg/m3; 原清洁m2归属驱动 | 每个接收入口/真实已执行处理/装卸/退回尝试及已核实完成批次 | 完整来源寿命及全部受益期间，含零销售 | 全部必要直接、共享、出租方、租赁、提供方范围 | 每参考流 | 校准真实门槛/来源记录、独立完整全体受益方/来源/数量核对、签署范围/阶段证据及不确定性；真实观察缺失即不完整。 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_count | retail_service | Q=count 截止时 final_valid=true 的不同 original_ID；Q>0 时 retail_service=Q/Q=1 Item(s)。不得从最终状态数量再次扣除撤销。Q=0 不可归一化。 | original_ID; final_valid; cutoff; owner_pool; version; cp_events | Q; retail_service | ghgp-product; jrc-retail |
| goods_balance | receipt_pack; return_pack; transfer_in; gross_handover; supplier_pack; transfer_out | 仅商品库存预测 N_pred=N0+N_R+N_CR+N_TI-N_H-N_P-N_TO-N_C-N_M；有符号残差 R_N=N1-N_pred（正为多出，负为短缺）。N_C 是内部判废/牺牲品转为持有废物，不是废物外运。按类别计数不同实物 (original_ID,event_ID)；无移动修改不改变 N。N_M 是确认丢失，与未解有符号 R_N 分开。Q 独立于实物平衡；顾客保留本身不等于有效服务。每项辅助数量为其真实毛类别总量/Q，不新增背景。 | N0; N_R; N_CR; N_TI; N_H; N_P; N_TO; N_C; N_M; N1; original_ID; event_ID; event_class; transfer_ID; Q; cp_custody | R_N; 归一化保管类别数量 | ghgp-product; jrc-retail |
| failed_background | failed_original | N_F=count 当前归属 F 的 original_ID；failed_original=N_F/Q 原袋当量。以实际 W_F/N_F=sum_F(W_i)/N_F 展开一次，不用标称 0.160 kg，也不为各废物后代重复展开。核实 N_F=0 时该输入缺失，不执行 W_F/N_F 除法。独立 I_F=sum_F(I_i) 采用 transport_completion、排除 W_i 并加入一次。保留 W_i 的真实批次参考向量/分母/物料清单及来源编号，即使最终废物 kg 改变。 | original_ID; owner; N_F; W_i; D_i; original_count; original_content_kg; primary_bag_BOM; I_i; Q; cp_failed | failed_original; W_F; I_F | ghgp-product; jrc-retail |
| power_quantity | counter_ac | 分配前在每次重置、换表、已核实翻转及汇总池边界拆分原始累计寄存器，保留每表序号及真实前后读数/时间。每个未中断表段K_source_s=(register_close_kWh-register_open_kWh+verified_rollover_kWh)*meter_multiplier；仅有真实量程/事件证据时翻转项非零，不得假定修正。重置旧段以真实重置前读数结束，新段以真实重置后读数开始；换表同样保留独立旧表终读/新表初读。缺端点/间隙须有独立实测互斥记录器/电表来源，否则不完整，不置零。相同实物区间的记录器模式K_source_s=sum(mean_W_s*delta_seconds_s)/3600000与寄存器模式互斥。不重复积分、不钳零负数、不用未知倍率或抵销入电/出电；未解负读数须调查。先按asset_stage_partition核对实测K_source_s=K_retail_s+K_asset_tagged_s+K_other_s，再将K_retail_s细分direct_source_kWh和shared_source_kWh，使用power_allocation；q_direct_h为真实直接量，q_shared_s为真实余量。K_h=sum_s(q_direct_h+q_shared_s*driver_h/sum_all_driver_s)，仅非零共享余量计算比例；counter_ac=3.6*K_h/Q MJ。互斥来源表段及全部受益方与原父表范围核对。 | meter_ID; meter_serial; source_ID; interval_ID; register_open_kWh; register_close_kWh; register_open_time; register_close_time; meter_multiplier; reset_ID; reset_before_kWh; reset_after_kWh; replacement_ID; old_meter_close_kWh; new_meter_open_kWh; rollover_ID; verified_rollover_kWh; meter_mode; mean_W_s; delta_seconds_s; circuit_map; parent_ID; direct_source_kWh; shared_source_kWh; driver_h; sum_all_driver_s; q_direct_h; q_shared_s; K_source_s; K_h; Q; cp_power; K_retail_s; K_asset_tagged_s; K_other_s; asset_ID; local_source_stage_key | counter_ac，单位MJ | ghgp-product; jrc-retail |
| held_waste | returned_opened; waste_intact; waste_opened | 每种同状态载体：H_pred=H0+M_C+M_RW+M_TR+M_state_in-M_state_out+Delta_state-M_D-M_sample-M_missing；R_H=H1-H_pred（正为多出，负为短缺）。M_C 为实测判废完整载体 kg，与 N_C 关联但不得由数量乘标称净质量推算。M_RW 为真实顾客开封废物退回 kg；M_TR 为处理失败后的真实废物退回 kg；无移动状态变更不加数量。M_D 为真实毛发运 kg，不是接收端入口。Delta_state 为相同保留份额在无事件期间独立测得的湿质量变化，不得倒算闭合或推断排放；真实添加/移除另记。M_sample 为持有废物的真实破坏性样品离开量，不再次判废商品。确认 M_missing 与未解 R_H 分开。waste_intact=M_D_intact/Q；waste_opened=M_D_opened/Q；returned_opened=M_RW/Q。完整处理采用另测的同状态、唯一且实际全部处理的接收净量 U，不用重复发运尝试或仅接收记录；拒收/部分状态须有实际逐项扩展及资源。 M_state_in 与 M_state_out 是实际称量的内部载体状态转移，以同一 transition_ID 关联；合并边界中抵消，已判废原封袋开袋不再次判废原品。 | H0; M_C; M_RW; M_TR; Delta_state; M_D; M_sample; M_missing; H1; M_D_intact; M_D_opened; U; carrier_ID; consignment_ID; attempt_ID; return_ID; sample_ID; state; source_ID; Q; cp_waste; M_state_in; M_state_out; transition_ID | R_H; 归一化载体kg; U | ghgp-product; jrc-retail |
| assemble_retail | all inventory rows | 对每个相容交换 k（编号/方向/类型/状态/属性/单位一致），保留 零售过程真实原始分子 X_direct_k，以及每个互斥已纳入其他过程来源 B_sk 及原分母 D_s。若来源为已归一化 z_sk，先恢复 B_sk=z_sk*D_s。真实已归属来源活动 n_sh 采用 support_attribution、transport_completion 或 asset_lifetime，不得省略份额后使用全来源。X_linked_k=sum_s(n_sh*B_sk/D_s)；RETAIL_k=(X_direct_k+X_linked_k)/Q 一次。资产 V 已在 f 前包含 n；终端载体不得再乘制造比例。保留唯一来源/事件/阶段/归属/池/版本键，修正采用替换，不累加版本。不表征保管辅助交换。不得相加不同单位或将已归一化核心量加入原始外部量。仅以另行 GOODS 身份计算 GOODS_k=RETAIL_k+sum_S(W_ik+I_ik)/Q；成功 S 从来不是完成 RETAIL 的条件。 | X_direct_k; B_sk; D_s; z_sk; n_sh; source_ID; event_ID; stage; owner; owner_pool; version; Q; W_i; I_i; cp_completion | RETAIL_k; 另行命名的GOODS_k | ghgp-product; jrc-retail |
| asset_lifetime_quantity | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | 对真实采集字段及原始来源分子应用 asset_lifetime，保留声明的来源单位及每个分配层；保留原始分子，直到 assemble_retail 最终除以 Q 一次。 | asset_ID; model; BOM; stage; V_j; e_recorded_jh; L_j; e_actual_jh; E_j; f_old_jh; f_new_jh; V_old_j; V_new_j; actual_reserved_area_m2; actual_duration_h; actual_reserved_device_h; original_owner_pool; version; terminal_net_kg; removed_parts_kg; measurement_mode; cp_assets | 真实已归属原始分子; 来源单位账 | ghgp-product; jrc-retail |
| support_attribution_quantity | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | 对真实采集字段及原始来源分子应用 support_attribution，保留声明的来源单位及每个分配层；保留原始分子，直到 assemble_retail 最终除以 Q 一次。 | source_ID; provider_ID; original_interval_ID; n_s; D_s; B_s; n_direct_sh; n_shared_s; a_sh; n_sh; actual_line_seconds_h; all_line_seconds; reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; served_area_time_h; all_served_area_time; capture_n_s; capture_D_s; FOV_zone_ID; FOV_area_m2; FOV_duration_h; frozen_capture_owner; storage_bytes; storage_duration_h; storage_D_s; storage_stage; GB_or_GiB; original_owner_pool; version; cp_support | 真实已归属原始分子; 来源单位账 | ghgp-product; jrc-retail |
| transport_completion_quantity | loaded_freight; empty_freight; idle_freight; building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | 应用按质量的transport_mode_shares及准确已分配范围的transport_card_quantity。保留与实测载货tkm、空驶vehiclekm或有动力静止运行vehicleh相同单位的提供方B_s/D_s；不使用载货m3驱动量，也不在空驶/有动力静止运行预留分配后套通用载体质量份额。在最终除Q一次前恢复来源分子，保留全部来源/托运/份额/事件归属数量。 | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; cp_transport; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record | 真实已归属原始分子; 来源单位账 | ghgp-product; jrc-retail |
| asset_instance_quantity | building_shell; fixed_fitout; display_shelf; checkout_counter; luminaire; air_fan; pos_terminal; payment_reader; network_router; security_camera; admin_computer; qa_balance; cleaning_mop; cleaning_cloth | 一个j为一个已识别真实完整物理实例/型号/物料清单，D_j为其Item(s)计数参考，V_j为同实例完整生命周期分子。逐互斥供应商/阶段l保留原D_provider及provider_unit。若提供归一化z_provider，先恢复B_provider=z_provider*D_provider；否则保留原始B_provider。V_j=sum_l(q_jl*B_provider/D_provider)，q_jl须以该准确提供方单位及完整对象/阶段范围实测。数量模式q_jl=measured_instance_count；完整对象制造kg模式仅在提供方明确描述相同完整对象/物料清单每kg时采用q_jl=M_j，不得采用纯木/金属/塑料或无关维修材料kg。用校准、量程适当的秤称同一真实对象：M_j=gross_object_kg-excluded_transport_pack_kg，运输包装须独立实际称量；直接已净称重不再扣除。建筑kg来源须有真实支持的完整结构质量证据，不得几何乘密度猜测。完整对象匹配/质量未知即不完整。其他生命周期阶段数量保留真实原单位及asset_ID，再分配寿命。A_jh=D_j*f_jh/Q；展开A_jh*(V_j/D_j)=f_jh*V_j/Q一次。依据asset_lifetime保留并替换全部旧历史资产分子。 相同准确几何的面积提供方模式仅在提供方单位/面积定义匹配asset_lifetime实测几何时采用q_jl=A_j；不得推定数量/kg/m2换算。建筑结构/装修若无真实相同完整对象可追溯净质量测量，不得采用kg模式；材料密度估计或无关材料质量和不是该测量。 真实事件维护/更换阶段改用自身有证据的完整替换件/材料/服务身份、实测q_jl及提供方原单位/物料清单/阶段，不用完整资产M_j或无关维修材料质量和。这些阶段向量按asset_ID仅进入V_j一次，已计数资产实例及其制造参考不变。 资产货运/维修/末端物流的运输事件归属h为真实asset_ID，不是退役/当前零售池：按transport_mode_shares/transport_card_quantity恢复真实已归资产的原单位q_jl后进入V_j，再仅乘寿命f一次。cp_assets为同一原来源/路段账的资产过程视图，不新增测量或当前物流归一化。 | asset_ID; model; BOM; D_j; V_j; f_jh; D_provider; provider_unit; B_provider; z_provider; provider_raw_or_normalized; q_jl; stage_ID; exact_complete_object_scope; measured_instance_count; M_j; gross_object_kg; excluded_transport_pack_kg; scale_ID; scale_calibration; geometry_ID; measured_length_m; measured_width_m; polygon_coordinates_m; void_polygon_m2; shell_floor_area_m2; fitout_floor_area_m2; rack_deck_area_m2; counter_top_area_m2; reserved_area_m2_jh; interval_hours; expected_lifetime_hours; L_j; e_recorded_jh; e_actual_jh; E_j; source_event_ID; local_source_stage_key; remote_provider_scope; Q; cp_assets; A_j; provider_area_definition; actual_complete_object_net_mass_evidence; maintenance_event_ID; replacement_part_ID; replacement_complete_BOM; actual_replacement_quantity; replacement_provider_unit; replacement_stage_source | 资产实例当量 | ghgp-product; jrc-retail |
| support_card_quantity | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | 网络/支付/管理保留真实直接n_direct_sh加真实共享n_shared_s*a_sh一次，提供方B_s/D_s原单位相同。video_processing的一个Item(s)准确表示一个真实已处理来源帧；capture_n_s与capture_D_s均须为同一来源/时间/阶段的帧数，不得用秒、片段、成功识别数或存储字节。真实direct_frame_ID_set与shared_frame_ID_set互斥且穷尽来源帧编号；直接帧活动归属一次，共享帧数应用冻结互斥视场图一次。n_video_frames_h=direct_frame_count_h+sum(shared_frame_count_s*frozen_capture_share_h)，保留准确帧编号/时间/摄像机/来源及提供方帧分母。video_storage仍为独立字节乘时间来源，不重分配原帧生产。routine_qa按一个已提交原袋QA_job_ID的不同真实QA_attempt_ID计数，每次至少有一个实际已执行接收/管理/分析阶段。一次尝试不论阶段数或结果仅计一次。n_qa_attempts_h=count归原质量检测事件受益方的不同真实已执行尝试；保留失败/中止/无结果/重复真实尝试，状态修改不新增。逐尝试保留准确已执行阶段清单、各原提供方单位的q_QA_stage及真实阶段B_QA_stage/D_QA_stage；V_QA_attempt=sum_stage(q_QA_stage*B_QA_stage/D_QA_stage)，阶段向量为归一化时恢复B_QA_stage=z_QA_stage*D_QA_stage。真实尝试分子采用该已执行阶段向量，不用完整成功检测因子；汇总池为正时n_qa_attempts_h/Q仅展开sum_actual_attempts(V_QA_attempt)/n_qa_attempts_h一次。零尝试/零成功池的真实接收/排队/管理来源资源仍按其原事件/阶段保留；若发生该阶段，属于一次已执行尝试或单列admin_processing来源，不删除也不重复。阶段来源未核实即不完整，不置零。原牺牲袋制造/入场在独立证据下每原袋仅归F一次，不按尝试/阶段重复；提供方样品处理/去向排除原商品背景但保留自身真实资源。 | n_direct_sh; n_shared_s; a_sh; n_network_h; n_payment_h; n_admin_h; n_video_frames_h; n_qa_attempts_h; n_storage_GBh_h; storage_bytes; storage_duration_h; original_capture_share; B_s; D_s; direct_frame_count_h; shared_frame_count_s; frozen_capture_share_h; capture_n_s; capture_D_s; frame_ID; frame_timestamp; camera_ID; capture_source_ID; direct_frame_ID_set; shared_frame_ID_set; direct_frame_count; shared_frame_count; frame_provider_unit; frozen_capture_share; QA_job_ID; QA_attempt_ID; QA_stage_ID; QA_stage_status; submitted_original_ID; actual_stage_attempt_count; executed_stage_source_quantity; executed_stage_provider_unit; executed_stage_B; executed_stage_D; original_QA_owner; QA_abort_time; QA_result_state; Q; cp_support; q_QA_stage; B_QA_stage; D_QA_stage; z_QA_stage; V_QA_attempt; actual_QA_stage_unit; actual_QA_attempt_source | 带单位支持数量 | ghgp-product; jrc-retail |
| water_only_quantity | fresh_water; effluent | 逐清洁批次c，原始输入W_c=fresh_water_m3_c*fresh_water_density_c，真实完整废液E_c=V_out_c*rho_out_c。目标直接计量W_direct_h、E_direct_h优先。共享余量按实际cleaned_m2_ch/all_cleaned_m2_c对供水与载体分别分配；W_clean_h=sum(W_direct_h+W_shared_c*a_ch)；E_clean_h=sum(E_direct_h+E_shared_c*a_ch)。全体份额与完整实测来源/清洁批次核对。实际毛实物排出/退回库存质量核查与已归属目标处理U分开。不从真实入口或排口扣除复用/蒸发/存货。固定未加热仅水路线排除配方/化学品/一次性擦拭品；须核实直接/共享/出租方工作全期间缺失，否则不适用，不得推断为零。 | pass_ID; fresh_water_m3_c; fresh_water_density_c; V_out_c; rho_out_c; W_direct_h; E_direct_h; W_shared_c; E_shared_c; cleaned_m2_ch; all_cleaned_m2_c; a_ch; W_clean_h; E_clean_h; Q; cp_cleaning | 已归属水及完整废液kg | ghgp-product; jrc-retail |
| case_quantity | outer_case; case_waste | 逐真实完整原始case_ID，首次开箱或首次开箱前完整外箱失败为互斥的一次来源归属事件。按所有接收方（含失败/未用预留）的真实预留原袋数量_h/all_reserved_original_bag_count确定目标份额c_h。C_case_h=sum(first_event_count*c_h)，完整外箱制造及独立实测入场各跟随c_h一次。首次开箱后所有复用/状态变化不再次制造/入场。分别追踪各原始完整外箱来源向量/参考数量、完整外箱原始发运kg、当前空箱/湿箱kg、毛输出/退回、当前未用/复用/持有存货及确认丢失。case_waste采用实际M_case_D_h/Q，直接真实发运优先，不采用期初+生成-期末修正。 full_case_vector仅为shipment_source_conservation下完整空外箱组件分子；装满full_case_dispatch_kg仅独立毛重质量核查，不缩放此分子，也不重复袋I_i。 | case_ID; first_open_ID; prefirst_failure_ID; first_event_count; reserved_original_bag_count_h; all_reserved_original_bag_count; c_h; C_case_h; full_case_vector; full_case_reference_count; full_case_dispatch_kg; current_empty_kg; current_wet_kg; gross_case_exports_kg; actual_case_returns_kg; unused_case_stock; reused_case_stock; held_case_stock; confirmed_case_missing; M_case_D_h; Q; cp_packaging | 完整外箱数量及真实发运载体kg | ghgp-product; jrc-retail |
| transport_card_quantity | loaded_freight; empty_freight; idle_freight | 起始范围由actual_assigned_quantity/unit及原事件/来源范围证明。来源范围从n_s开始乘a_sc*d_ci*b_ih；托运范围从真实N_sc_actual开始乘d_ci*b_ih；原份额范围从真实N_sci_actual开始乘b_ih；准确最终事件归属范围保留真实N_scih_actual，不乘比例。不得删除系数后用全n_s替代任何已分配量。同一真实来源仅以一个模式/范围表示。分别将最终归属n_scih汇总为T_loaded_h(tkm)、T_empty_h(vehiclekm)、T_idle_h(vehicleh)，保留失败/返回/有动力静止运行活动，各自最终除Q一次。归属证据包括真实g_scih分子、完整g_sci分母、装载/预留时间戳、不变事件归属/池/版本及全体受益方。制造归属变化仅筛原始I_F，不改这些运行事件归属。 | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; cp_transport; T_loaded_h; T_empty_h; T_idle_h; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record | 带单位已归属运输活动 | ghgp-product; jrc-retail |
| treatment_quantity | treat_intact; treat_opened; treat_case; treat_effluent; partial_treatment; handling_service | 完整处理kg与未完成处理/装卸h采用不同模式。完整kg模式独立测原接收端处理前入口：称重载体模式U_sc=intake_gross_kg-intake_container_tare_kg；或接纳的专属管道模式U_sc=receiver_volume_m3*receiver_density_kg_m3，采用接收端独立流量表及同门槛代表性密度。每入口事件两模式互斥。无关混合前独立测同门槛来源份额U_sci；按固定treatment_owner_mode归属原事件U_scih=U_sci*b_ih，不得把已归目标份额伪称另一次直接入口称重，并保留原intake_event_ID及证明同状态匹配入口实际全部处理的唯一证据。定义U_sci=sum_h(U_scih)，U_sc=sum_i(U_sci)，U_s=sum_c(U_sc)。仅完成的匹配入口编号进入U；不采用毛发运D、仅收货或重复到达。整来源kg→托运用U_sc/U_s；托运→份额用U_sci/U_sc；份额→原事件归属用实测原事件驱动b_ih=g_owner_ih/sum_h(g_owner_ih)，等价于得到的已归属U_scih/U_sci，但不得两次应用。因此来源U_s乘这些份额等于真实U_scih，不把目标kg分配两次。直接最终归属入口kg跳过全部已证明层。未完成处理及装卸分别处理：H_s为真实来源设备运行或装卸小时；E_sc为针对托运c的实测预留设备/装卸秒，覆盖全部受益方，尚无目标h；E_s=sum_c(E_sc)。先a_sc=E_sc/E_s；该托运内d_ci=m_sci/m_sc采用独立实测同门槛来源份额kg；然后b_ih采用下述相同实测原事件归属驱动，并须有签署证据证明质量是托运内因果容量基准，否则必须直接实测细分。H_scih=H_s*a_sc*d_ci*b_ih。从真实H_sc_actual开始跳过a_sc，从真实H_sci_actual开始跳过a_sc*d_ci，真实H_scih_actual保留已归属小时；完整kg同理从真实U_sc_actual/U_sci_actual/U_scih_actual开始。仅直接模式不算比例；共享分母须完整、有限、为正。固定treatment_owner_mode：软糖/外箱载体按原废物事件/归属实录来源份额kg作为g_owner_ih(kg)；共享清洁废液来源批次采用该原批次独立实测cleaned_m2_owner_ih作为g_owner_ih(m2)，不得虚构分离的归属kg。分母为同一完整原事件全部受益方相同单位驱动，实际生成/发运时冻结并延续到接收事件。已准确归属的U或H仅跳过该归属层，保留真实已归属量。以该驱动分子/分母及池/版本冻结原废物生成/发运事件归属；后续S/F/T/O或处理结果不重分配已用资源。按状态汇总匹配完成U至U_waste_intact_h/U_waste_opened_h/U_case_waste_h/U_effluent_h；另汇总互斥未完成及装卸小时。提供方B_s/D_s须匹配kg或设备h/装卸h及真实已执行阶段/资源/所含残余物范围；仅排除与最终完整提供方准确实测的重叠，不删失败资源。所有最终数量仅除Q一次。 独立实测U_sc/m_sc与另观察的来源份额和作为两份质量核查记录；正残差表示份额和超出实测门槛质量，负值表示短缺。未知份额即不完整，已知份额不得重归一化隐藏未知；不得强制独立门槛测量等于重建。 | source_ID; provider_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; U_s; U_sc; U_sci; U_scih; U_sc_actual; U_sci_actual; U_scih_actual; intake_gross_kg; intake_container_tare_kg; intake_net_kg; complete_certificate_ID; intake_event_ID; complete_state; complete_time; H_s; E_sc; E_s; m_scih; m_sci; m_sc; a_sc; d_ci; b_ih; H_sc_actual; H_sci_actual; H_scih_actual; H_scih; source_processing_hours; source_handling_hours; pre_treatment_intake_kg; U_waste_intact_h; U_waste_opened_h; U_case_waste_h; U_effluent_h; H_partial_h; H_handling_h; B_s; D_s; Q; cp_treatment; gate_measurement_mode; receiver_volume_m3; receiver_density_kg_m3; treatment_owner_mode; g_owner_ih; all_original_event_owner_driver; cleaned_m2_owner_ih; original_owner_driver_unit; source_portion_origin_pass_ID; measured_gate_net_kg; observed_source_portion_sum_kg; signed_source_partition_residual_kg | 唯一完整处理kg及互斥真实未完成处理/装卸小时 | ghgp-product; jrc-retail |
| case_balance | outer_case; case_waste; case_return | 未用完整外箱预测数量C_pred=C0+C_received+C_internal_in-C_firstopen-C_preopenfailure-C_unused_supplier_out-C_unused_internal_out-C_confirmed_missing；R_C=C1-C_pred（正为多出，负为短缺）。未用外箱供应商/内部调出保留原未分配来源向量及指定接收者，不在本池制造；记录真实事件/数量/状态。空持有外箱废物H_case_pred=empty_opening_kg+empty_generation_kg+empty_return_kg+independent_state_change_kg-empty_dispatch_kg-sample_exit_kg-confirmed_missing_kg；R_case=empty_closing_kg-H_case_pred，符号相同。开箱不等于废物外运。供应商/内部未用转移仅允许原始完整外箱并核实来源历史；不得仅凭状态产生移动或由库存修正虚构外运。 | C0; C_received; C_internal_in; C_firstopen; C_preopenfailure; C_unused_supplier_out; C_unused_internal_out; C_confirmed_missing; C1; empty_opening_kg; empty_generation_kg; empty_return_kg; independent_state_change_kg; empty_dispatch_kg; sample_exit_kg; confirmed_missing_kg; empty_closing_kg; cp_packaging | 独立数量及持有载体残差 | ghgp-product; jrc-retail |
| receiver_return_quantity | receiver_return_intact; receiver_return_opened; case_return | 真实同状态接收方废物退回实测R_sc完整真实退回载体净kg；独立称每个退回原来源份额m_return_sci及其原事件归属份额m_return_scih。直接准确目标退回保留真实已分配kg；否则d_ci=m_return_sci/R_sc，b_ih=m_return_scih/m_return_sci，目标真实退回kg为R_sc*d_ci*b_ih一次。原事件归属/池/版本从接纳的原废物事件冻结，不按当前S/F/T/O；保留真实状态变化证据，不假定原比例保持。M_TR=M_TR_intact+M_TR_opened；这些量与M_case_R_h各最终除Q一次。状态修改无实物移动；不新增判废/制造，不自动归F。顾客returned_opened另须通过return_waste_gate。 | R_sc; m_return_sci; m_return_scih; d_ci; b_ih; M_TR; M_TR_intact; M_TR_opened; M_case_R_h; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; carrier_ID; consignment_ID; attempt_ID; return_ID; actual_assigned_quantity; attribution_level; Q; cp_waste; cp_packaging | 真实同状态实物退回kg | ghgp-product; jrc-retail |
| transport_mode_shares | loaded_freight; empty_freight; idle_freight | 逐来源路段s、托运c、原实物份额i及原事件归属h冻结实测g_scih：载货=payload_tonnes_scih*distance_km_s(tkm)；空驶=reserved_capacity_kg_scih*empty_distance_km_s(kg*km)；有动力静止运行=reserved_capacity_kg_scih*idle_duration_h_s(kg*h)。预留包含失败/未用位置及所有真实受益方。g_sci=sum_h(g_scih)，g_sc=sum_i(g_sci)，g_s=sum_c(g_sc)；a_sc=g_sc/g_s，d_ci=g_sci/g_sc，b_ih=g_scih/g_sci。真实共享来源n_scih=n_s*a_sc*d_ci*b_ih。各比例使用同一模式及同一原事件；不得用当前载体kg分配空驶/有动力静止运行，也不得在退货/S/F/T/O后重算事件归属份额。非零共享来源的全部分母及成员须有限、已知、为正；仅直接记录不算比例。载货直接归属活动可改为实测payload_tonnes_scih*distance_km_s，与共享来源模式互斥。 原始换算：同门槛真实完整对象payload_tonnes_scih=(payload_gross_kg_scih-payload_external_tare_kg_scih)/1000；真实原袋与外箱份额互斥。里程表模式distance_km_s=odometer_close_km-odometer_open_km；独立校准GPS距离模式采用该路段真实GPS_distance_km，与里程表模式互斥。idle_duration_h_s=raw_powered_stationary_seconds/3600，取同步真实有动力静止开始/结束观察，不用距离0或全部停车时长。空驶n_s取观察空驶km，有动力静止运行n_s取观察有动力静止运行h；载货n_s取真实来源货物tkm。 | source_ID; segment_ID; mode; consignment_ID; source_portion_ID; original_event_ID; event_owner_h; event_owner_pool; event_owner_version; attribution_level; actual_assigned_quantity; actual_assigned_unit; n_s; N_sc_actual; N_sci_actual; N_scih_actual; payload_tonnes_scih; distance_km_s; reserved_capacity_kg_scih; empty_distance_km_s; idle_duration_h_s; g_scih; g_sci; g_sc; g_s; a_sc; d_ci; b_ih; n_scih; B_s; D_s; inbound_original_ID; current_original_owner; Q; cp_transport; payload_gross_kg_scih; payload_external_tare_kg_scih; distance_measurement_mode; odometer_close_km; odometer_open_km; GPS_distance_km; raw_powered_stationary_seconds; binding_mass_capacity_kg; vehicle_payload_capacity_kg; mass_capacity_eligibility_evidence; reservation_freeze_time; original_receiving_owner_record | 分别载货/空驶/有动力静止运行来源份额 | ghgp-product; jrc-retail |
| support_mode_shares | network_access; payment_processing; admin_processing; video_processing; video_storage; routine_qa | 共享网络区间a_sh=reserved_endpoint_seconds_h/all_reserved_endpoint_seconds。共享支付/管理事件来源a_sh=actual_line_seconds_h/all_line_seconds。原始远程视频处理a_sh=(FOV_area_m2_h*FOV_duration_h)/all_FOV_area_duration，来源/时间足迹互斥；拍摄时冻结来源→原归属图。routine_qa按support_card_quantity对真实已执行尝试计数并恢复实际阶段资源，原任务/事件直接归属优先；真实共享阶段资源按真实已执行test_processing_seconds_h/all_test_processing_seconds分配，含失败/中止/无结果阶段，不用成功检测或销售数。存储模式互斥：direct_final_owner用真实已归属目标bytes_h*duration_h/10^9；shared_original_capture用真实来源bytes_s*duration_h*frozen_capture_share/10^9。两者保留原拍摄归属/池/版本；仅共享模式应用冻结拍摄份额一次。已经准确最终归属的来源活动保留已归属量，不再乘份额。仅对真实共享余量且全分母完整、为正、有限时计算比例。 | reserved_endpoint_seconds_h; all_reserved_endpoint_seconds; actual_line_seconds_h; all_line_seconds; FOV_area_m2_h; FOV_duration_h; all_FOV_area_duration; test_processing_seconds_h; all_test_processing_seconds; storage_attribution_mode; bytes_h; bytes_s; duration_h; frozen_capture_share; original_capture_source_ID; original_capture_owner; original_owner_pool; version; a_sh; cp_support | 各模式真实来源份额 | ghgp-product; jrc-retail |
| case_transfer_quantity | case_supplier_out; case_internal_out | 对唯一真实(case_ID,event_ID)移动，case_supplier_out=C_unused_supplier_out/Q，case_internal_out=C_unused_internal_out/Q；汇总中按transfer_ID成对。原未分配外箱制造/入场以准确原向量/参考/状态及版本跟随指定接收者。在互斥首次开箱/开箱前失败事件真实归目标前，不加入C_case_h；来源归属修改不虚构移动。 | C_unused_supplier_out; C_unused_internal_out; case_ID; event_ID; transfer_ID; recipient_ID; receiver_signature; original_case_vector; original_case_reference; original_case_inbound; original_owner_pool; version; Q; cp_packaging | 真实未用外箱保管数量 | ghgp-product; jrc-retail |
| water_measurement | fresh_water; effluent | 逐已知倍率未中断寄存器段，fresh_water_m3_c=(supply_close_m3-supply_open_m3)*supply_meter_factor，V_out_c=(outlet_close_m3-outlet_open_m3)*outlet_meter_factor；每次重置/换表以独立观察的前后读数拆分，不推断缺失体积。供水与排水表独立。按真实清洁批次温度，对已知体积密封代表性样品计算fresh_water_density_c=(sample_supply_gross_kg-sample_supply_tare_kg)/sample_supply_volume_m3及rho_out_c=(sample_effluent_gross_kg-sample_effluent_tare_kg)/sample_effluent_volume_m3。出口按流量比例采增量，覆盖完整清洁批次，混合完整载体合样并保留实际悬浮尘物，采用校准定容容器/温度计/天平、真实样品皮重、沉降/固体回收代表性记录及平行样；不得用纯水密度代表完整废液。随后W_c=fresh_water_m3_c*fresh_water_density_c，E_c=V_out_c*rho_out_c，再用water_only_quantity归属。要求到指定接收端任何无关混合之前的专属可识别计量管道/支管、独立接收入口表及其自身代表性密度、来源停留/事件关联、独立实测管道期初/期末存量。门店出口E_c不是接收U；输送/存量/混合未知即不完整。专属路线门槛不假定一般市政污水等价。 接收寄存器模式独立得到receiver_volume_m3=(receiver_close_m3-receiver_open_m3)*receiver_meter_factor，保留真实接收表重置/换表各段；入口/出口/接收倍率各属于自身meter_ID，不在表间复制。 | pass_ID; supply_meter_ID; outlet_meter_ID; supply_open_m3; supply_close_m3; outlet_open_m3; outlet_close_m3; water_reset_ID; water_before_reset_m3; water_after_reset_m3; meter_factor; sample_supply_gross_kg; sample_supply_tare_kg; sample_supply_volume_m3; sample_effluent_gross_kg; sample_effluent_tare_kg; sample_effluent_volume_m3; sample_supply_temperature_C; sample_effluent_temperature_C; composite_increment_time; composite_increment_volume_m3; composite_source_ID; mixing_method; suspended_solids_representativeness; fresh_water_m3_c; fresh_water_density_c; V_out_c; rho_out_c; W_c; E_c; actual_receiver_pipe_ID; receiver_branch_meter_ID; receiver_intake_event_ID; receiver_volume_m3; receiver_density_kg_m3; pipe_opening_stock_kg; pipe_closing_stock_kg; source_portion_ID; original_event_ID; Q; cp_cleaning; supply_meter_factor; outlet_meter_factor; receiver_open_m3; receiver_close_m3; receiver_meter_factor; receiver_reset_ID; receiver_replacement_ID | 独立供水/排水密度及接收门槛数量 | ghgp-product; jrc-retail |
| shipment_quantity_modes | failed_original; outer_case; loaded_freight; empty_freight; idle_freight | packaging_direct模式使用真实独立归属外箱对象的来源活动，或独立边界箱对象专属运输来源的net_case_dispatch_kg*distance_km_s/1000载货tkm；该来源范围不含袋份额。shared_physical_trip模式从一个真实整行程original_source_n_s开始；按transport_mode_shares将各原袋与外箱作为互斥实物份额：载货用各实际完整对象毛吨数，空驶/有动力静止运行用出发前预留容量kg，含全部受益方。full_case_dispatch_kg=net_case_dispatch_kg+sum(original_complete_bag_dispatch_kg)为独立有符号质量核查比较，不得人为强制质量闭合；调查观察残差，绝不再用整毛重计外箱。provider_assigned模式从供应商真实已归属的准确袋对象/外箱对象/整托运范围原单位数量开始，保留原始分母/单位/阶段及归属范围；按transport_card_quantity仅跳过已证明分配层。各模式均须在相同来源/原单位/观察范围核对sum(actual_bag_assigned_activity)+actual_case_assigned_activity+other_assigned_activity=original_source_n_s。已归整托运仍为一个来源范围，不新增外箱收费；需要再拆分时须有提供方认可对象分解。物理组件/阶段未核实时不得按质量拆环境向量。 | shipment_ID; supplier_ID; original_bag_ID; case_ID; source_portion_ID; source_mode; full_case_dispatch_kg; net_case_dispatch_kg; original_complete_bag_dispatch_kg; external_pallet_tare_kg; measured_gross_kg; bag_component_vector; case_component_vector; component_provider_unit; component_D_provider; component_measured_quantity; original_source_n_s; actual_bag_assigned_activity; actual_case_assigned_activity; other_assigned_activity; actual_assigned_quantity; actual_assigned_unit; provider_scope; provider_stage; distance_km_s; reserved_capacity_kg_scih; original_event_ID; event_owner_pool; version; Q; cp_packaging; cp_transport | 守恒原托运活动及分立袋/箱来源 | ghgp-product; jrc-retail |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_quality | retail; custody; residual | 所有未绑定流须以正式直读核实产品/废物身份、类型、属性、单位、状态；参考服务不是商品流。交流电身份不证明提供方、电压、地域或上游 LCI。仍须独立取得真实供应商向量、批次/物料清单、现场路线及每项原始条件。 | 带完整性原件的正式直读；真实供应商/现场记录 |
| closure_quality | custody; residual | 数量与湿载体 kg 账分开；不得默认标称净转毛、干物质或水分/排放系数。每项有符号残差、确认丢失、已知持有存货均明确保留；结合不确定性及原证据调查，不得强制归零或自动抵扣。来源基线修正同步替换所有原始数量/向量/分母及历史归属。 | 独立原始计数/称重、状态转移、不确定性及签署调查 |
| completion_quality | retail; residual | 完整RETAIL数据集声明前核实每张具名过程卡。缺提供方身份、数量、原分母、阶段分离、全体驱动量、原始归属、所需逐项卡片或无设备证据均阻止完整使用。纳入常规零售质量检测资源、运输、牺牲失败品；另行披露的方法研究须有预设目的及真实来源分配，不得因负荷而重新贴标签。 | 签署补全登记及每项原始来源/驱动量/归属/版本账 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_scope | retail; custody; residual | 仅通过按scope_gate/class_scope核实实际批次的原厂密封明胶成型果味软糖袋配置、实体专门店柜台路线及plant_gate证据；品牌、国家、标称装量及每箱内袋数均为实际参数，绝非固定准入值；不得从公共目录页推断分店库存、安全使用批准、完整标准符合性或包装 LCI。 | un-cpc-62225; haribo-goldbears; haribo-stores; forrest-goldbears |
| validate_ledgers | retail; custody; residual | 联合检查 goods_history、original_responsibility、goods_balance、held_waste。不同原品最终有效 Q、毛实物事件、状态转移、来源归属、当前废物 kg 须独立核对；不得重复扣减分母、假定去向、自动抵扣或未知置零。重新结算替换原分子/Q/版本及全部来源归属。 | ghgp-product |
| validate_completion | retail; residual | 明确报告每个已纳入来源类别及每项剩余身份/数量不确定性。完整 RETAIL 须有 completion_map、固定类别方法、准确提供方/来源阶段去重、真实废物处理、全部历史资产修订、逐项双语扩展及 assemble_retail；六张保管辅助卡不表征。分别报告已做/跳过检查、未解身份及科学审查。数值默认值或候选状态不构成方法批准。 | jrc-retail; ghgp-product |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 完整增量零售服务方法；数据集完整要求全部已纳入卡片及合格来源合并 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 经范围核实的实际同质明胶成型果味软糖袋配置及准入路线；品牌/国家/装量为参数；分别保留RETAIL/GOODS身份 |
| excluded_use | 声称整叶或将未完成数据集当作完整结果；商品制造身份、批发、餐饮、不兼容的凝胶/包覆路线或未核实本地可用性 |
| required_metadata | 全部参考限定信息、场所/路线/池/截止/版本、提供方原来源及分母、真实来源不确定性及归属/状态账 |
| required_quality_disclosure | 身份及科学审查待完成、真实已做/跳过检查、测量不确定性/残差、迟到修正及不完整模块 |
| update_trigger | 标签/配方/物料清单/路线变化、设备出现、新真实交换、提供方/向量/寿命修订、迟到验收或去向修正 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| un-cpc-62225 | official_guidance | UNSD CPC Version 3.0, subclass 62225, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62225 | 分类包括组234/235/236；本原封糖果服务为较窄子集，不覆盖整叶。 |
| haribo-goldbears | literature | HARIBO UK, Goldbears, https://www.haribo.com/en-gb/products/haribo/goldbears | 第一方果味软糖配方身份观察；不提供定量 LCI、本地真实批次或袋物料清单。 |
| haribo-stores | web_evidence | HARIBO UK, Our UK Stores, https://www.haribo.com/en-gb/stores | 实体 HARIBO 糖果专门店存在；不证明分店有此 SKU 或实际无环境调节设备。 |
| forrest-goldbears | literature | Forrest Foods, Haribo Gold Bears160g, SKU2HAR160B, inner EAN5012035962142, https://forrestfoods.com/products/haribo-gold-bears-160g | 第一方供应商列示160g内单元及每箱12件；观察到较长交付周期提示，不证明可用库存/当前标签或完整配方等同。 |
| jrc-retail | official_guidance | European Commission JRC, Best Environmental Management Practice in the Retail Trade Sector, EUR25998EN (2013), PDF pp18–19,149–150,351,361–362, https://susproc.jrc.ec.europa.eu/activities/emas/documents/RetailTradeSector.pdf | 零售来源覆盖：照明、物流、水/化学品、废物；不采用标杆数量/系数。固定方程为声明的前景设计，不是引文或标准强制要求。 |
| ghgp-product | standard | WRI/WBCSD, Product Life Cycle Accounting and Reporting Standard (2011), PDF pp29–34,64–66, https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 服务单位及细分/物理分配原则；PCR 特定分配/归属方程为声明的方法，不声称完整符合该标准。 |
