---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-meat-poultry-and-game
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 六罐无添加盐烤鸡胸肉订单私人住宅互联网到门零售

## 1. 范围与适用性

本候选方法覆盖全新原厂密封金属罐常温热保存有机烤鸡胸带肋肉无添加盐产品，每一次性互联网订单恰六同质罐，送美国本土私人家庭住宅门口，适用受支持的scope及class_scope规则。品牌SKU地区批次、实际鸡种养殖有机依据原料烘烤保存放行、标称实测罐装量及完整罐外包BOM定义g，不设WildPlanet/5oz门槛。有机无添加盐须实际放行原料来源证明，不作通用认证或钠零默认。参考一六罐订单服务，逐原罐来源及实际整束阶段保留，不计六服务或整束向量后再乘六。订阅混SKU其他罐数不属本订单结构；不从成罐推上游鲜冻，保留既有W/I/RETAIL责任及实际退货起点窗口方法。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-meat-poultry-and-game |
| classification_refs | CPC 3.0 62323; narrower |
| covered_products | 全新原厂密封金属罐常温热保存有机烤鸡胸带肋肉无添加盐产品，每一次性互联网订单恰六同质罐，送美国本土私人家庭住宅门口；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他禽类部位配方保存非金属或无有机放行、订阅混SKU其他罐数企业批发自提冷冻开封分装零售烹煮顾客使用 |
| representative_product | Wild Planet优质有机无添加盐烤鸡胸带肋肉罐头；标示5oz；六罐一次性订单；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 网上接受订单至常温仓储包装、到门配送及最终退货或去向；不推断鸡肉上游鲜冻路线 |
| market_state | 全新原厂未开封密封罐头；实际批次标签与合同版本固定 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 六罐原厂密封无添加盐烤鸡胸肉罐头网上到门零售服务 |
| How much | 1项完整六罐服务 |
| How well | 六罐匹配全新原厂密封且到门验收，满足acceptance与returns规则 |
| How long or cycle | 原订单接受前实际预留消耗至最终已决验收、退货及去向，晚事件替换原历史 |
| reference_flow_link | service_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 六罐原厂密封无添加盐烤鸡胸肉罐头网上到门零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | SKU; lot; label_revision; six_can_pack; private_final_consumer; Internet_channel; terms_revision; actual_terms_origin_clock; door_acceptance; source_gate; original_pool_version; Q_status |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | service_output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 参考输出为1项最终有效完整服务，按cp_orders独立采集Q；六罐是配置，不是六项参考服务。 |
| same_basis | 所有清单行 |  |  | 所有卡以每参考流表达，实际总量依normalize只除Q一次；属性和单位仅约束各自卡，不能把计数强加给kg、MJ或h。 |
| electric_unit | electricity | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 按cp_meters把实际归属kWh乘3.6转MJ，不是排放因子。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原厂密封六罐商品、原运输箱及本路线实际预留容量进入零售运营；另恢复失败原件W/I |
| starting_condition_role | 增量零售运营关口，成功商品上游制造运入排除且披露 |
| product_classification_scope | 六罐原厂密封无添加盐烤鸡胸肉罐头的网上到门零售 |
| recursive_input_rule | 同类原罐保留can_ID及W/I原来源，不递归复制制造；继续转移不自动产生服务 |
| upstream_dataset_requirement | 失败原罐W、独立运入I、耗材和完整资产或具名服务均需实际原生V及独立D和阶段证据 |
| disclosure | 披露原始责任S/F/T/O、实际来源与关口、Q及全部未决条件；不得当作商品全生命周期 |

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| scope | 所有清单行 | 仅限全新原厂密封金属罐常温热保存有机烤鸡胸带肋肉无添加盐，一次性Internet订单恰六同质实际g罐到美国本土私人非经营住宅门口。厂家品牌装量可变，不设WildPlanet/5oz字面要求。核验实际鸡身份养殖有机声明及适用批次放行依据、完整配方无添加盐原料、烘烤热保存、地区标签批次封口、完整罐包装BOM及分原来源罐身份。不推通用有机钠零标称质量或成罐至上游鲜冻。一参考仍六罐服务，实际原罐及整束供方分母阶段按现有量法仅一次守恒。排除订阅其他罐数混SKU企业批发即使自用/自提冷冻其他结构开罐销售零售烹调重包顾客备餐。后续合格同原件最终零售须全原历史验收，实际合同版本起点截止案件方法及全部成功失败支持运输去向仍保留，不用厂家政策默认。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | un-cpc-meat; wildplanet-chicken |
| class_scope | 所有清单行 | 可复用类别：全新原厂密封金属罐常温热保存有机烤鸡胸带肋肉无添加盐产品，每一次性互联网订单恰六同质罐，送美国本土私人家庭住宅门口。品牌SKU地区批次、实际鸡种养殖有机依据原料烘烤保存放行、标称实测罐装量及完整罐外包BOM定义g，不设WildPlanet/5oz门槛。有机无添加盐须实际放行原料来源证明，不作通用认证或钠零默认。参考一六罐订单服务，逐原罐来源及实际整束阶段保留，不计六服务或整束向量后再乘六。订阅混SKU其他罐数不属本订单结构；不从成罐推上游鲜冻，保留既有W/I/RETAIL责任及实际退货起点窗口方法。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc-mail; un-cpc-meat; wildplanet-chicken; wildplanet-returns; wildplanet-faq |
| gates | 所有清单行 | 运营起点为零售商实际接收原厂密封罐头及运输箱，并为本路线预留网站和订单系统容量；纳入订单接受和取消、支付尝试、库存预留、常温储存、拣选包装贴标、零售商负责的到门运输、拒收、再次配送、获准退货和最终库存或废物处置。保留接受前已耗资源的放弃请求。运营终点为最后一项已解决的配送、退货或处置事件；未决或迟来的索赔保持原历史开放，并以替换更新处理，不能另开清零批次。不论费用最终退给谁，零售商负责的退运均纳入。有效验收后排除顾客设备使用、独立顾客出行以及家庭最终罐体和包装处置；该排除不能删去零售商履约运输。 | un-cpc-mail; wildplanet-returns |
| acceptance | service_output | 一个service_ID对应原始六罐顾客指令，包含其替换和重复配送尝试。Q独立统计最终有效的service_ID：六罐均为匹配的全新密封罐、实际送达门口并由顾客验收，完成对账、无未决资格或索赔，且以后没有实物退回或完整解除。退回一至五罐使该六罐服务失去完整资格，直至同一service_ID恢复六罐有效验收，最多计一次。拒收、取消和未送达不计Q。保留有效商品的纯财务折价或部分退款不改变Q；不发生移动的完整解除扣除Q，并明确实际物主的保管状态。实物退货记为总移动，不自动构成再次报废。内部转移不产生Q。同一原罐之后另行合格转售拥有自己的验收ID，但沿用原罐谱系，不再计制造。Q变化时所有失败或部分履约资源仍保留在原归属池。 | wildplanet-returns |
| returns | service_output | 事前冻结各实际零售商适用合同版本、明确起点事件与时间、通知/退回期限、产品状态及价格资格条件、联系授权和案件结清规则。历史Wild Planet案例条款为原购买日起30天、原包装未使用未损坏、正价资格、折后订单超过USD500限制、联系客服退货标签及损坏立即通知，且退货运费可退；这些仅供核对该案例，不能成为其他厂家/零售商或本类别的默认窗口、价格或状态政策。销售折扣/损坏/迟到/高值例外依实际有权决定，不得自动在第30天使Q有效。每个实际合同起点或条件不明即保持案件/Q未结，保留全部资源历史。不能从DOM选项价格推六罐成交价；无添加盐非钠零，案例5oz/142g及钠标示非实测或LCI换算。成罐状态不能推上游鲜冻。 | wildplanet-chicken; wildplanet-returns; wildplanet-faq |
| origins | failed_cans; failed_inbound | 采用增量零售约定：排除并披露成功商品制造及其原始运入运输；失败或损失原件的二者仅恢复一次。首次收货时为每个原罐分配永久can_ID及互斥的当前原始责任状态：S为最终有效顾客持有、F为最终报废或损失、T为继续退回或转移的库存、O为未决。每次转移均保留原归属人、池及版本。F原罐数是failed_cans的唯一活动量；分别恢复原供应商发运关口之前的完整罐头制造、内装物、原罐及标签W，以及供应商发运至首次零售收货的实际运入I。二者各有自己的环境分子；W+I只用于QA，不能复制到两张卡。运入外箱属于inbound_case，须以来源阶段证据从W中排除。未完成或丢失的运入尝试即使没有完成收货，也保留实际已耗原始来源与归属；failed_inbound记录每个唯一已启动运入根指令，不按每条子运输段或每罐复制完整根向量V。T/O继续原件保留来源历史，不能假定零责任或直接处置。转售不能使同一原罐再制造一次。 逐原罐W恢复及唯一F集合选择固定在original_source；B_W_can已经指向一个原件，F不能成为第二数值份额。I按carrier_ownership保留其独立且仅一次的原F子内装份额。 |  |
| stage_ownership | 所有清单行 | 使用前为每个不可变source_ID及版本、实际stage_ID登记准确起止、部件、付款方、归属、计量表、资产、车辆、载体及包含排除证据。制造、原始运入、本地运营、修理、供应商已含阶段、废物收集和处理互不重叠。除inbound_case以外耗材来源覆盖制造、包装和运入至实际零售收货，排除本地收货后的包装、包覆物和芯的去向。inbound_case采用原箱制造及运至原商品包装关口的来源；商品发运至零售的组合运输只属于I，成功S的I按增量约定排除，不能再当箱运入计一次。商品原始密封包装随W；所有实际收到的运输箱随inbound_case，包含未打开或损失的箱。完整来源V及其原生D必须在原生范围独立采集；先按V*B/D恢复一次，仅在仍未归属时才施加不同目标份额。逐原罐W的B_W_can已经指向该原罐，F仅选择原记录，不能再施加F份额。凭独立阶段证据把已直接归属阶段从剩余共同阶段中分开：每一资源的direct-all+common=full。物理量通过实测细分，不能用环境向量差额推断缺失实物流。共同驱动只施加于剩余共同V，不能再施加于直接归属V或完整V。包含关系未知则不完整。供应商已含的能源、资产、维护、运输和终端阶段不能再次列为本地交换。 |  |
| systems | 所有清单行 | 通过指定卡纳入实际网站、订单和通信托管、支付、本地信息设备、安防、营业及闭店储存和HVAC、照明、搬运、行政、清洁、卫生设施、QA及校准、运输和去向。完整具名服务只有具备实际合同范围、原生计量D及完整V、物理阶段及分包资源、全部归属映射、部分及失败和非处理覆盖、来源修订证据时才可采用。所提出的服务范围不代表已取得供应商。场地、建筑或设备不存在的证明须覆盖全期间、共享房东、临时、待机和闭店时段；常温耐储食品不能证明HVAC、制冷剂或燃料不存在。必要资源未列明、罐体泄漏或直接排放、缺少供应商计量、实际包装材料与所列卡不一致，均使数据集不完整，须补齐具体身份及资源核算；不能把未知记零或虚构基本流物种。不纳入开罐分装、热加工或主动冷藏。情境观察不能证明未观测的连续商品合规；须采用实际批次、标签和获授权放行证据，并披露缺口。FAQ含糊的高温持续时间不能作为数值验收限值。 | wildplanet-faq |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 网上罐头订单至到门零售 | required | 适用scope的实际路线 | foreground_production | 每参考流 |

