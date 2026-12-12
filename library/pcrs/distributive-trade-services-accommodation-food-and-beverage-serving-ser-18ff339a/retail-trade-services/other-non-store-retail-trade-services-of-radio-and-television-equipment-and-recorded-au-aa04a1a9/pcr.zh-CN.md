---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-au-aa04a1a9
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的市场摊位全新预录压制黑胶唱片套装零售

## 1. 范围与适用性

可复用类别方法；全部强制交接点、方法和完成要求投影如下。公开案例证明真实路线适用性，不提供前景默认数量。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-au-aa04a1a9 |
| classification_refs | CPC 3.0 62442; narrower |
| covered_products | 在有人值守的市场摊位向最终消费者销售全新、完整的预录工厂压制黑胶唱片零售套装。纳入所有厂牌、艺人、曲风、直径、转速、唱片张数、颜色和包装结构；每个实际配置g声明这些属性、唱片材料组成、原包装、供应商和批次。套装可含单张唱片或一同销售的多张唱片。不以品牌、型号、质量或尺寸门槛确定资格。 |
| excluded_products | 排除二手/翻新唱片、虫胶唱片、逐张刻录原型、空白介质、CD/DVD/磁带、播放设备、数字下载/流媒体、制造和化学修复。这些对象需要不同材料、生产或第二生命周期方法。商店、互联网/邮购、自动售货及上门交易不在本摊位路线内。消费者出行、播放/使用及通常消费后处置在零售交接点之外。 |
| representative_product | 跨配置的完整全新预录压制黑胶唱片套装 |
| production_route | 原料/内容/母版/压模 -> 压制/包装 -> 供应商发运 -> 货运/储存 -> 市场摊位销售 -> 原索赔及责任废物关闭 |
| market_state | 全新成品完整零售套装；须有实际g及全新销售验收准则 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的市场摊位全新预录压制黑胶唱片套装零售 |
| How much | 一套g的一项已关闭原始合格销售资格e |
| How well | 完整原配置并符合声明的状态/内容/播放验收 |
| How long or cycle | 原队列至资格关闭及责任废物完成处理 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的市场摊位全新预录压制黑胶唱片套装零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际g及套装/唱片/组件谱系；路线/场址/队列期间；原始销售资格及验收准则；分别记录实物总发运/退回/退款；来源交接点/哈希；原生数量及互斥资源归属；实际组成；分配/寿命驱动量；废物阶段/去向和不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 一个Item(s)恰为已定义的原始资格；分母Q不是支付、唱片张数、总发运或质量。 |
| m_native | all inventory rows |  |  | 每张卡按c_normalize用声明的独立采集原生量除Q，仅一次；所有必需限定信息须记录在实际数据集元数据。缺限定信息或单位不兼容使数据集不完整。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 带完整上游来源向量的供应商发运完整唱片套装 |
| starting_condition_role | 含商品上游的零售交接 |
| product_classification_scope | CPC3.0 62442 narrower |
| recursive_input_rule | 内部退回保留原向量，不重启商品制造 |
| upstream_dataset_requirement | 符合b_source/a_upstream的精确配置/交接点/完整资源及固定阶段分配规则 |
| disclosure | 实际g及套装/唱片/组件谱系；路线/场址/队列期间；原始销售资格及验收准则；分别记录实物总发运/退回/退款；来源交接点/哈希；原生数量及互斥资源归属；实际组成；分配/寿命驱动量；废物阶段/去向和不确定性 |

| rule_id | Applies to | Rule |
| --- | --- | --- |
| b_scope | retail | 在有人值守的市场摊位向最终消费者销售全新、完整的预录工厂压制黑胶唱片零售套装。纳入所有厂牌、艺人、曲风、直径、转速、唱片张数、颜色和包装结构；每个实际配置g声明这些属性、唱片材料组成、原包装、供应商和批次。套装可含单张唱片或一同销售的多张唱片。不以品牌、型号、质量或尺寸门槛确定资格。 排除二手/翻新唱片、虫胶唱片、逐张刻录原型、空白介质、CD/DVD/磁带、播放设备、数字下载/流媒体、制造和化学修复。这些对象需要不同材料、生产或第二生命周期方法。商店、互联网/邮购、自动售货及上门交易不在本摊位路线内。消费者出行、播放/使用及通常消费后处置在零售交接点之外。 UNSD支持本子类及摊位路线；两份市场/厂牌原页面证明实际摊位新黑胶唱片销售，不提供实测资源因子或通用套装规格。 |
| b_reference | retail_service | 一个Item(s)为一套完整配置g套装的一项已关闭原始销售资格e，按原先声明的外观、内容及播放验收准则验收并最终保留。Q对每个合格e仅计一次。替换及补偿套装仍是e内实物移动，不新增Q。没有退回或原始不合格的退款，不取消本来合格的保留交付。未履约、未决、丢失及拒收资格不合格。每个最终保留实物套装只能归给一个最终原始资格，同一套装不能关闭两个资格。H_ret独立计合格全新保留套装，包括合格替换/补偿；H_ret不必等于Q。不符合原全新状态验收的保留套装属于H_ret_disq，既不计H_ret也不支持合格Q；实际发生时须建立分别反映实际状态的输出卡，其商品及责任零售负担仍保留。唱片张数、播放时长及音乐价值不构成服务等价。 |
| b_gates | all inventory rows | 商品来源始于原料开采，涵盖实际混配料生产、内容制作/母版/压模、压制/整理、原内套/封套/外膜、资本、公用资源、废物及截至供应商发运的运输。零售始于该点，包括运输、摊位外储存、搭设/陈列/销售、实际试听、支付、原始索赔及责任废物完成处理。来源起止交接点必须衔接，无缺口/重叠。内部顾客退回携带原向量，不产生新制造。期初库存携带原累计负担。 |
| b_source | source-linked cards | 每项有界来源必须有实际供应商或自营操作合同、精确对象/配置、交接点、匹配期间、正原生输出D及完整资源向量B，并有原证据/哈希。B包括搭设/空闲/失败、人员、空间、各资产制造/寿命/维护/报废、能源、水、材料、排放和废物。保留每个全部用户分母。收费或收入不是资源活动。来源不完整必须明确；案例来源不提供默认数量。 仅形成原生费率时要求正D；实际零原生但正责任向量按c_normalize/c_payment保留绝对责任，不虚构产出。已分服务组件按a_pool/c_target_resources采用准确目标归属，不能仅凭标题/配置相同使用全服务方均值。 |
| b_owner | all inventory rows | 商品负责原包装和上游阶段。货运负责车辆/司机/能源及道路组件。储存负责摊位外空间及声明的公用资源；摊位负责摊位/遮棚及声明的照明/清洁；人工负责人员及仅单独识别的陈列工具。试听负责实际播放设备及已含电力/耗材；支付负责其他来源未含的本地终端与远程资源。独立电力及商户牛皮纸袋只有被所有相关来源B排除时才单列。每个实物组件只有一个归属；不同资产同时使用并非重复。 |
| b_occurrence | all inventory rows | 逐场址用签字库存/电表/运行/来源覆盖记录识别实际包装、清洁、公用资源、破损、磨耗及释放。未发生须有明确证据；人工销售或净质量不变不能证明相反方向释放均为零。实际释放准入已有边界实测记录，须含方法、介质、收集效率、空白、检出/定量限和不确定性；或者准入已有经验证、精确匹配组成/条件/历史的方向性界限。以kg表示的累计界限已积分，不再乘时间。缺少适用记录/界限则不完整，不是零；本规则不要求虚构实验或例行实验室工作。实际新增材料、排放或废物在完整数据生产前须建立具体原子卡/协议。 |
| b_demo | demonstration; goods | 播放试听以实际发生及已声明验收合同为条件。记录打开/播放的实物套装/唱片、实际设备/设置和时长。劣化或不再全新的套装不得假定符合全新销售验收：隔离其实际状态、保留原商品和试听负担；除非记录证明仍符合原全新状态准则，否则其销售不计本全新类别Q。不得把未测磨耗设为零，不得将原唱片作为独立设备组件重复计入。 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的市场摊位全新预录压制黑胶唱片套装零售 | required | b_scope | foreground | retail_service |

