---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-for-lighting
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的市场摊位全新完整市电装饰灯具零售

## 1. 范围与适用性

可复用类别方法；执行所有投影交接点及采集规则。不从来源案例推断零售实测数量、合规门槛或产品寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-articles-for-lighting |
| classification_refs | CPC 3.0 62443; narrower |
| covered_products | 在市场摊位以未连接电源成品交付、用于室内家居照明的全新完整市电装饰灯具，包括台式、吊式和壁式配置。配置g声明灯具功能、安装形态、实际材料组成、额定电压/频率、连接形式、光源技术及随售光源/驱动器/灯罩是整体还是可更换。明确允许跨品牌、型号和尺寸；不以商户、产地、风格、灯座、功率或任意尺寸限制资格。完整指具备该销售配置承诺的全部组件，不要求包含另行销售的灯泡。 |
| excluded_products | 排除散装灯泡、独立部件、电池/太阳能灯具、非电照明、工业/街道/特殊性能照明、二手/翻新品、租赁及摊位现场制造/改线。这些需要不同的能源储存、组件、安全或加工方法。安装后照明服务及顾客安装/出行/使用/处置不在本零售服务内；零售商演示及责任退货/废物仍在内。本摊位路线排除商店、互联网/邮购、自动售货及上门交易。有屋顶的市场摊位可纳入。 |
| representative_product | 跨品牌和声明g的完整市电装饰灯具 |
| production_route | 原料/组件制造 -> 完整灯具组装 -> 供应商发运 -> 运输/储存 -> 摊位演示/销售 -> 保留交付及责任退货/废物关闭 |
| market_state | 全新完整市电灯具，交付时未连接电源，实际随售组件按g声明 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的市场摊位全新完整市电装饰灯具零售 |
| How much | 一项完整灯具g的已履行原始交付权益 |
| How well | 完整、原验收合格及声明电气配置，记录原始验收条件 |
| How long or cycle | 原始队列至原始资格及责任废物完成关闭 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的市场摊位全新完整市电装饰灯具零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g及材料/电气/组件配置；供应商/批次/原始灯具ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；灯具数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 物品数量 | Item(s) | 一个Item(s)为一项原始权益的最终合格完整灯具履行；Q按c_output，不是实物交付、单灯具、退款或订单计数。 |
| m_units | all inventory rows |  |  | 仅按c_normalize归一化一次；独立采集全部原生活动及实际净/毛质量。不假定每套固定质量或材料密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 携带完整上游向量的供应商发运灯具 |
| starting_condition_role | 含商品上游的零售交接 |
| product_classification_scope | CPC3.0 62443 narrower |
| recursive_input_rule | 内部退回保留原ID与向量；不重复零售递归 |
| upstream_dataset_requirement | 精确g/交接点/哈希及固定上游阶段合同；只有需要质量修正时才须精确已审查测量记录 |
| disclosure | g及材料/电气/组件配置；供应商/批次/原始灯具ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；灯具数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 在市场摊位以未连接电源成品交付、用于室内家居照明的全新完整市电装饰灯具，包括台式、吊式和壁式配置。配置g声明灯具功能、安装形态、实际材料组成、额定电压/频率、连接形式、光源技术及随售光源/驱动器/灯罩是整体还是可更换。明确允许跨品牌、型号和尺寸；不以商户、产地、风格、灯座、功率或任意尺寸限制资格。完整指具备该销售配置承诺的全部组件，不要求包含另行销售的灯泡。 排除散装灯泡、独立部件、电池/太阳能灯具、非电照明、工业/街道/特殊性能照明、二手/翻新品、租赁及摊位现场制造/改线。这些需要不同的能源储存、组件、安全或加工方法。安装后照明服务及顾客安装/出行/使用/处置不在本零售服务内；零售商演示及责任退货/废物仍在内。本摊位路线排除商店、互联网/邮购、自动售货及上门交易。有屋顶的市场摊位可纳入。 UNSD支持商品组465及市场摊位。Bath市场原站证明市场摊商销售灯具，不证明此拟定类别的电气规格或实测清单。 | unsd-624; unsd-62443; bath-shops; bath-market |
| reference_gate | retail_service | 一个Item(s)指一项针对一套完整灯具g的原始商业权益e得到履行，恰连接一个在该权益关闭后最终保留且原验收合格的实物p。替换履行同一e；额外免费补偿实物携带负担，但不增加Q。仅退款既不取消原验收也不改变实物保留。一个最终实物不能履行两个e；在新e下转售前，将较早退回/拒收权益以未履行关闭。拒收、丢失、未决或销毁实物不得履行e。记录原始完整性、声明电气配置、状态及约定验收；不得规定虚构合规门槛。功能、光输出、寿命及配置不同，不因各计一套而功能等价。 |  |
| lighting | goods; electricity; handling; luminaire_waste; luminaire_chain | 逐g记录实际声明供电电压/频率、光源化学组成、随售驱动器/灯罩/光源配置及验收证据，不虚构门槛。演示用电在实际零售回路按时间关联读数及可追溯校准计量；含待机/失败演示，并按pool分开回路其他用户。不以额定瓦数估算千瓦时，也不由流明/功率标签推断功能等价。记录样品/演示实物归属及去向：后续销售保留累计负担；永久留用演示资产按capital采用所有用户全寿命演示小时及完整退役追补，不得重复收取售出商品因子和完整资产。来源内光源/驱动器及独立移除部件有互斥身份和负担。破损时根据精确供应商证据记录实际完好/破碎状态、组成及内含危险物质；不假定无汞。精确接收合同可将整套破损灯具作为一个复合载体接收；拆除光源、玻璃碎片、电子部件或释放物质须先有各自状态/介质特定卡和方法才能完整，并停止已计父质量。不得因载体含汞或其他物质便另计一次基本流释放；须按occurrence取得实际方向释放证据。 库存永久指定为演示资产时，记录一次T转出，将其原商品及累计向量从销售库存池移入K_demo；不得又将P/Q乘同一原始因子计入销售队列。操作服务负责K_demo，并按capital以目标演示小时除以全部用户寿命演示小时分配。暂时演示但仍属待售库存的实物则保留原向量和实际演示资源直到保留销售/转出，不再收一次制造资本负担。资产后来出售时只转移有记录尚未分配剩余向量，关闭并追补原资本台账，并将其已使用状态记录为本新商品范围以外。 |  |
| gates | all inventory rows | 商品从原料开采/种植开始，纳入实际玻璃/金属/聚合物/电子加工、光源/驱动器制造、组装、整理、原随售组件及包装、资本和截至供应商发运的运输。零售从该点开始，包含货运、摊位外储存、搭设/陈列/演示/销售、支付、退回及责任废物。边界无缺口或重叠。期初和外部转入库存保留原商品及累计向量。封闭队列顾客退回为内部移动，绝非新增上游采购。排除消费者使用电力；纳入零售商演示电力。 责任废物的终止交接点为有证据的最终去向及下游资源完成；中间保管转移不缩短该边界。 |  |
| source_gate | source-linked cards | 只有实际供应商或自营操作合同、配置、起止交接点、原生输出D>0、同期间完整资源向量B及哈希齐全时才准入有界商品/服务来源。B包括全部搭设/空闲/失败活动、人员、空间、设备制造/寿命/维护/报废、能源、水、实际材料/排放和废物。保留所有受益方驱动量。发票金额不是活动模型。缺少供应商资源时不能完整。实际确需委托试验时须使用方法/配置/运行特定原生输出，并完整计入人员/仪器/空间/能源/水/试剂/快递/残余物；不虚构例行实验发生。 D>0仅为原生比率因子的要求。真实零产出责任来源保留原组件ID及准确绝对向量，排除于全部正产出比率分子之外并归属具名原因果队列，不相除、不虚造产出、不静默省略。归属或原Q未知时保留绝对量/不完整。 |  |
| ownership | all inventory rows | 货运负责车辆/司机/燃料及精确道路组件；储存负责摊位外空间和已含公用资源；摊位空间负责摊位/遮棚及已含照明/清洁；操作服务负责人工及摊位空间未含的演示/陈列工具。支付负责其互斥终端/远程组件。商品来源已含的随售光源/驱动器/灯罩不得再次作为独立输入采购。实际额外演示光源或保护包装若未包含于经核实服务来源，须有各自材料/状态卡；不预设其发生。电力卡只负责全部服务来源未含、独立计量的零售演示及其他零售电力。原包装属于商品；后续废物处理须有唯一记录归属。同时存在的独立资产可共计；同一实物组件只有一个归属。 |  |
| occurrence | retail | 关闭前按场址、g、状态及暴露历史审计实际公用资源、包装、演示耗材、清洁物质及释放。声称实测发生或有界未发生，只能依据现有、独立审查通过且同范围的原始测量/方法记录：保留精确方法/版本、对象/材料/条件适用性、方向物种/介质、原生单位、时间/暴露基准、仪器/校准、采样/调理、检出或定量界限及不确定性。累计界限对匹配且互不重叠暴露只应用一次；速率按其声明时间基准积分一次，不重复面积/时间因子。未知交换不等于零。库存/电表/归属记录可证明某采购活动未发生，但不能仅凭净质量不变证明相反方向材料释放均不存在。不预设新增实验或例行实验室活动。缺少这些记录时，条件特定发生状况保持不完整，直到精确审查方法准入。实际新增材料、废物、排放或损坏/不完整组件/组件移动在完整生产前须有状态特定原子卡与协议。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的市场摊位全新完整市电装饰灯具零售 | required | scope_gate | foreground | retail_service |

