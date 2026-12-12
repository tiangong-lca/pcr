---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-crock-a086652d
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的市场摊位全新烧成陶瓷餐具零售

## 1. 范围与适用性

可复用类别方法；执行所有投影交接点及采集规则。不从来源案例推断零售实测数量、合规门槛或产品寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-crock-a086652d |
| classification_refs | CPC 3.0 62445; narrower |
| covered_products | 在有人服务市场摊位完好交付、用于盛装食品或饮料的全新烧成陶瓷成品餐具，包括杯/马克杯、盘、碗和盛装器皿，涵盖陶器、炻器、瓷器，按实际声明为有釉或无釉。配置g识别功能、坯体组成、釉料/装饰、成型及烧成路线、实际尺寸和质量、预定食品接触用途及整体把手或随售盖。每件交付器物独立识别；作为该器物组成随售的盖纳入其配置。跨品牌、制造者、尺寸、颜色和容量适用；不得由单一商品案例限定。 |
| excluded_products | 排除未烧成器物、纯装饰陶瓷、玻璃/塑料/金属餐具、电炊具、二手/翻新品、租赁、独立盖/配件及摊位现场制造、烧成或维修。这些需要不同材料/物态、能源、组件或服务方法。多件餐具套装不是一件计数器物：依据证据将真实原始权益分解至每件声明器物，不再叠加套装总数；无此证据的套装不在本参考范围。顾客出行、保留交付后的洗涤/使用和处置不在零售服务内；零售商清洁、责任退回及废物仍在内。本摊位路线排除商店、互联网/邮购、自动售货及上门交易。有屋顶市场摊位及制造者自营摊位可纳入；后者仍须分开制造与零售交接点。 |
| representative_product | 不同制造者、器型及容量的完好烧成陶瓷餐具 |
| production_route | 矿物制备 -> 成型/干燥/施釉/烧成 -> 供应商发运 -> 运输/储存 -> 摊位陈列/销售 -> 保留交付及责任退货/废物关闭 |
| market_state | 全新完好烧成陶瓷餐具，实际坯釉、功能及随售组件按g声明 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的市场摊位全新烧成陶瓷餐具零售 |
| How much | 一件完整陶瓷餐具g的已履行原始交付权益 |
| How well | 完好、原验收合格及声明陶瓷配置与预定用途，记录原始验收条件 |
| How long or cycle | 原始队列至原始资格及责任废物完成关闭 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的市场摊位全新烧成陶瓷餐具零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g及坯体/釉/烧成/食品接触配置；供应商/批次/原始陶瓷器物ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；陶瓷器物数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 物品数量 | Item(s) | 一个Item(s)为一项原始权益的最终合格完整陶瓷器物履行；Q按c_output，不是实物交付、单陶瓷器物、退款或订单计数。 |
| m_units | all inventory rows |  |  | 仅按c_normalize归一化一次；独立采集全部原生活动及实际净/毛质量。不假定每件固定质量或材料密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 携带完整上游向量的供应商发运陶瓷器物 |
| starting_condition_role | 含商品上游的零售交接 |
| product_classification_scope | CPC3.0 62445 narrower |
| recursive_input_rule | 内部退回保留原ID与向量；不重复零售递归 |
| upstream_dataset_requirement | 精确g/交接点/哈希及固定上游分配证据；需要质量修正时须实际适用经验证测量记录 |
| disclosure | g及坯体/釉/烧成/食品接触配置；供应商/批次/原始陶瓷器物ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；陶瓷器物数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 在有人服务市场摊位完好交付、用于盛装食品或饮料的全新烧成陶瓷成品餐具，包括杯/马克杯、盘、碗和盛装器皿，涵盖陶器、炻器、瓷器，按实际声明为有釉或无釉。配置g识别功能、坯体组成、釉料/装饰、成型及烧成路线、实际尺寸和质量、预定食品接触用途及整体把手或随售盖。每件交付器物独立识别；作为该器物组成随售的盖纳入其配置。跨品牌、制造者、尺寸、颜色和容量适用；不得由单一商品案例限定。 排除未烧成器物、纯装饰陶瓷、玻璃/塑料/金属餐具、电炊具、二手/翻新品、租赁、独立盖/配件及摊位现场制造、烧成或维修。这些需要不同材料/物态、能源、组件或服务方法。多件餐具套装不是一件计数器物：依据证据将真实原始权益分解至每件声明器物，不再叠加套装总数；无此证据的套装不在本参考范围。顾客出行、保留交付后的洗涤/使用和处置不在零售服务内；零售商清洁、责任退回及废物仍在内。本摊位路线排除商店、互联网/邮购、自动售货及上门交易。有屋顶市场摊位及制造者自营摊位可纳入；后者仍须分开制造与零售交接点。 UNSD包含陶瓷家用器物（3722）及市场摊位贸易。Country Craft Market原站记载实际摊位销售功能性陶瓷器物；不证明所有准入配置的食品接触符合性、坯/釉配方或实测清单。 Tomlins制造者原站独立将声明陶瓷餐具系列与常规市场销售相连接；来源均不证明本方法的具体交易或数量性能。 | unsd-624; unsd-62445; country-craft; tomlins-market; tomlins-tableware |
| reference_gate | retail_service | 一个Item(s)指一项针对一件完整陶瓷器物g的原始商业权益e得到履行，恰连接一个在权益关闭后最终保留且原验收合格的器物p。替换履行同一e；额外免费补偿器物携带负担，但不增加Q。仅退款既不取消原验收也不改变实物保留。一个最终器物不能履行两个e；在新e下转售前，将退回/拒收原权益以未履行关闭。拒收、丢失、未决或销毁器物不得履行e。记录原始完好、承诺组件、实际预定用途及约定验收；不得虚构食品接触限值或符合性。功能、容量、质量和寿命不同，不因各计一件而功能等价。 |  |
| ceramic | goods; electricity; handling; ceramic_waste; ceramic_chain | 逐g记录坯体/釉料/装饰、烧成状态、预定食品接触用途、实际尺寸和净质量。供应商声明及现有适用符合性记录须对应g；市场案例本身不是合规证据。不预设常规迁移或破坏性试验。实际需要委托试验时，只准入精确且已审查的方法/配置/原生试验次数合同，并纳入source_gate全部资源及试样归属；销毁试样不进入合格Q，原商品负担只保留一次并进入实际残余物链。不得将试样释放外推为零售释放。用原ID及实际验收记录缺口、裂纹和破损。仅在精确接收合同下，接收方可将完整回收陶瓷载体（含附着釉）作为一个废物流接收。同原载体陶瓷碎片仍属于其实测质量；分离釉、其他材料、粉尘或清洁残余物须先有状态/介质特定子级卡才能完整。没有occurrence要求的方向释放证据，内含釉组分不构成基本流排放。子级转移前停止计父级质量；不得整器加碎片重复计数。普通陈列不要求新的使用周期实验。临时陈列器物仍为库存并保留累计资源。永久陈列将其继承向量经T一次移入K_display，由操作服务拥有并按capital以目标/全部用户全寿命陈列小时分配，不再次收取商品制造负担。后续处置保留剩余责任；旧陈列资产后续销售超出本全新商品范围，且只转移核对后的剩余向量。 |  |
| packing | bag; board_waste; paper_waste; board_chain; paper_chain | 逐实际牛皮纸袋ID/批次以净物料kg及互斥最终去向核对K_open+K_received+K_incoming=K_firstuse+K_unused_scrap+K_close_unused+K_unused_transfer；K_bag=K_firstuse+K_unused_scrap为含失败销售的原生消耗库存质量。首次使用指首次指定用于本零售队列，不是每次搬运/复用；复用纸袋不重新触发制造。期初/转入继承向量与新采购制造分开，未用期末/转出库存保留剩余向量；精确来源因子逐分层确定，不得给继承/复用袋套新制造因子。队列内复用只增加一次实际额外操作/清洁/资源；独立记录复用次数、劣化及最终废物。来源已含原包装不属于商户纸袋消耗。纸袋净皮重与包装器物毛重分开称量；陶瓷净质量不含任何包装。纸袋及其后续废物是一条实物谱系，不是两次物料采购。其他包裹/衬垫材料须先有各自卡才能完整；不预设包装发生。 |  |
| gates | all inventory rows | 商品从原料开采开始，纳入实际黏土/矿物制备、坯料混合、成型、干燥、施釉/装饰及每次烧成/复烧、整理、原随售组件及保护包装、资本、排放、损耗和截至供应商发运的运输。零售从该点开始，包含货运、摊位外储存、搭设/陈列/销售、支付、清洁、退回及责任废物。边界无缺口或重叠，包括制造者自营摊位。期初及外部转入库存保留原商品和累计向量。封闭队列顾客退回为内部移动，不是新增上游采购。排除消费者使用与洗涤；实际零售商清洁资源仍须纳入。 |  |
| source_gate | source-linked cards | 只有实际供应商或自营操作合同、配置、起止交接点、原生输出D>0、同期间完整资源向量B及哈希齐全时才准入有界商品/服务来源。B包括全部搭设/空闲/失败活动、人员、空间、设备制造/寿命/维护/报废、能源、水、实际材料/排放和废物。保留所有受益方驱动量。发票金额不是活动模型。缺少供应商资源时不能完整。实际确需委托试验时须使用方法/配置/运行特定原生输出，并完整计入人员/仪器/空间/能源/水/试剂/快递/残余物；不虚构例行实验发生。 |  |
| ownership | all inventory rows | 货运负责车辆/司机/燃料及精确道路组件；储存负责摊位外空间和已含公用资源；摊位空间负责摊位/遮棚及已含照明/清洁；操作服务负责人工及摊位空间未含的陈列工具。支付负责其互斥终端/远程组件。商品来源已含的坯体、附着釉/装饰、整体把手及随售盖不得另作采购输入。原保护包装属于商品。额外零售商包裹物或清洁物料若未含于经核实服务来源，须有各自材料/状态卡；不预设发生，也不得用牛皮纸袋卡代替其他材料。电力只负责全部服务因子未含的独立计量零售用电。后续包装与陶瓷废物处理各有一个归属。同时存在的独立资产可共计；同一实物组件不得有两个归属。 |  |
| occurrence | retail | 关闭前按场址、g、状态及暴露历史审计实际公用资源、包装、陈列耗材、清洁物质及释放。声称实测发生或有界未发生，只能依据实际经验证且同范围的原始测量/方法记录：保留精确方法/版本、对象/材料/条件适用性、方向物种/介质、原生单位、时间/暴露基准、仪器/校准、采样/调理、检出或定量界限及不确定性。累计界限对匹配且互不重叠暴露只应用一次；速率按其声明时间基准积分一次，不重复面积/时间因子。未知交换不等于零。库存/电表/归属记录可证明某采购活动未发生，但不能仅凭净质量不变证明相反方向材料释放均不存在。不预设新增实验或例行实验室活动。缺少这些记录时，条件特定发生状况保持不完整，直到取得精确适用经验证方法及实际证据。实际新增材料、废物、排放或损坏/不完整组件/组件移动在完整生产前须有状态特定原子卡与协议。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的市场摊位全新烧成陶瓷餐具零售 | required | scope_gate | foreground | retail_service |

