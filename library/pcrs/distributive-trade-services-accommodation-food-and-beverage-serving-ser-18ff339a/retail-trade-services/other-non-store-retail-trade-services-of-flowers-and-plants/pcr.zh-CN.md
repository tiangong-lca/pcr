---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-flowers-and-plants
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的新鲜单头切花月季市场摊位零售

## 1. 范围与适用性

按scope_identity及全部系统边界规则共同适用；案例不是现场事实或默认值。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-flowers-and-plants |
| classification_refs | CPC 3.0 62412; narrower |
| covered_products | 无根的新鲜单头商业切花月季（蔷薇属栽培杂交品种），在临时市场摊位向最终使用者当面零售；实际品种、等级、茎长、成熟度、批次、栽培路线和产地保留为不同配置g。准入清水保水、手工重新剪茎/去叶；每支交付花茎是一物理单位，与成束支数无关。品牌仅追溯，不作准入条件。 |
| excluded_products | 有根/盆栽植物、多头喷花月季、混合花束、干燥/染色/保鲜花、花艺组装、转售批发、固定商店/互联网/邮购销售、消费者瓶插使用及处置不在范围。前景投加鲜花保鲜剂、熏蒸、染色或施用农药须先编制准确独立路线才适用；供应商发运前处理仍在实际货物来源中，不假定不存在。 |
| representative_product | 跨品种/供应商的单头切花类，按实际配置分层，不指定品牌。 |
| production_route | 完整栽培/采后来源至供应商发运→实际公路运输/保管→摊位整理/当面零售→合格交付及索赔结算。 |
| market_state | 活组织新鲜无根单头花茎；实际水分、成熟度、修剪及包装状态。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 一支验收新鲜单头切花月季的含货物负担市场摊位零售服务 |
| How much | 一支最终保留合格花茎权益，1 Item(s) |
| How well | 按实际品种/等级/茎长/成熟度/完好性及合同验收，不默认瓶插寿命。 |
| How long or cycle | 从生产到初次零售交付及实际适用索赔观察期关闭的一周期。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一支验收新鲜单头切花月季的含货物负担市场摊位零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 品种/批次/产地/栽培路线g；质量/成熟度/茎长；原件/权益/花束交易标识；原生B/D/A/来源边界；实际干湿保管/温湿光时长；责任和观测期；水/组织/包装状态；分配/去重；未知身份及数据。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_reference | retail_service | 物品数量 | Item(s) | 参考流数量固定1 Item(s)，Q按c_reference独立确定，所有其他原生量不固定为Q。 |
| m_native | all inventory rows |  |  | 1000 kg=1 t；3600 s=1 h。量纲原生记录，kg/件数互换须实测匹配批次；不从默认密度或含水率换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整栽培及至供应商实际发运的切花原件来源，不是零负担收到鲜花。 |
| starting_condition_role | 含货物上游接口及实际零售前景关口 |
| product_classification_scope | CPC3.0 62412中较窄的新鲜单头切花月季市场摊位零售。 |
| recursive_input_rule | 内部退回/调拨携原向量，不递归加入同一最终零售服务。 |
| upstream_dataset_requirement | 每个实际配置、状态、关口的完整资源来源，独立B/D和哈希；依source_contract去重。 |
| disclosure | 披露商品含入、实际渠道/关口/保管/合同、来源边界及未知；不声称现场已合规。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_identity | retail | 无根的新鲜单头商业切花月季（蔷薇属栽培杂交品种），在临时市场摊位向最终使用者当面零售；实际品种、等级、茎长、成熟度、批次、栽培路线和产地保留为不同配置g。准入清水保水、手工重新剪茎/去叶；每支交付花茎是一物理单位，与成束支数无关。品牌仅追溯，不作准入条件。 排除：有根/盆栽植物、多头喷花月季、混合花束、干燥/染色/保鲜花、花艺组装、转售批发、固定商店/互联网/邮购销售、消费者瓶插使用及处置不在范围。前景投加鲜花保鲜剂、熏蒸、染色或施用农药须先编制准确独立路线才适用；供应商发运前处理仍在实际货物来源中，不假定不存在。 记录实际供应商发运、零售保管、市场、销售/退回关口、责任者及完整报告期间。这是CPC3.0 62412的较窄产品类，不是整叶等价。参考为1 Item(s)的一支验收新鲜单头切花月季的含货物负担市场摊位零售服务，链接retail_service。单头新鲜无根花茎界定一花头花茎交付功能及活组织保水/呼吸路线；多头花序和有根植物需要不同计数功能及养护流。固定茎长、等级、颜色、包装支数或品种均非准入限制，而是实际配置及合同参数。不同g不得视为相同；披露实际混合组成。 | un-cpc; un-channel |
| gates | retail | 含货物负担边界在goods内纳入繁殖材料、栽培设施、灌溉/施肥/植保、采收、分级、供应商处理、冷却及至实际供应商发运的原包装；其后纳入全部归属的入库/逆向/补送公路货运、保管/冷藏、摊位运行、整理、清洁、支付和废物处理，至合格交付及实际零售索赔解决。上游从资源开采完整覆盖，不以零负担收货开始。单独披露普通家庭出行、交付后瓶插使用/处置及员工普通通勤的排除。不得假定鲜花默认保鲜天数。采集前按带日期合同固定实际质量/验收规格及任何承诺持续时间。 |  |
| source_contract | retail | 每个完整货物或有界服务实例保留实际对象/状态/提供方、组件及时间关口、原始原生资源向量B、独立来源分母D、模型/版本/哈希、全部组件覆盖和归属。完整未分配每活动来源用f=B/D与归属活动A/Q相乘一次；共享服务改按c_native求等价已分配f=X_target/A_target，不能并用两条分配路径。服务必须是一项实际可计量的交付功能，不能是费用或不明集合。自有过程须具等价可检查来源。相加前剔除其他来源已含的能源/资本/维护/运输/清洁/废物。完整来源缺失即数据不完整，不能填零。每项材料/来源含实际组成、生产及处置归属；不能把边界决定留给后续。 |  |
| laboratory_gate | retail | 每项必需水分/组成/气体通量或其他实验分析，均有实际服务方、方法、仪器、样品组及唯一标识的有界测量运行，起止为制样至测量及清理。一Item(s)是此已定义运行，不是未定义小时或无关分析的混合篮子。不同方法、样品负载、时长和资源分别保留来源实例。完整来源包括实验人员、仪器和资本/维护、校准/空白/失败运行资源、电力/水/气体/试剂/耗材、送样以及准确实验残余的搬运和处理。自有实验采用相同有据来源及归属。原商品试样只继承货物向量一次，不在实验来源再购买；唯一试样ID关联取样/移出/退回及本征实物账，破坏性试样不得进入合格Q。实际切碎、干燥或化学改变的残余在实验来源中按准确身份、数量及接收阶段核算，不塞入完整商品废物卡。残余实际返回商户时，须先增准确状态交换，并把对应处理责任从实验来源移出才能完成。商户作业/电力、运输及废物来源排除相同实验组件；goods已含的上游供应者试验不得再计。方法/来源/资源/去向未知仍属不完整。 破坏性或试剂制样仅限唯一标识的已移出试样，不允许据此处理保留待售产品。已归专门生物交换卡的实际试样生理交换须从实验来源排除，试验暴露仅计入责任组一次。试剂、仪器燃烧及化学改变试样的排放仍归实验过程来源，与完整商品生理通量区分。 |  |
| operations | retail | 逐批记录清水保水、实际温度/光照/湿度/时间、供应商处理及残留状态、重新剪茎及去叶/花瓣。这些是过程描述，不是普遍最佳条件或法规建议。冷藏、发运、保管的干/湿状态均须实际关口证据；上游干运不能证明零售保水用水为零。供应商化学残留随货物进入组织、保水废水或后续处理，按实测去向追踪；不得仅因零售未投药而删去。未知化学品、污染物流或新观察气体须先补准确卡/协议才可完成。 | ucd-rose; umass-flowers; usda-dry |
| ownership | retail | 冷藏来源拥有声明库位的制冷电力、制冷剂充注/泄漏、制冷设备、维护及冷库清洁/废物；不得再加到摊位电力。货运拥有声明路线的实际动力、制冷、车辆、基础设施份额、维护及空驶。摊位占用来源拥有实际帐篷/桌子/场地结构及维护/寿命终结，不含购电、花桶资产、清洁及人工工作设备。花桶资产服务仅拥有聚丙烯桶制造/修理/寿命终结；清洁服务拥有实测桶/工具清洗、实际清洁/消毒剂、水/热、清洁电力及废液处理。保水及花卉废水不归清洁。人工工作拥有专用工具/电子设备制造及使用，但剔除上文已归属组件；薪金及人体代谢排放不能替代资源。用唯一组件/资产/时间段归属矩阵对齐所有拥有者及纳入/排除组件。时间或空间共处本身不能删除独立资源组件：冷藏制冷与独立拥有的摊位/场地结构可同时计入；只剔除冷藏来源中已含的准确结构/设备组件。 |  |
| packing | retail | 准入新增包装为无涂层牛皮纸和天然橡胶绑扎圈，分别称净kg，来源包含实际添加剂。原供应包装仍归goods。实际废弃无涂层牛皮纸、LDPE套袋、瓦楞纸板和天然橡胶圈分别设载体/处理。其他材料/复合包装须加准确卡，不能近似替代。仍附着成员留在完整父载体毛质量中；分离时才产生子质量。复用不重复制造，但实际清洁/运输仍计入。未使用期末库存保留原向量。 |  |
| bio_flux | retail | 活切花组织仍交换气体/水。分别测光期和暗期，用同批代表样的配对试验箱/空白试验匹配实际温度、湿度、光照及保管时长。每个实测区间定义有符号排出J=integral(F_out*C_out-F_in*C_in)dt+DeltaS，F为匹配条件下气体体积流量、C为物种质量浓度、S为实测试验箱气相存储物种质量；先统一进出口基准温压及干湿气基准。按同符号约定扣匹配空白，并检查管路泄漏。J为正归排出，J为负归摄入=-J。正负区间分开，不跨反向时段净掉；这是区间可观测的组织/环境净交换，不捏造同时发生的细胞总通量。适用方向为：空气氧及二氧化碳摄入、氧及生物源二氧化碳排出、水蒸气摄入/排出、生物源乙烯排出。换算前确定质量/摩尔和干/湿气浓度基准、实测温压及仪表校准；不假定呼吸/蒸腾率或固定光合比例。按实际批次花茎小时匹配试验并传播不确定性；试验/样品资源归本池一次。组织/水质量或碳平衡仅交叉核对，不能替代气体测量。其他实际挥发物/颗粒或介质须增具体卡。低于检出限是有记录的删失结果，不是已证零。 | ucd-rose; umass-flowers |
| waste_gate | retail | 月季组织残余含实际废弃花/茎/叶及实际附着液体和化学残留状态；整支拒收计数与kg残余分开。切花保水废水为清水保水后实测排出的液体，含实际悬浮组织和溶解组分，收集送处理；不是向环境排水基本流。实际移除固体分开一次，不重复加其成分质量。废物输出仅作移交/对账交换，不再加一份处理负担；处理输入拥有各实际阶段验收kg。拒收/重新发运及部分处理保留继承向量和阶段历史。须实际排水/接收处理合同及化学分析；直接环境排放先加准确接收介质物种卡。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 市场摊位切花零售 | required | 符合scope_identity | foreground | retail_service |

