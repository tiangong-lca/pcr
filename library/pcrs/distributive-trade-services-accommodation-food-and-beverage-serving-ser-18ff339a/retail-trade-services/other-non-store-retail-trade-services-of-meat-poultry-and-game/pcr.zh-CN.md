---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-meat-poultry-and-game
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 含货物负担的冷却整鸡胴体市场摊位零售

## 1. 范围与适用性

执行scope_gate及全部边界、采集、核算和验证规则。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.other-non-store-retail-trade-services-of-meat-poultry-and-game |
| classification_refs | CPC3.0 62423; narrower |
| covered_products | 临时市场摊位面对面向最终消费者零售生鲜、未调味、去内脏带皮带骨的整只肉鸡胴体（Gallus gallus domesticus），保持供应者初级包装完整，所代表路线从未经冷冻。头、脚和另袋包装内脏不属于参考胴体。品种、饲养、胴体大小/等级、产地、冷却方法、加工保留水、包装结构及气氛、实际冷链条件分别定义配置g；品牌、供应者、大小、等级、包装数量及固定温度不是默认准入条件。零售纳入密封包装检验、冷藏保管、称量、外加袋和交付，不纳入屠宰、分切、清洗、腌制或为销售开包重装食品。 胴体与内脏捆绑套装因交付另一产品功能而排除；无内脏捆绑的完整胴体包装仍属本类。 |
| excluded_products | 排除其他禽种/动物、淘汰蛋鸡、分切肉、单独内脏、冻品/解冻品、熟制/盐制/注射/腌制产品、活禽、批发转售、固定商店及网络/邮购/自动售货路线。最终保留交付后的客户出行、烹饪/使用和通常处置在外。整只肉鸡胴体、冷却未冻状态及零售无食品加工决定产率、水/包装和来源分配方法；属于方法学产品类边界，不是单一SKU。实际范围外操作须先修订边界并纳入准确资源才能声称适用。 |
| representative_product | 跨品牌及大小/等级的冷却整只肉鸡胴体类。 |
| production_route | 繁育/饲料及肉鸡饲养→屠宰/去内脏/冷却及原包装至供应发运→冷藏运输/保管→摊位密封包装交付→原订单索赔及全部责任去向闭合。 |
| market_state | 生、去内脏带皮带骨、实际冷却未冻状态、供应初级包装完整。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 冷却整鸡胴体市场摊位供应 |
| How much | 实际最后交付状态最终保留的1kg合格净胴体。 |
| How well | 满足实际声明验收、完整包装和冷链规格，不默认合格。 |
| How long or cycle | 按c_cohort的一个有限原件零售组，至实体/索赔闭合。 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 冷却整鸡胴体市场摊位供应 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 实际g/物种/肉鸡路线/批次；胴体组成、保留水及包装气氛/结构；实际净重/皮重/游离液基准；冷链日志；来源B/D及分配；主体/场址/期间；原件/权益和索赔时钟；Q、不确定性及未绑定身份。 顶空气体质量及状态；全体毛重与概率加权保留域净重估计的区分；最终I/抽样框、无损同关口K、无干扰及联合协方差。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| m_ref | retail_service | 质量 | kg | 以c_mass实际净胴体质量和c_cohort的Q为基准，不用干重/只数/标称包装质量。 |
| m_native | all other rows |  |  | 逐卡保留本征单位，仅除Q一次。1000kg=1t，3600s=1h；体积到质量须同状态实测密度，计数不默认转kg。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 完整分配繁育/饲养/屠宰至供应发运来源及责任零售。 |
| starting_condition_role | 含货物上游接口和零售本征采集边界。 |
| product_classification_scope | CPC3.0 62423; narrower |
| recursive_input_rule | 原件退回/转移保留原始向量，不递归输入最终零售服务。 |
| upstream_dataset_requirement | source_gate和a_goods的准确g/B/D/来源哈希/关口及全部分配字段。 |
| disclosure | 实际g/物种/肉鸡路线/批次；胴体组成、保留水及包装气氛/结构；实际净重/皮重/游离液基准；冷链日志；来源B/D及分配；主体/场址/期间；原件/权益和索赔时钟；Q、不确定性及未绑定身份。 顶空气体质量及状态；全体毛重与概率加权保留域净重估计的区分；最终I/抽样框、无损同关口K、无干扰及联合协方差。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| scope_gate | retail | 临时市场摊位面对面向最终消费者零售生鲜、未调味、去内脏带皮带骨的整只肉鸡胴体（Gallus gallus domesticus），保持供应者初级包装完整，所代表路线从未经冷冻。头、脚和另袋包装内脏不属于参考胴体。品种、饲养、胴体大小/等级、产地、冷却方法、加工保留水、包装结构及气氛、实际冷链条件分别定义配置g；品牌、供应者、大小、等级、包装数量及固定温度不是默认准入条件。零售纳入密封包装检验、冷藏保管、称量、外加袋和交付，不纳入屠宰、分切、清洗、腌制或为销售开包重装食品。 胴体与内脏捆绑套装因交付另一产品功能而排除；无内脏捆绑的完整胴体包装仍属本类。 | un62423; un624 |
| identity_function | retail | 排除其他禽种/动物、淘汰蛋鸡、分切肉、单独内脏、冻品/解冻品、熟制/盐制/注射/腌制产品、活禽、批发转售、固定商店及网络/邮购/自动售货路线。最终保留交付后的客户出行、烹饪/使用和通常处置在外。整只肉鸡胴体、冷却未冻状态及零售无食品加工决定产率、水/包装和来源分配方法；属于方法学产品类边界，不是单一SKU。实际范围外操作须先修订边界并纳入准确资源才能声称适用。 参考为最终保留的1kg合格实际湿胴体，含皮/骨及组织保留加工水，排除包装、吸水垫、外部冷凝水、游离冰/渗出液和另袋内脏。不得从实测胴体质量扣除标签最大保留水百分比。不是可食去骨肉、干蛋白、只数或发票净重。必填元数据：实际g/物种/肉鸡路线/批次；胴体组成、保留水及包装气氛/结构；实际净重/皮重/游离液基准；冷链日志；来源B/D及分配；主体/场址/期间；原件/权益和索赔时钟；Q、不确定性及未绑定身份。 | water |
| gates | retail | goods来源含至发运全部已分配繁育/饲料/土地、饲养/粪便、屠宰、羽毛/血/内脏分离、水冷或风冷、加工助剂、卫生、废水、损失、原包装及资本/运输。零售含至闭合全部责任保管、运输、陈列、失败销售、取样、支付、卫生、退回/替换及废物。原包装制造已在goods中，不在零售再采购；零售新增LDPE或牛皮纸携带袋独立投入。发运前供应运输和废物运输不能再进入零售freight。 | fao |
| source_gate | retail | 逐来源实例明确实际对象/状态/组成、合同或等效自营操作、关口、提供者、场址/期间、完整资源向量B、匹配本征产出D>0、模型/哈希及组件排除。包含能源、水、化学品、排放、设备制造/维护/报废及废物运输/处理。自营服务与购买服务同样完整。组件—阶段—地点—时段责任账去掉相同已含资源，不去掉同时运行的独立资产。价格不是服务活动。来源组分缺失为未解决，不是零。 |  |
| cold_gate | cold_custody; cold_freight | 记录实际签署的产品放行及冷链规格、产品/空气温度、时长、包装完整性、拒收状态和索赔条款；本PCR不提供温度、保质期或微生物合规限值。冷藏保管为实际占用/预留冷空间时间服务，含制冷电力、准确制冷剂充注/泄漏/回收清单、保温、压缩机及柜体制造/维护/处置和设备清洁/化霜水处理。冷藏货运同样含车辆和制冷系统。单列电力/摊位/work排除这些相同组件。服务来源须计量或质量平衡制冷剂种类/组成及实际损失，不得因食品包装密封而推为零。 |  |
| custody_gate | retail | 完整包装或吸水垫内渗出液是产品到液体的内部转移，不是环境排放。外部冷凝水不是鸡体水。按实际批次/状态分别称量并对清完整包装、胴体、游离液、垫和外包装，不假定水分比例。渗漏/不合格包装退出合格销售库存，保留全部关联负担。泄漏鸡渗出液与洗涤水及化霜冷凝水分开收集。全期间完整性/状态记录及匹配包装质量对账确认实际发生；未解释失重、气体释放/摄入或透过不能自动作水或零。实际新增物种/介质须按c_test测量并补准确卡/来源/协议后才算完整。不得由胴体失重推算生物呼吸。 包装净重未变或无事件日志不能证明各物种向外和向内交换均为零。对跨包装/保管边界实际相关每种气体/蒸气，须识别证据对应分辨率限定有向净交换，还是独立观察的毛方向。c_test单围护平衡仅识别净量，不识别隐藏同时毛释放/摄入。实际已独立识别排放/摄入记录分别保留，其已表示原件区间从净量添加中剔除。针对实际被测量须取得已验证阻隔界限，匹配实际膜/结构/封口完整性、内部气氛、温度/湿度/压力梯度和全运输/贮存/陈列时长，或执行c_test物种特定捕集。上下界及其暴露积分作为不确定性保留；泛称包装完整或不匹配供应透过率不足。相关被测量界限/测量缺失阻止对应完整结果，不虚构默认排放。仅对净透过取得的界限须标净，不能约束每个同时毛方向。下游毛量报告用途在不可识别部分仍不完整；不声称通用包装鸡肉毛通量装置或双向转移为零。 | water |
| service_gate | retail | 摊位服务含预留空间/公共构筑物/安保/场地服务；work含商户活跃搬运、称量、管理及索赔，含衡器/工具资本维护，排除另计电力、制冷设备、清洁和支付方资源。卫生服务为按实际清洁m2计的一项准确表面清洁消毒操作，其来源须明确化学配方、水、用具、能源及全部废液/残渣处理，不用未定义化学混合物表达。工作人员餐食、工资和通勤在外。现金操作归work。 |  |
| test_gate | laboratory | 一项实际执行且方法/配置/试样负荷/结果特定的运行定义为实验室Item(s)，失败/重复/空白运行在各自匹配单元计数。来源含人员、仪器、房间、校准、试样移交后运输、试剂/水/能源、实际试样交换及直至最终处理的全部改变状态残渣。试样鸡货物负担仍仅在goods计一次，商户取样作业仍仅在work计一次。破坏性试样不再进入Q。实验室拥有交接后试样实际排放/摄入/残渣；零售暴露和库存从交接起排除外送样品。原位监测仍保留实际零售库存及直接交换，实验服务只计仪器资源，不虚构送样。 |  |
| waste_gate | retail | 废弃包装整鸡是一种实称实体载体，含胴体、留存渗出液/垫及已识别初级包装组成；同一次交接不得把其内容或包装另作废物重复相加。处理方拆包后的子载体归该来源。另行收集泄漏液、瓦楞外箱及零售LDPE/纸袋各有独立载体。废物卡记保管交接，匹配验收阶段处理服务仅一次负责收集/运输/拒收移动和处理。贮存/拒收废物不能假定已处理。 |  |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail | 含货物负担的冷却整鸡胴体市场摊位零售 | required | 实际满足scope_gate | foreground | retail_service |