### 过程：含商品上游的市场摊位全新烧成陶瓷餐具零售 (`retail`)

#### 输入

##### 产品流

###### 配置g的全新完好烧成陶瓷餐具 (`goods`)

供应商实物收货P/Q；一个计数项为一件完整陶瓷器物，其原包装来源已含。须符合gates/upstream的实际g特定上游来源。

- 选定流：配置g的全新完好烧成陶瓷餐具
- 流属性/单位：物品数量 / Item(s)
- 数量规则：P / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的结转完整陶瓷器物库存 (`opening`)

期初库存O/Q及原累计向量凭证；不赋予新生产因子。损坏库存采用实际记录状态和谱系，不使用此完好库存卡。

- 选定流：配置g的结转完整陶瓷器物库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：O / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 外部转入的配置g完整陶瓷器物库存 (`incoming`)

外部转入完整陶瓷器物I/Q，携带逐原ID商品及累计向量，不是新增制造，也不是队列内顾客退回。损坏或不完整组件转入须状态特定卡才能完整。

- 选定流：外部转入的配置g完整陶瓷器物库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：I / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 陶瓷器物货批道路货运服务 (`freight`)

按c_road计实际封闭行程载货活动A_target/Q，包括退货；经核实向量因子负责车辆/司机/燃料及全部空驶/失败路段。

