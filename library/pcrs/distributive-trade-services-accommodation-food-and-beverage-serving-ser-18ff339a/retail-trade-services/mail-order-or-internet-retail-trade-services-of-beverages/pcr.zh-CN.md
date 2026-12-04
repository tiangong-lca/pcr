---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-beverages
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 原十二罐柠檬气泡水箱英国互联网到门增量零售

## 1. 范围与适用性

本候选方法覆盖原收缩膜完整十二罐非酒精无添加甜味剂柠檬风味碳酸天然泉水饮料原封金属罐箱，常温一次性私人家庭英国本土收货后公路到门增量网络零售，适用受支持的boundary_product及class_scope规则。品牌SKU、罐标称实测容量、碳酸泉水/柠檬提取物/天然香料/柠檬酸配方碳酸化原料来源、地区批次及罐箱膜包装全BOM定义g，不设DASH/330ml门槛。十二原封罐及未变原箱膜为一原箱服务，非十二罐服务；映射12独立罐ID及膜ID，缺失失败开封泄漏更换罐膜使完整箱不合格，不默认整箱F或十一罐新Q，保留原责任及真实未结事故资源。增量成功箱制造排除、失败W/I规则不变，不套其他PCR商品纳入。零卡与7千卡冲突依实标签配方，不作因子默认，不假定碳酸释放零；实际一次性订单条款必需，不默认订阅14或30天政策。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.mail-order-or-internet-retail-trade-services-of-beverages |
| classification_refs | CPC 3.0 62326; 饮料的邮购或互联网零售贸易服务; narrower |
| covered_products | 原收缩膜完整十二罐非酒精无添加甜味剂柠檬风味碳酸天然泉水饮料原封金属罐箱，常温一次性私人家庭英国本土收货后公路到门增量网络零售；实际同质g及私人住宅到门互联网邮购路线，不设字面品牌/型号门槛 |
| excluded_products | 其他配方酒精甜味剂风味箱数、开膜缺换失败罐泄漏补充试饮冷链押金复用；订阅企业批发自提；成功箱制造顾客使用 |
| representative_product | DASH柠檬气泡水；须实际标签/批次及冻结12罐330 ml箱SKU；目录仅为产品证据；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 网上订单及实际电子支付、常温仓拣选/包装、收货后英国本土公路到门配送、实际拒收/回运/退回及完整废物处理 |
| market_state | 新原封原始罐/整箱；零售不开启/分装/冷藏商品 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 为私人非营业最终消费者完成一箱确切原封箱的增量网上销售及到门履约 |
| How much | 一份最终有效唯一原始箱服务 |
| How well | 正确完好原封箱及实际适用条款/冲突解决、可追溯到门验收和最终状态 |
| How long or cycle | 不可变收货队列，覆盖全部原始已消耗容量、最终验收/退回/争议关闭及后续修订 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一箱柠檬风味碳酸泉水饮料原封箱的网上到门零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 确切SKU及实际批次/标签; 原封原始包装和市场; 原始队列及箱ID; 私人非营业目的; 实际卖方/供应方/来源版本; Internet渠道及到门地址; 实际条款及冲突解决; 最终验收/退回状态及Q; 增量W/I约定; 全部来源D及V和所有者分母; 实际测量及未解决身份 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一份最终服务为1 Item(s)；Q依cp_orders及boundary_reference独立计最终有效原始箱。 |
| same_reference | 所有清单行 |  |  | 各清单量均为每参考流；原始归属活动与环境来源采用确切卡单位、实际原生D及所述计算，仅除Q一次；不得将标称灌装量换算kg。 |
| physical_carrier | waste_case; waste_carton; waste_preparation | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 依cp_waste独立测实际当前同状态完整载体净kg；来源原始计数、发运D、退回/R和完全完成处理前U彼此独立。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 固定供应方发运及首次零售收货关口的原始完整密封箱、实际线上容量/订单及完整支持来源 |
| starting_condition_role | 增量零售服务；成功商品W/I排除，失败原始W/I恢复一次 |
| product_classification_scope | CPC62326/244内较窄的软饮料原封箱Internet到门服务；不等同整个leaf |
| recursive_input_rule | 继续转移/退回的原始箱保留原始W/I责任/来源谱系；不得为同原件递归购入第二份零售服务或制造两次 |
| upstream_dataset_requirement | 实际完整匹配W/运入/消耗品/服务来源V及独立原生D，含确切互斥阶段、关口和全部所有者证据 |
| disclosure | 实际来源/供应方/场址和原始条款、队列/Q修订、全部资源/资产时钟/分母、实物去向、排除、身份/计量/现场缺口及不确定性 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_product | foreground_system_boundary |采用任何实际品牌容量g的全新原完整十二罐无添加甜味剂非酒精柠檬风味碳酸天然泉水饮料箱，12封金属罐及未变完好原收缩膜，不设DASH/330ml标签门槛。核实际碳酸泉水、柠檬提取物、天然香料、柠檬酸配方及无添加甜味剂声明、碳酸制造放行、批次地区现行标签、实装量及完整罐膜原包BOM与供方原生来源；实配方标签解决案例零卡26kJ7kcal冲突，宣传标称营养非质量LCI限值。逐原箱映射12独立罐ID及膜ID，去膜缺失开封失败更换重包不等价，不默认整箱F/十一罐新Q，保留按固定责任的真实状态资源未结。额外发运箱独立包装非改商品包。保留增量边界、实际一次性非经营英国本土订单、收货后仅公路及全部设施资产运输废物原生量方法。排除其他原料风味酒精添加甜味剂箱数订阅自提企业批发开漏补充冷链押金复用。实际订单条款版本接受退货时钟结案强制，不默认目录订阅或天数窗口。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 准入配方由碳酸天然泉水、柠檬提取物、天然香料及柠檬酸组成，不添加糖或甜味剂；须自身实际配方版次、全部原料/来源身份和数量、制造放行及原始罐/膜BOM。DASH案例只证明该定性配方，不提供实际批次比例或质量/LCI默认值。未确认/不同配方在审查前不属准入类别。 | dash-lemon; un-cpc62326 |
| class_scope | 所有清单行 | 可复用类别：原收缩膜完整十二罐非酒精无添加甜味剂柠檬风味碳酸天然泉水饮料原封金属罐箱，常温一次性私人家庭英国本土收货后公路到门增量网络零售。品牌SKU、罐标称实测容量、碳酸泉水/柠檬提取物/天然香料/柠檬酸配方碳酸化原料来源、地区批次及罐箱膜包装全BOM定义g，不设DASH/330ml门槛。十二原封罐及未变原箱膜为一原箱服务，非十二罐服务；映射12独立罐ID及膜ID，缺失失败开封泄漏更换罐膜使完整箱不合格，不默认整箱F或十一罐新Q，保留原责任及真实未结事故资源。增量成功箱制造排除、失败W/I规则不变，不套其他PCR商品纳入。零卡与7千卡冲突依实标签配方，不作因子默认，不假定碳酸释放零；实际一次性订单条款必需，不默认订阅14或30天政策。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-cpc623; un-cpc62326; dash-lemon; dash-delivery; dash-terms |
| boundary_orders | foreground_system_boundary |零售商是网上卖方及其授权履约方、承运方和供应方；顾客是位于英国本土到门地址的私人非营业最终消费者。排除批发/营业购入（即使买方自用）、仅平台展示、订阅、自提和顾客取货。起点为实际提交订单或为本路线预留原始库存/服务容量，以首先消耗资源者为准；收单确认、实际合同接受和实物发运分别为独立有证据的事件。仅在dash-terms实际适用时，历史DASH案例采用发运时接受；其他卖方须提供自身经认证的合同接受事件和下单时条款。终点仅在可追溯的正确原封箱到门交付、消费者接受及适用取消/争议/退货义务关闭后形成。商品页默认30天订阅，须取得实际单次购买发票及variant；页面不是本非订阅路线的证明。冻结实际订单条款/版本，并通过权威订单证据解决配送页不退货与条款页从收货起14天取消及未开膜可退的冲突后，才可确认最终有效。广告配送天数不是实测时间或法律/QA限值。 评定结果前冻结实际适用订单条款/有效版次及合同接受事件。分别采集各实际取消/退回/退款触发点、时间戳、窗口和截止；DASH不退货/14天/未开膜冲突及默认订阅均为历史案例证据，不是所有卖方通用条件。无论标称期限是否届满，实际订单或权利冲突未解均阻断最终Q。 | un-cpc623; dash-delivery; dash-terms |
| boundary_reference | foreground_system_boundary | Q是不可变收货队列中独立计数的最终有效唯一原始箱服务数，不是毛订单、尝试、收入或发出包裹数。每个原始箱至多贡献一次当前有效验收。拒收、交付未解决、无实物移动的全额解除、实物退回、取消、不可追回丢失和内部转移在最终有效接受前均计零；仅财务调价/部分退款且交付仍有效不改变Q。换货消耗另一个原始箱；同一原始箱重复发运不形成第二个Q。晚到事件替换原始Q、状态、分子、去向及全部后代，保留早先失败资源和原始所有者/版本。Q=0时保留完整原始池且不得归一化。 | dash-terms |
| original_responsibility | foreground_system_boundary | 本方法是增量零售，排除成功商品制造和原始采购运入。每个原始箱按同一原始供应方发运/零售收货关口划入互斥状态：S有效交付、F不可逆报废/丢失、T继续转移、O在库未结/未解决；保留变更与全部原始来源所有者。仅F恢复一次W和I；S背景不纳入，T携不变原始W/I谱系传递且不给抵扣，O保持未解决。独立采集制造来源V_W及原生完整箱分母D_W，并采集目标归属前的完整采用来源范围B_W；W_target = V_W*B_W/D_W*F_W/N_W，其中N_W为同一来源范围全部原始箱的独立数量，F_W为匹配的F箱。F_original是实际计数，并非W。制造W止于原始供应方发运，含原始罐、饮料及整箱膜；运入I从该点起至原始零售收货止。W_target和I_target环境分子分开；不得把两者合计QA值复制到两张卡。后续再售、退回或重分类改变原始责任并替换全部旧记录，不得制造第二个原始箱。 |  |
| digital_scope | foreground_system_boundary | 电商仅在核实为完整托管租户小时来源时准入：零售商网站/店面、订单/库存应用、数据库/存储/备份、邮件/客户工单管理及实际托管资产、电力/HVAC、维护、计量和终端生命周期；排除广域网传输、支付网关及实物设施。D_ecommerce为同一确切配置/来源期间独立实测的已完成租户墙钟小时；B_ecommerce采用SKU归属前完整来源小时。目标驱动为实际向各原始SKU/队列所有者承诺的处理器容量预留小时，包括失败请求、取消订单、待机以及具名闲置/残余所有者，而非成功订单数。必须有资产/来源证据和原始时钟。网络服务覆盖零售商/供应方分界处实际字节，有同来源全部受益方字节的独立测量及完整网络资产、运行、维护、终端阶段；排除已由其他方负责的主机和终端组件。采实际缺口及重试；缺失流量不得置零。支付卡是分别的供应方原生操作类型；来源含每次实际执行、执行后失败尝试、事件计量和完整供应方生命周期阶段，排除商户主机/广域网以及仅属payment_preexecution的全部执行前容量。执行前取消/无事件资源不得按其他已完成事件稀释。不得由费用换算影响。 |  |
| facility_scope | foreground_system_boundary | 设施卡是一种真实完整的实际常温设施小时服务，不是可选择的支持向量。固定纳入范围：测绘的建筑外壳/固定装修；货架及工作区域；实际使用且独立采购的搬运、包装、称重、IT/路由器、安防/摄像和基准/计时资产；设施电力、水/污水及实际存在的HVAC/制冷剂/燃烧；实际清洁、维护/维修件及交通、校准/基准资源/样品/去向、员工卫生资源和管理。冻结组件/阶段ID及实际物料清单/状态，并有来源能源/计量证据；排除商品W/I、发运纸箱供应、外部货运、主机/广域网/支付及外部废物处理。员工人时是归属驱动，不是工资排放输入；卫生使用者person_ID必须匹配实际shift_ID，访客/顾客时钟独立负责。D_facility为同来源/期间/状态的完整实物设施时钟小时的独立值，含闭店、待机、失败和无人使用消耗。B_facility是目标归属前完整采用小时。优先用直接实际计量的专属资源；余下共用资源按所有受益方实际所有者的已预留测绘净楼面m2*h分配，包括无人使用/残余所有者。无HVAC、燃料、制冷剂或其他阶段须有覆盖房东、共用、临时和闭店时段的完整证据；未知即未完成。 |  |
| asset_history | foreground_system_boundary | 先由原始实物资产时钟构建每个供应方原生来源：e_a_source是在原始对象全期间/全部所有者历史内，完整采用供应方来源范围/期间的暴露；f_a_source*V_a在该原生来源分子中仅纳入一次，仅当零售队列所有者层确属不同层时才继续该层。若e_a_owner已选定最终零售队列，则它是直接归属阶段，从后续g中排除；不得将同一所有者份额乘两次。每项完整来源内，每个实际资产实例a单独具有完整原生制造/安装、实际维修/零件/运输和终端生命周期分子V_a，由独立原始V_source_a*B_a/D_a仅恢复一次；这些阶段与运行互斥。建筑暴露用实际预留净楼面m2*h；货架在每个shelf_level_ID内求多边形并集并扣孔，然后把实际不同净层面积分别乘区间小时再相加；台面/支承面用实际预留净支承m2*h；每台搬运/包装/秤/IT/路由器/安防/基准/计时设备用自身实际实物设备小时乘同区间受益方预留份额。每个i推导h_i=(end_i-start_i)/3600。建筑e_owner=sum(h_i*reserved_net_floor_m2_i)；货架e_owner=sum(h_i*reserved_net_shelf_level_m2_i)，用实际逐层并集净面积；台面/支承e_owner=sum(h_i*reserved_net_support_m2_i)；各设备/容器e_owner=sum(h_i*reserved_dimensionless_share_i)，固定设备类别驱动为：搬运车辆用实际授权预留载荷kg；包装工位和秤用不重叠区间实际专属整机预留所有者（向该所有者分配份额1，含实际原始闲置/残余所有者）；工位IT用每区间实际专属整机任务/预留所有者；路由器用实际配置预留带宽Mbps；安防摄像用同一实际摄像视场内实际预留测绘覆盖楼面m2；基准/计时设备用实际预留覆盖仪器通道计数，枚举仪器/通道ID；重复使用容器用实际预留外部货物m3。各共用类别份额为同区间目标驱动除以独立实测完整全部所有者同单位驱动，含原始授权的闲置/残余预留；不得由后续销售、标称灌装量或缺失所有者反推容量。未知/多重重叠专属预留或正来源但驱动非正即未完成，不设备用方法。面积类单位为m2*h，各实物设备为h，二者不能互换。区间划分同一个原始对象外时钟。预期L_a必须同实际维度/层集合，有独立证据且不小于累计实际总暴露。f_a_owner=e_a_owner/L_a；每行实物资产量为sum_a f_a_owner*1，环境向量为sum_a f_a_owner*V_a，不得用代表性V乘总份额。跨全部期间/所有者sum f<=1；最终独立实测实际寿命替换L，并以有符号更正重算全部旧历史、Q和来源后代。全部生命周期阶段（含实际维修和终端去向）仅按相同寿命所有者份额归属一次；不得将残余倾倒给退休受益方，也不得在终端处理再次乘制造份额。正来源/暴露未归属即未完成。 |  |
| packaging_gate | foreground_system_boundary | 本候选包装路线明确为一只工厂成形、具有一体封口的完整自封瓦楞纸箱及一张完整预裁切不干胶发运标签；采实际组件物料清单，含实际可移除离型底纸。这是须实际包装记录证明的拟议资格条件，并非DASH已使用此配置的证据。实际额外胶带卷/零售重包膜/填充物/冷却剂或其他载体不得静默遗漏：保留其资源并标为超出本固定路线且未完成，直至确切材料/来源/去向方法获审。每个原始完整component_ID在原始收货时按计数及实际状态独立冻结，有原生V/D/B；整件首次使用/使用前损失追溯至原始订单授权，不用后来废物kg。备妥纸箱计数仅在完整对象关口测量，组件及供应外箱来源保留原始gate/物料清单台账。供应外包装制造/运入来源在材料子模型内仅一次纳入，按原始实际供应完整组件计数向全部原始受益所有者分配；其中排除收货后实物去向并在本地记录。跟踪唯一component_portion_ID转换：原始未用库存、附着备妥纸箱、实际分离底纸或失败组件、供应外载体保留/再用、共同收集准备残余、发出/退回/接收/处理、确认丢失或转移。附着份额若随整箱废弃则仅属整个waste_carton；分离份额仅属其实际waste_preparation批次。同一原始份额不可同时在两者。每批waste_preparation须有实际实物封闭成员、独立实测净kg及实际组成/状态来源凭证；不得仅为使用此卡而把无关独立发运物件合并。未知/额外载体/污染、缺原始实际数量或早期组件去向未闭合均使数据集未完成；未用/退回原始组件保留来源责任，不再次制造。 |  |
| transport_scope | foreground_system_boundary | 收货后承运服务限实际国内公路到门配送、拒收回运、零售商授权退回及废物发往接收方关口。仅当实际合同/责任证据证明相应关口时，消费者自付的独立取消退回才可排除于零售商负责运输之外；其实际实物退回仍独立记录并披露。每个root_ID/leg_ID/stage_ID/source_version仅出现一次。载货阶段用同路段实测总货物kg*实际km/1000，并按该路段装载关口实际占用外包裹包围盒m3的固定容积约束份额v_target/v_all分配；箱内物品不作为额外包裹体积。重包/卸货/再装载变化须有实际新几何与原始箱映射。空驶km、占用待机/执行前h各自按本阶段起点实际原始授权/预订受益方m3及完整预订变更分配，包括已取消但已消耗及具名未用/残余所有者；不得由后续载货反推。一个原始实物时钟划分载货移动、空驶移动、占用待机和准备状态；阶段资源/来源边界守恒于承运原始整体且彼此互斥。所有燃料、排放、车辆资产、司机/支持/计量/维护和终端阶段必须实际包含在相应阶段来源中，不得另加第二次。 |  |
| waste_scope | foreground_system_boundary | 本方法废物载体为完整原封报废箱、实际完整备妥瓦楞发运箱，以及依packaging_gate定义的一批真实实物共同收集的装箱准备残余。实物保管责任独立于原始W/I及服务分配记录。在产生、每次发运、实际退回/子集、接收方入场及处理前，使用独立皮重和校准秤按唯一份额ID称量实际同状态数量。发出D kg、实物退回kg、接收R kg和最终完全完成的唯一原始处理前U kg彼此独立；收货不是完成，D=0可与历史U>0并存。共用载体各所有者份额独立同状态称量。接收方关口前容纳限于独立扣皮的可重复使用刚性容器，作为实际设施/承运资本品按设备小时寿命及实际同区间预留外货物m3所有者份额归属；不得静默纳入零售商一次性收集袋。实际容器退回/保管时钟及全部所有者保持完整。接收方内部消耗品归receiver_scope；所述完整载体未覆盖的实际零售商一次性载体使数据集未完成，不能置零。不重复其中物质。重复使用的运输/收集容器是实际设施/承运/接收方来源内单独负责的资本品，不是另一种废物物质。 |  |
| receiver_scope | foreground_system_boundary | 完全处理来源从接收方入场起至有记录的最终终端处理止，排除公路卡已记录的货运。对于每种确切废物载体/状态（waste_case、waste_carton或waste_preparation），完整已完成服务用独立匹配的唯一处理前份额U和独立实测的来源范围全部同状态已完成D_U，不得用R或发出kg。部分实物处理固定采用直接专属批次/生产线时钟细分，记录起止、每次中断、批次/份额拆分合并、独立计量资源及完整误差/缺口覆盖；并行/共用而未分开的生产线不准入。非处理准备、接收和等待用单独已消耗专属预留时钟，即使U=H_partial=0仍保留。来源须明确含实际消耗品、收集袋、公共资源/资产/维护/校准/员工和最终去向，以互斥实际阶段ID划分；收集袋制造/运入在首次使用/使用前损失发生，不得等后续U/H大于零。任何时钟形成前已实际使用的消耗品直接归属原始授权接收批次，并在接收来源中保留其独立原始来源数量；缺失原生D与V中的任一项即未完成。后续完成时，原始阶段登记用现在完整的服务历史替换早先部分/非处理条目，不得另加重叠完整向量。不得自动给予回收/替代抵扣。 |  |
| source_admission | foreground_system_boundary | 每个完整来源必须识别一个实际供应方、合同、确切实物/配置/状态/期间范围、原生属性/单位和独立观察的D及原始原始V，并有完整资源/组件/阶段清单、原始时钟、所有者图及排除阶段。目录宣称、费用、不透明影响向量或单一证书均不充分。目标归属前恢复完整来源，先直接细分实测资源，仅对独立证实的余下共用资源施加共用驱动。本候选中来源可保持拟议/未绑定，但各必要实际来源、绑定、测量和不存在门槛通过前，前景结果不得宣称完整；不得让后续建模选择方法或静默置零。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| orders | 电子订单与验收 | required |  | 前景零售生产 | 每参考流 |
| fulfilment | 常温原封箱履约 | required |  | 前景零售生产 | 每参考流 |
| procurement | 失败原始采购责任 | required |  | 前景零售生产 | 每参考流 |
| transport | 收货后公路履约运输 | required |  | 前景零售生产 | 每参考流 |
| residuals | 完整载体保管及处理 | required |  | 前景零售生产 | 每参考流 |

