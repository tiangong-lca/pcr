---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-food-products-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 原封预包装干制硬粒小麦意面的市场摊位零售服务

## 1. 范围与适用性

本PCR覆盖以硬粒小麦粗粒粉和水制成、无馅、未烹调、干制、原封零售包装意面的含货物负担市场摊位零售。可复用类别涵盖不同品牌、形状、净含量和包装结构；每一实际配方、成形/干燥路线、包装结构和声明容量为独立配置g。不宣称跨容量或营养等价。干制、无馅和密封分销界定常温保管且零售不加工食品的路线，是方法边界而非任意SKU规格。蛋、奶、蔬菜、营养强化和无麸质配方需要不同原料清单，不在本版内；鲜面/冻面、散装分装、零售重新包装、烹调/试吃、商店及互联网/邮购路线亦排除。市场摊位属于CPC624。所引生产者资料证明干意面确有摊位销售，不是品牌准入清单或已测前景案例。类别证据不提供排放因子，也不证明食品合规。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-food-products-n-e-c |
| classification_refs | CPC 3.0 62429；narrower：237组货物的明确子类，仅市场摊位路线。 |
| covered_products | 本PCR覆盖以硬粒小麦粗粒粉和水制成、无馅、未烹调、干制、原封零售包装意面的含货物负担市场摊位零售。可复用类别涵盖不同品牌、形状、净含量和包装结构；每一实际配方、成形/干燥路线、包装结构和声明容量为独立配置g。不宣称跨容量或营养等价。干制、无馅和密封分销界定常温保管且零售不加工食品的路线，是方法边界而非任意SKU规格。蛋、奶、蔬菜、营养强化和无麸质配方需要不同原料清单，不在本版内；鲜面/冻面、散装分装、零售重新包装、烹调/试吃、商店及互联网/邮购路线亦排除。市场摊位属于CPC624。所引生产者资料证明干意面确有摊位销售，不是品牌准入清单或已测前景案例。类别证据不提供排放因子，也不证明食品合规。 |
| excluded_products | 其他配方及有馅/熟制/鲜/冻意面；散装/重新包装产品；其他销售路线；消费者烹调及处置。 |
| representative_product | 一份实际原封干制粗粒粉意面包装，在一项原始销售权益下验收并最终保留。无固定品牌、形状或装量。 |
| production_route | 小麦种植与制粉、和面/成形/干燥、原包装、供应商发运、公路货运、常温保管、摊位展示与交付；实际索赔及废物处理结清。 |
| market_state | 原封密封包装的干制耐储食品；逐g记录实际标签储存及验收条件。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 通过市场摊位供应声明g包装，含货物负担。 |
| How much | 一份原零售包装的一项最终保留合格交付权益。 |
| How well | 记录身份、未开封密封、原包装、实际标签、状态及约定验收；不假定保质期或安全阈值。 |
| How long or cycle | 闭合批群：从首次归属供应商发运至实物退回、替换、库存转移及废物去向最终结清。 |
| reference_flow_link | qualified |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 原封预包装干制硬粒小麦意面的市场摊位零售服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | g；配方与小麦产地；成形/干燥路线；原包装BOM及实际容量；供应商/来源关口；市场与期间；原始权益及包装ID；验收与索赔结清；实物与货币事件；Q；采集不确定性；分配及来源归属；未完成身份/来源缺口。 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | 参考产品 | 物品数量 | Item(s) | Q为最终保留合格权益计数，每项一份实际g包装；全部卡为per reference flow。包装容量与当前食品湿质量另行声明，不得暗中换算本计数。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整货物上游始于资源开采；实物零售台账始于供应商发运。 |
| starting_condition_role | 含货物负担的零售服务 |
| product_classification_scope | CPC3.0 62429较窄市场摊位干意面类 |
| recursive_input_rule | 不得将同范围零售输出当零负担货物；解析真实供应商货物及原件ID来源关口。 |
| upstream_dataset_requirement | 完整配置专属原包装意面清单，共产品分配透明。 |
| disclosure | g、服务关口、数量、来源、归属、排除项及不完整证据。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| b_classification | retail | CPC624包含市场摊位，CPC62429包含237组面食。本PCR覆盖以硬粒小麦粗粒粉和水制成、无馅、未烹调、干制、原封零售包装意面的含货物负担市场摊位零售。可复用类别涵盖不同品牌、形状、净含量和包装结构；每一实际配方、成形/干燥路线、包装结构和声明容量为独立配置g。不宣称跨容量或营养等价。干制、无馅和密封分销界定常温保管且零售不加工食品的路线，是方法边界而非任意SKU规格。蛋、奶、蔬菜、营养强化和无麸质配方需要不同原料清单，不在本版内；鲜面/冻面、散装分装、零售重新包装、烹调/试吃、商店及互联网/邮购路线亦排除。市场摊位属于CPC624。所引生产者资料证明干意面确有摊位销售，不是品牌准入清单或已测前景案例。类别证据不提供排放因子，也不证明食品合规。干意面标准描述更宽配方类别，路线来源亦涉及其他配方及商店。 | un-cpc-624; un-cpc-62429; us-macaroni-2025; pappardelle-market-route |
| b_gates | retail | goods纳入从资源开采至小麦生产、制粉、意面成形/干燥和原包装；随后纳入全部归属的发运/退回/补送运输、保管、摊位运行、索赔及废物至结清。排除并披露普通顾客购物出行、员工通勤、家庭烹调及保留后家庭处置。不合格但被保留交付不为合格。退款本身不证明实物退回、验收失败或权益撤销。 |  |
| b_sources | retail | 每个货物或有界服务实例须有具名供应商或可查自营模型、准确对象/合同与阶段、原资源向量B、匹配原生分母D、来源哈希、期间及地理。来源包括电力/燃料/水/材料、实际排放、资本制造/维护/报废及废物。提供方内容缺失为不完整而非零。按部件-阶段-地点-时段建立归属：已含部件不再相加；同时发生的独立资产仍分别计入。费用不能代表实物活动。 |  |
| b_pack | retail | 原零售包装、全部附着标签/封口件及实际原供运输包装的生产只归goods一次。新增无涂层牛皮纸手提袋用kraft。未用库存保留原负担。废弃原意面复合载体即使损坏、开启或部分倒空，仍可作为一项组装废物，只要其实际剩余食品、包装、顶空、污染及状态匹配准确接收合同和来源。损坏不要求拆解。仅在真实物理分离时建立散落意面或材料子载体；附着物保留在实测父件中。计子件前按c_waste注销父件并确定输出归属。不匹配且未列材料/状态/接收者须在完成前有专属准确卡。客户损坏退回为真实状态台账事件，不是新的完好货物输入。 |  |
| b_services | retail | custody仅拥有指定保管地点及其能源和货架；space拥有市场土地/建筑和主办方公用资源，剔除摊位另测电力。table和canopy各拥有一项准确资产及维护；payment_*拥有终端/网络/数据中心资源，排除electricity已计电力。cleaning拥有散落食品/包装收集后的表面清洁，包括清洁剂、水、设备、废水和残余。逐实际合同核验边界。人工现金交易不产生电子支付事件。 |  |
| b_exchanges | retail | 不得由包装质量稳定推断水或气体方向性交换为零。依cp_transfer使用与准确包装、密封、g、温湿度及暴露史匹配的已验证累积物种转移记录；不重叠暴露只累加一次。水蒸气吸收和释放为分别的基本流。其他确认物种/方向须加准确卡和介质。意面毛损失不变成假定CO2。原顶空气体、食品/包装含水及随载体转移内容在实际外部转移前仍为库存；已观察气体释放须有准确物种/方向专卡。不宣称常规实验发生：已有已验证来源可满足本关口；缺少适用记录仍是披露的完成缺口。 |  |
| b_waste | retail | 废物生成、首次服务链进入、每次发运/接收者退回及各已完成阶段具有独立ID和实测质量。完整链来源仅在首次进入准确载体/接收合同链时收费一次；重试不产生第二次完整链负担。来源未含的重试/失败阶段资源另行归属。不得再加链来源已含货运。本处理卡仅用整链模式。无已验证完整链来源时，须在完成前明确新增各准确阶段专属卡，同一阶段不得收费两次。废物输出卡仅为实物载体移交，不自动再链接第二处理来源。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| retail | 原封预包装干制硬粒小麦意面的市场摊位零售服务 | required | 一个实际g及闭合批群 | foreground | qualified |

### 过程：原封预包装干制硬粒小麦意面的市场摊位零售服务 (`retail`)

#### 输入

##### 产品流

###### 原封干制硬粒小麦粗粒粉意面包装 (`goods`)

供应商发运关口一份实际g完整原包装；来源含食品、原包装及上游生产。按原件ID台账和c_goods确定消耗计数及所带负担向量。

- 选定流：原封干制硬粒小麦粗粒粉意面包装
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_goods/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_goods`
- 来源：

###### 声明载货批次的公路货运服务 (`freight`)

毛载质量乘实际载货距离；闭合车次空载、失败及逆向各段均在提供方资源向量内。本卡排除废物链已含运输。

- 选定流：声明载货批次的公路货运服务
- 流属性/单位：货物运输（质量*距离） / tkm
- 数量规则：A_freight/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_freight`
- 来源：

###### 指定设施的常温干意面保管服务 (`custody`)

实测外部占用体积对保管时间积分；含准确保管地点资源及货架，排除摊位与货运。

