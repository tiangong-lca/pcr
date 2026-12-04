---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 原封山核桃烟熏木片袋专门实体店零售

## 1. 范围与适用性

本候选方法覆盖未处理无调味食品烟熏用山核桃木片原封袋，实际木种组成及干燥状态经核实，实体专门柜台零售，适用受支持的scope_admission及class_scope规则。品牌SKU条码、地区批次、实际山核桃分类身份纯度、木片制备干燥水分、净装量体积及袋BOM为g字段，不设Weber17143/美国/192立方英寸/0.003m3默认值。商品名不证明拉丁物种或100%纯度，逐来源核实准入木材及无添加处理。案例gtin13实为12位须实袋供方核对，不编已核GTIN。原袋一服务；体积松密度水分质量仅实际同态测量换算，无燃烧浸泡开袋及木炭颗粒劈柴石油LPG核燃料，保留实际电阻供暖电子柜台。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products |
| classification_refs | CPC3.0 62291：固体、液体、气体燃料及相关产品的专门店零售服务；较窄木片子集 |
| covered_products | 未处理无调味食品烟熏用山核桃木片原封袋，实际木种组成及干燥状态经核实，实体专门柜台零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 其他木种组成混配添加处理、炭颗粒劈柴、散装重包浸泡；石油LPG核燃料、燃烧制备及route_gates所排渠道 |
| representative_product | Weber 17143 原封山核桃木片；厂家所报条码077924051517（gtin13字段含12位，待实袋核对）；美国标签192cu.in.(0.003m3)；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 有人柜台到店零售，电阻供暖和电子支付；原袋不打开 |
| market_state | 干燥原封完整袋；实物标签与地区/修订/批次相符 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 私人非经营性最终消费者的原封整袋柜台零售服务 |
| 数量要求 | 一次最终有效完整袋交付 |
| 性能要求 | 按 scope_admission、route_gates、final_acceptance 验收；名义体积不作为实测数量 |
| 使用寿命或周期 | 一个明确资料期间，含原货/来源完整历史及晚退回修订 |
| reference_flow_link | retail_output |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 一袋 原封山核桃烟熏木片的专门店零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | SKU;GTIN;region;revision;lot;seal_state;site;channel;customer_purpose;period;Q;source_versions;return_cutoff;uncertainty |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_output | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 采用 cp_goods 计数最终有效完整袋服务事件；不得用标签体积推算质量。 |
| common_basis | all inventory rows |  |  | 全部行采用每参考流；先计算分子及归属，再仅除 Q 一次；未知阻止完整性。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 零售商收到供应商原封完整袋；按 goods_responsibility 恢复失败原货 W/I |
| starting_condition_role | 产品进入增量零售服务的起始条件 |
| product_classification_scope | 仅 scope_admission 中的木片子集 |
| recursive_input_rule | 同类服务不得递归代替原货来源；退回/转移延续原谱系 |
| upstream_dataset_requirement | 按 goods_responsibility、asset_scope、contained_stages 的实际独立原生 B/D/V |
| disclosure | 申报实际门、全部系统、所含/排除阶段、原货及来源版本、不确定性与未完成状态 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| scope_admission | all inventory rows | 准入未处理无调味山核桃烟熏木片原封袋，逐批供应原声明及实际地区标签BOM核实物种组成纯度、制备干燥水分。品牌编码标称体积装量地区依实际g变化，不设Weber17143/192立方英寸/美国门槛。商品hickory不证明唯一物种纯度水分密度袋比例或环境因子，须实际木材身份无添加处理证据及原包装状态，未知冲突阻断。仅对Weber案例gtin13字段12位，核对实袋可追溯供应ID，不声称已核GTIN13。保持312木片较窄子集，排除其他木材组成处理、炭颗粒劈柴散装重包浸泡、石油333/LPG334/核燃料及顾客燃烧使用。网页不证明分店库存交易或实际来源因子；保留有人实体柜台无开袋及route_gates方法。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | `weber-hickory-17143` |
| class_scope | all inventory rows | 可复用类别：未处理无调味食品烟熏用山核桃木片原封袋，实际木种组成及干燥状态经核实，实体专门柜台零售。品牌SKU条码、地区批次、实际山核桃分类身份纯度、木片制备干燥水分、净装量体积及袋BOM为g字段，不设Weber17143/美国/192立方英寸/0.003m3默认值。商品名不证明拉丁物种或100%纯度，逐来源核实准入木材及无添加处理。案例gtin13实为12位须实袋供方核对，不编已核GTIN。原袋一服务；体积松密度水分质量仅实际同态测量换算，无燃烧浸泡开袋及木炭颗粒劈柴石油LPG核燃料，保留实际电阻供暖电子柜台。 采集前按厂家/场址/地区、实际配方及物种/材料身份、制造/保存路线、批次、原包装/BOM/封口、标称及实测净/毛装量、放行储存/保质期和验收规格固定同质配置g。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | weber-hickory-17143; un-cpc3-62291 |
| route_gates | retail | 拟采用有人值守的到店专门柜台销售、干燥室内货架、手动推车搬运、LED照明、电阻供暖、自然通风、平板POS固定线路联网、电子支付和电子收据路线；不开原袋、不另给消费者购物袋。起点为零售商收货门，终点为最终验收的整袋柜台交付及零售商负责的残余物和支持阶段。排除成功原货的制造、批发/经营性购买（即使购买者自用）、网购/邮购/电话订单、送货、消费者运输、食品制作、木片燃烧及消费者寿终。使用前必须取得实际现场、服务商和客户证据。 |  |
| route_completeness | all inventory rows | 绘制完整期间、全部房间/房东/共享/临时/待机/闭店来源和所有服务系统。纳入电阻供暖，不假设其不存在。资格要求证实不存在服务于本路线的燃烧、制冷剂、强制空气调节、打印、额外包装及破坏性试样；未知即不完整。实际不同系统、材料或释放必须在完整性成立前单独识别卡、数量、物种及介质，并修订审查范围，不得填零或泛化为残余物。目视检查不能证明连续温湿度合规；不得采用无来源存储限值或插值批准。 |  |
| goods_responsibility | failed_original | 原货采用互斥状态 S（最终有效私人零售验收）、F（不可恢复损失/废弃）、T（持续实物退回/转移）、O（未结保管）；在原供应商发出门处每个原货只数一次。独立供应商原生计数 D_W 与来源规模 B_W 恢复 W=(B_W/D_W)*V_W；W 覆盖该门处完整原袋/木片及原应归属运输包装的制造。入库 I 用独立计量的原供应商至收货运输及其 B_I/D_I/V_I 和确切所含阶段恢复。增量服务中 S 排除 W/I；F 仅恢复一次 W+I；T/O 保留原待定责任及完整历史。后续合格转售不再次制造同一原货。F 不得用库存残差填充。 |  |
| asset_scope | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin | 仅准入独立取得的运营资产；未经独立审查的谱系方法不得把待售货转作资产。每卡覆盖实际完整实例/BOM/来源，不得当作主要金属。完整原生 V_a 仅含一次制造、初装及终端拆卸/收集/运输/处理阶段；运行、维修和校准排除并另列清单。保留阶段登记和未来终端不确定性。实际终端、来源和寿命修订必须替换所有原所有者份额及旧 Q 历史，不得再向退休时所有者收费。多实例不得任选一个代表来源。 |  |
| contained_stages | network;payment;payment_capacity;maintenance;calibration;sanitary;goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | 四张废物载体卡仅按实际形成/移动量计量；实际同状态零移动必须有完整原始台账或缺席证明，不以未知填零。瓦楞纸箱/聚乙烯膜身份由每批实际供应方材料声明和原包装标记相互核验；不符的实际材料不得套用本卡。完整命名服务商来源仅在取得实际合同边界、独立于目标量计量的原生单位 D、原始 B/来源规模、完整来源 V 和阶段计量后适用。必须取得实际公用工程、资产/BOM/寿命、维修/零件、人员、运输、残余物及终端子记录并守恒恢复；费用或不透明向量不合格。服务商侧资源只含一次；门店自有资产/电力排除于服务商 V 之外。确切范围/阶段修订替换原 V，经原 B/D 及旧所有者传播；D 仅随独立计量修订改变。实际供应商及合格合同仍待取得。 |  |
| component_stage_ownership | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin;sanitary | 固定构件及阶段责任：building 只含零售店结构壳体（承重、地基/地板、屋顶、墙及壳体固定供配电分配线）和这些构件的初装/终端阶段；rack/counter/trolley/tablet/router/light/heater/scale/broom/bin 各自完整BOM、制造/初装/终端均归同名卡，明确从壳体来源剔除，不得另保留整栋已含设备来源。sanitary 完整来源只含卫生区结构份额、卫生器具/专用管线、供水/皂液/清洁/污水/电力/维护及其终端，排除上述已归属门店设备和门店壳体份额。先按 actual component_ID 与 original_stage_ID 原生B/D恢复每个完整构件来源；可物理独立构件直接归属实际区。跨门店/卫生/其他区不可分结构用实测全部受服务净地面 m2 的固定份额划分每一原构件/阶段一次；分母含全部区，不对未知重归一。形成的门店壳体 V_a 只覆盖其实际区域，asset_history 的面积/寿命也用该相同区域；卫生提供方只可包含同一原构件来源登记的卫生份额。一个共享构件不得产生两个互不关联的整件来源。原BOM/来源拆分和逐阶段全所有者闭合证明是准入条件，不允许后续建模任选。 |  |
| metrology_contract | calibration;cp_assets;cp_energy;cp_goods;cp_carriers;cp_services;cp_treatment | calibration 卡为一种专属零售计量作业服务，原生单位为同一实际配置完整作业的外层占用 h；不是按测绘点数、秤校准次数、技术员h或不同仪器h求和。计量服务方以 campaign_ID、完整配置/BOM、专属资源占用开始/结束/释放记录，覆盖实际几何测绘/称量/仪表读数/例行时基验证，并纳入所用长度仪、参考砝码、时钟、校准/参考材料、实际人员personh、能源及运输/残余物的独立来源子记录。全部零售商范围的实际测量仪器/参考/时基按 instrument_ID 和测量 record_ID 唯一归属原作业；进行中/准备/等待/失败/闭店待机实际占用必须保留；仅未来预订不算实际消耗。门店自有scale资产归scale、其门店电耗归electricity，不在本服务来源重复；本服务仅纳入自有服务方参考/现场仪器及作业资源。现场员工做同一读数仅为同一测量事件视图，不制造第二作业。上游供应商/服务商/接收方计量（包含原生D/参考/时钟校准及能耗）仅归其相应完整 W/I/V_a/V_j/V_full_j/V_Hj 来源一次，从零售商作业排除；各外部仪器/阶段保留实际原 source_ID/record_ID 及所含资源证据。一个实际共享阶段按已记录守恒所有者图分配，不得变成第二次作业收费。各协议零售商范围所需日常/连续时基资源必须覆盖完整观察期和实际占用，缺合同/子来源/校准/能量状态/时间覆盖即不完整，不宣称已取得该合同。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 柜台零售及支持 | required | 合格路线 | 零售服务生产 | 每参考流 |
| residual | 残余物管理 | required | 全部实际残余物及历史未结阶段 | 物理载体及处理服务 | 每参考流 |