### 过程：电子订单与验收（`orders`）

#### 输入

##### 产品流

###### 托管电商租户运行服务（`ecommerce`）

依digital_scope定义的完整实际租户小时服务；不含支付供应方、广域网传输或履约设施阶段。 数量方法：采用digital_source计算H_ecommerce/Q。

- 选定流：托管电商租户运行服务
- 流属性/单位：时间 / h
- 数量规则：H_ecommerce/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_digital`

###### 零售商广域网数据传输服务（`data_network`）

零售商与供应方分界间实际数据传输服务；重复和失败请求也消耗字节。消费者终端使用在本服务之外。 数量方法：采用network_source计算GB_network/Q；GB = 实际字节/1000000000。

- 选定流：零售商广域网数据传输服务
- 流属性/单位：数字信息 / GB
- 数量规则：GB_network/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_network`

###### 支付授权尝试服务（`payment_authorisation`）

本确切操作类型的一次供应方原生事件，包括执行后失败的尝试；服务来源排除另行记录的商户租户和广域网阶段。 数量方法：采用payment_source计算N_payment_authorisation/Q。

- 选定流：支付授权尝试服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_payment_authorisation/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_payments`

###### 支付扣款执行服务（`payment_capture`）

本确切操作类型的一次供应方原生事件，包括执行后失败的尝试；服务来源排除另行记录的商户租户和广域网阶段。 数量方法：采用payment_source计算N_payment_capture/Q。

- 选定流：支付扣款执行服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_payment_capture/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_payments`