- 选定流：指定设施的常温干意面保管服务
- 流属性/单位：占用体积时间 / m3*h
- 数量规则：A_custody/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 市场摊位空间占用服务 (`space`)

预留摊位面积按搭建、营业及撤场时间积分；主办方来源拥有土地/建筑及归属公用资源，排除另有归属设备、废物与电力。

- 选定流：市场摊位空间占用服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：A_space/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 展示桌可用服务 (`table`)

一张有记录完整展示桌预留小时；来源含实际构造、freight未含运输、维护及报废。

- 选定流：展示桌可用服务
- 流属性/单位：时间 / h
- 数量规则：A_table/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 市场摊位遮篷可用服务 (`canopy`)

一顶准确完整遮篷连附着框架的预留小时；不再另加框架卡。按真实使用条件计。

- 选定流：市场摊位遮篷可用服务
- 流属性/单位：时间 / h
- 数量规则：A_canopy/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 供应摊位设备的电力 (`electricity`)

独立计量的归属摊位消耗；从任何包含服务来源中剔除同一电力。不假定发生。

- 选定流：供应摊位设备的电力
- 流属性/单位：能量 / kWh
- 数量规则：A_electricity/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 收集散落物后的摊位表面清洁服务 (`cleaning`)

逐有记录清洁遍次的实际清洁面积；来源含人员时间、工具、药剂、水及完整残余处理，起点为已收集食品/包装移除后。

- 选定流：收集散落物后的摊位表面清洁服务
- 流属性/单位：面积 / m2
- 数量规则：A_cleaning/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 电子支付授权事件 (`payment_authorization`)

一项实际记录的授权事件；保留准确提供方/终端/网络/数据中心资源覆盖并剔除另测摊位电力。事件计数独立于销售数和费用。

- 选定流：电子支付授权事件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment_authorization/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 电子支付结算事件 (`payment_settlement`)

一项实际记录的结算事件；保留准确提供方/终端/网络/数据中心资源覆盖并剔除另测摊位电力。事件计数独立于销售数和费用。

- 选定流：电子支付结算事件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment_settlement/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 电子支付冲正事件 (`payment_reversal`)

一项实际记录的冲正事件；保留准确提供方/终端/网络/数据中心资源覆盖并剔除另测摊位电力。事件计数独立于销售数和费用。

- 选定流：电子支付冲正事件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：A_payment_reversal/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_services`
- 来源：

###### 无涂层牛皮纸手提袋 (`kraft`)

首次消耗或因果废弃新袋净质量；需实际纤维/添加剂结构来源。复用不再计制造。

- 选定流：无涂层牛皮纸手提袋
- 流属性/单位：质量 / kg
- 数量规则：A_kraft/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_material`
- 来源：

###### 废弃原干意面复合载体的完整废物管理链 (`treat_pack`)

该准确载体首次进入具名接收者合同链的实测质量，不是每次重新发运。须阶段账、实际运输与处理资源及最终去向；未完成/失败阶段依c_waste。

- 选定流：废弃原干意面复合载体的完整废物管理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_pack/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 分离废弃干制粗粒粉意面的完整废物管理链 (`treat_pasta`)

该准确载体首次进入具名接收者合同链的实测质量，不是每次重新发运。须阶段账、实际运输与处理资源及最终去向；未完成/失败阶段依c_waste。

- 选定流：分离废弃干制粗粒粉意面的完整废物管理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_pasta/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃无涂层牛皮纸袋的完整废物管理链 (`treat_kraft`)

该准确载体首次进入具名接收者合同链的实测质量，不是每次重新发运。须阶段账、实际运输与处理资源及最终去向；未完成/失败阶段依c_waste。

- 选定流：废弃无涂层牛皮纸袋的完整废物管理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_kraft/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 分离废弃瓦楞纸板的完整废物管理链 (`treat_board`)

该准确载体首次进入具名接收者合同链的实测质量，不是每次重新发运。须阶段账、实际运输与处理资源及最终去向；未完成/失败阶段依c_waste。

- 选定流：分离废弃瓦楞纸板的完整废物管理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_board/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 分离废弃LDPE薄膜的完整废物管理链 (`treat_ldpe`)

该准确载体首次进入具名接收者合同链的实测质量，不是每次重新发运。须阶段账、实际运输与处理资源及最终去向；未完成/失败阶段依c_waste。

- 选定流：分离废弃LDPE薄膜的完整废物管理链
- 流属性/单位：质量 / kg
- 数量规则：A_treat_ldpe/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

##### 基本流

###### 来自环境空气的水蒸气 (`vapour_in`)

跨声明零售包装/保管边界的大气方向性吸收，区别于食品/包装初始水分与购入水。

- 选定流：来自环境空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：A_vapour_in/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_transfer`
- 来源：

#### 输出

##### 产品流

###### 原封预包装干制硬粒小麦意面的市场摊位零售服务 (`qualified`)

一份声明g包装的一项最终保留合格原始权益。替换仅履行原权益一次；单纯退款不扣Q。

- 选定流：原封预包装干制硬粒小麦意面的市场摊位零售服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_goods`
- 来源：

##### 废物流

###### 废弃原干意面复合载体 (`waste_pack`)

依c_waste互不重叠净外部输出集W中的一项实际载体状态。仅当真实分离产生子件时注销并取消暂记父贡献；实际状态匹配接收合同时保留整体复合残余。毛生成、转化、大气物种转移、库存及重发分别记录。

- 选定流：废弃原干意面复合载体
- 流属性/单位：质量 / kg
- 数量规则：A_waste_pack/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 分离废弃干制粗粒粉意面 (`waste_pasta`)

依c_waste互不重叠净外部输出集W中的一项实际载体状态。仅当真实分离产生子件时注销并取消暂记父贡献；实际状态匹配接收合同时保留整体复合残余。毛生成、转化、大气物种转移、库存及重发分别记录。

- 选定流：分离废弃干制粗粒粉意面
- 流属性/单位：质量 / kg
- 数量规则：A_waste_pasta/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 废弃无涂层牛皮纸袋 (`waste_kraft`)

依c_waste互不重叠净外部输出集W中的一项实际载体状态。仅当真实分离产生子件时注销并取消暂记父贡献；实际状态匹配接收合同时保留整体复合残余。毛生成、转化、大气物种转移、库存及重发分别记录。

- 选定流：废弃无涂层牛皮纸袋
- 流属性/单位：质量 / kg
- 数量规则：A_waste_kraft/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 分离废弃瓦楞纸板 (`waste_board`)

依c_waste互不重叠净外部输出集W中的一项实际载体状态。仅当真实分离产生子件时注销并取消暂记父贡献；实际状态匹配接收合同时保留整体复合残余。毛生成、转化、大气物种转移、库存及重发分别记录。

- 选定流：分离废弃瓦楞纸板
- 流属性/单位：质量 / kg
- 数量规则：A_waste_board/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

###### 分离废弃LDPE薄膜 (`waste_ldpe`)

依c_waste互不重叠净外部输出集W中的一项实际载体状态。仅当真实分离产生子件时注销并取消暂记父贡献；实际状态匹配接收合同时保留整体复合残余。毛生成、转化、大气物种转移、库存及重发分别记录。

