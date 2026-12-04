---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-watches-clocks-and-jewellery
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的市场摊位全新无镶石标准银手指戒指零售

## 1. 范围与适用性

全新成品实体标准银手指戒指，无镶石、珐琅、外加电镀层或漆膜，经有人服务市场摊位实物交付。实体指本体通体为银合金而不是基底金属镀银；准入开口/闭合戒圈、铸造/加工形状、焊接结构以及不同尺寸、宽度、质量和制造者。本类别具有一种声明的贵金属主体合金体系，实际焊料单独表征，可明确核算金属来源、检验及回收而无宝石或涂层供应链。每个配置g声明合金、焊料、尺寸、表面状态、实际制造路线和原随售包装。品牌或单一SKU不决定准入。一枚戒指为一个可佩戴物件，不是一克银或一个订单购物篮。

排除镶石、电镀、涂漆、珐琅或异种本体金属戒指、基底金属镀银商品、钟表、其他首饰形态、二手/翻新商品以及常设店铺或远程订单配送。其材料、功能或渠道边界需要独立方法。零售切割/焊接改圈或作为服务出售的制造不属于本未改制成品路线；开口戒指的手动试戴调整纳入。实际队列损坏、索赔、清洁和废物责任仍计入，修复商品不得变为全新合格产出。不声称尺寸/设计之间或消费者寿命等效。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-watches-clocks-and-jewellery |
| classification_refs | CPC 3.0 62454; narrower |
| covered_products | 全新成品实体标准银手指戒指，无镶石、珐琅、外加电镀层或漆膜，经有人服务市场摊位实物交付。实体指本体通体为银合金而不是基底金属镀银；准入开口/闭合戒圈、铸造/加工形状、焊接结构以及不同尺寸、宽度、质量和制造者。本类别具有一种声明的贵金属主体合金体系，实际焊料单独表征，可明确核算金属来源、检验及回收而无宝石或涂层供应链。每个配置g声明合金、焊料、尺寸、表面状态、实际制造路线和原随售包装。品牌或单一SKU不决定准入。一枚戒指为一个可佩戴物件，不是一克银或一个订单购物篮。 |
| excluded_products | 排除镶石、电镀、涂漆、珐琅或异种本体金属戒指、基底金属镀银商品、钟表、其他首饰形态、二手/翻新商品以及常设店铺或远程订单配送。其材料、功能或渠道边界需要独立方法。零售切割/焊接改圈或作为服务出售的制造不属于本未改制成品路线；开口戒指的手动试戴调整纳入。实际队列损坏、索赔、清洁和废物责任仍计入，修复商品不得变为全新合格产出。不声称尺寸/设计之间或消费者寿命等效。 |
| representative_product | 跨制造者及合金/设计配置的完整标准银戒指 |
| production_route | 制造 -> 供应商发运 -> 道路货运/储存 -> 市场摊位交付 -> 退回/索赔及废物关闭 |
| market_state | 具有声明原随售配置g的全新完整戒指 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的有人服务市场摊位标准银戒指零售交付 |
| How much | 一个g的一枚完整戒指的已履行原始权益 |
| How well | 队列关闭后保留的原验收合格全新完整配置；披露精确尺寸/设计及合金状态 |
| How long or cycle | 一个声明发运到退回/索赔期限的队列；要求责任废物最终关闭 |
| reference_flow_link | retained_delivery |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的已履行银戒指零售交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g；合金/焊料/表面/本体配置；随售包装；圈号及尺寸；验收及原ID；实际市场摊位/供应方；地域/期间；退回/索赔期限；Q；来源交接点；归属；未决身份与不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | reference product | 物品数量 | Item(s) | 一个参考流为c_output的一个已履行原始权益，不是合金千克、售价或人员小时。 |
| native_units | all inventory rows | 原生实测属性 | Item(s); kg; h; m2*h; kWh; tkm | 保留原生分子，仅除Q一次。1000 kg = 1 t，60 min = 1 h；质量、面积及时间独立测量。不提供密度、标称质量或尺寸/设计及合金状态转换。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 供应商发运点全新完整银戒指，附完整上游制造来源 |
| starting_condition_role | goods_inclusive_retail_service |
| product_classification_scope | CPC 3.0 62454; narrower |
| recursive_input_rule | 绝不递归用本零售服务替代原制造；按原ID一次携带先前托管向量 |
| upstream_dataset_requirement | 经核实g特定从摇篮到发运来源及互斥精确服务组件因子 |
| disclosure | 实际配置、供应方交接点、托管、处理关闭、缺失身份/数据及不确定性 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 全新成品实体标准银手指戒指，无镶石、珐琅、外加电镀层或漆膜，经有人服务市场摊位实物交付。实体指本体通体为银合金而不是基底金属镀银；准入开口/闭合戒圈、铸造/加工形状、焊接结构以及不同尺寸、宽度、质量和制造者。本类别具有一种声明的贵金属主体合金体系，实际焊料单独表征，可明确核算金属来源、检验及回收而无宝石或涂层供应链。每个配置g声明合金、焊料、尺寸、表面状态、实际制造路线和原随售包装。品牌或单一SKU不决定准入。一枚戒指为一个可佩戴物件，不是一克银或一个订单购物篮。 | unsd-624; unsd-62454; elements-stall; elements-ring; plated-contrast |
| gates | retail | 商品从开采或声明的再生原料收集交接点开始，包括矿石处理/精炼、实际合金化及焊料投入、铸造或板/线材加工、连接、整理/抛光、实际检验/打标作业、原包装、损耗、资本及供应商发运前运输。再生原料携带收集/分拣/再加工负担并明确前系统截断，不给予避免初生生产抵扣。零售涵盖之后全部运输、摊位外安全储存、摊位/陈列、操作/试戴、清洁、支付、退回及责任废物最终处理。明确区分上游和当期零售交接点。消费者出行、使用及之后消费者端报废不属于本交付服务。 |  |
| alloy_and_care | retail | 每个g通过供应方组成/表面处理记录、实际戒指检查及销售地检验/印记或适用豁免证据核实。标准银/925为成色名称，不证明余量全为铜或实际银分数恰为0.925；材料清单以检验/批次组成和焊料质量为准。银印记本身不证明无镀层：官方银基镀金制品指导明确涵盖带银印记的镀层制品。保留此相反证据并单独要求表面处理证据。留存销售者来源将该戒指案例列为缺货，既不提供当前销量也不证明每件均无涂层；实际实例须自身核查。干燥储存/保养说明是案例要求，不是零能耗假定或通用清洁配方。实际防变色、清洁及所得残余物纳入经核实服务来源，不预设例行实验室发生。 | hallmark; plated-contrast; elements-ring |
| ownership | retail | 商品负责戒指、焊料及原随售包装直到供应商发运，不再把内含银、铜或焊料作为额外购买投入。货运负责车辆/司机/能源/道路和维护。储存负责摊位外安全设施，包括实际保险柜/安防系统；摊位负责其场地/遮棚及已含公用资源；操作负责这些来源未含的人员、工具、陈列及试戴设备。支付负责互斥终端/网络资源。直接电力仅涵盖每个服务因子未含的实测零售用电。实物废物输出不附加第二次处理因子。每份服务合同固定已含组件和交接点；即使不同资产同时运行，一个组件也只有一个归属。 |  |
| occurrence | retail | 每个场所/阶段要求签署发生记录，或通过核对物料/设备登记、检查及供应方组件记录证明未发生；缺记录表示不完整。不预设额外零售袋。实际新增包装须有自身原子制造/首次使用/复用/库存协议方可完整。废戒指载体不含拆出的包装和清洁残余；纸箱载体仅在实际原瓦楞纸箱及已表征附着组件被接收时适用。回收戒指碎片仅在同一精确准入合同下可维持一个实测银合金载体；分别发运的子级须先停止父级质量计数并具有单独原子行。实际化学品、布、防护膜、含金属液体、抛光粉尘或环境交换须有精确物态/物种/方向/介质及经核实来源组件或独立卡/协议；通用废物或完好戒指投入不得掩盖。直接外部交换要求经审查的条件特定测量或累积转移方法，含单位、暴露、空白、界限及不确定性；互斥累积kg直接求和不再乘时间。缺方法时标记实际实例不完整，不作零值或净质量推断。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的市场摊位全新无镶石标准银手指戒指零售 | required | 准入实物市场摊位队列 | foreground | retained_delivery |