### 过程：市场摊位切花零售 (`retail`)

#### 输入

##### 产品流

###### 供应商发运关口的新鲜单头切花月季花茎 (`goods`)

一个实际g原花茎，含完整上游生产及随供包装；c_goods确定计数及继承来源向量。

- 选定流: 供应商发运关口的新鲜单头切花月季花茎
- 流属性/单位: 件数 / Item(s)
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

###### 切花月季冷藏公路货运服务 (`freight`)

一个实际公路承运人/车辆/路线/冷藏配置；按ownership及c_transport含全部车辆及冷藏资源，不用费用。实际非冷藏路段改用ambient_freight，路段/车辆资源归属互不重叠。

- 选定流: 切花月季冷藏公路货运服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_transport`

###### 切花月季非冷藏公路货运服务 (`ambient_freight`)

一项实际无主动温控的公路承运人/车辆/路线，以设备及行程日志证明。完整车辆/运行/空驶/维护/基础设施来源剔除freight拥有的冷藏路段。

- 选定流: 切花月季非冷藏公路货运服务
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_ambient_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_transport`

###### 切花月季冷藏保管服务 (`cold_storage`)

实际占用/预留温控库位体积乘时间，含完整制冷来源；不得重复摊位占用已含的同一资产/组件；制冷与独立拥有的摊位地面/结构资源可以在同一时段共存。