### 过程：柜台零售及支持（`retail`）

#### 输入

##### 产品流

###### 供应商发出门处的原始完整 原封山核桃烟熏木片袋（`failed_original`）

仅对不可恢复失败原货记录责任输入；对象是原始完整商品，不是当前废物质量。

- 选定流：供应商发出门处的原始完整 原封山核桃烟熏木片袋
- 流属性/单位：物品数量 / Item(s)
- 数量规则：F / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`

###### 零售店结构壳体全寿命供给（`building`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实测室内净地面面积；包含占用、通道、预留和闲置多边形。

- 选定流：零售店结构壳体全寿命供给
- 流属性/单位：面积 / m2
- 数量规则：sum_a(f_a * area_a) / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整钢制货架全寿命供给（`rack`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：各实际 shelf_level_ID 的净承托多边形；层内求并集并扣孔，所有实际层求和，即使 XY 重叠。

- 选定流：完整钢制货架全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整销售柜台全寿命供给（`counter`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实测柜台台面预留多边形。

- 选定流：完整销售柜台全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整手动补货推车全寿命供给（`trolley`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际物理推车的预留设备小时。

- 选定流：完整手动补货推车全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整支付平板全寿命供给（`tablet`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际物理平板的预留设备小时。

- 选定流：完整支付平板全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整网络路由器全寿命供给（`router`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际路由器时钟小时按所有连接所有者同时端点预留小时划分。

- 选定流：完整网络路由器全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整 LED 灯具全寿命供给（`light`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际灯具预留设备小时按实测服务净地面面积划分。

- 选定流：完整 LED 灯具全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整电阻式电暖器全寿命供给（`heater`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际电暖器预留设备小时按实测服务净地面面积划分。

- 选定流：完整电阻式电暖器全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整称量秤全寿命供给（`scale`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际秤预留设备小时，包含校准及闲置可用时间。

- 选定流：完整称量秤全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整干扫扫帚全寿命供给（`broom`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际扫帚预留设备小时。

- 选定流：完整干扫扫帚全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 完整带盖废物桶全寿命供给（`bin`）

每个来源对应一个实际完整资产实例，包含原始制造、安装和终端供给，排除运行和维修。固定暴露驱动：实际桶预留设备小时按各事件区间独立计量的同状态所有者在桶载体 kg 划分。

- 选定流：完整带盖废物桶全寿命供给
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_a f_a / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_assets`

