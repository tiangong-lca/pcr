---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-leather-goods-and-travel-accessories
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的市场摊位全新皮革手提包零售

## 1. 范围与适用性

全新完整非电动手提包，其承载外层主体为动物来源鞣制皮革，含原配带、提手、衬里及闭合件，经有人服务市场摊位面对面交付。保持原动物皮纤维结构的头层、剖层及涂层皮革、不同动物物种、鞣法、表面处理、形状、容量、尺寸和制造者均以分别声明配置g准入。手提包为个人携带包，含单肩、斜挎及托特形式；排除轮式行李和双肩背包。本类别需要原皮/鞣厂来源、组件和表面披露、考虑水分的质量核算及完整组装物库存/废物归属。这些方法理由定义材料和对象边界，而非品牌、SKU、颜色或任意尺寸。不预设不同配置容量或使用寿命等效。

排除重组/粘合纤维片、仿皮聚合物或织物主体包、带毛皮包、二手/翻新包、钱包、鞋类、旅行箱、双肩包、电动包、常设店铺及远程订单渠道。混合非皮革承载主体面板须另经类别审查；普通包带、五金、衬里及外加表面处理是本类别内已表征组件。制造、修理、改色或化学翻新服务销售不属于本未改制成品零售路线。实际队列损坏、清洁、索赔及废物责任仍计入；修复旧物不能变为全新合格产出。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-leather-goods-and-travel-accessories |
| classification_refs | CPC 3.0 62456; narrower |
| covered_products | 全新完整非电动手提包，其承载外层主体为动物来源鞣制皮革，含原配带、提手、衬里及闭合件，经有人服务市场摊位面对面交付。保持原动物皮纤维结构的头层、剖层及涂层皮革、不同动物物种、鞣法、表面处理、形状、容量、尺寸和制造者均以分别声明配置g准入。手提包为个人携带包，含单肩、斜挎及托特形式；排除轮式行李和双肩背包。本类别需要原皮/鞣厂来源、组件和表面披露、考虑水分的质量核算及完整组装物库存/废物归属。这些方法理由定义材料和对象边界，而非品牌、SKU、颜色或任意尺寸。不预设不同配置容量或使用寿命等效。 |
| excluded_products | 排除重组/粘合纤维片、仿皮聚合物或织物主体包、带毛皮包、二手/翻新包、钱包、鞋类、旅行箱、双肩包、电动包、常设店铺及远程订单渠道。混合非皮革承载主体面板须另经类别审查；普通包带、五金、衬里及外加表面处理是本类别内已表征组件。制造、修理、改色或化学翻新服务销售不属于本未改制成品零售路线。实际队列损坏、清洁、索赔及废物责任仍计入；修复旧物不能变为全新合格产出。 |
| representative_product | 跨制造者及材料/设计配置的完整皮革手提包 |
| production_route | 制造 -> 供应商发运 -> 道路货运/储存 -> 市场摊位交付 -> 退回/索赔及废物关闭 |
| market_state | 具有声明原随售配置g的全新完整手提包 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的有人服务市场摊位皮革手提包零售交付 |
| How much | 一个g的一个完整手提包的已履行原始权益 |
| How well | 队列关闭后保留的原验收合格全新完整配置；披露精确尺寸/设计及材料状态 |
| How long or cycle | 一个声明发运到退回/索赔期限的队列；要求责任废物最终关闭 |
| reference_flow_link | retained_delivery |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的已履行皮革手提包零售交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g；物种/鞣法/表面/组件配置；随售包装；容量及尺寸；验收及原ID；实际市场摊位/供应方；地域/期间；退回/索赔期限；Q；来源交接点；归属；未决身份与不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | reference product | 物品数量 | Item(s) | 一个参考流为c_output的一个已履行原始权益，不是包千克、售价或人员小时。 |
| native_units | all inventory rows | 原生实测属性 | Item(s); kg; h; m2*h; kWh; tkm | 保留原生分子，仅除Q一次。1000 kg = 1 t，60 min = 1 h；质量、面积及时间独立测量。不提供密度、标称质量或尺寸/设计及材料状态转换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应商发运点全新完整皮革手提包，附完整上游制造来源 |
| starting_condition_role | goods_inclusive_retail_service |
| product_classification_scope | CPC 3.0 62456; narrower |
| recursive_input_rule | 绝不递归用本零售服务替代原制造；按原ID一次携带先前托管向量 |
| upstream_dataset_requirement | 经核实g特定从摇篮到发运来源及互斥精确服务组件因子 |
| disclosure | 实际配置、供应方交接点、托管、处理关闭、缺失身份/数据及不确定性 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 全新完整非电动手提包，其承载外层主体为动物来源鞣制皮革，含原配带、提手、衬里及闭合件，经有人服务市场摊位面对面交付。保持原动物皮纤维结构的头层、剖层及涂层皮革、不同动物物种、鞣法、表面处理、形状、容量、尺寸和制造者均以分别声明配置g准入。手提包为个人携带包，含单肩、斜挎及托特形式；排除轮式行李和双肩背包。本类别需要原皮/鞣厂来源、组件和表面披露、考虑水分的质量核算及完整组装物库存/废物归属。这些方法理由定义材料和对象边界，而非品牌、SKU、颜色或任意尺寸。不预设不同配置容量或使用寿命等效。 | unsd-624; unsd-62456; market-case; leather-case; daily-market; lwg-definition |
| gates | retail | 商品包括畜牧及屠宰联合分配的原皮负担、防腐、准备/鞣制/复鞣/染色/整理、裁剪缝制、实际衬里/包带/五金、组装、原包装、损耗、资本和供应商发运前运输。声明动物、鞣法、整理化学及实际链条；不默认皮革为无负担屠宰废物。零售之后涵盖全部运输、储存、摊位/陈列、操作、清洁、支付、退回及责任废物最终处理。消费者出行/使用/之后处置不属本交付服务。再生非皮革组件从声明收集点起计实际回收资源，不给避免初生生产抵扣。 |  |
| material_and_care | retail | Leather Working Group定义区分保持原纤维结构的鞣制动物皮与纤维粉碎后重组片材，粒面缺失时要求剖层皮革限定。应用实际版本材料定义，包括涂层分类；营销皮革标签本身不证明物种、鞣法、干含量或完整BOM。不能因组装物称皮包就把衬里、五金或整理层当皮革。销售者及市场原件只证明手提包供应和市场地点，不是实测销量或某配置组成。FAQ属于相邻但独立的Spitalfields Traders Market，而不是该销售者的Old Spitalfields条目；它只提供独立路线背景，不能确定该销售者所在地。它说明新增包/皮革申请已饱和，不表示既有摊位被排除，也不证明商户当前出席。运营方列出周四不营业而销售者列出包括周四的每日交易；两者均非实际出席账。须实际有日期摊位/货批证据。储存和清洁采用实际保养/条件要求，不预设通用配方或例行实验室试验。 | lwg-definition; market-case; leather-case; market-faq |
| ownership | retail | 商品负责完整手提包及原随售包装至供应商发运，内含皮革、衬里、五金或整理层不得再次作购买投入。货运负责车辆/司机/能源/道路及维护。储存负责摊位外设施；摊位负责场地/遮棚及已含公用资源；操作负责这些来源未含的人员、工具及陈列设备。支付负责互斥终端/网络资源。直接电力仅含每个服务因子未含实测零售用电。实物废物输出不添加第二次处理因子。明确组件/阶段/时间/地点归属；同时运行的不同资产不是重复。 |  |
| occurrence | retail | 每个场所/阶段要求签署发生记录，或通过核对物料/设备登记、检查及供应方组件记录证明未发生；缺记录表示不完整。不预设额外零售袋。实际新增包装须有自身原子制造/首次使用/复用/库存协议方可完整。废手提包载体不含拆出的包装和清洁残余；纸箱载体仅在实际原瓦楞纸箱及已表征附着组件被接收时适用。回收手提包碎片仅在同一精确准入合同下可维持一个实测皮革组装物载体；分别发运的子级须先停止父级质量计数并具有单独原子行。实际化学品、布、防护膜、含整理剂液体、皮革粉尘或环境交换须有精确物态/物种/方向/介质及经核实来源组件或独立卡/协议；通用废物或完好手提包投入不得掩盖。直接水分或挥发物转移用c_exchange，明确物种、包配置及实际条件/暴露历史。经验证累积来源结果须匹配这些条件；无适用测量或界限时保留交换覆盖缺失及不完整状态，不作零值或从不变净质量推断。不声称发生例行试验。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的市场摊位全新皮革手提包零售 | required | 准入实物市场摊位队列 | foreground | retained_delivery |