### 过程：含商品上游的市场摊位全新无镶石标准银手指戒指零售 (`retail`)

#### 输入

##### 产品流

###### 全新完整无镶石标准银手指戒指 (`ring_goods`)

原实物戒指配置g，含原随售包装，不单独购买内含合金组分。c_goods定义已消耗原ID及精确制造/先前托管因子。按g分别实例化，不作性能等效混合。损坏内部退回仅为台账移动，不是新完好商品。

- 选定流: 全新完整无镶石标准银手指戒指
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

###### 摊位外银戒指储存服务 (`storage`)

精确储存房间/柜及条件间隔；实际建筑/保险柜/货架/安防资本、照明、温湿度控制、电力、防变色、清洁及残余物须有X_storage证据。范围遵循实际产品说明，不默认干燥储存耗能为零。与摊位空间分开。

- 选定流: 摊位外银戒指储存服务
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

###### 有人服务的银戒指操作及手动试戴服务 (`handling`)

精确接收/陈列/试戴/包装/索赔操作的原生人员小时。X_handling含工具/陈列资本及储存/摊位/支付未负责的实际清洁物料、电力、水和完整残余物处理；经核实服务来源内每项已含化合物须有精确成分/排放核算。不声称发生例行实验室试验。 实际零售阶段验证按verification_resources为本服务互斥组件，实际运行资源与本征服务基准分开保留。

- 选定流: 有人服务的银戒指操作及手动试戴服务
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

仅所有有界服务因子未含的独立计量零售用电，包括实际照明或供能零售设备。供应方发电/输配损耗归其兼容供电来源，不重复计。未发生须有证据，不从银戒指佩戴推断。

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

###### 完整废银戒指处理链服务 (`ring_chain`)

精确接收方合同按实测状态接收整枚废戒指载体，仅在该精确同一合同准入时含损坏戒指及回收同合金碎片；c_waste固定唯一首次进入及全部下游最终处理。完整载体来源核实则不强制拆分；任何附加处理卡前先分离子级。

- 选定流: 完整废银戒指处理链服务
- 流属性/单位: 质量 / kg
- 数量规则: E_ring/Q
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

###### 含商品上游的已履行银戒指零售交付 (`retained_delivery`)

一个g的一枚保留完整全新戒指所履行原始权益；Q及验收按c_output。不表示不同尺寸/设计、质量或合金/焊料配置等效。本服务产出不新增第二枚制造银戒指。

- 选定流: 含商品上游的已履行银戒指零售交付
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: fixed_value
- 适用范围: site_specific
- 归一化基准: 每参考流
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: cp_stock
- 来源: 

###### 顾客保留标准银戒指载体 (`retained_carrier`)

按实际原完整配置及交付状态记录的实物伴随产出，包括保留的补偿或不合格载体。按状态分别实例化，不将损坏或拒收状态描述为完好新商品。H按c_output；只有原验收合格履行计入Q。本实物产出不增加第二次制造因子。