###### 电力，交流电（`electricity`）

实际门店设备、照明及电阻供暖使用点的交流电；供应方、电压及组合另行申报。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：3.6 * E_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_energy`

###### 固定线路数据连接可用服务（`network`）

实际消耗的连接可用小时；来源包含服务商侧网络运行及资产，不含门店平板、路由器或电力。

- 选定流：固定线路数据连接可用服务
- 流属性/单位：时间 / h
- 数量规则：H_network_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 电子支付处理尝试（`payment`）

一次有独立实际处理开始记录的原始请求，包含执行后失败结果；重试必须有另一个真实 request_ID 和处理开始。已接收但从未实际开始处理的请求不计执行尝试，其实际消耗保留在 payment_capacity。

- 选定流：电子支付处理尝试
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_payment_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 已消耗的非处理支付容量（`payment_capacity`）

执行前或中断期间实际消耗的容量；未来预订不是已消耗资源。

- 选定流：已消耗的非处理支付容量
- 流属性/单位：时间 / h
- 数量规则：H_capacity_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 专属零售资产维护到场服务（`maintenance`）

从派出至释放的专属原始技术员人时，包含实际行程、准备、失败维修及等待；完整来源包含实际零件、工具、能源及其去向。

- 选定流：专属零售资产维护到场服务
- 流属性/单位：时间 / h
- 数量规则：H_maintenance_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 专属零售计量作业占用服务（`calibration`）

实际专属零售计量作业外层时钟小时；完整来源包含现场几何测绘、秤校准、例行称量/读数验证、日常时基/计时、长度仪/砝码/参考仪器及其校准、能源、运输、准备、待机和失败。不是秤校准台小时替代其他仪器活动。

- 选定流：专属零售计量作业占用服务
- 流属性/单位：时间 / h
- 数量规则：H_calibration_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

###### 员工卫生设施可用服务（`sanitary`）

卫生设施实际可用小时，完整来源涵盖建筑及固定装置、水、皂液、清洁、污水处理、电力和维护；与门店净地面及门店用电分开。

- 选定流：员工卫生设施可用服务
- 流属性/单位：时间 / h
- 数量规则：H_sanitary_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_services`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 一袋 原封山核桃烟熏木片的专门店零售服务（`retail_output`）

向私人非经营性最终消费者完成一次最终有效整袋交付；不代表制造、消费者出行或使用阶段燃烧。仅在实际独立采集的 Q>0 时，本卡参考数量为 Q/Q=1 Item(s)。

- 选定流：一袋 原封山核桃烟熏木片的专门店零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_goods`

##### 废物流

##### 基本流

### 过程：残余物管理（`residual`）

#### 输入

##### 产品流

###### 废弃 山核桃烟熏木片 袋载体的完成处理服务（`goods_treatment`）

按独立计量、完成所有必要终端阶段的唯一原始处理前份额 kg 计；服务商来源仅恢复一次完整收集、运送和处理。

- 选定流：废弃 山核桃烟熏木片 袋载体的完成处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_goods_treatment_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`

###### 瓦楞纸箱的完成处理服务（`carton_treatment`）

按独立计量、完成所有必要终端阶段的唯一原始处理前份额 kg 计；服务商来源仅恢复一次完整收集、运送和处理。