- 选定流: 切花月季冷藏保管服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_cold_storage/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 临时市场摊位占用服务 (`stall`)

实际占用/预留地面面积乘时间，具准确帐篷/桌子/场地资产来源；排除见ownership。

- 选定流: 临时市场摊位占用服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 可复用聚丙烯花桶资产服务 (`bucket`)

容量份额花桶小时，具准确资产来源；不含清洁/保水用水，不每周期计新桶制造。

- 选定流: 可复用聚丙烯花桶资产服务
- 流属性/单位: 时间 / h
- 数量规则: A_bucket/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 花卉处理设备表面清洗消毒服务 (`cleaning`)

一项指定桶或工具表面实际完整清洗消毒周期范围，分别实例化；来源含已识别化学品、水、能源及废液处理，不重复保水用水。

- 选定流: 花卉处理设备表面清洗消毒服务
- 流属性/单位: 面积 / m2
- 数量规则: A_cleaning/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 切花月季零售处理工作服务 (`manual_work`)

检查、修剪、包装、销售/支持/退回的实际有效人员小时及所拥有专用工具/设备资源；排除已归其他拥有者组件。

- 选定流: 切花月季零售处理工作服务
- 流属性/单位: 时间 / h
- 数量规则: A_manual_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 零售电子支付处理服务 (`payment`)

一个有证据且固定类型的处理事件（授权/扣款/退款等），各型分别来源；计实际事件含失败，不计花茎。须完整计算/网络/存储/提供方来源。

- 选定流: 零售电子支付处理服务
- 流属性/单位: 件数 / Item(s)
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 市场摊位用电器供电 (`electricity`)

全部已纳服务来源之外实测摊位照明/设备供电；来源匹配电压/电网/期间。

- 选定流: 市场摊位用电器供电
- 流属性/单位: 能量 / kWh
- 数量规则: A_electricity/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 切花月季保水用饮用水 (`water`)

实际供入保水容器的补水，含上游供水；密度、库存、吸水及处置按c_water。

- 选定流: 切花月季保水用饮用水
- 流属性/单位: 质量 / kg
- 数量规则: A_water/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_water`

###### 无涂层牛皮包装纸 (`kraft`)

实际首次消耗或因果废弃的新材料kg；须完整组成/来源及原包装与新增历史。

- 选定流: 无涂层牛皮包装纸
- 流属性/单位: 质量 / kg
- 数量规则: A_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`

###### 天然橡胶绑扎圈 (`rubber`)

实际首次消耗或因果废弃的新材料kg；须完整组成/来源及原包装与新增历史。

- 选定流: 天然橡胶绑扎圈
- 流属性/单位: 质量 / kg
- 数量规则: A_rubber/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_packing`

###### 切花月季植物组织残余处理服务 (`treat_rose_tissue`)

准确载体及实际接收者/阶段验收湿kg；完整处理来源计一次，剔除单独拥有货运。不假定去向比例。

- 选定流: 切花月季植物组织残余处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_rose_tissue/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 使用后的切花月季保水废水处理服务 (`treat_holding_wastewater`)

准确载体及实际接收者/阶段验收湿kg；完整处理来源计一次，剔除单独拥有货运。不假定去向比例。

- 选定流: 使用后的切花月季保水废水处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_holding_wastewater/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无涂层牛皮包装纸处理服务 (`treat_kraft_waste`)

准确载体及实际接收者/阶段验收湿kg；完整处理来源计一次，剔除单独拥有货运。不假定去向比例。

- 选定流: 废弃无涂层牛皮包装纸处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_kraft_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE鲜花套袋处理服务 (`treat_ldpe_waste`)

准确载体及实际接收者/阶段验收湿kg；完整处理来源计一次，剔除单独拥有货运。不假定去向比例。

- 选定流: 废弃LDPE鲜花套袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_ldpe_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃瓦楞纸板鲜花箱处理服务 (`treat_board_waste`)

准确载体及实际接收者/阶段验收湿kg；完整处理来源计一次，剔除单独拥有货运。不假定去向比例。

- 选定流: 废弃瓦楞纸板鲜花箱处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_board_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃天然橡胶绑扎圈处理服务 (`treat_rubber_waste`)

准确载体及实际接收者/阶段验收湿kg；完整处理来源计一次，剔除单独拥有货运。不假定去向比例。

- 选定流: 废弃天然橡胶绑扎圈处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_rubber_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 切花月季样品实验室测量运行服务 (`laboratory`)

按laboratory_gate及c_laboratory的一次实际方法/仪器/试样负载/运行结果实例，包含完整实验资源及残余来源，不重复商品试样负担。

- 选定流: 切花月季样品实验室测量运行服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_laboratory/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_laboratory`

##### 废物流

##### 基本流

###### 从环境空气摄入的氧 (`oxygen_uptake`)

按bio_flux/c_bio测实际前景方向通量；环境资源输入和环境空气排放保持区别，不默认零。

- 选定流: 从环境空气摄入的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen_uptake/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 从环境空气摄入的二氧化碳 (`carbon_dioxide_uptake`)

按bio_flux/c_bio测实际前景方向通量；环境资源输入和环境空气排放保持区别，不默认零。