### 过程：含货物负担的冷却整鸡胴体市场摊位零售 (`retail`)

#### 输入

##### 产品流

###### 冷却生整只去内脏鸡胴体 (`goods`)

实际g/批次供应发运净胴体kg，含皮/骨/组织保留水。来源含原初级包装和a_goods全部负担，数量不含包装/游离渗液质量。

- 选定流: 冷却生整只去内脏鸡胴体
- 流属性/单位: 质量 / kg
- 数量规则: A_goods/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`
- 来源: fao; water

###### 包装生鸡冷藏公路货运 (`cold_freight`)

按a_freight的一项实际服务方/车辆/制冷状态/闭合趟次来源，含车辆和制冷能源/资本/制冷剂，排除废物运输及goods/lab已含运输。

- 选定流: 包装生鸡冷藏公路货运
- 流属性/单位: 运输活动 / tkm
- 数量规则: A_cold_freight/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 包装生鸡冷藏保管服务 (`cold_custody`)

一个实际冷库/冷柜/状态区间的实测m3*h，完整cold_gate来源，相同设备不在stall或电力重复。产品内部渗液仍内部，不作制冷剂或废水。

- 选定流: 包装生鸡冷藏保管服务
- 流属性/单位: 体积时间 / m3*h
- 数量规则: A_cold_custody/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 临时市场摊位空间服务 (`stall`)

实测预留m2*h及准确公共场地资源，排除另识别冷设备/work/卫生组件，不删除无关同期资产。

- 选定流: 临时市场摊位空间服务
- 流属性/单位: 面积时间 / m2*h
- 数量规则: A_stall/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 人工密封包装鸡零售操作服务 (`work`)

实际活跃人时含搭设、称量、索赔、失败和现金作业，准确工具及管理资本/维护按service_gate。

- 选定流: 人工密封包装鸡零售操作服务
- 流属性/单位: 时间 / h
- 数量规则: A_work/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 生禽操作表面清洁消毒服务 (`hygiene`)

按已清洁m2计的一项实际方法/配方/表面操作，完整化学品/水/工具/废液处理来源，排除cold_custody已含设备卫生。

- 选定流: 生禽操作表面清洁消毒服务
- 流属性/单位: 已清洁表面积 / m2
- 数量规则: A_hygiene/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 交付至商户设备的电网电力 (`electricity`)

商户设备独立表计kWh，实际电压/地点/期间，剔除冷藏/场地/支付服务已含相同电力。

- 选定流: 交付至商户设备的电网电力
- 流属性/单位: 能量 / kWh
- 数量规则: A_electricity/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 电子零售支付处理事件服务 (`payment`)

按c_payment的一项唯一服务方/阶段/类型/结果事件，失败/退款保留资源。Item(s)为事件，不是货币费用或胴体。 完整目标资源因子仅在c_target_resources逐组件归属后形成；全供应方均值仅作诊断，不得替代。保留原生活动及零活动绝对资源路径。

- 选定流: 电子零售支付处理事件服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_payment/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_services`