### 过程：含商品上游的市场摊位全新皮革手提包零售 (`retail`)

#### 输入

##### 产品流

###### 全新完整皮革手提包 (`bag_goods`)

原实物手提包配置g，含原随售包装，不单独购买内含组件。c_goods定义已消耗原ID及精确制造/先前托管因子。按g分别实例化，不作性能等效混合。损坏内部退回仅为台账移动，不是新完好商品。

- 选定流: 全新完整皮革手提包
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

###### 摊位外皮革手提包储存服务 (`storage`)

精确储存房间/柜及条件间隔；实际建筑/保险柜/货架/安防资本、照明、温湿度控制、电力、状态保护、清洁及残余物须有X_storage证据。范围遵循实际产品说明，不默认干燥储存耗能为零。与摊位空间分开。

- 选定流: 摊位外皮革手提包储存服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_storage/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_activity
- 来源: 

###### 市场摊位空间服务 (`stall`)

精确场地/遮棚合同，含占用几何、全部搭设/空闲/清场间隔、遮棚资本及X_stall内已含公用资源与清洁/废物资源。共享市场场所资源按pool及全部用户占用面积时分配。

- 选定流: 市场摊位空间服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: calculated_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: calculated_from_collection
- 采集协议: cp_activity
- 来源: 

###### 有人服务的皮革手提包操作及试背服务 (`handling`)

精确接收/陈列/试背/包装/索赔操作的原生人员小时。X_handling含工具/陈列资本及储存/摊位/支付未负责的实际清洁物料、电力、水和完整残余物处理；经核实服务来源内每项已含化合物须有精确成分/排放核算。不声称发生例行实验室试验。 实际零售阶段验证按verification_resources为本服务互斥组件，实际运行资源与本征服务基准分开保留。

- 选定流: 有人服务的皮革手提包操作及试背服务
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

仅所有有界服务因子未含的独立计量零售用电，包括实际照明或供能零售设备。供应方发电/输配损耗归其兼容供电来源，不重复计。未发生须有证据，不从包无动力组件推断。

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

###### 完整废皮革手提包处理链服务 (`bag_chain`)

精确接收方合同按实测状态接收整个废手提包载体，仅在该精确同一合同准入时含损坏手提包及回收同组装碎片；c_waste固定唯一首次进入及全部下游最终处理。完整载体来源核实则不强制拆分；任何附加处理卡前先分离子级。

- 选定流: 完整废皮革手提包处理链服务
- 流属性/单位: 质量 / kg
- 数量规则: E_bag/Q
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

###### 含商品上游的已履行皮革手提包零售交付 (`retained_delivery`)

一个g的一个保留完整全新手提包所履行原始权益；Q及验收按c_output。不表示不同尺寸/设计、质量或物种/鞣法配置等效。本服务产出不新增第二个制造皮革手提包。

- 选定流: 含商品上游的已履行皮革手提包零售交付
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: fixed_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: cp_stock
- 来源: 

###### 顾客保留皮革手提包载体 (`retained_carrier`)

按实际原完整配置及交付状态记录的实物伴随产出，包括保留的补偿或不合格载体。按状态分别实例化，不将损坏或拒收状态描述为完好新商品。H按c_output；只有原验收合格履行计入Q。本实物产出不增加第二次制造因子。

- 选定流: 顾客保留皮革手提包载体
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

###### 废完整皮革手提包载体 (`bag_waste`)

按精确记录接收方准入的完好、损坏或同合同回收碎片状态，废手提包载体实际净交接。排除拆出包装/残余物。质量仅含附着组件；分离子级在进入自身行前离开本载体。仅为实物输出，处理归bag_chain。