### 过程：网上罐头订单至到门零售（`retail`）

#### 输入

##### 产品流

###### 原封有机无添加盐烤鸡胸带肋肉金属罐（`failed_cans`）

仅为失败原件完整罐头在原供应商发运关口的制造W；计唯一最终F罐，不能取六倍Q。 W逐原罐按B_W_can=1 Item(s)恢复，F仅选择唯一原件，不能再乘F。

- 选定流：原封有机无添加盐烤鸡胸带肋肉金属罐
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_F / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_originals`

###### 原始罐头运入指令服务（`failed_inbound`）

实际归属于F原罐的原始运入指令服务，I与W来源分开，并保留部分及收货前已耗资源。N_I为按carrier_ownership计算的原F根等价活动，未加权原指令计数另作QA。

- 选定流：原始罐头运入指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_I / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_carriers`

###### 瓦楞运输箱（`inbound_case`）

实际完整原运输箱；来源为制造及运至原商品包装关口，排除商品发运至零售的I。来源数量用独立冻结的原包装关口箱kg；若状态变化，首次零售收货kg只作QA。不含商品原罐包装。

- 选定流：瓦楞运输箱
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：M_case / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_consumables`

###### 瓦楞发运纸箱（`outbound_carton`）

按原收货实测质量计额外发运箱，包含失败包装。

- 选定流：瓦楞发运纸箱
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：M_carton / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_consumables`

###### 含原芯及包覆物的完整牛皮纸填充卷（`kraft_fill`）

实际纸填充及原卷、芯和包覆物来源，不假定塑料组成。

- 选定流：含原芯及包覆物的完整牛皮纸填充卷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：M_fill / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_consumables`

###### 完整丙烯酸胶聚丙烯封箱带卷（`packing_tape`）

一个实际完整胶带产品，含基膜、胶黏剂、芯及包覆物；核对BOM，不能用纯聚丙烯代替。

- 选定流：完整丙烯酸胶聚丙烯封箱带卷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：M_tape / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_consumables`

###### 完整热敏发运标签料卷（`shipping_label`）

实际完整热敏标签含胶、离型底纸及原包装；本打印路线不使用碳带。

- 选定流：完整热敏发运标签料卷
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：M_label / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_consumables`

###### 电力，交流电（`electricity`）

仅本地使用点市电，供应方及电压未特指；排除证实已由供应商来源包含的计量阶段。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：E_MJ / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_meters`

###### 管网饮用水（`potable_water`）

实际本地饮用供水，排除分别证明已由卫生、清洁或HVAC供应商来源包含的进水；不能再扣内部回用。

- 选定流：管网饮用水
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：M_water / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_meters`

###### 完整零售履约建筑壳体及固定装修（`building`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整零售履约建筑壳体及固定装修
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_building / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整储存货架（`shelving`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整储存货架
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_shelving / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整包装工作台（`bench`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整包装工作台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_bench / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整订单管理工作站计算机（`computer`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整订单管理工作站计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_computer / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整本地网络路由器（`router`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。 固定归属份额按asset_history采用每个已安装物理端口配置的预留出口bit/s，不能选流量或端口计数。

- 选定流：完整本地网络路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_router / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整条码扫描器（`scanner`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整条码扫描器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_scanner / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整热敏发运标签打印机（`printer`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整热敏发运标签打印机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_printer / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整包装称重秤（`scale`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整包装称重秤
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_scale / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整手动搬运推车（`trolley`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整手动搬运推车
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_trolley / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整手动封箱带切割器（`tape_dispenser`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整手动封箱带切割器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_tape_dispenser / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整场地出入安防系统（`security`）

按asset_ID核算实际完整对象；制造安装、修理和全寿命终端责任遵循asset_history。建筑排除所有单列设备、HVAC装置及卫生设施部件。

- 选定流：完整场地出入安防系统
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_security / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 履约温控区域运行服务（`hvac_service`）

实际运行zoneh，含待机闭店；原生服务包含完整装置、燃料电力、制冷剂、维护和终端，排除建筑壳体。共同驱动为同一实际区域时钟的实测归属温控m3*h。

- 选定流：履约温控区域运行服务
- 流属性/单位：时间 / h
- 数量规则：H_hvac / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 托管网上订单平台预留实例服务（`platform_service`）

网站、目录订单接受、通信、记录及预留的实际instanceh，含失败和无订单消耗。完整来源含托管信息设备、存储网络、能源、维护和终端资源；排除本地信息设备及支付。共同驱动固定为全部租户实际预留vCPU-coreh，含闲置预留。

- 选定流：托管网上订单平台预留实例服务
- 流属性/单位：时间 / h
- 数量规则：H_platform / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 已执行支付网关请求服务（`payment_processing`）

原始网关request_ID在授权、扣款、撤销或退款请求首次执行耗用处理资源时开始；每个原始请求含已执行失败或部分请求仅计一次，来源按实际请求状态配置分组。完整已执行服务来源含供应商信息设备、能源、资产、维护及其去向；不采用费用因子。 本卡为原生相同请求配置状态的计数原来源分支，不再作第二次共同或时间分配。

- 选定流：已执行支付网关请求服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_payment / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 已耗非处理支付网关预留容量服务（`payment_capacity`）

实际已耗而未包含在已执行请求阶段中的执行前或待机预留h；完整范围属于同一网关服务，但阶段ID互斥。共同驱动固定为全部商户实际预留网关instanceh。无消耗的未来预订排除。

- 选定流：已耗非处理支付网关预留容量服务
- 流属性/单位：时间 / h
- 数量规则：H_payidle / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 异地零售行政支持服务（`admin_service`）

零售采购、顾客索赔及账务行政的实际专用支持人员h，含失败个案处理；完整异地合同含实际办公室、信息设备、卫生清洁、能源、资产、运输及去向。本地员工时钟只用于归属，本地资源保留在其卡。共同驱动固定为全部客户个案原预留人员personh，含空闲。

- 选定流：异地零售行政支持服务
- 流属性/单位：时间 / h
- 数量规则：H_admin / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 履约场地清洁班组服务（`cleaning_service`）

实际班组部署h，含调动、准备、失败部分作业及等待，不按完成清洁面积计量。完整具名合同含实测化学品、水、耗材、设备、出行、维护及实际废水残余处理。本地供电仅凭明确阶段证据从其V中排除。共同驱动为同一实际场地时钟的归属净地板m2*h预留。

- 选定流：履约场地清洁班组服务
- 流属性/单位：时间 / h
- 数量规则：H_clean / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 场地卫生设施使用服务（`sanitary_service`）

实际个人person_ID从进入至退出的一次使用事件，包含中途放弃；全部实际使用人的未加权原始Count作为活动及QA独立采集，分别关联员工及访客；原生资源阶段D按其自身实际单位独立计量，不能取该使用Count。完整原生范围含实际卫生用水、设施、清洁、能源、维护、污水处理及终端阶段，从建筑及场地清洁来源中排除。仅共同容量按实际使用区间的personh分配；不能将顾客访客套用员工班次。 记录层级为service_native卫生分支中逐原始使用构造的向量，不能当作全部使用计数原来源。共享来源小时原生D及实际使用人personh分别独立采集。

- 选定流：场地卫生设施使用服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_sanitary / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 计量校准参考装置部署服务（`metrology_service`）

实际专用技术员及参考设备部署h，含检查、QA样品、计时、运输、准备、失败部分测试及停顿。完整原生服务含参考资产和校准材料、其能源、运输、耗材及样品残余去向。本地受检设备制造保留资产卡，本地市电保留电力卡；须证明来源排除。共同驱动固定为全部原始作业实际预留参考deviceh，含失败空闲。证书或时钟不能视为无环境负担。

- 选定流：计量校准参考装置部署服务
- 流属性/单位：时间 / h
- 数量规则：H_metrology / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services`