- 选定流: 顾客保留标准银戒指载体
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

###### 废完整标准银戒指载体 (`ring_waste`)

按精确记录接收方准入的完好、损坏或同合同回收碎片状态，废戒指载体实际净交接。排除拆出包装/残余物。质量仅含附着组件；分离子级在进入自身行前离开本载体。仅为实物输出，处理归ring_chain。

- 选定流: 废完整标准银戒指载体
- 流属性/单位: 质量 / kg
- 数量规则: N_ring/Q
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
| pool | retail | 每项资源组件B采用三个互斥路径：已经归属目标的向量X只保留一次；直接观察的目标量只保留一次；总共享池先扣除全部受益方直接向量，R=B-sum_all_direct，再X_target=direct_target+R*d_target/sum_all_d。搭设、空闲、失败及零产出资源保留在责任池。负剩余量或零驱动分母阻止关闭。原生活动A_target>0时建立精确来源因子X_target/A_target并乘A_target/Q；若A_target=0则保留明确已归属资源向量X_target/Q，绝不除零或丢弃。不重新分配已归属X，不再乘第二次B/D。 仅对实际验证组件，完整/部分/已归属路径以verification_resources为准，优先于此一般式。此时一般式B范围是凭证证明的F_c完整组件资源及匹配完整需求同步移除之后。sum_all_direct仅含J_c内部分直接D向量；Full已从此一般式B移除，绝不能再次扣除。direct_target为目标J_c部分直接贡献，所有d/sum_all_d仅采用同组件/区间J_c内实测剩余d_res需求。一般目标式仅表示J_c贡献，目标Full贡献按verification_resources在式外只加一次。已为剩余量或完整目标归属的来源不得再作毛池扣除/分配。此解释不改变其他服务驱动或路线。  完整/部分同组件覆盖及剩余需求定义适用于全部共享零售组件；verification_resources仅在实际验证发生时追加运行特定采集。完整Full资源与匹配全部需求一并移出；部分D仅移除实测已覆盖同组件需求，剩余份额只采用J剩余需求；不按D/B或其他组件直接覆盖反推需求移除。已剩余来源须以原B=R+sum原Full+sum原D及完整覆盖凭证重建，只有R不证明全量闭合。R=0用直接向量，不除零。|
| verification_resources | retail | 仅适用于实际验证运行，不假定例行测试。质量/实际执行实验室负责人在结果前固定请求/运行/样品/原始g/批次/队列ID、实际方法配置、执行阶段、组件来源版本、区间起止及全部受益运行/用户，包括其他批次、失败、准备和闲置责任方。逐运行/区间及批次关闭保留签署仪器作业/预约/空间原始日志及校准仪表/秤/时钟记录，附量程、分辨率、同步、漂移核查和不确定性；方法/配置/结果标签不代表资源需求相等。逐物理组件c采用完整全部受益方范围I_c。F_c仅含凭证证明组件向量Full_rc已完整归属的运行/用户；其向量及精确匹配覆盖物理需求同时移除。J_c=I_c minus F_c保留部分直接及未归属运行。每个J_c中的r保留部分直接资源D_rc及实测剩余需求d_res_rc，仅排除同一组件直接覆盖的需求切片，无关共享/后台受益仍保留。毛来源用R_c=B_c-sum_Fc(Full_rc)-sum_Jc(D_rc)；已为剩余量的来源直接用经核对R_c，不再扣同一已覆盖资源。剩余需求为正时，X_target,c=sum_target_Fc(Full_rc)+sum_target_Jc(D_rc)+R_c*sum_target_Jc(d_res_rc)/sum_all_Jc(d_res_rc)。已有完整目标归属X为互斥替代路径，绕过此重建并排除于全部已计共享分子。来源模式、完整/部分覆盖、匹配移除/剩余需求及全部受益方须可审计。仪器运行资源采用实际组件表计/负载轨迹归属；仅在已验证同运行状态层且实测每仪器小时资源相等时允许时间比例，否则须可归属实测能源/资源。仪器原始资本按排他运行加已承诺闲置仪器小时，占该资产全部用户有证据寿命小时，执行capital；已经寿命归属的组件不再计资本。人员用实际任务人时，空间用实测占用m2*h，各水/试剂/材料使用各自实测运行原生数量；共享过程数量须用校准流量/质量轨迹在排他记录运行作业区间内积分。并发且不可分时须有实际逐运行可归属原生数量；仅整过程轨迹不充分，缺归属保持不完整，不按运行次数分配。递送及残余处理保留实际货件/物态/路线和最终阶段资源记录、匹配全部受益方物理驱动及互斥来源责任；缺因果驱动/覆盖保持不完整。全部准备/闲置/失败资源保留。R_c=0时仅保留Full/D且不作除法；R_c非零而剩余驱动为零时，由具名原执行阶段/队列保留绝对向量及分配不完整，不虚构率或转给后续销售。缺实际运行记录不证明未发生。实际目标组件仅一次汇入V_verify_target；全部运行总量/次数仅诊断，不作目标因子或乘实际目标向量。上游验证仅留在已覆盖供应商来源；零售验证作为handling的互斥当期组件。商品已含样品原始制造不得再作运行投入；实际样品退役/父子数量和实际残余按既有原ID阶段账只保留一次。不得将实际运行/样品资源乘估计未取样总体，或在排放外推中重复。先组装完整当期服务向量，再仅一次结转有独立证据的原ID C/T份额；已结转份额不再扣。A_handling仍为声明操作合同实际实测人时。仅合同拥有该实测人时时将测试人员时间纳入一次；购买运行或资源向量不能虚构人员小时。互斥实际验证向量按c_services加入完整handling来源；正A_handling以最终净X_handling/A_handling配A_handling/Q，零A_handling采用互斥绝对组件路径。 Q=0时保留原队列绝对资源及归一化不完整。 |
| capital | retail | 每个实际资产制造及最终处置向量按目标/全部用户全寿命服务驱动分配：戒指/工具运行小时、遮棚/储存面积时、车辆公里。空闲/搭设纳入同一寿命核算。实际替换件及维护与整资产制造互斥。道路资本采用同路段寿命内目标车辆公里/全部用户车辆公里；实际荷载及非荷载共同服务维护组件按c_road_maintenance保留原适用方程/范围/校准、轴载/LEF及全部用户交通，不加额外具名PCR方法审批或通用轴重指数。每报告期更新全部用户实测/预计全寿命驱动。退役/替换时按实际全寿命驱动重新计算每个受影响受益方的分配，包括以往队列；保留原记录，但为每个改变的受益方向量及下游结转出具版本化修正凭证。核对修正后份额和为一，不将预测误差或剩余修正归给最后队列。零使用资产保留责任绝对资源及分配不完整状态，直到因果责任方和驱动基准解决。未知全寿命总量须声明不确定性并有经审查估计证据，不采用默认寿命。 |
| upstream | retail | 以直接资源记录细分精炼、合金化、成形、整理和检验。共享同合金熔炼/成形批次在直接归属后按同交接点全部有用产出实际质量分配剩余资源；铸造浇道/浇口及内部废料维持内部循环，每次重熔计入，不重复外购金属。观察结果前定义具有因果联系的共同交接点生产活动：相同声明合金/过程规格、明确生产订单、固定起止日期或预先声明的订单完成交接点，以及为该订单可追溯关联的修复/重熔/重试批次。失败/拒收批次留在该活动内。预先固定分配分母为直接归属后该共同交接点全部受益方的全部合格有用产出质量，不选取成功批次或投料分母。继承批次仅通过预先声明的同订单重试/重熔关联准入，绝不观察收率后挑选批次吸收损失。完整活动没有正合格产出时，由活动责任方保留绝对资源并标记分配不完整，不作除法或转给无关后续活动。机加工用实测机器时间，手工整理用人时。无法证明物理因果细分的联合回收金属或矿产品，在同一联合产出交接点固定经济分配：剩余B乘m_k*p_k/sum_all(m_j*p_j)，涵盖全部有用产物、实测可支付干质量及同期间交接点价格，采用统一货币/日期基准；不得用零售戒指价格、废物收入或假定价格比。直接扣除后仅应用一次，保留原供应方分配证据及敏感性。再生金属按声明截断计实际回收资源，不给避免初生生产抵扣。零售拒收物在独立记录达到废物终止回收状态前均为废物；零售产生方保留最终去向证据责任，回收组件资源收费由recovery_boundary固定，不取推测金属价值抵扣。 |
| cohort | retail | 先用直接追踪将资源向量归属原实物ID；共享储存/摊位按实际占用面积时，操作按记录人时，货运按c_freight。未售成资源归属责任在售g队列。未售/外部转出ID携带实际向量，包括当期零售向量；不得当期和以后销售重复计费。永久陈列/试戴资产转移是有凭证的转出。Q=0队列保留绝对向量，不能出具归一化数据集。不按价格分配，不预设退货率。 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | cp_stock | foreground_records | 原戒指ID；g；合金/焊料/表面/本体状态；组成；印记/豁免；随售组件；e；验收；O/P/I/G/R/C/T/J/L；净毛kg；状态；向量 | 库存责任人在接收/交付/退回核对配置和原验收，逐ID扫描，以校准秤独立称裸戒指净质量和货批毛质量。区分财务退款、实物退回、替换和保留履行；明确损坏状态。 执行c_output/c_stock/c_goods；保留g特定数量及独立质量平衡，再按每参考流给出原生量 | Item(s); kg | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_metal | retail | cp_metal | foreground_records | g；本体/焊料组件ID；戒指毛质量；实际容器皮重；干燥状态；实测或供应方分离焊料质量；检验/批次分数及不确定性；表面声明；印记/豁免；原方法及校准; 实际验证请求/运行/样品/原队列及执行阶段责任者；准确组件/来源/配置/区间及全部运行/用户；毛量/剩余量/已归属来源模式；B_c/F_c/Full_rc/J_c/D_rc；配对覆盖/剩余物理d_res_rc及移除凭证；校准运行/预约仪器h、任务人时、占用m2*h、实测能源/水/各试剂材料、实际递送/残余/最终阶段；全部用户寿命/更正凭证；X_target,c/V_verify_target；准确服务/原生量及C/T延续；零驱动责任/未知 | 质量责任人取得实际批次组成及独立焊料过程记录，检查表面并按配置/批次在接收时记录校准毛重减容器皮重的戒指质量。核实检验方法/样本基准及不确定性，不从印记推断精确组成。不强制破坏检验；若实际发生，其精确方法/配置/结果特定运行记录固定样本ID、人时、仪器运行/寿命时间、空间面积时、能源、水、每种试剂、递送及最终残余。执行质量/实验室及来源责任人按verification_resources采集实际运行/组件、校准和全部受益方物理归属记录，直接汇总完整实际目标运行向量，不作全部运行次数平均。这些资源及样本损失仅归执行的上游或零售阶段一次。毁损样本不得进入Q。缺组成或表面证据阻止实例完整。 执行c_metal；本体加焊料与独立实测戒指净质量核对，保留原组成不确定性 | kg; 质量分数；实际验证组件单位：仪器h；人时；m2*h；kWh；实测试剂/水/材料原生单位；资源向量另存 | 逐事件及期初末核对；每实际验证运行/区间及批次关闭 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_sources | retail | cp_sources | foreground_records | 供应方；阶段交接点；原组件向量B；直接/全部用户驱动；制造与先前托管向量；来源原生分母；资本寿命/维护；实际全寿命驱动和原始/修正受益方凭证；预定义共同交接点活动/订单/重试关联及全部合格产出分母；整硬件物料清单纳入/排除及资产ID；已含公用资源；废物完成; all_component_I_F_J; complete_Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; all_useful_gate_outputs; payable_assay_fraction; comparable_gate_price_transactions; source_period_currency_date; production_dispatch_closing_vectors; donor_receiver_gate_and_collection_owner; actual_recovery_reject_receipts | 来源责任人取得每个精确g及有界服务原供应方资源记录与交接点/组件合同；核实来源哈希、上游共同交接点分配及pool/capital归属。在收率已知前取得生产活动定义，将每个关联失败/重试批次与固定共同交接点及全部合格分母核对。资产退役时取得实际全寿命总量，重算全部受影响以往受益方向量，保留原记录并出具版本化修正凭证，绝不使最后队列承担预测误差。将整硬件物料清单与独立存储/网络资产记录核对，防止已含组件取得第二归属。拒绝不明定量组件，不从零售发票推断制造。 经pool及转出向量核算后才建立经核实精确X/A因子；通过相连卡片按每参考流计。对实际验证组件，使用pool或本征服务因子前，须按verification_resources核查完整/部分覆盖、匹配J_c剩余需求及来源模式。已为剩余量/目标归属向量不再扣除，不得用全部事件/运行次数均值替代实际目标向量。  逐实际共享服务采完整/部分直接资源及匹配同组件移除/剩余需求，不仅验证组件。来源责任者提供economic_source实际全部产出可支付质量/价值/期间/库存记录及recovery_boundary互斥供方/接收方收集/再处理清单，不用默认系数或自由选法。| 原生组件单位；货币；货币/可支付干kg；kg | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_activity | retail | cp_activity | foreground_records | 场所/组件；占用m2；间隔起止；人员分钟；寿命小时；计量kWh；回路；终端小时；分类支付事件ID/次数、处理秒数、网络字节、存储字节时、B_h、直接D_h,e、仅剩余匹配R_h,t、完整匹配事件次数及全部用户驱动、硬件配置/物料清单及独立资产归属、远程寿命总量和原始/修正受益方分配；清洁资源/残余物ID; component_I_F_J; complete_Full_h_e; partial_D_h_e; matched_covered_demand; d_res_h_e; remaining_matching_event_population; homogeneous_residual_state_proof; original_B_reconstruction | 运营责任人记录搭设/空闲/陈列/手动试戴/操作/清场间隔及实测面积；电力责任人保留校准电表间隔读数和回路归属。支付责任人将授权/扣款/退款/失败与精确硬件期间B_h、全部直接D_h,e、仅剩余匹配池及相同完整事件分母核对，包括失败。核实全部用户相同硬件物理驱动并排除硬件物料清单重叠；已归属向量仅保留于互斥替代路径。终端加远程向量核对后仅扣一次C/T。记录实际清洁及独立未发生证据；不能因无销售推断零。 执行c_services/pool/capital并结转C/T向量；原生活动按每参考流归一化一次。核全部剩余硬件驱动/次数采用配对直接覆盖后的J_h剩余需求；原均值等值表示须有实际剩余事件强度同质证据，不仅匹配标签。| m2*h; h; kWh | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_freight | retail | cp_freight | foreground_records | 车次及基地ID；每段；实际km；校准货批毛kg；全部受益方；实载/空驶；能源/司机/车辆/道路组件；直接归属；C/T向量; component_Full_partial_D; matched_covered_load_distance; remaining_d_res; original_B; road_work_cause; original_model_domain_calibration; actual_axle_LEF; all_user_segment_period_traffic | 运输责任人将签署货单与校准质量、里程表/GPS道路距离配对，定义含空返的完整闭合车次，在c_freight前取得车辆/道路来源资源及全部受益方驱动。保留失败配送及取回行程。 使用c_freight取得精确归属来源及每参考流原生tkm。保留准确组件直接需求配对及原B重建。道路工程责任者提供c_road_maintenance实际原因/作业及原模型/系数/适用域/校准/全部用户记录，正常缺物理数据不能改经济法。| kg; km; tkm | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_waste | retail | cp_waste | foreground_records | 父/子/载体ID；精确状态/材料；产生；期初末库存；总发运/实物退回；首次链进入E_s；阶段及合同ID；验收/完成；kg；方向转移；最终去向及责任 | 废物责任人每次产生/交接/退回以校准毛重减容器皮重记录独立称量载体，核对接收方材料验收。记录状态变化及父级退役而不丢失质量。取得最终处理完成及每个失败阶段资源；仅托管不够。若发生外部物质转移，采用occurrence的精确已审查方法，而非库存损失推断。 核对c_waste；完整链原生kg用E_s/Q，净废物交接按每参考流N_s/Q | kg | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |
| cp_occurrence | retail | cp_occurrence | foreground_records | 场所/期间/阶段；检查及组件清单；发生/未发生；精确物种/方向/介质；原方法及单位；暴露历史；累积kg；检出界限；不确定性；不完整组件 | 责任运营者核对场所检查、实际物料/设备日志及供应方合同；环境专业人员在任何交换估计前独立核实原条件特定转移证据和方法。缺身份或方法为未决，不是零。 每项发生匹配唯一归属/卡片或记录范围不完整；兼容不重叠kg求和再按每参考流归一化 | 原生方法单位 | 逐事件及期初末核对 | 整个声明队列直到退回/索赔和最终废物关闭 | 全部实际供应、零售及责任服务场所 | 每参考流 | 负责人签署原记录、校准、时间戳、来源哈希、覆盖/缺失及不确定性 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_output | retail | Q=sum_e q_e。仅当一个原始权益e在声明退回/索赔期限后由顾客最终保留的一枚原验收合格、完整全新、声明g的戒指p履行时q_e=1。每枚保留p仅属于一个e；精确指定一枚原验收合格p履行e。H按实际交付状态计全部最终顾客保留原载体，包括额外补偿；额外载体不新增Q。H为关闭后原ID总发运减实物退回，先配对G/R移动再计唯一保留ID。同e替换不产生额外e；拒收、毁损、取消且未保留以及内部转移不增加Q。财务退款本身既不证明实物退回，也不取消已履行并保留的原始权益；财务与实物事件分开记录。 | e; p; g; acceptance; retention; cp_stock | Q; H |  |
| c_stock | retail | 按原ID队列：O+P+I+R=G+C+T+J+L。O为期初库存，P为新外购库存，I为外部已有托管库存；三个输入集合互斥。G为顾客总发运，R为实际实物退回，C为期末库存，T为其他向外库存转移，J为转入实测废物的退役原戒指，L为单独退役且无法找回的丢失原ID；C/T互斥，输出ID可源自O/P/I。重复内部移动留在G/R，绝不变为新P/I。损坏退回按实际状态记账，不作为新完好产品输入。J按原ID仅计一次；碎片子级不增加原戒指数。位置不明丢失L不是实测J或实测环境释放。记录最后托管/状态、查找、估计缺失原质量及不确定性，不虚构处理。丢失责任和未决交换保持明确。数量账与独立实测质量账分别记录。 | O; P; I; R; G; C; T; J; L; cp_stock | reconciled original-ID stock |  |
| economic_source | retail | 原upstream联合金属/矿产品经济分支在计算前固定组件关口及来源评价期间。列全部有用产出和实际去向，包括生产后留期末库存者及全部互斥Full/部分直接向量；完整组件F移出后，分母含全部剩余受益者。m_j与p_j采用同一可支付干kg基准，记录实际检验/可支付分数和价格单位换算，不能将标称金属价套毛精矿。全部产出采用同来源期间、货币/日期及无扭曲关口价值，记录数量加权可比交易及品牌/关联方/供应限制扭曲，不任选有利报价。有用产物价值缺失/零/负、去向未知或sum(m*p)为零时不出该池因子；不得漏有用产出、将处置费当收入或虚构价格。互斥直接资源只加一次，以剩余加全部原直接向量核原完整B。保留实际关口价值敏感性。按原期初加生产等于互斥发运、期末及其他转移核库存向量，损失及负责处理只留一次。准入因子仅实际发运向量除独立实测匹配实际发运产出，不能将全期间生产除发运。已有可用物理法不能因正常缺数改用别法。 | source_gate_period; all_useful_outputs; destinations; original_B_Full_D_R; payable_mass; assay_payable_fraction; gate_price_unit_conversion; same_period_gate_transactions; currency_date; value_distortions; source_opening_production_dispatch_closing_other_vectors; actual_dispatch_D; sensitivity | economic_output_vectors; actual_dispatch_factor | ghg-product-2011 |
| c_goods | retail | 每个g的N_g=count((O union P union I) minus (C union T))，包括之后损失/拒收/废弃的已消耗原ID及保留销售戒指。V_goods=输入原制造向量加继承先前托管向量之和，减C/T实际携带的对应向量。g的商品因子为V_goods_g/N_g，卡片活动为N_g/Q；不同配置不得合并为性能等效。当期零售向量不含于V_goods。独立核对继承向量，不用变化后的当前湿/毛质量代替。N_g=0且存在责任非零向量时，明确保留该绝对向量/Q。 | O; P; I; C; T; original vectors; cp_stock; cp_sources | N_g; V_goods_g |  |
| recovery_boundary | retail | 沿用已有再生成分/切断法：供方原制造/使用向量不转入或抵扣，接收方负责实际回收/预处理及负责工艺拒收物。来源记录固定实际回收接管关口：专用回收流收集起属接收方来源，接管前混合废物收集仍属供方废物收集。实际运输段/设备/作业组件仅一个责任人，组合原记录在同时准入两个来源前先拆分。达到有证回收前仍为废物的分类不允许资源重复归属。零售生成方按c_waste保留最终去向证据责任，回收资源收费遵本分配边界。各原生/再生来源s按economic_source库存条款核实际生产/期初/发运/期末向量，不论分配基准；f_s=V_dispatch,s/D_dispatch,s采用实测检验/质量基准匹配实际发运有用金属。实际投入向量=sum_s(m_s*f_s)，m_s为实际来源匹配量，不把原生加再生总向量除仅再生产出。内浇道/废料/重熔不重启外部制造或切断已归属资源。回收/矿产品有用共金属沿用upstream及economic_source全产出条件。仍须最终接收回收/拒收物处理回执，托管转移不足以证明完成。完整LCI应用是参考GHG Product9.3.6的candidate PCR政策，不是来源认可。 | donor_receiver_component_ids; take_over_gate; collection_leg_owner; recovery_preprocessing_reject_resources; source_m_s; dispatch_vectors_D; assay_mass_basis; final_recovery_reject_receipts | source_factors; input_vector; exclusive_recovery_ownership | ghg-product-2011 |
| c_metal | retail | 每个g及实物部分b（本体及实际焊料）以独立实测净干质量m_b（kg）及经核实质量分数w_bk得到内含金属m_k=sum_b(m_b*w_bk)。要求sum_k w_bk=1在分析不确定性内，未表征余量明确保留。千克转换为实测克/1000，不用圈号、密度或925印记替代。这是内含物料核对，不是额外购买银投入或新的零售参考。 | m_b; w_bk; cp_metal | m_k; composition closure |  |
| c_services | retail | A_storage=sum占用m2*h；A_stall=sum独立摊位边界占用m2*h；A_handling=sum人员分钟/60；A_payment为本零售队列归属的终端活动/搭设/空闲小时。对每个j采集原生活动，按物理驱动将pool用于资源，再将C/T当期向量结转：X_j=已归属当期资源减C/T携带当期资源。A_j>0时以X_j/A_j为精确服务来源、A_j/Q为原生卡活动。A_j=0时保留归属X_j/Q。E_gross为校准回路/间隔记录扣除其他用户及服务已含用电后的独立实测归属kWh。按相同供电/时间层将C/T的精确kWh及对应供电向量结转，E=E_gross-E_C-E_T；仅用E/Q一次。不删除实测读数或重复扣当期零售资源。支付先汇总终端和远程组件向量，再对完整向量仅进行一次C/T结转扣除。对每个精确硬件/组件h及期间，远程计算使用相同硬件配置全部分配核心的实测忙碌核心秒数、网络用传输字节、独立归属存储用保留字节时，涵盖全部用户及授权/扣款/退款/失败分类事件。I_h涵盖同组件/期间全部受益者。F_h为有凭证完整向量Full_h,e及匹配全部需求一起移出者；J_h=I_h minus F_h保留全部部分直接事件。D_h,e仅为J_h内互斥部分直接资源；R_h=B_h-sum_F Full_h,e-sum_J D_h,e，保留失败/搭设/空闲资源。实测准确移除该组件直接覆盖需求后的d_res,h,e；其他组件直接资源不移除本需求。下列全部d求和仅用J_h剩余需求。预定义匹配类型t用R_h,t=R_h*sum_matching_J d_res/sum_all_J d_res。仅在经验证硬件/状态层内实测每个剩余匹配事件的剩余资源相等时保留原同质分支：目标剩余=(R_h,t/n_matching_J)*n_target_matching_J，分子分母采用完全相同全部剩余匹配集合，包括失败。仅标签相同不足。否则目标剩余=R_h*sum_target_J d_res/sum_all_J d_res。X_target,h=sum_target_F Full_h,e+sum_target_J D_h,e+目标剩余。直接向量不平均或重复加。R_h=0仅用Full/D不作除法；非零R_h但剩余需求零/未知时保留具名绝对责任及分配不完整。已剩余R_h不再扣，以R_h加全部原Full/D及完整凭证重建原B_h后才声称覆盖。已经完整归属的X_target,h是互斥替代路径，跳过直接重建和剩余分配两者。整服务器制造/处置及其已含处理器、内存、磁盘、网络接口和其他物料清单组件只有一个归属，不再增加这些组件的独立制造。单独存储或网络硬件因子仅在可证明为整服务器来源未含的独立资产时准入，明确每个组件/来源交接点归属。整服务器资源使用匹配相同硬件的计算驱动及其全部用户，而独立存储/网络资产使用各自声明物理驱动。远程资本采用对应全部用户全寿命驱动并遵从capital：退役修订通过版本化凭证修正全部受影响以往受益方，而不是把余量计给最后队列。零使用期间保留责任绝对向量及分配不完整状态，未知远程总量表示不完整，不按费用估计。先将这些精确远程向量与终端向量汇总，再进行已经规定的单次C/T扣除。 | area; time; staff minutes; meter kWh; typed events; component resources; C; T; cp_activity; cp_sources; component_I_F_J; Full_h_e; partial_D_h_e; matched_covered_demand; d_res_h_e; remaining_matching_population; homogeneous_state_evidence; original_B_reconstruction | A_storage; A_stall; A_handling; A_payment; E_gross; E; X_j |  |
| c_road_maintenance | freight | 道路/来源责任者按工程作业记录、路面/结构状态及诊断病害原因分离实际作业组件，不按任意负担百分比分割。专属直接作业及匹配需求先移除。荷载剩余保留实际适用原路段/路面/车型/轴型模型、本征方程、系数来源/版本/哈希、荷载/结构/终态条件适用域、校准/验证及不确定性。适用模型采用荷载等效时，E_j=sum实际经过及轴组(n_axles*LEF_actual*segment_km)；LEF为相对声明参考轴的无量纲系数，E单位等效轴公里。采用实际轴组、轴距和校准载荷（车辆加货物）记录及匹配路面类型/结构/服务性，不能复制示例表系数或通用轴载指数。同路段/车道/方向及期间全部车型用同一方法；按pool计算V_load,j=R_load*E_remaining,j/sum_all_remaining E。交通已经限定车道/方向后不再乘分流比例。另有证据的非荷载共同服务作业固定V_common,j=R_common*remaining_vehicle_km_j/sum_all_remaining vehicle_km，为本PCR使用归属约定，不声称路面损伤相同。混合荷载/非荷载作业须有据组件清单分割，不能同一整向量套两条驱动。保留原资源B/Full/D/R闭合，货批分配前采用完整行程车辆使用驱动；道路V仅一次进入行程B。诊断、来源方程/系数、交通或校准缺失为实际证据不完整，不虚构新试验、系数或经济绕行。FHWA HCAS成本指导支持区分容量/荷载/病害责任，完整LCI向量拆分及非荷载车辆公里由candidate PCR制定。 | road_work_component; diagnosed_cause; original_model_equation; model_domain; coefficients_and_units; calibration; all_user_traffic; actual_axle_group_spacing_load; LEF; lane_direction_period; E_remaining; remaining_vehicle_km; original_B_Full_D_R | road_load_vector; road_common_vector | fhwa-hcas; fhwa-tmg-2022 |
| c_freight | retail | A_freight=sum_leg实际货批毛kg*实际道路km/1000，单位tkm，货批质量独立称量。分配空驶前定义从发运基地出发回到基地的闭合车次及全部受益货批。对各车辆/司机/能源组件，完整F向量Full与匹配全部需求一起移除，部分直接受益者留J。R=B-sum_F Full-sum_J D；j属于J时X_j=D_j+R*d_res,j/sum_J d_res，目标Full只另加一次。d_res为准确实测移除直接覆盖载荷距离后的实际剩余同组件载货kg-km，独立完整本征A_freight不变。完整空返资源留B，不按D/B反推需求，再扣C/T实际携带向量。来源因子X_target/A_freight，卡片A_freight/Q。已归属运输X只用一次，不再次分配。零载货活动失败车次保留责任X/Q。道路资本及磨损独立遵从capital；不用仅距离燃油或额定功率替代。 | gross kg; road km; closed tour; all beneficiaries; B; direct vectors; C; T; cp_freight; component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_load_distance; d_res; original_B_reconstruction | A_freight; X_freight |  |
| c_waste | retail | 对每个实物载体状态s，以kg计：W_open+J_s+I_s+R_s+T_in+M_in=D_s+W_close+T_out+M_out。J_s为实测产生，I为外部转入，D为总向外发运，R为接收方实物退回，T为状态转换，M为测得/有界外部物质交换。净实物交接N_s=D_s-R_s；N_s不等于产生量或链条进入量。E_s为进入经核实完整处理链合同的唯一首次进入量；完整链精确来源仅按E_s/Q kg计一次。重发、拒收和内部阶段不新增E_s；完整链B保留每个实际部分/失败阶段，接受质量为零亦如此，E_s=0时使用归属X/Q。子级进入前停止父级实测质量计数，保留谱系和资源。每个载体须有最终处理完成证据、全部阶段ID及责任解除证据。中间托管凭证仅核对库存，不证明最终处理；即使已转托管，未结W_close/责任仍阻止完整关闭。 | W_open; J_s; I_s; R_s; T_in; M_in; D_s; W_close; T_out; M_out; E_s; cp_waste | N_s; E_s; waste closure |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| identity | retail | 所有具体流身份未核实。使用前取得精确产品/服务/废物物态、流类型、属性/单位及适用时环境区室的官方直读响应和哈希凭证；核实正式英/中文名及数据状态。数量支持本身不绑定银戒指或服务身份。 | 原始响应；凭证哈希；适用性决策 |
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
| allowed_use | 证据完整后用于精确声明全新标准银戒指g及实物市场摊位交付边界 |
| excluded_use | 排除镶石、电镀、涂漆、珐琅或异种本体金属戒指、基底金属镀银商品、钟表、其他首饰形态、二手/翻新商品以及常设店铺或远程订单配送。其材料、功能或渠道边界需要独立方法。零售切割/焊接改圈或作为服务出售的制造不属于本未改制成品路线；开口戒指的手动试戴调整纳入。实际队列损坏、索赔、清洁和废物责任仍计入，修复商品不得变为全新合格产出。不声称尺寸/设计之间或消费者寿命等效。 |
| required_metadata | 全部必需限定信息、原始到归一化谱系、服务合同、原生单位、原ID/权益映射及来源哈希 |
| required_quality_disclosure | 身份状态、缺失、不确定性、全部条件交换、最终处理及资格状态 |
| update_trigger | 配置、交接点、供应方、场所、方法、托管、处理或身份证据变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC Version 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 准入市场摊位，无清单因子 |
| unsd-62454 | official_guidance | UNSD CPC Version 3.0 subclass 62454; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62454 | 首饰382组及钟表484组，支持更窄类别映射 |
| elements-stall | handbook | Elements by Nature, Spitalfields stall; https://elementsbynature.co.uk/stores/spitalfields/ | 销售者明确说明桌式摊位，品牌/地点仅为案例 |
| elements-ring | handbook | Elements by Nature, Plain Adjustable Ring; https://elementsbynature.co.uk/product/plain-adjustable-silver/ | 经Spitalfields销售的标准银戒指类别，缺货；保养案例；无实测销量、质量、无表面层保证或默认因子 |
| hallmark | official_guidance | GOV.UK, Hallmarking: practical guidance - summary; https://www.gov.uk/government/publications/hallmarking-guidance-notes/hallmarking-is-the-law-guidance-summary | 独立成色识别，须实际销售地证据，不是检验组成或普遍法律声明 |
| plated-contrast | official_guidance | British Hallmarking Council, Permitted descriptions for gold plated silver articles in the UK; https://www.gov.uk/government/publications/gold-plated-silver-articles-guidance-on-description/permitted-descriptions-for-gold-plated-silver-articles-in-the-uk | 相反证据：银印记可伴随镀层，必须单独有表面处理证据，不采用其镀层数值限值 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70,73–74,77; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 可建立并使用物理关系优先，不可用时采用经济价值等其他关系，并核实际价格代表性；知道物理机理不等于有可用分配关系。完整LCI应用及固定分支由PCR制定。 |
| fhwa-hcas | official_guidance | https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | FHWA1997联邦道路成本分配研究执行摘要，2000年项目成本分配节。成本责任资料支持容量/荷载/病害区分，不是直接环境LCI分配标准；candidate PCR应用明确声明。 |
| fhwa-tmg-2022 | official_guidance | https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | FHWA交通监测指南2022附录F §§F.1–F.3：实际轴组/轴载计数、适用路面特定LEF、观察/预测交通及车道/方向匹配。不采用示例系数或通用轴载指数。 |

