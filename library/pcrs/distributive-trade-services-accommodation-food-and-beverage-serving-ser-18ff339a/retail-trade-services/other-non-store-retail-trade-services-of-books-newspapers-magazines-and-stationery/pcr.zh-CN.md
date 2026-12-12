---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-books-newspapers-magazines-and-stationery
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含商品上游的市场摊位全新印刷装订图书零售

## 1. 范围与适用性

可复用类别方法；执行所有投影交接点及采集规则。不从来源案例推断零售实测数量、合规门槛或产品寿命。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-books-newspapers-magazines-and-stationery |
| classification_refs | CPC 3.0 62451; narrower |
| covered_products | 在有人服务市场摊位交付的全新完整纸质印刷图书，具有装订书芯和纸或纸板封面，包括平装和精装、胶订或锁线装订及声明的整体表面覆膜。配置g固定版本/书名、印次批号、页数及裁切尺寸、纸张等级及涂层、实际封面/装订/油墨/胶黏剂/覆膜组成、印刷装订路线及随附整体组件。明确跨出版社、书名和尺寸适用；不以品牌、ISBN、固定页数或质量界定类别。一个实体装订册为一本书；ISBN识别版本，不识别售出的每一本实物。 |
| excluded_products | 排除二手/修复图书、皮革或纺织物特种装帧、散页、期刊、空白文具、电子/有声书、电池/发声模块及可分离玩具/配件捆绑；其再利用、修复、功能或组件方法不同。摊位现场印刷、装订、修复和湿洗不在本成品路线内。盒装多卷套书不是一本计数图书：逐卷证明实物及原始权益，共享盒按packing仅分配一次；不能分解的套书不在本参考范围。消费者阅读、出行及保留交付后的报废不在本零售服务内；商家退回、损坏库存和责任废物仍在内。本摊位路线排除商店、互联网/邮购、自动售货及上门交易。有屋顶市场和出版社自营摊位可纳入，但制造与零售交接点须分开。 |
| representative_product | 跨出版社、书名、开本的全新纸封面平装或纸板封面精装图书 |
| production_route | 原料/纸/油墨/胶 -> 印刷/装订 -> 供应商发运 -> 运输/储存 -> 摊位陈列/销售 -> 保留交付及责任退回/废物关闭 |
| market_state | 全新完整干态装订图书，实际条件及配置g声明，非假定绝干 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 含商品上游的市场摊位全新印刷装订图书零售 |
| How much | 一册完整装订图书g的已履行原始交付权益 |
| How well | 版本正确、书页完整可读、装订牢固并符合原约定全新状态，保留原验收证据 |
| How long or cycle | 原始队列至原始商业权益及责任废物完成关闭 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含商品上游的市场摊位全新印刷装订图书零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g及版本/纸/封面/装订/印刷配置；供应商/批次/原始装订图书ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始商业权益关闭；分别记录总交付/实物退回/退款；装订图书数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 物品数量 | Item(s) | 一个Item(s)为由一本最终合格完整装订图书履行的一项原始权益；Q按c_output，不能用总发运册数、退款数或订单数代替。 |
| m_units | all inventory rows |  |  | 仅按c_normalize归一化一次；独立采集全部原生活动及实际净/毛质量。不假定每件固定质量或材料密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 携带完整上游向量的供应商发运装订图书 |
| starting_condition_role | 含商品上游的零售交接 |
| product_classification_scope | CPC3.0 62451 narrower |
| recursive_input_rule | 内部退回保留原ID与向量；不重复零售递归 |
| upstream_dataset_requirement | 精确g/交接点/哈希及固定上游分配证据；需要质量修正时须实际适用经验证测量记录 |
| disclosure | g及版本/纸/封面/装订/印刷配置；供应商/批次/原始装订图书ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始商业权益关闭；分别记录总交付/实物退回/退款；装订图书数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 在有人服务市场摊位交付的全新完整纸质印刷图书，具有装订书芯和纸或纸板封面，包括平装和精装、胶订或锁线装订及声明的整体表面覆膜。配置g固定版本/书名、印次批号、页数及裁切尺寸、纸张等级及涂层、实际封面/装订/油墨/胶黏剂/覆膜组成、印刷装订路线及随附整体组件。明确跨出版社、书名和尺寸适用；不以品牌、ISBN、固定页数或质量界定类别。一个实体装订册为一本书；ISBN识别版本，不识别售出的每一本实物。 排除二手/修复图书、皮革或纺织物特种装帧、散页、期刊、空白文具、电子/有声书、电池/发声模块及可分离玩具/配件捆绑；其再利用、修复、功能或组件方法不同。摊位现场印刷、装订、修复和湿洗不在本成品路线内。盒装多卷套书不是一本计数图书：逐卷证明实物及原始权益，共享盒按packing仅分配一次；不能分解的套书不在本参考范围。消费者阅读、出行及保留交付后的报废不在本零售服务内；商家退回、损坏库存和责任废物仍在内。本摊位路线排除商店、互联网/邮购、自动售货及上门交易。有屋顶市场和出版社自营摊位可纳入，但制造与零售交接点须分开。 UNSD在62451内包含印刷图书（322），在624内包含市场摊位。Wokingham商贩原站描述实际摊位销售新书及其他商品。这仅证明路线发生，不证明特定图书配置、数量、当前营业日程或环境绩效。 | unsd-624; unsd-62451; wokingham-books |
| reference_gate | retail_service | 一个Item(s)为一项针对一册完整装订图书g的原始商业权益e得到履行，并恰连接一个在权益关闭后最终保留且原验收合格的实体副本p。替换履行同一e；额外免费补偿副本保留负担但不增加Q。仅退款既不取消原验收也不改变实物保留。一个最终副本不得履行两个e；在新e下转售前，将退回/拒收原权益以未履行关闭。丢失、未决、拒收或销毁副本不得履行e。原验收时核对正确版本、页码完整、印字可读、装订牢固及约定状态；不虚构统一印刷质量阈值。仅有尾货标记不使未使用图书变成二手。书名、开本、页数和阅读寿命不同，不因各计一本而功能等价。 |  |
| book_condition | goods; electricity; handling; book_waste; book_chain | 在收货、每次搭摊/收摊、实际事故及退回后检查纸张/封面/装订完整、缺页、磨损、受潮和霉变。用校准仪器记录储存/陈列时间、温度及相对湿度、防雨和实际操作；NARA支持环境敏感性，不构成强制保存设定值或默认安装温控设备。潮湿、发霉、残缺或撕裂副本不得进入合格Q，除非有实际原验收证据证明其符合声明的全新状态。实物隔离本身既不构成废物也不减少库存。不预设常规实验室试验。纸张可能吸湿/失水：在记录的实际条件下分别称无包装图书净重和包装/货运重量；权益/库存用册数，不假定固定每本kg。原制造向量随副本ID保留，不因水分改变而变动。如需干质量或条件归一化转换，只准入实际适用经验证精确方法，规定组件采样、调理终点、湿/干基准和不确定性；缺数据即不完整，不设默认水分比例。整本废书仅在精确接收合同下可作为一种特定复合载体；附着油墨、胶及覆膜不是另购投入或基本流释放。分离封面/书页/膜及实际释放物种须有互斥子级身份及状态/介质特定卡才能完整。不因回收而抵扣原生纸生产。临时陈列副本仍为销售库存；永久专用陈列副本经T将精确原向量一次转入操作资本，按全部用户陈列小时分配，不重复制造；后续作为旧书销售超出范围。 | nara-books |
| packing | bag; board_waste; paper_waste; board_chain; paper_chain | 商户牛皮纸袋执行c_bag原始从未使用ID及原净质量当量，不以本队列首次使用重置历史。原商品包装保留在goods。原盒装套书的盒仅属商品来源；按同盒各卷在同条件独立称得净质量占全部卷净质量的比例分配盒向量一次，不能另作商户袋投入。其他包装材料需自身卡。不预设袋发生。 |  |
| gates | all inventory rows | 商品从原料获取开始，包含林业/回收纤维制备、制浆造纸、油墨、胶黏剂、封面/膜制造、印前、实际印刷/干燥/整饰、折页/配页/装订/裁切、全部废品与重印、随附组件和包装、资本、排放及截至供应商发运的运输。回收纤维执行c_recycled固定分配、准确收集/供方/接收方组件边界及实际回收/预处理资源；历史制造切断是明确PCR政策，不假定回收资源为零，不作替代产品抵扣。零售从供应商发运开始：道路货运、摊位外储存、搭设/陈列/销售、支付、退回、干式操作及责任废物。包括出版社自营摊位在内，交接点无重叠/缺口。期初和外部转入库存保留原制造及继承托管向量。封闭队列顾客退回是内部移动，不是新采购。消费者阅读/使用/处置在外；实际商家资源在内。 |  |
| source_gate | source-linked cards | 只有实际供应商或自营操作合同、配置、起止交接点、原生输出D>0、同期间完整资源向量B及哈希齐全时才准入有界商品/服务来源。B包括全部搭设/空闲/失败活动、人员、空间、设备制造/寿命/维护/报废、能源、水、实际材料/排放和废物。保留所有受益方驱动量。发票金额不是活动模型。缺少供应商资源时不能完整。实际确需委托试验时须使用方法/配置/运行特定原生输出，并完整计入人员/仪器/空间/能源/水/试剂/快递/残余物；不虚构例行实验发生。 |  |
| ownership | all inventory rows | 货运负责车辆/司机/燃料及精确道路组件。储存负责摊位外空间及来源已含公用资源或实际环境控制。摊位空间负责摊位/遮棚及已含照明/清洁。操作服务负责人工及摊位空间未含的书架/陈列桌。支付负责互斥终端/远程组件。上游已含的书纸、附着油墨、胶、线及封面/覆膜不得另作零售采购。原随附包装归商品；商家添加袋和包装有独立材料身份。电力只负责全部服务来源未含的独立计量零售用电。加湿水、除湿凝结水、清洁物质或额外保护物若实际发生且未含于来源，须有自身状态/介质特定原子卡。不得将凝结水当采购自来水，或将全部蒸发归书籍释放。各废物链只有一个归属。同时间独立资产可共存；同一实物组件不得有两个归属。 |  |
| occurrence | retail | 关闭前按场址、g、状态及暴露历史审计实际公用资源、包装、陈列耗材、清洁物质及释放。声称实测发生或有界未发生，只能依据实际经验证且同范围的原始测量/方法记录：保留精确方法/版本、对象/材料/条件适用性、方向物种/介质、原生单位、时间/暴露基准、仪器/校准、采样/调理、检出或定量界限及不确定性。累计界限对匹配且互不重叠暴露只应用一次；速率按其声明时间基准积分一次，不重复面积/时间因子。未知交换不等于零。库存/电表/归属记录可证明某采购活动未发生，但不能仅凭净质量不变证明相反方向材料释放均不存在。不预设新增实验或例行实验室活动。缺少这些记录时，条件特定发生状况保持不完整，直到取得精确适用经验证方法及实际证据。实际新增材料、废物、排放或损坏/不完整组件/组件移动在完整生产前须有状态特定原子卡与协议。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 含商品上游的市场摊位全新印刷装订图书零售 | required | scope_gate | foreground | retail_service |