###### 支付授权撤销执行服务（`payment_void`）

本确切操作类型的一次供应方原生事件，包括执行后失败的尝试；服务来源排除另行记录的商户租户和广域网阶段。 数量方法：采用payment_source计算N_payment_void/Q。

- 选定流：支付授权撤销执行服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_payment_void/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_payments`

###### 支付退款执行服务（`payment_refund`）

本确切操作类型的一次供应方原生事件，包括执行后失败的尝试；服务来源排除另行记录的商户租户和广域网阶段。 数量方法：采用payment_source计算N_payment_refund/Q。

- 选定流：支付退款执行服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_payment_refund/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_payments`

###### 支付拒付处理执行服务（`payment_chargeback`）

本确切操作类型的一次供应方原生事件，包括执行后失败的尝试；服务来源排除另行记录的商户租户和广域网阶段。 数量方法：采用payment_source计算N_payment_chargeback/Q。

- 选定流：支付拒付处理执行服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_payment_chargeback/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_payments`

###### 已消耗的专属支付请求准备容量服务（`payment_preexecution`）

从首次授权原始请求预留起至执行事件起点关口或实际停止/取消止，供应方容量的实际消耗。无事件/取消请求保留自身原始资源；已执行事件阶段仅归五张计数卡。 数量方法：采用payment_preexecution_source计算H_payment_preexecution/Q。

- 选定流：已消耗的专属支付请求准备容量服务
- 流属性/单位：时间 / h
- 数量规则：H_payment_preexecution/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_payments`

#### 输出

##### 产品流

###### 一箱柠檬风味碳酸泉水饮料原封箱的网上到门零售服务（`retail_service`）

一份最终有效服务对应一件唯一原始原封箱及其依boundary_orders保留的完整订单历史。 数量方法：1 Item(s)；仅在Q > 0时为Q/Q；service_reference。

- 选定流：一箱柠檬风味碳酸泉水饮料原封箱的网上到门零售服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_orders`
- 来源：`un-cpc623`; `dash-terms`

### 过程：常温原封箱履约（`fulfilment`）

#### 输入

##### 产品流

###### 常温零售履约设施运行服务（`facility`）

依facility_scope定义的完整实测设施小时服务；这是固定的准入合同，并不表示已取得合格供应方。 数量方法：采用facility_source计算H_facility/Q。

- 选定流：常温零售履约设施运行服务
- 流属性/单位：时间 / h
- 数量规则：H_facility/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`

###### 已备妥的瓦楞发运纸箱（`dispatch_carton`）

一只具有冻结实际物料清单的实际完整备妥纸箱，含附着发运标签和封口组件；并非纯纸。其有界材料供应子模型合计实际组件制造和至各原始零售组件收货的运入；实际现场打印/装配资源仅属facility，实际后续本地去向仅属residuals。完整备妥对象关口与各原始材料关口保持不同并互联。 数量方法：采用consumable_origin计算G_carton/Q。

- 选定流：已备妥的瓦楞发运纸箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：G_carton/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_carton`

###### 失败零售原件恢复的原始新制整箱供应（`failed_original`）

以产品输入的原始完整12罐箱恢复失败商品制造W；它不同于后续实物废物载体。成功商品制造不纳入。 数量方法：采用original_responsibility计算F_original/Q；上游环境分子W_target与运入I_target分别恢复。

- 选定流：新制原始柠檬风味碳酸泉水饮料原封箱
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：F_original/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_original`

### 过程：失败原始采购责任（`procurement`）

#### 输入

##### 产品流

###### 失败商品原始采购托运的完整服务（`failed_inbound`）

一份真实完整的原始根托运服务，含所有实际方式、路段与原始装载关口份额；各子路段不分别复制全来源。上游不受国内公路限制。 数量方法：采用inbound_source计算N_inbound_equivalent/Q；当量为根托运计数仅乘一次失败原始装载关口质量份额。

- 选定流：失败商品原始采购托运的完整服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：N_inbound_equivalent/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_inbound`

###### 已消耗的专属未完成采购容量服务（`inbound_unfinished`）

完整托运尚未形成前，原始授权容量已实际消耗的小时；未来尚未消耗的预订不纳入，真实取消不抹除消耗。 数量方法：采用inbound_source计算H_inbound_unfinished/Q。

- 选定流：已消耗的专属未完成采购容量服务
- 流属性/单位：时间 / h
- 数量规则：H_inbound_unfinished/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_inbound`

### 过程：收货后公路履约运输（`transport`）

#### 输入

##### 产品流

###### 载货公路货运服务（`road_loaded`）

收货后的实际公路配送、拒收、零售商授权回运及废物载体路段。依transport_scope，每个实物阶段具有唯一原始时钟、来源及所有者图。 数量方法：采用road_source计算A_road_loaded/Q。

- 选定流：载货公路货运服务
- 流属性/单位：质量距离 / t*km
- 数量规则：A_road_loaded/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_road`

###### 公路车辆空驶调位服务（`road_empty`）

收货后的实际公路配送、拒收、零售商授权回运及废物载体路段。依transport_scope，每个实物阶段具有唯一原始时钟、来源及所有者图。 数量方法：采用road_source计算A_road_empty/Q。

- 选定流：公路车辆空驶调位服务
- 流属性/单位：距离 / km
- 数量规则：A_road_empty/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_road`

###### 公路车辆占用待机服务（`road_idle`）

收货后的实际公路配送、拒收、零售商授权回运及废物载体路段。依transport_scope，每个实物阶段具有唯一原始时钟、来源及所有者图。 数量方法：采用road_source计算A_road_idle/Q。

