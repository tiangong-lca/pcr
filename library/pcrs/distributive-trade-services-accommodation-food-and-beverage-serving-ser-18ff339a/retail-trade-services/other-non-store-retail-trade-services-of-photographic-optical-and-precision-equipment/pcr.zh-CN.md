---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-photographic-optical-and-precision-equipment
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的展会摊位全新无源手持双筒望远镜零售

## 1. 范围与适用性

跨品牌、棱镜布局、玻璃/镀膜、机身材料、倍率及物镜口径的全新完整无源手持双筒望远镜，具有两条光路，手动调焦或声明的固定焦配置。一具为完整成对光学仪器，不是两根镜筒。随售镜包、背带、镜盖及原包装属于实际交付配置g。准入渠道为有人员服务并实物交付的临时展会/市场摊位零售；仅演示实际手动光学操作。每个g保留性能、随售组件及上游路线。品牌、口径、质量或倍率的单一数值均不决定准入。此类别窄于摄影/光学/精密设备类别。

排除电子稳像、数码、热成像、激光测距或夜视仪器，其供能运行/充电及电子废物路线不同；排除单筒镜、支架式天文系统、眼镜、二手/翻新商品、作为服务出售的维修/制造、常设商店及网络下单配送渠道。本队列内零售托管所发生的维修或替换责任仍须计入；修复仪器不得提升为全新合格产出。本PCR不提供跨配置光学性能等效或消费者使用寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-photographic-optical-and-precision-equipment |
| classification_refs | CPC 3.0 62452; narrower |
| covered_products | 跨品牌、棱镜布局、玻璃/镀膜、机身材料、倍率及物镜口径的全新完整无源手持双筒望远镜，具有两条光路，手动调焦或声明的固定焦配置。一具为完整成对光学仪器，不是两根镜筒。随售镜包、背带、镜盖及原包装属于实际交付配置g。准入渠道为有人员服务并实物交付的临时展会/市场摊位零售；仅演示实际手动光学操作。每个g保留性能、随售组件及上游路线。品牌、口径、质量或倍率的单一数值均不决定准入。此类别窄于摄影/光学/精密设备类别。 |
| excluded_products | 排除电子稳像、数码、热成像、激光测距或夜视仪器，其供能运行/充电及电子废物路线不同；排除单筒镜、支架式天文系统、眼镜、二手/翻新商品、作为服务出售的维修/制造、常设商店及网络下单配送渠道。本队列内零售托管所发生的维修或替换责任仍须计入；修复仪器不得提升为全新合格产出。本PCR不提供跨配置光学性能等效或消费者使用寿命。 |
| representative_product | 跨制造者及光学配置的完整无源双筒望远镜 |
| production_route | 制造 -> 供应商发运 -> 道路货运/储存 -> 临时展会摊位交付 -> 退回/索赔及废物关闭 |
| market_state | 具有声明原随售配置g的全新完整仪器 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的有人服务展会摊位无源双筒望远镜零售交付 |
| How much | 一个g的一具完整仪器的已履行原始权益 |
| How well | 队列关闭后保留的原验收合格全新完整配置；披露精确光学性能 |
| How long or cycle | 一个声明发运到退回/索赔期限的队列；要求责任废物最终关闭 |
| reference_flow_link | retained_delivery |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的已履行望远镜零售交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g；棱镜/光学/镀膜/机身配置；随售组件；手动/固定焦；验收及原ID；实际展会摊位/供应方；地域/期间；退回/索赔期限；Q；来源交接点；归属；未决身份与不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | reference product | 物品数量 | Item(s) | 一个参考流为c_output的一个已履行原始权益，不是两根镜筒、千克、售价或供能设备小时。 |
| native_units | all inventory rows | 原生实测属性 | Item(s); kg; h; m2*h; kWh; tkm | 保留原生分子，仅除Q一次。1000 kg = 1 t，60 min = 1 h；质量、面积及时间独立测量。不提供密度、标称质量或光学性能转换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应商发运点全新完整双筒望远镜，附完整上游制造来源 |
| starting_condition_role | goods_inclusive_retail_service |
| product_classification_scope | CPC 3.0 62452; narrower |
| recursive_input_rule | 绝不递归用本零售服务替代原制造；按原ID一次携带先前托管向量 |
| upstream_dataset_requirement | 经核实g特定从摇篮到发运来源及互斥精确服务组件因子 |
| disclosure | 实际配置、供应方交接点、托管、处理关闭、缺失身份/数据及不确定性 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 跨品牌、棱镜布局、玻璃/镀膜、机身材料、倍率及物镜口径的全新完整无源手持双筒望远镜，具有两条光路，手动调焦或声明的固定焦配置。一具为完整成对光学仪器，不是两根镜筒。随售镜包、背带、镜盖及原包装属于实际交付配置g。准入渠道为有人员服务并实物交付的临时展会/市场摊位零售；仅演示实际手动光学操作。每个g保留性能、随售组件及上游路线。品牌、口径、质量或倍率的单一数值均不决定准入。此类别窄于摄影/光学/精密设备类别。 | unsd-624; unsd-62452; birdfair-exhibitors; eyebrook-2018 |
| gates | retail | 商品从资源开采开始，纳入玻璃熔制/成型、研磨/抛光/镀膜、棱镜与透镜装配、外壳/护层制造、密封及实际填充气体、最终校准/检查、随售组件与包装、损耗、资本及截至供应商发运的运输。零售从该点起，涵盖之后全部货运、摊位外储存、搭设、陈列/演示、销售、支付、清洁、退回及责任废物直到关闭。原料与组件供应方须提供兼容完整上游来源；不得用递归零售输入替代缺失制造。消费者出行、使用及最终消费者端报废不在此交付服务声明范围内。 |  |
| optics | retail | 按g记录原产品说明、光学配置、无供能功能、验收条件、镜片/镜身状态及潮湿/冲击暴露。该配置供应商说明决定保养；尼康注意事项仅为处理风险案例，不是允许其他镀膜通用酒精或水的依据。不虚构清洁或试验发生。每项实际清洁物料、能源及残余物均由经核实操作服务或单独编写原子卡恰好负责一次。无源观察不需要向望远镜本身输入电力，但不证明摊位/储存/支付无用电。演示仪器在永久转资产前仍为库存；转资产时将继承向量一次移入陈列资本，不再另计全部商品制造。之后二手销售不属于本全新商品参考。 | nikon-precautions |
| ownership | retail | 商品负责完整仪器及随售组件/包装直到供应商发运，不再将镜片、玻璃内含组分、填充气体或随售镜包作为额外购买输入。货运负责车辆、司机、能源、道路组件及维护。储存仅负责摊位外设施；摊位空间负责场地/遮棚及已含公用资源/清洁；操作负责这些来源未含的人员、工具和演示资本。支付负责互斥终端/网络/供应方资源。电力卡仅计所有服务来源未含的独立计量零售用电。产品/载体废物卡描述实物交接，不附加第二次处理因子。每份服务合同列明已含/未含组件及交接点；同时存在的独立资产可共计，同一组件不得有两个归属。 |  |
| occurrence | retail | 每个实际场所、期间、g及服务阶段保留发生/未发生的积极证据。缺记录不等于零。所列完整废望远镜载体及完整原运输纸箱载体，须有接收方对精确物态/材料组合的验收证据。分离光学碎片、布、干燥剂、塑料膜、液体、溶剂蒸气或其他交换须先具备自身物态/介质特定原子卡和协议方可完整；通用废物或完好商品卡不得掩盖它们。直接环境交换须有精确物种/方向/介质及独立审查的测量或条件匹配累积转移来源，含原生单位、暴露边界、检出限、不确定性及哈希。不重叠累积kg直接求和，不再乘时间；内含气体或净库存质量不是外部释放证据。不预设现场试验。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的展会摊位全新无源手持双筒望远镜零售 | required | 准入实物展会摊位队列 | foreground | retained_delivery |