### 过程：含商品上游的市场摊位全新预录压制黑胶唱片套装零售 (`retail`)

#### 输入

##### 产品流

###### 配置g的全新完整预录压制黑胶唱片套装 (`goods`)

按a_goods计原始ID净消耗套装原生计数，含原包装。加权来源向量保留配置与原批次；损坏退回是内部移动，不是新增完好商品采购。

- 选定流：配置g的全新完整预录压制黑胶唱片套装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N/Q Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 唱片货批道路货运服务 (`freight`)

按c_freight计实际货批载荷距离活动；完整有界来源负责车辆/司机/能源/道路及载货、空驶行程资源。

- 选定流：唱片货批道路货运服务
- 流属性/单位：运输绩效 / tkm
- 数量规则：A_freight/Q tkm
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 摊位外唱片储存空间服务 (`storage`)

具名摊位外交接点实际占用储存面积小时；来源含归属的建筑/货架/公用资源/其他卡未含搬运。

- 选定流：摊位外唱片储存空间服务
- 流属性/单位：面积乘时间 / m2*h
- 数量规则：A_storage/Q m2*h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 市场摊位及遮棚占用服务 (`stall`)

实际摊位面积小时，包括搭设、陈列、销售及清场；本交接点及组件ID与储存区分。

- 选定流：市场摊位及遮棚占用服务
- 流属性/单位：面积乘时间 / m2*h
- 数量规则：A_stall/Q m2*h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 唱片零售操作人工服务 (`labour`)

收货、陈列、销售及索赔的实际责任人小时；仅含其他来源未含的本来源工具。

- 选定流：唱片零售操作人工服务
- 流属性/单位：时间 / h
- 数量规则：H_labour/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 唱片播放试听运行服务 (`demonstration`)

以实际发生为条件，按固定记录设备组计实际占用播放系统小时；完整来源及原套装谱系遵循b_demo及c_services。

- 选定流：唱片播放试听运行服务
- 流属性/单位：时间 / h
- 数量规则：H_play/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_demo`
- 来源：

###### 商户终端及远程一体支付服务 (`payment`)

以发生为条件，实际终端小时标识精确队列的终端及远程一体服务。H_pay>0时将完整来源因子F_pay=V_payment/H_pay与H_pay/Q仅结合一次；也可采用V_payment/Q，两条路径不得并用。零小时远程活动按c_payment保留其绝对向量。金额绝不是实物活动量。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流：商户终端及远程一体支付服务
- 流属性/单位：时间 / h
- 数量规则：H_pay/Q h
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_payment`
- 来源：

###### 计量低压电力 (`electricity`)

仅计所有其他来源组件明确排除的实际归属电表千瓦时；不得采用无依据额定功率替代。

- 选定流：计量低压电力
- 流属性/单位：能量 / kWh
- 数量规则：K_e/Q kWh
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 未涂布牛皮纸购物袋 (`bag`)

商户新增牛皮纸袋实际消耗净质量，包括失败销售；原唱片封套不是此购物袋。其他袋材料须另建卡。

- 选定流：未涂布牛皮纸购物袋
- 流属性/单位：质量 / kg
- 数量规则：K_bag/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 废弃压制黑胶唱片载体处理链服务 (`record_chain`)

本精确载体/状态/组成及接收合同的唯一首次入链质量。完整链B/D按c_waste仅施加一次，不对每次重发或阶段再计；额外失败资源须证明已从B排除。

- 选定流：废弃压制黑胶唱片载体处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_record/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板唱片封套处理链服务 (`board_chain`)

本精确载体/状态/组成及接收合同的唯一首次入链质量。完整链B/D按c_waste仅施加一次，不对每次重发或阶段再计；额外失败资源须证明已从B排除。

- 选定流：废弃纸板唱片封套处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_board/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸质唱片内套处理链服务 (`paper_chain`)

本精确载体/状态/组成及接收合同的唯一首次入链质量。完整链B/D按c_waste仅施加一次，不对每次重发或阶段再计；额外失败资源须证明已从B排除。

- 选定流：废弃纸质唱片内套处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_paper/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃低密度聚乙烯包装膜处理链服务 (`film_chain`)

本精确载体/状态/组成及接收合同的唯一首次入链质量。完整链B/D按c_waste仅施加一次，不对每次重发或阶段再计；额外失败资源须证明已从B排除。

- 选定流：废弃低密度聚乙烯包装膜处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_film/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃未涂布牛皮纸购物袋处理链服务 (`bag_chain`)