- 选定流：陶瓷器物货批道路货运服务
- 流属性/单位：运输绩效 / tkm
- 数量规则：A_target / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 摊位外陶瓷器物储存空间服务 (`storage`)

指定储存交接点实际占用面积小时/Q及有界资源来源，与摊位分开。

- 选定流：摊位外陶瓷器物储存空间服务
- 流属性/单位：面积乘时间 / m2*h
- 数量规则：A_storage / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 市场摊位及遮棚占用服务 (`stall`)

包括搭设、陈列和清场的实际摊位面积小时/Q；来源负责其精确占用组件。

- 选定流：市场摊位及遮棚占用服务
- 流属性/单位：面积乘时间 / m2*h
- 数量规则：A_stall / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 陶瓷器物陈列及零售操作人工服务 (`handling`)

检查、配置核验、陈列、销售及索赔的责任人小时/Q；来源内工具按ownership界定。

- 选定流：陶瓷器物陈列及零售操作人工服务
- 流属性/单位：时间 / h
- 数量规则：H_handling / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 商户支付终端运行服务 (`payment`)


每个已履行权益的实际H_pay终端小时。本有界卡按c_services使用整个终端加远程V_payment/H_pay因子；零小时责任绝对向量仍明确保留。

- 选定流：商户支付终端运行服务
- 流属性/单位：时间 / h
- 数量规则：H_pay / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 计量低压电力 (`electricity`)

仅被全部有界服务来源明确排除的独立计量归属电力/Q。

- 选定流：计量低压电力
- 流属性/单位：能量 / kWh
- 数量规则：E_electricity / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 未涂布牛皮纸购物袋 (`bag`)

包括失败销售的商户新增袋实际消耗净质量/Q；没有此袋时以证据证明不适用。

- 选定流：未涂布牛皮纸购物袋
- 流属性/单位：质量 / kg
- 数量规则：K_bag / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 回收烧成陶瓷餐具废物处理链服务 (`ceramic_chain`)

每个唯一首次入链千克/Q计一次经核实精确复合陶瓷器物处理链；固定组成/配置及接收合同。按c_waste保留部分/失败资源；不机械拆分经核实完整陶瓷器物载体。

- 选定流：回收烧成陶瓷餐具废物处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_ceramic / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板处理链服务 (`board_chain`)

移除陶瓷器物盒纸板的唯一首次入链千克/Q及精确接收链；与陶瓷器物处理分开。

- 选定流：废弃纸板处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_board / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃牛皮纸处理链服务 (`paper_chain`)

仅实际产生时按c_waste计废牛皮纸袋唯一首次入链千克/Q。

- 选定流：废弃牛皮纸处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_paper / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

#### 输出

##### 产品流

###### 含商品上游的市场摊位全新烧成陶瓷餐具零售 (`retail_service`)


按reference_gate/c_output履行的一项原始权益，对应一件g的最终验收保留完整陶瓷器物。替换和免费补偿移动留在G/R及全部负担内，不增加Q。

- 选定流：含商品上游的市场摊位全新烧成陶瓷餐具零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的期末完整陶瓷器物库存 (`carry`)

C/Q及其精确原始和累计向量；期末库存不计Q，与其他转出互斥。

- 选定流：配置g的期末完整陶瓷器物库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的转出完整陶瓷器物库存 (`transfer`)

其他流出完好陶瓷器物T/Q，排除期末C及顾客G；保留原向量。实际损坏/组件转出须先有状态特定卡才能完整。

- 选定流：配置g的转出完整陶瓷器物库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：T / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

##### 废物流

###### 废弃烧成陶瓷载体 (`ceramic_waste`)


N_ceramic为实际废弃陶瓷餐具载体（完好器物或同一原ID的回收碎片，记录实际状态/组成）的净外部交接，实测总发运减同交接点接收方退回。产生J_ceramic独立，绝不因退回减少。实物废物输出不带处理向量。

- 选定流：废弃烧成陶瓷载体
- 流属性/单位：质量 / kg
- 数量规则：N_ceramic / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板陶瓷器物盒 (`board_waste`)


N_board为移除纸板陶瓷器物盒的净外部交接，即总发运减同交接点接收方退回。顾客保留包装不属于此废物；父子质量互斥。产生J_board另行记录。

- 选定流：废弃纸板陶瓷器物盒
- 流属性/单位：质量 / kg
- 数量规则：N_board / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃牛皮纸购物袋 (`paper_waste`)


N_paper为废牛皮纸袋净外部交接，即总发运减同交接点接收方退回；顾客保留袋不是废物。产生J_paper另行记录。