### 过程：含商品上游的市场摊位全新完整市电装饰灯具零售 (`retail`)

#### 输入

##### 产品流

###### 配置g的全新完整市电装饰灯具 (`goods`)

供应商实物收货P/Q；一个计数项为一套完整灯具，其原包装来源已含。须符合gates/upstream的实际g特定上游来源。

- 选定流：配置g的全新完整市电装饰灯具
- 流属性/单位：物品数量 / Item(s)
- 数量规则：P / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的结转完整灯具库存 (`opening`)

期初库存O/Q及原累计向量凭证；不赋予新生产因子。损坏库存采用实际记录状态和谱系，不使用此完好库存卡。

- 选定流：配置g的结转完整灯具库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：O / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 外部转入的配置g完整灯具库存 (`incoming`)

外部转入完整灯具I/Q，携带逐原ID商品及累计向量，不是新增制造，也不是队列内顾客退回。损坏或不完整组件转入须状态特定卡才能完整。

- 选定流：外部转入的配置g完整灯具库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：I / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 灯具货批道路货运服务 (`freight`)

按c_road计实际封闭行程载货活动A_target/Q，包括退货；经核实向量因子负责车辆/司机/燃料及全部空驶/失败路段。

- 选定流：灯具货批道路货运服务
- 流属性/单位：运输绩效 / tkm
- 数量规则：A_target / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 摊位外灯具储存空间服务 (`storage`)

指定储存交接点实际占用面积小时/Q及有界资源来源，与摊位分开。

- 选定流：摊位外灯具储存空间服务
- 流属性/单位：面积乘时间 / m2*h
- 数量规则：A_storage / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 灯具演示及零售操作人工服务 (`handling`)

检查、配置核验、演示、陈列、销售及索赔的责任人小时/Q；来源内工具按ownership界定。

- 选定流：灯具演示及零售操作人工服务
- 流属性/单位：时间 / h
- 数量规则：H_handling / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_activity`
- 来源：

###### 未涂布牛皮纸购物袋 (`bag`)

K_bag/Q为c_bag互斥原ID首次消耗净质量当量（含未用报废/损失）；原库存保留原因子，复用不再次计制造。实物质量变化及实际废物另记；未发生须有证据。

- 选定流：未涂布牛皮纸购物袋
- 流属性/单位：质量 / kg
- 数量规则：K_bag / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_packing`
- 来源：

###### 废弃完整灯具处理链服务 (`luminaire_chain`)

每个唯一首次入链千克/Q计一次经核实精确复合灯具处理链；固定组成/配置及接收合同。按c_waste保留部分/失败资源；不机械拆分经核实完整灯具载体。

- 选定流：废弃完整灯具处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_luminaire / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板处理链服务 (`board_chain`)