本精确载体/状态/组成及接收合同的唯一首次入链质量。完整链B/D按c_waste仅施加一次，不对每次重发或阶段再计；额外失败资源须证明已从B排除。

- 选定流：废弃未涂布牛皮纸购物袋处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_bag/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

#### 输出

##### 产品流

###### 含商品上游的市场摊位全新预录压制黑胶唱片套装零售 (`retail_service`)

按b_reference/c_reference，一套g的一项原始合格已关闭销售资格。固定参考数量为采集合格队列且Q>0时的Q/Q=1；本项是唯一定量参考。

- 选定流：含商品上游的市场摊位全新预录压制黑胶唱片套装零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 最终保留的配置g全新合格实物压制黑胶唱片套装 (`physical_delivery`)

实物伴随交付仅含全新合格保留替换/补偿，每套归给一个最终原始资格。不合格保留套装按b_reference/c_reference采用分别反映实际状态的卡，不使用本全新状态卡。它不是独立承担负担的共产品，不接受第二次商品因子或独立分配。逐套记录实际状态。

- 选定流：最终保留的配置g全新合格实物压制黑胶唱片套装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：H_ret/Q Item(s)
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

##### 废物流

###### 废弃压制黑胶唱片载体 (`record_waste`)

按c_waste计实际净对外废物转移质量。实物载体不承担第二次处理负担。保留身份/接收方/实际组成；完整载体与分离组件互斥。

- 选定流：废弃压制黑胶唱片载体
- 流属性/单位：质量 / kg
- 数量规则：N_record/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板唱片封套 (`board_waste`)

按c_waste计实际净对外废物转移质量。实物载体不承担第二次处理负担。保留身份/接收方/实际组成；完整载体与分离组件互斥。

- 选定流：废弃纸板唱片封套
- 流属性/单位：质量 / kg
- 数量规则：N_board/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸质唱片内套 (`paper_waste`)

按c_waste计实际净对外废物转移质量。实物载体不承担第二次处理负担。保留身份/接收方/实际组成；完整载体与分离组件互斥。

- 选定流：废弃纸质唱片内套
- 流属性/单位：质量 / kg
- 数量规则：N_paper/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃低密度聚乙烯包装膜 (`film_waste`)

按c_waste计实际净对外废物转移质量。实物载体不承担第二次处理负担。保留身份/接收方/实际组成；完整载体与分离组件互斥。

- 选定流：废弃低密度聚乙烯包装膜
- 流属性/单位：质量 / kg
- 数量规则：N_film/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃未涂布牛皮纸购物袋 (`bag_waste`)

按c_waste计实际净对外废物转移质量。实物载体不承担第二次处理负担。保留身份/接收方/实际组成；完整载体与分离组件互斥。