###### 鸡肉罐头包裹到门配送指令服务（`delivery_service`）

唯一原始零售发运、拒收、重送及退运根指令；原service_ID保留全部实际尝试及承运已含HVAC、搬运、资产和去向。

- 选定流：鸡肉罐头包裹到门配送指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_delivery / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_carriers`

###### 零售固体废物收集指令服务（`waste_collection`）

唯一实际废物收集根，含载体总退运、装载、空车调位及怠速，排除接收方处理阶段。

- 选定流：零售固体废物收集指令服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_collection / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_carriers`

###### 已完全处理的混合零售固体废物处理服务（`waste_treatment`）

产品服务按已完全处理的唯一原始处理前kg计，与废物输出发运D及接收R分开。

- 选定流：已完全处理的混合零售固体废物处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fates`

###### 已耗专用未完成固体废物处理服务（`waste_partial`）

实际专用未完成、接收前或非处理时钟及完整原生来源，即使U为零也保留；以后完成时替换阶段。

- 选定流：已耗专用未完成固体废物处理服务
- 流属性/单位：时间 / h
- 数量规则：H_partial / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fates`

###### 完整场地火警装置（`fire_alarm`）

实际完整独立来源场地火警装置，具有自身BOM来源及原生D；部件、检查及能源归属按asset_history和stage_ownership处理。它不是出入安防系统。

- 选定流：完整场地火警装置
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_fire_alarm / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

###### 完整可重复使用带盖场地固体废物箱（`waste_bin`）

按asset_history核算实际完整独立来源对象。场地箱与供应商运输载体分开；本有限路线不使用一次性内衬，实际使用内衬须补具体来源及去向后才完整。

- 选定流：完整可重复使用带盖场地固体废物箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：A_waste_bin / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`

#### 输出

##### 产品流

###### 六罐原厂密封无添加盐烤鸡胸肉罐头网上到门零售服务（`service_output`）

一个service_ID对应原始六罐顾客指令，包含其替换和重复配送尝试。Q独立统计最终有效的service_ID：六罐均为匹配的全新密封罐、实际送达门口并由顾客验收，完成对账、无未决资格或索赔，且以后没有实物退回或完整解除。退回一至五罐使该六罐服务失去完整资格，直至同一service_ID恢复六罐有效验收，最多计一次。拒收、取消和未送达不计Q。保留有效商品的纯财务折价或部分退款不改变Q；不发生移动的完整解除扣除Q，并明确实际物主的保管状态。实物退货记为总移动，不自动构成再次报废。内部转移不产生Q。同一原罐之后另行合格转售拥有自己的验收ID，但沿用原罐谱系，不再计制造。Q变化时所有失败或部分履约资源仍保留在原归属池。

- 选定流：六罐原厂密封无添加盐烤鸡胸肉罐头网上到门零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_orders`

- 来源：`un-cpc-mail`; `wildplanet-chicken`

##### 废物流

###### 混合非危险鸡肉罐头零售固体废物（`retail_waste`）

废物保管与原始W/I责任分账。实际混合非危险固体废物载体内装实测未开封报废罐及实际干燥履约包装，组成和状态须为接收方可接受；完整内装物只计一次，不能另外把所含鸡肉或金属重复为排放。D为实际发运状态整份废物内装kg，C为实际退回废物内装kg，R为接收方独立接收废物内装kg，U为最终完全处理且匹配唯一原始处理前废物内装份额的kg。每个内装质量包含完整原罐包装及实际所含丢弃物，排除独立实测可重复场地箱或运输容器皮重。实际退回内装物及另行退回可重复容器皮重分别独立称量；内装保管公式仅纳入内装C。可重复容器另行维护实物移动及全寿命来源历史。不得假定D=R=U，不能仅凭接收判完成，不能自动给回收抵扣或再计制造。退回子集以原portion_ID及当前状态独立称量；归属按独立实测的同状态归属份额，不能假定原质量比例未变。载体皮重及内衬制造、退回和终端去向按实际全寿命物主登记计一次，与内装物分开；实际载体退运服务记入收集根。预测持有期末量=open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing；residual=observed_close-predicted_close。正残差是未解释盈余，负残差是未解释亏缺；均不能虚构转移、排放或物种。原始密封罐来源账保持原计数和状态基准，当前湿废物kg不能替代它。