移除灯具盒纸板的唯一首次入链千克/Q及精确接收链；与灯具处理分开。

- 选定流：废弃纸板处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_board / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

#### 输出

##### 产品流

###### 含商品上游的市场摊位全新完整市电装饰灯具零售 (`retail_service`)


按reference_gate/c_output履行的一项原始权益，对应一套g的最终验收保留完整灯具。替换和免费补偿移动留在G/R及全部负担内，不增加Q。

- 选定流：含商品上游的市场摊位全新完整市电装饰灯具零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的期末完整灯具库存 (`carry`)

C/Q及其精确原始和累计向量；期末库存不计Q，与其他转出互斥。

- 选定流：配置g的期末完整灯具库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的转出完整灯具库存 (`transfer`)

其他流出完好灯具T/Q，排除期末C及顾客G；保留原向量。实际损坏/组件转出须先有状态特定卡才能完整。

- 选定流：配置g的转出完整灯具库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：T / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

##### 废物流

###### 废弃完整装饰灯具 (`luminaire_waste`)


N_luminaire为实际废弃完整灯具（完好或损坏，记录实际状态/组成）的净外部交接，实测总发运减同交接点接收方退回。产生J_luminaire独立，绝不因退回减少。实物废物输出不带处理向量。

- 选定流：废弃完整装饰灯具
- 流属性/单位：质量 / kg
- 数量规则：N_luminaire / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板灯具盒 (`board_waste`)


N_board为移除纸板灯具盒的净外部交接，即总发运减同交接点接收方退回。顾客保留包装不属于此废物；父子质量互斥。产生J_board另行记录。