- 选定流：废弃未涂布牛皮纸购物袋
- 流属性/单位：质量 / kg
- 数量规则：N_bag/Q kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_pool | all resource components | 逐准确组件k在分配前固定原来源/版本/关口/期间、全部受益者I、目标成员及a_capital/c_freight实际原生驱动。F仅含完整直接观测向量Full及匹配全部物理需求一起移出的受益者；J=I减F保留部分直接受益者，其互斥部分直接向量为T_j。毛池R=B-sum_F Full-sum_J T；已有剩余模式凭原扣除及需求移除回执直接用同一R，不能再扣。对J内j独立实测同一组件/覆盖区间d_remaining,j=d_total,j-d_covered,j，再X_j=T_j+R*d_remaining,j/sum_J d_remaining；完整直接受益者只获Full。另一组件直接作业不移除本组件需求，不能由资源金额比例推覆盖需求。已归属准确目标X直接用，不另加直接量或份额。要求数量非负、全用户/闲置覆盖及sum_all X=B。R=0不除法，正R但剩余需求零/未知时保留具名原因果绝对责任及分配不完整。完整原生服务A仍独立观测，不以d_remaining替代；目标因子V_target/A乘A/Q只得一次V_target/Q，A=0的正X直接保留V_target/Q不虚造活动。保留来源版本及原队列更正，不转嫁无关后期队列。 共用人工用实际人小时、空间用占用面积小时、设备用占用资产小时，组件寿命驱动按a_capital。支付以c_target_resources为准确权威实施，本规则不恢复全服务方均值。目标本期向量先组装再按a_goods结转，继承组件向量分开保留；已有净来源须准确结转回执或重建转出前状态，绝不再次扣C/T。 V_target为实际目标X_j组件向量之和，不是额外资源或第二次分配。 | ghg-product-2011 |
| a_goods | goods; physical_delivery | 保留原套装/组件ID及来源向量。N=O+P-C-T为原生商品消耗计数：O期初套装与P实际供应商收货是互斥的流入原始ID集合。C期末结存与T其他转出是互斥流出集合；同一原始ID可依据追踪谱系同时出现在流入及流出侧。外部跨队列收货必须携带原向量记入P，不得又记入O或内部顾客退回。C包括仍持有的拒收商品，记录实际状态，直至有文件证明转出/处置发生。商品来源按ID加权，不按平均黑胶质量或售价。仅上游向量为V_goods=V_O+V_P-V_C-V_T；这四项仅含制造至供应商发运负担。期初累计零售向量保留在各自独立归属组件台账，绝不放入V_goods。流出还携带其他各归属零售组件的已归属累计向量；这些结转向量从相应责任组件池仅扣除一次。失败销售/损失及破坏性试听套装仍归其队列承担。整套与分离子件不得重复携带原向量。 C/T仅扣有具名库存/转移接收确认及准确向量回执的可恢复实体原件，不扣最终客户履行、损失/毁坏或检测试样。其他各零售组件中继承历史与本期转出前向量分开保留，组装后对实际附随C/T向量转移一次；已有有据完整净向量原样用，或重建毛量后单扣。不得从本期X扣历史资源，或将已随接收方携走的本期向量再次收费给保留Q。原生活动及H_pay仍独立观测。 | ghg-product-2011 |
| a_upstream | goods | 首先直接细分实际材料、内容制作及制造阶段。同阶段共同交接点、同一混配料的同质压制产出，其固定剩余键为全部有用产出实测合格压制唱片质量，采用下述完整/直接/剩余定义；拒收材料不占受益方分母，其加工仍在完整B内。专用于某录音/压制系列的母版/压模资源按有证据使用寿命内全部合格压制张数分配；不同压制配置按实测机器加工时间分配。不推断纯PVC组成、干质量或固定单张质量。 这些有限物理键是预先声明候选阶段政策，不证明全部材料/功能产出具有相同因果。同质压制采用R=B-sum_all Direct_j，X_j=Direct_j+R*m_accepted,j/sum_all useful m_accepted；全部有用已完成产出含成品库存参加。产品专属分离后作业不使其退出仍共同生产。R=0不除法，正R但有效分母未知/非正时保留绝对量/不完整，数量/剩余负值须核对。联合石化产出、跨格式母版、能源及其他不同功能阶段，仅在独立一手证据能唯一确定可用产出贡献时采用physical_source_basis，不自动相加kg、小时、kWh或热/功作共同权重。该整个剩余池固有不能建立或使用物理关系时，按固定economic_source_pool分全部有用产出，不依赖供方自选未来阶段合同。可取得表计/系数/验证/产出/库存记录暂缺仍属missing_field_evidence，不准经济切换；分支未明记allocation_basis_unresolved和准确工程师/保管证据。全部生产分支保留继承原在制/期初向量，按原批次/组件将完整实际有用生产核至放行/包装实际发运、期末、其他转移及负责损失。仅V_actual_dispatch除同一来源关口匹配实际原生D_dispatch，不以全生产除较小发运、不重分继承库存或将损失作为外转抵扣。 原B指扣直接量前完整责任来源；有据已有剩余R凭同一直接扣除/受益者回执原样用，或重建完整B后扣一次，绝不重扣直接工作。完整已分配产出向量凭准确范围/版本/库存谱系原样携带，不再分份额。 | ghg-product-2011 |
| a_capital | freight; storage; stall; labour; demonstration; payment | 盘点每个实际组件，将其制造/报废向量与有依据寿命及全寿命全部用户分母结合。车辆：含空驶的全寿命车辆公里。建筑/摊位/遮棚/地面：全寿命占用面积小时。桌/架/播放设备/唱针/终端：全寿命占用资产小时，将完整空闲/搭设的制造及维护归给责任占用用途；不得把目标占用小时与可用容量分母混用。整机计入后不得另计已含部件；实际替换件使用其各自有依据使用寿命分母，原已含部件不重复计。CPU、内存及网络组件分别按记录的全寿命CPU核小时、GB小时和字节分配；不同单位不得相加。期间维护采用同一组件实际全部用户期间驱动量。不确定寿命须披露，不设默认。 | ghg-product-2011 |
| a_road | freight | 实际路段建设/报废资本、匹配完整服务寿命全用户车公里及目标路段车公里，保留既有候选共同道路服务分配约定，并有剩余寿命预测/不确定性/调整；这不是通用轴载损伤定律。实际使用且其他来源未含桥/隧保留在责任分子。期间维护/修复先按实际工程作业/原因/组件清单拆分并直接归属可分工作。载荷相关路面/结构组件采用独立有据适用路段路面/病害/结构载荷响应或轴当量模型，校准实际车辆加货载轴重/轴组与通行次数，匹配同路段/车道/方向/期间和完整全用户类别/载荷谱。准入ESAL模型的驱动为sum_axle_groups(实际通行次数*适用LEF*路段实驶km)，各LEF须匹配实际轴组、路面类型/厚度或结构数及终端服务能力/有效域，不用通用指数或示例因子。非载荷/天气/共同服务维护采用全用户实测同路段车公里，作为声明的候选服务约定。载荷/非载荷清单拆分须来自实际工程作业/原因记录或独立有据物理组件模型，不以建模者自选总费用/资源B百分比拆分。逐组件向量核至完整道路责任，再将目标车辆资源只入闭合趟次一次，随后按a_pool/c_freight分给货物。缺组件拆分、载荷模型/数据、用户覆盖或原关口时保留具名绝对责任及不完整，不能省道路或把未知载荷组件改称非载荷。FHWA HCAS支持载荷/容量/病害区分，TMG支持实际轴载/LEF观测；两者不直接建立此全清单约定或验证实际道路模型。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | goods; retail_service; physical_delivery | 原始前景记录 | g；套装/唱片/资格ID；O,P,G,R,C,T,W；原来源向量；原验收准则；顾客退回/退款/替换；保留套装ID；最终资格归属；合格/不合格实际状态；持有拒收库存；关闭日期 | 库存责任人扫描每次实物移动，并于期初/末复点；销售责任人于销售前记录原状态/内容/播放约定，再据索赔记录关闭原资格。执行每个保留套装仅有一个最终资格，核对H_ret_all=H_ret+H_ret_disq，并将仍持有拒收库存保留在C；追踪流入/流出ID重叠，不重复集合。金额与实物事件分开。用校准秤称量实际货批净/毛质量；依批次文件记录实际组件组成，明确未解决组件。核对套装ID，并独立核对唱片张数、损坏部件及全部原向量。 | Item(s); kg | 每次移动及资格事件；期初/末对账 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |
| cp_sources | retail | all source-linked cards | 原始前景记录 | 供应商/责任人；g；组件ID；起止交接点；B,D；Direct_j,d_j；全部受益方/寿命记录；方法合同；原来源哈希；不确定性; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | 来源责任人在来源准入前取得完整实际运行及组件制造/维护/报废记录；审查人逐阶段核对b_source及固定分配，并核对全部来源归属矩阵。逐向量元素及原生活动分别记录单位。核验原来源证据、寿命依据、排除项及匹配期间全部用户分母。缺字段不能完整使用。 按a_pool采集完整/部分直接向量与独立实测匹配同组件总/覆盖/剩余需求、准确路段/任务/期间回执及全用户闭合。保留原始原生A、历史与本期独立向量及准确C/T结转/来源状态回执，再仅一次建因子/归一。 | 来源特定原生单位；组件单位 | 准入前及每次供应商/配置/交接点变更；每个覆盖期间 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |
| cp_upstream | retail | goods | 上游来源分支/库存原件 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | 来源工程师及保管者逐实际共同阶段记录全部有用产出功能/状态、原向量、a_upstream固定分支和一手物理证据或固有不可用；实测全部实际产出/合格混配料质量及适用水分和economic_source_pool同年关口价值、直接组件及原在制/成品/实际发运向量。核全部产出资源及供接回执，可用输入暂缺仍为现场缺口，不是未来选法。 | 实际产出/组件原生单位；kg；kg干物质；货币/原生产出 | 逐来源/阶段变化及期间/库存闭合 | 完整原生产队列及库存 | 实际供应阶段及全部有用接收者 | per reference flow | 一手方程/校准、全产出/向量/库存及量价闭合 |
| cp_freight | retail | freight | 原始前景记录 | 行程/路段/道路分段ID；起止；payload_kg；loaded_km；empty_km；全部货批；燃料/车辆/司机/道路来源；Direct_j,A_j；接收退回；失败行程责任人; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status; road_construction_lifetime_vehicle_km; maintenance_work_cause_component_inventory; load_nonload_physical_split_evidence; axle_group_load_WIM_passes; actual_vehicle_plus_payload_load; applicable_LEF_model_domain; all_user_segment_lane_direction_period_spectra; target_and_all_user_equivalent_axle_segment_km; nonload_all_user_vehicle_km | 调度员记录封闭行程每个载货、空驶、退回及失败路段，配校准载荷质量和实际距离记录；核对承运清单及完整资源。来源责任人按a_road核验实际道路分段建设/寿命/维护及全部用户车辆公里覆盖。缺行程受益方或道路分段时仍不完整。 按a_pool采集完整/部分直接向量与独立实测匹配同组件总/覆盖/剩余需求、准确路段/任务/期间回执及全用户闭合。保留原始原生A、历史与本期独立向量及准确C/T结转/来源状态回执，再仅一次建因子/归一。 道路责任人/工程师按a_road提供实际工程组件/原因拆分、校准轴组/载荷/通行记录、适用物理响应/LEF模型及同路段全用户暴露覆盖。核组件实际资源，将资本寿命与维护期间分母分开，不用费用份额替代物理拆分。 | kg; km; tkm; vehicle-km；轴组通行次数；轴载kg或t；无量纲LEF；当量轴公里 | 每个路段、封闭行程对账、每个来源期间 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |
| cp_activity | retail | storage; stall; labour; electricity | 原始前景记录 | 场址/组件ID；occupied_m2；起止小时；person_hours；电表起止；来源覆盖组件；C/T结转向量；共用全部用户驱动量; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | 场址责任人用校准长度工具测占用面积，分别记录储存和摊位的占用区间至搭设/空闲/清场，并签署实际人员工时。电表责任人记录互斥校准电表读数。来源责任人核对已含工具/货架/公用资源及全部用户寿命/期间驱动量；按a_pool/a_capital归属完整空闲/搭设。发票或额定功率估计不代替缺失的实际活动证据。 按a_pool采集完整/部分直接向量与独立实测匹配同组件总/覆盖/剩余需求、准确路段/任务/期间回执及全用户闭合。保留原始原生A、历史与本期独立向量及准确C/T结转/来源状态回执，再仅一次建因子/归一。 | m2; h; m2*h; person*h; kWh | 每个区间/班次及电表边界；完整来源期间 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |
| cp_demo | retail | demonstration | 原始前景记录 | 套装/唱片ID；设备组/组件ID；设置；占用小时；实际电力/唱针/清洁；前后状态；来源B,D；未发生证据; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | 摊位操作者记录每次实际播放搭设/空闲/播放区间及全部用户设备占用。前后按原全新销售准则检查并记录套装/唱片状态，不虚构例行测试。来源责任人核验完整配置播放服务及实际组件磨耗/维护/替换/电力/废物覆盖。签字设备/运行日志证明未发生；未知发生状况保持未决。 按a_pool采集完整/部分直接向量与独立实测匹配同组件总/覆盖/剩余需求、准确路段/任务/期间回执及全用户闭合。保留原始原生A、历史与本期独立向量及准确C/T结转/来源状态回执，再仅一次建因子/归一。 | h；来源组件单位 | 每次实际试听/状态事件及来源期间 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |
| cp_payment | retail | payment | 原始前景记录 | 终端ID；占用小时；按类型授权/扣款/退款/失败事件；target_event_e,n_e；B_e；CPU核小时；GB小时；网络字节；剩余硬件划分；占用服务器小时及全部用户界限；完整空闲/搭设/冷却；来源归属; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | 支付责任人核对终端会话与供应商事件ID，含失败尝试和索赔；采集同类型事件/期间实际供应商资源池，排除本地终端。供应商须按CPU、内存、存储和网络分别提供全部用户组件驱动量及寿命覆盖，存储容量用占用字节小时。核实剩余硬件已排除计入的子组件；按c_payment核对剩余硬件及共享不可细分能源/冷却的互斥全部用户实物服务器占用预约、寿命/期间界限及完整空闲/搭设/失败。归档精确队列H_pay,V_payment,F_pay及选定的互斥归一化路径。缺少供应商资源则不完整；全现金交易队列中电子支付未发生须经实际支付记录对账证明，不能假定。 对payment：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | h；按类型事件计数；CPU-core*h；GB*h；byte*h；byte | 每次终端会话/事件及完整供应商期间 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_packing | retail | bag | 原始前景记录 | 袋批次/材料；原袋ID；期初/采购/期末/其他转出/废物；实际净质量；其他包装实际发生 | 包装责任人用校准秤称量实际无外包装牛皮纸袋消耗，并按c_packing核对库存。不按目录尺寸估质量。核实原内套/封套/膜仍属商品来源，商户新增袋另列。用签字库存及发放日志记录未用袋；其他材料须在另建卡前识别。 | kg | 每次收货/发放及期初/末 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |
| cp_waste | retail | all waste and treatment rows | 原始前景记录 | 载体/子件/处理链/阶段ID；实际组成/状态；W_open,J,H,R,W_close；转化输入/输出；U_env,L_env,U_mat,L_mat；实际介质及互不重叠历史；外部交换归属；E；阶段接收；最终去向；接收合同；B,D；额外资源 | 废物责任人在每次转移时用校准秤及实际皮重称量各产生、储存、发运和退回流；取得签字阶段凭证及经核实最终去向关闭。以注销父ID及子件质量/身份追溯分离；完整载体合同仅在残余组成及交接点精确时可保留。按cp_occurrence独立记录静态库存及转化中的外部吸收/释放与其他材料添加/移除，采用已有来源规定的累计kg方法/界限、实际介质/历史/不确定性及唯一归属；不得从库存净变化推断相反方向流。分别核对c_waste全部方向项、产生、唯一入链及实际阶段资源。洒落/清洁残余物按实际材料及责任人记录；未知去向不得当作回收。 | kg；来源资源单位 | 每次产生/转移/转化/阶段；完整最终去向关闭 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |
| cp_occurrence | retail | all inventory rows | 原始前景记录 | 场址/活动/组件；发生/未发生；实际条件/历史；边界方法；介质；空白/限值/效率；方向性累计界限；U_env,L_env,U_mat,L_mat；库存/转移归属；互不重叠区间ID；不确定性；缺字段 | 责任操作者和数据审查人在开始及每次变更时检查全部场址/来源日志，对已有适用记录执行b_occurrence，并签署发生/覆盖登记。分别识别每种实际材料/介质/方向，并分配其库存责任人及c_waste项或其他精确边界。对留存来源累计方向性kg，匹配组成/条件/历史，仅将互不重叠区间加总一次，保留方向性不确定性/界限。记录U/L前确认添加/移除未含在载体/J/R/H/T数量中。无经验证匹配条件证据的拟议界限不能关闭登记。 | kg；记录原生单位 | 开始、每次变更/事件及队列关闭 | 原完整队列至索赔及责任废物关闭 | 具名实际场址/供应商、实际g及完整来源期间 | 每参考流 | 具名责任人、签字原证据/校准/来源哈希、独立核对及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | payment | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_reference | retail_service; physical_delivery | Q=sum_e I_e，其中仅b_reference规定的已关闭原始合格资格取I_e=1，否则取0；Q>0。H_ret为包括合格保留替换和补偿在内的唯一全新合格最终保留实物套装ID数。每个最终实物套装恰归给一个原始资格e；合格e必须有至少一个独占归属它的不同合格保留套装。H_ret_all=H_ret+H_ret_disq将全部保留实物套装分为互斥的全新合格及实际状态不合格集合；H_ret_disq不得作为I_e=1的依据，发生时须由分别反映实际状态的输出卡表示。不得设H_ret=Q，不得仅因退款抹去保留交付。两者单位分别为原始资格计数及套装计数。 | entitlement IDs; I_e; retained pack IDs; final entitlement assignment; acceptance state; cp_stock | Q; H_ret; H_ret_disq; H_ret_all |  |
| c_stock | goods; physical_delivery | 实物套装平衡O+P+R=G+C+T+W采用顾客总发运G及实际实物退回R，与资格Q独立。O与P为互斥流入集合，C与T为互斥流出集合；流入/流出ID可通过谱系重叠。C保留按实际状态记录的仍持有拒收套装，不自动成为废物。最终套装至资格归属及合格/不合格保留输出核对按c_reference执行。W将套装移至损失/废物或另行追踪拆分。原父套装分离时仅注销一次，记录每张子唱片/包装；不得默将子件数转换为套装数。N=O+P-C-T及a_goods的V_goods包含保留交付及责任内失败/丢失套装。内部R/G移动不新增上游采购。退回/状态改变仍保留每ID原向量，不按当前质量重分。 | O; P; R; G; C; T; W; original vectors; cp_stock | N; physical balance; V_goods |  |
| c_normalize | all inventory rows | 独立采集每个原生量，再按声明单位使用卡数量A_i/Q。A_i不假定等于Q，且不是资源向量。若经核实匹配来源有因子B_i/D_i，仅施加一次A_i*(B_i/D_i)/Q。已归属绝对向量V_i直接用V_i/Q，不再乘因子或分配。商品V_goods采用实际ID加权；原生N不代表通用平均套装因子。即使原生输出/活动为零仍有责任资源V_i时，明确保留V_i/Q；零活动绝不删除失败资源负担。仅作精确单位换算：kg转t除1000，分钟转小时除60。不假定质量/密度/水分/播放时长等价。 | A_i; B_i; D_i; V_i; Q; all protocols | A_i/Q; resource vector/Q |  |
| c_freight | freight |  独立实测完整原生A_freight=sum_target(payload_kg*loaded_km)/1000及全部受益者原始载货距离；完整B覆盖同一闭合行程全部载货/空驶/退回/失败腿。逐准确组件按a_pool：完整直接向量及匹配全部载货距离一同退出；部分Direct_j须实际已覆盖路段/载货距离回执。同组件/期间d_remaining,j=d_original,j-d_covered,j，部分受益者其余需求仍留J。剩余R仅按全部J非负剩余载货距离分配，加直接组件一次，合计实际目标V_target并核全用户B。另一组件直接工作不删除本需求，不能由D/B推覆盖km。原生A_freight仍是独立实测完整tkm。A正时V_target/A乘A/Q为转出前目标向量互斥表示，实际附随C/T向量随后按a_goods结转一次，不再分活动份额。已有目标归属或完整已有净模式须准确来源状态/向量回执，不再分份额或重扣。A零但实际资源保留具名原因果绝对向量；R=0不除法，正R但剩余需求未知/零时保留绝对量/不完整。a_road实际组件仅入车次一次，含其他货物及全部失败/空驶资源，不重复起点前/废物链运输。 | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; cp_sources; component_ID; source_mode; complete_Full_all; partial_direct_all; independently_observed_total_covered_remaining_native_demand; original_native_A; target_membership; zero_activity_owner; source_version; component_closure; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | A_freight; V_target/Q | ghg-product-2011 |
| c_services | storage; stall; labour; demonstration; electricity | A_storage=sum(occupied_m2*hours)按摊位外场址；A_stall=sum(occupied_m2*hours)按摊位场址；H_labour=sum(person_hours)；H_play=sum(占用播放系统小时)；K_e=归属互斥电表千瓦时。每项有界服务须有配置/交接点/完整B及以各自原生单位计的D。H_play计一个固定完整系统，不累加其已含组件小时；组件寿命和资源仍在B内分别归属。多个不同系统保持来源分层，不用通用设备包替换。共用资源按a_pool，流出结转向量按a_goods扣除一次。 逐来源先合计实际目标组件V，再准确结转C/T，随后仅一次用保留V/A原生因子或保留绝对V；全服务方B/D不能代替目标向量。 | occupied_m2; hours; person_hours; playback-system hours; meter kWh; B; D; cp_activity; cp_demo; cp_sources; independently_observed_total_covered_remaining_native_demand; historical_inherited_vectors; current_pre_export_vectors; exact_C_T_carry_receipts; source_pre_export_or_complete_net_status | A_storage; A_stall; H_labour; H_play; K_e; service vectors |  |
| c_payment | payment | H_pay=sum实际占用终端小时。逐服务方类型/配置/期间保留全部事件ID及实际目标成员，包括失败。每个远程组件按c_target_resources取得实际目标X_target,k；V_remote=sum_k X_target,k。全部匹配服务方事件B_e/n_e仅作诊断，不是目标因子。直接事件向量保留在剩余分配之外，目标X不再乘事件计数或第二个物理份额。共用远程组件分别采用实测全部用户CPU核小时、GB小时、存储字节小时及网络字节，按a_pool计算；资本按a_capital，存储采用全寿命占用字节小时。远程硬件只划分一次：CPU、内存、存储及网络归属子组件的向量从剩余机箱/主板/电源硬件池中排除。该剩余制造/报废及期间维护按匹配寿命或维护期间内全部用户占用服务器小时分配。共享不可细分服务器能源和冷却按a_pool使用同一全部用户期间的实测占用服务器小时，绝不相加CPU/GB/字节单位；责任池保留完整空闲/搭设/失败资源。时间预约必须是实物服务器占用的互不重叠划分：目标份额在零和全部用户总占用服务器小时之间，分母须为正；未知划分或覆盖阻止完成。终端向量加互斥远程向量构成精确队列V_payment。H_pay>0时设F_pay=V_payment/H_pay并仅施加一次(H_pay/Q)*F_pay；也可直接用V_payment/Q。这是c_normalize的互斥实现，均不得另加第二次终端/远程向量或因子。远程V不再乘H_pay。H_pay=0但仍有责任内远程事件时，明确保留V_remote/Q。 | terminal hours; target_event_e; B_e; n_e; component drivers; occupied server-hours; hardware partition; Q; cp_payment; cp_sources; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | H_pay; F_pay; V_payment/Q |  |
| c_packing | bag | K_bag=opening_bag_kg+purchased_bag_kg-closing_bag_kg-other_transfer_bag_kg；期末及其他转出为互斥原批次集合，带原向量。已用/报废袋保留在消耗及实际废物链，不再作为新购废物重复计入。采用实际净质量，不以数量乘假定单袋质量。 | opening_bag_kg; purchased_bag_kg; closing_bag_kg; other_transfer_bag_kg; cp_packing | K_bag |  |
| physical_source_basis | 货物上游来源池 | 在固定同功能干质量分支及独立细分之后，只有一手机理方程或独立受控证据能在实测工况下唯一确定各实际产出j的非负同组件原生需求d_total,kj时，才准入物理来源依据。加性d_total,kj=a_kj*q_j是一种形式，a单位为组件原生资源/产出原生单位；非线性方程仅在无需建模者另选交互/基础份额即可确定贡献时准入。固定联产比或仅总量非线性定律不能识别各需求。独立U_k须在事前固定计量/模型不确定性内与sum_all d_total,kj对账，包含全部有用产出、库存、失败及基础/闲置组件。系数/函数须一手方程定位、单位、实际有效域及独立验证，只有观察拟合不够。守恒不能唯一确定时须受控独立变化识别，不能虚构独立观察。实体服务组件按a_pool完整/部分直接覆盖和匹配剩余同组件原生需求处理，不把负担向量比例当已覆盖实体工作。剩余J采用X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj，完整直接覆盖者仅获Full；要求数量/剩余非负且sum_all X_kj=B_k。组件/单位分开，R=0不相除，正R但需求缺失/零则保留绝对量/不完整。共同生产池中的产品专属直接作业，不使产品退出仍共同的机理；供方过程工程师记录实际机理/约束及独立证据，来源保管人提供原始产出/表计/库存/价格，数据作者绑定准确来源哈希，记录physical_basis_usable、physical_allocation_unusable或allocation_basis_unresolved。固有共同交互或受限联产使产出专属物理贡献不可用时触发已固定整池economic_source_pool，通常可用计量缺失仍属现场证据缺口。供方签名、缺方便表计或结果偏好不能选择分支。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |
| economic_source_pool | 物理不可分剩余有用来源全部产出 | 仅在a_upstream的physical_allocation_unusable准入，不能因可取得记录缺失而用。结果前固定实际共同生产关口/期间、全部有用产出及功能/本征单位、直接组件及受益者。R_k=B_k-sum_all D_ik；产品i价值v_i=sum_l q_il*p_il，采用同关口实测有用批量（含有用库存）及同币种/基准日期有据非负可比净关口价，按匹配完整生产年度数量加权。从真实独立合同或同产品/状态可比市场扣实测下游成本建立关口价值，拒绝任意关联/品牌影响或将唱片套装零售价套混配料共产品。已售/转移/未售有用产出同样计价。X_ik=D_ik+R_k*v_i/sum_all v，全部有用产品参加整个剩余池。不混用不同用户物理/经济权重，不以处置费计价值、不将有用产出改废物、不默认零值或替代信用。R=0不除法，正R但总价值缺失/非正时保留绝对量/不完整，数量或剩余负值须更正。分离后直接作业仍保留产品于共同分母。要求sum_all X=B、准确原生量/同关口值和a_upstream原库存/实际发运闭合；原期间量价/资源更正须更新全部同原始已售/持有受益者。对相同完整有用产出集披露年度实测关口价最低/最高敏感性，不以较低敏感性结果选其他基准方法。此全向量政策采用GHG先物理后经济逻辑，不是通用因果证明。 独立证实真实零关口价值的有用产出仍明确留在全产出集合，v_i=0且总分母为正时经济权重为零；不得虚构正价格或删产出。缺失/不可靠值不是真零。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| c_waste | all waste and treatment rows | 逐s满足W_open_s+J_s+R_s+T_in_s+U_env_s+U_mat_s=H_s+W_close_s+T_out_s+L_env_s+L_mat_s。H为载体对外总发运，R为接收方实物退回，T_in/T_out为有记录内部转化收入/支出。U_env/L_env独立记录环境吸收/释放（含实际存在的水或磨耗物种）；U_mat/L_mat独立记录未计入J,R,H,T的其他材料添加/移除。这些方向项既适用于静态储存也适用于转化，逐项保留实际介质/材料、时间区间、库存责任人及谱系。不得由净残差推断相反方向流。N_s=H_s-R_s。J是从废物库存之外新产生的载体材料，绝不是已计T_in的子材料，也不含已计U_env/U_mat的吸收/添加。实际流出载体包含实测组成；所含组分在未实际离开载体前不得另计L_env/L_mat。按b_occurrence/cp_occurrence对互不重叠实际条件历史使用已有来源规定的累计方向性kg实测值/界限，计一次并保留不确定性，不再乘时间。每个实际U/L交换在完整生产前须有匹配材料或基本流卡并标明介质/方向；缺方向性证据保持不完整，不强迫残差归零或虚构测试。分离时注销每个父件，按实测质量登记全部子件，并以方向特定记录核对转化质量，包括实际外部添加/移除和释放。保留的完整唱片载体仅在精确组成/接收合同下可含实际不可分残余包装，不得另计其所含材料。分离纸板、纸内套、LDPE膜及牛皮纸袋用各自卡；未识别或其他实际材料须另建卡，绝不假定为LDPE。E_s按载体ID为精确处理链的唯一首次进入，与N_s及之后每次发运独立。经核实完整链B/D只以E_s*(B/D)/Q计入，内部阶段/重试不再计。额外失败/部分阶段绝对V_extra/Q仅在证明B未含时保留。阶段接收、处理及最终去向ID必须关闭台账；未关闭库存/去向仍不完整。实物N_s/Q不带第二次处理因子，也不给避免生产抵扣。 | W_open_s; J_s; R_s; T_in_s; H_s; W_close_s; T_out_s; U_env_s; L_env_s; U_mat_s; L_mat_s; E_s; stage/fate IDs; B; D; V_extra; Q; cp_waste; cp_sources | N_s; E_s; waste balance; treatment vector/Q |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | payment | 完成须具备c_target_resources的I/F/J成员、直接资源/物理需求配对、全用户组件闭合、实际目标X及独立观测原生A。拒绝将供应方B/D均值作为目标来源；缺值或责任人保持未决，不能置零。来源与现场清单的原生、结转和零活动绝对路径须有互斥组件ID。 | 组件原始仪表/任务日志；来源版本；签名归属及对账；目标/原生/绝对路径登记 |
| q_identity | all inventory rows | 包括参考产品在内全部具体流UUID保持未绑定/未核实。留存官方直接记录及哈希匹配凭证仅核实物品数量/数量单位组支持及历史state100。实际绑定前须核验精确官方对象/状态/类型/参考属性/单位/隔室及原响应+凭证哈希；官方提供中文名时保持精确名称。检索命中或其他作者结论不构成绑定。 | 逐实例官方直接证据或明确未解决身份清单 |
| q_collection | all protocols | 须有具名记录责任人、实际场址/期间/g、校准仪器编号/量程/分辨率及签字原记录；独立核对人检查全部平衡和来源归属。传播计数/质量/时间/来源及相关分母不确定性，不虚构容差或强制残差为零。缺观测/来源/身份仍为缺失，不是零。 | 原记录、校准、核对及不确定性登记 |
| q_completion | all inventory rows | 须覆盖完整队列至原索赔及责任最终废物去向，具备来源准入合同及全部原生分母，发生实际新增对象时有新增卡/介质记录。前瞻候选方法和对齐译文不表示实测完整数据集、科学批准或发布。任何来源日程、价格、质量或格式示例都不是默认值。 须有a_upstream/physical_source_basis/economic_source_pool固定分支证据、全产出/价值/库存/实际发运闭合、匹配直接需求及准确历史/本期C/T结转回执；未来阶段方法批准或仅总量合计不能替代。 | 完整性及发生登记；方法/来源合同清单 |