- 选定流：废弃牛皮纸购物袋
- 流属性/单位：质量 / kg
- 数量规则：N_paper / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | Applies to | Rule |
| --- | --- | --- |
| pool | all resource pools | 逐组件按c_target_resources仅用完整目标直接、总池、有据已剩余或完整已归属目标向量一条路径；V_target即同一X_target，绝非原生A。总B=R+sum完整Full+sum部分D；只有已剩余R不能证明原完整覆盖。完整受益者须同组件全向量及匹配全部需求均覆盖才移出；部分直接受益者保留，仅移除准确实测已覆盖同组件需求。D/B负担比不是物理需求计量。正剩余按组件固定驱动在全部剩余受益者间分配，保留完整闲置/搭设/失败及零原生活动绝对责任人。人工按人分钟，空间/照明按占用面积小时，本地设备按占用资产小时。远程组件按capital驱动及c_services实际目标事件组件归属，事件标签不足证明均质。原生A仍独立观测；A正时用目标V/A，A零时用责任绝对V/Q，两条互斥。已归属V不再分配或乘服务方因子。 |
| goods_vector | goods; opening; incoming; carry; transfer | 令S_O、S_P、S_I为互斥转入原器物ID集合，分别为期初库存、新采购供应商收货（包括替换/补偿采购）及外部保管转入。较早采购已列O或I时不得再列P；内部顾客退回不是转入身份。令S_C和S_T为互斥转出ID集合，分别为期末库存及其他全部外部库存转移。转出ID来自转入谱系；转入与转出集合不互斥。逐原ID u，M_u为只计一次的原制造至供应商发运向量；H_u为继承的较早零售保管向量，明确排除M_u及全部本期零售资源。P的H_u=0，除非独立原历史保管凭证另证。X_total仅为其他已归属服务/物料卡产生的本期零售向量。其留在库存的份额X_u按固定直接/剩余池驱动归属。V_in=sum over S_O union S_P union S_I (M_u+H_u)；V_out=sum over S_C union S_T (M_u+H_u+X_u)；V_service=V_in+X_total-V_out。其余消耗/损失/补偿/实际履约商品及责任资源留在V_service；不作避免生产抵扣。商品输入因子只含M_u+H_u，不含X_total；服务卡只含X_total。库存转出卡只携带一次实际M_u+H_u+X_u凭证。向量结果是核算对账，不是新增交换。拆解器物使父标记退役，按可追溯原组成向量将原向量一次转入不重叠实际子级；先分直接原组成/操作，再按upstream固定物理可用性层级分原剩余组件，不任意按子件数量等分。实际来源/子划分证据缺失时保留父级责任，不要求新具名审查方法合同。不得父子向量并存。 |
| upstream | goods | 先按直接计量资源细分实际制备、成型、干燥、施釉、烧成和整理。每个烧成批次保留全部烧成/冷却/空闲/启动/复烧资源及拒收装载。先分离窑炉资源组件。固定占用装烧体积m3乘暴露小时h（m3*h）并采用一致窑具/间距几何及实际装载图，适用于批次公共容量/占用组件。工艺热组件仅在实际坯/釉/装载/热周期证据证明其需求可由同一体积时间驱动代表时才适用；外部体积相同不足。否则按c_target_resources采用有证可唯一确立且可用的组件本征热需求，或仅在不能建立或使用代表性物理关系时固定按c_upstream_value对整个剩余组件池经济分配。正常可获取热参数/仪表暂缺仍为现场缺口，不能选经济法。对各适用物理组件，物理驱动分母包含全部产品及拒收器物，再将拒收器物负担按共同供应商发运交接点的完整器物数量归给其原g批次合格完整器物，零合格产出时保留责任绝对向量。空载/失败批次保留责任绝对向量；不得除零或丢弃。窑炉资本按全部用户实际全寿命烧成小时分配，耐火材料更换为capital下互斥维护组件。其他共享成型/整理池采用实际机器分钟，人工池采用人时，储存采用面积时，按pool保留搭设/空闲。同一交接点同质同材料/功能有用联合产出仅在质量代表该组件关系有证时，按同期间相同记录物态实测净质量分配；废物不占共产品份额，其产生阶段负责处理。实际采矿/矿物/化工共同组件先直接细分，再按c_target_resources采用代表性可用物理关系，否则同关口全部有用受益者固定执行c_upstream_value整池经济分配。不要求未来具名阶段方法研发/审批合同或建模者自由选法。独立有用热/电采用实际交付MJ份额（电kWh*3.6；热质量乘交付减返回焓差），全部有用产出及转换损失保留装置边界，不作替代或假定效率。继承向量保持，不再作为本期新投入负担重分。不得从通用常数推断干坯、烧成收率、釉组成、密度或灼烧损失。任何需要的湿/干/组成转换只准入实际适用经验证原方法及测量记录，包括采样估计量、调理、原生基准、校准和不确定性。缺少阶段/测量证据阻止完整，不虚构试验或因子。 |
| capital | freight; storage; stall; handling; payment | 每个实物独立组件c的完整制造/报废向量K_c按全部实际受益方寿命使用总量L_c分配，不按可用容量。寿命结束前使用有证据的全寿命估计，包括已观察和预计剩余使用；记录不确定性，每期更新并在退役时追补累计份额，使sum_j allocated K_cj=K_c。不得摊销掉未用容量：完整K_c及全部空闲/搭设运行资源按固定驱动量分给实际受益方。全寿命使用为零时将完整向量直接归属责任服务队列。驱动量：车辆为包括空驶的全寿命所有用户车辆公里（仅货运负责车辆资本、司机、燃料和维护）；建筑/遮棚/地面为全寿命所有用户占用平方米小时；各陈列支架/桌/架/终端为全寿命所有用户占用资产小时。整台服务器含内部部件按实测所有用户活跃CPU核小时；每个独立网络路由器/交换机按实测所有用户传输字节；独立存储设备按实测所有用户存储字节小时；单独归属机架/设施按占用机架位小时。这些为独立组件分母，绝不跨不同单位求和；整台服务器及已含部件不得同时计入。每个组件期间在按pool扣除直接归属后，使用相同组件特定全部受益方驱动量分配完整运行、空闲/搭设及维护向量。在同质事件池聚合前，将实际目标事件/处理区间连接每个组件驱动量；驱动量无法说明或取得时阻止来源准入。 道路基础设施是每个实际行驶路段及车道分配下由货运独立负责的组件，包含载货及空驶。须有路段特定原始来源合同，包含建设/报废向量K_road、实际路段长度及所含结构层/构筑物、使用寿命和全部用户全寿命车辆公里L_road（全部车辆类别，不能仅目标车流）。此处target_vehicle_km及目标等效轴公里指分配给货批之前整辆行程车辆在该路段的使用，绝非货物吨公里或已预分配货批份额。按K_road*target_vehicle_km/L_road分配，依据本资本规则使用已观察交通及有记录的剩余寿命预测并在退役时追补，完整保留未用容量。期间维护具有自身精确路段/作业/期间向量，以及按c_road_maintenance对实际路段/作业的原因组件分离，保留原物理方程、单位、适用域、校准和匹配全部用户观测；荷载组件使用实际适用轴载等效证据，不要求新具名审查方法合同；荷载组件按pool以目标等效轴公里/同期间全部用户等效轴公里分配；有证非荷载共同服务组件按全部用户实际路段车辆公里分配，作为candidate PCR约定。不虚构通用轴载指数、交通份额或道路因子。实际独立识别的专属作业优先直接归属。道路建设与维护向量只进入货运B一次；来源归属必须排除已包含在其他车辆/承运来源中的道路组件。缺少原始道路清单、原因组件证据、适用模型/系数、全部用户交通或载荷数据，使货运不完整；已成立适用物理法不能因正常缺数切换经济法。 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | 库存与合格输出 | 原始前景记录 | 原器物/组件ID；g/坯体/釉/装饰/成型/烧成/功能/容量/尺寸/随售盖/批次；O/P/I/G/R/C/T/retired；数量及净毛kg；原始权益e/实物p/验收/关闭；替换/补偿；退款与实物退回；原向量；状态/位置；实际碎片/组件分离/移动；方向材料交换；S_O/S_P/S_I/S_C/S_T；M_u/H_u/X_total/X_u及互斥来源证明 | 库存责任人逐原ID核验完整配置、裂纹缺口、状态和原验收证据，使用校准秤独立称无包装器物与货批毛重；将签字交付及实物退回连接e和原ID，退款另记。逐事件执行c_output/c_stock/c_vector；碎片/组件移动不重复父级负担。拒收但保留实物按实际状态列库存。外部转入须有原向量托管凭证。 | Item(s); kg | 每次收货/交付/退回/转出/关闭 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_sources | retail | 来源边界及资本 | 原始前景记录 | 供应商/合同/g/交接点/哈希；B/D/单位；直接/剩余驱动量；全部受益方；组件ID；寿命实际及预计使用/维护/退役追补；固定阶段分配合同；远程组件事件驱动连接；适用时精确质量/组成测量方法/审查/哈希；窑炉批次/装载图/各器物及窑具间距占用体积/暴露小时/拒收及空批/合格产出/复烧；烧成小时/耐火材料组件; original_B_reconstruction; complete_F; remaining_J; Full; partial_D; matched_covered_component_demand; remaining_d; actual_target_V; physical_usability_evidence; all_useful_outputs; same_gate_prices; twelve_month_values; stock_opening_production_dispatch_closing_transfer_vectors; dispatch_D;  kiln_resource_component; capacity_vs_thermal_scope; actual_body_glaze_load_cycle; representative_driver_evidence; actual_native_thermal_requirement;| 模型责任人核对原供应商资源分子/原生分母及每个组件交接点，按source_gate、upstream、capital准入；核对全用户寿命、完整资本守恒及未用容量归属。质量修正采用upstream要求的实际适用经验证原方法及测量；不预设试验发生。 核验upstream固定烧成分配及实测装载几何、全部受益方、拒收负担与窑炉资本；按ceramic核对现有食品接触用途证据而非预设迁移试验。  供应者/窑炉责任者提供upstream实际批次容量与热组件边界及原装载/热需求证据，不采用通用物料热常数或自动体积代理。 供应者/来源责任者签署实际物理可用性及组件需求证据，或c_upstream_value规定十二个月同关口价格/价值记录、全部有用产出去向及来源期初/生产/实际发运/期末/其他转移向量对账。保留原交易数量、价格、货币/参考价换算及不确定性，库存负担不重复计入发运。 | 组件/产出本征单位；货币；货币/产出单位 | 每次供应商/配置/来源期间变化 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_freight | retail | 道路运输 | 原始前景记录 | 行程/车辆/货批/路段ID；起止；载荷毛千克；载货/空驶公里；燃料/资源；直接分配；全部受益方吨公里; 道路路段/车道ID及含空驶的实际车辆公里；道路建设来源/哈希/已含组件/寿命；全车型寿命交通及剩余使用预测；维护作业/期间向量；已审查轴载等效方法/单位/系数；实测轴载及目标/全部用户等效轴公里；道路归属及纳入标记; road_work_cause_component_split; actual_model_equation_domain_calibration; LEF_reference_axle; all_class_axle_group_load_counts; E_remaining; matched_direct_demand; remaining_vehicle_km; original_B_Full_D_R; | 物流责任人将校准毛称重连接签字货批、GPS/里程计及来源B。分配前固定封闭行程，保留每段退货/失败/空驶。执行c_road；货运质量含携带包装，不同于陶瓷器物净质量。 物流责任人将GPS/里程计路段经过记录连接实际道路提供方原始清单及全部用户交通记录。道路来源准入前核实寿命驱动量/预测和期间维护方法；保留校准轴重记录或精确经验证原载荷记录、同方法全部用户分母及完整不确定性。对照承运/车辆来源边界核对道路组件ID；每个原未含道路向量仅加入行程B一次，保留原已含向量，缺少道路证据时标记不完整而非零。; 道路提供方工程责任人按c_road_maintenance提供实际原因/组件清单分割、校准轴载/交通/模型/LEF记录，全部车型及方向/车道/期间匹配，不重复分流因子；非荷载共同服务份额按PCR车辆公里约定，示例值不作实测系数。 | kg; km; tkm; vehicle-km; equivalent-axle-km | 每段路程及货批 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_activity | retail | 空间、人工、电力及支付 | 原始前景记录 | 场所/组件；占用m2；起止h；人工分钟；资产小时；电表kWh；授权/扣款/退款/失败类型事件ID及数量；远程资源 B/n；H_pay；V_terminal；按组件驱动归属B_e；n_e；V_remote；整体支付来源 V_payment/H_pay；零小时绝对向量；陈列器物ID/资产或库存归属/去向；校准回路读数及其他用户; target_event_IDs; exact_target_component_vectors; all_beneficiary_drivers; complete_F; partial_D; Full; matched_covered_demand; remaining_d; zero_activity_owner; homogeneity_component_comparison; shared_uncertainty; | 运营责任人记录全部搭设/空闲/清场/索赔时间与实测面积，以校准电表边界读数计量。支付责任人取得同类事件资源池及次数，不用费用替代。先解决组件归属，再执行pool/c_services，保留明确证实条件用电/支付未发生的证据；缺失证据不等于未发生。构造与卡片完全相同H_pay队列的整支付来源，远程向量只计一次，H_pay=0仍保留责任绝对向量。事件聚合前保留完整组件空闲/搭设资源及独立物理驱动记录。按ceramic核对永久陈列资产与临时销售库存互斥归属；不以额定功率估算实测用电。; 采全部实际目标事件组件驱动，按c_services重建V_remote；格B_e/n_e仅作诊断，除非实际组件均质及目标等值有证。逐部分直接组件提供匹配覆盖需求凭证，实际原生活动另存。 | m2*h; h; kWh | 每个班次和事件；边界时读表 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_packing | retail | 商户纸袋 | 原始前景记录 | 袋材料/批次；期初/接收/使用/废弃/期末；净皮重千克；来源已含组件；K_open/K_received/K_incoming/K_firstuse/K_unused_scrap/K_close_unused/K_unused_transfer；原制造及继承向量；复用周期；独立纸袋皮重与包装器物毛重 | 摊位责任人使用校准秤称实际未涂布牛皮纸袋，核对库存及包括失败销售的使用量。记录实际材料身份；其他聚合物/覆膜须另设卡。 按packing规则逐批核对互斥消耗/未用/转出和复用谱系；不按复用次数重复制造。 | kg | 每批/班次及异常 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_waste | retail | 废物产生及服务链进入 | 原始前景记录 | 废物/父/子ID；坯釉组成及实际状态；产生J；首次进入E；总发运/接收方退回；阶段接收/完成；W_open/W_close；kg；处理B/D；外部转入I；转换T_in/T_out；父退役与子质量；方向M_in/M_out物种/介质/方法/界限；净交付N；最终残余责任；完整回收陶瓷载体接收条件；碎片/釉/清洁残余物及实际释放 | 废物责任人用校准秤分别称陶瓷废载体、移除纸板与牛皮纸并核对接收记录及阶段交接点。分离子级进入前停止父级计量；经核实完整回收陶瓷载体不需人为拆分。零接收时仍保留失败/部分处理资源。逐实际转换/转入独立称重，执行完整c_waste方程，标记退役不是质量消失。采用occurrence要求的精确实际经验证条件交换记录；未知交换阻止完整。净交付N不同于J和E。按c_waste要求有证据的最终处理完成及全部下游资源。中间保管移交仅核对场所库存，并携带精确剩余向量及未了责任；不能证明最终去向，也不能据此形成完整结果。取得最终完成记录前，处理链保持不完整；不得留下无解释期末库存。按ceramic核对器物、碎片、釉及实际释放独占归属，不从内含组分质量推定排放。 | kg | 每次产生/发运/退回/接收/完成 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | all shared source components | 对适用共享来源组件，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已剩余来源须以R_k加全部原完整Full_ik及部分D_ik向量重建原B_k，并提供完整组件覆盖及匹配需求凭证；仅R_k不能证明全向量闭合。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。本PCR本期零售服务组件重建中，X_target=X_gross为纳入X_total的库存结转前毛向量；独立观测完整同范围本期原生A。仅goods_vector/c_vector在组装X_total后随转出原库存一次转移X_u。不得组件来源因子先扣该库存向量，V_out再扣一次。来源已报扣同一转出库存结转的净向量时，仅在有准确互斥携带组件ID及X_u凭证、可先重建毛X_total=净向量+该携带向量后再执行goods_vector单次扣除时准入；结转状态或重建缺失则不完整。上游goods组件分配同样保留生产向量，直至c_upstream_value分实际发运及库存，不在该阶段套零售库存结转。服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；库存/资源结转仅由goods_vector/c_vector对已组装本期向量执行，不在组件来源或双路径执行。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_road_maintenance | freight | 道路/来源责任者按工程作业记录、路面/结构状态及诊断病害原因分离实际作业组件，不按任意负担百分比分割。专属直接作业及匹配需求先移除。荷载剩余保留实际适用原路段/路面/车型/轴型模型、本征方程、系数来源/版本/哈希、荷载/结构/终态条件适用域、校准/验证及不确定性。适用模型采用荷载等效时，E_j=sum实际经过及轴组(n_axles*LEF_actual*segment_km)；LEF为相对声明参考轴的无量纲系数，E单位等效轴公里。采用实际轴组、轴距和校准载荷（车辆加货物）记录及匹配路面类型/结构/服务性，不能复制示例表系数或通用轴载指数。同路段/车道/方向及期间全部车型用同一方法；按pool计算V_load,j=R_load*E_remaining,j/sum_all_remaining E。交通已经限定车道/方向后不再乘分流比例。另有证据的非荷载共同服务作业固定V_common,j=R_common*remaining_vehicle_km_j/sum_all_remaining vehicle_km，为本PCR使用归属约定，不声称路面损伤相同。混合荷载/非荷载作业须有据组件清单分割，不能同一整向量套两条驱动。保留原资源B/Full/D/R闭合，货批分配前采用完整行程车辆使用驱动；道路V仅一次进入行程B。诊断、来源方程/系数、交通或校准缺失为实际证据不完整，不虚构新试验、系数或经济绕行。FHWA HCAS成本指导支持区分容量/荷载/病害责任，完整LCI向量拆分及非荷载车辆公里由candidate PCR制定。 | road_work_component; diagnosed_cause; original_model_equation; model_domain; coefficients_and_units; calibration; all_user_traffic; actual_axle_group_spacing_load; LEF; lane_direction_period; E_remaining; remaining_vehicle_km; original_B_Full_D_R | road_load_vector; road_common_vector | fhwa-hcas; fhwa-tmg-2022 |
| c_output | retail_service | Q为已履行原始权益ID e逐一加1之和，各连接一个最终验收保留完整陶瓷器物p；Q>0。替换及免费补偿保留全部负担和总移动ID，不新增e。真正独立新购买需要不同最终实物；仅退款既不改变实物R也不改变履行。非Q补偿输出记入实物台账。 | entitlement_IDs; final_article_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; ceramic_waste | 每个完整实物父ID按O+P+I+R=G+C+T+retired核对；I为外部转入库存，G/R为含替换/补偿的顾客总移动。保留拒收品仍按实际状态列C，不自动算损失。退役标记实际移至废物/损失或拆解，并须有去向证据；子级转移后不得再记另一实物流出。拆解后逐实际组件分别核对数量和实测质量，记录T_in/T_out及外部材料添加/释放；同一实物不得仍留父级台账。完整库存卡只接纳完好完整已声明g；损坏/不完整库存及独立组件须先有实际状态特定卡及原向量谱系才能完整。标记退役不产生商品制造或Q；scope_gate排除摊位重装/制造。陶瓷器物净质量与包装及货运毛质量分别核对；未知移动或外部交换仍不完整。 | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_upstream_value | goods | 对upstream每个经济组件k声明分离关口/期间、总B_k或有证据已剩余R_k及互斥完整/部分直接向量。原总量闭合重建为原B_k=R_k+sum原完整Full_ik+sum原部分D_ik；只有R不能证明完整覆盖。F仅保留同组件已完整归属且有证据证明该受益者任何部分均不留R者，F中X_i=Full_ik。其他全部实际有用剩余受益者组成J，包括部分直接产物；J中直接D_j只加一次，不据此移除整个产物。同一关口每个j属于J时固定采用v_j=q_j*p_j、s_j=v_j/sum_J v、X_j=D_j+R_k*s_j。sum_F Full+sum_J X须重建原B。金额份额不声称计量D已覆盖物理需求，不能据此扣物理驱动。q_j为各产出本征单位独立实测合格生产量，包括期末库存及为实际功能内部保留的有用产出；p_j为此前十二个完整月份匹配的无扭曲同关口本征单位平均价格，采用共同货币与价格基准。p_j采用共同货币/参考价格基准换算后的窗口内有据可比同关口总价值除对应实际销售本征数量；内部保留或未售产出采用有据代表性同功能关口交易。保留完整窗口逐月数量/价值、汇率及证据，核生产条件代表性；品牌、关联交易或供应限制价格扭曲须用有据同功能市场价值纠正，不能任选偏好报价。不能建立代表性可比十二个月关口价值时，对应池保持不完整；不能虚构价格或静默以零售出厂价替代中间产物价值。不允许处置废物价格、处置费、负负担、遗漏零/负价值有用产出或零价值分母；完成前须查明实际去向并为每个有用产出建立可辩护正价值，否则阻断该池。相同基本功能产物先分组估值，均质组内按实测同状态产出质量分向量，不按消费品牌溢价。全部组进入同一分母，仅加互斥分离后直接操作。量化有据实际关口价格变动及确有支持的物理替代法敏感性；不能仅为敏感性虚构物理系数。敏感性不替代固定基线。十二个月估值是本PCR固定约定，不是来源规定期间。供应者/来源责任人签署组件范围、物理关系可用性判断、产出去向、价值及全部成员闭合。按原批次核对继承期初向量加本期生产/直接操作向量与互斥发运、期末库存、其他转移向量。均质批次分拆携原生产份额，不能按水分改变后质量重新分配。生产损失及处理只一次留在有用产出；后续库存损失保留原队列责任。准入goods因子仅为实际发运V_dispatch除匹配实测发运完整器物数D；不得将全期间X除发运量后又结转未发库存。 | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; twelve_month_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; price_variability_sensitivity; supported_physical_sensitivity | X_output; goods_dispatch_factor | ghg-product-2011 |
| c_vector | goods; opening; incoming; carry; transfer | 按goods_vector定义互斥原制造M_u、历史保管H_u、本期X_total及转出集合。V_in=sum over S_O union S_P union S_I (M_u+H_u)；V_out=sum over S_C union S_T (M_u+H_u+X_u)；V_service=V_in+X_total-V_out；result=V_service/Q。物理P/Q、O/Q、I/Q分别使用自身M_u+H_u因子；C/Q、T/Q仅转走原凭证。其他输入构成X_total，不再次加到向量结果。 | S_O; S_P; S_I; S_C; S_T; M_u; H_u; X_total; X_u; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | 独立采集原生活动A_i（陶瓷器物、h、m2*h、kWh、tkm或kg）；卡活动为a_i=A_i/Q。V_i表示经pool分配的归属资源向量。对原生D_i>0及匹配资源B_i的精确来源，仅当B_i/D_i已经是精确适用因子时V_i=A_i*(B_i/D_i)；否则先分配组件向量，再于A_i>0时使用V_i/A_i。已归属V_i直接贡献V_i/Q，不再乘B_i/D_i。A_i=0时仍保留责任V_i/Q。卡原生总量为P、O、I、C、T陶瓷器物；A_target吨公里；A_storage、A_stall平方米小时；H_handling、H_pay小时；E_electricity千瓦时；K_bag千克；E_ceramic、E_board、E_paper唯一首次入链千克；N_ceramic、N_board、N_paper净外部废物交接千克。Q为已履行原始权益。g/1000转换为kg，minutes/60为h，kg*km/1000为tkm；若需陶瓷器物转千克，必须使用实际匹配净千克及陶瓷器物数，绝不用默认重量。 | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum实际载荷千克*载货公里/1000。分配前固定封闭行程和全部受益方。B为全部载货/空驶/空闲路段的车辆/司机/燃料/维护/资本向量；车辆资本按capital的所有用户车辆公里计算并仅进入B一次。逐同组件池按pool/c_target_resources区分完整Full与部分D及匹配已覆盖载荷距离，R按全部剩余同组件实际载荷距离d分配，V_j=D_j+R*d_j/sum_J d。完整本征A_target独立不变，不是剩余分配驱动。A_target>0时factor=V_target/A_target，资源贡献=factor*A_target/Q。已归属向量和责任内零载货失败行程直接用V_target/Q；扣除直接量后不重新分配完整B。卡活动A_target/Q始终为吨公里，绝非资源向量。 在直接/剩余分配前，将capital规定的实际路段道路建设及期间维护向量加入同一行程B；每个载货/空驶路段使用实际目标车辆公里和合同原生等效轴公里。这些为基础设施归属驱动量，不同于货物吨公里A_target；不得用货物吨公里替代道路全部用户分母或重复应用道路向量。记录供应商精确含道路/不含道路边界；已含道路承运来源不得再次加道路负担。道路来源覆盖未核实或缺少路段/交通/方法数据时阻止货运完整生产。 | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; component_ID; complete_F; partial_D; Full; matched_covered_load_distance; remaining_d; original_B_reconstruction; target_V;| A_target/Q and V_target/Q |  |
| c_services | storage; stall; handling; payment; electricity | A_storage和A_stall=sum独立交接点占用平方米*小时；H_handling=sum人小时；E_electricity为互不重叠归属电表千瓦时；H_pay=sum精确目标队列占用终端小时。先对每个远程组件使用其自身所有用户驱动量应用capital及pool。保留每个实际目标授权/扣款/退款/失败事件ID及pool/c_target_resources归属组件向量；V_remote为其互斥之和，排除终端/其他已归属组件。全用户类型事件格B_e及n_e仅供对账。仅逐组件实际任务/表计证据证明完整逐事件向量均质（含资本、闲置/失败资源及共同不确定性），且目标组件和等于目标次数_e*(B_e/n_e)时，才允许将已重建V_remote作该等值表示；同标签/服务方/结果不足以准入均值因子。组装B_e时不相加不同物理驱动量，也不重复组件向量。V_payment=V_terminal+V_remote且归属互斥。精确目标H_pay>0时定义整个支付因子f_payment=V_payment/H_pay；仅乘f_payment*(H_pay/Q)一次。此来源因子同时包含终端及远程资源；不得再附加V_remote。H_pay=0时在零原生小时旁明确保留责任绝对向量V_payment/Q；远程证据缺失是不完整，不是零。终端寿命及远程组件空闲/搭设始终按capital完整归属。 | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; actual_target_event_ids; target_component_vectors; all_beneficiary_component_drivers; component_homogeneity_proof; shared_uncertainty;| native_activities/Q and V_payment/Q |  |
| c_waste | ceramic_waste; board_waste; paper_waste; ceramic_chain; board_chain; paper_chain | 逐实物流s测量W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s。J为商品新产生废物，I为带继承向量的外部转入废物，T_in/T_out为边界内实际转化或分离转移，M_in/M_out为按occurrence独立测量或精确方法限定的方向外部质量交换，具名物种/介质及归属；未知项不为零。父级退役是标记事件：发生实际分离时，父质量通过T_out向互不重叠子T_in转移一次，不再将子质量加进J。经核实完整陶瓷器物载体不必机械拆分。废物输出卡是净外部交接N_s=gross_dispatch_s-receiver_returns_s，不是产生J_s；退回绝不从J扣除。N为同一交接点/期间实际重复移动相抵，E_s则为唯一首次入链质量。完整链因子B/D只对E_s应用一次；重发/内部阶段不重新触发。额外失败/部分V_s/Q仅在证明完整链因子未含时计入，接收质量为零也如此。按原ID记录阶段接收和最终完成F；完整处理关闭要求责任链内最终W_close=0且每条链最终处理完成有证据。中间保管移交可核对场所库存，并须携带精确剩余向量及未了责任；但不能证明最终处理完成，也不能删除责任。未完成阶段或缺最终去向使处理链及数据生产保持不完整，直至最后负责方的处理完成记录到位。输出仅携带实物N_s/Q，不带第二次处理向量。 | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | 不声称任何具体流UUID。参考物品数量及数量单位组支持已由留存官方直接记录核实；历史state100不代表新鲜远程状态。绑定每个实际流前须有官方直接响应及哈希绑定凭证；核实精确对象/状态/配置、方向/类型、参考属性/单位及存在时的基本流环境隔室。有官方中文名时须匹配。检索命中或历史批准不绑定身份。完成前全部具体卡及参考产品流身份均明确未核实。 | 官方原响应及凭证，或逐实例未核实完成清单 |
| q_measure | all protocols | 保留具名记录责任人、校准仪器量程/分辨率、原记录、重复测量和独立核对。将计数/质量/时间/来源不确定性及相关分配分母传播到结果；不虚构容差。依据实际测量不确定性核对差异，不强制残差归零。 | 签字日志、校准、不确定性及核对记录 |
| q_complete | all sources | 覆盖原完整队列及责任内索赔/废物关闭，包括搭设/空闲/失败。记录场址/时间/配置匹配、来源哈希、分配方法合同及明确发生/未发生证据。缺少资源、上游分配、身份或实际释放时明确保留缺口；候选方法不等于完整实测数据集。 | 来源与组件归属矩阵；完整性登记 |