- 选定流：废弃纸板灯具盒
- 流属性/单位：质量 / kg
- 数量规则：N_board / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| pool | all resource pools | 逐准确组件k在分配前固定原来源/版本/关口/期间、全部受益者I、目标成员及capital/c_road实际原生驱动。F仅含完整直接观测向量Full及匹配全部物理需求一起移出的受益者；J=I减F保留部分直接受益者，其互斥部分直接向量为T_j。毛池R=B-sum_F Full-sum_J T；已有剩余模式凭原扣除及需求移除回执直接用同一R，不能再扣。对J内j独立实测同一组件/覆盖区间d_remaining,j=d_total,j-d_covered,j，再X_j=T_j+R*d_remaining,j/sum_J d_remaining；完整直接受益者只获Full。另一组件直接作业不移除本组件需求，不能由资源金额比例推覆盖需求。已归属准确目标X直接用，不另加直接量或份额。要求数量非负、全用户/闲置覆盖及sum_all X=B。R=0不除法，正R但剩余需求零/未知时保留具名原因果绝对责任及分配不完整。完整原生服务A仍独立观测，不以d_remaining替代；目标因子V_target/A乘A/Q只得一次V_target/Q，A=0的正X直接保留V_target/Q不虚造活动。保留来源版本及原队列更正，不转嫁无关后期队列。 共用人工用实际人小时、空间用占用面积小时、设备用占用资产小时，组件寿命驱动按capital。支付以c_services为准确权威实施，本规则不恢复全服务方均值。目标本期向量先组装再按goods_vector结转，继承组件向量分开保留；已有净来源须准确结转回执或重建转出前状态，绝不再次扣C/T。 V_target为实际目标X_j组件向量之和，不是额外资源或第二次分配。 | ghg-product-2011 |
| goods_vector | goods; opening; incoming; carry; transfer | 使用原灯具及实际组件ID和来源特定向量。V_service=V_opening+V_purchased+V_incoming+V_incurred-sum V_outgoing。外部转入保留继承商品/累计向量；内部顾客退回不产生V_incoming。流出仅为可恢复的已识别待售库存/资产或组件C与T的一次互斥并集，须有匹配接收确认及准确向量回执，含保留期末库存；顾客履行/免费补偿、不可恢复损失、拒收和破坏性样品不得作为流出负担抵扣。V_outgoing将原制造、继承历史资源及实际归属本期资源向量各转出一次；先组装本期服务组件，再执行此单次扣除。若来源已扣这些准确C/T向量，则凭结转回执原样保留，或重建转出前来源后只扣一次；不得在组件及组装向量两处重复扣结转。补偿及失败销售消耗保留为服务负担。拆解灯具只使父标记退役，不使实物或负担消失。各子件追溯原组成制造/继承向量；组件BOM质量本身不等于资源负担。剩余原父级共同向量仅在原阶段确实适用且有原期间证据时使用本PCR upstream/physical_source_basis/economic_source_pool既定分支，不要求日后新造组件分配合同。新增拆件实耗直接归属，或按pool实测同组件拆件工作分配。子向量之和加明确保留的父谱系责任应等于原父向量加实际新增资源，不能保留父子副本。缺原分配证据时保留具名父谱系责任及联合不确定性；只有真实同父整组子件在一个匹配回执下共同接收时，才允许整个父向量随该组单次移交。不得虚构共同接收、每子复制整个向量、假定接收方零负担或无证抵扣供方。拆分/转移实例未解决仍为实例不完整，不是要求新研发PCR。V_incurred恰为其他已归属输入，不是额外交换。不作避免生产/回收抵扣。 | ghg-product-2011 |
| upstream | goods | 优先按直接计量输入细分实际材料/电子制造及组装阶段。逐实际资源组件选择固定键。同完整配置g的有用完整实物计数，仅在独立证据证明该组件需求在同状态/过程关口与这些同功能实物成正比时准入。不同配置实际加工机器分钟是容量/占用键，仅在独立机理/受控证据证明实际配置/周期下组件因果强度可用时，才能代表特定运行组件。同g标签或占用时间均不证明电力、热、材料或其他组件需求相同。强度不同组件先直接计量/细分，否则按physical_source_basis使用唯一可用实际物理需求，须有实际材料/装载/物态/温度/周期、完整基础/闲置/损耗/蓄积覆盖及独立验证。热/能量适用时包含实际显热/潜热/相变需求，不能假定每机器分钟等热量。同状态/共同关口有用产出质量键须材料功能相同且可比，且组件确受守恒共同材料吞吐或独立证实等组件强度控制；仅同材料不够。另行负责水/溶剂不得进入该材料分母。不符合门的组件按physical_source_basis或仅固有不可用时整池economic_source_pool处理；可取得但缺失组件证据仍为missing_field_evidence。全部准入分支纳入有用成品库存，保留搭设/空闲/失败责任。这些是有界候选阶段约定，不表示任意异质产出因果相同。仅上述组件适用门通过后，生产池按R=B-sum_all Direct_j；X_j=Direct_j+R*d_j/sum_all useful d_j，使用该固定计数/时间/质量键。共同机理外的产品专属直接作业不使产品退出共同分母。R=0不除法；正R但有效分母缺失/零时保留绝对量及不完整。废物不占分母份额，其产生阶段负责处理。采矿/冶金、化工、不同材料、热/电及其他异功能剩余产出，仅在实际物理贡献唯一识别且可用时按physical_source_basis处理，不相加异种原生单位，不将总过程定律本身当各产出贡献。整剩余池物理关系固有不能建立或不能使用时，使用已固定整池economic_source_pool。可取得但缺失的计量/产出/库存/价格/验证证据为现场证据缺口，不能切换经济法；未决分支为allocation_basis_unresolved并绑定准确证据。来源质量干基/组成修正须有现有独立审查通过、精确材料/状态选择性分析方法/版本、采样估计量、调理、原生基准、校准和不确定性，不虚构试验/默认值。全部分支携带原在制品/期初向量，按原批次/组件核对实际有用生产、实际发运、成品期末库存、其他转出及责任损失。只有V_actual_dispatch除以同关口匹配实际原生D_dispatch，不能用完整生产除更小发运量、重分继承库存或以损失转出抵扣。原始B为直接扣除前完整责任来源；有证已有剩余R保留原扣除/受益者回执不变，或先重建B再扣一次。准确完整已分配产出向量保留原范围/版本/库存谱系，不再施加份额。 | ghg-product-2011 |
| capital | freight; storage; stall; handling; payment | 每个实物独立组件c的完整制造/报废向量K_c按全部实际受益方寿命使用总量L_c分配，不按可用容量。寿命结束前使用有证据的全寿命估计，包括已观察和预计剩余使用；记录不确定性，每期更新并在退役时追补累计份额，使sum_j allocated K_cj=K_c。不得摊销掉未用容量：完整K_c及全部空闲/搭设运行资源按固定驱动量分给实际受益方。全寿命使用为零时将完整向量直接归属责任服务队列。驱动量：车辆为包括空驶的全寿命所有用户车辆公里（仅货运负责车辆资本、司机、燃料和维护）；建筑/遮棚/地面为全寿命所有用户占用平方米小时；各演示支架/桌/架/终端为全寿命所有用户占用资产小时。整台服务器含内部部件按实测所有用户活跃CPU核小时；每个独立网络路由器/交换机按实测所有用户传输字节；独立存储设备按实测所有用户存储字节小时；单独归属机架/设施按占用机架位小时。这些为独立组件分母，绝不跨不同单位求和；整台服务器及已含部件不得同时计入。每个组件期间在按pool扣除直接归属后，使用相同组件特定全部受益方驱动量分配完整运行、空闲/搭设及维护向量。在同质事件池聚合前，将实际目标事件/处理区间连接每个组件驱动量；驱动量无法说明或取得时阻止来源准入。 道路基础设施是每个实际行驶路段及车道分配下由货运独立负责的组件，包含载货及空驶。须有路段特定原始来源合同，包含建设/报废向量K_road、实际路段长度及所含结构层/构筑物、使用寿命和全部用户全寿命车辆公里L_road（全部车辆类别，不能仅目标车流）。此处target_vehicle_km及目标等效轴公里指分配给货批之前整辆行程车辆在该路段的使用，绝非货物吨公里或已预分配货批份额。按K_road*target_vehicle_km/L_road分配，依据本资本规则使用已观察交通及有记录的剩余寿命预测并在退役时追补，完整保留未用容量。期间维护/修复按road_components，以实际工程组件/原因拆分及适用载荷响应或非载荷服务驱动执行，不留给未指定的未来方法合同。道路向量先进入封闭行程一次，再分给货物；缺原道路清单、实际组件/载荷数据或全用户覆盖仍不完整。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| road_components | freight | 实际路段建设/报废资本、匹配完整服务寿命全用户车公里及目标路段车公里，保留既有候选共同道路服务分配约定，并有剩余寿命预测/不确定性/调整；这不是通用轴载损伤定律。实际使用且其他来源未含桥/隧保留在责任分子。期间维护/修复先按实际工程作业/原因/组件清单拆分并直接归属可分工作。载荷相关路面/结构组件采用独立有据适用路段路面/病害/结构载荷响应或轴当量模型，校准实际车辆加货载轴重/轴组与通行次数，匹配同路段/车道/方向/期间和完整全用户类别/载荷谱。准入ESAL模型的驱动为sum_axle_groups(实际通行次数*适用LEF*路段实驶km)，各LEF须匹配实际轴组、路面类型/厚度或结构数及终端服务能力/有效域，不用通用指数或示例因子。非载荷/天气/共同服务维护采用全用户实测同路段车公里，作为声明的候选服务约定。载荷/非载荷清单拆分须来自实际工程作业/原因记录或独立有据物理组件模型，不以建模者自选总费用/资源B百分比拆分。逐组件向量核至完整道路责任，再将目标车辆资源只入闭合趟次一次，随后按pool/c_road分给货物。缺组件拆分、载荷模型/数据、用户覆盖或原关口时保留具名绝对责任及不完整，不能省道路或把未知载荷组件改称非载荷。FHWA HCAS支持载荷/容量/病害区分，TMG支持实际轴载/LEF观测；两者不直接建立此全清单约定或验证实际道路模型。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | 库存与合格输出 | 原始前景记录 | 原灯具/组件ID；g/材料/光源/驱动器/额定电压频率/连接/批次；O/P/I/G/R/C/T/retired；数量及净毛kg；原始权益e/实物p/验收/关闭；替换/补偿；退款与实物退回；原向量；状态/位置；组件实际拆分/移动；方向材料交换；继承原始及历史向量；本期组件向量；匹配C/T回执；carry_applied_status；子件组成谱系；父级剩余责任；实际共同接收 | 库存责任人逐原ID扫描并核验已声明完整配置、状态和原验收证据，使用校准秤独立称无包装灯具与货批毛重；将签字交付及实物退回连接e和原ID，退款另记。逐事件执行c_output/c_stock/c_vector，组件移动不重复父级负担。拒收但保留实物按实际状态列库存。外部转入必须有原向量托管凭证。 核实goods_vector谱系、本期单次结转和实际组件接收范围。 | Item(s); kg | 每次收货/交付/退回/转出/关闭 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_sources | retail | 来源边界及资本 | 原始前景记录 | 供应商/合同/g/交接点/哈希；B/D/单位；直接/剩余驱动量；全部受益方；组件ID；寿命实际及预计使用/维护/退役追补；固定阶段分配合同；远程组件事件驱动连接；适用时精确质量/组成测量方法/审查/哈希；source_mode；complete_Full_all；partial_direct_vectors；独立实测同组件全部/已覆盖/剩余需求；全部受益ID；target_membership；actual_target_X；carry_applied_status；转出前或已有净回执；原期间版本；子件原组成向量；父级剩余共同向量；实际拆件工作；真实整组共同接收回执；实际资源组件ID；同功能计数因果证据；容量与能源功能区分；实际材料装载物态温度周期；独立组件需求或等强度证据；显热潜热相变蓄积损耗基础项；可比材料功能；守恒共同材料吞吐；匹配已覆盖及剩余物理需求 | 模型责任人核对原供应商资源分子/原生分母及每个组件交接点，按source_gate、upstream、capital准入；核对全用户寿命、完整资本守恒及未用容量归属。质量修正仅采用upstream要求的原始审查记录；不预设试验发生。 按原证据执行pool/goods_vector及既定upstream分支；实例缺记录不要求新研分配合同。 计数/时间/质量分份前审查upstream组件适用门；标签/占用本身不证明能源或材料因果，缺实际证据不准切换经济法。 | 原生来源单位 | 每次供应商/配置/来源期间变化 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_upstream | retail | goods | 上游来源分支/库存原件 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | 来源工程师及保管者逐实际共同阶段记录全部有用产出功能/状态、原向量、upstream固定分支和一手物理证据或固有不可用；实测全部实际有用产出数、加工时间或适用同材料质量及适用水分和economic_source_pool同年关口价值、直接组件及原在制/成品/实际发运向量。核全部产出资源及供接回执，可用输入暂缺仍为现场缺口，不是未来选法。 | 实际产出/组件原生单位；kg；kg干物质；货币/原生产出 | 逐来源/阶段变化及期间/库存闭合 | 完整原生产队列及库存 | 实际供应阶段及全部有用接收者 | per reference flow | 一手方程/校准、全产出/向量/库存及量价闭合 |
| cp_freight | retail | 道路运输 | 原始前景记录 | 行程/车辆/货批/路段ID；起止；载荷毛千克；载货/空驶公里；燃料/资源；直接分配；全部受益方吨公里; 道路路段/车道ID及含空驶的实际车辆公里；道路建设来源/哈希/已含组件/寿命；全车型寿命交通及剩余使用预测；维护作业/期间向量；已审查轴载等效方法/单位/系数；实测轴载及目标/全部用户等效轴公里；道路归属及纳入标记；source_mode；complete_Full_all；partial_direct_vectors；匹配已覆盖及剩余吨公里；工程作业原因组件向量；载荷/非载荷拆分证据；实际全用户轴组载荷次数；LEF适用域及验证 | 物流责任人将校准毛称重连接签字货批、GPS/里程计及来源B。分配前固定封闭行程，保留每段退货/失败/空驶。执行c_road；货运质量含携带包装，不同于灯具净质量。 物流责任人将GPS/里程计路段经过记录连接实际道路提供方原始清单及全部用户交通记录。道路来源准入前核实寿命驱动量/预测和期间维护方法；保留校准轴重记录或精确经验证原载荷记录、同方法全部用户分母及完整不确定性。对照承运/车辆来源边界核对道路组件ID；每个原未含道路向量仅加入行程B一次，保留原已含向量，缺少道路证据时标记不完整而非零。 归一化前执行road_components及pool；不以费用比例推道路资源份额。 | kg; km; tkm; vehicle-km; equivalent-axle-km | 每段路程及货批 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_activity | retail | 空间、人工、电力及支付 | 原始前景记录 | 场址/组件；占用平方米；起止小时；人员分钟；资产小时；电表千瓦时；类型授权/扣款/退款/失败ID/次数；远程B/n; H_pay；V_terminal；组件驱动量归属B_e；n_e；V_remote；整个V_payment/H_pay；零小时绝对向量；演示实物ID/资产或库存归属/去向；演示回路/待机/失败/其他用户；校准读表起止时刻；全部组件受益ID；目标成员；准确目标X；匹配组件已覆盖和剩余需求；source_mode；转出前或已有净回执；零活动归属；原队列Q | 运营责任人记录全部搭设/空闲/清场/索赔时间及实测面积，使用校准电表边界读数。支付责任人取得同类型事件资源池及次数；不得用手续费替代。应用pool/c_services前明确组件归属，保留条件电力/支付的明确未发生证据。 对与卡完全相同H_pay队列构建整个支付来源；远程向量只纳入一次，H_pay=0时保留绝对向量。事件聚合前保留完整组件空闲/搭设资源及独立物理驱动记录。 按lighting计量演示用电，不能用铭牌功率替代；核对演示资产寿命与后续销售的互斥归属。 支付按c_services使用实际目标组件；B_e/n_e仅作诊断。 | m2*h; h; kWh | 每个班次和事件；边界时读表 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_packing | retail | 商户纸袋 | 原始前景记录 | 袋ID/材料/批次/来源/状态；原未使用实测毛重kg/皮重kg/净k_j；O_unused/P_new/I_unused/C_unused/T_unused原ID集合及质量当量；最早U/F/S事件/时刻；复用/实物退回/实际报废ID；顾客保留ID；原继承向量；当前实物质量及方向添加/损失；校准秤/容器ID | 摊位库存责任人在首次进入未用库存时用校准秤称每个已识别牛皮纸袋，保留该原净质量k_j；首次领用前另核实当前质量及状态，不能覆盖原k_j：毛重为纸袋加称量容器；皮重为同条件下另称同一空容器；k_j=毛重-皮重。使用已调零秤盘直接称袋时明确记录皮重=0；不得把纸袋自身称为皮重。记录实际调理/状态、分辨率及不确定性，不作默认干基修正。逐收货、首次使用、复用、报废/损失、转出及关闭扫描，核对c_bag互斥ID集合与原向量，并另核对实际实物质量/废物记录。使用后报废产生废物，不产生另一K_bag。核实精确未涂布牛皮纸身份；其他材料须另设卡。 期初及外部转入未用库存必须携带原称重/状态及向量凭证；缺失时标记不完整，不能靠当前复称伪造原制造基准。 | kg | 每袋首次进入未用库存及首次领用前；每次收货/使用/复用/退回/报废/转出/关闭 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_waste | retail | 废物产生及服务链进入 | 原始前景记录 | 废物/父/子ID；组成/状态；产生J；首次进入E；总发运/接收方退回；阶段接收/完成；W_open/W_close；千克；处理B/D; 外部转入I；转化T_in/T_out；父退役与子质量；方向M_in/M_out物种/介质/方法/界限；净交接N；最终剩余责任；光源/驱动器/灯罩组成及内含物证据；整套破损载体接收条件；移除组件/碎片/实际释放 | 废物责任人用校准秤分别称完整废灯具、移除纸板和牛皮纸，并核对接收记录与合同阶段交接点。分离子质量计入前停止父级质量计数。经核实有界复合灯具不必人工拆分。零接收时仍保留失败/部分处理资源；执行c_waste。 独立称每次实际转化/转入，核对完整c_waste等式，不把标记退役当实物质量消失。外部交换按occurrence使用精确现有审查条件特定记录；交换未知阻止完成。净交接输出N与J及E分开报告。保管交接只关闭中间实物台账，并保留剩余向量/责任；只有取得全部最终去向及下游资源证据后才完成整链和结果。不得有无法说明的期末库存。 按lighting核对复合灯具及已拆光源/玻璃/电子部件的独占质量与实际释放，不从内含物质量推定排放。 | kg | 每次产生/发运/退回/接收/完成 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail_service | Q为已履行原始权益ID e逐一加1之和，各连接一个最终验收保留完整灯具p；Q>0。替换及免费补偿保留全部负担和总移动ID，不新增e。真正独立新购买需要不同最终实物；仅退款既不改变实物R也不改变履行。非Q补偿输出记入实物台账。 合格Q来自cp_stock；参考卡按已采集Q/Q=1（Q>0）固定为1 Item(s)，其余卡为采集总量按规则计算。 | entitlement_IDs; final_luminaire_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; luminaire_waste | 每个完整实物父ID按O+P+I+R=G+C+T+retired核对；I为外部转入库存，G/R为含替换/补偿的顾客总移动。保留拒收品仍按实际状态列C，不自动算损失。退役标记实际移至废物/损失或拆解，并须有去向证据；子级转移后不得再记另一实物流出。拆解后逐实际组件分别核对数量和实测质量，记录T_in/T_out及外部材料添加/释放；同一实物不得仍留父级台账。完整库存卡只接纳完好完整已声明g；损坏/不完整库存及独立组件须先有实际状态特定卡及原向量谱系才能完整。标记退役不产生商品制造或Q；scope_gate排除摊位重装/制造。灯具净质量与包装及货运毛质量分别核对；未知移动或外部交换仍不完整。 | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_vector | goods; opening; incoming; carry; transfer | V_service=V_opening+V_purchased+V_incoming+V_incurred-sum V_outgoing；按goods_vector流出为C与T的一次并集。V_incoming保留转入原向量；替换和补偿商品留在V_service而不新增Q。V_incurred由其他已归属输入向量组成，不再追加。结果=V_service/Q。实物P/Q、O/Q及I/Q使用各自来源特定向量因子和精确流出凭证；不得再计向量结果。 | V_opening; V_purchased; V_incoming; V_incurred; V_outgoing; Q; cp_stock; cp_sources | V_service/Q |  |
| c_normalize | all inventory rows | 独立采集原生活动A_i（灯具、h、m2*h、kWh、tkm或kg）；卡活动为a_i=A_i/Q。V_i表示经pool分配的归属资源向量。对原生D_i>0及匹配资源B_i的精确来源，仅当B_i/D_i已经是精确适用因子时V_i=A_i*(B_i/D_i)；否则先分配组件向量，再于A_i>0时使用V_i/A_i。已归属V_i直接贡献V_i/Q，不再乘B_i/D_i。A_i=0时仍保留责任V_i/Q。卡原生总量为P、O、I、C、T灯具；A_target吨公里；A_storage、A_stall平方米小时；H_handling、H_pay小时；E_electricity千瓦时；K_bag千克；E_luminaire、E_board、E_paper唯一首次入链千克；N_luminaire、N_board、N_paper净外部废物交接千克。Q为已履行原始权益。g/1000转换为kg，minutes/60为h，kg*km/1000为tkm；若需灯具转千克，必须使用实际匹配净千克及灯具数，绝不用默认重量。 | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum实际载荷千克*载货公里/1000。分配前固定封闭行程及全部受益者。将road_components实际建设/维护各向量加入完整车辆/司机/燃料/资本B一次，含全部载货/空驶/空闲/失败路段。逐准确组件应用pool，将完整/部分直接向量与该同组件实际已覆盖及剩余货物吨公里需求配对，不能扣直接量后仍用完整需求分剩余；另一组件直接作业不移除这里的吨公里。卡A_target始终为独立实测完整原生货物吨公里，不是剩余驱动或资源向量。A_target>0用准确V_target/A_target乘A_target/Q一次；零活动正责任向量保留绝对量。已有剩余/已有目标归属来源凭原回执保留，不再扣除/分份。道路在分给货批前用整车路段公里或适用载荷驱动，不以货物吨公里作道路关口分母；已含道路来源不再加道路负担。缺组件/道路/用户证据仍不完整。 | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; complete_Full_all; partial_direct_vectors; matching_covered_remaining_tkm; road_component_cause_models | A_target/Q and V_target/Q | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_services | storage; stall; handling; payment; electricity | A_storage和A_stall=sum独立关口占用平方米*小时；H_handling=sum人小时；E_electricity为互不重叠归属电表千瓦时；H_pay=sum准确目标队列占用终端小时。逐互斥终端/远程组件保留准确来源/版本/关口/期间、全部实际受益事件/运行ID及目标成员。先capital再pool，使用各组件固定物理驱动及匹配完整/部分已覆盖需求；V_remote仅累加实际目标X_j，绝不用target_count_e*(B_e/n_e)。全服务方事件均值B_e/n_e及次数仅为对账诊断，即使事件标签看似同质也不是目标资源因子。不相加不同物理驱动，每组件只出现一次。V_payment=V_terminal+V_remote。目标组件组装后按goods_vector只结转一次本期资源，保留准确转出前/已有净回执。准确目标H_pay>0时f_payment=V_payment/H_pay，再f_payment*(H_pay/Q)=V_payment/Q一次；绝对向量是互斥等价路径，不能追加。H_pay=0保留原原因果队列责任V_payment/Q，不虚造小时；归属/Q未知或组件证据缺失时保留绝对量/不完整。全部组件空闲/搭设/失败及寿命资源保持归属。 | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; all_component_beneficiary_IDs; target_membership; actual_target_X; matching_covered_remaining_demand; carry_applied_status; exact_outgoing_vectors; original_cohort_Q; exclusive_path | native_activities/Q and V_payment/Q |  |
| c_waste | luminaire_waste; board_waste; paper_waste; luminaire_chain; board_chain; paper_chain | 逐实物流s测量W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s。J为商品新产生废物，I为带继承向量的外部转入废物，T_in/T_out为边界内实际转化或分离转移，M_in/M_out为按occurrence独立测量或精确方法限定的方向外部质量交换，具名物种/介质及归属；未知项不为零。父级退役是标记事件：发生实际分离时，父质量通过T_out向互不重叠子T_in转移一次，不再将子质量加进J。经核实完整灯具载体不必机械拆分。废物输出卡是净外部交接N_s=gross_dispatch_s-receiver_returns_s，不是产生J_s；退回绝不从J扣除。N为同一交接点/期间实际重复移动相抵，E_s则为唯一首次入链质量。完整链因子B/D只对E_s应用一次；重发/内部阶段不重新触发。额外失败/部分V_s/Q仅在证明完整链因子未含时计入，接收质量为零也如此。按原ID记录阶段接收和最终完成F。中间实物保管或库存台账可依据携带精确剩余向量及未了责任的书面转移关闭；该转移绝不代表整条处理链或完整零售结果完成。最终结果完成要求每条责任链最终去向及全部下游资源向量有证据、核对责任废物最终W_close=0且无未归属未了责任。保留相连供应商阶段，每个组件只计一次；即使实物已移交，缺最终去向证据/资源仍明确为候选不完整。输出仅携带实物N_s/Q，不带第二次处理向量。 | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |
| c_bag | bag; paper_waste; paper_chain | 逐原始从未使用纸袋ID j记录原未使用净质量k_j（kg）及原供应商/批次负担向量。首次消耗ID采用互斥集合：首次由顾客保留使用U、首次服务使用F（含失败销售/陈列使用）及未使用即报废/损失S；同一袋只进入其最早符合的一个集合。K_bag为U、F、S并集内k_j之和。等价式为K_bag=O_unused+P_new+I_unused-C_unused-T_unused，全部按这些原ID净质量当量计；O为从未使用期初库存，P为新收货，I为外部转入从未使用库存，C为仍未使用期末库存，T为未使用转出。输入侧O/P/I的ID集合在输入侧内部互斥；输出侧C/T的ID集合在输出侧内部互斥。同一原ID可以合理地同时出现在输入侧和输出侧。实际保管移动另记：先使用后报废仅以F进入K_bag，之后以废物J计一次，不得同时以F和S计入。复用/退回纸袋保留原首次消耗ID，不进入P_new/I_unused，不再次触发制造负担。外来已用袋若有未解决继承负担，须有实际状态特定保管/来源记录及独立卡才能完整，绝不用新袋因子。原未使用期初/转入纸袋采用原来源向量，不构成第二次新生产。按相同原ID逐来源累加已消耗向量，只除Q一次，不得将混合质量乘不匹配的新袋因子。变化中的实物袋质量与原质量当量K_bag分开记录：水分、污染或损坏不得产生第二个袋或悄然改写原制造负担。实际废物交接kg按c_waste另行计量。供应商原商品包装仍在goods；本卡仅为商户新增牛皮纸袋。顾客保留袋不计零售废物，直到其实际退回责任废物保管范围。 | original_bag_IDs; k_j; O_unused; P_new; I_unused; C_unused; T_unused; U; F; S; source_vectors; Q; cp_packing | K_bag and consumed_bag_vectors/Q |  |
| economic_source_pool | 物理不可分剩余有用来源全部产出 | 仅在upstream的physical_allocation_unusable准入，不能因可取得记录缺失而用。结果前固定实际共同生产关口/期间、全部有用产出及功能/本征单位、直接组件及受益者。R_k=B_k-sum_all D_ik；产品i价值v_i=sum_l q_il*p_il，采用同关口实测有用批量（含有用库存）及同币种/基准日期有据非负可比净关口价，按匹配完整生产年度数量加权。从真实独立合同或同产品/状态可比市场扣实测下游成本建立关口价值，拒绝任意关联/品牌影响或将灯具零售价套材料/能源共产品。已售/转移/未售有用产出同样计价。X_ik=D_ik+R_k*v_i/sum_all v，全部有用产品参加整个剩余池。不混用不同用户物理/经济权重，不以处置费计价值、不将有用产出改废物、不默认零值或替代信用。R=0不除法，正R但总价值缺失/非正时保留绝对量/不完整，数量或剩余负值须更正。分离后直接作业仍保留产品于共同分母。要求sum_all X=B、准确原生量/同关口值和upstream原库存/实际发运闭合；原期间量价/资源更正须更新全部同原始已售/持有受益者。对相同完整有用产出集披露年度实测关口价最低/最高敏感性，不以较低敏感性结果选其他基准方法。此全向量政策采用GHG先物理后经济逻辑，不是通用因果证明。 独立证实真实零关口价值的有用产出仍明确留在全产出集合，v_i=0且总分母为正时经济权重为零；不得虚构正价格或删产出。缺失/不可靠值不是真零。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | 货物上游来源池 | 在upstream固定计数/时间/同材料质量分支及独立细分之后，只有一手机理方程或独立受控证据能在实测工况下唯一确定各实际产出j的非负同组件原生需求d_total,kj时，才准入物理来源依据。加性d_total,kj=a_kj*q_j是一种形式，a单位为组件原生资源/产出原生单位；非线性方程仅在无需建模者另选交互/基础份额即可确定贡献时准入。固定联产比或仅总量非线性定律不能识别各需求。独立U_k须在事前固定计量/模型不确定性内与sum_all d_total,kj对账，包含全部有用产出、库存、失败及基础/闲置组件。系数/函数须一手方程定位、单位、实际有效域及独立验证，只有观察拟合不够。守恒不能唯一确定时须受控独立变化识别，不能虚构独立观察。实体服务组件按pool完整/部分直接覆盖和匹配剩余同组件原生需求处理，不把负担向量比例当已覆盖实体工作。剩余J采用X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj，完整直接覆盖者仅获Full；要求数量/剩余非负且sum_all X_kj=B_k。组件/单位分开，R=0不相除，正R但需求缺失/零则保留绝对量/不完整。共同生产池中的产品专属直接作业，不使产品退出仍共同的机理；供方过程工程师记录实际机理/约束及独立证据，来源保管人提供原始产出/表计/库存/价格，数据作者绑定准确来源哈希，记录physical_basis_usable、physical_allocation_unusable或allocation_basis_unresolved。固有共同交互或受限联产使产出专属物理贡献不可用时触发已固定整池economic_source_pool，通常可用计量缺失仍属现场证据缺口。供方签名、缺方便表计或结果偏好不能选择分支。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | all inventory rows | 不声称任何具体流UUID。参考物品数量及数量单位组支持已由留存官方直接记录核实；历史state100不代表新鲜远程状态。绑定每个实际流前须有官方直接响应及哈希绑定凭证；核实精确对象/状态/配置、方向/类型、参考属性/单位及存在时的基本流环境隔室。有官方中文名时须匹配。检索命中或历史批准不绑定身份。完成前全部具体卡及参考产品流身份均明确未核实。 | 官方原响应及凭证，或逐实例未核实完成清单 |
| q_measure | all protocols | 保留具名记录责任人、校准仪器量程/分辨率、原记录、重复测量和独立核对。将计数/质量/时间/来源不确定性及相关分配分母传播到结果；不虚构容差。依据实际测量不确定性核对差异，不强制残差归零。 | 签字日志、校准、不确定性及核对记录 |
| q_complete | all sources | 覆盖原完整队列及责任内索赔/废物关闭，包括搭设/空闲/失败。记录场址/时间/配置匹配、来源哈希、分配方法合同及明确发生/未发生证据。缺少资源、上游分配、身份或实际释放时明确保留缺口；候选方法不等于完整实测数据集。 实物保管移交可作为中间进度证据，但不能代替全部责任链最终去向和下游资源；缺失则结果仍不完整。 | 来源与组件归属矩阵；完整性登记 |

