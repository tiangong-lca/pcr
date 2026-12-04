---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-other-04578b79
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的市场摊位全新木制装饰物零售

## 1. 范围与适用性

可复用类别方法；执行所有投影交接点及采集规则。不从来源案例推断零售实测数量、合规门槛或产品寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-other-04578b79 |
| classification_refs | CPC 3.0 62446; narrower |
| covered_products | 在有人服务市场摊位完好交付、经雕刻或切割/锯花制成的全新无动力木制装饰成品。纳入实木及组装木制装饰物和其原随售整体支座或悬挂配件；实际木材树种、实木/层压/人造板构造、胶黏剂及涂层/饰面、装饰功能、尺寸、质量、含水状态和组件界定配置g。有涂层与无涂层器物、不同制造者、尺寸和设计构成可复用类别，不限品牌或SKU。以装饰而非承重、电气、玩耍或食品接触服务界定本边界。 |
| excluded_products | 排除家具、结构木制品、玩具、厨具、有动力器物、乐器、编结品、软木制品、二手/翻新品、独立替换件、租赁及摊位现场切割/雕刻/涂饰/修理。其功能、材料、排放或使用周期方法不同。多件套不是一个物件：每件独立交付物保留独立原始权益，否则不可分多件套不适用本参考。保留交付后的消费者交通/使用/处置在外；责任零售商退回、清洁和废物仍在内。商店、互联网/邮购、自动售货和上门交易不属本摊位路线。有顶棚及制造者自营摊位仍适用，但须明确制造/零售交接点。 |
| representative_product | 跨制造者、树种、构造及尺寸的完好木雕或木制锯花装饰成品 |
| production_route | 木材来源/制备 -> 切割/雕刻/组装/饰面 -> 供应商发运 -> 运输/储存 -> 摊位销售 -> 保留交付与责任废物关闭 |
| market_state | 全新完好木制装饰成品，构造、饰面、含水状态及原随售组件按g声明 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的市场摊位全新木制装饰物零售 |
| How much | 一件完整木制装饰物g的已履行原始交付权益 |
| How well | 完好、原验收合格及声明木制配置与预定用途，记录原始验收条件 |
| How long or cycle | 原始队列至原始资格及责任废物完成关闭 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的市场摊位全新木制装饰物零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g及树种/构造/饰面/含水/组件配置；供应商/批次/原始木制装饰物ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；木制装饰物数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 物品数量 | Item(s) | 一个Item(s)为一项原始权益的最终合格完整木制装饰物履行；Q按c_output，不是实物交付、单木制装饰物、退款或订单计数。 |
| m_units | all inventory rows |  |  | 仅按c_normalize归一化一次；独立采集全部原生活动及实际净/毛质量。不假定每件固定质量或材料密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 携带完整上游向量的供应商发运木制装饰物 |
| starting_condition_role | 含商品上游的零售交接 |
| product_classification_scope | CPC3.0 62446 narrower |
| recursive_input_rule | 内部退回保留原ID与向量；不重复零售递归 |
| upstream_dataset_requirement | 精确g/交接点/哈希及固定上游阶段合同；只有需要质量修正时才须精确已审查测量记录 |
| disclosure | g及树种/构造/饰面/含水/组件配置；供应商/批次/原始木制装饰物ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；木制装饰物数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 在有人服务市场摊位完好交付、经雕刻或切割/锯花制成的全新无动力木制装饰成品。纳入实木及组装木制装饰物和其原随售整体支座或悬挂配件；实际木材树种、实木/层压/人造板构造、胶黏剂及涂层/饰面、装饰功能、尺寸、质量、含水状态和组件界定配置g。有涂层与无涂层器物、不同制造者、尺寸和设计构成可复用类别，不限品牌或SKU。以装饰而非承重、电气、玩耍或食品接触服务界定本边界。 排除家具、结构木制品、玩具、厨具、有动力器物、乐器、编结品、软木制品、二手/翻新品、独立替换件、租赁及摊位现场切割/雕刻/涂饰/修理。其功能、材料、排放或使用周期方法不同。多件套不是一个物件：每件独立交付物保留独立原始权益，否则不可分多件套不适用本参考。保留交付后的消费者交通/使用/处置在外；责任零售商退回、清洁和废物仍在内。商店、互联网/邮购、自动售货和上门交易不属本摊位路线。有顶棚及制造者自营摊位仍适用，但须明确制造/零售交接点。 UNSD62446纳入319组木制品，UNSD624纳入市场摊位。Country Craft Market原文在明确摊位列出木雕和手工切割木制锯花工艺品。它证明实际路线和类别案例，不证明每一准入配置的树种、含水率、饰面组成、交易或清单。 | unsd-624; unsd-62446; country-craft |
| reference_gate | retail_service | 一个Item(s)指一项完整木制装饰物g的已履行原始商业权益e，关联权益关闭后最终保留且原验收合格的唯一物件p。替换履行同一e；额外免费补偿物承担负担但不增加Q。退款本身不取消原验收或实物保留。一物件不得履行两项e；退回/拒收原权益先关闭为未履行，才可按新e转售。拒收、丢失、未解决或毁坏物件不得履行e。记录原完好性、承诺组件、功能和验收条件。不同设计、尺寸、质量或寿命不因按件计数而功能等同。 |  |
| wood | goods; electricity; handling; wood_waste; wood_chain | 记录原始树种/木材来源、构造与实际组件组成、涂层/胶黏剂化学组成及固化状态、原配件、净质量和含水状态。不得使用通用木材密度、含水率或碳比例。木材、结合水及附着饰面保持在商品载体中，不是独立零售采购或排放。零售调理、吸湿/脱湿及饰面释放即使净质量不变也须按occurrence提供方向物种/介质证据。每个实际暴露区间采用独立审查通过的精确材料/饰面/温湿度/历史记录，给出每原物件及物种累计向内与向外kg，包括测量方法、空白、检测界限及不确定性；将匹配且不重叠的区间求和一次，不再乘时间或面积。速率记录只在明确原生速率单位及精确积分/几何方法时准入。不得把水质量损失当有机物或CO2释放。现有干基数据须有精确审查过的水分方法：干基w=(m_wet-m_dry)/m_dry对应m_dry=m_wet/(1+w)，湿基x=(m_wet-m_dry)/m_wet对应m_dry=m_wet*(1-x)；比例、采样估计量、调理和是否含饰面须一致。零售净质量变化不得重缩继承原制造向量。保留经核实上游生物碳来源、吸收、含量及释放归属，不再加吸收抵扣或假设永久储存。不预设常规破坏性实验；实际所需测试只准入完整source_gate原生试验合同，试样商品及残余责任不重复。木废载体可为带附着饰面/配件的完好物件，也可为同一原ID的回收碎片保持一个可测量载体，但仅限精确接收合同在同一交接点核实其实际组成及回收状态。此类经核实同合同碎片不要求机械拆分或重复卡。单独收集或转移且组成、物态、介质或接收条件不同的子级在完整前须独立原子卡，包括分离配件、饰面、空气粉尘或清洁残余物；整载体不得隐藏这些子级。记录实际质量，并从保留载体质量中扣除一次。先停止父级质量再计子级；不得从内含质量推定基本流释放。临时陈列保持库存。永久陈列将原向量经T一次转给操作服务K_display，按capital以全部用户全寿命陈列小时分配；后续旧资产销售不属全新商品范围，最终废物仍有责任。 |  |
| packing | bag; board_waste; paper_waste; board_chain; paper_chain | 逐原始从未使用牛皮纸袋ID u保留原始未用净质量m0_u（kg）：逐个直接称未用袋，以毛质量减去其实际称量容器皮重；另称批次质量核对，绝不替换为默认或推定逐ID质量。这是原记录含水/状态基准，不是干质量或当前已用袋质量。保管转移时保留m0_u；当前实物kg、水分交换及污染另行测量，不得替换m0_u。按此固定原始未用基准核对K_open+K_received+K_incoming=K_firstuse+K_unused_scrap+K_close_unused+K_unused_transfer。各K为对应ID集合的m0_u之和：各流入集合互斥，各流出/首次消耗集合互斥，但流出ID自然来自流入集合。K_firstuse指该ID完整历史中的首次使用，含失败销售；新队列不得重置标记。K_bag=K_firstuse+K_unused_scrap。已用袋不进入任何从未使用集合或K_bag。每个已消耗的从未使用ID仅计一次精确原制造加继承未计费用保管向量，未用期末/转出ID保留这些向量；排除来源已含原包装。以前已用袋仅携带有记录的未计费用剩余向量U_u，排除以前队列已计制造/保管。U_u按目标实际占用袋小时除以全部受益方实际加有记录预测剩余占用袋小时分配；仅对此剩余量适用capital的寿命估计、退役校正及零使用责任规则。已用期末/转出ID将未计剩余量转移一次。已归属已用袋剩余V_used/Q直接加入，绝不用K_bag乘新制造因子，也不二次分配；历史完全计费有证据的袋制造剩余为零，缺历史则不完整。当前复用操作/清洁仅由现有服务卡负责，不再次纳入U_u。按原ID记录复用、实物劣化及最终废物；已用袋与其废物是一条谱系。无包装木制商品单独称重；包装商品毛质量包含袋/其他包装，而袋称量毛质量仅含袋批次及其称量容器。其他材料须有自己的卡；不预设包装发生。 |  |
| gates | all inventory rows | 商品从实际森林/原料开采开始，包含适用的培育/采伐、土地利用及碳核算、锯材、干燥/调理、实木/板材制造、胶黏剂、切割/雕刻、组装、打磨、涂饰/固化、配件、保护包装、资本、损耗、排放及截至供应商发运的运输。零售从发运开始，含货运、摊位外储存、搭设/陈列/销售、支付、清洁、退回及责任废物；制造者自营也不得有缺口或重叠。期初/外部库存分别携带原制造及历史保管向量。内部顾客退回不新增采购。消费者陈列/使用在外；实际零售商清洁及方向物质交换仍在内。 |  |
| source_gate | source-linked cards | 只有实际供应商或自营操作合同、配置、起止交接点、原生输出D>0、同期间完整资源向量B及哈希齐全时才准入有界商品/服务来源。B包括全部搭设/空闲/失败活动、人员、空间、设备制造/寿命/维护/报废、能源、水、实际材料/排放和废物。保留所有受益方驱动量。发票金额不是活动模型。缺少供应商资源时不能完整。实际确需委托试验时须使用方法/配置/运行特定原生输出，并完整计入人员/仪器/空间/能源/水/试剂/快递/残余物；不虚构例行实验发生。 D>0仅为原生比率因子的要求。真实零产出责任来源保留原组件ID及准确绝对向量，排除于全部正产出比率分子之外并归属具名原因果队列，不相除、不虚造产出、不静默省略。归属或原Q未知时保留绝对量/不完整。 |  |
| ownership | all inventory rows | 货运负责车辆/司机/燃料及精确道路组件；储存负责摊位外空间及已含公用资源；摊位空间负责摊位/遮棚及已含照明/清洁；操作服务负责摊位空间未含的人工及陈列工具。支付负责互斥终端/远程组件。商品已含的木材、原涂层/胶黏剂、整体支座、原随售配件及包装不得再作采购。额外零售商包裹物或清洁物料未含于精确核实服务来源时须有独立材料/状态卡。电力仅负责全部服务因子未含的独立计量零售用电。每项实际释放及后续木材/包装废物链各有一个归属。同时发生的独立资产可共计，同一实物组件不得有两个归属。 |  |
| occurrence | retail | 关闭前按场址、g、状态及暴露历史审计实际公用资源、包装、陈列耗材、清洁物质及释放。声称实测发生或有界未发生，只能依据现有、独立审查通过且同范围的原始测量/方法记录：保留精确方法/版本、对象/材料/条件适用性、方向物种/介质、原生单位、时间/暴露基准、仪器/校准、采样/调理、检出或定量界限及不确定性。累计界限对匹配且互不重叠暴露只应用一次；速率按其声明时间基准积分一次，不重复面积/时间因子。未知交换不等于零。库存/电表/归属记录可证明某采购活动未发生，但不能仅凭净质量不变证明相反方向材料释放均不存在。不预设新增实验或例行实验室活动。缺少这些记录时，条件特定发生状况保持不完整，直到精确审查方法准入。实际新增材料、废物、排放或损坏/不完整组件/组件移动在完整生产前须有状态特定原子卡与协议。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的市场摊位全新木制装饰物零售 | required | scope_gate | foreground | retail_service |