## 9. 校验规则

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | 要求scope_gate范围内实际摊位交易及g。来源案例仅证明准入路线。 |
| v_reference | retail_service | 要求Q为正、原始合格交付及权益关闭、每个e恰一件最终完整陶瓷器物且每件最多履行一个e。替换/免费补偿留在实物台账及责任负担内，不增Q。父标记和子实物独立核对；拒收持有不作为废物移除。 |
| v_resources | all inventory rows | 要求完整来源交接点、固定阶段分配及寿命驱动量、每组件唯一归属、原向量计数、实际废物阶段及一次归一化。父子质量不可同时计数。缺失数据使生产不完整，不是零或通过。 |
| v_identity | all inventory rows | 声称流身份已核实前完成官方直读绑定及双语身份检查；未绑定方法不允许虚构UUID或声称完整TIDAS验证。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品上游的陶瓷器物市场摊位零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 精确g及准入摊位路线的已完成数据生产 |
| excluded_use | 单纯零售差额；整个CPC叶类；陶瓷器物寿命等价；未采集默认数据集 |
| required_metadata | g及坯体/釉/烧成/食品接触配置；供应商/批次/原始陶瓷器物ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；陶瓷器物数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |
| required_quality_disclosure | 未绑定身份、不完整来源、队列核对及不确定性；不代表发布批准 |
| update_trigger | 配置、路线、供应商、交接点、方法、发生状况或寿命证据改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0, group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位路线纳入；无定量因子 |
| unsd-62445 | official_guidance | UNSD CPC 3.0, subclass 62445; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62445 | 商品类3722的陶瓷家用器物及较窄餐具类；无数量因子 |
| country-craft | handbook | Country Craft Market, Our Vendors, Gift Ceramics Stall 30; https://countrycraftmarket.org/ | 实际市场摊位功能性陶瓷器物案例；不证明食品接触合规或本类别实测数量 |
| tomlins-market | handbook | Louise Tomlins Ceramics, Stockists and Sales Events; https://www.louisetomlinsceramics.com/stockists-and-sales-events | 制造者声明常规市场销售路线；不作为活动日程或实测清单证据 |
| tomlins-tableware | handbook | Louise Tomlins Ceramics, featured tableware; https://www.louisetomlinsceramics.com/ | 制造者系列包含陶瓷杯、碗及盛装器；不采用品牌、尺寸或成对销售限制 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 可建立并使用物理关系优先，不可用时采用经济价值等其他关系，并核实际价格代表性；知道物理机理不等于有可用分配关系。完整LCI应用及固定分支由PCR制定。 |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | 工艺热实际有用交付能量含量分配的替代方法依据；须计返回焓和全部有用产出，不引入默认效率。本PCR固定该已有独立能源池方法，完整对应LCI向量应用为自编政策。 |
| fhwa-hcas | official_guidance | https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | FHWA1997联邦道路成本分配研究执行摘要，2000年项目成本分配节。成本责任资料支持容量/荷载/病害区分，不是直接环境LCI分配标准；candidate PCR应用明确声明。 |
| fhwa-tmg-2022 | official_guidance | https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | FHWA交通监测指南2022附录F §§F.1–F.3：实际轴组/轴载计数、适用路面特定LEF、观察/预测交通及车道/方向匹配。不采用示例系数或通用轴载指数。 |