- 选定流：公路车辆占用待机服务
- 流属性/单位：时间 / h
- 数量规则：A_road_idle/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_road`

###### 已消耗的公路指令准备容量服务（`road_preexecution`）

收货后的实际公路配送、拒收、零售商授权回运及废物载体路段。依transport_scope，每个实物阶段具有唯一原始时钟、来源及所有者图。 数量方法：采用road_source计算A_road_preexecution/Q。

- 选定流：已消耗的公路指令准备容量服务
- 流属性/单位：时间 / h
- 数量规则：A_road_preexecution/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_road`

### 过程：完整载体保管及处理（`residuals`）

#### 输入

##### 产品流

###### 完整原封饮料箱废物的完全处理服务（`complete_treatment`）

一种固定的从接收方关口至最终终端的完整服务，面向整个waste_case载体；仅在唯一处理前份额与完全完成记录匹配时准入。 数量方法：采用treatment_source计算U_waste_case/Q。

- 选定流：完整原封饮料箱废物的完全处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_waste_case/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 完整发运纸箱废物的完全处理服务（`carton_treatment`）

面向所定义waste_carton载体的独立实际完整服务；不得自动给予回收抵扣。 数量方法：采用treatment_source计算U_waste_carton/Q。

- 选定流：完整发运纸箱废物的完全处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_waste_carton/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 专属未完成废物处理执行服务（`partial_treatment`）

尚未完成的实物处理实际专属生产线小时，保留批次/份额谱系及直接实际资源细分；仅接收入场并非完成。 数量方法：采用treatment_source计算H_partial/Q。

- 选定流：专属未完成废物处理执行服务
- 流属性/单位：时间 / h
- 数量规则：H_partial/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 已消耗的专属接收方准备及非处理容量服务（`receiver_nonprocessing`）

实际已消耗的接收、准备、中断和等待容量，即使U=0且无部分生产线小时仍保留；实际来源拥有其用品与资源责任。 数量方法：采用treatment_source计算H_receiver/Q。

- 选定流：已消耗的专属接收方准备及非处理容量服务
- 流属性/单位：时间 / h
- 数量规则：H_receiver/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

###### 共同收集装箱准备残余批次的完全处理服务（`preparation_treatment`）

面向确切实测waste_preparation载体及冻结实际组成/状态的接收方关口至最终终端完整服务，与发运纸箱及原封饮料箱处理来源分开。 数量方法：采用treatment_source计算U_waste_preparation/Q。