### 过程：含商品上游的市场摊位全新木制装饰物零售 (`retail`)

#### 输入

##### 产品流

###### 配置g的全新完好木制装饰成品 (`goods`)

供应商实物收货P/Q；一个计数项为一件完整木制装饰物，其原包装来源已含。须符合gates/upstream的实际g特定上游来源。

- 选定流：配置g的全新完好木制装饰成品
- 流属性/单位：物品数量 / Item(s)
- 数量规则：P / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的结转完整木制装饰物库存 (`opening`)

期初库存O/Q及原累计向量凭证；不赋予新生产因子。损坏库存采用实际记录状态和谱系，不使用此完好库存卡。

- 选定流：配置g的结转完整木制装饰物库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：O / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 外部转入的配置g完整木制装饰物库存 (`incoming`)

外部转入完整木制装饰物I/Q，携带逐原ID商品及累计向量，不是新增制造，也不是队列内顾客退回。损坏或不完整组件转入须状态特定卡才能完整。

- 选定流：外部转入的配置g完整木制装饰物库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：I / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 木制装饰物货批道路货运服务 (`freight`)

按c_road计实际封闭行程载货活动A_target/Q，包括退货；经核实向量因子负责车辆/司机/燃料及全部空驶/失败路段。

- 选定流：木制装饰物货批道路货运服务
- 流属性/单位：运输绩效 / tkm
- 数量规则：A_target / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 摊位外木制装饰物储存空间服务 (`storage`)