- 选定流: 从环境空气摄入的二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_carbon_dioxide_uptake/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 从环境空气摄入的水蒸气 (`vapour_uptake`)

按bio_flux/c_bio测实际前景方向通量；环境资源输入和环境空气排放保持区别，不默认零。

- 选定流: 从环境空气摄入的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_uptake/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

#### 输出

##### 产品流

###### 一支验收新鲜单头切花月季的含货物负担市场摊位零售服务 (`retail_service`)

按c_reference的一支最终保留合格花茎权益；实际库存与损耗独立计量，不固定为一。

- 选定流: 一支验收新鲜单头切花月季的含货物负担市场摊位零售服务
- 流属性/单位: 件数 / Item(s)
- 数量规则: 1 Item(s)
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 切花月季植物组织残余 (`rose_tissue`)

按声明状态实测新生完整载体kg，仅作移交对账；treat_rose_tissue拥有处理。含有物质质量不得重复叠加。

- 选定流: 切花月季植物组织残余
- 流属性/单位: 质量 / kg
- 数量规则: A_rose_tissue/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 使用后的切花月季保水废水 (`holding_wastewater`)

按声明状态实测新生完整载体kg，仅作移交对账；treat_holding_wastewater拥有处理。含有物质质量不得重复叠加。

- 选定流: 使用后的切花月季保水废水
- 流属性/单位: 质量 / kg
- 数量规则: A_holding_wastewater/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无涂层牛皮包装纸 (`kraft_waste`)

按声明状态实测新生完整载体kg，仅作移交对账；treat_kraft_waste拥有处理。含有物质质量不得重复叠加。

- 选定流: 废弃无涂层牛皮包装纸
- 流属性/单位: 质量 / kg
- 数量规则: A_kraft_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE鲜花套袋 (`ldpe_waste`)

按声明状态实测新生完整载体kg，仅作移交对账；treat_ldpe_waste拥有处理。含有物质质量不得重复叠加。

- 选定流: 废弃LDPE鲜花套袋
- 流属性/单位: 质量 / kg
- 数量规则: A_ldpe_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃瓦楞纸板鲜花箱 (`board_waste`)

按声明状态实测新生完整载体kg，仅作移交对账；treat_board_waste拥有处理。含有物质质量不得重复叠加。

- 选定流: 废弃瓦楞纸板鲜花箱
- 流属性/单位: 质量 / kg
- 数量规则: A_board_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃天然橡胶绑扎圈 (`rubber_waste`)

按声明状态实测新生完整载体kg，仅作移交对账；treat_rubber_waste拥有处理。含有物质质量不得重复叠加。

- 选定流: 废弃天然橡胶绑扎圈
- 流属性/单位: 质量 / kg
- 数量规则: A_rubber_waste/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

##### 基本流

###### 排放至环境空气的氧 (`oxygen_release`)

按bio_flux/c_bio测实际前景方向通量；环境资源输入和环境空气排放保持区别，不默认零。

- 选定流: 排放至环境空气的氧
- 流属性/单位: 质量 / kg
- 数量规则: A_oxygen_release/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 排放至环境空气的生物源二氧化碳 (`biogenic_co2`)

按bio_flux/c_bio测实际前景方向通量；环境资源输入和环境空气排放保持区别，不默认零。

- 选定流: 排放至环境空气的生物源二氧化碳
- 流属性/单位: 质量 / kg
- 数量规则: A_biogenic_co2/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 排放至环境空气的水蒸气 (`vapour_release`)

按bio_flux/c_bio测实际前景方向通量；环境资源输入和环境空气排放保持区别，不默认零。

- 选定流: 排放至环境空气的水蒸气
- 流属性/单位: 质量 / kg
- 数量规则: A_vapour_release/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

###### 排放至环境空气的生物源乙烯 (`ethylene`)

按bio_flux/c_bio测实际前景方向通量；环境资源输入和环境空气排放保持区别，不默认零。