## 9. 校验规则

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | 要求b_scope规定的实际摊位路线及可复用类别；声明每个g，不以品牌决定资格，不推定覆盖整个叶类等价。 |
| v_reference | retail_service; physical_delivery; goods | 要求Q>0、原资格关闭及独立H_ret、G/R和库存核对；保留替换、损失、退款和流出向量，不重复商品制造。 |
| v_resources | all inventory rows | 要求完整来源交接点、固定上游/全部用户/寿命分配、实际道路及远程资源、一次归一化及载体/子件废物核对。未知资源、发生、库存或去向阻止完整生产。 |
| v_identity | all inventory rows | 声称实际流已核实前，按q_identity完成精确官方绑定及完整双语对象/角色/状态/数量对齐。Schema/marker/fingerprint检查不能替代这些工作，也不构成科学批准。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品上游的全新压制黑胶套装市场摊位零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 声明g及准入路线的完整实际数据 |
| excluded_use | 整个CPC叶类；单纯零售差额；品牌特定资格；套装间相同音乐效用或时长；未采集默认值 |
| required_metadata | 实际g及套装/唱片/组件谱系；路线/场址/队列期间；原始销售资格及验收准则；分别记录实物总发运/退回/退款；来源交接点/哈希；原生数量及互斥资源归属；实际组成；分配/寿命驱动量；废物阶段/去向和不确定性 |
| required_quality_disclosure | 未绑定身份、不完整来源、实际队列平衡及不确定性；无科学/发布批准 |
| update_trigger | 配置、路线、来源交接点、分配合同、发生或组件寿命证据改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC3.0 group624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位路线纳入 |
| unsd-62442 | official_guidance | UNSD CPC3.0 subclass62442; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62442 | 录制介质子集；类别窄于整个叶类 |
| spitalfields-vinyl | handbook | Old Spitalfields Market, Vinyl Market; https://oldspitalfieldsmarket.com/events/vinyl-market | 市场主办方对含新货的压制黑胶的定性记录；无实测清单或格式默认值 |
| fabric-label-market | handbook | fabric, fabric Records and Houndstooth return to the Independent Label Market; https://www.fabriclondon.com/posts/newsflash-fabric-records-houndstooth-return-to-the-independent-label-market | 第一方历史厂牌摊位案例证明新发行；艺人/厂牌/格式/价格/日程均为案例背景，绝不决定资格或默认值 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard（2011），第8–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 直接监测/质量平衡及分配/细分/敏感性层级；限定可比混配料/物理/整池经济层级及全清单实施为候选PCR政策，不是通用物理因果、GHG认可或黑胶装置验证。 |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | 基础容量与载荷增量、维护/修复病害贡献区分；原文为费用责任指南，不是全清单标准。本PCR明确要求实际工程组件拆分，非载荷车公里全清单法为候选约定，不以费用份额换资源。 |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | 实际轴组/载荷谱/动态称重及有效域匹配ESAL/LEF输入；轴重含车辆与货物，匹配车道/方向覆盖。不采用表中示例、通用幂指数或未验证路面模型。 |