指定储存交接点实际占用面积小时/Q及有界资源来源，与摊位分开。

- 选定流：摊位外木制装饰物储存空间服务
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

###### 木制装饰物陈列及零售操作人工服务 (`handling`)

检查、配置核验、陈列、销售及索赔的责任人小时/Q；来源内工具按ownership界定。

- 选定流：木制装饰物陈列及零售操作人工服务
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

K_bag/Q为按原袋ID的原始未用净kg计的首次消耗（首次使用加未用报废），含失败销售；原始未用毛质量减实际称量容器皮重，不是当前已用袋质量。首次使用贯穿全部队列不可重置。已用袋仅按packing将有凭证未计剩余V_used/Q直接归属，不作为新材料质量或新制造；当前复用操作/清洁仅计于其服务卡。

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

###### 回收木制装饰成品废物处理链服务 (`wood_chain`)

E_wood/Q为wood规定的经核实精确木制载体处理链的唯一首次进入kg；原ID、完整或回收碎片状态、实际组成及接收合同固定。同合同同载体回收碎片不机械拆分；单独收集/转移且组成、状态、介质或接收条件不同的子级须独立卡，质量与链资源归属不重叠。按c_waste保留部分/失败资源，不重复首次进入或完整链因子。

- 选定流：回收木制装饰成品废物处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_wood / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板处理链服务 (`board_chain`)

移除木制装饰物盒纸板的唯一首次入链千克/Q及精确接收链；与木制装饰物处理分开。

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

##### 基本流

###### 来自空气的水蒸气 (`vapour_in`)

仅计wood/c_exchange精确同条件来源所记录的穿过零售物件边界的实际方向水蒸气交换；不含供水购买、商品内含水或废物转移水。累计kg一次求和，不从湿质量差推定或增加干燥试验。