- 选定流：瓦楞纸箱的完成处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_carton_treatment_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`

###### 聚乙烯拉伸膜的完成处理服务（`film_treatment`）

按独立计量、完成所有必要终端阶段的唯一原始处理前份额 kg 计；服务商来源仅恢复一次完整收集、运送和处理。

- 选定流：聚乙烯拉伸膜的完成处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_film_treatment_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`

###### 地面干扫物的完成处理服务（`sweep_treatment`）

按独立计量、完成所有必要终端阶段的唯一原始处理前份额 kg 计；服务商来源仅恢复一次完整收集、运送和处理。

- 选定流：地面干扫物的完成处理服务
- 流属性/单位：质量 / kg
- 数量规则：U_sweep_treatment_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`

###### 专属未完成载体管理占用服务（`partial_treatment`）

完成前的实际专属完整载体管理job外层占用时钟，包含运送、接收前、等待、中断及部分处理；U 为零仍保留。

- 选定流：专属未完成载体管理占用服务
- 流属性/单位：时间 / h
- 数量规则：H_partial_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_treatment`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 废弃 山核桃烟熏木片 木片袋载体（`goods_discard`）

发运时单独识别的一个物理完整载体；组分及所含木料不得再次列作排放。这是总发运 D，不是接收量 R 或处理量 U。

- 选定流：废弃 山核桃烟熏木片 木片袋载体
- 流属性/单位：质量 / kg
- 数量规则：D_goods_discard_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_carriers`

###### 废弃瓦楞运输纸箱（`carton_discard`）

发运时单独识别的一个物理完整载体；组分及所含木料不得再次列作排放。这是总发运 D，不是接收量 R 或处理量 U。

- 选定流：废弃瓦楞运输纸箱
- 流属性/单位：质量 / kg
- 数量规则：D_carton_discard_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_carriers`

###### 废弃聚乙烯运输拉伸膜（`film_discard`）

发运时单独识别的一个物理完整载体；组分及所含木料不得再次列作排放。这是总发运 D，不是接收量 R 或处理量 U。