- 选定流: 废完整皮革手提包载体
- 流属性/单位: 质量 / kg
- 数量规则: N_bag/Q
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

| rule_id | 适用对象 | 规则 |
| --- | --- | --- |
| pool | retail | 每项资源组件B采用三个互斥路径：已经归属目标的向量X只保留一次；直接观察的目标量只保留一次；总共享池先扣除全部受益方直接向量，R=B-sum_all_direct，再X_target=direct_target+R*d_target/sum_all_d。搭设、空闲、失败及零产出资源保留在责任池。负剩余量或零驱动分母阻止关闭。原生活动A_target>0时建立精确来源因子X_target/A_target并乘A_target/Q；若A_target=0则保留明确已归属资源向量X_target/Q，绝不除零或丢弃。不重新分配已归属X，不再乘第二次B/D。 仅对实际验证组件，完整/部分/已归属路径以verification_resources为准，优先于此一般式。此时一般式B范围是凭证证明的F_c完整组件资源及匹配完整需求同步移除之后。sum_all_direct仅含J_c内部分直接D向量；Full已从此一般式B移除，绝不能再次扣除。direct_target为目标J_c部分直接贡献，所有d/sum_all_d仅采用同组件/区间J_c内实测剩余d_res需求。一般目标式仅表示J_c贡献，目标Full贡献按verification_resources在式外只加一次。已为剩余量或完整目标归属的来源不得再作毛池扣除/分配。此解释不改变其他服务驱动或路线。 逐普通非验证组件，直接实测资源切片仅以独立实测同组件覆盖作业／容量配对移除：d_remaining=d_total-d_covered。全部剩余 d/sum_all_d 均为全部受益者这些剩余驱动，完全覆盖范围排除，部分覆盖仅保留未匹配需求。已直计作业仍用独立基础／资本时保留其组件驱动。费用／负担比例不能证明覆盖原生需求。A_j 与目标 X_j 分别保留，同标签本身不证明提供方均值缩放。剩余为正而剩余需求未知／零时保留绝对责任并判不完整。验证继续完整执行既有 verification_resources F_c/J_c 方法，不改变该方法。 |
| verification_resources | retail | 仅适用于实际验证运行，不假定例行测试。质量/实际执行实验室负责人在结果前固定请求/运行/样品/原始g/批次/队列ID、实际方法配置、执行阶段、组件来源版本、区间起止及全部受益运行/用户，包括其他批次、失败、准备和闲置责任方。逐运行/区间及批次关闭保留签署仪器作业/预约/空间原始日志及校准仪表/秤/时钟记录，附量程、分辨率、同步、漂移核查和不确定性；方法/配置/结果标签不代表资源需求相等。逐物理组件c采用完整全部受益方范围I_c。F_c仅含凭证证明组件向量Full_rc已完整归属的运行/用户；其向量及精确匹配覆盖物理需求同时移除。J_c=I_c minus F_c保留部分直接及未归属运行。每个J_c中的r保留部分直接资源D_rc及实测剩余需求d_res_rc，仅排除同一组件直接覆盖的需求切片，无关共享/后台受益仍保留。毛来源用R_c=B_c-sum_Fc(Full_rc)-sum_Jc(D_rc)；已为剩余量的来源直接用经核对R_c，不再扣同一已覆盖资源。剩余需求为正时，X_target,c=sum_target_Fc(Full_rc)+sum_target_Jc(D_rc)+R_c*sum_target_Jc(d_res_rc)/sum_all_Jc(d_res_rc)。已有完整目标归属X为互斥替代路径，绕过此重建并排除于全部已计共享分子。来源模式、完整/部分覆盖、匹配移除/剩余需求及全部受益方须可审计。仪器运行资源采用实际组件表计/负载轨迹归属；仅在已验证同运行状态层且实测每仪器小时资源相等时允许时间比例，否则须可归属实测能源/资源。仪器原始资本按排他运行加已承诺闲置仪器小时，占该资产全部用户有证据寿命小时，执行capital；已经寿命归属的组件不再计资本。人员用实际任务人时，空间用实测占用m2*h，各水/试剂/材料使用各自实测运行原生数量；共享过程数量须用校准流量/质量轨迹在排他记录运行作业区间内积分。并发且不可分时须有实际逐运行可归属原生数量；仅整过程轨迹不充分，缺归属保持不完整，不按运行次数分配。递送及残余处理保留实际货件/物态/路线和最终阶段资源记录、匹配全部受益方物理驱动及互斥来源责任；缺因果驱动/覆盖保持不完整。全部准备/闲置/失败资源保留。R_c=0时仅保留Full/D且不作除法；R_c非零而剩余驱动为零时，由具名原执行阶段/队列保留绝对向量及分配不完整，不虚构率或转给后续销售。缺实际运行记录不证明未发生。实际目标组件仅一次汇入V_verify_target；全部运行总量/次数仅诊断，不作目标因子或乘实际目标向量。上游验证仅留在已覆盖供应商来源；零售验证作为handling的互斥当期组件。商品已含样品原始制造不得再作运行投入；实际样品退役/父子数量和实际残余按既有原ID阶段账只保留一次。不得将实际运行/样品资源乘估计未取样总体，或在排放外推中重复。先组装完整当期服务向量，再仅一次结转有独立证据的原ID C/T份额；已结转份额不再扣。A_handling仍为声明操作合同实际实测人时。仅合同拥有该实测人时时将测试人员时间纳入一次；购买运行或资源向量不能虚构人员小时。互斥实际验证向量按c_services加入完整handling来源；正A_handling以最终净X_handling/A_handling配A_handling/Q，零A_handling采用互斥绝对组件路径。 Q=0时保留原队列绝对资源及归一化不完整。 |
| capital | retail | 每个实际资产制造及最终处置向量按目标/全部用户全寿命服务驱动分配：实际永久陈列包及陈列/试背资产有记录的归属陈列/试背服务小时、实测工具运行小时、遮棚/储存面积时、车辆公里。普通售出包不假定运行时间；永久陈列包凭原ID库存转移凭证及继承制造向量进入一次，不是第二次整包购买。空闲/搭设纳入同一寿命核算。实际替换件及维护与整资产制造互斥。道路资本采用同路段寿命内目标车辆公里/全部用户车辆公里；路面磨损相关维护须有独立审查的精确车辆/载荷函数、单位及全部用户分母，不假定通用轴重指数。每报告期更新全部用户实际/预计全寿命总量，保留既分配向量，并在退役/替换时为所有受影响先前受益者重算最终份额，针对既分配量发出可追踪正/负修正使总份额等于一；绝不把余量倾倒于最后队列；零使用资产保留责任绝对资源。未知全寿命总量须声明不确定性并有经审查估计证据，不采用默认寿命。 |
| upstream | retail | 以直接记录优先细分畜牧、屠宰、原皮准备、鞣制、整理、裁剪和组装。不得合并农场与屠宰分配。牛／水牛农场关口遵循 FAO 大反刍阶段层级：先分离实际活动，再以实际产奶／活体动物／役用功能的实际饲料摄入／生理能量需求对共同农场资源作生物物理分配。绑定既有模型公式／版本、物种／生理状态、饲料能量及全部实际共同功能，不用默认系数，不把牛模型外推其他物种。实际活体动物产出将已分配继承农场向量仅一次带入屠宰；原皮不是额外农场产出而再次携同一向量。屠宰先分离可直接追踪加工资源，不可分异功能共同池（人可食肉组与原皮／其他共同功能组）在同屠宰关口按经济份额，含继承活体负担一次。不得用质量或皮革零售价替代该组功能区别。明确活体/胴体/鲜皮/盐渍皮状态；不混用干湿质量或零售包价格，不预设原皮零负担，不给废物抵扣。鞣制／剖层共产品仅不能细分不构成经济分配许可，执行下文固定因果物理／固有不适用准入。共享皮革加工可用实测厚度／条件下合格可售面积，裁剪可用实际裁片面积，缝制／组装可用实测机器／人时，但仅当准确组件对全部受益者的相关单位资源通量相等已获独立证明。相同材料／操作标签或经过时间本身不证明能源／化学／几何需求相同；否则用下文来源特定因果分支。在结果已知前固定责任制造批组、阶段交接点、产品队列及全部合格同交接点产出分母。拒收和零合格批次资源留在该批组池，仅除其完整实际合格产出。如果整个固定批组零合格产出，保留绝对资源及不完整状态；不随意转给以后成功批次，不出具未定义因子。内部裁剪废料保持唯一谱系：每次再加工资源计入，外购原皮只计一次。不作推测避免材料抵扣。保留供应方原分配及敏感性。 对任一准入动物物种或皮革／组件阶段，先直归／细分，再仅在有实际因果资源／产出关系、公式／单位、条件、全部有用共同产出功能／数量及适用证据时准入已建立且经独立审查的来源特定物理模型。FAO 大反刍生物物理公式仅适用于其实际物种／系统领域；其他物种须有适用的既有因果模型，不编造系数，不自动经济默认。不可分异功能共同池若固有无法建立或使用代表性物理关系，则对整个剩余池经济分配：X_j=Direct_j+R*q_j*p_j/sum_all(q*p)，采用各共同关口实际有用产量及最近五个已完成生产年度数量加权净出关口价格；较年轻来源仅用全部已有完整年度，披露窗口／不确定性，不插补不存在年度。固定币种／基准日期，仅有后续市场价时独立有据扣后续成本。全部有用共产品／成品库存参与，处置费及假想避免产品不参与。可取得物理记录、q 或可靠价格缺失仍为实例缺证，不是回退许可。来源工程师／保管人与独立审查者在准入前为全部来源产出／购买者固定唯一方法／版本／有效期；五年估值及准确全向量实施为受 FAO 启发的候选 PCR 政策，不是皮革实证模型或法律合规声明。保留既有结果前活动、拒收／返工／零合格活动责任。所有分支均按互斥原阶段／状态／关口／来源版本库存集合核 V_dispatch_stage=V_open_stage+V_current_stage-V_close_stage-V_WIP_stage-V_transfer_stage；仅独立实测同实际产出的正 D_dispatch_stage 除对应发运向量，完整手提包发运为同批原完整包数。活动资源先覆盖全部合格实际生产量含保留成品库存，放行携实际已分配向量，不以整生产向量除较小发运量。保留实际来源变化及继承向量更正，不按当前湿质量估原制造。 来源依据：fao-leap-large-ruminants-2016；ghg-product-allocation。 各经济关口全部实际有用产量 q_j 非负，已核实同关口价值非负；真实零价有用产出仍明确保留在产出／价值登记中，采用其实际零份额，不遗漏身份或库存。负价处置按实际废物／处理责任分类，绝非有用产出信用或负分母；未决负值仍为分类／估值缺证。R=0 时保留直接向量而不计算经济分数。R>0 且完整匹配关口总价值非正或未知时，保留共同池绝对责任并判分配不完整；不编造价格／等份、不删产出、不换方法。 |
| cohort | retail | 先用直接追踪将资源向量归属原实物ID；共享储存/摊位按实际占用面积时，操作按记录人时，货运按c_freight。未售成资源归属责任在售g队列。未售/外部转出ID携带实际向量，包括当期零售向量；不得当期和以后销售重复计费。永久陈列/试背资产转移是有凭证的转出。Q=0队列保留绝对向量，不能出具归一化数据集。不按价格分配，不预设退货率。 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | cp_stock | foreground_records | 原手提包ID；g；物种/鞣法/表面/组件状态；组成；鞣厂/BOM；随售组件；e；验收；O/P/I/G/R/C/T/J/L；净毛kg；状态；向量 | 库存责任人在接收/交付/退回核对配置和原验收，逐ID扫描，以校准秤独立称裸手提包净质量和货批毛质量。区分财务退款、实物退回、替换和保留履行；明确损坏状态。 执行c_output/c_stock/c_goods；保留g特定数量及独立质量平衡，再按每参考流给出原生量 | Item(s); kg | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_material | retail | cp_material | foreground_records | g；物种；粒面/剖层状态；鞣法；涂层/整理；组件BOM及实测质量；调湿温度/相对湿度/时间；毛重/容器皮重；组件水分方法/湿基；样品ID；校准；不确定性; 实际验证请求/运行/样品/原队列及执行阶段责任者；准确组件/来源/配置/区间及全部运行/用户；毛量/剩余量/已归属来源模式；B_c/F_c/Full_rc/J_c/D_rc；配对覆盖/剩余物理d_res_rc及移除凭证；校准运行/预约仪器h、任务人时、占用m2*h、实测能源/水/各试剂材料、实际递送/残余/最终阶段；全部用户寿命/更正凭证；X_target,c/V_verify_target；准确服务/原生量及C/T延续；零驱动责任/未知 | 质量责任人取得每个g原组件/鞣厂/组装记录并在每批接收时核实实际交付状态，以校准秤独立称完整包和松散包装。不能从品牌标签推断缺失组成。实际需要破坏性验证时，记录精确方法/配置/结果特定运行及样品ID、人员/仪器运行与寿命时间、空间、电力、水、每种试剂、递送及最终残余。执行质量/实验室及来源责任人按verification_resources采集实际运行/组件、校准和全部受益方物理归属记录，直接汇总完整实际目标运行向量，不作全部运行次数平均。毁损样品退役入J且不进入Q；样品资源及残余只归一个阶段。 执行c_material，核对实际组件/质量条件而不改变原负担向量 | kg；质量分数；实际验证组件单位：仪器h；人时；m2*h；kWh；实测试剂/水/材料原生单位；资源向量另存 | 逐事件及期初末核对；每实际验证运行/区间及批次关闭 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_sources | retail | cp_sources | foreground_records | 供应方；阶段交接点；原组件向量B；直接/全部用户驱动；制造与先前托管向量；来源原生分母；资本寿命/维护；已含公用资源；资产ID；整服务器BOM及已含磁盘/接口；排除的不同存储/网络资产；S_t及B_t交接点；直接向量；废物完成; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to; stage_common_gate; animal_species_farm_system; actual_feed_intake; physiological_energy_requirement; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_five_year_prices_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; inherited_live_animal_vector; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 来源责任人取得每个精确g及有界服务原供应方资源记录与交接点/组件合同；核实来源哈希、上游共同交接点分配及pool/capital归属。按c_services核实整服务器与不同硬件排除及全部用户物理驱动池；拒绝重复已含硬件和完整事件集合资源/次数分母不匹配。拒绝不明定量组件，不从零售发票推断制造。 经pool及转出向量核算后才建立经核实精确X/A因子；通过相连卡片按每参考流计。对实际验证组件，使用pool或本征服务因子前，须按verification_resources核查完整/部分覆盖、匹配J_c剩余需求及来源模式。已为剩余量/目标归属向量不再扣除，不得用全部事件/运行次数均值替代实际目标向量。 | 组件本征单位 | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_activity | retail | cp_activity | foreground_records | 场所/组件；占用m2；间隔起止；人员分钟；寿命小时；计量kWh；回路；终端小时；分类支付事件ID/次数、处理秒数、网络字节、存储字节时、同类完整匹配事件集S_t含直接工作剩余受益者；B_t；直接事件向量；目标/全部S_t次数；实际逐组件全部用户物理驱动；资产/BOM排除；远程寿命总量及先前分配；清洁资源/残余物ID; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to | 运营责任人记录搭设/空闲/陈列/试背/操作/清场间隔及实测面积；电力责任人保留校准电表间隔读数和回路归属。支付责任人按c_services核对授权/扣款/退款/失败、完整S_t资源/事件成员、直接工作事件分享的剩余开销、物理全部用户驱动及整服务器/BOM排除。记录实际清洁及独立未发生证据；不能因无销售推断零。 执行c_services/pool/capital并结转C/T向量；原生活动按每参考流归一化一次 | m2*h; h; kWh | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_freight | retail | cp_freight | foreground_records | 车次及基地ID；每段；实际km；校准货批毛kg；全部受益方；实载/空驶；能源/司机/车辆/道路组件；直接归属；C/T向量; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | 运输责任人将签署货单与校准质量、里程表/GPS道路距离配对，定义含空返的完整闭合车次，在c_freight前取得车辆/道路来源资源及全部受益方驱动。保留失败配送及取回行程。 使用c_freight取得精确归属来源及每参考流原生tkm 承运／来源工程师在来源期前及每次装载／配置变化时核实际可用质量／体积容量、全部货物包装／堆叠／预留占用及限制比；保留完整联合情景及全部受益方闭合。 | kg; km; tkm; m3; 无量纲容量比 | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_waste | retail | cp_waste | foreground_records | 父/子/载体ID；精确状态/材料；产生；期初末库存；总发运/实物退回；首次链进入E_s；阶段及合同ID；验收/完成；kg；方向转移；最终去向及责任; carrier_state_compatibility; N_out_s; N_in_s; exact_inward_outward_IDs | 废物责任人每次产生/交接/退回以校准毛重减容器皮重记录独立称量载体，核对接收方材料验收。记录状态变化及父级退役而不丢失质量。取得最终处理完成及每个失败阶段资源；仅托管不够。若发生外部物质转移，采用occurrence的精确已审查方法，而非库存损失推断。 核对c_waste；完整链原生kg用E_s/Q，净废物交接按每参考流N_s/Q | kg | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_occurrence | retail | cp_occurrence | foreground_records | 场所/期间/阶段；检查及组件清单；发生/未发生；精确物种/方向/介质；原方法及单位；暴露历史；实点n及包ID；预定同步段端点/分辨率；原入口/出口/空白浓度及流量时序；温度/压力/水分归一化；每端点气相/舱壁/冷凝物存量；匹配空白存量；校准/响应检查；有符号存量界限；z_kb；F_k_out/F_k_in；检出界限；不确定性；不完整组件 | 责任运营者核对场所检查、实际物料/设备日志及供应方合同；环境专业人员同步全部c_exchange试验/空白时序及端点存量，核实实际包数与匹配暴露，在计算z_kb及方向和前验证分段分辨率及舱内滞留回收或独立界限。保留原始记录、负责人签署、校准、响应迟滞及传播不确定性；未决舱壁/冷凝物滞留不为零。缺身份或方法为未决，不是零。 每项发生匹配唯一归属/卡片或记录范围不完整；兼容不重叠kg求和再按每参考流归一化 | 方法本征单位 | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail | Q=sum_e q_e。仅当一个原始权益e在声明退回/索赔期限后由顾客最终保留的一个原验收合格、完整全新、声明g的手提包p履行时q_e=1。每个保留p仅属于一个e；精确指定一个原验收合格p履行e。H按实际交付状态计全部最终顾客保留原载体，包括额外补偿；额外载体不新增Q。H为关闭后原ID总发运减实物退回，先配对G/R移动再计唯一保留ID。同e替换不产生额外e；拒收、毁损、取消且未保留以及内部转移不增加Q。财务退款本身既不证明实物退回，也不取消已履行并保留的原始权益；财务与实物事件分开记录。 | e; p; g; acceptance; retention; cp_stock | Q; H |  |
| c_stock | retail | 按原ID队列：O+P+I+R=G+C+T+J+L。O为期初库存，P为新外购库存，I为外部已有托管库存；三个输入集合互斥。G为顾客总发运，R为实际实物退回，C为期末库存，T为其他向外库存转移，J为转入实测废物的退役原手提包，L为单独退役且无法找回的丢失原ID；C/T互斥，输出ID可源自O/P/I。重复内部移动留在G/R，绝不变为新P/I。损坏退回按实际状态记账，不作为新完好产品输入。J按原ID仅计一次；碎片子级不增加原手提包数。位置不明丢失L不是实测J或实测环境释放。记录最后托管/状态、查找、估计缺失原质量及不确定性，不虚构处理。丢失责任和未决交换保持明确。数量账与独立实测质量账分别记录。 | O; P; I; R; G; C; T; J; L; cp_stock | reconciled original-ID stock |  |
| c_goods | retail | 每个g的N_g=count((O union P union I) minus (C union T))，包括之后损失/拒收/废弃的已消耗原ID及保留销售手提包。V_goods=输入原制造向量加继承先前托管向量之和，减C/T实际携带的对应向量。g的商品因子为V_goods_g/N_g，卡片活动为N_g/Q；不同配置不得合并为性能等效。当期零售向量不含于V_goods。独立核对继承向量，不用变化后的当前湿/毛质量代替。N_g=0且存在责任非零向量时，明确保留该绝对向量/Q。 | O; P; I; C; T; original vectors; cp_stock; cp_sources; stage_common_gate; animal_species_farm_system; actual_feed_intake; physiological_energy_requirement; all_output_function_state_quantity; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; all_output_gate_values; matched_five_year_prices_currency; allocation_reviewer_decision; allocation_valid_from_to; source_version; inherited_live_animal_vector; V_open_stage; V_current_stage; V_close_stage; V_WIP_stage; V_transfer_stage; V_dispatch_stage; D_dispatch_stage; original_stock_dispatch_IDs | N_g; V_goods_g | fao-leap-large-ruminants-2016; ghg-product-allocation |
| c_material | retail | 每个g以完整包毛质量减实际称量容器皮重得到当前包净质量m_net，记录温度/相对湿度/调湿历史，不含另称的松散原包装。各组件m_b取实际供应方组件记录或独立标识样品拆解测量。全部组件及整包质量须代表相同调湿状态，或具有记录的实测水分修正及传播不确定性。m_net=sum_b m_b应在声明不确定性内，保留未表征余量且阻止组成完整。仅组件干基证据时，m_dry=m_wet*(1-w_water)，w_water是以适用记录方法在该准确湿基测得水质量分数；不假定水分因子，不用皮革水分转换整包kg。组件化学分数使用自身声明干/湿分母。后续湿度增减不改变原ID制造负担；质量变化不是新包，也不证明方向性排放。 | m_gross; m_tare; m_b; w_water; condition; cp_material | m_net; m_dry; composition closure |  |
| c_services | retail | A_storage=sum占用m2*h；A_stall=sum独立摊位边界占用m2*h；A_handling=sum人员分钟/60；A_payment为本零售队列归属的终端活动/搭设/空闲小时。对每个j采集原生活动，按物理驱动将pool用于资源，再将C/T当期向量结转：X_j=已归属当期资源减C/T携带当期资源。A_j>0时以X_j/A_j为精确服务来源、A_j/Q为原生卡活动。A_j=0时保留归属X_j/Q。E_gross为校准回路/间隔记录扣除其他用户及服务已含用电后的独立实测归属kWh。按相同供电/时间层将C/T的精确kWh及对应供电向量结转，E=E_gross-E_C-E_T；仅用E/Q一次。不删除实测读数或重复扣当期零售资源。支付先汇总终端和远程组件向量，再对完整向量仅进行一次C/T结转扣除。远程硬件有资产ID/BOM/来源交接点归属矩阵：整台服务器来源负责其已含磁盘、内存、网络接口和机箱及全部制造/处置负担。该完整硬件以相同实测处理秒数驱动在其全部用户间分配；不在独立硬件行按字节时重新分配已含磁盘，或按字节重新分配已含接口。独立来源存储阵列及网络设备须为整服务器BOM/来源明确排除的不同资产ID，分别采用自身全部用户字节时及传输字节驱动。各实际组件用电/维护来源也须明确相同已含/排除归属，不重复整来源加组件。先按物理全部用户驱动识别每类授权/扣款/退款/失败事件池。类型t在结果前固定完整匹配受益事件集合S_t及同配置、期间、交接点的完整资源向量B_t；包含每个分享剩余开销的事件，包括已有直接工作的事件。R_t=B_t-sum_all_S_t(direct_event)。证明整个S_t剩余强度同质后，X_target_t=sum_target_direct+R_t*n_target_S_t/n_all_S_t；目标和全部次数采用完全相同准入，包括分享剩余开销的直接工作事件。直接向量保留一次，绝不均摊或再次加入。剩余强度不同质时，以覆盖全部S_t的实际逐事件物理驱动代替事件次数，保留每个受益者。已归属目标的供应方向量是互斥替代路径，只用一次，不再作B_t/D、剩余或物理驱动分配。保留搭设、空闲、失败资源及零次数责任。终端和这些互斥远程向量汇总后才进行唯一C/T扣除。远程资本使用对应相同全部用户全寿命驱动，每报告期更新寿命估计并在替换/退役时重算全部受影响历史受益者份额并对先前分配发出记录修正，使全寿命份额和为一，绝不只归最后队列。零使用期间保留责任绝对向量；未知远程总量表示不完整，不按费用估计。 | area; time; staff minutes; meter kWh; typed events; component resources; C; T; cp_activity; cp_sources; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to | A_storage; A_stall; A_handling; A_payment; E_gross; E; X_j |  |
| c_freight | retail | A_freight=sum_leg实际货批毛kg*实际道路km/1000，单位tkm，货批质量独立称量。分配空驶前定义从发运基地出发回到基地的闭合车次及全部受益货批。逐车辆／司机／能源组件，闭合全车次 B 以匹配已覆盖组件作业配对扣全部直接资源；剩余 R 按下文固定容量归一化剩余驱动分配，包含全部空返资源。X_target=direct_target+R*d_target/sum_all_d 采用这些剩余驱动，再仅一次扣 C/T 实际携带向量。来源因子X_target/A_freight，卡片A_freight/Q。已归属运输X只用一次，不再次分配。零载货活动失败车次保留责任X/Q。道路资本及磨损独立遵从capital；不用仅距离燃油或额定功率替代。 GHG Product 框9.1支持按实际限制承载因素选质量或体积；以下跨路段算法为本候选 PCR 政策，不是 GHG 已实证验证公式。来源期间前固定车辆／载货配置、有据可用载荷质量容量 M_cap（kg）、有效可预留装载体积 V_cap（m3）、装载／堆叠约束和测量不确定性；每次装载／配置改变均核适用性。逐载货段 l 保留全部受益者实际承运毛质量 m_jl 及互不重叠有效占用／预留体积 v_jl，含有理由的实体不可用装载空间、责任人及原预留记录；不能用通用密度或标称手提包包络替代。直接资源移除前以完整载货计算 r_m,l=sum_j m_jl/M_cap,l 及 r_v,l=sum_j v_jl/V_cap,l。不确定性区间可区分较大比值时，该比值固定该段主约束，未满载段同样处理，绝不按较低结果选择。质量主约束段 d_jl=(m_remaining,jl/M_cap,l)*km_l；体积主约束段 d_jl=(v_remaining,jl/V_cap,l)*km_l。覆盖质量／体积须为同组件／直接覆盖货物作业范围的独立证据；部分直接仅扣其匹配覆盖作业，完全覆盖不留剩余作业，独立共享车辆／基础容量仍用时保留自身驱动。不能由负担／费用份额推覆盖作业，也不能在移除直接切片后改变原完整载货主约束。d_capacity_j=sum_l d_jl，两分支均为容量归一化 km，绝不相加 kg*km 与 m3*km。空驶将实际资源留在固定闭合车次，不造货物驱动。两约束同时限制或不确定性内无法区分时，对每个有关路段均计算完整质量与体积约束分配：各受益者份额全部一致则采用同份额，否则固定保留全部一致路段情景的有限集合及结果界限，作为约束不确定性输出。每情景对全部受益者使用相同路段约束，并逐组件满足 sum_j X_j=B；购买者不能选端点、不任意50/50混合、不将未解析约束影响宣称唯一标量。已知未满载本身不是缺数；容量／预留／覆盖缺失或载货配置不被质量／体积记录表示，明确为实例缺证。不相容或重叠容量／载荷记录须对账，不捏造利用率。零载货责任车次保留既有绝对向量／归属规则。每完整情景均仅一次执行 c_services C/T 保管净额，再按不变 X_freight/A_freight 换算；传播联合界限并对全部购买者保留来源版本／期间。每个情景是一套完整全车次分配，保留跨路段、产出及受益者共同来源／测量协方差和相关性。不能把不同情景逐产品或逐路段有利端点拼成一套可行分配。两套完整约束情景须两者测量完整；普通缺测不是情景不确定性。 | gross kg; road km; closed tour; all beneficiaries; B; direct vectors; C; T; cp_freight; component_ID; d_total; d_covered; d_remaining; covered_work_capacity_scope; all_remaining_beneficiary_drivers; A_j; X_j; source_version_valid_from_to; vehicle_load_configuration; payload_mass_capacity_kg; effective_reserved_volume_capacity_m3; all_cargo_measured_kg_and_reserved_m3; capacity_validity_period; limiting_constraint_evidence; capacity_utilization_bounds; original_leg_constraint; paired_direct_covered_mass_volume; remaining_capacity_normalized_driver; co_limited_all_beneficiary_scenarios; constraint_sensitivity_and_uncertainty | A_freight; X_freight | ghg-product-allocation |
| c_exchange | retail | 对物种k及实际n>0个相同g、条件和匹配暴露的准入完整包固定试验组，在试验前定义同步时间段b=[t_b,t_b1]。入口/出口浓度c（kg/m3）及流量v（m3/h）归到同一记录温度/压力/水分基准。I_k(t)=物种k的气相存量加相关舱壁及冷凝物滞留存量，单位kg。逐段z_kb={integral_b(c_out*v_out-c_in*v_in)dt+[I_k(t_b1)-I_k(t_b)]-integral_b(c_blank_out*v_blank_out-c_blank_in*v_blank_in)dt-[I_blank_k(t_b1)-I_blank_k(t_b)]}/n，使用同步匹配空舱空白，实点n仅除一次。无法直接测量的舱壁/冷凝物存量变化，仅可用独立验证的物种/配置/条件特定界限替代，保留其有符号区间及传播不确定性；未知舱内滞留或空白不匹配为不完整，绝非零。F_k_out=sum_b max(z_kb,0)；F_k_in=sum_b max(-z_kb,0)，单位为每包该精确暴露的kg。方向求和前保留逐段数值。段长及浓度/流量/存量响应分辨率须经验证能解析方向改变；未解析段内反向保留界限及方向覆盖不完整，不声称已实测总方向转移。对区间[l_kb,u_kb]，向外传播[max(l_kb,0),max(u_kb,0)]，向内传播[max(-u_kb,0),max(-l_kb,0)]，再各端点求和。这些每包累积结果仅用于实点且实际匹配的非试验包/暴露间隔，不重叠、不再除n、不再乘时长/面积；归属物种总量仅除Q一次用于实际方向特定原子卡。试验样品实际修正总转移只在试验阶段计一次（方向求和前n*z_kb）；不再向同一样品暴露外推。实际试验人员、能源、仪器/寿命、舱空间、入口气体、试剂、递送及最终残余遵从cp_material并互斥归属。不假定例行试验发生或速率。 | k; g; n; t_b; t_b1; c; v; T; P; water basis; I_k; I_blank_k; blank synchronization; inventory bounds; matching exposure counts; cp_occurrence; cp_material | z_kb; F_k_out; F_k_in; directional exchange bounds |  |
| c_waste | retail | 对每个实物载体状态s，以kg计：W_open+J_s+I_s+R_s+T_in+M_in=D_s+W_close+T_out+M_out。J_s为实测产生，I为外部转入，D为总向外发运，R为接收方实物退回，T为状态转换，M为测得/有界外部物质交换。净实物交接N_s=D_s-R_s；N_s不等于产生量或链条进入量。E_s为进入经核实完整处理链合同的唯一首次进入量；完整链精确来源仅按E_s/Q kg计一次。重发、拒收和内部阶段不新增E_s；完整链B保留每个实际部分/失败阶段，接受质量为零亦如此，E_s=0时仅对每个已计来源分子均未包含的明确链/阶段/组件ID使用归属X/Q。若同一失败或阶段已含于已计完整链来源，绝不再加例外向量。子级进入前停止父级实测质量计数，保留谱系和资源。每个载体须有最终处理完成证据、全部阶段ID及责任解除证据。中间托管凭证仅核对库存，不证明最终处理；即使已转托管，未结W_close/责任仍阻止完整关闭。 N_s=D_s-R_s 仅对相同已核实载体／配置／状态／单位及保管边界准入。退回状态／组成不相容时按实际向外／向内分别实例化。相容净量用 N_out_s=max(N_s,0)、N_in_s=max(-N_s,0)，分别除 Q 用准确向外／向内废物卡，不准负输出。保留总事件、既有状态／转化／物种台账及首次进入 E_s 完整链资源归属，不从净方向推断处理。 | W_open; J_s; I_s; R_s; T_in; M_in; D_s; W_close; T_out; M_out; E_s; cp_waste; carrier_state_compatibility; N_out_s; N_in_s; exact_inward_outward_IDs | N_s; E_s; waste closure |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | retail | 所有具体流身份未核实。使用前取得精确产品/服务/废物物态、流类型、属性/单位及适用时环境区室的官方直读响应和哈希凭证；核实正式英/中文名及数据状态。原生数量语义不绑定UUID或服务身份。 | 原始响应；凭证哈希；适用性决策 |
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
| allowed_use | 证据完整后用于精确声明全新皮革手提包g及实物市场摊位交付边界 |
| excluded_use | 排除重组/粘合纤维片、仿皮聚合物或织物主体包、带毛皮包、二手/翻新包、钱包、鞋类、旅行箱、双肩包、电动包、常设店铺及远程订单渠道。混合非皮革承载主体面板须另经类别审查；普通包带、五金、衬里及外加表面处理是本类别内已表征组件。制造、修理、改色或化学翻新服务销售不属于本未改制成品零售路线。实际队列损坏、清洁、索赔及废物责任仍计入；修复旧物不能变为全新合格产出。 |
| required_metadata | 全部必需限定信息、原始到归一化谱系、服务合同、原生单位、原ID/权益映射及来源哈希 |
| required_quality_disclosure | 身份状态、缺失、不确定性、全部条件交换、最终处理及资格状态 |
| update_trigger | 配置、交接点、供应方、场所、方法、托管、处理或身份证据变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位路线；无数量 |
| unsd-62456 | official_guidance | UNSD CPC 3.0 subclass 62456; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62456 | 皮革制品及旅行用品叶；更窄手提包类别 |
| market-case | handbook | Old Spitalfields Market, A to Z Leather; https://oldspitalfieldsmarket.com/shops-and-stalls/kashif-london | 市场运营方手提包商户案例；无清单数量或当前出席声明 |
| leather-case | handbook | A to Z Leather official catalogue; https://atozleather.co.uk/ | 多个手提包供应及市场地址；案例不是品牌准入或准确组成证明 |
| daily-market | handbook | Old Spitalfields Market Daily Market; https://oldspitalfieldsmarket.com/events/daily-market | 运营方描述零售摊位形式；无实测手提包活动 |
| market-faq | handbook | Spitalfields Traders Market New Applications FAQ; https://www.spitalfields.co.uk/wp-content/uploads/2025/02/Spitalfields-Traders-Market-New-Applications-FAQ.pdf | 摊位路线及包/皮革申请饱和；不是现场活动证明 |
| lwg-definition | handbook | Leather Working Group List of Definitions v1.1 January 2024; https://www.leatherworkinggroup.com/fileadmin/uploads/lwg/Knowledge/LWG_List_of_Definitions_v1.1.pdf | 动物皮革、剖层及重组/涂层材料区分；无过程因子 |
| fao-leap-large-ruminants-2016 | handbook | FAO LEAP 2016, Environmental performance of large ruminant supply chains，第9.3.1节／表4及9.3.2节；https://www.fao.org/4/i6494e/i6494e.pdf | 牛／水牛农场生物物理功能分配区别于共同屠宰关口肉／原皮经济分配，推荐五年价格。不是全部动物物种模型或实测皮革／手提包因子。 |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard，第9章／框9.1；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 直归／细分，已证物理因果优先，固有非物理整池经济分配及限制货运质量／体积维度。准确组件／价格／库存／容量算法为候选 PCR 政策，不是来源公式或现场验证。 |