###### 包装生鸡分析实验运行服务 (`laboratory`)

按test_gate/c_test的一项实际方法/配置/试样负荷/结果运行，完整资源和改变状态残渣归属。试样不是合格产出或第二次货物采购。

- 选定流: 包装生鸡分析实验运行服务
- 流属性/单位: 物品数量 / Item(s)
- 数量规则: A_lab/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_lab`

###### 低密度聚乙烯零售携带袋 (`ldpe`)

实际完整LDPE袋结构/配方及新增首次使用kg，不同聚合物/复合材料须准确增卡。

- 选定流: 低密度聚乙烯零售携带袋
- 流属性/单位: 质量 / kg
- 数量规则: A_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 无涂层牛皮纸零售携带袋 (`kraft`)

实际完整袋及声明纤维/胶黏剂/油墨结构，实测新增kg，不是泛称纸/塑料包装。

- 选定流: 无涂层牛皮纸零售携带袋
- 流属性/单位: 质量 / kg
- 数量规则: A_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_materials`

###### 废弃包装冷却整鸡处理服务 (`treat_chicken`)

按c_waste的准确接收者/路线/阶段验收载体kg及完整收集/运输/处理来源，废物输出不再挂第二处理数据集。

- 选定流: 废弃包装冷却整鸡处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_chicken/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的生鸡渗出液处理服务 (`treat_purge`)

按c_waste的准确接收者/路线/阶段验收载体kg及完整收集/运输/处理来源，废物输出不再挂第二处理数据集。

- 选定流: 收集的生鸡渗出液处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_purge/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃鸡用瓦楞纤维纸板外箱处理服务 (`treat_board`)

按c_waste的准确接收者/路线/阶段验收载体kg及完整收集/运输/处理来源，废物输出不再挂第二处理数据集。

- 选定流: 废弃鸡用瓦楞纤维纸板外箱处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE零售携带袋处理服务 (`treat_ldpe`)

按c_waste的准确接收者/路线/阶段验收载体kg及完整收集/运输/处理来源，废物输出不再挂第二处理数据集。

- 选定流: 废弃LDPE零售携带袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无涂层牛皮纸携带袋处理服务 (`treat_kraft`)

按c_waste的准确接收者/路线/阶段验收载体kg及完整收集/运输/处理来源，废物输出不再挂第二处理数据集。

- 选定流: 废弃无涂层牛皮纸携带袋处理服务
- 流属性/单位: 质量 / kg
- 数量规则: A_treat_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

#### 输出

##### 产品流

###### 冷却整鸡胴体市场摊位供应 (`retail_service`)

按c_cohort/c_mass实际验收状态最终保留的1kg合格净胴体。