### 过程：含商品上游的市场摊位全新印刷装订图书零售 (`retail`)

#### 输入

##### 产品流

###### 配置g的全新完整印刷装订图书 (`goods`)

供应商实物收货P/Q；一个计数项为一册完整装订图书，其原包装来源已含。须符合gates/upstream的实际g特定上游来源。

- 选定流：配置g的全新完整印刷装订图书
- 流属性/单位：物品数量 / Item(s)
- 数量规则：P / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的结转完整装订图书库存 (`opening`)

期初库存O/Q及原累计向量凭证；不赋予新生产因子。损坏库存采用实际记录状态和谱系，不使用此完好库存卡。

- 选定流：配置g的结转完整装订图书库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：O / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 外部转入的配置g完整装订图书库存 (`incoming`)

外部转入完整装订图书I/Q，携带逐原ID商品及累计向量，不是新增制造，也不是队列内顾客退回。损坏或不完整组件转入须状态特定卡才能完整。

- 选定流：外部转入的配置g完整装订图书库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：I / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 装订图书货批道路货运服务 (`freight`)

按c_road计实际封闭行程载货活动A_target/Q，包括退货；经核实向量因子负责车辆/司机/燃料及全部空驶/失败路段。

- 选定流：装订图书货批道路货运服务
- 流属性/单位：运输绩效 / tkm
- 数量规则：A_target / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_freight`
- 来源：

###### 摊位外装订图书储存空间服务 (`storage`)

指定储存交接点实际占用面积小时/Q及有界资源来源，与摊位分开。

- 选定流：摊位外装订图书储存空间服务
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

###### 装订图书陈列及零售操作人工服务 (`handling`)

检查、配置核验、陈列、销售及索赔的责任人小时/Q；来源内工具按ownership界定。

- 选定流：装订图书陈列及零售操作人工服务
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

按c_bag以原始从未使用商户牛皮纸袋的原净质量当量计K_bag/Q，包括最早首次服务使用或未使用即报废。当前变化湿质量另测，不重置原基准；不预设发生。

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

###### 废弃印刷装订图书处理链服务 (`book_chain`)

每个唯一首次入链千克/Q计一次经核实精确复合装订图书处理链；固定组成/配置及接收合同。按c_waste保留部分/失败资源；不机械拆分经核实完整装订图书载体。

- 选定流：废弃印刷装订图书处理链服务
- 流属性/单位：质量 / kg
- 数量规则：E_book / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板处理链服务 (`board_chain`)

移除装订图书盒纸板的唯一首次入链千克/Q及精确接收链；与装订图书处理分开。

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

###### 含商品上游的市场摊位全新印刷装订图书零售 (`retail_service`)


按reference_gate/c_output履行的一项原始权益，对应一册g的最终验收保留完整装订图书。替换和免费补偿移动留在G/R及全部负担内，不增加Q。

- 选定流：含商品上游的市场摊位全新印刷装订图书零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的期末完整装订图书库存 (`carry`)

C/Q及其精确原始和累计向量；期末库存不计Q，与其他转出互斥。

- 选定流：配置g的期末完整装订图书库存
- 流属性/单位：物品数量 / Item(s)
- 数量规则：C / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_stock`
- 来源：