- 选定流：共同收集装箱准备残余批次的完全处理服务
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：U_waste_preparation/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_treatment`

#### 输出

##### 废物流

###### 完整原封报废饮料箱废物（`waste_case`）

实际完整原封报废箱，含密封罐内饮料和原始整箱膜；不再另加其中饮料、金属或膜的交换。 数量方法：采用physical_waste计算D_waste_case/Q。

- 选定流：完整原封报废饮料箱废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_waste_case/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 废弃完整发运纸箱废物（`waste_carton`）

实际已用空箱或使用前即报废的完整箱，含附着封口与标签；独立称量实际当前状态。退回箱质量不假定等于原始质量。 数量方法：采用physical_waste计算D_waste_carton/Q。

- 选定流：废弃完整发运纸箱废物
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_waste_carton/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

###### 共同收集的装箱准备残余批次（`waste_preparation`）

在独立扣皮的重复使用刚性容器中真实共同收集的一批实物，依packaging_gate冻结其实际组件份额物料清单。仅在实物确在本批次时纳入实际离体标签/封口底纸、失败未完成原始组件及供应外箱份额。它是一个完整实测复合载体，不是菜单，也不重复其中组分交换。 数量方法：采用physical_waste计算D_waste_preparation/Q。

- 选定流：共同收集的装箱准备残余批次
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：D_waste_preparation/Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：路线特定（`route_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_waste`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocation_source | foreground_burden_allocation | 每个实物资源/阶段均先由实际采用的目标归属前完整范围恢复V_full=V_source*B_source/D_source；用完整阶段记录独立证明direct_all+V_common=V_full，不得用无解释的向量残差。再算V_target=V_direct_target+V_common*g_target/g_all。g_all涵盖固定同单位来源/期间/状态驱动的每个实际受益方、失败、闲置及残余所有者；正来源但g_all缺失/非正即未完成。直接归属V不得再次乘g。已归属的来源范围仅在原生/来源/全部所有者证据充分时可跳过同一所有者层；后续不同子目的层仍各用一次。不重归一化未知所有者，也不再乘组成/去向因子。 |  |
| allocation_closure | foreground_burden_allocation | 材料来源、实物保管、服务请求及最终原始所有者/池/版本台账彼此分开并互联。实际专属活动归属原始授权，不因后续取消改变；共用资源仅用digital_scope/facility_scope/transport_scope的固定驱动并保留具名残余。寿命、来源分子、原生D、去向或验收更正时必须重算旧所有者来源与Q；仅V变更不得改变独立观察的D。内部转移或财务冲销不产生抵扣。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_orders | orders | retail_service | 实际原始记录 |cohort_ID; original_case_ID; original_can_IDs; film_ID; one_time_invoice_ID; variant_ID; SKU; lot; actual_label; order_ID; customer_purpose; submission_time; confirmation_time; dispatch_time; door_proof_ID; acceptance_time; terms_version; governing_terms_ID; terms_effective_dates; contract_acceptance_event; contract_acceptance_time; return_trigger_event; return_trigger_timestamp; actual_return_window; contractual_deadline; recipe_revision; full_ingredient_BOM_ID; manufacturing_release_ID; actual_can_fill; original_pack_BOM_ID; conflict_resolution_ID; refund_kind; cancellation_time; return_ID; disposition; final_valid; configuration_g; actual_can_fill_unit; recipe_mass_basis; ingredient_quantity_units |卖方保留追加式订单/状态事件及独立承运方/消费者到门验收凭证。逐箱核不可变原始收货队列、适用订单条款和实际最终状态；区分仅退款、无移动全额解除、真实退回、拒收、换货和内部转移。取得私人非营业目的证据及未解决/晚事件队列。 原始汇总说明：依boundary_reference独立计有效箱Q；保留原始事件，不以包裹数为Q 准入前将配置g关联实际碳酸泉水/柠檬提取物/天然香料/柠檬酸完整配方、明确数量单位/质量基准、制造放行及原始罐/膜BOM；罐装量须连同自身实际实测单位记录。 |final_valid: Item(s); submission_time/dispatch_time/acceptance_time: s; actual_can_fill: actual_can_fill_unit; 配料数量: ingredient_quantity_units on recipe_mass_basis | 每次提交/状态/发运/交付/退回/财务事件及期末 | 队列全部原始箱/订单/失败尝试及每次后续修订 | 完整实际来源/所有者/gate边界 | 每参考流 | 原始条款/版本、冲突决定、到门凭证、收货关联及有符号修订历史 |
| cp_digital | orders | ecommerce | 实际原始记录 | tenant_ID; source_ID; source_version; configuration; period_start; period_end; tenant_clock_ID; clock_record_ID; raw_V; raw_D_h; adopted_B_h; reservation_ID; owner_ID; vCPU_reserved; interval_start; interval_end; direct_resource_ID; common_resource_ID; asset_ID; energy_state; calibration_ID; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID | 供应方与零售商依digital_scope取得实际完整租户服务来源。原生时钟端点独立确定D和B；预留在消耗前固定并在实际变更时更新。直接资源表计/任务轨迹及独立证明的共用资源阶段保留全部所有者；各资源视图读取同一不可变tenant_clock_ID/clock_record_ID。采完整asset_history和实际校准/能源/不确定性/缺口，不以事后成功订单做代理。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 原始汇总说明：digital_source；D与B为来源h；g为各所有者vCPU*h；H_ecommerce为分配服务h | raw_D_h/adopted_B_h: h; vCPU_reserved: vCPU; interval_start/interval_end: s; resource_quantity: resource_unit | 来源/配置/资产变更；每次预留/时钟区间及期末 | 同来源完整时钟，包括待机/失败/取消/残余期间 | 完整实际来源/所有者/gate边界 | 每参考流 | 供应方完整范围、实测原始阶段、时钟、预留、全所有者闭合、资产/来源/能源/计量记录 |
| cp_network | orders | data_network | 实际原始记录 | network_source_ID; source_version; demarcation_ID; counter_ID; no_reset_segment_ID; start_bytes; end_bytes; reset_end_bytes; replacement_start_bytes; signed_correction_bytes; request_ID; owner_ID; retries; native_D_bytes; adopted_B_bytes; raw_V; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID | 零售商/网络供应方读取实际同计数器无复位端点及观察到的复位/更换边界。有符号真值减示值更正仅加一次；不得跨计数器相减或额外调复位。原生D和全部所有者实际传输字节在相同来源/配置/期间/分界独立采集；请求/队列归属记录含重试、失败流量及管理/残余所有者。来源含完整网络资源生命周期；资产/计量证据为必需。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 原始汇总说明：network_source；同来源更正实测字节仅合计一次，再归属目标并除Q | start_bytes/end_bytes/native_D_bytes/adopted_B_bytes: byte; GB_network: GB | 每次计数器端点/复位/更换、请求/归属变化及期末 | 零售商来源全部流量及同服务全部所有者字节 | 完整实际来源/所有者/gate边界 | 每参考流 | 计数器校准/不确定性、实际轨迹、原生来源D与V、来源边界和闭合 |
| cp_payments | orders | payment_authorisation; payment_capture; payment_void; payment_refund; payment_chargeback; payment_preexecution | 实际原始记录 | provider_ID; event_ID; original_request_ID; operation_type; executed; failure_state; original_order_ID; owner_ID; source_ID; source_version; native_D_events; adopted_B_events; all_owner_events; raw_V; actual_stage_ID; clock_ID; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID; original_provider_clock_ID; clock_record_ID; reservation_ID; preexec_start; preexec_end; execution_start; raw_V_preexec; adopted_B_preexec_h; native_D_preexec_h; reserved_processor_capacity; reserved_request_capacity_h; phase_stage_ID; original_request_owner_ID | 按确切操作类型取得独立供应方执行记录及原始订单归属；执行前拒绝与执行后失败尝试分开。取得同类型/配置/来源期间完整同质供应方V和独立D，并有实际资源/阶段生命周期及实际计量。单纯未来/未执行预订不是事件；已消耗的执行前供应方资源仅归单独实际payment_preexecution来源及原始请求所有者，即使其他请求成功执行亦然。各操作类型来源互斥且须证明来源范围全事件闭合。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 执行前各资源视图读取同一original_provider_clock_ID/clock_record_ID；观察实际首次消耗预留/起点、每次预留/状态变化、执行关口、停止/取消及来源期末，并采实际频率/校准/能源/不确定性/缺口。来源范围原生D/B小时及原始请求直接/共用资源记录包括全部无事件/取消/闲置所有者；阶段登记在任何事件计数归属前用payment_preexecution_source。 原始汇总说明：每操作类型采用payment_source；一次实际事件计数，不用费用或合并订单数 | native_D_events/adopted_B_events/all_owner_events: Item(s); resource_quantity: resource_unit; adopted_B_preexec_h/native_D_preexec_h/reserved_request_capacity_h: h; preexec_start/preexec_end/execution_start: s; reserved_processor_capacity: vCPU | 每次原始请求/已执行事件/冲销/更正及来源期末 | 同类型来源全部事件，含失败尝试及非订单/残余所有者 | 完整实际来源/所有者/gate边界 | 每参考流 | 供应方日志、完整来源原生D与V、类型/状态凭证、请求谱系及阶段闭合 |
| cp_facility | fulfilment | facility | 实际原始记录 | facility_ID; source_ID; source_version; source_period; outer_clock_ID; clock_record_ID; interval_start; interval_end; physical_state; raw_D_h; adopted_B_h; raw_V; zone_ID; surveyed_net_floor_m2; owner_ID; reservation_ID; reserved_m2; direct_meter_ID; resource_stage_ID; asset_ID; shelf_level_ID; polygon; hole; BOM_ID; native_asset_V; native_asset_B; native_asset_D; lifetime_L; cumulative_e; person_ID; shift_ID; sanitary_access_ID; calibration_ID; energy_state; gap_ID; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID; reserved_net_floor_m2; reserved_net_shelf_level_m2; reserved_net_support_m2; reserved_dimensionless_share; reserved_device_capacity; all_beneficiary_device_capacity; provider_asset_source_scope_ID; final_retail_owner_ID; handling_reserved_kg; exclusive_device_owner_ID; original_idle_reservation_ID; router_reserved_Mbps; security_reserved_floor_m2; camera_view_ID; reference_reserved_instrument_channel_count; instrument_channel_ID; vessel_reserved_external_m3 | 设施运营方测绘楼面及逐层货架/支承几何，并记录所有实际预留/状态变更。观察同一实际外设施/设备时钟；各资源视图读取同一不可变outer_clock_ID/clock_record_ID。依facility_scope/asset_history按资源/阶段层级采实际完整设施来源、直接实物表计和独立共用来源纳入凭证。表计采用同仪器无复位端点及观察到的复位/更换；有符号真值减示值更正仅一次；上级仅减去证明已包含的分表一次，独立互斥表不相减。实际kWh至MJ仅乘3.6一次。进口用水已排除内部回用；独立实测污水体积*密度不得再作库存残差。员工实际时间线按person_ID/shift_ID仅划分一次；卫生使用匹配实际人与班次。观察服务公共资源、HVAC/制冷剂/燃料、清洁/校准/样品/维修/终端阶段，含房东/共用/临时/闭店时段。未知实物流、物种/介质、来源/D/能源状态或缺口均未完成。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 原始汇总说明：facility_source；逐实际实例asset_history；同状态D/B小时及固定共用m2*h驱动 | raw_D_h/adopted_B_h: h; reserved_m2: m2; interval_start/interval_end: s; cumulative_e/lifetime_L: declared_same_asset_unit; resource_quantity: resource_unit; reserved_net_floor_m2/reserved_net_shelf_level_m2/reserved_net_support_m2: m2; reserved_dimensionless_share: 1; handling_reserved_kg: kg; router_reserved_Mbps: Mbps; security_reserved_floor_m2: m2; reference_reserved_instrument_channel_count: Item(s); vessel_reserved_external_m3: m3 | 收货/安装/区间/状态/预留/资产变化；表计端点/复位/更换；卫生使用/校准/维修；期末 | 完整实物来源及寿命全部所有者历史，含失败/待机/无人使用暴露 | 完整实际来源/所有者/gate边界 | 每参考流 | 测绘、物料清单、供应方/来源/计量/能源记录、独立D与V、原始时钟、完整寿命及直接/共用/全部所有者闭合 |
| cp_carton | fulfilment | dispatch_carton | 实际原始记录 | carton_ID; original_receipt_ID; BOM_ID; actual_component_state; source_ID; source_version; initial_owner_ID; first_use_ID; pre_use_loss_ID; current_owner_ID; fate_ID; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID; component_ID; component_original_gate_ID; original_component_quantity; original_component_unit; component_native_V; component_native_D; component_adopted_B; component_portion_ID; prepared_gate_ID; completed_N_carton; early_consumed_quantity; original_authorisation_ID; supplier_outer_carrier_ID; all_original_component_count; target_original_component_count; component_state_transition; original_owner_ID; raw_V_completed; native_D_completed; adopted_B_completed; component_consumed_B; early_or_completed_state; completion_migration_ID | 卖方/包装方冻结每个实际完整备妥纸箱ID/物料清单，并在备妥对象关口独立记录已完成材料供应子模型计数D。每个实际component_ID/批次保留原始供应方和收货关口、原生原始V/D/B、独立冻结的原始状态数量及分配至该箱的确切匹配份额；不得由后来的湿/空废物反推组件数量。材料子模型含实际纸箱/标签/封口制造及至各原始组件收货的运入，不含已属facility的现场打印/粘贴/装配资源或本地后续去向。在收货及整件首次使用/使用前损失时，以同一原始状态/单位独立称重/计数/测量实际原始组件件/份额，按唯一原始ID互斥记录未用/转移/已分配/丢失并守恒来源。即使尚无完整纸箱，早期已消耗/失败准备组件仍直接归属原始订单授权并保留实际原生来源数量，不得因G=0丢弃；缺原始数量/来源范围阻止完成。备妥纸箱使用时保留一个完整对象计数；来源阶段与实物使用后载体互联，不另行重复其中组分交换。消费者退回用过纸箱保留原始ID，不再制造第二次。独立采购的重复使用工具属于设施，不来自商品/展示库存。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 consumable_origin早期数量采用实际独立观察组件原生V与D及原始直接归属同状态消耗B，不计算任何完成纸箱分母。只有实际完整对象证据才建立单独完成材料来源V/D/B。完成时通过有符号原始责任/来源/旧Q替换，把原始份额/阶段从早期迁至完成，保留两个历史记录，同一当前环境负荷不得重复计入。 原始汇总说明：consumable_origin；G_carton为唯一原始首次使用加使用前损失计数 | native_D_completed/adopted_B_completed/completed_N_carton/component_consumed_B: Item(s); component_native_D: original_component_unit; resource_quantity: resource_unit | 每次实际收货/首次使用/使用前损失/转移/退回/去向及期末 | 全部原始纸箱件及其原始所有者和全历史版本 | 完整实际来源/所有者/gate边界 | 每参考流 | 实际物料清单、原生完整件来源D与V、收货/使用/去向ID及互斥状态守恒 |
| cp_original | fulfilment | failed_original | 实际原始记录 | original_case_ID; original_can_IDs; film_ID; original_supplier_gate_ID; receiving_gate_ID; lot; label; original_source_ID; source_version; raw_V_W; native_D_W; adopted_B_W; all_N_W; state_S_F_T_O; condemnation_ID; loss_evidence_ID; owner_ID; old_Q; new_Q; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID | 卖方与供应方独立保留固定原始关口的每个原始箱及完整制造来源。去向凭证匹配来源范围原始箱与互斥S/F/T/O转换；当前保管为独立台账。不可追回丢失须有实际证据，归F但不虚构废物移动。T传递不变原始谱系；后续退回/再售恢复原始所有者/版本历史。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 原始汇总说明：original_responsibility；独立F计数；W_target与I_target分开 | native_D_W/adopted_B_W/all_N_W: Item(s); resource_quantity: resource_unit | 每次原始收货/状态/责任/报废/丢失/退回及更正；期末 | 所有原始箱来源所有者，含成功/排除、继续转移和未解决原件 | 完整实际来源/所有者/gate边界 | 每参考流 | 原始产品来源/原生D与V、实际标签、互斥状态和去向/所有者闭合 |
| cp_inbound | procurement | failed_inbound; inbound_unfinished | 实际原始记录 | root_ID; child_leg_ID; original_authorisation_ID; loading_gate_ID; original_case_ID; original_loading_kg; all_loading_kg; F_loading_kg; actual_modes; completion_ID; source_ID; source_version; raw_root_V; native_root_D; adopted_root_B; reservation_ID; reserved_kg; owner_ID; clock_ID; clock_record_ID; interval_start; interval_end; raw_unfinished_V; native_unfinished_D_h; adopted_unfinished_B_h; stage_registry_ID; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID | 供应方/承运方提供至首次零售收货的实际逐根完整采购来源，有独立原生完成计数D及F归属前完整根采用范围B。含实际原始装载关口材料、每种实际方式/路段、空驶/待机/准备、丢失/失败尝试、车辆/支持/生命周期资源及其原生实测阶段单位；子路段仅构造/核实一次父来源。按校准原始测量冻结整箱原始装载kg，不用后来的湿态取出量或标称灌装量，并包含其他所有者货物。未完成专属容量使用一个原始实际实物预留时钟，具有同来源D/B小时及消耗前固定的原始预留kg所有者图，含取消但已消耗和具名残余容量。reserved_F_kg包括没有任何实物箱收货的实际已消耗原始失败采购授权；它是自身原始阶段有证据的合同容量预留kg，不是假定货物质量或标称灌装量。最终责任未知保持未结，不置零。各视图读取同一不可变clock_ID/clock_record_ID。实际原始资源细分与全所有者闭合证明完整原生来源；完成后用完整根阶段仅一次替换先前未完成阶段条目。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 F责任前独立证明各恢复根实物资源直接全部+余下共用=完整；实际原始箱直接归属向量仅选一次，仅余下共用部分用原始装载kg的F份额。活动根当量计数仍是一个根计数乘其一次份额，与向量构建分开。 原始汇总说明：inbound_source；根计数及原始F kg份额各一次；未完成原始h及预留kg图 | native_root_D/adopted_root_B: Item(s); original_loading_kg/all_loading_kg/F_loading_kg/reserved_kg: kg; native_unfinished_D_h/adopted_unfinished_B_h: h; interval_start/interval_end: s; resource_quantity: resource_unit | 原始授权/预留；每次装载/路段/卸货/重包/状态/时钟变化；实际完成及期末 | 全部原始采购根/阶段及全部受益方，包括无已完成根时 | 完整实际来源/所有者/gate边界 | 每参考流 | 原始完整根来源/原生D与V、实际方式、独立装载重量、时钟/预留及阶段/全部所有者守恒 |
| cp_road | transport | road_loaded; road_empty; road_idle; road_preexecution | 实际原始记录 | root_ID; leg_ID; stage_ID; source_ID; source_version; actual_vehicle_ID; original_authorisation_ID; parcel_ID; case_ID; waste_portion_ID; loading_gate_ID; measured_cargo_kg; measured_km; parcel_outer_m3; reserved_m3; owner_ID; physical_clock_ID; clock_record_ID; start; end; state; raw_V_stage; native_D_stage; adopted_B_stage; direct_resource_ID; common_resource_ID; calibration_ID; gap_ID; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID | 承运方测实际总载货重量、里程表/GPS路线距离、外包裹包围盒和实际原始预留体积；逐阶段关口核实际容积约束与全部所有者，否则不准入/未完成。取得独立实测完整承运来源V与原生D，单位分别为同一载货t*km、空驶km或实际待机/准备h，并取得目标归属前相同阶段/期间/状态完整采用B。一个实物阶段全部资源视图读取同一不可变physical_clock_ID/clock_record_ID，不新建时钟。观察装载/卸货/重包及每次状态/预留变化；h=(end-start)/3600。承运方通过直接/共用/全部所有者闭合证明完整资源阶段划分及asset_history；已取消消耗保留原始授权，消费者自付而排除的退回须合同证明。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 原始汇总说明：按确切状态采用road_source；保留实物单位和阶段出处；空驶/待机/准备不用后续装载份额 | measured_cargo_kg: kg; parcel_outer_m3/reserved_m3: m3; measured_km: km; start/end: s; native_D_stage/adopted_B_stage: same_state_native_unit; resource_quantity: resource_unit | 每次授权/装载/卸货/重包/预留/状态/实物时钟端点及来源期末 | 零售商负责的全部收货后公路及废物路段，全部所有者/空驶/待机/执行前期间 | 完整实际来源/所有者/gate边界 | 每参考流 | 实际来源原生D与V、车辆方式、校准重量/几何/距离/时钟、预留和状态/资源闭合 |
| cp_waste | residuals | waste_case; waste_carton; waste_preparation | 实际原始记录 | waste_ledger_ID; measurement_record_ID; carrier_ID; portion_ID; original_case_ID; carton_ID; owner_ID; state; generation_kg; dispatch_D_kg; physical_return_kg; intake_R_kg; same_retained_portion_state_change_kg; confirmed_missing_kg; observed_open_kg; observed_close_kg; tare_kg; gross_kg; calibration_ID; receiver_ID; fate_ID; component_portion_ID; residue_batch_ID; actual_composition_BOM; physical_batch_membership | 零售商/承运方/接收方在产生、发出、每次真实退回或退回子集、接收入场及期末盘点独立称实际同状态份额。重复使用容器独立称皮重；毛重减皮重得完整所定义载体kg。同一移动的两个视图读取同一不可变waste_ledger_ID/measurement_record_ID；独立接收入场是有自身出处的另一次测量。匹配实际退回份额ID/状态和实测kg，不假定按原始质量比例。不得用理论库存闭合或假定不存在物种。 原始汇总说明：physical_waste；实物移动D与R/U分开；有符号保留状态变化独立观察 | all_physical_quantity_fields: kg | 产生/每次发运/实际退回/子集/入场/状态变化/确认丢失；独立期初期末盘点 | 明确零售商保管边界内全部实际原始废物份额，含历史/退回库存 | 完整实际来源/所有者/gate边界 | 每参考流 | 校准称重/皮重记录、保管/所有者/份额谱系、接收记录、独立盘点及有符号残差调查 |
| cp_treatment | residuals | complete_treatment; carton_treatment; partial_treatment; receiver_nonprocessing; preparation_treatment | 实际原始记录 | receiver_ID; contract_ID; source_ID; source_version; batch_ID; carrier_ID; portion_ID; pre_treatment_kg; completed_unique_U_kg; completion_ID; native_D_U_kg; adopted_B_U_kg; raw_V_full; dedicated_line_ID; physical_clock_ID; clock_record_ID; start; stop; interruption_ID; split_merge_ID; raw_V_partial; native_D_partial_h; adopted_B_partial_h; reservation_ID; raw_V_receiver; native_D_receiver_h; adopted_B_receiver_h; original_authorisation_ID; owner_ID; direct_resource_ID; common_resource_ID; consumable_origin_ID; stage_registry_ID; gap_ID; calibration_ID; energy_state; source_ledger_ID; source_record_ID; resource_stage_ID; resource_quantity; resource_unit; direct_owner_ID; energy_state; calibration_ID; uncertainty; coverage_gap_ID; original_provider_document_ID | 接收方取得同载体/状态实际完整完全处理来源/原生D与V，以及独立唯一处理前份额重量和最终完成记录。读取cp_waste关联份额ID，但入场、完成/时钟来源保持各自出处。部分处理为直接专属；围绕一个不可变physical_clock_ID/clock_record_ID计实际资源，记录起止/每次中断和拆分合并谱系；采实际频率、不确定性及完整缺口覆盖。非处理使用自身原始专属预留时钟及实际原始授权归属，包括receiver_scope下取消/失败/无U资源及早期消耗品。各来源采完整资产/计量/能源/生命周期和原始阶段ID；完全、部分及非处理阶段互斥；完成时替换旧重叠。缺失/有缺口数量或未定义原生来源不得置零。 来源资源视图仅一次读取同一不可变source_ledger_ID/source_record_ID；resource_quantity使用自身确切原始resource_unit，不能是假定的菜单单位。 原始汇总说明：treatment_source；实际唯一完全完成U kg及互斥专属处理/非处理h，保留原始责任 | pre_treatment_kg/completed_unique_U_kg/native_D_U_kg/adopted_B_U_kg: kg; start/stop: s; native_D_partial_h/adopted_B_partial_h/native_D_receiver_h/adopted_B_receiver_h: h; resource_quantity: resource_unit | 每次入场/处理前称量/实物处理起止/中断/拆分合并/预留/实际完成/来源更正及期末 | 全部原始接收批次/份额/阶段，包括历史完成、U=0及已消耗非处理容量 | 完整实际来源/所有者/gate边界 | 每参考流 | 实际原生D与V、最终去向、来源阶段登记、校准重量/时钟/资源/能源记录及谱系/误差/全部所有者闭合 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| service_reference | retail_service | 参考服务 = 1 Item(s) = Q/Q，仅当依boundary_reference独立采集Q>0；Q=0保留全部资源且归一化不成立。 | Q; cp_orders | retail_service |  |
| normalise | 所有清单行 | 每个非参考卡q_row=A_target_row/Q；A_target_row是最终归一前、以该卡单位表达的实际采集或计算原始归属总量。全部来源/环境分子仅除Q一次。 | A_target_row; Q | q_row |  |
| ledger_aliases | 所有清单行 | 所有带_i/_j/_r后缀字段均指关联协议内相应无后缀原始字段的实际记录，不是新测量。B_ecommerce=cp_digital.adopted_B_h。g_target为关联本不可变队列/原始请求的owner_ID固定驱动合计；g_all为相同来源/配置/状态/采用范围的独立完整全部所有者驱动，不重归一化未知所有者。target_executed_events按各确切operation_type计cp_payments.executed=true记录；N_payment_authorisation/N_payment_capture/N_payment_void/N_payment_refund/N_payment_chargeback分别仅为同名operation_type的N_type。F_W计确切制造来源范围内当前F的original_case_ID；按不同source_ID合计W_target，各仅一次。N_completed=cp_carton.completed_N_carton是确切采用完成来源范围内全部所有者已完成备妥对象计数的独立值；组件后缀_c识别同一实际不可变component_portion/来源记录及其原生字段。早期与完成分支依consumable_origin互斥。接收范围内U_target/U_all为采用B_U范围目标/全部唯一匹配已完成处理前kg；h_target/h_all分别为自身采用B范围实际目标/全部已消耗专属生产线或非处理预留小时，按阶段分别计算。每个原始资源记录具有source_ledger_ID/source_record_ID/resource_stage_ID、resource_quantity及其确切resource_unit、energy_state、direct_owner_ID或共用驱动；V_direct_target和V_common由原生恢复后独立观察实物资源来源记录及完整阶段闭合推导，非虚构原始值。A_target_row恰为相应行计算的具名活动输出；Q为cp_orders.final_valid唯一原始箱合计。 | cp_orders; cp_digital; cp_network; cp_payments; cp_facility; cp_carton; cp_original; cp_inbound; cp_road; cp_waste; cp_treatment | declared_aliases |  |
| digital_source | ecommerce | H_ecommerce=B_ecommerce*g_target/g_all；各同区间/所有者g_owner=sum(vCPU_reserved_i*(interval_end_i-interval_start_i)/3600)。来源V_full=raw_V*B_ecommerce/raw_D_h仅恢复一次。依allocation_source，环境V_target=V_direct_target+V_common*g_target/g_all；独立证明全部直接/共用/完整来源资源阶段。H为一项活动，不对各资源重复。原生B/D小时与所有者g覆盖相同来源/配置/状态/期间。 | raw_V; raw_D_h; B_ecommerce; vCPU_reserved_i; interval_start_i; interval_end_i; g_target; g_all; V_direct_target; V_common; cp_digital | H_ecommerce; V_ecommerce |  |
| network_source | data_network | 同计数器无复位段bytes_segment=end_bytes-start_bytes；bytes_total=sum(bytes_segment)+signed_correction_bytes。观察到的复位/更换端点定义各独立无复位段。GB_network=adopted_B_bytes/1000000000*g_target/g_all，g为同来源实际更正所有者字节。完整V=raw_V*adopted_B_bytes/native_D_bytes；直接/共用向量仅用一次allocation_source。 | start_bytes; end_bytes; signed_correction_bytes; adopted_B_bytes; native_D_bytes; raw_V; g_target; g_all; cp_network | GB_network; V_network |  |
| payment_source | payment_authorisation; payment_capture; payment_void; payment_refund; payment_chargeback | 各确切operation_type分别算N_type=adopted_B_events*target_executed_events/all_owner_events。独立观察的native_D_events先在归属前恢复V_full=raw_V*adopted_B_events/native_D_events。环境V_target依allocation_source，余下共用资源用实际同类型事件计数驱动，并保留直接实际执行事件向量；不得对已构造事件向量再按时间加权。事件及其环境向量构造保持不同记录层级。执行前资源从本计数来源排除，依payment_preexecution_source保留，无论其他已完成事件是否存在；正事件来源缺分母仍使该事件来源未完成，非零。 | adopted_B_events; target_executed_events; all_owner_events; native_D_events; raw_V; cp_payments | N_payment_authorisation; N_payment_capture; N_payment_void; N_payment_refund; N_payment_chargeback; V_payment |  |
| facility_source | facility | h_i=(interval_end_i-interval_start_i)/3600；g_owner=sum(reserved_m2_i*h_i)，按不重叠来源区间合计。H_facility=adopted_B_h*g_target/g_all。V_full=raw_V*adopted_B_h/raw_D_h仅恢复一次；逐实际资源/阶段独立证明direct_all+V_common=V_full后，V_facility=V_direct_target+V_common*g_target/g_all。原生D/B小时与m2*h所有者驱动覆盖同来源/状态/期间，含待机/无人使用。来源内资产生命周期V按asset_history执行；已按所有者分配的逐实例生命周期向量为直接归属阶段，从余下共用V排除，不在外部再次乘资产或楼面份额。 | interval_start_i; interval_end_i; reserved_m2_i; adopted_B_h; raw_D_h; raw_V; g_target; g_all; V_direct_target; V_common; cp_facility | H_facility; V_facility |  |
| consumable_origin | dispatch_carton | G_carton为唯一完整备妥carton_ID整对象首次使用或使用前损失计数，仅一次。早期分支：每个已实际消耗/使用前损失且尚未归入已完成备妥纸箱的原始组件份额c，V_early_c=component_native_V_c*component_consumed_B_c/component_native_D_c。component_consumed_B_c是独立实测、与原生同状态/单位的实际消耗份额范围，已直接归属原始订单授权；原生D_c为独立完整组件来源范围。V_early_direct为唯一V_early_c合计，加上仅在component_native_V_c尚未包含时，独立恢复并按原始实际供应全部受益方组件计数仅一次分配的原始供应外包装阶段。这些直接原始份额不再乘队列/G/N份额。本固定包装路线原始数量为完整件计数，不是后来的废物kg。早期原生D、V、数量或责任中任一缺失均未完成。完成分支仅在有独立证据的实际完整备妥对象存在时建立：按完整对象材料来源范围恢复V_full_completed=raw_V_completed*adopted_B_completed/native_D_completed，其中只含归入这些已完成对象的组件。B_completed为目标责任前完整采用来源范围，D_completed为独立观察原生备妥对象计数；N_completed=completed_N_carton独立计该确切采用范围全部所有者已完成对象。逐资源/阶段证明direct_all_completed+V_common_completed=V_full_completed；V_completed_target=V_direct_completed_target+V_common_completed*G_carton/N_completed，直接完成原始份额不再次加权。如果没有已完成对象，完全不建立/计算完成来源D比值或G/N；独立恢复并保留早期资源。正完成共用来源若N_completed或D_completed缺失/非正即未完成。V_carton_total=V_early_direct+sum(不同实际完成来源的V_completed_target)，仅在最终normalise时除Q。实际完成时，不可变component_portion/阶段登记将同一份额从早期撤旧并迁入完成，保留原始责任/来源/旧Q更正；不得同时保留于两者。构造raw_V_completed=sum(来源范围已完成对象中原始份额的component_native_V_c*component_adopted_B_c/component_native_D_c)，再加仅在尚未包含时、按所述原始全部受益方组件计数分配的供应外包装来源阶段。component_adopted_B_c为零售队列责任前实际完整完成来源范围组件数量；必须有独立组件原生D/V及原始份额状态凭证。该组件恢复仅一次构造原始完成来源分子；后续完整对象原生采用B_completed/D_completed不重复组件或队列责任。现场打印/装配资源仅属facility，收货后实物去向仅属residuals。 | G_carton; component_native_V_c; component_consumed_B_c; component_native_D_c; original_authorisation_ID; component_portion_ID; raw_V_completed; adopted_B_completed; native_D_completed; completed_N_carton; V_direct_completed_target; V_common_completed; supplier_outer_carrier_ID; all_original_component_count; target_original_component_count; cp_carton | G_carton; V_early_direct; V_completed_target; V_carton_total |  |
| original_source | failed_original | F_original为当前F状态唯一原始箱计数；W_target=raw_V_W*adopted_B_W/native_D_W*F_W/all_N_W。B是F归属前完整来源范围，all_N_W独立覆盖该确切原始范围；不得再次乘F责任份额。该输入为原始完整箱计数，不是当前废物kg或由残差推断损失。 | raw_V_W; adopted_B_W; native_D_W; F_W; all_N_W; cp_original | F_original; W_target |  |
| inbound_source | failed_inbound; inbound_unfinished | 每个唯一已完成根r先恢复V_root_r=raw_root_V_r*adopted_root_B_r/native_root_D_r，其中B为F归属前完整原始根范围，D为独立原生完整根计数。s_F_r=F_loading_kg_r/all_loading_kg_r，来自冻结同状态原始装载重量；N_inbound_equivalent=sum(adopted_root_B_r*s_F_r)；逐个恢复根资源/阶段独立证明direct_all_r+V_common_r=V_root_r；I_complete=sum(V_direct_F_r+V_common_r*s_F_r)。V_direct_F_r为实际独立实测、原始F直接归属资源向量，不得再次乘s_F；s_F仅用于有证据的余下共用根资源。各子路段仅构造/核实V_root_r。未完成专属时钟j，h_j=(end_j-start_j)/3600；H_inbound_unfinished=sum(adopted_unfinished_B_h_j*reserved_F_kg_j/reserved_all_kg_j)；恢复V_full_j=raw_unfinished_V_j*adopted_unfinished_B_h_j/native_unfinished_D_h_j，并以同阶段预留kg共用驱动用allocation_source，直接实际资源单独保留。I_target=I_complete+I_unfinished；两者保留原始来源/责任/阶段版本，完成时替换重叠，不再次制造或重复除Q。 | raw_root_V_r; adopted_root_B_r; native_root_D_r; F_loading_kg_r; all_loading_kg_r; raw_unfinished_V_j; adopted_unfinished_B_h_j; native_unfinished_D_h_j; reserved_F_kg_j; reserved_all_kg_j; start_j; end_j; cp_inbound; V_direct_F_r; V_common_r | N_inbound_equivalent; H_inbound_unfinished; I_target |  |
| road_source | road_loaded; road_empty; road_idle; road_preexecution | 每个载货阶段B_loaded=measured_cargo_kg*measured_km/1000；g_target/g_all为实际装载关口外包裹m3份额。空驶B_empty=实际实测空驶km；待机和准备B_h=(end-start)/3600，来自唯一原始实物状态时钟；其g用同阶段原始预留m3，含取消/残余所有者。A_state=sum(B_state*g_target/g_all)，单位为该状态原生单位。各原始完整来源期间V在所有者层前仅恢复一次V_full=raw_V_stage*adopted_B_stage/native_D_stage；V_target=V_direct_target+V_common*g_target/g_all，并独立证明direct_all+V_common=V_full。载货量为按容积分配的当量t*km，不宣称是目标物品实物质量距离。原生来源/期间/状态D与完整B匹配实际阶段；直接归属向量不再次加权，根/路段/包裹身份防止复制来源。 | measured_cargo_kg; measured_km; start; end; g_target; g_all; raw_V_stage; adopted_B_stage; native_D_stage; V_direct_target; V_common; cp_road | A_road_loaded; A_road_empty; A_road_idle; A_road_preexecution; V_road |  |
| physical_waste | waste_case; waste_carton; waste_preparation | 各载体/状态net_kg=gross_kg-tare_kg；D_type为实际向外独立实测净kg合计，含真实退回后的毛再次发运，但不新造制造/报废。predicted_close=observed_open_kg+generation_kg+physical_return_kg+same_retained_portion_state_change_kg-dispatch_D_kg-confirmed_missing_kg。residual=observed_close_kg-predicted_close；正值为观察过剩，负值为短缺。每次状态变化为同一保留份额独立实测，非倒算平衡；残差启动调查，绝不创建排放、转移或来源份额。R及U保持独立匹配记录。 | gross_kg; tare_kg; observed_open_kg; generation_kg; physical_return_kg; same_retained_portion_state_change_kg; dispatch_D_kg; confirmed_missing_kg; observed_close_kg; cp_waste | D_waste_case; D_waste_carton; predicted_close; residual; D_waste_preparation |  |
| treatment_source | complete_treatment; carton_treatment; partial_treatment; receiver_nonprocessing; preparation_treatment | U_type为最终完全完成、匹配的唯一原始处理前份额合计；独立测同载体/状态全部来源完成D_U。归属前完整V_full=raw_V_full*adopted_B_U_kg/native_D_U_kg；依allocation_source及完整直接/共用证明，V_target=V_direct_target+V_common*U_target/U_all，U_all为该确切采用范围全部受益方已完成处理前kg的独立测量。部分专属生产线h_j=(stop_j-start_j)/3600，扣除明确另设时钟的中断；H_partial为实际目标所有者专属实物生产线小时合计；adopted_B_partial_h是队列归属前完整采用来源范围全部所有者专属批次生产线h合计，h_all独立覆盖该确切相同范围。部分来源先恢复V_full=raw_V_partial*adopted_B_partial_h/native_D_partial_h；由批次和时钟证明实际专属原始所有者，因此保留直接归属V而不再乘所有者份额；任何余下共用来源须独立实测同阶段预留批次h_target/h_all，并按V_target=V_direct_target+V_common*h_target/h_all。接收非处理H_receiver为按原始授权归属的实际目标所有者已消耗专属预留h合计；adopted_B_receiver_h为队列归属前完整采用全部所有者来源范围，h_all独立实测同范围；恢复raw_V_receiver*adopted_B_receiver_h/native_D_receiver_h，再按同一非处理阶段所有者h用完全相同直接/共用规则。早期直接归属消耗品即使尚无h或U仍保留实际来源数量，在原始接收来源分子内仅计一次，不得因零分母丢弃。正共用来源缺分母则完整性不成立。完全完成时，原始阶段登记替换先前部分/非处理重叠，保留原始早先时钟及旧Q谱系。 | completed_unique_U_kg; raw_V_full; adopted_B_U_kg; native_D_U_kg; U_target; U_all; start_j; stop_j; raw_V_partial; adopted_B_partial_h; native_D_partial_h; raw_V_receiver; adopted_B_receiver_h; native_D_receiver_h; h_target; h_all; V_direct_target; V_common; cp_treatment | U_waste_case; U_waste_carton; H_partial; H_receiver; V_treatment; U_waste_preparation |  |
| payment_preexecution_source | payment_preexecution | 在实际请求execution_start 关口，把同一原始供应方资源登记划分为执行前与确切已执行操作阶段；共用供应方资源阶段先按各原始请求实际承诺处理器容量预留h分至各阶段，含取消/无事件/闲置/残余预留，有独立实测完整全部阶段同单位分母。不得用后续事件计数分配执行前资源。执行前区间i的h_i=(preexec_end_i-preexec_start_i)/3600；H_payment_preexecution为实际目标原始请求专属已消耗容量h合计。native_D_preexec_h为同来源/配置/期间/执行前状态全部来源实物请求容量小时的独立测量，adopted_B_preexec_h为队列责任前完整采用全部所有者范围。V_full=raw_V_preexec*adopted_B_preexec_h/native_D_preexec_h仅恢复一次。直接原始请求资源保留为V_direct_target；独立证明的余下V_common仅按同状态实际reserved_request_capacity_h_target/reserved_request_capacity_h_all分配一次：V_target=V_direct_target+V_common*reserved_request_capacity_h_target/reserved_request_capacity_h_all。证明direct_all+V_common=V_full。即使其他所有者有已执行事件，无事件/取消原始所有者仍可识别。纯未来未消耗预订的已观察消耗h为零，不是假定活动为零；正资源缺原生D/所有者/时钟即未完成。事件计数向量由供应方阶段划分后的互斥已执行阶段构建，在事件计数责任层不再按时间加权。 | preexec_start_i; preexec_end_i; raw_V_preexec; adopted_B_preexec_h; native_D_preexec_h; reserved_request_capacity_h_target; reserved_request_capacity_h_all; V_direct_target; V_common; cp_payments | H_payment_preexecution; V_payment_preexecution |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| quality_identity | 所有清单行 | 各选定流必须为所述单一实际对象/服务/状态/方向/类型及确切属性/单位。UUID绑定须独立直读适用公开记录、正式双语名及参考属性/单位链；仅核实Count/Mass支持不构成服务/材料流绑定。缺失流/供应方/来源保持未绑定candidate，逐行确切身份/来源门槛通过前阻止完成数据集。 | 直读状态/名称/类型/属性/单位/介质证据及原生完整来源；不虚构UUID |
| quality_metrology | 所有清单行 | 重量、几何、表计/计数器及时间均采实际仪器ID、量程、校准/溯源、不确定性、时间戳同步、观察频率及每个数据缺口；基准/校准资源在确切完整父来源内具有实际来源/能源/生命周期责任。背景温度记录器不能证明未观察连续时段合规；本方法不设虚构数值公差/频率/合规区间。缺计量或不可能闭合即未完成，须现场修正而非估零。 | 校准/能源/来源记录、原始端点、误差/缺口覆盖、独立实物及全所有者核对 |
| quality_complete | 所有清单行 | 本方法不宣称已取得实际供应方、场址、接收方、数量或合格合同。数据集完成前，各使用卡须取得完整来源V及独立原生D、实际全部所有者分母、原始gate/条款、现场数量、不存在证据及残差解决；not_applicable须路线范围不存在证明。保留未完成原始池、原始版本和不确定性。双语源及解析规则/卡/协议完整比较不同于科学审查和现场资格确认。 | 逐行明确责任人与完成证据的完整来源/现场/绑定/不存在清单 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_route | foreground_validation | 若确切原封产品/包装、英国本土私人非营业Internet到门路线、实际订单条款/冲突解决、发运/验收/退回历史、独立Q及增量S/F/T/O W/I约定未满足boundary_product至original_responsibility，不得接受其为完整结果。不得把本PCR扩至整个leaf或以自提替代。 |  |
| validate_quantities | foreground_validation | 每个实际必要卡须具有同参考量/基准、具名可执行协议、原始分子及最终仅一次/Q、固定原生来源D与V、正确方向/类型/属性/单位和互斥阶段/责任历史。查直接全部+共用=完整、全部驱动闭合、逐实例累计寿命份额及无未知置零/二次因子/未完成正分母。有效指纹不证明这些事实。 |  |
| validate_fate | foreground_validation | 独立核实物D/退回/R/U、在持载体库存及残差符号、唯一原始份额、实际完全/部分/非处理阶段及来源/运输关口责任。当前D=0仍保留历史U；U=0仍保留部分/非处理/早期消耗品。未完成/未知泄漏、来源、绑定、计量、条款冲突、去向或残差均阻止完整适用；要求实际修正并保留全部活动。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 确切原封箱路线的增量零售服务数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 同确切产品/包装/状态、私人非营业Internet到门路线及增量W/I约定，且实际来源合格、Q最终有效 |
| excluded_use | 含商品制造的结果、饮料制造/使用、其他状态/路线/整个leaf、现场/来源/UUID未解决结果、发布/科学批准 |
| required_metadata | 实际队列、原始ID/责任版本、SKU/标签/批次、gate/条款解决、来源/原生D/V/组件/阶段范围、Q修订及协议原始证据 |
| required_quality_disclosure | 每项未解决身份、供应方/现场/计量/不存在/去向/条款缺口、未完成原始活动池、排除的消费者使用/独立退回、来源不确定性及有符号残差 |
| update_trigger | 任何实际标签/SKU/条款/供应方/来源配置/gate/状态/责任/寿命/验收/退回/去向或测量更正；替换全部原始历史及下游Q后代 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-cpc623 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/623 | 原始新货远程订购及顾客门口的组边界；非场址或定量来源 |
| un-cpc62326 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62326 | 原始列举饮料组241/242/243/244；较窄软饮料服务范围 |
| dash-lemon | official_guidance | https://dash-water.com/products/lemon-sparkling-water?variant=16428855099462 | 厂家产品/形态/12罐标称330ml页面及网上购物车；须实际包装/批次，不作实际库存、质量、营养因子或交易 |
| dash-delivery | official_guidance | https://dash-water.com/pages/delivery-info | 厂家英国配送、仓库发运/邮件跟踪和不退货说法；与dash-terms冲突须按实际订单解决 |
| dash-terms | official_guidance | https://dash-water.com/pages/terms-and-conditions | 厂家收悉与发运接受之别、取消、从收货起14天/未开膜退货条款；不作法律意见或全部现行合同证明 |