- 选定流：来自空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：W_vap_in / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange`
- 来源：

#### 输出

##### 产品流

###### 含商品上游的市场摊位全新木制装饰物零售 (`retail_service`)


按reference_gate/c_output履行的一项原始权益，对应一件g的最终验收保留完整木制装饰物。替换和免费补偿移动留在G/R及全部负担内，不增加Q。

- 选定流：含商品上游的市场摊位全新木制装饰物零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的期末完整木制装饰物库存 (`carry`)

C/Q及其精确原始和累计向量；期末库存不计Q，与其他转出互斥。

- 选定流：配置g的期末完整木制装饰物库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的转出完整木制装饰物库存 (`transfer`)

其他流出完好木制装饰物T/Q，排除期末C及顾客G；保留原向量。实际损坏/组件转出须先有状态特定卡才能完整。

- 选定流：配置g的转出完整木制装饰物库存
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

###### 废弃木制装饰物载体 (`wood_waste`)

N_wood为实际废弃木制装饰物载体的净外部交接（实测总发运减同交接点接收方退回）。载体可为完好物件，或同一原ID且按wood经同一精确接收合同核实实际组成/回收状态的一组回收碎片；不要求机械拆分。组成/状态/介质/接收条件不同且单独收集或转移的子级须独立卡，从本载体质量扣除一次。产生J_wood独立，绝不因退回减少。实物输出不带处理向量。

- 选定流：废弃木制装饰物载体
- 流属性/单位：质量 / kg
- 数量规则：N_wood / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板木制装饰物盒 (`board_waste`)


N_board为移除纸板木制装饰物盒的净外部交接，即总发运减同交接点接收方退回。顾客保留包装不属于此废物；父子质量互斥。产生J_board另行记录。

- 选定流：废弃纸板木制装饰物盒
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

##### 基本流

###### 释放到空气的水蒸气 (`vapour_out`)

仅计wood/c_exchange精确同条件来源所记录的穿过零售物件边界的实际方向水蒸气交换；不含供水购买、商品内含水或废物转移水。累计kg一次求和，不从湿质量差推定或增加干燥试验。

- 选定流：释放到空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：W_vap_out / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_exchange`
- 来源：

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | all resource pools | 逐准确组件k在分配前固定原来源/版本/关口/期间、全部受益者I、目标成员及capital/c_road实际原生驱动。F仅含完整直接观测向量Full及匹配全部物理需求一起移出的受益者；J=I减F保留部分直接受益者，其互斥部分直接向量为T_j。毛池R=B-sum_F Full-sum_J T；已有剩余模式凭原扣除及需求移除回执直接用同一R，不能再扣。对J内j独立实测同一组件/覆盖区间d_remaining,j=d_total,j-d_covered,j，再X_j=T_j+R*d_remaining,j/sum_J d_remaining；完整直接受益者只获Full。另一组件直接作业不移除本组件需求，不能由资源金额比例推覆盖需求。已归属准确目标X直接用，不另加直接量或份额。要求数量非负、全用户/闲置覆盖及sum_all X=B。R=0不除法，正R但剩余需求零/未知时保留具名原因果绝对责任及分配不完整。完整原生服务A仍独立观测，不以d_remaining替代；目标因子V_target/A乘A/Q只得一次V_target/Q，A=0的正X直接保留V_target/Q不虚造活动。保留来源版本及原队列更正，不转嫁无关后期队列。 共用人工用实际人小时、空间用占用面积小时、设备用占用资产小时，组件寿命驱动按capital。支付以c_services为准确权威实施，本规则不恢复全服务方均值。目标本期向量先组装再按goods_vector结转，继承组件向量分开保留；已有净来源须准确结转回执或重建转出前状态，绝不再次扣C/T。 V_target为实际目标X_j组件向量之和，不是额外资源或第二次分配。 | ghg-product-2011 |
| goods_vector | goods; opening; incoming; carry; transfer | 令S_O、S_P、S_I为互斥转入原器物ID集合，分别为期初库存、新采购供应商收货（包括替换/补偿采购）及外部保管转入。较早采购已列O或I时不得再列P；内部顾客退回不是转入身份。令S_C和S_T为互斥转出ID集合，分别为期末库存及其他全部外部库存转移。转出ID来自转入谱系；转入与转出集合不互斥。逐原ID u，M_u为只计一次的原制造至供应商发运向量；H_u为继承的较早零售保管向量，明确排除M_u及全部本期零售资源。P的H_u=0，除非独立原历史保管凭证另证。X_total仅为其他已归属服务/物料卡产生的本期零售向量。其留在库存的份额X_u按固定直接/剩余池驱动归属。V_in=sum over S_O union S_P union S_I (M_u+H_u)；V_out=sum over S_C union S_T (M_u+H_u+X_u)；V_service=V_in+X_total-V_out。其余消耗/损失/补偿/实际履约商品及责任资源留在V_service；不作避免生产抵扣。商品输入因子只含M_u+H_u，不含X_total；服务卡只含X_total。库存转出卡只携带一次实际M_u+H_u+X_u凭证。向量结果是核算对账，不是新增交换。 S_C/S_T仅对有匹配接收方/向量回执的可恢复原库存或实际状态特定组件转出抵扣，绝不抵扣履行、销毁或不可恢复失败。先组装X_total，各X_u仅在V_out扣一次。精确证实已扣X_u的服务来源原样保留，或重建转出前毛向量再单扣；不得在组件及整体重复结转。 | ghg-product-2011 |
| upstream | goods | 先按直接观察细分实际林业、锯材、干燥、制作、涂饰及包装资源。选择固定驱动前先逐资源组件分开。实际人工用人分钟，已占用储存/容量服务用实测面积时；机器占用分钟及干燥/调理实际装载体积m3乘暴露h（统一计间距/支承，含全部装载受益方及拒收物）仅为容量/占用驱动。只有独立机理或受控证据证明实际状态/周期及该组件强度使这些占用单位成为可用因果需求时，才可用于该特定运行组件。它们本身不能将电力、轴功或加热/蒸发能源分给不同树种、含水状态、温度或干燥需求。先直接计量/细分实际组件资源，否则按physical_source_basis采用独立可用的实际物理热/能量负载，须有实际装载、选择性水分/脱除量、温度/物态历史和完整显热/潜热/蓄积/损耗/基础需求覆盖及独立验证。不能推定通用单位脱水热量、每机器分钟或体积小时等能耗。只有固有物理分配不可用时才触发现有整池economic_source_pool，通常缺热量/仪表/物态证据仍为missing_field_evidence。保留全部启动/空闲/失败资源及原拒收责任。拒收物专属负担按共同供应商发运交接点完整器物数量归给原g批次合格器物；零合格产出保留责任绝对向量。资本和维护按capital采用各自完整全部用户全寿命及期间驱动。共同关口绝干木质量键仅准入提供相同材料功能、物理可比的有用产出，且特定来源组件确由守恒共同木材吞吐或在实际状态下独立证实相同组件强度控制，须原机理/受控证据。仅同树种/木料不证明功能可比，也不证明加工/热需求因果。涂层/非木组件另计，采用wood精确选择性水分方法；不符合该门的组件按physical_source_basis或固有不可用时economic_source_pool处理。实物废弃为废物，不自动成为有价值共产品。不同林业服务、混合材料产出、化工共产品、热/电及其他异功能剩余产出，仅在实际贡献唯一识别且可用时按physical_source_basis处理。整剩余池物理关系固有不能建立或不能使用时采用已固定economic_source_pool；可取得但缺失的计量/产出/验证/价值为missing_field_evidence，不能切换分支或要求新方法合同。未决分支按原工程师/保管者证据记allocation_basis_unresolved。上游来源须有实际来源/土地利用/碳范围，不使用通用碳抵扣或固定转换。不虚构实验发生或默认木材配方。仅将上述实际适用、已满足组件门的分支作为pool实际服务组件需求，独立匹配完整/部分已覆盖和剩余工作；干燥拒收物先参加实际装载需求，其责任向量再一次归回原g合格队列。仅上述可比功能/因果吞吐门通过后，有界绝干木生产键按R=B-sum_all Direct_j；X_j=Direct_j+R*m_dry,j/sum_all useful m_dry执行，包含全部有用成品库存；仍共同机理之外的直接作业不移除受益者。R=0不除法，正R但有效需求缺失/非正时保留绝对量/不完整。全部分支携带原在制/期初向量，按原批次/组件核对实际有用生产、发运、成品库存、其他转出及责任损失。仅V_actual_dispatch除同关口匹配原生D_dispatch，不用完整生产除更小发运量，不重分继承库存。原B为直接扣除前完整来源；有证已有剩余R保留原扣除/需求回执不变，或重建B再单扣。准确完整已分配产出向量保留原版本/库存范围，不再分份。 共同供应商发运关口的合格器物数包含全部已验收待发成品库存及已发运器物，不是较小的实物发运计数。 | ghg-product-2011 |
| capital | freight; storage; stall; handling; payment | 每个实物独立组件c的完整制造/报废向量K_c按全部实际受益方寿命使用总量L_c分配，不按可用容量。寿命结束前使用有证据的全寿命估计，包括已观察和预计剩余使用；记录不确定性，每期更新并在退役时追补累计份额，使sum_j allocated K_cj=K_c。不得摊销掉未用容量：完整K_c及全部空闲/搭设运行资源按固定驱动量分给实际受益方。全寿命使用为零时将完整向量直接归属责任服务队列。驱动量：车辆为包括空驶的全寿命所有用户车辆公里（仅货运负责车辆资本、司机、燃料和维护）；建筑/遮棚/地面为全寿命所有用户占用平方米小时；各陈列支架/桌/架/终端为全寿命所有用户占用资产小时。整台服务器含内部部件按实测所有用户活跃CPU核小时；每个独立网络路由器/交换机按实测所有用户传输字节；独立存储设备按实测所有用户存储字节小时；单独归属机架/设施按占用机架位小时。这些为独立组件分母，绝不跨不同单位求和；整台服务器及已含部件不得同时计入。每个组件期间在按pool扣除直接归属后，使用相同组件特定全部受益方驱动量分配完整运行、空闲/搭设及维护向量。在同质事件池聚合前，将实际目标事件/处理区间连接每个组件驱动量；驱动量无法说明或取得时阻止来源准入。 道路基础设施是每个实际行驶路段及车道分配下由货运独立负责的组件，包含载货及空驶。须有路段特定原始来源合同，包含建设/报废向量K_road、实际路段长度及所含结构层/构筑物、使用寿命和全部用户全寿命车辆公里L_road（全部车辆类别，不能仅目标车流）。此处target_vehicle_km及目标等效轴公里指分配给货批之前整辆行程车辆在该路段的使用，绝非货物吨公里或已预分配货批份额。按K_road*target_vehicle_km/L_road分配，依据本资本规则使用已观察交通及有记录的剩余寿命预测并在退役时追补，完整保留未用容量。期间维护/修复按road_components，采用实际工程原因/组件及适用载荷响应/非载荷服务驱动。道路向量先入行程B一次，再归属货物，不留给未指定未来维护合同。缺原清单、载荷/用户证据仍不完整。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| road_components | freight | 实际路段建设/报废资本、匹配完整服务寿命全用户车公里及目标路段车公里，保留既有候选共同道路服务分配约定，并有剩余寿命预测/不确定性/调整；这不是通用轴载损伤定律。实际使用且其他来源未含桥/隧保留在责任分子。期间维护/修复先按实际工程作业/原因/组件清单拆分并直接归属可分工作。载荷相关路面/结构组件采用独立有据适用路段路面/病害/结构载荷响应或轴当量模型，校准实际车辆加货载轴重/轴组与通行次数，匹配同路段/车道/方向/期间和完整全用户类别/载荷谱。准入ESAL模型的驱动为sum_axle_groups(实际通行次数*适用LEF*路段实驶km)，各LEF须匹配实际轴组、路面类型/厚度或结构数及终端服务能力/有效域，不用通用指数或示例因子。非载荷/天气/共同服务维护采用全用户实测同路段车公里，作为声明的候选服务约定。载荷/非载荷清单拆分须来自实际工程作业/原因记录或独立有据物理组件模型，不以建模者自选总费用/资源B百分比拆分。逐组件向量核至完整道路责任，再将目标车辆资源只入闭合趟次一次，随后按pool/c_road分给货物。缺组件拆分、载荷模型/数据、用户覆盖或原关口时保留具名绝对责任及不完整，不能省道路或把未知载荷组件改称非载荷。FHWA HCAS支持载荷/容量/病害区分，TMG支持实际轴载/LEF观测；两者不直接建立此全清单约定或验证实际道路模型。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | 库存与合格输出 | 原始前景记录 | 原物件/组件ID；g/树种/来源/构造/饰面/胶黏剂/含水状态/功能/尺寸/原配件/批次；O/P/I/G/R/C/T/retired；数量及净毛kg；原权益e/实物p/验收/关闭；替换/补偿；退款与实物退回；S_O/S_P/S_I/S_C/S_T；M_u/H_u/X_total/X_u；状态/位置；碎片/组件移动；方向材料交换；继承原始及历史向量；本期组件向量；匹配C/T回执；carry_applied_status；子件组成谱系；父级剩余责任；实际共同接收 | 库存责任人逐原ID核验完整配置、裂纹缺口、状态和原验收证据，使用校准秤独立称无包装器物与货批毛重；将签字交付及实物退回连接e和原ID，退款另记。逐事件执行c_output/c_stock/c_vector；碎片/组件移动不重复父级负担。拒收但保留实物按实际状态列库存。外部转入须有原向量托管凭证。 按实际目标组件归属、独立匹配剩余工作及原子件/库存/结转回执执行固定pool/goods_vector/road_components；全服务方均值仅作诊断。 | Item(s); kg | 每次收货/交付/退回/转出/关闭 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_sources | retail | 来源边界及资本 | 原始前景记录 | 供应商/合同/g/交接点/hash；B/D/单位；直接/剩余驱动；所有受益方；组件ID；实际/预测全寿命使用/维护/退役校正；固定阶段分配合同；远程组件事件驱动；实际木材来源/树种/土地利用/碳边界；干燥批次装载体积/间距/支承/暴露小时/全部装载/拒收/合格器物；实际饰面/胶黏剂；精确水分/方向交换方法/审查/hash；source_mode；complete_Full_all；partial_direct_vectors；独立实测同组件全部/已覆盖/剩余需求；全部受益ID；target_membership；actual_target_X；carry_applied_status；转出前或已有净回执；原期间版本；子件原组成向量；父级剩余共同向量；实际拆件工作；真实整组共同接收回执；实际资源组件ID；容量与能源功能区分；实际树种含水温度装载历史；独立实测物理热能需求；显热潜热蓄积损耗基础项；等强度或守恒吞吐证据；可比产出功能；匹配已覆盖及剩余热负载 | 模型责任人对source_gate/upstream/capital逐核原始资源分子、原生分母和各组件交接点，核对全部用户全寿命与完整资本守恒。按wood核对原来源、实测装载、固定分配、水分基准、采样估计与条件交换原记录；缺失阻止完整，不新增默认测试。 按实际目标组件归属、独立匹配剩余工作及原子件/库存/结转回执执行固定pool/goods_vector/road_components；全服务方均值仅作诊断。 体积/时间或绝干质量分份前审查upstream组件适用门；占用不证明能源需求，缺热记录不准选择经济法。 | 原生来源单位 | 每次供应商/配置/来源期间变化 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_upstream | retail | goods | 上游来源分支/库存原件 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | 来源工程师及保管者逐实际共同阶段记录全部有用产出功能/状态、原向量、upstream固定分支和一手物理证据或固有不可用；实测全部实际有用产出数、组件工作或适用绝干木质量及适用水分和economic_source_pool同年关口价值、直接组件及原在制/成品/实际发运向量。核全部产出资源及供接回执，可用输入暂缺仍为现场缺口，不是未来选法。 | 实际产出/组件原生单位；kg；kg干物质；货币/原生产出 | 逐来源/阶段变化及期间/库存闭合 | 完整原生产队列及库存 | 实际供应阶段及全部有用接收者 | per reference flow | 一手方程/校准、全产出/向量/库存及量价闭合 |
| cp_freight | retail | 道路运输 | 原始前景记录 | 行程/车辆/货批/路段ID；起止；载荷毛千克；载货/空驶公里；燃料/资源；直接分配；全部受益方吨公里; 道路路段/车道ID及含空驶的实际车辆公里；道路建设来源/哈希/已含组件/寿命；全车型寿命交通及剩余使用预测；维护作业/期间向量；已审查轴载等效方法/单位/系数；实测轴载及目标/全部用户等效轴公里；道路归属及纳入标记；source_mode；complete_Full_all；partial_direct_vectors；匹配已覆盖及剩余吨公里；工程作业原因组件向量；载荷/非载荷拆分证据；实际全用户轴组载荷次数；LEF适用域及验证 | 物流责任人将校准毛称重连接签字货批、GPS/里程计及来源B。分配前固定封闭行程，保留每段退货/失败/空驶。执行c_road；货运质量含携带包装，不同于木制装饰物净质量。 物流责任人将GPS/里程计路段经过记录连接实际道路提供方原始清单及全部用户交通记录。道路来源准入前核实寿命驱动量/预测和期间维护方法；保留校准轴重记录或精确经验证原载荷记录、同方法全部用户分母及完整不确定性。对照承运/车辆来源边界核对道路组件ID；每个原未含道路向量仅加入行程B一次，保留原已含向量，缺少道路证据时标记不完整而非零。 按实际目标组件归属、独立匹配剩余工作及原子件/库存/结转回执执行固定pool/goods_vector/road_components；全服务方均值仅作诊断。 | kg; km; tkm; vehicle-km; equivalent-axle-km | 每段路程及货批 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_activity | retail | 空间、人工、电力及支付 | 原始前景记录 | 场所/组件；占用m2；起止h；人工分钟；资产小时；电表kWh；授权/扣款/退款/失败类型事件ID及数量；远程资源 B/n；H_pay；V_terminal；按组件驱动归属B_e；n_e；V_remote；整体支付来源 V_payment/H_pay；零小时绝对向量；陈列器物ID/资产或库存归属/去向；校准回路读数及其他用户；全部组件受益ID；目标成员；准确目标X；匹配组件已覆盖和剩余需求；source_mode；转出前或已有净回执；零活动归属；原队列Q | 运营责任人记录全部搭设/空闲/清场/索赔时间与实测面积，以校准电表边界读数计量。支付责任人取得同类事件资源池及次数，不用费用替代。先解决组件归属，再执行pool/c_services，保留明确证实条件用电/支付未发生的证据；缺失证据不等于未发生。构造与卡片完全相同H_pay队列的整支付来源，远程向量只计一次，H_pay=0仍保留责任绝对向量。事件聚合前保留完整组件空闲/搭设资源及独立物理驱动记录。按wood核对永久陈列资产与临时销售库存互斥归属；不以额定功率估算实测用电。 按实际目标组件归属、独立匹配剩余工作及原子件/库存/结转回执执行固定pool/goods_vector/road_components；全服务方均值仅作诊断。 | m2*h; h; kWh | 每个班次和事件；边界时读表 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_packing | retail | 商户纸袋 | 原始前景记录 | 原袋ID/材料/批次；原始未用状态与时间；实际称量容器ID/皮重；袋加称量容器毛kg；m0_u及独立批次数/质量核对；当前袋净kg及含水/污染；首次使用不可变历史标记；K_open/K_received/K_incoming/K_firstuse/K_unused_scrap/K_close_unused/K_unused_transfer的互斥ID集合；原制造/未计保管向量；已用袋U_u及过去已计凭证；目标/全部用户占用袋小时及剩余预测/退役校正；V_used；期末/转出剩余凭证；包装商品毛kg | 摊位责任人用校准秤分别记录实际称量容器皮重和每个原始未用袋加其容器毛质量，相减得m0_u；以独立实测批次质量和实际袋数核对原逐ID记录之和及仪器不确定性，无原记录不填默认重量。按原ID保留首次使用历史，逐事件核对packing未用集合，当前水分/污染/物态质量另账。已用袋核实历史已计/未计剩余凭证和占用小时，按packing固定规则归属V_used，核对期末/转出未计剩余一次传递；不再次计制造或服务卡内当前清洁。实际最终废物质量由cp_waste计量，不用m0_u代替。 | kg | 每批/班次及异常 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_waste | retail | 废物产生及服务链进入 | 原始前景记录 | 废物/父/子ID；木材/饰面/配件组成及实际状态；产生J；首次进入E；总发运/接收方退回；阶段接收/完成；W_open/W_close；kg；处理B/D；外部转入I；转换T_in/T_out；父退役与子质量；方向M_in/M_out物种/介质/方法/界限；净交付N；最终残余责任；完整回收木制载体接收条件；碎片/饰面/清洁残余物及实际释放 | 废物责任人用校准秤分别称木制废载体、移除纸板与牛皮纸并核对接收记录及阶段交接点。分离子级进入前停止父级计量；经核实完整回收木制载体不需人为拆分。零接收时仍保留失败/部分处理资源。逐实际转换/转入独立称重，执行完整c_waste方程，标记退役不是质量消失。采用occurrence要求的精确现有已审查条件交换记录；未知交换阻止完整。净交付N不同于J和E。按c_waste要求有证据的最终处理完成及全部下游资源。中间保管移交仅核对场所库存，并携带精确剩余向量及未了责任；不能证明最终去向，也不能据此形成完整结果。取得最终完成记录前，处理链保持不完整；不得留下无解释期末库存。按wood核对物件、碎片、饰面及配件及实际释放独占归属，不从内含组分质量推定排放。 | kg | 每次产生/发运/退回/接收/完成 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_exchange | retail | 水蒸气方向交换 | 原始实测或经核实原始来源 | 原物件/树种/构造/饰面/状态ID；暴露区间；温湿度/历史；物种/介质；累计向内kg/向外kg；原方法/版本/审查/hash；空白/仪器/校准/检测界限/采样估计/不确定性；source_boundary_owner | 物料责任人逐物件/区间核对wood要求的现有精确原方法及累计方向kg记录，匹配温湿度、涂饰和时间历史。保留原测量边界与空白/分析装置储存校正、代表性与不确定性，不能用净质量稳定证明无交换。来源须直接为该物件区间累计kg，或含明确已审查缩放到该区间的估计量；本规则不自行按质量、时间或面积倍乘。原样品测量如改变物件，其商品/残余物单独归属，不重复向目标商品外推。不存在有效记录则未知而不填零。 | kg | 每个实际不重叠暴露区间 | 原队列至责任关闭 | 实际物件及现场条件 | 每参考流 | 原始hash、命名责任人、校准与条件匹配审查、方向界限及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail_service | Q为已履行原始权益ID e逐一加1之和，各连接一个最终验收保留完整木制装饰物p；Q>0。替换及免费补偿保留全部负担和总移动ID，不新增e。真正独立新购买需要不同最终实物；仅退款既不改变实物R也不改变履行。非Q补偿输出记入实物台账。 | entitlement_IDs; final_article_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; wood_waste | 每个完整实物父ID按O+P+I+R=G+C+T+retired核对；I为外部转入库存，G/R为含替换/补偿的顾客总移动。保留拒收品仍按实际状态列C，不自动算损失。退役标记实际移至废物/损失或拆解，并须有去向证据；子级转移后不得再记另一实物流出。拆解后逐实际组件分别核对数量和实测质量，记录T_in/T_out及外部材料添加/释放；同一实物不得仍留父级台账。完整库存卡只接纳完好完整已声明g；损坏/不完整库存及独立组件须先有实际状态特定卡及原向量谱系才能完整。标记退役不产生商品制造或Q；scope_gate排除摊位重装/制造。木制装饰物净质量与包装及货运毛质量分别核对；未知移动或外部交换仍不完整。 | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_vector | goods; opening; incoming; carry; transfer | 按goods_vector定义互斥原制造M_u、历史保管H_u、本期X_total及转出集合。V_in=sum over S_O union S_P union S_I (M_u+H_u)；V_out=sum over S_C union S_T (M_u+H_u+X_u)；V_service=V_in+X_total-V_out；result=V_service/Q。物理P/Q、O/Q、I/Q分别使用自身M_u+H_u因子；C/Q、T/Q仅转走原凭证。其他输入构成X_total，不再次加到向量结果。 | S_O; S_P; S_I; S_C; S_T; M_u; H_u; X_total; X_u; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | 独立采集原生活动A_i（木制装饰物、h、m2*h、kWh、tkm或kg）；卡活动为a_i=A_i/Q。V_i表示经pool分配的归属资源向量。对原生D_i>0及匹配资源B_i的精确来源，仅当B_i/D_i已经是精确适用因子时V_i=A_i*(B_i/D_i)；否则先分配组件向量，再于A_i>0时使用V_i/A_i。已归属V_i直接贡献V_i/Q，不再乘B_i/D_i。A_i=0时仍保留责任V_i/Q。卡原生总量为P、O、I、C、T木制装饰物；A_target吨公里；A_storage、A_stall平方米小时；H_handling、H_pay小时；E_electricity千瓦时；K_bag千克；E_wood、E_board、E_paper唯一首次入链千克；N_wood、N_board、N_paper净外部废物交接千克。W_vap_in和W_vap_out为c_exchange下方向水蒸气千克。Q为已履行原始权益。g/1000转换为kg，minutes/60为h，kg*km/1000为tkm；若需木制装饰物转千克，必须使用实际匹配净千克及木制装饰物数，绝不用默认重量。 | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum实际载荷千克*载货公里/1000。分配前固定封闭行程及全部受益者。将road_components实际建设/维护各向量加入完整车辆/司机/燃料/资本B一次，含全部载货/空驶/空闲/失败路段。逐准确组件应用pool，将完整/部分直接向量与该同组件实际已覆盖及剩余货物吨公里需求配对，不能扣直接量后仍用完整需求分剩余；另一组件直接作业不移除这里的吨公里。卡A_target始终为独立实测完整原生货物吨公里，不是剩余驱动或资源向量。A_target>0用准确V_target/A_target乘A_target/Q一次；零活动正责任向量保留绝对量。已有剩余/已有目标归属来源凭原回执保留，不再扣除/分份。道路在分给货批前用整车路段公里或适用载荷驱动，不以货物吨公里作道路关口分母；已含道路来源不再加道路负担。缺组件/道路/用户证据仍不完整。 | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; complete_Full_all; partial_direct_vectors; matching_covered_remaining_tkm; road_component_cause_models | A_target/Q and V_target/Q | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_services | storage; stall; handling; payment; electricity | A_storage和A_stall=sum独立关口占用平方米*小时；H_handling=sum人小时；E_electricity为互不重叠归属电表千瓦时；H_pay=sum准确目标队列占用终端小时。逐互斥终端/远程组件保留准确来源/版本/关口/期间、全部实际受益事件/运行ID及目标成员。先capital再pool，使用各组件固定物理驱动及匹配完整/部分已覆盖需求；V_remote仅累加实际目标X_j，绝不用target_count_e*(B_e/n_e)。全服务方事件均值B_e/n_e及次数仅为对账诊断，即使事件标签看似同质也不是目标资源因子。不相加不同物理驱动，每组件只出现一次。V_payment=V_terminal+V_remote。目标组件组装后按goods_vector只结转一次本期资源，保留准确转出前/已有净回执。准确目标H_pay>0时f_payment=V_payment/H_pay，再f_payment*(H_pay/Q)=V_payment/Q一次；绝对向量是互斥等价路径，不能追加。H_pay=0保留原原因果队列责任V_payment/Q，不虚造小时；归属/Q未知或组件证据缺失时保留绝对量/不完整。全部组件空闲/搭设/失败及寿命资源保持归属。 | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; all_component_beneficiary_IDs; target_membership; actual_target_X; matching_covered_remaining_demand; carry_applied_status; exact_outgoing_vectors; original_cohort_Q; exclusive_path | native_activities/Q and V_payment/Q |  |
| c_waste | wood_waste; board_waste; paper_waste; wood_chain; board_chain; paper_chain | 逐实物流s测量W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s。J为商品新产生废物，I为带继承向量的外部转入废物，T_in/T_out为边界内实际转化或分离转移，M_in/M_out为按occurrence独立测量或精确方法限定的方向外部质量交换，具名物种/介质及归属；未知项不为零。父级退役是标记事件：发生实际分离时，父质量通过T_out向互不重叠子T_in转移一次，不再将子质量加进J。经核实完整木制装饰物载体不必机械拆分。废物输出卡是净外部交接N_s=gross_dispatch_s-receiver_returns_s，不是产生J_s；退回绝不从J扣除。N为同一交接点/期间实际重复移动相抵，E_s则为唯一首次入链质量。完整链因子B/D只对E_s应用一次；重发/内部阶段不重新触发。额外失败/部分V_s/Q仅在证明完整链因子未含时计入，接收质量为零也如此。按原ID记录阶段接收和最终完成F；完整处理关闭要求责任链内最终W_close=0且每条链最终处理完成有证据。中间保管移交可核对场所库存，并须携带精确剩余向量及未了责任；但不能证明最终处理完成，也不能删除责任。未完成阶段或缺最终去向使处理链及数据生产保持不完整，直至最后负责方的处理完成记录到位。输出仅携带实物N_s/Q，不带第二次处理向量。 | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |
| c_exchange | vapour_in; vapour_out | W_vap_in=匹配记录中累计向内水蒸气质量（kg）之和；W_vap_out=匹配记录中累计向外水蒸气质量（kg）之和；分别按原物件及不重叠区间求和，各除Q一次。累计记录已经积分，不再乘时间/面积/质量；正反方向不以净差抵销。商品/废物内含水随其载体移动，不进入这两个基本流；已含于服务来源的同一物件边界交换须先从该来源移除再用本卡，未知拆分不完整。缺少完整条件来源不准把W设零；其他物种及实际粉尘须各有状态/介质特定卡。 | cumulative_inward_kg; cumulative_outward_kg; object_IDs; exposure_intervals; source_boundary_owner; Q; cp_exchange | W_vap_in/Q and W_vap_out/Q |  |
| economic_source_pool | 物理不可分剩余有用来源全部产出 | 仅在upstream的physical_allocation_unusable准入，不能因可取得记录缺失而用。结果前固定实际共同生产关口/期间、全部有用产出及功能/本征单位、直接组件及受益者。R_k=B_k-sum_all D_ik；产品i价值v_i=sum_l q_il*p_il，采用同关口实测有用批量（含有用库存）及同币种/基准日期有据非负可比净关口价，按匹配完整生产年度数量加权。从真实独立合同或同产品/状态可比市场扣实测下游成本建立关口价值，拒绝任意关联/品牌影响或将木制装饰物零售价套材料/能源共产品。已售/转移/未售有用产出同样计价。X_ik=D_ik+R_k*v_i/sum_all v，全部有用产品参加整个剩余池。不混用不同用户物理/经济权重，不以处置费计价值、不将有用产出改废物、不默认零值或替代信用。R=0不除法，正R但总价值缺失/非正时保留绝对量/不完整，数量或剩余负值须更正。分离后直接作业仍保留产品于共同分母。要求sum_all X=B、准确原生量/同关口值和upstream原库存/实际发运闭合；原期间量价/资源更正须更新全部同原始已售/持有受益者。对相同完整有用产出集披露年度实测关口价最低/最高敏感性，不以较低敏感性结果选其他基准方法。此全向量政策采用GHG先物理后经济逻辑，不是通用因果证明。 独立证实真实零关口价值的有用产出仍明确留在全产出集合，v_i=0且总分母为正时经济权重为零；不得虚构正价格或删产出。缺失/不可靠值不是真零。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | 货物上游来源池 | 在upstream固定组件需求/绝干木分支及独立细分之后，只有一手机理方程或独立受控证据能在实测工况下唯一确定各实际产出j的非负同组件原生需求d_total,kj时，才准入物理来源依据。加性d_total,kj=a_kj*q_j是一种形式，a单位为组件原生资源/产出原生单位；非线性方程仅在无需建模者另选交互/基础份额即可确定贡献时准入。固定联产比或仅总量非线性定律不能识别各需求。独立U_k须在事前固定计量/模型不确定性内与sum_all d_total,kj对账，包含全部有用产出、库存、失败及基础/闲置组件。系数/函数须一手方程定位、单位、实际有效域及独立验证，只有观察拟合不够。守恒不能唯一确定时须受控独立变化识别，不能虚构独立观察。实体服务组件按pool完整/部分直接覆盖和匹配剩余同组件原生需求处理，不把负担向量比例当已覆盖实体工作。剩余J采用X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj，完整直接覆盖者仅获Full；要求数量/剩余非负且sum_all X_kj=B_k。组件/单位分开，R=0不相除，正R但需求缺失/零则保留绝对量/不完整。共同生产池中的产品专属直接作业，不使产品退出仍共同的机理；供方过程工程师记录实际机理/约束及独立证据，来源保管人提供原始产出/表计/库存/价格，数据作者绑定准确来源哈希，记录physical_basis_usable、physical_allocation_unusable或allocation_basis_unresolved。固有共同交互或受限联产使产出专属物理贡献不可用时触发已固定整池economic_source_pool，通常可用计量缺失仍属现场证据缺口。供方签名、缺方便表计或结果偏好不能选择分支。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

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
| v_reference | retail_service | 要求Q为正、原始合格交付及权益关闭、每个e恰一件最终完整木制装饰物且每件最多履行一个e。替换/免费补偿留在实物台账及责任负担内，不增Q。父标记和子实物独立核对；拒收持有不作为废物移除。 |
| v_resources | all inventory rows | 要求完整来源交接点、固定阶段分配及寿命驱动量、每组件唯一归属、原向量计数、实际废物阶段及一次归一化。父子质量不可同时计数。缺失数据使生产不完整，不是零或通过。 |
| v_identity | all inventory rows | 声称流身份已核实前完成官方直读绑定及双语身份检查；未绑定方法不允许虚构UUID或声称完整TIDAS验证。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品上游的木制装饰物市场摊位零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 精确g及准入摊位路线的已完成数据生产 |
| excluded_use | 单纯零售差额；整个CPC叶类；木制装饰物寿命等价；未采集默认数据集 |
| required_metadata | g及树种/构造/饰面/含水/组件配置；供应商/批次/原始木制装饰物ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；木制装饰物数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |
| required_quality_disclosure | 未绑定身份、不完整来源、队列核对及不确定性；不代表发布批准 |
| update_trigger | 配置、路线、供应商、交接点、方法、发生状况或寿命证据改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0, group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位路线纳入；无定量因子 |
| unsd-62446 | official_guidance | UNSD CPC 3.0, subclass 62446; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62446 | 319组木制品及更窄木雕/锯花装饰类；无数量因子 |
| country-craft | handbook | Country Craft Market, Our Vendors, Stall16 and Stall104; https://countrycraftmarket.org/ | 木雕与手工切割木制锯花实际摊位案例；不证明树种、饰面或类别实测数量 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard（2011），第8–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分/可用物理后经济分配层级；有界木材/服务约定及全清单实施是候选PCR政策，不是通用物理因果、GHG背书或实际材料/交换验证。 |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | 基础容量与载荷增量、维护/修复病害贡献区分；原文为费用责任指南，不是全清单标准。本PCR明确要求实际工程组件拆分，非载荷车公里全清单法为候选约定，不以费用份额换资源。 |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | 实际轴组/载荷谱/动态称重及有效域匹配ESAL/LEF输入；轴重含车辆与货物，匹配车道/方向覆盖。不采用表中示例、通用幂指数或未验证路面模型。 |