### 过程：含商品上游的展会摊位全新无源手持双筒望远镜零售 (`retail`)

#### 输入

##### 产品流

###### 全新完整无源手持双筒望远镜 (`binocular_goods`)

原实物仪器配置g，含随售镜包/背带/镜盖和包装。c_goods定义已消耗原ID及精确制造/先前托管因子。按g分别实例化，不作性能等效混合。损坏内部退回仅为台账移动，不是新完好商品。

- 选定流: 全新完整无源手持双筒望远镜
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: N_g/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_stock
- 来源: 

###### 闭合车次道路货运服务 (`freight`)

实际发运/储存/摊位/退回车次及精确车辆合同。按c_freight及capital纳入司机、能源、车辆/道路资本、维护和失败/空驶段。商品来源上游运输在本交接点前结束。

- 选定流: 闭合车次道路货运服务
- 流属性/单位: 运输功 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_freight
- 来源: 

###### 摊位外望远镜储存服务 (`storage`)

精确储存房间/柜及条件间隔；实际建筑/货架资本、温湿度控制/除湿、电力、干燥剂/清洁及残余物须有X_storage证据。范围遵循实际产品说明，不默认干燥储存耗能为零。与摊位空间分开。

- 选定流: 摊位外望远镜储存服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_storage/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_activity
- 来源: 

###### 临时展会摊位空间服务 (`stall`)

精确场地/帐篷合同，含占用几何、全部搭设/空闲/清场间隔、遮棚资本及X_stall内已含公用资源与清洁/废物资源。共享展会场所资源按pool及全部用户占用面积时分配。

- 选定流: 临时展会摊位空间服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_activity
- 来源: 

###### 有人服务的望远镜操作及手动演示服务 (`handling`)

精确接收/陈列/调焦/包装/索赔操作的原生人员小时。X_handling含工具/陈列资本及储存/摊位/支付未负责的实际清洁物料、电力、水和完整残余物处理；经核实服务来源内每项已含化合物须有精确成分/排放核算。不声称发生例行实验室试验。

- 选定流: 有人服务的望远镜操作及手动演示服务
- 流属性/单位: 时间 / h
- 数量规则: A_handling/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_activity
- 来源: 

###### 电子零售支付处理服务 (`payment`)

仅实际电子支付发生时适用。精确终端和远程供应方合同采用终端小时，按c_services构建分类事件/供应方资源；终端资本、通信及服务器组件仅负责一次。不用价格因子或未定义交易件。仅现金交易时，须以完整现金及处理方记录证明电子支付事件未发生；实际现金操作仍归handling。

- 选定流: 电子零售支付处理服务
- 流属性/单位: 时间 / h
- 数量规则: A_payment/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_activity
- 来源: 

###### 零售低压电力 (`electricity`)

仅所有有界服务因子未含的独立计量零售用电，包括实际照明或供能零售设备。供应方发电/输配损耗归其兼容供电来源，不重复计。未发生须有证据，不从望远镜无源操作推断。 按c_services分别保留原E_meter、归属E_attr及互斥C/T携带量E_C/E_T；卡片仅为E=E_attr-E_C-E_T的E/Q kWh，并采用精确同供应方/间隔因子。携带量及原供电向量一次进入以后继承托管，不再次计当期购买。

- 选定流: 零售低压电力
- 流属性/单位: 能量 / kWh
- 数量规则: E/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_activity
- 来源: 

###### 完整废望远镜处理链服务 (`binocular_chain`)

精确接收方合同按实测状态接收整具废仪器载体，包含合同准入的损坏仪器；c_waste固定唯一首次进入及全部下游最终处理。完整载体来源核实则不强制拆分；任何附加处理卡前先分离子级。

- 选定流: 完整废望远镜处理链服务
- 流属性/单位: 质量 / kg
- 数量规则: E_binocular/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_waste
- 来源: 

###### 完整废运输纸箱处理链服务 (`carton_chain`)

有条件的精确合同，针对一个完整原瓦楞运输纸箱载体，仅在接收并表征时含附着标签/胶带。原纸箱制造已属商品，此处只计处理。拆出的膜、衬垫或分离胶带需单独原子补全。

- 选定流: 完整废运输纸箱处理链服务
- 流属性/单位: 质量 / kg
- 数量规则: E_carton/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_waste
- 来源: 

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 含商品上游的已履行望远镜零售交付 (`retained_delivery`)

一个g的一具保留完整全新仪器所履行原始权益；Q及验收按c_output。不表示不同光学能力、质量或棱镜/镀膜配置等效。本服务产出不新增第二具制造望远镜。

- 选定流: 含商品上游的已履行望远镜零售交付
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: fixed_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: cp_stock
- 来源: 

###### 顾客保留无源双筒望远镜载体 (`retained_carrier`)

按实际原完整配置及交付状态记录的实物伴随产出，包括保留的补偿或不合格载体。按状态分别实例化，不将损坏或拒收状态描述为完好新商品。H按c_output；只有原验收合格履行计入Q。本实物产出不增加第二次制造因子。

- 选定流: 顾客保留无源双筒望远镜载体
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: H/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_stock
- 来源: 

##### 废物流