- 选定流：分离废弃LDPE薄膜
- 流属性/单位：质量 / kg
- 数量规则：A_waste_ldpe/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_waste`
- 来源：

##### 基本流

###### 排入环境空气的水蒸气 (`vapour_out`)

仅方向性外部大气释放；内部干燥再分配及随载体转移水分不是排放。

- 选定流：排入环境空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：A_vapour_out/Q
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：per reference flow
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_transfer`
- 来源：

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| a_shared | retail |  逐准确组件k在分配前固定原来源/版本/关口/期间、全部受益者I、目标成员及a_drivers/c_freight实际原生驱动。F仅含完整直接观测向量Full及匹配全部物理需求一起移出的受益者；J=I减F保留部分直接受益者，其互斥部分直接向量为T_j。毛池R=B-sum_F Full-sum_J T；已有剩余模式凭原扣除及需求移除回执直接用同一R，不能再扣。对J内j独立实测同一组件/覆盖区间d_remaining,j=d_total,j-d_covered,j，再X_j=T_j+R*d_remaining,j/sum_J d_remaining；完整直接受益者只获Full。另一组件直接作业不移除本组件需求，不能由资源金额比例推覆盖需求。已归属准确目标X直接用，不另加直接量或份额。要求数量非负、全用户/闲置覆盖及sum_all X=B。R=0不除法，正R但剩余需求零/未知时保留具名原因果绝对责任及分配不完整。完整原生服务A仍独立观测，不以d_remaining替代；目标因子X/A乘A/Q只得一次X/Q，A=0的正X直接保留X/Q不虚造活动。保留来源版本及原队列更正，不转嫁无关后期队列。 | ghg-product-2011 |
| a_drivers | retail | 服务交付分母与部件资源及资本驱动分开。保管服务仍为占用m3*h；空间仍为预留m2*h；桌/篷仍为预留资产h；清洁仍为实际清洁m2；支付仍分别计授权/结算/冲正事件。对每一原部件池，a_shared仅使用该部件全用户原生驱动：保管建筑资本按预留地面面积小时，货架资本按预留储存体积小时，调温设备资本按实测设备运行小时；调温能源直接计量，仅将公共残余按实际占用体积小时分配；桌/篷资本按预留资产小时；车辆资本按车次预留车辆小时；清洁工具资本按实测运行小时，绝不按清洁m2。清洁能源/材料/水按直接计量/消耗数量；仅尚未直接区分的共享清洁运行资源用实测工具运行小时。支付终端活动资源用终端活动秒数，网络资源用归属传输字节，计算资源用实测CPU秒，存储资源用字节小时；分母覆盖对应部件关口全部受益用户及事件类型。不得把一种事件处理时间代理套给所有部件。原资本制造及最终处置使用该部件完整有据实际/预测寿命驱动、全部用户及维护间隔；每批群不得计一整资产。记录所有准备、待机及闲置时段。预留闲置归预留用户/会话；未预留闲置进入同部件公共残余池，在声明完整期间全部活动受益者上分配。零活动期间结转至同寿命内有据的下一活动期间；全寿命未使用者通过X/Q归有据采购责任者的因果订单批群。无受益者、零分母或缺寿命/因果责任者证据即不完整，不得丢失时段。预测寿命及结转变化保留不确定性。 |  |
| a_goods | retail | 逐原包装ID与g保留货物负担，包括因果拒收、样品和替换包装且只计一次。纳入集U为归本批群的期初与首次取得/调入原件；唯一转出集V由互不重叠的未用期末库存及调出原件组成。保留原件向量，用sum(U vectors)-sum(V vectors)，不以湿质量代理。内部交付/退回循环不是新取得。 V仅含由具名库存/转移接收方确认接收准确继承向量的完整/可恢复未用原件，不含最终客户履行、拒收/损坏货物、损失或破坏试样；这些原因果原件仍一次留在U减V。上游小麦种植、粗粒粉制粉、意面成形/干燥、包装及实际CHP按a_upstream/physical_source_basis/economic_source_pool及适用固定热量规则执行；以后单独接受的阶段方法合同不能替代本PCR。无共产品避免负担信用。 | ghg-product-2011; fao-feeds-2016 |
| a_upstream | goods | 先细分可独立对账的产品专属原料/制粉/成形/干燥/包装/公用工程，保留实际直接向量及全部继承库存一次。识别全部实际有用产出、功能、状态、原生数量、去向和共同生产关口/期间。干质量分支仅准入有据可比材料功能/组成/状态的同阶段池，且独立实测无水产出质量能够代表实际共同材料吞吐关系；记录来源机理和驱动适用性、实际水分及含已分配成品库存的全部有用产出，分母排除自由/留存水、废物及内循环。不能自动用于食用粗粒粉/饲用麸皮/胚芽/秸秆/能源或不同化工功能共产品或材料/能源混池。其他产出先按physical_source_basis采用唯一可用的来源特定物理依据；仅知总共同过程不能识别各自贡献。物理分配固有不能建立或不能使用时，按economic_source_pool对该整个剩余池全部有用产出分配，不能目标用物理份额而其他产出追加经济份额。对原本可用依据，仅缺可取得表计/产出/库存/组成/系数或模型验证记录时，仍属missing_field_evidence，不能切经济；分支自身不能区分时记录allocation_basis_unresolved及准确所需工程师/来源保管证据。有效干质量池固定w_j=m_dry,j/sum_all useful m_dry，互斥直接细分后R=B-sum_all D_j，X_j=D_j+R*w_j。产品专属分离后直接工作不使该产品退出剩余共同生产受益者。R=0不相除，正R但分母零/未知则保留绝对量/不完整；已归属向量不再分份额。CHP按chp_source/unsupported_source_extension固定功能和状态层级，不用干质量规则或自选方法：工艺热采用能量含量，唯一作功用途且状态有定义时采用作功能力，已声明混合用途按其规则采用一致整池能量含量政策。所有生产分配保留原ID组件向量，并核对V_open+V_added+V_transfer_in=V_actual_dispatch+V_other_transfer_out+V_close，含在制品和成品库存。先分完整有用生产，再携直接追踪验收发运原件或独立实测原产出均质分拆份额；仅B_dispatch=V_actual_dispatch除同原生关口匹配D_dispatch。其他发运/可恢复转移/期末各带原向量，不以全生产除较小发运量、不重新分配继承库存。已限定发运来源不再扣库存。负责生产损失/处理内含一次，后续库存损失留原负责队列。 实际小麦籽粒/秸秆及粗粒粉/麸皮/胚芽共同阶段，不能仅因都是植物物质便用干质量，食物/饲料/材料/能源功能不同。FAO饲料指南支持同功能分组及固定先物理后经济逻辑；本PCR将该逻辑用于含货物意面来源，不声称饲料指南验证了意面。可比粗粒粉等级仅满足上述同功能/吞吐准入才用干质量。不同功能池若无可用产出专属物理模型，整池经济采用截至来源年度的五个完整年度按量加权共同关口价格，并保留全部产出及质量/能量敏感性；不采用FAO示例份额、低值截断或避免产品信用。可取得记录缺失仍为现场缺口。 | ghg-product-2011; ghg-chp-work; fao-feeds-2016 |
| physical_source_basis | 货物上游来源池 | 在固定同功能干质量分支及独立细分之后，只有一手机理方程或独立受控证据能在实测工况下唯一确定各实际产出j的非负同组件原生需求d_total,kj时，才准入物理来源依据。加性d_total,kj=a_kj*q_j是一种形式，a单位为组件原生资源/产出原生单位；非线性方程仅在无需建模者另选交互/基础份额即可确定贡献时准入。固定联产比或仅总量非线性定律不能识别各需求。独立U_k须在事前固定计量/模型不确定性内与sum_all d_total,kj对账，包含全部有用产出、库存、失败及基础/闲置组件。系数/函数须一手方程定位、单位、实际有效域及独立验证，只有观察拟合不够。守恒不能唯一确定时须受控独立变化识别，不能虚构独立观察。实体服务组件按a_shared完整/部分直接覆盖和匹配剩余同组件原生需求处理，不把负担向量比例当已覆盖实体工作。剩余J采用X_kj=D_kj+R_k*d_remaining,kj/sum_J d_remaining,kj，完整直接覆盖者仅获Full；要求数量/剩余非负且sum_all X_kj=B_k。组件/单位分开，R=0不相除，正R但需求缺失/零则保留绝对量/不完整。共同生产池中的产品专属直接作业，不使产品退出仍共同的机理；适用CHP固定分支优先。供方过程工程师记录实际机理/约束及独立证据，来源保管人提供原始产出/表计/库存/价格，数据作者绑定准确来源哈希，记录physical_basis_usable、physical_allocation_unusable或allocation_basis_unresolved。固有共同交互或受限联产使产出专属物理贡献不可用时触发已固定整池economic_source_pool，通常可用计量缺失仍属现场证据缺口。供方签名、缺方便表计或结果偏好不能选择分支。 | ghg-product-2011 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; qualified | 原始可追溯测量及来源记录 | g; recipe; source_gate; supplier; source_B_D_hash; pack_id; entitlement_id; gross_dispatch; physical_return; refund; replacement; acceptance; closure; U; V; vector_transfer; upstream_stage_id; joint_output_gate; fixed_branch_status_reason; method_inputs_denominator; source_implementation; retired_unqualified_originals; exact_recoverable_V_receipts | 零售保管人逐收货/交付/退回扫描原包装及权益ID；记录标签、配方、密封与验收、时间戳和照片。供应商提供完整g专属每包装生产/包装来源及共同关口共产品干质量。独立结清原权益和实物库存账；货币退款单独保留。 各实际供应阶段执行固定cp_upstream/a_upstream分支及原生产/在制/库存/发运向量闭合。V须具名接收方确认同一可恢复原件和向量，最终客户发出、破损/损失原件及试样退出不是V。退出合格库存ID与实体毁坏分开记录。 | Item(s) | 每实际事件/时段及配置变化 | 完整批群及归属来源/寿命期间 | 实际供应商、保管者、摊位、承运者及接收者 | per reference flow | 原收据、配置BOM、扫描/验收记录、来源清单、共产品方法及结清签署。 |
| cp_upstream | retail | goods | 上游分配/状态/库存原件 | source_process_ID; all_useful_output_ID_function_state_destination; branch_status_reason; primary_equation_locator; coefficient_native_units; independent_identifiability_validation; total_covered_remaining_native_demand; all_output_dry_mass_moisture_function; all_gate_output_quantity_value; original_WIP_finished_dispatch_vectors; source_ID; geography; period; g; gate; net_source_kWh; plant_outputs; useful_heat; heat_out_return_mass; enthalpy_h; entropy_s; T0; P0; reference_h0_s0; phase; property_equation_version; carrier_composition_concentration; meter_supply_return_flow_positions; q_m_kg_s; q_v_m3_s; rho_kg_m3_at_flowmeter; liquid_property_domain; heat_meter_calibration_response; integrated_heat_MJ; method_validation_status; saturation_P_T; calorimeter_initial_final_M_U; condensate_dm_h; Q_removed; W_in; KPE; x_and_joint_uncertainty; common_all_purchaser_method_receipt; useful_supply_batch_IDs; corresponding_return_IDs; matched_replacement_feed_IDs; dm_supply_return_makeup_kg; h_supply_return_makeup; opening_closing_water_mass_energy_stocks; blowdown_other_outlet_feed_links; fuel; composition; own_use; standby; network_input; segment_outputs; other_exports; losses; gaps; controls_aux; atomic_B; direct; d; generation_asset_period_hours; lifetime_equipment_service_hours; all_periods; lifetime; component_coverage; source_hash; branch_reason_and_access_evidence; secondary_E_Qloss_deltaU_Win; eta_H_eta_P_separate_production_boundary; useful_output_lot_q_native_unit; gate_unit_value_currency_date; contract_market_downstream_cost_evidence; B_k_D_ik_R_k; whole_pool_weights; original_stock_value_source_correction_versions; B_h_jv; C_gate_jv; L_nonuseful_primary_jv; deltaS_unreleased_primary_jv; auxiliary_owned_loss_component_IDs; auxiliary_owned_storage_component_IDs; primary_auxiliary_component_attribution_receipts; grain_milling_five_complete_year_gate_price_quantity_currency; all_useful_output_measured_dry_matter_gross_energy_MJ_per_kg; gross_energy_calorimetry_method_uncertainty | 上游来源责任人与过程工程师逐实际阶段池采集全部有用产出功能/数量/状态/接收者及完整原资源/库存向量。建立a_upstream干质量可比性/驱动准入或physical_source_basis一手机理及独立证据，在固定经济法之前将固有不可用与可取得记录暂缺分开。CHP在结果前记录实际有用用途合同，仅采适用chp_source/steam_state/liquid_heat_meter/heat_return_matching/unsupported_source_extension/source_efficiency/economic_source_pool原件：同步流量/质量/温度/绝对压力/组成、所需h及仅物理适用的s/参考、实际回流/补给/库存和隔离次级回路损失/功/关口/来源版本映射；不虚构原载体熵或改变关口。供接责任人核对实体质量/能量及全部有用受益者、全部直接/剩余原子组件和实际发运版本。经济分支采实际原生产出量及同期间共同关口可比净值，保留独立合同/市场/后续成本证据及不确定性。保留每项校准/来源哈希、共享协方差、失败/闲置/零产出责任及原版本更正。数据准入须有实际装置/分析验证，物性方程或本候选协议不证明仪器存在。分支/状态/产出/归属/价格记录缺失阻断依赖结果，不准任意来源因子。 实际谷物/制粉经济法保留匹配的五个完整年度关口量价；敏感性沿用同一完整产出集及实测干物质、干物质总燃烧热MJ/kg和方法/校准/不确定性，不用文献示例份额，不以敏感性结果替换固定基准分支。 | 实际组件/产出原生单位；kg；kg干物质；kWh；MJ；K；Pa或MPa绝对压力；MJ/kg；MJ/(kg*K)；kg/s；m3/s；kg/m3；s；无量纲x/eta；声明货币/原生产出；MJ/kg干物质 | 逐来源/产出/工况变化及期间/库存闭合 | 完整原来源队列、全部转移/库存及适用资产寿命 | 实际上游材料/CHP生产者及全部接收者 | per reference flow | 原方程、校准、全产出/向量/库存闭合、合同/价格证据及不确定性 |
| cp_freight | retail | freight | 原始可追溯测量及来源记录 | tour_id; leg_id; carrier; route; km; gross_kg_by_beneficiary; empty_leg; failed_leg; vehicle_energy; reserved_vehicle_h; lifetime_vehicle_h; source_B; T_j; all_beneficiaries; source_exclusions; component_ID; source_mode; Full_all; partial_T_all; matched_total_covered_remaining_native_demand; original_native_A; target_membership; all_component_closure; zero_activity_owner; original_source_version | 承运者逐闭合车次各段保留发运/接收凭据、经校准载荷重量及GPS/里程表距离，包括回程/空载失败；采集全受益者载荷距离和直接计量资源，以车辆预留/寿命小时及全部用户核对车次燃料/能源与提供方资本来源。 按a_shared采集完整/部分直接向量及独立实测匹配同组件总/已覆盖/剩余需求，保留准确任务/路段/时间回执、全用户闭合并另存原生A；资源份额不能替代物理需求。 | 逐卡原生单位；实际组件驱动和资源单位 | 每实际事件/时段及配置变化 | 完整批群及归属来源/寿命期间 | 实际供应商、保管者、摊位、承运者及接收者 | per reference flow | 行程账、校准称重、能源核对、准确运输来源边界及全受益者账。 |
| cp_services | retail | custody; space; table; canopy; electricity; cleaning; payment_authorization; payment_settlement; payment_reversal | 原始可追溯测量及来源记录 | contract_id; component_stage_interval; provider; source_B_D_hash; timestamps; dimensions; reservations; meter_readings; staff_h; asset_BOM; lifetime_driver; all_beneficiaries; direct_T; cleaned_m2; event_id; event_type; processing_seconds; reserved_session_seconds; all_provider_users; component_id; native_driver; tool_operating_h; terminal_active_seconds; network_bytes; CPU_seconds; storage_byte_hours; full_lifetime_driver; all_user_driver; reserved_idle; unreserved_idle; carryover_period; causal_owner; component_ID; source_mode; Full_all; partial_T_all; matched_total_covered_remaining_native_demand; original_native_A; target_membership; all_component_closure; zero_activity_owner; original_source_version | 具名保管/场地/设备/清洁/支付责任者逐时段和事件记录。测占用尺寸与时间；保留预留/闲置/准备小时、起止电表、实际清洁遍次和分型支付凭据。取得完整来源资源和寿命记录，含独立人员工时，并证明部件不重叠。每次合同及资产变化复核。 各部件责任者依a_drivers独立记录实际原生驱动、完整寿命/全用户分母和每一预留/未预留闲置时段；服务汇总前核对部件池，保留结转和零活动因果责任者记录。 按a_shared采集完整/部分直接向量及独立实测匹配同组件总/已覆盖/剩余需求，保留准确任务/路段/时间回执、全用户闭合并另存原生A；资源份额不能替代物理需求。 | 逐卡原生单位；实际组件驱动和资源单位 | 每实际事件/时段及配置变化 | 完整批群及归属来源/寿命期间 | 实际供应商、保管者、摊位、承运者及接收者 | per reference flow | 签署合同、尺寸/电表校准、时间账、完整提供方清单、维护/寿命记录、分型支付覆盖及归属矩阵。 |
| cp_material | retail | kraft | 原始可追溯测量及来源记录 | material_id; composition; opening_kg; receipts_kg; first_use_kg; causal_discard_kg; reuse; closing_kg; source_B_D_hash | 包装责任人称实际新牛皮纸袋批次，逐班以库存移动核对首次使用/废弃；实际结构及供应商来源含添加剂。复用与新件状态单独记录。 | kg | 每实际事件/时段及配置变化 | 完整批群及归属来源/寿命期间 | 实际供应商、保管者、摊位、承运者及接收者 | per reference flow | 校准秤、原供应商BOM/来源及材料库存核对。 |
| cp_waste | retail | treat_pack; treat_pasta; treat_kraft; treat_board; treat_ldpe; waste_pack; waste_pasta; waste_kraft; waste_board; waste_ldpe | 原始可追溯测量及来源记录 | carrier_id; parent_id; composition; state; wet_kg; tare; moisture; chain_id; stage_id; generated; first_entry; dispatch; receiver_return; accepted; rejected; closing; final_fate; source_B_D_hash; failed_resources; residual_child_id; retired_parent; cancelled_output; gross_generation_G; first_crossing_W; measurement_time; transform_in; transform_out; species_in; species_out; actual_receiver_state | 废物责任者及各接收者在生成、真实转化、首次外部跨界、首次入链、退回及阶段验收时独立称真实载体，记录测量时点及状态。仅有损坏不建立分离事件。按准确接收合同记录整体复合件验收，或把实际分离子件/残余关联至已注销父件并取消暂记父输出。毛生成与首次跨界归属分别保留；保管/转化平衡使用经校准方向性物种测量或cp_transfer适用累积证据。已处于完整链来源内的接收阶段子件不是新零售输出。采集准确整链排除项、实际失败/重复资源、组成、附着及最终去向证据。 | kg | 每实际事件/时段及配置变化 | 完整批群及归属来源/寿命期间 | 实际供应商、保管者、摊位、承运者及接收者 | per reference flow | 校准磅单、组成/附着照片、唯一阶段及载体账、接收合同及最终去向证据。 |
| cp_transfer | retail | vapour_in; vapour_out | 原始可追溯测量及来源记录 | package_id; g; seal; initial_contents; exposure_start_end; temperature; humidity; species; direction; cumulative_kg; detection_bound; source_method; uncertainty; covered_conditions | 保管者记录实际包装暴露及密封历史；供应商/已验证方法责任者提供匹配完整包装条件的方向性累积物种转移结果及方法、验证与界限。依c_transfer匹配全部时段并传播不确定性。复用已有验证数据，不宣称实验已发生。仅以适用界限记录物种未发生；缺覆盖不得声称完整。 | kg | 每实际事件/时段及配置变化 | 完整批群及归属来源/寿命期间 | 实际供应商、保管者、摊位、承运者及接收者 | per reference flow | 实际条件记录仪校准、原包装-条件验证、物种/方向检出界限及不确定性。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_q | retail | Q为结清时最终g交付被保留且合格的唯一原始权益数。替换链只计一次；撤销/未履行/保留不合格权益及破坏样品不计。毛交付G和真实实物退回R按原件ID另记台账；无实物/验收/权益事件不得因退款扣除。归一化要求Q>0。 | entitlement_id; pack_id; g; acceptance; physical_return; replacement_link; closure | Q |  |
| c_goods | retail | 同g和原来源分层内A_goods=count(U)-count(V)；来源负担贡献为[sum(U vectors)-sum(V vectors)]/Q，原来源每包装B/D。U、V依a_goods；不得将期末再当调出扣一次。包装数：期初+新收货+调入+客户退回=毛客户交付+退出合格库存原件+调出+期末。G/R为本批群内部循环，不是另设退回产品输入。废弃或不再合格原件仅从可销售包装计数注销一次；计数退出不声称物理销毁或拆解。继续存在的复合件和真实分离子件在c_waste质量/归属账中跟踪。 | U; V; original_vectors; source_B; source_D; opening; receipts; G; R; retired_unqualified_originals; transfers; closing; Q | A_goods; goods_burden_per_reference |  |
| c_native | retail | 每一独立实测材料、服务或基本流A_i，卡数量=A_i/Q。与来源原生单位相同；已归一数据不得再除。kraft的A为首次消耗加因果废弃，经库存平衡核验。共享服务用X_g/A_g乘A_g/Q；活动为零无法形成有义因子时直接X_g/Q。1 kWh=3.6 MJ；kg转t仅除1000一次。 | A_i; Q; X_g; source_unit; source_D; stock_ledger | normalized_native_amounts |  |
| c_freight | retail |  逐受益者独立实测完整闭合趟次原生A_j=sum_loaded_legs(毛吨_j*实际km)，保留各实际载货退回。完整B含全部载货/空载/失败/退回段及车辆/驾驶员/资本/维护/能源/排放。逐准确货运组件执行a_shared：完整Full及全部已覆盖载货距离一起退出；部分T须独立匹配已覆盖路段/载货距离证据，该组件d_remaining=A_original-d_covered。直接服务货物若仍使用其他剩余组件，仍参加其分母。剩余R只按全部剩余毛载货距离分配，不用完整原A，再仅一次加直接向量得目标X。完整趟次/其他货物/空驶/准备资源留在负责组件池。车辆资本依a_drivers保留独立趟次预留车辆/寿命小时驱动及自身匹配剩余需求，不以货物tkm替代。目标原生A_freight仍为独立实测完整目标tkm；因子X/A_freight乘A_freight/Q是X/Q互斥表示。已归属X不再分份额。载货零但正资源保留绝对量归有据原因果订单队列。R=0不除法，正R但匹配需求零/未知时保留绝对量/不完整。缺需求配对/其他用户范围即分配不完整，不由T/B推覆盖距离。整链废物和freight不可拥有同一路段。 | tour_id; leg_id; gross_tonnes; km; all_beneficiaries; B; T_j; Q; component_ID; source_mode; Full_all; matched_total_covered_remaining_native_demand; original_native_A; all_component_closure | A_freight; X_g; freight_factor | ghg-product-2011 |
| c_service | retail | 积分实测保管m3*h、预留空间m2*h、独立资产h及清洁m2；按类型计支付事件。对每一原池依a_shared/a_drivers和全受益者分母分配一次。服务来源独立保留人员工时，不虚构工资或人体代谢环境因子。未分配来源B/D与归属来源X_g/A_g为替代因子，不得相乘并用。 交付数量A_i不是部件资本代理。先依a_drivers、全用户寿命及明确预留/未预留闲置归属构建各原生部件X，再将不重叠X向量汇入交付服务。 | space_dimensions; reservations; timestamps; asset_id; lifetime; cleaning_pass; payment_type; events; B; T_j; all_drivers; component_id; component_gate; native_driver; tool_operating_h; terminal_active_seconds; network_bytes; CPU_seconds; storage_byte_hours; full_lifetime_driver; all_user_driver; reserved_idle; unreserved_idle; carryover_period; causal_owner; component_ID; source_mode; Full_all; partial_T_all; matched_total_covered_remaining_native_demand; original_native_A; target_membership; all_component_closure; zero_activity_owner; original_source_version | A_custody; A_space; A_table; A_canopy; A_electricity; A_cleaning; A_payment_authorization; A_payment_settlement; A_payment_reversal; X_services |  |
| c_waste | retail | 废物毛生成事件G与互不重叠的净外部输出集W分开。G仅为新由非废物转为废物的材料；子件形成记transform_in，绝不再记新G。真实零售侧分离时注销父ID，取消其暂记输出贡献，仅为实际物理分离子件建立当前实测状态；仍附着的复合残余作为独立实测残余子件并匹配接收合同。核对转化时父质量加方向性外部物种输入=子件质量加方向性外部物种输出，包括实际散落载体。未分离就不设子件。W仅含首次跨零售至处理边界的未注销载体份额；接收者退回/再发运保留原ID及首次跨界记录，不形成第二W。已收费完整链来源内部接收侧分拣不产生额外零售废物输出。逐载体保管时段记录期初+毛新生成+实际转化转入+接收者退回+外部物种输入=发运+实际转化转出+外部物种输出+期末；转化和发运分开，不净并相反方向物种。转化平衡及全部输入/输出质量使用实际测量时点和状态。W_i确定A_waste_i，实测首次入链质量E_i确定A_treat_i；库存或真实物种转移介入时W与E不必相等。阶段验收、拒收、重发及最终处理质量仍分开。整链B/D仅乘E/Q一次；仅将来源排除的重试/部分/失败阶段资源以X_retry/Q保留，包括验收量为零时。路线专属来源不再乘去向份额。去向未结、转化/物种平衡未解或缺实际重试资源阻止完成。 | carrier_id; parent_id; residual_child_id; retired_parent; cancelled_output; gross_generation_G; first_crossing_W; chain_entry_E; measurement_time; current_state; transform_in; transform_out; species_in; species_out; opening; dispatch; returns; closing; chain_id; stage_id; accepted_mass; rejected_mass; source_B; source_D; X_retry; Q | A_waste_pack; A_waste_pasta; A_waste_kraft; A_waste_board; A_waste_ldpe; A_treat_pack; A_treat_pasta; A_treat_kraft; A_treat_board; A_treat_ldpe; stage_activities; waste_burdens_per_reference |  |
| c_transfer | retail | 逐物种及方向，对不重叠的准确包装暴露史已验证累积kg求和；累积数据已对时间/面积积分，不再加乘。传播报告界限及包装样本不确定性；匹配密封/温湿度/历史覆盖。净质量稳定不能约束相反方向交换。本计算不准入仅有速率或透过系数的来源；须取得逐实际暴露史已验证完整包装累积转移。原有气/水内容库存变动与移交单独记。不作无据损失转气体化学计量换算。 | package_id; species; direction; cumulative_kg; bounds; exposure_history; source_coverage | A_vapour_in; A_vapour_out; species_completeness |  |
| c_mass | retail | 包装服务计数不是食品kg。实际运输/废物质量使用经校准秤直接称毛质量与匹配皮重，保留湿态和独立水分。上游共产品干质量分配需要时，采用实际有据配对湿/干实验室记录，m_dry=m_wet*(1-w)，w=(m_wet-m_dry)/m_wet，记录方法、终点、校准及不确定性。不以标签装量、默认密度或组成换算Q。现有上游实验室负担留在goods来源；零售者确实委托检测时须先有独立有界资源模型才可完成，破坏样品退出Q。 | gross_kg; tare_kg; wet_kg; dry_kg; method; calibration; uncertainty | net_kg; w; dry_mass_shares |  |
| chp_source | 上游CHP来源共同池 | 先细分可独立对账生产阶段及产品专属作业，保留R_k=B_k-sum_all D_ik及全部有用共同受益者；分离后直接作业不使产品退出剩余共同池。CHP 分配执行 unsupported_source_extension 固定层级：经核实的实际有用输出功能、生产者／全部买方共同核算门及期间决定适用分支，不由供应商偏好决定。若全部有用热均用于工艺加热或热水供热，采用GHG2006附录II能量内容法：B_el=3.6*net_el_kWh MJ；各有用用户流股 j 按 heat_return_matching：B_h_j=sum_supply_j(dm*h_supply)-sum_return_j(dm*h_return)-sum_matched_makeup_j(dm*h_makeup)，单位 MJ。每股实际回流及仅为未回流部分单独匹配的替代载体补给均保留自身实测状态；不能以单一回水比焓 h0 代表不同补水。若全部外供有用蒸汽均用于产生机械功且物理上定义了有效热力学状态／参考，采用附录I作功能力法：B_h=sum_out(m*((h-h0)-T0*(s-s0)))-sum_return(m*((h-h0)-T0*(s-s0))) MJ；B_el仍为实测净电能MJ。作功能力情形不准用于工艺加热或热水供热：原始指南警告它低估该供热功能。同一生产者经核验同时供工艺加热/热水及蒸汽机械作功时，保留所有实际有用产出，整个共同门期间统一采用能量内容基准，包括作功用途蒸汽；绝不能将作功能力 MJ 与焓 MJ 相加。这是采用附录II能量产出的预先声明候选物理分配政策，不声称机械作功和工艺热的效用相同。须生产者和全部买方来源核算在分配结果前约定同一基准、准确门/回流/载体补给状态；不兼容不透明因子须替换为原始共同资源池记录，不能暗中转换。全部仅机械作功且物理适用时保留附录I；作功能力状态固有不可定义时先用 source_efficiency，再按条件进入 economic_source_pool。化学稳定单相闭合非水工艺供热回路按 liquid_heat_meter 进入同一固定能量内容池。实际有用用途／产出归属未知仍属现场缺证。非平衡／复杂载体按 unsupported_source_extension 固定的隔离二次单相液体热计量；物理关系不适用时按规定执行 source_efficiency／economic_source_pool，不赋产出零权重。已准入的能量内容／作功能力两种情形均用 X_el=direct_el+R*B_el/(B_el+sum_all(B_h))；各热产出同样采用X_heat_j=direct_heat_j+R*B_h_j/(B_el+sum_all(B_h))；所有热用户及电力产出采用同一固定方法和完整分母，以来源合同记录证实一致性。每个共同门供出回流的m用校准质量流量积分kg采集，记录实际温度K绝对压力相态成分，h 为 MJ/kg，作功能力分配需要时 s 为 MJ/(kg*K)。水/蒸汽物性按 steam_state；已准入非水液体热按 liquid_heat_meter 实际组成特异物性，不使用 IF97 水系数。液态、已证明单相/过热及湿平衡蒸汽均用 steam_state。湿蒸汽干度未解析表示缺少独立状态测量，不能假定为干蒸汽，也不能仅由饱和 P/T 解析。作功能力环境参考在结果前固定传感器位置及分配期间：T0 K和P0为同一电厂期间独立校准环境干球温度绝对压力日志的时间加权平均，使用同一有效物性方法在实测参考条件下求同成分h0/s0，并记录敏感性不确定性。无默认温压卡诺因子效率。状态／参考固有超出有效作功能力域时按 unsupported_source_extension／source_efficiency／economic_source_pool；实际热量／状态／功／化学责任缺证仍属实例不完整，不能假设物性或忽略项。B_el由校准厂端净外送定义；总发电量、自发内用、外购辅助能、内部热循环及所有无用拒收热分别计量，不作为额外有用产出。燃料厂用空闲重试限发资源及直接释放全部保留在其责任分子；㶲损及拒收热不获产出分配或替代信用。负或未知热平衡须调查，不能截为零。没有正的总准入有用产出的机组不形成归一化因子：其单独识别绝对责任保留于预先声明合同机组群服务池，按同门实际全部合格产出承担，并排除于全部已收费机组分子。全零池仍保留绝对量不完整。 | cp_upstream; actual_output_functions; common_gate_period; B_k; D_ik; R_k; B_el; B_h_j; supply_return_makeup_state; source_original_stocks; all_useful_recipients; property_domain; uncertainty | method_branch; X_el; X_heat_j; common_pool_closure; source_completeness | ghg-product-2011; ghg-chp-work |
| liquid_heat_meter | 非水单相工艺供热来源 | 固定热量计量方法：保留既有工艺供热／全部工艺或预先声明混合功能能量内容应用，并将同一已验证积分用于 unsupported_source_extension 隔离二次侧有用热量。准入实测实际组成、化学稳定、始终单液相、闭合匹配供回路的传热液体；仅计量本身不选择负担分配分支。扩展的是上游热来源测量，不改变本罐装饮料零售产品类别。按 OIML R75-1 第8节焓差积分，采用实际液体特异物性/校准数据；其常规水测试系数/压力不是前景默认。按已声明生产者/全部买方共同有用产出核算门，定位并识别成对供回温度、绝压传感器及流量传感器，保留原始管道/回路 ID、传感器插入/位置、时钟对齐、方向、隔热、响应滞后及校准记录。其他门安装热量计时须实测中间损耗/库存及来源责任覆盖，不能暗改分配门。采样并记录该准确循环液的组成、浓度、污染及每次变化；h(T,P,composition)、密度和仪表响应须有实际液体的温压/组成有效范围及不确定性文件。校准质量流 q_m（kg/s）时，B_h_j=integral(q_m*(h_flow-h_return))dt，h 为 MJ/kg、结果 MJ。体积流 q_v（m3/s）时，先按流量计实际位置及独立验证密度 kg/m3 得 q_m=q_v*rho(T_flowmeter,P_flowmeter,composition)，再仅积分一次同一质量/焓差式。不得用水密度、常数 cp、铭牌供热或另一混合物未经核验乙二醇/油系数。须实际供回匹配质量及时间/输送滞后闭合。库存或不等流股重要时，按 heat_return_matching 分别实测流股焓/库存平衡及原始 ID 匹配，不能虚构等流积分；实测状态/库存校正缺失则阻断。只有已准入、实际同门有用热 B_h_j 及净电 MJ 进入共同能量内容分母，并覆盖全部实际有用产出用户。声明有用 B_h_j 前，须从实测焓差中扣除独立实测非有用输送及仪表设备热损失；校正未知使有用产出确认受阻。物理输送/仪器热损失、拒收热、泄漏、循环辅助及处理资源保留在其负责来源分子，不获有用产出分配份额或信用。仪器回收校正及计量不确定性仅修正或限定实测 B_h_j，绝不是额外产品能量、受益方或分母项。热量计积分已经是能量，不第二次乘时间；本热计量不除零售Q；仅在本来源门形成实际原生因子，按实际使用量及原向量进入上游罐来源，最终仅按c_goods/c_native除零售Q一次。本方法不提供熵或作功能力。不能仅凭热量推断纯作功火用或复杂一次载体状态。复杂一次载体仅能在 unsupported_source_extension 固定的隔离非反应二次回路上采用同一已验证单相方法；输出负担再按其固定层级分配。不声称任何具名来源已有实际仪器确认或现场测试。 | cp_upstream; carrier_composition; sensor_positions; q_m; q_v; rho_at_meter; h_flow; h_return; time; property_domain; matched_mass_stocks; uncertainty | B_h_j; liquid_method_coverage | oiml-heat-meter-2002 |
| unsupported_source_extension | 来源方法选择及复杂载体实测热量 | 本规则给出固定来源准入层级，不要求虚构新的熵或反应模型。先隔离可独立计量的生产阶段及直接归属资源组件。剩余共同池按既有 chp_source：工艺热或已声明工艺／作功混合情形走能量内容分支；仅机械作功蒸汽且存在有效状态／参考时走作功能力分支。有效方法内本可取得的 P／T／干度／熵／回流记录漏采属于 missing_field_data，不触发经济法。复杂非平衡、多相或反应性一次载体的有用热，固定在实际隔离、非反应且含已知化学稳定单相液体的二次回路计量：按 liquid_heat_meter 实测质量流量及组成特异焓增，E_secondary=integral(q_m*(h_hot-h_cold))dt，单位 MJ。E_secondary 是二次侧实测原始焓增，包含沉积于该流股的辅助功能量；不得预先扣除该能量。校准同一成对温度、压力、质量或体积密度路径、组成及时间／响应有效域。结果前固定换热控制体及一次侧／二次侧／共同来源核算门。独立实测环境／无用散热 Q_loss、初末蓄能 deltaU 及流入该控制体的有符号辅助功 W_in；核清 Q_primary=E_secondary+Q_loss+deltaU-W_in+KPE_out_minus_in，全部为 MJ；独立实测或在联合不确定性内约束实际流动动能／势能变化，不能遗漏未决重要项。Q_primary 必须采用同一原始 E_secondary：带符号 W_in 仅在该控制体重建中扣除辅助功一次，不能先从 E_secondary 扣除、再以 W_in 重扣。Q_primary 是重建的一次侧传热量，不自动等于分配数量。在不变的原共同有用产出门，对每个原始来源版本 v 固定 B_h_jv=Q_primary_jv+C_gate_jv-L_nonuseful_primary_jv-deltaS_unreleased_primary_jv。C_gate 仅为使控制体与该原门核清所需的独立实测有符号转移修正，不得改变门。L_nonuseful_primary 仅含有用交付之外、属一次来源责任的无用损失，不含已随 W_in 移除的辅助来源损失。deltaS_unreleased_primary 为该原始版本尚未有用交付的一次热期末减期初库存；其后负值释放仍修正同一原来源。辅助来源损失／蓄能及每项门修正须有单独实测来源归属；拆分未知仍不完整。对应台账每个损失／库存／修正组件仅记一次，排除已在其他项表示的组件，并仅在 Q_primary 中移除辅助功。B_h_j=sum_v B_h_jv 是进入所选分配分支的有用匹配量，其权重不得再扣辅助能／损失。保留实测原始来源批次蓄能／回流对应及修正，直至实际有用交付；一次侧成分／相保管及过程反应在其真实责任资源／排放清单内核清，不能从二次侧热计推导一次侧熵、化学势或反应热。原来源门不同时，实测中间损失／蓄能及准确责任组件须为生产者及全部买方核清门之间对应，不能暗换边界门或拟合缺失修正。二次回路未隔离、反应／相变，有用热未知、损失／蓄能／功未计量或原始回流未匹配，仍为该实例 missing_field_data／nonidentifiable。仅作功流股在热力学状态本身不能定义有效熵／参考时，若源特定分别生产关系成立，须在经济法前执行 source_efficiency。实际剩余输出不存在适用或可建立的共同物理分配关系时，包括物料／机械副产品组合或有凭证证明关系资料不可取得时，对整个剩余池执行 economic_source_pool。记录技术／功能证据及资料取得限制，区别于本可取得而漏采的现场记录；没有方便仪表、不愿测量或偏好较低因子都不构成准入。不得迫使来源定义不存在的平衡熵。经济分配不能虚构缺失物理产出、有用热量、状态、资源覆盖或保管。缺失时实例按既定 PCR 方法保持不完整，不自动成为无限期 PCR 研发请求。 | cp_upstream; source_functions; branch_reason; actual_primary_secondary_gates; E_secondary; Q_loss; deltaU; W_in; composition_state_domain; source_vintage_stocks_returns; actual_method_access_evidence; B_h_jv; C_gate_jv; L_nonuseful_primary_jv; deltaS_unreleased_primary_jv; auxiliary_owned_loss_component_IDs; auxiliary_owned_storage_component_IDs; primary_auxiliary_component_attribution_receipts | method_branch; measured_useful_heat_MJ; source_completeness | ghg-product-2011; ghg-chp-work; doe-thermodynamics-1992; oiml-heat-meter-2002 |
| source_efficiency | 作功能力状态固有不可定义时的固定物理后备 | 仅在 unsupported_source_extension 已证明纯作功能量流没有物理有效熵／参考状态后，若可建立源特定效率，采用 CHP2006 第III节分别生产效率法。同一来源门／期间 H=sum_all useful_heat_MJ，P=3.6*net_electricity_kWh；eta_H 与 eta_P 为无量纲有用热及净电产出分别除以有独立证据的分别生产燃料能输入，采用同一已记录热值基准，并匹配实际输出工况／技术。源特定原始测量或已验证源特定工程证据须界定边界、运行域、全部热状态、辅助设备、燃料基准及不确定性；不得用联合 CHP 燃料输入反推两个效率、为分配结果调参、采用默认值或自由选择参考技术。要求效率为有效域内有限正值，并核清其自身分别生产证据的物理能量平衡。H>0 且总分母为正时，w_el=(P/eta_P)/(P/eta_P+H/eta_H)，w_h_j=(H/eta_H)/(P/eta_P+H/eta_H)*B_h_j/H。每个剩余组件 k 均用 X_ik=D_ik+R_k*w_i；全部权重之和为1，所有热用户采用同一热组因子。这是原始指南支持的明确候选燃料输入代理，不是熵测量，也不声称效用相同。实测有用热、原始回流／蓄能、完整资源责任及全部买方来源版本一致仍为必需。源特定证据本身不能建立该关系时，记录原因，且仅在满足 economic_source_pool 准入时转该分支；本可取得效率记录暂缺仍为 missing_field_data。 | cp_upstream; P; H; B_h_j; eta_H; eta_P; separate_production_originals; fuel_basis; domain_uncertainty; R_k; D_ik | w_i; X_ik; efficiency_relationship_status | ghg-chp-work; ghg-product-2011 |
| economic_source_pool | 物理不可分剩余来源整池固定后备 | 材料来源池仅在a_upstream/physical_source_basis固定的physical_allocation_unusable准入时使用；CHP仅按unsupported_source_extension，在顺序评估细分/直接归属及适用固定物理方法后使用。两者可取得记录暂缺均仍为现场缺口；仅供方拒绝、普通缺数或不透明因子不能证明固有物理不可用。分配结果前，来源责任人固定共同生产边界／期间、每个有用输出 i 及用户、分支原因、原始数量／库存门、计价分层及原始证据；生产者与全部买方对该剩余池每个输出采用同一方法／版本。每个原子资源／排放组件 k 保留完整 B_k、互不重叠直接 D_ik，R_k=B_k-sum_all_i D_ik。每个实际有用输出批次 l 在同一共同产出门实测原生合格量 q_il，含未售／转移有用产出库存且仅计一次；拒收／废物及内部循环另记。从同期间该产品／状态／质量的真实独立交易合同／结算建立有据非负有限且可比的净出厂门单价 p_il。直接门价格不可评价时，采用有凭证的同产品／工况市场证据，扣除实测下游加工／运输成本并记录币种／日期换算；不得用零售代币价格、不相关电价、支付意愿估算、品牌溢价、虚构产品或替代信用。将预先固定的同期间按数量加权产品／质量计价一致用于已售、内部转移及未售有用数量；改变销售时间不能抹去有用产出。V_i=sum_l(q_il*p_il)，w_i=V_i/sum_all_i V_i，X_ik=D_ik+R_k*w_i。原生数量可用不同单位，但全部 V_i 须为同一声明币种／价格基准；不能直接相加 kg、MJ 和 kWh。要求全部有用输出／价值覆盖、正分母、sum_i w_i=1 及原始不确定性内 sum_i X_ik=B_k。同一剩余池不能一个用户物理权重、另一用户经济权重，也不能直接归属后再分全池。真实废物／拒收热无产品分配份额或避免信用；不能把有用输出改称废物或随意设零／负价格以降低其份额。价格失真、不可靠或关联交易须有可比门价值修正凭证及敏感性；缺少可信价值证据保持不完整，不能另任选方法。经济权重仅分配负担：另存真实校准电／热数量、供／回／补给／状态及原始有用产出库存；经济分母不能替代热量、熵或实测 kWh。对各实际目标产出按a_upstream保留已分配生产向量及原库存/发运谱系；原生因子仅为实际发运所携向量除匹配同关口实际原生发运量（电力为净kWh，材料为有据本征单位）。按c_goods携匹配向量，并仅除Q一次。后续数量、价值或资源修正须修订同一原始来源期间及全部受影响已售／持有／已消费受益方与原结果版本一次，不能收费给无关后期产出。披露理由及计价／物理不确定性。本起草政策采用 GHG 先物理后经济层级及 CHP 一致性要求，不是供应商自由裁量或科学批准。 经独立核实真实零关口价值的有用产出仍留全有用产出集，V_i=0且总价值分母为正时经济权重为零；不能删产出、虚构正价或把缺失/不可靠价格当零。 | cp_upstream; branch_reason; useful_output_lot_IDs; q_il; native_units; p_il; comparable_gate_value_evidence; currency_date; downstream_cost_corrections; source_original_stock_versions; B_k; D_ik; R_k | V_i; w_i; X_ik; economic_pool_closure; original_version_corrections | ghg-product-2011; ghg-chp-work |
| heat_return_matching | 能量内容法 CHP 的有用传热载体流股 | 在分配结果前，按每个实际有用热用户 j 及来源批次/期间固定供给 ID、相应实际回流 ID（水/蒸汽为冷凝回流）、实际载体补给 ID（水分支才称给水） 及共同核算门。采用实际同步增量 dm（kg）及实测 h（MJ/kg），物性参考零点须统一：水/蒸汽按 steam_state 及其有效水物性路径；已准入稳定单相非水载体按 liquid_heat_meter 及实际组成特异经验证 h(T,P,composition) 路径，绝不使用 IF97 水物性。闭合有用流股质量匹配式 m_supply_j=m_return_j+m_makeup_match_j。B_h_j=sum_supply_j(dm*h_supply)-sum_return_j(dm*h_return)-sum_matched_makeup_j(dm*h_makeup)，单位 MJ。m_makeup_match_j 仅为替代该用户未回流供给的实测载体补给质量，以原始批次及生产者载体质量平衡记录支持；不是生产者全部载体投入，也不是猜测回流率。多股回流或载体补给状态逐股加总，不能由回水温度或不匹配期间平均值替代。全量等质量回流时补水项为零，B_h_j=H_supply_j-H_return_j；无回流时回流项为零，B_h_j=H_supply_j-H_matched_feed_j；部分回流同时包含两个实测项。载体总进出质量相等，使结果不依赖共同任意焓参考零点。保留原始供给/回流/补给 ID 的实际初末载体质量和能量库存，包括较早来源版本的库存替代载体补给。完整归一化因子最终确定前，匹配须在原共同门来源批次闭合。不匹配部分、库存状态不确定或最终回流未知，保留绝对责任及不完整，不能假设零、借未来回流或无关载体补给。后续回流/状态更正只修订该原始来源及原受益方一次。另行对账生产者完整载体质量平衡：给水+回流=供给+排污+其他出口+库存变化，以及其能量平衡。为电厂排污、泄漏、自用和库存增加的载体补给归各实际生产者责任，不归有用外供热；生产者排污或内部循环不作为有用产出，不获产出分配或信用。其实际资源及处理保留在责任来源分子。不能为取得偏好因子把实际有用回水改称废物或忽略。负或未知 B_h_j 须调查，不能截断；没有正的总准入产出时，来源量保持绝对量及不完整。这是已声明能量内容政策的候选载体质量/焓匹配实现，不是数值热因子，也不证明回水记录已采集。  非水载体中，此平衡仅用于已准入稳定单相回路及原始组成；不同／反应性一次成分按 unsupported_source_extension 隔离二次计量及固定分配层级，不假设共同焓零点。 | cp_upstream; supply_batch_IDs; corresponding_return_IDs; matched_replacement_feed_IDs; dm_supply_return_makeup_kg; h_supply_return_makeup; original_mass_energy_stocks; producer_blowdown_other_outlets; uncertainty | B_h_j; carrier_mass_closure; source_responsibility | ghg-chp-work; doe-thermodynamics-1992 |
| steam_state | 电力来源中的水/蒸汽流股 | 在任一 CHP 分配前，对每股实际水/蒸汽供给、回流及补给水采用此固定状态协议；单独准入的非水单相工艺供热回路按 liquid_heat_meter。采用足以支持有记录质量加权状态积分的同步时间段；压力为绝压 Pa 或 MPa 并保留换算，温度 K、质量 kg。普通水平衡性质采用 IAPWS-IF97 R7-97(2012) 的正确区域/饱和方程及其有效域/不确定性，不能只写软件名称。实测 P/T 仅识别已证明单相状态；饱和 P/T 相互依赖，不能确定湿蒸汽干度 x。湿饱和水蒸汽须在采样门具有实际平衡和普通水组成证据，以及独立比焓证据。固定候选方法为封闭全冷凝量热控制体：将流股全部相，或实际质量/相代表性已独立验证的样本，通过经校准完整冷凝器。采集初末所含质量 M0/M1 和内能 U0/U1、全部实测冷凝液出口增量 dm 及其按实测液态 P/T 的 h、向冷却剂加环境的带符号实测热 Q_removed（向外为正）、电/轴功 W_in（向内为正）和流动动势能向外减向内差 KPE（MJ）。仅仪器空白/泄漏/热回收及各相捕集对照须为实际同条件；不替代为无关仪器空白，也不假设热漏/蓄积可忽略。须 m_in=sum(dm)+M1-M0，且无未知出口/泄漏，m_in>0；h_in=(sum(dm*h_cond)+Q_removed-W_in+(U1-U0)+KPE)/m_in，单位 MJ/kg。M0/M1 仅包含流体质量，不含仪器质量。U0/U1 包含该流体及仪器的内能，因此 U1-U0 包含实际仪器蓄能变化。按实际上游饱和压力及 IF97 的 hf/hg、sf/sg，x=(h_in-hf)/(hg-hf)，h=hf+x*(hg-hf)，s=sf+x*(sg-sf)。确认实测上游 T 与 Tsat(P) 在传播校准不确定性内一致、hfg>0 充分可解析，且联合可行 x 位于 [0,1]；不得截断负 x、强制 x=1 或按压力温度推定干燥。近临界病态、非平衡、污染物未知、采样无代表性、冷凝不完整或热/库存平衡未知，使该流股实例不完整。保留原始样本/门 ID、可追溯质量/热/P/T 校准、时间分辨率、全部相回收及相关不确定性。性质方程不证明已有量热器或干度测量。能量内容及作功能力分支均用实际同流股 h、回流／补给状态及质量；仅适用作功能力分支需要 s。不能用补水状态替代已存在但未测的凝结水回流。本平衡物性协议不为非平衡状态虚构熵；unsupported_source_extension 固定替代分支选择且保留实际热计量。生产者边界分别对账给水+回流=供给+排污+其他出口+库存变化，以及燃料/电/热/蓄积能量闭合；残差须调查，不能靠分配抹去。已积分 MJ 不再乘时间，仅在本实测交付门形成来源原生因子（电力输出为净kWh），按实际用量及原向量进入罐来源；最终仅按c_goods/c_native除零售Q一次。 | cp_upstream; P_abs; T_K; M0; M1; U0; U1; dm; h_cond; Q_removed; W_in; KPE; h_in; hf; hg; sf; sg; state_domain; phase_capture; uncertainty | x; h; s; mass_energy_closure; state_completeness | iapws-if97-2012; doe-thermodynamics-1992 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_identity | retail | 全部具体流UUID在官方直读原响应证明准确对象、方向、产品/废物/基本流类型、状态、介质及属性/单位之前保持未绑定。计数属性/单位绑定为核验过的历史官方支撑记录，不证明任何具体流或当前可用性。不得近名替代。 | 原始记录、校准数据、来源归属及双语读回 |
| q_complete | retail | 逐卡、时段及来源部件记录正发生或有证据未发生；未知不为零。数量、物种覆盖、提供方来源、身份或废物最终去向缺失仍为不完整。数据不宣称科学批准。不提供固定因子、组成、包装重、保质期、损失率或假定实验室发生。 | 原始记录、校准数据、来源归属及双语读回 |
| q_uncertainty | retail | 保留原生原始测量、仪器校准、责任者、期间、样本及来源不确定性。定量来源分母须匹配实际对象/配置、阶段及单位。标签数量是身份信息而非实测运输/废物质量。每一实际委托检测须披露结果专属方法、完整全运行分子及匹配运行分母、人员/仪器/空间、能源/水/试剂、快递及变性残余处理；样品货物只计一次且退出合格Q。 | 原始记录、校准数据、来源归属及双语读回 |
| q_upstream_method | goods 的上游来源 | 完成须按a_upstream/physical_source_basis/cp_upstream识别每个实际来源池的全部产出功能/状态/数量和原向量；干质量仅在有据可比且驱动适用时准入，其他来源按可用物理依据及固有不可用整池经济的固定层级。缺可取得数据不准经济切换。CHP必须按实际用途、共同门、状态/回流及固定后备分支，生产者与全部接收者一致。实际发运向量/原生量及库存须闭合，缺输入/价格/归属只阻断依赖结果，不抹去绝对资源。 | cp_upstream；一手方程/独立验证；全产出/组件/库存记录；共同门/用途合同；分支判定及原始哈希 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | 要求声明g、实际市场摊位路线、原密封及合同验收。其他产品/配方/容量/路线全部分开。独立核对Q及原件库存移动平衡。 |  |
| v_sources | retail | 声称完整数据集前满足每卡来源/身份、全部来源排除、原向量转移、全受益者分配、真实原生单位、水/物种覆盖及已完成废物阶段核对。失败/闲置资源不能消失。结构投影通过不等于实证完整或批准。 执行q_upstream_method及a_shared准确分支/需求/向量要求，包含全部原生产/库存/发运关口。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 前景零售服务清单 |
| downstream_use | 完整来源和身份补齐后secondary_dataset；background_dataset |
| allowed_use | 声明g和边界透明的含货物负担摊位服务 |
| excluded_use | 整个CPC叶、跨容量等价、其他销售路线、食品安全认证或来源不完整声明 |
| required_metadata | g；参考计数；原生活动；关口；来源；归属；期间/地理；原ID |
| required_quality_disclosure | 身份/来源缺口、界限、测量、分配、排除的下游阶段及预测寿命 |
| update_trigger | 配方、包装、来源、路线、验收、分配驱动或实质活动变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un-cpc-624 | official_guidance | UNSD CPC 3.0 624 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位纳入该非店铺组；不是清单因子。 |
| un-cpc-62429 | official_guidance | UNSD CPC 3.0 62429 — https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62429 | 包含237组货物；所选意面范围较窄。 |
| us-macaroni-2025 | standard | 21 CFR 139.110, 2025 edition — https://www.govinfo.gov/content/pkg/CFR-2025-title21-vol2/xhtml/CFR-2025-title21-vol2-part139.html | 干制成形小麦意面类及与其他配方区别。本PCR取纯粗粒粉和水子类；不把监管固形物或尺寸阈值移植为全球LCA默认。 |
| pappardelle-market-route | handbook | Pappardelle’s Pasta, Want to Sell Our Pasta? — https://pappardellespasta.com/pages/want-to-sell-our-pasta | 干意面市场摊位真实路线的一方证据，含原味干面历史；来源亦售其他配方并经营商店，本PCR不自动准入。不移植品牌或数值因子。 |
| ghg-product-2011 | standard | WRI/WBCSD Product Life Cycle Accounting and Reporting Standard（2011），第8–9章；https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf | 直接监测/质量平衡及分配/细分/敏感性层级；限定可比干质量/固定功能CHP/整池经济层级及全清单实施为候选PCR政策，不是通用物理因果、GHG认可或意面包装装置验证。 |
| ghg-chp-work | method_factor | https://ghgprotocol.org/sites/default/files/CHP_guidance_v1.0.pdf | WRI/WBCSD2006 第4–7页经济法可能性、生产者／全部买方一致及源特定分别生产效率法；附录I第12–13页作功能力／工艺热警告及附录II第14–15页能量内容。不采用默认效率／参考状态、虚构熵或示例数量。 |
| iapws-if97-2012 | official_guidance | https://iapws.org/technical-guidance/release/IF97-Rev | 仅 IF97 水蒸汽区域/饱和性质和不确定性；此处量热状态识别为候选第一定律协议，须实际验证相捕集及热/质量/库存证据，不假定干度。 |
| doe-thermodynamics-1992 | handbook | https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1012-92_VOL1.pdf | DOE-HDBK-1012/1-92，1992年6月，HT-01第48至52页平衡干度/混合物 h/s；第53至59页第一定律与流动能量平衡。不采用数值例子/默认干度。 |
| oiml-heat-meter-2002 | official_guidance | https://www.oiml.org/en/files/pdf_r/r075-1-e02.pdf | OIML R75-1:2002，范围第5页、第8节第11页及第13至15页液体/仪表说明：由质量焓差或已声明液体特异体积系数计量热。历史测量方法，不声称现行法律符合或默认水系数/压力/密度；仅用于单相液体传热。 |
| fao-feeds-2016 | official_guidance | FAO LEAP (2016), Environmental performance of animal feeds supply chains: Guidelines for assessment, §§9.1–9.2.2,11.2.5 — https://www.fao.org/4/i6433e/i6433e.pdf | 作物/制粉来源实际功能分组、可用物理与经济分配、五年价格及干物质敏感性；原指南为饲料范围，明确候选全向量意面来源应用。不采用示例/默认份额或低值截断。 |