- 选定流：混合非危险鸡肉罐头零售固体废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D / Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fates`

## 7. 分配与共产品处理

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| direct_first | 所有清单行 | 优先按原事件及阶段进行专用物理细分。本地建筑、照明和清洁共同小时采用实测受益者净地板面积乘映射的预留时长，包含失败订单、原罐库存、空置预留及闭店归属。货架分配按实际shelf_level_ID的净支撑面积：在每层内求多边形并集并扣孔，再累加各层，即使XY重叠也不合并不同层。设备采用实际物理设备预留时长及asset_history固定的逐类具体份额；各区间含残余归属的份额和为一。以实际person_ID、shift_ID的员工时间线一次覆盖工作、失败、休息及预留空闲；不使用工资排放因子，不隐含食物或通勤。未知受益者保持显式且不完整，不能剔除后重新归一。 |  |
| asset_history | building; shelving; bench; computer; router; scanner; printer; scale; trolley; tape_dispenser; security; fire_alarm; waste_bin | 每个实际资产a独立拥有完整原生制造、BOM及安装V_a，由独立V_source*B_a/D_source恢复，完整对象数为1；暴露量e_a与有独立证据的预期总寿命L_a必须同维。建筑采用其完整实际净地板m2*h，货架采用实际净层面支撑m2*h，其他所列资产采用带原始预留份额的实际物理deviceh。工作台份额按实测预留净台面面积；计算机、扫描器、打印机、秤、推车及切带器采用实际专用作业预留时钟，同时共享位置用实测预留工作位置面积。路由器只采用一种固定容量规则：列出每个已安装物理router_port_ID，采集该配置区间实际配置的可分配出口容量C_port_i，单位bit/s，包含断开或空闲端口；逐端口独立采集归属预留出口bit/s的r_owner_port_i及明确具名的残余容量归属。每个端口sum_owner r_owner_port_i=C_port_i，包含闲置及未预留残余容量；观测流量为零不能改变配置容量或预留。same_i_share_owner=sum_port r_owner_port_i/sum_port C_port_i，然后仅乘一个原路由器设备时钟B_i一次。全部物理端口及归属必须闭合，配置预留不能重叠或超分配；容量预留未知或正设备暴露下分母非正即不完整。不能把端口数、实际流量吞吐或以后选择的回退方法作为另一分配基准。火警和出入安防按实测服务净地板多边形。场地废物箱按实测标识的箱容积预留，包含空预留空间。上述same_i份额映射整个原设备时钟及全部归属，不是留给建模者选择的替代方法。各区间duration_i=end_i-start_i，deviceh_i=duration_i/3600；设备e_a=sum_i(duration_i/3600*same_i_share)，面积资产e_a=sum_i(actual_area_i*duration_i/3600*same_i_share)。区间闭合一个实际对象外时钟，求和内不能重复整个外时长。f_a=e_a/L_a；卡的物理数量为sum_a(f_a*1)/Q，环境向量为sum_a(f_a*V_a)/Q，不能使用代表设备来源。维护全部期间及归属的累计e/f，sum f<=1且预期L不小于实际累计暴露。修理、换件及其运输具备实际完整原生来源，排除制造已含阶段。各修理阶段按该资产相同暴露维度采用f_repair=e_owner_after_repair/L_after_repair，从修理完成起至下一次替换或退役，具备独立证据的预期总受益L_after_repair、全部归属累计闭合及最终实际E替换；不能向修理前归属收费。终端资源载体向量按完整原寿命的最终e_owner_lifetime/E_all_lifetime仅分配一次，不能再乘制造f或倒给退役受益者。最终实际寿命确定后用实际E替换预期L，重算全部历史归属和旧Q并保留有符号修正；残余责任缺失保持不完整。仅采用独立来源的运营资产，不用商品罐或商品设备充当展示资产。 |  |
| service_native | hvac_service; platform_service; payment_processing; payment_capacity; admin_service; cleaning_service; sanitary_service; metrology_service | 保持三种不同记录分支。小时分支：V_s为原始完整来源期间分子，D_s为独立实测全部来源同状态原生h，B_scope为目标归属之前独立实测的所采用来源范围h。先按V_s*B_scope/D_s恢复完整范围一次。再凭独立证据将实际资源阶段分为全部归属直接阶段及剩余共同阶段，direct-all+common=full；直接阶段仅归属一次，只有剩余共同V按各卡alpha_target=实际目标驱动/独立全部受益驱动分配。H_row活动量按以下逐卡确切区间算法计算，不能按每个资源阶段重复；全部来源D、B_scope和归属驱动具有相同状态、期间、成员及待机、失败、闭店、非处理覆盖。支付计数分支：逐实际相同请求配置状态的原生来源V_count及独立已执行D_count，按V_count*实际目标已执行Count/D_count恢复一次；不再乘时间、core或共同归属份额。独立payment_capacity小时来源阶段与之互斥。卫生分支：逐实际使用事件，从直接归属资源及按其各自原生B/D恢复的设施共同阶段构造向量，共同阶段按同一时钟的实际使用人personh/全部使用人personh分配。活动量为未加权原始使用计数；按归属累加已构造事件向量，不能再除全部使用计数D或再乘personh份额。已执行失败或部分请求和使用仍保留，排除未来未耗预订。正来源缺少有效正原生或归属分母即不完整。直接归属量仅在证明后跳过相同归属层。所提出服务合同不代表已取得合格供应商。 原时钟确切区间边界、六个不同小时卡驱动、H_row方程及守恒的直接共同向量方程固定在native_services，按cp_services采集；不能留另一小时算法给后续建模。 |  |
| carrier_ownership | failed_inbound; delivery_service; waste_collection | 一个承运根对应一个不可变且已接受的原始运输instruction_ID，拥有实际起终点、内装物及全程尝试；子运输段和包裹只构造或核对根，不能重复根完整来源。三套阶段登记互不重叠：首次零售收货前的原始运入、零售收货至到门及拒收退运、零售后废物移动。国际或收货前运入不受美国本土到门子集的限制。固定采用体积及空间受限的共享运输：在每个实际装载或重新包装关口测量各归属包裹外占用L*W*H及车辆或隔间可用包络，单位m3，保留全部包裹和空置预留空间及根归属，只在记录的装卸或重包装事件间使用分段恒定归属。专用运输段先直接归属；其余已装载共同阶段V按实际归属占用m3/独立实测全部受益预留m3分配一次，包含空置预留份额。根向量累加按原生B/D恢复后的实际直接阶段与已分配共同阶段。实际载货原生t*km即实测毛吨数乘实际载货km、空车调位km、怠速h、场站和搬运均保留不同原生来源、单位和D，不能混为未定义的Item。卡活动量是实际唯一根计数；环境向量为已构造各根向量之和，不能再除全部根计数。未完成及执行前已耗资源保留在原指令或实际预留容量归属，即使尚无完成运输段。新包装或重包装包裹须有新实测几何和谱系，不能继承旧比例。 仅对原始运入I：完整根向量构造后，按独立实测原装载关口的原罐份额占用m3/根内全部原罐份额占用m3，将根内装物归属原罐；原运输箱开销仅随同一原用途映射一次。该子内装物层不同于车辆空间层。仅按该子份额恢复原F的I一次；N_I为各原生单根指令乘F子份额之和，即根等价Item(s)，原未加权根计数另保留QA。不能因一罐失败就计整个混合F/S/T/O根。原运入外箱制造在inbound_case分开；其运输阶段在I只归属一次，不能复制到箱来源。 现在固定非载货阶段承运归属，不能由已完成运输倒推。每个实际根在原已接受instruction_ID或所关联原consuming_reservation_ID、request_ID上第一次有证据的耗来源运输或容量预留阶段开始；即使在完成运输段前取消，该根也只计一次。仅预订未来容量而未耗资源的不算已执行根。在原始调度或容量接受时记录实际车辆隔间上的真实beneficiary_instruction_ID预留、实际预留槽L/W/H（m）及具名residual_capacity_owner_ID；全部互不重叠槽及独立测绘的空置未预留残余体积闭合实际可用包络。缺少预留不能用名义罐尺寸、以后完成装载、前次装载份额或营收代替。逐原生来源、配置、状态及期间，在调度授权、预留归属状态变更、起止、装卸重包装及来源端点切分实际阶段，保留不可变interval_ID和原授权映射。先直接归属专用物理阶段。对剩余共同空车调位区间，用匹配GPS或里程表端点的实际segment_km，原生B_i=segment_km，独立原生D_empty为全部来源同状态km。d_owner_i=实际归属预留slot_m3_i*segment_km，d_all_i在该同一空车时钟对全部原预留受益者及具名残余归属按相同单位求和。实际怠速待机区间B_i=(end_s-start_s)/3600 h，独立D_idle为全部来源同状态h，d_owner_i=归属预留slot_m3_i*B_i，分母为同一区间全部归属之和。执行前、没有完成运输段、场站和搬运的已耗共同容量采用其实际原车辆、隔间或搬运工位预留时钟、来源状态原生h的B_i及独立全部来源h分母D_capacity；驱动为归属预留slot_m3_i*B_i，同一时钟分母纳入全部实际原受益者及残余归属。即使从未装载或完成，也保留原指令预留归属；新状态或取消只切分区间，不能删去资源。各区间alpha_carrier_i=d_target_i/d_all_i；每项完整来源期间原生阶段分子先按实际B_i/D_native恢复一次，再仅对剩余共同阶段乘alpha_carrier_i。直接来源阶段只直接归属一次，不能乘alpha。已装载区间保留装载重包装实测占用空间规则及不同的实际载货原生t*km。把这些互不重叠区间来源贡献合成一个原根向量，不能再施加全部根计数D或第二个相同来源归属比。全部受益原生D须覆盖相同来源、配置、状态、期间及实际原时钟，包含失败、怠速、空车及残余消耗；正来源缺预留、时钟、几何或有效正原生归属分母即不完整。未知残余归属保留并阻止完整，不能重新分摊给已执行根。 |  |
| fate | retail_waste; waste_collection; waste_treatment; waste_partial | 废物保管与原始W/I责任分账。实际混合非危险固体废物载体内装实测未开封报废罐及实际干燥履约包装，组成和状态须为接收方可接受；完整内装物只计一次，不能另外把所含鸡肉或金属重复为排放。D为实际发运状态整份废物内装kg，C为实际退回废物内装kg，R为接收方独立接收废物内装kg，U为最终完全处理且匹配唯一原始处理前废物内装份额的kg。每个内装质量包含完整原罐包装及实际所含丢弃物，排除独立实测可重复场地箱或运输容器皮重。实际退回内装物及另行退回可重复容器皮重分别独立称量；内装保管公式仅纳入内装C。可重复容器另行维护实物移动及全寿命来源历史。不得假定D=R=U，不能仅凭接收判完成，不能自动给回收抵扣或再计制造。退回子集以原portion_ID及当前状态独立称量；归属按独立实测的同状态归属份额，不能假定原质量比例未变。载体皮重及内衬制造、退回和终端去向按实际全寿命物主登记计一次，与内装物分开；实际载体退运服务记入收集根。预测持有期末量=open+generated+physical_returns+independently_measured_same_retained_portion_state_change-dispatched-confirmed_missing；residual=observed_close-predicted_close。正残差是未解释盈余，负残差是未解释亏缺；均不能虚构转移、排放或物种。原始密封罐来源账保持原计数和状态基准，当前湿废物kg不能替代它。 |  |
| treatment | waste_treatment; waste_partial | 完全处理产品服务独立于废物发运：某期间可以D=0而历史库存产生U>0。采用实际完整最终处理原生来源V_complete及独立的全部来源已完全处理的处理前kg分母D_complete；按匹配来源、状态、份额归属恢复V_complete*U_target/D_complete，不能用接收R或去向比例替代。截点时尚未被完整完成来源覆盖的所有已耗阶段保留在waste_partial：固定物理隔离、单一份额专用的处理间或线时钟，实测起终秒数、实际非处理、中断、接收前及部分准备阶段、计量资源及原始归属。不采用通用质量时间积分，也不接受未知共享处理线。原始原生V_partial及独立全部来源专用工位h分母D_partial用于先用独立实测全来源所采用同状态工位h B_partial恢复完整所采用V_partial_scope=V_partial*B_partial/D_partial，再归属目标H_partial，即使U=0也保留正资源。阶段登记使收集、准备等待、处理及下游终端各计一次。完成后若完整来源包含原先部分阶段，必须跨原归属、池和旧Q替换旧阶段来源或向量，并退去旧部分贡献；不能两者相加或删去已耗历史。仅修正V不改变D；D只能凭独立计量修正证据改变。必须具有准确原生范围及阶段包含证明。 先独立证明各完整来源资源的direct-all+common=full；目标已直接资源只求和一次，仅剩余共用来源乘同状态实测目标U/all_U，all_U为独立全部归属完工kg。部分专用时钟分支同样先归入已直接目标资源，再仅以同来源H_target/all_H分配剩余共用资源；不再次对完整或直接向量应用份额。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | retail | service_output | 不可变原始事件及来源记录 | service_ID; order_ID; purchase_UTC; accepted_UTC; can_ID; lot; SKU; label_revision; pack_count; consumer_purpose; door_receipt; claim_ID; authorization; amount; refund_type; movement_ID; final_state; pool_ID; version; Q; binding_contract_version; terms_origin_event; terms_origin_UTC; notice_return_deadline; authorized_case_decision | 订单保管责任人导出不可变的网站、支付、库存和承运原事件及实际顾客用途证据。把六个can_ID逐一对到门收货、验收及有责任签署的最终事件状态。分别采集取消、拒收、部分退货替换、不移动的解除及纯财务调整；保留原购买时钟和实际条款。逐事件及期末复核，未决历史保持开放。 汇总：独立按不同最终有效service_ID统计Q；数量分母为每参考流。不能用营收或发货数代替。修订替换旧分子、Q及其后代。 按各实际合同采集binding_contract_version、terms_origin_event、terms_origin_UTC、notice_return_deadline及authorized_case_decision；purchase_UTC仅为实际交易时间，不能自动替代另一合同声明的起点。 | 事件计数（Count）; Item(s); UTC; 实际币种 | 每个事件 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 原事件ID、不可变ledger_ID/record_ID、收货证据、条款版本、签署对账；网页不是交易。 |
| cp_originals | retail | failed_cans | 不可变原始事件及来源记录 | can_ID; original_supplier; receipt_ID; source_ID; source_version; stage_ID; W_source; D_W; B_W_can; original_count; original_state; S; F; T; O; owner_ID; pool_ID; version; missing_evidence; source_native_property; source_native_unit; source_stage_gate; raw_resource_record_ID; configuration_g; manufacturer_site_region; species_material_identity; actual_recipe; processing_preservation_route; lot_release_basis; nominal_fill_unit; measured_net_kg; measured_gross_kg; container_metal_coating_closure_BOM; original_supplier_source_version; storage_release; acceptance_specification; actual_organic_release; no_added_salt_recipe_evidence; upstream_raw_chicken_state | 实际收货时不拆罐，为每个密封完整罐及原状态作标识；保留供应商发运来源关口、来源罐或原生单位定义、完整期间原始W_source、全部相同SKU状态完整罐的独立原生计数D_W及逐原罐独立核实B_W_can=1 Item(s)。原供应数量来源与原运入分开。每一实物和财务转移跟踪为互斥S/F/T/O。只凭实际签署证据报废或确认损失；损失按原计数，不能用当前湿质量。 每个can_ID保留一个来源关联记录；在original_source的F选择之前分别采集B_W_can及全部来源D_W，保留原制造商计数成员及修订。 汇总：N_F为F所选择的唯一原can_ID数；V_W_can=W_source*B_W_can/D_W，W_F为所选V_W_can仅累加一次，不能再乘F份额；W_F不含I。每参考流将W_F及其自身N_F各只除Q一次。 每个g须独立采集鸡种及实际养殖有机依据、完整无添加盐配方、烘烤热保存放行、批次标签、罐BOM和匹配净/毛装量校准称量及单位；上游鲜/冻路线由实际来源证据分别记录，不能由成罐或案例默认。 | Item(s); 来源原生单位; 原始状态计数（Count） | 每次收货及每次状态转移 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 供应商完整罐头来源、BOM及独立分母成员；全部原罐状态闭合及来源归属历史。 |
| cp_consumables | retail | inbound_case; outbound_carton; kraft_fill; packing_tape; shipping_label | 不可变原始事件及来源记录 | material_ID; receipt_ID; original_piece_ID; original_source_gate; original_packing_gate_case_kg; retail_receiving_current_kg_QA; BOM; composition; original_receiving_kg; received_count; first_use_ID; unused_ID; preuse_loss_ID; current_kg_QA; core_wrapper_ID; owner_ID; stage_ID; V_source; D_source; B_source; version; source_native_property; source_native_unit; source_stage_gate; raw_resource_record_ID | 包装耗材责任人在收货时用经校准的同仪器秤称完整原件或原卷，冻结原收货kg及ID。仅对inbound_case，凭供应方证据冻结独立称量的原商品包装关口完整箱kg及ID；original_receiving_kg指该来源关口，首次零售收货kg另作当前状态QA，受潮或状态变化后不能替代来源质量。首次开卷时完整原卷按原收货状态整卷kg进入首次使用G，含芯包覆物；立即把实际放出长度和实测留存残余归属原物主。部分耗用不能推迟已耗来源资源。非卷纸箱按整件首次使用或使用前损失。独立原始总可用长度与实际放出、废损和剩余长度必须闭合；残余保持明确库存物主，以后重归属替换旧历史。共同整卷按全部原作业实际实测使用长度分配，含废料及残余；原芯和包覆物仅随同一原用途映射计一次。来源G和m0均采用原收货状态kg，不能用湿取出质量。记录实际芯、包覆物及载体去向。采集标签和胶带实际配方BOM，不符则路线不完整。 汇总：每个唯一原件m0按原状态在首次使用、使用前损失、现存库存之间赋予互斥份额G，sum G=m0；M_row为归属G之和。原关口来源V*B/D仅恢复一次；当前实物库存另作QA。共享卷归属份额采用实际各归属放卷长度/含残余的全部原卷长度，不能排除未知后重归一。每参考流=M_row/Q。 | kg; m; Item(s); 来源原生单位 | 每次收货、使用及损失事件 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 校准读数及不确定性、原称量记录、库存使用谱系、实测残余长度、实际包装材证明及来源阶段包含证据。 |
| cp_assets | retail | building; shelving; bench; computer; router; scanner; printer; scale; trolley; tape_dispenser; security; fire_alarm; waste_bin | 不可变原始事件及来源记录 | asset_ID; row_ID; original_source_ID; V_source; B_source; D_source; BOM; component_exclusions; installed_UTC; interval_ID; start_s; end_s; same_i_share; actual_area_i; shelf_level_ID; L_a; life_unit; repair_ID; terminal_ID; all_owner_history; old_Q; version; e_owner_after_repair; L_after_repair; e_owner_lifetime; E_all_lifetime; reserved_worktop_m2; router_port_ID; router_config_version; port_egress_capacity_bps; owner_reserved_egress_bps; residual_capacity_owner_ID; reservation_effective_UTC; served_floor_m2; reserved_bin_m3; source_native_property; source_native_unit; source_stage_gate; raw_resource_record_ID | 资产责任人逐层测绘实际净地板和层面多边形及实际配置；测原安装、退役及每个预留区间，含空闲、失败、共享归属。预期总暴露L须独立来自实际服务记录、设计或维护证据，不能虚构质量或寿命。采集真实完整原生BOM、制造安装及来源D、修理换件运输、终端载体来源、全部历史归属时钟和最终实际E。本地秤、计时及计量具备具名能源和原生来源归属，参考资产不能免费。 每个路由器配置预留区间采集逐已安装端口的原配置出口bit/s、各归属预留bit/s、明确空闲残余归属及生效UTC；按asset_history独立核对完整端口归属账，不能用观测流量代替容量。 汇总：逐实例执行asset_history。A_row=sum_a f_a；环境分子为sum_a f_a*V_a及不重叠实际修理终端责任；每参考流只归一一次。每次来源或寿命变化替换全部旧归属、版本及Q记录。 | Item(s); s; h; m2; m2*h; 来源原生单位; bit/s | 安装时、每个区间以及每次变更时 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 原图纸BOM、来源原生分母、时钟闭合、校准来源能源证明、完整累计e/f及预期最终寿命历史。 |
| cp_meters | retail | electricity; potable_water | 不可变原始事件及来源记录 | meter_ID; segment_ID; source_meter_ID; start_UTC; end_UTC; opening; closing; reset_endpoint; replacement_endpoint; signed_true_minus_indicated; included_submeter_ID; direct_owner; common_owner; all_floor_area_h; water_density; temperature; calibration_ID; source_ID; D_source; B_source; V_source; source_native_property; source_native_unit; source_stage_gate; raw_resource_record_ID | 计量责任人在完整场地期间含闭店待机，读取同仪器无重置分段及实测重置、换表端点。各示值分段仅加一次真实值减示值的有符号修正；不能跨表相减或再加重置修正。父表仅扣证实已含的子表一次，独立不重叠表不能相扣。分别证明供应商已含分段。先直接归属，再对剩余共同量按实测净地板面积*h归属。水质量采用独立实测输入体积及实际适用的实测密度和温度，不能默认1kg/L；输入水已不含内部回用。全部计量校准能源和参考资源属于metrology_service或明确已含来源。 汇总：E_MJ=3.6*已作有符号修正的归属kWh之和；3.6仅为单位换算。M_water为归属输入体积*density之和，不再扣回用。保留原来源及表量；每参考流将E_MJ或M_water只除Q一次。 | kWh; MJ; m3; kg; kg/m3; temperature; s; h; m2*h | 期间起终点、每次重置以及每次变更时 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 校准真实值和示值端点、无重置分段记录、面积时间归属映射、实际水状态测定、已含表及来源登记。 |
| cp_services | retail | hvac_service; platform_service; payment_processing; payment_capacity; admin_service; cleaning_service; sanitary_service; metrology_service | 不可变原始事件及来源记录 | contract_ID; source_ID; source_version; stage_ID; configuration; state; period; native_unit; D_s; V_s; B_scope; original_event_ID; request_start_s; request_end_s; reservation_start_s; reservation_end_s; actual_accessor_person_ID; original_shift_ID; owner_ID; all_owner_driver; direct_stage_resources; common_stage_resources; metrology_energy_state; partial_status; V_count; D_count; actual_target_executed_Count; accessor_start_s; accessor_end_s; all_accessor_personh; event_vector_ID; source_native_property; source_native_unit; source_stage_gate; raw_resource_record_ID; clock_object_ID; clock_state_ID; interval_ID; interval_start_s; interval_end_s; hvac_owner_conditioned_m3; hvac_all_conditioned_m3; platform_owner_reserved_cores; platform_all_reserved_cores; pay_owner_reserved_instance_equivalents; pay_all_reserved_instance_equivalents; admin_owner_reserved_person_fraction; admin_all_reserved_person_fraction; cleaning_owner_reserved_floor_m2; cleaning_all_reserved_floor_m2; metrology_owner_reserved_reference_devices; metrology_all_reserved_reference_devices; residual_capacity_owner_ID; scope_direct_resource_record_ID; scope_common_resource_record_ID; service_clock_record_ID; clock_record_version | 具名供应商或来源责任人取得实际完整来源分子V_s以及独立原生D_s，包含完整成员、配置、状态、时间、物理阶段资源、校准方法和全部归属账。固定采用卡中范围及驱动，来源层direct-all+common=full。读取实际原执行及预留秒数或小时、独立请求使用ID、实例vCPU/core预留、区域体积、清洁班组、人员及参考设备时钟。卫生事件匹配实际使用人，只有实际员工才匹配其自己的原班次。采集部分、失败、未执行已耗资源及分包包含情况、实际能源资产运输污水来源；不能使用黑箱费用因子。现场共享视图对同一实物事件引用同一不可变ledger_ID/record_ID；不同来源或接收记录保留独立出处。 每个实际clock_object_ID保留原生来源、状态、配置、期间成员及native_services固定的各边界端点。独立采集原所采用B_scope和全部来源D_s、每张卡的归属及全部受益驱动字段、残余归属、直接共同物理阶段来源记录；原区间时长独立闭合到B_scope。H_row仅由该固定逐卡算法导出，不能另行猜测或按每个资源重复。 汇总：小时原始完整来源V_s/D_s用独立实测所采用B_scope恢复后，按service_native把直接及剩余共同阶段各归属一次；H_row由所记录原时钟和卡固定驱动导出。支付已执行原始V_count/D_count仅用独立计数actual_target_executed_Count一次。卫生使用向量逐实际事件从直接资源及按各自原生B/D恢复的共同阶段和实际使用人personh份额构造；原Count活动不加权，事件向量不能再施加全部使用计数D。数量和环境分子各只除Q一次，空闲、失败、闭店及非处理归属保持明确。 小时卡H_row及共同V使用完全相同原区间来源期间，并按service_native独立闭合B_scope=sum B_i；直接V不能再次乘归属份额。 | h; s; 事件计数（Count）; Item(s); core*h; m3*h; person*h; device*h; m2*h; 来源原生单位 | 每个事件、区间及来源期间 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 真实来源合同范围、全部阶段及归属闭合、原始原生D成员、完整V资源能源、供应商校准来源文件及独立修正版本。 |
| cp_carriers | retail | failed_inbound; delivery_service; waste_collection | 不可变原始事件及来源记录 | root_instruction_ID; root_stage_registry; leg_ID; parcel_ID; original_can_ID; original_portion_ID; actual_owner; source_ID; version; native_V; native_D; native_B; load_gate; repack_ID; measured_L; measured_W; measured_H; reserved_empty_m3; all_beneficiary_m3; gross_kg; actual_km; start_s; end_s; state; completed; consumed_preexecution; original_loading_can_portion_m3; all_original_can_portion_m3; raw_root_count; F_root_equivalent; source_native_property; source_native_unit; source_stage_gate; raw_resource_record_ID; reservation_record_ID; interval_ID; dispatch_authorization_ID; original_request_ID; consuming_reservation_ID; beneficiary_instruction_ID; stage_state_ID; slot_L_m; slot_W_m; slot_H_m; residual_capacity_owner_ID; residual_reserved_m3; segment_km; segment_h; source_period_start_s; source_period_end_s; native_D_membership | 承运或来源责任人记录原根、实际子实物运输段及包裹重包装、实测装载关口几何和车辆可用包络及每次装卸、全部归属空预留及经校准仪器实测毛质量。对载货t*km、空车km、怠速h、场站搬运温控阶段和资产维护去向，分别取得实际完整阶段V、独立实测原生D及实际B。按carrier_ownership从专用直接及剩余共同阶段构造一个根向量。采集取消、等待、失败部分和未完成运输段消耗、到门证据及实际退运；广告承运商、费用或典型时长不能证明实际模式活动。 还须采集完成运输段之前的原耗用预留请求ID和调度授权、每辆实际车辆隔间的实测槽几何及残余归属，以及全部状态归属预留来源端点。记录实际同状态空车区间km、怠速容量区间h及具备全部成员的独立实测原生D。专用共同及载货、空车、怠速、执行前归属算法固定在carrier_ownership；取消或未完成指令保留原记录，不能用后来的装载份额倒推。 汇总：N_delivery及N_collection在各不重叠阶段登记中独立计不同合格原根。N_I按carrier_ownership及独立原装载内装份额计算原F根等价之和；原根计数保留QA。已构造根V按原归属仅累加一次，不能按每子段复制完整根V或再除全部根计数。failed_inbound来源归属随根内原F份额，同时保留所有原非F归属；不能自动等于目标计数。 根计数起于首次实际耗来源原指令预留事件；按carrier_ownership固定的装载、空车、怠速、执行前及搬运原生区间归属构造V_roots一次。 | 根指令计数（Count）; Item(s); m; m3; kg; t*km; km; s; h; 来源原生单位 | 每个原根和阶段，以及每次装载、卸载及重包装 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 原指令及来源证据、独立实际几何时钟装载记录、全部根子段来源版本、温控状态及完整阶段归属。 |
| cp_fates | retail | retail_waste; waste_treatment; waste_partial | 不可变原始事件及来源记录 | carrier_ID; tare_ID; portion_ID; original_can_ID; component_state; original_owner; generated_kg; open_kg; observed_close_kg; dispatch_D; returned_C; intake_R; completed_U; measured_state_change; confirmed_missing; actual_receiver; stage_ID; completed_status; bay_ID; start_s; end_s; H_partial; V_complete; D_complete; V_partial; D_partial; version; old_Q; waste_content_basis; independent_reusable_tare_kg; returned_reusable_tare_kg; source_native_property; source_native_unit; source_stage_gate; raw_resource_record_ID; B_complete; B_partial; all_U; all_H; V_complete_direct_all; V_complete_direct_target; V_complete_common; V_partial_direct_all; V_partial_direct_target; V_partial_common | 废物及来源责任人以经校准的匹配状态实测独立称量期初、生成、发运、实际退回子集、接收方接收及观测期末量，保留唯一原份额和来源ID。接收方证明实际最终完成份额U及独立全部来源已完成分母D_complete；接收不是完成。核对实际混合固体组成、污染、介质和密封容纳；泄漏或状态不明则不完整。实际部分资源采用物理隔离单份额专用工位时钟，包含全部起止、中断和预留事件及独立原生工位来源分母；缺口或未知共享处理线不通过。保留载体皮重和内衬来源、归属历史及实际终端去向，与内装物分开；不能由残差虚构释放。 D/C/R/U均指排除独立实测可重复容器皮重的废物内装物；密封罐整份内装包含罐体。可重复容器移动及终端来源另账，不能加入废物内装库存。 汇总：分别计算废物输出D/Q、已完成产品处理U/Q及未完成产品处理H_partial/Q；按treatment恢复完整及部分原生向量。实物保管闭合采用fate公式及独立观测期末。以后完成替换原已含阶段贡献，重算原归属、池及旧Q，不能删除历史资源。 | kg; s; h; 来源原生单位 kg/h; state/medium | 每次实物及处理事件，以及期末 | 完整实际原始时钟，包含失败、待机、闭店及历史替换 | 实际同一retail过程全部相关场地、供应商及接收方 | 每参考流 | 独立秤及接收方记录、匹配退回份额称量、实际最终处理及来源原生计量、专用时钟闭合及有符号版本替换。 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize | 所有清单行 | 每个非参考卡q_row = X_row / Q；X_row是按该卡指定来源及归属规则得到的卡单位下实际采集或计算归属总量；Q为独立采集的最终有效六罐服务数。仅除一次。Q=0仍保留原活动及环境分子，但无法归一且不完整。参考输出固定1，不是采集的中间量。 | X_row; Q; cp_orders | q_row |  |
| original_source | failed_cans; failed_inbound | W仅采用逐原罐这一种记录层级。对每个唯一can_ID，W_source为供应商发运关口之前完整制造商来源期间向量，D_W独立采集相同完整密封罐、SKU、配置、状态及关口的全部来源计数，B_W_can为独立核实的该原始完整罐原生量1 Item(s)。V_W_can=W_source*B_W_can/D_W。F仅选择唯一原can_ID集合：N_F为不同F can_ID数，W_F为F集合中各V_W_can之和；绝不能再对V_W_can或W_F乘F份额或计数，也不能除F数。来源D_W不能取目标F数。原罐重分类替换其原归属、池及旧Q上的旧贡献。W和I仍是不同来源：I先构造一个完整原运入根向量，再按carrier_ownership将独立实测的原F子内装份额仅施加一次。N_I为其根等价活动；不能把W_F+I_F复制到任一卡。 | W_source; D_W; B_W_can; can_ID; F; cp_originals; cp_carriers | V_W_can; W_F; I_F; N_F; N_I |  |
| consumable_origin | inbound_case; outbound_carton; kraft_fill; packing_tape; shipping_label | 执行cp_consumables整原件收货状态来源守恒及完整共享卷实测全部归属长度分配。芯包覆物制造运入及本地物理去向各保留一次；目标来源量为原状态G，当前湿kg仅作QA。 | cp_consumables | M_case; M_carton; M_fill; M_tape; M_label |  |
| asset_calc | building; shelving; bench; computer; router; scanner; printer; scale; trolley; tape_dispenser; security; fire_alarm; waste_bin | 按asset_history及cp_assets逐实际资产执行。A_row=sum_a f_a*1；V_row=sum_a f_a*V_a及另行守恒的实际修理终端阶段。每参考流活动量A_row/Q，环境分子V_row/Q；expectedL或V变化替换完整历史。 路由器仅采用asset_history固定的配置出口bit/s原端口算法，其确切原字段按cp_assets采集。 | cp_assets; router_port_ID; router_config_version; port_egress_capacity_bps; owner_reserved_egress_bps; residual_capacity_owner_ID; reservation_effective_UTC | A_row; V_row |  |
| meter_calc | electricity; potable_water | 对原始修正分段总量、直接归属和剩余共同地板面积小时份额执行cp_meters一次；E_MJ=3.6*owned_kWh；M_water=owned_import_volume*measured_density。父表只扣已含子表一次，不能扣回用或把水残差当排放。 | cp_meters | E_MJ; M_water |  |
| native_services | hvac_service; platform_service; payment_processing; payment_capacity; admin_service; cleaning_service; sanitary_service; metrology_service | 执行service_native及cp_services三种固定分支：小时完整来源期间原生V_s/D_s先用独立B_scope恢复再作一次直接共同归属；支付相同请求配置状态原始V_count*actual_target_executed_Count/D_count仅一次；卫生已构造逐使用向量按归属累加，不能再除Count-D或乘personh。H_row或原已执行使用Count活动及环境向量各只除Q一次。 对每张小时卡的每个来源、配置、状态及实际clock_object_ID，在每个来源期间端点、状态配置变化、预留归属变化、实际起止和失败中断事件切分所采用原时钟。区间互不重叠并闭合独立实测所采用B_scope；B_i=(interval_end_s-interval_start_s)/3600 h，sum_i B_i=B_scope。不能在各区间重复整个外时长。同一区间的d_target_i和d_all_i采用相同的逐卡驱动及实际全部受益成员，包含具名空闲、空置和未预留残余归属：hvac_service采用该区域独立测绘的预留温控m3*B_i；platform_service采用该实例实际配置的预留vCPU-core数*B_i；payment_capacity采用实际合同预留网关实例等价数*B_i；admin_service采用每个原支持人员时钟的实际预留人员份额*B_i；cleaning_service采用实测预留受益净地板m2*B_i，调动、运输、等待和失败作业仍沿用原清洁作业预留；metrology_service采用原技术员及参考装置部署范围内实际预留物理参考设备数*B_i。原生D_s、所采用B_scope及区间归属必须具有完全相同来源、状态、期间及成员范围。alpha_i=d_target_i/d_all_i；H_row=sum_i B_i*alpha_i，再仅对该卡自身不同的实际物理时钟求和。全部归属H闭合到B_scope；正耗用时钟缺少有效正d_all_i即不完整，不能删除或按流量重新归一。完整V_scope=V_s*B_scope/D_s先恢复一次，再独立证明其物理来源阶段划分V_scope=sum_owner V_direct_scope_owner+V_common_scope。V_direct_scope_target仅直接归属一次，不能乘alpha。对同一固定原生小时来源状态，只有剩余共同来源按sum_i[V_common_scope*(B_i/B_scope)*alpha_i]归属；V_target=V_direct_scope_target加该共同和。B_i/B_scope只把原生来源小时分到原区间，alpha_i是唯一归属层。已直接或已归属向量不能再乘alpha或H_row/D_s，也不能按每个资源阶段重复H_row。不同实际状态、配置或来源期间须采用各自独立原生V_s/D_s及原区间，不能留给建模者另选方法。 H_row对每个当前唯一service_clock_record_ID只计一次，并关联实际clock_object_ID、状态、区间及clock_record_version。多个资源阶段或来源视图关联同一物理区间构造V_target，不能新增服务小时。不同实际区域、实例、班组、人员或部署保留各自时钟ID。来源时钟修正替换旧记录及旧Q后代，不能再叠加同一时钟。 | V_s; D_s; B_scope; clock_object_ID; clock_state_ID; interval_start_s; interval_end_s; hvac_owner_conditioned_m3; hvac_all_conditioned_m3; platform_owner_reserved_cores; platform_all_reserved_cores; pay_owner_reserved_instance_equivalents; pay_all_reserved_instance_equivalents; admin_owner_reserved_person_fraction; admin_all_reserved_person_fraction; cleaning_owner_reserved_floor_m2; cleaning_all_reserved_floor_m2; metrology_owner_reserved_reference_devices; metrology_all_reserved_reference_devices; scope_direct_resource_record_ID; scope_common_resource_record_ID; V_count; D_count; actual_target_executed_Count; cp_services; service_clock_record_ID; clock_record_version | H_hvac; H_platform; N_payment; H_payidle; H_admin; H_clean; N_sanitary; H_metrology |  |
| carrier_calc | failed_inbound; delivery_service; waste_collection | 执行carrier_ownership：按分别恢复的来源原生实际载货t*km、空车km、怠速h、搬运及场站状态及直接共享体积分配，为每根只构造一次向量。配送收集活动计数为不同原根之和，N_I为原装载内装层的原F根等价份额之和，原Count另保留，环境分子为已构造根向量之和；不能再按全部根计数归一。 空车km、怠速h及执行前、无完成运输段、搬运h采用carrier_ownership固定的原预留及同状态全部受益区间算法。每项共同来源先用其自身原生B_i/D_native，再乘一个alpha_carrier_i；直接来源阶段不能乘alpha。根起于首次实际耗用指令预留事件，并保留取消历史。 carrier_ownership中的D_empty、D_idle及D_capacity分别指对应实际状态的native_D；区间B_i为由实际segment_km或实测h得到的native_B；slot_m3_owner_i为该原归属互不重叠slot_L_m*slot_W_m*slot_H_m之和，加其独立实测已归属residual_reserved_m3（若实际存在）。这些别名保持相同来源、状态、期间及全部受益成员。 | root_instruction_ID; reservation_record_ID; interval_ID; dispatch_authorization_ID; original_request_ID; consuming_reservation_ID; beneficiary_instruction_ID; stage_state_ID; slot_L_m; slot_W_m; slot_H_m; residual_capacity_owner_ID; residual_reserved_m3; segment_km; segment_h; source_period_start_s; source_period_end_s; native_V; native_D; native_B; native_D_membership; cp_carriers | N_I; N_delivery; N_collection; V_roots |  |
| waste_calc | retail_waste; waste_treatment; waste_partial | 按fate及treatment使用独立采集D、C、R、U、H_partial和完整原生V_complete/D_complete及V_partial/D_partial；不能假定变量相同。Q=0不能删去实际收集、接收、部分或完成资源。替换部分及完成阶段均传播有符号历史，包含旧Q。 | cp_fates; cp_carriers | D; U; H_partial; V_treatment |  |
| activity_aliases | 所有清单行 | M_case=归属原包装关口完整箱G kg；M_carton=归属原收货完整发运箱G kg；M_fill、M_tape及M_label各为其各自完整原卷收货状态G kg乘原始全部归属实测长度份额，含各自原芯包覆物底纸，不能把同一个kg复制给不同材料。H_hvac、H_platform、H_payidle、H_admin、H_clean及H_metrology各指其自身小时分支、来源和状态下实际目标归属原生h，包含实际预留空闲及非处理；每个来源时钟只记一次数量，不能按资源阶段重复。N_payment为支付计数分支的实际目标已执行原请求Count之和；N_sanitary为卫生已构造事件分支的实际目标原使用Count之和。N_delivery及N_collection分别为各登记中唯一实际原始指令数。N_I为各原运入原生单根1乘实测原F子内装份额之和；N_F为实际唯一最终F整罐数。U为实际匹配完成的原始处理前废物内装kg之和，D为实际发运废物内装kg之和，H_partial为实际目标专用部分处理stationh之和。V_roots、V_treatment及W_F/I_F是环境分子，不能当作物理交换数量。A_building=对映射至building的实际asset_ID求sum f_a*1；A_shelving=对映射至shelving的实际asset_ID求sum f_a*1；A_bench=对映射至bench的实际asset_ID求sum f_a*1；A_computer=对映射至computer的实际asset_ID求sum f_a*1；A_router=对映射至router的实际asset_ID求sum f_a*1；A_scanner=对映射至scanner的实际asset_ID求sum f_a*1；A_printer=对映射至printer的实际asset_ID求sum f_a*1；A_scale=对映射至scale的实际asset_ID求sum f_a*1；A_trolley=对映射至trolley的实际asset_ID求sum f_a*1；A_tape_dispenser=对映射至tape_dispenser的实际asset_ID求sum f_a*1；A_security=对映射至security的实际asset_ID求sum f_a*1；A_fire_alarm=对映射至fire_alarm的实际asset_ID求sum f_a*1；A_waste_bin=对映射至waste_bin的实际asset_ID求sum f_a*1。每卡将自身符号仅除Q一次，不能采用代表资产或跨材料来源替换分母。 六个H_*小时卡符号采用native_services中各卡具体区间算法H_row=sum_i B_i*alpha_i；W_F仅为所选逐原罐V_W_can之和，F选择不能成为第二数值份额。 | cp_orders; cp_originals; cp_consumables; cp_assets; cp_meters; cp_services; cp_carriers; cp_fates | N_F; N_I; M_case; M_carton; M_fill; M_tape; M_label; E_MJ; M_water; A_building; A_shelving; A_bench; A_computer; A_router; A_scanner; A_printer; A_scale; A_trolley; A_tape_dispenser; A_security; H_hvac; H_platform; N_payment; H_payidle; H_admin; H_clean; N_sanitary; H_metrology; N_delivery; N_collection; U; H_partial; A_fire_alarm; A_waste_bin; D |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| traceable_metrology | 所有清单行 | 原字段、公式Inputs、卡单位和原生来源分母一致；实际仪器校准、能源、时钟误差、不确定性及缺口有责任与证据。情境记录不等于连续合规；没有采样率、滞后、空间代表性、误差界及实际限值的独立资格，不得推断未观察连续符合。 | 实际原始读数、校准能源和来源登记、签署QA及不确定性 |
| source_field_units | 所有清单行 | 由raw_resource_record_ID关联的原始来源资源行须有实际source_ID、版本、stage_ID、实物对象或物种、状态介质、方向及Product/Waste/Elementary类型、属性单位、原数量、时钟覆盖、计量校准能源和归属；V由这些记录构造，不能采用金额因子。独立声明实际source_native_property及unit和相同B/D成员关口。协议字段单位：原罐数、收货数及原已执行请求、使用、根计数为Item(s)；各原始、收货、当前、状态变化、D/C/R/U及皮重质量在各自分开的状态关口下用kg；放出剩余卷长度及measured_L/W/H用m；包裹箱区域体积用m3，净地板层面台面用m2；start_s、end_s及duration为s并有实际同步UTC，部署预留H为s/3600 h；same_i_share和alpha无量纲；预留vCPU-core乘时长为core*h；人员和设备时间为person*h及device*h。表的期初、期末及修正值采用该meter_ID同一仪器的kWh或m3单位，water_density为在记录degC下实测kg/m3。各数值原生D/B采用独立声明的实际原生单位，每个V资源分量保留自身真实物理单位。身份、单位、状态或校准未知即不完整。上述字段映射不能向全部清单卡强加一个属性或单位。 路由器port_egress_capacity_bps及owner_reserved_egress_bps按已安装端口及区间采用实际配置出口bit/s，不能用流量单位替代。各小时驱动具有明确命名的原始归属及全部受益字段和原时钟；承运槽尺寸用m、体积用m3、segment_km用km、segment_h用h，均对应相同状态来源期间。 | 实际原资源行及逐字段属性单位关口核对 |
| history_not_zero | 所有清单行 | 所有实际必要资源在缺失时为不完整；零需实际全期间不存在证明。晚退、修正Q、来源、预期或实际寿命以及最终处理替换全部旧归属和旧Q。不得编造数值限值、默认参数或UUID以消除advisory。 | 原始全历史、签名替换链、来源及计量对账 |

## 9. 校验规则

| rule_id | 适用对象 | Rule | source_ids |
| --- | --- | --- | --- |
| identity_gate | 所有清单行 | 完整数据包前须以官方直接记录及哈希核对证据，将每个未绑定卡解析为其实际具体流、类型、属性、单位、状态及介质。物品数量支持不是流UUID。交流电身份不能证明电压、供应方、组合或地域。来源文件标识不是流标识。候选缺UUID保持披露的完成缺口，不能伪造身份。 |  |
| complete_gate | 所有清单行 | 要求全部卡数量协议、Q及原始谱系、S/F/T/O原件闭合、W/I分离、实际D及V、全部归属直接共同闭合、资产寿命历史、实际载体几何和根记录、独立D/R/U去向及部分资源。活动、来源、身份、校准、分母或处理证据缺失即不完整，不能记零。条款标签冲突按实际地区、批次、版本及获授权处置审核。 |  |
| bilingual_gate | 所有清单行 | 中英文必须保留每张卡名称、角色、类型、单位、数量、基准、来源协议Inputs、范围、否定条件义务及历史替换。解析两语并检查完整单元格、身份、边界概化、发布画像及来源，不能仅比规则数或指纹。结构及有限检查不能证明科学审核、现场符合、已获供应商或发布。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量网上到门零售服务候选前景数据包 |
| downstream_use | 以一项最终有效完整六罐服务为单位，另行取得商品上游数据后接入产品系统 |
| allowed_use | 仅在scope及完成门槛满足后的具体六罐路线 |
| excluded_use | 全肉类分类叶类、鲜冻肉、class_scope之外配置或混SKU六罐订单、批发、自提或罐头完整生命周期的替代 |
| required_metadata | 实际SKU批次标签合同、原事件及来源版本、S/F/T/O、Q、V及D、全部归属、资产寿命、实物去向和未决身份 |
| required_quality_disclosure | 实际数据覆盖、不确定性和缺口；成功商品W/I排除；供应商及现场、身份和科学审查尚待证据，不由结构检查代替 |
| update_trigger | 实际产品标签条款、晚事件、来源D或V、归属、仪器、寿命或最终处理变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-mail | official_guidance | United Nations Statistics Division, CPC3.0第623组, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 新货远程订购并送达顾客门口的父级边界 |
| un-cpc-meat | official_guidance | United Nations Statistics Division, CPC3.0第62323子类, https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62323 | 第211组肉及肉制品分类范围；不赋予整个分类叶类方法覆盖 |
| wildplanet-chicken | official_guidance | Wild Planet Foods, Premium Organic Roasted Chicken Breast with Rib Meat No Salt Added, https://wildplanetfoods.com/products/low-sodium-canned-chicken | 具体罐头、原料配方、名义5oz、六罐一次性网上选择及配送条款；不是实测数量或LCI |
| wildplanet-returns | official_guidance | Wild Planet Foods, Shipping and Returns, https://wildplanetfoods.com/pages/shipping-and-returns | 原购买日起的实际退货条款、正价和折后订单限制、受损联系及退运费处理；实际适用版本须冻结 |
| wildplanet-faq | official_guidance | Wild Planet Foods, FAQs, https://wildplanetfoods.com/pages/faqs | 常温耐储及鸡肉上游原料可能鲜或冻的语境；含糊高温时长不作为连续验收限值 |