###### 废完整无源双筒望远镜载体 (`binocular_waste`)

按精确记录接收方准入的完好或损坏状态，完整废仪器实际净交接。质量仅含附着组件；分离子级在进入自身行前离开本载体。仅为实物输出，处理归binocular_chain。

- 选定流: 废完整无源双筒望远镜载体
- 流属性/单位: 质量 / kg
- 数量规则: N_binocular/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_waste
- 来源: 

###### 废完整瓦楞运输纸箱载体 (`carton_waste`)

按carton_chain接收的一个原完整运输纸箱净实测交接，含已表征附着组件。排除已拆组件及顾客保留零售包装。不二次应用制造或处理因子。

- 选定流: 废完整瓦楞运输纸箱载体
- 流属性/单位: 质量 / kg
- 数量规则: N_carton/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_waste
- 来源: 

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| pool | retail | 逐准确组件k在分配前固定原来源/版本/关口/期间、全部受益者I、目标成员及capital/c_freight实际原生驱动。F仅含完整直接观测向量Full及匹配全部物理需求一起移出的受益者；J=I减F保留部分直接受益者，其互斥部分直接向量为T_j。毛池R=B-sum_F Full-sum_J T；已有剩余模式凭原扣除及需求移除回执直接用同一R，不能再扣。对J内j独立实测同一组件/覆盖区间d_remaining,j=d_total,j-d_covered,j，再X_j=T_j+R*d_remaining,j/sum_J d_remaining；完整直接受益者只获Full。另一组件直接作业不移除本组件需求，不能由资源金额比例推覆盖需求。已归属准确目标X直接用，不另加直接量或份额。要求数量非负、全用户/闲置覆盖及sum_all X=B。R=0不除法，正R但剩余需求零/未知时保留具名原因果绝对责任及分配不完整。完整原生服务A仍独立观测，不以d_remaining替代；目标因子V_target/A乘A/Q只得一次V_target/Q，A=0的正X直接保留V_target/Q不虚造活动。保留来源版本及原队列更正，不转嫁无关后期队列。 共用人工用实际人小时、空间用占用面积小时、设备用占用资产小时，组件寿命驱动按capital。支付以c_services为准确权威实施，本规则不恢复全服务方均值。目标本期向量先组装再按c_services结转，继承组件向量分开保留；已有净来源须准确结转回执或重建转出前状态，绝不再次扣C/T。 V_target为实际目标X_j组件向量之和，不是额外资源或第二次分配。 固定capital/组件规则准许在剩余实际使用为零时采用预约容量时间，则须使用该准确剩余组件/区间的独立有证预约记录，执行相同已覆盖需求排除并纳入全部预约受益者；正R但使用与预约均缺失/零时保留绝对量/不完整。本规则保留c_services更详细的支付实施，包括来源模式及零R分支。 | ghg-product-2011 |
| capital | retail | 每个实际资产制造及最终处置向量按目标/全部用户全寿命服务驱动分配：仪器/工具及支付终端运行/预约小时、遮棚/储存面积时、车辆公里；远程整计算服务器CPU核秒、独立储存占用字节小时、网络传输字节以及独立归属设施机架占地面积时。精确组件与全部用户采用同一物理驱动及寿命边界。包含空闲/搭设，使用为零时采用c_services预约容量时规则。整设备含物料清单组件；额外部件仅在证明原来源未含时准入。实际替换件及维护与整资产制造互斥。资产责任人记录安装、实际累计总驱动、有证据的剩余寿命驱动预测、不确定性及责任用户；按截至当时实际量加预测剩余全部用户总量分配。每次报告关闭及重要使用/寿命变化时更新预测，核对已分配向量并出具可追踪修正凭证。退役时以实际全寿命资源/驱动替代预测，按全部先前受益方实际全寿命驱动进行最终调整，使累计分配精确等于实际资产向量；不得把先前用户修正全部计入最后队列。全寿命使用为零时按有证据的全寿命预约容量时分配；两者均无则保留未决所有者绝对责任，不声称完整且零负担。道路资本采用同路段寿命内目标车辆公里/全部用户车辆公里；实际期间维护/修复按road_components，先分实际工程原因/组件清单，再用独立有据适用载荷响应或明确非载荷服务驱动，不留给未指定未来车辆/载荷合同或通用轴重指数。未知全寿命总量须声明不确定性并有经审查估计证据，不采用默认寿命。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| upstream | retail | 首先按实测过程资源细分玻璃、镀膜、机加工及装配。在观察结果前，按供应方、设备/过程条件、阶段、起止时间及共同验收交接点定义每个实际生产作业期；不得事后挑选有利期间。批内按pool处理直接及剩余资源，逐资源组件分开。全部装载加热/镀膜工作的实测占用夹具体积乘暴露时间、机加工机器分钟是固定容量/占用驱动，不自动表示能源/热需求；人工采用实际人时。仅独立机理/受控证据证明实际材料/状态/周期下可用因果强度时，才将该占用单位用于特定运行组件。先直接计量/细分加热、蒸发、电力/轴功及其他强度不同组件，否则按physical_source_basis采用唯一可用实际物理需求，须实际材料/镀层/装载、温度/相态/周期历史、完整显热/潜热/蓄积/损耗/基础需求及独立验证。不预设每夹具体积小时等热量或每机器分钟等电耗。固有不可用时采用既有整池economic_source_pool，可取得但缺失的组件计量/物态/验证仍为missing_field_evidence。保留拒收组件、空载/失败批次及返工向量。在作业期共同交接点汇总这些不合格向量，按同阶段/作业期全部合格产出各自上述已准入组件特定容量/占用驱动、直接实测人工或独立可用物理能量/热负载分配，分子与合格产出求和分母使用同一量纲。每个合格产出自身直接/装载资源向量加不合格分摊后，才生成供应方原生产出因子。合格集合包含该交接点全部受益产品，不仅本PCR的g；不得让产出跳过更早未完成交接点以扩大分母。作业期没有合格产出或合格驱动之和为零时，保留具名作业期责任绝对向量，不生成归一化因子；仅凭有记录的因果延续/修复关系结转到关联后续合格作业期并核对一次，否则保持不完整。细分后同物态/期间有用产出质量键要求产出提供相同材料功能且物理可比，来源组件确由守恒共同材料吞吐或独立证实等组件强度控制；同材料本身不证明光学加工、镀膜或热需求相同。不符合门的组件按physical_source_basis或固有不可用economic_source_pool，不能自动按质量分配；废物不获得有用共产品抵扣，其产生方保留处理责任。矿物、化学品、能源及其他异功能剩余产出，仅在实际产出贡献唯一识别且可用时按physical_source_basis执行。整剩余池物理关系固有不能建立或不能使用时，采用已固定整池economic_source_pool。可取得但缺失的计量/产出/系数/验证/价值为missing_field_evidence，不切换经济分支，不要求供应商新方法合同。未决分支按原工程师/保管者证据记allocation_basis_unresolved。不提供通用玻璃收率、镀膜厚度、填充气体质量、组成或废物抵扣。 实际加热/镀膜/机器/人工组件仅在通过上述组件适用门后按pool执行，完整/部分直接覆盖物理工作与资源一起移除后才分剩余。仅上述可比功能/因果吞吐门通过后，有界质量生产约定为R=B-sum_all Direct_j；X_j=Direct_j+R*m_j/sum_all useful m，纳入同物态/关口/期间的全部有用成品库存，并有独立组成/水分基准证据。分离后产品专属直接作业不使产品退出仍共同的机理。R=0不除法；正R但有效分母缺失/非正时保留绝对量/不完整。全部生产分支携带原在制/期初向量，按原批次/组件核对实际有用生产、实际发运、成品库存、其他转出及责任损失。仅V_actual_dispatch除来源关口匹配原生D_dispatch，不用完整生产除较小发运，不重分继承库存，不给损失抵扣。原B为完整责任来源；有证已有剩余R保留原扣除/需求回执不变，或重建B再单扣。准确完整已分配产出向量保留范围/版本/库存谱系，不再分份。 | ghg-product-2011 |
| cohort | retail | 先用直接追踪将资源向量归属原实物ID；共享储存/摊位按实际占用面积时，操作按记录人时，货运按c_freight。未售成资源归属责任在售g队列。未售/外部转出ID携带实际向量，包括当期零售向量；不得当期和以后销售重复计费。永久演示资产转移是有凭证的转出。Q=0队列保留绝对向量，不能出具归一化数据集。不按价格分配，不预设退货率。 |  |
| component_lineage | retail | 对occurrence要求的实际拆分子级，逐件追原制造/先前托管向量；BOM质量本身不等于负担。剩余原共同向量仅在原阶段实际适用且有原期间证据时采用已固定upstream/physical_source_basis/economic_source_pool分支。新增拆件资源直接归属，或按pool实测同组件工作分配，与原向量分开。子向量之和加明确保留父谱系责任须等于原父向量加新资源，不得父子复制。缺原证据保留具名父谱系责任/联合不确定性；只有真实同父整组在一个匹配回执下共同接收时，才允许整向量随该组转移一次。不得虚构共同接收、逐子复制整向量、假定接收者零负担或无证抵扣供方。完整原件N_g/C/T计数规则不变：部分组件移动不是整原件C/T计数，也不是整父级抵扣。实际可恢复组件转移实例完成前须加入其实际状态特定卡及匹配子向量回执，核对保留及真实转出原始/历史/本期组件各一次，仅将有证实际转移组件向量纳入来源/结转对账，不能藏入完好仪器流。回执或原拆分未决时保留父级责任并标实例不完整，不要求未来新方法合同或新PCR研发。不可恢复废物子级仍为已消耗原商品责任，不是避免制造抵扣。 | ghg-product-2011 |
| road_components | freight | 实际路段建设/报废资本、匹配完整服务寿命全用户车公里及目标路段车公里，保留既有候选共同道路服务分配约定，并有剩余寿命预测/不确定性/调整；这不是通用轴载损伤定律。实际使用且其他来源未含桥/隧保留在责任分子。期间维护/修复先按实际工程作业/原因/组件清单拆分并直接归属可分工作。载荷相关路面/结构组件采用独立有据适用路段路面/病害/结构载荷响应或轴当量模型，校准实际车辆加货载轴重/轴组与通行次数，匹配同路段/车道/方向/期间和完整全用户类别/载荷谱。准入ESAL模型的驱动为sum_axle_groups(实际通行次数*适用LEF*路段实驶km)，各LEF须匹配实际轴组、路面类型/厚度或结构数及终端服务能力/有效域，不用通用指数或示例因子。非载荷/天气/共同服务维护采用全用户实测同路段车公里，作为声明的候选服务约定。载荷/非载荷清单拆分须来自实际工程作业/原因记录或独立有据物理组件模型，不以建模者自选总费用/资源B百分比拆分。逐组件向量核至完整道路责任，再将目标车辆资源只入闭合趟次一次，随后按pool/c_freight分给货物。缺组件拆分、载荷模型/数据、用户覆盖或原关口时保留具名绝对责任及不完整，不能省道路或把未知载荷组件改称非载荷。FHWA HCAS支持载荷/容量/病害区分，TMG支持实际轴载/LEF观测；两者不直接建立此全清单约定或验证实际道路模型。 | fhwa-hcas-1997; fhwa-tmg-esal-2022 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | cp_stock | foreground_records | 原仪器ID；g；光路/棱镜/镀膜/机身/填充物态；随售组件；e；验收；O/P/I/G/R/C/T/J/L；净毛kg；状态；向量；J/L互斥处置；丢失位置/去向状态；找回冲回及责任；child_original_constituent_vectors; original_parent_common_vectors; actual_separation_work; real_joint_group_receiver_receipt; retained_parent_responsibility; actual_component_transfer_receipt | 库存责任人在接收/交付/退回核对配置和原验收，逐ID扫描，以校准秤独立称裸仪器净质量和货批毛质量。区分财务退款、实物退回、替换和保留履行；明确损坏状态。 执行c_output/c_stock/c_goods；保留g特定数量及独立质量平衡，再按每参考流给出原生量 核实固定upstream/component_lineage/road_components及准确来源模式；缺原记录为实例证据缺口，不是重新选择分配方法。 | Item(s); kg | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_sources | retail | cp_sources | foreground_records | 供应方；阶段交接点；原组件向量B；直接/全部用户驱动；制造与先前托管向量；来源原生分母；资本寿命/维护；已含公用资源；废物完成；整设备BOM/排除部件；安装/实际累计全用户寿命驱动/剩余预测/更新/退役最终调整及修正凭证；作业期预定边界/共同合格交接点/全部合格集合及对应物理驱动/拒收空失败返工向量/零合格责任与因果延续；source_mode; complete_Full_all; partial_direct_vectors; matched_same_component_total_covered_remaining_demand; source_branch_status; original_output_functions_quantities_states; primary_equations_units_validity_independent_validation; alluseful_gate_values_quantities_currency_dates; WIP_finished_actual_dispatch_vectors; carry_applied_status; exact_preexport_or_alreadynet_receipts；实际资源组件ID；容量与能源功能区分；实际材料涂层装载温度相态周期历史；独立观察物理热能需求；显热潜热蓄积损耗基础项；等强度或守恒吞吐证据；可比产出功能；匹配已覆盖及剩余热负载 | 来源责任人取得每个精确g及有界服务原供应方资源记录与交接点/组件合同；核实来源哈希、上游共同交接点分配及pool/capital归属。拒绝不明定量组件，不从零售发票推断制造。 经pool及转出向量核算后才建立经核实精确X/A因子；通过相连卡片按每参考流计 按capital核对互斥整设备和全用户全寿命驱动、预测更新及退役累计调整；按upstream核对固定共同交接点全部合格驱动分母及零合格绝对向量责任。不得将未知或零分母视作零负担。 对支付组件，使用pool或本征服务因子前，须按c_services核查完整/部分覆盖、匹配J_c剩余需求及来源模式。已为剩余量/目标归属向量不再扣除，不得用全部事件/运行次数均值替代实际目标向量。 核实固定upstream/component_lineage/road_components及准确来源模式；缺原记录为实例证据缺口，不是重新选择分配方法。 生产或作业期不合格资源分份前审查upstream容量/能源及可比功能/质量适用门，不由占用单独推能源份额。 | 原生组件单位 | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_upstream | retail | binocular_goods | 上游来源分支/库存原件 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts | 来源工程师及保管者逐实际共同阶段记录全部有用产出功能/状态、原向量、upstream固定分支和一手物理证据或固有不可用；实测全部实际有用产出量、夹具体积时/机器/人时及适用同材料质量及适用水分和economic_source_pool同年关口价值、直接组件及原在制/成品/实际发运向量。核全部产出资源及供接回执，可用输入暂缺仍为现场缺口，不是未来选法。 | 实际产出/组件原生单位；kg；kg干物质；货币/原生产出 | 逐来源/阶段变化及期间/库存闭合 | 完整原生产队列及库存 | 实际供应阶段及全部有用接收者 | per reference flow | 一手方程/校准、全产出/向量/库存及量价闭合 |
| cp_activity | retail | cp_activity | foreground_records | 场所/组件；占用m2；间隔起止；人员分钟；寿命小时；计量kWh；回路；终端小时；分类支付事件ID及实际逐事件资源；清洁资源/残余物ID；E_meter/E_attr/E_C/E_T及供应方/回路/间隔；C/T原ID及向量凭证；CPU核秒/占用字节小时/传输字节/机架面积时；全部用户及预约容量时；全部实际事件向量；次数仅诊断；V_payment_terminal/V_payment_remote/V_payment；单次C/T扣除; 组件c/I_c/目标成员及事件或非事件责任者；毛B_c及毛量/剩余量/已归属来源模式；F_c/Full_ic/完整覆盖需求；J_c/D_ic/匹配直接覆盖及剩余d_res_ic；组件区间资源需求移除凭证；全部用户作业预约原始轨迹及时钟仪表校准；R_c/X_target,c及目标向量之和；零驱动原责任者；事件次数仅诊断；source_mode; complete_Full_all; partial_direct_vectors; matched_same_component_total_covered_remaining_demand; source_branch_status; original_output_functions_quantities_states; primary_equations_units_validity_independent_validation; alluseful_gate_values_quantities_currency_dates; WIP_finished_actual_dispatch_vectors; carry_applied_status; exact_preexport_or_alreadynet_receipts | 运营责任人记录搭设/空闲/陈列/手动演示/操作/清场间隔及实测面积；电力责任人保留校准电表间隔读数和回路归属。支付责任人核对授权/扣款/退款/失败及供应方资源。记录实际清洁及独立未发生证据；不能因无销售推断零。 执行c_services/pool/capital并结转C/T向量；原生活动按每参考流归一化一次。逐组件核实原生物理驱动、全部用户及原始计量/预约记录；按c_services先完整组装终端与远程V，再一次扣C/T。电力保留E_meter与E_attr，并将E_C/E_T及对应供电向量携带到接收库存；原始计量不因净分配而改写。零使用按预约规则，零使用且零预约保留未决责任。 支付/供应方责任人取得各完整组件区间，按c_services对全部用户核对Full/D资源和覆盖/剩余需求切片后，直接汇总实际目标远程向量，不作事件平均。已经剩余/归属路径不得重复扣除或分配。 核实固定upstream/component_lineage/road_components及准确来源模式；缺原记录为实例证据缺口，不是重新选择分配方法。 | m2*h；h；kWh；CPU-core*s；byte*h；byte；person-min；组件预留容量*h（按实际记录的核心、字节或端口带宽） | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_freight | retail | cp_freight | foreground_records | 车次及基地ID；每段；实际km；校准货批毛kg；全部受益方；实载/空驶；能源/司机/车辆/道路组件；直接归属；C/T向量；source_mode; complete_Full_all; partial_direct_vectors; matching_same_component_total_covered_remaining_tkm; engineering_work_cause_component_vectors; load_nonload_separation_evidence; alluser_axle_group_load_passes; LEF_domain_validation; carry_applied_status; exact_preexport_or_alreadynet_receipts | 运输责任人将签署货单与校准质量、里程表/GPS道路距离配对，定义含空返的完整闭合车次，在c_freight前取得车辆/道路来源资源及全部受益方驱动。保留失败配送及取回行程。 使用c_freight取得精确归属来源及每参考流原生tkm 核实固定upstream/component_lineage/road_components及准确来源模式；缺原记录为实例证据缺口，不是重新选择分配方法。 | kg; km; tkm | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_waste | retail | cp_waste | foreground_records | 父/子/载体ID；精确状态/材料；产生；期初末库存；总发运/实物退回；首次链进入E_s；阶段及合同ID；验收/完成；kg；方向转移；最终去向及责任 | 废物责任人每次产生/交接/退回以校准毛重减容器皮重记录独立称量载体，核对接收方材料验收。记录状态变化及父级退役而不丢失质量。取得最终处理完成及每个失败阶段资源；仅托管不够。若发生外部物质转移，采用occurrence的精确已审查方法，而非库存损失推断。 核对c_waste；完整链原生kg用E_s/Q，净废物交接按每参考流N_s/Q | kg | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_occurrence | retail | cp_occurrence | foreground_records | 场所/期间/阶段；检查及组件清单；发生/未发生；精确物种/方向/介质；原方法及单位；暴露历史；累积kg；检出界限；不确定性；不完整组件 | 责任运营者核对场所检查、实际物料/设备日志及供应方合同；环境专业人员在任何交换估计前独立核实原条件特定转移证据和方法。缺身份或方法为未决，不是零。 每项发生匹配唯一归属/卡片或记录范围不完整；兼容不重叠kg求和再按每参考流归一化 | 原生方法单位 | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail | Q=sum_e q_e。仅当一个原始权益e在声明退回/索赔期限后由顾客最终保留的一具原验收合格、完整全新、声明g的仪器p履行时q_e=1。每具保留p仅属于一个e；精确指定一具原验收合格p履行e。H按实际交付状态计全部最终顾客保留原载体，包括额外补偿；额外载体不新增Q。H为关闭后原ID总发运减实物退回，先配对G/R移动再计唯一保留ID。同e替换不产生额外e；拒收、毁损、取消且未保留以及内部转移不增加Q。财务退款本身既不证明实物退回，也不取消已履行并保留的原始权益；财务与实物事件分开记录。 | e; p; g; acceptance; retention; cp_stock | Q; H |  |
| c_stock | retail | 按原ID队列：O+P+I+R=G+C+T+J+L。O为期初库存，P为新外购库存，I为外部已有托管库存；三个输入集合互斥。G为顾客总发运，R为实际实物退回，C为期末库存，T为其他向外库存转移，J为实测/已识别转废退役原仪器，L为离开已知托管、位置/去向未决或另有证据的丢失原仪器。J和L为互斥处置；C/T互斥，输出ID可源自O/P/I。重复内部移动留在G/R，绝不变为新P/I。损坏退回按实际状态记账，不作为新完好产品输入。J/L各按原ID仅计一次；碎片子级不增加原仪器数。L按c_goods/cohort保留原始及累计负担，但不是实测废物产生量，也不证明环境释放或最终去向。后续找回先冲回同一L记录再重分类，不产生新制造。未知丢失去向仍是明确未决责任并阻止完整关闭。数量账与独立实测质量账分别记录。 | O; P; I; R; G; C; T; J; L; cp_stock | reconciled original-ID stock |  |
| c_goods | retail | 每个g的N_g=count((O union P union I) minus (C union T))，包括之后损失/拒收/废弃的已消耗原ID及保留销售仪器。V_goods=输入原制造向量加继承先前托管向量之和，减C/T实际携带的对应向量。g的商品因子为V_goods_g/N_g，卡片活动为N_g/Q；不同配置不得合并为性能等效。当期零售向量不含于V_goods。独立核对继承向量，不用变化后的当前湿/毛质量代替。N_g=0且存在责任非零向量时，明确保留该绝对向量/Q。 丢失原ID的L不得进入C/T扣除或用无证据废物量替代；其制造/继承负担保留，未知去向单独未决。 | O; P; I; C; T; original vectors; cp_stock; cp_sources | N_g; V_goods_g |  |
| c_services | retail | A_storage=sum占用m2*h；A_stall=sum独立摊位边界占用m2*h；A_handling=sum人员分钟/60；A_payment为本零售队列归属的终端活动/搭设/空闲小时。这些A_j是观察原生活动，不是资源向量。先采集原生活动并按pool/capital构建完整归属当期向量V_j，再仅一次扣互斥C/T原ID的精确当期向量：X_j=V_j-V_C,j-V_T,j。A_j>0时精确调整后服务因子为X_j/A_j，卡片活动为A_j/Q；分别保留V_j及C/T凭证。A_j=0时保留责任X_j/Q，不虚构活动。电力按供应方/回路/间隔分别核算：保留原校准E_meter kWh，按pool扣其他用户及服务已含用电后得E_attr，用同一直接/剩余物理驱动将E_C和E_T归属实际C/T ID，再令E=E_attr-E_C-E_T。电力卡以该间隔供电因子对应E/Q kWh；E_C/E_T及其精确来源向量一次转为以后继承托管，既不消失也不再次成为新消耗。净值为负阻止核对。支付须在一次C/T扣除之前完整构建V_payment_terminal及V_payment_remote。远程资源池为互斥整计算服务器（CPU核秒驱动）、独立储存设备（占用字节小时）及网络设备（传输字节），另含独立归属设施空间（机架占地面积时）；整设备包含其部件，已含内存/磁盘/机箱不得再计。实际组件区间仪表计量运行能源/辅助资源，制造/退役按capital采用匹配全部用户寿命驱动。逐组件c，支付/供应方资源责任人记录准确硬件配置、场址、门、来源版本、区间起止、毛资源向量B_c、全部事件及非事件受益方I_c、目标成员、实际原生物理需求及校准/时间对齐不确定性。供应方容量/作业日志和校准表读覆盖同一完整区间，含搭设、空闲和失败。未经核实的类型/配置/结果标签不能代替物理作业。F_c仅含有证据已完整归属组件向量Full_ic的受益方；每个Full_ic与准确匹配的完整物理需求范围同时移除。J_c=I_c minus F_c为剩余受益方。每个J_c中的i保留实测部分直接向量D_ic和剩余需求d_res_ic：仅移除同一组件直接向量实体覆盖的需求切片，不移除无关共享/后台需求。部分直接作业本身不排除整个事件。保留配对资源/需求移除凭证、覆盖及剩余时段/CPU核秒/字节小时/字节/面积时以及全部J_c成员。毛来源采用R_c=B_c-sum_Fc(Full_ic)-sum_Jc(D_ic)。有证据已为剩余量的来源直接使用其记录R_c，不再扣同一Full/D向量；保留完整毛量到剩余量核对及各互斥责任。sum_Jc(d_res_ic)>0时，X_target,c=sum_target_Fc(Full_ic)+sum_target_Jc(D_ic)+R_c*sum_target_Jc(d_res_ic)/sum_all_Jc(d_res_ic)。已有完整目标组件归属向量为互斥替代路径：仅保留一次，排除于此重建及全部已计剩余分子。剩余组件使用驱动为零时，在同一剩余范围/区间采用实际预约容量时间，执行相同匹配直接需求排除并保留全部预约受益方；不得复用未调整的全部事件分母。剩余使用和预约均为零而R_c非零时，保留具名供应方/原期间绝对向量及分配不完整，不能形成免费服务或次数因子。R_c=0时仅保留有证据Full/D贡献，不作除法。缺成员、物理需求、覆盖凭证或出现负剩余量使来源不完整。完成实际物理分配后，V_payment_remote=sum_c(X_target,c)，直接汇总目标事件完整组件向量。类型资源总量/次数仅可作诊断；即使授权/扣款/退款/失败类型、配置和结果相同，也不得用B_type/n_type或按次数再平均替代目标向量。各目标贡献只汇总一次，组装V_payment=V_payment_terminal+V_payment_remote，再以精确原ID当期向量仅一次计算X_payment=V_payment-V_C,payment-V_T,payment。原始A_payment仍独立实测终端小时；正A_payment以X_payment/A_payment配A_payment/Q，零A_payment走互斥绝对X_payment/Q路径。已经结转或归属组件不得再次扣除、平均或分配。费用不是物理活动。 每项准确C/T本期组件回执须声明提供的V_j/V_payment或电力E_attr是否已扣同一结转。对有证已有净来源原样保留，或重建转出前毛来源再执行上述单次扣除。不得对已有净来源再次扣C/T，也不得在组件及组装向量重复扣；原生仪表/活动记录不变。 | area; time; staff minutes; E_meter; E_attr; E_C; E_T; typed events; component physical drivers; reservations; full terminal and remote vectors; C; T; cp_activity; cp_sources; component_id; I_c; target_membership; source_mode; B_c; F_c; Full_ic; J_c; D_ic; covered_physical_demand; d_res_ic; removal_receipts; all_user_work_reservation_records; calibration; R_c; target_component_vectors; zero_driver_owner; diagnostic_event_counts; carry_applied_status; exact_preexport_or_alreadynet_receipts | A_storage; A_stall; A_handling; A_payment; E; V_j; X_j |  |
| c_freight | retail | A_freight=sum_leg独立称量货批毛kg*实际道路km/1000，单位tkm。分配前固定从基地出发回基地的闭合车次和全部受益方，含空驶/失败/退回路段。B为互斥完整车辆/司机/能源/资本/道路向量，road_components仅加入一次。逐组件按pool完整/部分直接路径和独立匹配全部/已覆盖/剩余货物吨公里需求执行，绝不扣直接向量后仍按原完整需求分R。完整直接受益者仅获Full；部分受益者获D加剩余需求份额；另一组件直接工作不移除此处需求。卡A_freight为独立实测完整原生货物吨公里，不是剩余需求或资源向量。组装实际目标V，再按cohort/c_services凭转出前/已有净回执单次移除准确本期C/T向量，得到X_freight。A_freight>0用X_freight/A_freight乘A_freight/Q一次；零原生责任资源保留原队列绝对X/Q。已有剩余或完整目标来源凭原回执保留，不再扣除/分份。R=0不除剩余分母；正R但有效剩余需求未知/零时按pool保留绝对量/不完整。道路原生驱动为货物分配前整车路段使用及全道路用户分母，不以货物吨公里作道路关口分母，不再次计道路。 | gross kg; road km; closed tour; all beneficiaries; B; direct vectors; C; T; cp_freight; source_mode; complete_Full_all; partial_direct_vectors; matching_same_component_total_covered_remaining_tkm; road_component_cause_models; carry_applied_status; exact_preexport_or_alreadynet_receipts | A_freight; X_freight | ghg-product-2011; fhwa-hcas-1997; fhwa-tmg-esal-2022 |
| c_waste | retail | 对每个实物载体状态s，以kg计：W_open+J_s+I_s+R_s+T_in+M_in=D_s+W_close+T_out+M_out。J_s为实测产生，I为外部转入，D为总向外发运，R为接收方实物退回，T为状态转换，M为测得/有界外部物质交换。净实物交接N_s=D_s-R_s；N_s不等于产生量或链条进入量。E_s为进入经核实完整处理链合同的唯一首次进入量；完整链精确来源仅按E_s/Q kg计一次。重发、拒收和内部阶段不新增E_s；完整链B保留每个实际部分/失败阶段，接受质量为零亦如此，E_s=0时使用归属X/Q。子级进入前停止父级实测质量计数，保留谱系和资源。每个载体须有最终处理完成证据、全部阶段ID及责任解除证据。中间托管凭证仅核对库存，不证明最终处理；即使已转托管，未结W_close/责任仍阻止完整关闭。 | W_open; J_s; I_s; R_s; T_in; M_in; D_s; W_close; T_out; M_out; E_s; cp_waste | N_s; E_s; waste closure |  |
| economic_source_pool | 物理不可分剩余有用来源全部产出 | 仅在upstream的physical_allocation_unusable准入，不能因可取得记录缺失而用。结果前固定实际共同生产关口/期间、全部有用产出及功能/本征单位、直接组件及受益者。R_k=B_k-sum_all D_ik；产品i价值v_i=sum_l q_il*p_il，采用同关口实测有用批量（含有用库存）及同币种/基准日期有据非负可比净关口价，按匹配完整生产年度数量加权。从真实独立合同或同产品/状态可比市场扣实测下游成本建立关口价值，拒绝任意关联/品牌影响或将望远镜零售价套材料/能源共产品。已售/转移/未售有用产出同样计价。X_ik=D_ik+R_k*v_i/sum_all v，全部有用产品参加整个剩余池。不混用不同用户物理/经济权重，不以处置费计价值、不将有用产出改废物、不默认零值或替代信用。R=0不除法，正R但总价值缺失/非正时保留绝对量/不完整，数量或剩余负值须更正。分离后直接作业仍保留产品于共同分母。要求sum_all X=B、准确原生量/同关口值和upstream原库存/实际发运闭合；原期间量价/资源更正须更新全部同原始已售/持有受益者。对相同完整有用产出集披露年度实测关口价最低/最高敏感性，不以较低敏感性结果选其他基准方法。此全向量政策采用GHG先物理后经济逻辑，不是通用因果证明。 独立证实真实零关口价值的有用产出仍明确留在全产出集合，v_i=0且总分母为正时经济权重为零；不得虚构正价格或删产出。缺失/不可靠值不是真零。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | X_ik; economic_pool_closure; actual_dispatch_vectors | ghg-product-2011 |
| physical_source_basis | 货物上游来源池 | 在upstream固定计数/时间/同材料质量分支及独立细分之后，只有一手机理方程或独立受控证据能在实测工况下唯一确定各实际产出j的非负同组件原生需求d_total,kj时，才准入物理来源依据。加性d_total,kj=a_kj*q_j是一种形式，a单位为组件原生资源/产出原生单位；非线性方程仅在无需建模者另选交互/基础份额即可确定贡献时准入。固定联产比或仅总量非线性定律不能识别各需求。独立U_k须在事前固定计量/模型不确定性内与sum_all d_total,kj对账，包含全部有用产出、库存、失败及基础/闲置组件。系数/函数须一手方程定位、单位、实际有效域及独立验证，只有观察拟合不够。守恒不能唯一确定时须受控独立变化识别，不能虚构独立观察。实体服务组件按pool完整/部分直接覆盖和匹配剩余同组件原生需求处理，不把负担向量比例当已覆盖实体工作。剩余J采用X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj，完整直接覆盖者仅获Full；要求数量/剩余非负且sum_all X_kj=B_k。组件/单位分开，R=0不相除，正R但需求缺失/零则保留绝对量/不完整。共同生产池中的产品专属直接作业，不使产品退出仍共同的机理；供方过程工程师记录实际机理/约束及独立证据，来源保管人提供原始产出/表计/库存/价格，数据作者绑定准确来源哈希，记录physical_basis_usable、physical_allocation_unusable或allocation_basis_unresolved。固有共同交互或受限联产使产出专属物理贡献不可用时触发已固定整池economic_source_pool，通常可用计量缺失仍属现场证据缺口。供方签名、缺方便表计或结果偏好不能选择分支。 | stage_pool_ID; all_output_functions_states_native_quantities; common_gate_period; B_k; D_ik; original_stock_versions; branch_status_reason; primary_equations_units_validity; independent_physical_validation; all_output_moisture_dry_mass; gate_prices_quantities_currency_dates; comparable_value_corrections; original_WIP_finished_actual_dispatch_vectors; donor_receiver_receipts; cp_upstream | source_branch; physical_target_vectors; actual_dispatch_vector | ghg-product-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | retail | 所有具体流身份未核实。使用前取得精确产品/服务/废物物态、流类型、属性/单位及适用时环境区室的官方直读响应和哈希凭证；核实正式英/中文名及数据状态。数量支持本身不绑定望远镜或服务身份。 | 原始响应；凭证哈希；适用性决策 |
| measurement | retail | 每个责任采集者在整个队列每次边界事件记录原始观察，含退回/索赔、校准、负责人、时间、位置、缺值和不确定性。原生单位可见。不用目录质量、默认燃油因子、额定功率或支付价格替代测量。 | 校准与台账；签署原始到汇总核对 |
| sources | retail | 每个完整服务因子须暴露实际供应方/配置、起止交接点、原生活动、资源向量、全部受益方驱动、资本/维护、损耗及废物最终去向。无法核实已含组件时披露覆盖不完整并取得原子证据；通用全包服务声明不能填补缺口。 | 合同、组件归属矩阵、供应方原始数据及最终处理凭证 |
| alignment | retail | 保留原ID、配置及e到p谱系；独立数量/质量/向量核对以及双语同义审查。案例仅描述可能路线，不是实测清单或默认因子。未知身份、缺失交换、未决废物或未关闭Q阻止实例完整状态。 | 签署关闭矩阵及不确定性/缺失数据登记 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| complete_instance | retail | 要求准入范围、Q>0及已履行原始权益；关闭的库存/质量/向量账、全部原g来源交接点、服务组件归属、全部条件发生及最终废物完成。未知数据/身份或缺失实际交换表示不完整，绝非零。 |
| no_duplication | retail | 核实每个原ID、组件及向量仅计一次；G/R内部移动不新增商品，C/T携带实际向量，商品不含当期零售，完整链E不同于产生/净发运，服务已含资源不再作直接输入。 |
| translation | retail | 英/中文须保留全部条件、否定、公式、卡片物态/单位、协议及来源限制。candidate/aligned不是科学或发布批准。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | goods_inclusive_retail_service |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 证据完整后用于精确声明全新无源望远镜g及实物展会摊位交付边界 |
| excluded_use | 排除电子稳像、数码、热成像、激光测距或夜视仪器，其供能运行/充电及电子废物路线不同；排除单筒镜、支架式天文系统、眼镜、二手/翻新商品、作为服务出售的维修/制造、常设商店及网络下单配送渠道。本队列内零售托管所发生的维修或替换责任仍须计入；修复仪器不得提升为全新合格产出。本PCR不提供跨配置光学性能等效或消费者使用寿命。 |
| required_metadata | 全部必需限定信息、原始到归一化谱系、服务合同、原生单位、原ID/权益映射及来源哈希 |
| required_quality_disclosure | 身份状态、缺失、不确定性、全部条件交换、最终处理及资格状态 |
| update_trigger | 配置、交接点、供应方、场所、方法、托管、处理或身份证据变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| eyebrook-2018 | handbook | Eyebrook Wild Bird Feeds, August 2018 Newsletter, page 1; https://www.eyebrookwildbirdfeeds.co.uk/wp-content/uploads/2021/10/2018-Summer.pdf | 历史参展者对展会摊位销售双筒望远镜的原始报告；实际路线案例，不是销量或每个展位准入证据 |
| unsd-624 | official_guidance | UNSD CPC Version 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 准入市场摊位；无清单因子 |
| unsd-62452 | official_guidance | UNSD CPC Version 3.0 subclass 62452; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62452 | 光学483组范围及更窄双筒镜类别；已接受映射单独治理，无清单因子 |
| birdfair-exhibitors | handbook | Global Birdfair, List of Exhibitors; https://globalbirdfair.org/list-of-exhibitors | 跨品牌实际临时展会光学参展者；无实测销量/能源，不假定每个展位销售 |
| nikon-precautions | handbook | Nikon, Precautions, How to Use Binoculars; https://imaging.nikon.com/sport-optics/guide/binoculars/using/using_04/ | 保养/储存风险案例；以精确g说明为准；无通用溶剂规则或消耗因子 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard（2011），第8–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分/可用物理后经济层级；有界光学作业期/组件/同材料及全清单约定为候选PCR政策，不是通用物理因果或实际来源/模型验证。 |
| fhwa-hcas-1997 | official_guidance | FHWA1997 Highway Cost Allocation Study, Executive Summary, Allocation of2000 Federal Highway Program Costs — https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | 基础容量与载荷增量、维护/修复病害贡献区分；原文为费用责任指南，不是全清单标准。本PCR明确要求实际工程组件拆分，非载荷车公里全清单法为候选约定，不以费用份额换资源。 |
| fhwa-tmg-esal-2022 | official_guidance | FHWA2022 Traffic Monitoring Guide, AppendixF §§F.1–F.3.2 — https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | 实际轴组/载荷谱/动态称重及有效域匹配ESAL/LEF输入；轴重含车辆与货物，匹配车道/方向覆盖。不采用表中示例、通用幂指数或未验证路面模型。 |