## 9. 校验规则

| rule_id | Applies to | Rule |
| --- | --- | --- |
| v_scope | retail | 要求scope_gate范围内实际摊位交易及g。来源案例仅证明准入路线。 |
| v_reference | retail_service | 要求Q为正、原始合格交付及权益关闭、每个e恰一套最终完整灯具且每套最多履行一个e。替换/免费补偿留在实物台账及责任负担内，不增Q。父标记和子实物独立核对；拒收持有不作为废物移除。 |
| v_resources | all inventory rows | 要求完整来源交接点、固定阶段分配及寿命驱动量、每组件唯一归属、原向量计数、实际废物阶段及一次归一化。父子质量不可同时计数。缺失数据使生产不完整，不是零或通过。 |
| v_identity | all inventory rows | 声称流身份已核实前完成官方直读绑定及双语身份检查；未绑定方法不允许虚构UUID或声称完整TIDAS验证。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品上游的灯具市场摊位零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 精确g及准入摊位路线的已完成数据生产 |
| excluded_use | 单纯零售差额；整个CPC叶类；灯具寿命等价；未采集默认数据集 |
| required_metadata | g及材料/电气/组件配置；供应商/批次/原始灯具ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始退换资格关闭；分别记录总交付/实物退回/退款；灯具数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |
| required_quality_disclosure | 未绑定身份、不完整来源、队列核对及不确定性；不代表发布批准 |
| update_trigger | 配置、路线、供应商、交接点、方法、发生状况或寿命证据改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0, group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位路线纳入；无定量因子 |
| unsd-62443 | official_guidance | UNSD CPC 3.0, subclass 62443; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62443 | 商品组465及较窄灯具类别；无数量因子 |
| bath-shops | handbook | Bath Guildhall Market, trader directory; https://www.bathguildhallmarket.co.uk/shops.html | 市场摊商销售灯具的原始案例；不提供本类别电气规格或实测数量 |
| bath-market | handbook | Bath Guildhall Market; https://www.bathguildhallmarket.co.uk/ | 原站明确市场摊商路线；无测量因子 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard（2011），第8–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 分配/细分/可用物理后经济层级；固定计数/时间/同材料约定及全清单实施为候选PCR政策，不是通用物理因果、GHG背书或实际来源验证。 |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | 基础容量与载荷增量、维护/修复病害贡献区分；原文为费用责任指南，不是全清单标准。本PCR明确要求实际工程组件拆分，非载荷车公里全清单法为候选约定，不以费用份额换资源。 |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | 实际轴组/载荷谱/动态称重及有效域匹配ESAL/LEF输入；轴重含车辆与货物，匹配车道/方向覆盖。不采用表中示例、通用幂指数或未验证路面模型。 |