###### 配置g的转出完整装订图书库存 (`transfer`)

其他流出完好装订图书T/Q，排除期末C及顾客G；保留原向量。实际损坏/组件转出须先有状态特定卡才能完整。

- 选定流：配置g的转出完整装订图书库存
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

###### 废弃印刷装订图书载体 (`book_waste`)


N_book为按精确接收合同交出的实际废弃印刷装订图书载体净外部交接量，记录实际组成及干湿状态，等于总发运减同交接点接收方实物退回。产生J_book另计，绝不因退回减少；分离书页/封面为互斥子级，不另加整本。实物废物输出不再带处理向量。

- 选定流：废弃印刷装订图书载体
- 流属性/单位：质量 / kg
- 数量规则：N_book / Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集后计算（`calculated_from_collection`）
- 采集协议：`cp_waste`
- 来源：

###### 废弃纸板装订图书盒 (`board_waste`)


N_board为移除纸板装订图书盒的净外部交接，即总发运减同交接点接收方退回。顾客保留包装不属于此废物；父子质量互斥。产生J_board另行记录。

- 选定流：废弃纸板装订图书盒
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
| goods_vector | goods; opening; incoming; carry; transfer | 令S_O、S_P、S_I为互斥转入原副本ID集合，分别为期初库存、新采购供应商收货（包括替换/补偿采购）及外部保管转入。较早采购已列O或I时不得再列P；内部顾客退回不是转入身份。令S_C和S_T为互斥转出ID集合，分别为期末库存及其他全部外部库存转移。转出ID来自转入谱系；转入与转出集合不互斥。逐原ID u，M_u为只计一次的原制造至供应商发运向量；H_u为继承的较早零售保管向量，明确排除M_u及全部本期零售资源。P的H_u=0，除非独立原历史保管凭证另证。X_total仅为其他已归属服务/物料卡产生的本期零售向量。其留在库存的份额X_u按固定直接/剩余池驱动归属。V_in=sum over S_O union S_P union S_I (M_u+H_u)；V_out=sum over S_C union S_T (M_u+H_u+X_u)；V_service=V_in+X_total-V_out。其余消耗/损失/补偿/实际履约商品及责任资源留在V_service；不作避免生产抵扣。商品输入因子只含M_u+H_u，不含X_total；服务卡只含X_total。库存转出卡只携带一次实际M_u+H_u+X_u凭证。向量结果是核算对账，不是新增交换。拆解图书使父标记退役，按可追溯原组成向量将原向量一次转入不重叠实际子级；先分可追溯直接原组成/操作，再按upstream固定物理可用性层级分原共享组件。实际原来源/子件划分证据无法取得时保留父级责任及子核算不完整，不虚构等份或要求新具名PCR方法审批。不得父子向量并存。 |
| upstream | goods | 先直接计量细分实际制浆/造纸、印前、印刷、干燥、折页、装订和裁切。逐印刷/装订任务保留实际搭设、空闲、调机纸、废品、失败批次及重印。同组件池共享设备容量/时间组件按全部任务占用机器分钟分配；能源或物料组件仅在实际证据证明该驱动代表其需求时沿用。否则按c_target_resources可用组件本征物理需求，或仅在固有不能建立或使用物理关系时固定c_upstream_value；正常可获取仪表/参数暂缺不能选经济法。保留失败任务资源；人工池用人时，储存用面积时。在共同供应商发运交接点，同一g的任务总量按合格完整图书册数分配；废纸和失败副本不是有用共产品，其处理归该任务。零合格产出失败任务以绝对向量保留在责任替换/订单队列，不因除零而消失。合版任务先按直接印版/印刷/拼版记录细分；剩余共同纸张面积仅在同纸级/克重/条件下按全部任务实际占用m2（含不重叠裁边余量）分配。印刷耗材按直接实测实际覆盖/施加量或有证代表性相同单位面积需求，不能让不同印墨覆盖/配方静默沿用印张面积。固有不能建立代表性可用物理归属时执行固定经济组件规则，不虚构覆盖系数。纸/浆同质同材料/功能有用产出在质量代表组件关系有证时按同厂交接点同期间实际绝干质量分配，必须采用精确核实的水分方法；不得混合湿干质量。实际不同功能林业或化工共同组件先直接细分，再按c_target_resources采用代表性、可唯一确立且可用的物理组件需求；不能建立或使用时，同关口全部有用产出强制c_upstream_value整剩余池经济分配。仅知机理不构成唯一可用归属，不要求新具名阶段方法研发/审批合同或建模者选法。独立有用热/电按实际交付MJ份额（电kWh*3.6；热质量乘交付减返回焓差），全部有用产出和转换损失保留，不作替代或假定效率。回收纤维执行c_recycled，不任由供应者选历史负担约定。记录实际纸、油墨、胶来源和再生含量/分配边界，不采用通用纸或印刷因子。封面/油墨/装订/裁边/水分未实测时，不得以页数乘标称克重推算实际书重。不设默认印墨覆盖率、收率、水分或寿命。 |
| capital | freight; storage; stall; handling; payment | 每个实物独立组件c的完整制造/报废向量K_c按全部实际受益方寿命使用总量L_c分配，不按可用容量。寿命结束前使用有证据的全寿命估计，包括已观察和预计剩余使用；记录不确定性，每期更新并在退役时追补累计份额，使sum_j allocated K_cj=K_c。不得摊销掉未用容量：完整K_c及全部空闲/搭设运行资源按固定驱动量分给实际受益方。全寿命使用为零时将完整向量直接归属责任服务队列。驱动量：车辆为包括空驶的全寿命所有用户车辆公里（仅货运负责车辆资本、司机、燃料和维护）；建筑/遮棚/地面为全寿命所有用户占用平方米小时；各陈列支架/桌/架/终端为全寿命所有用户占用资产小时。整台服务器含内部部件按实测所有用户活跃CPU核小时；每个独立网络路由器/交换机按实测所有用户传输字节；独立存储设备按实测所有用户存储字节小时；单独归属机架/设施按占用机架位小时。这些为独立组件分母，绝不跨不同单位求和；整台服务器及已含部件不得同时计入。每个组件期间在按pool扣除直接归属后，使用相同组件特定全部受益方驱动量分配完整运行、空闲/搭设及维护向量。在同质事件池聚合前，将实际目标事件/处理区间连接每个组件驱动量；驱动量无法说明或取得时阻止来源准入。 道路基础设施是每个实际行驶路段及车道分配下由货运独立负责的组件，包含载货及空驶。须有路段特定原始来源合同，包含建设/报废向量K_road、实际路段长度及所含结构层/构筑物、使用寿命和全部用户全寿命车辆公里L_road（全部车辆类别，不能仅目标车流）。此处target_vehicle_km及目标等效轴公里指分配给货批之前整辆行程车辆在该路段的使用，绝非货物吨公里或已预分配货批份额。按K_road*target_vehicle_km/L_road分配，依据本资本规则使用已观察交通及有记录的剩余寿命预测并在退役时追补，完整保留未用容量。期间维护具有自身精确路段/作业/期间向量，以及按c_road_maintenance对实际路段/作业的原因组件分离，保留原物理方程、单位、适用域、校准和匹配全部用户观测；荷载组件使用实际适用轴载等效证据，不要求新具名审查方法合同；荷载组件按pool以目标等效轴公里/同期间全部用户等效轴公里分配；有证非荷载共同服务组件按全部用户实际路段车辆公里分配，作为candidate PCR约定。不虚构通用轴载指数、交通份额或道路因子。实际独立识别的专属作业优先直接归属。道路建设与维护向量只进入货运B一次；来源归属必须排除已包含在其他车辆/承运来源中的道路组件。缺少原始道路清单、原因组件证据、适用模型/系数、全部用户交通或载荷数据，使货运不完整；已成立适用物理法不能因正常缺数切换经济法。 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stock | retail | 库存与合格输出 | 原始前景记录 | 原副本/组件ID；ISBN/版本/书名/印次/页数/裁切尺寸/纸/封面/油墨/胶/装订/覆膜/路线g；O/P/I/G/R/C/T/retired；册数和实测净毛kg/温湿度；原始权益e/副本p/验收/关闭；替换/补偿；退款和实物退回；原向量；缺页/受潮/霉变/装订状态；实际子级分离/物质交换 | 库存责任人逐副本ID核验版本、页码完整、装订及原验收证据，按book_condition记录状态/暴露；校准秤分别称无包装图书、包装和货批毛重。签字交付/实物退回连接e及原ID，退款另记。执行c_output/c_stock/c_vector。拒收保留实物按实际状态列库存。ISBN不得代替个体副本ID；外部转入须有原向量托管凭证。 | Item(s); kg | 每次收货/交付/退回/转出/关闭 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_sources | retail | 来源边界及资本 | 原始前景记录 | 供应商/过程/配置g；原始来源与哈希；原生D及同期B；起止交接点；包含/排除组件；直接/剩余/已归属向量；全部用户驱动及资本寿命；纸/油墨/胶原料与再生含量边界；印刷/装订任务、合版面积、机器分钟、调机纸/废品/重印和共同发运点合格册数；纸浆绝干质量/水分方法；回收纤维及共产品分配合同；component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; actual_target_V; physical_usability; all_useful_outputs; same_gate_values; twelve_month_price_records; source_opening_production_dispatch_closing_other_transfer_vectors; actual_dispatch_D; donor_receiver_component_ids; actual_recovery_gate; dedicated_mixed_collection_legs; recovery_preprocessing_resources; usable_fibre_D; recovered_virgin_quantities; paper_grade_grammage_condition; actual_ink_coverage_laydown;| 来源责任人取得原始供应商或自营记录，逐组件核对source_gate/ownership/upstream/capital及全部受益方；验证印次/纸/封面/装订适用性、共同交接点和失败资源，不用通用打印因子。根据真实原记录计算原生D及资源B，保留审核引用；缺少上游原料/分配/水分方法证据则不完整，不推断默认。  责任来源者采全受益者组件Full/D及匹配覆盖需求凭证、实际剩余固定驱动、目标向量及原B闭合。签可用物理证据或c_upstream_value强制完整十二个月关口估值/产出/库存记录。按c_recycled取得实际供方/接收方组件及收集路段归属、原生/回收进料、实测收率/干湿基准、MRF/预处理资源及拒收物/最终回收回执，两侧仅一次核纳入/排除资源。面积归属前核实际共同纸张等级/克重/条件及印墨覆盖/施加量。| 组件/产出本征单位；货币；货币/产出单位；m2；kg | 每次供应商/配置/来源期间变化 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_freight | retail | 道路运输 | 原始前景记录 | 行程/车辆/货批/路段ID；起止；载荷毛千克；载货/空驶公里；燃料/资源；直接分配；全部受益方吨公里; 道路路段/车道ID及含空驶的实际车辆公里；道路建设来源/哈希/已含组件/寿命；全车型寿命交通及剩余使用预测；维护作业/期间向量；已审查轴载等效方法/单位/系数；实测轴载及目标/全部用户等效轴公里；道路归属及纳入标记; component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; actual_target_V; physical_usability; all_useful_outputs; same_gate_values; twelve_month_price_records; source_opening_production_dispatch_closing_other_transfer_vectors; actual_dispatch_D;| 物流责任人将校准毛称重连接签字货批、GPS/里程计及来源B。分配前固定封闭行程，保留每段退货/失败/空驶。执行c_road；货运质量含携带包装，不同于装订图书净质量。 物流责任人将GPS/里程计路段经过记录连接实际道路提供方原始清单及全部用户交通记录。道路来源准入前核实寿命驱动量/预测和期间维护方法；保留校准轴重记录或精确经验证原载荷记录、同方法全部用户分母及完整不确定性。对照承运/车辆来源边界核对道路组件ID；每个原未含道路向量仅加入行程B一次，保留原已含向量，缺少道路证据时标记不完整而非零。  按pool/c_target_resources提供准确同组件覆盖需求凭证及完整独立原生A，并重建原B；实际目标事件采用c_services组件向量及均质证据，不按标签取均值。适用时道路方提供c_road_maintenance原因拆分、实际原模型/适用域/校准/LEF及完整匹配交通记录。| kg; km; tkm; vehicle-km; equivalent-axle-km | 每段路程及货批 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_activity | retail | 空间、人工、电力及支付 | 原始前景记录 | 场所/组件；占用m2；起止h；人工分钟/资产小时；校准电表kWh；温度/RH/雨淋事故/暴露；授权/扣款/退款/失败类型事件ID及数量；H_pay/V_terminal；分组件B_e/n_e/V_remote；完整支付来源V_payment/H_pay；零小时绝对向量；陈列副本库存/资本ID及去向；其他用户; component_ID; complete_F; remaining_J; Full; partial_D; matched_covered_demand; remaining_d; original_B_reconstruction; actual_target_V; physical_usability; all_useful_outputs; same_gate_values; twelve_month_price_records; source_opening_production_dispatch_closing_other_transfer_vectors; actual_dispatch_D;| 运营责任人记录全部搭设/空闲/清场/索赔和实测面积，校准电表读数计量，按book_condition记录实际环境和状态。支付责任人取得同类型事件资源池及次数，不用费用。逐组件核对归属再执行pool/c_services；同一H_pay队列整支付来源含远程向量一次，零小时仍保留责任向量。资本/空闲/搭设全纳入，不以额定功率代替实测用电；条件用电/支付未发生须有明确证据；缺失证据不等于未发生。  记录书籍库存旁探头位置及仪器时间戳；环境数据仅为条件元数据，不推导水交换量或强加设定值。 按pool/c_target_resources提供准确同组件覆盖需求凭证及完整独立原生A，并重建原B；实际目标事件采用c_services组件向量及均质证据，不按标签取均值。适用时道路方提供c_road_maintenance原因拆分、实际原模型/适用域/校准/LEF及完整匹配交通记录。| m2*h; h; kWh; degC; %RH | 每班次及事件；边界时电表；收货、搭摊、收摊及事故时温度/RH | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_packing | retail | 商户纸袋 | 原始前景记录 | 袋ID/材料/批次/来源/状态；原未使用实测毛重kg/皮重kg/净k_j；O_unused/P_new/I_unused/C_unused/T_unused原ID集合及质量当量；最早U/F/S事件/时刻；复用/实物退回/实际报废ID；顾客保留ID；原继承向量；当前实物质量及方向添加/损失；校准秤/容器ID | 摊位库存责任人在首次进入未用库存时用校准秤称每个已识别牛皮纸袋，保留该原净质量k_j；首次领用前另核实当前质量及状态，不能覆盖原k_j：毛重为纸袋加称量容器；皮重为同条件下另称同一空容器；k_j=毛重-皮重。使用已调零秤盘直接称袋时明确记录皮重=0；不得把纸袋自身称为皮重。记录实际调理/状态、分辨率及不确定性，不作默认干基修正。逐收货、首次使用、复用、报废/损失、转出及关闭扫描，核对c_bag互斥ID集合与原向量，并另核对实际实物质量/废物记录。使用后报废产生废物，不产生另一K_bag。核实精确未涂布牛皮纸身份；其他材料须另设卡。 期初及外部转入未用库存必须携带原称重/状态及向量凭证；缺失时标记不完整，不能靠当前复称伪造原制造基准。 | kg | 每袋首次进入未用库存及首次领用前；每次收货/使用/复用/退回/报废/转出/关闭 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |
| cp_waste | retail | 废物产生及服务链进入 | 原始前景记录 | 废物/原副本/父子ID；纸/封面/油墨/胶/覆膜及实际干湿状态；J/E/总发运/接收退回/阶段接收/最终完成；W_open/W_close；实际kg/条件；B/D；外部I；T_in/T_out；方向M_in/M_out物种/介质/方法/界限；净交付N；最终剩余责任；整书接收合同/实际分离页封面和包装; donor_receiver_component_exclusions; actual_recovery_preprocessing_final_receipts;| 废物责任人用校准秤分别称整本废书载体、移除纸板箱及牛皮纸袋，记录湿度状态和接收合同。按c_waste区分产生、首次入链、反复发运、接收和最终完成。分离时停止父级计量，实际子级不重复J；整本经核实接收无需人为拆分。保留零接收失败/部分资源；按occurrence核对方向交换，不由质量差猜水或排放。临时托管仅核对库存，不能替代最终完成；未决去向和责任保留。  回收材料产出按c_recycled核供方/接收方资源及收集段归属，不放宽实际最终回收/拒收物处理完成证明。| kg | 每次产生/发运/退回/接收/完成 | 整个原始队列、索赔和责任废物关闭 | 具名实际场址/供应商及g | 每参考流 | 具名责任人；签字/校准原记录及来源哈希；独立核对、不确定性和发生/未发生证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | all shared source components | 对适用共享来源组件，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已剩余来源须以R_k加全部原完整Full_ik及部分D_ik向量重建原B_k，并提供完整组件覆盖及匹配需求凭证；仅R_k不能证明全向量闭合。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。本PCR本期零售服务组件重建中，X_target=X_gross为纳入X_total的库存结转前毛向量；独立观测完整同范围本期原生A。仅goods_vector/c_vector在组装X_total后随转出原库存一次转移X_u。不得组件来源因子先扣该库存向量，V_out再扣一次。来源已报扣同一转出库存结转的净向量时，仅在有准确互斥携带组件ID及X_u凭证、可先重建毛X_total=净向量+该携带向量后再执行goods_vector单次扣除时准入；结转状态或重建缺失则不完整。上游goods组件分配同样保留生产向量，直至c_upstream_value分实际发运及库存，不在该阶段套零售库存结转。服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；库存/资源结转仅由goods_vector/c_vector对已组装本期向量执行，不在组件来源或双路径执行。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_road_maintenance | freight | 道路/来源责任者按工程作业记录、路面/结构状态及诊断病害原因分离实际作业组件，不按任意负担百分比分割。专属直接作业及匹配需求先移除。荷载剩余保留实际适用原路段/路面/车型/轴型模型、本征方程、系数来源/版本/哈希、荷载/结构/终态条件适用域、校准/验证及不确定性。适用模型采用荷载等效时，E_j=sum实际经过及轴组(n_axles*LEF_actual*segment_km)；LEF为相对声明参考轴的无量纲系数，E单位等效轴公里。采用实际轴组、轴距和校准载荷（车辆加货物）记录及匹配路面类型/结构/服务性，不能复制示例表系数或通用轴载指数。同路段/车道/方向及期间全部车型用同一方法；按pool计算V_load,j=R_load*E_remaining,j/sum_all_remaining E。交通已经限定车道/方向后不再乘分流比例。另有证据的非荷载共同服务作业固定V_common,j=R_common*remaining_vehicle_km_j/sum_all_remaining vehicle_km，为本PCR使用归属约定，不声称路面损伤相同。混合荷载/非荷载作业须有据组件清单分割，不能同一整向量套两条驱动。保留原资源B/Full/D/R闭合，货批分配前采用完整行程车辆使用驱动；道路V仅一次进入行程B。诊断、来源方程/系数、交通或校准缺失为实际证据不完整，不虚构新试验、系数或经济绕行。FHWA HCAS成本指导支持区分容量/荷载/病害责任，完整LCI向量拆分及非荷载车辆公里由candidate PCR制定。 | road_work_component; diagnosed_cause; original_model_equation; model_domain; coefficients_and_units; calibration; all_user_traffic; actual_axle_group_spacing_load; LEF; lane_direction_period; E_remaining; remaining_vehicle_km; original_B_Full_D_R | road_load_vector; road_common_vector | fhwa-hcas; fhwa-tmg-2022 |
| c_output | retail_service | Q为已履行原始权益ID e逐一加1之和，各连接一个最终验收保留完整装订图书p；Q>0。替换及免费补偿保留全部负担和总移动ID，不新增e。真正独立新购买需要不同最终实物；仅退款既不改变实物R也不改变履行。非Q补偿输出记入实物台账。 | entitlement_IDs; final_article_IDs; replacement_and_compensation_IDs; original_acceptance; cp_stock | Q |  |
| c_stock | goods; opening; incoming; carry; transfer; book_waste | 每个完整实物父ID按O+P+I+R=G+C+T+retired核对；I为外部转入库存，G/R为含替换/补偿的顾客总移动。保留拒收品仍按实际状态列C，不自动算损失。退役标记实际移至废物/损失或拆解，并须有去向证据；子级转移后不得再记另一实物流出。拆解后逐实际组件分别核对数量和实测质量，记录T_in/T_out及外部材料添加/释放；同一实物不得仍留父级台账。完整库存卡只接纳完好完整已声明g；损坏/不完整库存及独立组件须先有实际状态特定卡及原向量谱系才能完整。标记退役不产生商品制造或Q；scope_gate排除摊位重装/制造。装订图书净质量与包装及货运毛质量分别核对；未知移动或外部交换仍不完整。 图书湿质量随环境改变，不能从册数余额推导物质守恒；所有实际物质转移独立计量，未测吸湿/失水不得塞入损耗残差。 | O; P; I; R; G; C; T; retired; component_IDs; T_in; T_out; material_exchanges; cp_stock | reconciled_parent_child_and_mass_ledgers |  |
| c_upstream_value | goods | 对upstream每个经济组件k声明分离关口/期间、总B_k或有证据已剩余R_k及互斥完整/部分直接向量。原总量闭合重建为原B_k=R_k+sum原完整Full_ik+sum原部分D_ik；只有R不能证明完整覆盖。F仅保留同组件已完整归属且有证据证明该受益者任何部分均不留R者，F中X_i=Full_ik。其他全部实际有用剩余受益者组成J，包括部分直接产物；J中直接D_j只加一次，不据此移除整个产物。同一关口每个j属于J时固定采用v_j=q_j*p_j、s_j=v_j/sum_J v、X_j=D_j+R_k*s_j。sum_F Full+sum_J X须重建原B。金额份额不声称计量D已覆盖物理需求，不能据此扣物理驱动。q_j为各产出本征单位独立实测合格生产量，包括期末库存及为实际功能内部保留的有用产出；p_j为此前十二个完整月份匹配的无扭曲同关口本征单位平均价格，采用共同货币与价格基准。p_j采用共同货币/参考价格基准换算后的窗口内有据可比同关口总价值除对应实际销售本征数量；内部保留或未售产出采用有据代表性同功能关口交易。保留完整窗口逐月数量/价值、汇率及证据，核生产条件代表性；品牌、关联交易或供应限制价格扭曲须用有据同功能市场价值纠正，不能任选偏好报价。不能建立代表性可比十二个月关口价值时，对应池保持不完整；不能虚构价格或静默以零售出厂价替代中间产物价值。不允许处置废物价格、处置费、负负担、遗漏零/负价值有用产出或零价值分母；完成前须查明实际去向并为每个有用产出建立可辩护正价值，否则阻断该池。相同基本功能产物先分组估值，均质组内按实测同状态产出质量分向量，不按消费品牌溢价。全部组进入同一分母，仅加互斥分离后直接操作。量化有据实际关口价格变动及确有支持的物理替代法敏感性；不能仅为敏感性虚构物理系数。敏感性不替代固定基线。十二个月估值是本PCR固定约定，不是来源规定期间。供应者/来源责任人签署组件范围、物理关系可用性判断、产出去向、价值及全部成员闭合。按原批次核对继承期初向量加本期生产/直接操作向量与互斥发运、期末库存、其他转移向量。均质批次分拆携原生产份额，不能按水分改变后质量重新分配。生产损失及处理只一次留在有用产出；后续库存损失保留原队列责任。准入goods因子仅为实际发运V_dispatch除匹配实测发运完整册数D；不得将全期间X除发运量后又结转未发库存。 | stage_ID; component_ID; source_version; physical_relationship_status; usable_model_evidence; missing_obtainable_data; all_output_ids; functional_groups; production_quantities; actual_destinations; same_gate_prices; twelve_month_price_records; currency_conversion; brand_constraint_adjustment; source_opening_vectors; production_vectors; dispatch_vectors; closing_vectors; other_transfer_vectors; loss_owner; actual_dispatch_D; price_variability_sensitivity; supported_physical_sensitivity | X_output; goods_dispatch_factor | ghg-product-2011 |
| c_vector | goods; opening; incoming; carry; transfer | 按goods_vector定义互斥原制造M_u、历史保管H_u、本期X_total及转出集合。V_in=sum over S_O union S_P union S_I (M_u+H_u)；V_out=sum over S_C union S_T (M_u+H_u+X_u)；V_service=V_in+X_total-V_out；result=V_service/Q。物理P/Q、O/Q、I/Q分别使用自身M_u+H_u因子；C/Q、T/Q仅转走原凭证。其他输入构成X_total，不再次加到向量结果。 | S_O; S_P; S_I; S_C; S_T; M_u; H_u; X_total; X_u; Q; cp_stock; cp_sources | V_service/Q |  |
| c_recycled | goods; waste chains | 本PCR对实际回收纤维投入及回收产出固定采用GHG Product9.3.6/图9.6的再生成分（切断）约定；完整LCI向量应用是candidate自编政策，不是来源认可。前一产品制造/使用向量留供方；回收纤维不转入原历史制造向量，也无原生料替代抵扣。接收方负责实际材料回收/分拣及再生材料预处理（实际发生的脱墨、再制浆、清洗/干燥）、运输/能源/水/资本/排放及负责工艺拒收物，至匹配可用纤维产出。转移及收集接口由实际保管与过程记录固定：专用回收流收集在实际接管关口起属于接收方回收来源；实际进入回收过程接管前的混合废物收集仍属供方废物收集。关口前共享收集按pool以实际毛收集载荷/距离仅一次分给全部供方废物生成流，不再计给接收方。接收方分拣/再处理从有证回收过程接管处开始，其实际拒收物保留接收方工艺责任。各实际运输段/设备/作业组件仅一个供方或接收方责任人；组合来源使用前按原组件凭证拆分，不能双方计同一资源。这是对供方历史制造声明分配零，不是假定回收资源为零。各独立原生或再生来源s分别保留自身实际生产资源向量及独立实测可用产出；回收来源一次纳入全部接收方操作及负责拒收物资源。按c_upstream_value库存条款核对继承期初、本期生产、实际发运、期末及其他转移向量，该条款同样适用于物理来源。f_s=V_dispatch,s/D_dispatch,s仅采用匹配实际发运可用纤维及实测干湿基准，不得将全生产向量除发运量。实际转入纤维量m_s采用同来源基准，V_fibre_input=sum_s(m_s*f_s)。不得将原生和再生向量相加后除仅再生产出分母。实际共同混合浆来源须另重建完整互斥向量及匹配混合可用产出总发运D后仅归一一次。正资源而零可用产出保留来源责任者绝对责任，不准入零分母因子。保留实测入料/可用纤维/拒收物/水/转化及库存向量，不默认收率/质量/比例。系统内同系统废纸回用不是另一外部回收投入，不能切断已归属制造。实际转出回收材料无避免原生抵扣或第二废物处理向量。完整零售处理来源仅含供方负责废物组件，排除已分配下一系统接收方负责回收/预处理；准确组件/路段排除及接收确认须在两系统合计重建完整物理链一次。c_waste最终去向完成仍需实际接收处理/回收及拒收物最终处理证据，中间保管回执不足。来源责任人准入前须重建不符的供应者回收分配，不能自由选法。 | donor_receiver_component_ids; original_source_version_hash; actual_transfer_gate; dedicated_vs_mixed_collection_legs; virgin_recovered_quantities; dry_wet_basis; usable_fibre_D; recovery_preprocessing_resources; process_rejects; stock_vectors; final_recovery_and_reject_receipts; actual_source_quantities_m_s; source_dispatch_vectors; source_dispatch_D; blended_source_coverage | V_fibre_input; source_factors_f_s; donor_waste_vector; receiver_recovery_vector | ghg-product-2011 |
| c_bag | bag; paper_waste; paper_chain | 逐原始从未使用纸袋ID j记录原未使用净质量k_j（kg）及原供应商/批次负担向量。首次消耗ID采用互斥集合：首次由顾客保留使用U、首次服务使用F（含失败销售/陈列使用）及未使用即报废/损失S；同一袋只进入其最早符合的一个集合。K_bag为U、F、S并集内k_j之和。等价式为K_bag=O_unused+P_new+I_unused-C_unused-T_unused，全部按这些原ID净质量当量计；O为从未使用期初库存，P为新收货，I为外部转入从未使用库存，C为仍未使用期末库存，T为未使用转出。输入侧O/P/I的ID集合在输入侧内部互斥；输出侧C/T的ID集合在输出侧内部互斥。同一原ID可以合理地同时出现在输入侧和输出侧。实际保管移动另记：先使用后报废仅以F进入K_bag，之后以废物J计一次，不得同时以F和S计入。复用/退回纸袋保留原首次消耗ID，不进入P_new/I_unused，不再次触发制造负担。外来已用袋若有未解决继承负担，须有实际状态特定保管/来源记录及独立卡才能完整，绝不用新袋因子。原未使用期初/转入纸袋采用原来源向量，不构成第二次新生产。按相同原ID逐来源累加已消耗向量，只除Q一次，不得将混合质量乘不匹配的新袋因子。变化中的实物袋质量与原质量当量K_bag分开记录：水分、污染或损坏不得产生第二个袋或悄然改写原制造负担。实际废物交接kg按c_waste另行计量。供应商原商品包装仍在goods；本卡仅为商户新增牛皮纸袋。顾客保留袋不计零售废物，直到其实际退回责任废物保管范围。 本方法将全部原袋制造向量归首次消耗队列，不再建立纸袋制造资本摊销。以后复用只计本次实际新增操作/清洁向量；继承已用袋须凭原首次消耗及已计入证明固定剩余制造向量为零，不得重复历史全额制造或另加资本复用份额。外来已用袋若另有明确尚未分配托管向量，以状态特定卡一次转入；不能证明剩余向量则保持不完整。 | original_bag_IDs; k_j; O_unused; P_new; I_unused; C_unused; T_unused; U; F; S; source_vectors; Q; cp_packing | K_bag and consumed_bag_vectors/Q |  |
| c_normalize | all inventory rows | 独立采集原生活动A_i（装订图书、h、m2*h、kWh、tkm或kg）；卡活动为a_i=A_i/Q。V_i表示经pool分配的归属资源向量。对原生D_i>0及匹配资源B_i的精确来源，仅当B_i/D_i已经是精确适用因子时V_i=A_i*(B_i/D_i)；否则先分配组件向量，再于A_i>0时使用V_i/A_i。已归属V_i直接贡献V_i/Q，不再乘B_i/D_i。A_i=0时仍保留责任V_i/Q。卡原生总量为P、O、I、C、T装订图书；A_target吨公里；A_storage、A_stall平方米小时；H_handling、H_pay小时；E_electricity千瓦时；K_bag千克；E_book、E_board、E_paper唯一首次入链千克；N_book、N_board、N_paper净外部废物交接千克。Q为已履行原始权益。g/1000转换为kg，minutes/60为h，kg*km/1000为tkm；若需装订图书转千克，必须使用实际匹配净千克及装订图书数，绝不用默认重量。 | A_i; V_i; Q; B_i; D_i; matched_mass; cp_stock; cp_sources | a_i and V_i/Q |  |
| c_road | freight | A_target=sum实际载荷千克*载货公里/1000。分配前固定封闭行程和全部受益方。B为全部载货/空驶/空闲路段的车辆/司机/燃料/维护/资本向量；车辆资本按capital的所有用户车辆公里计算并仅进入B一次。逐同组件池按pool/c_target_resources区分完整Full与部分D及匹配已覆盖载荷距离，R按全部剩余同组件实际载荷距离d分配，V_j=D_j+R*d_j/sum_J d。完整本征A_target独立不变，不是剩余分配驱动。A_target>0时factor=V_target/A_target，资源贡献=factor*A_target/Q。已归属向量和责任内零载货失败行程直接用V_target/Q；扣除直接量后不重新分配完整B。卡活动A_target/Q始终为吨公里，绝非资源向量。 在直接/剩余分配前，将capital规定的实际路段道路建设及期间维护向量加入同一行程B；每个载货/空驶路段使用实际目标车辆公里和合同原生等效轴公里。这些为基础设施归属驱动量，不同于货物吨公里A_target；不得用货物吨公里替代道路全部用户分母或重复应用道路向量。记录供应商精确含道路/不含道路边界；已含道路承运来源不得再次加道路负担。道路来源覆盖未核实或缺少路段/交通/方法数据时阻止货运完整生产。 | payload_kg; loaded_km; B; Direct_j; A_j; Q; cp_freight; component_ID; complete_F; partial_D; Full; matched_covered_load_distance; remaining_d; original_B_reconstruction; target_V;| A_target/Q and V_target/Q |  |
| c_services | storage; stall; handling; payment; electricity | A_storage和A_stall=sum独立交接点占用平方米*小时；H_handling=sum人小时；E_electricity为互不重叠归属电表千瓦时；H_pay=sum精确目标队列占用终端小时。先对每个远程组件使用其自身所有用户驱动量应用capital及pool。保留每个实际目标授权/扣款/退款/失败事件ID及pool/c_target_resources归属组件向量；V_remote为其互斥之和，排除终端/其他已归属组件。全用户类型事件格B_e及n_e仅供对账。仅逐组件实际任务/表计证据证明完整逐事件向量均质（含资本、闲置/失败资源及共同不确定性），且目标组件和等于目标次数_e*(B_e/n_e)时，才允许将已重建V_remote作该等值表示；同标签/服务方/结果不足以准入均值因子。组装B_e时不相加不同物理驱动量，也不重复组件向量。V_payment=V_terminal+V_remote且归属互斥。精确目标H_pay>0时定义整个支付因子f_payment=V_payment/H_pay；仅乘f_payment*(H_pay/Q)一次。此来源因子同时包含终端及远程资源；不得再附加V_remote。H_pay=0时在零原生小时旁明确保留责任绝对向量V_payment/Q；远程证据缺失是不完整，不是零。终端寿命及远程组件空闲/搭设始终按capital完整归属。 | A_storage; A_stall; H_handling; H_pay; E_electricity; target_count_e; B_e; n_e; V_terminal; Q; cp_activity; cp_sources; actual_target_event_ids; target_component_vectors; all_beneficiary_component_drivers; component_homogeneity_proof; shared_uncertainty;| native_activities/Q and V_payment/Q |  |
| c_waste | book_waste; board_waste; paper_waste; book_chain; board_chain; paper_chain | 逐实物流s测量W_open_s+J_s+I_s+receiver_returns_s+T_in_s+M_in_s=gross_dispatch_s+W_close_s+T_out_s+M_out_s。J为商品新产生废物，I为带继承向量的外部转入废物，T_in/T_out为边界内实际转化或分离转移，M_in/M_out为按occurrence独立测量或精确方法限定的方向外部质量交换，具名物种/介质及归属；未知项不为零。父级退役是标记事件：发生实际分离时，父质量通过T_out向互不重叠子T_in转移一次，不再将子质量加进J。经核实完整装订图书载体不必机械拆分。废物输出卡是净外部交接N_s=gross_dispatch_s-receiver_returns_s，不是产生J_s；退回绝不从J扣除。N为同一交接点/期间实际重复移动相抵，E_s则为唯一首次入链质量。完整链因子B/D只对E_s应用一次；重发/内部阶段不重新触发。额外失败/部分V_s/Q仅在证明完整链因子未含时计入，接收质量为零也如此。按原ID记录阶段接收和最终完成F；完整处理关闭要求责任链内最终W_close=0且每条链最终处理完成有证据。中间保管移交可核对场所库存，并须携带精确剩余向量及未了责任；但不能证明最终处理完成，也不能删除责任。未完成阶段或缺最终去向使处理链及数据生产保持不完整，直至最后负责方的处理完成记录到位。输出仅携带实物N_s/Q，不带第二次处理向量。 | W_open_s; J_s; I_s; receiver_returns_s; T_in_s; T_out_s; M_in_s; M_out_s; gross_dispatch_s; W_close_s; E_s; F; B; D; V_s; Q; cp_waste; cp_sources | N_s/Q and chain_resource_vectors/Q |  |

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
| v_reference | retail_service | 要求Q为正、原始合格交付及权益关闭、每个e恰一册最终完整装订图书且每册最多履行一个e。替换/免费补偿留在实物台账及责任负担内，不增Q。父标记和子实物独立核对；拒收持有不作为废物移除。 |
| v_resources | all inventory rows | 要求完整来源交接点、固定阶段分配及寿命驱动量、每组件唯一归属、原向量计数、实际废物阶段及一次归一化。父子质量不可同时计数。缺失数据使生产不完整，不是零或通过。 |
| v_identity | all inventory rows | 声称流身份已核实前完成官方直读绑定及双语身份检查；未绑定方法不允许虚构UUID或声称完整TIDAS验证。 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含商品上游的装订图书市场摊位零售服务 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 精确g及准入摊位路线的已完成数据生产 |
| excluded_use | 单纯零售差额；整个CPC叶类；装订图书寿命等价；未采集默认数据集 |
| required_metadata | g及版本/纸/封面/装订/印刷配置；供应商/批次/原始装订图书ID；实际市场摊位路线、场址、责任人和队列期间；验收及原始商业权益关闭；分别记录总交付/实物退回/退款；装订图书数及实测净/毛质量；上游交接点和固定阶段分配；全部组件归属和寿命驱动量；来源合同/哈希；实际废物链阶段；身份及不确定性 |
| required_quality_disclosure | 未绑定身份、不完整来源、队列核对及不确定性；不代表发布批准 |
| update_trigger | 配置、路线、供应商、交接点、方法、发生状况或寿命证据改变 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-624 | official_guidance | UNSD CPC 3.0 group 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位路线分类，无数量因子 |
| unsd-62451 | official_guidance | UNSD CPC 3.0 subclass 62451; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62451 | 印刷图书322及叶类其他商品，支持较窄映射 |
| wokingham-books | handbook | Wokingham Market Traders, The Stalls; https://www.spanglefish.com/wokingham-market-traders/index.asp?pageid=540633 | 商贩原站新书摊位案例；非当前日程或实测清单 |
| nara-books | official_guidance | US National Archives, Preserving Books, Prologue Summer 2015; https://www.archives.gov/publications/prologue/2015/summer/preserving-books.html | 书籍组成、操作和环境损坏机理；不移植保存设定值或假定设备 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard (2011), chapter9, printed63,69–70; https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf| 可建立并使用物理关系优先，不可用时采用经济价值等其他关系，并核实际价格代表性；知道物理机理不等于有可用分配关系。完整LCI应用及固定分支由PCR制定。  §9.3.6印刷73–74页/图9.6/框9.3及尾注11印刷77页支持再生成分分配与实际收集接口；本PCR固定该法及明确供方/接收方组件归属。 |
| ghg-chp-2006 | official_guidance | GHG Protocol Allocation of GHG Emissions from a Combined Heat and Power (CHP) Plant (2006), Appendix II printed13–14; https://ghgprotocol.org/sites/default/files/2023-03/CHP_guidance_v1.0.pdf | 工艺热实际有用交付能量含量分配的替代方法依据；须计返回焓和全部有用产出，不引入默认效率。本PCR固定该已有独立能源池方法，完整对应LCI向量应用为自编政策。 |
| fhwa-hcas | official_guidance | https://www.fhwa.dot.gov/policy/hcas/final/execsum.cfm | FHWA1997联邦道路成本分配研究执行摘要，2000年项目成本分配节。成本责任资料支持容量/荷载/病害区分，不是直接环境LCI分配标准；candidate PCR应用明确声明。 |
| fhwa-tmg-2022 | official_guidance | https://www.fhwa.dot.gov/policyinformation/tmguide/tmg_2022/appendix-f.cfm | FHWA交通监测指南2022附录F §§F.1–F.3：实际轴组/轴载计数、适用路面特定LEF、观察/预测交通及车道/方向匹配。不采用示例系数或通用轴载指数。 |