- 选定流: 排放至环境空气的生物源乙烯
- 流属性/单位: 质量 / kg
- 数量规则: A_ethylene/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_bio`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_drivers | retail | 直接计量后于采集前固定共享因子。冷藏按占用/预留库位m3*h，摊位结构按实际占用/预留地面m2*h；花桶资产按实际预留可用容积分数乘小时覆盖全部用户；人工资源按实际有效人员小时；清洁按有记录周期实际处理的设备湿润表面m2，设备/配置/消毒路线分别记录。电力先设备分表kWh，余量按实测功率乘时间份额分，不默认额定功率。支付处理区分交易类型和实际事件数（含失败/退款/冲回），不同于最终花茎数。资本向量除以有依据的实际资产全寿命交付容量；未来寿命未知时保留维护的寿命估计及不确定性，不捏造寿命或每用一次计整套制造。实际故障、闲置/预留容量、修理及处置在拥有者中计一次。货物栽培来源先直接归属各作物/过程。温室/地块设施以及维持气候/维护的余量资源，按所有作物受益者实测占用/预留栽培面积乘时间分配。实际对生物量形成负责的共享投入及合并采收处理余量，仅在有资源至生物量因果记录时按实测产出干生物量份额分配。不得给这些物质形成余量选面积时间，也不得给维持空间资源选干生物量。生物量份额仅用于已证明的资源形成组件及可比产出功能，绝非通用月季／副产品分割法。缺失但可取得的物理证据阻止该实例完成；固有非物理可分的异功能不可分共产品池则执行下文固定经济规则，不改变已有证据的维持空间分配。仅有记录的有用共产品进入产品分配分母；废弃组织/残余保留因果作物负担及实际处理。未售/失败花茎保留因果操作，不把其质量当合格销售分配或虚构避免负担的废物抵扣。 每次剩余分配前记录完整组件／期间受益者集合、直接覆盖作业／容量区间及配对剩余驱动 w_remaining。已完全覆盖的受益者组件同时移出剩余资源及匹配需求；部分直接受益者仅保留尚未表示的组件／作业范围。已直计作业若仍使用共享基础／资本，则保留该独立剩余驱动。公式中的 sum_all w 与 w_target 仅指这些剩余驱动，不是全部原始事件或已完全直计需求。完整目标向量 X 须与全部受益者及负责未用／失败容量核清；不得把全提供方 B/D 平均值当目标来源。支付按实际可直接归属组件记录及实测全部用户物理作业、预留容量时间、设备寿命及空间／冷却使用，组装目标终端／远程／硬件／能源／人员／设施向量，再独立保留目标分类型事件 A。仅 f_target=X_target/A_target 可用于同一目标活动；事件数不能替代不同负载的物理分配。物理范围或遥测未解析仍为不完整。 这些是参考 GHG Product 第9章制定的固定候选 PCR 分配政策；所引标准不验证实际来源模型。每个共同分离关口先细分并直归因果操作。物理模型仅在有独立审查的来源特定资源／产出关系、完整同关口数量／状态、全部受益者、公式、有效日期及来源版本时准入，并对每项产出和购买者一致固定；仅有干质量不证明因果。不可分且功能不同的共产品池若固有无法建立或使用该物理依据，则对整个剩余共同池而非挑选产出执行经济分配：alpha_j=q_j*p5_j/sum_all(q*p5)，X_j=direct_j+R*alpha_j。q_j 为共同关口独立实测合格产量；p5_j 为有记录的共同五年平均净出关口单位价值，保留期间／币种／价格基准，仅有后续市场价时扣除后续成本。全部有用共产品须纳入，仅按相同基本功能分组；处置费、废物或假想避免产品不作正分母价值。实际数量、可取得物理记录、价格缺失或分母非正仍为实例缺数，不触发改用经济法。来源准入前记录物理不可用证据及独立审查者／决策，不允许来源事后选择有利方法。同一契约／版本适用于全部产出向量、原库存及后续修正；干质量／经济敏感性单报，绝不改变固定基准。 实际全部有用产量 q_j 非负，已核实同关口价值非负；真实零价有用产出及其库存仍明确保留在登记中，采用实际零份额。负价处置保留废物／处理分类及责任，绝非有用产出信用／负分母；未决负值须分类／估值证据。R=0 时保留直接向量不计算分数；正 R 时既有非正／缺失分母门保留共同池绝对责任及分配不完整。不编造价格／等份，不删零价身份。 | fao-leap-feed-2016; ghg-product-allocation |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原始可追溯记录 | original_stem_id; entitlement_id; bunch_transaction_id; g; supplier; grower; cultivation_route; source_B_D_model_hash; count; wet_dry_mass; original_packing; dispatch_receipt_sale_return_times; quality; defects; claim_clocks; stock_status; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate; economic_output_quantity_nonnegative; useful_zero_price_register; negative_value_classification; economic_total_gate_value; zero_residual_no_division | 供应商发运、收货、整理、销售及每次退回/处置逐批计数；保留原件与权益连接和校准毛/皮组织样品。供应商一手来源覆盖完整栽培/处理/包装及实际共产品；核对原始B/D与覆盖。检查者记录带日期品种/等级/成熟度/长度/缺陷验收及实际合同。每天及池关闭时按c_reference/c_goods/c_stock对计数及向量账。 供应／来源责任者及独立审查者在首次来源使用前及每次配置／版本改变时核固定阶段分配契约及原 q／DE／价格／物理准入记录，核清全部产出份额及来源向量修正。 | Item(s); kg; h | 每事件/每班及配置变化，匹配试验覆盖所有条件 | 声明池完整期间及相关原件历史 | 全部实际供应/运输/保管/摊位/处理责任者 | per reference flow | 放行/计数表、发票、校准、原始清单及边界图、退回/索赔账 |
| cp_transport | retail | freight; ambient_freight | 原始可追溯记录 | segment_id; tour_id; first_departure; final_depot_return; vehicle; carrier; cooling_configuration; cooling_occurrence_evidence; original_ids; loaded_water_kg; packaging_kg; gross_tare_kg; measured_km; empty_km; capacity_m3; all_beneficiaries; resource_B_D; source_hash; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | 每次装载状态变化用校准秤称重；关联所有入库/逆向/空驶的实际路线/GPS、装载及制冷日志。按实物路段求c_transport。核对燃料/电力/制冷/资本/维护来源覆盖及全部受益者容量分配，匹配来源关口而非发票费用。 | kg; km; tkm; h; m3 | 每事件/每班及配置变化，匹配试验覆盖所有条件 | 声明池完整期间及相关原件历史 | 全部实际供应/运输/保管/摊位/处理责任者 | per reference flow | 秤校准、GPS/发运日志、承运组件清单、来源哈希及边界对账 |
| cp_services | retail | cold_storage; stall; bucket; cleaning; manual_work; payment; electricity | 原始可追溯记录 | owner; function; asset; component; actual_contract; configuration; gate; period; raw_B_D; source_hash; all_beneficiaries; direct_meter; floor_area; occupied_volume; reserved_intervals; usable_bucket_volume; cleaned_surface; cleaning_cycle; person_seconds; payment_type_count; kWh; lifetime_capacity; uncertainty; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | 每实际场址/资产/提供方/功能每班或每事件计量。测地面/设备尺寸、占用/预留区间及全部用户；清洁只计验收完整周期及实际表面积。记人员任务起止和支付类型/事件标识。分表电力并对账单，不重复服务内kWh。获取提供方或自有组件清单含资本/维护、来源关口及适用准确化学组成。按a_drivers/c_native求原生量，每实际配置分开。记录有据全寿命容量或维护的预测/不确定性；方法/来源缺失阻止完成。 | m3*h; m2*h; h; m2; Item(s); kWh | 每事件/每班及配置变化，匹配试验覆盖所有条件 | 声明池完整期间及相关原件历史 | 全部实际供应/运输/保管/摊位/处理责任者 | per reference flow | 仪表/校准、时间日志、图纸、合同、化学/SDS、来源清单、归属矩阵及寿命记录 |
| cp_water | retail | water; holding_wastewater | 原始可追溯记录 | bucket_id; lot_id; makeup_kg; stock_kg; spill_kg; drained_kg; uptake; sample_kg; T; density; composition; quality; timestamps | 每次加水/换水及班末用校准秤称实际保水及液体库存；仅有实际密度证据才用体积表。配对组织/空白容器测量解析c_water及实测化学残留转移；保留实排废水样组成和接收验收。显式跟踪溢洒及去向；直接环境释放须补介质清单。 | kg; K; kg/m3; h | 每事件/每班及配置变化，匹配试验覆盖所有条件 | 声明池完整期间及相关原件历史 | 全部实际供应/运输/保管/摊位/处理责任者 | per reference flow | 水秤/水表校准、样品结果、桶平衡、匹配空白及排水收据 |
| cp_packing | retail | kraft; rubber | 原始可追溯记录 | member_id; material; composition; source_B_D_hash; opening; receipts; first_consumed; causal_discard; reuse; closing; mass_kg; attachment_state | 拆包/包装时称各净材料，识别原供/新/复用状态、完整结构及实际附着。保持逐材料库存平衡；仅首次消耗或因果废弃新成员拥有制造。供应商记录完整材料原生来源及添加剂。 | kg | 每事件/每班及配置变化，匹配试验覆盖所有条件 | 声明池完整期间及相关原件历史 | 全部实际供应/运输/保管/摊位/处理责任者 | per reference flow | 材料账、供应商组成/来源、校准称重及附着照片 |
| cp_waste | retail | all waste and treatment rows | 原始可追溯记录 | carrier_id; origin; parent_child; composition; wet_kg; dry_basis; source_vector; generation; receipt_stage; accepted_rejected_kg; receiver; route; source_B_D_hash; remaining_stock; transports | 发生、分离、收集及每实际处理阶段称准确完整载体，采样实际污染及水分，配对调拨/验收记录。无重叠对载体及成分质量；原制造与新增阶段负担分开。接收者记录准确工艺、资源/排放覆盖及实际残余去向，不假定填埋/回收份额。去向未知即不完整。 | kg | 每事件/每班及配置变化，匹配试验覆盖所有条件 | 声明池完整期间及相关原件历史 | 全部实际供应/运输/保管/摊位/处理责任者 | per reference flow | 废物移交/称重/接收记录、化学分析、实际路线清单及阶段平衡 |
| cp_bio | retail | oxygen_uptake; carbon_dioxide_uptake; oxygen_release; biogenic_co2; vapour_uptake; vapour_release; ethylene | 原始可追溯记录 | g; stem_count; stem_hours; light_dark; T; P; RH; chamber_volume; inlet_outlet_concentration; flow; gas_storage; blank; leakage; dry_wet_gas_basis; species; calibration; detection_limit; tissue_carbon_water; open_blank_geometry; free_water_surface_m2; water_level; bucket_hours; blank_start_end_kg; additions_samples_spills_condensation; method; sampling_resources | 首次用批次/条件来源及品种/路线/气候改变时，由受训实验人员按bio_flux对全部实际保管时段运行匹配方向试验。连续记录校准流量/浓度、空白及储存修正；分别测组织和敞口容器蒸发。验证代表性采样及花茎小时外推到全部批次，保留原始曲线、仪表型号和不确定性，不假定零或生理数值默认。 | kg; h; K; Pa; instrument-native concentration | 每事件/每班及配置变化，匹配试验覆盖所有条件 | 声明池完整期间及相关原件历史 | 全部实际供应/运输/保管/摊位/处理责任者 | per reference flow | 匹配试验箱/空白记录、校准/检出限、完整气候日志及不确定性预算 |
| cp_laboratory | retail | laboratory | 有界实验运行资源及试样台账 | run_id; parent_run_id; provider; method_id; instrument_id; specimen_ids; sample_origin_g; actual_load; preparation_start; measurement_start_end; cleanup_end; failed_blank_repeat; instrument_reserved_h; staff_active_h; lab_area_m2_h; all_beneficiaries; kWh; water_kg; exact_gases_reagents_consumables; source_B_D_hash; capital_lifetime; residue_identity_mass_receiver_stage; component_owner; uncertainty; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | 实验责任者记录每个实际方法运行、试样移交、校准/空白/重测和失败结果。直接计量能源/材料及校准时间，按laboratory_gate/c_laboratory保留完整全受益者仪器/人员/空间池、来源清单及实际残余接收记录。试样历史与goods及实物库存对清，排除重复商户资源。签署来源归属并记录方法校准、不确定性及未解决身份。 | Item(s); h; m2*h; kg; kWh | 每次运行及试样移动；每次来源/方法变更 | 全部责任组关联试验，含失败及支持运行 | 实际实验室、送样及残余接收者 | per reference flow | 运行日志、表计/校准记录、实际合同、完整资源及去向对账 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_reference | retail_service | 封闭报告池Q=sum_e v_e；一项最终保留合格花茎权益才v_e=1，已证最终取消/拒收才为0。替换花茎仅履行原权益一次。退款本身不能证明实物损失。未决权益不赋v_e，使最终Q不能确定。花束/交易标识关联真实花茎权益；不得每茎虚构合同或同时计花束和花茎。结算前固定实际合同观察期、起算事件/时区及已知索赔；迟到事件作版本修正。每参考流结果须Q>0。 | stem_entitlements; actual_claims; cp_goods | Q |  |
| c_goods | goods | 逐原花茎跟踪生产向量W=B/D；来源为完整供应商来源，D是该g独立计数的发运花茎分母。W只归最终保留权益或因果负责的失败池一次；可恢复退回/预留原件在库存携带W。即使最终替换品不同，也记录废弃/损失前件。A_goods是归属原件计数，不是Q也不是收货数；各g独立用准确来源。重新剪茎不产生新原件。上游吸收及生物碳库存留在实际来源，不再次抵扣。 每个实际上游 g／共同门／来源期间先保留阶段本征投入／中间品／产出数量、兼容含水／状态、失败／返工资源及原始 ID 期初、期末成品和在制品库存向量。规定阶段／共产品分配后，将 B_available_g=B_open_g+B_current_g 核清为互斥的实际发运商品、期末成品、WIP 及其他转出向量：B_dispatch_g=B_available_g-B_close_g-B_WIP_g-B_other_transfer_g。各向量采用相同实际责任／组件边界及原始版本；不得由最终零售 Q 或当前湿组织质量估计缺失库存向量。D_dispatch_g 为同一批原始批次独立实测实际发运月季花茎计数。此处仅在 D_dispatch_g>0 时用 f_g=B_dispatch_g/D_dispatch_g，不能将整个生产期间向量除以较小发运量。全部因果归属失败／拒收／布置资源留在已承诺生产活动及其实际合格产出／库存；全部合格产出为零的活动保留绝对量，不转给事后挑选成功批。发运／库存／来源版本修正追溯每个原受益者。 原 W=B/D 式中 B 指 B_dispatch_g，D 指 D_dispatch_g；花茎计数来源不得由目录质量换算。 | original_stem_id; B; D; cp_goods; stage_native_inputs_outputs; stage_moisture_state; precommitted_campaign; B_open_g; B_current_g; B_close_g; B_WIP_g; B_other_transfer_g; B_dispatch_g; D_dispatch_g; original_stock_dispatch_IDs; stock_source_version_corrections; stage_common_gate; all_output_function_and_use; physical_causal_relation; physical_inapplicability_evidence; fixed_allocation_formula; measured_q_moisture_DE; p5_net_exgate_prices; price_period_currency_basis; all_output_denominator; allocation_reviewer_decision; allocation_valid_from_to; allocation_source_version; sensitivity_separate | A_goods |  |
| c_stock | all inventory rows | 分别保持花茎计数、各材料kg、液体kg及资源向量台账：期初+收货+调入+退回=毛客户交付+不可逆处置+调出+期末，气/水交换及实测过程损失进入相应质量账。毛客户交付含后来退回的先前交付；Q仍为独立最终保留权益计数。死亡/废弃原件计数与剪下组织质量分开。配对内部调拨仅在同池抵消，不能作为新生产。归属变化作冲回，不再收一份原件负担。称湿质量及匹配干样：w=(m_wet-m_dry)/m_wet，m_dry=m_wet*(1-w)；记录干燥方法/终点及样品不确定性。不得以目录均重把花茎数转kg。 | opening; receipts; transfers; returns; closing; cp_goods; cp_water; cp_waste | balanced_ledgers |  |
| c_native | all inventory rows | 每项资源k和实际来源/拥有者池保留直接计量T_target。从毛总量B扣除全部受益者互不重叠直接量得R，再按a_drivers求X_target=T_target+R*w_target/sum_j w_j。B已分配则不得再分。原生活动A_target独立实测。服务f_k=X_target,k/A_target，n=A_target/Q；n*f_k=X_target,k/Q。不得重复除D或Q，也不得再给已分物种因子乘组成。A=0但资源非零须有有效的因果闲置/预留拥有者；分配分母缺失/零阻止完成。材料取实际首次消耗或因果废弃kg，不用采购量；输出取实际发生量。 每项准确服务保留独立观测 A_target 及按 a_drivers 完整组装 X_target，不用提供方整体 B/D；f_target=X_target/A_target 乘 A_target/Q 只得到 X_target/Q 一次。保留组件特定直接／剩余驱动凭证及全部提供方核清；仅活动分母为正而目标覆盖不完整，仍不是完整来源。 | B; D; A_target; T_target; w_target; Q; cp_services; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; physical_payment_component_work_capacity_time; target_source_version; all_provider_closure | native_amounts_per_reference |  |
| c_transport | freight; ambient_freight | 冷藏路段A_freight=sum_s actual_carried_gross_kg_s*actual_segment_km_s/1000；非冷藏路段A_ambient_freight按同式仅汇总其独立实际路段。同一实物路段/资源准确归一张运输卡。包括实运花茎、水和包装，不含已去包装或假设标称质量。实测装载清单、路线/GPS及车日志追踪满载、空驶/逆向调位和制冷。共享行程资源在直接归属后按实测托盘/体积容量公里分；每空驶路段准确归一个从首次出库至最终回库的闭合tour_id。其资源按该车程所有实际服务受益货物的实测占用容量公里分母仅分一次，不能自由选择前一或后一行程。车程服务容量公里为零或未知时保留未分资源并阻止完整结果。空返不能自动零负担。前景仅准入公路路线；其他方式须增准确卡/方法。 | gross_kg; distance_km; cp_transport; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_freight; A_ambient_freight |  |
| c_water | water; holding_wastewater; vapour_uptake; vapour_release | A_water为校准的保水补水kg，含实际供给后溢洒/换水量。仅在有实际温度/组成密度证据时由实测体积换质量。桶内期初液+补水+组织释放液+独立实测桶内凝结水=期末液+收集废水+溢洒+组织吸收+蒸发；用匹配实际桶几何、自由水面/水位、暴露、温湿度、气流及区间的敞口空白桶区分桶蒸发与组织通量；覆盖参照容器可建立仪器/背景零点，但不能替代匹配敞口空白，并配对实际组织干湿样。水/花取样处置单独计。清洁服务内洗水不能进入保水补水。保留水随实际花茎或液体库存离开，不再作为第二水产品输出。 | makeup_kg; liquid_stock; tissue_water; cp_water; cp_bio | A_water; A_holding_wastewater |  |
| c_bio | oxygen_uptake; carbon_dioxide_uptake; oxygen_release; biogenic_co2; vapour_uptake; vapour_release; ethylene | 每个物种及方向A_species=sum_matched_intervals measured_directional_flux_kg_per_stem_h*actual_lot_stem_h，使用bio_flux匹配试验及背景/箱内储存修正。环境背景通量不是可售产品。干湿气或摩尔/质量换算不得重复。组织水汽排出A_tissue_release用扣除配对容器空白后的匹配组织独立方向花茎小时通量。独立测敞口桶水面蒸发：对水面、温度、湿度、气流及区间匹配的空白，称期初/期末液体并修正有记录的添加、取样、溢洒和凝结；E_blank为实测正向蒸发kg。E_bucket=sum(E_blank*actual_bucket_surface_m2*actual_bucket_hours/(blank_surface_m2*blank_hours))；只用匹配区间，不假定蒸发因子。仅当实际容器已独立隔离组织交换时，直接测得的匹配桶蒸发才可替代面积时间缩放。A_vapour_release=A_tissue_release+E_bucket，只加一次。桶凝结同样是独立实测向内项，只加一次至组织水汽摄入。不得按花茎小时放大桶通量，也不得把同一空白再次留在组织通量内。剔除清洁/冷藏来源已含排放。净碳/组织损失不得全部归CO2或乙烯。 | directional_flux; stem_hours; cp_bio | A_species |  |
| c_laboratory | laboratory | 每个准确运行实例p，A_laboratory,p计已执行且声明方法/负载/结果类型的唯一运行。重复导出日志不增加运行。空白、校准或重测要么为独立追踪运行，要么已含在父运行来源，二者互斥并记录父关联。先逐运行直接计量资源。其余共享仪器/人员/设施资源分别按实际预留仪器小时、活跃人员小时和占用实验室m2*h在全部受益运行间分配；搭设、失败工作及闲置/待机资源保留在对应完整资源池。仪器资本/维护按全部用户完整寿命预留仪器小时分配。逐资源组件记录总量/剩余/已分配模式，仅从总池扣全部受益者直接量，并只乘一次规定驱动份额；已剩余或已分配量不再扣减/再分配。实际所得运行专属向量X_p形成f_p=X_p/A_laboratory,p，交换A_laboratory,p/Q乘f_p仅得到X_p/Q一次。完成唯一运行的A可以为1，但样品负载/时长/资源独立实测，不是默认资源系数。分母缺失/为零而资源已发生时不完整。 每项实验组件分别执行 a_drivers 资源与需求配对移除：已完全归属范围移出剩余池，部分直接运行仅保留未匹配作业／容量，已归属 X_p 不再共享分配。 | cp_laboratory; run_id; native_A; source_B_D; allocation_driver; Q; A_target; X_target; component_ID; direct_covered_scope; remaining_target_driver; remaining_all_beneficiary_driver; target_source_version; all_provider_closure | A_laboratory/Q; X_laboratory/Q |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 具体流均未绑定；参考计数属性/单位组仅经本地历史官方记录核实。逐实际实例取得官方直接响应和receipt并校验UUID/状态/哈希、名称中英、类型/物态/方向/属性/单位及环境介质；相近名称不能替代。未证身份不能称完整数据。 | 原始响应、receipt、哈希和对象匹配表 |
| q_complete | retail | 逐组件确认发生/未发生，覆盖完整期间、所有提供方及资源/排放/废物；未知不为零。原始数值、仪表误差、缺失区间、代表性及模型假设单独披露并传播不确定性；无依据插值/缺失排放阻止完成。 | 全期记录、校准、源边界矩阵、差异/不确定性表 |
| q_bilingual | retail | 中英文身份、公式、分母、方向、条件、例外及约束须一致；localized标记仅表示流名本地化，不是科学或正式翻译审批。 | 逐卡逐规则对照及投影读回 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_complete | retail | 仅当scope_identity至waste_gate、全部计算/分配/协议/质量规则均满足、Q已确定且为正、原始总量和各台账闭合至有依据测量容差、全部关键来源和身份已验证，才允许称前景数据完整。任何未知、孤立引用、单位不匹配或重复组件必须修正；候选方法及机械检查不替代这些条件。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 有条件的含货物负担零售背景输入 |
| allowed_use | 同产品类/实际配置、市场摊位路线、功能/状态/期间/边界匹配的应用 |
| excluded_use | 整叶等价、仅零售增量再加完整货物、其他渠道/花卉、未知身份完整数据 |
| required_metadata | 所有必需限定信息、原件/权益历史、原生来源、质量与边界、归属和版本 |
| required_quality_disclosure | 实际覆盖、校准、缺失/身份、代表性/不确定性和未审范围 |
| update_trigger | 品种/路线/供应/气候/包装/合同/来源/身份变化或迟到索赔 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc | official_guidance | UNSD CPC3.0 62412; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62412 | 分类叶范围；不证明实际交易。 |
| un-channel | official_guidance | UNSD CPC3.0 624; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位属于其他非店铺渠道；不扩大产品边界。 |
| ucd-rose | handbook | Michael S. Reid, October 2004, Roses; https://postharvest.ucdavis.edu/produce-facts-sheets/roses-spray-rose-sweetheart-rose | 杂交栽培月季的品种/成熟度、保管和包装差异；不采用默认温度、寿命、药剂或定量因子。 |
| umass-flowers | handbook | UMass Extension, Harvesting and Handling Cut Flowers; https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/fact-sheets/harvesting-handling-cut-flowers | 农贸市场路线、清洁保水、蒸腾/乙烯等定性采集需要；示例浓度/品牌/寿命不作为默认或合规值。 |
| usda-dry | literature | USDA ARS, Macnish et al.2009, Alternative postharvest handling strategy; https://www.ars.usda.gov/research/publications/publication/?seqNo115=232951 | 干处理玫瑰可再水化的案例反证，说明不能把湿保管强加给上游；不移植试验效果或数量。 |
| fao-leap-feed-2016 | handbook | FAO 2016，Environmental performance of animal feeds supply chains，第9.2及11.2.5节；https://www.fao.org/4/i6433e/i6433e.pdf | 饲料行业示例及五年经济窗口供本 PCR 政策参考；不是月季／苹果专属实证模型或强制规则。 |
| ghg-product-allocation | standard | GHG Protocol 2011 Product Life Cycle Accounting and Reporting Standard，第9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 细分／直归、已证物理关系优先及固有非物理时共同关口经济分配、全部产出一致；此处具体驱动和五年窗口为 PCR 政策，不是来源已验证的实际模型。 |