- 选定流: 冷却整鸡胴体市场摊位供应
- 流属性/单位: 质量 / kg
- 数量规则: 1 kg
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_goods`

##### 废物流

###### 废弃包装冷却整鸡 (`waste_chicken`)

一个实际整包鸡废物载体，含剩余渗液/垫/初级包装并准确实测组成，不另重复父项内容物。

- 选定流: 废弃包装冷却整鸡
- 流属性/单位: 质量 / kg
- 数量规则: W_chicken/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 收集的生鸡渗出液 (`waste_purge`)

另收集泄漏组织液，实测固体/蛋白/脂肪及水组成，不是纯水、消毒废液或仍在废弃包装内液体。

- 选定流: 收集的生鸡渗出液
- 流属性/单位: 质量 / kg
- 数量规则: W_purge/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃鸡用瓦楞纤维纸板外箱 (`waste_board`)

一个实际空瓦楞外箱，声明胶/墨及实测污染，内食品包装或未知复合衬层不静默并入。

- 选定流: 废弃鸡用瓦楞纤维纸板外箱
- 流属性/单位: 质量 / kg
- 数量规则: W_board/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃LDPE零售携带袋 (`waste_ldpe`)

实际LDPE袋载体及实测附着污染，不重复鸡/渗液父项质量。

- 选定流: 废弃LDPE零售携带袋
- 流属性/单位: 质量 / kg
- 数量规则: W_ldpe/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

###### 废弃无涂层牛皮纸携带袋 (`waste_kraft`)

实际纸袋载体、原结构及附着污染，不再计袋制造。

- 选定流: 废弃无涂层牛皮纸携带袋
- 流属性/单位: 质量 / kg
- 数量规则: W_kraft/Q
- 数值来源模式: foreground_record
- 适用范围: site_specific
- 归一化基准: per reference flow
- 基准类型: reference_flow
- 证据类型: collected_record
- 采集协议: `cp_waste`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| a_goods | goods | 各繁育、饲养及屠宰/包装阶段先直接细分。不可分共同负担固定按同阶段共同关口实际收入分配：R=B-sum_all direct_j；X_j=direct_j+R*V_j/sum_all V。V_j为同一阶段/共同关口及完整生产组实际验收有用生产产出数量（含其已分配成品库存）乘匹配实际生产者净单位价值，不含销售税及无关下游服务。保留实体品级/状态和交易证据；未售产出采用有据同组同品级关口单位价值，不假定为零或虚构未来售价。缺匹配估值仍不完整。包含所有可销售产出及去向：按实际包括雏鸡/蛋/淘汰种鸡、活肉鸡、有价值粪便和屠宰胴体/内脏/血/羽毛/副产品。有处理成本废物不是负收入，其因果处理仍在共同池中。零价值可用残余无共同份额，但保留直接准备/操作；价值/去向未知不作零。此为农场/繁育阶段明确经济代理，与FAO在这些阶段优先生物物理分配不同，不声称LEAP合规。另报同组价格不确定性及湿质量分配敏感性，不混入基准。使用准确已分配来源时不再次分配上游负担。分离后原包装/冷却直接归胴体类。每个繁育/农场/屠宰/包装交接保留原批/动物/产出ID及组件向量，独立核对V_open+V_added+V_transfer_in=V_actual_dispatch+V_other_transfer_out+V_close。期初期末活体或材料在制品及成品库存保留实际继承向量，不重新分配期初库存。先将完整共同生产产出在含成品库存的全部有用受益者间分配；再直接追踪各验收发运原件，或该已分配产出的实测均质分拆份额。仅B_dispatch=V_actual_dispatch（已含归属生产损失/处理一次）除匹配独立实测发运净胴体D_dispatch。其他发运、可恢复转移及期末库存各带自身向量，不进本分子。已限定发运来源跳过库存重构，不扣第二次。后续库存损失把原向量保留在原负责队列，不作外转抵扣或第二生产损失收费。 任一必需价格/数量未知或sum_all V<=0时，经济分配未定义且来源仍不完整；不用等份或处置付款作负产品价值。独立湿质量敏感性使用同阶段/共同分离关口全部产品及可用残余的实际可用产出质量m_j：X_mass,j=direct_j+R*m_j/sum_all_usable m。处置废物不进质量分母但保留其因果负担，不用下游炼制质量或重复父子产品。sum_all_usable m非正/未知时该敏感性不能完成。基准与敏感性分报其差异和限制。 | fao |
| a_resources | retail | 逐组件仅选总量B、剩余R或已归属X一路。逐组件区分完整Full_j及全部匹配原生需求已一起直接归属的F，与互斥部分直接T_j的J。总R=B-sum_F Full_j-sum_J T_j；F仅获Full_j，J获X_g=T_g+R*w_remaining,g/sum_J w_remaining。w_remaining为准确移除直接向量覆盖需求后同组件实际原生需求；负担向量比例、货币或其他组件直接工作不能代替已覆盖需求。已剩余R与原互斥直接凭证及匹配需求原样使用，不再扣除。要求组件/需求非负闭合且sum_all X=B。R=0不相除，正R但剩余需求缺失/零时保留具名绝对责任及分配不完整。已归属X_g原样用，不再加份额或直接量。完成目标归属后，对独立观测匹配正原生A_target采用f_target=X_target/A_target，(A_target/Q)*f_target=X_target/Q仅一次；全服务方B_cell/D_cell仅作对账诊断，不替代目标因子。原生活动为零而资源已发生时保留互斥绝对责任及依赖因子不完整，不把资源置零。支付及实验室仍按更具体c_payment/c_test规则。固定剩余驱动：设备实测kWh，未分表电用校准负载×时间；work活跃人时；摊位预留m2*h；同温度/设备类内冷藏占用/预留m3*h；卫生已清洁m2。资本/维护按实际完整寿命服务容量时间，包含全部用户并保留闲置/准备资源。发生资源但驱动缺失/为零时结果不完整。 |  |
| a_freight | cold_freight | 使用从车库出发到返回的一次闭合趟次，载货/空驶/逆向/停留路段ID唯一。逐实际相容制冷/资源组件，先按a_resources追踪完整和部分直接资源及匹配覆盖的原生运输需求。仅按全部剩余受益者实际尚未覆盖运输毛kg*km分该组件完整趟次剩余向量；完整覆盖同时移除资源及需求，部分覆盖只移除独立识别已覆盖部分。不按负担向量比例反推覆盖kg*km。独立观测完整原生w_g=sum_loaded(毛kg_g,s*km_s)仍保留给下文A_g，不受直接归属改变，与组件剩余驱动不同。无直接覆盖需求时，剩余驱动为完整全受益者质量距离。要求逐组件sum_all X=B，R=0不相除，正剩余但剩余驱动未知/零则不完整。空驶/停留/调位负担仅进入该向量一次。车辆及制冷资本按实际趟次小时/全寿命趟次小时进入，非行程闲置保留在分子。A_g=w_g/1000 tkm；f_g=X_g/A_g且A_g/Q*f_g=X_g/Q。不得逐段套整趟因子。废物运输归处理，不进本货运。发生资源但A非正则不完整。 |  |
| a_loss | retail | 拒收、损失或废弃鸡无避免生产抵扣，原货物及因果零售资源留在成功闭合组。可恢复转移按c_goods带出准确原始向量，同原件退回不新增生产。本密封整胴体零售路线无共产品；实际销售次级产品须先明确分配/来源修订才能完成，不用负废物卡。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | retail | goods; retail_service | 原始计量及追溯记录 | original_id; entitlement_id; g; species; breeder_farm_slaughter_route; lot; carcass_components; G; T; L; C; H; sampling_stratum; drainage_time_orientation_temperature; wet_pad_dry_tare; pack_BOM_atmosphere; original_dispatch_U; original_stage_stock_ids; opening_WIP_finished_vectors; stage_added_vectors; other_dispatch_transfer_vectors; closing_WIP_finished_vectors; B_dispatch; D_dispatch; transfer_equivalent_T; source_B_D_hash; all_coproduct_quantity_gate_price; allocation_mode; actual_cold_logs; acceptance; return_clock; final_fate; headspace_gas_Z; actualgas_volume_density_T_P_humidity_composition; population_N_h; sample_n_h; inclusion_probability; paired_component_covariance; retained_count_by_stratum; gross_net_estimate_flag; Qhat_uncertainty; all_usable_stage_wet_mass; gate_revenue_denominator; frame_id; immutable_original_frame; final_retention_I; final_handover_G; sampled_same_gate_K; noninterference_evidence; destructive_calibration_group; domain_y; Zhat_R; predeclared_precision_and_bounds | 供应者提供可追溯农场/繁育/屠宰来源、全部共产品数量/关口收入及实际水/包装历史。商户逐收货/交付/退回包装称量，签署状态及实际验收/索赔。实验室按c_mass提供匹配组分采样及不确定性。核对供应发运、原向量转移、毛实体移动及最终保留Q；实物湿转移与原负担等价量分开。 区分全体毛重、逐件实际组分测量及c_domain加权保留域Qhat。保留完整不可变框/随机抽取、全部已解决最终I、实际匹配无损样本K、无干扰证明、共享协方差及独立气体修正；不得把破坏性全框均值用于保留货物，必要观测失败阻止完成。经济与湿质量分母各自在其阶段关口核实。来源责任人提供原ID期初期末在制品及成品向量、全部新增阶段资源及各发运/可恢复转移；按a_goods核对生产分配与实际B_dispatch/D_dispatch，不将全期间生产分子仅除本批发运。 | kg；h；时间戳；收入货币 | 逐原件/事件及批次/状态/合同变化 | 完整责任组及全部关联期间 | 供应接口及全部零售保管/交付 | per reference flow | 签字校准称量、随机采样计划、来源及索赔记录 |
| cp_services | retail | cold_freight; cold_custody; stall; work; hygiene; electricity; payment | 原始计量及追溯记录 | owner; component_stage_interval; source_B_D_hash; all_service_Full_T_vectors; matching_total_covered_remaining_native_demand; segment_payload_coverage_IDs; absolute_zero_driver_owner; all_component_closure; gross_residual_allocated; all_beneficiaries; tour_segment; gross_kg; km; loaded_empty_dwell; lifetime_hours; cold_regime; m3_h; m2_h; person_seconds; kWh; cleaning_area_formula_effluent; actual_refrigerant_charge_recovery_loss; payment_event_stage_type_result; core_seconds; terminal_seconds; calibration; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation; payment_component_CPU_core_seconds; payment_network_transferred_bytes; payment_storage_byte_hours; payment_terminal_reserved_seconds; payment_provider_person_seconds; payment_room_area_seconds; payment_all_user_period_and_lifetime_drivers | 承运者按a_freight记录闭合趟次载荷/距离及全部资源。冷藏方记录占用/预留几何时间、温度、设备/能源/制冷剂清单和组件归属，核泄漏质量平衡及实际清洁/化霜去向。商户/场地经营者实测活跃作业、独立表计、预留面积及准确卫生操作。支付方按c_payment提供唯一分类日志及完整来源。逐实体服务组件取得全部Full/部分直接向量及独立观测匹配总/已覆盖/剩余需求与实际路段/货载键，按a_resources/a_freight对清sum_all X=B、原生A及目标X/A。对清全部来源资源/全用户驱动和寿命分母；条件服务未发生须全期间签字记录，不能仅凭无发票。 对payment：责任服务方逐事件/运行及来源期间闭合提供组件原始仪表/任务日志、全部I/F/J受益ID、完整及部分直接资源收据、匹配移除物理需求、剩余组件驱动和全用户覆盖。商户/来源责任人核对sum_all X与完整归属组件B、实际目标成员、原生A及原队列/库存结转。保留校准及签名来源版本证据。仅按c_target_resources绑定目标X/A；前文B/D采集只作诊断，不得作为全供应方平均目标因子。A=0采用独立识别绝对责任及互斥来源组件ID；缺实际归属/驱动证据则不完整。 | tkm; m3*h; m2*h; h; m2; kWh; kg; Item(s); core*s; byte; byte*h; person*s; m2*s | 逐事件/表计区间及设备/来源变化 | 完整责任组及全部关联期间 | 全部承运、冷藏、摊位、卫生及支付作业 | per reference flow | 校准表计/GPS/计时、完整合同及责任账; 组件级直接/剩余需求对账；目标因子证明及零活动责任 |
| cp_materials | retail | ldpe; kraft | 原始计量及追溯记录 | material_id; formulation_BOM; opening; receipts; first_use; unused_scrap; reuse; closing; netkg; originalpack_owner; source_B_D | 商户逐实际袋型/批次称量，首次使用、因果未用报废和复用分开记录并核库存。供应原包装及运输外箱已在goods，不再采购。识别全部实际新增扎带/标签/内衬/聚合物，未覆盖者须先补准确来源/卡再完成。 | kg | 逐收货/使用/报废及库存闭合 | 完整责任组及全部关联期间 | 商户包装及保管 | per reference flow | BOM、校准净重及库存对账 |
| cp_lab | retail | laboratory; goods | 原始计量及追溯记录 | run_id; method_configuration_specimenload_result; original_sample_id; random_sampling_map; G_T_L_C_H; wet_drypad; drainage_conditions; calibration; blanks_replicates; uncertainty; specimen_handover_return; in_situ_stock; actual_species_flux_F_C_dt_storage_blank; external_wall_line_condensate_stocks; sampling_mass_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_bounds; independently_identified_directional_records; matched_exposure_proportionality; sample_actualkg_time; actual_nontest_exposure; direct_resources; all_staff_time; all_instrument_time_lifetime; all_area_time; B_cell; D_cell; actual_residue_carriers_receivers; headspace_Z_V_density_T_P_humidity_composition; population_N_h; sample_n_h; random_draw_log; inclusion_probability; paired_component_covariance; calibration_crosscovariance; declared_precision; directional_barrier_bounds; matched_film_atmosphere_T_RH_pressure_duration; frame_id; immutable_original_frame; final_retention_I; final_handover_G; sampled_same_gate_K; noninterference_evidence; destructive_calibration_group; domain_y; Zhat_R; predeclared_precision_and_bounds; target_run_ids; component_B; all_direct_T; residual_R; remaining_driver_w; target_X_lab | 试验方预先确定g/批次/时间温度代表抽样及c_mass可重复沥液/组分分离，记录实际原读数、干结构皮重、回收液和破坏样品去向。需要组成/质量变化调查时核分析选择性及回收率，不默认总失重为水。通量按c_test匹配包装气氛/几何/温度及实测样品/非试验质量时间。逐实际方法/结果运行计数并采直接/全用户/寿命资源字段、准确试剂/废液/残渣身份及接收者。实验外送与原位观测及零售Q分别对账。 将破坏性方法校准试样与c_domain非破坏性概率销售样本分开。使用前核实实际最终交付状态下组分选择性/回收率及不确定性、密封/冷链保持及商业无干扰；不预设方法能力。保留匹配K和最终I，计算y=I*K，按c_domain逆入样概率保留总量及完整联合协方差处理；毁坏或因采样改变的原件不得替代该样本，缺支持则Q不完整。独立测实际顶空气体并保留样本失败/覆盖缺口。按custody_gate针对声明的实际净量或独立识别方向被测量验证界限，或按c_test观测净量；包装毛重不变不是物种/方向未发生证据。 保留逐组件直接量及剩余全用户驱动、明确目标运行ID和X_lab；仅按c_test绑定X_lab/A_lab，不用全运行诊断均值。 | Item(s); kg; kg*h; m3/s; kg/m3; s; person*h; m2*h; kWh; m3; kg/m3; K; Pa | 逐运行、批次/状态层及来源/方法变化 | 完整责任组及全部关联期间 | 实际采样、实验室及残渣接收场址 | per reference flow | 签字分析原记录、校准、资源及接收回执 |
| cp_waste | retail | all waste and treatment rows | 原始计量及追溯记录 | carrier_id; parent_child; pack_carcass_purge_components; actual_mass_moisture; generation; stock; gross_handover_return; receiver_stage; accepted_rejected_kg; route; haul_owner; source_B_D_hash | 商户逐新生载体称量，记录胴体/渗液/包装仍合一或已真实分离。接收者提供阶段专属签字称量、验收/拒收及含运输完整路线来源。按c_balance/c_waste核库存/退回和父子抵销，调查缺失液体或包装质量。实验改变状态残渣归lab来源，除非实际退回且准确记录状态和既往处理。 | kg | 逐生成/转移/接收阶段及库存闭合 | 完整责任组及全部关联期间 | 全部产生者、废物贮存及接收者 | per reference flow | 实际载体分析、称量和接收/资源证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| c_target_resources | payment | 对本规则列出的服务行，在归一化前保留每个确切组件k、来源版本、实际期间/关口、全部受益运行/事件ID集合I_k及目标成员。原始原生活动量与资源向量分开。组件毛池B_k中，F_k仅含完整k向量Full_ik及其全部匹配k需求已一起归属并移出的受益者；J_k=I_k minus F_k保留所有部分直接受益者。D_ik仅为J_k内互不重叠的部分直接向量。R_k=B_k-sum_F Full_ik-sum_J D_ik；i属于J_k时X_ik=D_ik+R_k*d_ik/sum_J d_jk，i属于F_k时X_ik=Full_ik。d_ik为该同一剩余组件的实测剩余物理工作/容量需求，准确移除D_ik已覆盖的匹配需求。某一资源直接覆盖不使受益者退出其他组件或其未计量工作。采用对应服务规则固定的物理驱动，按组件及单位分开；缺因果证据或直接需求匹配移除证据则不完整，不能选事件均值替代。R_k=0时使用直接向量，不除零剩余驱动。正R_k但剩余需求零/未知时保留有名责任人的绝对资源及分配不完整状态，不得静默置零或转嫁不相关后续工作。已有证据的已扣直接剩余R_k与其互斥直接向量直接使用，不再扣直接部分。已有证据的完整目标归属X_target跳过重构，不再加直接量或乘份额。要求组件非负对账且sum_all X_ik等于同一完整归属组件向量。按目标实际受益组件仅一次汇总毛目标X_gross；整机/BOM、能源、维护、运输、人员及处理覆盖须互斥。在构造目标因子前，按本记录适用原件ID资源结转仅一次取得净X_target。无适用结转时X_target=X_gross。已归属来源须声明同一结转是否已执行及对应携带组件ID，只处理尚未执行的结转，不能扣两次。独立观测A为该同一目标范围在现有活动结转规则下的实际卡片原生活动，服务方原始总量另存。全部供应方B_cell/D_cell、B/D或B_e/n_e仅为对账诊断，不是准入目标来源，即使标签相同也不例外。本版本不允许用全池或剩余事件计数均值替代实测目标组件归属。独立观测的目标原生活动A为正时，f_target=X_target/A，再仅一次(A/Q)*f_target=X_target/Q；也可用同一绝对X_target/Q，两条互斥。A=0但有责任资源时，将其确切ID从全部活动来源分子中排除，实际绝对向量留在原因果队列，仅除该原始正Q一次。未知责任人或Q=0保持绝对量及不完整。保留不同原生单位、关口和原来源/结果版本；适用库存/资源结转在完整向量组装后、最终参考归一化前只执行一次，不能逐部分扣后再扣整向量。 | component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | X_target; f_target; owned_absolute_resources |  |
| c_cohort | retail_service | 收货前定义有限原批次及商户组。全部实体交付、失败、退回、替换、取样、转移和废物关联原件与权益ID。Q=sum每权益最后验收交付后最终保留实际净胴体kg，先冲销退回部分再仅一次计保留替换。退款不证明实物退回。记录实际有日期验收及索赔时钟触发/时长/时区/解决。库存/去向/索赔未解决或Q<=0时不能完成单位结果，迟到事件重开关联版本。 未开保留包装仅按c_domain估计保留域总量Qhat及不确定性，或进行其完整无损普查。参考仍为1kg净胴体，不声称未抽中原件逐件净重实测。已解决保留标记与入样分开；破坏性校准原件不入Q但保留负担。 | original_id; entitlement_id; accepted_M; return; claim_clock; c_domain_Qhat; shared_correction_covariance; final_retention_I; sampling_frame | Q |  |
| c_mass | goods; retail_service | 用校准衡器实测密封包装毛重G。取得匹配包装/垫干结构皮重T、另测游离渗出液/冰L、外部冷凝水C及任何另袋内脏质量H；独立确定顶空气体质量Z；净胴体M=G-T-L-C-H-Z。不得将吸附渗出液同时计入垫皮重和L：皮重为干结构，吸液归L。各g/批次/时间温度层随机取有据代表性破坏性包装样本，先完整称毛重，再分收胴体/液体/垫并匹配干垫皮重。采样前确定并记录沥液时长/朝向及温度；保留皮/骨和组织保留水，不挤压/清洗/干燥胴体。破坏性组分分离仅用于验证计量方法及其不确定性，不提供最终保留未开包装的全层均值；其域总量估计执行c_domain，不用标签净重或最大水百分比。不能以验证采样区分游离液时M/Q仍不完整。数量及发票仅交叉核对。 H是意外捆绑内容的检查字段：H>0标识范围外套装，不允许扣内脏后静默纳入该套装；合格胴体包装须确认H=0。 Z为称量时密封包装内实际气体，含气调气体，不是胴体组织质量。采用经验证配对气体质量方法直接测量，或Z=V_head*rho_gas，其中顶空体积及混合气密度独立实测并匹配实际温度、压力、湿度和组成。密度模型须验证混合物/压缩性及干湿基准，保留校准和传播不确定性，不用默认空气密度或标称混气。供应方已加入气体仍归goods来源，不作新增零售购气。 用于销售包装推断的直接组分观测须符合c_domain无干扰及同关口条件；破坏性参考试验另记。 | G; T; L; C; H; Z; headspace_V_rho_T_P_humidity_composition; stratum_N_n; paired_component_covariance; sampling_precision; drainage_conditions | Mhat; Kbar_h; Qhat_covariance; uncertainty | water |
| c_domain | goods; retail_service | 参考仍为最后验收密封包装交付时最终保留的净胴体kg。任何抽样/保留结果产生前，固定互不重叠的有限原件ID框h（配置/批次/包装及记录的计量条件制度）、N_h和n_h，以等概率无放回简单随机抽样得到s_h，pi_h=n_h/N_h。新增原件/替换件进入另一个事前固定的互斥框，不得按结果择优追加；每件仅属一个框且仅有一次最终合格交付。概率样本只能使用经验证、关联该实际包装、在同一交付状态取得的非破坏性组分测量K_j=T_j+L_j+C_j+H_j+Z_j。记录方法/版本、组分选择性/回收率、匹配校准、实际关口/时间及不确定性；标称值或较早不匹配状态值不可用。抽样/测量必须保持密封、冷链历史、验收、销售/退回行为和最终去向不因入样而改变；采用设计前须针对实际方法及商业流程证明此无干扰条件。破坏性校准试样另组追踪，不是本估计器的销售样本或合格Q，其货物、实验资源和废物仍只归属一次。不假定任何通用无损仪器能力；所需组分测量或无干扰证明不可得时，本估计器不可用，Q仍不完整，不得以破坏性分层均值替代。逐原件j，只有按c_cohort唯一最终保留的合格权益对应I_j=1；其他已解决去向有据时才为I_j=0，缺结果不是零。对全部I_j=1原件记录同一最后交付时G_j。令y_j=I_j*K_j；已解决非保留样本贡献y_j=0，但不得把缺失的保留样本K_j填零。估计Zhat_R,h=(N_h/n_h)*sum_(j in s_h)y_j，Qhat=sum_ALL(I_j*G_j)-sum_h Zhat_R,h。不得使用N_retained,h乘无条件全框K均值，也不得给未抽中包装虚构逐件净重实测。这一逆入样概率域总量估计允许保留与K相关，但要求框内去向及K不受入样改变。2<=n_h<N_h时，V_design(Zhat_R,h)=N_h^2*(1-n_h/N_h)*s_y,h^2/n_h；s_y为包括已解决非保留零值的y样本方差，不是仅K的方差。完整无损普查n_h=N_h仅设计方差为零。各框独立抽样；保留跨框共享校准及G/K/组分协方差。测量不确定性只加一次并与设计变异区分，将完整联合协方差传至Qhat及A/Qhat，含分子/分母协方差。抽取前固定精度/覆盖要求及已验证组分界限；样本方差为零或未抽中保留成员均不证明未知保留修正为零。必须有实际保留状态域覆盖并满足事前不确定性要求，否则取得有效完整无损普查或保留不完整；不得静默重抽、替换失败样本或择取有利估计。缺保留样本K、未知I、非随机框、抽样改变去向、无据状态迁用或Q不确定性区间含零，均阻止完成单位结果。Qhat作为估计净重附方法和界限报告，不提供默认样本量、修正量或精度限值。 | original_id; frame_id; N_h; n_h; random_draw_log; pi_h; final_handover_G; I_j; matched_nondestructive_K; noninterference_evidence; y_j; shared_covariance; predeclared_precision | Qhat; Zhat_R; Qhat_uncertainty | statcan-domain-2004 |
| c_goods | goods | A_goods,g=U_g-T_g，以原供应发运等价净胴体kg为基准。U仅一次包含各引入原件向量；T为按同一原始发运基准表达的可恢复转出原向量，关联转出/接收ID及哈希。分拆部分按原胴体身份和初始质量的有据原向量份额转移，当前变化湿重不能代理。损失/拒收/试样原件仍在U-T中，不作转移抵扣。同原件客户退回不产生U或T。保留初始渗液/包装/状态及f_g=B_g/D_g，贡献=sum_g((U_g-T_g)*f_g)/Q。实际湿实物转移另记平衡，组间继承向量抵销。不设goods=Q，不对已按净胴体kg来源再乘水分比例。 | U_g; T_g; original_vector; B_g; D_g; original_stage_stock_ids; opening_WIP_finished_vectors; stage_added_vectors; other_dispatch_transfer_vectors; closing_WIP_finished_vectors; B_dispatch; D_dispatch; Q | A_goods; goods_burden_per_Q |  |
| c_native | all product input rows | 独立采本征活动：相容冷状态冷藏实测预留/占用m3*h；摊位m2*h；work活跃人秒/3600 h；单列电力kWh；卫生各次实际清洁m2之和；新增袋首次使用kg加因果未用报废并先库存对账。准确服务因子与活动采用同一本征单位。复用不是新增袋制造。货运按a_freight，试验和支付按c_test/c_payment。来源资源/产出范围须完整匹配，但服务方B_cell/D_cell仅作诊断。按a_resources/a_freight或具体c_test/c_payment归属后取得实际目标X，仅采用目标原生活动的X/A；不得目标分子除全服务方产出，也不得用全服务方均值代替X/A。仅一次用A_i/Q*f_i。 | native_meters; geometry_time; work_logs; material_stock; source_B_D; all_service_Full_T_vectors; matching_total_covered_remaining_native_demand; segment_payload_coverage_IDs; absolute_zero_driver_owner; all_component_closure | A_i; X_i/Q |  |
| c_payment | payment | 逐实际服务方/配置/阶段/类型/结果格，A_payment_cell为独立日志记录的唯一目标事件数，包括实际发生的失败、重试、授权、捕获、结算、退款、冲正及争议工作。重复导出不增加事件；不同真实阶段的组件互斥。D_cell统计全部实际匹配服务方事件，B_cell为其完整来源归属资源，仅用于对账。按c_target_resources先归属实际直接测量的事件CPU/网络/存储/留存/人员组件。处理剩余用实际活跃CPU核心秒，网络用实测传输字节，留存/存储用占用字节小时，终端待机资源用全部会话实际预留终端秒，服务方人员用活跃人秒，房间资源用占用/预留面积时间。每个物理组件有自己的全受益者期间及匹配驱动；须证明实际组件/配置的因果适用性及校准，否则该来源不完整。资本与维护按现有寿命/全用户规则作为独立来源组件，保留准备/闲置/失败资源，不得整机加已含部件重复。本规则不允许相加不同量纲或按事件计数分配。按c_target_resources从实际目标组件形成X_target,cell，而非A_payment_cell*(B_cell/D_cell)。A_payment_cell为正时f_target,cell=X_target,cell/A_payment_cell，sum_cell(A_payment_cell/Q)*f_target,cell=sum_cell X_target,cell/Q仅一次；Q指本记录最终合格参考分母，按配置时即Q_g。零活动、直接/剩余/完整归属及原资源只结转一次均按c_target_resources。费用、销售次数或货币退款不计量物理工作。商户人员、独立计量电力及来源已含终端/服务方组件互斥。仅当完整现金及支付处理方记录证明该队列全部为现金交易时，才可认定电子支付未发生；不能以电子数据缺失作为未发生的证据。 | event_id; provider_stage_type_result; core_seconds; terminal_seconds; B; D; component_ID; source_version; source_mode; all_I_ids; complete_F_ids; remaining_J_ids; full_component_vectors; partial_direct_D; gross_B; residual_R; matched_direct_demand_removed; remaining_physical_d; target_membership; target_X; observed_native_A; zero_activity_owner; original_cohort_Q; carry_applied_status; carried_component_IDs; exclusive_path; reconciliation | A_payment; X_target; f_target; payment_resources_per_reference |  |
| c_test | laboratory | A_lab按提供方/方法/配置/样品负荷/结果统计唯一实际目标运行，含真实失败/空白/重复。逐组件k保留全部提供方毛B_k、所有运行互斥直接T_jk及剩余R_k=B_k-sum_all T_jk。目标X_k=sum_target T_jk+R_k*sum_target w_jk/sum_all w_jk，驱动只含剩余资源因果工作，排除完全直接覆盖部分，保留部分直接运行的剩余工作。人员按活跃人时、仪器按活跃/预留仪器时、房间按占用/预留m2*h、能源按实测/校准设备负载时间，分池处理。完整寿命资本/维护及准备/闲置保留在所属池。R_k=0时保留直接X而不除剩余驱动；正剩余而驱动零/未知则不完整。已剩余/已归属来源不重复扣除或分配。汇总X_k为X_lab；A_lab>0时f_target=X_lab/A_lab，(A_lab/Q)*f_target=X_lab/Q一次。全部匹配B_cell/D_cell仅作诊断，不得替代目标X或平均已直接追踪的异质运行。A_lab=0且正资源仍不完整，不得置零。外送样品货物不再采购。交接后样品实际气/液/固交换只在实验来源一次，退回残渣保留既往处理且须准确识别状态。需要透过/气体试验时，固定采用外部围护物种平衡J=integral(F_out*C_out-F_in*C_in)dt+DeltaS_external+J_sample-J_external_reaction-J_blank，单位kg；校准F为m3/s、C为kg物种/m3、dt为秒。S_external为被测包装之外实际外部气相、动态壁/管及冷凝物种库存，不是包装顶空/产品库存。J_sample仅为未在出口已计量的采样移出物种质量；J_external_reaction为独立实测/有界外部仪器生成减消耗，不含真实产品/包装交换。J_blank为空源匹配围护的同一有符号完整平衡。基质诱发壁/管吸附再释放须有实际测量/回收界，固定空围护空白本身不能证明动态暂存为零。相关项未知则不完整。结果前按校准响应和已记录事件固定不重叠原件/物种/来源角色/介质/原生状态区间。J为该分辨率净量，分别采用已判定正负不确定区间；跨零界仍为方向未决，不取均值零/裁零。不抵消不同键/相反时段，不按J符号推同时毛量。已独立识别方向保留，同一已覆盖原件区间不再通过J重复添加。此处不声称装置已验证。速率r=方向J/integral实测样品胴体kg*dt_h，仅用于匹配非试验实际质量时间暴露，保留实测质量/温度/包装几何历史及不确定性。经验kg*h速率仅在初始状态、膜/封口/包装几何及透过面积质量比/装填、通风和状态轨迹经独立重复匹配、并支持实际暴露范围内比例及不确定性时准入，不假定通用胴体质量速率。几何/动力学不匹配须直接观测或保留未覆盖暴露不完整。不能将环境空气速率用于改变包装气氛，也不能由总失重推化学组成。必需资源、分母、分析物身份或覆盖缺失均不完整。 | run_id; method_config_result; all_run_B_D; staff_time; instrument_lifetime; area_time; specimen_fate; calibrated_species_flux; external_wall_line_condensate_stocks; sampling_mass_not_outlet; external_reaction_species_mass; predefined_interval_keys; response_calibration; signed_net_bounds; independently_identified_directional_records; matched_exposure_proportionality; target_run_ids; direct_component_T; residual_component_R; remaining_driver_w; target_X_lab | A_lab; test_resources_per_Q | epa-product-chambers-1989 |
| c_balance | goods; waste rows | 按实际状态分别维护整包、胴体、游离渗液、垫及各包装材料账。零售产品池：期初+原件收货+客户毛实物退回+转入+实测外界摄入=毛实体交付+转出+新生废物+外送样品+实测外界释放+期末。毛交付含后来拒收/退回交付，区别于Q。胴体到渗液/垫内部移动在整包合并时抵销，不因分组分而新造损失。废物库存另记：期初废物+新废物+接收方退回=向外废物交接+期末废物并计实际实测交换；接收拒绝不是新废物。整体边界抵销内部生成/转移。实验外送样品只离开零售一次，其后交换和残渣归实验来源。未知剩余连同不确定性报告，不拟合气体、渗液或消失。 顶空气体另作实测库存组分；整包到胴体对账从胴体扣Z，并在实际释放/摄入前将气体留于整包内。不是渗液或未解释缩水。整包净重恒定不能证明相反方向物种交换为零。 | opening; receipt; return; gross_handover; transfers; samples; waste; actual_exchanges; closing; measured_headspace_gas | reconciled_native_ledgers |  |
| c_waste | all waste and treatment rows | W_i为实际新生载体kg，不是重复移动总量；A_treat,i,s为每个互不重叠接收阶段验收kg。保留阶段、组成、水分、验收/拒收、贮存及退回移动记录。处理f_s已拥有实际运输/处理/排放，不再加运费活动或重复乘去向专属量比例。包装整鸡废物只一次含内部液体及包装，独立泄漏液或外箱不又在该父项内。接收者/路线/来源未知则未闭合。非零资源而验收kg为零时须明确实际作业服务实例，不虚构每kg因子。 | carrier; stage; W; accepted_kg; rejected_stock; source_B_D | W_i; A_treat_i_s |  |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_target_resources | payment | 完成须具备c_target_resources的I/F/J成员、直接资源/物理需求配对、全用户组件闭合、实际目标X及独立观测原生A。拒绝将供应方B/D均值作为目标来源；缺值或责任人保持未决，不能置零。来源与现场清单的原生、结转和零活动绝对路径须有互斥组件ID。 | 组件原始仪表/任务日志；来源版本；签名归属及对账；目标/原生/绝对路径登记 |
| q_identity | retail | 全部具体流UUID未绑定。逐实际实例须取得官方直接响应及receipt，匹配字节哈希、UUID/状态、官方中英名称、实际对象/状态/角色/类型/属性/单位及基本流介质。历史质量/单位组证据仅支持参考计量。相似搜索命中、旧PCR或其他agent结论不是身份绑定。 | 原响应及receipt和适用性 |
| q_complete | retail | 要求全部完整来源向量、实物及权益闭合、全受益者驱动、签署条件/未发生证据、校准原读数、抽样代表性及不确定性。未知数量/身份/去向不是零，低于检出限保留有界区间。实际未列材料、气/液或加工活动须先补准确支持的来源/卡/协议才能使用。文献案例水分/温度/产率/收入分配因子均不是默认或已验证合规限值。 完成Q前执行c_domain框、同关口无损组分测量、保留关联、无干扰、域覆盖及事前联合不确定性要求。 | 签字追溯及缺失登记 |
| q_alignment | retail | 比较双语完整卡、边界、本征单位、公式、限定条件及强度；检查实际structured和guidance字段/引用，不只schema/fingerprint。披露来源期间/地域、采样质量修正、经济分配偏离/敏感性及传播不确定性。candidate/atomic/localized标记不是科学、法规或发布批准。 | 双语语义及实际投影检查 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| v_scope | retail | 执行scope_gate、identity_function、c_cohort及实际冷链/索赔要求。同CPC不使胴体/分切/冷冻状态等价，也不代表法规许可。 |  |
| v_method | retail | 核逐本征活动/单位/A/Q、匹配B/D、全部分配路径、湿组分修正、实物与权益账及资源归属。完整数据集前须满足q_identity/q_complete/q_alignment；数学/schema检查不是科学批准。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 全部完成条件满足后用于匹配g/渠道的单位零售来源。 |
| allowed_use | 保留声明含货物边界及固定核算方法的生命周期建模。 |
| excluded_use | 不代表整叶平均、去骨肉等价、品牌/法规认证或LEAP合规。 |
| required_metadata | 实际g/物种/肉鸡路线/批次；胴体组成、保留水及包装气氛/结构；实际净重/皮重/游离液基准；冷链日志；来源B/D及分配；主体/场址/期间；原件/权益和索赔时钟；Q、不确定性及未绑定身份。 顶空气体质量及状态；全体毛重与概率加权保留域净重估计的区分；最终I/抽样框、无损同关口K、无干扰及联合协方差。 |
| required_quality_disclosure | 全部身份/来源/计量缺口、代理分配偏离及传播不确定性。 |
| update_trigger | g/来源/路线/合同/方法变化及迟到索赔。 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| un62423 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62423 | 肉类211组零售覆盖；仅分类，不证明实际销售或许可。 |
| un624 | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/624 | 市场摊位渠道包含关系，不是整叶产品等价。 |
| fao | handbook | FAO2016, Greenhouse gas emissions and fossil energy use from poultry supply chains, Version1, sections9.3.1–9.3.4 and Appendix1; https://www.fao.org/4/i6421e/i6421e.pdf | 生产阶段/共产品及直接细分/收入方法。农场/繁育经济代理不同于优先生物物理建议并明确披露；不采用案例份额/截断或合规主张。 |
| water | official_guidance | USDA FSIS, Water in Meat and Poultry, revised May2011; https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo22025/pdf/GOVPUB-A110-PURL-gpo22025.pdf | 组织水、加工保留水、渗液、冷冻及包装的物理区别。历史百分比/温度/法律措辞不是默认、现行法或合规限值。 |
| epa-product-chambers-1989 | official_guidance | EPA/600/8-89/074，1989年8月；https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P1011ZEF.TXT | 外部产品室净平衡、响应、空白/回收和壁面汇，仅支持候选控制体设计，不证明鸡肉装置已验证或同时毛方向可识别。 |
| statcan-domain-2004 | literature | Hidiroglou, M.A. and Patak, Z. (2004), Domain Estimation Using Linear Regression, Survey Methodology 30(1), 67-78, section 2 (p.68). https://www150.statcan.gc.ca/n1/pub/12-001-x/2004001/article/6995-eng.pdf | 以域成员标记作逆入样概率域总量估计；本PCR推导SRS有限总体方差并固定应用门槛。不证明鸡肉计量仪器、无损可行性或商业无干扰。 |