- 选定流：废弃聚乙烯运输拉伸膜
- 流属性/单位：质量 / kg
- 数量规则：D_film_discard_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_carriers`

###### 零售地面干扫物（`sweep_discard`）

发运时单独识别的一个物理完整载体；组分及所含木料不得再次列作排放。这是总发运 D，不是接收量 R 或处理量 U。

- 选定流：零售地面干扫物
- 流属性/单位：质量 / kg
- 数量规则：D_sweep_discard_pool / Q
- 数值来源模式：calculated_value
- 适用范围：site_specific
- 归一化基准：每参考流
- 基准类型：reference_flow
- 证据类型：calculated_from_collection
- 采集协议：`cp_carriers`

##### 基本流

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| subdivide_first | all inventory rows | 优先采用物理专属细分。每个来源事件保留 source_ID、不可变原始 ledger_ID/record_ID、owner_pool_ID 及版本。共享建筑/电暖器/灯具/通道采用实测服务净地面多边形 m2*h 与固定产品预留图，包含闲置/空置/失败空间；货架用各净层承托 m2*h；柜台用净预留台面 m2*h；推车/平板/秤/扫帚用实际物理设备预留 h；路由器/网络用全部端点设备预留 h；废物桶按各事件区间独立称量的同状态所有者在桶 kg，空容量按固定废物区所有者图预留。全所有者分母为同单位总和，包含全部失败、闲置、预留及非目标所有者；不得按收入或对未知份额重新归一化。 |  |
| asset_history | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin | 对每个物理 a 和互斥区间 i，duration_i=end_i-start_i，h_i=duration_i/3600；e_a_pool=sum_i(h_i*actual_geometry_or_device_extent_i*owner_share_i)。区间必须恰好闭合一个实际资产外层时钟，不得重复整期时钟。预期 L_a 为独立有据的寿命暴露，与几何、层或设备维度相同；f_a_pool=e_a_pool/L_a。L_a>=实际累计暴露，sum_all_periods_owners f_a<=1。建筑物理量=sum_a(f_a*area_a)；其他资产卡物理量=sum_a f_a；环境量均为 sum_a(f_a*V_a)。每个 a 保留自己的 V_a 来源。L、来源或最终实际寿命修订替换全部历史所有者归属、保留有符号修正并传至旧 Q；未归属残余保持不完整。 |  |
| fixed_service_drivers | network;payment;payment_capacity;maintenance;calibration;sanitary;partial_treatment | 网络消耗 h 按所有实际端点预留 h 归属；支付执行尝试按原货/请求所有者归属，包含拒绝和重试；已消耗非处理容量 h 按原始预留终端设备 h 归属，不按成功尝试归属。专属维护/校准经资产固定暴露图归属原请求资产所有者；即使维修未完成也保留行程、准备、等待及失败时钟。卫生设施 h 采用全部使用者 personh 预留台账：员工 person_ID 必须匹配原 shift_ID，再将员工工作时间分到池；客户/访客必须有独立访问/使用时钟，不得借用员工班次。门店员工时间轴包括收货、搬运、行政、检查、清扫、失败及闲置预留，不使用工资因子，不纳入通勤或食物。正来源若无分母或分母非正即不完整，不得丢弃。 |  |
| goods_origin | failed_original | 逐个原始来源用独立原生 W、I 恢复失败原货，再仅应用一次各原货 F 所有者并仅除 Q 一次。入库运输固定采用专属、货物质量约束货运：载货 t*km 按独立实测托运质量份额归属并含所有货物；空驶重定位 km、怠速 h 按这些同一实测发运质量形成的原完整往返请求所有者份额归属，保留失败/未卸货路段。原生运输 B/D/V 必须分保载货、空驶、怠速阶段，不得强行放入 t*km 或与 W 包含阶段重复。正空驶/请求来源没有有效发运质量分母即不完整。退货/转移延续原来源历史，不重新制造入库。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | failed_original;retail_output | 原货和交易事件台账 |orig_ID;SKU;GTIN;region;revision;lot;seal_state;transition_ID;from_presence;to_presence;cause;qualified_config;presence_open;presence_close_observed;wood_species;composition;additives;treatment_drying_state;bag_material;barcode_field_conflict;event_ID;time;customer_purpose;acceptance;physical_movement;financial_status;S;F;T;O;B_W;D_W;V_W;B_I;D_I;V_I;owner_pool_ID;version;configuration_g;manufacturer_site_ID;actual_taxon;purity_declaration_ID;drying_route;moisture_fraction;moisture_basis;moisture_method_ID;moisture_evidence_ID;sample_as_received_kg;sample_dry_kg;original_net_kg;original_gross_kg;original_volume_m3;bag_BOM_ID |收货员在供应商门及零售收货处固定原ID/计数和标签照片；收银员记录实际交付/拒收/退回/撤销/纯价格修订，独立匹配计数及客户用途证据。供应商提供完整原生来源和入库阶段记录、全部托运所有者实测质量/路程/怠速时钟。 供应商来源保管人记录实际同批分类物种/组成/纯度、无添加处理证据、制备/干燥路线及原袋BOM；收货人把实际原封批次/标签与这些声明匹配。原始净/毛质量及实际体积是分别实测量，各留状态、gate、仪器、不确定度及原证据。记录实际水分比例、湿/干基、供应商测量方法及其实际校准/终点证据；来源须干/收货态换算时，按其有据方法独立计量匹配的供应商代表样收货态kg和干kg，w_wet=(as_received_kg-dry_kg)/as_received_kg，dry_mass=as_received_mass*(1-w_wet)。样品/批次/状态或方法未知即不完整；不得由商品名/标签体积发明密度、水分因子或数值干燥终点。供应商测试资源保留原W来源，不拆开零售待售袋。 | 物品数量 Item(s)；入库 kg/km/h 及来源原生单位 | 逐事件及来源修订 | 完整池及所有原历史后代 | 供应商门至柜台及原入库来源 | 每参考流 | 计数闭合、封口照片、原来源/交易记录及经校准入库质量/路程时钟 |
| cp_assets | retail | building;rack;counter;trolley;tablet;router;light;heater;scale;broom;bin | 实例BOM和暴露历史 | asset_ID;row_ID;BOM;component_ID;original_stage_ID;served_zone_ID;served_net_floor_m2;V_a;area_a;shelf_level_ID;polygon;holes;start_i;end_i;owner_share_i;actual_geometry_or_device_extent_i;L_a;source_ID;original_stage_ID;ledger_ID;record_ID;owner_pool_ID;version | 资产保管员用经校准长度仪测各几何/层，在所有者每次变化时记录连续原物理区间预留及独立预期寿命证据；记录维修/退休和来源修订。多实例卡必须逐实例保留。计量参考物/时钟及现场测绘资源按 metrology_contract 纳入实际专属计量作业来源，不得视作免费，也不以台秤校准台小时替代。 | 几何 m2；时钟 s；设备范围1；寿命 m2*h 或 deviceh；资本物品数量 Item(s) 或面积 m2 | 每次所有权/几何/来源/寿命变化 | 完整原始及累计全寿命历史 | 全部资产及所有服务共享/闲置所有者 | 每参考流 | BOM/原生全寿命来源、经校准几何/时钟记录、完整区间及全所有者闭合 |
| cp_energy | retail | electricity | 仪表分段台账 | meter_ID;segment_ID;reading_start;reading_end;start;end;correction_true_minus_indicated;contained_submeter_ID;owner_clock;provider;voltage;source_ID;ledger_ID;record_ID | 能源责任人在边界/重置/更换及所有者变化时读取同一仪表，保留实际仪器校准/不确定性及独立确证的包含关系图。仅有确切阶段证明时排除服务商已含阶段用电。 | 电量 kWh；修正 kWh；时钟 s | 逐段边界及重置 | 完整池含闭店时间 | 全部服务零售商及房东线路 | 每参考流 | 原仪表照片、校准资源/来源状态、无缺口及来源/所有者对账 |
| cp_services | retail | network;payment;payment_capacity;maintenance;calibration;sanitary | 原生来源和原服务时钟台账 | source_ID;source_period;source_member_ID;configuration;connection_ID;processing_start;capacity_slot_ID;worker_ID;campaign_ID;facility_ID;job_ID;instrument_ID;measurement_record_ID;component_ID;contract_ID;original_stage_ID;B_j;D_j;V_j;start;end;request_ID;execution_status;endpoint_ID;asset_ID;person_ID;shift_ID;visit_ID;owner_pool_ID;share_j_pool;ledger_ID;record_ID;version | 零售服务责任人建模前取得服务商原生原始来源；支付商分别记录原请求执行与已消耗非处理时钟；IT记录每个端点预留；技术员记录实际personh；计量运营方记录 metrology_contract 的实际原作业外层时钟；卫生运营方独立记录设施可用时间及使用者预留，匹配员工班次并单列访客时钟。计量/校准/标准物/能源/运输及部分来源均有明确阶段ID。 | network 为连接h；capacity 为已配置容量槽h；maintenance 为personh；calibration 为已配置作业h；sanitary 为设施h；payment 为物品数量 Item(s)；来源原生单位 | 逐原请求/时钟边界及来源修订 | 完整服务来源期及保留历史 | 服务商侧阶段及所有实际所有者 | 每参考流 | 实际合同和原生来源阶段清单、独立计量D、可追溯时钟/校准及全所有者来源守恒 |
| cp_carriers | residual | goods_discard;carton_discard;film_discard;sweep_discard | 实物载体移动和库存台账 | carrier_ID;portion_ID;state;material_declaration;material_label;original_goods_ID;open_kg;generated_kg;physical_return_kg;measured_same_retained_portion_state_change_kg;dispatched_kg;confirmed_missing_kg;independently_observed_close_kg;owner_pool_ID;dispatch_ID;ledger_ID;record_ID | 废物保管员用经校准秤和实测皮重，在形成/发出/退回及库存边界独立称量同状态所有者份额；标识含内含物的完整载体，并单独计量公共包装用途份额。实际接收记录有自己的来源并链接发运；同一移动的两个视图读取同一不可变 ledger_ID/record_ID。 | 声明当前状态 kg | 逐移动及独立期初/期末盘点 | 完整池及退回历史载体 | 零售商实物保管至发出 | 每参考流 | 毛重/皮重/状态、校准、匹配ID、独立期末及有符号差异调查 |
| cp_treatment | residual | goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | 独立接收、完成及专属阶段时钟 | dispatch_ID;receiver_record_ID;portion_ID;source_period;source_member_ID;configuration;job_ID;original_stage_ID;U_j;D_Uj;V_full_j;B_Hj;D_Hj;V_Hj;start;end;original_owner_share_j_pool;source_ID;ledger_ID;record_ID;version | 接收方独立计量接收量及原处理前份额，并确认实际最终完成阶段。服务商计量每个专属部分来源时钟/车辆/处理线及原始错误/缺口覆盖，并独立计量原生参考，保留拆分/合并及退回份额。合同固定收集/运送/准备/等待/处理/终端阶段登记及单一所有者。不得从回执或发出推断完成。 | D/R/U 为明确状态 kg；专属完整作业h；来源原生单位 | 逐接收/退回/阶段边界/完成及修订 | 全部历史份额直至最终闭合 | 发出经独立接收方至最终处理 | 每参考流 | 独立原生完成及来源记录、原时钟/仪表/校准、阶段及份额谱系、无部分/完整阶段重复 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| final_acceptance | retail_output | Q = sum_current_valid_unique_original_bag_acceptances。每个合格完整袋为一个事件。实物退货、无移动全额撤销及拒收取消相应验收；有效交付的纯价格调整/部分退款不取消。后续同原货合格转售恢复一个当前验收，绝不同时计两个。纯财务修订不得虚构实物移动。重分类替换原 Q、去向、支持及 W/I 历史，保留全部历史资源及所有者版本。Q=0 保留实际总量但不能归一化。retail_output 的实际数量为 Q/Q=1 Item(s)，Q>0 才成立。 | orig_ID;event_ID;customer_purpose;acceptance;physical_movement;financial_status;owner_pool_ID;version;cp_goods | Q |  |
| meter_segments | electricity | 每个同仪器无重置段 E_seg=reading_end-reading_start+correction_true_minus_indicated。独立观察重置/更换端点；不得跨仪表相减或再加重置修正。E_total=sum E_seg。只减确证包含的子表一次，不得减独立互斥仪表。直接设备计量按实际所有者时钟归属；共享照明/供暖按服务地面 m2*h；路由器按端点 deviceh；员工、服务、闭店消耗均按固定预留归属。E_pool 为归属 kWh；3.6 仅作一次 kWh 到 MJ 换算。缺校准/覆盖即不完整。 | meter_ID;segment_ID;reading_start;reading_end;correction_true_minus_indicated;contained_submeter_ID;owner_clock;cp_energy | E_pool |  |
| native_services | network;payment;payment_capacity;maintenance;calibration;sanitary | 对来源 j 独立计量原生规模 B_j 和完整来源参考 D_j，先恢复 S_j=(B_j/D_j)*V_j，再归目标所有者。应用 fixed_service_drivers 一次：S_pool=sum_j(S_j*share_j_pool)；activity_pool=sum_j(B_j*share_j_pool)，单位为该卡原生单位。活动和环境分子仅除 Q 一次。D_j 为实际独立原生参考，绝不能由目标交付量倒推。全所有者份额必须和为1，来源阶段必须守恒。支付执行计数与已消耗容量 h 为互斥阶段且来源不同；尝试为零不能使实际未执行/部分资源消失。 | B_j;D_j;V_j;share_j_pool;original_stage_ID;source_ID;ledger_ID;record_ID;cp_services | activity_pool;S_pool |  |
| carrier_closure | goods_discard;carton_discard;film_discard;sweep_discard | 逐个实称同状态载体份额：predicted_close=open_kg+generated_kg+physical_return_kg+measured_same_retained_portion_state_change_kg-dispatched_kg-confirmed_missing_kg；residual=independently_observed_close_kg-predicted_close。正残差表示未记录增加或高估流出；负残差表示未记录损失或高估流入；均不得生成排放或转移。每次总发出 D、退回均匹配原份额ID及实际当前质量，不得假设退回份额质量不变。载体所有权按独立实称同状态所有者份额；公共包装质量按独立计量的原装载用途份额仅分一次。W/I 来源责任另行保留。 | carrier_ID;portion_ID;state;open_kg;generated_kg;physical_return_kg;measured_same_retained_portion_state_change_kg;dispatched_kg;confirmed_missing_kg;independently_observed_close_kg;owner_pool_ID;cp_carriers | D_pool;residual |  |
| treatment_stages | goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | 独立保留发出 D、实际接收 R、最终完全处理的原处理前唯一份额 U；回执不等于完成。每个原 stage_ID 恰有一个物理/服务商所有者：运输、接收准备、等待/中断、处理及终端去向。完整来源 j 用 U_j 与独立全完成原生分母 D_Uj：S_full_pool=sum_j((U_j/D_Uj)*V_full_j*original_owner_share_j_pool)。专属未完成阶段用实际起止占用来源小时 H_j=(end-start)/3600 和独立原生 B_Hj/D_Hj/V_Hj，S_partial_pool=sum_j((B_Hj/D_Hj)*V_Hj*original_owner_share_j_pool)。专属来源细分必须含实际车辆/处理线仪表与完整原时钟、所有错误/缺口/行程/怠速区间和确切份额谱系；不得任意选择积分或把缺失填零。完整与部分阶段按 stage_ID 互斥；以后完成时在原分子替换已计部分阶段，不得在其上再加完整来源。当期 D=0 仍保留历史库存 U>0；U=0 仍保留 H>0。来源和旧所有者/Q 修订替换历史；实物退回不得触发第二次报废/制造或抵扣。 | dispatch_ID;receiver_record_ID;portion_ID;source_period;source_member_ID;configuration;job_ID;original_stage_ID;U_j;D_Uj;V_full_j;B_Hj;D_Hj;V_Hj;start;end;original_owner_share_j_pool;cp_treatment | U_pool;H_partial_pool;S_full_pool;S_partial_pool |  |
| normalize_once | all inventory rows | 所有原始分子先按命名规则恢复及归属；行活动=归属原生总量/Q，环境结果=归属来源向量/Q，恰好一次。仅 retail_output 为方法参考1。本PCR不提供厂家袋质量、水分/密度/能量换算、来源因子、寿命或合规限值的数值。必须采集实际数量、不确定性及来源；未知绝不等于零。 | Q;attributable_native_total;attributable_source_vector | normalized_activity;normalized_environment |  |
| row_numerator_aliases | all inventory rows | 所有别名为派生量，不是独立假原始字段。cp_goods 中 F=sum原货F计数，Q按 final_acceptance，W/I按 goods_responsibility；cp_assets 从各实例原始 start_i/end_i/几何/owner_share_i/L_a 派生 e_a_pool/f_a_pool。cp_services 按 native_services 和 fixed_service_drivers 派生各卡 activity_pool：network=H_network_pool；payment=N_payment_pool；payment_capacity=H_capacity_pool；maintenance=H_maintenance_pool；calibration=H_calibration_pool；sanitary=H_sanitary_pool。cp_carriers 对每张废物卡派生 D_goods_discard_pool、D_carton_discard_pool、D_film_discard_pool、D_sweep_discard_pool，均为该卡实际 dispatched_kg 的全所有者归属和。cp_treatment 对每个处理卡按原份额 U_j 及原所有者份额派生 U_goods_treatment_pool、U_carton_treatment_pool、U_film_treatment_pool、U_sweep_treatment_pool；H_partial_pool为全部专属实际部分阶段小时的归属和。每张卡保留独立来源环境分子；别名只取相同卡/对象/单位，不跨流求和，不额外乘组成或去向。 | cp_goods;cp_assets;cp_services;cp_carriers;cp_treatment;orig_ID;owner_pool_ID;version | row_numerators |  |
| sealed_stock_presence | retail_output;failed_original | 在每个实际位置用 orig_ID 维护完整原封袋资格的独立 presence 计数；互斥0->1原因为初次合格收货、实际完整原封退回、实际合格转入、独立确证原货找回，互斥1->0原因为实际柜台交付、实际供应商退回、实际转出、首次失去完整原封资格、确证整袋遗失；每次有独立transition_ID和原始证据，状态修订不是新实物移动。predicted_presence_close=presence_open+count_0_to_1-count_1_to_0；独立盘点 presence_close_observed，二者差异调查，不生成F、排放、转移或Q。拆片/破袋继续原货ID及当前kg谱系，首次资格丧失后再废弃不得再次扣完整袋计数，碎片退回不生成0->1。F责任仅经独立最终去向决定；T/O/S与物理presence不是同一台账。 | orig_ID;transition_ID;from_presence;to_presence;cause;qualified_config;presence_open;presence_close_observed;cp_goods | qualified_stock_closure |  |
| native_reference_ledgers | network;payment;payment_capacity;maintenance;calibration;sanitary;partial_treatment | 每个 j 固定 source_ID、实际配置、source_period、原生阶段及完整成员清单；B 为目标实际原始成员数量，D 为以下独立全来源成员计量总和，V 含该同来源/同期间全部实际资源（失败/停机资源不删除），B不得充当D。network：逐 connection_ID 的独立实际供给 start/end，去重互斥连接区间 h 全和，D_network=sum_connection_intervals(duration/3600)，B为本站连接原记录h；服务商侧全部连接均纳入D。payment：全来源处理阶段每个真实 request_ID 必须有实际 processing_start，含失败结果，D_payment=独立唯一已实际开始请求计数；未开始请求归容量阶段。payment_capacity：每个实际配置一致、可定位物理处理资源的 capacity_slot_ID，从实际取得到释放的独立非执行占用区间 h 全和；剔除已归payment的执行区间及纯未来预订，D_capacity=sum_slot_nonprocessing_intervals(duration/3600)，全来源全部slot及所有者必须覆盖，同一slot时钟不可重叠。maintenance：每 worker_ID 从实际派出至释放的互斥personh，含实际行程/准备/等待/失败；D_maintenance=sum_all_source_workers_personh，同worker重叠作业先以原任务预留图闭合，不重复人时。calibration：按 metrology_contract，D_calibration=sum_all_source_campaigns(actual_dedicated_outer_occupied_interval_h)，逐 campaign_ID/配置，含完整实际观察期的占用；每个作业的多仪器/多人子时钟仅用于原V，不加到D；同资源同时作业不得各声称完整独占。sanitary：全来源全部 facility_ID 独立实际设施可用区间h全和，D_sanitary=sum_facility_available_intervals(duration/3600)，含可用但闲置/闭店区间，排除实际不可用时间但保留其实际资源于V；B为实际设施原可用h，再按全部使用者预留personh固定分配。partial_treatment：唯一计量对象为实际完整专属载体管理 job_ID 的外层占用时钟；从真实资源取得到释放逐互斥实际占用区间h求和，含运送/接收前/准备/等待/中断/部分处理，D_partial=sum_all_source_dedicated_jobs(outer_occupied_interval_h)，B_Hj为相应原目标作业h。所有车辆/处理线/人员子计量保留各自单位/来源，构成该作业V_Hj，但其不同物理h不得相加当作服务h。各配置各自j/B/D/V恢复后才合计环境向量。各卡来源 j 的 D_j 恰为以上对应的 D_network/D_payment/D_capacity/D_maintenance/D_calibration/D_sanitary 实测总和；D_Hj为相应D_partial。目标 B_j/B_Hj 由同来源/配置/期间/阶段的原目标成员子集独立实测，不是D的别名。正V且无正D即不完整，完整来源和目标分母不得互相倒推。 | source_ID;source_period;source_member_ID;configuration;connection_ID;request_ID;processing_start;capacity_slot_ID;worker_ID;campaign_ID;facility_ID;job_ID;start;end;execution_status;B_j;D_j;V_j;cp_services;cp_treatment | independent_native_reference_and_extent |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| identity_completion | all inventory rows | 每个空流UUID在官方直读证明状态、确切对象/状态/类型/属性/单位/介质及双语名称之前保持未绑定；通用物品数量支持不绑定服务。历史交流电身份只支持使用点实际交流电1MJ，不证明电压/供应方/组合。不代表发布或科学批准。 | 官方原记录及逐卡身份审查 |
| complete_sources | all inventory rows | 每个已含/排除阶段必须有真实合同/来源/原生参考、完整时钟/所有者、经校准仪器、实际不确定性和证据；实际数量和供应商可待采集，方法和分母不可待定。缺记录不能成立完整性。不得虚构默认值、界限或因子。 | 来源阶段/所有者闭合、校准和实际边界调查 |
| source_views | cp_goods;cp_assets;cp_energy;cp_services;cp_carriers;cp_treatment | 协议为单过程视图。同一物理事件共用不可变 ledger_ID/record_ID 并只读取一次；不同供应/发运/接收/完成/来源记录保留独立来源和明确链接。来源数量和目标分配绝不得替代独立实测原生 D。 | 原链接记录、版本历史及实际解析卡/协议/规则覆盖 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validate_reference | retail_output;failed_original | 依据原独立记录验证确切产品/渠道/消费者/门与最终有效 Q，验证 S/F/T/O 守恒及全部退货/撤销/转售历史。拒收、未决缺货和内部转移不是验收输出。Q=0 不能生成归一结果。 |  |
| validate_quantities | all inventory rows | 验证每张卡方向/类型/对象/单位、原始分子/来源 B/D/V、全所有者驱动及仅一次 Q 归一化。资产逐实例份额和来源向量、来源阶段排除、仪表分段及独立计量原生 D 必须闭合。不准使用默认来源或任意寿命。 |  |
| validate_residuals | goods_discard;carton_discard;film_discard;sweep_discard;goods_treatment;carton_treatment;film_treatment;sweep_treatment;partial_treatment | 验证独立 D/R/U、总退回、同状态所有者份额、库存残差符号、专属未完成时钟及单一阶段物理/服务商所有权。完成必须有最终处理证据；待定/部分来源和历史库存明确保留。不得隐含回收抵扣、用残差造排放或重复载体及所含物。 |  |
| validate_readiness | all inventory rows | 完成数据使用前独立核实现场资格及服务商/原生来源完整性、全部流绑定、实际不确定性、科学性和完整双语语义对齐。候选标记和有限计量检查均不证明这些事实或方法/发布批准。缺身份/来源/数量/阶段/所有者即不完整，不是零。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 增量零售服务候选前景数据集 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅实际现场/来源/身份/科学审查通过后的合格同路线服务 |
| excluded_use | 整叶覆盖、燃烧/产品制造数据、批发/网购路线及未完成验证的最终结论 |
| required_metadata | SKU;GTIN;region;lot;site;period;Q;owner_pool_ID;source_versions;original_lineage;stage_registry |
| required_quality_disclosure | 未绑定流、现场资格、原生来源/终端不确定性、采集缺口、历史重算及审查状态 |
| update_trigger | 实际路线/规格/来源/寿命/退回/接收/完成或计量修订 |

## 11. 数据源

| 数据源编号 | 类型 | 参考文献 | 用途 |
| --- | --- | --- | --- |
| weber-hickory-17143 | handbook | Weber. Hickory Wood Chips, part17143. https://amer.weber.com/en-us/products/hickory-wood-chips-17143 | 仅厂家所报SKU、条码（名为gtin13字段含12位）及标称标签体积；不证明已核GTIN-13、物种/纯度/处理、计量、LCI或实际现场交易。 |
| un-cpc3-62291 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62291 | UN CPC3.0原说明在相关商品中包括312组的木片或颗粒；仅为分类范围，不证明实际商品、零售现场、供应商或数量。 |
